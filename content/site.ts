/**
 * BONDI 3x3 — single source of editable content.
 *
 * Facts below are taken from the December 2026 research pack
 * (player profiles, growth notes, media list, source inventory)
 * and from official pages checked while building the site.
 * Anything unpublished stays in `withheld` with publish: false.
 * Do not flip publish until a source is written into `source`.
 */

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://bondi3x3.com.au";

export const formEndpoint =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ||
  "https://formspree.io/f/YOUR_FORM_ID";

export const brand = {
  name: "BONDI 3x3",
  positioning:
    "Australia's four highest-ranked men. One coast-to-court mission.",
  taglines: ["Coast to Court", "Play Bondi"],
  enquiryEmail: "hello@bondi3x3.com.au",
  enquiryEmailNote:
    "[DATA NEEDED: confirm this inbox exists before launch. The address follows the bondi3x3.com.au domain and is not yet verified.]",
  deckUrl: null as string | null,
  deckNote: "[DATA NEEDED: sponsorship deck PDF]",
  colors: {
    navy: "#0A2E4D",
    sand: "#F4F1EC",
    ink: "#2C3036",
    ocean: "#7EC4D9",
  },
} as const;

export const socials = [
  {
    id: "instagram",
    label: "Instagram",
    url: null as string | null,
    note: "[DATA NEEDED: team Instagram handle]",
  },
  {
    id: "tiktok",
    label: "TikTok",
    url: null as string | null,
    note: "[DATA NEEDED: team TikTok handle]",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: null as string | null,
    note: "[DATA NEEDED: team LinkedIn page]",
  },
] as const;

/** Claims the owner may want later. Not rendered while publish is false. */
export type WithheldClaim = {
  id: string;
  publish: boolean;
  claim: string;
  note: string;
  source: string | null;
};

const notPublished = {
  captain: {
    id: "captain",
    publish: false,
    claim: "Captain of Australia at the U23 World Cup",
    note: "Basketball Australia squad emails name no captain. FIBA profiles and the Wuhan roster have isCaptain false for all four.",
    source: null,
  },
  redBullSerbia: {
    id: "red-bull-serbia-2023",
    publish: false,
    claim: "Red Bull Half Court, Serbia, 2023",
    note: "Not independently confirmed. The verified 2023 Red Bull result is Perth, 2nd, with Hoopwithem.",
    source: null,
  },
  wildcats: {
    id: "perth-wildcats-preseason",
    publish: false,
    claim: "Perth Wildcats pre-season",
    note: "No call-up, roster or invoice was found. Do not state it.",
    source: null,
  },
  beatNumberOne: {
    id: "no-training-beat-number-one",
    publish: false,
    claim: "No training together, still beat the #1 nation",
    note: "Not published. The four were named as the travelling party on 8 Aug 2026 and played the Youth Nations League together in Singapore (20–26 Aug) before Wuhan (15–19 Sep), so 'no training together' is not established. They entered Wuhan as the 19th seed, lost the semi-final to Latvia, and beat Serbia 22–20 in overtime for bronze. Lithuania won the tournament. No source calls an opponent they beat the #1 nation.",
    source: null,
  },
} satisfies Record<string, WithheldClaim>;

export type TimelineItem = {
  year: string;
  event: string;
  location: string;
  result: string;
  source: string;
};

export type Player = {
  slug: string;
  name: string;
  officialName: string;
  initials: string;
  number: number;
  numberNote: string;
  hometown: string;
  heightCm: number;
  ageListed: number;
  ageNote: string;
  role: string;
  roleNote: string;
  fibaUrl: string;
  instagram: string | null;
  instagramNote: string;
  rankings: {
    points: number;
    mensWorld: number;
    australianMen: number;
    youthMenWorld: number;
  };
  summary: string;
  /** How he plays. Verified from event stats and published reports, not a scouting invention. */
  style: string;
  facts: { label: string; value: string }[];
  bio: string[];
  worldCup: { label: string; value: string }[];
  timeline: TimelineItem[];
  /** Official FIBA profile photo, saved under /public/media/players. */
  photo: string;
  photoCredit: string;
  /** Wuhan still, only when the player is identified with confidence. */
  actionPhoto: string | null;
  actionAlt: string | null;
  actionNote: string;
  withheld: WithheldClaim[];
};

const rankingSource =
  "FIBA 3x3 individual rankings, Men tab, updated 6 Dec 2026. https://fiba3x3.com/en/rankings/individual.html — Combined (all-gender) ranks are not used.";

