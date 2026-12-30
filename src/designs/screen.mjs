// Full screen: one piece of work at a time, with a rail underneath to move between them.
const grounds = { somebodystolethat: ["#a81616", "#fff"], "aii-coach": ["#e2e1dc", "#000"] };
import hangman from "../hangman.mjs";
import account from "../account.mjs";
import tipWindow from "../tips.mjs";
import castWalk from "../walk.mjs";
import donorLines from "../donors.mjs";
export default ({ esc, about, cast, brand, games, websites, playLink, installLink, logo, logoOneLine, pyramid, accounts, accountScript, tips: tipLinks, tipNote }) => {
  const acct = accounts ? account({ esc, accounts, games: games.filter((g) => g.url) }) : { button: "", html: "", css: "" };
  const tips = tipLinks.paypal || tipLinks.kofi ? tipWindow({ esc, links: tipLinks, note: tipNote, shown: !!accounts }) : { button: "", html: "", css: "", script: "" };
  const donors = accounts && tips.button ? donorLines({ server: accounts }) : { html: "", css: "", script: "" };
  const walk = castWalk({ esc, names: cast.walk, alt: cast.walkAlt });
  const hang = hangman({ esc, brand, logo });
  const trailers = games.filter((g) => g.trailer);
  const watch = (g, label, look = "btn") => `<button class="${look}" type="button" data-trailer="${g.trailer.src}" data-poster="${g.trailer.poster}" data-title="${esc(g.title)} trailer">${label}</button>`;
  const videos = trailers.length
    ? trailers.map((g) => ({ id: "video-" + g.slug, group: "Videos", thumb: `<img src="${g.trailer.poster}" alt="">`, name: g.title + " trailer", html: `<section class="slide full" id="video-${g.slug}" aria-label="${esc(g.title)} trailer"><img class="bg" src="${g.trailer.poster}" alt=""><div class="cap"><h2>${esc(g.title)} trailer</h2><p>More videos are on the way.</p><div class="act">${watch(g, "Watch")}</div></div></section>` }))
    : [{ id: "videos", group: "Videos", thumb: `<span class="py">${pyramid()}</span>`, name: "Videos", html: `<section class="slide site vids" id="videos" aria-label="Videos"><div class="cap"><h2>Videos soon</h2><p>The first ones will go up here.</p></div>${pyramid()}</section>` }];
  const items = [
    ...games.map((g) => ({ id: g.slug, group: "Games", thumb: `<img src="img/${g.image}-800.webp" alt="">`, name: g.title, html: `<section class="slide full" id="${g.slug}" aria-label="${esc(g.title)}"><img class="bg" src="img/${g.image}.webp" alt="${esc(g.alt)}"><div class="cap"><h2>${g.logo ? `<img${g.logoTall ? ` class="tall"` : ""} src="${g.logo}" alt="${esc(g.title)}">` : esc(g.title)}</h2><p>${esc(g.text)}</p><div class="act">${g.url ? `<a class="btn" href="${playLink(g)}">Play</a>` : ""}${g.trailer ? watch(g, "Watch trailer", "btn alt") : ""}${installLink(g) ? `<a class="how" href="${installLink(g)}" aria-label="Install ${esc(g.title)} as an app">Install<i> as an app</i></a>` : ""}${g.status ? `<b class="status">${esc(g.status)}</b>` : ""}<span>${g.facts.filter(([k]) => k !== "Controls").map((f) => esc(f[0] + ": " + f[1]) + (f[2] ? ` <i class="later" title="Not available yet">${esc(f[2])}</i>` : "")).join("<br>")}</span></div></div></section>` })),
    ...websites.map((w) => ({ id: "site-" + w.image, group: "Websites", thumb: `<img src="img/${w.image}-800.webp" alt="">`, name: w.title, html: `<section class="slide site" id="site-${w.image}" aria-label="${esc(w.title)}" style="background:${grounds[w.image][0]};color:${grounds[w.image][1]}"><div class="cap"><h2>${esc(w.title)}</h2><p>${esc(w.text)}</p><div class="act"><a class="btn" href="${w.url}">Visit</a></div></div><img class="shot" src="img/${w.image}.webp" alt="The ${esc(w.title)} home page"></section>` })),
    ...videos,
  ];
  const groups = [...new Set(items.map((i) => i.group))];
  return {
    ground: "#000000",
    css: `
body{background:#000;color:#fff}
.screen{position:relative;display:grid;grid-template-rows:minmax(0,1fr) auto;height:100svh;overflow:hidden}
.brandbar{position:absolute;z-index:3;top:clamp(14px,2vw,28px);left:var(--gutter);filter:none}
.brandbar svg{height:clamp(46px,4.600vw,72px);width:auto}
.brandbar{transition:color .25s}
.deck{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}
.deck::-webkit-scrollbar{display:none}
.slide{position:relative;flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always;overflow:hidden}
.full .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.full::after{content:"";position:absolute;inset:0;background:linear-gradient(#0009,#0000 26%,#0000 42%,#000d 92%)}
.full .cap{position:absolute;z-index:1;left:var(--gutter);right:var(--gutter);bottom:clamp(20px,3vw,40px)}
.cap h2{font:400 clamp(52px,8.400vw,132px)/1 Anton,Impact,sans-serif}
.cap h2 img{height:clamp(80px,8.600vw,140px);width:auto;max-width:100%;object-fit:contain;object-position:0 50%}
.cap h2 img.tall{height:clamp(150px,15vw,240px);filter:drop-shadow(0 0 7px #000)}
.cap p{margin-top:12px;font-size:clamp(16px,1.500vw,20px);max-width:52ch}
.act{display:flex;align-items:center;gap:22px;margin-top:20px;font-size:15px;line-height:1.4}
.btn{background:#fff;color:#000;font-weight:800;font-size:20px;line-height:1;padding:18px 38px;text-decoration:none;flex:none}
.rail h3{position:relative}
.hold{all:unset;box-sizing:border-box;cursor:pointer;position:absolute;left:52px;top:-9px;width:32px;height:32px;padding:10px;color:#fff}.hold[hidden]{display:none}
.hold::before{content:"";display:block;width:12px;height:12px;background:currentColor;clip-path:polygon(0 0,33% 0,33% 100%,67% 100%,67% 0,100% 0,100% 100%,0 100%)}
.hold.off::before{clip-path:polygon(8% 0,100% 50%,8% 100%)}
.hold:focus-visible{outline:3px solid #7db2ff}
.later{font-style:normal;color:#8f8f8f}
.how i{font-style:normal}.how{flex:none;font-weight:700;font-size:17px;padding:10px 0}
.status{flex:none;font-weight:800;font-size:20px;line-height:1.2}
.btn:hover{background:${brand.colors.red};color:#fff}
button.btn{border:0;cursor:pointer;font-family:inherit}
.full .btn.alt{background:#000;color:#fff}.full .btn.alt:hover{background:${brand.colors.red}}
.player{border:0;padding:0;margin:auto;background:#000;width:min(100vw,177.78svh);max-width:none;max-height:none}
.player::backdrop{background:#000}
.player video{display:block;width:100%;max-height:100svh;background:#000}
.player button{position:fixed;z-index:1;top:14px;right:14px;padding:14px 22px;font-size:16px}
.site{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:clamp(20px,4vw,64px);align-items:center;padding:clamp(80px,8vw,120px) 0 clamp(20px,3vw,40px) var(--gutter)}
.site .cap h2{font-size:clamp(40px,4.300vw,72px)}
.site .shot{height:auto;aspect-ratio:16/10;object-fit:cover;object-position:0 0;width:100%}
.site .btn{background:#000;color:#fff}.site .btn:hover{background:#fff;color:#000}
.vids{background:${brand.colors.red}}
.vids .pyramid{height:min(100%,62vh);width:auto;max-width:100%;justify-self:center}
.rail{display:flex;gap:clamp(18px,2.400vw,36px);overflow-x:auto;scrollbar-width:none;padding:12px var(--gutter) calc(14px + env(safe-area-inset-bottom));background:#000}
.base{display:flex;align-items:center;min-width:0;background:#000}
.base .rail{flex:0 1 auto;min-width:0}
.more{flex:none;margin-left:auto;padding:16px var(--gutter) 16px 24px;font-weight:600;font-size:17px;text-decoration:none}
.more:hover{text-decoration:underline}
.more+.more{margin-left:0;padding-left:0}
.about{background:${brand.colors.blue};color:#fff;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:clamp(32px,6vw,104px);align-items:center;padding:clamp(72px,9vw,136px) var(--gutter)}
.about h2{font:400 clamp(44px,5.600vw,88px)/1.05 Anton,Impact,sans-serif}
.about p{margin-top:22px;max-width:58ch;font-size:clamp(17px,1.400vw,20px);line-height:1.6}
.about h2+p{margin-top:32px}
.about .pyramid{width:100%;height:auto;max-height:62vh}
.crew{background:#000;color:#fff;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,6vw,104px);align-items:center;padding:clamp(72px,9vw,136px) var(--gutter)}
.crew img{display:block;width:100%;height:auto}
.crew h2{font:400 clamp(44px,5.600vw,88px)/1.05 Anton,Impact,sans-serif}
.crew p{margin-top:8px;max-width:50ch;font-size:clamp(17px,1.400vw,20px);line-height:1.6}
.crew h2+p{margin-top:20px}
.crew h3{margin-top:28px;font:400 clamp(26px,2.200vw,34px)/1.1 Anton,Impact,sans-serif}
@media(max-width:760px){.crew{grid-template-columns:minmax(0,1fr)}}
.saying{background:#000;padding:clamp(72px,9vw,128px) var(--gutter) clamp(56px,6vw,88px)}
.saying cite{margin-top:20px;font-size:17px}
.rail::-webkit-scrollbar{display:none}
.rail h3{font:600 14px/1 var(--text);margin-bottom:9px}
.rail>div{flex:none}.rail h3{white-space:nowrap}
.rail .set{display:flex;gap:8px}
.rail .set button{all:unset;cursor:pointer;box-sizing:border-box;width:clamp(84px,7.200vw,132px);aspect-ratio:16/10;overflow:hidden;border:3px solid #000;outline:0 solid #fff;opacity:.62}
.rail .set button[aria-current=true]{outline:3px solid #fff;outline-offset:-1px;opacity:1}
.rail .set button:hover{opacity:1}
.rail .set button:focus-visible{outline:3px solid #7db2ff;opacity:1}
.rail img{width:100%;height:100%;object-fit:cover;object-position:50% 0}
.py{display:grid;place-items:center;height:100%;background:${brand.colors.red}}.py svg{height:84%;width:auto}
@media(max-width:760px),(max-aspect-ratio:1/1){
 .site{grid-template-columns:minmax(0,1fr);align-content:center;padding:84px var(--gutter) 24px;gap:22px}
 .full .bg{height:74%;object-position:62% 50%}
 .full::after{background:linear-gradient(#0009,#0000 20%,#0000 44%,#000 74%)}
 .site .shot,.vids .pyramid{order:-1}
 .vids .pyramid{height:auto;max-height:42vh;width:100%}
}
@media(max-width:760px){.about{grid-template-columns:minmax(0,1fr)}.about .pyramid{max-height:44vh}.base{display:block}.rail{padding-bottom:4px}.more{display:inline-block;padding:10px var(--gutter) calc(12px + env(safe-area-inset-bottom))}}
@media(max-width:560px){.full::after{background:linear-gradient(#0009,#0000 16%,#0002 28%,#000b 50%,#000 74%)}.act{flex-wrap:wrap;gap:14px}.how i{display:none}.act .btn{padding:16px 18px;font-size:18px}.act span{flex-basis:100%}}
@media(max-width:560px) and (max-height:740px){.cap h2 img.tall{height:76px}.act{gap:10px 14px}}
@media(max-width:374px){.act{gap:10px}.act .btn{padding:15px 12px;font-size:16px}.how{font-size:16px}.act span{font-size:14px}}
@media(max-height:480px){.more{display:none}.rail h3{display:none}.rail .set button{width:72px}.full .cap p{display:none}.cap h2 img.tall{height:118px}}${hang.css}${acct.css}${tips.css}${walk.css}
.corner{position:absolute;z-index:3;top:clamp(14px,2vw,28px);right:var(--gutter);display:flex;gap:8px;max-width:calc(100% - var(--gutter)*2 - 168px)}
.corner .who{position:static;flex:0 1 auto;min-width:0;max-width:46vw}
.tip{flex:none;min-height:46px;padding:0 20px;border:0;cursor:pointer;background:${brand.colors.red};color:#fff;font:700 17px/1 var(--text);white-space:nowrap}
.tip:hover{background:#fff;color:#000}
@media(max-width:430px){.corner{gap:6px}.corner .who,.tip{padding:0 11px;font-size:16px}}${donors.css}`,
    body: `<main><div class="screen">
${acct.button || tips.button ? `<div class="corner">${tips.button}${acct.button}</div>${donors.html}
` : ""}<div class="deck" id="deck" tabindex="0" role="region" aria-label="Work">
<a class="brandbar logo" href="#${items[0].id}" aria-label="${esc(brand.name)}">${logoOneLine}</a>
${items.map((i) => i.html).join("\n")}
</div>
<div class="base"><nav class="rail" aria-label="Main">${groups.map((g) => `<div><h3>${g}${g === "Videos" && !trailers.length ? " soon" : ""}${g === "Games" && games.length > 1 ? `<button class="hold" id="hold" type="button" aria-label="Stop changing games by itself" hidden></button>` : ""}</h3><div class="set">${items.filter((i) => i.group === g).map((i) => `<button data-to="${i.id}" aria-label="${esc(i.name)}">${i.thumb}</button>`).join("")}</div></div>`).join("")}</nav>
<a class="more" href="#about">About the studio</a><a class="more" href="#hangman">Play hangman</a></div></div>
${walk.html}
<section class="crew" id="cast"><img src="img/cast.webp" width="1024" height="1024" loading="lazy" alt="${esc(cast.alt)}"><div><h2>${esc(cast.title)}</h2><p>${esc(cast.text)}</p>${cast.people.map(([n, t]) => `<h3>${esc(n)}</h3><p>${esc(t)}</p>`).join("")}</div></section>
<section class="about" id="about"><div><h2>${esc(about.title)}</h2>${about.text.map((t) => `<p>${esc(t)}</p>`).join("")}</div>${pyramid()}</section>
${hang.html}
</main>
<footer class="saying"><blockquote>We must, indeed, all hang together, or most assuredly we shall all hang separately.</blockquote><cite>~B.Franklin</cite></footer>${trailers.length ? `
<dialog class="player" id="player"><button class="btn" type="button">Close</button><video controls playsinline preload="none"></video></dialog>` : ""}${acct.html}${tips.html}`,
    script: `{
  const deck = document.getElementById("deck"), slides = [...deck.querySelectorAll(".slide")], bar = document.querySelector(".brandbar");
  const buttons = [...document.querySelectorAll(".rail .set button")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let now = -1;
  const go = (i) => { i = Math.max(0, Math.min(slides.length - 1, i)); deck.scrollTo({ left: slides[i].offsetLeft, behavior: calm.matches ? "auto" : "smooth" }); };
  const mark = () => {
    const i = Math.round(deck.scrollLeft / deck.clientWidth);
    if (i === now) return; now = i;
    bar.style.color = slides[i].classList.contains("full") ? "#fff" : getComputedStyle(slides[i]).color;
    buttons.forEach((b, k) => b.setAttribute("aria-current", k === i));
    const b = buttons[i], rail = b.closest(".rail");
    rail.scrollTo({ left: b.getBoundingClientRect().left + rail.scrollLeft - rail.clientWidth / 2 + b.offsetWidth / 2, behavior: calm.matches ? "auto" : "smooth" });
  };
  buttons.forEach((b, i) => b.addEventListener("click", () => go(i)));
  bar.addEventListener("click", (e) => { e.preventDefault(); go(0); });
  deck.addEventListener("scroll", mark, { passive: true });
  addEventListener("resize", () => deck.scrollTo({ left: slides[now].offsetLeft }));
  const player = document.getElementById("player");
  if (player) {
    const film = player.querySelector("video");
    document.querySelectorAll("[data-trailer]").forEach((b) => b.addEventListener("click", () => {
      film.poster = b.dataset.poster; film.src = b.dataset.trailer; film.setAttribute("aria-label", b.dataset.title);
      player.showModal(); film.play().catch(() => {});
    }));
    player.querySelector("button").addEventListener("click", () => player.close());
    player.addEventListener("close", () => { film.pause(); film.removeAttribute("src"); film.load(); });
  }
  addEventListener("keydown", (e) => { if (document.querySelector("dialog[open]")) return; if (e.key === "ArrowRight") { e.preventDefault(); go(now + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(now - 1); } });
  mark();
  // The games take turns. A touch, a scroll or a key starts the turn over, and it stays put on a website or a video.
  // Phones keep :hover on the last button tapped, so only a real mouse counts as hovering.
  const TURN = 10000, busy = (matchMedia("(hover: hover)").matches ? ".act :hover, " : "") + ".act :focus-visible", count = ${games.length}, hold = document.getElementById("hold"), top = document.querySelector(".screen");
  if (hold) {
    let due = performance.now() + TURN, off = calm.matches;
    const show = () => { hold.classList.toggle("off", off); hold.setAttribute("aria-label", off ? "Change games by itself" : "Stop changing games by itself"); };
    const wait = () => { due = performance.now() + TURN; };
    hold.hidden = false; show();
    hold.addEventListener("click", () => { off = !off; due = performance.now() + (off ? 0 : TURN); show(); });
    for (const kind of ["pointerdown", "touchmove", "wheel", "keydown"]) top.addEventListener(kind, (e) => { if (!e.target.closest("#hold")) wait(); }, { passive: true });
    addEventListener("keydown", (e) => { if (e.key.startsWith("Arrow")) wait(); });
    setInterval(() => {
      if (off) return;
      if (document.hidden || document.querySelector("dialog[open]") || scrollY > innerHeight * .4 || slides[now].querySelector(busy)) return wait();
      if (now >= count || performance.now() < due) return;
      go((now + 1) % count); due = performance.now() + TURN;
    }, 100);
  }
}
${hang.script}${walk.script}${tips.script}${donors.script}${accounts ? "\n" + accountScript : ""}`,
  };
};
