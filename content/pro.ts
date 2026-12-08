/**
 * Pro-circuit figures and the 2026 calendar.
 * Numbers are only from the 2026 Men's Pro Circuit Handbook / Annex 2,
 * the N3XT 2025 uniform valuation, growth-facts.md, or official FIBA pages
 * checked 7 December 2026. Nothing here is estimated.
 *
 * Challenger names and dates: https://worldtour.fiba3x3.com/2026/challengers
 * World Tour names (standings columns, in order): https://worldtour.fiba3x3.com/2026/standings
 * Dates and cities: FIBA's calendar, matching the World Tour game-day albums,
 * the 23 Apr 2026 Manama note, and the Bucharest / Dubai / Zaisan reports on worldtour.fiba3x3.com.
 * Calendar page used to confirm cities: https://calendar-uat.fiba3x3.com/calendar/2026
 * Public links we send people to are the World Tour and Challengers pages, not the UAT host.
 */

export type Tier = "Opener" | "Masters" | "Final" | "Challenger" | "Major";

export type CalEvent = {
  name: string;
  city: string;
  flag: string;
  country: string;
  tier: Tier;
  when: string;
  month: string;
};

export const proCalendarUrl = "https://worldtour.fiba3x3.com/2026/";
export const challengersUrl = "https://worldtour.fiba3x3.com/2026/challengers";

/** Brand guide v2: invite, never sell. A pro team, a Perth base, an open invitation. */
export const opportunity = [
  "We're at the start, and that's the opportunity. A partner who joins now helps shape the team, the brand and the story from the very first season.",
  "In 2027 we play the FIBA 3x3 Pro Circuit, World Tour and Challengers, in front of FIBA's global audience. Can we show you what backing the swell looks like for your company?",
];

/**
 * N3XT / Camaleonic, FIBA 3x3 World Tour Uniform Sponsorship Valuation, season 2025.
 * YouTube logo exposure on three teams, then a 10× digital multiplier from Two Circles
 * (YouTube was about 10% of digital views). Television is excluded.
 * Front-jersey benchmark slide: €480,000–€630,000 all-digital for a top-10 team.
 * Per-game YouTube rate card: front jersey €5,200 on the World Tour.
 * Handbook art. 13.5: signage income is kept by the team. Reserved categories stay with FIBA.
 */
export const jersey = {
  line: "On the Pro Circuit the logo lives on the uniform, in front of the broadcast.",
  figures: [
    { figure: "€5,200", label: "Front jersey, one World Tour game, YouTube" },
    { figure: "€480–630k", label: "Top-10 front jersey, a season, all digital" },
    { figure: "€30–40k", label: "That front jersey, per event" },
  ],
  places: [
    "Jersey front, upper right. One colour, the same on every player",
    "Shorts, right leg. One colour",
    "Arm sleeves. The same on both arms and every player",
    "Jersey back. To be confirmed with FIBA",
  ],
  reach:
    "With the right support we grow the socials and the profile. The reach we are chasing runs through Basketball Australia and FIBA tagging and reposting the crew.",
  caveat:
    "A circuit benchmark, not a Perth Swell return. Measured on YouTube, then scaled across digital. Television is not in the number. Signage income stays with the team. Athletic apparel, footwear, energy drinks, hard alcohol, online casino and basketballs stay with FIBA.",
};

/** FIBA, 12 Mar 2026, and the Paris 2024 note. */
export const viewership = [
  { figure: "1.5bn", label: "Impressions, 2025" },
  { figure: "118m", label: "Engagements, 2025" },
  { figure: "10m+", label: "Social followers, up 20%" },
];

/** Annex 2, 12 Mar 2026. USD, team cheque for first place. */
export const prizes = [
  { figure: "$20k", label: "Challenger winner" },
  { figure: "$40k", label: "World Tour Masters" },
  { figure: "$50k", label: "World Tour Opener" },
  { figure: "$60k", label: "World Tour Final" },
];

/**
 * Annex 2 appearance fee is a travel payment FIBA makes to a qualified team.
 * It is not a start fee. Oceania and intercontinental are the bands that
 * apply to an Australian side.
 */
export const travelFees = [
  { figure: "$2,500", label: "FIBA travel fee, inside Oceania" },
  { figure: "$5,500", label: "FIBA travel fee, intercontinental" },
];

export const circuit = {
  federation: {
    kicker: "Federation",
    title: "The national team",
    who: "Basketball Australia",
    items: ["Nations League", "World Cups", "National team"],
  },
  private: {
    kicker: "Private circuit",
    title: "A pro team, named for a city",
    who: "Where we are going",
    items: ["World Tour", "Challengers", "Prize money"],
  },
  point: "We are the Australian group, building a pro team to play the private circuit.",
  points:
    "Pro Circuit results pay individual ranking points. The best nine events in twelve months build the ranking, and that ranking is how Australia's standing moves. The players are national-team athletes. Perth Swell is not an Olympic pathway.",
  pointsSource: "FIBA 3x3 individual ranking page.",
};

