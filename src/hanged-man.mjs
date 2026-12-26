// The redcoat in the hangman game: six parts, added one per wrong letter, in this order.
// Drawn around x = 0, with the noose's loop closing under the chin at y = 122.
const BLACK = "#0a0a0a";
const line = (d, w, color = "currentColor") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
const arm = (s) => line(`M${s * 36} 138L${s * 43} 194`, 13) + line(`M${s * 42.5} 188L${s * 44} 204`, 15, BLACK);
const leg = (s) => line(`M${s * 10} 230V262`, 12) + `<path d="M${s * 19} 258H${s * 3}V297H${s * 26}V289L${s * 19} 285Z" fill="${BLACK}"/>`;

export const redcoat = (ground) => [
  // Powdered wig, face, then the three-cornered hat
  `<path d="M-27 88H27V114H16V100A19 19 0 0 1 -16 100V114H-27Z" stroke="${ground}" stroke-width="7" paint-order="stroke"/><circle cy="98" r="17"/>` +
    line("M-28 97h11M-28 105h11M17 97h11M17 105h11", 2.5, ground) +
    `<path d="M-46 74Q-20 84 -14 62Q0 52 14 62Q20 84 46 74Q30 98 0 90Q-30 98 -46 74Z" fill="${BLACK}"/>` + line("M-42 77Q-22 92 0 86Q22 92 42 77", 2.5),
  // Coat with crossed belts and a buckle
  `<path d="M-28 136H28L25 192L38 248H16L0 210L-16 248H-38L-25 192Z"/>` + line("M-25 138L20 200M25 138L-20 200", 6, ground) + `<path d="M-5 162h10v10h-10z" fill="${BLACK}"/>`,
  arm(-1), arm(1), leg(-1), leg(1),
];
