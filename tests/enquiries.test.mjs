import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../app/api/enquiries/route.ts", import.meta.url), "utf8");

test("enquiry route validates both supported form types and required fields", () => {
  assert.match(source, /\["membership",\s*"contact"\]\.includes\(type\)/);
  assert.match(source, /name\.length\s*>=\s*2/);
  assert.match(source, /emailPattern\.test\(email\)/);
  assert.match(source, /message\.length\s*>=\s*10/);
  assert.match(source, /status:\s*400/);
});

test("enquiry route refuses unconfigured or insecure delivery endpoints", () => {
  assert.match(source, /if\s*\(!endpoint\)/);
  assert.match(source, /destination\.protocol\s*!==\s*"https:"/);
  assert.match(source, /status:\s*503/);
});

test("enquiry route sends a bounded JSON payload and reports failed delivery", () => {
  assert.match(source, /fetch\(destination/);
  assert.match(source, /JSON\.stringify\(\{\s*type,\s*name,\s*email,\s*phone,\s*organization,\s*message\s*\}\)/);
  assert.match(source, /AbortSignal\.timeout\(10000\)/);
  assert.match(source, /status:\s*502/);
});
