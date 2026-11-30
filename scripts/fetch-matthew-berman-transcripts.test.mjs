import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";
import { assertArtifactsOutput, videoIdFromName } from "./fetch-matthew-berman-transcripts.mjs";

const repo = resolve(import.meta.dirname, "..");

test("accepts an artifacts/runs output directory", () => {
  const target = assertArtifactsOutput(repo, "artifacts/runs/example/matthew-berman");
  assert.equal(target, resolve(repo, "artifacts/runs/example/matthew-berman"));
});

test("refuses a knowledge directory", () => {
  assert.throws(
    () => assertArtifactsOutput(repo, "knowledge/corpora/matthew-berman"),
    /artifacts\/runs/,
  );
});

test("refuses a path that escapes artifacts/runs", () => {
  assert.throws(
    () => assertArtifactsOutput(repo, "artifacts/runs/../knowledge/transcripts"),
    /artifacts\/runs/,
  );
});

test("reads an 11-character video id from the object filename", () => {
  assert.equal(videoIdFromName("_0tz0ft7tW4.txt"), "_0tz0ft7tW4");
  assert.throws(() => videoIdFromName("../secret.txt"), /Unexpected transcript filename/);
});

test("the guard works for a temporary repository root", () => {
  const root = mkdtempSync(join(tmpdir(), "mb-transcripts-"));
  assert.throws(() => assertArtifactsOutput(root, join(root, "transcripts")), /artifacts\/runs/);
});
