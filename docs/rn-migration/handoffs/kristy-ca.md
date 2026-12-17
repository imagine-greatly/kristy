# Kristy card alignment — handoff 2026-10-16 (CA-7 LIVE, 3caf12b)

Plan: kristy/docs/CARD-ALIGNMENT-PLAN.md. Specs: kristy/.pipeline/specs/ca-*.md. CA-6 migrated (1c8ebd4).

## Done
- CA-7 "If you can't get it" ladder, 15 eggs_dairy cards: critic SHIP r2/2 (astra). Held pushed (read back via ls-remote).
  npm test 2646/2646 main 2026-10-16; ca-7 5/5; probe 0 wrong; dry-run 181 cards. Milk decision:
  "Raw grass-fed whole milk, from a farm or a store shelf." instead "If you can't get raw: low-temp pasteurized, organic, 100% grass-fed whole milk."


- CA-7 migrated 2026-10-16: live 182 (181+1), 15 cards read back byte-equal; main + held at 3caf12b (ls-remote + remote file read).

## Ship notes
- Older acceptance tests (ca-4a/4b/ic7b) read pre-CA-7 decision/instead via test/acceptance/ca7Superseded.js.
- Old stash `dv red ca-4a-20261015211059` still in git stash list.
- Next batch (A2+: other sections) not specced.

## 2026-10-16 — kristy-ios list-home-2 + TestFlight build 7
- list-home-2 (Devon's 2026-10-16 asks: seal larger top-left no olives, obvious mic, uncarded-food section fallback + "Ask for a card on this", shop `beyond` line, `instead` always visible) built (codex astra high), critic SHIP r1/2 (0/0), commit c2c080e on kristy-ios main, pushed, remote file read back.
- Build 7 bumped in Config/Base.xcconfig; testflight.sh: ARCHIVE + EXPORT SUCCEEDED, "Upload succeeded" 2026-10-16 19:50; ASC processing not checked.
- Ship notes: field prompt truncates "Add or speak to the l…" beside camera icon; section fallback + shop beyond line not seen rendered (homedraft covers logic).
- Card alignment M2+ sections not yet specced.
