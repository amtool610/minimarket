# ForgePath CAM

ForgePath CAM is a small Node.js web app that accepts a STEP (`.stp` / `.step`) file and generates a simple NC program from the model envelope.

The app is intentionally lightweight:

- It extracts `CARTESIAN_POINT` data from the STEP file.
- It builds a simple XY envelope and Z depth in millimeters.
- It generates either a raster pocket path or a rectangular contour path.
- It stores recent jobs and lets you download the generated `.nc` file.

This is not a full CAM kernel. It does not understand machining features, fixtures, cutter compensation, or collision checking. Treat the output as a prototype starting point and verify it in simulation before using it on a machine.

## Run

```bash
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

## Routes

- `GET /` - web UI
- `GET /api/jobs` - recent jobs
- `POST /api/jobs` - upload STEP + generate NC
- `GET /api/jobs/:id` - fetch one stored job
- `GET /api/jobs/:id/download.nc` - download generated NC

## Storage

- Generated uploads and NC files: `uploads/`
- Recent job metadata: `data/cam-jobs.json`

## Environment

- `PORT` - HTTP port, default `3000`
- `STORAGE_ROOT` - root directory for `data/` and `uploads/`, default current working directory

## Technical Notes

- STEP units are converted to millimeters when possible.
- Work origin is defined as:
  - `X0 / Y0`: model minimum X and Y
  - `Z0`: model top surface
- Toolpath generation is bounding-box based, not feature aware.
