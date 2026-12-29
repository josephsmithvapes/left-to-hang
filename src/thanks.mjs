// lefttohang.com/thanks, where people land after leaving a tip. The words are in site.config.mjs.
export default ({ esc, brand, logoOneLine, thanks }) => ({
  css: `
body{background:#000;color:#fff}
.thanks{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);min-height:100svh}
.thanks .words{display:flex;flex-direction:column;padding:clamp(14px,2vw,28px) var(--gutter)}
.thanks .logo svg{height:clamp(46px,4.600vw,72px);width:auto}
.thanks .logo{align-self:start;color:#fff}
.thanks .in{margin:auto 0;padding:40px 0}
.thanks h1{font:400 clamp(52px,6.600vw,112px)/1.05 Anton,Impact,sans-serif;text-wrap:balance}
.thanks p{margin-top:20px;font-size:clamp(18px,1.500vw,22px);line-height:1.5;max-width:46ch}
.thanks .btn{display:inline-block;margin-top:32px;background:#fff;color:#000;font-weight:800;font-size:20px;line-height:1;padding:18px 38px;text-decoration:none}
.thanks .btn:hover{background:${brand.colors.red};color:#fff}
.thanks a:focus-visible{outline:3px solid #7db2ff;outline-offset:3px}
.thanks .cast{position:relative}
.thanks .cast img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 35%}
@media(max-width:800px) and (orientation:portrait){.thanks{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr}.thanks .cast{order:-1}.thanks .cast img{position:static;height:auto;max-height:54svh;aspect-ratio:1;object-position:50% 20%}.thanks .words{padding-top:20px}.thanks .in{margin:0;padding:24px 0 32px}.thanks p{margin-top:14px}.thanks .btn{margin-top:24px}}
@media(max-height:480px){.thanks .in{padding:14px 0}.thanks h1{font-size:44px}.thanks p{margin-top:10px;font-size:16px}.thanks .btn{margin-top:16px;padding:14px 28px}}`,
  body: `<main class="thanks"><div class="words"><a class="logo" href="../" aria-label="${esc(brand.name)}, home">${logoOneLine}</a><div class="in"><h1>${esc(thanks.title)}</h1>${thanks.text.map((t) => `<p>${esc(t)}</p>`).join("")}<a class="btn" href="../">Back to the games</a></div></div>
<div class="cast"><img src="../img/cast.webp" width="1024" height="1024" alt="${esc(thanks.alt)}"></div></main>`,
});
