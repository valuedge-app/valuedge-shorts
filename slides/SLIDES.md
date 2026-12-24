# ValuEdge TikTok slideshows — playbook (owner, 2026-12-02: "a new automation of TikTok slideshows that publishes
immediately every day, once a day, in addition to the reels")

One run = one slideshow, published to the ValuEdge TikTok (Buffer channel 6afc447dece6dfde5ff6888b) right away
(`mode: "shareNow"` — the owner asked for immediate publishing for this automation only; the reels keep
`customScheduled`). Never more than one slideshow per calendar day (Asia/Jerusalem): if `slides/posted.json` already
has an entry for today, stop.

Built from: social-media-skills/tiktok-slideshow-skill (MIT — its renderer is vendored here as `render_slides.py`, with
TikTok Sans) and moussaoui-ghiles' tiktok-slideshow-machine (content ledger, visual QA, one action per final slide).
The reels' playbook (`AGENT.md`) is separate; nothing here changes the reels.

## Reach rules (owner, 2026-12-16; these win over every other line in this file and over the scheduled task's prompt wherever they differ)
Data behind them: TikTok slideshows stop at ~140 views with 3–6 s total watch time. Instagram rewards carousels that people swipe through.
1. **Slide 1 is at most 8 words**, set large. Its first word is never a year or a date. It states the surprising outcome or what it means for the viewer's money. This replaces the 4–12-word range in section 3.
2. **Also publish on Instagram as a carousel.**
   - After the TikTok post, make 1080x1350 versions of the same slides. Use make_slides.py's size option if it has one. Otherwise re-run the text pass for 1080x1350, or crop a 1080x1350 window that keeps the whole text block and the character's face (check with Read). Never squash an image.
   - Push the images next to the TikTok ones and confirm HTTP 200 and image/jpeg.
   - Create one Buffer post on the Instagram channel ("valuedge.app", expected 6abd2d27ea19ca0bde348c11) with schedulingType "automatic", mode "shareNow", metadata `{"instagram": {"type": "post", "shouldShareToFeed": true}}`, the same caption, and the images in order with altText. Read it back.
   - If Instagram rejects the post, report the exact error. The TikTok post stands.
   - Record the Instagram post id and status in slides/posted.json.
3. **Stats (section 7)** include the Instagram carousel's numbers too.
4. **TikTok failure does not stop Instagram (owner, 2026-12-24).** If Buffer rejects the TikTok photo post, report the exact error, then still make and post the Instagram carousel as in rule 2. This replaces "and stop" in section 5 for Instagram only; never retry TikTok more than once and never fall back to a video.
5. **One-time, the Dec 24 2026 run only (owner, 2026-12-24): post the waiting Christmas Eve slideshow instead of a new one.** Do not build a new slideshow tonight. Publish `2026-12-21-xmaseve` (spec `slides/2026-12-21-xmaseve.json`, images already on the slides-media branch) with its stored caption and tiktok_title: first to TikTok as a photo post from its 7 1080x1920 slides, then to Instagram as a carousel from its 7 `ig/` slides, both shareNow, as in rule 2. Read both back, and record both post ids and statuses on the existing xmaseve entry in slides/posted.json. Then delete this rule 5 from the file in the same commit.

## 1. What a slideshow is
- **5–7 slides, 1080×1920, a native TikTok photo post** (several image assets in one Buffer post), never a video.
- **Swiping to the end is the signal**: slide 1 decides whether people swipe, the last slide decides comments.
- **One photo set**: every slide is a still from ONE film-engine set (same room, same character, same light), so the
  post reads as one story, not a deck. The character can change (age, expression, pose), the room cannot.