export const players: Player[] = [
  {
    slug: "griffin-biwer",
    name: "Griffin Biwer",
    officialName: "Griffin Gerald Biwer",
    initials: "GB",
    number: 3,
    numberNote: "Jersey 3 at the FIBA 3x3 U23 World Cup 2026.",
    hometown: "Brisbane",
    heightCm: 207,
    ageListed: 23,
    ageNote:
      "Age as listed on the FIBA profile on 7 Dec 2026. Date of birth is blank on FIBA. A secondary database lists 25 April 2003; that date is not shown on the site.",
    role: "Centre",
    roleNote: "NBL1 role with the Southern Districts Spartans. Not a FIBA 3x3 position.",
    fibaUrl: "https://play.fiba3x3.com/players/1dd19cb5-e57e-4514-b1e5-9fd95ffb8970",
    instagram: "https://www.instagram.com/griffin.biwer/",
    instagramNote:
      "Confirmed from his public U23 bronze post. Personal account, not the team channel.",
    rankings: {
      points: 160230,
      mensWorld: 151,
      australianMen: 1,
      youthMenWorld: 21,
    },
    summary: "Australia's top-ranked man. Leading rebounder at the U23 World Cup.",
    style:
      "He plays above the rim and on the glass. In Wuhan he led the field in rebounds and finished second in player value.",
    facts: [
      { label: "Hometown", value: "Brisbane, Queensland" },
      { label: "Height", value: "207 cm, FIBA" },
      { label: "Age on FIBA", value: "23, listed 7 Dec 2026. Date of birth is blank there." },
      { label: "Role", value: "Centre, Southern Districts Spartans, NBL1" },
      { label: "3x3 clubs", value: "Utsunomiya BREX.EXE, then Melbourne Magic.EXE" },
      { label: "FIBA games", value: "158 on his profile" },
    ],
    bio: [
      "Brisbane, 207 cm, and the highest-ranked Australian man on the FIBA men's list.",
      "In Wuhan he was the tournament's leading rebounder — 48 boards, 6.9 a game — and finished second in player value on the way to bronze. On day one he had 8 points and 10 rebounds in the 21–18 win over Poland, then 10 points, 9 rebounds and the free throw that beat France 22–21 in overtime.",
      "Basketball Australia's preview of the Singapore campaign pointed to his time playing professionally in Japan with Utsunomiya BREX.EXE. He has since been on Melbourne Magic.EXE. In NBL1 he signed with the Southern Districts Spartans for 2026.",
    ],
    worldCup: [
      { label: "Points", value: "43" },
      { label: "Rebounds", value: "48" },
      { label: "Per game", value: "6.9 rpg" },
      { label: "Player value", value: "2nd · 67.5" },
    ],
    timeline: [
      {
        year: "Sep 2026",
        event: "FIBA 3x3 U23 World Cup",
        location: "Wuhan",
        result:
          "Bronze with Australia, 6–1. Leading rebounder (48). 43 points. On day one: 8 points and 10 rebounds in a 21–18 win over Poland, then 10 points, 9 rebounds and the game-winning free throw in a 22–21 overtime win over France. Jersey 3.",
        source:
          "FIBA wrap 19 Sep 2026; FIBA Day 1 report; event stats, updated 5 Dec 2026.",
      },
      {
        year: "Aug 2026",
        event: "FIBA 3x3 Youth Nations League, Asia West/Pacific",
        location: "Singapore",
        result:
          "Stop finishes 1, 1, 1, 1, 3, 1. Conference winners. The campaign qualified the men's team for the U23 World Cup.",
        source:
          "FIBA activity; WNBL.com.au, 30 Aug 2026. Not described as a gold medal.",
      },
      {
        year: "2026",
        event: "Go Too! Group Aichi Challenger",
        location: "Aichi",
        result: "13th, with Melbourne.",
        source: "FIBA activity. FIBA Aichi wrap names the event winner as Liman.",
      },
      {
        year: "Aug 2025",
        event: "3x3.EXE Premier, Japan Round 8",
        location: "Hachinohe",
        result:
          "1st with Utsunomiya BREX.EXE. The league recap credits him in the paint. The round MVP was teammate Solomon Coulibaly, not Biwer.",
        source: "3x3exe.com recap.",
      },
      {
        year: "2025",
        event: "3x3.EXE Premier playoffs",
        location: "Osaka",
        result:
          "4th with Utsunomiya. The league recap credits his composure, and a finish at the rim, in a 20–18 win over Shinagawa City.EXE.",
        source: "3x3exe.com playoffs recap; FIBA activity.",
      },
      {
        year: "2025–26",
        event: "3x3.EXE Super Premier",
        location: "Sendai and Singapore",
        result: "3rd at Sendai Stop 1. 2nd at the Singapore Final, with Utsunomiya BREX.EXE.",
        source: "FIBA activity.",
      },
      {
        year: "Feb 2026",
        event: "11th Japan Championships, men",
        location: "Japan",
        result: "2nd.",
        source: "FIBA activity.",
      },
      {
        year: "2026",
        event: "3x3.EXE, Australia",
        location: "Melbourne",
        result: "1st in Australia men, rounds 1 and 2, with Melbourne Magic.EXE.",
        source: "FIBA activity.",
      },
      {
        year: "2026",
        event: "NBL1",
        location: "Brisbane",
        result: "Southern Districts Spartans signing for 2026.",
        source: "australiabasket.com; Spartans Instagram announcement.",
      },
    ],
    photo: "/media/players/griffin-biwer.png",
    photoCredit:
      "Photo: FIBA profile. The Wuhan event album has him in the team photograph and in action, not in a standing portrait that matches the other three, so this one stays.",
    actionPhoto: "/media/action-griffin-dunk.jpg",
    actionAlt:
      "Griffin Biwer, jersey 3, hangs on the rim after a dunk at the FIBA 3x3 U23 World Cup in Wuhan, with the crowd on its feet.",
    actionNote:
      "Basketball Australia gallery, 2026 FIBA U23 3x3 World Cup. Jersey 3 and the buzz cut match the studio lineup and his FIBA headshot. Photo: Basketball Australia.",
    withheld: [],
  },
  {
    slug: "will-mahoney",
    name: "Will Mahoney",
    officialName: "William Mahoney",
    initials: "WM",
    number: 7,
    numberNote: "Jersey 7 at the FIBA 3x3 U23 World Cup 2026.",
    hometown: "Brisbane",
    heightCm: 190,
    ageListed: 22,
    ageNote:
      "Age as listed on the FIBA profile on 7 Dec 2026. Date of birth is blank on FIBA and is not shown.",
    role: "Guard",
    roleNote: "NBL1 North role with the Ipswich Force. Not a FIBA 3x3 position.",
    fibaUrl: "https://play.fiba3x3.com/players/4fb3c472-b68a-468a-abdf-e47c295a13c5",
    instagram: null,
    instagramNote:
      "[DATA NEEDED: confirm @will_mah before publishing. It is tagged by Ipswich Basketball but is not on his FIBA profile.]",
    rankings: {
      points: 137356,
      mensWorld: 173,
      australianMen: 2,
      youthMenWorld: 24,
    },
    summary: "Second among Australian men. Second in scoring at the U23 World Cup.",
    style:
      "A combo guard who scores in traffic. Wuhan had him second in the field, 62 points, and FIBA's Top 10 Plays package kept one of his drives from the bronze game.",
    facts: [
      { label: "Hometown", value: "Brisbane, Queensland" },
      { label: "Height", value: "190 cm, FIBA" },
      { label: "Age on FIBA", value: "22, listed 7 Dec 2026. Date of birth is blank there." },
      { label: "Role", value: "Guard, Ipswich Force, NBL1 North" },
      { label: "Path", value: "Southern Districts junior, North Gold Coast Seahawks, then Ipswich" },
      { label: "FIBA games", value: "53 on his profile" },
    ],
    bio: [
      "Brisbane guard, 190 cm, second on the Australian men's ranking.",
      "In Wuhan he scored 62 points, 8.9 a game, second in the field behind Serbia's Vuk Vukićević, in the side that took bronze.",
      "He came through Southern Districts as a junior, then North Gold Coast Seahawks, and now the Ipswich Force under Colby Stefanovic. Local coverage calls him a defensive-minded combo guard. On the 3x3 circuit he has already played World Tour stops for Brisbane in Macau and Shenzhen.",
    ],
    worldCup: [
      { label: "Points", value: "62" },
      { label: "Per game", value: "8.9" },
      { label: "Scoring rank", value: "2nd" },
      { label: "Player value", value: "6th · 52.6" },
    ],
    timeline: [
      {
        year: "Sep 2026",
        event: "FIBA 3x3 U23 World Cup",
        location: "Wuhan",
        result:
          "Bronze. 62 points, second in the tournament behind Serbia's Vuk Vukićević (63). Jersey 7. FIBA's Top 10 Plays package gives him Play #7.",
        source: "Event stats; FIBA Top 10 Plays description chapters.",
      },
      {
        year: "Aug 2026",
        event: "FIBA 3x3 Youth Nations League, Asia West/Pacific",
        location: "Singapore",
        result: "Stop finishes 1, 1, 1, 1, 3, 1. Conference winners. Qualified for the U23 World Cup.",
        source: "FIBA activity; WNBL.com.au, 30 Aug 2026.",
      },
      {
        year: "2025",
        event: "FIBA 3x3 World Tour Shenzhen",
        location: "Shenzhen",
        result: "13th, with Brisbane.",
        source: "FIBA activity. Basketball Australia YNL preview.",
      },
      {
        year: "2025",
        event: "FIBA 3x3 World Tour Macau",
        location: "Macau",
        result: "15th, with Brisbane.",
        source: "FIBA activity.",
      },
      {
        year: "Jan 2026",
        event: "Basketball Australia 3x3CHAMPS, Under-23 men",
        location: "Ballarat",
        result:
          "3rd with Brisbane 3x3. Lost the semi-final to Hoopwithem 10–21. Hoopwithem, not this side, won the title.",
        source: "Herald Sun recap; Play FIBA 3x3 event.",
      },
      {
        year: "2025",
        event: "PLAYGRND Showdown",
        location: "Brisbane",
        result: "4th with MEANJIN, on the qualifying path toward the Macau World Tour.",
        source: "FIBA activity.",
      },
      {
        year: "2025",
        event: "3x3.EXE Premier, Brisbane conference",
        location: "Brisbane",
        result: "1st in rounds 5 and 6 with BRISBANE.EXE.",
        source: "FIBA activity.",
      },
      {
        year: "2026",
        event: "NBL1 North",
        location: "Ipswich",
        result:
          "Ipswich Force guard, re-signed for 2026. The club tied the call-up to the Force's grand-final run. A summer-league MVP mentioned in a social comment was not confirmed on a competition site.",
        source: "Ipswich Basketball; Ipswich West Moreton Today, 29 Aug 2026; localipswichnews.com.au, Feb 2026.",
      },
    ],
    photo: "/media/players/will-mahoney-u23.jpg",
    photoCredit: "Photo: FIBA. U23 World Cup, Wuhan 2026.",
    actionPhoto: "/media/action-will-drive.jpg",
    actionAlt:
      "Will Mahoney, jersey 7, drives at the rim against Poland at the FIBA 3x3 U23 World Cup in Wuhan.",
    actionNote:
      "Basketball Australia gallery. Jersey 7, wavy hair and the bright orange shoes match the studio lineup, left to right number 7. Photo: Basketball Australia.",
    withheld: [],
  },
  {
    slug: "keegan-phillips",
    name: "Keegan Phillips",
    officialName: "Keegan Phillips",
    initials: "KP",
    number: 10,
    numberNote: "Jersey 10 at the FIBA 3x3 U23 World Cup 2026.",
    hometown: "Perth",
    heightCm: 203,
    ageListed: 23,
    ageNote:
      "Age as listed on the FIBA profile on 7 Dec 2026. Height used is FIBA's 203 cm. A personal history sheet says 205 cm; the site follows FIBA.",
    role: "Forward",
    roleNote:
      "NBL1 West. Perry Lakes Hawks in 2024 and 2025; Cockburn Cougars in 2022 and 2023. Not a FIBA 3x3 position.",
    fibaUrl: "https://play.fiba3x3.com/players/243d69f0-b881-4e11-864e-5ff778fade09",
    instagram: null,
    instagramNote:
      "[DATA NEEDED: confirm a handle before publishing. A public @keegan__phillips account was not linked from FIBA or a club announcement.]",
    rankings: {
      points: 135156,
      mensWorld: 177,
      australianMen: 3,
      youthMenWorld: 26,
    },
    summary: "Third among Australian men. Ballarat champion. Bronze in Wuhan.",
    style:
      "A big who can pass it and finish it. In Wuhan he had 25 points and 18 rebounds in seven games, 12 of those rebounds on the offensive glass.",
    facts: [
      { label: "Hometown", value: "Perth, Western Australia" },
      { label: "Height", value: "203 cm, FIBA. A later sheet says 205 cm. The site uses FIBA." },
      { label: "Age on FIBA", value: "23, listed 7 Dec 2026. Date of birth is blank there." },
      { label: "Role", value: "Forward. Perry Lakes Hawks, and earlier the Cockburn Cougars, NBL1 West" },
      { label: "FIBA games", value: "57 on his profile" },
    ],
    bio: [
      "Perth, 203 cm, third among Australian men.",
      "He won the inaugural Basketball Australia 3x3CHAMPS Under-23 title with Hoopwithem, played the Shibuya Challenger for Perth, and was on the bronze side in Wuhan. Before that, Hongcheon Challenger 2024 was his biggest single ranking haul, ninth with Nunawading.",
      "NBL1 West with the Perry Lakes Hawks and, earlier, the Cockburn Cougars. In April 2025 he had 12 points, 5 rebounds and 4 assists in the Hawks' 88–87 overtime win over Lakeside. Red Bull Half Court took him to the New York World Final in 2024. A finishing place there was not in the sources.",
    ],
    worldCup: [
      { label: "Points", value: "25" },
      { label: "Rebounds", value: "18" },
      { label: "Per game", value: "3.6 ppg" },
      { label: "Games", value: "7" },
    ],
    timeline: [
      {
        year: "Sep 2026",
        event: "FIBA 3x3 U23 World Cup",
        location: "Wuhan",
        result: "Bronze with Australia. 25 points and 18 rebounds in 7 games. Jersey 10.",
        source: "Event stats. Captaincy is not stated — see withheld claims.",
      },
      {
        year: "Aug 2026",
        event: "FIBA 3x3 Youth Nations League, Asia West/Pacific",
        location: "Singapore",
        result: "Stop finishes 1, 1, 1, 1, 3, 1. Conference winners. Qualified for the U23 World Cup.",
        source: "FIBA activity; WNBL.com.au, 30 Aug 2026.",
      },
      {
        year: "Jan 2026",
        event: "Basketball Australia 3x3CHAMPS, Under-23 men",
        location: "Ballarat",
        result:
          "1st with Hoopwithem, beating Nunawading 21–16. Inaugural national Under-23 title. The win qualified a team for the Shibuya Challenger.",
        source: "Basketball Australia, 31 Jan 2026; Herald Sun.",
      },
      {
        year: "Apr 2026",
        event: "Shibuya City Challenger",
        location: "Tokyo",
        result:
          "16th with Perth, alongside Devan Craig, Riley Eves and Lachlan Oakley. Qualifying Draw B: lost 16–21 to Crvena Zvezda and 15–21 to Warsaw. Eliminated. This was not a win, and Will Mahoney and Griffin Biwer were not on the roster.",
        source:
          "FIBA games, 18 Apr 2026; Basketball Australia, 20 Apr 2026. Crvena Zvezda was the pool's top seed, not a result to describe as a win over Red Star.",
      },
      {
        year: "Oct 2024",
        event: "Red Bull Half Court World Final",
        location: "New York",
        result:
          "Competed, after a domestic Red Bull Half Court title. Travel and registration are confirmed. A finishing place was not in the sources, so none is stated.",
        source:
          "Red Bull and halfcourt-nyc.com emails, Apr–Oct 2024, in the source inventory.",
      },
      {
        year: "Jan 2023",
        event: "Red Bull Half Court Perth",
        location: "Perth",
        result: "2nd with Hoopwithem. This is the verified 2023 Red Bull result. It is Perth, not Serbia.",
        source: "FIBA activity.",
      },
      {
        year: "2024",
        event: "Hongcheon Challenger",
        location: "Hongcheon",
        result: "9th with Nunawading. His largest single-event ranking haul before the 2026 U23 window.",
        source: "FIBA activity.",
      },
      {
        year: "Oct 2024",
        event: "HoopsFest 3x3Hustle",
        location: "Perth",
        result: "1st with Hoopwithem.",
        source: "FIBA activity.",
      },
      {
        year: "2022–25",
        event: "NBL1 West",
        location: "Perth",
        result:
          "Cockburn Cougars in 2022 (19 games) and 2023 (18 games). Perry Lakes Hawks in 2024 (21 games) and 2025 (11 games, limited by a knee injury). A secondary database also lists a later stint with the Warwick Senators.",
        source:
          "Personal history sheet, 5 May 2026, corroborated for the 2025 Hawks stint by basketball.com.au, 4 Apr 2025. Cockburn years are first-party plus 2026 transfer paperwork. Warwick: australiabasket.com.",
      },
    ],
    photo: "/media/players/keegan-phillips-u23.jpg",
    photoCredit: "Photo: FIBA. U23 World Cup, Wuhan 2026.",
    actionPhoto: "/media/action-keegan-overtime.jpg",
    actionAlt:
      "Keegan Phillips, jersey 10, screams with his fists clenched in overtime at the FIBA 3x3 U23 World Cup in Wuhan, as Griffin Biwer celebrates beside him.",
    actionNote:
      "Basketball Australia gallery. Jersey 10 and the dark curls match the studio lineup and his FIBA headshot. The board behind them reads overtime. Photo: Basketball Australia.",
    withheld: [notPublished.captain, notPublished.redBullSerbia, notPublished.wildcats],
  },
  {
    slug: "devan-craig",
    name: "Devan Craig",
    officialName: "Devan James Craig",
    initials: "DC",
    number: 1,
    numberNote: "Jersey 1 at the FIBA 3x3 U23 World Cup 2026.",
    hometown: "Bunbury",
    heightCm: 195,
    ageListed: 23,
    ageNote:
      "Age as listed on the FIBA profile on 7 Dec 2026. Date of birth is blank on FIBA. A secondary database lists 7 January 2003; that date is not shown.",
    role: "Swingman",
    roleNote: "NBL1 West role with the South West Slammers. Not a FIBA 3x3 position.",
    fibaUrl: "https://play.fiba3x3.com/players/cf79bdd1-fd33-454a-8aa4-e6fb6e7843ad",
    instagram: "https://www.instagram.com/devancraig_/",
    instagramNote: "Listed on his official FIBA 3x3 profile. Personal account, not the team channel.",
    rankings: {
      points: 133690,
      mensWorld: 180,
      australianMen: 4,
      youthMenWorld: 29,
    },
    summary: "Fourth among Australian men. Bronze in Wuhan. Ballarat champion.",
    style:
      "A swingman who makes the noisy plays. Wuhan had him ninth in the field for highlights, 18 of them, beside 16 points and 12 rebounds.",
    facts: [
      { label: "Hometown", value: "Bunbury, Western Australia" },
      { label: "Height", value: "195 cm, FIBA" },
      { label: "Age on FIBA", value: "23, listed 7 Dec 2026. Date of birth is blank there." },
      { label: "Role", value: "Swingman, South West Slammers, NBL1 West" },
      { label: "FIBA games", value: "33 on his profile, across 9 events" },
    ],
    bio: [
      "Bunbury, 195 cm, fourth among Australian men.",
      "Bronze in Wuhan, with 18 highlights, ninth in the field. He won the inaugural Under-23 3x3CHAMPS title with Hoopwithem and played the Shibuya Challenger with Perth. Those two, plus Singapore and Wuhan, are the events on his FIBA activity list.",
      "NBL1 West with the South West Slammers. At Ballarat the Herald Sun called him the Slammers' guard on the Hoopwithem side. A later social post called him sixth in Australia. That figure matches an older combined list, not the men's ranking, so it is not used here.",
    ],
    worldCup: [
      { label: "Points", value: "16" },
      { label: "Rebounds", value: "12" },
      { label: "Highlights", value: "18 · 9th" },
      { label: "Games", value: "7" },
    ],
    timeline: [
      {
        year: "Sep 2026",
        event: "FIBA 3x3 U23 World Cup",
        location: "Wuhan",
        result: "Bronze. 16 points, 12 rebounds, 18 highlights (ninth in the field) in 7 games. Jersey 1.",
        source: "Event stats. South Western Times, 23 Sep 2026, reported the bronze.",
      },
      {
        year: "Aug 2026",
        event: "FIBA 3x3 Youth Nations League, Asia West/Pacific",
        location: "Singapore",
        result: "Stop finishes 1, 1, 1, 1, 3, 1. Conference winners. Qualified for the U23 World Cup.",
        source: "FIBA activity; WNBL.com.au, 30 Aug 2026.",
      },
      {
        year: "Jan 2026",
        event: "Basketball Australia 3x3CHAMPS, Under-23 men",
        location: "Ballarat",
        result: "1st with Hoopwithem. Herald Sun called him the South West Slammers' guard on that side.",
        source: "Basketball Australia, 31 Jan 2026; Herald Sun.",
      },
      {
        year: "Apr 2026",
        event: "Shibuya City Challenger",
        location: "Tokyo",
        result:
          "16th with Perth, alongside Keegan Phillips, Riley Eves and Lachlan Oakley. Lost 16–21 to Crvena Zvezda and 15–21 to Warsaw in Qualifying Draw B. Not a win over Red Star.",
        source: "FIBA games, 18 Apr 2026; Basketball Australia, 20 Apr 2026.",
      },
      {
        year: "2026",
        event: "NBL1 West",
        location: "Bunbury",
        result: "South West Slammers swingman.",
        source: "eurobasket.com; Herald Sun at Ballarat.",
      },
    ],
    photo: "/media/players/devan-craig-u23.jpg",
    photoCredit: "Photo: FIBA. U23 World Cup, Wuhan 2026.",
    actionPhoto: "/media/action-devan-drive.jpg",
    actionAlt:
      "Devan Craig, jersey 1, drives at the rim against France at the FIBA 3x3 U23 World Cup in Wuhan. The thin moustache and left-calf tattoo match his studio portrait.",
    actionNote:
      "Basketball Australia gallery. The singlet reads 1, his Wuhan number. The moustache and left-calf tattoo match the studio lineup, far right. Photo: Basketball Australia.",
    withheld: [],
  },
];

