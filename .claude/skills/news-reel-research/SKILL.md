---
name: news-reel-research
description: Deep-research pack for news/political/current-affairs talking-head reels (Instagram Reels, YouTube Shorts) in the split-screen "news card" style — speaker on top, evidence panel below with highlighted article screenshots, Wikipedia cards, photos and B-roll. Takes a raw talking-head video (or its script), transcribes it, breaks it into beats, fact-checks every claim, and collects the news articles, highlighted headline cards, data, official stats, photos and video clips each beat needs, then outputs a timestamped edit sheet. Use this whenever the user hands over a raw reel/talking-head/vlog clip or a reel script about news, politics, government schemes, economy, viral controversies or social issues and wants data, news cards, articles, proof, B-roll or research for it — even if they just say "research this reel", "find data for my video", "collect news cards", "make it like Ankit Dubey / Dhruv Rathee style", or "edit this raw clip with news".
---

# News Reel Research

The goal is a **research pack**: everything an editor needs to turn a raw talking-head into a fast, credible, evidence-backed reel. Every claim the speaker makes should land on screen with a real source behind it — that credibility is the whole appeal of this format. A fabricated or misquoted card destroys it (and can get the creator into legal trouble), so accuracy beats quantity every time.

Read `references/style-guide.md` once for the visual format the assets feed into, and `references/sources.md` for where to look and what counts as a good source.

## Workflow

### 1. Intake

