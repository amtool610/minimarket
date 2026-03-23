function round(value, precision = 3) {
  return Number(value.toFixed(precision));
}

function detectUnits(source) {
  if (/CONVERSION_BASED_UNIT\s*\(\s*'INCH'/i.test(source) || /\bINCH\b/i.test(source)) {
    return {
      sourceUnit: "inch",
      scaleToMm: 25.4
    };
  }

  const siUnitMatch = source.match(/SI_UNIT\s*\(\s*(?:\.([A-Z]+)\.\s*|\$)\s*,\s*\.METRE\.\s*\)/i);
  const scaleMap = {
    MICRO: 0.001,
    MILLI: 1,
    CENTI: 10,
    DECI: 100,
    KILO: 1000000
  };

  if (siUnitMatch) {
    const prefix = siUnitMatch[1] ? siUnitMatch[1].toUpperCase() : "";
    return {
      sourceUnit: prefix === "MILLI" ? "mm" : prefix ? `${prefix.toLowerCase()}-metre` : "metre",
      scaleToMm: scaleMap[prefix] || 1000
    };
  }

  return {
    sourceUnit: "unknown",
    scaleToMm: 1
  };
}

function parseCartesianPoints(source, scaleToMm) {
  const points = [];
  const pointPattern = /CARTESIAN_POINT\s*\(\s*'[^']*'\s*,\s*\(\s*([^)]+?)\s*\)\s*\)/gi;
  let match = pointPattern.exec(source);

  while (match) {
    const values = match[1]
      .split(",")
      .map((value) => Number.parseFloat(String(value).trim()))
      .filter((value) => Number.isFinite(value));

    if (values.length >= 2) {
      points.push({
        x: values[0] * scaleToMm,
        y: values[1] * scaleToMm,
        z: (values[2] || 0) * scaleToMm
      });
    }

    match = pointPattern.exec(source);
  }

  return points;
}

function getBounds(points) {
  const seed = {
    minX: Number.POSITIVE_INFINITY,
    maxX: Number.NEGATIVE_INFINITY,
    minY: Number.POSITIVE_INFINITY,
    maxY: Number.NEGATIVE_INFINITY,
    minZ: Number.POSITIVE_INFINITY,
    maxZ: Number.NEGATIVE_INFINITY
  };

  return points.reduce((bounds, point) => {
    bounds.minX = Math.min(bounds.minX, point.x);
    bounds.maxX = Math.max(bounds.maxX, point.x);
    bounds.minY = Math.min(bounds.minY, point.y);
    bounds.maxY = Math.max(bounds.maxY, point.y);
    bounds.minZ = Math.min(bounds.minZ, point.z);
    bounds.maxZ = Math.max(bounds.maxZ, point.z);
    return bounds;
  }, seed);
}

function parseStepFile(source, options = {}) {
  if (!String(source || "").trim()) {
    throw new Error("The STEP file is empty.");
  }

  const units = detectUnits(source);
  const points = parseCartesianPoints(source, units.scaleToMm);

  if (points.length < 3) {
    throw new Error("Could not find enough CARTESIAN_POINT entities to build a simple toolpath.");
  }

  const bounds = getBounds(points);
  const widthMm = round(bounds.maxX - bounds.minX);
  const heightMm = round(bounds.maxY - bounds.minY);
  const depthMm = round(bounds.maxZ - bounds.minZ);

  if (widthMm <= 0 || heightMm <= 0) {
    throw new Error("The STEP file does not expose a usable XY envelope for simple 2.5D machining.");
  }

  const warnings = [];
  if (units.sourceUnit === "unknown") {
    warnings.push("STEP units could not be identified, so the model was treated as millimeters.");
  }
  if (depthMm === 0) {
    warnings.push("Model thickness resolved to 0 mm; the toolpath will use the requested step-down depth instead.");
  }
  if (points.length > 150000) {
    warnings.push("Large point count detected. Envelope extraction is fine, but this is still a simplified CAM pass.");
  }

  return {
    fileName: options.fileName || "part.stp",
    points,
    bounds,
    warnings,
    summary: {
      pointCount: points.length,
      sourceUnit: units.sourceUnit,
      widthMm,
      heightMm,
      depthMm,
      minXmm: round(bounds.minX),
      minYmm: round(bounds.minY),
      minZmm: round(bounds.minZ),
      maxXmm: round(bounds.maxX),
      maxYmm: round(bounds.maxY),
      maxZmm: round(bounds.maxZ)
    }
  };
}

module.exports = {
  parseStepFile
};
