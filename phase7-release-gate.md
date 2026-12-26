# Phase 7 Final Quality Gate and Deployment

Use this checklist as the final release decision gate before production launch.

## Release blockers (must be resolved)

- Replace placeholder Firebase config values in firebase-auth.js.
- Add image assets referenced in index.html under assets/:
  - hero-wedding.webp
  - gallery-wedding.webp
  - gallery-family.webp
  - gallery-temple.webp
  - gallery-studio.webp
  - og-cover.webp
- Enable Email Link and Phone providers in Firebase Authentication.
- Add authorized domains in Firebase Authentication:
  - yourstudio.in
  - your-project-id.web.app
  - your-project-id.firebaseapp.com

## Quality gate checklist

Mark each item PASS or FAIL.

### 1) Performance gate

- Images are webp and dimensions are set in HTML.
- Hero image uses loading="eager".
- Below-fold gallery images use loading="lazy".
- No unused heavy libraries are loaded.
- Lighthouse mobile performance is acceptable for launch.

### 2) SEO gate

- Title and meta description are present and relevant.
- Canonical URL points to https://yourstudio.in/.
- Open Graph tags are present and use final domain/image URLs.
- Twitter card tags are present.
- Structured data JSON-LD renders valid business details.
- robots.txt is reachable at /robots.txt.
- sitemap.xml is reachable at /sitemap.xml.

### 3) Accessibility gate

- Keyboard navigation works for nav, filters, lightbox, and modal.
- Focus-visible outlines are clearly visible.
- Language toggle updates text and ARIA labels.
- Contrast remains readable in all major sections.
- Modal and lightbox close on Escape.

### 4) Functional gate

- Tamil loads by default on first visit.
- Language preference persists after refresh.
- Portfolio filtering works for all filter chips.
- Lightbox opens/closes and supports arrow navigation.
- Client login modal opens/closes correctly.
- Email magic link flow works end-to-end on deployed domain.
- Phone OTP flow works end-to-end with reCAPTCHA.

### 5) Content integrity gate

- Tamil service bullets are preserved exactly as approved.
- Section order remains 01, 02, 03, 04.
- Section 04 disclaimer is visible.
- WhatsApp and Call checklist actions work.

## Firebase deployment commands

Run in project root.

```bash
firebase --version
firebase login
firebase use --add
firebase deploy --only hosting
```

Optional local preview:

```bash
firebase emulators:start --only hosting
```

## Post-deploy verification

- Open https://yourstudio.in/ and hard refresh.
- Confirm homepage loads over HTTPS without mixed-content warnings.
- Confirm robots.txt and sitemap.xml are publicly accessible.
- Confirm meta preview URLs use the live domain.
- Re-test auth on live domain after Authorized Domains update.

## Launch decision

- GO: all checklist sections PASS and no release blockers.
- NO-GO: any blocker unresolved or any gate FAIL.
