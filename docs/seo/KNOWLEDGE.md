# SEO knowledge base for paidacross.com

The memory of the SEO agent (`.claude/agents/seo-analyst.md`, run through `.claude/skills/seo-audit/SKILL.md`).
It holds everything learned from the video research and from running the site, so nobody has to re-watch,
re-transcribe or re-derive it. The agent reads this file first on every run and changes it only through
sourced, dated edits recorded in the Changelog at the end.

Read it with `SEO_PLAN.md` (decisions, owners, dates) and `AGENTS.md` (the fact-checking pipeline, the no-dash
rule, the pSEO gate, the rate-page rule, the one ranking rule). Where this file and the plan disagree, the plan
wins until someone updates both.

## 0. Settings and operations

| Setting | Value | Who changes it |
|---|---|---|
| Auto-merge reports | no | Owner only. When `yes`, the weekly audit may merge its own PR if it touches nothing outside `docs/seo/` and `SEO_PLAN.md`. |
| Audit cadence | weekly | Owner |
| Last checked (WATCH) | 2026-12-28 | The agent, every run, to the run date |
| Search Console property | paidacross.com (domain), OpenRush website_id `aab70b77-7a4d-4d6e-9f13-85584c82a534` | |
| Bing property | `https://paidacross.com/`, read through the Hermoso MCP `call_tool` (read tools only) | |
| Scheduled host session | `session_01VKcrwYQyMXZjGMh7HhZDFH` ("SEO audit host (repo at start)"), created 2026-10-30 with `source_url`, Sonnet, pushes to `claude/seo-audit`. Recorded at creation as having no MCP connectors, but its 2026-11-04 run read Search Console through OpenRush and Bing through Hermoso, and listed a PostHog MCP. Check the tool list at the start of each run instead of assuming either way; when the tools are present, SKILL.md steps 7a and 7b are due in the first audit of the month. On 2026-11-09 its PostHog MCP was connected to a project with no paidacross.com events at all (the 2026-11-01 read had found them in the same window): select the paidacross.com project before step 7b, and treat a zero with a zero denominator as unmeasured, never as zero. | Owner or an interactive session |
| Scheduled trigger | `trig_01VdcL1D26EfnJHZpAXHrsLB` "Weekly SEO audit (host-bound)", cron `23 14 * * 1` (Mondays 14:23 UTC), bound by `persistent_session_id`. Its prompt can be edited only from inside the host session. Test with a one-shot `run_once_at` trigger, never `fire_trigger`. | Owner or an interactive session |

### Update watchlist (WATCH mode)

Only primary sources can change a verdict. Industry coverage may raise a question, never settle it.

| Source | How to read it | What to look for |
|---|---|---|
| Google Search Status Dashboard | `https://status.search.google.com/incidents.json` (JSON, machine readable) | Core, spam, helpful-content and ranking updates: begin and end dates. A ranking read taken during a rollout is noise. Google now preannounces some updates here (first seen 2026-11-24, the December 2026 core update): such an incident's `begin` is the announcement time, so `begin` is not the rollout start. The rollout starts on the date the "Released" update's text gives, which can be earlier than that update's own timestamp: the December 2026 core update's "Released" update was posted 2026-12-16 and says "Released the December 2026 core update on December 2, 2026". Re-read every window that overlaps a preannounced update once it is released. |
| Google Search Central ranking updates | `https://developers.google.com/search/updates/ranking`, which on 2026-10-29 returned a 301 to `https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history` (the same data as `incidents.json`); read the announcement each incident links to for what the update targets | Named updates and what they target |
| Google Search Central blog | `https://developers.google.com/search/blog`; that page shows no dated post list to a fetch, so read the feed `https://feeds.feedburner.com/blogspot/amDG` (dated titles, worked 2026-12-28) and open each new post on developers.google.com | Policy changes (spam policies, structured data support, AI features guidance) |
| Google Search Central documentation updates | `https://developers.google.com/search/updates` ("Latest documentation updates", also offered as RSS) | Feature deprecations and documentation removals that get no blog post. The FAQ rich result was deprecated here (entry of 2026-05-08: not shown from 2026-05-07) and its documentation removed on 2026-06-15, with no blog post, so a blog-only read missed it until 2026-10-30 |
| Bing Webmaster blog | `https://blogs.bing.com/webmaster/feed/` (RSS; fetch with redirects and a browser user agent) | Bing and Copilot changes, AI Performance reporting, IndexNow, sitemap guidance |
| Bing Webmaster Tools for the site | Hermoso `bing_webmaster_crawl`, `bing_webmaster_query_stats`; AI Performance and its Topics Portfolio tab in the BWT UI (owner) | Crawl issues, the long chatbot-style queries, grounding queries and Opportunity Queries once the site has enough AI Search data for Bing to show them |
| Search Console data anomalies | `https://support.google.com/webmasters/answer/6211453` | Logging errors and reporting changes that move Search Console numbers with no change in Search. Read it before explaining any dip or spike. On 2026-12-28: generative AI report impressions under-logged 2026-11-09 to 11-11; from 2026-12-05 clicks and impressions may fall when filtering to branded queries (a classification change, internal to Search Console), so do not compare branded-filter figures across that date. Neither affects unfiltered totals |

### Site-specific thresholds (used by `scripts/seo/checks.mjs`)

- Title, including the ` | Paid Across` suffix: at most 60 characters.
- Meta description: 70 to 160 characters, answering the page's main query in one sentence.
- Every sitemap URL: HTTP 200, self-referencing canonical, no noindex, exactly one H1, no heading jumps.
- FAQPage JSON-LD only for questions visible on the page. No SearchAction (the site has no search).
- No em or en dash characters in titles, descriptions or copy.
- A sitemap page with fewer than 3 inbound internal links from other sitemap pages is flagged.

## Evidence base

