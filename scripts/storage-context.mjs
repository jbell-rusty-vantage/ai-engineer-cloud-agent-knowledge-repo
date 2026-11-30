import { createHash } from "node:crypto";
import { existsSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";
import { createClient } from "@supabase/supabase-js";

const ROOT = resolve(import.meta.dirname, "..");
const ARTIFACTS = resolve(ROOT, "artifacts");
const TRANSCRIPT_BUCKET = "ai-engineer-transcripts";
const TRANSCRIPT_PREFIX = "ai-dot-engineer";
const BERMAN_BUCKET = "matthew-berman-transcripts";
const BERMAN_PREFIX = "matthew-berman";
const BERMAN_OBJECT = /^matthew-berman\/[A-Za-z0-9_-]{6,20}\.txt$/;
const PAGE_SIZE = 1000;
const MAX_OBJECTS = 50000;
const OPEN_STATUSES = new Set(["researching", "bundle-ready", "merged"]);
const READ_BUCKETS = new Set([
  "ai-engineer-transcripts",
  "ai-engineer-cloud-bucket",
  "research-reports",
  "capability-bundles",
  "content-derivatives",
  "source-captures",
  "ai-engineer-project-provenance",
  "aieng-workspaces",
  "mission-payloads"
]);
const PREFIX_REQUIRED = new Set(["research-ingestion-intents"]);

const args = process.argv.slice(2);
const command = args[0] && !args[0].startsWith("--") ? args.shift() : "help";

function flag(name, fallback = undefined) {
  const equal = args.find((value) => value.startsWith(`${name}=`));
  if (equal) return equal.slice(name.length + 1);
  const index = args.indexOf(name);
  return index >= 0 ? (args[index + 1]?.startsWith("--") ? true : (args[index + 1] ?? true)) : fallback;
}

function has(name) {
  return args.includes(name) || args.some((value) => value === `${name}=true`);
}

function required(name) {
  const value = flag(name);
  if (!value || value === true) throw new Error(`${name} is required`);
  return String(value);
}

function loadEnvironment() {
  const path = process.env.AI_ENGINEER_ENV_FILE ?? resolve(ROOT, ".env");
  if (existsSync(path) && typeof process.loadEnvFile === "function") process.loadEnvFile(path);
}

function scrub(error) {
  const url = process.env.AIENG_DB_URL ?? "";
  const key = process.env.AIENG_DB_SECRET_KEY ?? "";
  let text = String(error?.message || error);
  if (url) text = text.replaceAll(url, "[url]");
  if (key) text = text.replaceAll(key, "[key]");
  return text.slice(0, 500);
}

function storageClient() {
  const url = process.env.AIENG_DB_URL;
  const key = process.env.AIENG_DB_SECRET_KEY;
  if (!url || !key) throw new Error("AIENG_DB_URL and AIENG_DB_SECRET_KEY are required");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

function output(value) {
  process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
}

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function assertArtifacts(outputPath) {
  const resolved = resolve(ROOT, String(outputPath));
  const rel = relative(ARTIFACTS, resolved);
  if (!rel || rel.startsWith("..") || rel.split(sep).includes("..")) {
    throw new Error("--output must be a file inside artifacts/");
  }
  let current = ARTIFACTS;
  for (const part of dirname(rel).split(sep).filter((part) => part && part !== ".")) {
    current = resolve(current, part);
    if (existsSync(current) && lstatSync(current).isSymbolicLink()) {
      throw new Error("--output resolves through a symlink");
    }
  }
  return resolved;
}

function writeJson(outputPath, value) {
  const resolved = assertArtifacts(outputPath);
  if (existsSync(resolved) && !has("--overwrite")) {
    throw new Error(`Output already exists: ${resolved}; use --overwrite to replace it`);
  }
  const bytes = Buffer.from(`${JSON.stringify(value, null, 2)}\n`);
  mkdirSync(dirname(resolved), { recursive: true });
  writeFileSync(resolved, bytes);
  return { output: resolved, bytes: bytes.length, sha256: sha256(bytes) };
}

function assertBucket(bucket, { allowIntentArchive = false, berman = false } = {}) {
  if (bucket === BERMAN_BUCKET) {
    if (!berman) throw new Error("matthew-berman-transcripts is a different corpus; use berman-next, or list/get with the matthew-berman prefix");
    return;
  }
  if (PREFIX_REQUIRED.has(bucket)) {
    if (!allowIntentArchive) throw new Error(`${bucket} requires --prefix`);
    return;
  }
  if (!READ_BUCKETS.has(bucket)) throw new Error(`Bucket is not on the World's Fair read list: ${bucket}`);
}

function folderPrefix(value) {
  return String(value ?? "").replace(/^\/+|\/+$/g, "");
}

function objectRecord(prefix, item) {
  return {
    name: item.name,
    object: prefix ? `${prefix}/${item.name}` : item.name,
    created_at: item.created_at ?? null,
    updated_at: item.updated_at ?? null,
    bytes: item.metadata?.size ?? null,
    media_type: item.metadata?.mimetype ?? null
  };
}

async function listFiles(supabase, bucket, prefix) {
  const files = [];
  for (let offset = 0; offset < MAX_OBJECTS; offset += PAGE_SIZE) {
    const { data, error } = await supabase.storage.from(bucket).list(prefix, {
      limit: PAGE_SIZE,
      offset,
      sortBy: { column: "name", order: "asc" }
    });
    if (error) throw new Error(scrub(error));
    const page = data ?? [];
    for (const item of page) {
      if (item?.id) files.push(objectRecord(prefix, item));
    }
    if (page.length < PAGE_SIZE) break;
  }
  return files;
}

function compareText(left, right) {
  return String(left ?? "").localeCompare(String(right ?? ""));
}

function sortFiles(files, column, direction) {
  const factor = direction === "asc" ? 1 : -1;
  return [...files].sort((left, right) => {
    const primary = compareText(left[column], right[column]);
    if (primary !== 0) return primary * factor;
    return compareText(left.name, right.name) * factor;
  });
}

function parseCatalog(text) {
  const rows = [];
  for (const line of text.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    if (!line.startsWith("|")) continue;
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    if (cells.length < 7) continue;
    const videoId = cells[0].replace(/^`+|`+$/g, "");
    const published = cells[cells.length - 1];
    if (!/^[A-Za-z0-9_-]{6,20}$/.test(videoId)) continue;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(published)) continue;
    const titleMatch = cells[1].match(/^\[(.+)\]\([^)]+\)$/);
    rows.push({
      video_id: videoId,
      title: titleMatch ? titleMatch[1] : cells[1],
      category: cells[2],
      organization: cells[3],
      published_on: published,
      catalog_index: rows.length
    });
  }
  if (rows.length === 0) throw new Error("Catalog has no video rows");
  return rows;
}

