# Explore China — Project Review

This file holds current project context, material decisions and verification evidence. Durable obligations are in AGENTS.md, detailed architecture and brand decisions in CLAUDE.md and the engineering playbook. Do not duplicate those sources; revise this review as real evidence changes.

## Current state — 2026-12-25

- Project: student-led cultural travel programme website, 2027 campaign. The intended direction is student-focused travel, cultural exchange and an expandable offering model. Actual content, schedules, availability and pricing are sourced from the repository data modules, not this review.
- Baseline inspected: `test` and its GitHub counterpart both at `c1fb86cacea3aaef45e49977ba9bfda45fca160e`, destination-data unification. Production remains outside this trial.
- Previous Codex session reported that nine bilingual home gallery cards share `src/data/destinations.ts`, including ordering, captions and image framing. The previous session's browser/build reports are historical evidence, not freshly reproduced by this documentation change.
- Existing pending content and design considerations are listed in CLAUDE.md; the README identifies the release and travel-policy workflows. Consult current source before claiming an item is complete.

## Decisions and reusable lessons

- Keep data facts centralized and derive multiple views from those records. Avoid editing bilingual page copies independently.
- Shared design and visual conventions matter even for small requests; inspect the analogous existing component first and verify rendered behavior.
- Separate durable rules from evolving project goals, status, failed approaches and decisions. Use the existing playbook rather than recreating guidance.
- New local Codex harness trial: root AGENTS.md is the stable rule entry point, this file is the evolving review, and prior project guidance is preserved. Native hook registration and trust are local to the developer machine, not part of a Vercel deployment or GitHub push.

## Trial acceptance and evidence

- Scope: documentation-only update on test; do not change production or site behavior. Preserve prior rules and link the project review.
- Check Git diff and remote test revision, then verify Vercel preview deployment if the platform starts one.
- Separately open a local Codex session with this repository as its actual working directory. Review/approve the local hook definitions if required. Confirm that a real lifecycle event registers this repository, policy digest and the actual user-turn counter; the GitHub commit alone is not proof of hook execution. Local proof must show the expected current project path and event, not a simulated event or unrelated outer workspace. The five- and ten-instruction behaviors should become observable during real use. Do not claim those events have been verified before they actually occur.

## 2026-12-25 — Application pricing and recipient correction

- Browser trial on affef9c showed the actual selected combo and total were correct, but the static summary omitted the transition fee. The payment instruction contained a .ca typo. Owner confirmed the .com recipient.
- Use one derived `COMBO_PRICE_CAD` in the radio/card explanation, static description and running total; preserve existing transition fee, membership logic and deposit calculation. Keep the confirmed recipient in the leaf constant `UTETC_PAYMENT_EMAIL`. No change to the actual policy, route IDs or registration backend.
- Verification criteria: both apply routes display consistent combo values, recipient matches owner confirmation, selecting both routes shows the same total, and no actual registration/payment is sent. Build and deployed browser verification recorded separately.
- Local verification at 13:18 ET: `npm run build` exit 0, quality gate passed, Astro 56 files checked (0 errors, 0 warnings, 7 hints), 21 pages built, entry tests 3/3. Parsed both generated apply pages and confirmed the combo display and owner-confirmed .com recipient. Live preview verification follows deployment.

## 2026-12-25 — Summer 2027 preview price proposal

Owner requested a CAD 300 increase for each open route because of changed exchange rates. On test only: East China CAD 2,788; South China CAD 1,988; derived combination CAD 5,176 including the unchanged CAD 400 transition fee. Existing deposit percentage, Yunnan coming-soon status, itinerary dates and registration IDs are unchanged. Use the existing single source of truth in constants.ts; no duplicate price copies. Production remains subject to owner approval.
- Verified 13:19 ET: full `npm run build` passed, 21 pages generated, 3/3 entry tests; parsed English and Chinese apply and both route pages, confirmed exact revised prices and verified recipient.