export const rankings = {
  updated: "6 Dec 2026",
  updatedDetail: "FIBA marks the individual ranking page 'Updated on 6 Dec 2026'. No timezone is given.",
  sourceLabel: "FIBA 3x3 individual rankings, Men tab",
  sourceUrl: "https://fiba3x3.com/en/rankings/individual.html",
  note: rankingSource,
  combinedPoints: 566432,
  combinedNote:
    "Sum of the four men's ranking-point totals on the Men tab: 160,230 + 137,356 + 135,156 + 133,690.",
  australianOrder: "1 to 4 among Australian men. The next Australian man on that table was Lachlan Anderson, men's world 200.",
  federation: {
    men: null as string | null,
    note: "[DATA NEEDED: Australia men's FIBA 3x3 federation ranking, with the official updated date. Not invented.]",
  },
};

export type Clip = {
  id: string;
  title: string;
  url: string;
  channel: string;
  kind: "short" | "highlight-segment" | "full-game";
  /** Whole-video shorts use null. A number is a verified in-point, in seconds. */
  start: number | null;
  end: number | null;
  vertical: boolean;
  hero: boolean;
  players: string[];
  timestampNote: string;
  source: string;
};

const fibaChannel = "FIBA3x3 - The 3x3 Basketball Channel";

export const clips: Clip[] = [
  {
    id: "7_h8azo3xJg",
    title: "The Gangurrus are hyped as they advance to the semis",
    url: "https://www.youtube.com/shorts/7_h8azo3xJg",
    channel: fibaChannel,
    kind: "short",
    start: null,
    end: null,
    vertical: true,
    hero: true,
    players: ["griffin-biwer", "will-mahoney", "keegan-phillips", "devan-craig"],
    timestampNote: "Whole Short. The official thumbnail shows the men's celebration, including jersey 10.",
    source:
      "Official FIBA3x3 Short. oEmbed author https://www.youtube.com/@FIBA3x3. Title does not name one player. Thumbnail shows the Australian men celebrating; jersey 10 is Keegan Phillips' Wuhan number, and the curly hair matches his FIBA headshot. Only the men's team reached the semi-finals.",
  },
  {
    id: "uIjRsOMMUAA",
    title: "MAHONEY WINS IT IN OT! Australia, U23 World Cup bronze",
    url: "https://www.youtube.com/shorts/uIjRsOMMUAA",
    channel: fibaChannel,
    kind: "short",
    start: null,
    end: null,
    vertical: true,
    hero: true,
    players: ["will-mahoney"],
    timestampNote: "Whole Short. The bronze game was Australia 22–20 Serbia in overtime, 19 Sep 2026.",
    source: "Official FIBA3x3 Short. oEmbed title names Mahoney and the bronze. Author https://www.youtube.com/@FIBA3x3.",
  },
  {
    id: "NZThPqa0Yyw",
    title: "Australia come clutch to secure bronze at the U23 World Cup",
    url: "https://www.youtube.com/shorts/NZThPqa0Yyw",
    channel: fibaChannel,
    kind: "short",
    start: null,
    end: null,
    vertical: true,
    hero: true,
    players: ["griffin-biwer", "will-mahoney", "keegan-phillips", "devan-craig"],
    timestampNote: "Whole Short. Group celebration, not one player's play.",
    source:
      "Official FIBA3x3 Short. oEmbed author https://www.youtube.com/@FIBA3x3. Only the men won bronze. Thumbnail is the four in a huddle; curly hair on the right matches Keegan Phillips' FIBA headshot. Not assigned to one player.",
  },
  {
    id: "ah43XSb7Na0",
    title: "The spin into the jam is COLD",
    url: "https://www.youtube.com/shorts/ah43XSb7Na0",
    channel: fibaChannel,
    kind: "short",
    start: null,
    end: null,
    vertical: true,
    hero: true,
    players: ["griffin-biwer"],
    timestampNote: "Whole Short. The title calls it a jam. Jersey on the official thumbnail reads AUS 3.",
    source:
      "Official FIBA3x3 Short. oEmbed title does not name a player. Official thumbnail shows an Australian player in jersey 3 dunking, with a buzz cut that matches Griffin Biwer's FIBA profile photo. Jersey 3 at this World Cup is Biwer's.",
  },
  {
    id: "Ucup_EP5ZBM",
    title: "LOST HIM",
    url: "https://www.youtube.com/shorts/Ucup_EP5ZBM",
    channel: fibaChannel,
    kind: "short",
    start: null,
    end: null,
    vertical: true,
    hero: true,
    players: ["griffin-biwer"],
    timestampNote: "Whole Short. Official thumbnail shows the name BIWER and number 3, Wuhan in the background.",
    source:
      "Official FIBA3x3 Short. oEmbed title does not name a player. Official thumbnail prints BIWER and 3 on the singlet at the Wuhan venue. That is Griffin Biwer.",
  },
  {
    id: "rsZ5DsYbrNc",
    title: "BIWER CLUTCHES UP FTW! Australia get a huge win over Poland",
    url: "https://www.youtube.com/shorts/rsZ5DsYbrNc",
    channel: fibaChannel,
    kind: "short",
    start: null,
    end: null,
    vertical: true,
    hero: true,
    players: ["griffin-biwer"],
    timestampNote: "Whole Short. A game-finisher, as titled by FIBA, against Poland.",
    source:
      "Official FIBA3x3 Short. oEmbed title names Biwer, Australia and the win over Poland. Author https://www.youtube.com/@FIBA3x3. This is the pool win, not the France free throw.",
  },
  {
    id: "ndSziOjMFSc",
    title: "Big Man Biwer got MOVES!",
    url: "https://www.youtube.com/shorts/ndSziOjMFSc",
    channel: fibaChannel,
    kind: "short",
    start: null,
    end: null,
    vertical: true,
    hero: false,
    players: ["griffin-biwer"],
    timestampNote:
      "Whole Short, about 14 seconds. Kept in the player film row. Not in the hero loop, which is the six Shorts the owner sent.",
    source:
      "Official FIBA3x3 Short. oEmbed title names Biwer. The title does not say dunk, so the site does not call it one.",
  },
  {
    id: "Bq052snRL6U",
    title: "Top 10 Plays — William Mahoney, Play #7",
    url: "https://www.youtube.com/watch?v=Bq052snRL6U",
    channel: fibaChannel,
    kind: "highlight-segment",
    start: 83,
    end: 114,
    vertical: false,
    hero: false,
    players: ["will-mahoney"],
    timestampNote:
      "Official description chapters: 01:23 Play #7 William Mahoney (Australia), then 01:54 Play #6 Ange-Landry Djedje (France). start=83, end=114. Not in the hero. The rest of the package is other teams and is not played.",
    source:
      "https://www.youtube.com/watch?v=Bq052snRL6U — FIBA3x3 Top 10 Plays, U23 World Cup 2026. Chapter list is in the video description, read 7 Dec 2026.",
  },
];

