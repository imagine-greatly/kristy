# Kristy completeness + holistic research pass (stopped 2026-10-22 by Devon)

## State
- Corpus MIGRATED 2026-10-22 (182 live rows) after sweep J1-J9 + salt (045a927). Suite 3300/0. Code NOT pushed to main (web only redirects).
- Research pass STARTED, then stopped. 7 Sonnet agents were killed mid-run (produce, meat-eggs, seafood-deli, dairy, label-terms, pantry-a, pantry-b). Brief: scratchpad completeness-brief.md (session d5f163aa), recreate from below.
- Partial output: archive/completeness/<group>/ (UNVETTED: includes Cornucopia/AGA/certifier items and possibly gov items that Devon rejects; do not cite any without checking) and docs/research/completeness/produce.md (may exist, draft). No <group>.md reports for the others.
- Agents hit Firecrawl 429s when run 7 in parallel. Devon: next session uses SCRAPLING (mcp__scrapling__*) as the scraper; run groups fewer at a time.

## The pass (Devon's words, 2026-10-22)
Completeness + holistic research on ALL cards: does each card cover every decision a shopper faces and give something executable; what to pick and why. NOT reinventing: read each card's existing decision/why/cart_pick first; dialed + holistically sourced = COMPLETE. Sources: holistic, natural, niche health only (farmers, ranchers, traditional/craft, WAPF-type, health-first writers). NO government, NO mainstream, NO "third-party testing required"/certifier verdict framing, NO USDA/FDA/extension; gov only for raw label meaning. Goal = healthiest version: unsprayed hydroponic or greenhouse lettuce IS a recommended pick. Milk is DIALED (raw first; else 100% grass-fed low-temp pasteurized): do not re-derive.
Also: 8 KB lines still match mainstream-reassurance phrases ("safe levels", "buy conventional", "considered safe", "FDA says") and are LIVE; grep and rewrite claim-locked, then re-migrate.
Findings only from research agents; a separate forge writes card copy; commit, migrate, state both.

## Next step
Start with produce using scrapling; read docs/research/completeness/produce.md draft if present, discard non-holistic sources.
