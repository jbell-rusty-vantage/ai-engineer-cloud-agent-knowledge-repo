import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { relative, resolve, sep } from "node:path";
import process from "node:process";
import { createClient } from "@supabase/supabase-js";

export const BUCKET = "matthew-berman-transcripts";
export const PREFIX = "matthew-berman";
const VIDEO_FILE = /^[A-Za-z0-9_-]{11}\.txt$/;
const PAGE = 100;

const args = process.argv.slice(2);

function flag(name, fallback = undefined) {
  const equal = args.find((value) => value.startsWith(`${name}=`));
  if (equal) return equal.slice(name.length + 1);
  const index = args.indexOf(name);
  return index >= 0 ? (args[index + 1]?.startsWith("--") ? true : (args[index + 1] ?? true)) : fallback;
}
export function assertArtifactsOutput(repoRoot, outputPath) {
  const root = resolve(repoRoot);
  const target = resolve(outputPath);
  const artifacts = resolve(root, "artifacts", "runs");
  const rel = relative(artifacts, target);
  if (rel.startsWith("..") || rel.split(sep).includes("..") || rel === "") {
    throw new Error(`Refusing to write transcripts outside artifacts/runs/: ${target}`);
  }
  return target;
}

export function videoIdFromName(name) {
  if (!VIDEO_FILE.test(name)) throw new Error(`Unexpected transcript filename: ${name}`);
  return name.slice(0, -4);
}

function storageClient() {
  const url = process.env.AIENG_DB_URL;
  const key = process.env.AIENG_DB_SECRET_KEY;
  if (!url || !key) throw new Error("AIENG_DB_URL and AIENG_DB_SECRET_KEY are not set. In this cloud environment, list the objects with Supabase MCP execute_sql and knowledge/corpora/matthew-berman/list.sql. The connector can read storage.objects. It cannot return the private file bytes.");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

async function listTranscripts(supabase) {
  const files = [];
  for (let offset = 0; ; offset += PAGE) {
    const { data, error } = await supabase.storage.from(BUCKET).list(PREFIX, {
      limit: PAGE,
      offset,
      sortBy: { column: "name", order: "asc" },
    });
    if (error) throw error;
    const page = data ?? [];
    for (const item of page) {
      if (!item?.name || item.id == null) continue;
      files.push(item);
    }
    if (page.length < PAGE) break;
  }
  return files;
}

async function downloadOne(supabase, file, directory) {
  const videoId = videoIdFromName(file.name);
  const objectPath = `${PREFIX}/${file.name}`;
  const { data, error } = await supabase.storage.from(BUCKET).download(objectPath);
  if (error) throw error;
  const bytes = Buffer.from(await data.arrayBuffer());
  const output = resolve(directory, file.name);
  writeFileSync(output, bytes);
  return {
    video_id: videoId,
    bucket: BUCKET,
    object: objectPath,
    output,
    bytes: bytes.length,
    sha256: createHash("sha256").update(bytes).digest("hex"),
  };
}

async function main() {
  const repoRoot = resolve(import.meta.dirname, "..");
  const output = assertArtifactsOutput(repoRoot, flag("--output", resolve(repoRoot, "artifacts/runs/matthew-berman/transcripts")));
  const only = flag("--video-id");
  const limit = flag("--limit");
  const maximum = limit == null ? Infinity : Number(limit);
  if (limit != null && (!Number.isInteger(maximum) || maximum <= 0)) throw new Error("--limit must be a positive integer");
  mkdirSync(output, { recursive: true });
  const supabase = storageClient();
  const files = (await listTranscripts(supabase)).filter((file) => !only || file.name === `${only}.txt`);
  if (only && files.length === 0) throw new Error(`No transcript named ${PREFIX}/${only}.txt`);
  const selected = files.slice(0, maximum);
  const manifest = [];
  for (const file of selected) manifest.push(await downloadOne(supabase, file, output));
  const manifestPath = resolve(output, "manifest.jsonl");
  writeFileSync(manifestPath, manifest.map((row) => JSON.stringify(row)).join("\n") + (manifest.length ? "\n" : ""));
  process.stdout.write(`${JSON.stringify({
    ok: true,
    bucket: BUCKET,
    listed: files.length,
    downloaded: manifest.length,
    output,
    manifest: manifestPath,
    bytes: manifest.reduce((sum, row) => sum + row.bytes, 0),
  }, null, 2)}\n`);
}

const invoked = process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename);
if (invoked) {
  main().catch((error) => {
    console.error(JSON.stringify({ ok: false, error: error instanceof Error ? error.message : String(error) }, null, 2));
    process.exitCode = 1;
  });
}
