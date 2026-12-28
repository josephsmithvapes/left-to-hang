// The tip window: a short note, then a link to the tip page, which takes the payment. It borrows the sign-in window's look.
export default ({ esc, tip, note }) => ({
  button: `<button class="tip" id="tip" type="button" aria-haspopup="dialog" aria-label="Leave a tip">$ Tip</button>`,
  html: `<dialog class="acct" id="tips" aria-labelledby="tipsTitle"><div class="in">
<h2 id="tipsTitle">Leave a tip</h2><p class="note">${esc(note)}</p><div class="row"><a class="main" href="${esc(tip)}" target="_blank" rel="noopener">Tip on Ko-fi</a></div><button class="shut" type="button">Close</button></div></dialog>`,
  css: `
#tips .note{margin-top:18px;font-size:19px;line-height:1.5}#tips .row{margin-top:26px}
#tips a:focus-visible{outline:3px solid #000;outline-offset:3px}`,
  script: `
{
  const tips = document.getElementById("tips");
  document.getElementById("tip").addEventListener("click", () => tips.showModal());
  tips.addEventListener("click", (e) => { if (e.target === tips || e.target.closest(".shut, .main")) tips.close(); });
}`,
});