export const road = [
  { when: "Now", title: "A pro team", text: "Perth Swell plays the FIBA 3x3 Pro Circuit." },
  { when: "Points", title: "The ranking", text: "Earn as many FIBA ranking points as we can. That lifts Australia's standing." },
  { when: "Reps", title: "The court", text: "High-level games for the four. More of them." },
  {
    when: "Home",
    title: "Basketball Australia",
    text: "A partnership for formal training and facilities. The players are national-team athletes. The team is not an Olympic pathway.",
  },
];

export const events: CalEvent[] = [
  { name: "Hengqin Challenger", city: "Hengqin", flag: "🇨🇳", country: "China", tier: "Challenger", when: "11–12 Apr", month: "Apr" },
  { name: "Shibuya Challenger", city: "Tokyo", flag: "🇯🇵", country: "Japan", tier: "Challenger", when: "18–19 Apr", month: "Apr" },
  { name: "Utsunomiya Opener", city: "Utsunomiya", flag: "🇯🇵", country: "Japan", tier: "Opener", when: "25–26 Apr", month: "Apr" },
  { name: "Chengdu", city: "Chengdu", flag: "🇨🇳", country: "China", tier: "Masters", when: "2–3 May", month: "May" },
  { name: "Manila Challenger", city: "Manila", flag: "🇵🇭", country: "Philippines", tier: "Challenger", when: "9–10 May", month: "May" },
  { name: "Zadar", city: "Zadar", flag: "🇭🇷", country: "Croatia", tier: "Masters", when: "15–16 May", month: "May" },
  { name: "Xi'an Challenger", city: "Xi'an", flag: "🇨🇳", country: "China", tier: "Challenger", when: "16–17 May", month: "May" },
  { name: "Hamburg Challenger", city: "Hamburg", flag: "🇩🇪", country: "Germany", tier: "Challenger", when: "22–23 May", month: "May" },
  { name: "Shanghai", city: "Shanghai", flag: "🇨🇳", country: "China", tier: "Masters", when: "23–24 May", month: "May" },
  { name: "Brasília Challenger", city: "Brasília", flag: "🇧🇷", country: "Brazil", tier: "Challenger", when: "27–28 May", month: "May" },
  { name: "World Cup", city: "Warsaw", flag: "🇵🇱", country: "Poland", tier: "Major", when: "1–7 Jun", month: "Jun" },
  { name: "Vienna", city: "Vienna", flag: "🇦🇹", country: "Austria", tier: "Masters", when: "12–14 Jun", month: "Jun" },
  { name: "Amsterdam", city: "Amsterdam", flag: "🇳🇱", country: "Netherlands", tier: "Masters", when: "19–21 Jun", month: "Jun" },
  { name: "Lion City Challenger", city: "Singapore", flag: "🇸🇬", country: "Singapore", tier: "Challenger", when: "20–21 Jun", month: "Jun" },
  { name: "Sukhbaatar Challenger", city: "Ulaanbaatar", flag: "🇲🇳", country: "Mongolia", tier: "Challenger", when: "23–24 Jun", month: "Jun" },
  { name: "Ulaanbaatar", city: "Ulaanbaatar", flag: "🇲🇳", country: "Mongolia", tier: "Masters", when: "27–28 Jun", month: "Jun" },
  { name: "La Réunion Challenger", city: "Saint-Denis", flag: "🇫🇷", country: "France", tier: "Challenger", when: "27–28 Jun", month: "Jun" },
  { name: "Marseille", city: "Marseille", flag: "🇫🇷", country: "France", tier: "Masters", when: "4–5 Jul", month: "Jul" },
  { name: "Cáceres Challenger", city: "Cáceres", flag: "🇪🇸", country: "Spain", tier: "Challenger", when: "11–12 Jul", month: "Jul" },
  { name: "Novi Sad Challenger", city: "Novi Sad", flag: "🇷🇸", country: "Serbia", tier: "Challenger", when: "18–19 Jul", month: "Jul" },
  { name: "Batam Challenger", city: "Batam", flag: "🇮🇩", country: "Indonesia", tier: "Challenger", when: "25–26 Jul", month: "Jul" },
  { name: "Athens Challenger", city: "Athens", flag: "🇬🇷", country: "Greece", tier: "Challenger", when: "31 Jul–1 Aug", month: "Jul" },
  { name: "Darkhan Challenger", city: "Darkhan", flag: "🇲🇳", country: "Mongolia", tier: "Challenger", when: "1–2 Aug", month: "Aug" },
  { name: "Hanchuan Challenger", city: "Hanchuan", flag: "🇨🇳", country: "China", tier: "Challenger", when: "1–2 Aug", month: "Aug" },
  { name: "Uenohara Challenger", city: "Uenohara", flag: "🇯🇵", country: "Japan", tier: "Challenger", when: "8–9 Aug", month: "Aug" },
  { name: "FISE Birmingham Challenger", city: "Birmingham", flag: "🇺🇸", country: "USA", tier: "Challenger", when: "8–9 Aug", month: "Aug" },
  { name: "Lausanne", city: "Lausanne", flag: "🇨🇭", country: "Switzerland", tier: "Masters", when: "14–15 Aug", month: "Aug" },
  { name: "Singapore Challenger", city: "Singapore", flag: "🇸🇬", country: "Singapore", tier: "Challenger", when: "15–16 Aug", month: "Aug" },
  { name: "Bordeaux Challenger", city: "Bordeaux", flag: "🇫🇷", country: "France", tier: "Challenger", when: "21–22 Aug", month: "Aug" },
  { name: "Beijing Challenger", city: "Beijing", flag: "🇨🇳", country: "China", tier: "Challenger", when: "22–23 Aug", month: "Aug" },
  { name: "Debrecen", city: "Debrecen", flag: "🇭🇺", country: "Hungary", tier: "Masters", when: "29–30 Aug", month: "Aug" },
  { name: "Kaohsiung Challenger", city: "Kaohsiung", flag: "🇹🇼", country: "Chinese Taipei", tier: "Challenger", when: "5–6 Sep", month: "Sep" },
  { name: "Sansar Challenger", city: "Ulaanbaatar", flag: "🇲🇳", country: "Mongolia", tier: "Challenger", when: "5–6 Sep", month: "Sep" },
  { name: "U23 World Cup", city: "Wuhan", flag: "🇨🇳", country: "China", tier: "Major", when: "15–19 Sep", month: "Sep" },
  { name: "Hongcheon Challenger", city: "Hongcheon", flag: "🇰🇷", country: "Korea", tier: "Challenger", when: "18–19 Sep", month: "Sep" },
  { name: "Phoenix Challenger", city: "Phoenix", flag: "🇺🇸", country: "USA", tier: "Challenger", when: "19–20 Sep", month: "Sep" },
  { name: "Deqing", city: "Deqing", flag: "🇨🇳", country: "China", tier: "Masters", when: "26–27 Sep", month: "Sep" },
  { name: "Mataró Challenger", city: "Mataró", flag: "🇪🇸", country: "Spain", tier: "Challenger", when: "26–27 Sep", month: "Sep" },
  { name: "Madrid Challenger", city: "Madrid", flag: "🇪🇸", country: "Spain", tier: "Challenger", when: "3–4 Oct", month: "Oct" },
  { name: "Bucharest", city: "Bucharest", flag: "🇷🇴", country: "Romania", tier: "Masters", when: "10–11 Oct", month: "Oct" },
  { name: "Aichi Challenger", city: "Aichi", flag: "🇯🇵", country: "Japan", tier: "Challenger", when: "10–11 Oct", month: "Oct" },
  { name: "Macau", city: "Macau", flag: "🇲🇴", country: "Macau", tier: "Masters", when: "17–18 Oct", month: "Oct" },
  { name: "Dubai", city: "Dubai", flag: "🇦🇪", country: "UAE", tier: "Masters", when: "6–7 Nov", month: "Nov" },
  { name: "Salvador Challenger", city: "Salvador", flag: "🇧🇷", country: "Brazil", tier: "Challenger", when: "7–8 Nov", month: "Nov" },
  { name: "Zaisan", city: "Ulaanbaatar", flag: "🇲🇳", country: "Mongolia", tier: "Masters", when: "14–15 Nov", month: "Nov" },
  { name: "Manama", city: "Manama", flag: "🇧🇭", country: "Bahrain", tier: "Masters", when: "20–21 Nov", month: "Nov" },
  { name: "Hong Kong", city: "Hong Kong", flag: "🇭🇰", country: "Hong Kong", tier: "Masters", when: "28–29 Nov", month: "Nov" },
  { name: "Rio de Janeiro Final", city: "Rio de Janeiro", flag: "🇧🇷", country: "Brazil", tier: "Final", when: "12–13 Dec", month: "Dec" },
];

const proTiers: Tier[] = ["Opener", "Masters", "Final", "Challenger"];

export const proEvents = events.filter((event) => proTiers.includes(event.tier));

export const proEventCount = proEvents.length;

export const proCountryCount = new Set(proEvents.map((event) => event.country)).size;

export const calendarMonths = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