function readLedger(path) {
  if (!existsSync(path)) throw new Error(`Ledger not found: ${path}`);
  const latest = new Map();
  const lines = readFileSync(path, "utf8").split(/\r?\n/);
  lines.forEach((line, index) => {
    if (!line.trim()) return;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      throw new Error(`Invalid ledger JSON at ${path}:${index + 1}`);
    }
    if (!row.video_id) throw new Error(`Ledger line ${index + 1} has no video_id`);
    latest.set(row.video_id, row);
  });
  return latest;
}

function transcriptId(name) {
  if (!name.endsWith(".txt")) return null;
  const videoId = name.slice(0, -4);
  return /^[A-Za-z0-9_-]{6,20}$/.test(videoId) ? videoId : null;
}

async function buckets() {
  const { data, error } = await storageClient().storage.listBuckets();
  if (error) throw new Error(scrub(error));
  output({
    ok: true,
    buckets: (data ?? []).map((bucket) => ({
      id: bucket.id,
      public: bucket.public,
      created_at: bucket.created_at ?? null,
      worlds_fair_read: READ_BUCKETS.has(bucket.id) || PREFIX_REQUIRED.has(bucket.id),
      matthew_berman_read: bucket.id === BERMAN_BUCKET
    }))
  });
}

async function list() {
  const bucket = required("--bucket");
  const prefix = folderPrefix(flag("--prefix", ""));
  const berman = bucket === BERMAN_BUCKET;
  if (berman && prefix !== BERMAN_PREFIX) throw new Error("Matthew Berman list requires --prefix=matthew-berman");
  assertBucket(bucket, { allowIntentArchive: Boolean(prefix), berman });
  const order = flag("--order", "created_at");
  const direction = flag("--direction", "desc");
  if (!["created_at", "updated_at", "name"].includes(order)) throw new Error("--order must be created_at, updated_at, or name");
  if (!["asc", "desc"].includes(direction)) throw new Error("--direction must be asc or desc");
  const files = sortFiles(await listFiles(storageClient(), bucket, prefix), order, direction);
  const limitFlag = flag("--limit");
  let shown = files;
  if (limitFlag && limitFlag !== true) {
    const limit = Number(limitFlag);
    if (!Number.isInteger(limit) || limit <= 0) throw new Error("--limit must be a positive integer");
    shown = files.slice(0, limit);
  }
  const document = {
    schema_version: "ai-engineer-storage-list/1",
    retrieved_at: new Date().toISOString(),
    bucket,
    prefix,
    order,
    direction,
    count: files.length,
    objects: shown
  };
  const outputPath = flag("--output");
  if (!outputPath) {
    output({ ok: true, bucket, prefix, count: files.length, sample: shown.slice(0, 10) });
    return;
  }
  output({ ok: true, bucket, prefix, count: files.length, ...writeJson(outputPath, document) });
}

