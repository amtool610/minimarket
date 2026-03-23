const crypto = require("crypto");
const fs = require("fs");
const http = require("http");
const path = require("path");
const { createJob, getJob, listJobs } = require("./lib/job-store");
const { buildToolpath } = require("./lib/nc-generator");
const { parseStepFile } = require("./lib/step-parser");

const storageRoot = process.env.STORAGE_ROOT || process.cwd();
const publicDir = path.join(process.cwd(), "public");
const uploadsDir = path.join(storageRoot, "uploads");
const port = Number(process.env.PORT) || 3000;
const maxUploadBytes = 25 * 1024 * 1024;

fs.mkdirSync(uploadsDir, { recursive: true });

function readBody(req, limitBytes = maxUploadBytes) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;

    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > limitBytes) {
        reject(new Error(`Upload exceeds ${Math.round(limitBytes / 1024 / 1024)} MB limit.`));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8"
  });
  res.end(JSON.stringify(payload));
}

function sendText(res, statusCode, text, contentType = "text/plain; charset=utf-8") {
  res.writeHead(statusCode, { "Content-Type": contentType });
  res.end(text);
}

function sendFile(res, filePath, contentType, downloadName) {
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    sendJson(res, 404, { error: "Requested file was not found." });
    return;
  }

  res.writeHead(200, {
    "Content-Type": contentType,
    "Content-Disposition": `attachment; filename="${downloadName}"`
  });
  fs.createReadStream(filePath).pipe(res);
}

function getBoundary(contentType) {
  const match = String(contentType || "").match(/boundary=(?:"([^"]+)"|([^;]+))/i);
  return match ? match[1] || match[2] : null;
}

function parseMultipartForm(body, contentType) {
  const boundary = getBoundary(contentType);
  if (!boundary) {
    throw new Error("Missing multipart boundary.");
  }

  const delimiter = `--${boundary}`;
  const source = body.toString("latin1");
  const parts = source.split(delimiter).slice(1, -1);
  const fields = {};
  const files = {};

  for (const rawPart of parts) {
    let part = rawPart;
    if (part.startsWith("\r\n")) part = part.slice(2);
    if (part.endsWith("\r\n")) part = part.slice(0, -2);

    const divider = part.indexOf("\r\n\r\n");
    if (divider === -1) continue;

    const headerBlock = part.slice(0, divider);
    let valueBlock = part.slice(divider + 4);
    if (valueBlock.endsWith("\r\n")) {
      valueBlock = valueBlock.slice(0, -2);
    }

    const headers = {};
    headerBlock.split("\r\n").forEach((line) => {
      const separator = line.indexOf(":");
      if (separator === -1) return;
      const key = line.slice(0, separator).trim().toLowerCase();
      const value = line.slice(separator + 1).trim();
      headers[key] = value;
    });

    const disposition = headers["content-disposition"] || "";
    const nameMatch = disposition.match(/name="([^"]+)"/i);
    if (!nameMatch) continue;

    const fieldName = nameMatch[1];
    const fileNameMatch = disposition.match(/filename="([^"]*)"/i);

    if (fileNameMatch && fileNameMatch[1]) {
      files[fieldName] = {
        filename: path.basename(fileNameMatch[1]),
        contentType: headers["content-type"] || "application/octet-stream",
        buffer: Buffer.from(valueBlock, "latin1")
      };
      continue;
    }

    fields[fieldName] = Buffer.from(valueBlock, "latin1").toString("utf8");
  }

  return { fields, files };
}

function sanitizeFileName(fileName, fallbackExtension = ".dat") {
  const baseName = path.basename(String(fileName || ""));
  const normalized = baseName.replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/-+/g, "-");
  const trimmed = normalized.replace(/^-+|-+$/g, "").slice(0, 80);

  if (trimmed) return trimmed;
  return `file${fallbackExtension}`;
}

function buildPointCloudPreview(geometry, maxPoints = 2400) {
  const sourcePoints = Array.isArray(geometry?.points) ? geometry.points : [];
  if (!sourcePoints.length) {
    return [];
  }

  const stride = Math.max(1, Math.ceil(sourcePoints.length / maxPoints));
  const originX = Number(geometry.summary?.minXmm) || 0;
  const originY = Number(geometry.summary?.minYmm) || 0;
  const topZ = Number.isFinite(Number(geometry.summary?.maxZmm)) ? Number(geometry.summary.maxZmm) : 0;
  const previewPoints = [];

  for (let index = 0; index < sourcePoints.length; index += stride) {
    const point = sourcePoints[index];
    previewPoints.push({
      x: Number((point.x - originX).toFixed(3)),
      y: Number((point.y - originY).toFixed(3)),
      z: Number((point.z - topZ).toFixed(3))
    });
  }

  return previewPoints;
}

function serveStaticFile(res, pathname) {
  const targetPath = pathname === "/" ? "/index.html" : pathname;
  const absolutePath = path.normalize(path.join(publicDir, targetPath.replace(/^\/+/, "")));

  if (!absolutePath.startsWith(publicDir) || !fs.existsSync(absolutePath) || fs.statSync(absolutePath).isDirectory()) {
    return false;
  }

  const contentTypes = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml; charset=utf-8"
  };

  const ext = path.extname(absolutePath).toLowerCase();
  sendText(res, 200, fs.readFileSync(absolutePath), contentTypes[ext] || "application/octet-stream");
  return true;
}

