# Great Lakes launch report

December 26, 2026 · Release `6910da2` · Cloudflare-backed Sites version 5

[Open the private Cloudflare preview](https://great-lakes-immigration-preview.chakshu2500.chatgpt.site)

Sites confirmed the version 5 deployment, and an unauthenticated request returned HTTP 401. The preview remains private and carries `noindex`. Authenticated production headers and public social crawler access remain to be checked on the approved host.

## Checks completed

- Clean install, production build, `npm audit` and `git diff --check` passed. The dependency audit reported zero vulnerabilities.
- Tested all 22 pages at five widths from 320 to 1440 px. Verified 734 internal links and anchors, 52 external URLs, 50 telephone links and 66 Setmore links. Images decoded successfully. Keyboard navigation, visible focus, mobile menu dismissal, FAQ disclosure and axe checks passed. The local Cloudflare Workers runtime served the configured security headers and a custom page with HTTP 404.
- Followed the study and Germany guides and both Setmore journeys in Chromium. The free 15-minute appointment and CAD $100 60-minute review each reached the guest-details screen. Booking submission and confirmation emails remain untested.
- Checked unique titles and descriptions, absolute canonicals, share-card metadata, a 1200 × 630 share image and a sitemap with all 22 URLs. Verified the preview build and a production rehearsal using a reserved example domain. Added the missing favicon found in the first Lighthouse run.
- The final local Lighthouse runs scored 100 for performance, accessibility and best practices on the homepage at mobile and desktop sizes and on both guides at mobile size. Homepage LCP was 1.9 s mobile and 0.4 s desktop in those runs.

## Final owner review

Approve the production domain, audience, privacy notice and public use of the combined experience claim. Resolve the Setmore About wording and the Winnipeg/Toronto time-display discrepancy. Keep regulated services in referral scope until provider authorization is confirmed. [Owner decisions](SITE_BRIEF.md#owner-decisions)

## Production publication after approval

1. Connect the confirmed domain in Sites and verify DNS and TLS while the site is private.
2. Build the reviewed source with `npm ci` and `SITE_URL=https://www.example.com SITE_INDEXABLE=true npm run build`, replacing the example with the approved HTTPS origin. Check the canonical URLs, share links and sitemap against that origin.
3. Package `dist/` with the Site’s `.openai/hosting.json`. Save and deploy the artifact from the matching Sites source commit. Verify it in an authenticated session, then apply the approved audience. Check the public homepage, sitemap, 404, headers, social preview and Setmore handoff on the production domain.

## Rollback

For the private preview, redeploy archived Sites version 4 with private access and confirm its URL and status. Its saved version ID is `appgprj_6b2f88bf77f081918620d9245c4eb379~appgver_bc7e68921adc8191948dc9c348bb04d4`. For a later public release, redeploy the last approved public version and check its domain and audience. If the first public release needs withdrawal, restore private access.
