// A page with a short message beside a picture: /thanks and /no-worries. The words are in site.config.mjs.
export default ({ esc, brand, logoOneLine, words }) => ({
  css: `
body{background:#000;color:#fff}
.msg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);min-height:100svh}
.msg .words{display:flex;flex-direction:column;padding:clamp(14px,2vw,28px) var(--gutter)}
.msg .logo svg{height:clamp(46px,4.600vw,72px);width:auto}
.msg .logo{align-self:start;color:#fff}
.msg .in{margin:auto 0;padding:40px 0}
.msg h1{font:400 clamp(52px,6.600vw,112px)/1.05 Anton,Impact,sans-serif;text-wrap:balance}
.msg p{margin-top:20px;font-size:clamp(18px,1.500vw,22px);line-height:1.5;max-width:46ch}
.msg .btn{display:inline-block;margin-top:32px;background:#fff;color:#000;font-weight:800;font-size:20px;line-height:1;padding:18px 38px;text-decoration:none}
.msg .btn:hover{background:${brand.colors.red};color:#fff}
.msg a:focus-visible{outline:3px solid #7db2ff;outline-offset:3px}
.msg .cast{position:relative}
.msg .cast img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 35%}
@media(max-width:800px) and (orientation:portrait){.msg{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr}.msg .cast{order:-1}.msg .cast img{position:static;height:auto;max-height:54svh;aspect-ratio:1;object-position:50% 20%}.msg .words{padding-top:20px}.msg .in{margin:0;padding:24px 0 32px}.msg p{margin-top:14px}.msg .btn{margin-top:24px}}
@media(max-height:480px){.msg .in{padding:14px 0}.msg h1{font-size:44px}.msg p{margin-top:10px;font-size:16px}.msg .btn{margin-top:16px;padding:14px 28px}}`,
  body: `<main class="msg"><div class="words"><a class="logo" href="../" aria-label="${esc(brand.name)}, home">${logoOneLine}</a><div class="in"><h1>${esc(words.title)}</h1>${words.text.map((t) => `<p>${esc(t)}</p>`).join("")}<a class="btn" href="../">Back to the games</a></div></div>
<div class="cast"><img src="../img/${words.image}" alt="${esc(words.alt)}"></div></main>`,
});
