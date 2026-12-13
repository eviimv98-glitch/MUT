---
name: housing-health-links
description: "Where MUT's real housing portals, doctor/psychologist links and per-step official links live, and which URLs were verified"
metadata:
  node_type: memory
  type: project
  originSessionId: 9a4d8fb1-ce17-40d8-85ec-c7bac3321d5d
  modified: 2026-12-07T16:57:06.011Z
---

Housing search (/housing, filters saved), doctors & psychologists (/doctors) and per-step "Documentos y enlaces oficiales" all read from src/features/links/utils/links.ts (per-city slugs for es/de/fr/pt/nl).

**Why:** the user wants real outside links (portals, Doctolib/Doctoralia/Zorgkaart, official forms like EX-15/EX-17) so moving abroad is as easy as possible.

**How to apply:** add new cities/countries to the SLUG map and TASKS there. Idealista, Leboncoin, ImmoScout24 and Pararius block bots, so they can't be checked with curl but are real. Doctolib's German psychologist slug didn't work, so therapie.de is used instead. The user wants an outside review ("Claude") before publishing; the app has no public web link, only the project source download, TestFlight, or the store readiness check.


Jobs (built Dec 2026): src/app/jobs.tsx + src/features/links/utils/jobs.ts. Per-country portals (Indeed, LinkedIn, InfoJobs/SEPE, Arbeitsagentur/StepStone/Make it in Germany, France Travail/WTTJ, Net-Empregos/IEFP, Nationale Vacaturebank/werk.nl), EURES for all Europe, labour-rights links + Europass. Filter all/part-time/English. Reached from Home, Help and the 'employment' task.

Plan by country (Dec 2026): country-specific steps are separate task ids (address-nl, proof-address for fr/ie, health-de/ie/nl, eu-cert for Spain+EU); non-EU-only steps go in `stepsNonEU`. Costs say "approx." in every language, never "to be verified". Every new step needs text in all 8 languages.

## Plan engine notes (turn 10)
- City names on screen: always `placeName(profile)` (countries.ts), the Spanish name where one exists (Hamburgo). Portal searches keep the local spelling (`SearchQuery.place`), and the on-screen text uses `SearchQuery.label`.
- Content that only applies to non-EU passports goes in `subNonEU`, `documentsNonEU` or `stepsNonEU` (merged in resolveTask). Proof of funds lives only in `documentsNonEU`.
- Time phrases come from `time(n, unit)` in i18n/sections/local.ts, one formatter per language with correct plurals.
- Spain with an EU passport: the NIE goes with eu-cert (offset 14), and the tax step is hidden. Non-EU: the NIE step plus the TIE.
- Changing country in about-me keeps the city if it is a big city of the new country.
