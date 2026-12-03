# Human review record: Saved Properties shortlist

## Pull request

- Pull request: [#3 — Add Saved Properties shortlist](https://github.com/matthewgarside/PREIShare-org-repo/pull/3)
- Source branch: `feature/saved-properties`
- Target branch: `main`
- Review date: December 2, 2026
- PR CI result: Green. Verified run #6 passed install, typecheck, build, lint, and test: [GitHub Actions run 47024358817](https://github.com/matthewgarside/PREIShare-org-repo/actions/runs/47024358817), recorded in [pr-ci-run-log.md](./pr-ci-run-log.md).
- Green check is permission to merge: No
- Merged in this step: No

A green `pr-ci` check only confirms that the automated checks passed. It does not replace human review or authorize merging.

## Roles

- Author: Matthew Garside
- Repository Maintainer: Matthew Garside; the reviewer confirms he is authorized as maintainer.
- Human reviewers: Matthew Garside and Aaron Garside. Aaron participated as the second human reviewer for privacy and product intent.
- AI assistant: Advisor only; it did not assign the human outcomes, approve, or merge the pull request.

The role confirmation does not itself record a formal GitHub approval. Any formal approval and merge remain separate human actions.

## AI suggested — not a decision

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

## Evidence reviewed

Matthew and Aaron confirmed reviewing:

- The PR description, changed code, and stated feature scope.
- The data-model documentation and migration, including the `properties` versus `property_listings` discrepancy and the recorded migration status.
- The local demo rehearsal, including the signed-out redirect and separate-investor browser check. The rehearsal is not live RLS verification.
- The verified CI result and run identity in [pr-ci-run-log.md](./pr-ci-run-log.md).
- The configured test script and saved-properties ownership test file, as well as the reported dependency and Node.js warnings.
- The AI review instructions, Human Judgment Checklist, and PR approval roles.

### Read-only sources

The following existing Sprint 6 documents were read as review sources and were not edited:

- `docs/ci/ai-pr-review-prompts.md`
- `docs/ci/human-judgment-checklist.md`
- `docs/ci/pr-approval-roles.md`

The Sprint 6 sample review files were also not edited.

## Human judgment outcomes

The following outcomes were confirmed by the human reviewers:

| Section | Outcome | Human review record |
|---|---|---|
| Sign-in | Pass | The review considered the protected `/saved` route, session-based ownership evidence, and the local signed-out redirect rehearsal. |
| Money | Pass | The reviewers found no money-related behavior in scope for this Saved Properties change. |
| Privacy | Pass | Matthew and Aaron reviewed privacy together. Aaron is the second human reviewer. Their requirement is that another investor must not see or change someone else's shortlist. The review considered the ownership code, RLS policy definitions, and separate-investor local browser rehearsal. The rehearsal does not independently prove live database RLS behavior. |
| Product intent | Pass | The reviewers judged the change focused on the private Saved Properties shortlist. It does not create another product, hosting project, listings table, or CI workflow. More Like This is documented as reusing the existing similarity functionality. Search-results Save/Remove integration remains absent and is acknowledged below. |

These are human-provided checklist outcomes, not an AI safety guarantee. The evidence limits recorded below remain in force.

## AI findings and human dispositions

### Finding 1

- **Severity:** medium
- **Evidence:** `supabase/migrations/20260415000000_saved_properties.sql:6` references `public.properties`, while supplied application code uses `public.property_listings` (including `src/server/listings.ts` and dashboard property routes). `docs/saved-properties/data-model.md` records that the discrepancy remains unresolved and the migration is not applied.
- **Category:** privacy
- **Question for human reviewer:** Has the migration been applied to the intended Supabase project, and is `public.properties` the correct foreign-key target despite application code using `public.property_listings`?

### Finding 2

- **Severity:** medium
- **Evidence:** `src/routes/saved.tsx` shows the login redirect; `src/server/saved-properties.ts` obtains the owner from the verified session and applies ownership checks; the migration defines ownership RLS policies. `docs/saved-properties/demo-rehearsal.md` records a local separate-investor browser check, but says it does not independently prove database RLS behavior. Live migration application and live RLS isolation remain unverified in the supplied evidence.
- **Category:** privacy
- **Question for human reviewer:** What live evidence confirms that another investor cannot read or change someone else's saved rows under the deployed RLS policies?

### Finding 3

- **Severity:** medium
- **Evidence:** `src/routes/search.tsx` renders search results without the Save/Remove control present on listing cards. The PR description also states that search-results integration is not implemented.
- **Category:** product intent
- **Question for human reviewer:** Is Save/Remove from search results required for Sprint 7, Topic 2, or is its omission intentionally outside this PR's scope?

### Finding 4

- **Severity:** medium
- **Evidence:** `package.json` configures the test script to run `src/lib/listings/schema.test.ts`, while `src/server/saved-properties.test.ts` contains separate ownership tests. The green CI result does not establish that the separate saved-properties test file ran.
- **Category:** privacy
- **Question for human reviewer:** Was `src/server/saved-properties.test.ts` run separately, or should it be included in the configured CI test command?

### Finding 5

- **Severity:** low
- **Evidence:** `.github/workflows/pr-ci.yml` defines the job as `ci`, while the supplied PR documentation calls the required job `quality`. `docs/saved-properties/pr-ci-run-log.md` reports 17 dependency vulnerabilities, including 3 critical, and a Node.js 20 deprecation warning; it does not report these warnings as resolved.
- **Category:** other
- **Question for human reviewer:** Does the team accept the job-name mismatch and outstanding dependency and Node.js warnings for this PR, or is follow-up required?

## Human disposition of AI findings

The human reviewers marked all five findings as acknowledged and not release-blocking. This is not a claim that the findings were resolved:

| Finding | Human disposition |
|---|---|
| 1 — Schema discrepancy and migration status | Acknowledged, not release-blocking. The discrepancy and unapplied status remain. |
| 2 — Live sign-in/RLS verification | Acknowledged, not release-blocking. Live RLS behavior and migration application remain unverified. |
| 3 — Search-results Save/Remove integration | Acknowledged, not release-blocking. The integration remains absent. |
| 4 — Saved-properties test coverage in CI | Acknowledged, not release-blocking. The supplied evidence does not establish that the separate test file ran in CI. |
| 5 — CI job name and warnings | Acknowledged, not release-blocking. The job-name mismatch and reported warnings are not claimed to be resolved. |

## Scope confirmation

Based on the reviewed PR description, data-model notes, and CI run log, the reviewers confirmed:

- No existing `properties` table was recreated. The feature adds `saved_properties`; the documented migration does not recreate the existing listings table.
- No second CI workflow was added.
- No new hosting project was created.

The unresolved distinction between `public.properties` and `public.property_listings`, and the unapplied migration status, are not resolved by these scope confirmations.

## Gate result

The four human outcomes are Pass, the verified PR CI run is green, and the second human privacy review is documented. This records readiness for the later human approval and merge process only; it is not formal approval.

This step did not merge the pull request. The pull request remains unmerged. No deployment or Production verification is recorded here.
