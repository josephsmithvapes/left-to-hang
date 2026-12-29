// The tip window: a short note, then a link to the tip page, which takes the payment. It borrows the sign-in window's look.
// The tip page can't tell this site who tipped, so while it is open in the other tab the window changes to a question,
// and each answer leads to its own page.
export default ({ esc, tip, note }) => ({
  button: `<button class="tip" id="tip" type="button" aria-haspopup="dialog" aria-label="Leave a tip">$ Tip</button>`,
  html: `<dialog class="acct" id="tips" aria-labelledby="tipsTitle"><div class="in">
<div class="ask"><h2 id="tipsTitle">Leave a tip</h2><p class="why">${esc(note)}</p><div class="row"><a class="main" href="${esc(tip)}" target="_blank" rel="noopener">Tip on Ko-fi</a></div></div>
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
  ask.querySelector(".main").addEventListener("click", () => show(true));
  tips.addEventListener("click", (e) => { if (e.target === tips || e.target.closest(".shut")) tips.close(); });
}`,
});
