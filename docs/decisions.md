# Decisions (DEC)
next: 009

> **Relocated 2026-08-07** from `docs/pm/decisions.md`. The PM role was dropped and `docs/pm/` was
> deleted, but a decision register is a project artefact, not a role's artefact — DEC-001..003 are
> cited by four FRs, `features/index.md`, and root `CLAUDE.md` section 4. It lives at the `docs/`
> root alongside `cheat-sheet.md` and `roles-and-flows.md`, which are also project-level.
>
> **From 2026-08-07, hard-to-reverse technical decisions go in `tech-lead/adr/` instead.** This
> register stays for the three below and for any future cross-role decision that is not architectural.
> Recent ADRs, indexed here so there is one place to look:
>
> | ID | Decision | Date |
> |----|----------|------|
> | [ADR 0002](tech-lead/adr/0002-auth-google-sign-in.md) | Auth via Google Sign-In, not phone OTP | 2026-08-07 |
> | [ADR 0003](tech-lead/adr/0003-donor-location-precision.md) | Donor location: district + coarse coordinates no API returns | 2026-08-07 |
> | [ADR 0004](tech-lead/adr/0004-abo-rh-compatibility-lookup-table.md) | ABO/Rh compatibility as a seeded lookup table | 2026-08-07 |
> | [ADR 0009](tech-lead/adr/0009-firebase-replaces-spring-boot-and-postgres.md) | Firebase replaces Spring Boot + PostgreSQL (branch `feat/firebase-backend`) | 2026-09-26 |

| ID | Decision | Date |
|----|----------|------|
| DEC-001 | 56-day eligibility computation moves from M5 to M4 | 2026-07-31 |
| DEC-002 | FCM request-alert push moves from M5 to M4; FCM token registration moves to M3 | 2026-07-31 |
| DEC-003 | Metrics event capture is a per-milestone delivery requirement, not a milestone item | 2026-07-31 |
| DEC-004 | Scope cut to 8 buildable FRs; 8 deferred; M3/M4 given 3 weeks each | 2026-08-07 |
| DEC-005 | Seed all 14 Phnom Penh districts; `1213`/`1214` ship provisional rather than withheld | 2026-08-18 |
| DEC-006 | iOS build target added to M6, scope capped at device/simulator build, no App Store submission | 2026-08-27 |
| DEC-007 | M7 internal-testing backend reached via tunnel (ngrok/cloudflared) to a laptop, not a hosted deploy | 2026-08-29 |
| DEC-008 | New M8 (ungraded): a demo-script.md walkthrough for explaining the app to a first-time viewer | 2026-08-29 |

---

## DEC-001 — Eligibility computation moves to M4

**Date:** 2026-07-31 · **Decided by:** PO (held by Nem Sothea at the time; the PM role no longer exists)

### Context
`CLAUDE.md` section 4 scheduled the 56-day cooldown in M5. `FR-MATCH-001` is an M4 feature and its
`prd.md` FR-05 acceptance criteria state that only eligible donors are matched. M4 as scheduled could
not satisfy its own criteria.

### Decision
The **computation** of eligibility lands in M4 alongside matching. The donor-facing eligibility
display and the reminder push stay in M5 with donation history.

`CLAUDE.md` section 4 amended: M4 gains "56-day eligibility computation", M5 keeps history and the
eligibility reminder.

### Why this and not the alternative
Moving `FR-MATCH-001` to M5 instead would have pushed the product's central feature into the same
milestone as history and push, leaving M4 with request creation alone. Eligibility computation is a
date comparison against `donations.donated_on` — the cheap half of the feature. The expensive half is
the UI and the scheduled reminder, and neither is needed to filter a matching query.

### Consequence
M4 grows. `FR-DONOR-002` now spans two milestones: computation at M4, donor-visible status at M5. QA
should test the M4 half through matching results, not through a screen — there is no screen yet.

---

## DEC-002 — Request-alert push moves to M4, token registration to M3

**Date:** 2026-07-31 · **Decided by:** PO (held by Nem Sothea at the time; the PM role no longer exists)

### Context
`CLAUDE.md` section 4 scheduled FCM push in M5, but `prd.md` FR-04's acceptance criteria say that on
request creation "matching + notification runs automatically" — and request creation is M4. M4 as
scheduled would have delivered matching that alerts nobody.

### Decision
The **request-alert push** (`FR-NOTIFY-001`) moves to M4. The **eligibility reminder push**
(`FR-NOTIFY-002`) stays in M5. FCM **token registration** moves earlier still, into M3 with
`FR-DONOR-001` — the `users.fcm_token` column already exists in the M2 initial schema.

`CLAUDE.md` section 4 amended accordingly on all three rows.

### Why this and not the alternative
The alternative was to let M4 ship matching with an in-app request list and defer push to M5. Rejected:
`FR-REQUEST-001` would then close M4 with one of its own acceptance criteria unmet, which forces QA to
either fail the milestone or waive a criterion to hit a date. `risks.md` already records that
QA sign-off is the only independent gate this project has, because PO, Tech Lead, and Security are all
one person. Waiving criteria for schedule is exactly how that last gate erodes. Better to move the work
than to soften the test.

Splitting token registration into M3 is what makes this affordable. Registering and storing tokens is
the part that touches donor onboarding; sending is comparatively small. M4 then adds a send path to
tokens that already exist rather than building the whole FCM integration under time pressure.

### Consequence
M4 now carries request creation, matching, eligibility computation, and push in two weeks. That is a
real schedule risk and is recorded as one in `risks.md`. M5 becomes lighter — history and the
reminder push only.

---

## DEC-003 — Metrics event capture is a per-milestone requirement

**Date:** 2026-07-31 · **Decided by:** PO (held by Nem Sothea at the time; the PM role no longer exists)

### Context
`FR-GLOBAL-002-metrics-instrumentation` was registered against a single milestone (M5). That cannot
work: the events the `prd.md` section 1 metrics are computed from start occurring at M3 (registration)
and continue through M4 (request created, donors notified, push delivered, first acceptance) and M5
(donation confirmed). Events not captured when they happen are gone.

This item was not among the two conflicts delegated for decision. It is decided here because
**DEC-002** moves push into M4, which moves push-delivery receipts with it — leaving the metrics FR at
M5 would have created a third contradiction rather than resolving one.

### Decision
`FR-GLOBAL-002` is not a single-milestone deliverable. Event capture is a **delivery requirement on
every milestone from M3 to M5**: each feature records its own events as it lands. Only the read side —
aggregation and the admin-facing dashboard — sits at M6 with `FR-PORTAL-002`.

