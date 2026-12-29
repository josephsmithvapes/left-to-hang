// Everything you are likely to change lives here. Run `npm run build` after editing.

export const brand = {
  name: "Left To Hang Studios",
  // One-color SVGs that use currentColor. The upside-down post is the L of "Left",
  // so never put the word "Left" beside the logo or crop the post off.
  logoOneLine: "brand/logo-one-line.svg",
  logo: "brand/logo.svg",
  colors: { blue: "#14306e", red: "#b3122a", black: "#0a0a0a", white: "#ffffff" },
};

export const site = {
  // The site's own address, with no slash at the end. Used for link previews.
  url: "https://lefttohang.com",
  // Which design is live: "screen", "flyer", "note", or "signs".
  design: "screen",
  description:
    "Games you can play in the browser, websites, and videos on the way.",
  // Where the games' accounts are kept: the Left To Hang accounts server. "" takes the account button away.
  accounts: "https://accounts.lefttohang.com",
  // Where people can leave a tip. PayPal's link comes from a donate button, whose finish address is /thanks/ and cancel
  // address /no-worries/. They take the payment; this site never does. Each button hides while its link is "", and
  // $ Tip hides when both are. These links are public: no secrets, and no email address in them.
  tips: { paypal: "https://www.paypal.com/donate/?hosted_button_id=PN74SEZQXGBKQ", kofi: "https://ko-fi.com/lefttohang" },
  // The note in the window that the $ Tip button opens.
  tipNote:
    "These games are passion projects, and they're free to play. If you've enjoyed them and would like to chip in, tips help keep the servers running. Thank you for playing.",
  // Shown in the footer once filled in.
  email: "",
};

// Two pages of their own: /thanks after a tip, and /no-worries for people who decide not to. Sky made the cast picture.
export const pages = {
  thanks: {
    title: "Thank you so much!",
    text: ["Your tip helps me keep the servers up and the games free to play. It really means a lot.", "See you in the next one."],
    image: "cast.webp",
    alt: "Young Gus in a tuxedo, Icy Mae and Big Don laughing over a game of poker on the deck of a yacht",
  },
  "no-worries": {
    title: "No worries at all!",
    text: ["The games are free to play whether you tip or not. Thanks for stopping by and giving them a go.", "Come play any time."],
    image: "rpm-rc.webp",
    alt: "",
  },
};

// The section between the work and the quote. Sky's own words.
export const about = {
  title: "Left To Hang Studios",
  text: [
    "Left To Hang Studios. Solo builder turning memories of forgotten times into oddly enjoyable games, videos, and media.",
    "Right now you can race RC buggies on clay in RPM RC, or fight for the 50 on a speedball field in PXB Duel. Both run in your browser, and you can bring friends to either one.",
    "The work is fed by a desire for authentic experiences across various mediums. Share if you had fun.",
  ],
};

// The section after About. Sky named the three and made the picture. What it says about them comes from the games.
export const cast = {
  title: "Meet the cast",
  // Their names from left to right in the walk. When each comes up is in src/walk.mjs.
  walk: ["Young Gus", "Icy Mae", "Big Don"],
  walkAlt: "Young Gus, Icy Mae and Big Don walking up side by side at a paintball field",
  text: "They're in all of our games in some way or another.",
  alt: "Young Gus in a tuxedo, Icy Mae and Big Don laughing over a game of poker on the deck of a yacht",
  people: [
    ["Big Don", "The one with the beard. Plays the back in PXB Duel, slower than everyone else but loaded with more paint."],
    ["Icy Mae", "Silver ponytail, patchwork sleeves and fingerless gloves, at the RC track and the poker table."],
    ["Young Gus", "Cleaned up for poker night. At the RC track, it's a headband and a camo hoodie with the sleeves torn off."],
  ],
};

