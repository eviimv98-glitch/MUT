---
name: mut-app
description: "What MUT is, who it's for, its look, languages and the scope decisions so far"
metadata:
  node_type: memory
  type: project
  originSessionId: 9a4d8fb1-ce17-40d8-85ec-c7bac3321d5d
  modified: 2026-12-09T15:44:00.115Z
---

MUT guides people emigrating alone to Europe, from 30 days before travel to 12 months after arrival: a plan of procedures, a help directory, community, SOS and a diary, in a calm and trustworthy tone. The original layouts are design/home.jpg, plan.jpg, community.jpg and help.jpg.

The user (writes in Spanish) wants a gender-neutral look "for everyone": mostly white and green, soft pink ONLY in small details (SOS button, like heart, a dot in illustrations), never pink backgrounds or cards. NO bird illustrations anywhere (abstract Art component instead). The user supplied the official logo/icon (green "m"-shaped route, pink ball, pink paper plane): it is the app icon, assets/art/mut-icon.png (tile on onboarding language/welcome screens) and a transparent cutout assets/art/mut-logo.png (Logo component at top of Inicio). Pink details: progress bar fill, selected option check, current onboarding dot, SOS. The user wants everything easy to read: small text was bumped one size and muted text darkened.

Languages: en, es, fr, pt, ar (right-to-left), uk, ro, ru. First launch uses the phone's language if supported, else English; Settings (gear at top right of Inicio) lists each language in its own tongue. All copy lives in src/lib/i18n/locales/*.ts (typed by the Locale in strings.ts); no hardcoded screen text. RTL is done in JS: root view `direction` + `writingDirection` in the T text component + flip() for chevrons; forceRTL only affects the native tab bar on next launch.

Also built (Dec 2026): an AI assistant chat (text, voice input, read-aloud, photo of an official letter explained; photos not stored; SOS on emergencies) via Newly Backend route /assistant/reply on the owner's Newly credits; a RevenueCat paywall after onboarding (monthly 9,99 €, annual 95,88 € "most chosen", 14-day trial) and a "Mi suscripción" section in Settings. SOS/emergency numbers stay free. react-native-purchases is pinned to 11.1.1 (12.1.0's iOS pod isn't available to the build server).

Community (Dec 8 2026, user's request): ALL sample posts, people and avatars were removed. The Comunidad tab is a "Muy pronto en MUT Premium" screen (forums + friendship-only meetups in your city, "Avísame cuando esté lista" toggle). The people, discussions, discussion and new-post routes redirect to /community. The paywall lists community separately as "Próximamente", never as included. Nowhere may the copy say community is available yet.

Identity: bundle id and package com.mutapp.mut, slug and scheme "mut". app.json extra has privacyUrl and termsUrl, both empty for now. Terms falls back to Apple's standard EULA, and the privacy link is hidden while privacyUrl is empty (paywall + Settings, via src/features/paywall/utils/legal-links.ts). Android performance: per-row list entering animations are off on Android (ROW_MOTION in src/lib/motion.ts), there is no glass/parallax on Android, and translations are built lazily per language.

Dec 9 2026 (change 1 of 3, the vision is in AGENTS.md): countries are de, es, fr, ie (Ireland, its own procedures), nl, plus 'eu' = "Otro país de Europa · Guía general". Portugal was removed (old 'pt' profiles migrate to 'eu'). Tabs are Hoy · Mi camino · MUT (assistant) · Comunidad; the Ayuda tab is gone, and its rights, mental health and resources rows are in "Cuando lo necesites" at the end of Inicio. Onboarding is short with a progress bar and an exact-place search: Photon, then a Nominatim fallback only on tap (Nominatim forbids search-as-you-type); under 50k people it shows the nearest big city. The profile (housing, work, budget, language level; sector and worry come later from a Home card) is editable and clearable in Settings > "Lo que MUT sabe de ti" (src/app/about-me.tsx). Analytics are opt-in, off by default. Next changes: rebuilding the housing, jobs and doctors screens.

Dec 9 2026 (change 2, the last big one): housing.tsx, jobs.tsx and doctors.tsx were replaced by local searches (/search/housing and /search/jobs). The per-country platforms and URL patterns live in src/features/search/utils/search-config.ts: the town from the profile, a 50 km radius and max budget, with a fallback to search by town name or Google site:. Also built:
- "Oficinas cerca de ti" (Google Maps).
- AI local tips, cached per town and language.
- Mi camino (13 months, tasks adapted to the profile).
- Mis plazos from letters, with reminders 3 days before and the day before.
- A CV for the country, as a PDF.
- A weekly "¿Cómo estás de verdad?" (Sundays 19:00) and "Tu adaptación".

Free: profile, "Antes de irte", SOS, searches, 3 assistant questions and 1 letter, as lifetime totals. Every limit, including Premium fair use (40 messages and 10 letters a day), is in src/features/premium/utils/limits.ts. The paywall reads prices and the trial from RevenueCat, with a fallback of 9,99 / 94,99. The Test Store currently returns 79,99 US$ a year, with no trial.

**Why:** local-first plan data, no user accounts; community postponed until it can be done for real and safely.
**How to apply:** new UI copy goes into every locale file (root Stack remounts on language change); stored values stay English keys and are translated for display. Ask before adding accounts or a shared community.
