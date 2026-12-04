# Design brief: brand-first counter card (iOS)

Date 2026-12-04. Ask (Devon): elevate the card around the brand-rec-first stance, keep the concise, actionable, referenceable card.
Inputs read: kristy/CLAUDE.md, kristy-ios/docs/ios-specs/counter.md, paper.md, kristy/docs/sources/brands/pilot-verified.md.
Not read (3-file cap): .pipeline/plans/vetted-brands.md. This brief names ROLES (name, product, why, where, owner); the builder takes field keys from the S1 `vetted_brands` shape and `lintVettedBrands`.
Deviation to flag: plan I2 puts "Kristy approved" above "What to look for" (inside Go deeper). Recommended below lifts it to the visible summary, because Devon asked for brand-first. Option B is literal I2 if Devon prefers it.

## 1. Card hierarchy (Recommended, top to bottom)

VISIBLE (the answer, glanceable in the aisle):
1. Eyebrow: unchanged (goldText, one line, ellipsis, full text as a11y label).
2. Headline: unchanged (the answer line, Kristy voice, current size).
3. Tier note: unchanged (12pt UI, inkMuted, directly under the headline).
4. KRISTY APPROVED block (only when the card carries brands):
   gold hairline, then goldText eyebrow "Kristy approved", then 3-5 brand rows in authored order, then the shared note line.
5. HOW TO SPOT IT: gold hairline, goldText eyebrow, do line, pick steps (unchanged). This is the rung the brands are judged on, so it sits right under them.
6. Add to cart (cta_item, generic item only): unchanged rules, now after How to spot it. One primary per screen.

COLLAPSED (referenceable, one "Go deeper" row, current behaviour):
7. why paragraph.
8. "Why these brands" (new group): per brand, the one-line why plus the owner note (positive phrasing only, from data). At AX3+ this group also carries what the rows drop (see §2).
9. "What to look for" (gold-tinted checks), then "Watch out" (neutral `!`), kept visually separate as today.
10. Sources, last.

Rules: the block is ABSENT when a card has no brands, and on every `kind == "home"` card. No "brands coming soon" text, no empty eyebrow. Same component on every placement (ask answer, section browse, shop overlay); nearest-caveat line still renders before the card.

## 2. Brand row anatomy

Default Dynamic Type (Large):
- Line 1: brand name, Fraunces semibold 17pt, `ink`. Product line after it on the same baseline when it fits, UI 13pt `inkMuted`; wraps under the name when it does not. Names never truncate.
- Line 2: the one-line why, UI 14pt `inkBody`, written against a card rung (lint already enforces the mapping). One line target, two max.
- Line 3 (only if the data carries it): where-to-find, UI 12pt `inkMuted`, e.g. "Whole Foods · Sprouts", "Ships nationwide", "Regional, Northeast". Rendered from data only; the client never authors a store name. Absent field = no line.
- Rows separated by a `rule` #D3C9B2 hairline, 12pt vertical padding. No mark, no number, no chevron.
- Rows are NOT tappable and NOT add-to-cart (compose never types brands). No outbound links.
- Shared note under the last row: the server's shared note text (local trusted source counts if it meets the same rungs), UI 12pt `inkMuted`, verbatim from the server, never re-authored in Swift.
- Owner note is not on the row; it lives in Go deeper ("Why these brands").

AX1-AX2: same anatomy; product line always wraps under the name.
AX3-AX5 (calm as text grows): NAMES ONLY. Each row is the brand name in Fraunces at the scaled size; product, why and where move to "Why these brands" in Go deeper. Shared note stays visible (it is the judgment, one sentence). Tier note and do line render as today.

VoiceOver: each row is one element, read "Name, product. Why. Where." at every size, so AX users lose nothing.

## 3. The approved stamp

- "Kristy approved" is TEXT: goldText eyebrow over a gold hairline. That is the whole gold budget of the block (one gold: eyebrows and hairlines only).
- No seal on the card, no seal per brand, no "approved" stamp graphic. The seal is earned and stays where the stamp rule puts it (scan corner iff `stamp`, listening ring). A seal on every brand is ceremony and cheapens the scan stamp.
- Brand names in `ink`, never gold, never green. No green "approved" state colour on rows: green is the verdict ladder and brands are not verdicts on a scale.

## 4. gpt-image assets

None warranted. The block is type, hairlines and paper; a texture or mark would add ceremony to a surface whose argument is restraint (paper.md §0), and the existing seal is deliberately not used here. No third-party logos, packaging shots or store marks, ever. If Devon later asks for a mark, it gets its own brief and goes through gpt-image then; nothing is drawn in SVG/CSS meanwhile.

## 5. Options (today as baseline)

| | Layout | Brand visibility | Info referenceable | Verdict |
| --- | --- | --- | --- | --- |
| A. Today (baseline) | eyebrow, headline, tier note, add to cart, How to spot it, Go deeper | none | yes | does not carry the stance |
| B. Literal I2 | today + "Kristy approved" inside Go deeper above What to look for | one tap away | yes | brands hidden; not brand-first |
| C. Brand shelf up front (**Recommended**) | §1: answer, then approved brands, then How to spot it visible, depth collapsed | first screen | yes, do line stays visible, depth one tap | brand-first without losing the actionable card |
| D. Brand tiles | each brand on its own lifted tile, horizontal scroll under the headline | partial (carousel hides 2-4) | yes | rejected: tiles read as packaging/ads, carousel hides brands, breaks AX |

## 6. Anti-slop

- No stars, scores, ranks, numerals, "#1", "top pick", "best", badges or ribbons. Authored order is not a ranking and must not look like one.
- No third-party logos, product photos, store icons or brand colours.
- No price, discounts, "shop now", buy links, affiliate-looking chevrons.
- No tinted panel or gold fill behind the block; no gold text on names or body.
- No negative or comparative line about any named brand; no "avoid" list of brands.
- No first person ("we picked", "my favourites"), no em-dash asides, no exclamation marks.
- No "generated"/AI chrome; no "sponsored"-looking treatment.
- No per-row seal, check or icon; no carousel; no truncated names.
- No client-authored copy for the shared note or where line.

## 7. Verify list (builder)

Viewports: iPhone SE 3rd gen (375x667), iPhone 16 (393x852), iPhone 16 Pro Max (440x956).
Text sizes: xSmall, Large (default), xxxLarge, AX3, AX5. Plus Bold Text and Increase Contrast.
Cards: one with 3 brands, one with 5, one long name (Thousand Hills Lifetime Grazed), one with no where field, one with 0 brands (block absent, no orphan eyebrow/hairline), one `home` card (no block).
Placements: ask answer (incl. nearest caveat first), section browse, shop overlay.
Measured, not eyeballed (XCUI frames):
- SE at Large: the "Kristy approved" eyebrow and the first brand name are fully on screen without scrolling.
- 393x852 at Large: every brand row of a 5-brand card plus the shared note is on screen.
- AX3 and AX5: rows contain the name only; product/why/where present under "Why these brands" after expanding Go deeper.
- VoiceOver order: headline, tier note, Kristy approved, each brand (one element, full sentence), shared note, How to spot it.
- Gold appears only as eyebrow text and hairlines on the card; `Tools/checks/palette_mirror.sh` and `contrast.sh` pass unchanged.
- Rows have no tap target; Add to cart still uses the generic cta_item.
Screenshot every combination above and attach to the build report; READY / NOT READY, no self-certified final.
