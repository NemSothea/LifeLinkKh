# Facebook page playbook · សៀវភៅណែនាំទំព័រហ្វេសប៊ុក

> **Owner:** PO (Sourn Savourn), for copy and the calendar. **Moderator:** Tech Lead (Nem Sothea)
> until volunteer moderators are named. **Page:** https://www.facebook.com/profile.php?id=61597063170228
> **Status:** draft, 2026-11-29. A person posts and replies. Nothing here is posted automatically.
>
> - Khmer first, English second, in every post.
> - Strings marked *(shipped)* are the app's and portal's own text (`app.disclaimer`,
>   `portal.moneyNotice`) or launch-post Khmer reviewed by Nem Sothea on 2026-11-07. Keep them word for word.
> - Every other Khmer line is `[km-review]` until a native speaker checks it.
> - Facts about blood donation come from [`docs/po/research/2026-09-cambodia-donation-reality.md`](../po/research/2026-09-cambodia-donation-reality.md)
>   and carry its confidence. Anything it marks `[unverified]` is not posted as fact.

---

## 0. What the page is for, and what it is not

**For:** telling donors and families that LifeLink exists, teaching them how blood donation in
Cambodia actually works, how to use the app safely, and thanking donors.

**Not for:** finding blood for a patient through comments or Messenger, medical advice, or any
money. Volunteers cannot get blood for anyone through Facebook ([`channels.md`](channels.md):
"never an emergency line"). Urgent needs go to the app, the hospital, or the National Blood
Transfusion Center (NBTC).

**The one rule above all:** never let the page make someone wait. If a person writes in an
emergency, the reply in section 3 goes out at once, so they turn to the hospital and the NBTC
instead of waiting on us.

---

## 1. Before promoting the page — the go/no-go list

Promoting a page for an app that can't serve people does harm. All must be true (Tech Lead signs):

- [ ] **The app can post a request on production.** The `createRequest` Int64 fix is deployed
      (found 2026-11-29: Android requests were refused since ADR 0010).
- [ ] **The full path works on production with two real phones:** post, admin approves, donor gets
      the push, donor accepts, family sees the contact.
- [ ] **Request review is staffed** (section 6): at least two admins on the rota, with a Telegram
      alert to the admin group for every new request.
