// The account window. Nothing is kept in this page: the sign-in is a cookie only the accounts server can read.
{
  const box = document.getElementById("acct"), inside = box.querySelector(".in"), body = document.getElementById("acctBody"), title = document.getElementById("acctTitle"),
    line = document.getElementById("acctSay"), who = document.getElementById("who");
  const server = inside.dataset.server, games = JSON.parse(inside.dataset.games);
  let me = null, form = "make", busy = false, code = "", guest = null, careers = null;
  const typed = {};
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const button = (text, onclick, className = "") => el("button", { type: "button", textContent: text, onclick, className, disabled: busy });
  const random = (n) => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(n)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");

  async function ask(path, { method = "GET", data, as = me, name, raw } = {}) {
    const headers = {};
    if (as) headers.authorization = "Bearer " + as.id + "." + as.secret;
    if (name) headers["x-driver"] = encodeURIComponent(name);
    if (data) headers["content-type"] = "application/json";
    let reply;
    try {
      reply = await fetch(server + path, { method, headers, credentials: "include", body: data && JSON.stringify(data), signal: AbortSignal.timeout(75000) });
    } catch { throw new Error("The account server is not answering. Check your connection and try again."); }
    if (raw) return reply.ok ? new Uint8Array(await reply.arrayBuffer()) : null;
    const got = await reply.json().catch(() => ({}));
    if (!reply.ok) throw new Error(got.text || "The account server could not do that. Try again in a minute.");
    return got;
  }
  async function work(job) {
    if (busy) return;
    busy = true; draw();
    const slow = setTimeout(() => (line.textContent = "The account server was asleep and is starting up. This can take about a minute."), 1500);
    line.textContent = "One moment.";
    let said = "";
    try { said = (await job()) || ""; } catch (e) { said = e.message; }
    clearTimeout(slow);
    busy = false; draw(); line.textContent = said;
  }

  // What each game has counted for you. Every device has its own entry, and together they are the career.
  const sum = (all, pick) => all.reduce((n, e) => n + (Number(pick(e)) || 0), 0);
  const count = (n, one, many = one + "s") => n.toLocaleString() + " " + (n === 1 ? one : many);
  const read = {
    "rpm-rc": async () => {
      const all = await ask("/profile/saves/progress", { raw: true });
      if (!all) return "";
      // One byte, the length of the text, then the text.
      const size = new DataView(all.buffer).getUint32(1, true), by = Object.values(JSON.parse(new TextDecoder().decode(all.subarray(5, 5 + size)))?.by || {});
      return [count(sum(by, (e) => e.races), "race"), count(sum(by, (e) => e.wins), "win"), count(sum(by, (e) => e.laps), "lap")].join(", ");
    },
    "pxb-duel": async () => {
      const all = await ask("/profile/saves/pxb/career", { raw: true });
      if (!all) return "";
      const by = Object.values(JSON.parse(new TextDecoder().decode(all)).by || {}).map((e) => e.career?.totals?.all || {});
      return [count(sum(by, (e) => e.matches), "match", "matches"), count(sum(by, (e) => e.wins), "win"), count(sum(by, (e) => e.elims), "elimination")].join(", ");
    },
  };
  // A game only for friends: whether you are in, and for its owner, who is waiting.
  const atDoor = async (g) => {
    const at = "/profile/door/" + g.slug, me = await ask(at);
    if (!me.owner) return { new: "Friends only. Ask to be let in", asked: "Waiting to be let in", in: "You're on the friends list", out: "Friends only" }[me.state] || "";
    const waiting = (await ask(at + "/list")).friends.filter((f) => f.state === "asked").length;
    return el("a", { href: g.url + "/friends", textContent: "Friends list" + (waiting ? ", " + waiting + " waiting" : "") });
  };
  // The address for game news. It is only shown to its owner, who can change it or empty the box.
  let news = null;
  function newsForm() {
    if (news === null) return [];
    const box = el("input", { type: "email", maxLength: 254, autocomplete: "email", value: typed.news ?? news, disabled: busy });
    box.oninput = () => (typed.news = box.value);
    const f = el("form", { className: "news" }, el("label", {}, "Email for game news, optional", box), el("div", { className: "row" }, el("button", { type: "submit", textContent: "Save email", disabled: busy })));
    f.onsubmit = (e) => {
      e.preventDefault();
      work(async () => {
        news = (await ask("/profile/email", { method: "POST", data: { email: box.value } })).email;
        delete typed.news;
        return news ? "Saved. We'll tell you what is new." : "Your email is removed. You won't get any news.";
      });
    };
    return [f];
  }
  async function look() {
    const mine = me, found = {};
    ask("/profile/email").then((got) => { if (me === mine && !busy && typed.news === undefined) { news = got.email; draw(); } }).catch(() => {});
    await Promise.all(games.map(async (g) => { try { found[g.slug] = g.friends ? await atDoor(g) : (await read[g.slug]?.()) || "Nothing played yet"; } catch { found[g.slug] = ""; } }));
    if (me === mine) { careers = found; draw(); }
  }
  function enter(seat) { me = seat; careers = news = null; delete typed.news; look(); palsSoon(); }

  const show = (kind) => { form = kind; line.textContent = ""; draw(); body.querySelector("input")?.focus(); };
  function fields() {
    const field = (label, key, props = {}) => {
      const i = el("input", { type: "text", value: typed[key] || "", spellcheck: false, disabled: busy, ...props });
      i.setAttribute("autocapitalize", "none");
      i.oninput = () => (typed[key] = i.value);
      return el("label", {}, label, i);
    };
    const login = field("Login name", "login", { maxLength: 20, autocomplete: "username" });
    const password = (label, fresh) => field(label, "password", { type: "password", maxLength: 200, autocomplete: fresh ? "new-password" : "current-password" });
    const kinds = {
      make: ["Create account", [login, password("Password, 8 or more characters", true), field("Email for game news, optional", "email", { type: "email", maxLength: 254, autocomplete: "email" }),
        el("p", { className: "small", textContent: "We only use it to tell you what is new. Change or remove it here any time." })], async () => {
        guest ||= { id: random(16), secret: random(24) };
        const made = await ask("/profile/login", { method: "POST", data: { login: typed.login || "", password: typed.password || "", email: typed.email || "" }, as: guest, name: typed.login });
        code = made.recovery;
        enter({ ...guest, login: made.login });
        guest = null;
      }],
      enter: ["Sign in", [login, password("Password", false)], async () => enter(await ask("/profile/enter", { method: "POST", data: { login: typed.login || "", password: typed.password || "" }, as: null }))],
      recover: ["Set new password", [login, field("Recovery code", "recovery", { maxLength: 24, autocomplete: "off" }), password("New password, 8 or more characters", true)], async () => enter(await ask("/profile/recover", { method: "POST", data: { login: typed.login || "", recovery: typed.recovery || "", password: typed.password || "" }, as: null }))],
    };
    const [verb, of, job] = kinds[form];
    const f = el("form", {}, ...of, el("div", { className: "row" }, el("button", { type: "submit", className: "main", textContent: verb, disabled: busy }),
      ...(form === "make" ? [button("I have an account", () => show("enter"))] : [button("Create account", () => show("make"))]),
      ...(form === "enter" ? [button("Use a recovery code", () => show("recover"))] : [])));
    f.onsubmit = (e) => { e.preventDefault(); work(async () => { await job(); delete typed.password; delete typed.recovery; delete typed.email; }); };
    return f;
  }
  // Friends in every game, and invites to their rooms. The window comes from the accounts server (friends.js in lth-accounts).
  const pals = document.getElementById("pals");
  let palsWindow = null, palsTry = 0;
  const loadPals = () => (palsWindow ||= import(server + "/friends.js" + (palsTry++ ? "?" + palsTry : "")).then((m) => m.openFriends({
    call: (path, data) => ask(path, { method: "POST", data }), login: () => me?.login || "",
    count: (n) => { pals.textContent = n ? "Friends (" + n + ")" : "Friends"; },
    look: { back: "#fff", ink: "#000", soft: "#555", line: "#0003", font: "var(--text)", head: "Anton, Impact, sans-serif", bold: "400" },
  })).catch((e) => { palsWindow = null; throw e; }));
  const palsSoon = () => { if (me) loadPals().catch(() => setTimeout(palsSoon, 120000)); };
  pals.addEventListener("click", async () => {
    pals.disabled = true; pals.textContent = "One moment";
    const slow = setTimeout(() => (pals.textContent = "Waking up the server"), 4000);
    let said = "Friends";
    try { const w = await loadPals(); if (w.count) said = "Friends (" + w.count + ")"; w.open(); } catch { said = "Try again in a minute"; }
    clearTimeout(slow); pals.disabled = false; pals.textContent = said;
  });
  function draw() {
    who.textContent = me ? me.login : "Sign in";
    pals.hidden = !me;
    pals.style.setProperty("--who", who.offsetWidth + "px");
    if (code) {
      title.textContent = "You're in";
      return body.replaceChildren(el("p", { textContent: "Write down this recovery code. It is the only way back in if you forget your password." }), el("p", { className: "code", textContent: code }),
        el("div", { className: "stack" }, el("div", { className: "row" }, button("I wrote it down", () => { code = ""; draw(); }, "main"))));
    }
    if (me) {
      title.textContent = me.login;
      return body.replaceChildren(el("p", { textContent: "You are signed in to every game here. Your career follows you to any device." }),
        el("dl", {}, ...games.map((g) => el("div", {}, el("dt", { textContent: g.title }), el("dd", {}, el("span", {}, careers ? careers[g.slug] : "Looking…"))))), ...newsForm(),
        el("div", { className: "stack" }, el("div", { className: "row" }, ...games.map((g) => el("a", { href: "play/" + g.slug + "/", textContent: "Play " + g.title, className: "main" })),
          button("Sign out", () => work(async () => { await ask("/profile/leave", { method: "POST" }); me = careers = news = null; delete typed.news; form = "enter"; return "You are signed out of every game in this browser."; })))));
    }
    title.textContent = { make: "One account, every game", enter: "Sign in", recover: "New password" }[form];
    body.replaceChildren(...(form === "make" ? [el("p", { textContent: "Your career in each game is saved and follows you to any device. You can also play without one." })] : []), fields());
  }

  const signedIn = () => /(?:^|;\s*)lth_in=1/.test(document.cookie);
  const meet = async () => {
    if (!signedIn()) { if (me && !code) { me = careers = news = null; draw(); } return; }
    try { const seat = await ask("/profile/session", { as: null }); if (seat.id && seat.id !== me?.id) { enter(seat); draw(); } } catch {}
  };
  who.addEventListener("click", () => {
    line.textContent = ""; draw(); box.showModal();
    if (me) look();
    else fetch(server + "/profile/ready").catch(() => {}); // wakes a sleeping server while they type
  });
  box.querySelector(".shut").addEventListener("click", () => box.close());
  // A click on the dark part around the window closes it, unless there is a code to write down.
  box.addEventListener("click", (e) => { if (e.target === box && !code && !busy) box.close(); });
  box.addEventListener("keydown", (e) => { if (e.key !== "Escape") e.stopPropagation(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && !busy) meet(); });
  meet();
}
