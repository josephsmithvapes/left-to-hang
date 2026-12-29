// "Last Donation" and "Top Donor", under the buttons at the top right. The accounts server receives the tips (tips.js in
// lth-accounts) and says who they are. The lines stay hidden until there is a tip to show.
// The page asks again every half minute, but only while somebody is looking and for ten quiet minutes at most: asking
// keeps a free server awake, and those hours are shared with the games.
export default ({ server }) => ({
  html: `<div class="donors" id="donors" hidden><p hidden>Last Donation: <b></b><i></i></p><p hidden>Top Donor: <b></b><i></i></p></div>`,
  css: `
.donors{position:absolute;top:54px;right:0;width:max-content;max-width:calc(100vw - var(--gutter)*2);display:grid;justify-items:end;gap:3px;font-size:15px;line-height:20px;color:#fff}
.donors[hidden],.donors [hidden]{display:none}
.donors p{display:flex;max-width:100%;margin:0;padding:3px 9px;background:#000c;white-space:nowrap;transition:background .6s}
.donors p.new{background:#b3122a;transition:none}
.donors b{font-weight:800;margin-left:.3em;overflow:hidden;text-overflow:ellipsis}.donors i{flex:none;font-style:normal;font-weight:800;white-space:pre}
@media(max-width:760px){.donors{font-size:13px;line-height:16px;gap:2px}.donors p{padding:1px 6px}}
@media(max-width:560px) and (max-height:700px){.donors{top:48px}}
@media(max-width:560px){.corner:has(.pals:not([hidden])) .donors{top:104px}}`,
  script: `
{
  const box = document.getElementById("donors"), rows = [...box.children], KEY = "lth-donors";
  const cost = (d) => " - " + new Intl.NumberFormat("en-US", { style: "currency", currency: d.currency, minimumFractionDigits: d.cents % 100 ? 2 : 0 }).format(d.cents / 100);
  let live = false;
  const show = (said) => {
    [said.last, said.top].forEach((d, i) => {
      const row = rows[i], [b, money] = row.children, was = b.textContent + money.textContent;
      row.hidden = !d; b.textContent = d ? d.name : ""; money.textContent = d ? cost(d) : "";
      const now = b.textContent + money.textContent;
      if (live && now && now !== was) { row.classList.add("new"); setTimeout(() => row.classList.remove("new"), 4000); }
    });
    box.hidden = !said.last && !said.top;
  };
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
