# Releases and rollback points

Production deploys from `main` through Vercel. Every merge to `main` is a deploy, so the merge commit
is the release identifier. Record each release here when it ships, with how it was verified.

| Date (UTC) | Commit on `main` | PR | What | Verified |
|---|---|---|---|---|
| 2026-12-29 | `9db41ee` | #140 | Rotation 2026-12-29: Bangladesh, Mexico and Poland corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-12-28 | `69edad0` | #138 | Rotation 2026-12-28: Pakistan and Argentina corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-12-27 | `fecce5d` | #137 | Rotation 2026-12-27: Thailand and South Africa corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-12-26 | `8fe0d41` | #136 | Rotation 2026-12-26: Portugal and Colombia corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-12-25 | `91ca7d4` | #135 | Rotation 2026-12-25: India corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-12-24 | `50b5497` | #134 | Rotation 2026-12-24: Philippines and Uzbekistan corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-12-23 | `864f248` | #133 | Rotation 2026-12-23: Nigeria and Brazil corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-12-22 | `612cc9e` | #132 | Rotation 2026-12-22: Bangladesh, Mexico, Poland | Verified by the rotation (merged by the scheduled job). |
| 2026-12-22 | `36e3b3f` | #131 | SEO audit 2026-12-21 | Docs and tooling only, no page change. |
| 2026-12-21 | `e6d6efc` | #130 | Rotation 2026-12-21: Pakistan, Indonesia, Argentina | Verified by the rotation (merged by the scheduled job). |
| 2026-12-20 | `5bd1830` | #129 | Rotation 2026-12-20: Thailand, South Africa | Verified by the rotation (merged by the scheduled job). |
| 2026-12-19 | `2c9654b` | #128 | Rotation 2026-12-19: Portugal, Colombia | Verified by the rotation (merged by the scheduled job). |
| 2026-12-18 | `3178979` | #127 | Rotation 2026-12-18: Georgia, India | Verified by the rotation (merged by the scheduled job). |
| 2026-12-17 | `8607eb7` | #126 | Rotation 2026-12-17: Philippines, Uzbekistan | Verified by the rotation (merged by the scheduled job). |
| 2026-12-16 | `1217929` | #116 | SEO audits 2026-12-07 and 2026-12-14, owner exports of 2026-12-16 | Docs and tooling only, no page change. |
| 2026-12-16 | `0fffc3a` | #125 | Rotation 2026-12-16: Ukraine | Verified by the rotation (merged by the scheduled job). |
| 2026-12-15 | `a408982` | #124 | Rotation 2026-12-15: Bangladesh, Mexico | Verified by the rotation (merged by the scheduled job). |
| 2026-12-14 | `019a672` | #123 | Rotation 2026-12-14: Pakistan, Indonesia, Argentina | Verified by the rotation (merged by the scheduled job). |
| 2026-12-13 | `4846f7e` | #122 | Rotation 2026-12-13: Thailand, South Africa | Verified by the rotation (merged by the scheduled job). |
| 2026-12-12 | `1781595` | #121 | Rotation 2026-12-12: Colombia copy corrections (Portugal held) | Verified by the rotation (merged by the scheduled job). |
| 2026-12-11 | `e96267c` | #120 | Rotation 2026-12-11: Georgia and India copy corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-12-10 | `d0a5b72` | #119 | Rotation 2026-12-10: Philippines copy corrections (Uzbekistan held) | Verified by the rotation (merged by the scheduled job). |
| 2026-12-09 | `0d73a96` | #118 | Rotation 2026-12-09: Nigeria copy corrections (Brazil held) | Verified by the rotation (merged by the scheduled job). |
| 2026-12-08 | `232bb6f` | #117 | Rotation 2026-12-08: Bangladesh, Mexico and Poland copy corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-11-30 | `ae1ce6d` | #115 | Rotation 2026-11-30: Pakistan, Indonesia and Argentina copy corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-11-29 | `408fdeb` | #114 | Rotation 2026-11-29: Thailand copy corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-11-28 | `9734549` | #113 | Rotation 2026-11-28: Portugal and Colombia copy corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-11-27 | `affc58c` | #112 | Rotation 2026-11-26 and 11-27: Philippines, Uzbekistan, Georgia and India copy corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-11-25 | `51ab579` | #111 | Rotation 2026-11-25: Nigeria, Brazil and Ukraine copy corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-11-24 | `096a778` | #110 | Rotation 2026-11-24: Bangladesh (and its Payoneer rate page), Mexico and Poland copy corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-11-23 | `288051c` | #109 | Rotation 2026-11-23: Pakistan (and its Payoneer rate page), Indonesia and Argentina copy corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-11-22 | `49b8393` | #108 | Rotation 2026-11-22: Thailand and South Africa copy corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-11-21 | `ea6cf76` | #107 | Rotation 2026-11-21: Portugal and Colombia copy corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-11-20 | `6e6b59a` | #106 | Rate pages: today's estimate in the search title and description; FastForex FAQ fix; daily plan and docs | See the pull request. |
| 2026-11-20 | `2da470f` | #105 | Rotation 2026-11-20: Georgia and India copy corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-11-19 | `cd9ea16` | #104 | Rotation 2026-11-19: Philippines and Uzbekistan copy corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-11-18 | `1310e0b` | #103 | Colombia: Wise COP fee and 2,900 dollar cap; Mexico: Higlobe as an unranked priced row | See the pull request. |
| 2026-11-18 | `1966da4` | #102 | Rotation 2026-11-18: usd-to-ngn, usd-to-brl, usd-to-uah | Verified by the rotation (merged by the scheduled job). |
| 2026-11-18 | `ea4e2dc` | #101 | Rates: FastForex first when a key is set, open.er-api.com as the fallback | See the pull request. |
| 2026-11-17 | `80425db` | #100 | Ship usd-to-pln and usd-to-mxn, add a per-transfer cap, state the daily rate source | See the pull request. |
| 2026-11-17 | `b43fcd0` | #99 | Rotation 2026-11-17: usd-to-bdt (+rate page) | Verified by the rotation (merged by the scheduled job). |
| 2026-11-17 | `edee7a3` | #98 | SEO audit 2026-11-16, records and audit tooling | Docs and tooling only, no page change. |
| 2026-11-16 | `97212b9` | #97 | Rotation 2026-11-16: usd-to-pkr (+rate page), usd-to-idr, usd-to-ars | Verified by the rotation (merged by the scheduled job). |
| 2026-11-15 | `65b2ef4` | #96 | Rotation 2026-11-15: usd-to-thb and usd-to-zar corrections | Verified by the rotation (merged by the scheduled job). |
| 2026-11-14 | `5933a9a` | #95 | Rotation 2026-11-14: usd-to-eur-portugal, usd-to-cop held | Verified by the rotation (merged by the scheduled job). |
| 2026-11-13 | `81603a5` | #94 | Rotation 2026-11-13: usd-to-gel, usd-to-inr held | Verified by the rotation (merged by the scheduled job). |
| 2026-11-12 | `02d79ad` | #93 | Weekly FAQs #5 and #6 (owner exceptions to the cadence), Pakistan tax and Bangladesh ERQ answer corrections, Payoneer 3% Pakistan answer hedged, `affiliate_click` with `placement` on the rate-page, pillar and sender-page provider links | Reviewer-approved copy; `npm test` and `npm run build` pass; live check after deploy (owner and Claude). Production `affiliate_click` with `placement` still to confirm in PostHog. |
| 2026-11-12 | `9d88798` | #84 | SEO audits 2026-11-04 and 2026-11-09, quarter targets in SEO_PLAN | Docs only, no page change. |
| 2026-11-12 | `1fb967d` | #92 | Rotation: usd-to-php and usd-to-uzs (merged by the scheduled job) | Verified by the rotation. |
| 2026-11-11 | `6b4a767` | #91 | Rotation: usd-to-ngn, usd-to-brl and usd-to-uah (merged by the scheduled job) | Verified by the rotation. |
| 2026-11-10 | `908a38a` | #90 | Rotation holds approved: NGN, PHP, UAH, GEL, INR, PT, COP, THB, PKR, IDR, ARS, BDT, MXN, PLN | Owner-approved held items; verified by the rotation. |
| 2026-11-09 | `5803719` | #89 | Weekly FAQ #4: Payoneer's currency conversion fee on the BDT rate page | Reviewer-approved copy. |
| 2026-11-08 | `4100394` | #88 | Rotation: usd-to-zar corrections (merged by the scheduled job) | Verified by the rotation. |
| 2026-11-05 | `60fb71a` | #87 | Rotation: usd-to-uzs corrections (merged by the scheduled job) | Verified by the rotation. |
| 2026-11-04 | `c1358c0fe9978d63137beb0f2e0be97983c6eed5` | #86 | Weekly FAQ #3 (Payoneer charges in Pakistan); Payoneer "only 1.2% to 4%" wording scoped to the fee schedule; rate-page H1/H2 "what you can expect to receive" (owner-approved); rate pages in the rotation; 2.6% decision | Main tree identical to the tested tree; live HTML matched the tested build (23 of 25 identical, the other 2 differ only by the live rotation date already on main); `npm run test:e2e` 14/14 against https://paidacross.com. |
| 2026-11-04 | `deeab8c` | #85 | Rotation: usd-to-brl corrections (merged by the scheduled job, host 2's first ship) | Verified by the rotation; included in the live check above. |
| 2026-11-01 | `69058624333eeebfe4e752f63b9f9245dcb82087` | #82 | Rate pages figure first (rate card and per-dollar estimate above the intro, reviewer-approved copy corrections, meta descriptions trimmed); verifier checks metadata; video batch 5 docs; rotation host 2 recorded | Main tree identical to the tested tree; live HTML of all 25 URLs matched the local build (0 differences, protected regressions 0); `npm run test:e2e` all pass against https://paidacross.com; card shows "about 266.85 PKR per USD" live. |
| 2026-11-01 | `7e8c1513084f56c07b0deac932570edcddad415d` | #81 | BD Wise FAQ (weekly FAQ #2, owner exception to the cadence); estimate marker on the fee where a zero margin is a fact; monthly links read | Live HTML of all 25 URLs matched a local build of main (0 differences); `npm run test:e2e` 14/14 against https://paidacross.com. |
| 2026-11-01 | `9e2bf01` | #80 | Rotation: usd-to-thb and usd-to-zar reviewer-approved corrections (merged by the scheduled job) | Verified by the rotation; included in the 2026-11-01 live check above. |
| 2026-10-30 | `3c39af9ccb360393364c1091a45b787853ba34c8` | #79 | Cost index page and CSV; pillar multi-country and tracking sections; PK salary FAQ; estimate policy; Wise PH flagged (owner); MIT and CC BY 4.0 licences (owner) | Live HTML of all 25 URLs matched the tested build (0 differences); CSV 200 text/csv; `npm run test:e2e` 14/14 against https://paidacross.com. |
| 2026-10-30 | `df96bf48168d57c4e37e98011113ab502e0a39ae` | #78 | Rate pages: Payoneer fee wording aligned (item 19); Bing AI baseline | Live HTML of all 24 URLs matched the tested build (0 differences); `npm run test:e2e` 14/14 against https://paidacross.com. |
| 2026-10-30 | `3b205c746298f8b747642f46a32928ef8b0759c8` | #77 | Titles and descriptions; five review-based FAQs and Payoneer corrections (PK, BD, NG, PH); Payoneer 1 USD minimum (owner-approved); outreach agent; launch drafts | Live HTML of all 24 URLs matched the tested build (0 differences); `npm run test:e2e` 14/14 against https://paidacross.com. |
| 2026-10-30 | `77674a18c4272f35588718daf94f0b9a90c73528` | #76 | Calculator usage event `calc_run` (client analytics only); plan decisions | SEO diff of live vs the 2026-10-29 baseline: routes, statuses, robots, titles, canonicals, headings and links identical (only live-rate numbers differ); `npm run test:e2e` 14/14 against https://paidacross.com; `calc_run` present in the served bundle. |
| 2026-10-30 | `f68a11a613be580b814c753858fb9d4326515046` | #75 | Docs only: fourth video batch in KNOWLEDGE.md, promotion and backlink plan, audit steps 7a to 7c, disavow file committed | Key routes 200 after deploy; no site code changed. |
| 2026-10-30 | `4356e3a068c7e7e277cb838717ff6de0cca189fb` | #74 | Docs only: scheduled SEO host and trigger recorded, no-connector fallback in the seo-audit skill | Key routes 200 after deploy; no site code changed. |
| 2026-10-30 | `f1ac6441064980e939ada656e0c83579a0de66d1` | #73 | SEO agent: seo-analyst, seo-audit skill, `scripts/seo/`, KNOWLEDGE.md, first audit. No site code changed | SEO diff of live vs the 2026-10-29 baseline: routes, statuses, robots, titles, canonicals, headings and links identical (only live-rate numbers differ); `npm run test:e2e` 14/14 against https://paidacross.com. |
| 2026-10-29 | `9f06dcd9bfc1a9e2f9c59510448e94936ea571b2` | #72 | Title, meta and first-sentence pass on 7 page-1 corridors; SEO_PLAN refresh | Live HTML of all 24 URLs matched the tested build (0 differences); `npm run test:e2e` 14/14 against https://paidacross.com. Measure CTR at the 2026-11-23 checkpoint. |
| 2026-10-29 | `97f5efba06cb6707020294f4708e39ac006a3e31` | #71 | Rate-page links in the footer and on the PK/BD guides; PKR rate FAQ reworded | Live HTML of all 24 URLs matched the tested build (0 differences); `npm run test:e2e` 14/14 against https://paidacross.com. |
| 2026-10-29 | `be45300fe199797778a9782f3566d8116f670535` | #70 | Financial correctness: capped and tiered fees, one ranking rule, reviewed NG/GE/PK corrections | Live HTML of all 24 sitemap URLs matched a local build of this commit (0 differences, numbers excluded); SEO gate vs the 39c6faa baseline: no removed headings, links or anchor IDs, titles/canonicals/robots/breadcrumbs/sitemap identical; `npm run test:e2e` 14/14 passed against https://paidacross.com. |
| 2026-10-29 12:47 | `39c6faa92c5c2140c74867ffe5ea232e219c9250` | #69 | Mobile UX iteration 2 | Live HTML of all 24 sitemap URLs matched a local build of this commit: routes, status codes, titles, descriptions, canonicals, robots, OG, JSON-LD, headings, breadcrumbs, links and all non-numeric text (numbers vary with hourly rates). |
| 2026-10-29 | `bef6577c88298ff753254d3dd4d6162138511c71` | #68 | Passbook redesign, iteration 1 | Smoke test of key routes after deploy. |
| 2026-10-29 | `5d869fc` | #67 | Last release before any redesign | n/a |

**Current production: the merge of PR #139 (2026-12-29). Rollback point: `9db41ee`** (PR #140, the rotation's 2026-12-29 release).

## How to roll back

1. **Fastest, no code change:** in Vercel, open the project's Deployments, find the production
   deployment built from the commit above, and use Instant Rollback (Promote to Production).
   This changes what is served immediately; `main` is untouched, so fix forward afterwards.
2. **Through git:** revert the bad merge commit on a branch, open a PR, merge. Vercel then deploys
   the reverted state. Do not force-push `main`.

Git tags for these commits could not be pushed from the cloud session (the git proxy only allows
pushes to the working branch). Commits on `main` are immutable history, so the SHAs above are the
durable reference; the owner can add tags from a local clone if wanted.

The scheduled verification rotation also merges to `main`. If it ships after a release, its commit
becomes the newest production state: check `git log origin/main` before rolling back, so a rollback
does not silently undo a fact correction.