async function get() {
  const bucket = required("--bucket");
  const objectPath = required("--object").replace(/^\/+/, "");
  const berman = bucket === BERMAN_BUCKET;
  if (berman && !BERMAN_OBJECT.test(objectPath)) {
    throw new Error("Matthew Berman get requires --object=matthew-berman/<video-id>.txt");
  }
  assertBucket(bucket, { allowIntentArchive: objectPath.includes("/"), berman });
  if (objectPath.includes("..") || objectPath.startsWith("/")) throw new Error("Unsafe object path");
  const destination = assertArtifacts(required("--output"));
  if (existsSync(destination) && !has("--overwrite")) {
    throw new Error(`Output already exists: ${destination}; use --overwrite to replace it`);
  }
  const result = await storageClient().storage.from(bucket).download(objectPath);
  if (result.error) throw new Error(scrub(result.error));
  const bytes = Buffer.from(await result.data.arrayBuffer());
  if (berman) {
    if (bytes.length === 0) throw new Error("Transcript is empty");
    try {
      new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch {
      throw new Error("Transcript is not valid UTF-8");
    }
  }
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, bytes);
  output({
    ok: true,
    bucket,
    object: objectPath,
    output: destination,
    bytes: bytes.length,
    sha256: sha256(bytes)
  });
}

