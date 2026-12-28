# Great Lakes website implementation plan

The checkout contains [AGENTS.md](AGENTS.md), [SITE_BRIEF.md](SITE_BRIEF.md), and a README. The Astro app and lockfile will be introduced in Stage 1. Use the brief's confirmed details for the preview and update the brief and shared site data together when the owner approves changes.

## 1. Establish the static Astro foundation

- Create an npm-managed Astro project with a committed lockfile and `dev`, `build`, and `preview` scripts. Use static output, semantic HTML, plain CSS, and navy `#0A3161`. Use client JavaScript only for a defined interaction.
- Build a shared layout for metadata, navigation, skip link, and footer. Reuse a hub template for grouped links and a detail layout for services, destinations, and guides. Share components for breadcrumbs, contact and booking actions, FAQs, source links, and review dates. Keep site details, booking rules, and page metadata in shared data. Generate detail routes at build time from approved entries.
- **Review** the production build and responsive shell with keyboard navigation and visible focus.

## 2. Build the core sitemap and booking journey

- Create `/`, `/services/`, `/destinations/`, `/refusals-and-appeals/`, `/consultations/`, `/about/`, and `/contact/`. Add `/resources/` when reviewed guides are ready and `/privacy/` after approval. Home links to services by goal, destinations, booking, and the urgent-case route. Give employers an entry from Home or the Services hub. Link Contact from the shared footer.
- Use Ontario, Canada and Punjab, India, with `tel:+14166241997` and `tel:+917087560317`. Show daily availability from 10 a.m. to 9 p.m. in `America/Toronto`. Attribute the owner-reported 20 years of combined immigration experience to Ankur Gupta and Chakshu Aggarwal in the preview and obtain substantiation for public use.
- Link directly to live Setmore. Verify the Free Consultation (15 minutes by phone) and Consultation with File & Document Review (60 minutes by phone, CAD $100), the 24-hour notice, 12-hour cancellation or rescheduling cutoff, 30-day window, and payment status before displaying booking copy. Setmore collects name, email, and phone with country code. Any sensitive document intake requires a separate approved secure workflow.
- **Review** both phone links, the booking handoff, appointment descriptions, and what clients should prepare.

## 3. Develop service and refusal content

- Organize `/services/[slug]/` around visiting and temporary stays, study and training, work and employer support, skilled and permanent migration, family and settlement, business and investing, and passport and citizenship planning. Use one Refusals & Appeals hub for refusal records, procedural fairness, reapplication, reconsideration, eligible appeals, and judicial review.
- For each published service, cover audience, practical scope, next steps, FAQs, and a relevant booking action. Label educational content and record official sources and review dates. Track delivery mode by service, jurisdiction, and provider. Use the confirmed introductory call, administrative review, and referral discussion for current offerings. Verify the professional's name, registry status, jurisdiction, scope, and any Canadian Federal Court counsel arrangement before claiming regulated services. Direct imminent deadlines to an authorized professional and explain that an inquiry does not preserve a deadline.
- **Review** service claims, urgent-case wording, and the distinction between administrative review and regulated work.

## 4. Develop destination pages and resources

- Use `/destinations/[slug]/` for Canada, the United States, the United Kingdom, the United Arab Emirates including Dubai, Germany, Australia, and New Zealand. Publish each entry when it has substantive local options, eligibility limitations, verified delivery scope, official links, and a review date. Cross-link relevant services and cover inbound and outbound mobility where verified.
- Add approved, dated guides under `/resources/[slug]/` when a reviewer is assigned. Give each page a distinct purpose, title, and description.
- **Review** country-specific facts, source dates, and service-to-destination navigation before adding the pages to public navigation.

## 5. Verify the preview and prepare release

- From the repository root, run `npm ci` after Stage 1 commits the lockfile, then `npm run build` and `git diff --check` for each implementation stage. Launch `npm run dev` for development and `npm run preview -- --host 127.0.0.1 --port 4321` to check the production build. Run `curl --noproxy 127.0.0.1 -fsS http://127.0.0.1:4321/` and repeat for each published route, checking for expected page content. On Cloud, use a workspace-local npm cache and set `ASTRO_TELEMETRY_DISABLED=1` if the home directory is restricted.
- Review on a preview branch. Check mobile and desktop layout, keyboard navigation, focus, contrast against WCAG 2.2 AA, internal links, both phone links, and live Setmore details. Once the domain is confirmed, set canonical URLs and verify the generated sitemap. Publish the approved privacy notice with the public site.
- **Still needed.** Confirm practitioner details and counsel or referral arrangements, experience substantiation and approved bios, any approved logo and testimonials, any public address or other contact channels and languages, the production domain, and the legal and privacy approver. Proceed with the confirmed contact details, general information, and booking scope while those decisions are pending.