- [ ] **NBTC contact checked** from the NBTC's own page
      ([Cambodia Blood Service](https://www.facebook.com/cambodiabloodservice/)) and pasted into
      `[NBTC_CONTACT]` below. Never guess a phone number.
- [ ] Pinned post (section 2) published; Messenger auto-reply (section 3.6) on.

---

## 2. Pinned post

Attach video 1 (`docs/community/video-scripts.md`) or `facebook-cover.png`. Replace `[NBTC_CONTACT]`.

### ខ្មែរ

> 🩸 **LifeLink KH (ជីវិត) ជាអ្វី?**
>
> LifeLink KH (ជីវិត) ជាកម្មវិធីឥតគិតថ្លៃ ដែលភ្ជាប់គ្រួសារអ្នកជំងឺ ជាមួយអ្នកបរិច្ចាគឈាមស្ម័គ្រចិត្តនៅភ្នំពេញ។ *(shipped)*
>
> • អ្នកបរិច្ចាគ៖ ចុះឈ្មោះ ហើយទទួលការជូនដំណឹង ពេលមាននរណាម្នាក់ត្រូវការក្រុមឈាមរបស់អ្នក។ *(shipped)*
> • គ្រួសារ៖ ស្នើសុំឈាមក្នុងកម្មវិធី។ អ្នកគ្រប់គ្រងពិនិត្យរាល់សំណើ មុននឹងជូនដំណឹងទៅអ្នកបរិច្ចាគ។ `[km-review]`
>
> 📲 ដំឡើងសម្រាប់ Android៖ https://lifelinkkh.vercel.app/km/download
> 🚑 បន្ទាន់? សូមទាក់ទងមន្ទីរពេទ្យ ឬមជ្ឈមណ្ឌលជាតិផ្តល់ឈាម៖ [NBTC_CONTACT] `[km-review]`
>
> LifeLink មិនដែលសុំប្រាក់ពីអ្នកទេ។ កុំទិញ ឬលក់ឈាមដាច់ខាត៖ តាមគោលនយោបាយជាតិ ឈាមគឺឥតគិតថ្លៃ។ *(shipped)*
> LifeLink KH ជួយភ្ជាប់អ្នកបរិច្ចាគឈាម និងអ្នកជំងឺ។ វាមិនជំនួសមជ្ឈមណ្ឌលជាតិផ្តល់ឈាម ឬដំបូន្មានវេជ្ជសាស្ត្រឡើយ។ *(shipped)*

### English

> 🩸 **What is LifeLink KH (ជីវិត)?**
>
> A free app that connects patient families with voluntary blood donors in Phnom Penh.
>
> • Donors: register and get an alert when someone needs your blood type.
> • Families: request blood in the app. An admin checks every request before any donor is alerted.
>
> 📲 Install for Android: https://lifelinkkh.vercel.app/en/download
> 🚑 Emergency? Contact the hospital or the National Blood Transfusion Center: [NBTC_CONTACT]
>
> LifeLink never asks for money. Never pay or accept payment for blood: by national policy, it is free.
> LifeLink KH helps connect donors and patients. It does not replace the National Blood Transfusion Center or medical advice.

---

## 3. Reply templates

Copy, don't improvise. Reply in the language the person wrote in; Khmer if unsure.

### 3.1 Someone posts a blood request in the comments (with a name or phone number)

**First hide the comment** (not delete: they can still see it, others can't). A phone number or a
patient's name in public invites brokers and scammers. Then reply:

> ខ្មែរ `[km-review]`: សូមអភ័យទោស យើងបានលាក់មតិរបស់អ្នក ដើម្បីការពារលេខទូរស័ព្ទ និងព័ត៌មានអ្នកជំងឺ។ សូមស្នើសុំក្នុងកម្មវិធី LifeLink៖ https://lifelinkkh.vercel.app/km/download — មានតែអ្នកបរិច្ចាគដែលយល់ព្រមប៉ុណ្ណោះ ទើបឃើញលេខរបស់អ្នក។ បើបន្ទាន់ខ្លាំង សូមទាក់ទងមន្ទីរពេទ្យ ឬមជ្ឈមណ្ឌលជាតិផ្តល់ឈាម៖ [NBTC_CONTACT]។ ជូនពរអ្នកជំងឺឆាប់ជាសះស្បើយ។

> English: Sorry — we hid your comment to protect the phone number and the patient's details.
> Please request in the LifeLink app: https://lifelinkkh.vercel.app/en/download — only a donor who
> accepts sees your number. If it is very urgent, contact the hospital or the National Blood
> Transfusion Center: [NBTC_CONTACT]. We wish the patient a quick recovery.

### 3.2 A family asks "how do we get blood?" — teach replacement donation

Most units in Cambodia come from **replacement donation**: the family brings relatives or friends
of **any** blood type to donate at the blood bank, and the bank issues the patient's type from its
tested stock (research §2, §4). A family that knows this is helped faster than by any app.

> ខ្មែរ `[km-review]`: នៅកម្ពុជា គ្រួសារភាគច្រើនអាចជួយបាន ដោយនាំសាច់ញាតិ ឬមិត្តភក្តិ (ក្រុមឈាមណាក៏បាន) ទៅបរិច្ចាគនៅធនាគារឈាម ហើយធនាគារឈាមនឹងផ្តល់ឈាមត្រូវក្រុមដល់អ្នកជំងឺ។ សូមសួរមន្ទីរពេទ្យ ឬមជ្ឈមណ្ឌលជាតិផ្តល់ឈាមអំពីរបៀបនេះ។ អ្នកក៏អាចស្នើសុំក្នុងកម្មវិធី LifeLink ដែរ ដើម្បីរកអ្នកបរិច្ចាគស្ម័គ្រចិត្តនៅជិត។

> English: In Cambodia most families can help by bringing relatives or friends — of any blood type —
> to donate at the blood bank; the bank then gives the patient the right type. Ask the hospital or
> the National Blood Transfusion Center about this. You can also request in the LifeLink app to
> find voluntary donors nearby.

### 3.3 Someone offers to sell blood, or asks for payment

**Delete the comment.** Ban on the second time. Paid donation is against national policy and
paid donors hide among family donors with higher infection rates (research §2, §4). If it's a
question rather than an offer, reply:

> ខ្មែរ *(shipped)*: LifeLink មិនដែលសុំប្រាក់ពីអ្នកទេ។ កុំទិញ ឬលក់ឈាមដាច់ខាត៖ តាមគោលនយោបាយជាតិ ឈាមគឺឥតគិតថ្លៃ។

> English: LifeLink never asks for money. Never pay or accept payment for blood: by national policy, it is free.

### 3.4 Medical or eligibility questions ("can I donate if I…?")

Never answer the medical part. Give only what the app itself says, then refer:

> ខ្មែរ `[km-review]`: យើងមិនអាចផ្តល់ដំបូន្មានវេជ្ជសាស្ត្របានទេ។ ក្នុងកម្មវិធី មាន «អ្វីដែលត្រូវរំពឹងនៅពេលបរិច្ចាគឈាម»។ សម្រាប់សំណួរសុខភាព សូមសួរមជ្ឈមណ្ឌលជាតិផ្តល់ឈាម ឬគ្រូពេទ្យ៖ [NBTC_CONTACT]។

> English: We can't give medical advice. The app has a "What to expect when donating" guide. For
> health questions, please ask the National Blood Transfusion Center or a doctor: [NBTC_CONTACT].

### 3.5 Bug or "the app doesn't work"

> ខ្មែរ `[km-review]`: សូមអរគុណដែលប្រាប់យើង! សូមផ្ញើរូបថតអេក្រង់ និងម៉ូដែលទូរស័ព្ទ ក្នុងក្រុម Telegram៖ https://t.me/LifeLinkKH ឬបើកបញ្ហានៅ GitHub។

> English: Thanks for telling us! Please send a screenshot and your phone model in our Telegram
> group: https://t.me/LifeLinkKH, or open an issue on GitHub.

The moderator turns it into a GitHub issue ([`channels.md`](channels.md) rule).

### 3.6 Messenger auto-reply (Instant Reply)

> ខ្មែរ `[km-review]`: សួស្តី! នេះជាសារស្វ័យប្រវត្តិ។ បើត្រូវការឈាមបន្ទាន់ សូមទាក់ទងមន្ទីរពេទ្យ ឬមជ្ឈមណ្ឌលជាតិផ្តល់ឈាមភ្លាមៗ៖ [NBTC_CONTACT] ហើយស្នើសុំក្នុងកម្មវិធី៖ https://lifelinkkh.vercel.app/km/download ។ យើងនឹងឆ្លើយតបក្នុងរយៈពេលពីរបីម៉ោង។ LifeLink មិនដែលសុំប្រាក់ពីអ្នកទេ។

> English: Hi! This is an automatic reply. If you need blood urgently, contact the hospital or the
> National Blood Transfusion Center right away: [NBTC_CONTACT], and request in the app:
> https://lifelinkkh.vercel.app/en/download. We reply within a few hours. LifeLink never asks for money.

---

## 4. Moderation rules

| Content | Action |
|---|---|
| Patient name, phone number, hospital bed, or ID in a comment | **Hide**, reply 3.1 |
| Selling or buying blood, asking for money, "donor available for $" | **Delete**; ban on repeat |
| Unverified request reposted from elsewhere | Hide; the page never shares a request the admin hasn't approved |
| Medical claims or advice by anyone | Hide if harmful; reply 3.4 |
| Spam, scams, impersonating LifeLink or the NBTC | Delete, ban, report to Facebook |
| Harassment, hate ([`CODE_OF_CONDUCT.md`](../../CODE_OF_CONDUCT.md)) | Delete, ban |
| Criticism of the app | **Keep.** Thank them, answer honestly, open an issue |

Turn on Facebook's profanity filter and add keyword moderation for `$`, `ដុល្លារ`, `លុយ`, `លក់ឈាម`,
`ទិញឈាម` `[km-review]` so those comments are held for review.

---

## 5. Weekly calendar

One post a day at most; three a week is plenty. Short, Khmer first, one picture or video.

| Day | Theme | Ideas (facts from the research doc only) |
|---|---|---|
| **Monday** — learn · រៀន | How donation works | Replacement donation for families (3.2) · who can donate: at least 45 kg, a standard unit is 350 ml (research §3) · wait 3 months (men) / 4 months (women) between donations — the app's rule (DEC-019); say "the NBTC can confirm" until they do · blood types and who can give to whom |
| **Wednesday** — how to · របៀប | Using the app | Install (video 2) · accept an alert · post a request · why admins check requests · why your number is only shown to a donor who accepts |
| **Friday** — thank you · អរគុណ | People | A donor story **with written consent** and no patient details · thank the volunteers · a milestone |
| **Monthly, first Monday** | Honest numbers | Donors registered, requests, matches, from `cd firebase && npm run metrics -- --project lifelinkkh`. Small real numbers beat big claims. Never round up |

**Seasonal posts, early:** before Khmer New Year (road-accident peak; NBTC stocks were at 50% in
April 2022 — research §2) and at the start of dengue season. Encourage donating *before* the rush.

**Never post:** a patient's photo or name, a hospital ward, a request the admin hasn't approved,
statistics the research marks `[unverified]`, or claims like "saves 3 lives" that we have no source for.

---

## 6. Request review rota — the job that actually saves time

Every request waits for an admin before any donor is alerted (DEC-015). The page can't help if
that queue is slow.

- **Target:** a request is approved or rejected within **15 minutes**, day and night.
- **People:** at least two, ideally four, trusted admins. Night shifts in turns. Volunteers are
  vetted by the Tech Lead and get an `ADMIN` portal account (DEC-014); never share one account.
- **Alert:** each new `PENDING` request should ping an admin Telegram group. *Not built yet* —
  open a GitHub issue for it; until then admins keep the portal's review queue open.
- **Reject** what looks fake or commercial; when unsure, call the hospital listed, not the requester.
- **Write down** each shift's approvals in the admin group, so the next person knows what's open.

---

## 7. Growth — in this order

1. **One anchor partner:** a university health faculty, a nursing school, or a Red Cross youth
   club. Its volunteers register as donors together. Make first contact in person.
2. **Ask the NBTC** to look over the Monday posts. Their review keeps facts correct and is worth
   more than likes. A person on the team makes first contact; the page never tags them uninvited.
3. **Recruit volunteers** for named roles: request reviewers (section 6), Khmer writers
   ([`translating.md`](translating.md)), page moderators. They join in Telegram.
4. **Measure monthly:** GitHub release downloads (installs), metrics (donors, requests, matches),
   and the median time from request to approval. Post the honest numbers.

No paid ads until the go/no-go list (section 1) has held for a month and the rota keeps its target.

---

## 8. Checklist for every post

- [ ] Khmer first, English second; new Khmer reviewed.
- [ ] No patient names, photos, phone numbers or wards.
- [ ] Facts traceable to the research doc or the app; nothing `[unverified]` stated as fact.
- [ ] The money line or the disclaimer, if the post is about requests or donating.
- [ ] Links opened from a phone on mobile data.
