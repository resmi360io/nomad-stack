# SEO plan for paidacross.com

The working SEO plan: what has shipped, what is next, who does it and when. Tick items here when they
are done, and add the PR number or date, so the next session starts from the truth rather than from
memory. Fact-checking rules for anything that touches page copy live in AGENTS.md and still apply:
verifier, then reviewer, then humanizer, and ranking-moving changes go to the owner.

Last updated: 2026-12-28 (weekly audit in `docs/seo/reports/2026-12-28.md`; owner exports of 2026-12-16 in `docs/seo/exports/2026-12-16/`; the 2026-11-23 and 2026-11-30 audits did not run; day-by-day plan in `docs/seo/DAILY_PLAN.md`, not updated after 2026-11-20).

Legend: `[x]` done, `[~]` in progress or partly done, `[ ]` not started. Owner is **You** (site owner)
or **Claude** (a session in this repo).

## Targets for the quarter to about 2027-02-15 (proposed 2026-11-12, accepted by the owner)

Set from the 2026-11-09 read. Search volume in this niche is small, so each target has a floor to clear and a stretch.
These are judgment, not forecasts: the jump to 848 impressions was mostly pages being indexed, so further gains have
to come from rankings, which are slower. Judge them on the 28-day Google window unless stated.

| Metric | Now (2026-11-09) | Floor | Stretch |
|---|---|---|---|
| Impressions | 848 | 2,000 | 4,000 |
| Clicks | 3 | 25 | 60 |
| Average position | 32 | 25 | 18 |
| Pages with impressions | 24 of 25 | 25 of 25 | 25 of 25 |
| Pages in the top 10 for at least one query | about 8 | 12 | 16 |
| Editorial referring domains (not link farms) | 0 | 3 | 8 |
| Bing clicks per month | about 1 | 8 | 20 |
| Calculator runs per month, excluding the owner's own traffic | 0 | 40 | 150 |
| AI-assistant referrals per 28 days | 3 per 90 days | 5 | 15 |
| Pages cited by Google's AI features (Search Console report) | unknown | baseline recorded | 5 pages |

Practice targets: zero known stale or false fee claims, every corridor re-verified weekly; one fact-checked FAQ a
week (12 in the quarter) and one or two new rate pages only where search data supports them; about 25 one-to-one
outreach emails sent by the owner (2 to 4 links is a typical result, and the least certain number here); PostHog
pointed at the paidacross.com project before the 2026-11-30 checkpoint (item 31), without which the AI-referral and
calculator targets cannot be measured. The editorial links floor depends on the owner's outreach; the SEO work alone
will not move it. Review these numbers at the 2026-11-30 checkpoint and at the 2027-01-04 decision read.

## Baseline to measure against

Google Search Console, 2026-07-31 to 2026-10-28 (the first baseline, keep it as the reference):

| Metric | Value |
|---|---|
| Clicks | 4 |
| Impressions | 1,570 |
| Average position | 50.5 |
| Pillar `/receive-international-payments` | 1,181 impressions at 63.4, mostly sender-intent queries |
| Country pages on page 1 | Portugal 6.6, Thailand 7.4, Indonesia 8.1, Nigeria 8.6, Georgia 8.7, Philippines 9.1 |
| Closest to page 1 | Bangladesh 11.4 (97 impressions) |
| Country pages with 0 impressions | Mexico, Brazil, Uzbekistan, India, Colombia, South Africa, Argentina, Poland, Ukraine |

Latest 28 days, 2026-10-02 to 2026-10-29 (preliminary, read 2026-10-29): 2 clicks, 355 impressions
(down 173 on the previous 28 days), average position 45.4.

| Page | Impressions | Position | Note |
|---|---|---|---|
| Pillar | 218 | 65.2 | Still the bulk of impressions, still sender-intent; the sender page is three days old |
| Payoneer PKR rate page | 24 | 15.8 | New; "payoneer usd to pkr rate today" at 14.5, "today payoneer dollar rate in pakistan" at 9.5 |
| Payoneer BDT rate page | 12 | 10.3 | New |
| Indonesia | 28 | 8.6 | The only country page with a click |
| Philippines | 22 | 9.7 | |
| Portugal | 12 | 6.9 | |
| Bangladesh | 10 | 9.0 | Moved onto page 1 (was 11.4) |
| Nigeria, Georgia, Thailand | 5, 4, 6 | 5.6, 6.0, 8.3 | Page 1, almost no demand |
| Pakistan | 8 | 21.4 | Up from about 47; Payoneer queries now go to the rate page |

Read the drop in impressions with care: the 28-day window is short, and most impressions are on
anonymised queries (only 50 of 422 over three months are attributable to a query), so the per-query
picture is thin. Do not change pages in response to one month of this. Two more reasons, from the
2026-10-29 audit: both 28-day windows overlap the September 2026 spam update rollout (2026-09-24 to
2026-10-08), and the drop sits on three pages (pillar 81, Bangladesh 62, Georgia 31). The Bangladesh
rate page was live for only the last four days of the window, so a shift between our own pages can
explain at most a small part of the Bangladesh fall; the checkpoint tests it.

Latest 28 days, 2026-10-08 to 2026-11-04 (weekly audit, read 2026-11-04; last 3 days preliminary): 2 clicks,
583 impressions (up 195 on 2026-09-10 to 2026-10-07), average position 34.6 (42.3). Not attributable: the
comparison window overlaps the September 2026 spam update rollout for 14 of its 28 days, and the gain is mostly a
change of mix. The two rate pages took 171 impressions (BDT 86 at 7.9, PKR 85 at 14.1); the pillar fell to 168 at
67.3 (29% of the total, from 61%); the homepage picked up 71 at 80.6, mostly "payoneer currency conversion fee".
Eight of the nine zero-impression corridors showed for the first time (42 impressions between them; Poland still
none); INR, whose title did not change, is among them, so this is not evidence for the 2026-10-30 titles.
`/pay-freelancers-internationally` had no impressions in its first 9 days (preliminary read 2026-11-23).

Latest 28 days, 2026-10-13 to 2026-11-09 (weekly audit, read 2026-11-09; last 3 days preliminary): 3 clicks, 848
impressions (303 in 2026-09-15 to 2026-10-12), average position 32.2 (41.4). Not attributable to any change: the
comparison window overlaps the September 2026 spam update rollout for 15 of its 28 days, and the rise is coverage, not
ranking (24 of 25 sitemap URLs now have impressions after the item 27 requests). Pillar 176 at 66.3;
`/rates/payoneer-usd-to-bdt` 149 at 7.4 (1 click, the first on a rate page); `/rates/payoneer-usd-to-pkr` 131 at 23.6
(down from 14.1 because fee queries at 58 to 99 joined; its rate queries hold at 9.5 to 13.2 over 90 days, rule 5); `/`
108 at 77.8; `/receive/usd-to-idr` 64 at 16.8 (1 click). Poland showed for the first time (1).
`/pay-freelancers-internationally` still has none after 14 days. 90 days to 2026-11-09: 4 clicks, 2,068 impressions,
position 42.9, about 60% of impressions attributable to a query.

Latest 28 days, 2026-10-20 to 2026-11-16 (weekly audit, read 2026-11-16; last 3 days preliminary): 4 clicks, 1,084
impressions (306 in 2026-09-22 to 2026-10-19), average position 29.2. Not attributable: the comparison window holds 15
days of the September 2026 spam update and the latest window holds the first 7 days of the November 2026 core update
(began 2026-11-10, not yet complete), so neither side is clean (KNOWLEDGE.md rule 9). `/rates/payoneer-usd-to-bdt` 223
at 7.8 (1 click), `/rates/payoneer-usd-to-pkr` 165 at 22.3, `/` 161 at 75.9, pillar 147 at 60.2, `/receive/usd-to-idr`
83 at 14.8 (1 click); first clicks on `-brl` (11 at 5.9) and `-pln` (6 at 4.5), one each. `/pay-freelancers-internationally`
still 0 after 21 days.