export const matches: Clip[] = [
  {
    id: "7zguFKU-Dag",
    title: "Serbia v Australia, men, 3rd place",
    url: "https://www.youtube.com/watch?v=7zguFKU-Dag",
    channel: "FIBA3x3 - The 3x3 Basketball Channel",
    kind: "full-game",
    start: null,
    end: null,
    vertical: false,
    hero: false,
    players: ["griffin-biwer", "will-mahoney", "keegan-phillips", "devan-craig"],
    timestampNote:
      "TODO: cue Australian scoring, dunks and highlights. The description has no chapters. A transcript could not be read (YouTube blocked the caption download). Do not invent a start time. Not used in the hero, because an uncued full game shows Serbia for long stretches.",
    source:
      "Official FIBA3x3 full game, 31:06, published 19 Sep 2026. Australia won 22–20 in overtime.",
  },
  {
    id: "PbnWNymo0Bs",
    title: "Latvia v Australia, men, semi-final",
    url: "https://www.youtube.com/watch?v=PbnWNymo0Bs",
    channel: "FIBA3x3 - The 3x3 Basketball Channel",
    kind: "full-game",
    start: null,
    end: null,
    vertical: false,
    hero: false,
    players: ["griffin-biwer", "will-mahoney", "keegan-phillips", "devan-craig"],
    timestampNote:
      "TODO: cue Australian scoring and highlights. No chapters in the description. Captions were not readable from this environment. Not used in the hero.",
    source:
      "Official FIBA3x3 full game, about 29:10. Latvia won 21–18. A second official upload of a Latvia v Australia semi exists at upOxI9MTH_A (about 31:06). This site uses PbnWNymo0Bs, the cut named in the media list.",
  },
  {
    id: "r8hlUUyNOwM",
    title: "Australia v Netherlands, men, quarter-final",
    url: "https://www.youtube.com/watch?v=r8hlUUyNOwM",
    channel: "FIBA3x3 - The 3x3 Basketball Channel",
    kind: "full-game",
    start: null,
    end: null,
    vertical: false,
    hero: false,
    players: ["griffin-biwer", "will-mahoney", "keegan-phillips", "devan-craig"],
    timestampNote:
      "TODO: cue Australian scoring and highlights. No chapter times found. Not used in the hero.",
    source:
      "Official FIBA3x3 full game, 23:35. Channel confirmed on the YouTube result (FIBA3x3). Australia won 21–17.",
  },
  {
    id: "8ZH1wrQ7jqY",
    title: "Australia v Poland, men, pool",
    url: "https://www.youtube.com/watch?v=8ZH1wrQ7jqY",
    channel: "FIBA3x3 - The 3x3 Basketball Channel",
    kind: "full-game",
    start: null,
    end: null,
    vertical: false,
    hero: false,
    players: ["griffin-biwer", "will-mahoney", "keegan-phillips", "devan-craig"],
    timestampNote: "TODO: Australian highlight in-points. Not used in the hero.",
    source: "Official FIBA3x3, 21:55. Australia won 21–18. Linked from the achieved section, not autoplayed.",
  },
  {
    id: "FG5GMIGomF0",
    title: "France v Australia, men, pool",
    url: "https://www.youtube.com/watch?v=FG5GMIGomF0",
    channel: "FIBA3x3 - The 3x3 Basketball Channel",
    kind: "full-game",
    start: null,
    end: null,
    vertical: false,
    hero: false,
    players: ["griffin-biwer", "will-mahoney", "keegan-phillips", "devan-craig"],
    timestampNote:
      "TODO: the overtime free throw Biwer won this game with is in FIBA's Day 1 report, but no video timestamp was verified. Not used in the hero.",
    source: "Official FIBA3x3, 31:24. Australia won 22–21 in overtime.",
  },
  {
    id: "Oi2Xyj-7wSQ",
    title: "Australia v Algeria, men, pool",
    url: "https://www.youtube.com/watch?v=Oi2Xyj-7wSQ",
    channel: "FIBA3x3 - The 3x3 Basketball Channel",
    kind: "full-game",
    start: null,
    end: null,
    vertical: false,
    hero: false,
    players: ["griffin-biwer", "will-mahoney", "keegan-phillips", "devan-craig"],
    timestampNote: "TODO: Australian highlight in-points. Not used in the hero.",
    source: "Official FIBA3x3, 21:03. Pool game. Result line is the team's 4–0 pool, not a separate score invented here.",
  },
  {
    id: "CY6jjPVtadE",
    title: "Kenya v Australia, men, pool",
    url: "https://www.youtube.com/watch?v=CY6jjPVtadE",
    channel: "FIBA3x3 - The 3x3 Basketball Channel",
    kind: "full-game",
    start: null,
    end: null,
    vertical: false,
    hero: false,
    players: ["griffin-biwer", "will-mahoney", "keegan-phillips", "devan-craig"],
    timestampNote: "TODO: Australian highlight in-points. Not used in the hero.",
    source: "Official FIBA3x3, 16:54. Pool game.",
  },
];