- **One text block per slide**, lowercase, plain words, 1–3 short lines, TikTok's own highlight style (white strips,
  set in the theme). No headline + subline. Text sits in the upper third (the renderer keeps TikTok's safe zones);
  faces and the key prop sit in the lower half, never under the text.

## 2. Topic and formats (investor audience, money outcome, true)
Same territory and honesty rules as the reels (`AGENT.md` section 1): stock market, long-term and value
investing; no picks, no advice, no living people as characters, no politics; every number confirmed in two sources
(one primary or institutional where possible) and recorded in the spec's `facts`. Formats that suit photo mode:
- **ranked list with numbers** ("5 crashes: how long until you got your money back", "what $1,000 became in …")
- **myth vs. data** (slide 1 the belief, then the data slide by slide, last slide the question)
- **step story** (one investor's decision, step by step, the outcome on the second-to-last slide)
- **be honest** ("be honest: have you ever sold a winner too early?" then famous cases)
- **then vs. now** (a price, a valuation, a dividend, decades apart)
Never the same format two days running (read `slides/posted.json`), never a topic of the last 14 slideshows or the
last 6 reels (`posted.json`). A slideshow may revisit a reel's era, never its story.

## 3. Hook (slide 1) and the last slide
- Slide 1: about the viewer's money or a famous market moment, specific (a number, a year, a name), readable in under
  2 s (4–12 words), an open loop the slides close, no brand, no "valuedge". Write 8 hooks, pick one, log the rest in
  the spec's `hook_alternatives`.
- Middle slides deliver one fact each, escalating (smallest → biggest, or the twist last before the question).
- **Last slide: exactly one ask** — a question people can answer in one word ("be honest: which one would you have
  held through?"). No "link in bio", no "follow", no second question.

## 4. Caption
First words = the plain search phrase with the key numbers ("How long stock market crashes took to recover: …"), one
line of fine print that keeps the claim exact (e.g. "price index, before dividends and inflation"), the same question
as the last slide, 2–3 specific hashtags (no #fyp, no #viral), then the line
`Not financial advice. Stories for long-term investors. valuedge.app`. Buffer `metadata.tiktok.title` = the search
phrase (max 90 chars). Each image gets `altText` = its slide text.

## 5. Build
1. Write `slides/<slug>.json` (slug = `<YYYY-MM-DD>-<short-topic>`; format at the top of `slides/make_slides.py`) and
   `web/films/slides/<slug>.js` (one shot per slide with `beat: i`; film-module API in `AGENT.md` section 3c; the
   worked example is `web/films/slides/2026-12-02-crashes.js`). Build a set that fits the topic, new each time.
2. `python3 slides/make_slides.py slides/<slug>.json` (≈1–2 min) → `out/slides/<slug>/tiktok/slide-NN.jpg` and
   `contact-sheet.png`. `--text-only` re-runs just the text pass.
3. **Look** (Read tool) at the contact sheet AND at slide 1 and the last slide at full size: text readable, no text over
   a face, the character and key prop fully in frame, nothing important in the right-hand 130 px (TikTok's buttons) or
   the bottom 500 px (caption), one look across all slides. Fix and re-render until it passes.
4. QA gate before publishing (any "no" → fix or drop the run): every number traces to two sources in `facts`; slide 1
   promises only what the slides deliver; the last slide asks one thing; caption fine print keeps every claim exact.

## 6. Publish (immediately)
1. `bash slides/push_media.sh <slug> <YYYY-MM-DD>` → prints the raw URLs (branch `slides-media`, never `media`).
   Check one URL returns HTTP 200 and `image/jpeg`.
2. Buffer `create_post`: channelId = the TikTok channel id from `list_channels`, `schedulingType: "automatic"`,
   `mode: "shareNow"`, `text` = caption, `metadata.tiktok.title`, `assets` = the slide images in order
   (`{"image": {"url", "metadata": {"altText"}}}`). Then `get_post` to confirm status and the image count. If Buffer
   rejects the photo post, report the exact error and stop (never retry more than once; never fall back to a video).
3. Append to `slides/posted.json`: date, slug, title, format, hook, slide texts, caption, facts/sources, Buffer post id,
   status. Commit the spec, the film module, its timing JSON and `slides/posted.json` to `main`.

## 7. Learn
Each run first reads the Buffer metrics of the slideshows 2–14 days old (`list_posts`, TikTok channel, status sent,
`includeMetrics: true`), writes `stats` {views, reactions, comments, shares, updated} into their `slides/posted.json`
entries, and lets the top three vs. bottom three steer today's format and hook. Report numbers with their date; a
missing number is "not reported", not zero.

## Weekly learnings (auto-updated)
Window: posts sent 2026-12-12 to 2026-12-19 18:00 (Asia/Jerusalem) vs 2026-12-05 to 2026-12-12; Buffer metrics read 2026-12-19. These steer format and wording inside the rules above and never override them.
- Previous changes and result: the 2026-12-16 reach rules (slide 1 at most 8 words with no date; Instagram carousel). TikTok slideshows median 148 views and 4.2 s average watch (5 posts), close to the ~140 views the rules were written against. Too early to judge, re-check next week.
- Prefer a ranked list of drops or prices of a famous name: Berkshire drawdowns 312 views, Dow 1,000 234.
- Avoid opening on an academic study: study-led slideshows got 96-138 views (disposition effect 96 views and 2.3 s watch on 2026-12-18; SPIVA 115 views and 3.9 s on 2026-12-13).
- Put the famous name on slide 1 (within the 8-word rule) and give the first number on slide 2: average watch was 2.3-5.8 s, so slides 1-2 carry the story.
- Last slide: ask what the viewer would do with their own money, not a quiz on the facts. 0 comments on all 50 ValuEdge posts this week.
- Instagram carousels: 2 and 9 views (2 posts; the Dow 1,000 carousel on 2026-12-16 got 2). Keep publishing them under Reach rule 2 and re-check next week.
- Baseline for next week: TikTok slideshow median 148 views, 4.2 s average watch.
