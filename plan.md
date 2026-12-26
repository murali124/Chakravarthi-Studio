## Plan: Strict Execution Checklist for Bilingual Studio Site
This is a task-by-task execution checklist for building the required static bilingual website with Firebase Auth and SEO artifacts. It is optimized for handoff execution with explicit acceptance criteria per file, dependency order, and parallel lanes.

**Execution order and dependencies**
1. Blocker setup: complete global decisions before coding any file.
2. Parallel lane A (structure + styles): index.html and styles.css.
3. Parallel lane B (interaction logic): app.js can start after base section IDs/classes are fixed in index.html.
4. Parallel lane C (auth): firebase-auth.js can start after login modal IDs are fixed in index.html.
5. Final lane (ops artifacts): sitemap.xml, robots.txt, firebase.json.
6. Validation lane runs after all files are complete.

**Global preflight checklist (must complete first)**
1. Confirm domain placeholder policy: use https://yourstudio.in/ in metadata and comments.
Acceptance criteria: canonical, og:url, sitemap URL, and auth redirect references all point to the same domain placeholder.
2. Confirm language policy: Tamil default with English toggle.
Acceptance criteria: first paint is Tamil; every visible user-facing string has both language variants.
3. Confirm image asset policy: webp placeholders with explicit dimensions.
Acceptance criteria: hero image eager-loaded; below-fold images lazy-loaded; no image tags without width and height.
4. Confirm service content integrity policy.
Acceptance criteria: all Tamil bullet lines from the prompt are present, in the same section grouping and order.

**File checklist: index.html**
1. Add semantic document shell with lang set to ta, viewport, title, description, canonical, Open Graph, and Twitter tags.
Acceptance criteria: one valid head block containing all required SEO and social tags; no duplicate canonical or title tags.
2. Add font loading links for Tamil and English typography with display swap behavior.
Acceptance criteria: network requests show Tamil font stylesheet loaded; text remains visible during load.
3. Build header and nav with logo, 4 service links, contact link, and client login trigger.
Acceptance criteria: all nav links jump to correct section IDs; login trigger opens modal via JS hook.
4. Build hero section with showcase image, tagline, and two CTAs (Book a Shoot and WhatsApp Inquiry).
Acceptance criteria: hero has single primary heading on page; CTA actions are keyboard accessible.
5. Build portfolio section with filter controls and gallery grid scaffolding for 4 categories.
Acceptance criteria: filter buttons expose ARIA labels and data-filter attributes; grid items carry matching category tokens.
6. Build 4 mandatory service category sections with h2/h3 hierarchy and complete Tamil content bullets.
Acceptance criteria: exactly 4 main category blocks; content order matches prompt; headings are hierarchical without skipping levels.
7. Under category 04, add subtle official-processing disclaimer and one-tap WhatsApp/Call checklist inquiry actions.
Acceptance criteria: disclaimer is visibly distinct but not intrusive; both actions have working href patterns.
8. Add contact section and footer with local business placeholders.
Acceptance criteria: phone/WhatsApp actions are tap-friendly and screen-reader readable.
9. Add client login modal markup with forms for email magic link and phone OTP plus reCAPTCHA container placeholder.
Acceptance criteria: modal is hidden by default, focusable controls are labeled, and unique IDs exist for JS bindings.
10. Add LocalBusiness or ProfessionalService JSON-LD script with placeholders.
Acceptance criteria: JSON is valid, includes name, address locality placeholder, services, contact, and URL.
11. Wire script tags for app.js and firebase-auth.js as ES modules.
Acceptance criteria: module scripts load after DOM structure and do not throw missing-element errors on initial parse.

**File checklist: styles.css**
1. Define design tokens (colors, spacing, typography scale, radius, elevation) with CSS variables.
Acceptance criteria: variables are used consistently across major components; contrast ratio remains readable.
2. Implement mobile-first layout for header, hero, cards, service lists, and footer.
Acceptance criteria: layout is usable at 320px width without horizontal scrolling.
3. Implement responsive breakpoints for tablet and desktop.
Acceptance criteria: grid adapts gracefully and line lengths remain readable in both Tamil and English.
4. Style filter chips/buttons, gallery cards, and lightbox surfaces.
Acceptance criteria: active filter state is visually clear; touch targets are comfortably tappable.
5. Style client login modal and form controls including error/success states.
Acceptance criteria: modal content remains within viewport on small screens; focus ring is visible.
6. Add floating WhatsApp button and sticky-friendly placement rules.
Acceptance criteria: button does not block critical content or overlap modal actions.
7. Add accessibility styles for focus-visible and reduced motion preference.
Acceptance criteria: keyboard focus is always visible; animations reduce when user prefers reduced motion.