Registered in `docs/po/features/index.md` with milestone "M3–M5 (capture), M6 (dashboard)".

### Why
`prd.md` section 1's five metrics are the stated basis for judging whether this project worked. A pilot
that ends with no evidence has no answer at the defence. Retrofitting instrumentation at M5 recovers
nothing from M3 and M4.

### Consequence
Every milestone's Definition of Done from M3 onward must include "events for this feature are
recorded". `FR-GLOBAL-002` stays `status: requested` — this decision fixes its schedule, not its
approval.


---

## DEC-004 — Scope cut to a buildable core

**Date:** 2026-08-07 · **Decided by:** Tech Lead (Nem Sothea)

### Context
The registry held 19 FRs across 7 milestones with a full multi-role governance process. This is a
13-week course case study delivered by students part-time. The plan did not fit the time available,
and a plan that does not fit does not produce a late product — it produces eight half-finished
features instead of eight working ones.

### Decision
Eight FRs form the build; eight are `deferred` with their documents kept; `FR-PORTAL-001` is trimmed to
a single open-requests page and GPS uses `geolocator` with no map widget. M3 and M4 get three weeks
each, funded by collapsing the old M5 and M6. Full rationale and the per-FR reasons:
[`scope.md`](scope.md).

### Why this and not the alternative
The cut was made against what the course grades — authentication, push notifications, GPS, a relational
database, a Play Store internal-testing release — not against how interesting each feature is. Every
deferred item is checked against that list and earns nothing on it.

Cutting evenly across all 19 FRs was rejected: it would have left every feature at 60%, and a demo of
eight partial flows cannot show the core loop working end to end. Better eight that work.

### Consequence
- **DEC-003 is withdrawn.** `FR-GLOBAL-002` metric instrumentation is deferred; the five PRD metrics
  come from SQL `COUNT` queries against pilot data at demo time. No milestone carries an event-capture
  delivery requirement any more.
- **`FR-SECURITY-001` (account and data deletion) is deferred, and this one is a privacy obligation
  rather than a feature.** Acceptable only because the pilot uses team-created test accounts. It must
  be built before any real donor uses the app, ahead of every other deferred item.
- `blood_requests.status = 'EXPIRED'` stays permanently unreachable in this build.
- The deferred set is the defence's "future work" section. A documented deliberate cut is a better
  answer than a burndown that flatlines in Week 12.

---

## DEC-005 — All 14 districts are seeded; two codes ship provisional

**Date:** 2026-08-18 · **Decided by:** PO (Sourn SAVOURN) with Tech Lead (Nem Sothea)

### Context
`V2__districts.sql` created the `districts` table, added the foreign key from
`donor_profiles.district_code`, and **deliberately seeded nothing** — because
[`REF-DISTRICTS-PP`](po/reference/phnom-penh-districts.md) said not to seed while any code was
unverified. That rule was right and it also blocked M3 outright: with no rows, the foreign key makes
`PUT /donors/me` answer 422 for every `districtCode`, so donor registration cannot work at all.

The verification was done on 2026-08-18 against the NCDD Phnom Penh gazetteer. It confirmed
`1201`–`1212` exactly, including the three post-2019 codes that were the main worry. It could not
confirm `1213` (Boeng Keng Kang) or `1214` (Kamboul), for a reason that is not going to resolve
itself: both khan were created by sub-decree 03 of 8 January 2019, after that gazetteer was published.
There is no official code to copy.

### Decision
Seed **all fourteen** in `V3__seed_districts.sql`. `1213` and `1214` are marked provisional in the
reference doc and in the migration comment.

### Why this and not the alternative
Seeding only the twelve confirmed rows was the obvious safe option, and it is worse. Boeng Keng Kang
is one of the densest parts of the city; a pilot where those donors have no district to pick either
loses them or files them under Chamkar Mon, which is silent bad data rather than a marked code.

The cost of being wrong is bounded and was already written down before this decision: nothing in the
matching logic parses `district_code` — it is compared, never decoded — and the dropdown shows the
name, not the number. A wrong code costs a two-row `UPDATE` plus the same update on any
`donor_profiles` rows carrying it. Waiting instead costs M3.

Holding the whole seed for two codes was also rejected on process grounds: the blocking rule exists to
prevent a data migration, and it was being read as preventing any seed at all.

### Consequence
- `PUT /donors/me` accepts district codes from this milestone on. The 422 in `V2`'s comment block no
  longer describes the system.
- The dropdown carries 14 options, sorted by Khmer name (`REF-DISTRICTS-PP` rule), with no "other"
  option — the pilot is Phnom Penh.
- If an official code for either khan surfaces, correcting it is a `V<n>` migration and a profile
  update, not a schema change. Whoever does it must update `donor_profiles` in the same migration.

---

## DEC-006 — iOS build target added, capped at device/simulator build

**Date:** 2026-08-27 · **Decided by:** Tech Lead (Nem Sothea)

### Context
The original stack choice (`CLAUDE.md` §2) picked Flutter specifically because it "builds a native
Android app directly, satisfying the course Play Store requirement cleanly" — iOS was never in scope,
the course only grades a Play Store internal-testing release. Flutter targets iOS by default with no
extra dependency, so the cost of adding it is not zero but is bounded.

### Decision
Add an iOS build target to M6, alongside the existing Android build. Scope capped at **build only**:
`flutter build ios` runs and the app launches on simulator/device. No code signing, no TestFlight, no
App Store submission, no Apple Developer account ($99/yr). M7's store release stays Play Store only.

### Why this and not the alternative
Full App Store submission was rejected: it needs a paid Apple Developer account, a Mac for signing,
and TestFlight setup — none budgeted, and M7 (Play Store internal testing) is already the course
deliverable at week 15, one day out from this decision. Build-only demonstrates cross-platform reach
at the defence without new cost or schedule risk.

### Consequence
- `CLAUDE.md` §2 and §4 (M6 row) amended.
- `mobile/ios/` (present untracked at time of this decision) is the Flutter-generated scaffold this
  build target uses — not a separate feature to build.
- No `docs/scope.md` FR entry needed: this is a build-target addition, not a new feature.

---

## DEC-007 — M7 internal-testing backend reached via tunnel, not a hosted deploy

**Date:** 2026-08-29 · **Decided by:** Tech Lead (Nem Sothea)

### Context
`docs/tech-lead/deploy-runbook.md` Step 5 named the gap: no production backend host is decided
anywhere in the repo, and `API_BASE_URL` is a compile-time `--dart-define` baked into the signed
AAB, so it must be settled before the first M7 build. Two options were laid out there — tunnel the
local backend, or deploy backend + Postgres to a free-tier host (Render/Railway/Fly.io).

