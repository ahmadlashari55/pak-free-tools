# Pak Free Tools — Free Online Tools for Pakistan

Live (after GitHub Pages setup): https://ahmadlashari55.github.io/pak-free-tools/

19 free, client-side tools — no backend, no API key, no sign-up, no database.
One page per tool for SEO (keyword in URL / title / H1, guide + 6 FAQs per page).

## Pakistan calculators
1. **Bijli Bill Calculator Pakistan** (`bijli-bill-calculator.html`) — NEPRA S.R.O. 279(I)/2026 slabs (lifeline / protected / unprotected), FCA + QTA inputs, FC surcharge Rs 3.23, duty 1.5%, GST 18%, non-filer tax 7.5% ≥ Rs 25,000, itemised bill. Last checked 29 Nov 2026. Estimate only — your DISCO bill is final. Verified example: 300 units LESCO unprotected = Rs 13,999 (Rs 46.66/unit, +1 unit = +Rs 1,313).
2. **Salary Tax Calculator Pakistan 2026-27** (`salary-tax-calculator.html`) — FBR slabs 0% to 600k, 1% to 1.2M, 11% to 2.2M, 20% to 3.2M, 25% to 4.1M, 29% to 5.6M, 32% to 7M, 35% above. Slab-by-slab breakdown, monthly + annual. Last checked 29 Nov 2026. Estimate only.
3. **Zakat Calculator** (`zakat-calculator.html`) — cash, gold, silver, business assets in Rs, minus debts, 2.5% Zakat. Nisab: 7.5 tola gold / 52.5 tola silver. Estimate only, not a fatwa.
4. **USD to PKR** (`usd-to-pkr.html`) — dated snapshot rates (interbank Rs 276.40 / open-market Rs 280.00, 29 Nov 2026), editable, NOT live. Estimate only.
5. **Marla to Sq Ft Converter** (`marla-kanal-converter.html`) — 1 marla = 272.25 sq ft, 1 kanal = 20 marla, acre, murabba.
6. **WhatsApp Link Generator Pakistan** (`whatsapp-link-generator.html`) — +92 auto-format, EN/Urdu/Roman Urdu templates, QR via api.qrserver.com.

## Text tools
7. **English to Urdu Translator** (`english-to-urdu.html`) — free MyMemory API, plus a built-in dictionary of 200+ common words as offline fallback. Copy button + Roman Urdu hint.
8. **Roman Urdu to Urdu Keyboard** (`urdu-keyboard.html`) — live Roman-to-Urdu phonetic conversion + on-screen Urdu keyboard. Works offline.
9. **Word Counter** (`word-counter.html`) — words, characters, sentences, paragraphs, reading time, most common words.
10. **Case Converter** (`case-converter.html`) — UPPER, lower, Title Case, Sentence case, live.

## Calculators
11. **Marks Percentage Calculator** (`marks-percentage-calculator.html`) — obtained/total, BISE grade + division. Example: 850/1100 = 77.27%, Grade A, 1st Division.
12. **CGPA Calculator Pakistan** (`cgpa-calculator.html`) — HEC 4.0 scale, per-course GPA, NUST/FAST note.
13. **Age Calculator** (`age-calculator.html`) — years/months/days, total days, next birthday.
14. **Number to Words in Rupees** (`number-to-words.html`) — lakh/crore words. Example: 125,000 → One Lakh Twenty-Five Thousand Rupees Only.

## Image tools
15. **Image Compressor** (`image-compressor.html`) — JPG/PNG via canvas, quality slider, before/after size, download. Fully offline.
16. **Compress Image to 100KB** (`compress-image-to-100kb.html`) — binary-search quality 5–95 then downscale, presets 20/50/100/200KB.
17. **Compress Image to 20KB** (`compress-image-to-20kb.html`) — same engine, DGIP/NADRA preset 350×467 px, max 20KB.
18. **JPG to PNG Converter** (`jpg-to-png.html`) — JPG → PNG via canvas, download. Fully offline.

## Generators
19. **Strong Password Generator** (`password-generator.html`) — length slider, upper/lower/numbers/symbols, strength meter, copy. Uses `crypto.getRandomValues`.

## Privacy
All tools process data in the browser. Nothing is uploaded to a server — except the translation text (sent to the free MyMemory translation service) and the WhatsApp QR image (made from your link by api.qrserver.com).

## Rates — last checked 29 Nov 2026
Bijli: NEPRA S.R.O. 279(I)/2026 (12 Feb 2026), GoP applicable rates. FCA Oct 2026 Rs 1.1086, QTA Rs 0.5194 (Sept–Nov 2026). Salary tax: FBR Tax Year 2026-27. USD/PKR: snapshot only, not live. All rate tools are estimates; the official bill/notice is final.

## Hosting (free, GitHub Pages)
1. Create a new public repo named `pak-free-tools` on GitHub.
2. Upload all files from this folder to the repo root (`main` branch).
3. Settings → Pages → Deploy from branch → `main` / `/ (root)` → Save.
4. Visit https://ahmadlashari55.github.io/pak-free-tools/
5. In Google Search Console, add the property, submit `sitemap.xml`, and request indexing for the homepage + each tool page. Indexing usually takes 2–7 days; ranking for long-tail keywords typically takes 2–4 weeks. No ranking is guaranteed.

## Files
- `index.html` — homepage, search + category filters, all 26 tools, FAQ
- 19 tool pages (one per tool, see above)
- `style.css`, `tools.js` (dictionary + Roman Urdu map + shared calculators + image compression engine), `main.js`
- `robots.txt`, `sitemap.xml`, `.nojekyll`

Made by Muhammad Ahmad Raza, Rahim Yar Khan, Pakistan.
Portfolio: https://ahmadlashari55.github.io/fiver-portfolio/
