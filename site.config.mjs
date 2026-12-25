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
  // Shown in the footer once filled in.
  email: "",
};

// The section between the work and the quote. Stand-in text until Sky's own is ready.
export const about = {
  title: "About Left To Hang Studios",
  text: [
    "Left To Hang Studios makes browser games, websites and videos. The name plays on the old line at the bottom of this page.",
    "Right now you can race RC buggies on clay in RPM RC, or fight for the 50 on a speedball field in PXB Duel. Both run in your browser, and you can bring friends to either one.",
    "The work is fed by American history, much older history, secret societies, mysteries nobody has solved, and a lot of metal and hardcore. The design stays clean so all of that has room to be loud.",
  ],
};

export const games = [
  {
    slug: "rpm-rc",
    title: "RPM RC",
    // Shown in place of the name when set. Use the version for dark backgrounds.
    logo: "img/rpm-rc-logo.svg",
    // When the domain exists, change this to https://rc.yourdomain.com
    url: "https://rpm.lefttohang.com",
    image: "rpm-rc",
    trailer: { src: "video/rpm-rc-trailer.mp4", poster: "video/rpm-rc-trailer.webp" },
    alt: "A driver's hands on a radio controller, looking over an indoor clay track with five buggies on the start line",
    text: "Race 1/10 scale electric buggies on indoor clay. The track cuts up as you drive it, and you can paint your own shell in the pits.",
    facts: [
      ["Players", "Solo against bots, or up to 8 online"],
      ["Controls", "Keyboard or gamepad"],
      ["Plays on", "Desktop browser"],
    ],
  },
  {
    slug: "pxb-duel",
    title: "PXB Duel",
    url: "https://pxb.lefttohang.com",
    image: "pxb-duel",
    alt: "A paintball player sprinting up a green speedball field toward camouflage bunkers, with a crowd in the stands",
    text: "Speedball paintball in 3D. Break from the start box, get to your bunker and snap shoot your way up the field. First to three rounds wins.",
    facts: [
      ["Players", "1v1, 3v3 or 5v5, with bots or friends online"],
      ["Controls", "Keyboard and mouse, or gamepad"],
      ["Plays on", "Desktop browser"],
    ],
  },
];

export const websites = [
  {
    title: "Bold Crew Cold Brew",
    url: "https://boldcrewcoldbrew.com",
    image: "bccb",
    text: "A Los Angeles cold brew label that shows its work, with live sensor readings from every batch.",
  },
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
  {
    title: "emmyQ.fm",
    url: "https://emmyq.fm",
    image: "emmyq-fm",
    text: "A one-screen home for a radio stream, with the music a tap away.",
  },
];