### Decision
For M7, internal testers reach the backend through a **tunnel** (`ngrok` or `cloudflared`) pointed
at the backend running on a team laptop. No hosted deployment is built for this milestone.

### Why this and not the alternative
A hosted deploy is durable but is new, unbudgeted infrastructure work — a Docker-based deploy
pipeline, plus finding `.env`'s secrets (`JWT_SECRET`, `FIREBASE_PROJECT_ID`, the Firebase
service-account key) a real home outside a developer's machine. None of that is needed to satisfy
M7's actual bar, which is a signed AAB installable from Play Store's internal testing track, not a
production backend. The pilot is already team-only test accounts (`docs/scope.md`'s
`FR-SECURITY-001` note), so a laptop-dependent backend carries no user-facing cost this milestone
does not already accept elsewhere.

### Consequence
- The backend must be running, with the tunnel active, whenever a tester opens the app during the
  testing window. Restarting either changes the tunnel URL (free-tier `ngrok`) and requires a
  rebuild + re-upload of the AAB — `API_BASE_URL` cannot be changed after the fact.
- This is explicitly **not durable past M7**. Revisit before any real donor outside the team uses
  the app — the same trigger `docs/scope.md` already names for bringing `FR-SECURITY-001` back into
  scope.
- `docs/tech-lead/deploy-runbook.md` Step 5 updated to point here instead of listing both options as
  open.
- `docs/risks.md`'s "no production backend host decided" row updated: decided, not closed — the
  laptop-dependency it trades in is now the live risk.

---

## DEC-008 — New M8 (ungraded): a demo-script for explaining the app to a first-time viewer

**Date:** 2026-08-29 · **Decided by:** Tech Lead (Nem Sothea)

### Context
Two documents already exist for showing the app to someone: `docs/demo-runbook.md` (commands to
bring the stack up, mint a portal token, run the golden path) and `docs/po/prd.md` (the product
spec). Neither is written for the moment itself — standing in front of an instructor, classmate, or
pilot partner who has never seen the app and needs the *story*, not the command list: what problem
this solves, why it's a phone app and not a website, what to watch for at each step, and where the
demo's known gaps (`docs/demo-runbook.md` §6) come from. Asked for directly: "create a demo scenario
for explaining to other people."

### Decision
Add **M8**, explicitly not a course milestone — the course grades M1–M7 only, and this is not an FR
either. Deliverable: `docs/po/demo-script.md`, a narrated walkthrough of the same golden path
`demo-runbook.md` already runs, written for the audience watching rather than the person driving.
No sign-off gate, no acceptance criteria, no QA test case — it is prose, and it goes stale the moment
the golden path changes, at which point it gets edited, not re-approved.

### Why this and not the alternative
Folding this into `demo-runbook.md` was rejected: that document's audience is the Tech Lead
operating the stack (`.env`, `docker compose`, JWT minting), and interleaving narration for a
first-time viewer into command blocks would make both jobs — running the demo and narrating it —
harder to do from the same page. Two documents, one for each half of a two-person demo (driver +
narrator, often the same person switching hats), reads better than one document trying to serve
both.

### Consequence
- `CLAUDE.md` §4 gains an M8 row, marked not graded.
- Owner is PO (`docs/po/`), not Tech Lead — this is the product's story, not its operation.
- Living document: update it whenever the golden path in `demo-runbook.md` changes, same as that
  file's own maintenance expectation.

---

## DEC-009 — The portal's request board is public; sign-in gates staff actions only

**Date:** 2026-09-06 · **Raised by:** Nem Sothea (Tech Lead / PO) · **Status:** accepted

### Context
The portal had no sign-in at all until this date — access was `PORTAL_DEV_JWT`, a token pasted into
`.env` by hand. Replacing it with a real staff login (`V13__staff_password_login.sql`,
`POST /auth/portal/login`) was built first as a gate in front of the *whole* portal, which was wrong:
it turned a page whose purpose is to show who needs blood into a page that shows nothing until you
have an account. The correction is this decision.

### Decision
`/[locale]/portal` is a **public live board**. Anyone with the link sees every OPEN request: blood
type, units needed, urgency, hospital and district, when it was posted, how many donors were alerted
and how many accepted — **and the accepted donors themselves, by name, with their blood type and
district.** Signing in adds the staff actions on the same page (confirm a donation, the recently
fulfilled section) rather than unlocking a different screen. `/portal/staff` stays ADMIN-only.

Served by `GET /public/requests` — its own controller, service and DTOs, not a flag on
`PortalService`. Two mappers can only leak on purpose; one mapper with a visibility flag leaks by
accident the next time somebody adds a field.

### Why this and not the alternative
A board nobody can read without an account cannot do the job the product exists for. The Facebook
posts this app replaces are public; a private replacement is a downgrade for the reach that matters
most — the passer-by who is O− and did not know anyone needed it.

### ⚠ This overrides TM-AUTH-001 I1 and `REQUEST-responders-list`
Both said an accepted donor's name, blood type and district are visible **only to hospital staff**,
who have an operational reason a stranger does not. `REQUEST-responders-list` argued the point at
length and refused even to show the donor back to the *requester*. Publishing the same fields to the
open internet is the opposite of that decision, taken knowingly by the product owner.

What that means concretely: a named person's blood type and neighbourhood become world-readable, and
they never agreed to it — no consent screen exists, because until today there was nothing to consent
to.

**Not overridden, and still enforced:** the requester's name and phone number (revealed only to a
donor who accepted), every coordinate (ADR 0003), the alerted-but-silent donors, and `matchId` — the
public DTO omits it so the confirm-donation handle is not published alongside the person it points at.

### Consequence
- **Revisit before any real donor uses this app**, on the same footing as `FR-SECURITY-001` in
  `docs/scope.md`: safe today only because every donor row in the pilot is a team-created test
  account. A consent step, or a switch back to counts-only, has to land before that stops being true.
- `docs/po/prototypes/mobile/REQUEST-responders-list/README.md` and the `TM-AUTH-001` threat model
  both now describe a rule the product no longer follows on the web. Cross-referenced, not rewritten
  — the reasoning in them is still the reasoning that has to be argued against.
- The public endpoint is rate limited per IP on its own limiter, so a refreshing ward screen cannot
  lock anyone out of signing in.

---

## DEC-010 — Portal staff sign in with a username and password, not Google

**Date:** 2026-09-06 · **Raised by:** Nem Sothea (Tech Lead / PO) · **Status:** accepted

### Context
The portal had no sign-in at all. Access was `PORTAL_DEV_JWT`: a token minted by hand and pasted
into `.env`, shared by whoever had the file, owned by nobody, and impossible to revoke from inside
the product. Every person using the portal was the same anonymous session.

