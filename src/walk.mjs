// The way into "Meet the cast": Gus, Mae and Don walk up as the page scrolls. The stage sticks to the screen while the
// frames in public/img/walk (l for big screens, s for phones) are drawn one by one. Each name gets a red marker scribble
// and an arrow that follows its character. The cast section waits behind the stage, so the last frame cuts straight to it.
// Without scripts, with reduced motion or with data saving on, it's a still picture.
export const FRAMES = 104;
export default ({ esc, names, alt }) => ({
  html: `<section class="walk" id="walk" aria-label="The cast walks up"><div class="pin"><img class="still" src="img/walk/l/14.webp" width="960" height="960" loading="lazy" alt="${esc(alt)}"><canvas aria-hidden="true"></canvas><div class="names" aria-hidden="true">${names.map((n) => `<b>${esc(n)}</b>`).join("")}</div></div></section>`,
  css: `
.walk{background:#000;color:#fff}
.walk canvas,.walk .names{display:none}
.walk .still{display:block;width:min(100%,86svh);height:auto;margin:auto}
.walk.live{height:330vh;height:330svh;position:relative;z-index:1}
.walk.cut{visibility:hidden}
.walk.live .still{display:none}
.walk.live .pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
.walk.live canvas{display:block;width:100%;height:100%}
.walk.live .names{display:block}
.names b{position:absolute;bottom:13%;font:400 clamp(76px,15vw,250px)/1 Anton,Impact,sans-serif;text-transform:uppercase;white-space:nowrap;opacity:0;transform:scale(1.5);text-shadow:0 0 28px #0009}
.names b:nth-child(1){left:var(--gutter);transform-origin:0 100%}
.names b:nth-child(2){left:0;right:0;width:max-content;margin:auto;bottom:6%}
.names b:nth-child(3){right:var(--gutter);transform-origin:100% 100%}
.names b.on{opacity:1;transform:none;transition:transform .16s cubic-bezier(.2,.9,.3,1),opacity .06s}
@media(max-width:760px){.names b:nth-child(n){bottom:17%}}
/* The cast section sits behind the stage's last screenful and is already in place when the stage goes. */
.walk.live+.crew{min-height:100vh;min-height:100svh;margin-top:-100vh;margin-top:-100svh}
.walk.live+.crew img{clip-path:inset(50% 0)}
.walk.cut+.crew img{clip-path:inset(0);transition:clip-path .5s cubic-bezier(.2,.8,.2,1)}`,
  script: `
{
  const walk = document.getElementById("walk"), pin = walk.querySelector(".pin"), canvas = walk.querySelector("canvas");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;
  const pen = !still && canvas.getContext("2d");
  if (pen) {
    walk.classList.add("live");
    const COUNT = ${FRAMES}, frames = [], names = [...walk.querySelectorAll(".names b")];
    // When each name is up, as a share of the walk: Gus and Don while they are in the picture, then Mae alone.
    const says = [[.05, .25], [.56, 2], [.28, .49]];
    // The middle of each body in the clip, as [frame, across, down] shares of the picture, for the arrows to follow.
    const bodies = [
      [[0, .18, .36], [12, .17, .36], [18, .16, .37], [24, .145, .37], [30, .1, .39]],
      [[54, .44, .38], [66, .44, .41], [72, .46, .39], [78, .43, .42], [84, .44, .43], [90, .44, .42], [96, .45, .44], [103, .48, .45]],
      [[24, .74, .35], [30, .75, .38], [36, .76, .37], [42, .76, .39], [48, .785, .38], [54, .84, .39]],
    ];
    const since = [0, 0, 0], INK = "#d5121f", DRAWN = 620;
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
    // A marker line through these points, a little uneven, as far as the hand has got.
    const stroke = (points, thick, seed) => {
      pen.strokeStyle = INK; pen.lineCap = pen.lineJoin = "round";
      for (let i = 1; i < points.length; i++) {
        pen.lineWidth = thick * (.86 + .16 * Math.sin(i * .37 + seed) + .08 * Math.sin(i * 1.9 + seed * 3));
        pen.beginPath(); pen.moveTo(...points[i - 1]); pen.lineTo(...points[i]); pen.stroke();
      }
    };
    const curve = (a, b, c, d, n = 40) => Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n, u = 1 - t, q = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
      return [0, 1].map((k) => a[k] * q[0] + b[k] * q[1] + c[k] * q[2] + d[k] * q[3]);
    });
    const scrawl = (k, ink, frame, x, y, s) => {
      const d = canvas.width / pin.clientWidth, n = names[k], wide = n.offsetWidth * d, tall = n.offsetHeight * d;
      const left = k === 1 ? (canvas.width - wide) / 2 : n.offsetLeft * d, top = n.offsetTop * d, foot = top + tall * .99;
      const path = bodies[k], j = Math.max(1, path.findIndex((b) => b[0] >= frame)), [a, b] = [path[j - 1], path[j]];
      const t = clamp((frame - a[0]) / (b[0] - a[0])), to = [x + s * (a[1] + (b[1] - a[1]) * t), Math.min(y + s * (a[2] + (b[2] - a[2]) * t), top - tall * .35)];
      const thick = Math.max(5 * d, tall * .06), seed = k * 2.1 + 1;
      // Three quick passes under the name.
      const row = (from, end, up, down) => curve([left + wide * from, foot + tall * up], [left + wide * (from * .7 + end * .3), foot + tall * (up - .05)], [left + wide * (from * .3 + end * .7), foot + tall * (down + .06)], [left + wide * end, foot + tall * down]);
      const under = [...row(.01, .98, .05, .01), ...row(.98, .07, .01, .15), ...row(.07, .8, .15, .12)];
      // The arrow leaves the top of the name and bends in to the middle of the body.
      const from = [left + wide * [.13, .93, .86][k], top + tall * .08], dx = to[0] - from[0], dy = to[1] - from[1], bend = [-.3, .32, .3][k];
      const shaft = curve(from, [from[0] + dx * .1 - dy * -bend * .6, from[1] + dy * .45], [from[0] + dx * .45 - dy * -bend * .5, from[1] + dy * .95], to);
      const near = shaft[shaft.length - 7], turn = Math.atan2(to[1] - near[1], to[0] - near[0]), size = Math.max(thick * 4.2, 22 * d);
      const barb = (off) => curve(to, to, [to[0] - Math.cos(turn + off) * size * .6, to[1] - Math.sin(turn + off) * size * .6], [to[0] - Math.cos(turn + off) * size, to[1] - Math.sin(turn + off) * size], 10);
      let rest = Math.round(ink * (under.length + shaft.length + 22));
      for (const line of [under, shaft, barb(.62), barb(-.5)]) { if (rest > 1) stroke(line.slice(0, rest), thick, seed); rest -= line.length; }
    };
    const draw = (p, light) => {
      const w = canvas.width, h = canvas.height, i = Math.round(p * (COUNT - 1)), img = nearest(i);
      const mark = names.findIndex((n, k) => p >= says[k][0] && p < says[k][1]), ink = mark < 0 ? 0 : Math.min(1, (performance.now() - since[mark]) / DRAWN);
      const key = [img && img.src, p.toFixed(4), light.toFixed(2), w, h, mark, ink].join();
      if (key === drawn) return; drawn = key;
      pen.globalAlpha = 1; pen.fillStyle = "#000"; pen.fillRect(0, 0, w, h);
      if (!img) return;
      // The whole square fits at first; it grows to fill the screen as they get close, keeping Mae's face in view.
      const grow = clamp((p - .4) / .45), near = grow * grow * (3 - 2 * grow);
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
      if (mark >= 0) scrawl(mark, ink, p * (COUNT - 1), x, y, s);
    };
    const tick = () => {
      ticking = false;
      const box = walk.getBoundingClientRect(), tall = pin.clientHeight;
      const to = clamp(-box.top / (box.height - tall)), light = clamp(1.15 - box.top / tall * 1.3);
      at = Math.abs(to - at) < .0008 ? to : at + (to - at) * .22;
      walk.classList.toggle("cut", to > .995);
      let busy = false;
      names.forEach((n, k) => {
        const on = at >= says[k][0] && at < says[k][1];
        if (on && !n.classList.contains("on")) since[k] = performance.now();
        n.classList.toggle("on", on);
        busy ||= on && performance.now() - since[k] < DRAWN + 50;
      });
      if (box.top < tall && to <= .995) draw(at, light);
      if (!started && scrollY > tall * .1 && box.top < tall * 2.5 && box.bottom > -tall) load();
      if (at !== to || busy) run();
    };
    const run = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };
    addEventListener("scroll", run, { passive: true });
    addEventListener("resize", () => { size(); run(); });
    size(); run();
    document.fonts?.ready.then(() => { drawn = ""; run(); });
  }
}`,
});
