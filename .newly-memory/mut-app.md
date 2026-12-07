---
name: mut-app
description: "What MUT is, who it's for, its look, languages and the scope decisions so far"
metadata:
  node_type: memory
  type: project
  originSessionId: 9a4d8fb1-ce17-40d8-85ec-c7bac3321d5d
  modified: 2026-12-07T16:22:10.948Z
---

MUT guides people emigrating alone to Europe, from 30 days before travel to 12 months after arrival: a plan of procedures, a help directory, community, SOS and a diary, in a calm and trustworthy tone. The original layouts are design/home.jpg, plan.jpg, community.jpg and help.jpg.

The user (writes in Spanish) wants a gender-neutral look "for everyone": mostly white and green, soft pink ONLY in small details (SOS button, like heart, a dot in illustrations), never pink backgrounds or cards. NO bird illustrations anywhere (abstract Art component instead). The user supplied the official logo/icon (green "m"-shaped route, pink ball, pink paper plane): it is the app icon, assets/art/mut-icon.png (tile on onboarding language/welcome screens) and a transparent cutout assets/art/mut-logo.png (Logo component at top of Inicio). Pink details: progress bar fill, selected option check, current onboarding dot, SOS. The user wants everything easy to read: small text was bumped one size and muted text darkened.

Onboarding starts with a language picker (Español / English, Spanish default); the whole app, plan included, follows that choice. Settings has an "Idioma · Language" switch; deleting data clears the language so the picker shows again.

**Why:** local-first so far: community seeded on the device, no accounts.
**How to apply:** new UI copy goes through `pick(en, es)` from src/lib/i18n/lang-store.ts (root Stack remounts on language change); stored values stay English keys and are translated for display. Ask before adding accounts or a shared community.