The intended fix was always the Google button the mobile app uses, blocked on registering a Firebase
**Web** app. That registration never happened, and waiting for it kept the portal on a hand-minted
token for four milestones.

### Decision
`POST /auth/portal/login` — username and password, for HOSPITAL and ADMIN accounts only. The session
JWT it returns is the same shape `/auth/google` issues; the portal keeps it in an httpOnly cookie.

Scope is narrow on purpose, and the narrowness is the security argument:
- **Only HOSPITAL and ADMIN may hold a password.** `AuthService.signInWithPassword` refuses any
  other role even if a row somehow carries one.
- **No self-service sign-up.** An admin creates or promotes; nobody registers.
- **No password reset.** A forgotten password is a hash set by hand
  (`docs/demo-runbook.md` section 9).

### Relationship to ADR 0002
ADR 0002 moved authentication *off* credentials — but it moved **donor and requester**
authentication off them, for reasons that do not describe portal staff. A donor should not hold a
password for an app they open three times a year, and Firebase already proves their identity for
free. Portal staff are a handful of named accounts reaching a desktop browser with no phone in the
loop; for them a password is the smaller mechanism, not the larger one.

This is a scoped exception, not a reversal. Nothing about donor or requester authentication changes.

### Why not wait for the Firebase Web app
It had been "pending" since M4. A credential store for four named accounts is a smaller, better
understood risk than a portal that anyone with a copy of `.env` can open as an anonymous admin —
which is what the alternative actually was, not what it looked like on paper.

### Consequence
- **Seeded credentials are a debt with a deadline.** V13-V16 put a password in the repository, and
  since V16 all four accounts share it — one leaked string is every portal account, including the
  admin. `docs/demo-runbook.md` section 9 has the rotation procedure. It must run before this app
  holds one real donor's record, on the same footing as `FR-SECURITY-001`.
- **No refresh, so no "stay signed in".** ADR 0007 has no refresh token, so a session is one hour
  and the cookie's lifetime matches it deliberately. A cookie outliving its token would leave staff
  on a page that 401s on every action instead of sending them to sign in.
- **A password change cannot evict anyone.** Sessions already issued stay valid until they expire;
  the change-password page says so, because otherwise someone will use it expecting otherwise.
- The account lifecycle this created — create, promote, demote, revoke — is `/admin/*`, documented
  in `docs/fullstack/api-contract/web/openapi.yaml` 0.3.0.

## DEC-011 — A skippable three-slide intro before sign-in

**Date:** 2026-09-22 · **Raised by:** Nem Sothea (Tech Lead / PO) · **Status:** accepted

### Context
The first screen of a fresh install was the sign-in screen. The app asked for a Google account
before it had said what it wanted one for, and a donor opens this app perhaps three times a year —
there is no daily use to teach them what it does. Nothing anywhere in the product explains why
donating matters, who gets alerted, or what the 56-day rule is; all three were facts the code knew
and the interface never said.

### Decision
Three slides at `/intro`, shown once per install, ahead of sign-in: one donation reaching up to
three patients, alerts going only to compatible nearby donors, and the 56-day cooldown the app
tracks. Skippable from the first slide. The flag lives in `SharedPreferences`
(`lifelink.onboarding.seen`), next to the language choice and for the same reason — it is a
preference, not a credential.

### Why before sign-in, not after
The question it answers is "why should I hand over an account", which stops being worth answering
once the account has been handed over.

### Why one flag, not a resume point
A donor who quit halfway through three slides has seen enough of them. Resuming someone mid-intro
two days later is worse than either finishing or skipping.

### Consequence
- **The router gains a state.** `redirect` now has to distinguish first launch from signed out, and
  the guard that matters most is the one keeping a *signed-in* donor out of the intro: a push tap at
  03:00 must reach the request, never a carousel. `test/intro_flow_test.dart` pins that case.
- **Not an FR, and not graded.** Recorded in `docs/scope.md` under "Grown after M7" with everything
  else added after the graded milestones.
- **The claims have to stay true.** The three-patient figure is component separation (red cells,
  plasma, platelets), and the 56 days is `FR-DONOR-002`. If either changes, the slides are wrong in
  the most embarrassing possible place.

---

## DEC-012 — The demo is the deliverable; the Play Store release comes after it, if at all

**Date:** 2026-09-23 · **Raised by:** Nem Sothea (Tech Lead / PO) · **Status:** accepted

### Context
M7 was written as "test pass, signed AAB, Flutter app published to Play Store internal testing",
and every plan in this repo treated the store upload as a gate standing in front of the defense.
What actually happens in the room is a **live demo run from a local machine** — `docker compose`
on a laptop, the app on an emulator or a tethered device, the portal in a browser on the same
machine. Nothing in that sequence touches the Play Store. Yet the store release was sequenced
first, which put a Play Console account, identity verification, a keystore and an upload review in
front of the one thing the room actually sees.

### Decision
The **local demo is the deliverable**. It runs entirely on one machine, with no store install and
no tunnel required for the demo itself.

The **signed AAB and the Play Store internal-testing upload happen after the demo**, and only if
the course actually requires the store link. The work is not cancelled and the runbook is not
deleted — it is resequenced behind the demo.

### Why this order
Nothing about a store upload changes what the audience sees. The demo shows the same build,
installed the same way, doing the same thing. What the upload adds is a distribution channel, and
a distribution channel is worth nothing on a day when the distribution is "this phone, in my hand".

The reverse order carries real risk. Play Console identity verification takes days and is outside
the team's control; an upload rejected for a missing privacy policy or a wrong target SDK burns the
week before the defense on a problem the demo never had. Put it behind the demo and its worst case
is a late release. Put it in front and its worst case is a missed defense.

### The risk this accepts, said plainly
Root `CLAUDE.md` §4 records M7 as a Play Store internal-testing release because that is how the
course brief words it. If the lecturer grades that clause literally, **this decision leaves a
graded milestone open on defense day.** That is the trade, made knowingly and not discovered later.

Two things keep it cheap to reverse:

1. `docs/tech-lead/deploy-runbook.md` is written end to end. Executing it is roughly a day of work,
   not a design problem.
2. **Open the Play Console account now anyway** ($25, one-time). Identity verification is the only
   part of this that cannot be compressed, and opening the account commits nothing. Everything else
   — keystore, `--dart-define`, AAB, upload — can be done in an afternoon once the demo is behind us.

### Consequence
- `CLAUDE.md` §4's milestone table keeps M7 as the course wrote it, with a note recording the real
  order of work. The table is not rewritten to match our sequencing — the course's wording is not
  ours to edit.