Latest 28 days, 2026-11-10 to 2026-12-07 (weekly audit, read 2026-12-07; last 3 days preliminary): 9 clicks, 2,125
impressions (945 in 2026-10-13 to 2026-11-09, a clean window), average position 23.2. Not attributable: the latest window
holds the whole November 2026 core update rollout (2026-11-10 to 2026-11-24) and copy changed on every corridor, both rate
pages, `/` and the pillar (rule 4). `/` 574 at 33.1 (1 click; "payoneer currency conversion fee" 257 at 54.6 and "ipaylinks
fees" 149 at 48.7 over 90 days); `/rates/payoneer-usd-to-pkr` 308 at 15.8 (1); `/rates/payoneer-usd-to-bdt` 302 at 9.2 (2);
pillar 146 at 47.9; `-bdt` 102 at 14.1 (1); `-idr` 101 at 17.1 (2); `-uzs` 82 at 8.9; `-pkr` 82 at 27.7; `-gel` 27 at 7.4
(1); `-pln` 20 at 6.4 (1). `/pay-freelancers-internationally` still 0 after 42 days. Interim read, 28 days to 2026-11-23
(preliminary, no report): 3 clicks, 1,361 impressions, position 26.7. Bing, 161 query rows to 2026-12-04: 1 click since
2026-11-16; rows with search operators (`-site:reddit.com`) are automated fetches, not people.

Latest 28 days, 2026-11-17 to 2026-12-14 (weekly audit, read 2026-12-14; last 3 days preliminary): 10 clicks, 2,546
impressions (1,203 in 2026-10-20 to 2026-11-16, recorded as 1,084 on 2026-11-16 with preliminary days), average position
22.0. Not attributable: the latest window holds 8 days of the November 2026 core update and the December 2026 spam update
(2026-12-08 to 12-09), the earlier one 7 days of the November update, and every corridor and rate page is a standing bundle
(rule 4). `/` 862 at 27.4 (1), mostly "payoneer currency conversion fee" (381 at 44.1, 90 days) and "ipaylinks fees" (188
at 47.3), no page-1 clicks; `/rates/payoneer-usd-to-pkr` 330 at 15.3 (1); `/rates/payoneer-usd-to-bdt` 303 at 8.4 (3);
pillar 125 at 51.2; `-idr` 125 at 17.5 (2); `-bdt` 118 at 14.1 (1); `-uzs` 79 at 9.0; `-cop` 70 at 24.9 (1); `-gel` 36 at
11.6 (1). Pages with impressions 23 of 25 (`/pay-freelancers-internationally` and `/about/author` 0). Bing, 176 rows to
2026-12-11: no click since 2026-11-27.

Latest 28 days, 2026-11-24 to 2026-12-21 (weekly audit, read 2026-12-21; daily data ends 2026-12-19, itself preliminary): 11
clicks, 2,573 impressions (4 and 1,454 in 2026-10-27 to 2026-11-23), average position 21.85. Not attributable: the latest
window holds the whole December 2026 core update (released 2026-12-02, complete 2026-12-18) and the December 2026 spam update,
the earlier one the November 2026 core update. `/` 862 at 26.2 (1); `/rates/payoneer-usd-to-pkr` 330 at 13.2 (1);
`/rates/payoneer-usd-to-bdt` 299 at 7.8 (3); `-idr` 147 at 20.7 (2); pillar 116 at 51.7; `-bdt` 114 at 14.1 (1); `-cop` 83 at
26.0 (1); `-gel` 42 at 11.9 (1); `-ngn` 33 at 14.5 (1). Daily impressions: 55 a day in 2026-11-03 to 11-09, 136 in 2026-12-02
to 12-07, 34 in 2026-12-15 to 12-18, 98 on 2026-12-19 (preliminary); no Search Console data anomaly is listed for the dip.
Pages with impressions 23 of 25. Bing, 189 rows to 2026-12-18: no click since 2026-11-27.

Latest 28 days, 2026-12-01 to 2026-12-28 (weekly audit, read 2026-12-28; daily data ends 2026-12-26, itself preliminary): 8
clicks, 2,189 impressions (8 and 1,813 in 2026-11-03 to 2026-11-30), average position 22.7 (24.1). Not attributable: the latest
window holds the December 2026 core and spam updates, the earlier one the November 2026 core update. `/` 721 at 24.3 (0 clicks)
accounts for 361 of the 376 extra impressions; `/rates/payoneer-usd-to-pkr` 251 at 14.0 (1); `/rates/payoneer-usd-to-bdt` 240 at
7.9 (2); `-idr` 124 at 24.9 (1); `-bdt` 118 at 15.0; `-mxn` 94 at 37.9; pillar 76 at 43.3; `-cop`, `-ars`, `-gel` and `-ngn` one
click each. Daily impressions: 114 a day in 2026-12-01 to 12-14, 34 in 12-15 to 12-18, 54 in 12-19 to 12-26, so the level did not
recover when the core update completed; holidays, the update and a crawl block (item 39) are all possible. Pages with impressions
23 of 25. Bing, 200 rows to 2026-12-25: no click since 2026-11-27.

Bing Webmaster (2026-09-07 to 2026-10-26): about 100 impressions and 1 click, many from long,
chatbot-style questions where the site ranks 1 to 7. Crawl issues reported on 2026-10-29: none.

Backlinks: 28 referring domains, 26 of them link-farm spam (disavowed). There are no editorial links yet.
On 2026-10-30 OpenRush shows 29: 27 of the same link-farm pattern plus two startup-launch directories
(launchintel.pro, startuptile.com). The newest three (seolinkagency.shop 2026-10-22, seopxl-organic-boost-lab.shop
2026-10-26, seopxl-ranking-boost-lab.shop 2026-10-28) may not be in the disavow file, which is not in the repo,
so nobody can check. Still no editorial links.
On 2026-11-09 (OpenRush, audit step 7a): 31 referring domains, 34 backlinks, domain rank 0. New since 2026-11-04:
topentreno.com (first seen 2026-11-09, spam 60), the same link-farm pattern. Not in `docs/seo/disavow.txt`:
websquemolan.com, seopxl-ranking-boost-lab.shop and topentreno.com (link farms), and launchintel.pro and startuptile.com
(kept on purpose). Editorial referring domains: 0. No disavow change (KNOWLEDGE.md measurement rule 6).
2026-12-07 audit: step 7a was due and not run (OpenRush backlinks tool not loaded); do it in an interactive session.
2026-12-14 audit (step 7a): 37 referring domains, 41 backlinks, domain rank 0. New since 2026-11-09: topentreno.com,
lorentius.com, merrigoldfinance.com, teaserspublichouse.com, wioutlet.com, techupdatesblog.com (spam 60 to 70, the
link-farm pattern) and 8pw.ru (spam 35, unknown, not opened). None is in `docs/seo/disavow.txt`. Editorial referring
domains: 0. No disavow change (rule 6: no manual action on record).

The zero-impression country pages are indexed (owner checked India and Brazil on 2026-10-29). The cause
is demand, not indexing: English searches for receiving money in India are tiny (about 40 a month), and
Brazil searches in Portuguese ("como receber dinheiro do exterior", about 1,000 a month).

## Done

### Site changes (shipped to production)

- [x] **New corridors: South Africa, Argentina, Poland.** PR #58, 2026-10-23.
- [x] **Ukraine corridor, and the verification rotation fixed** so it runs in a persistent host session.
  PR #61, 2026-10-26.
- [x] **Rotation is shipping corrections on its own:** #60 (ZAR, THB) and #63 (BDT).
- [x] **First provider rate page, `/rates/payoneer-usd-to-pkr`, and a monetization audit** showing 7 of
  17 corridors have no paying provider. PR #62.
- [x] **Pillar split by intent.** `/receive-international-payments` serves receive intent only. PR #62.
- [x] **Sender page, `/pay-freelancers-internationally`**, for the "pay freelancers internationally"
  queries. PR #62.
- [x] **Homepage rebuilt** with its own title, description and canonical. PR #62.
- [x] **Shared `CorridorTable`** on the homepage, pillar and sender page, computed by `calculate()`. PR #62.
- [x] **Second rate page, `/rates/payoneer-usd-to-bdt`**, plus Payoneer-rate and JazzCash FAQs. PR #62.
- [x] **Pillar intro answers first; every corridor page links to the sender page.** PR #64.
- [x] **BDT rotation corrections carried to the pillar and the sender page.** PR #64.
- [x] **Philippines FAQ "Should my client pay me in US dollars or in pesos?"**, from Bing queries. PR #65.
- [x] **Payoneer possible minimum-fee caveat** on PKR, BDT, INR and both rate pages. PR #65.
- [x] **Design skills installed** (frontend-design, impeccable, vercel-react-best-practices). PR #67.
- [x] **Redesign, two iterations**, with the rendered HTML of all 24 URLs diffed before and after each:
  calculator in the first phone screen, readable guides, section navigation, key facts. PRs #68, #69.
- [x] **Financial correctness release.** Capped and tiered fees (Grey now $16 at $5,000, not $46), one
  ranking rule for every surface, personal-remittance and unconfirmed routes shown but not ranked,
  reviewed corrections on Nigeria (PayPal via Paga about 8%), Pakistan (Wise cannot take business
  payments to PKR) and Georgia. Pakistan meta description corrected to 3.6%. The broken sitewide
  SearchAction removed. The "re-checked weekly" claim made accurate. PR #70.
- [x] **Rate pages linked from the footer of every page and from the top of the PK and BD guides**; PKR
  rate FAQ reworded to match the ranking. PR #71.

### Search engines and tooling

- [x] **Google indexing requested for every URL in the sitemap** (owner, 2026-10-27 to 2026-10-29).
- [x] **Disavow file uploaded** for 26 spam domains (owner, URL-prefix property).
- [x] **Bing Webmaster connected**, sitemap resubmitted and all 24 URLs submitted, 2026-10-29.
- [x] **Search Console, Bing and OpenRush data pulled**; refreshed 2026-10-29 for the table above.
- [x] **Corridor vs rate page cannibalization checked for Pakistan: none.**
- [x] **Video research, four rounds**: 89 SEO reels, then 7 Facebook links and 6 Payoneer YouTube videos,
  then 18 more Facebook reels on 2026-10-29 (reels ids 115 to 132). What the third round changed is in
  the section below. Fourth round, 13 reels on 2026-10-30 (ids 133 to 145; 143 and 144 had no speech):
  classified in KNOWLEDGE.md (tactics 70 to 73, section 3b); its main finding is that FAQ rich results
  ended for every site on 2026-05-07, which changes nothing on the site.
- [x] **Video research, fifth round, 2026-11-01**: rows 146 to 159 classified in KNOWLEDGE.md (tactics 74 to 78).
  Main findings: Google's generative AI guide (updated 2026-10-01) asks for a manual fact-check of titles, meta
  descriptions, structured data and alt text as well as body copy (items 24 and 25); the YouTube studies point
  to long-form videos, not Shorts, for AI citations (item 28).
- [x] **Releases are recorded** in `RELEASES.md` with the verification run and the rollback point.
- [x] **Rotation host replaced, 2026-11-01** (old host's context 78% full). The new host works on its own
  branch, `claude/rotation`, and must finish each run in one turn. IDs are in AGENTS.md, "Host 2". Its first
  real run is 2026-11-02 09:07 UTC (usd-to-pkr, usd-to-idr, usd-to-ars).

## What the third video batch changed

Ten of the 18 were about SEO; the rest were AI-income pitches, a design-skills list and a "ChatGPT
watermark remover", and are ignored. What survives a sceptical read:

| Idea from the videos | Verdict for this site | Where it lands below |
|---|---|---|
| Rewrite titles on pages with impressions and no clicks, mirroring the top query, then request indexing (two separate reels) | Yes. It is the cheapest lever we have, and the rate pages show the effect is real: titles that match the query sit at 9 to 16 | This week, item 1 |
| Put the exact query in title, meta description, URL, H1 and the first sentence, and nowhere else forced | Mostly already true for titles and H1s. The first sentence of most corridor intros does not contain the query | This week, item 1 |
| Find the questions people ask (People Also Ask, AnswerThePublic), read the top three results, answer better | Yes, and it sharpens the weekly FAQ item: one real question, checked against what currently ranks | Ongoing |
| Record yourself answering a question, use the transcript as the base of the page | Yes, and it replaces the written expert interview: a voice memo is easier for you, and the transcript is your experience in your words, which is what nobody else can copy | Weeks 2 to 3 |
| Backlink gap: see where competitors have links (directories, lists, guest posts) and close it | Yes, with one filter: only places a person would read. We just disavowed 26 link farms; do not add more | Weeks 2 to 3 |
| Competitors' top pages by traffic as content ideas | Yes, as an input to the backlink-gap run | Weeks 2 to 3 |
| Launch where builders look: Show HN, r/SideProject, Product Hunt (Tuesday to Thursday), Indie Hackers, Uneed (a link if voted) | Yes, it replaces the vague "post on Product Hunt" item | Weeks 2 to 3 |
| Localised listings and articles in less competitive languages (a Russian founder doing this across 52 languages) | Supports the Q1 decision on Portuguese and Spanish; does not change it | Q1 2027 |
| AI visibility checker tools | We already have OpenRush for this; no need for an opt-in tool | Weeks 2 to 3 |
| Local citations (Bright Local, Yext) for a Google Business Profile | Not applicable: the site has no local business presence | Decided against |
| Building Reddit karma on unrelated posts so link posts are not banned | No. That is the astroturfing the plan already rules out | Decided against |
| Removing "AI watermarks" from text | No. The claim is dubious, and our humanizer pass exists for readability, not for hiding anything | Decided against |
| Hundreds of short videos a month from an AI "content engine" | No at that scale. Keep the December plan: a few corridor videos with real numbers | December |

## Next

### This week (by 2026-11-05)

1. [~] **Claude:** title, meta description and first-sentence pass on the pages already on page 1, in
   this order: Indonesia, Philippines, Portugal, Bangladesh, then Thailand, Nigeria, Georgia. For each,
   take the top queries from Search Console (page plus query), mirror the most common wording in the
   title, answer the question in the meta description in one sentence, and make sure the query appears
   in the first sentence of the intro. Copy changes, so humanizer first, `updatedDate` bumped, and you
   request indexing for each URL afterwards. Measure at the checkpoint, not before.
   **Shipped in PR #72 (2026-10-29)** for all seven, using Bing query wording because Search Console
   hides almost every query on these pages. Left to do: you request indexing for the seven URLs (not
   done at the 2026-10-29 audit) in Search Console and in Bing URL Submission, and note the date here.
   The measurement clock starts at each URL's recrawl, not at the merge.
   **2026-10-30:** you requested indexing for 3 of the 7; the other 4 on 2026-10-31. Record which URL went
   on which day here, because each page's clock starts at its own recrawl.
   **2026-11-13 (owner-reported, date approximate):** you requested indexing for the three URLs shipped in PR #93: `/rates/payoneer-usd-to-pkr`, `/receive/usd-to-bdt`, `/receive/usd-to-pkr`. Read each page's last-crawl date at the 2026-11-30 checkpoint, not before.
   **2026-11-01 indexing log:**
   - Search Console (you): requested 2026-11-01 for the cost index, `/receive/usd-to-pkr`, `-php`, `-bdt`, `-ngn`,
     both rate pages and the remaining PR #72 corridors (`-idr`, `-eur-portugal`, `-thb`, `-gel`). Daily quota ran
     out before the last two.
   - Bing (Claude, URL Submission API): all 25 sitemap URLs submitted 2026-11-01 (quota 100 a day, 25 used).
     Bing's sitemap read was still dated 2026-06-12, so this is the faster route there.
   **2026-11-09 audit:** last-crawl dates for the seven URLs are still not recorded, so the 2026-11-30 preliminary read
   cannot yet choose its URLs. The URL Inspection step is in item 21.
   **2026-11-16 audit: no clean PR #72 page is left.** The rotation changed reader-facing copy on all seven after the
   title pass: `-ngn` and `-bdt` (already out), `-php` (description and FAQ, 2026-11-12), `-gel` (FAQ, 2026-11-13),
   `-eur-portugal` (FAQ and an eighth table row, 2026-11-14), `-thb` (description and FAQ, 2026-11-15) and `-idr` (FAQ,
   2026-11-16). The 2026-11-30 preliminary CTR read is dropped. The decision read (2026-12-24 at the earliest) is recorded
   as a bundle per page, read at page plus query level only, and states that its windows hold the November 2026 core update.
21. [ ] **You, on 2026-11-02:** Search Console URL Inspection, Request indexing, for the two left over on 2026-11-01
    because of the daily quota: `https://paidacross.com/receive-international-payments` and
    `https://paidacross.com/how-we-make-money`. Note the date here. Effort S.
    **2026-11-04 audit: overdue, not logged.** The pillar's 2026-10-30 sections (multi-country queries at 44 to 54)
    have no measurement clock until this is done. In the same session, record each PR #72 URL's last-crawl date in
    item 1 (the 2026-11-30 read uses only URLs recrawled by 2026-11-02) and URL-inspect
    `/pay-freelancers-internationally` (0 impressions in 28 days).
    **2026-11-09 audit: still not logged (7 days overdue).** Item 27's closure does not cover it: the 14 URLs requested
    there were the unindexed ones, and the pillar was already indexed. Do a URL Inspection of the pillar instead and log
    its last-crawl date, which is what starts the clock for the 2026-10-30 sections (their queries hold at 45.1, 45.7
    and 51.4 over 90 days). Request indexing only if the last crawl is before 2026-10-30. In the same sitting:
    last-crawl dates for `/receive/usd-to-idr`, `-php`, `-eur-portugal`, `-bdt`, `-thb`, `-ngn`, `-gel` and
    `/pay-freelancers-internationally`; Performance, Search Generative AI, last 3 months, impressions by page; Manual
    actions.
    **2026-11-16 audit: still not logged (14 days overdue).** Inspect `/pay-freelancers-internationally` first: 0
    impressions in 21 days while the pillar takes "pay freelancers internationally" (284 at 64.1, 90 days). Note whether
    it is indexed and which canonical Google chose; its 2026-11-23 preliminary read can only report 0 without this. Do not
    request indexing for the PR #72 corridors: all seven took rotation copy after 2026-11-09 (item 1).
    **2026-12-07 audit: still not logged (35 days overdue).** `/pay-freelancers-internationally` has 0 impressions after 42
    days (200, self canonical, no noindex, about 20 internal links), so only URL Inspection can say whether it is unindexed
    or folded into the pillar. Also log last crawl for both rate pages, `/` and `/receive/usd-to-bdt`: the snippet release,
    FAQ #4 and item 22 reads all count from recrawl. Then Manual actions and the Search Generative AI report (clicks now
    included).
    **2026-12-14 audit: still not logged (42 days overdue).** `/pay-freelancers-internationally` is on day 49 with 0
    impressions in two consecutive 28-day windows, while the pillar takes 243 sender-intent impressions at 63 to 70 (five
    phrasings, 90 days). Log three fields: indexed or not, Google-selected canonical, last crawl. Not indexed: request
    indexing once. Canonical is the pillar: you decide between differentiating and consolidating, through REVIEW. Indexed
    with its own canonical: a content and links question for the pipeline. Change neither page before this is logged.
    **2026-12-16 (owner):** `/pay-freelancers-internationally` was NOT on Google. You inspected it, ran the live test and
    requested indexing (date: 2026-12-16, owner-reported). This matches the Page indexing export (24 valid URLs, the sender
    page is not among them, though the sitemap lists 25). Item 21 is therefore partly done: indexing for the sender page is
    requested; the pillar's and the rate pages' last-crawl dates are now logged from the same export (below). Still owed from
    the sitting: Manual actions. The Search Generative AI report is now read (item 22 note below). Expect first impressions
    for the sender page 2 to 4 weeks after the request (2026-12-30 to 2027-01-13); do not change its copy or the pillar's
    before the 2027-01-06 audit reads it. If it is still absent on 2027-01-13, inspect again and read the "Why" line.
    **Last crawl, from the Page indexing export of 2026-12-16 (24 valid URLs):** `/receive/usd-to-bdt`, `-pkr`, `-idr`, `-pln`,
    `/rates/payoneer-usd-to-pkr`, the cost index 2026-12-11; `-mxn`, `-ngn` 2026-12-10; `/rates/payoneer-usd-to-bdt`
    2026-12-06; the pillar 2026-12-03; `/`, `-ars`, `-uzs` 2026-11-30; `-inr`, `/how-we-make-money` 2026-11-29; `-gel`,
    `-cop` 2026-11-27; `-php`, `-uah`, `-brl` 2026-11-26; `-thb`, `-zar` 2026-11-23; `-eur-portugal` 2026-11-16 (30 days
    old, the oldest corridor, and one of the held rotation items); `/about/author` 2026-10-29 (48 days). Indexed pages grew
    12 (2026-09-18) to 24 (2026-10-24) and have been flat at 24 since. Google recrawls corridors every 3 to 30 days, so a
    rotation change takes up to a month to be seen: read every bundle from its own recrawl date, not the merge date.
    **2026-12-21 audit:** on track for the sender page (0 impressions in the 28 days to 2026-12-21, as expected; first
    impressions due 2026-12-30 to 2027-01-13). Still owed: Manual actions. Added to the same sitting: Crawl stats (item 39).
    **2026-12-28 audit:** sender page still 0 impressions 12 days after the request, inside the expected wait. Manual actions and
    Crawl stats still owed.
22. [x] **Claude, by 2026-11-05 (build), merge on or after 2026-11-30:** rate-page template: render the rate card
    above the intro, add one estimated "through Payoneer, about X per dollar on a 1,000 dollar client payment"
    line from the same `calculate()` row as the table, and shorten each intro's first sentence so it answers
    rather than disclaims. Evidence: "payoneer usd to pkr rate today" 10 impressions at 11.7 and "today payoneer
    dollar rate in pakistan" 5 at 10.2 (GSC, 90 days to 2026-11-01; the page is 6 days old in that window).
    Pakistan results recorded 2026-11-01 (OpenRush `inspect_serp`, in `docs/seo/reports/2026-11-01-videos.md`,
    section E): every top-10 result leads with a rupees-per-dollar figure (Xe, Dollar East, open-market pages,
    r/pakistan, Facebook exchange groups); paidacross is not in the top 19 there. Google's AI Overview quotes a
    Payoneer conversion fee "of up to 3.5%" from Payoneer help article 6118, while the page uses a 1.2% to 4%
    band: the verifier must read that article before the new figure line is drafted. Referring domains of the
    top five still to record (KNOWLEDGE.md tactics 12, 22). Copy through verifier, reviewer, humanizer; layout through REVIEW mode. Both
    rate pages changed copy on 2026-10-30, so merge after the 2026-11-30 read, or **You** decide to merge earlier
    and the read is recorded as a bundle. Optional in the same release: an FAQ "What does Payoneer charge in
    Pakistan?" from Payoneer's own fee page. Effort S to M.
    **Built, reviewed and merged 2026-11-01 (owner said "merge" the same day, so the read is a bundle):**
    verifier (25 claims: 17 verified, 1 incorrect, 7 unverifiable), reviewer (15 copy items, `safe_to_apply`
    true), humanizer twice; article 6118's 3.5% is the Payoneer card fee, not a bank withdrawal. REVIEW: SHIP WITH
    CHANGES, protected regressions 0; both rate-page meta descriptions trimmed in the same release (PKR 159, BDT
    151, deletions only), which also closes the PKR description hold in item 15. Held for **You**, not in this
    release: the H1 and H2 "actually" wording (protected headings; decide soon, or a later heading change lands
    inside this window and resets it), 2.6% versus Payoneer's "up to 2%" explainer (ranking-moving, every Payoneer
    row), and Payoneer `lastVerified` 2026-06-02 printed in both footers.
    Measurement: the 2026-11-30 checkpoint's rate-page line reads a bundle (launch 2026-10-26, copy 2026-10-30,
    this release) and gives only the cannibalization check and a trend. Request indexing for both URLs on merge
    day and log the date per URL. Baseline: PKR rate page 24 impressions at 15.8 and BDT rate page 12 at 10.3 (28
    days to 2026-10-29); Pakistan SERP of 2026-11-01, not in the top 19. Equal windows are impossible because the
    pages are younger than one window, so read a trend. Preliminary read about 4 weeks after recrawl (about
    2026-12-07), decision read at 8 weeks (on or after 2027-01-04): page plus query for "payoneer usd to pkr rate
    today", "today payoneer dollar rate in pakistan" and the BDT rate-page queries, plus OpenRush `inspect_serp`
    in Pakistan and Bangladesh on the same days. Under about 100 impressions per query, direction only (rule 1).
    **2026-11-09 audit: two of the three holds are decided.** Headings: you approved "what you can expect to receive"
    and "is likely to pay", shipped in PR #86 (2026-11-04; its REVIEW verdict is recorded under weekly FAQ #3). The
    week-over-week diff flags the changed H1, H2 and corridor anchors as 4 protected regressions, accepted as reviewed.
    2.6%: kept (item 25). Still open: "Fee figures last checked 2026-06-02" on both rate pages (item 32). The bundle now
    also holds the heading change (both pages) and FAQ #4 (BDT); the decision read stays on or after 2027-01-04.
    **2026-11-12:** the PKR rate page's bundle also holds FAQ #6 and the reworded rate note, so its own dates move to
    2026-12-10 (preliminary) and 2027-01-07 (decision), each at the earliest and counted from its recrawl; the BDT rate
    page did not change and keeps 2026-12-07 and 2027-01-04.
    **2026-11-16 audit:** both rate pages have taken rotation copy since (BDT `updatedDate` 2026-11-10, PKR 2026-11-16).
    Because each rides with its corridor (item 25), its page-level read is a standing bundle. The dates above stay as
    earliest dates, the reads are at page plus query level, and each says whether its window overlaps the November 2026
    core update.
    **2026-12-07 audit:** BDT preliminary date reached but recrawl unlogged, so direction only: 302 at 9.2 (2 clicks);
    "payoneer dollar rate in bangladesh" 7 at 8.4 holds. The decision reads (2027-01-04 BDT, 2027-01-07 PKR) will likely
    overlap the December 2026 core update (preannounced 2026-11-24) and must say so.
    **2026-12-16 (owner exports):** recrawl dates now known: PKR rate page 2026-12-11, BDT rate page 2026-12-06, `-bdt` and
    `-pkr` 2026-12-11. Google, 90 days to 2026-12-14 (Pages export): BDT rate page 4 clicks, 552 impressions, position 8.69;
    PKR rate page 2 clicks, 524 impressions, position 17.49; `/` 2 clicks, 1,110 at 34.65. Site total 18 clicks, 4,384
    impressions over 90 days. **Search Generative AI report, first read (90 days):** 5 clicks and 848 impressions in
    Google's AI features, 19.3% of all impressions and 27.8% of all clicks; by page, the BDT rate page 228 of 552 impressions
    (41%) with 2 clicks, `/receive/usd-to-bdt` 94 of 189 (50%), `/receive/usd-to-idr` 86 of 250 (34%), the PKR rate page 100
    of 524 (19%) with 1 click, `/receive/usd-to-cop` 21 of 92 with 1 click, `/receive/usd-to-gel` 15 of 71 with 1 click, and
    `/` only 32 of 1,110 (3%); by country Bangladesh 308 (2 clicks), Pakistan 122, United States 88, Indonesia 62; mobile 314
    impressions and 4 clicks, desktop 514 and 1. So AI features are a real share of our visibility on the Bangladesh and
    Indonesia pages, and 5 of the 18 Google clicks came from them. Direction only (rule 1).
    **2026-12-14 audit:** PKR preliminary date reached, recrawl unlogged, direction only: 330 at 15.3 (1 click); "payoneer
    usd to pkr rate today" 16 at 16.9 and "today payoneer dollar rate in pakistan" 12 at 17.2 (90 days), flat since 12-07.
    FAQ #3 phrasings now show on the PKR rate page ("payoneer charges in pakistan" 12 at 44.5, "payoneer withdrawal fee in
    pakistan" 8 at 30.0, four more at 5 each); still no "payoneer 3%" query for FAQ #6. Both decision reads also overlap
    the December 2026 spam update (2026-12-08 to 12-09).
    **2026-12-21 audit:** PKR rate page 330 at 13.2 (1 click), BDT rate page 299 at 7.8 (3), 28 days to 2026-12-21. Guards, 90
    days: "payoneer usd to pkr rate today" 16 at 16.9 (flat), "today payoneer dollar rate in pakistan" 13 at 19.5 (17.2),
    "payoneer dollar rate in bangladesh" 7 at 8.4 (holds). The decision reads (2027-01-04 BDT, 2027-01-07 PKR) hold the whole
    December 2026 core update (2026-12-02 to 12-18) and will probably hold the January 2027 core update: page plus query,
    direction only. Search Console's data anomalies page (https://support.google.com/webmasters/answer/6211453) records
    under-logged generative AI impressions on 2026-11-09 to 11-11, so the 90-day AI-features read above slightly undercounts.
    **2026-12-28 audit:** PKR rate page 251 at 14.0 (1 click), BDT rate page 240 at 7.9 (2), 28 days to 2026-12-28. The three guard
    queries gained no impressions in the week (16 at 16.9, 13 at 19.5, 7 at 8.4, 90 days). Both pages took rotation copy (BDT
    2026-12-22, PKR 2026-12-28).