function jobSummary(job) {
  return {
    id: job.id,
    createdAt: job.createdAt,
    sourceFile: job.sourceFile,
    analysis: job.analysis,
    parameters: job.parameters,
    toolpath: job.toolpath,
    gcodeUrl: `/api/jobs/${job.id}/gcode`,
    downloadUrl: `/api/jobs/${job.id}/download.nc`
  };
}

function jobDetails(job) {
  return {
    ...jobSummary(job),
    preview: job.preview,
    warnings: job.warnings,
    ncSnippet: job.ncSnippet,
    notes: job.notes
  };
}

async function createMachiningJob(req, res) {
  const body = await readBody(req);
  const { fields, files } = parseMultipartForm(body, req.headers["content-type"]);
  const stpFile = files.stpFile;

  if (!stpFile) {
    sendJson(res, 400, { error: "Attach a .stp or .step file before generating NC." });
    return;
  }

  const lowerName = stpFile.filename.toLowerCase();
  if (!lowerName.endsWith(".stp") && !lowerName.endsWith(".step")) {
    sendJson(res, 400, { error: "Only STEP files with .stp or .step extensions are supported." });
    return;
  }

  const jobId = `job-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
  const safeSourceName = sanitizeFileName(stpFile.filename, ".stp");
  const sourceStoredName = `${jobId}-${safeSourceName}`;
  const sourcePath = path.join(uploadsDir, sourceStoredName);
  fs.writeFileSync(sourcePath, stpFile.buffer);

  const sourceText = stpFile.buffer.toString("utf8");
  const geometry = parseStepFile(sourceText, { fileName: stpFile.filename });
  const toolpath = buildToolpath({
    geometry,
    input: fields,
    sourceFileName: stpFile.filename
  });
  const preview = {
    ...toolpath.preview,
    depthMm: geometry.summary.depthMm,
    pointCloud: buildPointCloudPreview(geometry)
  };

  const ncStoredName = `${jobId}-${safeSourceName.replace(/\.(step|stp)$/i, "")}.nc`;
  const ncPath = path.join(uploadsDir, ncStoredName);
  fs.writeFileSync(ncPath, toolpath.ncText, "utf8");

  const jobRecord = createJob({
    id: jobId,
    sourceStoredName,
    ncStoredName,
    sourceFile: {
      originalName: stpFile.filename,
      sizeBytes: stpFile.buffer.length
    },
    analysis: geometry.summary,
    parameters: toolpath.parameters,
    toolpath: toolpath.summary,
    preview,
    warnings: [...geometry.warnings, ...toolpath.warnings],
    notes: [
      "Generated from STEP cartesian-point extents, not from a full B-rep machining kernel.",
      "Work origin: X0/Y0 at model minimum corner, Z0 at model top surface.",
      "Review the NC file in a simulator before sending it to a machine."
    ],
    ncSnippet: toolpath.ncText.split("\n").slice(0, 26).join("\n")
  });

  sendJson(res, 201, {
    ok: true,
    job: jobDetails(jobRecord)
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    if (req.method === "GET" && pathname === "/api/jobs") {
      sendJson(res, 200, { jobs: listJobs(10).map(jobSummary) });
      return;
    }

    if (req.method === "POST" && pathname === "/api/jobs") {
      await createMachiningJob(req, res);
      return;
    }

    const jobMatch = pathname.match(/^\/api\/jobs\/([^/]+)$/);
    if (req.method === "GET" && jobMatch) {
      const job = getJob(jobMatch[1]);
      if (!job) {
        sendJson(res, 404, { error: "Job not found." });
        return;
      }
      sendJson(res, 200, { job: jobDetails(job) });
      return;
    }

    const downloadMatch = pathname.match(/^\/api\/jobs\/([^/]+)\/download\.nc$/);
    if (req.method === "GET" && downloadMatch) {
      const job = getJob(downloadMatch[1]);
      if (!job) {
        sendJson(res, 404, { error: "Job not found." });
        return;
      }

      const downloadName = sanitizeFileName(
        `${job.sourceFile.originalName.replace(/\.(step|stp)$/i, "") || "program"}.nc`,
        ".nc"
      );
      sendFile(res, path.join(uploadsDir, job.ncStoredName), "text/plain; charset=utf-8", downloadName);
      return;
    }

    const gcodeMatch = pathname.match(/^\/api\/jobs\/([^/]+)\/gcode$/);
    if (req.method === "GET" && gcodeMatch) {
      const job = getJob(gcodeMatch[1]);
      if (!job) {
        sendJson(res, 404, { error: "Job not found." });
        return;
      }

      sendText(res, 200, fs.readFileSync(path.join(uploadsDir, job.ncStoredName), "utf8"));
      return;
    }

    if (req.method === "GET" && serveStaticFile(res, pathname)) {
      return;
    }

    sendJson(res, 404, { error: "Not found." });
  } catch (error) {
    const message = error && error.message ? error.message : "Internal server error.";
    const statusCode = /supported|missing|attach|larger|invalid|could not|tool diameter|upload|empty|positive number|usable/i.test(message)
      ? 400
      : 500;

    sendJson(res, statusCode, { error: message });
  }
});

server.listen(port, () => {
  console.log(`ForgePath CAM running at http://localhost:${port}`);
});
