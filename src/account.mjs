// The account window: one sign-in for every game. The accounts live on the Left To Hang accounts server, and
// src/account.js talks to it. It leaves a cookie on lefttohang.com that signs the player in to each game.
export default ({ esc, accounts, games }) => ({
  button: `<button class="pals" id="pals" type="button" hidden>Friends</button><button class="who" id="who" type="button">Sign in</button>`,
  html: `<dialog class="acct" id="acct" aria-labelledby="acctTitle"><div class="in" data-server="${esc(accounts)}" data-games="${esc(JSON.stringify(games.map((g) => ({ slug: g.slug, title: g.title, url: g.url, friends: g.friends }))))}">
<button class="shut" type="button">Close</button><h2 id="acctTitle"></h2><div id="acctBody"></div><p id="acctSay" role="status"></p></div></dialog>`,
  css: `
.who,.pals{position:absolute;z-index:3;top:clamp(14px,2vw,28px);right:var(--gutter);min-height:46px;padding:0 20px;border:0;background:#000;color:#fff;font:600 17px/1 var(--text);cursor:pointer;max-width:46vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pals{right:calc(var(--gutter) + var(--who,120px) + 8px)}
.who:hover,.pals:hover{background:#fff;color:#000}
@media(max-width:560px){.pals{right:var(--gutter);top:calc(clamp(14px,2vw,28px) + 54px)}}
.acct{border:0;padding:0;margin:auto;width:min(560px,100vw - 32px);max-height:calc(100dvh - 32px);background:#fff;color:#000}
.acct::backdrop{background:#000c}
.acct .in{display:grid;padding:clamp(24px,5vw,44px)}
.acct h2{font:400 clamp(38px,6vw,56px)/1.05 Anton,Impact,sans-serif;padding-right:84px}
.acct .shut{position:absolute;top:16px;right:16px;min-height:44px;padding:0 14px;border:0;background:none;font:600 16px/1 var(--text);cursor:pointer;color:inherit}
.acct p{margin-top:14px}.acct #acctSay:empty{display:none}
.acct form,.acct .stack{display:grid;gap:16px;margin-top:20px}
.acct label{display:grid;gap:6px;font-weight:600;font-size:16px}
.acct input{width:100%;min-height:48px;padding:10px 12px;border:1px solid #000;border-radius:0;font:400 18px/1.2 var(--text);background:#fff;color:#000}
.acct .small{font-size:15px;margin-top:-8px}.acct .news{padding-bottom:4px}
.acct .row{display:flex;flex-wrap:wrap;gap:12px}
.acct .row button,.acct .row a{min-height:48px;padding:14px 22px;border:0;background:#e2e1dc;color:#000;font:700 17px/20px var(--text);cursor:pointer;text-decoration:none}
.acct .row .main{background:#b3122a;color:#fff}.acct .row :is(button,a):hover{background:#000;color:#fff}
.acct button:disabled{opacity:.5;cursor:default}
.acct .code{font:700 26px/1.3 var(--text);letter-spacing:.04em;overflow-wrap:anywhere;user-select:all}
.acct dl{margin-top:20px}.acct dl div{grid-template-columns:minmax(0,1fr) auto;align-items:center;border-color:#0003;padding:12px 0}
.acct dt{font-size:18px}.acct dd span{display:block}.acct dl a{font-weight:600}
@media(max-height:480px){.who,.pals{min-height:44px}}`,
});
