// The tip window: a short note, then PayPal and Ko-fi, which take the payment. It borrows the sign-in window's look.
// PayPal opens in this tab and sends people to /thanks/ or /no-worries/ itself. Ko-fi can't, so it opens in another tab,
// and the window here changes to a question whose answers lead to the same two pages.
export default ({ esc, links, note }) => ({
  button: `<button class="tip" id="tip" type="button" aria-haspopup="dialog" aria-label="Leave a tip">$ Tip</button>`,
  html: `<dialog class="acct" id="tips" aria-labelledby="tipsTitle"><div class="in">
<div class="ask"><h2 id="tipsTitle">Leave a tip</h2><p class="why">${esc(note)}</p><div class="row">${links.paypal ? `<a class="main" href="${esc(links.paypal)}">Tip with PayPal</a>` : ""}${links.kofi ? `<a class="main" id="kofi" href="${esc(links.kofi)}" target="_blank" rel="noopener">Tip on Ko-fi</a>` : ""}</div></div>
<div class="back" hidden><h2>Welcome back</h2><p class="why">Did you leave a tip?</p><div class="row"><a class="main" href="thanks/">Yes, I did</a><a href="no-worries/">Not this time</a></div></div><button class="shut" type="button">Close</button></div></dialog>`,
  css: `
#tips .why{margin-top:18px;font-size:19px;line-height:1.5}#tips .row{margin-top:26px}
#tips a:focus-visible{outline:3px solid #000;outline-offset:3px}`,
  script: `
{
  const tips = document.getElementById("tips");
  const [ask, back] = tips.querySelectorAll(".ask, .back");
  const show = (asked) => { ask.hidden = asked; back.hidden = !asked; };
  document.getElementById("tip").addEventListener("click", () => { show(false); tips.showModal(); });
  document.getElementById("kofi")?.addEventListener("click", () => show(true));
  tips.addEventListener("click", (e) => { if (e.target === tips || e.target.closest(".shut")) tips.close(); });
}`,
});
