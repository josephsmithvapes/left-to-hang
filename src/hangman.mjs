// Hangman, played on the studio's logo. A noose hangs from the logo's rope and each wrong
// letter adds a part of the figure. Get the word and the rope snaps, the figure drops free,
// and what is left is the real logo. The logo itself is never changed.
import { readFileSync } from "node:fs";
import { topics } from "./hangman-words.mjs";
import { redcoat } from "./hanged-man.mjs";

const icons = {
  // A flying V guitar
  metal: `<path d="M12 14.500 5 28M20 14.500 27 28M12 14.500 14.500 19 16 23 17.500 19 20 14.500M5 28h4l7-9 7 9h4M16 15V3M13.500 3h5"/>`,
  america: `<path d="m16 3 3.500 9.200 9.800.500-7.600 6.200 2.500 9.500L16 23l-8.200 5.400 2.500-9.500-7.600-6.200 9.800-.500z"/>`,
  occult: `<path d="M16 3 30 28H2zM8.500 20.500q7.500-8 15 0-7.500 7-15 0z"/><circle cx="16" cy="20.300" r="2"/>`,
};

export default ({ esc, brand, logo }) => {
  // Take the snapped threads out of the logo's post so they can appear when the rope breaks.
  const post = logo.match(/<path transform="translate\(0\.00 0\.00\)[^>]* d="([^"]+)"/)[1];
  const parts = post.split(/(?<=Z)/), loose = parts.filter((p) => /^M(23\.70|36\.50|49\.30 120\.00|56\.80)/.test(p));
  if (loose.length !== 4) throw new Error("The logo's rope has changed; update src/hangman.mjs");
  const end = loose.filter((p) => !p.startsWith("M49.30 120")), rest = parts.filter((p) => !end.includes(p)).join("");
  const board = logo.replace(post, rest).replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, "");
  const coils = Array.from({ length: 4 }, (_, i) => `<path d="M-21 ${40 + i * 10}L21 ${32 + i * 10}V${39.500 + i * 10}L-21 ${47.500 + i * 10}Z"/>`).join("");
  return {
    css: `
.hang{background:${brand.colors.red};color:#fff;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(28px,6vw,104px);align-items:center;min-height:100svh;padding:clamp(64px,7vw,112px) var(--gutter)}
.hang h2{font:400 clamp(44px,5.600vw,88px)/1.05 Anton,Impact,sans-serif}
.hang .rule{margin-top:12px;font-size:clamp(17px,1.400vw,20px)}
.board{display:block;width:100%;height:auto;max-height:78vh;overflow:visible}
.frayed{visibility:hidden}
.won .frayed{visibility:visible}
.part{opacity:0}
.part.on{opacity:1;transition:opacity .2s}
.drop,.sway{transform-box:view-box;transform-origin:32.300px 28px}
.won .drop{transform:translateY(190px) rotate(-5deg);opacity:0;transition:transform .7s cubic-bezier(.5,0,.9,.5) .12s,opacity .22s linear .6s}
.jolt .sway{animation:sway 1.100s ease-out}
.lost .sway{animation:sway 4.500s ease-in-out infinite}
.won .post{animation:recoil .5s ease-out .12s}
@keyframes sway{0%,100%{transform:none}25%{transform:rotate(2.500deg)}70%{transform:rotate(-2.500deg)}}
@keyframes recoil{25%{transform:translateY(-5px)}60%{transform:translateY(2px)}}
.topics{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
.topics button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;min-height:48px;padding:8px 16px 8px 12px;font-weight:600;font-size:16px;border:2px solid #fff}
.topics button[aria-pressed=true]{background:#fff;color:#000}
@media(hover:hover){.topics button:hover{background:#000}.topics button[aria-pressed=true]:hover{background:#fff}}
.topics svg{width:28px;height:28px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:miter;stroke-linecap:square}
.hang .clue{margin-top:28px;font-size:clamp(18px,1.600vw,23px);line-height:1.4;min-height:2.800em}
.word{container-type:inline-size;margin-top:14px;min-height:clamp(120px,11vw,164px)}
.word>div{display:flex;flex-wrap:wrap;gap:14px clamp(20px,2.400vw,36px)}
.word .w{display:flex;gap:5px}
.word i{font:400 clamp(26px,3.200vw,48px)/1.15 Anton,Impact,sans-serif;font-style:normal;text-align:center;width:min(1em,calc(100cqw / var(--n) - 5px));border-bottom:4px solid #fff}
.word i.mark{width:auto;border-color:#0000}
.word i.missed{color:#000}
.keys{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:6px;margin-top:22px;max-width:620px}
.keys button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;font:600 19px/48px var(--text);height:48px;background:#000;color:#fff}
@media(hover:hover){.keys button:hover{background:#fff;color:#000}}
.keys button[aria-disabled=true]{cursor:default;background:#0000;color:#fff;box-shadow:inset 0 0 0 2px #fff6;text-decoration:line-through 2px}
.keys button.hit[aria-disabled=true]{background:#fff;color:#000;text-decoration:none}
.topics button:focus-visible,.keys button:focus-visible,.hang .next:focus-visible{outline:3px solid #fff;outline-offset:3px}
.after{display:flex;flex-wrap:wrap;align-items:center;gap:14px 24px;margin-top:22px;min-height:56px;font-size:18px;line-height:1.4}
.after p{flex:0 1 auto}
.hang .next:hover{background:#000;color:#fff}
@media(max-width:860px){.hang{grid-template-columns:minmax(0,1fr);min-height:0;gap:24px}.board{max-height:40svh}.keys{grid-template-columns:repeat(7,minmax(0,1fr));max-width:none}.word{min-height:112px}.topics{margin-top:20px;gap:8px}.topics button{padding:6px 12px 6px 8px;font-size:15px}.hang .clue{margin-top:20px}}
@media(max-width:560px){.hang{padding-top:36px;padding-bottom:32px;gap:16px}.board{max-height:25svh}.hang h2{font-size:38px}.hang .rule{margin-top:6px;font-size:16px;line-height:1.35}.topics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:14px}.topics button{flex-direction:column;justify-content:center;gap:4px;padding:8px 2px;font-size:13px;line-height:1.1;text-align:center}.topics svg{width:24px;height:24px}.hang .clue{margin-top:14px;font-size:17px;line-height:1.3;min-height:2.600em}.word{margin-top:8px;min-height:84px}.word>div{gap:8px 18px}.keys{margin-top:12px;gap:5px}.keys button{height:44px;line-height:44px}.after{margin-top:12px;gap:8px 16px;font-size:16px}.hang .next{padding:14px 22px;font-size:17px}}
@media(prefers-reduced-motion:reduce){.part.on,.won .drop{transition:none}.sway,.won .post{animation:none!important}}`,
    html: `<section class="hang" id="hangman" aria-labelledby="hang-title">
<svg class="board" id="board" viewBox="-14 -6 448 384" fill="currentColor" role="img" aria-label="The redcoat's noose, hanging from the ${esc(brand.name)} logo">
<g class="post">${board}<path class="frayed" d="${end.join("")}"/></g>
<g class="sway"><g class="drop"><g transform="translate(32.300 84) scale(.96)">${coils}<path d="M-6 77C-38 84 -34 113 0 123C34 113 38 84 6 77" fill="none" stroke="currentColor" stroke-width="7"/>${redcoat(brand.colors.red).map((p) => `<g class="part">${p}</g>`).join("")}</g></g></g>
</svg>
<div><h2 id="hang-title">Hangman</h2><p class="rule">Get the word and the rope snaps. Miss six letters and the redcoat hangs.</p>
<div class="topics" role="group" aria-label="Choose a subject">${topics.map((t) => `<button type="button" data-topic="${t.id}" aria-pressed="false"><svg viewBox="0 0 32 32" aria-hidden="true">${icons[t.id]}</svg>${esc(t.name)}</button>`).join("")}</div>
<p class="clue" id="clue"></p>
<div class="word" id="word" role="img"></div>
<div class="keys" id="keys" role="group" aria-label="Letters">${[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((l) => `<button type="button" data-letter="${l}">${l}</button>`).join("")}</div>
<div class="after"><p id="verdict" role="status"></p><button class="btn next" id="next" type="button" hidden>Next word</button></div>
<noscript><p>The game needs JavaScript.</p></noscript></div>
</section>`,
    script: `const HANGMAN = ${JSON.stringify(Object.fromEntries(topics.map((t) => [t.id, t.words])))};\n${readFileSync(new URL("./hangman.js", import.meta.url), "utf8")}`,
  };
};
