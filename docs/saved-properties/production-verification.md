# Saved Properties production verification

## Result

- **PASS**
- Date checked: December 2, 2026, around 9:27 PM MST
- Checker: Matthew Garside
- The live application, signed-out redirect, Investor A walkthrough, and
  browser-based Investor B privacy check were confirmed. The Runtime Logs view
  showed "No Runtime Logs in the Last 30 Minutes," which is acceptable
  deployment-log evidence under the assignment instructions.

## Production URL

- Production URL: [https://prei-share-org-repo-five.vercel.app/](https://prei-share-org-repo-five.vercel.app/)
- Copied from `docs/saved-properties/production-deploy-check.md`: yes
- Existing Vercel Hobby project: `prei-share-org-repo`
- Same existing project: yes
- A second hosting project was not created: yes
- Preview, localhost, or dashboard URL used as the site address: no

## HTTP status and screen

Command used:

```sh
curl -s -o /dev/null -w "%{http_code}\n" "https://prei-share-org-repo-five.vercel.app/"
```

- Home HTTP status: 200
- Screen rendered: TanStack Start homepage
- Visible navigation and **Open Investor Dashboard** button: yes
- Host 404 or `NOT_FOUND` seen: no

## Signed-out /saved check

- Opening `/saved` while signed out redirected to `/login`: confirmed
- Private Saved Properties content was not claimed as visible during the
  browser check

## Investor A walkthrough

- Signed in as Investor A: confirmed
- Saved property name: **Maple Grove Apartments**
- Saved state: The **Save** button changed to **"Saved — Remove"** after saving
- `/saved` screen: The property appeared on the **Saved properties** page
- More Like This: The **More like this** section displayed similar property
  recommendations below the saved property
- Removal: The property was removed
- Empty screen after removal: **"You have not saved any properties yet."**
- Re-saved for the privacy test: yes

## Investor B privacy check

- Investor B was signed in with a separate account after Investor A's property
  was saved again
- Could Investor B see Maple Grove Apartments: no
- Investor B's `/saved` screen displayed:
  **"You have not saved any properties yet."**
- Investor A's property was not visible to Investor B

This is a browser-observation privacy check. It does not independently verify
database-level Row Level Security, migration application, or direct database
isolation.

## Environment variables

The existing environment verification record confirms four required names on
the existing Production environment:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Ship count: 4 of 4 required names confirmed present. This does not add secret
values to this document.

## Deployment logs

- Existing Hobby project: `prei-share-org-repo`
- Production merge deployment referenced:
  `GZLdfeVF5`
- Merge commit reference:
  `fdee617d2d61bf9eb61c574c0db8e41b638201dc`
- Log view: Runtime Logs
- Time window reviewed: approximately 8:57 PM to 9:27 PM MST, December 2, 2026
- Observed Runtime Logs message: "No Runtime Logs in the Last 30 Minutes."
- Runtime log entries available for this verification: no

The empty Runtime Logs view is preserved as observed. It does not prove that
there were no application errors.

## Comparison

- Local checklist: already completed; this Production check does not reopen it
  as unfinished work.
- Mismatches with the local checklist: none. The live Production observations
  match the completed local verification covered by the walkthrough:
  signed-out `/saved` redirected to login, Investor A could save and remove,
  More Like This returned recommendations, and Investor B could not see
  Investor A's property.
- Mismatches with the demo script: none. The observed property name and exact
  screen messages are consistent with the script's save, open Saved, remove,
  and empty-list outcomes. More Like This displayed recommendations instead of
  one of the script's alternative loading, empty, or error outcomes. Investor
  B's `/saved` screen matched the script's privacy expectation.

## Out of scope

- No new hosting project was created.
- Application code was not changed for this Production verification check.
- No second properties table was created.
- No embedding column was created.
- No second CI workflow was created.

## Evidence limits

- The browser walkthrough did not independently prove database RLS isolation.
- No passwords, API keys, service-role keys, tokens, cookies, connection
  strings, or `.env` values are recorded here.
