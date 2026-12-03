# Sprint 7, Topic 2 — Saved Properties merge record

## Sources I read before deciding

- `docs/ci/branch-protection-checklist.md`
- `docs/saved-properties/human-review-record.md`
- `docs/saved-properties/pr-ci-run-log.md`
- `docs/saved-properties/pr-description.md`

The AI assistant was not asked to approve or merge the pull request.

## Branch protection on main

- **Date checked:** December 2, 2026.
- **GitHub username:** `matthewgarside`.
- **Can change repository settings:** Yes. The existing checklist records that `matthewgarside` opened the repository Settings, configured and saved the `main` branch protection rule, refreshed the page, and verified that the protections remained enabled.
- **Actual saved branch protection rules:** `main` is the protected branch. The saved rule requires a pull request before merging, requires human approvals, requires one human approval, and requires status checks to pass before merging.
- **Required status check:** `ci` (GitHub Actions), from the existing `.github/workflows/pr-ci.yml` workflow. The workflow is displayed as **PR CI**, and the actual job/status name is **ci**. GitHub may display it as **PR CI / ci**. The `quality` name is the assignment term, not the actual workflow job name.
- **Documented protection versus GitHub enforcement:** The checklist separately documents the intended checklist and the later enforcement record. The enforcement record states that the rule was saved and that all three requirements remained enabled after reopening GitHub Settings on November 18, 2026. This is the existing documented evidence of GitHub branch protection; it is not a live API result or a new verification performed while drafting this record.
- Writing this document does not enable, change, or confirm branch protection settings. Branch protection must be enabled and maintained in GitHub repository settings.

## Gate 1 — existing pr-ci check

- **Pull request:** [#3 — Add Saved Properties shortlist](https://github.com/matthewgarside/PREIShare-org-repo/pull/3)
- **Pull request URL:** https://github.com/matthewgarside/PREIShare-org-repo/pull/3
- **Head branch:** `feature/saved-properties`
- **Base branch:** `main`
- **Latest verified CI result:** Passed.
- **Latest verified run:** Run [#7](https://github.com/matthewgarside/PREIShare-org-repo/actions/runs/47025109753), run URL: https://github.com/matthewgarside/PREIShare-org-repo/actions/runs/47025109753
- **Tested commit SHA:** `1f8c7ef07c624a82dc12dd445b457bc3a468df5c` (log commit SHA recorded for the log update after the successful feature run). The successful feature run itself was run #6, at https://github.com/matthewgarside/PREIShare-org-repo/actions/runs/47024358817, and was associated with feature commit `0b6801c68a730c767841e525e455de0e965d2192`.
- The existing run log contains the latest verified run result, so no newer GitHub result was needed for this draft.
- I did not merge while `pr-ci` was red or not run.

## Gate 2 — human review

- The `human-review-record.md` is complete.
- **Named human reviewers:** Matthew Garside and Aaron Garside.
- **Human review date:** December 2, 2026.
- **Human outcomes:**
  - Sign-in: **Pass**
  - Money: **Pass**
  - Privacy: **Pass**
  - Product intent: **Pass**
- Aaron Garside participated as the second human reviewer for privacy and product intent.
- The four outcomes are recorded as human-provided checklist outcomes, not an AI safety guarantee or formal GitHub approval.
- **Outstanding blockers and human dispositions:**
  - Schema discrepancy and migration status: acknowledged as not release-blocking; the `public.properties` versus `public.property_listings` discrepancy and unapplied migration status remain.
  - Live sign-in/RLS verification: acknowledged as not release-blocking; live RLS behavior and migration application remain unverified.
  - Search-results Save/Remove integration: acknowledged as not release-blocking; the integration remains absent.
  - Saved-properties test coverage in CI: acknowledged as not release-blocking; the supplied evidence does not establish that `src/server/saved-properties.test.ts` ran in CI.
  - CI job-name mismatch and warnings: acknowledged as not release-blocking; the `ci`/`quality` mismatch and the reported dependency and Node.js 20 warnings remain unresolved and are not claimed to be resolved.

These outstanding items are preserved exactly as unresolved or unverified. They were not cleared or resolved by this merge record.

## Merge decision

- **Both gates passed:** Yes. This is consistent with the completed human review record and the verified passing CI checks.
- **I clicked Merge:** Yes.
- **Merge method GitHub showed:** Merge commit.
- **Merge commit ID:** `fdee617d2d61bf9eb61c574c0db8e41b638201dc`
- **Merge commit message:** `Merge pull request #3 from matthewgarside/feature/saved-properties`
- **Date and time merged:** December 2, 2026, at 8:56:51 PM MST.
- **Gate that failed:** Not applicable.
- **I merged while `pr-ci` was red or not run:** No.
- **Branch protection:** Respected without using the bypass option.
- **How this receipt reached the repo:** It is being prepared for a separate documentation commit on `main`; it has not been pushed as part of the merge receipt.

## What this step did not do

- Did not create a new Vercel project.
- Did not treat a Preview URL as Production.
- Did not add a second CI workflow.
- Did not rebuild the shortlist, properties table, or pgvector.
- Did not expose secrets, keys, or passwords.
