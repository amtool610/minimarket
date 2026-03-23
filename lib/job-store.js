const fs = require("fs");
const path = require("path");

const storageRoot = process.env.STORAGE_ROOT || process.cwd();
const dataDir = path.join(storageRoot, "data");
const dbPath = path.join(dataDir, "cam-jobs.json");

function ensureDb() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({ jobs: [] }, null, 2));
  }
}

function readDb() {
  ensureDb();
  const parsed = JSON.parse(fs.readFileSync(dbPath, "utf8"));
  return {
    jobs: Array.isArray(parsed.jobs) ? parsed.jobs : []
  };
}

function writeDb(db) {
  ensureDb();
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

function listJobs(limit = 10) {
  return readDb()
    .jobs.sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))
    .slice(0, limit);
}

function getJob(jobId) {
  return readDb().jobs.find((job) => job.id === jobId) || null;
}

function createJob(record) {
  const db = readDb();
  const job = {
    ...record,
    createdAt: new Date().toISOString()
  };

  db.jobs.unshift(job);
  db.jobs = db.jobs.slice(0, 24);
  writeDb(db);
  return job;
}

module.exports = {
  createJob,
  getJob,
  listJobs
};
