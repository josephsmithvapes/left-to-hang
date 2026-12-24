// The signs are pendulums. Push one with the pointer and the ones beside and below it feel it.
{
  const links = [...document.querySelectorAll(".link")].map((el) => ({ el, a: 0, v: 0 }));
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const byEl = new Map(links.map((l) => [l.el, l]));
  for (const l of links) l.up = byEl.get(l.el.parentElement.closest(".link"));
  const roots = links.filter((l) => !l.up);
  let last = 0, running = false;

  const frame = (now) => {
    const dt = Math.min((now - last) / 1000, 0.032);
    last = now;
    let energy = 0;
    for (const l of links) {
      const stiff = l.up ? 22 : 13;
      let f = -stiff * l.a - 0.9 * l.v;
      // A hanging sign lags behind the one above it; neighbours tug on each other through the beam.
      if (l.up) f -= 0.6 * l.up.v + 6 * l.up.a;
      else for (const o of roots) if (o !== l) f += 1.6 * (o.a - l.a);
      l.v += f * dt;
    }
    for (const l of links) {
      l.a = Math.max(-9, Math.min(9, l.a + l.v * dt));
      energy += Math.abs(l.a) + Math.abs(l.v);
      l.el.style.transform = `rotate(${l.a.toFixed(3)}deg)`;
    }
    if (energy > 0.04) requestAnimationFrame(frame);
    else running = false;
  };
  const wake = () => {
    if (running || still.matches) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  };

  for (const l of links)
    l.el.querySelector(":scope > .sign").addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      l.v -= Math.max(-14, Math.min(14, e.movementX)) * 0.16;
      wake();
    });

  // One settle as the page opens, as if the work had just been hung.
  roots.forEach((l, i) => (l.v = i ? -5 : 7));
  wake();
}
