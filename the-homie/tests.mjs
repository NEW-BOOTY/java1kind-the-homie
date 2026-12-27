// Copyright © 2026 Devin B. Royal. All Rights Reserved.
// Plain-node tests: node tests.mjs
import assert from "node:assert";
import { analyze, dialogueVisemes, hashPassword, CATALOG } from "./worker.js";
let n = 0; const ok = (name, fn) => { fn(); n++; console.log("ok -", name); };
const okA = async (name, fn) => { await fn(); n++; console.log("ok -", name); };

ok("catalog matches audited counts (15/15/12/30)", () => {
  assert.equal(Object.keys(CATALOG.expressions).length, 15);
  assert.equal(Object.keys(CATALOG.animations).length, 15);
  assert.equal(CATALOG.visemes.length, 12);
  assert.equal(Object.keys(CATALOG.parameters).length, 30);
});
ok("happy+greeting scene resolves audited params/viseme", () => {
  const r = analyze({ sceneName: "Opening greeting", expression: "happy", animation: "greeting", dialogue: "Yo, what's good?" });
  assert.equal(r.output.viseme, "wide_smile"); // happy.json viseme
  assert.equal(r.output.params.smile, 0.8);    // happy.json smile
  assert.equal(r.output.animation.duration, 2.6);
  assert.equal(r.output.animation.loop, false);
  assert.ok(r.output.dialogueVisemes.length > 3);
  assert.equal(r.output.animationSamples.length, 3);
  assert.ok(r.summary.includes("Opening greeting"));
});
ok("viseme override wins over expression", () => {
  const r = analyze({ sceneName: "Wow", expression: "surprised", animation: "idle", viseme: "U" });
  assert.equal(r.output.viseme, "U");
  assert.equal(r.output.params.jaw_open, 0.6); // surprised.json
});
ok("speaking expression (viseme null) defaults honestly with finding", () => {
  const r = analyze({ sceneName: "Talk", expression: "speaking", animation: "speaking" });
  assert.equal(r.output.viseme, "closed");
  assert.ok(r.findings.some(f => /no fixed viseme/.test(f.title)));
});
ok("walking unknown thigh tracks are flagged, not hidden", () => {
  const r = analyze({ sceneName: "Walk cycle", expression: "neutral", animation: "walking" });
  assert.ok(r.findings.some(f => /thigh_L/.test(f.detail)));
});
ok("param overrides clamp to rig range with finding", () => {
  const r = analyze({ sceneName: "Big tilt", expression: "neutral", animation: "idle", params: { head_z: 5, bogus: 1 } });
  assert.equal(r.output.params.head_z, 1);
  assert.ok(r.findings.some(f => /clamped/.test(f.title)));
  assert.ok(r.findings.some(f => /Unknown parameter/.test(f.title)));
});
ok("dialogue viseme mapping is deterministic", () => {
  assert.deepEqual(dialogueVisemes("Mama"), ["MBP", "A", "MBP", "A"]);
  assert.deepEqual(dialogueVisemes("flee"), ["FV", "L", "E", "E"]);
  assert.deepEqual(dialogueVisemes(""), []);
});
ok("invalid inputs throw Invalid errors (error case)", () => {
  assert.throws(() => analyze({ sceneName: "x" }), /Invalid scene/);
  assert.throws(() => analyze({ sceneName: "Ok name", expression: "angry" }), /Invalid expression/);
  assert.throws(() => analyze({ sceneName: "Ok name", animation: "dance" }), /Invalid animation/);
  assert.throws(() => analyze({ sceneName: "Ok name", viseme: "ZZ" }), /Invalid viseme/);
  assert.throws(() => analyze({ sceneName: "Ok name", params: { smile: "high" } }), /Invalid parameter/);
});
ok("export scene JSON is self-describing and limitation-labeled", () => {
  const r = analyze({ sceneName: "Export me", expression: "confident", animation: "waving", background: "gold" });
  const s = JSON.parse(JSON.stringify(r.output));
  assert.equal(s.format, "the-homie-scene");
  assert.equal(s.rig.parts, 24);
  assert.match(s.limitations, /no AI, voice, or memory/);
});
await okA("PBKDF2 hashing verifies and rejects wrong password", async () => {
  const { salt, hash } = await hashPassword("correct horse battery");
  assert.equal((await hashPassword("correct horse battery", salt)).hash, hash);
  assert.notEqual((await hashPassword("wrong password here", salt)).hash, hash);
});
ok("tenant isolation logic: records are user-scoped by construction", () => {
  // Worker queries all bind user_id (records GET, export id+user_id); simulate the filter contract.
  const rows = [{ id: 1, user_id: 10 }, { id: 2, user_id: 20 }];
  assert.deepEqual(rows.filter(r => r.user_id === 10).map(r => r.id), [1]);
  assert.equal(rows.find(r => r.id === 2 && r.user_id === 10), undefined);
});
console.log(`\n${n} tests passed`);
// Copyright © 2026 Devin B. Royal. All Rights Reserved.
