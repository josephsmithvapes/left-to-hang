// /install: how to keep a game on a phone or computer as an app, in pictures. Games with `app: true` in site.config.mjs are on it.
// Steps checked 2026-12-29 against the help pages of Apple, Google, Microsoft and Mozilla. Menus get renamed, so look again now and then.
const RED = "#d5121f";
export default ({ esc, brand, logoOneLine, games }) => {
  const first = games[0];
  // Pictures are 240 x 180, black line on white, with the thing to press circled in red marker.
  const pic = (...parts) => `<svg viewBox="0 0 240 180" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${parts.join("")}</svg>`;
  const at = (x, y, s, what) => `<g transform="translate(${x} ${y}) scale(${s})" stroke-width="${(5 / s).toFixed(2)}">${what}</g>`;
  const text = (x, y, words, size = 15, anchor = "start") => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${esc(words)}</text>`;
  const ring = (x, y, rx, ry) => {
    const p = (a, b) => `${(x + rx * a).toFixed(1)} ${(y + ry * b).toFixed(1)}`;
    return `<path class="ink" pathLength="1" d="M${p(-.55, -.98)}C${p(.35, -1.2)} ${p(1.08, -.75)} ${p(1.03, .05)}C${p(.98, .85)} ${p(.3, 1.08)} ${p(-.25, 1.02)}C${p(-.9, .95)} ${p(-1.1, .4)} ${p(-1, -.15)}C${p(-.9, -.75)} ${p(-.35, -1.12)} ${p(.45, -.98)}"/>`;
  };
  const arrow = (d) => `<path class="ink" pathLength="1" d="${d}"/>`;
  const face = (x, y, s) => `<image class="face" href="../img/app/${first.slug}.png" x="${x}" y="${y}" width="${s}" height="${s}" style="clip-path:inset(0 round ${s * .22}px)"/><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * .22}" stroke-width="3"/>`;
  // Drawn on a 24 x 24 grid.
  const share = `<path d="M8 9H5v12h14V9h-3M12 15V2M8 6l4-4 4 4"/>`, plus = `<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>`, get = `<path d="M13 4H3v13h18v-5M8 21h8M17 2v8M13.500 7l3.500 3.500L20.500 7"/>`;
  const dots = (x, y, down) => [-1, 0, 1].map((i) => `<circle cx="${x + (down ? 0 : i * 11)}" cy="${y + (down ? i * 11 : 0)}" r="3.500" fill="#000" stroke="none"/>`).join("");
  const phone = `<rect x="78" y="8" width="84" height="164" rx="16"/><path d="M110 20h20"/>`;
  const laptop = `<path d="M46 134V28a8 8 0 0 1 8-8h132a8 8 0 0 1 8 8v106M24 134h192l-8 20H32z"/>`;
  const win = `<rect x="14" y="16" width="212" height="148" rx="10"/><path d="M14 56h212"/>`;
  const list = (icon, words, y = 90) => `<path d="M20 172V26a12 12 0 0 1 12-12h176a12 12 0 0 1 12 12v146" /><path d="M38 40h70M38 ${y + 52}h96" stroke="#bbb"/>${at(34, y - 17, 1.35, icon)}${words.map((w, i) => text(78, y + 6 + (i - (words.length - 1) / 2) * 19, w, 16)).join("")}`;
  const press = (word, extra = "") => `<rect x="26" y="20" width="188" height="140" rx="14"/>${face(44, 38, 48)}<path d="M108 52h84M108 72h52" stroke="#bbb"/>${extra}<rect x="124" y="112" width="74" height="32" rx="8" fill="#000"/><text x="161" y="133" font-size="15" text-anchor="middle" fill="#fff">${word}</text>${ring(161, 128, 50, 26)}`;
  const key = (x, w, word) => `<rect x="${x}" y="62" width="${w}" height="56" rx="10"/><path d="M${x + 8} 128h${w - 16}"/>${text(x + w / 2, 97, word, 20, "middle")}`;
  const onPhone = pic(phone, face(94, 58, 52), arrow("M34 146C36 112 54 92 86 88M72 78l15 10-13 13"));
  const onLaptop = pic(laptop, face(92, 46, 56), arrow("M20 100C28 70 52 60 84 72M70 58l15 14-18 7"));
  const sideways = pic(`<rect x="26" y="42" width="188" height="96" rx="16"/><path d="M40 82v16"/>`, face(92, 62, 56), arrow("M60 32C90 12 150 12 178 28M164 14l15 15-19 4"));
  const bar = (inner) => pic(`<path d="M20 8v144a20 20 0 0 0 20 20h160a20 20 0 0 0 20-20V8"/>`, inner);
  const menu = (icon, words) => pic(list(icon, words), ring(120, 90, 101, 34));
  const chrome = (win_) => [
    [onLaptop, `Open <a class="go">the game</a> in Chrome.`],
    [pic(win, `<path d="M32 36h132" stroke="#bbb"/>`, dots(200, 36, true), text(52, 100, "Cast, save,", 18), text(52, 124, "and share", 18), `<path d="M182 101l8 8-8 8"/>`, ring(200, 36, 19, 26), ring(120, 107, 94, 41)), `Click <b>⋮</b> at the top right, then <b>Cast, save, and share</b>.`],
    [menu(get, ["Install page", "as app"]), `Click <b>Install page as app</b>.`],
    [pic(press("Install")), `Click <b>Install</b>.`],
    win_ ? f11 : full,
  ];
  const f11 = [pic(key(76, 88, "F11"), ring(120, 94, 66, 50)), `Open it from its new icon and press <b>F11</b> to fill the screen. Press it again to go back.`];
  const full = [pic(key(24, 58, "ctrl"), key(90, 72, "cmd"), key(170, 46, "F"), ring(120, 94, 109, 56)), `Open it from its new icon and press <b>Control, Command and F</b> to fill the screen.`];
  const ways = [
    ["iphone", "iPhone & iPad", [["Safari", [
      [onPhone, `Open <a class="go">the game</a> in Safari.`],
      [bar(`<rect x="36" y="118" width="128" height="36" rx="18"/><path d="M58 136h70" stroke="#bbb"/><circle cx="194" cy="136" r="18"/>${dots(194, 136).replace(/r="3.500"/g, 'r="2.500"')}${at(90, 32, 2.1, share)}${ring(194, 136, 27, 27)}${ring(115, 57, 40, 38)}`), `Tap <b>•••</b>, then <b>Share</b>. If you don't see •••, the Share button is already on screen.`],
      [menu(plus, ["Add to", "Home Screen"]), `Scroll down and tap <b>Add to Home Screen</b>.`],
      [pic(press("Add")), `Leave <b>Open as Web App</b> on and tap <b>Add</b>.`],
      [sideways, `Play from the new icon, with your phone turned sideways.`],
    ]]]],
    ["android", "Android", [["Chrome", [
      [onPhone, `Open <a class="go">the game</a> in Chrome.`],
      [pic(`<path d="M20 172V28A20 20 0 0 1 40 8h160a20 20 0 0 1 20 20v144"/><rect x="36" y="26" width="132" height="36" rx="18"/><path d="M58 44h74" stroke="#bbb"/><path d="M20 80h200" stroke="#bbb"/>`, dots(195, 44, true), ring(195, 44, 19, 28)), `Tap <b>⋮</b> at the top right.`],
      [menu(get, ["Install and", "create shortcut"]), `Tap <b>Install and create shortcut</b>. Some phones call it <b>Add to Home screen</b>.`],
      [pic(press("Install")), `Tap <b>Install</b>.`],
      [sideways, `Play from the new icon. It fills the whole screen.`],
    ]]], "Using another browser? Look in its menu for “Add to Home screen”."],
    ["windows", "Windows PC", [["Chrome", chrome(true)], ["Edge", [
      [onLaptop, `Open <a class="go">the game</a> in Edge.`],
      [pic(win, `<path d="M32 36h118" stroke="#bbb"/>`, dots(192, 36), text(52, 98, "More tools", 18), text(52, 126, "Apps", 18), `<path d="M168 84l8 8-8 8M168 112l8 8-8 8"/>`, ring(192, 36, 27, 18), ring(118, 107, 92, 45)), `Click <b>•••</b> at the top right, then <b>More tools</b>, then <b>Apps</b>.`],
      [menu(get, ["Install this site", "as an app"]), `Click <b>Install this site as an app</b>.`],
      [pic(press("Install")), `Click <b>Install</b>.`],
      f11,
    ]]], "In Firefox, click the web apps button in the address bar. It needs Firefox 143 or later."],
    ["mac", "Mac", [["Safari", [
      [onLaptop, `Open <a class="go">the game</a> in Safari.`],
      [pic(`<path d="M14 172V26a10 10 0 0 1 10-10h192a10 10 0 0 1 10 10v146M14 60h212"/>`, text(34, 45, "Safari", 19), text(112, 45, "File", 19), text(178, 45, "Edit", 19), ring(129, 38, 31, 21)), `Click <b>File</b> in the bar at the top of the screen.`],
      [menu(`<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M6 16h12M12 7v5M9.500 10l2.500 2.500 2.500-2.500"/>`, ["Add to Dock"]), `Click <b>Add to Dock</b>. It needs macOS Sonoma or later.`],
      [pic(press("Add")), `Click <b>Add</b>.`],
      full,
    ]], ["Chrome", chrome(false)]]],
  ];
  const steps = (list) => `<ol>${list.map(([p, t]) => `<li>${p}<p>${t.replace('<a class="go">the game</a>', `<a class="go" href="../play/${first.slug}/">${esc(first.title)}</a>`)}</p></li>`).join("")}</ol>`;
  return {
    css: `
body{background:#000;color:#fff}
.top a svg{height:clamp(46px,4.600vw,72px);width:auto}.top{display:block;padding:clamp(14px,2vw,28px) var(--gutter)}.top a{display:inline-block}
main{padding:clamp(12px,2vw,28px) var(--gutter) 72px;max-width:1560px}
h1{font:400 clamp(50px,6.600vw,104px)/1.05 Anton,Impact,sans-serif}
.lead{margin-top:14px;font-size:clamp(18px,1.500vw,22px);line-height:1.45;max-width:46ch}
.pick{display:flex;flex-wrap:wrap;gap:14px;margin-top:28px}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.pick button{display:flex;align-items:center;gap:14px;padding:8px 20px 8px 8px;font-weight:800;font-size:18px;border:3px solid #555}
.pick img{width:56px;height:56px;border-radius:12px}
.pick button[aria-pressed=true]{border-color:#fff}
.tabs{display:flex;flex-wrap:wrap;gap:10px 30px;margin-top:34px}
.tabs button{padding:8px 0;font-weight:800;font-size:clamp(18px,1.700vw,24px);border-bottom:6px solid #0000;color:#bbb}
.tabs button:hover,.pick button:hover{color:#fff;border-color:#999}
.tabs button[aria-pressed=true]{color:#fff;border-color:${RED}}
:focus-visible{outline:3px solid #7db2ff;outline-offset:3px}
.js .way:not(.on){display:none}
.way>h2{font:400 clamp(32px,3.400vw,52px)/1.1 Anton,Impact,sans-serif;margin-top:40px}.js .way>h2{display:none}
.way h3{font:400 clamp(26px,2.400vw,36px)/1.1 Anton,Impact,sans-serif;margin-top:34px}
ol{list-style:none;margin:18px 0 0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(14px,1.500vw,24px);counter-reset:n}
li{counter-increment:n;position:relative}
li svg{width:100%;height:auto;background:#fff;padding:7%}
li::before{content:counter(n);position:absolute;left:0;top:0;background:#000;border:3px solid #fff;width:38px;height:38px;display:grid;place-items:center;font:400 20px/1 Anton,Impact,sans-serif}
li p{margin-top:12px;font-size:17px;line-height:1.4}
li text{fill:#000;stroke:none;font-family:Archivo,Arial,sans-serif;font-weight:750}li text[fill="#fff"]{fill:#fff}
.ink{stroke:${RED};stroke-width:6.500}
.also{margin-top:22px;max-width:60ch;color:#ddd}
.signin{margin-top:44px;max-width:60ch;font-size:17px}
.btn{display:inline-block;margin-top:28px;background:#fff;color:#000;font-weight:800;font-size:20px;line-height:1;padding:18px 38px;text-decoration:none}.btn:hover{background:${brand.colors.red};color:#fff}
@media(prefers-reduced-motion:no-preference){.js .on .ink{stroke-dasharray:1;animation:ink .5s .15s ease-out both}@keyframes ink{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}}
@media(max-width:900px){ol{grid-template-columns:minmax(0,1fr)}li{display:grid;grid-template-columns:minmax(0,46%) minmax(0,1fr);gap:16px;align-items:center}li p{margin:0}li::before{width:28px;height:28px;font-size:15px;border-width:2px}.tabs{gap:6px 24px}}`,
    body: `<header class="top"><a href="../" aria-label="${esc(brand.name)}, home">${logoOneLine}</a></header>
<main><h1>Play full screen</h1><p class="lead">Add a game to your phone or computer and it opens like an app, without the browser bars. It's free and takes a few taps.</p>
${games.length > 1 ? `<div class="pick" role="group" aria-label="Game">${games.map((g, i) => `<button type="button" data-g="${g.slug}" aria-pressed="${!i}"><img src="../img/app/${g.slug}.png" alt="">${esc(g.title)}</button>`).join("")}</div>` : ""}
<div class="tabs" role="group" aria-label="Your device" hidden>${ways.map(([id, name]) => `<button type="button" data-w="${id}" aria-pressed="false">${esc(name)}</button>`).join("")}</div>
${ways.map(([id, name, kinds, also]) => `<section class="way" id="${id}"><h2>${esc(name)}</h2>${kinds.map(([b, list]) => `<h3>${b}</h3>${steps(list)}`).join("")}${also ? `<p class="also">${esc(also)}</p>` : ""}</section>`).join("\n")}
<p class="signin">${games.length > 1 ? "Each game gets its own icon, so do this once for each one you play. " : ""}If you have an account, you may need to sign in again the first time you open the icon.</p>
<a class="btn" href="../">Back to the games</a></main>`,
    script: `{
  const games = ${JSON.stringify(Object.fromEntries(games.map((g) => [g.slug, g.title])))}, all = (s) => [...document.querySelectorAll(s)], ua = navigator.userAgent;
  document.documentElement.classList.add("js");
  document.querySelector(".tabs").hidden = false;
  const way = (id) => { all(".way").forEach((w) => w.classList.toggle("on", w.id === id)); all("[data-w]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.w === id)); };
  const game = (id) => {
    all(".face").forEach((f) => f.setAttribute("href", "../img/app/" + id + ".png"));
    all(".go").forEach((a) => { a.href = "../play/" + id + "/"; a.textContent = games[id]; });
    all("[data-g]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.g === id));
  };
  all("[data-w]").forEach((b) => (b.onclick = () => way(b.dataset.w)));
  all("[data-g]").forEach((b) => (b.onclick = () => game(b.dataset.g)));
  // An iPad says it is a Mac, but a Mac has no touch screen.
  way(/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? "iphone" : /Android/.test(ua) ? "android" : /Macintosh/.test(ua) ? "mac" : "windows");
  const asked = new URLSearchParams(location.search).get("g");
  if (Object.hasOwn(games, asked)) game(asked);
}`,
  };
};
