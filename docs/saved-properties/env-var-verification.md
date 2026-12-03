# Environment variable verification

## Name presence on the existing Production environment

The checklist columns record whether each exact name appears in that source. The Production results below are the manually verified dashboard results supplied for the existing Vercel Hobby project `prei-share-org-repo`, whose stable Production URL is [https://prei-share-org-repo-five.vercel.app/](https://prei-share-org-repo-five.vercel.app/). “Ship count” counts required names confirmed present on Production; the four required names each count once.

| Name | In .env.example | In docs/setup/supabase-env-checklist.md | In docs/env-var-checklist.md | On existing Vercel Production | Ship count |
| --- | --- | --- | --- | --- | --- |
| `VITE_SUPABASE_URL` | Yes | Yes | Yes | Present | 1 |
| `VITE_SUPABASE_ANON_KEY` | Yes | Yes | Yes | Present | 1 |
| `SUPABASE_URL` | Yes | Yes | Yes | Present | 1 |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Yes | Yes | Present | 1 |
| `SUPABASE_ANON_KEY` | Yes | Yes | Yes | Not verified | Not counted |

**Ship count: 4 of 4 required names confirmed present on existing Production.** The additional checklist name is `SUPABASE_ANON_KEY`, an optional server-side override; the Production check did not verify it. The production deploy check does not list any environment-variable names and explicitly says names were not checked.

## What a missing name would break

- If `VITE_SUPABASE_URL` is missing, the browser Supabase client cannot connect to the Supabase project and fails initialization.
- If `VITE_SUPABASE_ANON_KEY` is missing, the browser Supabase client cannot initialize for authentication or authorized database requests.
- If `SUPABASE_URL` is missing and no `VITE_SUPABASE_URL` fallback is available, server-side code that needs the project URL cannot connect and its client initialization fails; the documented fallback makes this server override optional.
- If `SUPABASE_SERVICE_ROLE_KEY` is missing, only server-side paths that invoke the privileged service-role helper cannot initialize; ordinary sponsor listing requests use the authenticated server client and must continue to rely on sponsor permissions and Row Level Security.

`SUPABASE_SERVICE_ROLE_KEY` must never receive a `VITE_` prefix: Vite-prefixed variables may be exposed to browser code, which could expose a privileged key that bypasses Row Level Security.

## Agent correction log

- Invented environment values: no.
- Suggested new Vercel or Supabase projects: no.
- Counted Preview-only variables as present on Production: no; the count uses only the four names manually confirmed in the existing Production environment.
- Confirmed the service-role key remains unprefixed: yes, `SUPABASE_SERVICE_ROLE_KEY`.
- Copied secret values: none. Created new Vercel or Supabase projects: none.

This verifies environment-variable name presence only. It does not prove that live sign-in works, that Saved Properties works, or that database privacy and ownership protections are effective.
