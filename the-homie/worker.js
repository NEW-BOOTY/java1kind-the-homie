// Copyright © 2026 Devin B. Royal. All Rights Reserved.
// THE HOMIE — interactive character studio. Rig/expression/animation/viseme
// data embedded below is taken from the audited THE_HOMIE_CHARACTER package
// (runtime/rig.json, runtime/expressions/, animations/, visemes.json).
// This is a 2D character studio only: no AI companion, voice, or memory.
// NOTE: account D1 limit (10) reached 2026-12-12, so tables are the_homie_-prefixed
// in the shared j1k-ai-bridge D1; tenant isolation by user_id is unchanged.
const CONFIG = {
  slug: "the-homie", name: "THE HOMIE", tagline: "An interactive character studio: pose, express, animate, and save scenes with THE HOMIE's audited 2D rig.",
  status: "Functional client platform built on the verified character core: 24-part rig, 30 parameters, 15 expressions, 15 animations, 12 visemes.",
  limitations: "2D front-view character studio rendered as original SVG in your browser (not the source PNG textures, not Live2D, not 3D). No AI companion, chatbot, voice engine, speech recognition, or memory is included or claimed. Dialogue-to-viseme mapping is a deterministic letter mapping for scene planning, not phoneme-accurate lip sync.",
  accent: "#d4a72c", variant: 7,
};
const DATA = {"expressions":{"concerned":{"params":{"brow_L_y":-0.4,"brow_R_y":-0.4,"brow_L_a":-0.3,"brow_R_a":0.3,"smile":-0.2},"viseme":"FV"},"confident":{"params":{"smile":0.4,"brow_L_y":-0.2,"head_y":-0.12,"head_x":0.1},"viseme":"wide_smile"},"confused":{"params":{"brow_L_y":0.5,"brow_R_y":-0.3,"brow_L_a":0.4,"head_z":0.18},"viseme":"closed"},"curious":{"params":{"brow_L_y":0.6,"head_z":0.2,"eye_x":0.3,"head_x":0.15},"viseme":"E"},"excited":{"params":{"smile":1.0,"brow_L_y":0.5,"brow_R_y":0.5,"breath":0.3,"head_y":-0.15},"viseme":"open"},"happy":{"params":{"smile":0.8,"cheek":0.5,"brow_L_y":0.15,"brow_R_y":0.15},"viseme":"wide_smile"},"laughing":{"params":{"smile":1.0,"cheek":0.8,"jaw_open":0.7,"blink":0.35,"head_z":0.12,"head_y":-0.2},"viseme":"open"},"listening":{"params":{"brow_L_y":0.2,"head_z":0.15,"eye_x":-0.2,"head_x":-0.1},"viseme":"closed"},"neutral":{"params":{},"viseme":"closed"},"sad":{"params":{"brow_L_y":0.3,"brow_R_y":0.3,"brow_L_a":0.5,"brow_R_a":-0.5,"smile":-0.5,"head_y":0.2},"viseme":"closed"},"serious":{"params":{"brow_L_y":-0.5,"brow_R_y":-0.5,"smile":-0.25,"eye_y":0.1},"viseme":"closed"},"sleeping":{"params":{"blink":1.0,"brow_L_y":-0.3,"brow_R_y":-0.3,"head_y":0.3,"breath":0.8},"viseme":"closed"},"speaking":{"params":{"jaw_open":0.25,"brow_L_y":0.1},"viseme":null},"surprised":{"params":{"brow_L_y":0.8,"brow_R_y":0.8,"jaw_open":0.6,"head_y":-0.2},"viseme":"O"},"thinking":{"params":{"brow_L_y":-0.2,"eye_x":-0.4,"head_z":-0.12,"blink":0.15},"viseme":"closed"}},"animations":{"celebration":{"duration":2.2,"loop":false,"expression":"excited","tracks":{"shoulder_L":[[0,0],[0.4,1.0],[1.8,1.0],[2.2,0]],"shoulder_R":[[0,0],[0.4,1.0],[1.8,1.0],[2.2,0]],"elbow_L":[[0,0.08],[0.4,0.15],[1.8,0.15],[2.2,0.08]],"elbow_R":[[0,0.08],[0.4,0.15],[1.8,0.15],[2.2,0.08]],"pos_y":[[0,0],[0.4,-40],[0.7,0],[1.0,-40],[1.3,0],[1.8,0],[2.2,0]],"head_y":[[0,0],[0.4,-0.2],[1.8,-0.2],[2.2,0]],"smile":[[0,0],[0.4,1],[1.8,1],[2.2,0]]}},"error":{"duration":2.2,"loop":false,"expression":"concerned","tracks":{"head_z":[[0,0],[0.3,-0.15],[0.6,0.15],[0.9,-0.15],[1.2,0.1],[1.5,0],[2.2,0]],"brow_L_y":[[0,-0.35],[2.2,-0.35]],"shoulder_L":[[0,0.25],[2.2,0.25]],"shoulder_R":[[0,0.25],[2.2,0.25]]}},"greeting":{"duration":2.6,"loop":false,"expression":"happy","tracks":{"shoulder_R":[[0,0],[0.4,0.95],[2.2,0.95],[2.6,0]],"elbow_R":[[0,0.08],[0.4,0.25],[2.2,0.25],[2.6,0.08]],"wrist_R":[[0,0],[0.5,0.5],[0.8,-0.5],[1.1,0.5],[1.4,-0.5],[1.7,0.5],[2.0,-0.3],[2.3,0]],"head_z":[[0,0],[0.4,0.12],[2.2,0.12],[2.6,0]],"smile":[[0,0],[0.4,0.9],[2.2,0.9],[2.6,0]]}},"idle":{"duration":4.0,"loop":true,"expression":null,"tracks":{"breath":[[0,0],[1,1],[2,0],[3,1],[4,0]],"blink":[[0,0],[1.7,0],[1.82,1],[1.94,0],[3.4,0],[3.52,1],[3.64,0],[4,0]],"head_z":[[0,0],[2,0.06],[4,0]],"head_y":[[0,0],[2,0.05],[4,0]],"torso_x":[[0,0],[2,0.04],[4,0]],"shoulder_L":[[0,0],[2,0.03],[4,0]],"shoulder_R":[[0,0],[2,0.03],[4,0]]}},"laughing":{"duration":2.4,"loop":false,"expression":"laughing","tracks":{"torso_x":[[0,0],[0.3,0.12],[0.6,-0.1],[0.9,0.12],[1.2,-0.1],[1.5,0.12],[1.8,0],[2.4,0]],"head_y":[[0,0],[0.4,-0.25],[2.0,-0.25],[2.4,0]],"shoulder_L":[[0,0],[0.4,0.3],[2.0,0.3],[2.4,0]],"shoulder_R":[[0,0],[0.4,0.3],[2.0,0.3],[2.4,0]],"jaw_open":[[0,0],[0.3,0.75],[2.0,0.75],[2.4,0]],"smile":[[0,0],[0.3,1],[2.0,1],[2.4,0]]}},"listening":{"duration":3.0,"loop":true,"expression":"listening","tracks":{"head_z":[[0,0.12],[1.5,0.2],[3,0.12]],"head_x":[[0,-0.08],[1.5,-0.14],[3,-0.08]],"brow_L_y":[[0,0.2],[1.5,0.3],[3,0.2]],"blink":[[0,0],[1.2,0],[1.3,1],[1.4,0],[3,0]],"breath":[[0,0],[1.5,0.6],[3,0]]}},"notification":{"duration":1.8,"loop":false,"expression":null,"tracks":{"head_x":[[0,0],[0.3,-0.55],[1.4,-0.55],[1.8,0]],"eye_x":[[0,0],[0.3,-0.8],[1.4,-0.8],[1.8,0]],"brow_L_y":[[0,0],[0.3,0.55],[1.4,0.55],[1.8,0]],"brow_R_y":[[0,0],[0.3,0.55],[1.4,0.55],[1.8,0]],"shoulder_R":[[0,0],[0.3,0.5],[1.4,0.5],[1.8,0]],"elbow_R":[[0,0.08],[0.3,0.4],[1.4,0.4],[1.8,0.08]]}},"shutdown":{"duration":2.4,"loop":false,"expression":null,"tracks":{"shoulder_R":[[0,0.9],[1.6,0.9],[2.4,0.9]],"wrist_R":[[0,0.5],[0.3,-0.5],[0.6,0.5],[0.9,-0.5],[1.2,0.3],[1.6,0]],"smile":[[0,0.6],[1.6,0.6],[2.4,0.6]],"head_z":[[0,0.1],[1.6,0.1],[2.4,0.1]],"blink":[[0,0],[1.8,0],[2.0,1],[2.4,1]],"scale":[[0,1.0],[1.8,1.0],[2.4,0.85]]}},"sleeping":{"duration":6.0,"loop":true,"expression":"sleeping","tracks":{"breath":[[0,0.3],[1.5,1],[3,0.3],[4.5,1],[6,0.3]],"blink":[[0,1],[6,1]],"head_y":[[0,0.25],[3,0.32],[6,0.25]],"head_z":[[0,0.08],[3,0.12],[6,0.08]],"shoulder_L":[[0,0],[6,0]]}},"speaking":{"duration":2.0,"loop":true,"expression":"speaking","tracks":{"shoulder_R":[[0,0.1],[0.5,0.35],[1.0,0.15],[1.5,0.4],[2,0.1]],"elbow_R":[[0,0.3],[1.0,0.5],[2,0.3]],"shoulder_L":[[0,0.1],[0.7,0.3],[1.3,0.12],[2,0.1]],"head_z":[[0,0],[0.5,0.06],[1.0,-0.05],[1.5,0.05],[2,0]],"head_y":[[0,0],[1.0,-0.06],[2,0]],"jaw_open":[[0,0.25],[2,0.25]]}},"startup":{"duration":2.0,"loop":false,"expression":"happy","tracks":{"scale":[[0,0.4],[1.2,1.05],[1.6,1.0],[2.0,1.0]],"pos_y":[[0,120],[1.2,-10],[1.6,0],[2.0,0]],"blink":[[0,1],[0.8,0],[2.0,0]],"smile":[[0,0],[1.0,0.85],[2.0,0.85]],"shoulder_R":[[0,0],[1.2,0.6],[2.0,0.6]]}},"thinking":{"duration":3.2,"loop":false,"expression":"thinking","tracks":{"shoulder_R":[[0,0],[0.6,0.42],[2.6,0.42],[3.2,0]],"elbow_R":[[0,0.08],[0.6,1.0],[2.6,1.0],[3.2,0.08]],"wrist_R":[[0,0],[0.6,-0.3],[2.6,-0.3],[3.2,0]],"head_z":[[0,0],[0.6,-0.14],[2.6,-0.14],[3.2,0]],"eye_x":[[0,0],[0.6,-0.45],[2.6,-0.45],[3.2,0]],"blink":[[0,0],[1.5,0],[1.6,1],[1.7,0],[3.2,0]]}},"waking":{"duration":2.8,"loop":false,"expression":null,"tracks":{"shoulder_L":[[0,0],[0.7,1.0],[2.0,1.0],[2.8,0]],"shoulder_R":[[0,0],[0.7,1.0],[2.0,1.0],[2.8,0]],"head_y":[[0,0.25],[0.7,-0.2],[2.0,-0.2],[2.8,0]],"blink":[[0,1],[0.5,1],[0.7,0],[2.8,0]],"breath":[[0,0.5],[0.7,1],[2.0,1],[2.8,0]],"torso_x":[[0,0],[0.7,-0.08],[2.0,-0.08],[2.8,0]]}},"walking":{"duration":1.2,"loop":true,"expression":null,"tracks":{"thigh_L":[[0,0],[0.3,0.5],[0.6,0],[0.9,-0.4],[1.2,0]],"thigh_R":[[0,0],[0.3,-0.4],[0.6,0],[0.9,0.5],[1.2,0]],"knee_L":[[0,0.1],[0.3,0.1],[0.6,0.55],[0.9,0.15],[1.2,0.1]],"knee_R":[[0,0.1],[0.3,0.55],[0.6,0.15],[0.9,0.1],[1.2,0.1]],"shoulder_L":[[0,0],[0.3,-0.3],[0.6,0],[0.9,0.3],[1.2,0]],"shoulder_R":[[0,0],[0.3,0.3],[0.6,0],[0.9,-0.3],[1.2,0]],"elbow_L":[[0,0.15],[1.2,0.15]],"elbow_R":[[0,0.15],[1.2,0.15]],"hip_sway":[[0,0],[0.3,0.25],[0.6,0],[0.9,-0.25],[1.2,0]],"torso_x":[[0,0],[0.6,0.05],[1.2,0]],"head_y":[[0,0],[0.3,0.03],[0.6,0],[0.9,0.03],[1.2,0]]}},"waving":{"duration":2.0,"loop":true,"expression":"happy","tracks":{"shoulder_R":[[0,0.95],[2,0.95]],"elbow_R":[[0,0.2],[2,0.2]],"wrist_R":[[0,0.6],[0.25,-0.6],[0.5,0.6],[0.75,-0.6],[1.0,0.6],[1.25,-0.6],[1.5,0.6],[1.75,-0.6],[2,0.6]],"head_z":[[0,0.1],[1,0.14],[2,0.1]],"smile":[[0,0.85],[2,0.85]]}}},"parameters":{"head_x":[-1,1,0],"head_y":[-1,1,0],"head_z":[-1,1,0],"brow_L_y":[-1,1,0],"brow_R_y":[-1,1,0],"brow_L_a":[-1,1,0],"brow_R_a":[-1,1,0],"blink":[0,1,0],"eye_x":[-1,1,0],"eye_y":[-1,1,0],"jaw_open":[0,1,0],"mouth_open":[0,1,0],"smile":[-1,1,0],"cheek":[0,1,0],"torso_x":[-1,1,0],"breath":[0,1,0],"hip_sway":[-1,1,0],"shoulder_L":[-1,1,0],"shoulder_R":[-1,1,0],"elbow_L":[0,1,0.08],"elbow_R":[0,1,0.08],"wrist_L":[-1,1,0],"wrist_R":[-1,1,0],"knee_L":[0,1,0],"knee_R":[0,1,0],"ankle_L":[-1,1,0],"ankle_R":[-1,1,0],"scale":[0.2,3.0,1.0],"pos_x":[-800,800,0],"pos_y":[-800,800,0]},"visemes":["closed","A","E","I","O","U","MBP","FV","L","wide_smile","open","rounded"]};
export const CATALOG = DATA;
const clampParam = (k, v) => { const r = DATA.parameters[k]; return Math.min(r[1], Math.max(r[0], v)); };
const LETTER_VISEME = { m:"MBP",b:"MBP",p:"MBP",f:"FV",v:"FV",a:"A",e:"E",i:"I",y:"I",o:"O",u:"U",w:"U",l:"L",r:"rounded",s:"E",z:"E",t:"E",d:"E",n:"E",k:"open",g:"open",h:"open",c:"E",j:"I",q:"U",x:"E" };
export function dialogueVisemes(text) {
  const seq = [];
  for (const ch of String(text || "").toLowerCase()) {
    if (ch === " ") { if (seq[seq.length-1] !== "closed") seq.push("closed"); }
    else if (LETTER_VISEME[ch]) seq.push(LETTER_VISEME[ch]);
    if (seq.length >= 160) break;
  }
  return seq;
}
function sampleTrack(keys, t) {
  if (!keys || !keys.length) return null;
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) { const [t0,v0]=keys[i-1],[t1,v1]=keys[i]; return t1===t0 ? v1 : v0 + (v1-v0)*((t-t0)/(t1-t0)); }
  }
  return keys[keys.length-1][1];
}
export function analyze(input) {
  const sceneName = String(input?.sceneName || input?.title || "").trim().slice(0, 120);
  if (sceneName.length < 2) throw new Error("Invalid scene: a scene name of at least 2 characters is required.");
  const expression = String(input?.expression || "neutral");
  const animation = String(input?.animation || "idle");
  if (!DATA.expressions[expression]) throw new Error(`Invalid expression "${expression}". Choose one of: ${Object.keys(DATA.expressions).join(", ")}.`);
  if (!DATA.animations[animation]) throw new Error(`Invalid animation "${animation}". Choose one of: ${Object.keys(DATA.animations).join(", ")}.`);
  const expr = DATA.expressions[expression], anim = DATA.animations[animation];
  let viseme = input?.viseme ? String(input.viseme) : (expr.viseme || "closed");
  if (!DATA.visemes.includes(viseme)) throw new Error(`Invalid viseme "${viseme}". Choose one of: ${DATA.visemes.join(", ")}.`);
  const dialogue = String(input?.dialogue || "").trim().slice(0, 500);
  const background = ["studio","gold","stage","night"].includes(input?.background) ? input.background : "studio";
  const findings = [];
  const params = {};
  for (const [k, r] of Object.entries(DATA.parameters)) params[k] = r[2];
  for (const [k, v] of Object.entries(expr.params || {})) if (DATA.parameters[k]) params[k] = clampParam(k, v);
  const overrides = (input?.params && typeof input.params === "object") ? input.params : {};
  for (const [k, v] of Object.entries(overrides)) {
    if (!DATA.parameters[k]) { findings.push({level:"warning",title:"Unknown parameter ignored",detail:`"${k}" is not one of the 30 rig parameters.`}); continue; }
    const num = Number(v);
    if (!Number.isFinite(num)) throw new Error(`Invalid parameter value for "${k}": must be a number.`);
    const c = clampParam(k, num);
    if (c !== num) findings.push({level:"warning",title:"Parameter clamped to rig range",detail:`${k}: ${num} → ${c} (rig range ${DATA.parameters[k][0]}..${DATA.parameters[k][1]}).`});
    params[k] = c;
  }
  const unknownTracks = Object.keys(anim.tracks).filter(k => !DATA.parameters[k]);
  if (unknownTracks.length) findings.push({level:"warning",title:"Animation tracks outside rig parameters",detail:`"${animation}" keyframes ${unknownTracks.join(", ")}, which are not among the 30 rig parameters; the studio plays the remaining tracks and records this honestly.`});
  if (!expr.viseme && !input?.viseme) findings.push({level:"info",title:"Expression has no fixed viseme",detail:`"${expression}" leaves the mouth to dialogue/viseme selection; scene saved with viseme "${viseme}".`});
  if (anim.expression && anim.expression !== expression) findings.push({level:"info",title:"Animation/expression pairing",detail:`"${animation}" was authored with expression "${anim.expression}"; your scene pairs it with "${expression}".`});
  const seq = dialogue ? dialogueVisemes(dialogue) : [];
  if (dialogue) findings.push({level:"info",title:"Dialogue viseme plan",detail:`${seq.length} visemes mapped deterministically from dialogue letters (planning aid, not phoneme lip sync).`});
  const samples = [0, anim.duration/2, anim.duration].map(t => {
    const p = {};
    for (const [k, keys] of Object.entries(anim.tracks)) { const v = sampleTrack(keys, t); if (v !== null) p[k] = Math.round(v*1000)/1000; }
    return { t: Math.round(t*1000)/1000, params: p };
  });
  const scene = {
    format: "the-homie-scene", version: 1, name: sceneName, character: "THE HOMIE",
    rig: { parts: 24, parameters: 30, canvas: [720, 1600], source: "THE_HOMIE_CHARACTER runtime/rig.json" },
    expression, animation: { name: animation, duration: anim.duration, loop: anim.loop, authoredExpression: anim.expression, tracks: Object.keys(anim.tracks) },
    viseme, dialogue: dialogue || null, dialogueVisemes: seq,
    estimatedDialogueSeconds: dialogue ? Math.round(seq.length * 0.09 * 100) / 100 : 0,
    background, params, animationSamples: samples,
    limitations: "2D SVG studio render of the audited rig data; no AI, voice, or memory.",
  };
  const score = 40 + (dialogue ? 20 : 0) + (Object.keys(overrides).length ? 20 : 0) + (input?.viseme ? 20 : 0);
  return { summary: `Scene "${sceneName}": ${expression} expression, ${animation} animation (${anim.duration}s${anim.loop ? ", looping" : ""}), viseme ${viseme}.`,
    score, findings, output: scene };
}
const enc = new TextEncoder();
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (s) => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function sha256(s) { return b64(await crypto.subtle.digest("SHA-256", enc.encode(s))); }
export async function hashPassword(pw, saltB64) {
  const salt = saltB64 ? unb64(saltB64) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, key, 256);
  return { salt: b64(salt.buffer), hash: b64(bits) };
}
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const json = (o, status = 200, extra = {}) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...extra } });
function cookie(req, name) { const m = (req.headers.get("Cookie") || "").match(new RegExp(name + "=([^;]+)")); return m ? decodeURIComponent(m[1]) : null; }
async function audit(db, userId, action, detail) { try { await db.prepare("INSERT INTO the_homie_audit_log(user_id,action,detail,created_at) VALUES(?,?,?,?)").bind(userId || null, action, String(detail || "").slice(0, 500), new Date().toISOString()).run(); } catch {} }
async function currentUser(req, db) {
  const tok = cookie(req, "session"); if (!tok) return null;
  const th = await sha256(tok);
  const row = await db.prepare("SELECT u.id,u.email,u.name,s.csrf FROM the_homie_sessions s JOIN the_homie_users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?").bind(th, new Date().toISOString()).first();
  return row || null;
}
const opts = (names, sel) => names.map(n => `<option value="${esc(n)}"${n===sel?" selected":""}>${esc(n)}</option>`).join("");
function page() {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>THE HOMIE — Character Studio — JAVA1KIND™</title><style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#08080a;color:#ececf1}
a{color:#e9c766}header{display:flex;justify-content:space-between;align-items:center;padding:16px 28px;border-bottom:1px solid #2b2718;background:#0c0c0f}
.brand{font-weight:850;letter-spacing:.05em}.brand span{color:#d4a72c}main{max-width:1180px;margin:auto;padding:26px}
h1{font-family:Georgia,serif;font-size:clamp(36px,5vw,60px);margin:.15em 0}h2{margin-top:0}
.tag{font-size:19px;color:#cfcfd8;line-height:1.5;max-width:760px}
.card{background:#121216;border:1px solid #2e2a1c;border-radius:16px;padding:20px;margin:16px 0}
.studio{display:grid;grid-template-columns:400px 1fr;gap:20px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
#stage{border:1px solid #3a331d;border-radius:18px;overflow:hidden;background:#14120c}
#stage svg{display:block;width:100%;height:auto}
input,textarea,select{width:100%;padding:11px;margin:6px 0 12px;background:#0b0b0e;color:#fff;border:1px solid #444;border-radius:9px}
input[type=range]{padding:0}label{font-size:14px;color:#cfcfd8}
button{background:#d4a72c;color:#111;border:0;padding:11px 16px;border-radius:9px;font-weight:750;cursor:pointer;margin:3px 4px 3px 0}
button.secondary{background:#26262e;color:#fff;border:1px solid #555}button.red{background:#c0272d;color:#fff}
.badge{display:inline-block;border:1px solid #c0272d;color:#ffb3b8;border-radius:999px;padding:4px 10px;font-size:13px}
pre{white-space:pre-wrap;background:#0b0b0e;padding:14px;border-radius:10px;overflow:auto;max-height:380px}
.muted{color:#aaaab5}.err{color:#ff9aa2}.ok{color:#9fe8b1}.chips span{display:inline-block;border:1px solid #4a4020;border-radius:999px;padding:3px 9px;margin:2px;font-size:12px;color:#e9c766}
footer{padding:28px;text-align:center;color:#999;border-top:1px solid #2b2718}@media(max-width:860px){.studio,.grid{grid-template-columns:1fr}}
</style></head><body>
<header><div class="brand">JAVA1KIND<span>™</span> · THE HOMIE STUDIO</div><nav><a href="#studio">Studio</a> · <a href="#workspace">Workspace</a> · <a href="mailto:Java1kind@programmer.net">Contact</a></nav></header>
<main>
<span class="badge">Functional client platform — character studio</span>
<h1>THE HOMIE</h1><p class="tag">${esc(CONFIG.tagline)}</p>
<p>${esc(CONFIG.status)}</p><p class="muted"><strong>Limitations:</strong> ${esc(CONFIG.limitations)}</p>
<p class="chips"><span>24-part rig</span><span>30 parameters</span><span>15 expressions</span><span>15 animations</span><span>12 visemes</span><span>Save scenes per client</span><span>Export scene JSON</span></p>

<section id="studio" class="studio">
<div id="stage" aria-label="THE HOMIE character stage"></div>
<div class="card" style="margin:0"><h2>Compose a scene</h2>
<label>Scene name<input id="sceneName" value="Opening greeting" maxlength="120"></label>
<div class="grid"><div><label>Expression<select id="expression">${opts(Object.keys(DATA.expressions),"happy")}</select></label>
<label>Animation<select id="animation">${opts(Object.keys(DATA.animations),"greeting")}</select></label></div>
<div><label>Viseme (mouth)<select id="viseme"><option value="">From expression</option>${opts(DATA.visemes,"")}</select></label>
<label>Background<select id="background"><option>studio</option><option>gold</option><option>stage</option><option>night</option></select></label></div></div>
<label>Dialogue line (optional — mapped to a viseme plan)<input id="dialogue" value="Yo, what's good?" maxlength="500"></label>
<div class="grid">
<label>Head tilt <span id="v_head_z"></span><input type="range" id="s_head_z" min="-1" max="1" step="0.01" value="0"></label>
<label>Smile <span id="v_smile"></span><input type="range" id="s_smile" min="-1" max="1" step="0.01" value="0"></label>
<label>Blink <span id="v_blink"></span><input type="range" id="s_blink" min="0" max="1" step="0.01" value="0"></label>
<label>Jaw open <span id="v_jaw_open"></span><input type="range" id="s_jaw_open" min="0" max="1" step="0.01" value="0"></label>
<label>Right shoulder <span id="v_shoulder_R"></span><input type="range" id="s_shoulder_R" min="-1" max="1" step="0.01" value="0"></label>
<label>Eye gaze X <span id="v_eye_x"></span><input type="range" id="s_eye_x" min="-1" max="1" step="0.01" value="0"></label>
</div>
<button id="play">▶ Play animation</button><button id="stop" class="secondary">Stop</button>
<button id="save" class="red">Save scene to my workspace</button><button id="export" class="secondary">Export scene JSON</button>
<p id="runmsg"></p><pre id="result">Compose above, play the animation, then save. Your saved scene JSON will appear here.</pre>
</div></section>

<section id="workspace" class="grid">
<div class="card"><h2>Account</h2><div id="who" class="muted">Not signed in. Browsing and playing animations works without an account; saving scenes needs one.</div>
<label>Name<input id="name" autocomplete="name"></label><label>Email<input id="email" type="email" autocomplete="email"></label>
<label>Password (10+ characters)<input id="password" type="password" autocomplete="current-password"></label>
<button id="register">Create account</button> <button id="login" class="secondary">Sign in</button> <button id="logout" class="secondary">Sign out</button>
<p id="authmsg"></p></div>
<div class="card"><h2>How it works</h2><p class="muted">Pick an expression, animation, and mouth viseme from THE HOMIE's audited rig data. Fine-tune pose sliders, add a dialogue line for a viseme plan, play the keyframed animation on stage, then save the scene to your private workspace and export it as JSON for production use. Scenes persist across sign-ins and are visible only to your account.</p></div>
</section>
<section class="card"><h2>Saved scenes</h2><button id="refresh" class="secondary">Refresh</button><div id="history" class="muted">Sign in to see your saved scenes.</div></section>
<section class="card"><h2>Audit trail</h2><div id="audit" class="muted">Sign in to see your audit trail.</div></section>
</main><footer>Copyright © 2026 Devin B. Royal. All Rights Reserved.<br>Support: <a href="mailto:Java1kind@programmer.net">Java1kind@programmer.net</a></footer>
<script>
const DATA=${JSON.stringify(DATA)};
let csrf=null,lastSaved=null,dirty={},playing=null;
const $=id=>document.getElementById(id);
const BG={studio:["#171410","#2a2110"],gold:["#3a2f10","#d4a72c"],stage:["#1a0d10","#5a1620"],night:["#070a16","#1c2a4a"]};
const MOUTH={closed:[34,3],MBP:[36,2],A:[26,22],E:[36,14],I:[34,10],O:[16,22],U:[12,16],FV:[28,8],L:[24,16],wide_smile:[40,16],open:[28,26],rounded:[18,18]};
function baseParams(){const p={};for(const[k,r]of Object.entries(DATA.parameters))p[k]=r[2];
 const e=DATA.expressions[$("expression").value];for(const[k,v]of Object.entries(e.params||{}))p[k]=v;
 for(const[k,v]of Object.entries(dirty))p[k]=v;return p}
function curViseme(){return $("viseme").value||DATA.expressions[$("expression").value].viseme||"closed"}
function render(p,viseme){
 const bg=BG[$("background").value]||BG.studio;
 const m=MOUTH[viseme]||MOUTH.closed, jaw=p.jaw_open||0, smile=p.smile||0;
 const mw=m[0]+smile*8, mh=Math.max(2,m[1]+jaw*16);
 const blink=p.blink||0, ex=(p.eye_x||0)*7, ey=(p.eye_y||0)*4;
 const browY=(p.brow_L_y||0)*-9, browYR=(p.brow_R_y||0)*-9, browA=(p.brow_L_a||0)*16, browAR=(p.brow_R_a||0)*16;
 const headT="translate("+(200+(p.head_x||0)*16+(p.pos_x||0)/20)+","+(238+(p.head_y||0)*12+(p.pos_y||0)/20)+") rotate("+((p.head_z||0)*14)+")";
 const armR=(p.shoulder_R||0)*-135, elbR=(p.elbow_R||0.08)*-70, wristR=(p.wrist_R||0)*35;
 const armL=(p.shoulder_L||0)*135, elbL=(p.elbow_L||0.08)*70;
 const sway=(p.hip_sway||0)*10+(p.torso_x||0)*8, breath=1+(p.breath||0)*0.02, sc=p.scale||1;
 $("stage").innerHTML='<svg viewBox="0 0 400 560" role="img" aria-label="THE HOMIE character">'
 +'<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+bg[1]+'"/><stop offset="1" stop-color="'+bg[0]+'"/></linearGradient></defs>'
 +'<rect width="400" height="560" fill="url(#bg)"/><circle cx="200" cy="250" r="165" fill="none" stroke="#d4a72c" stroke-width="3" opacity=".55"/><circle cx="200" cy="250" r="140" fill="none" stroke="#c0272d" stroke-width="2" opacity=".6"/>'
 +'<ellipse cx="200" cy="528" rx="120" ry="16" fill="#000" opacity=".45"/>'
 +'<g transform="translate(200,300) scale('+sc+') translate(-200,-300)"><g transform="translate('+sway+',0)">'
 // legs + shoes
 +'<path d="M168 430 L160 512 L196 512 L198 430 Z" fill="#15151a"/><path d="M204 430 L208 512 L244 512 L236 430 Z" fill="#1b1b21"/>'
 +'<path d="M150 512 h58 v16 h-66 q-6-10 8-16Z" fill="#0c0c0e"/><path d="M150 524 h58" stroke="#e8e8ec" stroke-width="5"/>'
 +'<path d="M200 512 h58 v16 h-66 q-6-10 8-16Z" fill="#0c0c0e"/><path d="M200 524 h58" stroke="#e8e8ec" stroke-width="5"/>'
 // left arm
 +'<g transform="translate(128,352) rotate('+armL+')"><path d="M-16 0 h34 l6 92 h-40 Z" fill="#101014"/><g transform="translate(2,92) rotate('+elbL+')"><path d="M-14 0 h30 l4 76 h-36 Z" fill="#7c4a2d"/><circle cx="2" cy="86" r="17" fill="#8a5a3b"/></g></g>'
 // torso tee
 +'<g transform="translate(200,392) scale('+breath+',1) translate(-200,-392)"><path d="M128 330 Q200 306 272 330 L286 448 Q200 466 114 448 Z" fill="#101014"/>'
 +'<circle cx="200" cy="392" r="27" fill="none" stroke="#d4a72c" stroke-width="4"/><text x="200" y="401" text-anchor="middle" fill="#d4a72c" font-family="Georgia,serif" font-size="24" font-weight="bold">H</text>'
 +'<path d="M168 330 Q200 356 232 330" fill="none" stroke="#d4a72c" stroke-width="5"/></g>'
 // right arm
 +'<g transform="translate(272,352) rotate('+armR+')"><path d="M-18 0 h34 l-6 92 h-40 Z" fill="#101014"/><g transform="translate(-2,92) rotate('+elbR+')"><path d="M-16 0 h30 l-4 76 h-36 Z" fill="#7c4a2d"/><g transform="translate(0,82) rotate('+wristR+')"><circle cx="0" cy="8" r="17" fill="#8a5a3b"/></g></g></g>'
 // head
 +'<g transform="'+headT+'"><ellipse cx="0" cy="0" rx="92" ry="104" fill="#8a5a3b"/>'
 +'<path d="M-92 6 Q-88 104 0 112 Q88 104 92 6 Q70 66 0 70 Q-70 66 -92 6Z" fill="#0d0d0f"/>' // beard
 +'<ellipse cx="-46" cy="34" rx="20" ry="13" fill="#a06a42" opacity="'+(p.cheek||0)+'"/><ellipse cx="46" cy="34" rx="20" ry="13" fill="#a06a42" opacity="'+(p.cheek||0)+'"/>'
 // eyes
 +'<ellipse cx="-36" cy="-14" rx="17" ry="'+Math.max(1.5,12*(1-blink))+'" fill="#f4ead8"/><ellipse cx="36" cy="-14" rx="17" ry="'+Math.max(1.5,12*(1-blink))+'" fill="#f4ead8"/>'
 +(blink<0.85?'<circle cx="'+(-36+ex)+'" cy="'+(-14+ey)+'" r="7.5" fill="#3a2113"/><circle cx="'+(36+ex)+'" cy="'+(-14+ey)+'" r="7.5" fill="#3a2113"/><circle cx="'+(-33+ex)+'" cy="'+(-17+ey)+'" r="2.2" fill="#fff"/><circle cx="'+(39+ex)+'" cy="'+(-17+ey)+'" r="2.2" fill="#fff"/>':"")
 // brows
 +'<g transform="translate(-36,'+(-40+browY)+') rotate('+browA+')"><rect x="-22" y="-5" width="44" height="10" rx="5" fill="#0d0d0f"/></g>'
 +'<g transform="translate(36,'+(-40+browYR)+') rotate('+browAR+')"><rect x="-22" y="-5" width="44" height="10" rx="5" fill="#0d0d0f"/></g>'
 +'<path d="M0 -2 Q7 18 -2 26 Q4 32 12 27" fill="none" stroke="#6e4226" stroke-width="5" stroke-linecap="round"/>'
 // mouth inside beard opening
 +'<ellipse cx="0" cy="52" rx="'+mw+'" ry="'+mh+'" fill="#4a171c"/><path d="M'+(-mw)+' 52 Q0 '+(52+mh*0.7+smile*10)+' '+mw+' 52" fill="none" stroke="#e8b48a" stroke-width="3"/>'
 // backward cap
 +'<path d="M-96 -38 Q-90 -118 0 -122 Q90 -118 96 -38 Q48 -66 0 -64 Q-48 -66 -96 -38Z" fill="#101014"/>'
 +'<path d="M-96 -44 L-148 -26 Q-152 -12 -134 -10 L-90 -24Z" fill="#101014"/><rect x="-96" y="-52" width="192" height="13" rx="6" fill="#c0272d"/>'
 +'<circle cx="0" cy="-120" r="9" fill="#d4a72c"/><text x="0" y="-84" text-anchor="middle" fill="#d4a72c" font-family="Georgia,serif" font-size="26" font-weight="bold">HOMIE</text>'
 +'</g></g></g>'
 +'<text x="200" y="34" text-anchor="middle" fill="#f5e7bd" font-family="Georgia,serif" font-size="24">THE HOMIE</text>'
 +'<text x="200" y="552" text-anchor="middle" fill="#c9c9d1" font-size="13">'+$("expression").value+" · "+$("animation").value+" · "+viseme+'</text></svg>';
}
function redraw(){render(baseParams(),curViseme())}
function sample(keys,t){if(t<=keys[0][0])return keys[0][1];for(let i=1;i<keys.length;i++){if(t<=keys[i][0]){const a=keys[i-1],b=keys[i];return a[1]+(b[1]-a[1])*((t-a[0])/((b[0]-a[0])||1))}}return keys[keys.length-1][1]}
$("play").onclick=()=>{stopPlay();const anim=DATA.animations[$("animation").value],base=baseParams(),t0=performance.now();
 const step=now=>{let t=(now-t0)/1000;if(t>anim.duration){if(anim.loop){t=t%anim.duration}else{redraw();playing=null;return}}
  const p={...base};for(const[k,keys]of Object.entries(anim.tracks))if(DATA.parameters[k])p[k]=sample(keys,t);
  render(p,curViseme());playing=requestAnimationFrame(step)};playing=requestAnimationFrame(step)};
function stopPlay(){if(playing)cancelAnimationFrame(playing);playing=null}
$("stop").onclick=()=>{stopPlay();redraw()};
for(const id of["expression","animation","viseme","background"])$(id).onchange=()=>{dirty={};syncSliders();redraw()};
const SLIDERS=["head_z","smile","blink","jaw_open","shoulder_R","eye_x"];
function syncSliders(){const p=baseParams();for(const k of SLIDERS){$("s_"+k).value=p[k]||0;$("v_"+k).textContent=(p[k]||0).toFixed(2)}}
for(const k of SLIDERS)$("s_"+k).oninput=e=>{dirty[k]=Number(e.target.value);$("v_"+k).textContent=dirty[k].toFixed(2);stopPlay();redraw()};
async function api(path,opts={}){opts.headers={...(opts.headers||{}),"Content-Type":"application/json"};if(csrf&&opts.method&&opts.method!=="GET")opts.headers["X-CSRF"]=csrf;const r=await fetch(path,opts);const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||("HTTP "+r.status));return d}
function msg(id,t,ok){$(id).textContent=t;$(id).className=ok?"ok":"err"}
function sceneInput(){return{sceneName:$("sceneName").value,expression:$("expression").value,animation:$("animation").value,viseme:$("viseme").value||undefined,background:$("background").value,dialogue:$("dialogue").value,params:dirty}}
$("save").onclick=async()=>{try{const d=await api("/api/run",{method:"POST",body:JSON.stringify(sceneInput())});lastSaved=d;
 $("result").textContent=JSON.stringify(d.result,null,2);msg("runmsg","Scene saved to your workspace (id "+d.id+").",true);await refresh()}catch(e){msg("runmsg",e.message)}};
$("export").onclick=async()=>{try{let scene;
 if(lastSaved&&lastSaved.id){const r=await fetch("/api/export?id="+lastSaved.id);if(!r.ok)throw new Error("Export failed: sign in and save first.");scene=await r.json()}
 else throw new Error("Save the scene first, then export its JSON.");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(scene,null,2)],{type:"application/json"}));
 a.download=(scene.name||"the-homie-scene").replace(/[^a-z0-9]+/gi,"-")+".json";a.click();msg("runmsg","Scene JSON exported.",true)}catch(e){msg("runmsg",e.message)}};
async function me(){try{const d=await api("/api/me");csrf=d.csrf;$("who").textContent="Signed in as "+d.user.email;await refresh()}catch{csrf=null;$("who").textContent="Not signed in. Browsing and playing animations works without an account; saving scenes needs one."}}
async function auth(kind){try{const d=await api("/api/"+kind,{method:"POST",body:JSON.stringify({name:$("name").value,email:$("email").value,password:$("password").value})});csrf=d.csrf;msg("authmsg","Signed in as "+d.user.email,true);await me()}catch(e){msg("authmsg",e.message)}}
$("register").onclick=()=>auth("register");$("login").onclick=()=>auth("login");
$("logout").onclick=async()=>{try{await api("/api/logout",{method:"POST",body:"{}"});csrf=null;lastSaved=null;msg("authmsg","Signed out.",true);await me()}catch(e){msg("authmsg",e.message)}};
const escH=s=>String(s).replace(/</g,"&lt;");
async function refresh(){try{const d=await api("/api/records");
 $("history").innerHTML=d.records.length?d.records.map(r=>"<p><strong>#"+r.id+" · "+new Date(r.created_at).toLocaleString()+"</strong> — "+escH(r.title)+' <button class="secondary" onclick="loadScene('+r.id+')">Load</button> <button class="secondary" onclick="exportScene('+r.id+')">Export JSON</button></p>').join(""):"No saved scenes yet.";
 const a=await api("/api/audit");$("audit").innerHTML=a.events.map(e=>"<p>"+new Date(e.created_at).toLocaleString()+" — "+escH(e.action)+"</p>").join("")||"No events yet."}catch(e){$("history").textContent=e.message}}
window.loadScene=async id=>{try{const d=await api("/api/records");const r=d.records.find(x=>x.id===id);if(!r)return;
 const inp=JSON.parse(r.input);$("sceneName").value=inp.sceneName||"";$("expression").value=inp.expression;$("animation").value=inp.animation;
 $("viseme").value=inp.viseme||"";$("background").value=inp.background||"studio";$("dialogue").value=inp.dialogue||"";
 dirty=inp.params||{};lastSaved={id};$("result").textContent=r.result;syncSliders();redraw();msg("runmsg","Loaded scene #"+id+".",true)}catch(e){msg("runmsg",e.message)}};
window.exportScene=async id=>{const r=await fetch("/api/export?id="+id);if(!r.ok){msg("runmsg","Export failed.");return}
 const scene=await r.json();const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(scene,null,2)],{type:"application/json"}));
 a.download=(scene.name||"the-homie-scene").replace(/[^a-z0-9]+/gi,"-")+".json";a.click()};
$("refresh").onclick=refresh;syncSliders();redraw();me();
</script></body></html>`;
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url), db = env.DB;
    const sec = { "X-Content-Type-Options": "nosniff", "Referrer-Policy": "same-origin", "X-Frame-Options": "DENY" };
    try {
      if (url.pathname === "/health") { await db.prepare("SELECT 1").first(); return json({ status: "ok", service: CONFIG.slug, platform: CONFIG.name, expressions: Object.keys(DATA.expressions).length, animations: Object.keys(DATA.animations).length, visemes: DATA.visemes.length, time: new Date().toISOString() }, 200, sec); }
      if (url.pathname === "/" && req.method === "GET") return new Response(page(), { headers: { "Content-Type": "text/html; charset=utf-8", ...sec } });
      if (url.pathname === "/api/catalog" && req.method === "GET") return json({ expressions: Object.keys(DATA.expressions), animations: Object.keys(DATA.animations), visemes: DATA.visemes, parameters: DATA.parameters }, 200, sec);
      if (!url.pathname.startsWith("/api/")) return json({ error: "Not found" }, 404, sec);
      let body = {}; if (req.method === "POST") { const t = await req.text(); if (t.length > 200000) return json({ error: "Request too large" }, 413, sec); body = t ? JSON.parse(t) : {}; }
      if (url.pathname === "/api/register" || url.pathname === "/api/login") {
        const email = String(body.email || "").trim().toLowerCase(), pw = String(body.password || "");
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || pw.length < 10) return json({ error: "Use a valid email and a password of at least 10 characters." }, 400, sec);
        let user;
        if (url.pathname.endsWith("register")) {
          const ex = await db.prepare("SELECT id FROM the_homie_users WHERE email=?").bind(email).first();
          if (ex) return json({ error: "Account already exists. Sign in instead." }, 409, sec);
          const { salt, hash } = await hashPassword(pw);
          const r = await db.prepare("INSERT INTO the_homie_users(email,name,salt,pass_hash,created_at) VALUES(?,?,?,?,?)").bind(email, String(body.name || "").slice(0, 120), salt, hash, new Date().toISOString()).run();
          user = { id: r.meta.last_row_id, email };
          await audit(db, user.id, "register", email);
        } else {
          const row = await db.prepare("SELECT * FROM the_homie_users WHERE email=?").bind(email).first();
          const recent = row ? await db.prepare("SELECT COUNT(*) c FROM the_homie_audit_log WHERE user_id=? AND action='login_failed' AND created_at>?").bind(row.id, new Date(Date.now() - 900000).toISOString()).first() : null;
          if (recent && recent.c >= 8) return json({ error: "Too many failed sign-ins. Try again in 15 minutes." }, 429, sec);
          const ok = row && (await hashPassword(pw, row.salt)).hash === row.pass_hash;
          if (!ok) { if (row) await audit(db, row.id, "login_failed", email); return json({ error: "Invalid email or password." }, 401, sec); }
          user = { id: row.id, email: row.email };
          await audit(db, user.id, "login", email);
        }
        const token = b64(crypto.getRandomValues(new Uint8Array(32)).buffer).replaceAll("+", "-").replaceAll("/", "_");
        const csrf = b64(crypto.getRandomValues(new Uint8Array(24)).buffer).replaceAll("+", "-").replaceAll("/", "_");
        await db.prepare("INSERT INTO the_homie_sessions(user_id,token_hash,csrf,expires_at,created_at) VALUES(?,?,?,?,?)").bind(user.id, await sha256(token), csrf, new Date(Date.now() + 7 * 864e5).toISOString(), new Date().toISOString()).run();
        return json({ user, csrf }, 200, { ...sec, "Set-Cookie": `session=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800` });
      }
      const user = await currentUser(req, db);
      if (!user) return json({ error: "Sign in required." }, 401, sec);
      if (req.method === "POST" && req.headers.get("X-CSRF") !== user.csrf) return json({ error: "CSRF check failed. Refresh and sign in again." }, 403, sec);
      if (url.pathname === "/api/me") return json({ user: { id: user.id, email: user.email, name: user.name }, csrf: user.csrf }, 200, sec);
      if (url.pathname === "/api/logout") { await db.prepare("DELETE FROM the_homie_sessions WHERE token_hash=?").bind(await sha256(cookie(req, "session"))).run(); await audit(db, user.id, "logout", ""); return json({ ok: true }, 200, { ...sec, "Set-Cookie": "session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0" }); }
      if (url.pathname === "/api/records" && req.method === "GET") {
        const r = await db.prepare("SELECT id,title,input,result,created_at FROM the_homie_records WHERE user_id=? ORDER BY id DESC LIMIT 50").bind(user.id).all();
        return json({ records: r.results }, 200, sec);
      }
      if ((url.pathname === "/api/run" || url.pathname === "/api/records") && req.method === "POST") {
        const result = analyze(body);
        const title = result.summary.slice(0, 160);
        const r = await db.prepare("INSERT INTO the_homie_records(user_id,title,input,result,created_at) VALUES(?,?,?,?,?)").bind(user.id, title, JSON.stringify(body).slice(0, 50000), JSON.stringify(result).slice(0, 100000), new Date().toISOString()).run();
        await audit(db, user.id, "scene_saved", title);
        return json({ id: r.meta.last_row_id, result }, 200, sec);
      }
      if (url.pathname === "/api/export" && req.method === "GET") {
        const id = Number(url.searchParams.get("id"));
        if (!Number.isInteger(id)) return json({ error: "Invalid scene id." }, 400, sec);
        const row = await db.prepare("SELECT result FROM the_homie_records WHERE id=? AND user_id=?").bind(id, user.id).first();
        if (!row) return json({ error: "Scene not found in your workspace." }, 404, sec);
        const scene = JSON.parse(row.result).output;
        await audit(db, user.id, "scene_exported", String(id));
        return new Response(JSON.stringify(scene, null, 2), { headers: { "Content-Type": "application/json", "Content-Disposition": `attachment; filename="the-homie-scene-${id}.json"`, ...sec } });
      }
      if (url.pathname === "/api/audit") {
        const r = await db.prepare("SELECT action,detail,created_at FROM the_homie_audit_log WHERE user_id=? ORDER BY id DESC LIMIT 50").bind(user.id).all();
        return json({ events: r.results }, 200, sec);
      }
      return json({ error: "Not found" }, 404, sec);
    } catch (e) {
      const status = /too short|invalid|required|missing/i.test(e.message) ? 400 : 500;
      return json({ error: status === 400 ? e.message : "Server error. Your saved work was not changed." }, status, sec);
    }
  }
};
// Copyright © 2026 Devin B. Royal. All Rights Reserved.
