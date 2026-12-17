# BUILD FOR QUAID — Quaid-e-Azam Muhammad Ali Jinnah Website

Complete static website (plain HTML/CSS/JS, no build step) for the BUILD FOR QUAID
competition by Coding Hawks. Deployable as-is to Vercel or GitHub Pages.
Design Concept 4 — Modern Pakistani Heritage: #087443 / #0B5D3B green, white,
#F3F7F4 soft background, #202820 text, #DCE8DF borders. Lora headings, Inter body,
Noto Nastaliq Urdu for Urdu UI. No gold/silver/neon. No AI-generated historical images.
Not connected to Google Search Console; no indexing campaign (clean titles/meta only).

## Pages completed
- index.html — home: intro animation (first visit per session, ~2.5s, skip button,
  reduced-motion respected), hero, journey cards, milestones, speeches, quotes,
  gallery preview, closing legacy section, footer
- biography.html — introduction, birth/family, education, legal career, politics,
  Pakistan Movement, leadership/final years, significance (source disagreements flagged)
- timeline.html — 21 verified events, 1876–1948, each with source reference
- speeches.html — 11 Aug 1947 extracts (labelled) + full-transcript links; early
  legislative speeches 1912–1917 (archive collection description, labelled);
  The Nation's Voice volumes (Academy description)
- quotes.html — 9 exact-wording quotations, all from the 11 Aug 1947 National
  Assembly transcript, searchable/filterable, each with context + source
- vision.html — documented statements separated from labelled interpretation
- gallery.html — authentic attributed photographs + labelled placeholders where no
  verified photo exists
- documents.html — National Archives collections, Chughtai scan record, Academy
  publications, transcripts; each labelled original/photocopy/scan/transcription
- legacy.html — leadership, creation of Pakistan, principles, significance
- sources.html — all sources grouped, with honest access notes
- search.html — functional site-wide search over a JS index (pages, sections,
  quotes, timeline events, documents)
- styles.css, script.js, sitemap.xml, robots.txt

Features: green nav with crescent-and-star SVG logo, mobile hamburger menu,
English/اردو language switch (UI/nav translated, choice persisted; long articles
English-only and clearly noted; quotes kept in original English), skip link,
keyboard-friendly focus states, responsive (no horizontal scroll at 390px),
image onerror fallback to a clean placeholder.

## Sources actually inspected (17 Dec 2026)
1. PID, Government of Pakistan — pid.gov.pk/site/profile/1 ✔
2. National Archives — Major Collections ✔
3. National Archives — home ✔
4. National Assembly — Parliamentary History (id=75) ✔
5. National Assembly — 11 Aug 1947 address (id=74) ✔
6. From Jinnah to Quaid / Quaid-i-Azam Academy publications ✔
7. Chughtai Library — Early Legislative Speeches record ✔
8. pakistani.org — 11 Aug 1947 transcription ✔
9. The Epoch Institute — Constituent Assembly speech ✔
10. Wikipedia — Muhammad Ali Jinnah (cross-check only) ✔
11. Wikimedia Commons — category + 4 file pages (identity/date/licence) ✔
12. Encyclopaedia Britannica — Mohammed Ali Jinnah ✔ (full text)
13. NIHCR Archive Collection ✘ — 403 Forbidden; nothing from it used or claimed
14. Dawn — relevant articles located via search ("Pakistan's salvation",
    "Jinnah's vision of Pakistan", "Quaid's view of minorities",
    "The Testament of Mr Jinnah"); full text could not be opened during
    research (only search excerpts readable), so no fact/quote depends on Dawn.
    Listed on sources.html for further reading.

## Content that could not be verified / was omitted
- NIHCR archive contents (403) — omitted entirely.
- Dawn article full text — not used as evidence for any claim.
- Quotations from any speech other than 11 Aug 1947 — omitted (no inspected
  transcript); The Nation's Voice / Jinnah Papers volumes not inspected page by
  page, so only the Academy's own descriptions are used.
- Birth date disagreement flagged on site: 25 Dec 1876 (PID/Wikipedia/Jinnah
  himself) vs 20 Oct 1875 (Karachi school records, per Britannica).
- Governor-General start flagged: 15 Aug 1947 (PID) vs 14 Aug 1947 (Wikipedia).
- No detailed economic/education programme claimed — no inspected source states one.
- Full Urdu translation of long articles — not available; UI-only, clearly noted.

## Authentic photographs still required from the owner
Each needs: archive/source, date (if known), caption facts, and reuse licence.
1. gallery.html (Early Life) — young Jinnah or Wazir Mansion, Karachi; portrait or landscape.
2. gallery.html (Political Career) — Muslim League session / Lahore, March 1940; landscape.
3. gallery.html (Political Career) — a documented historical meeting with identified
   people, place and date; landscape.