Get the raw video (or a script/transcript if that's all there is). Ask only what you can't infer:
- Topic in one line, if not obvious from the speech.
- Card language: Hindi, English, or mixed (default: match the language the speaker uses; Hinglish speakers → Hindi punch titles, original-language article screenshots).

Work in `research/<topic-slug>/` (create it in the user's working directory so the pack is durable).

### 2. Transcribe

```bash
python3 scripts/transcribe.py <video> research/<slug>/transcript   # writes transcript.json + transcript.srt + transcript.txt
```
It uses faster-whisper (`pip install faster-whisper` if missing; model `medium` by default, `--model small` if slow) with word timestamps and auto language detection, which handles Hindi/Hinglish. If local transcription can't run (no model download), fall back to an available transcription connector, or ask the user for the script. Read the transcript and fix obvious mishearings of names (politicians, schemes, places) — names matter for search.

### 3. Break the script into beats

A beat is one idea, usually 4–8 seconds (the format changes the bottom-panel visual that often). Write `beats.md` as a table:

| # | Time | Spoken line (short) | Claim / entity / number | Visual need |
|---|------|--------------------|------------------------|-------------|

Visual-need types: `news-card` (article headline + highlighted line), `wiki-card`, `data-card` (official number/chart), `tweet/post` (the viral post being discussed), `photo` (person/place/event), `broll` (video), `comparison` (two faces/two numbers side by side), `punch-title` (2–4 word divider text).

Pull out every **checkable** item: numbers, dates, money, percentages, rankings, quotes, "X said Y", "court ordered", "scheme gives", "first time ever". Also note the hook (first 3s) and the closing question — they need the strongest visuals.

### 4. Research each claim

For each checkable item, search in English **and** in the topic's regional language (Hindi queries surface Dainik Bhaskar, Amar Ujala, Aaj Tak, etc.). Use the most specific query you can: names + number + month/year. See `references/sources.md` for source tiers and query patterns.

Aim for: one tier-1 source (official/primary) or two independent reputable outlets per claim. Prefer the **most recent** reporting and note the publish date — news reels go stale fast, and a 2023 figure presented as current is a misleading card.

Assign each claim a verdict:
- ✅ **Verified** — sources agree with what the speaker said.
- ⚠️ **Partly / needs rewording** — the number or framing is off (e.g. speaker says "1 crore", source says "60 lakh"). Give the correct figure and a suggested line fix.
- ❌ **Contradicted** — sources say otherwise. Flag it clearly; do not make a card that appears to support it.
- ❔ **Unverified** — nothing reliable found. No card; tell the user.

This matters because the user will publish this to a large audience. Tell them plainly when something they said on camera is wrong, even if it's inconvenient for the reel's argument — it's far better they re-record a line than get called out in the comments or hit with a takedown. Present both sides' facts neutrally; the creator supplies the opinion, the research supplies the evidence.

Also look for **bonus data** that strengthens a beat: a stronger stat, a chart-worthy trend, a contrasting past quote, the original viral post. Suggest it, marked as an addition, rather than silently changing the script.

### 5. Collect assets

Save into `research/<slug>/assets/` with filenames prefixed by beat number (`03_thehindu_hc-order.png`).

**News / wiki cards** — screenshot the real article with the key phrase highlighted, exactly as it appears:
```bash
node scripts/capture_card.js "<article-url>" "<exact phrase to highlight>" research/<slug>/assets/03_thehindu.png
```
It renders the page at phone width (2x), strips cookie/ad/banner overlays, marks the phrase in yellow, and saves two crops: the highlighted paragraph (`<out>.png`) and the headline (`<out>_head.png`) for the editor to stack into a card. Exit code 2 means the phrase wasn't found — the phrase must be copied from the article text verbatim (this is a quote, not a paraphrase), so re-read the page text and retry with the exact wording. Use `--full` for a full-page screenshot. If the site blocks headless browsers or is paywalled, try another outlet carrying the same story; if none works, record the URL, headline and quote in the sheet so the editor can build the card manually. Never invent headline text or a masthead for a story you couldn't open.

**Data cards** — for numbers that deserve their own visual (budgets, growth, rankings, before/after), write the figure, unit, period and source into `data_cards.md`; if a trend has 3+ points, include the series so the editor can animate a bar/line chart.

**Tweets / viral posts** — find the original post URL and author handle. X/Instagram usually block logged-out capture; try the capture script, else record URL + exact text + timestamp for the editor to screenshot.

**Photos** — prefer Wikimedia Commons (note licence + author), official government/party/PIB handles and press releases. Agency news photos (PTI/ANI/Reuters) are copyrighted: list the source page, don't present them as free to use. Download with `curl -L -o`.

**B-roll video** — prefer official sources (PIB, Sansad TV, ministry/state YouTube channels, DD News) and royalty-free stock (Pexels, Pixabay) for generic shots. List URL + in/out timestamps of the useful 3–8s. Only download (`yt-dlp --download-sections "*00:12-00:20"`) clips that are official/public-domain/royalty-free or that the user confirms they're entitled to use; for TV-channel footage, list it with a note that it's copyrighted and used under news commentary at the creator's discretion.

### 6. Write the pack

`research/<slug>/` should end up with:

- `transcript.*` — from step 2.
- **`edit_sheet.md`** — the main deliverable, one row per beat:

  | Time | Spoken line | Bottom-panel asset (file or URL) | Highlight phrase (sync word) | Top-screen asset | Divider/punch text | SFX/notes |

  The **sync word** is the exact spoken word where the highlighter should sweep — usually the number. Include the 0–3s hook visual and 1–2 punch-title options (2–4 words, Hindi if the reel is Hindi, e.g. "संस्कृति का मज़ाक", "असली सच").
- **`fact_check.md`** — every claim, its verdict, the correct figure, and source links with publish dates. Put ❌ and ⚠️ items at the top.
- **`sources.md`** — numbered list: publisher, headline, date, URL, what it supports.
- `data_cards.md`, `assets/` — as above.
- `caption.md` — Instagram caption (2–3 lines + "Sources:" list) and 5–8 hashtags.

Finish with a short chat summary: number of beats, claims verified/flagged (list every ❌/⚠️ with the fix), assets collected vs. needing manual capture, and the path to `edit_sheet.md`.

## If the user also wants the edit

The pack feeds directly into the edit. Follow `references/style-guide.md` for layout, cards, highlighter timing, pacing and audio. Build the edit only after the user has seen the fact-check, so they can re-record or drop flagged lines first.

**Always show preview still frames before any final render.** Render stills at each beat (one contact sheet plus a few full-size frames), send them to the user, and wait for their go-ahead. Never start the final render without that approval: the user wants to check every layout, card and title first.
