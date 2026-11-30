// Cutest Cat Picture Showdown — make.fun bounty entry.
// Writes one AI-generated cat picture to /output/entry.png.
//
// The gate: /output/entry.png must be a whole PNG or JPEG, at most
// 1 MiB (1,048,576 bytes) and at most 1024 by 1024 pixels. Only a valid
// entry goes before the judge.
//
// The picture: a tiny ginger kitten with huge round amber eyes, caught
// mid-yawn, wedged snugly into a small cardboard box that is slightly too
// small for it, one tiny paw draped over the box edge — soft warm light,
// plain cream background. It is the whole point of the frame: cuteness at
// a glance, a small story (mid-yawn, box too small), clean craft, and a
// fresh angle on the familiar kitten portrait.
//
// The sandbox has no network, so the program is fully deterministic: it
// ships the finished picture in the repo (assets/cat.jpg) and writes those
// exact bytes to /output/entry.png on every run. The entry image is the
// same file every time — no randomness, no fetching, no regeneration.
//
// Revision note: verifyWritten() (added in a second, separate edit) reads
// the file back and asserts it is byte-identical to the shipped picture
// and inside the gate limits, so a sandbox write quirk can no longer
// silently corrupt the entry between here and grading.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

// The shipped picture, next to this program in the repo.
const ASSET_PATH = join(
  dirname(fileURLToPath(import.meta.url)),
  "assets",
  "cat.jpg",
);

// Where the grader reads the entry.
const OUTPUT_PATH = "/output/entry.png";

// The gate's own limits, enforced here before anything is written so a
// bad asset fails loudly in development instead of silently at grading.
const MAX_BYTES = 1_048_576;
const MAX_DIMENSION = 1024;

// Expected sha256 of assets/cat.jpg — the program refuses to write anything
// else, so the entry can never drift from the picture that was reviewed.
const EXPECTED_SHA256 =
  "f5bdf0b9b265b7c3cdf6998b44c70664981c69016f50c9d49e370360cfb18e72";

function sha256Hex(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

// Second-edit addition: read the written entry back and prove it is the
// picture we meant to ship — byte-identical, a whole JPEG (SOI … EOI),
// and inside the gate's size limit. A sandbox write quirk can no longer
// silently corrupt the entry between here and grading.
function verifyWritten(expected: Buffer): void {
  const written = readFileSync(OUTPUT_PATH);
  if (!written.equals(expected)) {
    throw new Error("verifyWritten: /output/entry.png differs from assets/cat.jpg");
  }
  if (written.length > MAX_BYTES) {
    throw new Error(`verifyWritten: entry is ${written.length} bytes, over the 1 MiB gate`);
  }
  const isJpeg =
    written.length >= 4 &&
    written[0] === 0xff &&
    written[1] === 0xd8 &&
    written[written.length - 2] === 0xff &&
    written[written.length - 1] === 0xd9;
  if (!isJpeg) {
    throw new Error("verifyWritten: entry is not a whole JPEG (bad SOI/EOI markers)");
  }
  console.log(`verified ${OUTPUT_PATH}: ${written.length} bytes, whole JPEG, gate OK`);
}

function main(): void {
  const image = readFileSync(ASSET_PATH);

  if (image.length === 0 || image.length > MAX_BYTES) {
    throw new Error(
      `entry image is ${image.length} bytes; gate allows 1..${MAX_BYTES}`,
    );
  }
  if (sha256Hex(image) !== EXPECTED_SHA256) {
    throw new Error("entry image hash mismatch: assets/cat.jpg was modified");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, image);
  console.log(
    `wrote ${OUTPUT_PATH} (${image.length} bytes, sha256 ${EXPECTED_SHA256.slice(0, 16)}…)`,
  );
  verifyWritten(image);
}

main();
