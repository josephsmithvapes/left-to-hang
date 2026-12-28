# Left To Hang Studios

The studio site: games, websites and (soon) videos.

- `site.config.mjs` holds the name, logo, colors, design, games, websites and contact email. Edit it, then run `npm run build`.
- `npm run build` writes the site as plain HTML to `docs/`. Commit that folder with your change: GitHub Pages serves it from `main`. Node 22 or later, no packages.
- Pictures go in `public/img` as `name.webp` and an 800px wide `name-800.webp`.

## How games are hosted

Each game keeps its own server, because both run their online rooms from the same address as the game itself. The site links to them through `/play/<game>/`, which waits for a sleeping server and then goes in.

The site lives at `lefttohang.com`. Each game can get a subdomain, `rc.lefttohang.com` and `duel.lefttohang.com`. Add those as custom domains on the two Render services and change each game's `url` in `site.config.mjs`. No game code changes. Saved progress lives in the browser per address, so players start fresh at the new one.

## Accounts

One account signs a player in to every game and to this site. The accounts are kept by the Left To Hang accounts server (`accounts.js` in lth-accounts), at the address in `accounts` in `site.config.mjs`. The button in the top right corner (`src/account.js`) creates an account, signs in and out, and shows what each game has counted. The Friends button next to it loads its window from the same server (`friends.js` in lth-accounts). To try it on your own computer, run the accounts server there and build with `ACCOUNTS=http://localhost:8001 npm run build`.