// In facts, a third entry is something not available yet: it shows in gray. When it is, join it to the second.
export const games = [
  {
    slug: "rpm-rc",
    title: "RPM RC",
    // Shown in place of the name when set. Use the version for dark backgrounds.
    logo: "img/rpm-rc-logo.svg",
    url: "https://rpm.lefttohang.com",
    app: true,
    image: "rpm-rc",
    trailer: { src: "video/rpm-rc-trailer-4.mp4", poster: "video/rpm-rc-trailer-4.webp" },
    alt: "A driver's hands on a radio controller, looking over an indoor clay track with five buggies on the start line",
    text: "Race 1/10 scale RC cars on six tracks, from indoor clay to a mini golf course. The dirt ruts as you drive, the big jumps leave room for a flip, and you paint your own car in the pits. Race bots or friends, win a tournament or set the online record for your motor.",
    facts: [
      ["Players", "1-10"],
      ["Controls", "Keyboard, gamepad or touch"],
      ["Platform", "Web (Pc, Phone, Tablet, Xbox Browser)"],
      ["Price", "Free", "+ Purchasable Cosmetics"],
    ],
  },
  {
    slug: "pxb-duel",
    title: "PXB Duel",
    // Made from public/assets/aistudio/pxb-logo_190482fe.png in duelv2, turned white.
    logo: "img/pxb-duel-logo.webp",
    // For logos about as tall as they are wide: shows them larger.
    logoTall: true,
    url: "https://pxb.lefttohang.com",
    app: true, // opens full screen from an icon, so it is on the /install guide
    image: "pxb-duel",
    trailer: { src: "video/pxb-duel-trailer-1.mp4", poster: "video/pxb-duel-trailer-1.webp" },
    alt: "A paintball player sprinting up a green speedball field toward camouflage bunkers, with a crowd in the stands",
    text: "Speedball paintball, 1v1, 3v3 or 5v5, in five arenas from a pro field to an aircraft carrier. Slide into your bunker, snap shoot your way up, and play on after a hit if you think the refs missed it. Level up to unlock new moves.",
    facts: [
      ["Players", "1-10"],
      ["Controls", "Keyboard and mouse, gamepad or touch"],
      ["Platform", "Web (Pc, Phone, Tablet, Xbox Browser)"],
      ["Price", "Free", "+ Purchasable Cosmetics"],
    ],
  },
  {
    slug: "hxc",
    title: "hXc",
    logo: "img/hxc-logo.svg",
    logoTall: true,
    url: "https://hxc.lefttohang.com",
    app: true,
    // Its songs may only be shared with friends, so its own server checks a friends list before it sends anything.
    // Don't put its songs, lyrics or game files in this repo.
    status: "Friends only. Sign in to play.",
    friends: true,
    image: "hxc",
    // Sky cleared the music in this video for public use (2026-12-28). That covers the video only, not the game's songs.
    trailer: { src: "video/hxc-trailer-1.mp4", poster: "video/hxc-trailer-1.webp" },
    alt: "A dark hall during a hardcore show, the band lit red and blue on stage, one person held up over the crowd while others dance",
    text: "A 2000s hardcore show, played from the pit. Start a circle pit, two-step on the beat, crowd surf and stage dive, then windmill and spin kick through the breakdown. Hit too many people and security throws you out.",
    facts: [
      ["Players", "1-10"],
      ["Controls", "Keyboard or touch"],
      ["Platform", "Web (Pc, Phone, Tablet, Xbox Browser)"],
      ["Price", "Free", "+ Purchasable Cosmetics"],
    ],
  },
];

export const websites = [
  {
    title: "SomebodyStoleThat",
    url: "https://somebodystolethat.com",
    image: "somebodystolethat",
    text: "A directory of US fraud, with a running total, recent cases and how to report one.",
  },
  {
    title: "aii.coach",
    url: "https://aii.coach",
    image: "aii-coach",
    text: "Hands-on tech help for small teams that don't have an IT department.",
  },
];
