# Video scripts · ស្គ្រីបវីដេអូ

> **Owner:** PO (Sourn Savourn), for copy. The Tech Lead (Nem Sothea) gives the go/no-go and makes the
> AI shots in Draw Things. Claude records the app screens and does the final edit (`ffmpeg`).
> **Status:** draft. A human publishes every video. Nothing here is posted automatically.
>
> Rules for every video:
> - **App screens are real screen recordings** from the showcase demo (`seed:showcase`, no real people).
>   Never generate app UI with AI. It invents buttons and text, and that misleads people about the app.
> - **AI shots never contain text.** Image models scramble Khmer script. All words are captions, burned
>   in afterwards with the bundled Kantumruy Pro font.
> - **No real logos and no recognizable real places.** No NBTC, Calmette, Red Cross or hospital branding.
> - **AI shots carry a small "illustration · រូបភាពគំនូរ" label** in a corner. Its people are not real
>   patients or donors and must not look like a news report.
> - **No medical claims beyond what the app already says.** The end card reuses the shipped disclaimer
>   (`app.disclaimer`) word for word, as `launch-posts.md` does.
> - New Khmer in this file is marked `[km-review]` until a native speaker checks it.
> - Raw and finished video files stay **out of git**: `~/Movies/lifelink-video/raw/` and
>   `~/Movies/lifelink-video/out/`. Name AI clips by shot (`s1.mp4`, `s2.mp4`, …).

---

## Draw Things: shared settings

These are starting points. Change them if a model in Draw Things recommends something else.

| Setting | Value |
|---|---|
| Aspect | 9:16 vertical. 480×832 for drafts, 720×1280 for finals |
| Workflow | Text-to-image first (4 seeds, keep the best), then image-to-video from that frame. Generating video straight from text gives less control over faces and framing |
| Clip length | About 5 s each (e.g. 81 frames at 16 fps). The edit trims them to 3–5 s |
| Consistency | Same style block and same seed family for every shot. The "mother" and "donor" should look like the same people across shots |
| Motion | Slow: a gentle push-in, a small head turn, light flicker. Fast motion warps faces and hands |

**Style block** — paste at the start of every image prompt:

```
soft cinematic 3D animation style, warm and hopeful, gentle rim light, shallow depth of field,
Southeast Asian setting, Cambodian people, muted colors with deep red #C62828 accents,
clean composition, vertical frame
```

An illustrated 3D style rather than photoreal, on purpose: it reads as a story, not as footage of real
patients, and it stays consistent across clips.

**Negative prompt** — use for every shot:

```
text, letters, words, captions, subtitles, watermark, logo, brand, signage, Khmer script, numbers,
user interface, screen content, blood, gore, needle close-up, syringe, wound, crying in pain,
deformed hands, extra fingers, distorted face, photorealistic news photo, low quality, blurry
```

---

## Video 1 — Why (30 s) · ហេតុអ្វី

**For:** everyone. **Where:** Facebook Reel, TikTok, Telegram, top of the README.
**Story:** today a family posts on Facebook and waits. With LifeLink, matching donors nearby get an alert.

| # | Time | Source | Shot | Caption ខ្មែរ `[km-review]` | Caption English |
|---|---|---|---|---|---|
| S1 | 0–4 s | AI | Mother in a hospital corridor at night, holding a phone | ម៉ោង ២ យប់។ ម្តាយត្រូវការឈាម O+ បន្ទាន់។ | 2 a.m. Mum needs O+ blood, now. |
| S2 | 4–8 s | AI | Close on her thumb scrolling an endless feed, screen glow on her face | ប្រកាសលើហ្វេសប៊ុក… ហើយរង់ចាំ។ | Post on Facebook… and wait. |
| S3 | 8–12 s | Screen | Requester posts a request in the app (O+, hospital, contact) | ជាមួយ LifeLink KH ស្នើសុំតែម្តង។ | With LifeLink KH, ask once. |
| S4 | 12–16 s | AI | Young donor across the city; their phone lights up red on a table | អ្នកបរិច្ចាគ O+ នៅជិតៗ ទទួលដំណឹងភ្លាមៗ។ | Nearby O+ donors get an alert, right away. |
| S5 | 16–20 s | Screen | Donor opens the alert and accepts | ឆ្លើយតបតែមួយចុច។ | Answer with one tap. |
| S6 | 20–25 s | AI | Donor arrives at a calm, generic blood center; small bandage on the arm, smiling with the mother | បរិច្ចាគឈាម។ សង្គ្រោះជីវិត។ | Give blood. Save a life. |
| S7 | 25–30 s | End card | Rendered by Claude, not AI: logo, "Free · Android", download link, Telegram, disclaimer | ឥតគិតថ្លៃ · ដំឡើងសម្រាប់ Android | Free · Install for Android |