23. [ ] **On hold (owner, 2026-11-18). You:** first voice-memo interview (item 6), question "How do freelancers receive
    payments from clients in several countries?" (GSC: 38 impressions at 43.8 and 32 at 46.9 for its two
    phrasings; the pillar read is already a bundle). Claude sends up to 10 questions one at a time. Second
    interview only if you have first-hand Pakistan experience: receiving USD from a US client into a Pakistani
    bank account (Bing AI grounding queries 57 and 29). Effort S.
24. [x] **Claude:** add title, metaDescription, FAQ JSON-LD text and image alt text to the claims
    `corridor-verifier` extracts (Google's generative AI guide, updated 2026-10-01: the manual review "also applies
    to metadata like title elements, meta description elements, structured data"). No page change. Effort S.
    Done 2026-11-01 in `.claude/agents/corridor-verifier.md` and as a rotation rule in AGENTS.md (the running
    rotation host loaded the old definition at start, and its prompt can be edited only from inside it, so the
    AGENTS.md rule is what reaches it, once on main). First used the same day on the rate-page change (item 22),
    where it caught two meta descriptions that overclaimed.
25. [x] **You decide, Claude proposes:** bring the two rate pages' intro, rate note, FAQs and meta descriptions
    into the verification rotation (AGENTS.md says they are "verified by nobody"). Effort M.
    **Approved and done 2026-11-04:** a rate page now rides with its corridor (AGENTS.md, "Rate pages ride with
    their corridor"): the PKR rate page is verified on the Pakistan day (Monday), the BDT one on the Bangladesh day
    (Tuesday), by the same verifier and reviewer, with its own `updatedDate`. `corridor-verifier.md` says the same.
    It reaches the scheduled host once merged to main, because the host reads AGENTS.md from main on every run.
    **Owner decision 2026-11-04: Payoneer withdrawals stay at 2.6%** (the midpoint of the 1 January 2026 fee
    schedule's 1.2% to 4%), not the "up to 2%" in Payoneer's explainer. Computed consequence of the 2% option,
    for the record: 21 corridor and amount combinations would have reordered across 11 corridors and Mexico would
    have lost its badge at 250 to 300 USD. Reader-facing "only as 1.2% to 4%" claims are scoped to the fee schedule
    instead (2026-11-04 wording pass).
26. [x] **You:** confirm whether the Google Analytics property behind OpenRush `get_website_analytics` receives
    any data; the site code has no GA tag (checked 2026-11-01). Nothing to install either way. Effort S.
    Answered by Claude 2026-11-01: OpenRush returns `binding_required` (no GA property is bound to the site), and
    the code has no tag, so GA receives nothing. PostHog is the only analytics source; the tools table in
    KNOWLEDGE.md should read "Not connected" for GA. PostHog, 30 days to 2026-11-01: 212 pageviews, of which 148
    are from Georgia (the owner's own visits; 0 from search); outside Georgia about 45 visitors, 20 search visits
    (Google 18, Bing 1, Yahoo 1), mostly to the pillar and `/receive/usd-to-bdt`; first search visit to a rate page
    on 2026-10-29 (`/rates/payoneer-usd-to-bdt`, Google, Bangladesh). `calc_run`: 9 events, all from Georgia, so
    no real calculator use is recorded yet; read it again at the 2026-11-30 checkpoint. Two 404s from real
    visitors: `/th` (Thailand, direct) and `/receive-usd-to-bdt` (Bangladesh, direct, a dash instead of a slash),
    one visit each; not worth a redirect at this volume, recheck at the checkpoint.
27. [x] **You, by 2026-11-05:** open Search Console, Indexing, Pages, and note here the indexed count and each
    "Why pages aren't indexed" reason with its count, naming any corridor or rate page listed. Do not re-request
    indexing for "Crawled - currently not indexed" pages (Google: "no need to resubmit this URL for crawling");
    Claude treats any listed corridor as a content question for the pipeline. Effort S.
    **Read 2026-11-04 (owner screenshot plus the "Valid" export; Google's data dated 2026-10-23):** 15 known
    pages, **11 indexed**, 4 not indexed for 2 reasons (reasons not yet read). Indexed, with last crawl: `/how-we-make-money`
    (2026-10-21), `/` (2026-10-09), the pillar and seven corridors PHP, PKR, BDT, EUR-PT, GEL, IDR, THB (all
    2026-09-02), NGN (2026-07-23). **Not in the indexed list, 14 of the 25 sitemap URLs:** nine corridors (INR, MXN,
    BRL, UZS, COP, ZAR, ARS, PLN, UAH), both rate pages, the cost index, `/about/author` and
    `/pay-freelancers-internationally`; Google knew only 15 URLs on 2026-10-23, so about 10 of these were not yet
    discovered at all. Consequences: (a) the PR #72 corridors had not been recrawled since 2026-09-02, so the
    2026-10-29 title changes were not yet seen on 2026-10-23 and each page's clock starts at its next recrawl, as
    planned; (b) the nine zero-impression corridors have zero impressions because they are not indexed, not because
    they rank badly, so title work on them waits until they are indexed. Still to do (**You**): open the "Not
    indexed" card and note the two reasons and their URLs; open Indexing, Sitemaps and note the sitemap's last read
    date and "discovered pages" count; request indexing for the 14 (about 10 a day within the quota), starting with
    INR, BRL, MXN, both rate pages and the cost index. Bing has all 25 (API, 2026-11-01, plus 8 changed pages
    2026-11-04).
    **Closed 2026-11-09.** Owner requested indexing for the 14; Sitemaps shows the sitemap submitted 2026-11-03, last
    read 2026-11-09, 25 discovered. Page indexing now lists only `/about/author` as "Crawled - currently not indexed"
    and still shows the 11 older pages. That report lags: Search Console Performance (OpenRush, page view, 28 days to
    2026-11-08) shows impressions for **24 of the 25 sitemap URLs**, which needs them indexed, including all nine
    "missing" corridors, both rate pages and the cost index. Site totals 853 impressions against 321 in the previous
    28 days; `/rates/payoneer-usd-to-bdt` 149 at 7.4 and `/rates/payoneer-usd-to-pkr` 131 at 23.6 in their first
    two weeks. The one URL with no impressions is `/pay-freelancers-internationally` (**You**: URL Inspection on it
    once). `/about/author`: leave it; Google says not every URL will be indexed and resubmitting does not help
    (KNOWLEDGE.md tactic 37). Every page checked 2026-11-09 answers 200 with a self canonical, no noindex, and
    robots.txt allows all. Next indexing look: the 2026-11-30 checkpoint, from Performance, not Page indexing.
30. [x] **Claude:** re-check the Bangladesh 2.5% incentive FAQ against the LDC graduation. **Closed 2026-11-12 as
    superseded, not done:** the date it waited for no longer applies. The live incentive FAQ on `/receive/usd-to-bdt`
    already says the UN General Assembly extended Bangladesh's preparatory period on 2026-10-29 and that the UN LDC
    portal gives graduation as 24 November 2029, so a check on 2026-11-25 would test nothing. The FAQ stays in the
    Tuesday rotation like every BDT claim. Two follow-ups belong to the rotation, not to this item: (a)
    `/rates/payoneer-usd-to-bdt` says only that the incentives are expected to be phased out "around the country's
    graduation", with no date; carry the 2029 date there on a Bangladesh day if the reviewer confirms it; (b) the same
    FAQ says Bangladesh Bank confirmed 2.5% for the year from 1 July 2026, so the next real check is the rate for the
    year from 1 July 2027.
31. [x] **Claude, before the 2026-11-30 checkpoint:** point the host's PostHog MCP at the paidacross.com project. On
    2026-11-09 the active project held no paidacross.com events in the 28 days to 2026-11-09, although the 2026-11-01
    read found paidacross.com pageviews inside that window, so the connector is on another project rather than the site
    being at zero. List the projects, select the one with `$host = 'paidacross.com'`, re-run audit step 7b with its
    denominator and the `calc_run` count, and record the newest paidacross.com event: if it is before 2026-11-02,
    tracking broke and the code needs a look. The checkpoint's `calc_run` read depends on this. Effort S.
    **2026-11-16 audit: not done.** The PostHog connector dropped during the scheduled run, so step 7b is unmeasured for a
    second week. Do it in an interactive session before 2026-11-30, and in the same sitting confirm the first production
    `affiliate_click` with `placement` (RELEASES.md, PR #93).
    **Closed 2026-11-20 (interactive session):** PostHog's default project (id 430719, the only project) does receive
    paidacross.com: 361 events in the 30 days to 2026-11-20, newest 2026-11-20 08:43 UTC, so tracking works; the audits
    saw nothing because the scheduled host has no PostHog connector. Baseline excluding the owner's country (GE): 70
    people and 109 pageviews; Google 27 people, Bing 3; `calc_run` 2 (2 people, last 2026-11-11); `affiliate_click` 0
    (the 3 recorded are the owner's, 2026-10-29, so the first production click with `placement` is still to come).
    **Read 2026-12-22 (interactive, PostHog project 430719), 28 days to 2026-12-22:** `$pageview` 193 from 165 people;
    `calc_run` 12 runs from 7 people (28 since 2026-10-30, last 2026-12-19); `affiliate_click` 0 (44 all time, last 2026-10-29,
    so no click with `placement` has arrived since PR #93 shipped on 2026-11-12; at this traffic that is not proof the tracking
    is broken, but it is unproven). Referrers excluding the owner's country (GE, 2 pageviews): direct 120, www.google.com 59
    pageviews from 56 people, www.youtube.com 4, chatgpt.com 1 (the only AI referral; none from perplexity, copilot, gemini or
    claude). By country the US shows 83 pageviews from 82 people, mostly one page each, and CN 22: both look like bots rather
    than readers, so treat the people count as an upper bound. Top pages: `/` 32, `/receive/usd-to-bdt` 24, `-brl` 15,
    `-thb` 12, the BDT rate page 11, `-ngn` 11, the pillar 10. Against the quarter targets: calculator runs 12 of 40, AI
    referrals 1 of 5. To close the click question, click one provider button on a rate page yourself and re-run the query.
32. [ ] **You decide, Claude proposes:** both rate pages print "Fee figures last checked 2026-06-02" (Payoneer
    `lastVerified`) on pages answering "rate today", which held 280 of 848 impressions in the 28 days to 2026-11-09.
    AGENTS.md allows the bump only when every Payoneer row has been re-read. Options: (a) after one full rotation week
    in which each corridor's Payoneer row was re-read, bump `lastVerified` to the earliest of those dates; (b) a code
    change that prints the rate page's own verification date, through REVIEW mode. Effort S to decide, M to do.
    **2026-11-16 audit:** Payoneer `lastVerified` is still 2026-06-02. A full rotation week has passed since this item
    opened (2026-11-10 to 2026-11-16). Claude reads that week's verifier briefs to confirm whether each corridor's Payoneer
    row was re-read; if so, option (a) is ready for your decision with a proposed date.
    **2026-12-07 audit:** the live footer now reads "Payoneer figures for every country we cover were last re-read in full
    2026-06-02. Page updated 2026-11-24" (BDT), so the page date is shown separately. Payoneer `lastVerified` is still
    2026-06-02, and the per-corridor evidence table planned for 2026-11-27 is not on disk. Claude builds it; you decide (a).
    **2026-12-14 audit:** unchanged (`data/providers.ts` Payoneer `lastVerified` 2026-06-02; no evidence table on disk).
    **2026-12-21 audit:** unchanged.
    **2026-12-28 audit:** unchanged (Payoneer `lastVerified` 2026-06-02).
33. [x] **Claude:** records and tooling (done 2026-11-13: RELEASES.md rows #84 to #93 and "Current production" set to `02d79ad`; `diff.mjs` now reports "linkTextChanged" for a surviving href and, because its side-file path was wrong for `latest.json` and `seo.slim.json`, now finds the saved sitemap; SKILL.md step 10 saves `sitemap.xml` too. The first weekly run after this needs `cp` of the current sitemap once to seed it). (a) RELEASES.md: rows for the live changes of 2026-11-05 (`usd-to-uzs`),
    2026-11-08 (`usd-to-zar`), 2026-11-09 (weekly FAQ #4) and 2026-11-12 (FAQs #5 and #6, three answer corrections,
    `affiliate_click` on the rate-page, pillar and sender-page provider links), and "Current production" set to `main`. (b)
    `scripts/seo/diff.mjs`: when a link's href survives with new text, report "link text changed" instead of a protected
    removal. (c) seo-audit SKILL.md step 10: also copy `$RUN/sitemap.xml` to `docs/seo/snapshots/`, so the weekly diff
    stops printing "sitemap URLs identical: null". Effort S.
    **2026-11-16 audit:** the commit (`a66b172`, 2026-11-13) never reached `main`; it is cherry-picked into the
    2026-11-16 audit branch and lands when that PR merges. The sitemap fix works ("sitemap URLs identical: true").
34. [ ] **Claude:** records and tooling, second pass. (a) RELEASES.md rows for #94 to #97 from `git log origin/main`, and
    "Current production" set to `97212b9` or later. (b) `scripts/seo/diff.mjs`: when a heading's anchor id survives with
    new text, report "heading text changed" instead of a protected "headings removed" (the 2026-11-16 diff flagged the
    `-mxn` GrabrFi and `-ars` Payoneer H2s, both intended rewrites on surviving anchors). (c) seo-audit SKILL.md step 10:
    also copy `$RUN/robots.txt` to `docs/seo/snapshots/`; without it the diff prints "robots.txt identical: false" for an
    unchanged file. Effort S.
    **2026-12-07 audit: overdue.** (a) now covers #94 to #115 and "Current production" `ae1ce6d`; the diff again flagged an
    intended H2 rewrite on a surviving anchor (`-mxn` Higlobe) and printed "robots.txt identical: false" for an unchanged file.
    **2026-12-14 audit: still overdue.** (a) now covers #94 to #123. (b) recurred: the `-mxn` Wise H2 rewrite on the surviving
    `#provider-wise` anchor counted as a protected removal. (c) recurred.
    **2026-12-21 audit: still overdue.** (a) "Current production" still names `02d79ad` (PR #93) while `main` is `e6d6efc`
    after rotation PRs #126 to #130. (c) recurred.
    **Done 2026-12-22, pending merge:** (a) RELEASES.md now has a row for every merge from #94 to #131 and "Current production" is
    `36e3b3f` with rollback point `e6d6efc` (PR #130, the last release that changed what readers see). (b) `diff.mjs` reports
    "headingTextChanged" when the page lost no anchor id and a same-level heading was added; tested on a synthetic rewrite
    (0 protected regressions) and a synthetic deletion (still protected). Snapshots do not tie a heading to its id, so the
    pairing is by level, not by identity: a reader should still skim the list. (c) SKILL.md step 10 saves `robots.txt` and
    `docs/seo/snapshots/robots.txt` is seeded from production; the review diff then printed "robots.txt identical: true".
    **2026-12-28 audit:** (b) and (c) confirmed on the weekly diff: two in-place H2 rewrites (`-cop` Wise, `-ars` Wallbit) reported
    as "headingTextChanged", 0 protected regressions, robots.txt identical. Before the merge, (a) needs rows for #132 to #138 and
    "Current production" set to `69edad0`.
36. [ ] **You decide (raised 2026-11-20 by the rate-page reviewer):** ExchangeRate-API's free-tier terms. When the site
    falls back to open.er-api.com (only when FastForex fails), its pages print "from open.er-api.com" without the required
    link text "Rates By Exchange Rate API" (https://www.exchangerate-api.com/docs/free), and `/api/rates` re-serves that
    data while its Terms (https://www.exchangerate-api.com/terms) forbid redistribution and programmatic access. Options:
    (a) Claude adds the attribution link whenever the fallback is used and `/api/rates` stops serving fallback data (the
    browser calculator would then show "rates unavailable" in a FastForex outage); (b) you ask ExchangeRate-API in
    writing. Recommended: (a), through REVIEW. Effort S.
37. [ ] **Claude, through REVIEW:** `app/sitemap.ts` gives `/`, the pillar, `/how-we-make-money` and `/about/author`
    `lastModified: now`, so their lastmod is the build time (2026-11-16T09:23:02.733Z, then 2026-11-30T09:23:59.405Z on all
    four) whether or not they changed. Google uses lastmod only when it is "consistently and verifiably accurate" and says
    "Avoid changing a page's date unless the content has substantially changed"
    (https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality). Use real content dates. Know it
    worked when two consecutive sitemaps keep an unchanged page's lastmod. Effort S.
    **2026-12-14 audit: evidence.** The 2026-12-14 build re-dated all four from 2026-11-30T09:23:59.405Z to
    2026-12-14T09:29:47.083Z, while the diff reports `/`, `/how-we-make-money` and `/about/author` unchanged. Not started.
    **2026-12-21 audit: third consecutive week.** All four re-dated to 2026-12-21T09:30:42.242Z while the diff reports all four
    unchanged. The January 2027 core update (preannounced 2026-12-16) "focuses on improving how our systems evaluate content,
    including freshness", which raises the value of accurate dates. Not started.
    **Done 2026-12-22 (REVIEW: SHIP WITH CHANGES, applied), pending merge.** `/` and the pillar now take the newest corridor
    `updatedDate` (2026-12-21), `/how-we-make-money` the newer of its printed "Last updated" and the affiliate table's date
    (2026-10-30, from the new `HOW_WE_MAKE_MONEY_UPDATED` constant the page now reads too), `/about/author` a fixed 2026-11-18.
    The analyst caught that my first version used the affiliate table's 2026-06-17, which the page does not print as its own
    date. Build and 60 tests pass; the local sitemap carries those dates; the SEO diff against the 2026-12-21 production
    snapshot shows 0 protected regressions and robots.txt identical. Know it worked when the 2026-12-28 and 2027-01-04
    sitemaps keep the lastmod of every page that did not change. Two caveats from the verdict: the corridor-date proxy
    re-dates `/` and the pillar on a prose-only corridor bump even though their tables did not change, and `/about/author`
    depends on someone editing its date by hand. Follow-up filed as item 40.
    **2026-12-28 audit: not live, fourth week of build-time dates** (2026-12-28T09:22:08.405Z on all four). The check above moves to
    the first two weekly sitemaps after the merge. Rerun the build, tests and SEO diff before merging, because `main` took PRs #132
    to #138 after the REVIEW.
35. [ ] **You decide, Claude proposes:** the rotation's metadata and heading changes through the SEO diff. In the week to
    2026-11-16 it changed 7 meta descriptions and 2 H2s with no REVIEW verdict recorded, which AGENTS.md requires for
    "metadata, titles, descriptions, headings". Proposal: the rotation's stage 3 snapshots its local build, runs
    `scripts/seo/diff.mjs` against production and pastes the summary into its PR; the analyst's REVIEW is needed only when
    the exit code is 1 or a title changes. It records, it does not block a reviewer-approved correction. Changing the
    rotation prompt is done from inside the host or through AGENTS.md. Effort S to M.
    **2026-12-07 audit:** between 2026-11-16 and 2026-12-07, 10 corridor and homepage descriptions and 1 H2 changed with no
    REVIEW verdict on record (most removed "Live", following AGENTS.md of 2026-11-18). Still yours to decide.
    **2026-12-14 audit:** in the week to 2026-12-14 the rotation changed 1 protected H2 (`-mxn` Wise, accurate, anchor kept)
    and no corridor title or description, with no REVIEW verdict on record.
    **2026-12-21 audit:** one corridor description changed (`/receive/usd-to-idr`, "Revolut does not take them" to "Revolut
    shows no sign of taking them", 156 characters, a hedge matching the changed FAQ answer) and no protected item, with no
    REVIEW verdict on record.
    **2026-12-28 audit:** two H2s reworded on surviving anchors (`-cop` Wise, `-ars` Wallbit), no corridor title or description,
    and no REVIEW verdict seen by the audit.
38. [ ] **You decide, Claude prepares:** the rotation items held between 2026-12-09 and 2026-12-12 on `/receive/usd-to-brl`,
    `/receive/usd-to-uzs` and `/receive/usd-to-eur-portugal` (no copy change since 2026-11-25, 11-27 and 11-28). Claude
    lists each held item from the rotation PRs (#118 to #123) with the reviewer's reason and the ranking consequence computed
    by `tests/snapshot-quotes.ts`, as for PR #90, and confirms whether `-uah` (no change since 2026-11-25) passed clean or
    was held. Applied items get the humanizer and an `updatedDate` bump. Effort S to M.
    **2026-12-21 audit: overdue; Brazil is the one still frozen.** `-uah` (2026-12-16), `-uzs` (2026-12-17) and
    `-eur-portugal` (2026-12-19) took rotation copy; whether the 2026-12-09 to 12-12 held items were among it is not on record,
    and they are reported unresolved. `/receive/usd-to-brl` has had no copy change since 2026-11-25 (26 days). Brazil's
    year-in-title change waits for this item. Also check whether `/rates/payoneer-usd-to-pkr` restates the Payoneer to PKR bank
    timing answer the PKR corridor changed on 2026-12-21 (rate page `lastmod` still 2026-11-23).
    **Brief 2026-12-22 (Claude prepared; the decisions are yours).**
    - **PKR rate page: no carry-over needed.** The 2026-12-21 PKR change replaced the unsourced "SWIFT wire 3 to 7 business days"
      with Chase's 1 to 5 business days (a general figure). `/rates/payoneer-usd-to-pkr` does not state wire timing, so nothing
      restates it, and its `updatedDate` correctly stays 2026-11-23.
    - **`-ngn` and `-uah` passed clean.** Nigeria (PR #125, 2026-12-16): 0 items across 64 claims. Ukraine: corrected and
      shipped the same day (`updatedDate` 2026-12-16). Neither is held.
    - **Brazil is held and nothing has shipped since 2026-11-25** (held 12-09 in #118 and again 12-16 in #125). The reviewer's
      three owner items: (1) Higlobe's pricing page now says 30 bps for Brazil where the row models 20 (copy and `fxMarkupBps`
      must move in one commit). The reviewer computed the ranked order at $200, $500, $1,000, $2,000 and $5,000 before and after:
      order and badge do not change, Higlobe lands about 0.1% of the amount lower (about $1 per $1,000) and its lead over Wise
      shrinks from 0.3 to 0.2 points. It is still ranking-moving by this file's definition because it edits the badge row.
      (2) Payoneer's pricing pages block us, so its Brazil rows stay unconfirmed. (3) Wise Brazil's 0.5% cannot be confirmed
      above $200 on the public send page. The reviewer says seven copy-only fixes could ship alone once released: Wise ACH
      timing, Pix (now sourced to Resolution BCB 1), the Wise 250 BRL fee, Remessa Online's 0.60%, the intro IOF clause, Husky
      timing and the Payoneer annual-fee first-year grace. **Recommendation: approve the 30 bps row and the seven fixes
      together.** The cost is the freeze: 27 days without a Brazil correction and "2027" in its title waiting on it.
    - **Uzbekistan** (held 12-10, corridor later took copy on 12-17, `updatedDate` 2026-12-17). Still not live, checked by search:
      the reviewed meta description ("Residents cannot hold a Wise balance and the transfer apps bar business use", 160
      characters, needs REVIEW). Open owner item: marking Payoneer UZ/UZS `availability: 'unverified'` leaves the bank wire the
      only ranked row at every amount (Payoneer is first today at $200, $500 and $1,000, crossover about $1,108); no badge
      either way because every row is an estimate. Recommendation: mark it unverified, since no Payoneer page names Uzbekistan
      and our own copy already says eligibility is unconfirmed.
    - **Portugal** (held 12-12 in #121, owner items again 12-19 in #128). The two reads disagree: on 12 December Wise's US page
      priced 1,000, 2,000 and 5,000 (3.41, 6.30, 14.98 from a balance, a fit of 0.52 + 0.2892%), and on 19 December the page
      showed only 3.40 at 1,000. The current row is a pure 0.342%, which overcharges 0.54 at 2,000 and 2.12 at 5,000 against the
      12 December figures. Wise stays first with the badge at every amount under either model, so this changes the amounts, not
      the order. Per this file's own rule a second public amount is needed before a fee split ships, so the rule says wait
      for a re-read that shows the page pricing other amounts again. Recommendation: leave the row, and date the 3.42 reading.
    - **Not resolved by any later pass, owner items for the rest of the week's corridors** (each is "no change made", with its
      order consequence in the PR): India Wise INR row and Payoneer 1.00 USD minimum (#127); Thailand and South Africa bank
      wire fixed fee and Wise ZAR row (#122, #129); Indonesia PayPal 350 vs 300 bps and Western Union `maxAmount` and
      `personalRemittancePricing` (#123, #130); Argentina Higlobe 0 bps and Payoneer 2% rows (#123, #130); Payoneer's pricing
      pages blocked on every corridor. Dated year-end items: Georgia deposit-insurance limit and Standard Bank's 2027 guide
      (re-read after New Year), Colombia 2027 UVT, Ukraine PayPal schedule ending 2026-12-31.
    **2026-12-28 audit: Brazil partly resolved, and one live fee is wrong.** `/receive/usd-to-brl` is dated 2026-12-23 and its copy
    now matches the seven copy-only fixes. The Higlobe row did not move: `data/providers.ts` still has `fxMarkupBps: 20` and the page
    says Higlobe's pricing page gives "0.2% for Brazil". Read 2026-12-28, https://higlobe.com/pricing says "30 bps (0.30%)" and
    https://higlobe.com/pt-br/pricing says "0.3%". **You: approve the 30 bps row** (ranking-moving by definition, but the order and
    the badge do not change: Higlobe costs 3 USD instead of 2 on 1,000 and 15 instead of 10 on 5,000, and Wise is modelled at 0.5%).
    Row and copy move in one commit through the pipeline, including the cheapest-route FAQ, the "total cost of 0.2% with no IOF"
    claim (re-read its source) and the 5,000 USD PayPal gap (about 474 becomes about 469). The Uzbekistan description and Payoneer
    flag and the Portugal Wise row are unchanged in the files. For the Philippines day: the same Portuguese page lists a 0.6% spread
    for PHP, below our 0.65% Wise estimate, so check it before any row is proposed (it would be ranking-moving).
40. [ ] **Claude, through the pipeline:** `dateModified` in JSON-LD disagrees with the sitemap on two pages, found by the item 37
    review. The pillar's schema says 2026-11-09 (`app/receive-international-payments/page.tsx` line 51) while its sitemap
    date is now 2026-12-21, and `/pay-freelancers-internationally` has sitemap 2026-10-26 against schema 2026-10-29. Both are
    claims to readers and engines, so they should match what changed. Decide a rule (the pillar's schema follows the newest
    corridor `updatedDate`, as its sitemap now does), then ship it with a REVIEW verdict. Also from that review: if item 35
    ships and the rotation calls REVIEW only when the diff exits 1 or a title changes, make `headingTextChanged` a trigger
    too, because the diff no longer exits 1 for an in-place heading rewrite. Effort S.
    **2026-12-29: Higlobe shipped (owner approved).** Row and copy now 0.3% (verifier, reviewer `safe_to_apply: true` 10 approve,
    4 amend, 1 added, REVIEW: SHIP WITH CHANGES, resolved). Order and badge unchanged; only the 17 US to Brazil quotes moved.
    The cheapest-route FAQ and the PayPal gap (469) follow, and the copy says Higlobe's withdrawals page still showed 0.2%
    (recheck on the next Brazil day). The Brazil "2027" title no longer waits on this. The Uzbekistan and Portugal holds stay open.
39. [ ] **You, S, in the item 21 sitting:** rule out a crawl block from the Vercel Firewall. Evidence: on 2026-12-16 curl got a
    Vercel Security Checkpoint (403) on pages and `/robots.txt`, and `/sitemap.xml` returned 403 once on 2026-12-21; the
    Firewall showed Bot Protection Inactive, Custom Rules 0, System Mitigations Active, DDoS Mitigation 1.8k and a challenged
    spike near 1k. Vercel says Bot Protection and Attack Mode let verified bots such as Googlebot through
    (https://vercel.com/docs/bot-management); it does not say the same of automatic DDoS mitigations. Google warns that a
    challenge makes a site look "deliberately restricted or broken" to its crawlers
    (https://developers.google.com/search/blog/2026/11/crawling-cdn); a 403 on robots.txt alone does not block, because
    "Google's crawlers treat all 4xx errors, except 429, as if a valid robots.txt file didn't exist"
    (https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt). Check: Search Console, Settings, Crawl
    stats, "By response", any 403 since 2026-12-14; Vercel Firewall, Traffic, verified bots `googlebot` and `bingbot`, any
    Challenged or Denied. If either shows a block, Claude proposes a WAF custom rule with the bypass action for verified search
    crawlers and you publish it. Know it worked when Crawl stats shows no 403 for a week.
    **2026-12-28 audit: not logged, priority raised.** Impressions stayed at 54 a day in 2026-12-19 to 12-26, after the core update
    completed, against 114 a day in 2026-12-01 to 12-14. Our own crawl got 200 on all 25 pages on 2026-12-28, which does not show
    what Googlebot gets. The 2027-01-04 audit also reads Search Console by page for 12-19 to 12-31 against 12-01 to 12-13.
2. [x] **You:** apply to the Payoneer affiliate programme (application sent 2026-10-30; awaiting reply). Both rate pages and 7 corridors earn nothing,
   and the rate pages are now linked from every page.
3. [x] **You:** decided 2026-10-30: leave it as is (no minimum modelled). The Georgia question from PR #70: under about $300 the dollar table ranks
   Payoneer first on a model without its possible $15 or $20 minimum fee. Options: leave it (current),
   or model a minimum and let Wise rank first at small amounts.
4. [x] **You:** decided 2026-10-30: leave as is ("warning only" stays live). The Payoneer minimum fee elsewhere: "warning only" (recommended, live) or
   "model it" (now possible with fee components, but ranking-moving).
5. [x] **Claude:** add a calculator usage event in PostHog (`calc_run`, with corridor and amount band).
   **Go-ahead given 2026-10-30; built** (`lib/analytics.ts`, one event per Compare press, amount as a band,
   corridor in the same format as `affiliate_click`). **Shipped in PR #76 (77674a1, 2026-10-30).** Left to
   do: confirm the first real events in PostHog (it sends nothing from an automated browser, so it could
   not be watched in testing). **Confirmed 2026-10-30:** four real `calc_run` events arrived with every
   property (USD to PKR and USD to NGN, amount bands correct).
   Only `$pageview` and `affiliate_click` exist, so there is no way to see whether people use the tool.
   Needs your go-ahead, since it changes analytics.
13. [x] **Claude:** remove the en dash between 3 and 8 in "lose 3 to 8% of every international invoice" on
    `/about/author` (AGENTS.md no-dash rule; found by the 2026-10-29 audit). Humanizer pass, no claim change.
    **Done 2026-10-30** (same PR as item 15).
14. [x] **You:** decided 2026-10-30: ship the weeks 2 to 3 copy when it is ready, including on Bangladesh,
    Nigeria, the Philippines and Indonesia. The PR #72 read for those four becomes a bundle (titles plus new
    copy), recorded as such; Portugal, Thailand and Georgia keep a clean read as long as no copy lands on them.
    **Applied 2026-10-30:** reviewer-approved fact-check batch on Bangladesh, Nigeria and the Philippines (and
    Pakistan, outside PR #72 but inside the PR #70/#71 window): 5 new FAQs, corrected Payoneer timing and
    annual-fee threshold, PH Payoneer cost now 3.6% on our model. Reads for all four are bundles. Five FAQs in
    one release is a deliberate exception to the one-a-week cadence (KNOWLEDGE.md rule 8); the Pakistan USD
    salary FAQ is still open. Owner: request indexing for the four URLs after deploy and note the date per URL.
    Questions came from Trustpilot complaint themes (item 11): PK annual fee, BD document rejection, NG
    withdrawal not arrived, PH Payoneer IDs, PH Wise to GCash.
    **2026-11-04 audit:** Thailand's read is now a bundle too: the rotation's PR #80 (2026-11-01) changed THB FAQ
    copy. Portugal and Georgia remain clean (only the template footer link changed).
19. [x] **Claude:** (done 2026-10-30, reviewer-approved; BDT rate page scoped the same way) align the rest of `/rates/payoneer-usd-to-pkr` (intro line "1% on an incoming commercial
    payment", FAQ 1 "1% to receive a commercial payment", cheapest-route FAQ "Its 1% receive fee") with the
    corridor wording "1% (minimum 1 USD) on a client payment into a USD receiving account; marketplace payouts
    vary", through verifier and reviewer. Its Upwork and Fiverr FAQ was corrected 2026-10-30. Effort S.
20. [x] **You:** decided 2026-10-30: model it on both (applied the same day). Payoneer's 1 USD minimum on the 1% receiving fee for Nigeria and the Philippines. Modelled on
    Pakistan and Bangladesh on 2026-10-30 (no order change). On PH it moves PayPal above Payoneer below about
    $13.30; on NG it moves Cleva above Payoneer below about $28, and below about $7 Raenest takes the top spot
    and the best value badge.
16. [x] **You:** Manual actions report checked 2026-10-30: no issues. Disavow file received 2026-10-30 and committed as `docs/seo/disavow.txt` (26 domains,
    prepared 2026-10-26). Of the 29 referring domains on 2026-10-30, only seopxl-ranking-boost-lab.shop (first
    seen 2026-10-28) is not in it; adding it is optional (measurement rule 6). Original item: send Claude the current disavow file so it can be committed as `docs/seo/disavow.txt` (spam
    domain names only). Without it nobody can tell which of the 29 referring domains are already disavowed.
    Also open Search Console's Manual actions report once and note the result here. Effort S.
17. [x] **Claude:** AI-referral baseline from PostHog, read 2026-10-30 ($pageview on paidacross.com, 90 days,
    by referring domain). Three AI referrals: chatgpt.com to `/receive/usd-to-php` (2026-08-23),
    copilot.microsoft.com to `/receive/usd-to-php` (2026-08-25), www.perplexity.ai to `/receive/usd-to-thb`
    (2026-09-17). For scale: $direct 351 pageviews (117 visitors), www.google.com 54 (49). Too few to measure;
    this is the baseline the monthly read (SKILL.md Mode 1, step 7b) compares against. AI apps often send no
    referrer, so the true number is at least three, not three.
18. [x] **You:** confirmed 2026-10-30: default kept. Original item: confirm that we leave Search Console's "Search generative AI control" (documented
    2026-10-21) at its default, so the site stays eligible for AI Overviews and AI Mode. Our visible demand
    is chatbot-style queries. Effort S.

### Weeks 2 to 3 (2026-11-05 to 2026-11-19)

Measurement note (2026-10-29 audit): items 6 and 11 and the weekly FAQ would add copy to Bangladesh,
Nigeria, the Philippines and Indonesia, four of the seven PR #72 pages, inside the PR #72 window, which
breaks KNOWLEDGE.md measurement rule 4. Recommended: record the voice memos now, but hold new body
copy on those four pages until the PR #72 decision read (2026-12-24 at the earliest), and work on
Pakistan, the pillar and the corridors outside PR #72 first. If you would rather ship, record that the
read for those pages is a bundle. **Decided 2026-10-30 (item 14): ship; those pages are read as a bundle.**

15. [x] **Claude:** shorten the titles over 60 characters on the eight zero-impression corridors (MXN, BRL,
    UZS, COP, ZAR, ARS, PLN, UAH) and the ZAR (177) and homepage (164) descriptions. Pakistan's title (63),
    the pillar description (168) and the PKR rate page description (177) wait until after the checkpoint,
    because those pages are inside a measurement window. Humanizer pass.
    **Done 2026-10-30 (REVIEW: SHIP WITH CHANGES, applied):** titles now "Receive USD in {Country}: real
    costs (2026)" (South Africa exactly 60), ZAR description 149, homepage description 157. `updatedDate`
    deliberately NOT bumped: only head metadata changed, the page body did not, and the date feeds the
    visible "Last updated" line, `dateModified` and the sitemap `<lastmod>` (Google uses lastmod only when it
    is "consistently and verifiably" accurate). No further title edits on these 8 before 2026-12-25
    (measurement rule 2). The homepage read for the redesign window is now a bundle with this description
    change (rule 4).

6. [ ] **You + Claude:** expert answers by voice. Claude sends five questions per corridor group (PK and
   BD, NG, PH and ID); you answer each in a 2-minute voice memo; Claude transcribes them (the same
   Supadata pipeline used for these reels) and turns them into a short "from experience" paragraph per
   corridor, through the humanizer and with your approval of every line. This replaces the written
   20-minute interview.
7. [x] **Claude:** backlink gap against Skydo, Statrys and Xflowpay (OpenRush `compare_backlink_gap`), plus
   their top pages by traffic. Output: an outreach list in this repo of places worth a link (fintech
   comparisons, freelancer resource lists, university and community guides), each with how to get
   listed. Directories that exist only to sell links stay off it.
   **Gap run done 2026-10-30** (with exiap.com and monito.com added): 257 gap domains, not usable as an
   outreach list. Its four "earned" rows are the link farms that also link to us, four of five competitor
   lists hit the 1,000-row cap, and the top 60 are mostly scrapers, AI-summary sites, shorteners,
   directories and unrelated or compromised sites. Left to do: pull the linking URLs for ctc.edu.za,
   creditosenusa.com, globalecommerce.org, oppalerts.com, biyapay.com and grokipedia.com and open them by
   hand; build the outreach list from the categories in KNOWLEDGE.md section 3b instead (career offices,
   freelancer communities, regional tech press, journalist requests) as `docs/seo/outreach.md`. Effort M.
   **2026-10-30:** the `outreach-analyst` agent and `outreach` skill now do this weekly (AGENTS.md). First run
   on 2026-10-30; its board is `docs/seo/outreach.md` and its drafts wait for you in `docs/seo/outreach/drafts/`.
   **Closed 2026-10-30:** the six gap rows were opened: oppalerts.com (auto-generated pages, nofollow),
   globalecommerce.org (link farm), grokipedia.com (AI encyclopedia, nobody to pitch) dropped; ctc.edu.za,
   creditosenusa.com and biyapay.com have no link rows in the index after eight lookups. Outreach continues weekly
   by category through the outreach agent. First monthly links read: `docs/seo/links/2026-11.md`.
8. [~] **You:** launch the calculator where builders look, one per week rather than all at once: Show HN
   ("I priced what freelancers in 17 countries lose getting paid", with the data), r/SideProject,
   Product Hunt on a Tuesday to Thursday, Indie Hackers, Uneed. Claude drafts each post; you post from
   your own account and answer comments. **Drafts done 2026-10-30:** `docs/seo/launch-posts.md` (one post
   per channel, with the rules and the numbers to refresh on the day). Posting is yours.
   **Timing researched 2026-11-18** (`docs/seo/launch-posts.md`, "When to post"): Show HN on Sunday 22 November at
   02:00 UTC (06:00 in Tbilisi), backup Sunday 29 November; outreach emails on weekday mornings in the recipient's
   time zone (`docs/seo/outreach.md`): abroadmate.me Thursday 19 or Tuesday 24 November, brands.ng Tuesday 24 or
   Wednesday 25 November. Both drafts re-checked and updated 2026-11-18.
9. [x] **Claude:** check AI-answer citations with OpenRush (`discover_ai_citations`,
   `inspect_ai_visibility`) for questions like "cost to receive USD in the Philippines" and "Payoneer
   dollar rate in Pakistan today". Note which pages are cited and close the gaps on ours.
   **Done 2026-10-30:** Google AI Overviews cite paidacross 0 times (OpenRush, US; Wise 150,409, Monito 4,144);
   the sources AI cites for PK and NG are YouTube first, then providers' own pages, Facebook and Reddit
   (detail in the outreach run directory and `docs/seo/outreach.md`). Bing is the opposite: 251 citations
   (item 12). Gaps are closed by the December videos, community answers and outreach, all already planned.
10. [x] **Claude:** pillar section on receiving from clients in several countries (74 impressions at
    about 45) and on tracking international payments (26 at 55). **Shipped 2026-10-30:** H2s "Receiving payments
    from clients in multiple countries" and "Keeping track of international payments", through verifier and
    reviewer; the pillar read is a bundle with the redesign and PR #70/#71.
11. [x] **Claude:** mine competitor reviews (Trustpilot for Payoneer and Wise, from PK, BD, NG and PH
    users) for real complaints, and turn the best into fact-checked FAQs. **Done 2026-10-30:** about 150
    reviews read; five FAQs shipped in PR #77 after verifier and reviewer, plus four live-page corrections.
12. [x] **Claude:** Bing again: pages indexed (12 on 2026-10-25), sitemap read date, and the chatbot-style
    queries, now that the redesign is live. 2026-10-29 audit: crawl issues none, query stats read (53 rows,
    2026-09-11 to 2026-10-23); indexed count and sitemap read date not pulled yet. **You:** also open AI
    Performance in Bing Webmaster Tools and its Topics Portfolio tab (beta since 2026-10-13), which Bing
    shows only when a site has enough data, and note what is there.
    **2026-10-30 read (Bing API):** 12 pages in the index (2026-10-28), 2 inbound links, no crawl errors except
    one 4xx on 2026-10-25. Sitemap `https://paidacross.com/sitemap.xml` was last crawled by Bing on 2026-06-12
    with 6 URLs (the site now has 24); it was resubmitted 2026-10-29 and Bing has not re-read it yet. A second
    sitemap is registered at `https://www.paidacross.com/sitemap.xml` (last crawled 2026-06-13). Bing traffic
    2026-09-07 to 2026-10-27: 1 click, about 90 impressions. AI Performance has no API in our Bing connector;
    you read it in the dashboard (help: https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c, which
    says very sparse citation activity may not surface at all, and that is not a penalty).
    **AI Performance export, read 2026-10-30 (owner, CSV), 2026-09-07 to 2026-10-27:** 251 citations in Copilot
    and Bing AI answers. By page: `/receive/usd-to-pkr` 143, `/receive/usd-to-php` 99, the pillar 6,
    `/receive/usd-to-bdt` 2, `/receive/usd-to-ngn` 1; the other 13 corridors 0; the rate pages 0 (published 2026-10-26, two days old, so not a finding). Daily
    citations averaged 2.8 to 2026-10-14 and 11.1 from 2026-10-15 (144 in 13 days). Grounding queries: "receive
    USD payments from US clients to Pakistani bank account" 57 (34% share), "receive USD payments from US
    clients to Pakistan bank account" 29 (26%), "cost of receiving international payments philippines business"
    29 (51%). Compare Google AI Overviews (OpenRush, same day): 0 citations. Bing is where the site is already
    cited; this is the baseline for KNOWLEDGE.md measurement rule 7.
    **2026-11-09 audit:** the monthly AI Performance read is due (last 2026-10-30). **You:** export from 2026-10-28 and
    note whether the rate pages are now cited.
    **2026-12-07 audit:** still not done (overdue since 2026-11-09).
    **2026-12-14 audit:** still not done; do it in the item 21 sitting.
    **2026-12-16 (owner exports, `docs/seo/exports/2026-12-16/`):** the Bing exports are in; the Topics Portfolio tab is not.
    Bing search performance, 90 days to 2026-12-14: 5 clicks, 232 impressions; 28 days to 12-14: 1 click, 105 impressions
    (previous 28 days: 3 clicks, 66). Bing AI Performance citations (daily, no per-page split in this export): 54 in the 29
    days to 2026-10-14 (1.9 a day, 15 days with any), **205 in the 19 days 2026-10-15 to 11-02 (10.8 a day, every day)**,
    then **70 in the 42 days 2026-11-03 to 12-14 (1.7 a day, 12 days with any)**, 33 of them in the last 28 days (1.2 a
    day). Peak days 2026-11-12 (22) and 2026-12-01 (21), each on one page. So the Bing AI baseline of 2026-10-30 (11.1 a
    day) has fallen by about 85% since 2026-11-03, with no cited-pages count above 1 since 11-02. Cause unknown: the corridor
    copy, titles and rate-page layout all changed in that period (rule 4), so no single change can be named. Needs the
    per-page split (export by page, or the dashboard's Pages view) at the next sitting: it decides whether `/receive/usd-to-pkr`
    and `/receive/usd-to-php`, which held 242 of the 251 earlier citations, are the ones that stopped. Direction only
    (rule 1; no ranking claim).
    **2026-12-21 audit:** no new export. The existing one already shows Bing search did not drop the site (105 impressions in
    the 28 days to 2026-12-14 against 66 before), so the fall is in AI grounding, not the index. It starts 2026-11-03, a few days
    after PR #77 (2026-10-30) changed copy on `-pkr` and `-php`; that is timing among many changes (rule 4), not a cause.
    **You:** export AI Performance with its Pages and Grounding queries views, 2026-09-16 to today, before the 2027-01-04 audit.

### Ongoing from now

- [ ] **Claude:** a weekly fact-checked FAQ. One real question from Search Console, Bing or People Also
  Ask; read the top three results first and answer what they miss; then verifier, reviewer and
  humanizer. Can be set up as a weekly scheduled task on request. Until the PR #72 decision read
  (2026-12-24 at the earliest), put it on a page outside the seven PR #72 corridors, or record that the
  read for that page is a bundle. First candidate (2026-10-29 audit): a USD salary question on Pakistan,
  from Bing "best way to receive usd salary in pakistan and convert to pkr" (position 2).
  **2026-10-30: #1 shipped**, the USD salary FAQ on `/receive/usd-to-pkr` (researcher, verifier, reviewer; answer
  first). The PK read is a bundle with PR #77.
  **2026-11-01: #2 shipped the same day by owner decision**, a deliberate exception to rule 8 (second FAQ in the week of 2026-10-26, on a different page from #1), "Can I use Wise to receive USD in Bangladesh?" on `/receive/usd-to-bdt` (Bing: several
  Wise-in-Bangladesh queries at positions 1 to 4; verifier, reviewer, humanizer). Note for the rotation and the BD
  incentive FAQ: Bangladesh's LDC graduation is still officially 2026-11-24, which the incentive FAQ hedges as a likely
  phase-out point for the 2.5% freelancer export cash incentive; re-check that FAQ after that date. **Superseded
  2026-11-12:** the live FAQ already gives the extension to 24 November 2029 (item 30, closed).
  **2026-11-04: #3 shipped**, "What does Payoneer charge in Pakistan?" on `/rates/payoneer-usd-to-pkr` (verifier 28
  claims: 24 verified, 3 incorrect, 1 unverifiable; reviewer `safe_to_apply` true; humanizer; REVIEW: SHIP WITH
  CHANGES, applied). The rate-page read is a bundle (item 22). Next FAQ no earlier than 2026-11-09. Same release: the
  "only as 1.2% to 4%" wording scoped to Payoneer's fee schedule on the homepage, pillar, NGN FAQ and the rate-table
  note; `/receive/usd-to-ngn` drops out of the 2026-11-30 preliminary read (its decision read moves to 8 weeks after
  its next recrawl, 2026-12-30 at the earliest). Follow-up for the rotation: the homepage "est." legend may be wrong
  where an estimate is our own assumption rather than a published range (reviewer flag, 2026-11-04).
  **2026-11-09: #4 shipped**, "What is Payoneer's currency conversion fee?" as the second FAQ on
  `/rates/payoneer-usd-to-bdt` (also FAQPage JSON-LD; `updatedDate` 2026-11-09). Evidence: GSC, 28 days to 2026-11-08,
  95 impressions at about position 90 (75 on `/`, 20 on the pillar); the rise sits inside the site-wide indexing jump
  (853 impressions against 321). Top results read first (OpenRush `inspect_serp`, US, 2026-11-09): believe-group,
  Payoneer's checkout calculator, rates.fm ("0.5%, 3.5% with the Mastercard"), Wise, Payoneer's help centre ("a low,
  flat fee of 0.5%"); none separates the balance conversion from the bank withdrawal, which is the gap the answer fills.
  Referring domains of the top five not recorded (tactic 12; optional). Placed on the BDT rate page because it is the
  site's best-placed Payoneer page (149 at 7.4); no other page carries this question. Verifier 14 claims (9 verified,
  3 incorrect, 2 unverifiable), reviewer 1 approve, 3 amend, 1 additional, `safe_to_apply` true, humanizer twice;
  REVIEW: SHIP WITH CHANGES (answer made answer-first, tactic 17, reviewer re-confirmed). Rule 8: first FAQ in the week
  of 2026-11-09; #5 no earlier than 2026-11-16. Measurement: the rate-page read stays a bundle (item 22); preliminary
  about 4 weeks after the next recrawl (2026-12-07 at the earliest), decision at 8 weeks (on or after 2027-01-04). Read
  GSC page plus query for "payoneer currency conversion fee" and its Bangladesh or taka variants: the signal is
  impressions attributing to the rate page rather than `/` and the pillar. Guard: the page's own Bangladesh rate
  queries hold near 7.4. Under about 100 impressions per query, direction only (rule 1). **You:** request indexing for
  the URL on merge day.
  **2026-11-09 audit, candidate for #5 (no earlier than 2026-11-16):** the Bangladesh USD salary question carried from
  the 2026-11-04 audit, on `/receive/usd-to-bdt` (Google "receive salary in usd", 5 impressions at 23.2; Bing "to
  receive usd and sending it back home to bangladesh to a local bank. does it cost too." at 3). Salary versus
  freelance-export treatment is a compliance claim that needs a primary source. Next in line: PayPal USD to PHP
  conversion on `/receive/usd-to-php` (Bing week of 2026-11-06: three PayPal-to-peso questions at 6 to 7); check the
  page's existing FAQs first.
  **2026-11-12: #5 and #6 shipped the same day by owner request**, a second deliberate exception to rule 8 (the week of
  2026-11-09 now holds #4, #5 and #6). #5: "I get a monthly salary in dollars from a company abroad. What is the best
  way to receive it in Bangladesh and convert it to taka?" on `/receive/usd-to-bdt` (the candidate above: Google
  "receive salary in usd" 5 at 23.2; Bing at 3). #6: "Did Payoneer add a 3% withdrawal fee in Pakistan?" on
  `/rates/payoneer-usd-to-pkr` (owner's question, from the May 2025 Pakistani press reports; no Search Console or Bing
  query for it yet, so record the first one that appears). Same release, corrections rather than new FAQs: the PKR FBR
  tax answer (Section 154B creator withholding; "roughly 1%" now "1%"), the BDT ERQ answer's Form-C sentence, and the
  PKR rate page's rate note and "What exchange rate does Payoneer use?" answer (Payoneer's Pakistan article of 30 June
  2026). Researcher, verifier, reviewer (`safe_to_apply` true), humanizer; `updatedDate` 2026-11-12 on all three.
  REVIEW: SHIP, protected regressions 0, titles and descriptions unchanged. Measurement cost: the three page-level reads
  are bundles; page plus query reads stay attributable because each new FAQ targets a different query on a different
  page. `/receive/usd-to-bdt` (a PR #72 page) drops out of the 2026-11-30 preliminary read, as Nigeria did on
  2026-11-04, and its decision read moves to 8 weeks after its first recrawl on or after 2026-11-12 (2027-01-07 at the
  earliest). `/rates/payoneer-usd-to-pkr`: preliminary about 4 weeks after that recrawl (2026-12-10 at the earliest),
  decision on or after 2027-01-07. Read "receive salary in usd" and Bangladesh salary variants on `-bdt`, and any
  "payoneer 3%" or "payoneer withdrawal fee" Pakistan query on the PKR rate page; guard: "payoneer usd to pkr rate
  today" holds near 11.7. Under about 100 impressions per query, direction only (rule 1). #7 no earlier than
  2026-11-23, and not on a PR #72 corridor before the 2026-11-30 read is taken, so the PayPal PHP candidate waits
  until after it. **You:** request indexing for the three URLs on merge day and log the date per URL.
  **2026-11-16 audit, #7:** the reason for keeping it off PR #72 corridors is gone (item 1: no clean PR #72 page is left).
  Candidate: the PayPal USD to pesos question on `/receive/usd-to-php`, on or after 2026-11-23 and after the Status
  Dashboard marks the November 2026 core update complete. Evidence (Bing): three PayPal-to-peso questions at 6 to 7 (week
  of 2026-11-06), and "upwork to gcash/paypal/payoneer exchange rate differences" and "can you receive usd in paypal/wise"
  (week of 2026-11-13). Check the page's existing FAQs first. Baselines: "receive salary in usd" on `-bdt` 4 at 20.3 (#5,
  90 days to 2026-11-16); no "payoneer 3%" query yet (#6).
  **2026-12-07 audit: no FAQ shipped since 2026-11-12** (no new H3 in the three-week diff). The PayPal candidate is largely
  answered by the existing PHP FAQ "How do I withdraw PayPal money to GCash, and what does it cost?"; check it covers
  PayPal's charge on money received from abroad, and if so make #7 "What rate does Payoneer give for USD to PHP?" on
  `/receive/usd-to-php` (GSC "payoneer usd to php" 4 at 53.3; Bing "prevailing usd dollar to php in payoneer", "dollar to
  peso philippines payoneer"). FAQ #4 preliminary (page plus query, 90 days, recrawl unlogged, November core update in the
  window): "payoneer currency conversion fee" is `/` 257 at 54.6 and pillar 32 at 95.3, the BDT rate page at most 4; no
  sign yet of the query moving to the rate page. Decision read on or after 2027-01-04.
  **2026-12-14 audit: #7 is 32 days late.** None of the 10 FAQs on `/receive/usd-to-php` asks for Payoneer's USD to PHP
  rate, so #7 is "What rate does Payoneer give for USD to PHP?" there. New Bing evidence (week of 2026-12-11): "366.50 usd to
  php magkano kaya sa payooner ma rerecieved ?", plus Wise and PayPal USD to peso questions. "payoneer currency conversion
  fee" now 381 at 44.1 on `/` (90 days), so FAQ #4 has not pulled it to the BDT rate page.
  **2026-12-21 audit: #7 is 39 days late** (still none of the 10 FAQs on `/receive/usd-to-php` asks for Payoneer's rate). A
  later candidate on the same page, from Bing (week of 2026-12-18): "how much is the fee if your client from the us sends you
  money on your wise account and you are located in the philippines" and "if the client sends me thru my dollar account wise
  will i pay for the conversion fee in peso"; first check whether "Is Wise available in the Philippines, and can I get USD
  account details?" already answers the receiving fee. "payoneer currency conversion fee" on `/` 401 at 42.9 (90 days).
  **2026-12-22: #7 written and reviewed, not live until `claude/seo-audit` merges.** "What rate does Payoneer give for USD to PHP?" on `/receive/usd-to-php`
  (`updatedDate` 2026-12-22). Pipeline: researcher, humanizer, verifier (6 items), reviewer (2 approve, 4 amend, 0 reject,
  `safe_to_apply: true`), humanizer again, REVIEW: SHIP. Every payoneer.com page returned 403, so the answer rests on Payoneer
  help centre a_id 18605 ("the fee is included in the conversion rate"), the converter disclaimer already live on the PKR rate
  page, and our own 2.6% estimate; it does not restate the 1.2% to 4% or "up to 2%" figures, which could not be re-opened.
  The reviewer rejected the verifier's a_id 45614 source as the Bridge stablecoin wallet article. The quote snapshot is
  byte-identical, so no ranking moved. Baseline "payoneer usd to php" 4 impressions at 53.3. After merge: request indexing for
  `/receive/usd-to-php` and log the date; read page plus query from 4 weeks after the recrawl (about 2027-01-19 at the earliest),
  direction only, and say that the January 2027 core update probably overlaps. Next FAQ no earlier than 2026-12-29; candidate:
  the Wise receiving-fee question above. Also for the next Philippines rotation day: whether the 1.2% to 4% range applies to
  USD to PHP is unconfirmed (other Payoneer pages give 2.5%, 3% and 4% for different-currency withdrawals) and needs an opened
  fee schedule.
  **2026-12-28 audit:** #7 is not on the live page. On merge day set the corridor's `updatedDate` to that day, request indexing, and
  count the read from the recrawl; the 2027-01-19 date above no longer applies. #8 no earlier than the week after #7 goes live. The
  Wise receiving-fee candidate is largely answered by "Is Wise available in the Philippines, and can I get USD account details?"
  (ACH free, conversion about 0.65% estimated). New candidate: getting cash dollars in the Philippines from Wise or PayPal (Bing:
  three phrasings at 2 to 4 in the week of 2026-12-04, one at 2 in the week of 2026-12-25); no FAQ on the page answers it, and it
  needs bank or provider primary sources.
- [ ] **You:** one pitch or correction email a day (newsletters, PK and BD tech press, authors still
  quoting Payoneer "up to 2%"), plus two helpful Reddit or Quora answers a week from a branded account
  that says who you are. Never astroturf.
- [ ] **On hold (owner, 2026-11-18). You:** sign up to Qwoted and Featured.com and answer journalist requests on international payments.
- [ ] **You:** from mid-December 2026, if you belong to large public freelancer Discord servers for our
  countries, answer there under the Reddit rules (branded name, say who you are, link only when the page
  answers the exact question). No server of our own: Discord indexes only servers with at least 1,000
  members that are at least eight weeks old. **Claude** checks in January 2027 whether Discord pages appear
  in the SERP for corridor queries (KNOWLEDGE.md tactic 72).
- [ ] **Claude (rotation):** the daily verification job keeps running. When it corrects a fact that the
  pillar, the sender page or a rate page repeats, carry the change there by hand. Check that main
  actually moves, not the trigger's "succeeded" status.
  **2026-12-07 audit:** no corridor `updatedDate` is later than 2026-11-30, while every rotation day from 2026-11-22 to
  2026-11-30 changed its corridors' copy. Check the host session and `origin/main` dates; if the lapsed balance stopped it,
  re-run the missed weekday sets by hand.
  **2026-12-14 audit: resumed.** Rotation merges on main from 2026-12-09 (PRs #118 to #123); `updatedDate` moved on every
  weekday set from 2026-12-08 to 2026-12-14. The week 2026-12-01 to 12-07 was missed and not re-run, so every corridor went
  14 days between checks. Held: `-brl`, `-uzs`, `-eur-portugal` (item 38).
  **2026-12-21 audit:** running daily; every weekday set from 2026-12-15 to 12-21 dated at least one corridor (PRs #126 to
  #130 merged 2026-12-17 to 12-21). No dated change on `-pln` (2026-12-08) or `-ngn` (2026-12-09), possibly clean passes,
  nor on `-brl` (2026-11-25, item 38).
  **2026-12-28 audit:** running daily (PRs #132 to #138); every weekday set from 2026-12-22 to 12-28 dated at least one corridor. No
  dated change on `-gel`, `-idr` or `-uah`, possibly clean passes. Year-end facts to re-read on their first January day: Georgia
  deposit insurance (01-01), Portugal IVA and withholding, Colombia UVT (01-02), Thailand Wise change, South Africa Standard Bank
  guide (01-03), Poland e-invoicing and social contributions, Mexico RESICO (01-05), Brazil MEI ceiling, Ukraine PayPal schedule (01-06).
- [ ] **You:** monthly, open Search Console's Manual actions report. Re-upload the disavow list only if
  there is a manual action, or if spam domains grow to the point where one looks likely (Google's test:
  https://support.google.com/webmasters/answer/2648487, "most sites will not need to use this tool").
  Adding the newest link-farm domains is optional and harmless; if you re-upload, upload the whole list,
  because a new upload replaces the old one. Claude lists new referring domains in the first audit of each
  month (SKILL.md Mode 1, step 7a) against `docs/seo/disavow.txt`.

### Checkpoint: 2026-11-30 (moved from 2026-11-23)

Moved by the 2026-10-29 audit: 2026-11-23 is 25 days after PRs #68 to #72 shipped, short of the four
weeks after recrawl that KNOWLEDGE.md measurement rule 3 requires, and Search Console's last two or
three days are preliminary. If a Google ranking or spam update rolls out inside the window, say so and
draw no conclusion.

**2026-11-16 audit: one is rolling out.** The November 2026 core update began 2026-11-10 and "may take up to 2 weeks"
(Search Status Dashboard incident WLxcJyC6jMWMfryxsKMc). Google asks for "at least a full week after a core update
completes before analyzing your site in Search Console" (https://developers.google.com/search/docs/appearance/core-updates).
On 2026-11-30 do the non-ranking parts only: crawl dates (item 21), PostHog (item 31), indexing from Performance, and
the cannibalization check restricted to dates after 2026-10-26. Ranking and CTR comparisons move to 7 days after the
dashboard marks the rollout complete (2026-12-01 at the earliest), and any window that includes 2026-11-10 onward says
so. The PR #72 CTR question below is dropped (item 1).

- [ ] **Claude:** read Search Console again and compare with both baselines above:
  - Did CTR move on the pages from this week's title pass? Preliminary only, and only for URLs recrawled
    by 2026-11-02. Georgia, Nigeria and Thailand had 4 to 6 impressions in 28 days, so expect no readable
    result for them before the decision read (2026-12-24 at the earliest). Nigeria and Bangladesh are out of this read:
    their copy changed inside the window (2026-11-04 and 2026-11-12), and each decision read is 8 weeks after its own
    recrawl (2026-12-30 and 2027-01-07 at the earliest).
  - Have the sender queries moved from the pillar to `/pay-freelancers-internationally`?
  - Do the rate pages hold or improve on 9 to 16? Any cannibalization with the corridor pages? Check
    Bangladesh as well as Pakistan, with dates restricted to after 2026-10-26: over the 90 days to
    2026-10-29 both PKR pages showed for "payoneer exchange rate usd to pkr" (rate page 63, corridor
    71.7), and the BDT corridor showed for Payoneer rate queries (25.5, 32) that its rate page now targets.
  - Did the redesign and the PR #70 ranking change move any position by more than a few places?
- [ ] **Claude:** decide the next rate page, only where Search Console shows the provider and pair
  query (AGENTS.md rule).
  **2026-11-09 audit, input:** Payoneer USD to PHP is the only new pair with query evidence, and it is thin: "payoneer
  usd to php" 3 at 57, "payoneer exchange rate usd to php" 2 at 59 and two single-impression rate queries, all on
  `/receive/usd-to-php`, plus "payoneer fees philippines" 5 on the pillar and homepage (90 days to 2026-11-09).
- [x] **Claude:** `/rates/payoneer-usd-to-bdt` title trigger. Superseded 2026-11-20 by owner decision (DAILY_PLAN, Fri
  20 Nov): both rate pages serve a live title and description with today's estimate (the 2026-11-20 rate-page snippet
  release), ahead of the 2027-01-04 decision read this item had set. Baseline: 447 impressions, 1 click on the two pages,
  28 days to 2026-11-20. Both reads are bundles (rule 4: title, description and the "How often does this page update?"
  FAQ together, on top of PR #93 on the PKR page). Read page plus query, CTR only where the query stays within 2 places
  of its baseline ("payoneer usd to pkr rate today" 12.9, "today payoneer dollar rate in pakistan" 12.7, "payoneer
  dollar rate in bangladesh" 8.6): early signal 14 days after each URL's recrawl, preliminary at 4 weeks, decision at 8
  weeks (rule 3), no ranking conclusion until 7 days after the November 2026 core update is marked complete (rule 9).
  Leave both title templates alone until the decision read (rule 2). After recrawl, record whether Google shows our
  number in the title link or rewrites it (Google's title-link guidance says it will likely not show fast-changing
  prices for flight pages; the title is rounded to a whole number to stay stable between crawls).
  **2026-12-07 audit:** live titles 51 and 59 characters, matching the body (est. 267 for 266.53, est. 120 for 120.48).
  Both rate pages: 3 clicks on 610 impressions in 2026-11-10 to 2026-12-07 (noise, rule 1; recrawl unlogged). Guards: the
  two PKR queries moved more than 2 places (16.9 and 17.2, 90 days), so no CTR read for them; BDT holds at 8.4. Record the
  title link shown in Pakistan and Bangladesh with OpenRush `inspect_serp`.
- [ ] **Claude:** this checkpoint needs the item 21 crawl dates and the item 31 PostHog fix. Without them, read only the
  cannibalization check and Search Console trends, and say so.
  **2026-12-07 audit: the checkpoint was not held.** The November 2026 core update completed 2026-11-24, so ranking reads
  were allowed from 2026-12-01; the December 2026 core update was preannounced the same day and is not yet released. Take
  the replacement read before it starts: 2026-12-01 to 12-07 (once final) against 2026-11-03 to 11-09, page and page plus
  query, with the date-restricted cannibalization check, direction only. Quarter targets on 2026-12-07 (contaminated
  window, direction only): impressions 2,125 (floor 2,000), clicks 9 (25), position 23.2 (25), pages with impressions 24
  of 25; Bing about 1 click a month (8); calculator runs, AI referrals and editorial links unmeasured this month.
  **2026-12-14 audit: still not taken, still valid.** The December 2026 spam update ran 2026-12-08 to 12-09 and the December
  core update is still unreleased, so 2026-12-01 to 12-07 against 2026-11-03 to 11-09 remains the one clean pair of weeks.
  Take it now. If the core update is still unreleased on 2026-12-16, the 2026-12-21 audit also reads 12-10 to 12-16 against
  12-01 to 12-07. Quarter targets on 2026-12-14 (contaminated window, direction only): impressions 2,546 (floor 2,000, most
  of the rise on `/` at positions 30 to 50), clicks 10 (25), position 22.0 (25), pages with impressions 23 of 25, pages in
  the top 10 for a query at least 7 (12), editorial referring domains 0 (3), Bing clicks about 1 a month (8).
  **2026-12-28 audit:** only 2026-12-25 and 12-26 (83 impressions) fall in the allowed period so far, too few to read; the
  2027-01-04 read below stands. Quarter targets on 2026-12-28 (contaminated window, direction only): impressions 2,189 (floor
  2,000), clicks 8 (25), position 22.7 (25), pages with impressions 23 of 25, pages in the top 10 for a query 10 with at least two
  impressions and 15 counting single ones (12; fuller query list than before, so not comparable), Bing clicks 0 since the week of
  2026-11-27 (8), calculator runs 12 and AI referrals 1 (read 2026-12-22; floors 40 and 5).
  **2026-12-21 audit: taken, and not clean.** 2026-12-01 to 12-07 gave 3 clicks and 954 impressions against 2 and 387 in
  2026-11-03 to 11-09, but on 2026-12-16 Google dated the December 2026 core update's release to 2026-12-02, so six of the
  seven days are inside it. No clean week exists after the November update. The next allowed ranking read starts 2026-12-25 and
  runs until the January 2027 core update is released; it falls over the holidays, so direction only. The 2027-01-04 audit
  reads 2026-12-25 to 12-31 against 2026-11-03 to 11-09, page and page plus query, if the January update is still unreleased.
  Quarter targets on 2026-12-21 (contaminated window, direction only): impressions 2,573 (floor 2,000), clicks 11 (25),
  position 21.85 (25), pages with impressions 23 of 25, pages in the top 10 for a query at least 9 (12), editorial referring
  domains 0 (3), Bing clicks about 1 a month (8).

### December 2026

- [~] **Claude:** one linkable data asset, "What freelancers lose getting paid in 17 countries", built
  from `calculate()` and the frozen-rate fixture, so every number is reproducible. This is also the
  thing to pitch in the daily emails and the Show HN post. Build it as the first edition of a dated index
  (KNOWLEDGE.md section 3b): a stated method, the rate date, a downloadable CSV, a "how to cite" line, and
  comparable rows only (`isComparable()`), with unranked rows shown separately and labelled. Every number
  through verifier and reviewer; any "cheapest in country X" claim is ranking-moving and goes to you.
  **You** decide after the first edition whether to repeat it quarterly (next would be 2027-03); each
  edition costs a full verification pass.
  **First edition shipped early, 2026-10-30, at your request:** `/freelancer-payment-cost-index` with
  `/freelancer-payment-cost-index/2026-10.csv`, CC BY 4.0, Dataset JSON-LD, footer and pillar links. Judge at about
  2027-01-30 by editorial referring domains (target 3). You still decide whether to repeat it quarterly. Owner
  decisions the same day: Wise PH row flagged estimated (PH best value badge removed; PH read is now titles plus
  copy plus badge), MIT and CC BY 4.0 licences added. The sitewide footer link is template only, so the Portugal,
  Thailand and Georgia reads stay clean.
- [ ] **You + Claude:** a few 30-second corridor videos ("what $1,000 from a US client becomes in
  pesos") using your voice-memo answers, linking to each page. YouTube is the most-cited source in AI
  answers for this topic (46 citations). A handful done properly, not a daily stream. Open on the
  number, on screen in the first second (the only usable point of reels 134 and 137); it must match the
  page on the day it is posted, and the description links to the page with the rate date.
28. [x] **You decide, before scripting:** the format. Every YouTube citation study found on 2026-11-01 puts
    Shorts at a small share of AI citations (5.7% to 8%) and long-form at most of them (KNOWLEDGE.md tactic 78;
    the study in reel 156 could not be found, so treat the numbers as direction only). Recommended: one
    walk-through of about 4 minutes or more per corridor group, with the query in the title, the number on screen
    in the first seconds, and Shorts cut from it; not a daily cadence. Claude lists the top Payoneer and Wise
    receive videos for PK, BD, NG and PH with titles and lengths first (tactic 16). Effort S to decide.
    **Decided 2026-11-18 (owner): the recommended format**, a walk-through of about 4 minutes or more per corridor
    group with Shorts cut from it. **Competitor list done 2026-11-18:** `docs/seo/videos/competitor-videos-2026-11-18.md`
    (35 videos across PK, BD, NG, PH). Almost all are 1 to 6 minute "how to withdraw" tutorials with no cost figure;
    the gap is the same task with the number on screen. Formats worth copying: the live withdrawal and the side-by-side
    test of several apps. Next: **You + Claude** script the first walk-through (Pakistan, Payoneer to a bank).

- [ ] **You + Claude:** every corridor title carries "2026". Decide before 2027-01-01 whether to change the
  year (a title change on all 17 pages, several inside measurement windows) or drop it from titles. Route
  through REVIEW mode either way.
  **Claude's recommendation (2026-10-30), for your decision:** keep a year in the titles and change it to
  2027 in one release in the first week of January, after the PR #72 decision read (about 2026-12-25), not
  before, so that read is not disturbed. A year is honest here because the weekly fact-check keeps each page
  current; dropping it now would be a title change on 17 pages inside their measurement windows for no
  measured gain. Fold in the held Pakistan title (63 characters) in the same release.
  **2026-12-07 audit:** decide by 2026-12-21. The PR #72 decision read this timing protected will likely overlap the
  December 2026 core update, so there is no clean read left to protect; the recommendation (2027 in the first week of
  January, through REVIEW) stands. Titles are claims (item 24): ship each only after that page's rotation pass that week.
  **2026-12-14 audit:** still yours by 2026-12-21. The December core update is still unreleased on 2026-12-14, so the
  release will probably land in or next to its rollout whatever date is chosen; that is not a reason to wait.
  **2026-12-21 audit: due today, no answer on record.** Correction: 15 of the 17 corridor titles carry "2026", not 17
  (Georgia "hold dollars or lari?" and Thailand "after the Wise change" have no year). New: the January 2027 core update,
  preannounced 2026-12-16, "focuses on improving how our systems evaluate content, including freshness". Recommendation,
  updated: "2027" on the 15 in one release after the rotation week of 2027-01-04 to 01-10 has re-read each page; Pakistan
  becomes "Receive USD in Pakistan: real costs (2027)" (56 characters with the suffix, from 63); Brazil only once item 38 is
  resolved. Decide by 2026-12-28 so the release can go through REVIEW.
  **2026-12-28 audit: due today, no answer on record.** The 15 titles go stale on 2027-01-01. The recommendation stands: "2027" in
  one release on or after 2027-01-11, once the rotation of 2027-01-04 to 01-10 has re-read each page; Brazil after the Higlobe row
  is corrected (item 38). An answer by 2027-01-08 keeps that date.

### Q1 2027, decisions rather than tasks

- [ ] **You:** whether to build translated pages: Portuguese for Brazil, Spanish for Mexico, Colombia
  and Argentina. The demand is real and the third video batch adds one more example of less competition
  outside English, but each translated page needs the same fact-checking forever.
- [ ] **You:** whether to unlock programmatic pages. The AGENTS.md gate still fails three of four
  conditions: no editorial backlinks, no top-30 rankings at scale, no 8-week impression trend.

## Decided against (and why)

- **Fake Reddit threads seeded with clients' comments**, and **karma-farming accounts** to post links:
  both get accounts banned and contradict the site's honesty positioning.
- **llms.txt.** Google's own AI guidance says it is not needed.
- **Expired domains, bought links, mass AI location pages, link-only directories.** Each is a spam-policy
  risk.
- **Separate pages for every Payoneer PKR keyword variant.** They would cannibalize each other; the
  variants became FAQs on the one rate page.
- **Local citations (Bright Local, Yext).** They are for businesses with a local address and a Google
  Business Profile, which this site does not have.
- **"AI watermark removal" tools.** The humanizer pass is for readable copy, not for disguising anything.
- **A high-volume AI video "content engine".** The bottleneck is trust and accuracy, not volume.
- **Removing FAQPage JSON-LD because Google ended FAQ rich results (2026-05-07).** It matches visible
  text, costs nothing, and removing it is a protected JSON-LD change with nothing to gain.
- **Scholarship pages, paid "resource page" placements, keyword-anchored links in embeddable widgets, and
  bought links on link marketplaces (PressWiz in reel 139).** Link spam under Google's policy.
- **Asking people to Google "Paid Across" plus a keyword, or to search and click our result (reel 148).** Its
  only purpose is to move a ranking; real brand demand from launch posts and videos is the honest version.
- **Automated prospect scraping and emailing (reel 153); Manta, other business directories and Google Business
  Profile Q&A (reels 149, 157); posting videos daily (reel 159).** The first breaks the outreach rules in
  AGENTS.md, the second needs a local business we do not have, and the third outruns the fact-checking.
