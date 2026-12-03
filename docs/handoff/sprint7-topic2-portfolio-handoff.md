# Saved Properties portfolio handoff (Sprint 7, topic 2)
Who this is for: the PREIshare sponsor (plain language) and a future hiring manager (proof).

## What an investor can do on Monday

An investor can sign in and choose a property from an existing property card, then use **Save** to add it to a personal shortlist.
The investor can open the **Saved** navigation item to visit `/saved` and review the saved properties.
The investor can remove a property from the shortlist using the saved state on the existing property card, or leave the list empty after removing all saved properties.
On a saved property, **More Like This** can use the existing similarity helper and may show up to three similar listings.
These flows were verified on the stable Production URL [https://prei-share-org-repo-five.vercel.app/](https://prei-share-org-repo-five.vercel.app/), and that site still uses the same Vercel Hobby project, `prei-share-org-repo`, that was used from Sprint 1.
A Preview URL, `localhost`, a dashboard address, or a 404/`NOT_FOUND` response is not proof that the feature is on Production.

Saving directly from search results was not implemented or verified by the existing records, so this handoff does not claim that search-result cards have a Save control.

## Privacy a sponsor can repeat

An investor should only be able to see and change their own saved properties through database ownership protections, because hiding a button or keeping a private-looking page does not enforce privacy by itself.

The recorded demo rehearsal was concrete enough to show that Investor A's Maple Grove Apartments save was absent from Investor B's `/saved` page on the local feature-branch application. The rehearsal also reported a successful second-investor browser check. This is useful browser evidence, but it does not independently prove every database Row Level Security policy or that the migration was applied in every database environment.

## What changed since the topic 1 handoff

The earlier [Sprint 7, topic 1 Saved Properties handoff](sprint7-topic1-saved-properties-handoff.md) warned that Saved Properties was not yet on Production. That warning is outdated: the feature branch has now been merged and Production verification has been performed.

The actual Production verification result is **PASS**, recorded on December 2, 2026 around 9:27 PM MST. It confirmed the live homepage with HTTP 200, the signed-out `/saved` redirect to `/login`, Investor A saving and removing Maple Grove Apartments, `/saved` showing and then emptying the shortlist, More Like This showing recommendations, and Investor B not seeing Investor A's property.

Feature branch merged: `feature/saved-properties`.

Pull request: #3.

Merge commit: `fdee617d2d61bf9eb61c574c0db8e41b638201dc`.

The merge waited for green `pr-ci` checks and human review, including the required GitHub approval. The merge used the existing branch protection without a bypass.

## Delivery proof

- [Demo script](../saved-properties/demo-script.md)
- [Demo rehearsal](../saved-properties/demo-rehearsal.md)
- [Merge record](../saved-properties/merge-record.md)
- [Environment-variable name check](../saved-properties/env-var-verification.md)
- [Production verification](../saved-properties/production-verification.md)

The existing `.github/workflows/pr-ci.yml` was reused and not replaced. Environment-variable values remain in the hosting dashboard and are not committed to Git. The environment check confirmed four required names on the existing Production environment, while noting that name presence alone does not prove live sign-in or database privacy.

## What a hiring manager can check

I directed a coding agent with narrow, documented work and reviewed the resulting changes rather than assuming they were complete.
I checked the existing automated CI result, then participated in the human-review process and respected the required approval and branch-protection rules before merging.
I used the merge record and pull-request evidence to confirm the branch, merge commit, and green CI status.
I then verified the existing Production website directly and kept Preview, localhost, and dashboard evidence separate from Production proof.
I did not expose secrets or include environment-variable values in the handoff.

## Honest next actions

- Gather sponsor feedback on the Monday walkthrough and the visible Saved Properties experience.
- Be prepared to explain the privacy model and CI review process in an interview, while noting that browser checks do not replace database-level verification.
- Address the documented remaining limitations through small future changes in the same repository, such as checking migration status and confirming search-result integration before demonstrating or claiming it.

## What we did not do

- No new application.
- No recreated properties table.
- No second embedding column.
- No second CI workflow.
- No new Vercel project.
- No secrets included in this file.

## Notes this handoff is based on

- [Sprint 7, topic 1 Saved Properties handoff](sprint7-topic1-saved-properties-handoff.md)
- [Saved Properties demo script](../saved-properties/demo-script.md)
- [Saved Properties demo rehearsal](../saved-properties/demo-rehearsal.md)
- [Saved Properties merge record](../saved-properties/merge-record.md)
- [Saved Properties environment-variable verification](../saved-properties/env-var-verification.md)
- [Saved Properties production verification](../saved-properties/production-verification.md)
