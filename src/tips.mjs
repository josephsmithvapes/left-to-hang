// The tip window: a short note, then PayPal and Ko-fi, which take the payment. It borrows the sign-in window's look.
// PayPal opens in this tab and sends people to /thanks/ or /no-worries/ itself. Ko-fi can't, so it opens in another tab,
// and the window here changes to a question whose answers lead to the same two pages.
// A second button stays in the bottom right corner. The bar under the games leaves room for it, and it steps aside
// while a hangman button is underneath.
export default ({ esc, links, note, shown }) => ({
  button: `<button class="tip" id="tip" type="button" aria-haspopup="dialog" aria-label="Leave a tip">$ Tip</button>`,
  html: `<button class="tip stay" id="tipStay" type="button" aria-haspopup="dialog" aria-label="Leave a tip">$ Tip</button><dialog class="acct" id="tips" aria-labelledby="tipsTitle"><div class="in">
<div class="ask"><h2 id="tipsTitle">Leave a tip</h2><p class="why">${esc(note)}</p>${shown ? `${links.paypal ? `<label class="as">Name to show on this site, if you like<input id="tipName" maxlength="24" autocomplete="nickname" placeholder="Anonymous"></label>` : ""}<p class="small">The last donation and the top donor are shown here with the amount.${links.paypal ? " With PayPal, only the name you type above is shown." : ""}${links.kofi ? " On Ko-fi it's your Ko-fi name, or Anonymous if you make the tip private." : ""}</p>` : ""}<div class="row">${links.paypal ? `<a class="main" id="paypal" href="${esc(links.paypal + (shown ? "&custom=lth%3A" : ""))}">Tip with PayPal</a>` : ""}${links.kofi ? `<a class="main" id="kofi" href="${esc(links.kofi)}" target="_blank" rel="noopener">Tip on Ko-fi</a>` : ""}</div></div>
<div class="back" hidden><h2>Welcome back</h2><p class="why">Did you leave a tip?</p><div class="row"><a class="main" href="thanks/">Yes, I did</a><a href="no-worries/">Not this time</a></div></div><button class="shut" type="button">Close</button></div></dialog>`,
  css: `
.tip.stay{position:fixed;z-index:4;right:var(--gutter);bottom:calc(34px + env(safe-area-inset-bottom));box-shadow:0 0 0 2px #fff}
.tip.stay.away{visibility:hidden}
.base{padding-right:calc(var(--gutter) + 102px)}.base .more{padding-right:26px}.base .more:last-child{padding-right:0}
@media(max-width:760px){.base{padding-right:0}.base .more{padding:15px var(--gutter) calc(17px + env(safe-area-inset-bottom))}.base .more+.more{padding-left:0}.tip.stay{bottom:calc(6px + env(safe-area-inset-bottom));min-height:44px}}
@media(max-width:375px){.base .more{font-size:15px;padding-right:16px}.base .more+.more{padding-left:0;padding-right:0}.tip.stay{right:10px}}
@media(max-height:480px){.base{padding-right:calc(var(--gutter) + 102px)}.tip.stay{bottom:calc(14px + env(safe-area-inset-bottom))}}
#tips .as{margin-top:20px}#tips .as+.small,#tips .why+.small{margin-top:12px;line-height:1.45}
#tips .why{margin-top:18px;font-size:19px;line-height:1.5}#tips .row{margin-top:26px}
#tips a:focus-visible{outline:3px solid #000;outline-offset:3px}`,
  script: `
{
  const tips = document.getElementById("tips");
  const [ask, back] = tips.querySelectorAll(".ask, .back");
  const show = (asked) => { ask.hidden = asked; back.hidden = !asked; };
  const stay = document.getElementById("tipStay");
  for (const b of [stay, document.getElementById("tip")]) b.addEventListener("click", () => { show(false); tips.showModal(); });
  const under = [...document.querySelectorAll(".hang button")];
  const step = () => {
    const a = stay.getBoundingClientRect();
    stay.classList.toggle("away", under.some((u) => { const r = u.getBoundingClientRect(); return r.width && r.left < a.right + 6 && r.right > a.left - 6 && r.top < a.bottom + 6 && r.bottom > a.top - 6; }));
  };
  for (const kind of ["scroll", "resize", "click", "keyup"]) addEventListener(kind, () => requestAnimationFrame(step), { passive: true });
  step();
  // PayPal hands this back with the tip, so the site knows what to call it. See tips.js in lth-accounts.
  const name = document.getElementById("tipName"), pay = document.getElementById("paypal");
  if (name) {
    pay.addEventListener("click", () => { const u = new URL(pay.href); u.searchParams.set("custom", "lth:" + name.value.trim()); pay.href = u; });
    name.addEventListener("keydown", (e) => { if (e.key === "Enter") pay.click(); });
  }
  document.getElementById("kofi")?.addEventListener("click", () => show(true));
  tips.addEventListener("click", (e) => { if (e.target === tips || e.target.closest(".shut")) tips.close(); });
}`,
});
