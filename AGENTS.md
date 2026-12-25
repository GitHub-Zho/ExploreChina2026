# AGENTS.md

Read `CLAUDE.md` before making changes; it is the authoritative project guide.

## Commands

- Install: `npm ci`
- Develop: `npm run dev`
- Validate: `npm run quality && npm run check`
- Build: `npm run build`

## Rules

- Work on `test`; do not merge or push to `main` without approval.
- Keep trip facts in `src/data`; price digits belong only in `src/data/constants.ts`.
- Never change an existing trip's `form.scheduleId`.
- Preserve EN/ZH route parity and do not import the full registry into `ApplyForm`.
- Treat the homepage story section as fragile and verify desktop and mobile behavior.
- Read `docs/WEB-ENGINEERING-PLAYBOOK.md` before large changes.
- Never commit secrets. `ADMIN_TOKEN` belongs only in Google Apps Script.

## Project continuity and consistency (mandatory)
- Before substantive changes, read this file, the applicable sections of CLAUDE.md and the engineering playbook, inspect current implementation and recent Git history, and consult [PROJECT_REVIEW.md](PROJECT_REVIEW.md). Do not rely on a previous chat or a stale summary alone.
- Derive a short task-specific outcome and observable acceptance criteria from the request and current project. Preserve existing behavior, public URLs, data contracts and deliberately different bilingual content unless the requested change requires otherwise. Record lasting decisions and current evidence in PROJECT_REVIEW.md; do not put temporary campaign copy or progress in AGENTS.md.
- Reuse the active shared components, existing visual tokens, typography and responsive layout patterns. Gallery metadata, ordering and bilingual captions come from `src/data/destinations.ts`; don't duplicate per-page lists. Use shared typed data, components and existing utilities for new UI. Read the relevant design section before altering the visual system.
- For functional or UI changes, verify the actual affected route/workflow on desktop and mobile where relevant, not only a successful build. Run the project's prescribed quality/build checks for applicable changes; report actual results, skipped checks and deployed revision separately. Protect the existing user-facing and registration flows; use isolated safe test fixtures, not real applications or analytics data.
- The local agent harness may create a scoped local Git checkpoint after each ten user requests. Never include unrelated existing work, secrets or private workspace configuration. Follow the branch workflow above; a local checkpoint is not permission to deploy main. A missing local hook must not be described as successfully executed.
