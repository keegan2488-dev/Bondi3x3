# BONDI 3x3

Sponsor site for BONDI 3x3: Australia's four highest-ranked men, and the run from this coast to the FIBA circuit. One scrolling page, plus a profile for each player. Nothing on the site is for sale. There is no shop.

Editable copy, stats, rankings, tiers, Penang details and the clip list all live in [`content/site.ts`](content/site.ts).

## Stack

- Next.js (App Router) and Tailwind
- Static export (`output: "export"`). `npm run build` writes the site to `out/`
- Deployed on Vercel. The intended domain is `bondi3x3.com.au`

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # checks copy, then exports to out/
```

`npm run check` fails the build if the page components use claims that were ruled out (a shop, a captaincy line, a win over Red Star, and the others listed in `scripts/check-copy.mjs`). Those lines can sit in `content/site.ts` under `withheld` with `publish: false` until a source is added.

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, **Add New Project** and import the GitHub repo.
3. Framework preset: **Next.js**. Leave the build command as `npm run build`. Vercel detects the static export in `out/`.
4. Environment variables, set before the first production build:
   - `NEXT_PUBLIC_FORMSPREE_ENDPOINT` = your Formspree URL (see below)
   - `NEXT_PUBLIC_SITE_URL` = `https://bondi3x3.com.au`
5. Deploy. Vercel gives you a `*.vercel.app` address. Confirm the homepage, a player profile, and the form before pointing the domain.

`NEXT_PUBLIC_*` values are baked in at build time. Change one, then redeploy.

## Point bondi3x3.com.au at Vercel

