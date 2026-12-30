# Chakravarthi-Studio

https://murali124.github.io/Chakravarthi-Studio/

## Phase 0 Status

Phase 0 is completed and locked.

- Domain policy approved: https://yourstudio.in/
- Language policy approved: Tamil default with English toggle
- Image policy approved: webp, eager hero, lazy below-fold, explicit dimensions
- Content integrity policy approved: exact Tamil bullets and fixed section order 01-04

## Single Source Configuration

Update reusable values only in `config/site-config.js`.

This file is the source of truth for:

- Site URL and domain
- Brand and contact values
- Language defaults
- Image policy
- Content integrity policy

Phase 1 implementation should import these values instead of hardcoding repeated values.

## Phase 0 Artifacts

- `config/site-config.js`: reusable configuration values
- `phase0-decisions.json`: locked approval snapshot for Phase 0

## Phase 6 and 7 Artifacts

- `phase6-integration-checklist.md`: cross-file integration checks and manual typography verification steps
- `phase7-release-gate.md`: final quality gate, release blockers, and Firebase deployment commands

## Deployment Quick Commands

Run from project root:

```bash
firebase --version
firebase login
firebase use --add
firebase deploy --only hosting
```
