{
  const $ = (id) => document.getElementById(id);
  const section = $("hangman"), board = $("board"), word = $("word"), verdict = $("verdict"), next = $("next");
  const parts = [...board.querySelectorAll(".part")], keys = [...$("keys").children];
  const picks = [...section.querySelectorAll("[data-topic]")], decks = {};
  let topic, answer, tried, wrong, over, run = 0;

  // Go through every word in a subject before any comes back.
  const draw = () => {
    if (!decks[topic]?.length) {
      const d = decks[topic] = HANGMAN[topic].slice();
      for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; }
      if (d.length > 1 && d.at(-1)[0] === answer) d.unshift(d.pop());
    }
    return decks[topic].pop();
  };
  const show = () => {
    const words = answer.split(" "), isLetter = (c) => /[a-z]/i.test(c);
    word.style.setProperty("--n", Math.max(...words.map((w) => w.length)));
    word.innerHTML = "<div>" + words.map((w) => '<span class="w">' + [...w].map((c) => {
      if (!isLetter(c)) return `<i class="mark">${c}</i>`;
      const found = tried.has(c.toUpperCase());
      return `<i${!found && over ? ' class="missed"' : ""}>${found || over ? c.toUpperCase() : "&nbsp;"}</i>`;
    }).join("") + "</span>").join("") + "</div>";
    word.setAttribute("aria-label", over ? answer : "Word so far: " + words.map((w) => [...w].map((c) => !isLetter(c) || tried.has(c.toUpperCase()) ? c : "blank").join(" ")).join(", next word, "));
    parts.forEach((p, i) => p.classList.toggle("on", i < wrong));
    for (const k of keys) {
      const used = tried.has(k.dataset.letter);
      k.setAttribute("aria-disabled", used || over);
      k.classList.toggle("hit", used && answer.toUpperCase().includes(k.dataset.letter));
    }
  };
  const start = (t) => {
    topic = t;
    const [a, clue] = draw();
    answer = a; tried = new Set(); wrong = 0; over = false;
    board.classList.remove("won", "lost", "jolt");
    $("clue").textContent = clue + ".";
    verdict.textContent = ""; next.hidden = true;
    picks.forEach((p) => p.setAttribute("aria-pressed", p.dataset.topic === t));
    show();
  };
  const guess = (l) => {
    if (over || tried.has(l)) return;
    tried.add(l);
    const letters = answer.toUpperCase().replace(/[^A-Z]/g, ""), hit = letters.includes(l);
    if (!hit) { wrong++; board.classList.remove("jolt"); void board.getBoundingClientRect(); board.classList.add("jolt"); }
    const won = [...letters].every((c) => tried.has(c)), lost = wrong >= parts.length, left = parts.length - wrong;
    over = won || lost;
    if (won) { run++; board.classList.add("won"); verdict.textContent = "You got it, and the rope snapped." + (run > 1 ? ` That's ${run} in a row.` : ""); }
    else if (lost) { run = 0; board.classList.add("lost"); verdict.textContent = `Left to hang. It was ${answer}.`; }
    else verdict.textContent = hit ? `Yes, ${l}.` : `No ${l}. ${left} wrong ${left === 1 ? "letter" : "letters"} left.`;
    show();
    if (over) { next.hidden = false; next.focus({ preventScroll: true }); }
  };
  keys.forEach((k) => k.addEventListener("click", () => guess(k.dataset.letter)));
  picks.forEach((p) => p.addEventListener("click", () => start(p.dataset.topic)));
  next.addEventListener("click", () => { start(topic); keys[0].focus({ preventScroll: true }); });

  // Typing works whenever the game is the main thing on screen.
  let near = false;
  new IntersectionObserver(([e]) => { near = e.isIntersecting; }, { rootMargin: "-45% 0px -45% 0px" }).observe(section);
  addEventListener("keydown", (e) => {
    if (!near || e.ctrlKey || e.metaKey || e.altKey || e.repeat || document.querySelector("dialog[open]")) return;
    if (/^[a-z]$/i.test(e.key)) guess(e.key.toUpperCase());
  });
  start(picks[Math.floor(Math.random() * picks.length)].dataset.topic);
}