export const heroClips = clips.filter((clip) => clip.hero);

export const rules = {
  headline: "Ten minutes. One hoop. First to 21.",
  lede: "Half a court, three a side, and a crowd close enough to matter. This is the version of basketball a brand can stand inside.",
  points: [
    { figure: "10:00", label: "One period", detail: "The clock stops on dead balls. No quarters, no half-time." },
    { figure: "21", label: "Or first to 21", detail: "Reach 21 before time and the game is over. Overtime is first to two." },
    { figure: "12s", label: "Shot clock", detail: "A shot has to leave the hand inside 12 seconds. There is no walk-up." },
    { figure: "1", label: "Hoop, half court", detail: "Three a side, plus one substitute. One point inside the arc, two from outside." },
  ],
  quote: "Short games. A young audience. A city, not a stadium car park.",
  differences: [
    { title: "The game is the content", text: "Ten minutes is a full story. It fits a lunch break, a feed, and a live hit." },
    { title: "The crowd is close", text: "FIBA plays it with non-stop music, often in the middle of a city. Paris put it on Place de la Concorde." },
    { title: "The audience is young", text: "About 70 percent of FIBA 3x3's 2025 audience was aged 13 to 34." },
    { title: "It is already Olympic", text: "On the programme since Tokyo 2020, back at Paris 2024, scheduled again for LA 2028." },
  ],
  citation:
    "FIBA 3x3 rules page (https://fiba3x3.com/en/rules.html) and the full rules valid 1 January 2026, approved by the FIBA Central Board on 4 December 2025 (https://fiba3x3.com/docs/fiba-3x3-basketball-rules-full-version.pdf). Articles 1, 1.2, 8 and 29, and the scoring summary: 10-minute period, first to 21, 12-second shot clock, one hoop, half court, overtime first to 2. One- and two-point field goals are on the same rules page.",
};

