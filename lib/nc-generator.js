function round(value, precision = 3) {
  return Number(value.toFixed(precision));
}

function formatNumber(value) {
  const rounded = round(value, 3);
  if (Number.isInteger(rounded)) {
    return String(rounded);
  }
  return rounded.toFixed(3).replace(/\.?0+$/, "");
}

function parsePositiveNumber(rawValue, fallback, label) {
  if (rawValue === undefined || rawValue === null || rawValue === "") {
    return fallback;
  }

  const parsed = Number.parseFloat(String(rawValue).trim());
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`${label} must be a positive number.`);
  }

  return parsed;
}

function buildDepths(targetDepthMm, stepdownMm) {
  const depths = [];
  let current = 0;

  while (current < targetDepthMm - 0.0001) {
    current = Math.min(targetDepthMm, current + stepdownMm);
    depths.push(-round(current));
  }

  return depths;
}

function buildRasterPath(widthMm, heightMm, toolDiameterMm, stepoverMm, edgeClearanceMm) {
  const toolRadius = toolDiameterMm / 2;
  const xMin = round(toolRadius + edgeClearanceMm);
  const xMax = round(widthMm - toolRadius - edgeClearanceMm);
  const yMin = round(toolRadius + edgeClearanceMm);
  const yMax = round(heightMm - toolRadius - edgeClearanceMm);

  if (xMax <= xMin || yMax <= yMin) {
    throw new Error("Tool diameter and edge clearance are larger than the available machining envelope.");
  }

  const path = [];
  let currentY = yMin;
  let direction = 1;

  while (true) {
    const startX = direction === 1 ? xMin : xMax;
    const endX = direction === 1 ? xMax : xMin;

    if (!path.length) {
      path.push({ x: startX, y: currentY });
    } else if (path[path.length - 1].x !== startX || path[path.length - 1].y !== currentY) {
      path.push({ x: startX, y: currentY });
    }

    path.push({ x: endX, y: currentY });

    if (currentY >= yMax - 0.0001) {
      break;
    }

    currentY = round(Math.min(yMax, currentY + stepoverMm));
    path.push({ x: endX, y: currentY });
    direction *= -1;
  }

  return path;
}

function buildContourPath(widthMm, heightMm, toolDiameterMm, edgeClearanceMm) {
  const toolRadius = toolDiameterMm / 2;
  const xMin = round(toolRadius + edgeClearanceMm);
  const xMax = round(widthMm - toolRadius - edgeClearanceMm);
  const yMin = round(toolRadius + edgeClearanceMm);
  const yMax = round(heightMm - toolRadius - edgeClearanceMm);

  if (xMax <= xMin || yMax <= yMin) {
    throw new Error("Tool diameter and edge clearance are larger than the available machining envelope.");
  }

  return [
    { x: xMin, y: yMin },
    { x: xMax, y: yMin },
    { x: xMax, y: yMax },
    { x: xMin, y: yMax },
    { x: xMin, y: yMin }
  ];
}

function calculateTravelLength(points) {
  let total = 0;

  for (let index = 1; index < points.length; index += 1) {
    const prev = points[index - 1];
    const current = points[index];
    total += Math.hypot(current.x - prev.x, current.y - prev.y);
  }

  return round(total);
}

function normalizeParameters(input, geometry) {
  const strategy = String(input.strategy || "raster").trim().toLowerCase() === "contour" ? "contour" : "raster";
  const toolDiameterMm = parsePositiveNumber(input.toolDiameterMm, 6, "Tool diameter");
  const requestedStepoverMm = parsePositiveNumber(input.stepoverMm, 3, "Stepover");
  const stepdownMm = parsePositiveNumber(input.stepdownMm, 2, "Stepdown");
  const safeZMm = parsePositiveNumber(input.safeZMm, 12, "Safe Z");
  const feedRateMmPerMin = parsePositiveNumber(input.feedRateMmPerMin, 900, "Feed rate");
  const plungeRateMmPerMin = parsePositiveNumber(input.plungeRateMmPerMin, 280, "Plunge rate");
  const spindleRpm = Math.round(parsePositiveNumber(input.spindleRpm, 12000, "Spindle RPM"));
  const edgeClearanceMm = parsePositiveNumber(input.edgeClearanceMm, 0.5, "Edge clearance");
  const autoDepth = geometry.summary.depthMm > 0 ? geometry.summary.depthMm : stepdownMm;
  const targetDepthMm = parsePositiveNumber(input.targetDepthMm, autoDepth, "Target depth");

  if (toolDiameterMm >= Math.min(geometry.summary.widthMm, geometry.summary.heightMm)) {
    throw new Error("Tool diameter must be smaller than the model XY envelope.");
  }

  const stepoverMm = Math.min(requestedStepoverMm, round(toolDiameterMm * 0.8));
  const warnings = [];
  if (requestedStepoverMm !== stepoverMm) {
    warnings.push(`Stepover was clamped to ${stepoverMm} mm to stay within 80% of tool diameter.`);
  }
  if (targetDepthMm > Math.max(autoDepth, stepdownMm) * 1.5 && geometry.summary.depthMm > 0) {
    warnings.push("Target depth exceeds the detected model thickness. Verify your work offset and stock setup.");
  }

  return {
    strategy,
    toolDiameterMm,
    stepoverMm,
    stepdownMm,
    safeZMm,
    feedRateMmPerMin,
    plungeRateMmPerMin,
    spindleRpm,
    edgeClearanceMm,
    targetDepthMm,
    warnings
  };
}

