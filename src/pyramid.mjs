// The unfinished pyramid from the dollar bill, drawn as engraving lines.
// Thirteen courses of stone, and a capstone whose eye is a play button.
const n = (v) => v.toFixed(1);
const at = (t) => ({
  left: 200 - 176 * t,
  edge: 200 + 74 * t,
  right: 200 + 168 * t,
  y: 24 + 316 * t,
  yr: 24 + 292 * t,
});

export function pyramid() {
  const COURSES = 13, TOP = 0.3;
  let out = "";
  for (let c = 0; c < COURSES; c++) {
    const step = (1 - TOP) / COURSES;
    const t0 = TOP + c * step + 0.004, t1 = TOP + (c + 1) * step - 0.004;
    const a = at(t0), b = at(t1);
    let thin = "", thick = "";
    // Lit face: open lines. Shaded face: twice as many, heavier.
    for (let i = 0; i <= 3; i++) {
      const p = at(t0 + ((t1 - t0) * i) / 3);
      thin += `M${n(p.left)} ${n(p.y)}H${n(p.edge)}`;
    }
    for (let i = 0; i <= 6; i++) {
      const p = at(t0 + ((t1 - t0) * i) / 6);
      thick += `M${n(p.edge)} ${n(p.y)}L${n(p.right)} ${n(p.yr)}`;
    }
    const stones = 3 + Math.round(c * 0.6);
    let joints = `M${n(a.left)} ${n(a.y)}L${n(b.left)} ${n(b.y)}M${n(a.edge)} ${n(a.y)}L${n(b.edge)} ${n(b.y)}M${n(a.right)} ${n(a.yr)}L${n(b.right)} ${n(b.yr)}`;
    for (let s = 0; s < stones; s++) {
      const f = (s + (c % 2 ? 0.5 : 0.95)) / stones;
      if (f >= 0.98) continue;
      const x = b.left + (b.edge - b.left) * f;
      if (x > a.left && x < a.edge) joints += `M${n(x)} ${n(a.y)}V${n(b.y)}`;
    }
    out += `<g class="course"><path d="${thin}" stroke-width=".7"/><path d="${thick}" stroke-width="1.25"/><path d="${joints}" stroke-width="1.1"/></g>`;
  }
  const cap = `<g class="cap"><path d="M200 2L155.500 80H244.500Z" stroke-width="2.200" stroke-linejoin="miter"/><path d="M174 58Q200 34 226 58Q200 80 174 58Z" stroke-width="1.600"/><path d="M194 49L209 57.500L194 66Z" fill="currentColor" stroke="none"/></g>`;
  return `<svg class="pyramid" viewBox="0 0 400 344" fill="none" stroke="currentColor" aria-hidden="true">${cap}${out}</svg>`;
}

export function rays() {
  let d = "";
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2, r0 = i % 2 ? 100 : 86, r1 = i % 3 ? 700 : 1100;
    d += `M${n(Math.cos(a) * r0)} ${n(Math.sin(a) * r0)}L${n(Math.cos(a) * r1)} ${n(Math.sin(a) * r1)}`;
  }
  return `<svg class="rays" viewBox="-1100 -1100 2200 2200" fill="none" stroke="currentColor" aria-hidden="true"><path d="${d}" stroke-width="1.2"/></svg>`;
}
