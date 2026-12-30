// "Last Donation" and "Top Donor", as a ticker in the middle of the top of the first screen. The accounts server receives the tips (tips.js in
// lth-accounts) and says who they are. The lines stay hidden until there is a tip to show.
// The page asks again every half minute, but only while somebody is looking and for ten quiet minutes at most: asking
// keeps a free server awake, and those hours are shared with the games.
export default ({ server }) => ({
  // The line is there twice, one behind the other, so it can run round without a gap. Readers only hear the first.
  html: `<button class="donors" id="donors" type="button" title="Stop or start the ticker" hidden><span class="run">${[0, 1].map((copy) => `<span class="lap"${copy ? ` aria-hidden="true"` : ""}><span hidden>Last Donation: <b></b></span><span hidden>Top Donor: <b></b></span></span>`).join("")}</span></button>`,
  css: `
.donors{all:unset;box-sizing:border-box;cursor:pointer;position:absolute;z-index:3;top:clamp(20px,2.300vw,34px);left:50%;transform:translateX(-50%);width:min(38vw,600px);overflow:hidden;padding:7px 0;background:#000c;color:#fff;font:500 17px/22px var(--text);white-space:nowrap}
.donors[hidden],.donors [hidden]{display:none}
.donors:focus-visible{outline:3px solid #7db2ff}
.donors .run{display:flex;width:max-content;min-width:200%;animation:donors var(--lap,16s) linear infinite}
.donors:hover .run,.donors.still .run{animation-play-state:paused}
.donors .lap{flex:1 0 50%;display:flex;justify-content:space-around}
.donors .lap>span{padding:0 22px;transition:background .6s}
.donors .new{background:#b3122a;transition:none}
.donors b{font-weight:800;white-space:pre}
@keyframes donors{to{transform:translateX(-50%)}}
@media(max-width:1199px){.donors{top:clamp(66px,calc(2vw + 54px),82px);width:min(100vw - var(--gutter)*2,600px);padding:3px 0;font-size:15px;line-height:20px}}
/* Signed in on a phone, the Friends button has the right end of that row. */
@media(max-width:560px){.screen:has(.pals:not([hidden])) .donors{top:78px;left:var(--gutter);transform:none;width:calc(100vw - var(--gutter)*2 - 128px)}}
@media(prefers-reduced-motion:reduce){.donors{cursor:default}.donors .run{animation:none;width:auto;min-width:0}.donors .lap{flex:1;flex-wrap:wrap;justify-content:center}.donors .lap+.lap{display:none}.donors .lap>span{padding:0 6px;white-space:normal;text-align:center}.donors b{white-space:normal}}`,
  script: `
{
  const box = document.getElementById("donors"), laps = [...box.querySelectorAll(".lap")], KEY = "lth-donors";
  const cost = (d) => " - " + new Intl.NumberFormat("en-US", { style: "currency", currency: d.currency, minimumFractionDigits: d.cents % 100 ? 2 : 0 }).format(d.cents / 100);
  let live = false;
  // The same pace however long the names are.
  const pace = () => { const wide = laps[0].getBoundingClientRect().width; if (wide) box.style.setProperty("--lap", (wide / 45).toFixed(1) + "s"); };
  const show = (said) => {
    let news = false;
    for (const lap of laps) [said.last, said.top].forEach((d, i) => {
      const row = lap.children[i], b = row.firstElementChild, now = d ? d.name + cost(d) : "";
      if (b.textContent === now && row.hidden === !d) return;
      row.hidden = !d; b.textContent = now; news = true;
      if (live && now) { row.classList.add("new"); setTimeout(() => row.classList.remove("new"), 15e3); }
    });
    box.hidden = !said.last && !said.top;
    if (news) pace();
  };
  box.addEventListener("click", () => box.classList.toggle("still"));
  addEventListener("resize", pace);
  document.fonts?.ready.then(pace);
  // What was there last time, while the server wakes up.
  try { const old = JSON.parse(localStorage.getItem(KEY)); if (old) show(old); } catch {}
  let busy = false, timer, moved = Date.now();
  const look = async () => {
    clearTimeout(timer);
    if (busy || document.hidden || Date.now() - moved > 600e3) return;
    busy = true;
    try {
      const reply = await fetch(${JSON.stringify(server)} + "/profile/tips", { signal: AbortSignal.timeout(75e3) });
      if (reply.ok) { const said = await reply.json(); show(said); live = true; try { localStorage.setItem(KEY, JSON.stringify(said)); } catch {} }
    } catch {}
    busy = false;
    clearTimeout(timer); timer = setTimeout(look, 30e3);
  };
  // Somebody who comes back, from a tip or from a break, sees the news at once.
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { moved = Date.now(); look(); } });
  for (const kind of ["pointerdown", "keydown", "scroll", "pointermove"]) addEventListener(kind, () => { const away = Date.now() - moved > 600e3; moved = Date.now(); if (away) look(); }, { passive: true });
  look();
}`,
});
