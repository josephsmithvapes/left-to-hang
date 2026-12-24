// Everything you are likely to change lives here. Run `npm run build` after editing.

export const brand = {
  name: "Left To Hang Studios",
  // How the name breaks when it is set as text beside the mark.
  lines: ["Left To Hang", "Studios"],
  // One-color SVGs that use currentColor. Replace the file to change the mark everywhere.
  mark: "brand/mark.svg",
  // A full logo with the name drawn in. While this is empty, the name is set as text beside the mark.
  logo: "",
  colors: { blue: "#14306e", red: "#b3122a", black: "#0a0a0a", white: "#ffffff" },
};

export const site = {
  // The site's own address, with no slash at the end. Used for link previews.
  url: "",
  description:
    "Games you can play in the browser, websites, and videos on the way.",
  // Shown in the footer once filled in.
  email: "",
};

export const games = [
  {
    slug: "rc-sim-club",
    title: "RC Sim Club",
    // When the domain exists, change this to https://rc.yourdomain.com
    url: "https://rc-sim-club.onrender.com",
    image: "rc-sim-club",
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
    url: "https://pxb-duel.onrender.com",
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
