/** Tiny Web Audio UI sounds. Muted by default; preference kept for the browser session only. */
const KEY = "studio-stark-sound";
let ctx: AudioContext | null = null;
let last = 0;
const listeners = new Set<(on: boolean) => void>();

export function isSoundOn() {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(KEY) === "on";
}
export function setSoundOn(on: boolean) {
  sessionStorage.setItem(KEY, on ? "on" : "off");
  if (on) void getCtx()?.resume();
  listeners.forEach((l) => l(on));
}
export function onSoundChange(l: (on: boolean) => void) {
  listeners.add(l);
  return () => { listeners.delete(l); };
}
function getCtx() {
  if (typeof window === "undefined") return null;
  ctx ??= new AudioContext();
  return ctx;
}

/** Plays only when the visitor enabled sound; drops calls closer than 90ms to avoid overlap. */
export function playSound(kind: "whoosh" | "click" | "tap") {
  if (!isSoundOn()) return;
  const now = performance.now();
  if (now - last < 90) return;
  last = now;
  const ac = getCtx();
  if (!ac || ac.state !== "running") return;
  const t = ac.currentTime;
  const gain = ac.createGain();
  gain.connect(ac.destination);
  if (kind === "whoosh") {
    const buf = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource();
    src.buffer = buf;
    const filter = ac.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 1.2;
    filter.frequency.setValueAtTime(500, t);
    filter.frequency.exponentialRampToValueAtTime(2400, t + 0.4);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.05, t + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    src.connect(filter).connect(gain);
    src.start(t);
    src.stop(t + 0.5);
  } else {
    const osc = ac.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(kind === "click" ? 880 : 660, t);
    osc.frequency.exponentialRampToValueAtTime(kind === "click" ? 520 : 440, t + 0.08);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(kind === "click" ? 0.06 : 0.035, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    osc.connect(gain);
    osc.start(t);
    osc.stop(t + 0.12);
  }
}
