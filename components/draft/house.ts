/** The house on the UMOMAX home page, traced over its 1440×900 screenshot. */
export const HOUSE = {
  /** Main edges, in the order you would draw them. */
  edges: [
    'M482 412V352L1260 51L1421 309L1418 655L1260 714V51',
    'M482 412L1195 196',
    'M1197 75L1195 705L1260 714',
    'M1195 407L448 510V552L1195 489',
    'M459 545V642M486 543V643',
    'M448 640L1195 704',
  ],
  /** Each window: its frame, then the bars between the panes. */
  windows: [
    'M557 420L592 408V488L557 493ZM580 412V490',
    'M617 376L687 357V474L617 484ZM654 366V479',
    'M736 346L843 321V454L743 468ZM795 332V461',
    'M940 292L1195 215V407L940 441ZM1017 269V431M1104 242V419',
    'M552 548L596 545V645L552 640Z',
    'M620 541L843 527V664L620 652ZM656 539V654M696 536V656M737 534V658M784 531V661',
    'M882 522L1195 492V704L882 679ZM947 516V684M1020 509V690M1104 501V697',
    'M1357 301L1383 323V477L1357 465ZM1357 519L1383 524V670L1357 677Z',
  ],
  /** Walls from back to front. `tone` runs from 1 (dark) to 3 (light). */
  faces: [
    { tone: 1, path: 'M482 412L1195 196V407L482 505Z' },
    { tone: 1, path: 'M486 543L1195 489V704L486 643Z' },
    { tone: 2, path: 'M1260 51L1421 309L1418 655L1260 714Z' },
    { tone: 3, path: 'M482 352L1260 51V714L1195 705V196L482 412Z' },
    { tone: 3, path: 'M448 510L1195 407V489L448 552Z' },
    { tone: 3, path: 'M459 545H486V642H459Z' },
  ],
  /** Where the main edges meet. */
  corners: [
    [482, 352],
    [1260, 51],
    [1421, 309],
    [1418, 655],
    [1260, 714],
    [1195, 704],
    [448, 640],
    [448, 510],
    [482, 412],
    [1195, 196],
    [1195, 407],
  ],
} as const;
