# Left To Hang Studios

The studio site: games, websites and (soon) videos.

- `site.config.mjs` holds the name, logo, colors, games, websites and contact email. Edit it, then run `npm run build`.
- `npm run build` writes the site to `dist/`. Node 22 or later, no packages.
- Pictures go in `public/img` as `name.webp` and an 800px wide `name-800.webp`.

## How games are hosted

Each game keeps its own server, because both run their online rooms from the same address as the game itself. The site links to them through `/play/<game>/`, which waits for a sleeping server and then goes in.

Once there is a domain, the site takes the domain itself and each game gets a subdomain, such as `rc.example.com` and `duel.example.com`. Add those as custom domains on the two Render services and change each game's `url` in `site.config.mjs`. No game code changes. Saved progress lives in the browser per address, so players start fresh at the new one.