End-card links: `lifelinkkh.vercel.app/km/download` (km cut) or `/en/download` (en cut), and `t.me/LifeLinkKH`.
Disclaimer line: the shipped `app.disclaimer` string, small, at the bottom.

### Prompts for the AI shots

**S1 — the wait**
- Image: `[style block], a Cambodian woman in her 40s standing alone in a quiet hospital corridor at night,
  holding a smartphone with both hands, worried expression, cool blue night light, empty plastic chairs,
  a single warm light at the end of the corridor, medium shot`
- Motion: `slow push-in toward her face, she looks down at the phone and back up, fluorescent light flickers softly`

**S2 — the feed**
- Image: `[style block], close-up of a woman's hand holding a smartphone at night, thumb on the screen,
  the screen is a soft blurred glow with no readable content, the glow lights her tired face from below,
  dark background`
- Motion: `thumb scrolls slowly upward again and again, glow shifts gently, slight handheld sway`

**S4 — the alert**
- Image: `[style block], a Cambodian man in his 20s in a small apartment in Phnom Penh at evening,
  sitting at a wooden table, his smartphone face-up on the table glowing with a soft red light,
  city lights through the window behind him, medium shot`
- Motion: `the phone pulses with red light, he turns his head toward it and picks it up, slow push-in`

**S6 — the donation**
- Image: `[style block], the same young Cambodian man sitting in a bright, calm, generic blood donation room,
  a small round bandage on his inner arm, smiling warmly, the Cambodian woman from the hospital standing
  beside him with relief and gratitude, soft morning light, no signage`
- Motion: `she places her hand on her heart and bows slightly in thanks (sampeah), he smiles back, gentle camera drift`

Spare shots, if there's time (useful for thumbnails and Facebook posts):
- `[style block], a map-like abstract view of Phnom Penh at night with small warm red dots lighting up one by one, top-down, no text`
- `[style block], a single red drop of light forming a heart shape above a smartphone held in an open hand, dark background`

---

## Video 2 — Donor how-to (60–90 s) · របៀបប្រើសម្រាប់អ្នកបរិច្ចាគ

**For:** donors. **Where:** Facebook, pinned in Telegram, the handbook install chapter.
All screen recordings, from the showcase demo on an Android emulator. No AI shots.

| # | Screen | Caption ខ្មែរ `[km-review]` | Caption English |
|---|---|---|---|
| D1 | `/km/download` page in a phone browser, tap Download | ទាញយកកម្មវិធីពី lifelinkkh.vercel.app | Download from lifelinkkh.vercel.app |
| D2 | Android "install unknown apps" prompt, shown slowly | Android នឹងសួរ — ចុច «អនុញ្ញាត» | Android will ask: tap Allow |
| D3 | Sign in | ចូលដោយគណនី Google | Sign in with Google |
| D4 | Pick donor, set blood type, district, last donation | ជ្រើសក្រុមឈាម និងខណ្ឌរបស់អ្នក | Choose your blood type and district |
| D5 | Home shows eligibility | កម្មវិធីប្រាប់អ្នកពេលអាចបរិច្ចាគម្តងទៀត | The app tells you when you can give again |
| D6 | An alert arrives; open it | ពេលមានអ្នកត្រូវការក្រុមឈាមរបស់អ្នក អ្នកទទួលដំណឹង | When someone needs your blood type, you get an alert |
| D7 | Accept | ឆ្លើយតបតែមួយចុច | Answer with one tap |
| D8 | End card (same as S7) | ឥតគិតថ្លៃ · ដំឡើងសម្រាប់ Android | Free · Install for Android |

D2 caption: check the exact Android wording on the test phone before burning it in. It differs by
Android version and by the phone's language.

---

## Video 3 — Family how-to (60 s) and Video 4 — Developer tour (2 min)

Scripts follow after Video 1 and 2 ship. Video 3 follows the request flow (post, admin approves, donors
answer). Video 4 is English, landscape: what it is, the stack (Flutter, Next.js, Firebase), and how to
pick a good first issue.

---

## Checklist before posting any video

- [ ] Every app shot is a real recording from showcase data. No real names, phones or uids on screen.
- [ ] No AI shot contains text, a logo or a real place.
- [ ] AI shots carry the "illustration · រូបភាពគំនូរ" label.
- [ ] Khmer captions reviewed by a native speaker; `[km-review]` removed.
- [ ] End card links opened from a phone on mobile data.
- [ ] The video works on mute (all meaning is in the captions).