4. gallery.html (National Events) — first Constituent Assembly session, 11 Aug 1947; landscape.
5. gallery.html (Final Years) — Governor-General period, 1947–1948; portrait or landscape.
Until supplied, clean labelled placeholders are shown. No AI substitutes.

Photographs already used (all Wikimedia Commons, licences checked on file pages):
Jinnah 1945 portrait (public domain), Jinnah in barrister's robes 1945 (public
domain), Jinnahbhai Poonja (public domain in India), Lincoln's Inn 2006 by Edward
(public domain; modern photo of the Inn, labelled as such). Three licence-verified images are hotlinked from Wikimedia Commons (owner chose hotlink route, 17 Dec 2026);
the Jinnahbhai Poonja portrait is NOT used (licence unclear — placeholder shown).

## Technical notes
- No build step; open index.html or deploy the folder as-is.
- Fonts load from Google Fonts with system fallbacks; site works offline except
  fonts and hotlinked Wikimedia images (which fall back to placeholders).
- Intro shows once per browser session (sessionStorage), ~2.5s, skippable,
  disabled for prefers-reduced-motion, never blocks if the photo fails.
- Search index lives in script.js; add entries there when adding content.
- Repository: Rohan-Naeem/Quaid-e-Azam (owner supplied 17 Dec 2026).


## Owner decisions implemented (17 Dec 2026)
- Birth date: 25 December 1876 is the main, officially recognised date site-wide;
  Biography carries a note that some Sindh Madressatul Islam school-register
  entries record 20 October 1875 (cited to Britannica; not presented as fact).
- Governor-General: 14 August 1947 = Independence Day / Transfer of Power
  (some listings count the period from this date); 15 August 1947 = sworn in,
  oath by Mian Sir Abdur Rashid (National Assembly, History of Parliament).
  Timeline has separate entries for each; 14 August is never called oath date.
  No Cabinet Division claim is made (not verified).
- Urdu: interface/navigation/buttons/labels in English/Urdu; long articles
  English-only; Urdu mode shows "This article is currently available in
  English." No auto-translated articles or quotations.
- Images: 3 licence-verified Commons photographs hotlinked from Wikimedia
  thumbnail servers (owner chose hotlink route over local download, 17 Dec
  2026, because the GitHub snapshot push route is UTF-8 text-only), with
  creator/source/licence in captions and on sources.html. Jinnahbhai Poonja
  portrait NOT used: file page gives no author/date and public-domain status
  in India only — licence unclear, placeholder shown.
- Missing photographs: 5 placeholders kept; see IMAGE-REQUIREMENTS.md.
- Sources: sources.html overhauled as "Research Sources & References" —
  primary vs secondary, only inspected/used sources, each with institution,
  URL, date, accessed 17 Dec 2026 and content supported; NIHCR/Dawn/Poonjha
  in a separate "Not Used — Access Limitations" section. Linked in nav and
  footer on every page, plus a small Sources & References link on every
  content page. Cross-check script: all 20 external URLs cited site-wide
  appear on sources.html; every used-list source is cited/used elsewhere.
- Quotes unchanged (9 verified); Nation's Voice/Jinnah Papers descriptions
  limited to Academy page; no invented economic/education programme.
- **Not complete yet:** final visual testing in a real browser (desktop +
  mobile: intro, logo, progress, navigation, search, language switch, all
  pages, images, links, responsiveness, console errors) must be done after
  push/deploy before the website is declared complete.


## Image update (17 Dec 2026, owner instruction: find or make)
Authentic photographs found and added (hotlinked, captions + sources.html):
- Wazir Mansion, Kharadar, Karachi — Ghazala Shah, 27 Sep 2017, CC BY-SA 4.0
  (modern photograph, labelled as such) — Gallery Early Life.
- M. A. Jinnah and Mohandas Gandhi, 1944 — Kulwant Roy, public domain
  (Pakistan/India/US per file page) — Gallery Political Career.
Not found with verified identity/date/licence, so designed SVG illustration
placeholders (labelled "not a historical photograph", never AI/fake photos):
Lahore March 1940 session; Constituent Assembly 11 Aug 1947; Governor-General
1947-1948; Jinnahbhai Poonja portrait. Candidates checked and rejected:
Lahore 1940 working-committee scan (unknown source, PD outside India unclear);
GGJinnah.jpg (14 Aug 1947, not 11 Aug / not Governor-General period).