- Demo preparation is now the critical path: [`po/demo-script.md`](po/demo-script.md) §7 is the
  day-before checklist, [`demo-runbook.md`](demo-runbook.md) §§1-3 the commands.
- [`tech-lead/deploy-runbook.md`](tech-lead/deploy-runbook.md) gains a "when to run this" line, so
  nobody opens it the week before the defense thinking it is due.
- The defense deck's status slide says the demo is the deliverable and the store release is
  sequenced behind it, rather than listing the AAB as the last thing standing.
- [DEC-007](#dec-007--m7-internal-testing-backend-reached-via-tunnel-not-a-hosted-deploy) is
  unaffected but no longer urgent: the tunnel exists for *remote* internal testers. A demo on one
  machine reaches the backend at `127.0.0.1` and needs no tunnel at all.

### Amendment — 2026-09-25: phones untethered, over the presenter's own hotspot
Raised by Nem Sothea. The demo phones are real devices with **no USB cable**: an Android phone as
the donor and an iPhone as the requester, both reaching `docker compose` on the laptop over Wi-Fi.

- **The network is the presenter's iPhone hotspot**, never the room's Wi-Fi. The backend address is
  compiled into the app, and room networks change the laptop's IP and often isolate clients. The
  laptop takes a fixed manual IP on the hotspot so one build works everywhere.
- **Correction to "no network dependency" above.** It was never true: Google Sign-In and FCM both
  need the internet, tethered or not. Now it is said plainly — the demo needs the hotspot's mobile
  data, and the fallback recording covers a room with no signal.
- **The backend is published beyond loopback for the demo only** (`dev-up.sh --lan`,
  `docker-compose.lan.yml`), on a network the presenter controls. The default stays `127.0.0.1`.
- **The iPhone receives no push** — no Apple Developer account, so no APNs (DEC-006). It plays the
  requester, whose push (`FR-NOTIFY-003`) is the secondary beat; the donor's alert, the pitch,
  lands on Android.

Runbook: [`demo-runbook.md`](demo-runbook.md) §10.

---

## DEC-013 — Portal passwords come from the environment; nothing seeds one

**Date:** 2026-09-23 · **Raised by:** Nem Sothea (Tech Lead / Security) · **Status:** accepted

### Context
`V13`/`V14`/`V15` seeded portal passwords so a fresh clone had a working login on the first
`docker compose up`, and `V16` unified them to one value on 6 September. From that day a single
string in this repository opened all four portal accounts — including the ADMIN that grants portal
access and confirms donations. `docs/scope.md` carried it as a debt with an expiry: before this
app holds one real donor's record.

The expiry was approaching from the wrong direction. Rotating the value — the procedure
`demo-runbook.md` §9 used to describe — fixes one laptop and leaves the repository shipping a
working admin password to every future clone.

### Decision
No migration seeds a password. `V19__unseed_portal_passwords.sql` replaces the four committed
digests with BCrypt hashes of random values generated inside the database (`pgcrypto`, so nothing
random has to be written into the file either), and `PortalPasswordBootstrap` sets the real ones
at startup from `PORTAL_ADMIN_PASSWORD` and `PORTAL_STAFF_PASSWORD`.

Rotation is therefore editing `.env` and restarting the backend.

### The failure modes it chooses
- **Unset sets nothing.** No default, no generated-and-logged password. A fresh stack with neither
  variable serves the mobile API and the public board normally and refuses every portal sign-in.
  An unreachable portal is a smaller problem than a public admin, and the log line says exactly
  which variable is missing.
- **Under 12 characters is refused, not accepted.** Silently taking `1234` would put a weaker
  password on the admin than the seeded one this replaced.
- **An existing password is never overwritten with the same value.** It compares before writing,
  so restarts do not churn four rows, and an admin who changed their own password does not have it
  reset from a file on the next boot.
- **The value never reaches a log, an exception or a response.** `PortalPasswordBootstrapTest`
  asserts that, along with the other four rules.

### Why not fail startup when the variables are missing
`JWT_SECRET` does exit the container when unset, and that is right: without it nothing can issue a
session and every authenticated path is broken. A missing portal password breaks portal sign-in
only. Taking the whole stack down — the mobile API, the public board, a demo — over one unset
variable would trade a small failure for a total one.

### What this does not fix
`PORTAL_STAFF_PASSWORD` is one value for three hospital accounts. Each row still gets its own
salted digest, so cracking one does not open the others, but three people sharing one password is
three people sharing one account. Acceptable while every portal account is team-created test data;
it is the same expiry as `FR-SECURITY-001` and it is now the only part of this debt still open.

There is still no password reset and no self-service change. An admin grants access; a forgotten
password is `.env` plus a restart, or a hand-set digest. Deliberate limit of the pilot's scope.

### Consequence
- `.env.example` names both variables with empty values and says what happens when they stay that
  way. `.env` itself is gitignored and holds the real ones.
- `demo-runbook.md` §4 no longer prints a password; §9 became "setting and rotating" rather than
  "changing the seeded passwords".
- `SchemaIntegrationTest` asserts no portal account carries any of the four digests V16 committed
  — the test that notices if a seeded password ever comes back.
- `docs/scope.md`'s first debt under "Grown after M7" is closed; the second (donor names on the
  public board, DEC-009) still stands.

## DEC-014 — v1 has no hospital staff: the portal is admin-only

**Date:** 2026-09-26 · **Raised by:** Nem Sothea (Tech Lead / PO) · **Status:** accepted

### Context
ADR 0009 phase 5 moves the portal onto Firebase. The Spring Boot portal had two staff roles
(`HOSPITAL`, scoped to one hospital, and `ADMIN`) and a staff-management page with promote,
create, demote and revoke. Moving all of that onto Firebase meant four callable Functions, a
hospital-scoped rule on `matches` and `donations`, and a page no pilot user had asked for.

### Decision
The first version has three kinds of people, not five:

- **Donor** and **requester** — the mobile app, unchanged.
- **Admin** — the only portal account. Sees every hospital's requests and confirms donations.

No `HOSPITAL` role, no staff-management page, no hospital-scoped reads. An admin is a Firebase Auth
user with the `ADMIN` claim **and** an `admins/{uid}` record, both written by
`firebase/seed/admin.mjs` (the `soborey` account, password from `PORTAL_ADMIN_PASSWORD`). The rules
require both, so deleting the record ends access on the next read. The old `/portal/staff` and
`/portal/admin` paths redirect to `/portal`.