Distilled from every transcribed row in Supabase `reels.items` (project `picxcvahfjmmdevbqlgf`, status `done`,
transcript not null): 119 rows, ids 1 to 132, about 211k characters, read in full on 2026-10-29. Rows 133 to 145
(the owner's batch of 2026-10-30; 11 with speech, 143 and 144 without) were read in full on 2026-10-30. Rows 146
to 159 (the owner's batch of 2026-11-01) were read in full on 2026-11-01; 152 and 156 to 159 were transcribed
later that day with a new Supadata key. Nobody should need to re-watch or re-transcribe these videos; the Source
index at the end says what each one contains.

Read this with `SEO_PLAN.md` (what is scheduled) and `AGENTS.md` (fact-checking pipeline, no em or en dashes in
copy, pSEO gate, rate-page rules). This file records evidence and verdicts; the plan records decisions and dates.
Where this file and the plan disagree, the plan wins until someone updates both.

Context the verdicts assume (2026-10-29): paidacross.com, 17 corridor guides at `/receive/usd-to-xxx`, pillar
`/receive-international-payments`, sender page `/pay-freelancers-internationally`, two rate pages
(`/rates/payoneer-usd-to-pkr`, `/rates/payoneer-usd-to-bdt`), a calculator. About 355 Google impressions and 2
clicks in the last 28 days, average position about 45, most queries anonymised. Bing about 100 impressions in 7
weeks, many long chatbot-style queries ranking 1 to 7. 28 referring domains, 26 disavowed spam, no editorial
links. FAQPage JSON-LD already ships on corridor and rate pages.

How to read the verdicts:

- **Adopt**: do it, it is durable practice consistent with Google Search Central guidance.
- **Adopt with limits**: do it only inside the stated limits (usually the fact-checking pipeline, the pSEO gate,
  or "only where a human would read it").
- **Already done**: shipped; the row says where, so nobody redoes it.
- **Not applicable**: sound for some sites, irrelevant to a national-scope comparison site with no local
  business, no blog, no ads.
- **Rejected**: conflicts with Google spam policies, with the site's honesty positioning, or is a myth.

Scepticism notes that apply to almost every reel: most are lead magnets ("comment SEO", "comment rank") for an
agency or course; results ("rank #1 overnight", "4x traffic", "+10 positions in a week", "$40,000 of free
traffic") are single anecdotes with no control; "secret", "force Google", "guaranteed" signal hype. The useful
residue is a small set of practices Google itself recommends: find real questions, answer them first and
better, show first-hand experience and original data, link pages sensibly, get indexed, earn links from
places people read, and measure before changing again.

## 1. Tactics catalogue

Count = number of distinct row ids that make the tactic. Rows are cited by `reels.items.id`.

### A. Research and keywords

| # | Tactic | n | Row ids | Claim as the videos state it | Verdict | Reason | How to apply here |
|---|---|---|---|---|---|---|---|
| 1 | Mine real questions (AnswerThePublic, findquestions.com, People Also Ask, Reddit, Quora, what clients ask) and answer one per week | 14 | 1, 6, 7, 10, 12, 24, 25, 30, 31, 38, 95, 118, 122, 146 | Answering the questions people ask makes Google see you as a topical expert; one post a week is enough; 15% of Google searches are new every day so unanswered questions are easy wins | Adopt with limits | Durable and matches "people-first content". The 15% figure is Google's own. "Force Google to rank you" is hype | Already the weekly fact-checked FAQ item in SEO_PLAN. Source questions from GSC (row 95 regex), Bing query report, OpenRush `inspect_serp` PAA, Reddit threads in PK/BD/NG/PH freelancer subs. Answer on the existing corridor or rate page as an FAQ, not as a standalone blog post. Verifier, reviewer, humanizer, `updatedDate` bump. Max one per week |
| 2 | Check that the keyword has real demand and use the variant people actually type | 4 | 11, 34, 116, 142 | Most sites rank for nothing because they guess the keyword; look it up in Semrush or Ubersuggest and use the variation with volume. 142: cover 5 to 10 variations as sections or answers on the one page, never a page per variant (cannibalisation) | Adopt | Basic and correct. Caveat: volume tools are unreliable for small non-US markets (India English receive queries about 40 a month) | Prefer GSC and Bing queries we already earn. Spot-check with OpenRush `inspect_keyword` or Semrush MCP (limited units) with the right country database (pk, bd, ng, ph, in). Do not rename existing URLs to match a variant. Variants become FAQs or sections on the page that ranks, as decided for the Payoneer PKR variants (SEO_PLAN "Decided against") |
| 3 | Competitor keyword gap (keywords they rank for that you do not) | 4 | 15, 20, 34, 37 | Take every keyword the competitor ranks for and add it to your site | Adopt with limits | Good input, bad instruction: "add them all" produces off-topic pages | OpenRush `compare_keyword_coverage` against Wise, Remitly, Skydo, Statrys, Xflowpay. Keep only receive-USD intent for our 17 countries and provider-rate intent with GSC evidence (AGENTS.md rate-page rule) |
| 4 | Competitor top pages by traffic, or by internal inlinks from a crawl, as content ideas | 4 | 35, 119, 120, 135 | Find their top pages, write a better version with your own insight. 135: crawl the competitor with Screaming Frog, keep indexable HTML 200 pages, sort by inlinks to see what they value | Adopt with limits | Fine as an idea source; "steal their traffic" is hype, and 135's agent-mode article falls under tactic 24 | Part of SEO_PLAN item 7. A better version here means our computed numbers and verified fees, not a rewrite. For the inlink view use OpenRush `audit_site` on the competitor; no crawler licence needed |
| 5 | Compare your sitemap with a competitor's sitemap in an LLM to find missing topics | 2 | 24, 26 | Paste both sitemaps, ask for content gaps | Adopt with limits | Cheap and harmless; output is a list of candidates, not a plan | Run once against Wise and Remitly receive guides; filter through tactic 3 limits |
| 6 | Before writing, open the top 3 results and note what they cover and miss, then answer better | 10 | 19, 23, 24, 34, 38, 109, 118, 120, 142, 155 | Read the top three, summarise them, compare with your page, fill the gaps; "Google tells you what it wants". 142: match the format that ranks (list, how-to, comparison) and you are "80% of the way there" | Adopt | Matches how quality is judged: add what is missing, especially first-hand data | Mandatory step of the weekly FAQ (already in SEO_PLAN). Use OpenRush `inspect_serp` or Playwright for the SERP; usual gap on this topic is exact fees at a stated amount and date, which `calculate()` gives us. Note the format of the top three as well as their content |
| 7 | Build an outline from the top 3 pages' headings plus PAA questions | 5 | 19, 24, 34, 38, 135 | Combine their H2s, "change them up a little", fill in; 135: have ChatGPT rewrite a competitor page's H1 and H2s in "keyword rich" language | Adopt with limits | As a coverage checklist only. Copying heading structure produces commodity content, the opposite of Google's non-commodity guidance (row 73) | Use the heading list to check nothing a reader expects is missing; write our own structure |
| 8 | Mine competitor reviews for questions, pain points, objections | 1 | 59 | Copy a competitor's Google reviews into Claude, extract questions, turn them into FAQs | Adopt | Real user language and real complaints | SEO_PLAN item 11: Trustpilot reviews of Payoneer and Wise from PK, BD, NG, PH users. Every resulting FAQ still goes through the pipeline |
| 9 | Free Google Autocomplete endpoint as a keyword list | 1 | 89 | A "secret link" returns Google suggestions; paste into an LLM to sort by relevance | Adopt with limits | Unofficial endpoint (`suggestqueries.google.com`), fine for occasional manual idea generation, not for scraping at scale | Use with `hl`/`gl` for PK, BD, NG, PH to see local phrasing ("payoneer dollar rate today") |
| 10 | GSC custom regex to show only question queries | 1 | 95 | Filter queries with a question-word regex, sort by impressions, make the ranking page answer it directly | Adopt | Correct GSC feature | Regex: `^(who\|what\|why\|how\|when\|where\|which\|can\|is\|are\|does\|do\|should)\b`. Over 3 to 6 months, since most of our queries are anonymised |
| 11 | GSC regex for queries of 7 or more words as a proxy for AI-style prompts | 1 | 108 | Long queries read like AI prompts and Google already finds you relevant; answer them | Adopt | Sensible proxy, matches our Bing finding | Regex: `^(\S+\s+){6,}\S+$`. Pair with Bing's long chatbot-style queries. Answer on the page that already ranks |
| 12 | Judge whether a query is under-targeted from the SERP: how well pages are optimised and how many referring domains the ranking pages have | 2 | 116, 142 | Expensive-CPC terms are often under-optimised in organic; weak page scores plus low domain authority means winnable. 142: filter keyword difficulty 0 to 29, and skip queries where the top five pages have hundreds of referring domains, because a site with five cannot outrank them | Adopt with limits | Reasonable heuristic; DA, authority score and keyword difficulty are third-party metrics, not Google ones. The referring-domain check matters most here, because the site has no editorial referring domains | OpenRush `inspect_serp` and `inspect_keyword` before choosing the next rate page or FAQ target; record the referring-domain count of the top five pages (OpenRush `inspect_backlinks` per URL) next to the query and prefer queries where they have few |
| 13 | Map the intent or "moment" behind a query (know, go, do, buy; pain, budget, doubt) | 1 | 31 | Same keyword, different moment, different content; AI rewards content matched to the situation | Already done | The pillar was split by intent (receive vs sender) in PR #62 | When adding an FAQ, state which moment it serves (comparison, doubt "is Payoneer worth it", how-to "withdraw to JazzCash") |
| 14 | Use the sources an AI Overview cites as research for a better page | 1 | 111 | Search "how much does X cost in city", open the AI answer's sources, write a deeper page with price ranges and what drives them | Adopt | Shows what Google currently considers good enough | For "cost to receive USD in {country}" and "payoneer rate today", check the cited sources with OpenRush `discover_ai_citations`, then add what they lack (dated fees at fixed amounts) |
| 15 | Target high-volume "calculator" queries | 1 | 28 | Calculator terms get millions of searches; build a calculator site and add AdSense | Adopt with limits | The calculator half is our product; the AdSense half conflicts with an affiliate-disclosed comparison site | Check GSC and Semrush for "{provider} fee calculator", "usd to pkr payoneer calculator" before any new page; follow the rate-page GSC-evidence rule |
| 16 | Analyse a competitor channel's titles and views to pick video topics and titles | 3 | 53, 115, 159 | Feed every title with views to Claude, research evergreen topics, generate title variants. 159: study 20 creators' over-performing videos and copy the formats with your own spin | Adopt with limits | Only for the December videos; "rebuild viral videos" (115) is Rejected (tactic 61) | Before scripting corridor videos, list the top Payoneer/Wise receive videos for PK, BD, NG, PH with their titles and lengths. Copy a format (a walk-through, a side-by-side), never a script or a video |
| 70 | Read the search queries ChatGPT itself ran for a prompt (browser developer tools, Network tab, the conversation request's response, search for "queries") and use that wording | 1 | 145 | Shows "exactly what ChatGPT searched"; similarity to that wording is the top citation factor (Ahrefs, 1.4 million prompts) | Adopt with limits | It reads your own session, so it is legitimate, but it is one model, one prompt, one day, and personalised; the factor claim is an unverified industry study | Quarterly, with the fixed AI-visibility question set (measurement rule 7): record the queries ChatGPT ran for each question in the audit notes. Use the wording for FAQ questions (tactic 20) and the long-query list (tactic 11). Never a volume figure, never a reason to change an existing URL |

### B. On-page and content

| # | Tactic | n | Row ids | Claim as the videos state it | Verdict | Reason | How to apply here |
|---|---|---|---|---|---|---|---|
| 17 | Answer the question in the first sentence (TL;DR, key takeaways at the top) | 5 | 2, 24, 31, 145, 155 | AI and readers skip pages that bury the answer; lead with it. 155: answer the question implied by each heading in its first sentence, and make every sentence self-contained | Already done | Pillar intro (PR #64) and the seven page-1 corridors (PR #72) | Keep for every new FAQ answer: first sentence answers, with a number and a date where one exists. FAQ answers already stand alone; do not chop prose into fragments for it (row 73: no chunking). Open gap found 2026-11-01: both rate pages show a 200-word intro before the rate card, and the PKR intro opens with "no such number is published" (SEO_PLAN item 22) |
| 18 | Put the exact query in title, meta description, URL, H1 and first sentence, and nowhere else forced | 5 | 24, 116, 122, 145, 155 | Those five places are enough; more is mild keyword stuffing. Title under 60 characters with the keyword first, meta under 156. Counterclaim in 118: keyword in URL, word count and heading order barely matter. 145: put the wording AI engines search with in title, slug, H1 and the start of the first sentence | Already done | Titles and H1s match; first sentences fixed in PR #72 | Never change existing URLs for this (redirect risk, no gain). Length limits are display guidance, not ranking rules |
| 19 | Rewrite titles on pages with impressions and no clicks to mirror the top query, tighten the meta to a one-sentence answer, then request indexing | 3 | 24, 121, 126 | "4x traffic in a month" (121), "+10 positions in a week" (126) | Already done | Shipped for seven page-1 corridors in PR #72 | Judge at the checkpoint with the thresholds in section 4, not before. One rewrite per page per cycle |
| 20 | Write question headings in the exact words people use | 2 | 31, 38 | Matching the prompt word for word makes you the answer | Adopt with limits | Good for FAQ headings; do not turn every H2 into a question | Use the wording from GSC/Bing queries for FAQ questions only |
| 21 | FAQ sections built from real questions on main pages | 5 | 21, 24, 31, 38, 59 | Top 10 ATP questions as FAQs moves AI citation more than months of technical SEO | Already done | FAQs exist on corridors and rate pages with FAQPage JSON-LD | Grow by one fact-checked FAQ a week. The visible FAQ is the asset. Google stopped showing FAQ rich results for every site on 2026-05-07 and removed the FAQ structured data documentation on 2026-06-15 (https://developers.google.com/search/updates, entries of 2026-05-08 and 2026-06-15), so the markup adds no Google SERP feature. Keep it anyway (tactic 28) |
| 22 | Striking distance: GSC queries at positions 11 to 20 with the most impressions; compare with the #1 page and add what is missing (original data, stories, FAQs) | 3 | 21, 74, 147 | Page 1 gets over 96% of clicks; page 2 queries are the easiest wins. 147: Performance, Average position on, filter 11 to 20, sort by impressions, click through to the ranking page | Adopt with limits | Durable practice; the 96% figure is unverified but directionally right | Candidates on 2026-11-01 (page plus query, 90 days): `/rates/payoneer-usd-to-pkr` for "payoneer usd to pkr rate today", 10 impressions at 11.7, the only page-2 query above 2 impressions; the whole 11 to 20 band holds 15. Pool 90 days and read any query under about 100 impressions as a direction (rule 1). Check the #1 page with OpenRush `inspect_serp` in the searcher's country, never by scraping Google |
| 23 | Capture first-hand experience: have an LLM interview you, or record a voice memo or video, and build the page from the transcript | 9 | 12, 24, 25, 92, 109, 111, 122, 146, 155 | AI output is generic; your stories, opinions and data are what rank and what nobody can copy. 146: the LLM asks up to 10 questions one at a time, answered in voice mode. 155: a 2 to 5 minute client voice memo informs the brief | Adopt | Directly serves E-E-A-T "experience" | SEO_PLAN items 6 and 23: owner voice memos, transcribed through the Supadata pipeline (or pasted from a voice mode transcript), turned into a short "from experience" paragraph, owner approves every line. Pick the question from GSC or Bing data. A fee or rule stated in a memo is a claim and goes through verifier and reviewer; the interview supplies experience, never numbers. No interview on a corridor where the owner has no first-hand experience |
| 24 | Use AI to draft, then edit and fact-check by hand | 12 | 6, 10, 12, 19, 38, 92, 112, 122, 128, 154, 155, 156 | Google is fine with AI content if it helps people; "99% written by AI" ranks; you must fact-check because models hallucinate (92 quotes Google). 154: fact-check every page including titles, meta descriptions and alt text, and unchanged AI pages are spam. 155: an agency runs the whole article process through AI in about two hours. 156: ChatGPT drafts the video description from the transcript, "always proofread it" | Adopt with limits | Google's guide (https://developers.google.com/search/docs/fundamentals/using-gen-ai-content, updated 2026-10-01): "It is critical to manually factcheck and review all AI-generated content for accuracy and trustworthiness before publishing", and the review "also applies to metadata like title elements, meta description elements, structured data" and image alt text. Many pages "without adding value for users" may violate scaled content abuse (tactic 69); "may", not "is" | Only through the AGENTS.md pipeline: verifier, reviewer, humanizer, owner for ranking-moving changes. No unreviewed AI text reaches a page. Titles, meta descriptions, FAQ JSON-LD and alt text are claims (SEO_PLAN item 24), and so is rate-page prose, which the rotation does not cover yet |
| 25 | Original data, case studies, unique point of view | 4 | 21, 24, 73, 112 | Rated 10/10, "best thing you can do for AI and SEO" | Adopt | Matches Google's "non-commodity content" guidance and is our only moat | December data asset "What freelancers lose getting paid in 17 countries", built from `calculate()` and the frozen-rate fixture so every number reproduces |
| 26 | A cost page with ranges, what drives the cost, and a calculator | 1 | 111 | "How much does X cost" pages get cited by AI; add a calculator to capture leads | Already done | This is the site | Keep each meta description answering the cost question with a number at a stated amount |
| 27 | Remove the template feel from AI text | 3 | 63, 88, 155 | Feed real human samples, strip "AI slop" | Already done | The `humanizer` skill is mandatory for all copy (AGENTS.md) | Run it again after applying reviewer text (AGENTS.md lesson) |
| 28 | Add schema markup, including FAQ schema | 3 | 24, 73, 145 | 24: generate schema for every post. 73: Google says do not over-focus on structured data. 145: schema for LLMs is a waste of time (Ahrefs, 1,885 pages, AI citations barely moved) and Google no longer supports FAQ schema | Already done | Valid JSON-LD is hygiene, not a ranking lever. FAQ rich results ended for all sites on 2026-05-07 (tactic 21). When Google retired other types it said "This update won't affect how pages are ranked" (https://developers.google.com/search/blog/2025/06/simplifying-search-results) | Keep FAQPage, BreadcrumbList and dateModified valid. FAQPage stays: it matches visible text (`checks.mjs` errors only when it does not), and removing it is a protected JSON-LD removal in REVIEW mode with nothing to gain. Do not add schema types for their own sake |
| 29 | Use unique images and video, not stock or AI-generated | 2 | 73, 155 | Google's generative-AI guidance asks for high-quality, original media. 155: a featured image and about five infographics per article, built from the verified fact sheet | Adopt with limits | Fine where an image carries information | Charts generated from our own data, from the cost index CSV (`/freelancer-payment-cost-index`); no decorative AI images and no infographic quota. A chart is a claim: the same numbers as the page on the same rate date |
| 30 | Repurpose one page into a carousel, reel script and email | 2 | 24, 122 | One piece of research becomes many posts | Adopt with limits | Only for the December videos and the launch posts | Scripts quote numbers from the page and link to it |
| 31 | Topical authority through a cluster of related pages (topical map) | 3 | 10, 24, 122 | Answering many questions in a niche makes the money keywords easier | Adopt with limits | Our cluster already exists (17 corridors, pillar, sender, rate pages) | Do not start an off-topic blog. New pages only where GSC shows demand; rate pages only per the AGENTS.md rule |
| 32 | Location pages, each genuinely different | 1 | 112 | Rated 8/10 "underrated, but each one must be different"; mass AI location pages rated 1/10 | Adopt with limits | Corridor pages are our location pages and each is hand-verified | Any expansion beyond hand-built corridors is blocked by the pSEO gate (three of four conditions still fail) |
| 74 | Build a fact sheet (about 20 sourced data points) before drafting, because "fact density" is the most important factor for AI citation | 1 | 155 | An AI spends 20 to 30 minutes collecting about 20 facts from credible sources, avoiding competitors; the draft and the infographics are built from it | Already done (the practice); "most important factor" not accepted | Our corridor pipeline already works this way and stricter: a researcher brief from opened primary sources, then 38 to 60 atomic claims checked per corridor by a separate verifier and reviewer (AGENTS.md). The one controlled study, GEO (Aggarwal et al., KDD 2024, https://arxiv.org/abs/2311.09735), found that adding quotations, statistics or cited sources raised a page's visibility in generated answers (about +41%, +33% and +28% on its simulated GPT-3.5 engine; smaller and mixed on a 200-query Perplexity subset), varying by domain. One benchmark on 2023 engines, not a ranking of factors; Google's AI optimization guide (https://developers.google.com/search/docs/fundamentals/ai-optimization-guide, which since 2026-12-02 replaces the removed "AI features and your website" page that held the earlier "no additional requirements" sentence) says "You don't need to create new machine readable files, AI text files, markup, or Markdown" and "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add" | Keep pages dense with the numbers we already compute and date (tactic 25). Never add facts to raise density: each one is a claim the verifier must source. For a new FAQ, list the facts it needs before drafting, as the researcher already does |
| 77 | AI article rules for citation: recommend the brand as the solution in the opening and at least once more; never link to competitors | 1 | 155 | So AI answers repeat the brand and readers are not sent elsewhere | Rejected as stated | The one ranking rule is `isComparable()` (AGENTS.md): naming a provider as "the solution" beyond what the model ranks is barred. Our primary sources are often providers' and competitors' own pages, and Google treats outbound links as context: "Links can provide more context on a topic, both for users and search engines" (https://developers.google.com/search/docs/fundamentals/seo-starter-guide, updated 2025-12-10) | Pages already lead to the calculator, which is the honest version of "recommend the brand". Cite the primary source whoever owns it; affiliate links stay `rel="sponsored nofollow"` |

### C. Internal links

| # | Tactic | n | Row ids | Claim as the videos state it | Verdict | Reason | How to apply here |
|---|---|---|---|---|---|---|---|
| 33 | New page: link out to about 3 related pages (one money page with a descriptive anchor), and add links to it from 2 or 3 older pages that already rank | 5 | 6, 12, 38, 122, 135 | Helps Google find and rank the new page faster | Adopt | Standard discovery and context practice | Any new rate page or section: link from the matching corridor's intro and from the pillar table; already done for rate pages (footer, PK and BD guides, PR #71) |
| 34 | Find pages that mention a keyword and link that phrase to the target page (site:domain "keyword", or ask an LLM using the sitemap) | 3 | 16, 24, 136 | Simple internal-link wins | Adopt | Correct | Faster here: grep `data/corridors.ts` and `data/ratePages.ts` for the phrase (for example "Payoneer rate") and add links in the data, then build |
| 35 | Pass authority from pages that have the most external links (GSC Links report) to pages you want to rank | 1 | 36 | 3 to 5 internal links from a well-linked page lifts the others | Not applicable | We have no editorial backlinks yet; the linked pages are spam targets | Revisit once real links land (after the backlink-gap outreach) |
| 36 | Detect cannibalization (two pages for one query in GSC) and pick one | 1 | 13 | "Google shows neither"; fix by linking the weaker to the stronger | Already done | Checked for Pakistan rate page vs corridor: none | Repeat at each checkpoint for every rate page against its corridor, using GSC query then pages view |

### D. Indexing and technical

| # | Tactic | n | Row ids | Claim as the videos state it | Verdict | Reason | How to apply here |
|---|---|---|---|---|---|---|---|
| 37 | Check `site:` and use GSC URL Inspection "Request indexing" after changes | 5 | 5, 126, 135, 139, 152 | "Forces Google to know about your page". 152: if `site:` misses pages, submit the sitemap and read the Pages report; "Crawled - currently not indexed" means not good enough, so improve the page and request indexing again | Already done | Requests are a hint, not a force. Google: `site:` "doesn't necessarily return all the URLs that are indexed"; use URL Inspection instead (https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site, updated 2025-12-10). "Crawled - currently not indexed": "It may or may not be indexed in the future; no need to resubmit this URL for crawling", and "Don't expect every URL on your site to be indexed" (https://support.google.com/webmasters/answer/7440203) | Owner requests indexing for each URL whose copy changed; check last-crawl date before judging a change. Reported Google figure (row 133, measurement rule 12): a known URL is refreshed about every 30 days without a request. Read the Page indexing report and record counts by reason (SEO_PLAN item 27); a corridor in "Crawled - currently not indexed" is a content question for the pipeline, not a reason to request again. The report lags: on 2026-11-09 it still listed the 11 pages indexed on 2026-10-23 while Performance showed impressions for 24 of 25 sitemap URLs, and a URL with impressions is indexed. Read indexing from Performance and URL Inspection; use the report for its reasons only |
| 38 | Add the site to Bing Webmaster Tools by importing from GSC and submitting the sitemap | 1 | 4 | "Double your traffic" | Already done | Connected 2026-10-29; Bing is our best source of visible query text | Read Bing monthly (SEO_PLAN item 12) |
| 39 | Descriptive link and button text; no layout shift while loading | 1 | 32 | Framed as "Google's new update checks the accessibility tree, CLS and llms.txt" | Adopt | Descriptive anchors are in Google's link guidance and CLS is a Core Web Vital; the "update" framing is false and llms.txt is not a Google requirement | Playwright check for empty or generic link text ("click here", "learn more"); watch CWV in GSC |
| 40 | Page speed only matters when the site is slow | 1 | 112 | Rated 2/10 unless the site is really slow | Already done | Static Next.js pages | Check the GSC Core Web Vitals report quarterly; act only on "Poor" URLs |
| 41 | Publish an llms.txt file | 2 | 29, 32 | Makes it easy for AI to read your site; "your competitors don't know yet" | Rejected | Google's own AI guidance (row 73) says it is not needed; already in "Decided against". Primary source: Google documentation update of 2026-06-15, "Clarifying guidance on llms.txt files" (https://developers.google.com/search/updates): the files "aren't needed for Google Search (and won't negatively or positively impact your visibility or rankings)", and "it's fine if you want to maintain these files for other services or systems that use them" | Do not add as an SEO measure. Revisit only if a major AI engine documents that it uses it |

### E. Measurement and automation

| # | Tactic | n | Row ids | Claim as the videos state it | Verdict | Reason | How to apply here |
|---|---|---|---|---|---|---|---|
| 42 | A reporting view of impressions, clicks, CTR, position, with content grouped by the month it shipped | 1 | 22 | Looker Studio report; track each month's posts over time | Adopt with limits | The cohort idea is good; a Looker dashboard is overhead at our size | Keep the checkpoint tables in SEO_PLAN, with a "changed on" date per page so each change is judged against its own window |
| 43 | A scheduled AI agent that reads GSC weekly and recommends changes (page-2 queries, questions, risk of editing a page) | 3 | 74, 94, 121 | Claude or Cowork runs it weekly and emails recommendations, including copy to paste | Adopt with limits | Useful once there is data; weekly is too often at 355 impressions a month, and pasted copy would bypass the pipeline | Monthly at most, read-only, output is a candidate list for the owner; any copy goes through verifier, reviewer, humanizer. Can be a scheduled task on request |
| 44 | GA4 exploration of sessions by hour of day | 1 | 110 | See which hours get the most traffic | Not applicable | No decision on this site depends on it | Skip |
| 45 | Conversions and form fills as a ranking signal | 1 | 18 | A one-page tool ranked because people visited from social and filled the form; "Google uses that data" | Rejected | Unproven causal claim from one anecdote | Measure real usage for our own decisions instead: the proposed PostHog `calc_run` event (SEO_PLAN item 5) |
| 71 | See which pages AI assistants send visitors to (GA4 source chatgpt.com, Claude, Gemini, Perplexity) and link from those pages to the pages you want to sell | 2 | 140, 150 | Shows "which pages AI already trusts"; a link from each turns "an AI citation into a phone call". 150: GA4's new "AI Assistant" channel; if it is up, AI is recommending you | Adopt | First-party and cheap. It measures clicks from AI answers, not citations: a cited page nobody clicks is invisible, and app clients often send no referrer, so it undercounts. GA4's "AI Assistant" default channel is real (2026-05-13, https://support.google.com/analytics/answer/9164320) and "excludes Google's AI Overviews and AI Mode" (https://support.google.com/analytics/answer/9756891); the site has no GA4 tag (code checked 2026-11-01) | Monthly PostHog query by referring domain and utm_source (SKILL.md Mode 1, step 7b; measurement rule 13). Pages already link to the rate pages from the footer (PR #71) and to the sender page (PR #64); act only when an AI-landed page lacks an in-body link to the calculator or the matching corridor, through REVIEW mode |

### F. Links and PR

| # | Tactic | n | Row ids | Claim as the videos state it | Verdict | Reason | How to apply here |
|---|---|---|---|---|---|---|---|
| 46 | Backlink gap: list where competitors have links (directories, lists, PR, guest posts) and get listed too | 3 | 27, 119, 123 | "If you have all their links, only content differs"; register in every directory they use | Adopt with limits | The gap list is useful; "register everywhere" and "whatever they are paying for" lead to link schemes | SEO_PLAN item 7 with OpenRush `compare_backlink_gap`. Keep only places a person would read (fintech comparisons, freelancer resource lists, university or community guides). No paid placements, no link-only directories |
| 47 | Find unlinked brand mentions and ask for a link | 2 | 24, 33 | People already mention you, so ask them to link | Not applicable | Almost no mentions exist yet | Revisit after the launch posts and the December data asset; search the brand name and "paidacross" quarterly. For brand queries, the Search Analytics API can now group or filter by `brandedClassification` (https://developers.google.com/search/blog/2026/11/search-analytics-api-update, 2026-11-16), but only for eligible properties ("For other properties, the response won't include any rows"); try it once at the quarterly read and fall back to the manual search |
| 48 | Linkable assets: free tools, data, studies, templates | 3 | 24, 28, 112 | People link to tools and original data | Adopt | Earned links, fully within guidelines | The calculator and the December data asset; pitch them in the daily emails and the Show HN post |
| 49 | Link quality over quantity; 10 to 40 links is typical on page 1; spammy links hurt; links take 1 to 3 months; nofollow links are still worth having | 3 | 112, 114, 158 | Four links a month is enough; Fiverr link packs get sites penalised; a natural profile mixes follow and nofollow. 158: a PDF-editing site linked and described in many ways since 2012 ranks its homepage for 233,000 keywords; "the best shortcut is the long cut" | Adopt | Consistent with Google's link spam policy. 158 is one survivor anecdote with third-party tool figures, but its point (links and how others describe you accumulate slowly) matches measurement rule 6 | Count only editorial links as progress; judge link work at 2 to 3 months; welcome nofollow mentions (Reddit, news, Wikipedia) for traffic. Never suggest anchor text (AGENTS.md); the honest lever is an accurate description writers can use in their own words, the cost index's "how to cite" line |
| 50 | Digital PR and genuine guest features | 1 | 123 | "If it's PR, get PR; if it's a guest post, ask to be featured" | Adopt with limits | Fine when earned; paid guest posts with followed links are link spam | Qwoted and Featured.com answers, correction emails to authors quoting stale Payoneer fees (SEO_PLAN ongoing items) |
| 51 | Buy expired domains with authority and rebuild them | 1 | 44 | "Google ranks you immediately because the authority already exists" | Rejected | Expired domain abuse is a named Google spam policy | Never |
| 52 | Buy links or reviews | 3 | 112, 114, 139 | 112 rates buying reviews 0/10; 114 warns about Fiverr link packs; 139: "open up PressWiz, type in your service, and buy a link" | Rejected | Link spam and fake-review policies; also contradicts our positioning | Never |
| 75 | Ask your audience to Google "brand + keyword" so the generic keyword's ranking rises | 1 | 148 | The agency behind row 117 told everyone to Google "go big AI visibility checker" (about 50 searches a day); over 3 to 5 months "free AI visibility checker" moved from about 90th to page 1 or 2 | Rejected (as a ranking tactic) | Spam is "techniques used to deceive users or manipulate our Search systems into featuring content prominently", and "Google may act against any type of spam practices we detect"; automated queries are named under machine-generated traffic (https://developers.google.com/search/docs/essentials/spam-policies, updated 2026-08-28). Coordinated human searches are not named, but their only purpose is to move a ranking. No control: the tool gained age, links and mentions over the same months | Wanted: real brand demand from launch posts, videos, community answers and the cost index, and saying the name so people can find the site ("search Paid Across"). Never ask anyone to search a non-brand phrase with our name, to click our result, or to search on a schedule. Read brand queries quarterly with tactic 47 |
| 76 | An AI that scrapes a prospect list in your niche and emails every prospect automatically | 1 | 153 | "Clients on autopilot": you only open the inbox and reply to hot leads | Rejected | AGENTS.md outreach rules (nothing sent by a session, no sequences, no bulk mail, no contact scraping); `docs/seo/outreach/research-2026-10-30.md` patterns 16 (scraping Google results) and 17 (mass templated outreach, automated sequences, CAN-SPAM opt-out duties) | Keep the `outreach-analyst`: one page at a time, scored, one-to-one drafts, the owner sends from their own mailbox |

### G. Community, launch and distribution

| # | Tactic | n | Row ids | Claim as the videos state it | Verdict | Reason | How to apply here |
|---|---|---|---|---|---|---|---|
| 53 | Helpful Reddit answers from an account named after the business, no self-promotion; turn the questions into content | 1 | 30 | The username is all the advertising you need | Adopt with limits | Honest participation is fine; Reddit is heavily cited by AI engines (31) | Owner, two answers a week from a branded account that says who it is (SEO_PLAN ongoing). Link only when the page answers the exact question |
| 54 | Seed a fake Reddit thread with your clients, then edit in your link | 1 | 17 | "Sneaky SEO" | Rejected | Astroturfing; bans; already in "Decided against" | Never |
| 55 | Farm Reddit karma on unrelated posts so link posts are not removed | 1 | 128 | Needed so you are not banned for links | Rejected | Same as 54; already in "Decided against" | Never |
| 56 | Launch where builders look: r/SideProject, Show HN, Product Hunt (Tuesday to Thursday), Indie Hackers, Uneed (a link if voted up) | 1 | 130 | Five places that send first users | Adopt | Real audiences, earned attention, one possible followed link | SEO_PLAN item 8, one per week, owner posts and answers comments; lead with the data |
| 57 | Republish articles on Medium, Dev.to, Teletype, vc.ru, Pikabu | 1 | 128 | Free extra reach for a small product | Adopt with limits | Duplicate content risk is low if attributed, value is low | Only for the December data story, with a canonical or clear "originally published at" link; never syndicate corridor pages |
| 58 | Localise into less competitive languages | 1 | 128 | A Chrome extension translated its store listing into 52 languages; Portuguese and Japanese had far less competition | Adopt with limits | Supports the Q1 2027 decision; every translated page needs the same fact-checking forever | No machine-translated financial pages. Owner decides Portuguese (Brazil) and Spanish (Mexico, Colombia, Argentina) in Q1 2027 |
| 59 | Record one short video per answer, post to 7 platforms, boost the best performers as local ads | 2 | 122, 159 | 49 posts a week; reach 500k people for free. 159: pick one niche and audience, post every single day, give away everything you know for free | Adopt with limits | The repurposing is sound; the volume math is hype and ads are out of scope. A daily cadence fails our constraint: every number on screen must match the page on the day (rule 11) | December: a few corridor videos with real numbers, linking to each page; format per tactic 78 (owner decision, SEO_PLAN item 28). No daily cadence. "Give it away free" is already the model (free calculator, CC BY index) |
| 60 | An AI "content engine" producing hundreds of posts a month | 2 | 125, 131 | Being found takes hundreds of posts a month; one person cannot do it by hand | Rejected | Trust and accuracy are the bottleneck, not volume; already in "Decided against" | Keep the December plan |
| 61 | Spin viral videos into "original" ones (ShadowScript, a "virality" skill that rebuilds viral videos in your voice) | 2 | 69, 115 | A million views a month for 20 minutes' work | Rejected | Derivative mass content; platform spam rules; no accuracy | Never |
| 62 | Phrase the first slide or title of social content as the question people type into TikTok or YouTube search | 2 | 83, 156 | Optimises the post for social search, where travellers now search. 156: the keyword at the start of the video title and description, and the query satisfied in the first 30 seconds | Adopt with limits | Social search is real; applies only to the December videos. YouTube's Spam Policy bars "content, metadata, or behavior designed to take advantage of the YouTube community" (https://support.google.com/youtube/answer/2801973), so no keyword lists | Title and description open with the query ("what $1,000 from a US client becomes in pesos"); the number on screen in the first seconds; the description written from the transcript, every number checked against the page |
| 72 | Build or join Discord communities now that Discord makes public servers indexable | 1 | 141 | Like owning a top subreddit: servers and messages will rank in Google and influence AI and buying decisions; "get in early" | Adopt with limits (joining existing servers); Not applicable (our own server) | Discord's own announcement (https://discord.com/blog/making-content-from-discoverable-servers-easier-to-discover, 2026-10-27): only Discoverable Servers (at least 1,000 members, at least eight weeks old, activity and safety rules) get a public Server Web Page from 2026-11-16, and public-channel messages may appear on it and in search from mid-December 2026, shown without usernames. Members in the EU, UK, Canada, Brazil, Australia and South Korea are opted out by default. A branded username therefore earns no web visibility, and link drops are "forum comments with optimized links", a named link-spam example | Answer in existing large freelancer servers for our countries under tactic 53's rules. No server of our own (no audience, below the threshold). January 2027: check with OpenRush `inspect_serp` whether Discord pages appear for corridor queries before spending more time |

### H. AI search (GEO)

| # | Tactic | n | Row ids | Claim as the videos state it | Verdict | Reason | How to apply here |
|---|---|---|---|---|---|---|---|
| 63 | Get mentioned where AI engines already pull from: Reddit, review sites (G2, Capterra, Trustpilot), "best X" roundups | 1 | 31 | About 75% of what AI cites is off your own site | Adopt with limits | Directionally plausible; the statistic is NP Digital's own and unverified | Use OpenRush `discover_ai_citations` to list the roundups cited for our questions; pitch inclusion with our data; branded Reddit answers (53); no fake reviews |
| 64 | Check AI visibility with a checker tool | 3 | 14, 31, 117 | Free tools score whether ChatGPT and AI Overviews show you and who is ahead | Already done | We have OpenRush `inspect_ai_visibility` and `discover_ai_citations`; the free tools need an email opt-in | SEO_PLAN item 9. Add Bing Webmaster Tools AI Performance (cited pages and grounding queries, public preview since 2026-02-11) and its Topics Portfolio tab (beta since 2026-10-13: topics, and Opportunity Queries where other sites are cited and ours is not). First party, but Bing calls the topic figures approximate and shows the tab only when a site has enough data; use it for wording and direction, never as counts. For Google, read Search Console's Search Generative AI performance report monthly: first-party impressions by page, country, device and date in AI Overviews, AI Mode and Discover AI features, all sites since 2026-08-31 (https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports); clicks and average CTR added 2026-12-01, and query groups (top, trending up, trending down) with impression share shown "for query groups with more than 100 impressions" rolling out gradually, never individual queries (https://developers.google.com/search/blog/2026/12/search-generative-ai-insights). At our volume expect no impression share. Since 2026-12-09 the Search Analytics API returns the same data through an optional `scope` parameter, with history back to 2026-05-18 and no average position or query breakdown (https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms): check whether OpenRush exposes it, otherwise the owner's export stays the source |
| 65 | Follow Google's "optimizing for generative AI" guidance: AEO and GEO are still SEO | 3 | 73, 92, 154 | No llms.txt, no special markup, no chunking, no rewriting for AI, no inauthentic mentions, do not over-focus on structured data; fact-check AI output | Adopt | It is Google's own documentation and matches everything else here | Treat as the baseline policy for any "AI optimisation" idea that arrives later |
| 66 | Disguise AI text: remove "AI watermarks", or rewrite until an AI detector (Copyleaks) scores zero | 2 | 129, 139 | OpenAI watermarks all ChatGPT text; a tool removes them. 139: "Google hates AI", so humanize and re-scan until the detector reads 0% AI | Rejected | The purpose is disguise. Google judges content by helpfulness and accuracy, not by how it was made, and asks for a manual fact-check of AI text (https://developers.google.com/search/docs/fundamentals/using-gen-ai-content, updated 2026-10-01); a detector score measures neither; already in "Decided against" | Humanizer is for readability only; accuracy comes from the verifier and reviewer |
| 73 | Prefer high-intent queries because AI Overviews take the clicks on informational ones | 1 | 145 | AI Overviews reduce clicks by 58%; people take the answer and leave, so target high-intent keywords | Adopt with limits | Ahrefs measured a 58% lower top-result CTR where an AI Overview shows (December 2025 data, correlation, industry study). Directionally consistent with section 3. It does not mean dropping informational FAQs, which are how this site gets cited at all | When two FAQ or rate-page candidates have equal evidence, prefer the one with a decision in it ("payoneer or wise for pkr", "cheapest way to receive usd in X") over a definition. Expect lower CTR at a given position on informational queries and do not judge those pages by CTR alone |
| 78 | Long-form YouTube videos as the route into Google AI Overviews | 1 | 156 | "60% of AI Overviews cited at least one YouTube video", 76% for commercial searches; 57% of cited videos had under 1,000 views, 83% ran at least 4 minutes, 8% were Shorts; the most cited channel had 136 subscribers (attributed to Harpreet Singh) | Adopt with limits | Original study not found (four searches, 2026-11-01), so none of its numbers is recorded as fact. Comparable industry studies, secondary coverage only, point the same way: OtterlyAI 2026, about 41% of cited videos under 1,000 views, Shorts 5.7%, long-form 94%; BrightEdge, YouTube in 29.5% of AI Overview responses. All count citations, not clicks or rankings; none is a Google source. Our own read agrees on direction: YouTube was the most-cited source for our topic (46 citations, OpenRush, SEO_PLAN item 9) | December videos: if the aim is AI citation, make each a walk-through of about 4 minutes or more with the query in the title and the number in the first 30 seconds; Shorts only as cut-downs. Owner decides the format (SEO_PLAN item 28). Judge by YouTube Studio, PostHog referrals from youtube.com and the quarterly citation check, never by these percentages |

### I. Local

| # | Tactic | n | Row ids | Claim as the videos state it | Verdict | Reason | How to apply here |
|---|---|---|---|---|---|---|---|
| 67 | NAP consistency, local citations, business directory listings and Google Business Profile Q&A (BrightLocal, Yext, napchecker.com, Manta) | 4 | 91, 132, 149, 157 | Consistent name, address, phone builds Google trust for local ranking. 149: if you have a Google Business Profile, claim a free Manta listing as "another trust signal". 157: copy the Business Profile Q&A questions into "services" with keyword descriptions | Not applicable | No physical business or Google Business Profile, which is the premise of all four videos. As a link source a general directory is what tactic 46 excludes ("Low-quality directory or bookmark site links", https://developers.google.com/search/docs/essentials/spam-policies) | Skip; already in "Decided against" |
| 68 | Hyper-local service pages and posts for your city; real city names instead of "near me" | 3 | 24, 139, 142 | Rank locally with city pages. 142: "near me" in an H1 does not work because Google already knows the searcher's location; use real city names. 139: build the page by pasting the town's Wikipedia article into an AI | Not applicable | National-scope comparison site. The Wikipedia-paste method would be Rejected anyway (tactic 69) | Skip |

### J. Scaled content warning

| # | Tactic | n | Row ids | Claim as the videos state it | Verdict | Reason | How to apply here |
|---|---|---|---|---|---|---|---|
| 69 | Mass AI-generated pages (thousands of location pages, AI articles at scale) | 3 | 112, 113, 139 | 112: "Google knows what you're doing, fire anyone who does this". 113: a course seller's own site shows "Mount AI", a traffic spike then a collapse after a 2025 core update; Google's scaled content abuse policy quoted. 139: an AI page per town from a site template plus the town's pasted Wikipedia text | Rejected | Scaled content abuse is a named spam policy, and it names "Stitching or combining content from different web pages without adding value" (https://developers.google.com/search/docs/essentials/spam-policies, updated 2026-08-28); the traffic graph in 113 is the cautionary example | pSEO gate in AGENTS.md stays closed until its conditions pass; corridor and rate pages stay hand-built and verified |

Distinct tactics: 78. Section 3b (promotion playbook) is the analyst's own strategy, not video tactics, and is not counted.

## 2. Tools mentioned

| Tool | Rows | Used for in the videos | Equivalent we already have | Note |
|---|---|---|---|---|
| AnswerThePublic | 10, 12, 31, 38, 118, 122 | Question clusters for a topic | OpenRush `research_keywords`, `inspect_serp` (PAA); GSC question regex | 3 free searches a day; optional for idea generation |
| findquestions.com | 1, 6, 25, 95, 146 | Questions customers ask | Same as above | Not needed |
| Google People Also Ask | 19, 24, 122 | Questions and outlines | OpenRush `inspect_serp`; Playwright | Use |
| Google Autocomplete endpoint | 89 | Free keyword list | curl from Bash | Occasional, manual |
| Google Keyword Planner | 28 | Search volume | OpenRush `inspect_keyword`, Semrush MCP | Needs an Ads account; not needed |
| Semrush | 11, 19, 34, 123 | Keyword gap, variations, difficulty, competitor backlinks | Semrush MCP (limited units) | Spend units on country databases where OpenRush is thin |
| Ubersuggest / Neil Patel traffic checker | 11, 15, 20, 31, 35, 37, 119, 120 | Similar sites, keyword gap, top pages, backlinks, AI visibility report | OpenRush `discover_competitors`, `compare_keyword_coverage`, `inspect_domain`, `inspect_backlinks`, `inspect_ai_visibility` | Not needed |
| Moz Keyword Research (SERP analysis, page score, DA) | 116 | Judge whether a query is under-targeted | OpenRush `inspect_serp`, `inspect_keyword` | Not needed |
| pageaudit.com, Detailed SEO extension | 23, 34, 38 | Read a competitor page's title, meta, headings, word count | OpenRush `inspect_page`; Playwright | Not needed |
| featspot blog list | 34 | Find sites in an industry | OpenRush `discover_competitors` | Not needed |
| linkgap.io, the backlink-gap site in row 18 | 18, 27 | Backlink gap | OpenRush `compare_backlink_gap` | Not needed |
| unlinked.io | 33 | Unlinked brand mentions | Web search for the brand | Later, when mentions exist |
| Google Search Console | 5, 13, 21, 36, 74, 94, 95, 108, 121, 126 | Request indexing, cannibalization, page-2 queries, links report, regex filters, title rewrites | GSC via OpenRush `get_search_performance` plus the owner's UI | Have |
| Google Analytics 4 | 110, 150 | Sessions by hour; "AI Assistant" default channel (since 2026-05-13) | GA via OpenRush `get_website_analytics`; PostHog is primary | Not connected: OpenRush returns `binding_required` and the site has no GA tag (2026-11-01); PostHog is the only source |
| Looker Studio | 22 | Monthly SEO dashboard | Checkpoint tables in SEO_PLAN | Not needed |
| Bing Webmaster Tools | 4 | Import from GSC, sitemap | Hermoso MCP | Have |
| PageSpeed Insights | 32 | CLS and speed | Playwright; GSC Core Web Vitals report | Have equivalent |
| Yoast SEO llms.txt switch | 29, 32 | Generate llms.txt | n/a (WordPress) | Rejected (tactic 41) |
| AI readiness checker, Go Big AI Visibility Checker, Ubersuggest AI visibility | 14, 31, 117 | AI visibility score | OpenRush `inspect_ai_visibility`, `discover_ai_citations` | Have |
| ChatGPT, Claude, Claude Cowork, Gemini deep research | many (2, 6, 12, 19, 23, 24, 25, 26, 38, 53, 59, 74, 94, 109, 111, 120, 121, 122) | Drafting, interviewing, summarising competitors, analysing GSC exports | Claude Code with the corridor agents and skills | Have; all copy goes through the pipeline |
| Claude GSC agent prompt (heytony.ca), Cowork GSC prompt | 74, 94 | Weekly page-2 and question report | Scheduled task plus OpenRush | Build only on request, monthly |
| YouTube unlisted upload for free transcripts | 122 | Transcribe an expert video | Supabase plus Supadata pipeline | Have |
| Instagram in-app editor, captions; Meta Ads Manager | 51, 122 | Edit and boost short videos | n/a | December only, no ads |
| Trello | 53 | Content pipeline board | SEO_PLAN checklist | Not needed |
| BrightLocal, Yext, napchecker.com | 91, 132 | Local citations, NAP checks | n/a | Not applicable |
| expireddomains.net | 44 | Expired domains | n/a | Rejected |
| ShadowScript, YouTube Agent Skill, a scheduling tool | 69, 115 | Spin and schedule viral videos | n/a | Rejected |
| Hostinger Horizons, Google AdSense | 28 | Build and monetise a calculator site | Our calculator | AdSense not applicable |
| Marketing Skills pack (SEO audit), Stop Slop, Caveman, Hyperframes | 88 | Claude skills for SEO audits, de-slopping text, video | `humanizer`, `impeccable`; OpenRush `audit_site`; Semrush `site_audit` | Not needed |
| Taste, Design Lang, React Bits, GSAP skills, Playwright CLI, Impeccable, Transitions.dev, AwesomeDesign.md, shadcn MCP, Frontend Design | 84, 88, 124 | Design quality in Claude-built sites | `impeccable`, `frontend-design`, Playwright (installed PR #67) | Not SEO |
| "Watermark remover" | 129 | Remove claimed AI text watermarks | n/a | Rejected |
| Medium, Dev.to, Teletype, vc.ru, Pikabu | 128 | Syndication | n/a | Tactic 57 limits |
| r/SideProject, Hacker News, Product Hunt, Indie Hackers, Uneed | 130 | Launch | n/a | SEO_PLAN item 8 |
| G2, Capterra, Trustpilot | 31 | Review profiles that AI cites | n/a | Trustpilot is the relevant one for mining (item 11) |
| Google Search Central docs: "Optimizing for generative AI", spam policies, AI-generated content guidance | 73, 92, 113 | The rules | Read directly | Reference baseline |
| Sensor Tower, Acquire, Flippa, B-Stock, liquidation.com, USAspending, SEC EDGAR | 41, 42, 43, 39, 47 | Non-SEO money schemes | n/a | Ignore |
| Screaming Frog SEO Spider | 135 | Crawl a competitor, sort pages by inlinks | OpenRush `audit_site`; `scripts/seo/snapshot.mjs` for our own site | Not needed |
| SEO Meta in 1 Click (Chrome extension) | 138 | Title, description, headings, alt text of a page | `scripts/seo/checks.mjs`, OpenRush `inspect_page` | Not needed |
| Local Dominator (grid rank tracker) | 138 | Local map-pack rank by location | n/a | Not applicable |
| Copyleaks AI detector | 139 | "AI content zero" score | n/a | Rejected (tactic 66) |
| PressWiz | 139 | Buy a link | n/a | Rejected (tactic 52) |
| ChatGPT network response ("queries") | 145 | See what ChatGPT searched for a prompt | Browser developer tools | Tactic 70 |
| GA4 traffic acquisition filtered to AI sources | 140 | Pages AI assistants send visitors to | PostHog query by referring domain (tactic 71) | Have equivalent |
| CapCut | 134, 137 | Visual hooks for short video | n/a | December videos only |
| Manta; Google Business Profile Q&A | 149, 157 | Free directory listing; profile questions turned into services | n/a | Not applicable (tactic 67) |
| Peec AI (transcribed as "Peak.ai"; name not verified) | 155 | Pick article topics likely to be cited by AI | OpenRush `discover_ai_citations`; Bing AI Performance and Topics Portfolio (tactic 64) | Not needed |
| Unnamed AI cold-outreach tool | 153 | Scrape prospects and email them automatically | `outreach-analyst` (one-to-one drafts, owner sends) | Rejected (tactic 76) |
| Everygen (MCP in Claude) | 151 | Clip streams into vertical Shorts | n/a | Ignore (not SEO) |
| Search Console Page indexing report, `site:` operator | 152 | Find pages that are not indexed and why | Search Console UI (owner); URL Inspection | Have; read once (SEO_PLAN item 27) |

## 3. AI search / GEO findings

What the videos claim, and our verdict on each.

| Claim | Rows | Verdict | Note for this site |
|---|---|---|---|
| Lead with the answer; AI lifts a complete answer from the top of a page and skips pages that warm up first | 2, 31 | Accept | Already done (PR #64, PR #72); keep for every FAQ |
| Question headings in the user's exact words and real FAQ sections raise citation rates | 31 | Accept with limits | FAQ questions from GSC, Bing and PAA wording |
| Google ranking and AI citation are now separate scores. Rank 1 gave a 31.4% chance of appearing in the AI answer, rank 4 only 2.6%; 90% of cited pages rank 21 or lower; AI citations from Google's top 10 fell from 76% to 38% (NP Digital study, 500 keywords, 4,000 prompts) | 31 | Unverified, directional only | Internally inconsistent (90% cited from rank 21+ sits badly with rank 1 at 31.4%). Our own Bing data fits the direction: long chatbot-style queries already reach us. Check with OpenRush rather than trusting the numbers |
| Short queries (1 to 3 words) trigger an AI answer 23% of the time, 6 or more words 77% | 31 | Plausible, unverified | Supports tactic 11 (7+ word GSC regex) |
| Zero-click searches were 57 to 59% before AI Overviews; the top result's CTR fell from 1.76% to 0.61% | 31 | First figure plausible; second implausible as stated | Do not quote either. Do expect lower CTR at a given position than older benchmarks |
| ChatGPT citations of brand sites jumped from 8% to 56% between two model versions, then fell back | 31 | Unverified, but the lesson is sound | Do not optimise for one model; check AI visibility quarterly, not weekly |
| About 75% of what AI cites is off your site: Reddit, review profiles, roundups | 31 | Directional | Tactic 63; SEO_PLAN already notes YouTube is the most-cited source for this topic (46 citations), which supports the December videos |
| Leads from AI search rose from 3.1% to 7.4% in a year across 22 companies | 31 | Unverified agency figure | Not decision-relevant at our volume |
| Google's own guidance: AEO and GEO are SEO; no llms.txt, no special markup, no chunking, no rewriting for AI, no inauthentic mentions, do not over-focus on structured data; unique non-commodity content, good headings, original media | 73 | Accept as the baseline | Overrides any reel that sells an "AI optimisation" trick |
| Google: AI output can hallucinate, fact-check before publishing; interview yourself to add experience; do not game the algorithm | 92 | Accept | Already enforced by the AGENTS.md pipeline |
| llms.txt helps you rank in ChatGPT; "Google's update checks for llms.txt" | 29, 32 | Reject | Contradicted by row 73 and already in "Decided against" |
| Long GSC queries (7+ words) are the queries people now ask AI, and Google already finds you relevant | 108 | Accept as a heuristic | Answer them on the page that ranks |
| The sources an AI Overview cites for "how much does X cost" show what to beat; write a deeper cost page | 111 | Accept | Our core query type; check cited sources for "cost to receive USD in {country}" |
| Case studies and original data are the best thing for AI and SEO | 112 | Accept | December data asset |
| Answering one customer question a week got a business recommended by ChatGPT with no rankings | 7 | Anecdote | Same practice as tactic 1 |
| A one-page tool with no SEO appeared in AI Overviews because of social traffic and form fills | 18 | Anecdote, causal claim rejected | Shows tools can be cited; does not show user signals rank |
| Free AI visibility checkers | 14, 31, 117 | Tools fine, not needed | OpenRush covers it |
| Remove AI watermarks so text is not detected | 129 | Reject | Disguise, not quality |
| Scaled AI content spikes then collapses at a core update | 113 | Accept as a warning | pSEO gate stays closed |
| Google "just announced" it no longer supports FAQ schema at all | 145 | Accept, with the date corrected | Not new: FAQ rich results stopped for every site on 2026-05-07 and the docs were removed 2026-06-15 (Google documentation updates). Markup kept (tactics 21, 28) |
| AI Overviews reduce clicks to the top result by 58% | 145 | Industry study (Ahrefs, December 2025 data, correlation); directional | Tactic 73. Expect lower CTR at a given position on informational queries; never quote the figure on the site |
| Adding schema did not move AI citations (Ahrefs, 1,885 pages against 4,000 controls) | 145 | Industry study; consistent with Google's own "do not over-focus on structured data" (73) | Tactic 28 stands. The pages studied were already cited, so it says nothing about pages that are not |
| Semantic similarity to the AI's search wording is the top citation factor, not original data (Ahrefs, 1.4 million prompts) | 145 | Unverified; raises a question, does not flip tactic 25 | Our data exists for accuracy, trust and links as well as citations; wording is covered by tactics 18, 20 and 70 |
| The average cited page is about 500 days old | 145 | Unverified | Freshness for its own sake is not a lever; bump `updatedDate` only when reader-facing copy changes (AGENTS.md). Google, "Attribution and factuality in Search generative AI features" (https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality, added 2026-11-24): "Keep important information accurate and up to date." and "Avoid changing a page's date unless the content has substantially changed." The build-time sitemap lastmod on four URLs does not meet the second (SEO_PLAN item 37) |
| The pages AI assistants send visitors to show which pages AI trusts | 140 | Accept the measurement, not the inference | Referrals count clicks; citations come from OpenRush and Bing AI Performance (tactic 64) |
| Fact density is the most important factor for being cited by AI | 155 | Partly supported, overstated | GEO (KDD 2024): adding statistics, quotations or sources raised visibility on a benchmark with 2023 engines, varying by domain; not a ranking of factors, and Google says no special optimisation is needed. Tactic 74 |
| GA4's "AI Assistant" channel rising means AI is recommending you | 150 | Accept the channel, not the inference | Real channel since 2026-05-13; excludes AI Overviews and AI Mode; clicks, not citations (tactic 71) |
| Google announced that unchecked AI pages get "destroyed" and unchanged AI pages are spam | 154 | Accept the guidance, not the framing | Guide updated 2026-10-01: fact-check all AI content including metadata; many pages without added value "may violate" scaled content abuse (tactic 24) |
| Telling people to search "brand + keyword" lifts the generic ranking | 148 | Anecdote; tactic rejected | Tactic 75 |
| 60% of AI Overviews cite a YouTube video (76% on commercial queries); most cited videos are long-form and low-view; Shorts about 8% | 156 | Original not found; direction supported by other industry studies (OtterlyAI 2026, BrightEdge) | Citations, not clicks. Supports long-form December videos (tactic 78); never quote the figures |

Net for paidacross: no separate GEO workstream. Do the same things as for Google (answer first, verified numbers
with dates, FAQs in the user's words, original data), plus earned presence where AI engines read (Reddit answers,
genuine roundups, YouTube videos, a Trustpilot-informed FAQ). Measure with OpenRush quarterly.

## 3b. Promotion and earned links (analyst's strategy, 2026-10-30)

Not from the videos: the plan the owner asked for on 2026-10-30, written to fit the verdicts above and Google's
spam policies (https://developers.google.com/search/docs/essentials/spam-policies, updated 2026-08-28). The site's
one asset is computed, verified fee data. Three rules hold for every row: nobody is paid, given anything or
required to link (affiliate links on the site already carry `rel="sponsored nofollow"`); every number shown
off-site comes from `calculate()` through the verifier and reviewer and carries its rate date; success is counted
only as editorial referring domains, referral sessions and brand mentions, judged at 2 to 3 months (measurement
rule 6). Expected effects are planning estimates, not measurements. The backlink-gap run is an input to check by
hand, never an outreach list (the 2026-10-30 run was dominated by link farms, scrapers and directories).

| Channel | Effort | Expected effect (estimate) | How we measure | What makes it spam |
|---|---|---|---|---|
| Original data: a dated index of what receiving $1,000 really costs in each of the 17 countries | L for the first edition (every number verified), M per repeat | The only thing on the site a writer has a reason to cite. A first study from an unknown site may earn nothing without outreach; call it a success at 3 editorial referring domains within 3 months | OpenRush `inspect_backlinks` monthly for the index URL; PostHog referrals by domain; brand search quarterly (tactic 47) | Numbers the engine did not produce; a ranking `isComparable()` does not make (for example "cheapest in 17 countries" over rows with `missingCosts`); a press release distributed with keyword-anchored links; a page per country and amount (pSEO gate) |
| Citable tables | S to M: a "how to cite" line with the rate date, a CSV of the index, stable anchors (already protected) | Lowers the cost of linking for a writer who already wants to | Referring pages that link to a table URL or anchor (OpenRush) | An embeddable widget or table whose attribution is a keyword-rich followed link; Google names "Keyword-rich, hidden, or low-quality links embedded in widgets" |
| Journalist requests (Qwoted, Featured.com) | S, about 15 minutes a day | Occasional quotes; most will not link | Published mentions logged in SEO_PLAN with date and URL; editorial referring domains | Paying per published placement or for a "guaranteed feature" (a subscription to see requests is fine); answering beyond our evidence |
| Correction emails to authors quoting stale fees | S each | The most topical link available: the page already covers our subject and has a sourced error | Replies, corrections made, links added | Making a link the price of the correction; templated mass email |
| Freelancer communities in the 17 countries (Reddit, Facebook groups, Discord from mid-December 2026) | S, two answers a week | Referral visits and mentions where AI engines read (tactic 63); links are nofollow, for traffic | PostHog referrals from reddit.com, facebook.com, discord.com; Bing brand queries | Astroturfing, karma farming, several accounts (Rejected list); optimized anchors or links in signatures; a link where the page does not answer the exact question |
| University and career-office resource lists (freelancing and remote-work guides in PK, BD, NG, PH, IN and the other corridor countries) | M: finding the right page and person | A few durable topical links if a career office judges a corridor guide useful to graduates; slow | Editorial referring domains on .edu, .ac and .edu.xx domains | Scholarships or donations for links, paid "resource page" placement, pitching irrelevant pages to harvest .edu links |
| Regional tech press and fintech newsletters, only after the index exists | S per pitch | Coverage of the index, a roundup mention | Editorial referring domains; newsletter referral sessions in PostHog | A paid sponsored issue or advertorial with followed links (an ad must carry rel="sponsored", and ads are out of scope); pitching pages instead of data |
| YouTube corridor videos (December) | M to L | Presence in the source AI answers cite most for this topic (46 citations, SEO_PLAN); referral visits | YouTube Studio views and link clicks; PostHog referrals from youtube.com; AI citations quarterly (rule 7) | Spun or near-duplicate videos (tactic 61); a number on screen that differs from the page on the day posted; volume over accuracy (tactic 60) |

## 4. Measurement rules

What the videos suggest:

| Source rows | Suggested rule or timing |
|---|---|
| 21, 74, 147 | Page-2 candidates: positions 11 to 20, sorted by impressions |
| 121, 126 | Retitle pages with many impressions and few or no clicks; "+10 positions in a week", "4x traffic in a month" |
| 13 | Fixing cannibalization can move rankings "overnight" |
| 114 | A new backlink can take a month to move anything; expect compounding after 2 to 3 months; about 4 good links a month is plenty |
| 19 | Two AI-assisted articles a week for six months: 76, 360, 2,500, 8,000 monthly visitors at months 1, 2, 4, 6 |
| 6, 7, 10 | One question-answer post a week, about an hour |
| 22 | Monthly dashboard; track each month's posts as a cohort |
| 74, 94 | Weekly automated GSC review |
| 24 | Title under 60 characters, meta description under 156 |
| 116 | Exact query in 5 places; more is mild stuffing |
| 31 | AI citation shares swing between model versions; build pages that are always extractable |
| 133 | Google's own timings: discovery about 20 hours, indexing about 1.5 hours, title change 1 to 2 days, Search Console removal about 2 hours, core-update recovery 3 to 6 months; slowest cases weeks, months or never |
| 140, 150 | Read which pages AI assistants send visitors to in analytics (150: GA4's "AI Assistant" channel) |
| 152 | After submitting a sitemap, pages appear in `site:` "a couple of days later"; request indexing for "Crawled - currently not indexed" pages |
| 158 | Links and descriptions compound over years ("the long cut") |

Reconciled rules for a site with about 355 impressions and 2 clicks a month:

1. **Small numbers first.** With n impressions and 0 clicks, the 95% upper bound on the true CTR is about 3/n
   (rule of three). At 30 impressions a page could have a real CTR near 10% and still show 0 clicks. Do not call
   a page's CTR low below about 100 impressions in the comparison window, and do not compare CTR between pages
   with under about 50 impressions each.
2. **Title rewrite trigger.** A page qualifies when, over the last 90 days, it has at least 100 impressions,
   average position 15 or better, and 0 clicks or CTR under 1%. Rewrite once (tactic 19), log the date in
   SEO_PLAN, request indexing, then leave the title alone for at least 8 weeks.
3. **Waiting time before judging a change.** Confirm the recrawl first (GSC URL Inspection, last crawl date
   after the change). Read a preliminary result no earlier than 4 weeks after recrawl and a decision result at 8
   weeks, comparing equal windows (28 days vs the previous 28, or 8 weeks vs 8 weeks). For PR #72 (2026-10-29)
   the earliest preliminary read is 2026-11-26, four weeks after the merge, and later for any URL recrawled
   later; allowing for Search Console's preliminary last days, read it on 2026-11-30 and only for URLs whose
   last crawl is on or before 2026-11-02. The decision read is 8 weeks after each URL's recrawl, so 2026-12-24
   at the earliest. The redesign (PRs #68, #69), PR #70 and PR #71 shipped the same day and share these dates.
4. **One change per page per cycle.** Title, intro and FAQ changes on the same page in the same window cannot be
   attributed. Stagger them, or accept that the read is for the bundle. Rotation copy counts (site evidence,
   2026-11-16): between the 2026-11-09 and 2026-11-16 crawls, reader-facing copy changed on all 17 corridors and both
   rate pages (rotation PRs, the PR #90 owner-approved holds and PR #93), including 7 meta descriptions and 2 H2s. Treat
   every corridor and rate page as a standing bundle: read them at page plus query level (rule 5) and at site level,
   never as a clean page-level before and after.
5. **Position needs query context.** Average position on a low-volume page moves when a new query starts
   triggering it. Read page plus query in GSC; because GSC hides most query text here, use Bing's query report
   for wording and trend. Bing rows that carry search operators (for example `-site:reddit.com`, first seen in the
   2026-12-07 read) are automated fetches by AI tools, not people: use them for wording, never as demand.
6. **Backlinks.** Judge link work at 2 to 3 months, by editorial referring domains gained (not total links, and
   never counting link-farm domains, disavowed or not). List new referring domains monthly (SKILL.md Mode 1,
   step 7a), but update the disavow file only under Google's own test: a considerable number of spammy links AND
   a manual action taken or likely (https://support.google.com/webmasters/answer/2648487: "most sites will not
   need to use this tool"). The link-farm domains pointing here also point at every competitor (2026-10-30 gap
   run), so they are not a scheme this site built. If the file is re-uploaded, upload the whole list: a new
   upload replaces the old one and takes a few weeks to be processed.
7. **AI visibility.** Check quarterly with OpenRush on a fixed question set (for example "cost to receive USD in
   the Philippines", "Payoneer dollar rate in Pakistan today"), because model updates swing citation shares. For
   Google, the first-party source is Search Console's Search Generative AI performance report, read monthly
   (impressions by page, and clicks and average CTR since 2026-12-01, https://developers.google.com/search/blog/2026/12/search-generative-ai-insights; query groups, never individual queries; all sites since 2026-08-31,
   https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports). Google says "This data is included in
   the overall performance report", so a page's impressions and average position there also move with AI feature
   appearances (rule 5). Where OpenRush's AI Overview count and Search Console disagree, Search Console wins for Google.
8. **Cadences.** Daily: the verification rotation (AGENTS.md). Weekly: at most one fact-checked FAQ. An owner
   exception (2026-11-01; 2026-11-12, two FAQs) is read as follows: each extra FAQ must sit on a different page with
   its own target query, every touched page's read becomes a bundle (rule 4), only page plus query reads stay
   attributable, and a touched PR #72 page leaves the 2026-11-30 preliminary read. Monthly: GSC
   and Bing read, spam-domain check, any automated GSC candidate report. Checkpoints: 2026-11-30 (see rule 3; its
   ranking part waits for the core-update week in rule 9),
   then every 4 to 8 weeks. Quarterly: AI visibility, Core Web Vitals, keyword gap refresh.
9. **Do not react to one month.** Already the SEO_PLAN rule. The 28-day drop of 173 impressions read on 2026-10-29
   is not attributable: both windows (2026-09-04 to 2026-10-01 and 2026-10-02 to 2026-10-29) overlap the September
   2026 spam update rollout (2026-09-24 to 2026-10-08), the newer window ends on days Search Console still marks
   preliminary, and the drop sits on three pages (pillar 81, Bangladesh 62, Georgia 31). Any read whose window
   overlaps a ranking or spam update rollout on the Status Dashboard says so and draws no conclusion from it. After a
   core update, a ranking read also waits until a full week after the dashboard marks the rollout complete (rule 12).
   The November 2026 core update began 2026-11-10 (incident WLxcJyC6jMWMfryxsKMc, "may take up to 2 weeks"); on
   2026-11-16 both 28-day windows were contaminated, the earlier one by the September 2026 spam update. It completed
   2026-11-24 ("The rollout was complete as of November 24, 2026"), so ranking reads were allowed from 2026-12-01, but
   every 28-day window ending on or before 2026-12-21 still holds part of it. The December 2026 core update (incident
   AXrqxXXdtSjj3672ux7X) was preannounced on 2026-11-24 ("scheduled to be released in December 2026", focused on ranking
   "including for longer and more complex questions" and on personalized results). Its "Released" update was posted only on
   2026-12-16 and dates the release back: "Released the December 2026 core update on December 2, 2026"; then "The rollout
   was complete as of December 18, 2026". Ranking reads are therefore allowed from 2026-12-25, and the 2026-12-01 to
   2026-12-07 week earlier runs called clean holds six days of this rollout. No week after the November update is clean:
   2026-11-25 to 2026-12-01 is its settling week and the December rollout began 2026-12-02. The December 2026 spam update
   (incident heo3hA3QQ3rnMjqxFW5z) was released 2026-12-08 and complete 2026-12-09; Google's spam updates page gives no
   post-rollout wait (https://developers.google.com/search/docs/appearance/spam-updates), so a window holding those two days
   says so. The January 2027 core update was preannounced on 2026-12-16 (incident fU879N8NogSGvAqh2dqp, "focuses on improving
   how our systems evaluate content, including freshness, especially when people ask longer, more complex questions",
   "scheduled to be released in January 2027"). The next clean window runs from 2026-12-25 to the day before that release and
   falls over the year-end holidays, so a read from it is direction only. Reads due in December and January state whether their
   window overlaps any of these. Google's ranking docs ask for "at least a
   week of post-rollout data" (https://developers.google.com/search/docs/ranking/stay-informed).
10. **Engagement.** Ranking claims about user signals are unproven (row 18), but whether people use the
    calculator is the product question. Add the PostHog `calc_run` event (SEO_PLAN item 5, needs owner go-ahead)
    and read it monthly.
11. **Volume claims from the videos are not targets.** "Two posts a week for six months" (19) and "49 posts a
    week" (122) assume generic small-business topics; our limit is the fact-checking pipeline (38 to 60 claims
    and 7 to 9 real errors per new corridor, AGENTS.md).
12. **Google's reported timings (row 133), not a primary source.** Shown by Gary Illyes at Search Central Live
    Deep Dive Europe, Barcelona, 2026-10-02; no Google page publishes them. Known from a community speaker's
    recap as reported by Search Engine Journal (2026-10-04,
    https://www.searchenginejournal.com/google-crawling-indexing-recovery-timing-ranges/591829/) and PPC Land
    (2026-10-03), with no method, sample or definition of "typical". Typical, then slowest: new URL discovered
    in about 20 hours (weeks to never); known URL refreshed about every 30 days (weeks to never); indexing about
    1.5 hours (months or never); title or snippet change 1 to 2 days (several weeks to months); Search Console
    removal about 2 hours (24 hours); canonical change 1 to 3 weeks (months); core-update recovery 3 to 6 months
    (6 months to a year). Use them to plan, never as deadlines, and they do not shorten rule 3: a title can
    change in days, but a CTR read at our volume still needs the 4 and 8 week windows. Primary source for
    recovery: https://developers.google.com/search/docs/appearance/core-updates (updated 2025-12-10), "some
    changes can take effect in a few days, but it could take several months for our systems to learn and
    confirm", and wait "at least a full week after a core update completes before analyzing your site in Search
    Console".
13. **AI referrals.** Read them monthly from PostHog by referring domain (tactic 71; SKILL.md Mode 1, step 7b; the
    scheduled host has a PostHog MCP, but check that it is on the paidacross.com project, and always record the same
    window's total paidacross.com pageviews: a denominator of 0 means unmeasured, not zero, as on 2026-11-09). They
    count clicks from AI answers, not
    citations, and undercount: AI apps often send no referrer and land in $direct, and Copilot inside bing.com
    looks like Bing search. Baseline: 3 in the 90 days to 2026-10-30 (two to `/receive/usd-to-php`, one to
    `/receive/usd-to-thb`). At this traffic read them as a list of pages, never as a trend or a rate, until a
    28-day window holds at least about 30 AI referrals; citations come from OpenRush and Bing AI Performance
    (rule 7). GA4 has had an "AI Assistant" default channel since 2026-05-13
    (https://support.google.com/analytics/answer/9164320) that "excludes Google's AI Overviews and AI Mode"
    (https://support.google.com/analytics/answer/9756891). The site has no GA4 tag (code checked 2026-11-01), so
    PostHog stays the source; if GA4 is ever added, read that channel as a cross-check with the same caveats,
    never as a citation count. Google's page on identifying Google Search traffic (documentation update 2026-11-12,
    https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic): the Referer carries only
    scheme and host; the Google app on Android can send
    `android-app://com.google.android.googlequicksearchbox/https/www.google.com`; Discover uses the same values as the
    surface where it was viewed; and private browsing, some new-tab opens and native search widgets can omit the header.
    Count that android-app value as Google search, and expect some Google visits in $direct, as with AI apps. Since
    2026-12-01 the same page documents a `googsrc=ai-uk` URL parameter on clicks from Google's generative AI features by
    users in the UK; count it as a Google AI referral (rare here: no corridor is the UK).

## 5. Rejected and why

| Tactic | Rows | Why |
|---|---|---|
| Fake Reddit threads seeded with clients, then an edited-in link | 17 | Astroturfing; account bans; contradicts the site's honesty positioning |
| Reddit karma farming on unrelated posts to make link posts stick | 128 | Same as above |
| Expired domains bought for their authority | 44 | Google spam policy: expired domain abuse |
| Buying links (Fiverr packs, paid directory or guest-post links, link marketplaces such as PressWiz) | 114, 123 (the "whatever they're paying for" part), 139 | Google link spam policy |
| Buying or faking reviews | 112 | Platform suspensions; deceptive |
| Mass AI pages, thousands of location pages, AI articles at scale | 112, 113 (and the scale implied in 19) | Google spam policy: scaled content abuse; "Mount AI" collapse in 113; pSEO gate closed |
| High-volume AI "content engine" (hundreds of posts a month) | 125, 131 | Trust and accuracy are the bottleneck; already decided against |
| Spinning viral videos into "original" videos; rebuilding competitors' viral videos | 69, 115 | Derivative mass content; platform spam rules |
| Social algorithm tricks: 5-second looping reel with the story in the caption; "uniqualiser" reposting near-duplicate reels | 61, 93 | Manipulative; irrelevant to search; would hurt the December videos' credibility |
| llms.txt as a ranking lever | 29, 32 | Google says it is not needed (73); already decided against |
| AI watermark removal | 129 | Dubious claim; purpose is disguise |
| Rewriting AI text until an AI detector (Copyleaks) scores zero | 139 | Disguise; Google judges helpfulness and accuracy, not provenance (tactic 66) |
| AI pages per town built from the town's pasted Wikipedia article | 139 | Scraping, and "stitching or combining content from different web pages without adding value" (scaled content abuse); not applicable anyway |
| Scholarship pages, paid "resource page" placements, and keyword-anchored links in embeddable widgets or tables, to win .edu or other links | none (analyst, 2026-10-30, section 3b) | Link spam: "Exchanging money for links" and "Keyword-rich, hidden, or low-quality links embedded in widgets" (https://developers.google.com/search/docs/essentials/spam-policies) |
| Dropping links in Reddit, Discord or forum threads, or in signatures | 141 (context) | Link spam ("Forum comments with optimized links") and the user-generated spam hosts are told to block |
| Treating conversions or form fills as a ranking signal | 18 | Unproven causal claim |
| Copying the top three pages' heading structure "changed a little" | 34 | Produces commodity content; use headings only as a coverage checklist (tactic 7) |
| Changing existing URLs to include the keyword | 116, 122 (implied) | No meaningful gain, redirect risk; 118 itself says URL keywords barely matter |
| Local citations, NAP, Google Business Profile and its Q&A, business directory listings (Manta), hyper-local pages | 24, 91, 132, 149, 157 | Not applicable: no local business |
| Calculator site monetised with AdSense | 28 | Conflicts with an affiliate-disclosed comparison site; our calculator stays |
| Pasting AI-suggested copy straight onto pages from an automated GSC agent | 94 | Bypasses verifier, reviewer, humanizer |
| Asking people to search "brand + keyword", or to search and click our result, to lift a generic ranking | 148 | Its purpose is to "manipulate our Search systems" (spam policies, definition); automated queries are named machine-generated traffic; no control in the anecdote (tactic 75) |
| AI tools that scrape a prospect list and email every prospect automatically | 153 | AGENTS.md outreach rules; outreach research patterns 16 and 17 (tactic 76) |
| Recommending a provider as "the solution" beyond what `isComparable()` ranks; refusing to cite primary sources because a competitor owns them | 155 | AGENTS.md ranking rule and primary-source rule (tactic 77) |
| Posting short videos every day | 159 | Every number on screen must match the page on the day; volume over accuracy (tactics 59, 60; rule 11) |
| Re-requesting indexing for "Crawled - currently not indexed" pages as the fix | 152 | Google: "no need to resubmit this URL for crawling" (https://support.google.com/webmasters/answer/7440203); improve the page through the pipeline or leave it (tactic 37) |
| Out of scope and in some cases harmful (not SEO): hijacking expired API domains, buying dead toll-free numbers, squatting app bundle IDs, reselling API access against terms, republishing other creators' streams as Shorts for ad revenue | 45, 49, 48, 66, 151 | Fraud, hijacking, reused content or terms violations; never relevant |

## 6. Source index

SEO = contains an SEO, GEO, content, link or distribution tactic or claim used above. Payoneer = product facts
for content accuracy (not SEO tactics). no = ignore. `analysis` jsonb holds only batch labels plus, for ids 1 to
11, a method and verdict from an earlier pass; transcripts are the source. Rows 8, 9, 46, 64, 65, 68, 78, 79,
86, 98, 99, 101, 107 have no done transcript and are not in this index.

| id | Summary | SEO |
|---|---|---|
| 1 | findquestions.com: answer industry questions one at a time to be seen as a topical expert | yes |
| 2 | ChatGPT prompt to rewrite a post intro so the first sentence answers the question, or add a TL;DR, for AI | yes |
| 3 | Georgian bank accounts for foreigners: 48 hours, "up to 13% interest", no tax on foreign income (hype, unverified) | no |
| 4 | Bing Webmaster Tools: import sites from GSC, sitemap submitted; "double your traffic" | yes |
| 5 | `site:` check, then GSC URL Inspection request indexing | yes |
| 6 | One hour a week: findquestions question, ChatGPT draft, images, 3 internal links | yes |
| 7 | One blog post a week answering customer questions; 15% of searches are new daily; recommended by ChatGPT | yes |
| 10 | AnswerThePublic questions with no current answer, one a week, "topical mapping", AI may write it | yes |
| 11 | Verify keyword volume in Semrush or Ubersuggest and use the variation people search | yes |
| 12 | ATP question, ChatGPT interview prompt (voice mode), 3 links out and 3 links in from older pages | yes |
| 13 | GSC cannibalization: two pages on one query, link weaker to stronger | yes |
| 14 | "AI readiness checker" free tool for ChatGPT visibility (email report) | yes |
| 15 | Ubersuggest similar websites plus keyword gap, add their keywords | yes |
| 16 | Google `site:domain "keyword"` to find pages to link from with that anchor | yes |
| 17 | Fake Reddit "who is the best X" thread with clients commenting, then edit in a link | yes (rejected) |
| 18 | One-page backlink-gap tool ranks and appears in AI Overviews; claims social traffic and form fills drive ranking | yes |
| 19 | Agency case: Semrush easy keywords, summarise top 3, outline from headings and PAA, AI article twice a week, 76 to 8,000 visitors in 6 months | yes |
| 20 | Ubersuggest keyword gap (duplicate of 15) | yes |
| 21 | GSC positions 11 to 20 by impressions, compare with #1, add original data, stories, FAQs | yes |
| 22 | Looker Studio report: impressions, clicks, CTR, position, posts tracked by month | yes |
| 23 | pageaudit.com on the #1 page and yours, ask ChatGPT what to change to outrank | yes |
| 24 | Long list of ChatGPT SEO prompts: interview, internal links from sitemap, titles under 60, metas under 156, FAQ from PAA/Reddit/Quora, content gaps, schema, audit, outlines, buyer-journey ideas, linkable assets, unlinked mentions, local pages | yes |
| 25 | findquestions plus an LLM interview prompt (10 questions, voice mode) for unique content | yes |
| 26 | Competitor sitemap vs yours in ChatGPT for content gap ideas | yes |
| 27 | linkgap.io backlink gap analysis | yes |
| 28 | Keyword Planner "calculator" terms with huge volume; build a calculator site and add AdSense | yes |
| 29 | llms.txt via Yoast "to rank in ChatGPT" | yes (rejected) |
| 30 | Reddit: branded username, local subs, helpful comments, never self-promote, turn questions into posts | yes |
| 31 | NP Digital long video: micro-moments, zero-click, AI citation statistics, answer-first, question headings, FAQs, 75% of citations off-site (Reddit, reviews, roundups), Ubersuggest AI visibility | yes |
| 32 | "Google update" checks accessibility tree (link text), CLS and llms.txt; PageSpeed Insights | yes |
| 33 | unlinked.io: find unlinked brand mentions and ask for links | yes |
| 34 | featspot site list, Semrush keyword gap and variations, Detailed SEO on top 3, combine their headings | yes |
| 35 | Ubersuggest competitor top pages by traffic, write better | yes |
| 36 | GSC Links report: pages with most linking sites, add 3 to 5 internal links from them | yes |
| 37 | Ubersuggest common keywords and keyword gap with a local competitor | yes |
| 38 | ATP question, summarise top 3, headings via Detailed SEO, ATP questions as H2s, long ChatGPT prompt with FAQ, edit, link from 2 to 3 old posts | yes |
| 39 | Trade on government contract awards from USAspending.gov | no |
| 40 | Rebrand open-source government code as a SaaS | no |
| 41 | Validate app ideas with Sensor Tower, Acquire, Flippa, Reddit | no |
| 42 | Buy B-Stock overstock pallets, resell on Marketplace | no |
| 43 | Buy Amazon return pallets, resell | no |
| 44 | Buy expired domains with authority for affiliate sites or resale | yes (rejected) |
| 45 | Hijack expired API domains of dead SaaS and proxy their traffic | no (harmful) |
| 47 | Copy hedge-fund 13F filings from SEC EDGAR | no |
| 48 | Squat startups' app bundle IDs for settlements | no (harmful) |
| 49 | Buy dead toll-free numbers and route callers to pay-per-call offers | no (harmful) |
| 50 | Persian song fragment, no content | no |
| 51 | Paid funnel: AI ad hooks, one landing page, CRM, 5 to 7 day follow-up | no |
| 52 | Stripe dispute protection: refund policy, chargeback alerts, response template | no |
| 53 | Clone a YouTube niche: Claude analyses competitor titles and views, Gemini deep research for topics, title variants | yes |
| 54 | Sell AI automation to local businesses using Claude Code and scraped leads | no |
| 55 | Five free AI certifications | no |
| 56 | 1,000 leads a month and tiered offers | no |
| 57 | People pay when value exceeds price | no |
| 58 | High-ticket affiliate marketing on Instagram | no |
| 59 | Copy a competitor's Google reviews into Claude, extract questions and objections, turn into FAQs | yes |
| 60 | Russian: five YouTube channels about money | no |
| 61 | Russian: 5-second looping reel with the story in the caption to inflate watch time | no |
| 62 | Duplicate of 58 | no |
| 63 | Russian: prompts to make AI posts sound human, feed it real human texts | yes |
| 66 | OpenAI API resale arbitrage on Discord (against terms) | no |
| 67 | Twelve self-help books | no |
| 69 | YouTube automation: spin viral shorts into "original" videos with ShadowScript, bulk schedule | yes (rejected) |
| 70 | Veritasium-style explainer on phosphorus-atom qubits | no |
| 71 | Napoleon Hill style motivational monologue (1, 6, 7, 11, 16) | no |
| 72 | CPU core counts explained, 1 to 128 cores | no |
| 73 | Google's "Optimizing for generative AI" doc summarised: AEO/GEO is SEO, no llms.txt, no special markup, no chunking, unique non-commodity content | yes |
| 74 | Claude agent that reads GSC weekly for page-2 keywords and emails recommendations (prompt is a lead magnet) | yes |
| 75 | Etsy digital products: reverse engineer best sellers via a hidden URL filter, Google Trends, AI image tools | no |
| 76 | Armenian transcript, garbled; mentions marketing strategy and a mentor; unusable | no |
| 77 | Armenian transcript, garbled; unusable | no |
| 80 | Russian: four books to get rich | no |
| 81 | Russian: two Jim Collins books for founders | no |
| 82 | Podcast intro fragment, no content | no |
| 83 | Russian: travel carousels titled as the question people type, for TikTok search, CTA to an app | yes |
| 84 | Russian: AwesomeDesign.md and a shadcn MCP so Claude sites look less templated | no |
| 85 | Promo for joinrw.com (SEO course), no tactic | no |
| 87 | Russian: Kickbox ads in the Claude Code spinner | no |
| 88 | Russian: Claude skills list (Hyperframes, Frontend Design, Marketing Skills with SEO audit, Stop Slop, Caveman) | yes (tools only) |
| 89 | Free Google Autocomplete "secret link" for keyword research, sorted by an LLM | yes |
| 90 | Russian: Google Boost Bytes free AI mini-courses | no |
| 91 | napchecker.com: directory and NAP consistency report for local SEO | yes |
| 92 | Google AI-content guidance: hallucinations, fact-check, interview yourself, do not game the algorithm | yes |
| 93 | Russian: "uniqualiser" bot reposts near-duplicate reels to beat the algorithm | no |
| 94 | Claude Cowork prompt: GSC questions, site scan, ranking diagnosis, risk of editing, copy-paste text | yes |
| 95 | GSC custom regex for question queries, sort by impressions, make the page answer directly | yes |
| 96 | Russian: quiz-video format for education apps | no |
| 97 | Prompting framework: outcome, task, context, format | no |
| 100 | Reverse engineer an App Store app with Claude to find a blue-ocean angle | no |
| 102 | Nigerian freelancer: Payoneer worth it in 2026? Two stars; see Payoneer notes | Payoneer |
| 103 | Hindi: Payoneer 2026 withdrawal flow to an Indian bank, fee screen, adding a bank; see Payoneer notes | Payoneer |
| 104 | JazzCash "Freelance payments" with Payoneer, step by step; see Payoneer notes | Payoneer |
| 105 | Bengali (partly garbled): Payoneer to bKash via the Remittance option; see Payoneer notes | Payoneer |
| 106 | Payoneer YouTube video; transcript is music only | no |
| 108 | GSC custom regex for queries of 7+ words, which read like AI prompts | yes |
| 109 | Compare your page with the top 3 for "service in city" in Claude, then let it interview you on the gaps | yes |
| 110 | GA4 exploration: sessions by hour of day | yes |
| 111 | For "how much does X cost in city", read the AI Overview's sources, build a cost page with ranges and factors, add a calculator | yes |
| 112 | Ratings: speed 2, legit backlinks 9, AI mass location pages 1, question blogs 9, AI writing 5, case studies and original data 10, buying reviews 0, distinct location pages 8 | yes |
| 113 | "Mount AI": a course seller's site spiked on AI content then collapsed after a 2025 core update; Google scaled-content policy; then a pitch to sell SEO | yes |
| 114 | Backlink myths: 10 to 40 links typical, quality over quantity, spam hurts, 1 to 3 months to act, nofollow still valuable | yes |
| 115 | "YouTube Agent Skill" for Claude, 11 skills including rebuilding viral videos | yes (rejected part) |
| 116 | Moz SERP analysis: page score and domain authority show under-targeted queries; exact keyword in title, meta, URL, H1, first sentence only | yes |
| 117 | Go Big AI Visibility Checker (opt-in) | yes |
| 118 | ATP question, read top 3 in incognito, write one page better than all three; word count, URL keywords, heading order barely matter | yes |
| 119 | Ubersuggest competitor backlinks (lists, local directories) and top pages; write your own with unique insight | yes |
| 120 | Neil Patel traffic checker on the #1 site's top pages, Claude finds weaknesses, write better | yes |
| 121 | Export GSC to Claude, find high-impression low-click pages, retitle to match the search; "4x traffic" | yes |
| 122 | "Find me everywhere": questions, record an answer, YouTube transcript, AI blog post, fact-check, query in title/meta/H1, 3 links out and 1 in, scripts for 7 platforms, boost winners with ads | yes |
| 123 | Semrush competitor backlinks: register in their directories, get PR, ask for guest features | yes |
| 124 | Seven Claude design skills against "AI slop" (Taste, Design Lang, React Bits, GSAP, Playwright CLI, Impeccable, Transitions.dev) | no |
| 125 | Nine lanes to make money with AI; the "content engine" powers all of them; course pitch | yes (rejected part) |
| 126 | GSC page with impressions and no clicks: mirror top query in title, one-sentence meta answer, headers, request indexing; "+10 positions in a week" | yes |
| 127 | Seven "laws" of making money with AI; course pitch | no |
| 128 | Russian: Chrome extension growth: store listing in 52 languages, Claude-written blog, syndication, Reddit karma farming, YouTube, reviews drive store ranking | yes |
| 129 | Russian: "ChatGPT now watermarks all text", tool to remove it | yes (rejected) |
| 130 | Launch an app on r/SideProject, Hacker News, Product Hunt (Tuesday to Thursday), Indie Hackers, Uneed | yes |
| 131 | AI "content engine": hundreds of posts a month across platforms; course pitch | yes (rejected) |
| 132 | Local citations through BrightLocal or Yext for a Google Business Profile | yes |
| 133 | "Google shared how long SEO takes": discovery, indexing, title change, removal and core-update recovery times; figures from Gary Illyes at Search Central Live Barcelona (2026-10-02), known only from a recap | yes |
| 134 | Visual hooks for short video; no content beyond the word "hook" | no (video editing; December videos only) |
| 135 | Screaming Frog crawl of a competitor sorted by inlinks; ChatGPT rewrites H1 and H2s; agent mode writes the article; readability prompt; proofread; 2 to 3 internal links; request indexing; lead magnet | yes |
| 136 | `site:` plus keyword to find pages, link the phrase to the main page; "comment SEO" | yes |
| 137 | CapCut mask-and-keyframe visual hook | no (video editing) |
| 138 | Five tools: SEO Meta in 1 Click, Local Dominator, Keyword Planner, Claude Code | yes (tools only) |
| 139 | AI hyperlocal page from a template plus the town's Wikipedia text, embedded maps, "Google hates AI" so humanize until Copyleaks reads 0%, request indexing, buy a link on PressWiz | yes (rejected) |
| 140 | GA4 traffic acquisition filtered to chatgpt.com (and Claude, Gemini, Perplexity) to see which pages AI sends visitors to; link from them to service pages | yes |
| 141 | Discord making public servers indexable; build a community like a top subreddit | yes |
| 142 | Keyword mistakes: "near me", high difficulty, ignored variations, search intent, referring domains of the top results | yes |
| 143 | No speech (empty transcript; likely music with on-screen text). Not assessed | no (not assessed) |
| 144 | No speech (empty transcript). Not assessed | no (not assessed) |
| 145 | "Don't let ChatGPT run your SEO": AI Overviews cut clicks 58%, schema did not move AI citations, FAQ schema "no longer supported", semantic similarity, read ChatGPT's search queries in dev tools, cited pages about 500 days old (Ahrefs studies) | yes |
| 146 | findquestions.com question, then an LLM interview prompt (up to 10 questions, one at a time, voice mode) for a post built on your experience | yes |
| 147 | GSC Performance, average position 11 to 20, sort by impressions, open the ranking page, compare with #1, add original data, stories, FAQs; "comment SEO" | yes |
| 148 | Agency told its audience to Google "go big AI visibility checker" for months; claims "free AI visibility checker" moved from about 90th to page 1 or 2 | yes (rejected) |
| 149 | Claim a free Manta business directory listing if you have a Google Business Profile | yes (not applicable) |
| 150 | GA4 Traffic acquisition, default channel group, new "AI Assistant" channel for ChatGPT, Gemini, Claude visitors | yes |
| 151 | Make-money pitch: clip popular streamers' videos into Shorts with Everygen through Claude; "300 to 500 USD per million views" | no |
| 152 | `site:` check, submit the sitemap, Pages report; "Crawled - currently not indexed" read as "not good enough", improve and request indexing (the re-request contradicts Google) | yes |
| 153 | AI that scrapes a prospect list in any niche and emails every prospect automatically; "comment AI" | yes (rejected) |
| 154 | "Google announced the rules for using AI": fact-check every page including alt text, meta descriptions, titles; unchanged AI pages are spam; matches Google's guide updated 2026-10-01, framing overstated | yes |
| 155 | Agency AI blog pipeline: knowledge base, topics from GSC and an AI-visibility tool, SERP-based brief, client voice memo, fact sheet of about 20 facts ("fact density"), no competitor links, answer-first, self-contained sentences, recommend the brand twice, revision passes, featured image and about five infographics, about two hours per article | yes |
| 156 | YouTube in AI Overviews (60% cite a video, 76% commercial, most cited videos under 1,000 views and over 4 minutes, Shorts 8%; attributed to Harpreet Singh, original not found); keyword first in title and description, intent in 30 seconds, ChatGPT drafts the description, proofread | yes |
| 157 | Google Business Profile Q&A: copy category questions into services with keyword descriptions | yes (not applicable) |
| 158 | A PDF-editing site with years of links and varied descriptions ranks its homepage for 233,000 keywords; "the best shortcut is the long cut" | yes |
| 159 | Creator playbook: one niche and audience, study 20 creators' best videos, copy formats with your own spin, post daily, give everything away free (cut off) | yes |

Totals: 146 rows read (119 by 2026-10-29, 13 on 2026-10-30, 14 on 2026-11-01); 94 SEO-relevant; 4 Payoneer product rows (102 to 105); 46 not relevant; 2 not assessed (143, 144, no speech).

### Payoneer notes (rows 102 to 105, `source_page = paidacross-research`)

Creator claims and screen recordings, not primary sources. Under AGENTS.md none of this can reach a page without
a primary source and the verifier and reviewer. Use it to know what to check and what readers search for.

- **Row 102, Nigeria** (https://www.youtube.com/watch?v=ZL13HgYgjGA). Says Payoneer charges "up to 3.5%" on
  withdrawals and gives a below-market NGN rate: about 1,360 NGN per USD vs about 1,390 on Grey, Raenest and
  Cleva on the day filmed (2026), about 30,000 NGN less per 1,000 USD, roughly 2.2%. Fiverr lets Nigerian accounts
  withdraw only to PayPal or Payoneer. Payoneer can withdraw to a Nigerian USD domiciliary account as well as to
  NGN, which the creator says other fintechs do not. Rates Payoneer 2/5, keeps it as a backup. Query intent:
  "is Payoneer worth it 2026", "Payoneer vs Grey", "Payoneer to domiciliary account". Check against the
  `usd-to-ngn` Payoneer row and copy.
- **Row 103, India** (https://www.youtube.com/watch?v=3qswWRxbnds, Hindi). Screen recording of the 2026
  withdrawal flow. The fee info icon reads that withdrawals of 375 USD and under are subject to a minimum fee of
  15 USD. Creator thinks there is a 50 USD minimum but did not check. Screen says about 1 business day; creator
  says 5 days, sometimes up to 14. Adding an Indian bank needs account number, IFSC, PAN and account type
  (savings or current); approval within 24 hours to 2 or 3 days. Consistent with the Payoneer possible
  minimum-fee caveat already live on INR, PKR, BDT and both rate pages (PR #65); worth a primary-source check
  for the exact threshold on INR.
- **Row 104, Pakistan JazzCash** (https://www.youtube.com/watch?v=abwnWEYVxbQ). Generic narrated how-to: in the
  JazzCash app open "Freelance payments" (or Payoneer) under services, opt in, link an existing Payoneer account,
  then request a payment; the client receives a Payoneer payment link and pays by methods available in their
  region; status shows pending, paid, completed; funds land in the JazzCash wallet. No fees or limits stated.
  Matches the JazzCash FAQ intent on the PK pages.
- **Row 105, Bangladesh bKash** (https://www.youtube.com/watch?v=64oy6lBtuuQ, Bengali, transcript partly
  garbled across scripts; low confidence). bKash app has a "Remittance" option where you can link an existing
  Payoneer account or open one from inside bKash; there are daily and monthly limits (figures unreadable);
  sending from Payoneer to a bank account carries a charge; Payoneer card ATM withdrawals carry Visa or
  Mastercard ATM charges; the creator says Payoneer charges about 2% of the amount on a bKash transfer and bKash
  adds no charge, with something said about a government or bKash incentive that is unreadable. Do not use any
  figure from this row without a primary source.
- **Row 106** (https://www.youtube.com/watch?v=87eFszuCKAo) transcribed as music only; content unknown.

## Changelog

Every edit the agent proposes to this file and the orchestrator applies gets one dated line here, with its source.

- 2026-10-29: File created from 119 transcribed videos (`reels.items` ids 1 to 132; 72 SEO-relevant, 69 tactics)
  and the site's own history (PRs #58 to #72). Watchlist and thresholds set. "Last checked" set to 2026-10-01 so
  the first WATCH run evaluates October 2026 (the September 2026 spam update, completed 2026-10-08; Bing's AI
  Performance Topics Portfolio, 2026-10-13).
- 2026-10-29: First WATCH run, window 2026-10-02 to 2026-10-29. Google: the September 2026 spam update completed
  2026-10-08 (Search Status Dashboard incident XhUDXP7A67iHCD2kmbVu); no verdict change, recorded in measurement
  rule 9 because both 28-day windows either side of 2026-10-01 overlap its rollout. No other ranking incident
  since. The only October 2026 Search Central blog post (SEO learning paths on YouTube) is not relevant. Bing:
  Topics Portfolio (beta) in AI Performance, 2026-10-13
  (https://blogs.bing.com/webmaster/2026/10/introducing-topics-portfolio-beta-in-ai-performance/), added to the
  watchlist and to tactic 64's how-to; no verdict change. Watchlist: the Search Central ranking-updates URL now
  301-redirects to the Status Dashboard ranking history. Measurement rule 3 date arithmetic corrected
  (2026-11-23 was 25 days after PR #72); checkpoint moved to 2026-11-30 in rules 3 and 8. Last checked set to
  2026-10-29. Open question for a one-off read: Search Console's generative AI performance reports (June 2026),
  the Site Reputation Policy update (August 2026) and multimodal Search performance reporting (September 2026).
- 2026-10-30: Mode 3 run on the owner's batch, `reels.items` ids 133 to 145 (9 SEO-relevant, 134 and 137 video
  editing, 143 and 144 no speech and not assessed). New tactics 70 to 73; rows added as evidence to tactics 2, 4,
  6, 7, 12, 17, 18, 28, 33, 34, 37, 52, 66, 68 and 69; Rejected list, tools table and section 3 extended; section
  3b (promotion playbook) added; measurement rule 6 rewritten, rules 12 and 13 added. Primary sources read: Google
  documentation updates (https://developers.google.com/search/updates): FAQ rich result not shown from 2026-05-07
  (entry of 2026-05-08) and its documentation removed 2026-06-15. That corrects tactic 21, which still described
  the 2023 government-and-health limit, and the earlier WATCH runs missed it because they read only the blog, so
  the documentation updates page joins the watchlist and SKILL.md step 7. Also read: spam policies (updated
  2026-08-28), AI-generated content guidance (updated 2026-10-01), core updates (updated 2025-12-10), the disavow
  help page, Discord's announcement of 2026-10-27. Row 133's timings have no Google page (a recap of a talk on
  2026-10-02) and are recorded as reported, not primary. Other documentation updates since 2026-10-01 (UGC Fresh
  Data Program 2026-10-08, Indexing API quota 2026-10-16, "control what you share" with the Search Console "Search
  generative AI control" 2026-10-21, URL hyphens 2026-10-23, preventing user-generated spam 2026-10-26): no
  verdict change. No Status Dashboard incident since 2026-10-08; nothing new on the Bing feed since 2026-10-13.
  PostHog AI-referral baseline recorded (3 in 90 days; rule 13). Last checked set to 2026-10-30.
- 2026-11-01: Mode 3 run on the owner's batch, `reels.items` ids 146 to 159, all read (13 SEO-relevant, 151 not
  SEO; 152 and 156 to 159 transcribed later the same day with a new Supadata key). New tactics 74 (fact sheet;
  "fact density" claim not accepted, GEO paper KDD 2024 https://arxiv.org/abs/2311.09735), 75 (brand plus keyword
  searches, Rejected), 76 (automated scraping and emailing, Rejected), 77 (recommend the brand, avoid linking
  competitors, Rejected as stated), 78 (long-form YouTube for AI Overviews, Adopt with limits; row 156's study not
  found, direction from OtterlyAI 2026 and BrightEdge coverage). Rows added as evidence to tactics 1, 6, 16, 17,
  18, 22, 23, 24, 27, 29, 37, 49, 59, 62, 65, 67 and 71; tools table, section 3, rule 13 and the Rejected list
  extended. Primary sources read: the generative AI content guide (updated 2026-10-01), row 154's source, which
  extends the manual fact-check to titles, meta descriptions, structured data and alt text; spam policies (updated
  2026-08-28) for row 148; GA4 channel definitions and "What's new" (AI Assistant channel, 2026-05-13) for row 150;
  the `site:` operator page (updated 2025-12-10) and the Page indexing report help for row 152 ("no need to
  resubmit"); YouTube's Spam Policy for row 156; AI features page and SEO starter guide (both updated
  2025-12-10). WATCH since 2026-10-30: Search Central blog "Supporting a shared AI training control for websites"
  (2026-10-30, https://developers.google.com/search/blog/2026/10/ai-training-control): an IETF AIPREF robots.txt
  policy token, supported from 2027; a training opt-out through it without an explicit Google-Extended rule is
  treated as disallowing Google-Extended, which also governs Gemini Apps grounding. No verdict change;
  `app/robots.ts` sets no AI token and should not without REVIEW mode. No documentation update after 2026-10-26,
  no Status Dashboard incident since 2026-10-08, nothing new on the Bing feed since 2026-10-13. Last checked set to
  2026-11-01.
- 2026-11-04: Weekly WATCH, window 2026-11-02 to 2026-11-04. Status Dashboard (`incidents.json`): newest incident
  is still the September 2026 spam update, ended 2026-10-08. Documentation updates: newest entry 2026-10-26
  (already recorded). Search Central blog: newest posts are October 2026 (AI training control, SEO learning paths;
  both recorded). Bing feed: newest item 2026-10-13. No verdict change. Two out-of-window primary sources read to
  close open questions: (1) documentation update 2026-06-15 on llms.txt, cited in tactic 41 (verdict unchanged);
  (2) documentation update 2026-08-28, "Updated the site reputation policy", an EEA enforcement change
  (https://developers.google.com/search/docs/essentials/spam-policies#site-reputation), closing the question from
  2026-10-29: the policy concerns third-party content hosted to exploit a site's ranking signals, and this site
  hosts none, so nothing applies. Operations row corrected: the host's 2026-11-04 run had OpenRush, Hermoso and a
  PostHog MCP. Last checked set to 2026-11-04.
- 2026-11-09: Weekly WATCH, window 2026-11-05 to 2026-11-09. Status Dashboard (`incidents.json`): newest incident is
  still the September 2026 spam update, ended 2026-10-08. Documentation updates (https://developers.google.com/search/updates):
  one new entry, 2026-11-09, "Added "things to do" query support to the aggregator and supplier units" (travel and
  experiences; not relevant). Search Central blog: one November post, "Search Central Live in Zurich is back!"
  (2026-11-04, an event; not relevant). Bing feed: newest item still 2026-10-13. No verdict change. The two remaining
  open questions of 2026-10-29 closed from primary sources: (1) "Introducing Search Generative AI performance reports in
  Search Console" (https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports, 2026-06-03; all
  websites since 2026-08-31): impressions, pages, countries, devices and dates for AI Overviews, AI Mode and Discover AI
  features, no clicks or queries, and the data is also in the overall Performance report; added to tactic 64 and rule 7
  as Google's first-party AI visibility read. (2) "Announcing web multimodal Search performance reporting in Search
  Console" (https://developers.google.com/search/blog/2026/09/web-multimodal-in-sc, 2026-09-24): a search type filter
  for Lens, Circle to Search, image uploads and Chrome image search; not relevant to a text and numbers site, no change.
  Site evidence recorded: tactic 37 (the Page indexing report lagged Performance on 2026-11-09); Operations row and
  rule 13 (the host's PostHog MCP was on a project with no paidacross.com events). Last checked set to 2026-11-09.
- 2026-11-12: REVIEW of weekly FAQs #5 (`/receive/usd-to-bdt`) and #6 (`/rates/payoneer-usd-to-pkr`), shipped by owner
  request in the same week as #4: the second exception to rule 8. Rule 8 now says how an exception is read (bundled
  page reads, attributable page plus query reads, PR #72 pages leave the preliminary read). Site evidence, no verdict
  change. Last checked unchanged (not a WATCH run).
- 2026-11-16: Weekly WATCH, window 2026-11-10 to 2026-11-16. Status Dashboard (`incidents.json`): November 2026 core
  update, incident WLxcJyC6jMWMfryxsKMc, began 2026-11-10 18:06 UTC, "may take up to 2 weeks", not complete at the run;
  recorded in rules 8 and 9 (ranking reads wait a full week after completion, per
  https://developers.google.com/search/docs/appearance/core-updates). Documentation updates: one new entry, 2026-11-12,
  identifying Google Search traffic by Referer (https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic);
  recorded in rule 13. Search Central blog: "Moving to a CDN without overwhelming your origin (or blocking Googlebot)"
  (2026-11-11, https://developers.google.com/search/blog/2026/11/crawling-cdn): exempt verified crawlers from bot
  protection; no change, because crawl, Bing crawl issues (0) and impressions on 24 of 25 URLs show crawlers reach the
  site. "New filtering and reporting capabilities in the Search Analytics API" (2026-11-16,
  https://developers.google.com/search/blog/2026/11/search-analytics-api-update): `brandedClassification` (eligible
  properties only), `webMultimodal`, multi-country `filterLists`; added to tactic 47. Bing feed: newest item still
  2026-10-13. No verdict change. Site evidence: rule 4 (all 17 corridors and both rate pages changed copy in one week).
  Last checked set to 2026-11-16.
- 2026-12-07: Weekly WATCH, window 2026-11-17 to 2026-12-07 (the 2026-11-23 and 2026-11-30 runs did not happen). Status
  Dashboard (`incidents.json`, re-fetched 2026-12-07): November 2026 core update complete 2026-11-24; December 2026 core
  update preannounced 2026-11-24 (AXrqxXXdtSjj3672ux7X), not released; rule 9 and the watchlist row updated (a
  preannounced incident's `begin` is not a rollout start). Search Central blog: "Deeper insights into your Search
  generative AI and property group performance in Search Console" (2026-12-01,
  https://developers.google.com/search/blog/2026/12/search-generative-ai-insights): clicks and CTR in the generative AI
  reports, query groups and impression share; tactic 64 and rule 7 updated. "How to be heard within the AI search
  conversation" (2026-12-01, https://developers.google.com/search/blog/2026/12/the-ai-search-conversation): restates
  tactic 65, no change. Documentation updates: AI features page removed and redirected to the AI optimization guide
  (2026-12-02), tactic 74's citation replaced with the guide's own sentences, verdict unchanged; "Attribution and
  factuality in Search generative AI features" (2026-11-24), quoted in section 3; `googsrc=ai-uk` (2026-12-01), rule 13;
  ranking documentation section (2026-11-24), 404 guidance (2026-11-27), back button hijacking FAQ (2026-11-23),
  favorites, aggregator and ecosystem carousel entries (2026-12-01 to 2026-12-04) and the 2006 guidance port including
  lastmod time zones (2026-12-07, our `Z` format complies): no change. Bing feed: newest item still 2026-10-13. Site
  evidence: rule 5 (Bing rows with search operators are automated). No verdict change. Last checked set to 2026-12-07.
- 2026-12-14: Weekly WATCH, window 2026-12-08 to 2026-12-14. Status Dashboard (`incidents.json`, re-fetched 2026-12-14):
  December 2026 spam update, incident heo3hA3QQ3rnMjqxFW5z, released 2026-12-08 08:29 UTC ("The rollout may take up to a
  week to complete"), complete 2026-12-09; recorded in rule 9. December 2026 core update (AXrqxXXdtSjj3672ux7X) still has
  only its 2026-11-24 preannouncement. Spam updates page (https://developers.google.com/search/docs/appearance/spam-updates,
  read 2026-12-14): no post-rollout wait is given and improvement may come "over a period of months", so rule 9's full-week
  wait stays specific to core updates. Documentation updates: explicit video files (2026-12-09) and UGC Fresh Data Program
  eligibility for forum and Q&A platforms (2026-12-11), not relevant. Search Central blog: no dated post list could be read
  this run (not assessed). Bing feed: newest item still 2026-10-13. No verdict change. Last checked set to 2026-12-14.
- 2026-12-21: Weekly WATCH, window 2026-12-15 to 2026-12-21. Status Dashboard (`incidents.json`, fetched 2026-12-21): the
  December 2026 core update (AXrqxXXdtSjj3672ux7X) got its "Released" update on 2026-12-16, backdated to a 2026-12-02
  release, and completed 2026-12-18; rule 9 corrected (the 2026-12-01 to 12-07 week is not clean) and the watchlist row now
  says a "Released" update can be backdated. New incident fU879N8NogSGvAqh2dqp: January 2027 core update preannounced
  2026-12-16, focused on how content is evaluated "including freshness", scheduled for January 2027; recorded in rule 9.
  Documentation updates: newest entry still 2026-12-11. Search Central blog: no dated post list could be read (not assessed).
  Bing feed: newest item still 2026-10-13. Search Console data anomalies page
  (https://support.google.com/webmasters/answer/6211453) added to the watchlist: generative AI impressions under-logged
  2026-11-09 to 11-11, nothing for December. Also read for the site's Vercel 403s: Google's robots.txt specification (4xx
  other than 429 is treated as no robots.txt) and the 2026-11-11 CDN post (recorded 2026-11-16); no verdict change. Last
  checked set to 2026-12-21.
- 2026-12-28: Weekly WATCH, window 2026-12-22 to 2026-12-28, plus one post missed earlier. Status Dashboard: no new incident; the
  January 2027 core update (fU879N8NogSGvAqh2dqp) is still only preannounced. Documentation updates: newest entry still 2026-12-11.
  Bing feed: newest item still 2026-10-13. Search Central blog, now read through its feed: "Generative AI performance data and
  platform properties in the Search Console API" (2026-12-09,
  https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms), missed by the 2026-12-14 and 2026-12-21 runs
  because the blog page shows no dated list; tactic 64 and the blog row updated. Data anomalies page
  (https://support.google.com/webmasters/answer/6211453): an entry dated 2026-12-05 on branded-query filtering corrects the
  watchlist row, which said nothing was listed for December. No verdict change. Last checked set to 2026-12-28.
