// Show flyer: black ink on white, photocopied pictures, names as big as the sheet allows.
export default ({ esc, brand, games, websites, playLink, logo, pyramid }) => {
  // Each line is sized to the full width by the script below.
  const line = (t, tag = "span") => `<${tag} class="fit" data-fit>${esc(t)}</${tag}>`;
  const ht = (n, alt = "") => `<img src="img/flyer/${n}.png" alt="${esc(alt)}">`;
  return {
    ground: brand.colors.white,
    css: `
body{background:#fff;color:#000}
.fit{display:block;font:400 14vw/1 Anton,Impact,sans-serif;text-transform:uppercase;white-space:nowrap;width:max-content;transform-origin:0 0;letter-spacing:0}
.sheet{padding:clamp(14px,2vw,28px)}
.mast{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;padding-bottom:clamp(14px,2vw,28px)}
.mast .logo svg{height:clamp(92px,13vw,190px);width:auto}
.mast p{text-align:right;font-weight:700;font-size:clamp(15px,1.7vw,24px);line-height:1.25;max-width:17ch}
.bill a{display:block;text-decoration:none;border-top:clamp(6px,.8vw,12px) solid #000;padding:clamp(8px,1vw,16px) 0;overflow:hidden}
.bill a:hover{background:#000;color:#fff}
.bill a:last-child{border-bottom:clamp(6px,.8vw,12px) solid #000}
.cover{margin-top:clamp(14px,2vw,28px)}
.act{position:relative}
.act.dark{background:#000;color:#fff}
.act .pic{position:relative;overflow:hidden}
.act .pic img{width:100%;aspect-ratio:16/9;object-fit:cover}
.act .pic img+img{position:absolute;inset:0;height:100%;opacity:0;transition:opacity .2s}
.act .pic:hover img+img,.act .pic.live img+img{opacity:1}
.act .row{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto;gap:20px clamp(24px,4vw,64px);align-items:end;margin-top:clamp(16px,2vw,28px)}
.act p{font-size:clamp(17px,1.6vw,22px);font-weight:500;max-width:44ch}
.act .who{font-weight:800}
.go{display:block;background:#000;color:#fff;font:400 clamp(30px,3.6vw,54px)/1 Anton,Impact,sans-serif;text-transform:uppercase;text-decoration:none;padding:.42em .7em .46em;text-align:center}
.dark .go{background:#fff;color:#000}
.go:hover{outline:5px solid currentColor;outline-offset:-10px}
.also{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(24px,3vw,48px) clamp(14px,2vw,28px);margin-top:clamp(18px,2vw,28px)}
.also a{text-decoration:none}
.also img{border:3px solid #000;aspect-ratio:16/10;object-fit:cover;object-position:50% 0}
.also h3{font:400 clamp(21px,4vw,58px)/1.1 Anton,Impact,sans-serif;margin-top:12px;overflow-wrap:anywhere}
.also p{margin-top:8px;font-weight:500;max-width:40ch}
.also a:hover img{outline:5px solid #000}
.soon .pyramid{width:min(100%,820px);height:auto;margin:0 auto clamp(20px,3vw,40px)}
.foot{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap}
.foot .logo svg{height:110px;width:auto}
.foot p{max-width:34ch;font-weight:700}
@media(max-width:720px){.act .row{grid-template-columns:minmax(0,1fr)}.go{font-size:40px}.also p{display:none}}
@media(prefers-reduced-motion:reduce){.act .pic img+img{transition:none}}`,
    body: `<header class="sheet" id="top">
  <div class="mast"><a class="logo" href="#top" aria-label="${esc(brand.name)}">${logo}</a><p>Free to play in your browser. Nothing to install.</p></div>
  <nav class="bill" aria-label="Main">${games.map((g) => `<a href="#${g.slug}">${line(g.title)}</a>`).join("")}<a href="#websites">${line(`${websites.length} websites`)}</a><a href="#videos">${line("Videos soon")}</a></nav>
</header>
<main>
${games.map((g, i) => `<section class="act sheet${i % 2 ? "" : " dark"}" id="${g.slug}">
  ${line(g.title, "h2")}
  <a class="pic" href="${playLink(g)}" aria-label="Play ${esc(g.title)}" style="display:block">${ht(g.image, g.alt)}<img src="img/${g.image}.webp" alt=""></a>
  <div class="row"><p>${esc(g.text)}</p><p class="who">${g.facts.map((f) => esc(f[0] === "Players" ? "Players: " + f[1] : f[1])).join("<br>")}</p><a class="go" href="${playLink(g)}">Play it</a></div>
</section>`).join("\n")}
<section class="act sheet dark" id="websites">
  ${line("Websites", "h2")}
  <div class="also">${websites.map((w) => `<a href="${w.url}">${ht(w.image)}<h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></a>`).join("")}</div>
</section>
<section class="act sheet soon" id="videos">${pyramid()}${line("Videos coming soon", "h2")}</section>
</main>
<footer class="sheet" style="background:#000;color:#fff"><div class="foot"><a class="logo" href="#top" aria-label="${esc(brand.name)}, back to top">${logo}</a><p>We must, indeed, all hang together, or most assuredly we shall all hang separately.<br><span style="font-weight:400">Attributed to Benjamin Franklin</span></p></div></footer>`,
    script: `{
  // Stretch every big line to the width of its sheet.
  const lines = [...document.querySelectorAll("[data-fit]")];
  const fit = () => { for (const l of lines) { const size = parseFloat(getComputedStyle(l).fontSize), box = getComputedStyle(l.parentElement), room = l.parentElement.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight); l.style.fontSize = (size * room / l.getBoundingClientRect().width - .05) + "px"; } };
  fit(); document.fonts.ready.then(fit); addEventListener("resize", fit);
  // Touch screens have no hover, so a picture turns to color while it is in the middle of the screen.
  if (matchMedia("(hover: none)").matches) {
    const see = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("live", e.isIntersecting)), { rootMargin: "-38% 0px -38% 0px" });
    document.querySelectorAll(".pic").forEach((p) => see.observe(p));
  }
}`,
  };
};