async function queue() {
  const catalogPath = resolve(ROOT, required("--catalog"));
  const ledgerPath = resolve(ROOT, required("--ledger"));
  const catalog = parseCatalog(readFileSync(catalogPath, "utf8"));
  const ledger = readLedger(ledgerPath);
  const files = await listFiles(storageClient(), TRANSCRIPT_BUCKET, TRANSCRIPT_PREFIX);
  const transcripts = new Map();
  for (const file of files) {
    const videoId = transcriptId(file.name);
    if (videoId) transcripts.set(videoId, file);
  }

  const open = [...ledger.values()]
    .filter((row) => OPEN_STATUSES.has(row.status))
    .sort((left, right) => compareText(left.recorded_at, right.recorded_at));
  const blocked = [...ledger.values()].filter((row) => row.status === "blocked").map((row) => row.video_id);
  const transmitted = new Set(
    [...ledger.values()].filter((row) => row.status === "transmitted").map((row) => row.video_id)
  );
  const catalogIds = new Set(catalog.map((row) => row.video_id));
  const uncatalogued = [...transcripts.values()]
    .filter((file) => {
      const videoId = transcriptId(file.name);
      return videoId && !catalogIds.has(videoId) && !transmitted.has(videoId);
    })
    .sort((left, right) => compareText(right.created_at, left.created_at) || compareText(right.name, left.name));

  let action = "select";
  let selected = null;
  let dateBasis = null;
  if (open.length > 0) {
    action = "resume";
    const row = open[0];
    const file = transcripts.get(row.video_id) ?? null;
    selected = {
      video_id: row.video_id,
      title: row.title ?? null,
      published_on: row.published_on ?? null,
      status: row.status,
      resume_from: row.resume_from ?? null,
      bundle_id: row.bundle_id ?? null,
      handoff_path: row.handoff_path ?? null,
      pr_url: row.pr_url ?? null,
      bucket: file ? TRANSCRIPT_BUCKET : null,
      object: file?.object ?? null,
      storage_created_at: file?.created_at ?? null
    };
  } else {
    const candidates = catalog
      .filter((row) => transcripts.has(row.video_id) && !transmitted.has(row.video_id) && !blocked.includes(row.video_id))
      .sort((left, right) => {
        if (left.published_on !== right.published_on) return left.published_on < right.published_on ? 1 : -1;
        return right.catalog_index - left.catalog_index;
      });
    const winner = candidates[0];
    if (winner) {
      const file = transcripts.get(winner.video_id);
      dateBasis = "catalog_published";
      selected = {
        video_id: winner.video_id,
        title: winner.title,
        published_on: winner.published_on,
        category: winner.category,
        organization: winner.organization,
        bucket: TRANSCRIPT_BUCKET,
        object: file.object,
        bytes: file.bytes,
        storage_created_at: file.created_at
      };
    } else if (uncatalogued.length > 0) {
      const file = uncatalogued.find((item) => !blocked.includes(transcriptId(item.name)));
      if (file) {
        dateBasis = "storage_created_at";
        selected = {
          video_id: transcriptId(file.name),
          title: null,
          published_on: null,
          bucket: TRANSCRIPT_BUCKET,
          object: file.object,
          bytes: file.bytes,
          storage_created_at: file.created_at
        };
      }
    }
  }

  const document = {
    schema_version: "ai-engineer-video-queue/1",
    retrieved_at: new Date().toISOString(),
    action,
    date_basis: dateBasis,
    selected,
    open: open.map((row) => ({
      video_id: row.video_id,
      status: row.status,
      resume_from: row.resume_from ?? null,
      recorded_at: row.recorded_at ?? null
    })),
    blocked,
    catalog_rows: catalog.length,
    transcripts: transcripts.size,
    transmitted: transmitted.size,
    uncatalogued_transcripts: uncatalogued.length,
    newest_uncatalogued_storage_created_at: uncatalogued[0]?.created_at ?? null,
    rule: "Resume an open ledger video before selecting. Otherwise choose the newest catalog Published date that still has a transcript and is not transmitted. Storage created_at is not a publication date and is used only after dated catalog videos are exhausted."
  };
  const outputPath = flag("--output");
  if (!outputPath) {
    output({ ok: selected !== null || action === "resume", ...document });
    return;
  }
  output({
    ok: selected !== null,
    action,
    video_id: selected?.video_id ?? null,
    published_on: selected?.published_on ?? null,
    date_basis: dateBasis,
    ...writeJson(outputPath, document)
  });
}

function readOrder(path) {
  if (!existsSync(path)) throw new Error(`Publication order not found: ${path}`);
  const rows = [];
  readFileSync(path, "utf8").split(/\r?\n/).forEach((line, index) => {
    if (!line.trim()) return;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      throw new Error(`Invalid publication-order JSON at ${path}:${index + 1}`);
    }
    if (!/^[A-Za-z0-9_-]{6,20}$/.test(row.video_id ?? "")) {
      throw new Error(`Publication order line ${index + 1} has no video_id`);
    }
    if (!Number.isInteger(row.oldest_first_index) || row.oldest_first_index < 1) {
      throw new Error(`Publication order line ${index + 1} has no oldest_first_index`);
    }
    rows.push(row);
  });
  if (rows.length === 0) throw new Error("Publication order has no videos");
  return rows.sort((left, right) => left.oldest_first_index - right.oldest_first_index || compareText(left.video_id, right.video_id));
}

