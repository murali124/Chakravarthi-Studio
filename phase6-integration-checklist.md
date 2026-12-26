# Phase 6 Integration Checklist

This file records cross-file integration checks for runtime bindings, action links, and language behavior.

## Automated runtime checks (implemented in app.js)

- Required element IDs used by app and auth modules are verified at runtime.
- WhatsApp links are normalized from site-config.js for all elements with data-bind="whatsapp-link".
- Phone links are normalized from site-config.js for all elements with data-bind="phone-link".
- Site URL links are normalized from site-config.js for all elements with data-bind="site-url".
- Phone display values are normalized from site-config.js for all elements with data-bind="phone-display".
- Console warnings are shown if expected ID hooks are missing.

## Language consistency checks

- Tamil default language is applied on first load.
- Language selection is persisted in localStorage.
- UI labels tied to textBindings switch between Tamil and English.
- ARIA labels for WhatsApp, filter controls, and lightbox close are updated per language.

## Manual checks (to perform in browser)

1. Open page and verify no missing-ID warnings in browser console.
2. Toggle language and verify CTA links still point to same WhatsApp and Call targets.
3. Verify nav links and contact links are unchanged targets in both languages.
4. Verify Tamil glyph rendering in headings and long bullets on Android Chrome and iOS Safari.
5. Verify English text does not clip in buttons/toggles at 320px width.

## Notes

- Typography rendering can only be fully validated on actual devices and browsers.
- Missing image files do not block integration checks but should be added for full UI verification.