1. In the Vercel project, **Settings → Domains → Add** `bondi3x3.com.au` and `www.bondi3x3.com.au`.
2. Vercel shows the DNS records. At the registrar for `.com.au`:
   - Apex `bondi3x3.com.au`: `A` record to `76.76.21.21` (Vercel's current apex address; the dashboard is the one to follow if it differs).
   - `www`: `CNAME` to `cname.vercel-dns.com`.
3. Add the domain in Vercel first so the certificate can issue. DNS can take a while to propagate.
4. In Vercel, redirect `www` to the apex (or the other way). One host should be canonical. The site metadata uses `https://bondi3x3.com.au`.
5. Open `https://bondi3x3.com.au` and check the padlock, the homepage, and a player URL such as `/players/keegan-phillips/`.

`.com.au` registration and the DNS login sit with the domain owner. This repo cannot change them.

## Connect the form (Formspree)

The form posts Name, Company, Email, Phone, Interest (the tier) and Message. It works as plain HTML, with no server of our own.

1. Create a free form at [formspree.io](https://formspree.io).
2. Copy the endpoint. It looks like `https://formspree.io/f/abcdwxyz`.
3. Put it in Vercel as `NEXT_PUBLIC_FORMSPREE_ENDPOINT` and redeploy. Locally, copy `.env.example` to `.env.local` and use the same name.
4. In Formspree, set the notification address to the inbox that should receive partner enquiries.
5. Submit a test from the site. Until the endpoint still contains `YOUR_FORM_ID`, the button does not pretend to send. It tells the visitor to use email.

The enquiry address on the page is `hello@bondi3x3.com.au`. That inbox is **not confirmed**. Create it, or change `brand.enquiryEmail` in `content/site.ts`, before launch.

The deck button is a placeholder. Drop the PDF in `public/` (for example `public/bondi-3x3-deck.pdf`) and set `brand.deckUrl` to that path.

## Rankings, players, Penang, tiers

In `content/site.ts`:

- `players` — bios, Wuhan numbers, heights, rankings, timelines. Headshot `photo` is `null` until a frame can be tied to a face. Do not guess.
- `players[].withheld` — captaincy, Red Bull Serbia 2023, Perth Wildcats pre-season, and the line "no training together, still beat the #1 nation". Each has `publish: false`. Add a `source`, then set `publish: true`, and it will show. The verified Wuhan story is a 19th seed and a 22–20 overtime win over Serbia. Lithuania won the tournament.
- `rankings` — men's world ranks and the 6 Dec 2026 date. The federation ranking is a `[DATA NEEDED]` line.
- `tiers` — prices are `[PRICE TBC]`.
- `penang` — countdown target is 17 February 2027, Malaysia time. The January dates in the PDFs are stale.
- `clips` and `matches` — every YouTube id the site knows about. `hero: true` is only a verified Australian moment.

## Hero film

The background is an official FIBA3x3 embed from `youtube-nocookie.com`. It is muted, looping, and lazy: the iframe is added after the page loads, and only when the visitor has not asked for reduced motion and the connection is not marked slow or data-saver. Otherwise the poster at `public/media/hero-poster.jpg` stays up. There is a pause control.

Shorts are vertical. On a phone they play in a 9:16 frame. On a desktop they sit in a portrait panel beside the headline, scaled slightly so the YouTube chrome crops off, rather than stretching across a landscape frame.

The hero loop is the six Shorts the owner sent. Each one was checked with oEmbed. The author is FIBA3x3 (`https://www.youtube.com/@FIBA3x3`) and the frame is vertical (113×200).

| Id | Title | Player |
| --- | --- | --- |
| `7_h8azo3xJg` | The Gangurrus are hyped as they advance to the semis | The four. Thumbnail shows the men's celebration and jersey 10 (Keegan). |
| `uIjRsOMMUAA` | MAHONEY WINS IT IN OT | Will Mahoney. Named in the title. |
| `NZThPqa0Yyw` | Australia come clutch to secure bronze | The four. Group huddle. Curly hair matches Keegan's FIBA headshot. |
| `ah43XSb7Na0` | The spin into the jam is COLD | Griffin Biwer. Thumbnail is jersey 3 dunking, buzz cut matches his FIBA headshot. |
| `Ucup_EP5ZBM` | LOST HIM | Griffin Biwer. Thumbnail prints BIWER and 3, at Wuhan. |
| `rsZ5DsYbrNc` | BIWER CLUTCHES UP FTW, win over Poland | Griffin Biwer. Named in the title. |

Also on the player pages, not in the hero:

- `ndSziOjMFSc` — Big Man Biwer got MOVES. Title names Biwer. It does not say dunk.
- `Bq052snRL6U` — Top 10 Plays, Mahoney only, `start=83` `end=114` (01:23–01:54). The next chapter is another team.

A "BIWER COMES UP CLUTCH" Short (`xiXUcNP6zzg`) is a re-upload by another channel and is not used. No Short is titled for Keegan Phillips or Devan Craig alone.

Full games are Australia's matches. They are linked and can be played from the results section. They are not the hero, because a start time for an Australian dunk or score inside them was not verified. Those in-points are `TODO` in `content/site.ts`.

### Every clip URL

Hero loop:

- https://www.youtube.com/shorts/7_h8azo3xJg
- https://www.youtube.com/shorts/uIjRsOMMUAA
- https://www.youtube.com/shorts/NZThPqa0Yyw
- https://www.youtube.com/shorts/ah43XSb7Na0
- https://www.youtube.com/shorts/Ucup_EP5ZBM
- https://www.youtube.com/shorts/rsZ5DsYbrNc

Also embedded, not in the hero:

- https://www.youtube.com/shorts/ndSziOjMFSc
- https://www.youtube.com/watch?v=Bq052snRL6U&t=83 (Mahoney chapter only; ends at 114 seconds)

Full Australia men's games at the U23 World Cup, official FIBA3x3 uploads. Highlight in-points are TODO:

- https://www.youtube.com/watch?v=7zguFKU-Dag — Serbia v Australia, bronze, 22–20 OT
- https://www.youtube.com/watch?v=PbnWNymo0Bs — Latvia v Australia, semi-final, 21–18
- https://www.youtube.com/watch?v=r8hlUUyNOwM — Australia v Netherlands, quarter-final, 21–17
- https://www.youtube.com/watch?v=8ZH1wrQ7jqY — Australia v Poland, pool, 21–18
- https://www.youtube.com/watch?v=FG5GMIGomF0 — France v Australia, pool, 22–21 OT
- https://www.youtube.com/watch?v=Oi2Xyj-7wSQ — Australia v Algeria, pool
- https://www.youtube.com/watch?v=CY6jjPVtadE — Kenya v Australia, pool

A second official upload of the Latvia semi exists at https://www.youtube.com/watch?v=upOxI9MTH_A (about 31:06). The site uses `PbnWNymo0Bs`.

Not used, on purpose: Asia Cup and senior games, women's games, Day 4 highlight reels whose Australia minutes were not checked, and any non-FIBA re-upload.

Background loops are local files, not YouTube embeds. Each Short is expected at `public/video/{id}.mp4` and `public/video/{id}.webm`, with a poster at `public/video/{id}.jpg`. The posters are in the repo. The mp4 and webm files are not: yt-dlp reached YouTube and was stopped with "Sign in to confirm you're not a bot". Drop the six files in and the page plays them. Until then the poster shows.

Frames that showed the women's side, or a mixed group, have been removed from `public/media` and from the gallery. The historical table further down names files that are no longer in the repo.

## Photographs

Resized into `public/media/` by `scripts/optimize-media.py`. Originals were the owner's Singapore (`sg_`) and Wuhan (`wh_`) files.

Headshots for Will, Keegan and Devan are the official FIBA U23 World Cup Wuhan 2026 standing portraits from the event album "Player and Team photos" on fiba3x3.com/2026/u23worldcup. All three files are 1600×2400. Griffin's matching standing portrait is not in that album. His card keeps the FIBA profile photo. The Meet the Team image is the official FIBA photograph of the four, left to right 7, 3, 10, 1. Credit is FIBA.

| File | Player | What it is |
| --- | --- | --- |
| `players/griffin-biwer.png` | Griffin Biwer | FIBA profile photo. Kept. No matching Wuhan standing portrait in the event album. |
| `players/will-mahoney-u23.jpg` | Will Mahoney | FIBA Wuhan portrait, jersey 7. Image `lccl6k2m7ajnzbhwkrq4`. |
| `players/keegan-phillips-u23.jpg` | Keegan Phillips | FIBA Wuhan portrait, jersey 10. Image `l08wnxswstw3ox7v2q9c`. |
| `players/devan-craig-u23.jpg` | Devan Craig | FIBA Wuhan portrait, jersey 1. Image `pr0hjhytdgpctrkdxljp`. |
| `wuhan-fiba-team.jpg` | The four | Official FIBA team photograph, left to right 7, 3, 10, 1. Image `co8wz79szg6j6b5ghidn`. |

Action stills are one frame each, from the [Basketball Australia U23 World Cup gallery](https://www.australia.basketball/gallery/4584146/2026-fiba-u23-3x3-world-cup). Women's frames in that gallery were not assigned to the men. Identity uses jersey number, the name on the singlet, and the studio lineup (left to right: Mahoney 7, Biwer 3, Phillips 10, Craig 1) plus the FIBA headshots.

| File | Player | Why it is him | Source |
| --- | --- | --- | --- |
| `action-griffin-dunk.jpg` | Griffin Biwer | Jersey 3 on the rim, buzz cut | [direct file](https://resources.basketball-australia.pulselive.com/photo-resources/2026/09/30/50b96782-acf0-45c5-a8f0-899afd6851ec/vejvhxi23epqutems9x6_eb8c942e-b15c-11f1-b541-d688c2d5a3a4.jpg) |
| `action-will-drive.jpg` | Will Mahoney | Jersey 7 driving, wavy hair, bright orange shoes matching the studio #7 | [direct file](https://resources.basketball-australia.pulselive.com/photo-resources/2026/09/30/462d4b19-0b49-424d-a869-d8c405e9f04f/lrzs05zvloslxpiuq3jo_b9d275a2-b15c-11f1-a4db-d61b046c3e46.jpg) |
| `action-keegan-overtime.jpg` | Keegan Phillips | Jersey 10, dark curls, fists clenched in overtime | [direct file](https://resources.basketball-australia.pulselive.com/photo-resources/2026/09/30/fdde2aa4-f0ab-465a-9fcc-d1d1e5f73f3b/cfjzhstuke4svp9illnv_e8c20d5a-b15c-11f1-9408-da166b4da9d4.jpg) |
| `action-devan-drive.jpg` | Devan Craig | Jersey 1 driving at the rim against France. Thin moustache and left-calf tattoo match the studio lineup, far right | [direct file](https://resources.basketball-australia.pulselive.com/photo-resources/2026/09/30/0a4967e5-dbf2-4fd6-908e-85a8459c6cba/w7goifvifdtbelie9pvg_e8b84fae-b15c-11f1-b22c-0a3134137cf3.jpg) |

Team and crew frames, from the owner:

| File | Where | What it is |
| --- | --- | --- |
| `wuhan-podium-bronze.jpg` | Full-bleed above bronze | The four with medals, Wuhan 2026 backdrop |
| `wuhan-studio-team.jpg` | Meet the crew | Studio. Left to right 7, 3, 10, 1 |
| `wuhan-phillips-biwer-poland.jpg` | Gallery | PHILLIPS 10 and Biwer after Australia 21, Poland 18 |
| `wuhan-huddle-craig.jpg` | Gallery | Black-and-white huddle, CRAIG 1 |

The older from-behind stills (`wuhan-biwer-shot.jpg`, `wuhan-biwer-craig-supporters.jpg`) stay in the gallery. They are not the action shots.

| File | Original | What it is |
| --- | --- | --- |
| `wuhan-biwer-craig-supporters.jpg` | `043_wh_stands_aus_supporters` | Biwer and Craig, names on the singlets, from behind, Wuhan supporters |
| `wuhan-biwer-shot.jpg` | `044_wh_in_the_stands` | Biwer from behind at the rim, Wuhan |
| `singapore-winners-podium.jpg` | `017_sg_podium_winners` | Winners' podium. Men's numbers 10 and 3 are visible. Faces are not named |
| `wuhan-venue-arrival.jpg` | `025_wh_arrival_venue_entrance` | Walk into the Wuhan venue. People not identified |
| `singapore-courtside-fan.jpg` | `006_sg_team_courtside_with_young_fan` | Women's side, courtside with a young fan |
| `singapore-walkout-12.jpg` | `007_sg_portrait_walkout` | Jersey 12 walk-out, women's side |
| `singapore-courtside-talk.jpg` | `008_sg_behind_the_scenes` | Jersey 12 courtside, Singapore |
| `singapore-drive-turkmenistan.jpg` | `009_sg_action_attack` | Drive against Turkmenistan |
| `singapore-dribble-bahrain.jpg` | `010_sg_action_dribble` | Jersey 12, singlet reads Van Es, against Bahrain |
| `singapore-dribble-lights.jpg` | `011_sg_action_dribble_under_lights` | Jersey 12, night, Singapore |
| `singapore-high-five.jpg` | `012_sg_game_20aug` | Celebration, women's side, 20 Aug |
| `singapore-huddle.jpg` | `013_sg_game_20aug_huddle` | Huddle, women's side, 20 Aug |
| `singapore-drive-22aug.jpg` | `014_sg_game_22aug` | Drive against Singapore, 22 Aug |
| `singapore-drive-25aug.jpg` | `015_sg_game_25aug` | Against Bahrain, 25 Aug. The number 3 here is the women's side, not Biwer |
| `singapore-ball-26aug.jpg` | `016_sg_game_26aug` | Singapore, 26 Aug |
| `wuhan-sunset-river.jpg` | `026_wh_sunset_team_skyline` | Women's group, Wuhan river |
| `wuhan-sunset-lineup.jpg` | `029_wh_sunset_team_lineup` | Women's group, Wuhan sunset |
| `wuhan-outdoor-court.jpg` | `030_wh_team_on_court_bridge` | Women's group, outdoor court and bridge |
| `wuhan-studio-jump.jpg` | `032_wh_portrait_jump` | Jersey 12 studio jump |
| `wuhan-points-up.jpg` | `033_wh_action_pointing_up` | Jersey 12, Wuhan night |
| `wuhan-finish-18sep.jpg` | `039_wh_game_18sep` | Finish against Slovenia, 18 Sep, women's side |
| `wuhan-defence-18sep.jpg` | `040_wh_game_18sep_drive` | Defence, Slovenia, 18 Sep |
| `wuhan-defence-canada.jpg` | `041_wh_game_19sep` | Against Canada, 19 Sep |
| `wuhan-pitman-19sep.jpg` | `042_wh_laughing_19sep` | Singlet reads Pitman, 19 Sep |
| `wuhan-walk-off.jpg` | `045_wh_emotional_walk_off` | Walk off, women's side |

`public/og.jpg` and `public/media/hero-poster.jpg` are brand cards (navy, sand wordmark, ocean 3x3), not photographs.

## Where the facts came from

Research pack used while writing the page, plus the official pages re-checked for rules and film:

- FIBA 3x3 individual rankings, Men tab, updated 6 Dec 2026. Combined all-gender ranks are not used. https://fiba3x3.com/en/rankings/individual.html
- FIBA rules page and the full rules valid 1 January 2026 (Central Board, 4 December 2025). Ten minutes or first to 21, 12-second shot clock, half court, overtime first to 2. https://fiba3x3.com/en/rules.html
- FIBA U23 World Cup wrap, 19 Sep 2026, and the day-one report. Bronze, 6–1, Serbia 22–20 in overtime. 19th seed. https://fiba3x3.com/en/news/2026/lithuania-and-usa-win-fiba-3x3-u23-world-cup-2026.html
- Play FIBA event stats for Wuhan, updated 5 Dec 2026.
- Basketball Australia squad note, 15 Sep 2026. The four and coach Shane McDonald. No captain named.
- Youth Nations League: stop finishes 1, 1, 1, 1, 3, 1. Conference winners who qualified for the World Cup. Not written as a gold medal. https://www.wnbl.com.au/news/wnbl-pair-help-aussies-qualify-for-world-cup
- FIBA 2025 audience and broadcast note, 12 Mar 2026, and the Paris 2024 note. Circuit figures, not Bondi's.
- Annex 2 prize money, 12 Mar 2026, and the N3XT 2025 uniform valuation (a World Tour benchmark, with the YouTube-only and 10× caveats on the page).
- Penang dates: World Hoops email forwarded 19 Nov 2026, moving the event to 17–28 February 2027. The PDFs still say 11–21 January 2027. Prize pool CHF 100,000, entry USD 20,000, up to 11 Challenger or World Tour places, 12 teams.
- Player detail, heights and histories: the December 2026 player-profile research, which cites each FIBA profile. Keegan's height is FIBA's 203 cm.
- Email and Drive inventory of 7 Dec 2026 for what was confirmed and what was not (captaincy, Red Bull Serbia, Wildcats, Penang broadcast, brand files).

Brand colours, type and the wordmark follow the approved Brand Guide v1 supplied with the build: navy `#0A2E4D`, sand `#F4F1EC`, ink `#2C3036`, ocean `#7EC4D9`. Ocean is used as text on navy (contrast about 7.1:1). It is not used as text on sand. Ink is not placed on navy. Type is Barlow Condensed, Inter, Newsreader italic and JetBrains Mono, loaded with `next/font`.

## [DATA NEEDED]

- Confirm `hello@bondi3x3.com.au`, or replace it.
- Formspree endpoint.
- Sponsorship deck PDF.
- Team Instagram, TikTok and LinkedIn handles.
- Tier prices (`[PRICE TBC]` until then) and which commercial categories are open.
- Campaign film length and player-appearance terms.
- Penang broadcast and streaming reach.
- A reissued Penang pack for 17–28 February 2027.
- Confirmed SuperLeague start. Interest is lodged. Flights were not to be booked until a place was confirmed.
- U23 World Cup and Youth Nations League attendance, broadcast hours and views.
- Australia men's FIBA 3x3 federation ranking, with its updated date.
- A Short titled for Keegan Phillips or Devan Craig alone.
- Timestamps for Australian scores and dunks inside the full games.
- Whether FIBA will accept the name Bondi. This group has competed as Perth.
- The specific Challenger and World Tour targets after Penang.
- Training base or home court.
- Will Mahoney and Keegan Phillips personal handles, if they should be published. Devan Craig's and Griffin Biwer's Instagram accounts are on their profiles; the footer socials are the team channels and are still empty.
- The line "no training together, still beat the #1 nation". It is withheld. See `withheld` in `content/site.ts`.

## Screenshots

Desktop and mobile captures from the production export are in `docs/screenshots/`. The hero shots are the reduced-motion state, so they show the poster instead of the YouTube embed. Headless Chrome does not paint the FIBA player. In a normal browser the same frame is the official Short, and the poster is what visitors get on a slow connection or with reduced motion.