## 2026-12-25 — South China itinerary correction (preview)
Owner confirmed July 20–29 is ten days: Xiamen → Quanzhou → Chaoshan (Chaozhou/Shantou) → Shenzhen only. Removed planned Hong Kong days, city guide, video, border/airport and accommodation FAQ; added Quanzhou itinerary and guide, retained mainland experiences and made Shenzhen departure explicit. Huaqiangbei is a public-market visit, not a promised company visit. CAD 1,988, dates, registration ID and branch policy unchanged. Generic entry guidance for independent travelers stays separate. New destination content references: UNESCO https://whc.unesco.org/en/list/1561 and Shenzhen government https://www.sz.gov.cn/en_szgov/news/infocus/SZCitywalk/Explore/CitywalkRoutes/CyberSZ/content/post_11893874.html.
- Verification at 13:35 ET: quality gate, Astro check (0 errors, 0 warnings), 21-page build and 3/3 entry tests passed. Parsed both generated itinerary pages: 10 days, city order Xiamen ×3, Quanzhou ×1, Chaoshan ×3, Shenzhen ×3, no Hong Kong references on either route; both apply pages retained correct CAD 1,988 and 5,176 prices, Shenzhen departure.

## 2026-12-25 — Trip detail hierarchy
Owner requested that detailed price breakdown appear after the ten-day itinerary; all four open route templates now retain the compact hero price but place the unchanged breakdown just before included/excluded information. No changes to prices, itinerary, imagery, form or production. Local build passed and generated EN/ZH route pages verified order and prices. Visual experience chapter options remain under discussion.

## 2026-12-25 — East China editorial pilot
- Owner approved releasing the preceding test version to main. Main is at 21c77da, Vercel production deployment confirmed Ready. This subsequent pilot stays on test only.
- Preserve the signature route intro and ten-day itinerary, price and application facts. Four manual accessible city tabs now switch a concise bilingual city identity, descriptive text and atmospheric real photograph together. The previous timed rotation was removed for East so readers control how long they read.
- The four existing experience categories now each have one representative photograph, rather than illustrating every itinerary item. The hot-spring experience already described in the arrival itinerary is also surfaced. Photos and localized descriptions are sourced from the existing trip data. South layout remains unchanged pending review.
- Eight newly sourced editorial photos plus one replacement for the watermarked garden strip photo; original creators and source URLs in docs/IMAGE-CREDITS.md and city/experience credits. No synthetic photos or claimed participant images.
- Initial full build passed, 57 Astro files checked, 0 errors/0 warnings, 21 pages built and 3/3 existing tests. Added two bilingual route visual structure checks to the build.

## 2026-12-25 — Complete item photography and bilingual synchronization
- Owner approved the atmospheric East pilot images and requested one photograph for every concrete item, on BOTH routes, plus Chinese image scrolling and visual consistency.
- 21 East and 19 South experiences now use one bilingual typed category/item list per trip, with a unique photo for every actual item; the "more" note is not an activity. Shared dark editorial rail layout (four rows, manual arrows and native swipes) avoids a very long four-column stack. Maintains original experience labels and route itinerary, prices, registration IDs.
- South city tabs use the same component as East with four localized identities. Real photo sources, creators and licenses in trip data and IMAGE-CREDITS.md. Representative activities are clearly identified; imagery is not claimed as past participant photos.
- Corrected the historical static-only ZH route highlight implementation through shared TripHighlightStrip for all four route pages, preserving existing locale-specific highlight sets, adaptive width calculation, pause, hover/tap captions, and reduced-motion fallback. Chinese route/navigation links now retain locale. Chinese homepage mounts shared translated HomeDifference and matches English general-inquiry behavior. Protected English story animation and payment/apply logic deliberately unchanged; Chinese story and full application translation remain separate legacy differences.
- Local verification 15:30 ET: full build passed (59 files checked, 0 errors and warnings; 21 pages; 6/6 regression tests). The new tests assert 21/19 distinct item images, four city photos in both languages, actual asset availability, shared marquee and Chinese navigation. Live responsive interaction verification follows deployment.

