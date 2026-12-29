// Turns site.config.mjs into plain HTML in docs/, which GitHub Pages serves. No packages needed.
// Previews go to dist/ instead.
//   npm run build              the real site
//   npm run build -- preview   links straight to each game instead of through its waiting page
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { brand, games as allGames, site, websites, about, cast, pages } from "./site.config.mjs";
import { pyramid, rays } from "./src/pyramid.mjs";
import notePage from "./src/note-page.mjs";
import installPage from "./src/install-page.mjs";

// A game without a url can be seen but not opened. Only the live design (screen) shows those.
const games = allGames.filter((g) => g.url);
// PAYPAL=<link> and KOFI=<link> try the tip window out without changing the site's settings.
const tips = { paypal: process.env.PAYPAL ?? site.tips.paypal, kofi: process.env.KOFI ?? site.tips.kofi };
if (tips.paypal && !/^https:\/\/www\.paypal\.com\//.test(tips.paypal)) throw new Error("site.tips.paypal must start with https://www.paypal.com/");
if (tips.kofi && !/^https:\/\/ko-fi\.com\//.test(tips.kofi)) throw new Error("site.tips.kofi must start with https://ko-fi.com/");
if (/@|%40/.test(tips.paypal + tips.kofi)) throw new Error("A tip link has an email address in it, and this site is public");
const preview = process.argv.includes("preview");
const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const vars = `:root{${Object.entries(brand.colors).map(([k, v]) => `--${k}:${v}`).join(";")}}`;
const css = vars + "\n" + read("src/style.css");
const logo = read(brand.logo).trim(), logoOneLine = read(brand.logoOneLine).trim();
const playLink = (g) => (preview ? g.url : `play/${g.slug}/`);
const pic = (name, alt, sizes, eager) =>
  `<img src="img/${name}.webp" srcset="img/${name}-800.webp 800w, img/${name}.webp 1440w" sizes="${sizes}" alt="${esc(alt)}"${eager ? "" : ' loading="lazy"'}>`;

const page = ({ title, body, base = "", head = "", ground = brand.colors.black }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(site.description)}">
<meta name="theme-color" content="${ground}">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${base}favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${base}apple-touch-icon.png">
<link rel="stylesheet" href="${base}style.css">
${head}</head>
<body>
${body}
</body>
</html>
`;

const og = `<meta property="og:title" content="${esc(brand.name)}">
<meta property="og:description" content="${esc(site.description)}">
<meta property="og:type" content="website">
${site.url ? `<meta property="og:url" content="${site.url}/">\n<meta property="og:image" content="${site.url}/img/share.jpg">\n<meta name="twitter:card" content="summary_large_image">\n` : ""}`;

const cord = (drop) =>
  `<svg class="cord" style="--drop:${drop}" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="#fff" aria-hidden="true"><path d="M8 100L50 0L92 100" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
const sign = (href, art, name, kind) =>
  `<a class="sign" href="${href}">${art}<span><b>${esc(name)}</b><small>${kind}</small></span></a>`;
const [g1, g2] = games, w1 = websites[0];
const half = "(max-width: 1000px) 55vw, 40vw";

const home = page({
  title: brand.name,
  ground: brand.colors.blue,
  head: og,
  body: `<a class="skip" href="#games">Skip to the games</a>
<header class="wall">
  <div class="top">
    <a class="logo" href="#top" id="top" aria-label="${esc(brand.name)}">${logoOneLine}</a>
    <nav aria-label="Main"><a href="#games">Games</a><a href="#websites">Websites</a><a href="#videos">Videos</a></nav>
  </div>
  <div class="beam"></div>
  <div class="stage">
    <div class="say">
      <h1>Games and websites. Videos soon.</h1>
      <p>Play the games right in your browser. There is nothing to install and no account to make.</p>
    </div>
    <div class="link">${cord("clamp(44px, 6vw, 92px)")}${sign("#" + g1.slug, pic(g1.image, "", half, true), g1.title, "Game")}
      <div class="link">${cord("clamp(34px, 4vw, 60px)")}${sign("#videos", `<div class="plate">${pyramid()}</div>`, "Videos", "Coming soon")}</div>
    </div>
    <div class="link">${cord("clamp(70px, 10vw, 158px)")}${sign("#" + g2.slug, pic(g2.image, "", half, true), g2.title, "Game")}
      <div class="link">${cord("clamp(34px, 4vw, 60px)")}${sign("#websites", pic(w1.image, "", half, true), "Websites", "Web design")}</div>
    </div>
  </div>
</header>
<main>
<section class="games" id="games">
  <h2>Games</h2>
${games.map((g) => `  <article class="game" id="${g.slug}">
    ${pic(g.image, g.alt, "100vw")}
    <div class="info">
      <div><h3>${esc(g.title)}</h3><p>${esc(g.text)}</p><a class="play" href="${playLink(g)}">Play ${esc(g.title)}</a></div>
      <dl>${g.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </div>
  </article>`).join("\n")}
  <p class="note">A game that nobody has played for a while goes to sleep. The first person in may wait about a minute while it starts.</p>
</section>
<section class="sites" id="websites">
  <h2>Websites</h2>
  <ul>
${websites.map((w) => `    <li><a href="${w.url}">${pic(w.image, `The ${w.title} home page`, "(max-width: 680px) 100vw, 58vw")}<h3>${esc(w.title)}</h3></a><p>${esc(w.text)}</p></li>`).join("\n")}
  </ul>
</section>
<section class="videos" id="videos">
  <div><h2>Videos are coming soon</h2><p>The last stone isn't in place yet. The first videos will go up here.</p></div>
  <figure>${rays()}${pyramid()}</figure>
</section>
</main>
<footer>
  <blockquote>We must, indeed, all hang together, or most assuredly we shall all hang separately.</blockquote>
  <cite>Attributed to Benjamin Franklin, at the signing of the Declaration of Independence</cite>
  <div class="end"><a class="logo" href="#top" aria-label="${esc(brand.name)}, back to top">${logo}</a>${site.email ? `<a href="mailto:${site.email}">${esc(site.email)}</a>` : ""}</div>
</footer>
<script>
${read("src/swing.js")}</script>`,
});

// The live design is set in site.config.mjs. See another with: npm run build -- preview flyer (or note, screen)
const trial = ["flyer", "note", "screen"].find((d) => process.argv.includes(d)) || (site.design !== "signs" && site.design);
let index = home;
if (trial) {
  const d = (await import(`./src/designs/${trial}.mjs`)).default({ esc, about, cast, brand, games: trial === "screen" ? allGames : games, websites, playLink, installLink: (g) => (!preview && g.url && (g.app || process.env.APPS === "all") ? `install/?g=${g.slug}` : ""), logo, logoOneLine, pyramid, pic, tips, tipNote: site.tipNote, accounts: preview ? "" : process.env.ACCOUNTS ?? site.accounts, accountScript: read("src/account.js") });
  index = page({
    title: brand.name,
    ground: d.ground,
    head: `${preview ? `<meta name="claude:search" content="The ${esc(brand.name)} site, a portfolio and game hub. Open two browser games to play, look through website projects, and see where videos will go.">\n` : ""}${og}<style>${d.css}</style>\n`,
    body: d.body + (d.script ? `\n<script>\n${d.script}\n</script>` : ""),
  });
}

const folder = preview ? "dist" : "docs";
const out = new URL(folder + "/", import.meta.url);
rmSync(out, { recursive: true, force: true });
cpSync(new URL("public/", import.meta.url), out, { recursive: true });
writeFileSync(new URL("style.css", out), css);
writeFileSync(new URL("index.html", out), index);
if (!preview)
  for (const g of games) {
    const dir = new URL(`play/${g.slug}/`, out);
    mkdirSync(dir, { recursive: true });
    writeFileSync(new URL("index.html", dir), page({
      title: `${g.title}, starting`, base: "../../",
      body: `<main class="wait"><h1>${g.logo ? `<img src="../../${g.logo}" alt="${esc(g.title)}">` : esc(g.title)}</h1><p id="say" role="status">Opening the game.</p><a class="play" id="go" href="${g.url}" hidden>Open ${esc(g.title)}</a><noscript><a class="play" href="${g.url}">Open ${esc(g.title)}</a></noscript></main>
<script>
${read("src/wait.js")}</script>`,
    }));
  }
if (!preview) {
  for (const [path, words] of Object.entries(pages)) {
    const t = notePage({ esc, brand, logoOneLine, words });
    mkdirSync(new URL(path + "/", out));
    writeFileSync(new URL(path + "/index.html", out), page({ title: `${words.title} ${brand.name}`, base: "../", head: `<meta name="robots" content="noindex">\n<style>${t.css}</style>\n`, body: t.body }));
  }
  // APPS=all shows every game on the guide, to try it out before a game is ready for it.
  const apps = games.filter((g) => g.app || process.env.APPS === "all");
  if (apps.length) {
    const t = installPage({ esc, brand, logoOneLine, games: apps });
    mkdirSync(new URL("install/", out));
    writeFileSync(new URL("install/index.html", out), page({ title: `Play full screen, ${brand.name}`, base: "../", head: `<style>${t.css}</style>\n`, body: `${t.body}\n<script>\n${t.script}\n</script>` }));
  }
  writeFileSync(new URL(".nojekyll", out), "");
  if (site.url) writeFileSync(new URL("CNAME", out), new URL(site.url).hostname + "\n");
}
console.log(`Built ${folder}/` + (preview ? " (preview)" : ""));
