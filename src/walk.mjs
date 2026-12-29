// The way into "Meet the cast": Gus, Mae and Don walk up as the page scrolls. The stage sticks to the screen while the
// frames in public/img/walk (l for big screens, s for phones) are drawn one by one, then it cuts to black.
// Without scripts, with reduced motion or with data saving on, it's a still picture.
export const FRAMES = 104;
export default ({ esc, names, alt }) => ({
  html: `<section class="walk" id="walk" aria-label="The cast walks up"><div class="pin"><img class="still" src="img/walk/l/14.webp" width="960" height="960" loading="lazy" alt="${esc(alt)}"><canvas aria-hidden="true"></canvas><div class="names" aria-hidden="true">${names.map((n) => `<b>${esc(n)}</b>`).join("")}</div></div></section>`,
  css: `
.walk{background:#000;color:#fff}
.walk canvas,.walk .names{display:none}
.walk .still{display:block;width:min(100%,86svh);height:auto;margin:auto}
.walk.live{height:390vh;height:390svh}
.walk.live .still{display:none}
.walk.live .pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
.walk.live canvas{display:block;width:100%;height:100%}
.walk.live .names{display:block}
.names b{position:absolute;bottom:13%;font:400 clamp(76px,15vw,250px)/1 Anton,Impact,sans-serif;text-transform:uppercase;white-space:nowrap;opacity:0;transform:scale(1.5);text-shadow:0 0 28px #0009}
.names b:nth-child(1){left:var(--gutter);transform-origin:0 100%}
.names b:nth-child(2){left:0;right:0;text-align:center}
.names b:nth-child(3){right:var(--gutter);transform-origin:100% 100%}
.names b.on{opacity:1;transform:none;transition:transform .16s cubic-bezier(.2,.9,.3,1),opacity .06s}
@media(max-width:760px){.names b{bottom:17%}}
/* The cast section slides over the last, black part of the stage. */
.walk.live+.crew{position:relative;margin-top:-55vh;margin-top:-55svh}
.walk.live+.crew img{clip-path:inset(var(--shut,0%) 0)}`,
  script: `
{
  const walk = document.getElementById("walk"), pin = walk.querySelector(".pin"), canvas = walk.querySelector("canvas");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;
  const pen = !still && canvas.getContext("2d");
  if (pen) {
    walk.classList.add("live");
    const COUNT = ${FRAMES}, frames = [], names = [...walk.querySelectorAll(".names b")];
    // When each name is up, as a share of the walk: Gus and Don while they are in the picture, then Mae alone.
    const says = [[.05, .25], [.56, 1], [.28, .49]], CUT = .8;
    const picture = document.querySelector(".crew img");
    let at = 0, drawn = "", started = false, ticking = false;
    const clamp = (n) => Math.max(0, Math.min(1, n));
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); canvas.width = pin.clientWidth * d; canvas.height = pin.clientHeight * d; drawn = ""; };
    // Every eighth frame first, then the ones between, so there is something to show from the start.
    const load = () => {
      started = true;
      const set = Math.min(innerWidth, innerHeight) < 700 ? "s" : "l", order = [];
      for (const gap of [8, 4, 2, 1]) for (let i = 0; i < COUNT; i += gap) if (!order.includes(i)) order.push(i);
      const next = () => {
        const i = order.shift(); if (i === undefined) return;
        const img = new Image();
        img.onload = () => { frames[i] = img; drawn = ""; run(); next(); };
        img.onerror = next;
        img.src = "img/walk/" + set + "/" + (i + 1) + ".webp";
      };
      for (let k = 0; k < 6; k++) next();
    };
    const nearest = (i) => { for (let d = 0; d < COUNT; d++) { if (frames[i - d]) return frames[i - d]; if (frames[i + d]) return frames[i + d]; } };
    const draw = (p, light) => {
      const w = canvas.width, h = canvas.height, i = Math.round(clamp(p / CUT) * (COUNT - 1)), img = p < CUT && nearest(i);
      const key = [img && img.src, p.toFixed(4), light.toFixed(2), w, h].join();
      if (key === drawn) return; drawn = key;
      pen.globalAlpha = 1; pen.fillStyle = "#000"; pen.fillRect(0, 0, w, h);
      if (!img) return;
      // The whole square fits at first; it grows to fill the screen as they get close, keeping Mae's face in view.
      const grow = clamp((p / CUT - .4) / .45), near = grow * grow * (3 - 2 * grow);
      const fit = Math.min(w, h), full = Math.max(w, h), s = fit + (full - fit) * near;
      const x = (w - s) / 2 + (w < s ? (s - w) * .03 : 0), y = h > w ? (h - s) * (.36 + .14 * near) : 0;
      pen.globalAlpha = light; pen.drawImage(img, x, y, s, s); pen.globalAlpha = 1;
      const edge = (x0, y0, x1, y1) => {
        const g = pen.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, "#000"); g.addColorStop(1, "#0000");
        pen.fillStyle = g; pen.fillRect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0) || w, Math.abs(y1 - y0) || h);
      };
      const soft = s * .16;
      if (x > 0) { edge(x - 1, 0, x + soft, 0); edge(x + s + 1, 0, x + s - soft, 0); }
      if (y > 0) { edge(0, y - 1, 0, y + soft); edge(0, y + s + 1, 0, y + s - soft); }
    };
    const tick = () => {
      ticking = false;
      const box = walk.getBoundingClientRect(), tall = pin.clientHeight;
      const to = clamp(-box.top / (box.height - tall)), light = clamp(1.15 - box.top / tall * 1.3);
      at = Math.abs(to - at) < .0008 ? to : at + (to - at) * .22;
      if (box.top < tall && box.bottom > 0) draw(at, light);
      names.forEach((n, k) => n.classList.toggle("on", at >= says[k][0] * CUT && at < says[k][1] * CUT));
      const pic = picture.getBoundingClientRect();
      picture.style.setProperty("--shut", (50 * (1 - clamp((innerHeight * .92 - pic.top) / (innerHeight * .5)))).toFixed(1) + "%");
      if (!started && scrollY > tall * .1 && box.top < tall * 2.5 && box.bottom > -tall) load();
      if (at !== to) run();
    };
    const run = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };
    addEventListener("scroll", run, { passive: true });
    addEventListener("resize", () => { size(); run(); });
    size(); run();
  }
}`,
});