### What it gives up
- Hospital staff cannot confirm their own donations; the admin does it for every hospital.
- Adding or removing an admin is an operator step (seed script, or the Firebase console plus the
  `admins/{uid}` record), not a page.
- `PORTAL_STAFF_PASSWORD` and the `calmette`, `tepi` and `july` accounts are not carried to Firebase.

Hospital staff can come back as a v2 decision; the Spring Boot implementation (`AdminService`,
V13–V15) is the reference for what that needs.

## DEC-015 — An admin approves every request before any donor is alerted

**Date:** 2026-09-26 · **Raised by:** Nem Sothea (Tech Lead / PO) · **Status:** accepted

### Context
Until now a signed-in user posting a request alerted up to 25 donors at once (ADR 0008). That is
the fastest possible path, and in a class pilot it was fine. For real use in Cambodia it is also
the easiest thing to abuse: a fake "urgent" request can send strangers to a hospital, or be a
pretext for asking donors for money. Nothing checked that the need was real. DEC-014 left one
portal role, ADMIN, which is the obvious person to check.

### Decision
A request starts as **`PENDING`**. It is not on the public board and alerts nobody. An admin
reviews it on the portal, where they can see the patient's blood type, units, urgency, hospital and
the requester's contact, and either:

- **approves** it → `OPEN`. Matching and the donor alert run then, exactly as before
  (`onRequestCreated`'s matching moves to a trigger on the `PENDING → OPEN` transition). The
  requester gets a push: approved, donors are being alerted.
- **rejects** it → `REJECTED`, with a short reason (1–200 characters) the requester sees in the
  app and in a push.

The requester can cancel their own request while it is `PENDING` or `OPEN`. The rate limit stays
at creation, so a flood of requests is closed before it reaches the admin's queue. Only the
`reviewRequest` callable (admin by claim and record) moves a request out of `PENDING`.

### What it costs
- **Time.** Every request now waits for a human. PRD metric 2 ("accepted within 60 minutes") is
  measured from `createdAt`, so review time counts against it, which is the honest way to count it.
  `npm run metrics` adds a sixth line, median time to review, so the delay is visible.
- **Someone must be on duty.** A pending request with no admin awake alerts nobody. Before a
  public launch, decide the review hours and publish them in the app, and consider a hospital
  partner as a second reviewer (a v2 role; DEC-014 kept v1 admin-only).
- A request left `PENDING` never expires on its own. `FR-REQUEST-005` (expiry) is still deferred.

## DEC-016 — Account deletion: personal data goes, anonymous counts stay

**Date:** 2026-09-26 · **Raised by:** Nem Sothea (Tech Lead / Security) · **Status:** accepted

### Context
Google Play requires an app with accounts to let users delete their account in the app and to
publish a web link for requesting deletion. It is also the right thing to do: LifeLink holds a
person's name, blood type, district, optional GPS position, phone number (on requests) and push
token, and blood type is health information. Until now nothing removed any of it.

Deleting everything a person touched would also delete other people's records (a family's
request, a hospital's donation count) and silently change the PRD metrics the defense quotes. So
the question is what is personal, and what is only a count.

### Decision
A signed-in user deletes their own account from the app (**Me → Delete account**). The
`deleteAccount` callable does it in one pass, and an operator can run the same code for a request
that came through the web link (`npm run delete-account -- --uid <uid> --project lifelinkkh`).

**Deleted:**
- `users/{uid}` (name, language, push token) and `donors/{uid}` (name, blood type, district, GPS,
  last donation date);
- every `requests/*/private/contact` on their own requests (the requester's name and phone);
- every `requests/*/acceptedDonors/{uid}` (their name on the public board);
- the Firebase Auth user — last, so a failure part-way can be retried by the same person.

**Closed:** their own `PENDING` and `OPEN` requests become `CANCELLED` with
`cancelReason: 'ACCOUNT_DELETED'`. Nobody is left waiting on a family who is gone.

**Withdrawn:** an acceptance on a request that is still `OPEN` is taken back. The match becomes
`WITHDRAWN`, `acceptedCount` goes down by one, and the family no longer counts on a donor who will
not come.

**Kept, anonymised:** requests keep their blood type, units, urgency, hospital and timestamps with
`createdBy` cleared; matches and donations keep their times and outcome with `donorUid` /
`requesterUid` cleared. These hold no personal data once the user and donor documents are gone,
and they are what the five PRD metrics count. A match's document id still contains the old uid, a
random identifier that now points at nothing.

**Refused:** an admin account cannot delete itself from the app. Admins are portal-only and are
removed by an operator (DEC-014).

**Recent sign-in required.** The callable refuses a token older than five minutes. The app signs
the user in with Google again right before it calls, so a phone left unlocked on a table cannot be
used to erase someone's account.

### The web link
`/{locale}/delete-account` on the portal explains the in-app steps and, for someone who has lost
the phone, the address to write to. An operator then runs the script. Play accepts a request form
or address, not an automatic web deletion, and the portal has no Google sign-in to build one on.

## DEC-017 — Admins may sign in to the portal with Google

**Date:** 2026-09-28 · **Raised by:** Nem Sothea (Tech Lead / Security) · **Status:** accepted

### Context
DEC-014 made the portal admin-only, with a username and password per admin. A password the team
has to create, store and hand over is the weakest part of that: on the first production deploy
one was exposed in a chat and the account had to be disabled. Every admin already has a Google
account, and Google sign-in is already enabled on `lifelinkkh` for the app.

### Decision
The sign-in page offers **Sign in with Google** next to the password form, for admins only.
DEC-014 still holds: donors and requesters use the app, and the portal has no sign-up.

- Google Identity Services gives the browser a Google ID token. A Server Action trades it for a
  Firebase ID token with `signInWithIdp` and sets the same httpOnly session cookie as the
  password path. The Firebase token never reaches page script.
- Entry is decided by the ADMIN claim, exactly as for a password. Any Google account can finish
  the exchange (it is the app's sign-up too), so a non-admin gets a Firebase user with no claim
  and the page says "not a LifeLink admin".
- An admin's Google account is granted with
  `PORTAL_ADMIN_GOOGLE_EMAIL=… npm run seed:admin -- --project lifelinkkh`, after it has signed
  in with Google once. The script refuses an address with no Google sign-in on it.
- The button appears only when `GOOGLE_CLIENT_ID` is set, so a deploy without it keeps the
  password form alone. Google admins see no "Change password" link.
- `PORTAL_PASSWORD_SIGN_IN=off` removes the password form and makes the server refuse a password
  sign-in, leaving Google as the only way in. **Production leaves it unset** and offers both,
  decided 2026-09-28 for the admins' convenience. Unset (the emulators, local development) the form stays, and it also stays whenever
  `GOOGLE_CLIENT_ID` is missing, so the portal can never end up with no way in.

### Consequences
A Google account that is also a donor in the app gets admin rights in the app's rules too, because
the claim sits on the one Firebase user. Use a Google account for admin work that is not also
used to donate. An admin's access still ends by deleting `admins/{uid}` and disabling the user.

## DEC-018 — No card on the project: the functions run in the portal, Firebase stays on Spark

**Date:** 2026-09-29 · **Raised by:** Nem Sothea (Tech Lead) · **Status:** accepted · **ADR:** [0010](tech-lead/adr/0010-portal-functions-replace-cloud-functions.md)

### Context
ADR 0009 put the server logic in Cloud Functions, which need the Blaze plan and a card on the
project. Enabling it on 2026-09-27 cost a $50 card hold and most of a day. LifeLink is a free,
non-profit class project with a $0 target until 500 users; a card on file is a liability the
project gains nothing from.

### Decision
The six Cloud Functions become functions on the portal's own server (Vercel Hobby, `sin1`),
reached by the app at `POST /api/functions/{name}` with the same callable protocol, and by the
portal's admin actions in-process. `lifelinkkh` goes to the free Spark plan; the billing account
is removed. The three Firestore triggers become calls the app makes (`createRequest`,
`respondToMatch`) or work that runs inside Approve; the rules refuse the writes those calls make
to every client. The portal holds one credential for this, `FIREBASE_SERVICE_ACCOUNT`.

### Consequences
- $0 with no card. Nothing on the project can bill.
- The portal is now on the app's critical path: with it down, a donor cannot post or answer.
  The offline queue covers a brief outage for answers; a request that cannot be posted says so.
- An APK from before this decision can no longer post or answer: the first release after it
  moves `minVersionCode` so those installs are told to update.
- Sothea's part, once, in this order: set `FIREBASE_SERVICE_ACCOUNT` on Vercel and redeploy; test
  post → approve → push → accept on two phones; then delete the six old Functions and switch the
  plan to Spark (`production-checklist.md` Parts A, B and D).


## DEC-019 — Guidance follows Cambodian practice; the cooldown waits for the NBTC

**Date:** 2026-09-29 · **Raised by:** Nem Sothea (Tech Lead / PO) · **Status:** accepted —
phase 1 and phase 2 both built 2026-09-29 (see the amendment at the end) ·
**Evidence:** [`po/research/2026-09-cambodia-donation-reality.md`](po/research/2026-09-cambodia-donation-reality.md)

### Context
The research report checked the app against how blood donation actually works in Cambodia. Three
findings change what the app says:

1. **The cooldown is the US rule.** The app clears every donor after 56 days (`FR-DONOR-002`,
   PRD FR-03). Cambodian practice as reported is 3 months for men and 4 months for women, which
   agrees with WHO's 12 and 16 weeks. No primary NBTC document was found online.
2. **About three-quarters of Cambodian blood is replacement donation.** A family brings relatives
   of *any* blood type to the blood bank, and the bank issues the patient's type from tested
   stock. The app never says this, so a family whose relatives are the "wrong" type thinks they
   cannot help.
3. **Paid donors and brokers are documented**, and national policy says blood is free to the
   patient, with only a service fee allowed. The app never says "never pay".

### Decision
- **Phase 1, now (copy and trust, no rule change):** the app and the website explain how getting
  blood works for families (any type can replace, free by policy, never pay a broker, do not
  arrange a close relative's blood straight to the patient). Both say LifeLink never asks for
  money. Donors see that a request was checked by an admin. The donation guide gains the 45 kg
  minimum, the 350 ml standard unit, the NBTC's location, when to wait before donating, and a
  cooldown line that stops promising 56 days. The 56-day rule itself is **not** changed.
- **Phase 2, after the NBTC call:** replace the 56-day rule with intervals by sex, in the app
  (`eligibility.dart`) and on the server (`matching.js`, `confirm-donation.js`), through a PRD and
  `FR-DONOR-002` amendment. Storing sex is new sensitive data: the privacy page changes with it.
- **Not doing:** family-to-family blood swap matching. It solves nothing replacement at the
  blood bank does not, and it recreates the stranger-to-stranger deals where brokers hide.

### Consequences
- Phase 1 copy is informational and says the blood centre decides. It still needs a native Khmer
  check and the NBTC answers in `po/research/nbtc-confirmation-checklist.md` before a public launch.
- Until phase 2, the app and the centre can disagree about when a donor may give again. The
  guide now says so plainly rather than hiding it.
- Admin review hours (DEC-015 asked for them to be published) are still unset. That is Sothea's
  decision; the copy says an admin checks every request, not how fast.

### Amendment 2026-09-29 — phase 2 does not wait for the NBTC
Sothea asked why the NBTC had to approve. It does not: nothing here needs its sign-off, and the
call only confirms facts. Waiting longer than needed never harms a donor, while the old 56 days
cleared people 4–9 weeks early, so the safe move was to change the rule now.

- **Interval:** 90 days for men, 120 for women, 120 when sex is not given. That is the reported
  Cambodian practice (3 and 4 months) and slightly stricter than WHO's 84 and 112 days. If the
  NBTC gives different numbers, it is a one-line change on each side.
- **Sex field:** `donors/{uid}.sex`, `'M'`, `'F'` or null, optional, allowed but not required by
  `firestore.rules` so older APKs keep saving. Visible to the donor and the admin only; the
  privacy page says so. Asked on the last setup step with "prefer not to say" as a real answer.
- **Where:** `mobile/.../eligibility.dart` (`cooldownDaysFor`), `frontend/src/server/matching.js`
  (`cooldownDaysFor`, used by matching and `confirmDonation`'s next-eligible date). Boundary tests
  on both sides; rules test for the field.
- **Consequence:** every existing donor without a sex on file now waits 120 days. A man who
  wants the 90-day interval must add his sex in the profile.
- **Self-check before Accept:** the accept sheet lists the deferrals a donor can check at home
  (WHO 2012). Ticking one shows a warning; Accept is never disabled, and nothing ticked is stored.
- **Report a request:** a donor alerted to a request can report it once (asked for money, looks
  fake, harassment, other, with an optional note of up to 500 characters) as
  `reports/{requestId}_{uid}`. Only the admin reads reports, on the portal. Account deletion keeps
  the reason and removes the reporter and the note (DEC-016).
- **Deploy:** `firestore.rules` changed (donor `sex`, `reports`). The real `lifelinkkh` project
  keeps the old rules until they are deployed; until then a new APK's donor save with `sex` and
  every report are refused there.



## DEC-020 — Code under Apache-2.0, docs and images under CC BY 4.0

**Date:** 2026-09-30 · **Raised by:** Nem Sothea (Tech Lead) · **Status:** accepted ·
**Evidence:** [`tech-lead/community-launch-audit.md`](tech-lead/community-launch-audit.md)

### Context
`NemSothea/LifeLinkKh` is already public, but it has no license. With no license the default is
all rights reserved: anyone can read the code, but nobody may legally reuse it, fork it or send a
change. The community launch (`.claude/skills/community-launch/`) needs outside contributors, so a
license has to come first. The options weighed were MIT, Apache-2.0 and AGPL-3.0.

### Decision
- **Code** (`frontend/`, `mobile/`, `firebase/`, `scripts/`, CI): **Apache-2.0**. It is as
  permissive as MIT and adds an explicit patent grant, which NGOs, hospitals and universities
  tend to prefer. AGPL was rejected because its service clause would deter exactly the partners
  (a hospital hosting its own portal) the project wants.
- **Docs, the book, screenshots and images** (`docs/`, `README.md` prose, `docs/assets/`):
  **CC BY 4.0**.
- **Copyright holder:** "LifeLink KH contributors".
- Contributions are accepted under the same terms (inbound = outbound, Apache-2.0 section 5).
  There is no CLA and no DCO sign-off, to keep a first contribution simple.

### Consequences
- Phase 1 adds `LICENSE` (Apache-2.0 text), a `NOTICE` file, and a `LICENSE-docs` pointer to
  CC BY 4.0. The README states the split.
- Third-party assets keep their own licenses: Kantumruy Pro and Inter are under the SIL OFL.
  `NOTICE` lists them.
- Anyone, including a commercial company, may fork the code into a closed product. The team
  accepts that in exchange for easier adoption.

---

## DEC-021 — HarmonyOS 5.0+ v1: a donor-only client on the Firebase REST APIs, no push

**Date:** 2026-12-21 · **Raised by:** Nem Sothea (Tech Lead / PO) · **Status:** proposed —
blocked on the device check in *Gate* below · **Evidence:** none yet (see *Gate*)

### Context
Huawei phones on HarmonyOS 5.0 and later (HarmonyOS NEXT) do not run Android apps. The sideloaded
APK does not install, and none of the Firebase plugins the app is built on (`firebase_auth`,
`cloud_firestore`, `firebase_messaging`) has a HarmonyOS implementation. Neither do
`google_sign_in` or `flutter_facebook_auth`. Supporting these phones means a new client, not a
port.

Huawei phones that still run Android (EMUI, or HarmonyOS 4 and earlier) are a different and much
smaller problem: everything but FCM and Google Sign-In works, and the APK installs today. This
entry is only about HarmonyOS 5.0+.

What carries over:
- **The backend.** The Firestore REST API, called with a user's Firebase ID token, is judged by
  `firebase/firestore.rules` exactly as the SDK is. The portal's functions
  (`POST /api/functions/{name}`, ADR 0010) are plain HTTP. Nothing in `firebase/` or
  `frontend/src/server/` has to change for v1.
- **The app's domain layer.** Data access already sits behind interfaces (`AuthRepository`,
  `PushTokenSource`, `NotificationInboxRepository` and the rest), so REST-backed implementations
  can be swapped in under the same screens.

### Gate — answer before any build work
1. **Which OS do Huawei users in Cambodia actually run?** HarmonyOS 5.0+ has shipped mainly on
   phones sold in China, while global models have shipped with Android-based EMUI. If target
   users are on EMUI, this entry is withdrawn and the cheaper Android-Huawei work (detect Google
   Play Services, skip FCM, hide Google Sign-In) is done instead.
2. **Does the OpenHarmony Flutter fork (`flutter_ohos`) resolve our dependencies?** It trails
   stable Flutter. Riverpod 2.x, `riverpod_generator`, `go_router` and `intl` must solve against
   it, or the client cannot share the Dart domain layer and this decision is reopened.
3. **Open a Huawei developer account (AppGallery Connect) now.** It is needed to sign a build for
   a real device, and identity verification takes days.

### Decision
If the gate passes, build a **donor-only** HarmonyOS 5.0+ client with the OpenHarmony Flutter
fork, reusing the app's Dart domain layer and UI, with Firebase reached over REST.

**In v1:**
1. **Email/password sign-in** through the Firebase Auth REST API (the only sign-in method with no
   native SDK). The Email provider is enabled on `lifelinkkh`. The ID token is refreshed with the
   secure-token endpoint and stored in the platform's secure storage.
2. **Donor profile and eligibility** (feature 1) via the Firestore REST API.
3. **Open matched requests with accept/decline.** No push: the list is fetched when the app opens
   and when it returns to the front. Accept/decline goes through the existing `respondToMatch`.
4. **Donation history and eligibility status** (feature 3), with the 90/120-day rule of DEC-019.
5. **Location by the district picker.** GPS only if a HarmonyOS port of `geolocator` works on a
   real device.
6. **Khmer and English**, from the existing ARB files.
7. **Delete account**, through the existing `deleteAccount` function.

**Not in v1:**
- **Push alerts (Huawei Push Kit).** First item for v2. Needs a Push Kit token type next to the FCM
  token and a sending branch in `frontend/src/server/push.js`.
- **Creating requests in the app.** Requesters use the Android app or the website.
- **Huawei ID, Facebook or Google sign-in.** Huawei ID would need the portal to mint a Firebase
  custom token: v2 at the earliest.
- **The offline cache (drift)**, the in-app update check (AppGallery handles updates), and maps.

### Why this and not the alternatives
- **A native ArkTS app** gives full platform support but shares no code with `mobile/` and doubles
  every future change. Rejected unless gate item 2 fails.
- **The public board in the phone's browser** costs nothing and already works, but it has no
  sign-in for donors, so it cannot record an accept. It stays as the stopgap until v1 ships.
- **Waiting until Push Kit is ready** delays the whole client for the one feature that needs the
  most new infrastructure. Shipping without push first proves the REST layer on its own.

### Consequences
- **No background alerts on HarmonyOS 5.0+ in v1.** A donor sees an urgent request only by opening
  the app. The app says so on its home screen, and nobody may call this "full Huawei support".
- **A new toolchain and a second build** to keep green: DevEco Studio, the fork's SDK, Huawei
  signing. CI coverage for it is not part of v1.
- **The REST implementations become a second data path.** Its tests run against the Firebase
  emulators, as the SDK path's do.
- **Not graded and not an FR.** The course ended in October (W16, 24 Oct); this is post-course
  community work and changes no milestone.
