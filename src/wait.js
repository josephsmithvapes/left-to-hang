// Free game servers sleep when nobody is playing. Wait here until one answers, then go in.
{
  const say = document.getElementById("say"), go = document.getElementById("go");
  const url = go.href, started = Date.now();
  const enter = () => location.replace(url);
  const slow = setTimeout(() => {
    say.textContent = "The game was asleep and is starting up. This can take about a minute.";
  }, 1500);
  const knock = async () => {
    try {
      await fetch(new URL("/health", url), { mode: "no-cors", cache: "no-store", signal: AbortSignal.timeout(75000) });
      enter();
    } catch {
      if (Date.now() - started < 90000) return setTimeout(knock, 3000);
      clearTimeout(slow);
      say.textContent = "The game hasn't answered yet. Open it directly, or come back in a few minutes.";
      go.hidden = false;
    }
  };
  knock();
}