## 2026-12-25 — Compact interactive experience presentation / candid travel imagery
- Owner preferred four-column text with Hover/Tap image switching rather than long image rails, while retaining a separate image for each actual experience. The shared TripRundown now renders one visible stable photo per category; hovering, focusing, or tapping the matching text updates only that category, with localized descriptions, selected state, and original credit/licensing. Responsive four/two/one-column layout. Existing route data, prices, city tabs, bilingual marquee and registration flows remain unchanged.
- Refined nine weak photo selections prioritizing human-eye-level city walks, real Shanghai/Xiamen/Shenzhen nightlife, social activities, and a genuine cultural exchange event. Pexels actual travel video stills and free licensed photography are kept as illustrative rather than represented as past group photos. Indoor spa image is a real Chinese hot-spring complex in Tengzhou, NOT an actual Shanghai bathhouse booking; wanted merchant buffet/lounging photos have unconfirmed reuse rights. The student exchange photograph is a distant wide view, chosen to avoid identifiable faces; no fabricated or claimed prior group event. See IMAGE-CREDITS.md.
- Previous version ddb499a is retained in Git as a rollback/comparison point; only test branch will update.
- Local interactive verification before new assets: 4 visible images and 21 East options; hover switched a single photo without clicking; Chinese mobile-width 390px tap switched South item with no page overflow. Existing site build passed 59 files, 21 pages, 6 tests. Final build and deployed browser verification follow.

## 2026-12-25 — Candid travel snapshots, revision 2
Owner rejected staged Student Exchange, tea, Hanfu and noodle visuals. Replaced four East China shared photo records, preserving four-column hover/tap and bilingual parity. Real Hangzhou tea host with visitors, Nanjing travellers photographing Hanfu, Beijing local restaurant meal, Sias cultural food-sharing event with AI-assisted face redaction. Xiaohongshu and Bilibili were reference research, not copied to the public preview without known reuse rights. All source and license links are recorded. Do not imply these are past trip participants. Test only.

## 2026-12-25 — Yunnan route editorial preview

- Owner requested the third route be made browsable on test using the existing East/South design and unified documentation. The proposed ten-day loop follows the pre-existing destination order Kunming → Lijiang → Dali → Kunming (three distinct cities, four stays), including Green Lake and food markets, Lijiang waterways and Naxi heritage, a flexible low-exertion mountain day, Dali/Xizhou/Zhoucheng craft culture and Erhai lakeside time. Return to Kunming before departure. No flights, supplier engagements or entrance tickets are confirmed.
- All trip content, both languages, itinerary days, city panels, item photographs and credits are stored in the existing typed `src/data/trips/yunnan.ts`. The shared TripPreviewDetail shell uses the existing TripRundown hover/focus/tap, RouteCityGallery (variable city count), TripHighlightStrip and global itinerary/FAQ visuals. The two locale route files only pass the canonical trip and language. Registry-derived card detail availability is separate from booking status; no changes to existing trip prices, booking IDs, backend, homepage story or production.
- Keep `status: 'coming-soon'`, `priceCad: null`, dates empty and `form: null` until owner confirms actual dates, package and risk/safety arrangements. The preview has noindex, no offer or payment/registration CTA, is outside the open-trip sitemap and apply schedule, and has a general inquiry link only. Pending facts are stated honestly.
- Source references for route design: [UNESCO Old Town of Lijiang](https://whc.unesco.org/en/list/811) for Dayan/Baisha/Shuhe and Tea Horse Road context; [Visit Colorful Yunnan](https://www.visityunnanchina.com/node/397) for Xizhou, Zhoucheng workshops, Bai architecture and markets. Proposed activities are subject to provider availability, timetables, weather, altitude/access needs and actual safety checks.
- Image handling: authentic illustrative licensed photos, not prior participant photos; creators, locations, original source and license recorded with the assets. No unverified Xiaohongshu/Bilibili copies, fictional event photography or unsupported bookings. All new editorial images have bilingual descriptions.
- Acceptance: exact baseline test revision 15dcbfd; baseline full build and six existing regression tests passed after setting a writable local npm cache and disabling telemetry in the cloud environment. Final test gate checks three city panels, four experience categories with individual asset parity, ten itinerary days, coming-soon status, listing discovery, no price/booking or sitemap changes; verify real desktop hover, mobile tap, city tabs, accordion and deployed branch before delivery.
- Local build verification: quality gate passed; Astro check 62 files, 0 errors, 0 warnings (7 existing hints), 23 generated pages and 8/8 entry/visual regression tests. Built assets matched all source JPEG bytes. Existing East/South and application rendered text stayed unchanged in baseline comparison. Local chromium executable is unavailable in the sandbox; deployed interactive verification follows the test push.
