// Banknote: every game is a bill, printed in green with lathe-work and a red seal to press.
const f = (v) => v.toFixed(1);
const lathe = (R, a, k, turns = 1, phase = 0) => {
  let d = "";
  for (let i = 0; i <= 720; i++) {
    const t = (i / 720) * Math.PI * 2 * turns, r = R + a * Math.cos(k * t + phase);
    d += `${i ? "L" : "M"}${f(r * Math.cos(t))} ${f(r * Math.sin(t))}`;
  }
  return d + "Z";
};
const rosette = (inner = "") => {
  let p = "";
  for (let i = 0; i < 7; i++) p += lathe(66, 24, 12, 1, (i / 7) * Math.PI * 2) + lathe(34, 9, 9, 1, (i / 7) * Math.PI * 2);
  return `<svg class="rosette" viewBox="-94 -94 188 188" aria-hidden="true"><path d="${p}" fill="none" stroke="currentColor" stroke-width=".7"/><circle r="26" fill="var(--paper)"/>${inner}</svg>`;
};
const strip = () => {
  let d = "";
  for (let k = 0; k < 6; k++) for (let i = 0; i <= 240; i++) d += `${i ? "L" : "M"}${i}${" "}${f(10 + 8 * Math.sin((i / 24) * Math.PI * 2 + (k / 6) * Math.PI * 2) * (k % 2 ? 1 : 0.55))}`;
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 20" width="240" height="20"><path d="${d}" fill="none" stroke="#1b4a36" stroke-width=".8"/></svg>`)}")`;
};
export default ({ esc, brand, games, websites, playLink, logo, logoOneLine, pyramid, pic }) => ({
  ground: "#e9eee0",
  css: `
:root{--paper:#eef1e4;--green:#1b4a36;--seal:#a3142a}
body{background:var(--paper);color:var(--green)}
a:hover{text-decoration-thickness:2px}
h1,h2{font-weight:600}
.front{min-height:100svh;background:var(--green);color:var(--paper);--paper2:#1b4a36;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:24px clamp(24px,5vw,80px);align-items:center;padding:clamp(24px,4vw,56px) var(--gutter) 0;overflow:clip}
.front .logo svg{width:min(100%,430px);height:auto}
.front h1{font-size:clamp(40px,4.6vw,72px);margin-top:clamp(28px,4vw,56px);max-width:13ch}
.front p{margin-top:20px;font-size:19px;max-width:34ch}
.tiers{position:relative;align-self:end;max-width:760px;width:100%;justify-self:center}
.tiers .pyramid{width:100%;height:auto}
.tiers a{position:absolute;left:50%;transform:translateX(-50%);background:var(--green);text-decoration:none;font:600 clamp(24px,2.6vw,40px)/1 var(--display);padding:10px 16px 12px;white-space:nowrap}
.tiers a:hover,.tiers a:focus-visible{background:var(--paper);color:var(--green)}
.tiers a.v{top:24.4%;left:70%}.tiers a.w{top:49%;left:46.500%}.tiers a.g{top:77%;left:43%}
.bills{padding:clamp(56px,7vw,110px) var(--gutter)}
.bills>h2,.stamps>h2{font-size:clamp(52px,7vw,104px)}
.bill{margin-top:clamp(32px,4vw,64px);border:2px solid var(--green);padding:8px;background:var(--paper);max-width:1320px;margin-inline:auto}
.bill .in{position:relative;border:22px solid transparent;border-image:none;padding:clamp(14px,2vw,28px);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr) minmax(0,1fr);gap:clamp(16px,2.6vw,44px);align-items:center;background:
 ${strip()} 0 0/240px 20px repeat-x border-box,${strip()} 0 100%/240px 20px repeat-x border-box}
.bill h3{font:400 clamp(44px,4.4vw,68px)/1.05 Anton,Impact,sans-serif}
.bill .l p{margin-top:14px}
.oval{aspect-ratio:4/4.7;border-radius:50%;overflow:hidden;border:2px solid var(--green);outline:1px solid var(--green);outline-offset:6px;width:min(100%,360px);margin:8px auto}
.oval img{width:100%;height:100%;object-fit:cover}
.r{display:grid;justify-items:center;gap:20px;text-align:center}
.seal{position:relative;display:grid;place-items:center;width:clamp(170px,16vw,220px);aspect-ratio:1;color:var(--seal);text-decoration:none}
.seal .rosette{position:absolute;inset:0;width:100%;height:100%;transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.seal:hover .rosette,.seal:focus-visible .rosette{transform:rotate(30deg)}
.seal b{position:relative;background:var(--seal);color:#fff;font:600 34px/1 var(--display);padding:9px 18px 12px}
.r p{max-width:26ch;font-weight:500}
.stamps{padding:0 var(--gutter) clamp(64px,8vw,120px)}
.stamps ul{list-style:none;margin:clamp(28px,4vw,56px) 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(36px,4vw,64px) clamp(20px,3vw,48px)}
.stamps a{text-decoration:none;display:block}
.stamps img{aspect-ratio:16/10;object-fit:cover;object-position:50% 0;border:2px solid var(--green);outline:1px solid var(--green);outline-offset:5px}
.stamps h3{font:400 clamp(28px,2.8vw,42px)/1.05 Anton,Impact,sans-serif;margin-top:24px}
.stamps a:hover h3{text-decoration:underline;text-decoration-thickness:2px}
.stamps p{margin-top:8px;max-width:44ch}
.vid{background:var(--seal);color:#fff;padding:clamp(56px,7vw,110px) var(--gutter);display:grid;grid-template-columns:auto minmax(0,1fr);gap:clamp(24px,5vw,80px);align-items:center;--paper:var(--seal)}
.vid .rosette{width:clamp(150px,24vw,340px)}
.vid h2{font-size:clamp(44px,7vw,104px)}
.vid p{margin-top:16px;font-size:19px}
.foot2{background:var(--green);color:#eef1e4;padding:clamp(48px,6vw,88px) var(--gutter) 40px;display:flex;flex-wrap:wrap;gap:40px;justify-content:space-between;align-items:end}
.foot2 .logo svg{height:72px;width:auto}
.foot2 blockquote{font-size:clamp(28px,3.4vw,48px)}
footer cite{margin-top:14px}
@media(max-width:860px){
 .front{grid-template-columns:minmax(0,1fr);align-content:space-between}
 .front .logo svg{width:min(78%,320px)}
 .bill .in{grid-template-columns:minmax(0,1fr);text-align:center;border-inline-width:0;padding-inline:8px}
 .oval{width:min(78%,300px)}
 .bill .l p{max-width:40ch;margin-inline:auto}
}
@media(max-width:620px){.stamps ul{grid-template-columns:minmax(0,1fr)}.vid{grid-template-columns:minmax(0,1fr)}}
@media(prefers-reduced-motion:reduce){.seal .rosette{transition:none}}`,
  body: `<header class="front" id="top">
  <div><a class="logo" href="#top" aria-label="${esc(brand.name)}">${logo}</a><h1>Games you can play right now, in your browser.</h1><p>Websites too, and videos once the last stone is in place.</p></div>
  <nav class="tiers" aria-label="Main">${pyramid()}<a class="v" href="#videos">Videos soon</a><a class="w" href="#websites">Websites</a><a class="g" href="#games">Games</a></nav>
</header>
<main>
<section class="bills" id="games"><h2>Games</h2>
${games.map((g) => `<article class="bill" id="${g.slug}"><div class="in">
  <div class="l"><h3>${esc(g.title)}</h3><p>${esc(g.text)}</p></div>
  <div class="oval"><img src="img/note/${g.image}.webp" alt="${esc(g.alt)}"></div>
  <div class="r"><a class="seal" href="${playLink(g)}" aria-label="Play ${esc(g.title)}">${rosette()}<b>Play</b></a><p>${g.facts.filter(([k]) => k !== "Controls").map((f) => esc(f[0] + ": " + f[1])).join("<br>")}</p></div>
</div></article>`).join("\n")}
</section>
<section class="stamps" id="websites"><h2>Websites</h2><ul>${websites.map((w) => `<li><a href="${w.url}">${pic(w.image, `The ${w.title} home page`, "(max-width: 620px) 100vw, 50vw")}<h3>${esc(w.title)}</h3></a><p>${esc(w.text)}</p></li>`).join("")}</ul></section>
<section class="vid" id="videos">${rosette(`<path d="M-7 -11L12 0L-7 11Z" fill="currentColor"/>`)}<div><h2>Videos are coming soon</h2><p>The first ones will go up here.</p></div></section>
</main>
<footer class="foot2"><div><blockquote>We must, indeed, all hang together, or most assuredly we shall all hang separately.</blockquote><cite>Attributed to Benjamin Franklin</cite></div><a class="logo" href="#top" aria-label="${esc(brand.name)}, back to top">${logoOneLine}</a></footer>`,
  script: "",
});
