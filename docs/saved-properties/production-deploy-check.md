# Production deploy check — merge reached the existing Hobby project

Date: December 2, 2026

Checked after the merge to main: yes

## Files I read

- [docs/vercel-hobby-setup.md](../vercel-hobby-setup.md)
- [production-readiness.md](./production-readiness.md)
- [merge-record.md](./merge-record.md)

## Same project

- Host: existing Vercel project named `prei-share-org-repo`
- Plan: Hobby (free)
- Production branch: `main`
- Created a second hosting project: no
- Created a new GitHub repository: no

## Stable Production URL

- Production URL: [https://prei-share-org-repo-five.vercel.app/](https://prei-share-org-repo-five.vercel.app/)
- Copied from [docs/vercel-hobby-setup.md](../vercel-hobby-setup.md): yes
- Address contains no branch name or long Git hash: yes
- Used localhost as proof: no
- Used a Vercel dashboard URL as the site address: no

## URLs I did not accept

- [https://prei-share-org-repo-git-main-info3330.vercel.app/](https://prei-share-org-repo-git-main-info3330.vercel.app/)
- The unique deployment URL displayed in the Vercel deployment details.
- Accepted a Preview URL as proof: no
- Accepted a unique deployment URL as proof: no
- Why: only the original stable Production URL is the sponsor's site.

## Deployment from the merge

- Merge commit: `fdee617d2d61bf9eb61c574c0db8e41b638201dc`
- Production deployment short ID: `GZLdfeVF5`
- Deployment Git commit displayed: `fdee617`
- Merge commit and deployment commit match: yes
- Deployment target: Production
- Source branch: `main`
- Preview deployment: no
- Deployment status: Ready
- Build duration: 12 seconds

The merge deployment was marked Stale because it was no longer the newest
deployment when inspected. This confirms that the merge commit was deployed
successfully, but does not establish that the stable domain is currently
serving that exact commit. The live stable URL check below is recorded
separately.

## Live check

- Final HTTP status: 200
- Final effective URL: [https://prei-share-org-repo-five.vercel.app/](https://prei-share-org-repo-five.vercel.app/)
- The final effective URL remained on the original host.
- Wrote "below 500" or "not a 5xx" as success: no
- Browser rendered the application's TanStack Start homepage with the heading "Start simple, ship quickly," navigation links, and an "Open Investor Dashboard" button.
- App rendered rather than a host error: yes
- 404 or `NOT_FOUND` on first check: no
- No Nitro adapter changes were necessary.
- Did not change `outputDirectory` to `dist`.
- Did not create another Vercel project.
- A Ready build does not override a live 404: acknowledged.

Terminal command used:

```sh
curl -s -o /dev/null -w "%{http_code}\n%{url_effective}\n" -L "https://prei-share-org-repo-five.vercel.app/"
```

## Secrets

This document contains no API keys, service-role keys, tokens, cookies, or
`.env` values.

## Not claimed here

- Environment-variable names were not checked.
- Saved Properties behavior on `/saved` was not checked.
- Database-level privacy and migration application were not verified by this
  deployment check.
- This document confirms that the merge commit reached the existing Production
  project and that the stable Production URL returned HTTP 200 and rendered
  the app.
