# What To Do Yet

## 1) Add missing image assets (blocker)

- [ ] Create folder: `assets/`
- [ ] Add `assets/hero-wedding.webp`
- [ ] Add `assets/gallery-wedding.webp`
- [ ] Add `assets/gallery-family.webp`
- [ ] Add `assets/gallery-temple.webp`
- [ ] Add `assets/gallery-studio.webp`
- [ ] Add `assets/og-cover.webp`

## 2) Configure Firebase Auth (blocker)

- [ ] Open `firebase-auth.js` and replace placeholder `firebaseConfig` values.
- [ ] In Firebase Console, enable provider: Email Link.
- [ ] In Firebase Console, enable provider: Phone.
- [ ] Add authorized domains:
	- [ ] `yourstudio.in`
	- [ ] `<your-project-id>.web.app`
	- [ ] `<your-project-id>.firebaseapp.com`

## 3) Install Firebase CLI (blocker for deploy)

- [ ] Install Firebase CLI globally.
- [ ] Verify command works: `firebase --version`

## 4) Pre-deploy quality checks

- [ ] Tamil default loads on first visit.
- [ ] Language toggle persists after refresh.
- [ ] Gallery filters work (All/Weddings/Family/Temple/Studio).
- [ ] Lightbox opens, closes, and supports left/right arrows.
- [ ] Modal opens and closes correctly.
- [ ] `robots.txt` and `sitemap.xml` contents are correct for final domain.

## 5) Deploy to Firebase Hosting

- [ ] `firebase login`
- [ ] `firebase use --add`
- [ ] `firebase deploy --only hosting`

## 6) Post-deploy verification

- [ ] Verify homepage opens at `https://yourstudio.in/` over HTTPS.
- [ ] Verify `https://yourstudio.in/robots.txt` is reachable.
- [ ] Verify `https://yourstudio.in/sitemap.xml` is reachable.
- [ ] Re-test Email Magic Link flow on live domain.
- [ ] Re-test Phone OTP flow with reCAPTCHA on live domain.

## 7) Final launch gate

- [ ] Review and pass all items in `phase7-release-gate.md`.
- [ ] Mark GO only if all blockers above are complete.


