# MUT — design plan

**Subject:** emigrating alone to Europe. **Who:** one person, often anxious, sometimes with low digital confidence, reading on a phone in a new city or the night before a flight. **Core action:** tick off the next step of the move (a procedure like the Anmeldung). **Moment of use:** quick, calm check-ins: "what do I do now?"

## Directions considered
1. Sand + deep teal, soft geometric sans, watercolour seabird travelling with a backpack. ← **picked by the user (design/home.jpg)**
2. Passport-stamp paper, ink blue, mono type, stamped visas as progress. Lost: bureaucratic, raises anxiety.
3. Night-train dark navy with lamp-yellow accents. Lost: the brief asks for calm daylight trust.

## Palette (tokens in src/global.css)
| Name | Hex | Token |
| --- | --- | --- |
| Warm sand | #F5EDE2 | background |
| Hero sand | #F1E8D9 | sand (hero cards) |
| Off-white card | #FAF5EF | surface |
| Deep teal | #12474A | accent / primary buttons / titles |
| Sage | #DCDFCC | sage (icon circles, chips, track) |
| Ink green | #133B36 | foreground |
| Soft grey | #5E6B66 | muted |
| Terracotta | #D98C6B | warm (achievements) |
| Earthy rose | #C86B6B | rose (SOS only) |

Light only, as in the picture.

## Type
DM Sans throughout (Regular / Medium / SemiBold / Bold). Titles 28–30 pt bold teal-ink; section headings 20 pt semibold; row titles 15 pt medium; secondary 12–13 pt soft grey.

## Imagery
The user's own watercolour seabird with a backpack, cut from the pictures: on a rock by a harbour town (heroes), with a map pin (meet people), asleep (you've got this). Real faces for community avatars.

## Shell
```
┌──────────────────────────────┐
│ Title            [✈ date >]  │
│ subtitle                     │
│  ...scrolls under tab bar... │
│                       (SOS)  │
│ [Home] [Plan] [Community] [Help] │
└──────────────────────────────┘
```

## Home (kept: version B, the picture)
```
Day 42                [✈ Nov 18 >]
until your departure
████████░░░░░░░░░  12 / 30 days
┌ (📅) Today's steps          🐦 ┐
│ Finish your residence…   art  │
│ one line                       │
│ [   View details  →   ]        │
└────────────────────────────────┘
Today
┌ (doc) Upload…     [Today] > ┐
│ (bub) …           [In 3d] > │
│ (book) Read: Living in …  > │
└─────────────────────────────┘
┌ 🌱 Your journey             ┐
│ 3 months in                 │
│ ●──●──●──○──○               │
└─────────────────────────────┘
```
Version A (greeting + stat tiles) was rejected: it opens on numbers, not on the next step.

## Plan / Community / Help
As drawn in design/plan.jpg, community.jpg, help.jpg (see .newly/brief.md).

## Signature moment: "The step settles"
On a task screen, "Mark as done": a teal ring sweeps calmly around the button's check (draw timing), the check fades in, the card behind turns sage, and a line appears: "You did something important today." Success haptic. Finishing a whole phase shows one celebration card on Home with the terracotta sprout, once.

Motion dial: standard (timing only, slow and soft).

**Unmistakable:** a backpacking seabird keeping you company on sand-coloured paper, and a plan that always shows just one next step.
