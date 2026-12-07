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

The user (writes in Spanish) wants a gender-neutral look "for everyone": mostly white and green, soft pink ONLY in small details (SOS button, like heart, a dot in illustrations), never pink backgrounds or cards. NO bird illustrations anywhere (abstract Art component instead). The in-app logo is src/components/logo.tsx (green circle, white route, pink dot + "MUT"), shown at the top of Inicio and on the first onboarding screens. The app icon is still the bird until they ask for a new one.

Onboarding starts with a language picker (Español / English, Spanish default); the whole app, plan included, follows that choice. Settings has an "Idioma · Language" switch; deleting data clears the language so the picker shows again.

**Why:** local-first so far: community seeded on the device, no accounts.
**How to apply:** new UI copy goes through `pick(en, es)` from src/lib/i18n/lang-store.ts (root Stack remounts on language change); stored values stay English keys and are translated for display. Ask before adding accounts or a shared community.
