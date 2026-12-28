# Great Lakes Immigration Services

Static Astro site. Scheduling stays in Setmore, which collects the contact details needed for a phone appointment. Keep passports, refusal letters, financial information and case records out of public booking, email requests and Git. Any future document intake needs an owner-approved secure workflow and server-side validation and spam controls.

## Build and dependency checks

Use the Node and npm versions supported by the pinned Astro release.

```sh
npm ci
npm audit
npm run build
git diff --check
```

The package overrides keep Astro’s SVG optimizer on patched versions of its selector dependencies. Recheck the overrides when upgrading Astro or SVGO.

## Cloudflare hosting

Astro copies [the Cloudflare header rules](public/_headers) to `dist/_headers`. The content security policy allows first-party images, fonts, styles and scripts. Setmore opens as a separate HTTPS page. The build also supplies `dist/404.html` for Cloudflare’s 404-page handling.

`npm run preview` checks the Astro build. Cloudflare applies `_headers` and missing-route handling. The December 26, 2026 check confirmed the rules and the HTTP 404 response in a local Workers runtime. The private Sites URL requires owner authentication to verify the hosted HTML response headers.

## Booking review

The December 26, 2026 review confirmed both consultation options, durations, CAD rates, Toronto hours, booking window and cancellation rules. Both appointments reached their Setmore calendars. The guest form exposed full name, email, mobile number and country-code labels, and the browser flagged an intentionally malformed email. Final submission, confirmations and cancellation of a live appointment remain untested.

[Owner decisions and Setmore follow-up](SITE_BRIEF.md#owner-decisions)

## Project records

See the [build plan](BUILD_PLAN.md), [site brief](SITE_BRIEF.md), and [launch report](LAUNCH_REPORT.md). Original artwork and the verified preview release archive are in [project-files](project-files/).