export const growthStats = [
  {
    value: 70,
    suffix: "%",
    label: "Aged 13–34",
    detail: "About 70% of the audience in 2025.",
    source: "FIBA, 12 Mar 2026. Record media value, broadcast reach and engagement.",
    url: "https://fiba3x3.com/en/news/2026/record-media-value-broadcast-reach-and-engagement-showcase-stunning-momentum.html",
  },
  {
    value: 1.1,
    suffix: "bn",
    decimals: 1,
    label: "Video views, 2025",
    detail: "1.1 billion video views. 1.5 billion impressions. 118 million engagements.",
    source: "Same FIBA note, 12 Mar 2026.",
    url: "https://fiba3x3.com/en/news/2026/record-media-value-broadcast-reach-and-engagement-showcase-stunning-momentum.html",
  },
  {
    value: 234,
    suffix: "",
    label: "Broadcast territories",
    detail: "2025 season. Social followers passed 10 million, up 20% year on year.",
    source: "FIBA, 12 Mar 2026.",
    url: "https://fiba3x3.com/en/news/2026/record-media-value-broadcast-reach-and-engagement-showcase-stunning-momentum.html",
  },
  {
    value: 132,
    suffix: "m",
    label: "Views at Paris 2024",
    detail: "FIBA 3x3 digital during the Games. 195 million impressions. More than 613% up on Tokyo.",
    source: "FIBA, Paris 2024 celebration note.",
    url: "https://fiba3x3.com/en/news/2024/fiba-celebrates-the-unprecedented-success-of-3x3-basketball-at-paris-2024.html",
  },
];

export const circuitNotes = [
  {
    title: "What a jersey is worth on the World Tour",
    text: "An independent 2025 study, sent by FIBA to pro teams, put a top-10 World Tour front-of-jersey at about €480,000 to €630,000 of digital media value for a season. That is a circuit benchmark, not a Bondi number.",
    caveat:
      "YouTube logo-exposure on three teams, then a 10× multiplier because Two Circles estimated YouTube was about 10% of FIBA 3x3 digital views. Television is excluded. Do not quote it as this team's return.",
    source:
      "N3XT / Camaleonic Analytics, FIBA 3x3 World Tour Uniform Sponsorship Valuation, season 2025. Forwarded by FIBA 3x3 Pro Teams, 18 Jun 2026.",
  },
  {
    title: "The circuit pays the teams",
    text: "A Challenger winner's team cheque in 2026 is USD 20,000. A World Tour Masters winner's is USD 40,000. Income from allowed uniform signage is, in principle, kept by the team.",
    caveat:
      "No single official 2026 season prize pool was published. These are per-event figures. Bondi has not banked them.",
    source:
      "Annex 2 to the FIBA 3x3 Men's Pro Circuit Handbook, 12 Mar 2026. Handbook article 13.5 on signage income. https://fiba3x3.com/docs/annex-2-fiba-3x3-mens-pro-handbook-prize-money.pdf",
  },
];

export const reservedCategories =
  "FIBA holds back athletic apparel, sports footwear, timepieces, energy drinks, hard alcohol, online casino, sports equipment and basketballs, plus a conflicting broadcaster or World Tour naming partner. A Bondi partner sits in what is left. Handbook articles 9.5 and 13.3, 2026 edition.";

export type Tier = {
  id: string;
  name: string;
  price: string;
  eyebrow: string;
  summary: string;
  benefits: string[];
};

export const tiers: Tier[] = [
  {
    id: "founding",
    name: "Founding partner",
    price: "[PRICE TBC]",
    eyebrow: "The inner circle",
    summary: "One name, in from the start. Not a logo rented for a weekend.",
    benefits: [
      "Your name on the wall of founding partners, from this first season.",
      "Lead mark on the jersey, inside the categories FIBA leaves open.",
      "Behind-the-scenes with the four: the rooms, the road, the edits.",
      "Direct updates through the season, from the group rather than a press list.",
      "Courtside on the Penang run, if the start is confirmed.",
      "[DATA NEEDED: which commercial categories are still open]",
    ],
  },
  {
    id: "official",
    name: "Official partner",
    price: "[PRICE TBC]",
    eyebrow: "On the run",
    summary: "In the campaign with the crew. A mark, the film, the updates.",
    benefits: [
      "A jersey or court mark with the four.",
      "Season updates and a campaign film. [DATA NEEDED: length, cuts and usage]",
      "Named on the run to Malaysia.",
      "Introductions to the players around agreed appearances. [DATA NEEDED: appearance terms]",
    ],
  },
  {
    id: "supporter",
    name: "Supporter",
    price: "[PRICE TBC]",
    eyebrow: "With the crew",
    summary: "The way in while the door is still this small.",
    benefits: [
      "Listed with the crew on the site.",
      "Season notes as the run unfolds.",
      "Credit on the Penang campaign.",
    ],
  },
];

export const worldCup = {
  event: "FIBA 3x3 U23 World Cup 2026",
  place: "Wuhan, China",
  dates: "15–19 September 2026",
  result: "Bronze",
  record: "6–1",
  seed: "19th seed",
  path: [
    "4–0 in the pool",
    "Quarter-final: Netherlands 21–17",
    "Semi-final: lost to Latvia 18–21",
    "Bronze: Serbia 22–20 in overtime, 19 September 2026",
  ],
  standings: "1 Lithuania, 2 Latvia, 3 Australia, 4 Serbia.",
  note: "The West Australian called it Australia's first medal at the competition. FIBA's wrap and the event stats agree on the podium and the overtime score.",
  sources: [
    "https://fiba3x3.com/en/news/2026/lithuania-and-usa-win-fiba-3x3-u23-world-cup-2026.html",
    "https://fiba3x3.com/en/news/2026/australia-men-and-spain-women-shine-on-day-1-of-the-fiba-3x3-u23-world-cup-2026.html",
    "https://play.fiba3x3.com/events/01294141-c635-46c3-a536-8c73e22ade04",
  ],
  viewership: "[DATA NEEDED: U23 World Cup attendance, broadcast hours and views]",
};

export const singapore = {
  event: "FIBA 3x3 Youth Nations League, Asia West/Pacific",
  place: "Singapore",
  dates: "20–26 August 2026",
  line: "Conference winners",
  stops: ["1", "1", "1", "1", "3", "1"],
  detail:
    "The same four. Five wins and a third across six stops, and the result that qualified the men for Wuhan. This is not a gold-medal line. No official overall medal table was published in the sources.",
  sources: [
    "https://www.competitions.basketball/news/4561582/rising-aussies-set-for-singapore-3x3-stage",
    "https://www.wnbl.com.au/news/wnbl-pair-help-aussies-qualify-for-world-cup",
    "FIBA activity on all four profiles, stop finishes 1 / 1 / 1 / 1 / 3 / 1.",
  ],
};

export const penang = {
  name: "World Hoops Penang 3x3 SuperLeague",
  datesLabel: "17–28 February 2027",
  countdownIso: "2027-02-17T00:00:00+08:00",
  countdownNote: "Countdown to 17 February 2027, Malaysia time (UTC+8). The latest written date.",
  dateSource:
    "Jordan Chang / World Hoops email, forwarded by Riley Eves on 19 Nov 2026: dates moved to 17–28 February 2027. The invitation PDFs still say 11–21 January 2027 and have not been reissued.",
  venue: "Sunshine Central, Penang",
  venueSource: "Invitation PDF. The February email did not attach a new pack, so treat the venue as the last written one.",
  facts: [
    { label: "Field", value: "12-team invitational" },
    { label: "Prize pool", value: "CHF 100,000" },
    { label: "Entry", value: "USD 20,000" },
    { label: "Circuit slots", value: "Up to 11 FIBA Challenger or World Tour places" },
  ],
  entryNote:
    "Early-bird entry of USD 17,000 closed on 21 November 2026. The figure on this page is the standard USD 20,000. The invitation included 12 nights of hotel for six players.",
  broadcast: "[DATA NEEDED: Penang broadcast and streaming reach]",
  confirmation:
    "[DATA NEEDED: confirmed start. Interest has been lodged with World Hoops. Organisers had said not to book flights until a place is confirmed.]",
  why: "A confirmed Penang start is a door into the pro circuit: up to 11 Challenger or World Tour places, with flights in the invitation. The brand that comes now is on the court for that week, not buying a highlight after the fact.",
  cta: "Help us get there. Your brand on court in Malaysia.",
};

export const roadmap = [
  {
    when: "Now",
    title: "The four, together",
    text: "Australia's top four men. Bronze in Wuhan. Conference winners in Singapore. A commercial crew, starting from a blank wall.",
  },
  {
    when: "Feb 2027",
    title: "Penang",
    text: "World Hoops SuperLeague, 17–28 February. Twelve teams, a CHF 100,000 prize pool, and a path toward Challenger and World Tour starts. The place itself is still to be confirmed.",
  },
  {
    when: "Next",
    title: "Challengers and the World Tour",
    text: "[DATA NEEDED: the specific Challenger and World Tour targets after Penang]. The pro circuit is the point of the run. A national-team future sits behind that work. It is not a promise of LA 2028.",
  },
  {
    when: "The horizon",
    title: "An Olympic game",
    text: "3x3 is on the LA 2028 programme. These four are chasing that standard from here. Qualification is ahead of them, not behind them.",
  },
];

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  crew: boolean;
  /** Original upload name, for the README. */
  original: string;
};