async function bermanNext() {
  const orderPath = resolve(ROOT, flag("--order", "knowledge/ledger/matthew-berman/publication-order.jsonl"));
  const ledgerPath = resolve(ROOT, flag("--ledger", "knowledge/ledger/matthew-berman/videos.jsonl"));
  const order = readOrder(orderPath);
  const ledger = existsSync(ledgerPath) ? readLedger(ledgerPath) : new Map();
  const files = await listFiles(storageClient(), BERMAN_BUCKET, BERMAN_PREFIX);
  const transcripts = new Map();
  for (const file of files) {
    const videoId = transcriptId(file.name);
    if (videoId) transcripts.set(videoId, file);
  }
  const open = [...ledger.values()]
    .filter((row) => row.status === "summarizing")
    .sort((left, right) => compareText(left.recorded_at, right.recorded_at));
  const blocked = [...ledger.values()].filter((row) => row.status === "blocked").map((row) => row.video_id);
  const reported = new Set(
    [...ledger.values()].filter((row) => row.status === "reported").map((row) => row.video_id)
  );
  const orderedIds = new Set(order.map((row) => row.video_id));
  const unordered = [...transcripts.keys()].filter((videoId) => !orderedIds.has(videoId)).sort(compareText);

  let action = "select";
  let selected = null;
  if (open.length > 0) {
    action = "resume";
    const row = open[0];
    const file = transcripts.get(row.video_id) ?? null;
    const queued = order.find((item) => item.video_id === row.video_id) ?? null;
    selected = {
      video_id: row.video_id,
      title: row.title ?? queued?.title ?? null,
      published_on: row.published_on ?? null,
      oldest_first_index: queued?.oldest_first_index ?? null,
      status: row.status,
      resume_from: row.resume_from ?? null,
      bundle_id: row.bundle_id ?? null,
      bucket: file ? BERMAN_BUCKET : null,
      object: file?.object ?? null,
      bytes: file?.bytes ?? null,
      storage_created_at: file?.created_at ?? null
    };
  } else {
    const winner = order.find((row) => transcripts.has(row.video_id) && !reported.has(row.video_id) && !blocked.includes(row.video_id));
    if (winner) {
      const file = transcripts.get(winner.video_id);
      selected = {
        video_id: winner.video_id,
        title: winner.title ?? null,
        published_on: null,
        oldest_first_index: winner.oldest_first_index,
        bucket: BERMAN_BUCKET,
        object: file.object,
        bytes: file.bytes,
        storage_created_at: file.created_at
      };
    }
  }

  const document = {
    schema_version: "matthew-berman-video-queue/1",
    retrieved_at: new Date().toISOString(),
    action,
    date_basis: "uploads_playlist_oldest_first",
    selected,
    open: open.map((row) => ({
      video_id: row.video_id,
      status: row.status,
      resume_from: row.resume_from ?? null,
      recorded_at: row.recorded_at ?? null
    })),
    blocked,
    order_rows: order.length,
    transcripts: transcripts.size,
    reported: reported.size,
    unordered_transcripts: unordered,
    rule: "Resume a summarizing video before selecting. Otherwise take the smallest oldest_first_index that still has a transcript and is not reported or blocked. The index is the YouTube uploads playlist reversed. Storage created_at is not a publication date. published_on comes from the watch page during the session. Do not select an unordered transcript."
  };
  const outputPath = flag("--output");
  if (!outputPath) {
    output({ ok: selected !== null, ...document });
    return;
  }
  output({
    ok: selected !== null,
    action,
    video_id: selected?.video_id ?? null,
    oldest_first_index: selected?.oldest_first_index ?? null,
    ...writeJson(outputPath, document)
  });
}

function help() {
  output({
    commands: ["buckets", "list", "get", "queue", "berman-next"],
    read_buckets: [...READ_BUCKETS],
    matthew_berman_bucket: BERMAN_BUCKET,
    notes: [
      "Read-only. Uses AIENG_DB_URL and AIENG_DB_SECRET_KEY. Does not open Postgres.",
      "get and list --output write only inside artifacts/.",
      "queue reads the Drive catalog file and knowledge/ledger/videos.jsonl. It does not read matthew-berman-transcripts.",
      "berman-next reads knowledge/ledger/matthew-berman/publication-order.jsonl and videos.jsonl."
    ]
  });
}

const commands = { buckets, list, get, queue, "berman-next": bermanNext, help };

try {
  loadEnvironment();
  const run = commands[command];
  if (!run) throw new Error(`Unknown command: ${command}`);
  await run();
} catch (error) {
  process.stderr.write(`${scrub(error)}\n`);
  process.exit(1);
}
