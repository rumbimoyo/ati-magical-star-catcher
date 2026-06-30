// Headless smoke-test harness: boots the game's JS with stubbed DOM/canvas,
// starts each game and runs many frames to surface runtime errors.
const fs = require("fs");
const path = require("path");

const htmlPath = path.join(__dirname, "index.html");
const html = fs.readFileSync(htmlPath, "utf8");
const m = html.match(/<script>([\s\S]*?)<\/script>/);
if (!m) { console.log("NO SCRIPT FOUND"); process.exit(1); }
const body = m[1];

// ---- stubs ----
const gradStub = { addColorStop() {} };
const ctx = new Proxy({}, {
  get(t, p) { if (typeof p !== "string") return undefined; if (p in t) return t[p]; return () => gradStub; },
  set(t, p, v) { t[p] = v; return true; }
});

const els = {};
function makeEl(id) {
  const cls = new Set();
  const e = {
    id, style: {}, textContent: "", innerHTML: "", value: "", onclick: null, offsetWidth: 0,
    classList: {
      add: (c) => cls.add(c), remove: (c) => cls.delete(c), contains: (c) => cls.has(c),
      toggle: (c, f) => { if (f === undefined) { cls.has(c) ? cls.delete(c) : cls.add(c); } else { f ? cls.add(c) : cls.delete(c); } }
    },
    _cls: cls,
    appendChild: () => {}, addEventListener: () => {}, removeEventListener: () => {},
    closest: () => null, getContext: () => ctx, width: 0, height: 0, parentNode: null,
    getBoundingClientRect: () => ({ width: 140, height: 140, left: 0, top: 0, right: 140, bottom: 140 })
  };
  return e;
}
const rafHolder = { cb: null };
const documentStub = {
  getElementById: (id) => els[id] || (els[id] = makeEl(id)),
  createElement: (t) => makeEl("_" + t),
  addEventListener: () => {}
};
const windowStub = {
  innerWidth: 820, innerHeight: 1180, devicePixelRatio: 2,
  addEventListener: () => {}, removeEventListener: () => {},
  AudioContext: undefined, webkitAudioContext: undefined, speechSynthesis: undefined
};
const store = {};
const localStorageStub = {
  getItem: (k) => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: (k) => { delete store[k]; }
};
const raf = (cb) => { rafHolder.cb = cb; return 1; };
const setTimeoutStub = () => 0;
const setIntervalStub = () => 1;
const clearIntervalStub = () => {};
// expose speech globals so re-added voice code (if any) won't crash
const SpeechSynthesisUtterance = function (t) { this.text = t; };
const navigatorStub = {};

let ts = 1000;
function runFrames(n, label) {
  for (let i = 0; i < n; i++) {
    const cb = rafHolder.cb;
    if (!cb) throw new Error("no raf callback at " + label);
    rafHolder.cb = null;
    cb(ts);
    ts += 16;
  }
}
function click(id) {
  const e = els[id];
  if (!e) throw new Error("element not found: " + id);
  if (typeof e.onclick !== "function") throw new Error("no onclick on: " + id);
  e.onclick({ target: e, cancelable: false, preventDefault() {} });
}

const results = [];
function stage(name, fn) {
  try { fn(); results.push("  OK   " + name); }
  catch (e) { results.push("  FAIL " + name + "  ->  " + (e && e.stack ? e.stack.split("\n").slice(0, 3).join(" | ") : e)); }
}

const fn = new Function(
  "document", "window", "localStorage", "requestAnimationFrame", "setTimeout",
  "navigator", "SpeechSynthesisUtterance", "setInterval", "clearInterval",
  body
);

stage("boot (script runs, resize, gotoHub)", () => {
  fn(documentStub, windowStub, localStorageStub, raf, setTimeoutStub, navigatorStub, SpeechSynthesisUtterance, setIntervalStub, clearIntervalStub);
  runFrames(5, "idle");
});
stage("start Star Catcher", () => { click("toCatcher"); runFrames(400, "catcher"); });
stage("Star Catcher home button", () => { click("homeBtn"); runFrames(5, "hub"); });
stage("start Runner", () => { click("toRunner"); runFrames(60, "runner-pre"); });
stage("Runner jumps + long run (levels)", () => {
  for (let k = 0; k < 8; k++) { click("jumpBtn"); runFrames(40, "j" + k); }
  runFrames(900, "runner-long");
});
stage("Runner home", () => { click("homeBtn"); runFrames(5, "hub2"); });
stage("Customize open + pick + done", () => {
  click("toCustomize"); runFrames(3, "cust");
  click("customDone"); runFrames(3, "hub3");
});
stage("Magic Maze start + moves + long play (ghosts/cat)", () => {
  click("toMaze"); runFrames(30, "maze-pre");
  const pads = ["padRight", "padUp", "padLeft", "padDown"];
  for (let k = 0; k < 40; k++) { click(pads[k % 4]); runFrames(40, "m" + k); }
});
stage("Lose a game -> Home -> restart", () => {
  runFrames(2500, "lose-run");
  click("overHomeBtn"); runFrames(5, "hub-after");
  click("toCatcher"); runFrames(10, "catcher-after");
  click("homeBtn"); runFrames(3, "home-final");
});

console.log("\n==== HARNESS RESULTS ====");
console.log(results.join("\n"));
console.log("=========================\n");