export const moments = {
  bronze: {
    src: "/media/wuhan-podium-bronze.jpg",
    alt: "Griffin Biwer, Keegan Phillips, Devan Craig and Will Mahoney stand with bronze medals in front of the FIBA 3x3 U23 World Cup Wuhan 2026 backdrop.",
    caption: "Wuhan. Bronze. The four, medals on.",
  },
  team: {
    src: "/media/wuhan-fiba-team.jpg",
    alt: "Official FIBA team photograph of the four at the U23 World Cup in Wuhan. Left to right: Will Mahoney 7, Griffin Biwer 3, Keegan Phillips 10, Devan Craig 1.",
    caption: "FIBA, Wuhan. The crew. 7, 3, 10, 1.",
  },
} as const;

export const photos: Photo[] = [
  {
    src: "/media/wuhan-phillips-biwer-poland.jpg",
    alt: "Keegan Phillips, name PHILLIPS and number 10 on his singlet, hugs Griffin Biwer after Australia beat Poland 21–18 at the U23 World Cup in Wuhan.",
    caption: "Part of the crew. Phillips and Biwer, 21–18 Poland.",
    crew: true,
    original: "b_celebration_vs_poland",
  },
  {
    src: "/media/wuhan-huddle-craig.jpg",
    alt: "Black-and-white celebration huddle at Wuhan. Devan Craig’s singlet reads CRAIG 1. Keegan Phillips, curly hair, is on the right of the group.",
    caption: "Part of the crew. Craig in the huddle.",
    crew: true,
    original: "c_bw_huddle_craig",
  },
  {
    src: "/media/wuhan-biwer-craig-supporters.jpg",
    alt: "Griffin Biwer and Devan Craig, names on their singlets, stand in front of Australian supporters at the FIBA 3x3 U23 World Cup in Wuhan. Both are seen from behind.",
    caption: "Wuhan. Biwer and Craig, names on the singlets, with the Australian supporters behind them.",
    crew: true,
    original: "043_wh_stands_aus_supporters",
  },
  {
    src: "/media/wuhan-biwer-shot.jpg",
    alt: "Griffin Biwer, name BIWER on his singlet, shoots in front of Australian supporters at the U23 World Cup in Wuhan. He is seen from behind.",
    caption: "Wuhan. Biwer at the rim. The supporters in the AUS shirts are part of the same frame.",
    crew: true,
    original: "044_wh_in_the_stands",
  },
  {
    src: "/media/singapore-winners-podium.jpg",
    alt: "Australian players on the winners' podium at the FIBA 3x3 Youth Nations League in Singapore. The men's side wears gold; jersey numbers 10 and 3 are readable. Faces are not named.",
    caption: "Singapore. Conference winners, men and women. Numbers 10 and 3 are visible on the men's side. Faces are not named from numbers alone.",
    crew: true,
    original: "017_sg_podium_winners",
  },
  {
    src: "/media/wuhan-venue-arrival.jpg",
    alt: "Athletes with backpacks walk toward the entrance of the FIBA 3x3 U23 World Cup venue in Wuhan. Individuals are not identified.",
    caption: "Wuhan. The walk into the venue. Faces in this frame are not identified.",
    crew: true,
    original: "025_wh_arrival_venue_entrance",
  },
  {
    src: "/media/singapore-courtside-fan.jpg",
    alt: "Four Australian players in green sit courtside with a young fan at the Youth Nations League in Singapore. Jersey 4 is visible. This is the women's side, not the Bondi four.",
    caption: "Singapore, courtside with a young fan. Women's U23 side.",
    crew: false,
    original: "006_sg_team_courtside_with_young_fan",
  },
  {
    src: "/media/singapore-walkout-12.jpg",
    alt: "An Australian player in jersey 12 walks out past a Youth Nations League Singapore 2026 backdrop. Women's side.",
    caption: "Singapore walk-out, jersey 12. Women's side.",
    crew: false,
    original: "007_sg_portrait_walkout",
  },
  {
    src: "/media/singapore-courtside-talk.jpg",
    alt: "An Australian player in jersey 12 talks with an official and a Japan player before a tip, Youth Nations League, Singapore. The shot clock reads 10:00.",
    caption: "Singapore. Courtside, before the clock starts. Jersey 12.",
    crew: false,
    original: "008_sg_behind_the_scenes",
  },
  {
    src: "/media/singapore-drive-turkmenistan.jpg",
    alt: "An Australian player drives against Turkmenistan at the Youth Nations League in Singapore.",
    caption: "Singapore. Attack against Turkmenistan.",
    crew: false,
    original: "009_sg_action_attack",
  },
  {
    src: "/media/singapore-dribble-bahrain.jpg",
    alt: "Australia jersey 12 dribbles against Bahrain. A teammate's singlet reads VAN ES 32. Youth Nations League, Singapore. Women's side.",
    caption: "Singapore against Bahrain. The singlet reads Van Es.",
    crew: false,
    original: "010_sg_action_dribble",
  },
  {
    src: "/media/singapore-dribble-lights.jpg",
    alt: "Australia jersey 12 drives at night against Turkmenistan player Saidou, number 9, at the Youth Nations League in Singapore.",
    caption: "Singapore, under the lights. Jersey 12.",
    crew: false,
    original: "011_sg_action_dribble_under_lights",
  },
  {
    src: "/media/singapore-high-five.jpg",
    alt: "Australian players including jersey 32, singlet reading Van Es, and jersey 12 celebrate at the Youth Nations League in Singapore.",
    caption: "Singapore. The huddle breaks into a high-five. Women's side.",
    crew: false,
    original: "012_sg_game_20aug",
  },
  {
    src: "/media/singapore-huddle.jpg",
    alt: "Australian players in a huddle at the Youth Nations League in Singapore, including a singlet reading Van Es, number 32, and jersey 12.",
    caption: "Singapore, 20 August. A huddle on the women's side.",
    crew: false,
    original: "013_sg_game_20aug_huddle",
  },
  {
    src: "/media/singapore-drive-22aug.jpg",
    alt: "An Australian player drives against Singapore at the Youth Nations League, 22 August 2026.",
    caption: "Singapore, 22 August. Drive against the hosts.",
    crew: false,
    original: "014_sg_game_22aug",
  },
  {
    src: "/media/singapore-drive-25aug.jpg",
    alt: "Australia jersey 12 drives against Bahrain at the Youth Nations League in Singapore, 25 August 2026. A teammate wears number 3 on the women's side.",
    caption: "Singapore, 25 August, against Bahrain. The number 3 in this frame is the women's side, not Griffin Biwer.",
    crew: false,
    original: "015_sg_game_25aug",
  },
  {
    src: "/media/singapore-ball-26aug.jpg",
    alt: "An Australian player holds the ball at the Youth Nations League in Singapore, 26 August 2026, with a Wilson 3x3 ball on the backdrop.",
    caption: "Singapore, 26 August.",
    crew: false,
    original: "016_sg_game_26aug",
  },
  {
    src: "/media/wuhan-sunset-river.jpg",
    alt: "Four Australian players in green pose at sunset with the Wuhan river and skyline behind them. Women's U23 group.",
    caption: "Wuhan at sunset, by the river. Women's group from the same trip.",
    crew: false,
    original: "026_wh_sunset_team_skyline",
  },
  {
    src: "/media/wuhan-sunset-lineup.jpg",
    alt: "Four Australian players in green stand together at sunset with the Wuhan skyline and a bridge behind them. Women's U23 group.",
    caption: "Wuhan sunset lineup. Women's group.",
    crew: false,
    original: "029_wh_sunset_team_lineup",
  },
  {
    src: "/media/wuhan-outdoor-court.jpg",
    alt: "Four Australian players in green on an outdoor court with the Wuhan bridge and skyline behind them. Women's U23 group.",
    caption: "Wuhan. Outdoor court, the bridge behind them. Women's group.",
    crew: false,
    original: "030_wh_team_on_court_bridge",
  },
  {
    src: "/media/wuhan-studio-jump.jpg",
    alt: "An Australian player in jersey 12 jumps beside a 3x3 ball against a white studio background. Women's side.",
    caption: "Studio jump, jersey 12. Women's side.",
    crew: false,
    original: "032_wh_portrait_jump",
  },
  {
    src: "/media/wuhan-points-up.jpg",
    alt: "An Australian player in jersey 12 points upward during a night game against Kenya at the U23 World Cup in Wuhan. Women's side.",
    caption: "Wuhan, night session against Kenya. Jersey 12.",
    crew: false,
    original: "033_wh_action_pointing_up",
  },
  {
    src: "/media/wuhan-finish-18sep.jpg",
    alt: "An Australian player in jersey 12 scores at the rim against Slovenia at the U23 World Cup in Wuhan on 18 September 2026. Women's side.",
    caption: "Wuhan, 18 September. Finish against Slovenia. Women's side.",
    crew: false,
    original: "039_wh_game_18sep",
  },
  {
    src: "/media/wuhan-defence-18sep.jpg",
    alt: "An Australian player defends Slovenia number 5 at the U23 World Cup in Wuhan on 18 September 2026.",
    caption: "Wuhan, 18 September. Defence on Slovenia.",
    crew: false,
    original: "040_wh_game_18sep_drive",
  },
  {
    src: "/media/wuhan-defence-canada.jpg",
    alt: "Australia jersey 12 defends a Canada player at the U23 World Cup in Wuhan on 19 September 2026. The scoreboard shows Australia 13.",
    caption: "Wuhan, 19 September, against Canada.",
    crew: false,
    original: "041_wh_game_19sep",
  },
  {
    src: "/media/wuhan-pitman-19sep.jpg",
    alt: "An Australian player laughs during a game against Canada. A teammate's singlet reads PITMAN 4. U23 World Cup, Wuhan, 19 September 2026. Women's side.",
    caption: "Wuhan, 19 September. The singlet reads Pitman. Women's side.",
    crew: false,
    original: "042_wh_laughing_19sep",
  },
  {
    src: "/media/wuhan-walk-off.jpg",
    alt: "An Australian player in jersey 4 covers her face as she leaves the court, with jersey 12 beside her, at the U23 World Cup in Wuhan. Women's side.",
    caption: "Wuhan. The walk off the court. Women's side.",
    crew: false,
    original: "045_wh_emotional_walk_off",
  },
];

