-- Vetted brands: FREE authored examples on counter cards.
--
-- NOT YET APPLIED. Apply this BEFORE the server code that selects this column deploys:
-- CARD_COLUMNS in server/lib/counterCards.js names it, and a select naming a missing
-- column fails.
--
-- vetted_brands: jsonb array of {name, why, source, owner}. The empty default fills
-- existing rows; projectEntry always sends an array. This field is FREE.
alter table counter_cards add column if not exists vetted_brands jsonb not null default '[]'::jsonb;