**File checklist: app.js**
1. Create bilingual text dictionary and language state manager with Tamil default.
Acceptance criteria: initial language is Tamil unless persisted preference exists.
2. Implement language toggle event handling and UI text updates.
Acceptance criteria: toggling updates nav labels, CTAs, section headings, and utility text without reload.
3. Persist language choice in localStorage.
Acceptance criteria: refreshed page restores previous choice correctly.
4. Implement gallery filtering using data attributes.
Acceptance criteria: selecting each filter shows only matching cards; all filter restores full grid.
5. Implement lightweight lightbox behavior.
Acceptance criteria: clicking gallery item opens preview; escape and close button dismiss; focus returns to trigger element.
6. Implement mobile nav open/close interactions.
Acceptance criteria: nav can be toggled by keyboard and touch; no trapped scroll issues.
7. Add robust null-check guards for optional elements.
Acceptance criteria: script runs safely even if some optional placeholders are absent.

**File checklist: firebase-auth.js**
1. Import latest modular Firebase SDK modules via CDN as ES modules.
Acceptance criteria: imports resolve in browser and no compatibility build is used.
2. Add firebaseConfig placeholder object and clear instructional comments.
Acceptance criteria: comments instruct where to paste credentials and remind to authorize domain in Firebase Auth.
3. Initialize app and auth instances.
Acceptance criteria: initialization executes once and handles missing config gracefully.
4. Implement email magic link send flow.
Acceptance criteria: valid email triggers sendSignInLinkToEmail with redirect URL on yourstudio.in; status feedback is shown.
5. Implement email magic link completion flow on return.
Acceptance criteria: isSignInWithEmailLink path completes sign-in using stored or prompted email; temporary storage is cleaned.
6. Implement reCAPTCHA verifier setup for phone auth.
Acceptance criteria: verifier renders once, can be reset after failures, and respects visible container placement.
7. Implement OTP send and confirm flow.
Acceptance criteria: valid phone sends code; valid OTP confirms sign-in; meaningful errors appear for invalid states.
8. Expose minimal modal hooks to open, close, and reflect auth status.
Acceptance criteria: login modal can be controlled without tight coupling to unrelated UI logic.

**File checklist: sitemap.xml**
1. Create XML sitemap with homepage URL using canonical domain placeholder.
Acceptance criteria: valid XML format with urlset and one url entry.
2. Include lastmod placeholder date and priority value.
Acceptance criteria: tags are valid and parse cleanly in sitemap validators.

**File checklist: robots.txt**
1. Allow crawling for public pages and reference sitemap location.
Acceptance criteria: includes User-agent wildcard, Allow rule, and Sitemap line with canonical URL.

**File checklist: firebase.json**
1. Configure Firebase Hosting public directory and ignore patterns.
Acceptance criteria: deploy targets static assets correctly and excludes node_modules and hidden files.
2. Set clean header policy if included for basic caching.
Acceptance criteria: cache policy does not break HTML freshness; static assets may be cached safely.
3. Add rewrite rules only if needed by architecture.
Acceptance criteria: no unnecessary SPA rewrite if pure section-anchor page is used.

**Cross-file integration checklist**
1. Verify IDs/classes referenced by app.js and firebase-auth.js exist in index.html.
Acceptance criteria: no query selector misses in console during runtime.
2. Verify CTA links, WhatsApp deep links, and call links are consistent across language modes.
Acceptance criteria: both language modes preserve identical target actions.
3. Verify Tamil and English typography renders correctly across operating systems and mobile browsers.
Acceptance criteria: no tofu glyphs or clipping in major headings and bullets.

**Deployment checklist and commands**
1. Install Firebase CLI globally.
Acceptance criteria: firebase --version returns a valid version.
2. Log in and initialize hosting.
Acceptance criteria: firebase login and firebase init hosting complete successfully for the project.
3. Deploy to Spark plan.
Acceptance criteria: firebase deploy --only hosting publishes site successfully.
4. Map custom .in domain in Firebase console.
Acceptance criteria: domain verification and SSL provisioning complete; site serves over HTTPS.
5. Configure Firebase Authentication providers and Authorized Domains.
Acceptance criteria: email link and phone auth providers enabled; yourstudio.in present in authorized domain list.

**Validation checklist (final quality gate)**
1. Performance pass.
Acceptance criteria: Lighthouse mobile Performance target meets practical launch baseline and no oversized assets are detected.
2. SEO pass.
Acceptance criteria: title, description, canonical, OG, Twitter, robots, sitemap, and JSON-LD are all present and valid.
3. Accessibility pass.
Acceptance criteria: keyboard navigation works for nav, gallery, lightbox, modal, and action buttons; focus order is logical.
4. Functional pass.
Acceptance criteria: language toggle, gallery filters, lightbox, modal open/close, magic link flow, and OTP flow all work end-to-end.
5. Content integrity pass.
Acceptance criteria: all required Tamil category bullets and disclaimer text are present and readable on mobile and desktop.

**Out-of-scope guardrails**
1. No framework introduction (React, Vue, Angular).
2. No backend server dependency for launch.
3. No paid-only services required for initial deployment on Spark.

**Execution handoff note**
Implementers should complete tasks file-by-file in the listed order, run validation after each file, then execute the final quality gate before deployment.