export const dataNeeded: string[] = [
  "Confirm the enquiry inbox (hello@bondi3x3.com.au is a placeholder on the domain).",
  "Formspree form endpoint (replace YOUR_FORM_ID).",
  "Sponsorship deck PDF.",
  "Team Instagram, TikTok and LinkedIn handles.",
  "Sponsor tier prices. The page shows [PRICE TBC].",
  "Which commercial categories are still open for a founding partner.",
  "Campaign film length, cuts and usage, and player-appearance terms.",
  "Penang broadcast and streaming reach.",
  "Updated Penang invitation pack for 17–28 February 2027. The PDFs still say January.",
  "Confirmed SuperLeague start. Interest is lodged; flights were not to be booked until confirmed.",
  "U23 World Cup and Youth Nations League attendance, broadcast hours and views.",
  "Australia men's FIBA 3x3 federation ranking, with the official updated date.",
  "A Short titled for Keegan Phillips or Devan Craig alone. Their film in the hero is the two group celebrations.",
  "In-points for Australian scoring and dunks inside the full games (bronze, semi, quarter-final, pool). Left as TODO.",
  "Whether FIBA will accept the team name Bondi for this group. They have competed as Perth.",
  "Specific Challenger and World Tour targets after Penang.",
  "Training base, academy name, and any confirmed Bondi home court.",
  "Will Mahoney and Keegan Phillips personal social handles, if they are to be published.",
  "Owner line 'no training together, still beat the #1 nation' — withheld. The verified story is a 19th seed and a 22–20 overtime win over Serbia.",
];

export const sources = [
  {
    title: "FIBA 3x3 individual rankings",
    url: "https://fiba3x3.com/en/rankings/individual.html",
    usedFor: "Men's world ranks, Australian order, points, updated 6 Dec 2026.",
  },
  {
    title: "FIBA 3x3 rules",
    url: "https://fiba3x3.com/en/rules.html",
    usedFor: "10 minutes, first to 21, 12-second shot clock, half court, one and two points.",
  },
  {
    title: "Full 3x3 rules, valid 1 Jan 2026",
    url: "https://fiba3x3.com/docs/fiba-3x3-basketball-rules-full-version.pdf",
    usedFor: "Articles 1, 8 and 29.",
  },
  {
    title: "U23 World Cup 2026 wrap",
    url: "https://fiba3x3.com/en/news/2026/lithuania-and-usa-win-fiba-3x3-u23-world-cup-2026.html",
    usedFor: "Bronze, podium, Serbia 22–20 in overtime.",
  },
  {
    title: "U23 World Cup day one",
    url: "https://fiba3x3.com/en/news/2026/australia-men-and-spain-women-shine-on-day-1-of-the-fiba-3x3-u23-world-cup-2026.html",
    usedFor: "Biwer against Poland and the France overtime free throw.",
  },
  {
    title: "Wuhan event",
    url: "https://play.fiba3x3.com/events/01294141-c635-46c3-a536-8c73e22ade04",
    usedFor: "Record, individual scoring and rebounds.",
  },
  {
    title: "Basketball Australia, Wuhan roster",
    url: "https://www.australia.basketball/news/4576456/australias-3x3-young-guns-chase-world-cup-glory",
    usedFor: "The four and coach Shane McDonald. 19th seed. No captain named.",
  },
  {
    title: "FIBA 3x3 U23 World Cup 2026, player and team photos",
    url: "https://fiba3x3.com/2026/u23worldcup/photos/Events%2F2026%2F3x3+Events%2F3x3+Cups%2F2026.09.15+-+U23+World+Cup+-+Wuhan+Shi%2C+Hubei+(01294141-C635-46C3-A536-8C73E22ADE04)%2FContent+day%2FPlayer+and+Team+photos",
    usedFor: "Event portraits of Mahoney 7, Phillips 10 and Craig 1, and the official team photograph. Biwer's matching standing portrait was not in the album.",
  },
  {
    title: "Basketball Australia, 2026 FIBA U23 3x3 World Cup gallery",
    url: "https://www.australia.basketball/gallery/4584146/2026-fiba-u23-3x3-world-cup",
    usedFor: "Action stills of Biwer, Mahoney, Phillips and Craig. Women's frames in the same gallery are not assigned to the men.",
  },
  {
    title: "Youth Nations League qualification",
    url: "https://www.wnbl.com.au/news/wnbl-pair-help-aussies-qualify-for-world-cup",
    usedFor: "Singapore campaign qualified the men. Wording kept to conference winners.",
  },
  {
    title: "FIBA 2025 commercial note",
    url: "https://fiba3x3.com/en/news/2026/record-media-value-broadcast-reach-and-engagement-showcase-stunning-momentum.html",
    usedFor: "Audience age, views, territories, follower count. Circuit figures, not Bondi's.",
  },
  {
    title: "Paris 2024",
    url: "https://fiba3x3.com/en/news/2024/fiba-celebrates-the-unprecedented-success-of-3x3-basketball-at-paris-2024.html",
    usedFor: "132 million views, Concorde crowds.",
  },
  {
    title: "Prize money annex",
    url: "https://fiba3x3.com/docs/annex-2-fiba-3x3-mens-pro-handbook-prize-money.pdf",
    usedFor: "Challenger and World Tour winner cheques.",
  },
];

export function getPlayer(slug: string) {
  return players.find((player) => player.slug === slug);
}

export function clipsFor(slug: string) {
  return clips.filter((clip) => clip.players.includes(slug));
}

export function youtubeEmbed(id: string, options?: { start?: number | null; end?: number | null; autoplay?: boolean; controls?: boolean }) {
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
  });
  if (options?.autoplay) {
    params.set("autoplay", "1");
    params.set("mute", "1");
    params.set("loop", "1");
    params.set("playlist", id);
    params.set("controls", options.controls === false ? "0" : "1");
    params.set("disablekb", "1");
    params.set("iv_load_policy", "3");
  } else {
    params.set("controls", "1");
  }
  if (options?.start != null) params.set("start", String(options.start));
  if (options?.end != null) params.set("end", String(options.end));
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}