function buildToolpath({ geometry, input, sourceFileName }) {
  const parameters = normalizeParameters(input, geometry);
  const topViewPath =
    parameters.strategy === "contour"
      ? buildContourPath(
          geometry.summary.widthMm,
          geometry.summary.heightMm,
          parameters.toolDiameterMm,
          parameters.edgeClearanceMm
        )
      : buildRasterPath(
          geometry.summary.widthMm,
          geometry.summary.heightMm,
          parameters.toolDiameterMm,
          parameters.stepoverMm,
          parameters.edgeClearanceMm
        );

  const depths = buildDepths(parameters.targetDepthMm, parameters.stepdownMm);
  const perLayerTravelMm = calculateTravelLength(topViewPath);
  const estimatedTravelMm = round(perLayerTravelMm * depths.length);
  const estimatedMinutes = round(
    estimatedTravelMm / parameters.feedRateMmPerMin +
      (parameters.targetDepthMm * depths.length) / parameters.plungeRateMmPerMin
  );

  const lines = [
    "%",
    `(ForgePath CAM | ${sourceFileName})`,
    `(Envelope mm: X${formatNumber(geometry.summary.widthMm)} Y${formatNumber(geometry.summary.heightMm)} Z${formatNumber(
      geometry.summary.depthMm
    )})`,
    `(Strategy: ${parameters.strategy})`,
    "G90 G17 G21 G40 G49 G80 G94",
    "G54",
    "T1 M6",
    `S${parameters.spindleRpm} M3`,
    `G0 Z${formatNumber(parameters.safeZMm)}`
  ];

  depths.forEach((depth, index) => {
    const startPoint = topViewPath[0];
    lines.push(`(Depth pass ${index + 1}/${depths.length} @ Z${formatNumber(depth)})`);
    lines.push(`G0 X${formatNumber(startPoint.x)} Y${formatNumber(startPoint.y)}`);
    lines.push(`G1 Z${formatNumber(depth)} F${formatNumber(parameters.plungeRateMmPerMin)}`);

    for (let pointIndex = 1; pointIndex < topViewPath.length; pointIndex += 1) {
      const point = topViewPath[pointIndex];
      lines.push(`G1 X${formatNumber(point.x)} Y${formatNumber(point.y)} F${formatNumber(parameters.feedRateMmPerMin)}`);
    }

    lines.push(`G0 Z${formatNumber(parameters.safeZMm)}`);
  });

  lines.push("M5");
  lines.push("G0 X0 Y0");
  lines.push(`G0 Z${formatNumber(parameters.safeZMm)}`);
  lines.push("M30");
  lines.push("%");

  return {
    ncText: lines.join("\n"),
    parameters: {
      strategy: parameters.strategy,
      toolDiameterMm: round(parameters.toolDiameterMm),
      stepoverMm: round(parameters.stepoverMm),
      stepdownMm: round(parameters.stepdownMm),
      targetDepthMm: round(parameters.targetDepthMm),
      safeZMm: round(parameters.safeZMm),
      feedRateMmPerMin: round(parameters.feedRateMmPerMin),
      plungeRateMmPerMin: round(parameters.plungeRateMmPerMin),
      spindleRpm: parameters.spindleRpm,
      edgeClearanceMm: round(parameters.edgeClearanceMm)
    },
    summary: {
      strategy: parameters.strategy,
      depthLayers: depths.length,
      finalDepthMm: round(parameters.targetDepthMm),
      pathNodes: topViewPath.length,
      estimatedTravelMm,
      estimatedCutTimeMin: estimatedMinutes
    },
    preview: {
      widthMm: geometry.summary.widthMm,
      heightMm: geometry.summary.heightMm,
      paths: [topViewPath]
    },
    warnings: parameters.warnings
  };
}

module.exports = {
  buildToolpath
};
