# Fish brand verification (R1), fetched 2026-12-02

Scope: canned_fish_choosing, canned_tuna, salmon_wild_vs_farmed, smoked_salmon, white_fish (fresh/frozen). Positives only, no price.
Bar: wild-caught (line/pole/troll or clearly sustainable wild), ingredients fish plus salt/water/olive oil at most, MSC or equivalent where relevant, small/mid mission-driven owner (acquisition by a caring owner is fine; conglomerate, PE roll-up and public-company owners are out).
Method: every URL below was opened or returned by mcp__exa__web_fetch_exa / web_search_exa on 2026-12-02. "(search page text)" means the text came back in an Exa search result for that URL, not a separate fetch. Retailer pages are labelled as such. Anything not opened this run is UNVERIFIED. No per-page archive files were written.

Known gaps, stated first:
1. Safe Catch, American Tuna and Echo Falls claims come from brand pages. The only certifier page opened is the MSC fishery page for North Pacific albacore (American Tuna's tuna). No MSC page was opened for Safe Catch's pink salmon, Bela's sardines, Echo Falls' salmon or Wild Alaskan.
2. American Tuna product-page ingredient list not opened (product URL returned not found); only the brand's own "no water, vegetable broth or other fillers" statements.
3. Conservas Ortiz ownership not opened this run (its pages fetched give ingredients and line-caught method only).
4. Fresh and frozen: only one clean KEEP (Wild Alaskan salmon, certifier unconfirmed). Fewer than 3 for this sub-category.
5. USDA/NOAA/.gov not fetched; not needed.

## Anchor: Safe Catch (Devon's word; ownership checked)

| item | finding |
|---|---|
| Owner | Founder-led, private. "Wittenberg and his co-founder bought out their former shareholders ... to form Safe Catch in 2013" (https://www.foodnavigator.com/Article/2024/04/09/safe-catch-sets-its-own-heavy-metal-standards-for-packaged-seafood/, search page text). Founders Sean Wittenberg and Bryan Boches (https://safecatch.com/our-story/). PitchBook: "Privately Held (backing)", investors all "Minority": Echo Capital Group, Essential Investments, an angel, Short List Capital, Still Capital Partners (https://pitchbook.com/profiles/company/125586-19, search page text). Not a conglomerate or PE-controlled. |
| Proof | "tests every single tuna for mercury", limits 0.1 ppm (Elite, Ahi) and 0.38 ppm (albacore); AOAC Research Institute PTM #082002 cited; NAD reviewed the claims (https://safecatch.com/mercury-testing/, fetched). Sourcing policy: pink salmon "only ... caught in Marine Stewardship Council (MSC) certified fisheries"; sardines certified by Friend of the Sea; mackerel from a Fishery Improvement Project (https://safecatch.com/sustainability-policy/, search page text). |
| Ingredients (brand pages) | Elite Wild Tuna: "Skipjack Tuna (Katsuwonus pelamis)." (https://safecatch.com/buy-safe-catch-tuna/elite-wild-tuna/, search page text). Wild Pacific Pink Salmon: "Pink Salmon (Oncorhynchus gorbuscha), Sea Salt." (https://safecatch.com/buy-safe-catch-tuna/wild-pacific-pink-salmon/, search page text). Brand statement: "only wild fish and a touch of sea salt (when noted) — no oil, water, fillers, soy broth, or preservatives" (mercury-testing page). Sardines in water, "Sardines (Sardina Pilchardus), Water, Sea Salt." and mackerel in olive oil, "Mackerel (Scomber Scombrus), Olive Oil, Salt." are from retailer pages (Food Lion https://www.foodlion.com/groceries/product/safe-catch-bone-in-with-skin-wild-sardines-in-water-4-4-oz-box/411246 ; Kroger https://www.kroger.com/p/safe-catch-wild-mackerel-in-olive-oil-skinless-boneless/0085000796512), not the brand page. |
| Verdict | KEEP (anchor). Reach: "over 19,000 retail stores nationwide" (https://safecatch.com/our-story/). |

## Canned and tinned fish (canned_fish_choosing, canned_tuna)

| brand | owner (source URL) | certifier proof (URL) | ingredients (brand page) | verdict |
|---|---|---|---|---|
| Safe Catch | see Anchor | MSC for pink salmon, Friend of the Sea for sardines per own policy (sustainability-policy URL above); per-fish mercury test via AOAC PTM. | see Anchor | KEEP (anchor) |
| American Tuna (San Diego; Whole Foods nationwide, ships) | Founded 2005 "by six American Pole & Line fishing families in San Diego" (https://americantuna.com/pages/about). Parent: World Wise Foods, "a UK-based, family-owned company" (https://worldwisefoods.co.uk/who-we-are/, search page text); "World Wise Foods is American Tuna's parent company ... a privately held United Kingdom company" (court order https://thebrooksinstitute.org/sites/default/files/article/2024-01/Tuna%20Class%20Order.pdf, search page text). Joined the group in 2019 (https://sourcingtransparencyplatform.org/en/companies/american-tuna, search page text). Not conglomerate, PE or public. | MSC fishery page: "AAFA and WFOA North Pacific albacore tuna", certified since 24 Aug 2007, certificate expires 13 May 2029, gear "Hooks And Lines - Trolling lines", certifier MRAG Americas (https://fisheries.msc.org/en/fisheries/aafa-and-wfoa-north-pacific-albacore-tuna/, search page text). Brand: MSC chain of custody since 2007 (https://www.americantunainc.com/responsible-sourcing/, search page text). | Brand statement only: "We don't add any water, vegetable broth or other fillers"; "hand filleted & hand-packed ... cooked just once, in the can" (https://americantuna.com/pages/about). Product-page ingredient list not opened: UNVERIFIED line by line. | KEEP |
| BELA Brand Seafood (sardines, mackerel; Whole Foods, Sprouts, ships) | "BELA is the only 100% family- and Veteran-owned seafood brand in the U.S.", founder Joshua and his mother Florence (https://www.belabrandseafood.com/pages/our-story, search page text) | Sardines "MSC-certified" per own page (our-story URL); carton text "MSC: Certified sustainable seafood" on Sprouts retailer page (https://shop.sprouts.com/landing?postal_code=80212&product_id=30039&region_id=2869671789&retailer_id=279). MSC fishery page not opened. BELA states not all products are MSC (https://www.belabrandseafood.com/pages/faqs, search page text): read the carton. | Plain line: "Portuguese mackerel fillets in organic extra virgin olive oil ... Three clean ingredients" (https://www.belabrandseafood.com/products/mackerel-in-extra-virgin-olive-oil). Sardines in organic EVOO, "Five ingredients, never more" (https://www.belabrandseafood.com/collections/sardines) on lemon and smoke variants; plain-variant list not opened. Sprouts lists a smoked variant with "Natural Smoke Flavor" (not the plain tin). | KEEP (plain olive oil mackerel and sardines; MSC proof from carton text, not certifier) |
| Patagonia Provisions (sardines in olive oil) | Patagonia: "100% of the company's voting stock transfers to the Patagonia Purpose Trust ... 100% of the nonvoting stock ... to the Holdfast Collective" (https://www.patagonia.com/ownership/, fetched) | Certified B Corp and 1% for the Planet (https://www.patagonia.com/product/sardines-in-olive-oil/145101.html, search page text). No fishery certifier shown: "small-scale purse seines ... thriving, well-managed populations in the Bay of Biscay" is the brand's claim. | "Sardines, organic extra virgin olive oil, salt" (same page). BPA-NI stated. | KEEP (owner is mission-locked; fishery claim is brand-only, no MSC) |
| Conservas Ortiz (Spain; jar and tin; imports) | Not opened this run. Pages fetched say "for 130 years" (https://www.conservasortiz.com/en/canned/white-tuna/) and give a Spanish address; ownership not stated. | Own page: Bonito del Norte "individually line-caught"; the organic oil jar is covered by a control-body organic certificate (https://www.conservasortiz.com/producto/bonito-del-norte-en-aceite-ecologico-tarro-220g/). No fishery certifier. | "Bonito del Norte (Thunnus alalunga), aceite de oliva virgen extra ecológico y sal" (that product page, Spanish). | UNVERIFIED (ownership) |
| Natural Catch, Santo Amaro, Fishwife | Not re-fetched this run. | | | UNVERIFIED |
| Wild Planet, Vital Choice | Bolton Group and 1-800-Flowers.com per the pilot file (https://www.bolton.com/our-company/news/bolton-acquires-wild-planet-foods ; https://www.1800flowersinc.com/news-and-media/newsroom/press-releases/2021/10-27-2021-163712089, fetched 2026-12-02 in pilot-verified.md). | | | DROP (ownership) |

Canned KEEP count: 4 (Safe Catch, American Tuna, BELA, Patagonia Provisions). Safe Catch, American Tuna and BELA have a fishery certifier in the claim; Patagonia does not.

## Fresh and frozen wild salmon and white fish (salmon_wild_vs_farmed, white_fish)

| brand | owner (source URL) | certifier proof (URL) | ingredients (brand page) | verdict |
|---|---|---|---|---|
| Wild Alaskan Company (ships nationwide, frozen) | Founder Arron Kallenberg, "son of a commercial fisherman and the grandson" (https://wildalaskancompany.com/our-story, fetched); filed as a public benefit corporation (https://www.forbes.com/sites/annefield/2021/07/26/heady-pandemic-fueled-growth-then-startup-becomes-a-public-benefit-corp/, search page text); PitchBook: private, venture-backed (https://pitchbook.com/profiles/company/228722-77, search page text). Not PE or conglomerate. | No MSC claim found on its own product pages; a reviewer reports the company has not answered (https://healnourishgrow.com/wild-alaskan-company-review/, search page text). A trade-database listing says "MSC Verified" for 5 products (https://beacon.newhope.com/brand/1790260974_7fa16a9475b72f.04016210, search page text); no certifier page opened. | "Ingredients: Sockeye Salmon" (https://wildalaskancompany.com/products/penrle_sockeye-salmon-2-pack, search page text). Sourcing page names gillnet, longline, pots, trawl, seine (https://wildalaskancompany.com/pages/why/our-sourcing, fetched). | KEEP for salmon (single ingredient, Alaska); certifier UNVERIFIED. White fish: gear varies by species, cod and pollock catch method not listed per product, so no white fish recommendation. |
| Lummi Island Wild | "Lummi Island Wild operates its own reefnet fishery"; "every single item sold ... is wild-caught" (https://lummiislandwild.com/pages/the-liw-difference, fetched). Company ownership not stated. | None found. | Product page: "Reefnet wild-caught ... Skin-on, boneless" (https://lummiislandwild.com/products/reefnet-sockeye-salmon, fetched); no ingredient field. | UNVERIFIED (ownership, certifier) |
| Sitka Seafood Market | Founded 2011 by Marsh Skeele and Nic Mink; "Formerly PE-Backed" per PitchBook; investors Keiretsu Forum, Meliorate Partners, Salmon Innovation Fund (https://sitkaseafoodmarket.com/pages/company-facts ; https://pitchbook.com/profiles/company/169738-03, both search page text) | None found. | Not opened. | UNVERIFIED (current ownership, certifier) |

Fresh/frozen KEEP count: 1 (Wild Alaskan salmon, certifier open). Not enough to recommend a set; consider a criteria-only line (wild Alaska salmon, frozen at harvest, ingredient list is the fish) plus MSC label lookup.

## Smoked fish (smoked_salmon)

| brand | owner (source URL) | certifier proof (URL) | ingredients (brand page) | verdict |
|---|---|---|---|---|
| Echo Falls Seafoods (wild Alaska sockeye, Monroe and Renton WA; retail nationwide) | Spun off from Ocean Beauty Seafoods in 2024, "Ownership will remain in the hands of ... Ocean Beauty" (https://www.just-food.com/news/ocean-beauty-seafoods-spins-off-echo-falls-smoked-salmon-brand/, search page text). Ocean Beauty: "50% owned by the Bristol Bay Economic Development Corporation (BBEDC), and the other 50% owned by a group of individuals" (https://fishchoice.com/business/ocean-beauty-seafoods-llc, search page text); BBEDC is a non-profit whose mission is economic growth for 17 Bristol Bay communities (https://www.bbedc.com/, fetched). Ocean Beauty's 2020 merger with Icicle into OBI Seafoods is named in the BBEDC/Silver Bay release (https://www.silverbayseafoods.com/news/silver-bay-seafoods-and-bristol-bay-economic-development-corporation-announce-partnership-to-strengthen-alaska-seafood-industry-copy-copy, search page text); current ownership of the Echo Falls unit after that merger not confirmed. | Product page lists MSC and RFM, catch area Alaska, purse seine and gillnet (https://echofallsseafoods.com/products/echo-falls-cold-smoked-wild-alaska-sockeye-salmon-4oz, search page text). Certifier page not opened. | Cold-smoked Wild Sockeye lox style: "Smoked Sockeye Salmon, Salt." (same page). The company also sells farmed Atlantic salmon products; this KEEP covers only the wild sockeye, salt-only item. | KEEP (wild sockeye, salt only; ownership as stated, post-2020 unit ownership unconfirmed) |
| Others seen (Captain Jim's, SeaBear via Lynch Creek, Kwee-Jack, Acme, Natural Grocers private label) | Not checked for ownership. | MSC claimed on several pages; none opened at the certifier. | Their ingredient lists add sugar, brown sugar or celery powder (e.g. Captain Jim's: "Ocean caught Sockeye salmon, Alaska alder wood smoke, salt, and brown sugar", https://www.captainjimssalmon.com/, search page text), which is outside this bar. | UNVERIFIED / outside bar |

Smoked KEEP count: 1 (Echo Falls). No second salt-only wild smoked brand found with an owner checked.

## Summary for D3

| sub-category | KEEP | notes |
|---|---|---|
| canned tuna | 2 | Safe Catch (anchor, per-fish tested, founder-led), American Tuna (MSC North Pacific albacore troll/pole, family fishing founders, UK family-owned parent). |
| canned sardines, mackerel, salmon | 3 | Safe Catch (salmon, sardines in water, mackerel), BELA (olive oil, family and Veteran owned), Patagonia Provisions (sardines; no fishery certifier). |
| fresh and frozen wild salmon, white fish | 1 | Wild Alaskan salmon. Lummi Island Wild and Sitka UNVERIFIED. |
| smoked | 1 | Echo Falls sockeye, salt only. |
Dropped on ownership: Wild Planet (Bolton), Vital Choice (1-800-Flowers). Short on KEEPs: fresh/frozen and smoked; fallback is criteria-only.

## Fresh and frozen, pass 2 (fetched 2026-12-02)

Bar: wild (line/pole/troll/small-boat or clearly sustainable wild), ingredient list is the fish, small or mid owner with a mission (co-op, non-profit, family, fisher-owned), ships nationwide or sold at national retail. Positives only, no price. "(search page text)" = text returned by Exa search for that URL; "(fetched)" = page opened by Exa fetch or headless Chromium this run. Anything not opened is UNVERIFIED. Honest limits first: (1) most sellers show no per-product ingredient field, so "ingredients" below is the brand's own description of a single-species fillet or portion, not a label, unless marked; (2) the only certifier pages opened are MSC Alaska salmon, MSC Alaska Pacific cod (withdrawn units) and MSC Western Bering Sea cod/halibut (a Russian-waters fishery, not used); no MSC page was opened for Alaska halibut, sablefish or rockfish.

Certifier page used for all Alaska salmon rows: https://fisheries.msc.org/en/fisheries/alaska-salmon/ (search page text): certifier MRAG Americas, certified since 01 Oct 2000, certificate expires 10 Nov 2029, certificate MSC-F-30027; units include Chinook and coho "Hooks And Lines - Trolling lines" and sockeye/coho/chum gillnets. Certificate holder is the Alaska Fisheries Development Foundation (https://www.msc.org/en-us/media-center/news-media/news/alaska-salmon-marks-a-quarter-century-of-engagement-with-the-marine-stewardship-council, search page text). This proves the fishery is certified; it does not prove a given brand holds chain of custody.

### Wild salmon (sockeye, coho, king)

| brand | owner (source URL) | certifier | ingredients / catch (brand page) | ships | verdict |
|---|---|---|---|---|---|
| Alaska Gold Seafood (Seafood Producers Cooperative, Sitka AK and Bellingham WA) | "Based in Sitka, Alaska, we're a fishermen-owned co-op ... Small Boats. Independent Fishermen. Co-op Values." (https://alaskagoldbrand.com/, fetched); founded 1944, democratically elected fishermen board (https://perishablenews.com/seafood/fishwise-partners-with-seafood-producers-cooperative/, search page text, 2015) | Fishery: MSC Alaska salmon troll units (URL above). 2015 trade note: SPC salmon "either Green 'Best Choice' by Seafood Watch and/or MSC certified" (same Perishable News URL). Brand chain-of-custody not opened. | King: "Line-caught wild Alaskan king salmon", skin-on boneless vacuum-sealed portions, flash frozen; no ingredient field (https://alaskagoldbrand.com/products/king-salmon-portions, search page text). Frozen-at-sea coho/keta on SPC wholesale page (https://www.spcsales.com/wholesale, search page text). | Free shipping, frozen, nationwide (https://alaskagoldbrand.com/collections/wild-alaskan-salmon, search page text) | KEEP (troll king; label line unverified) |
| Alaskans Own (program of Alaska Longline Fishermen's Association, Sitka) | "a program of the Alaska Longline Fishermen's Association - a non-profit organization - and 100% of Alaskans Own's seafood profits go towards" fishery conservation and food access (https://thealaskatrust.org/alaskans-own, fetched); founded 2010 by commercial fishermen | Own FAQ: "All of our fisheries are certified sustainable by the Marine Stewardship Council"; small troll (not trawl) and longline boats (https://alaskansown.com/pages/faqs-1, search page text). Brand claim; per-species certificates not opened. | King and coho boxes, flash frozen; no ingredient field (FAQ above). | Overnight FedEx (https://alaskansown.com/products/halibut-box, search page text) | KEEP |
| Sena Sea (Cordova AK) | "family-owned and operated fishermen ... small, fisherman-owned custom processing facility in Cordova, AK (60 North Seafoods)" (https://www.senasea.com/pages/about-us, fetched); "fifth generation fishing family" (https://senasea.com/, fetched) | Home page shows "MSC Certified" badge text (https://senasea.com/, fetched); fishery proof is the MSC Alaska salmon page above, which lists gillnet sockeye and coho. | Copper River sockeye and coho, "Always wild, never farmed"; no ingredient field. | Overnight nationwide, free over a stated minimum (same about page; seattle.fish https://seattle.fish/buy-online, search page text) | KEEP |
| Wild Alaskan Company | Founder Arron Kallenberg; public benefit corporation, venture-backed, private (pass 1 sources). Bought its Bellingham processor in 2023 (https://seattle.fish/reviews/wild-alaskan-company, search page text, third party). | Own site claims "MSC Certified" on a salmon sales page (https://join.wildalaskancompany.com/buying-salmon-online, search page text); no MSC claim on product pages and the company told a reviewer it was still compiling an answer (https://healnourishgrow.com/wild-alaskan-company-review/, search page text, 2026-11-18). MSC check not completed: unresolved. | "Ingredients: Sockeye Salmon" (pass 1 URL); fish portioned and sealed "in an ice glaze" (healnourishgrow page above). | Nationwide, frozen, membership | KEEP for salmon only, certifier UNVERIFIED |
| Lummi Island Wild | Operates its own reefnet fishery, sells only wild (https://lummiislandwild.com/pages/the-liw-difference, fetched); owner not stated | None found | No ingredient field | Ships; holiday notice on page | UNVERIFIED (owner, certifier) |
| Sitka Seafood Market | Founded 2011 by Marsh Skeele and Nic Mink (https://sitkaseafoodmarket.com/pages/company-facts, fetched); current ownership not stated on the page; pass 1 PitchBook note "Formerly PE-Backed" | None found | "Blast-frozen soon after being caught" (https://sitkaseafoodmarket.com/pages/our-story, fetched) | Lower 48 | UNVERIFIED (ownership) |
| Hook Point Fisheries | Homepage: "fisherman owned business ... Wild-caught - Family-run" (https://hookpointfish.com/, search page text); nothing else opened | None | Not opened | Frozen boxes | UNVERIFIED |
| Pure Food Fish Market | 4th-generation family business, Seattle, since 1911 (https://freshseafood.com/, search page text); ships all 48 states | None found | Mixed fresh and frozen, not a frozen-fish-only line; no ingredient fields seen | Overnight | UNVERIFIED (no certifier, ingredient fields not seen) |

Salmon KEEP count: 4 (Alaska Gold, Alaskans Own, Sena Sea, Wild Alaskan salmon). Wild Alaskan is the weakest on certifier.

### White fish (halibut, sablefish, rockfish, lingcod, cod, haddock, pollock)

| brand | owner | certifier | catch (brand page) | verdict |
|---|---|---|---|---|
| Alaskans Own | ALFA non-profit (above) | Brand MSC claim (FAQ above); halibut/sablefish/rockfish certificates not opened | "benthic longline gear on family-owned fishing vessels, generally less than 60 feet"; halibut, rockfish, lingcod, sablefish sold (https://alaskansown.com/pages/seafood-species, search page text); halibut portions "individually flash frozen and vacuum sealed" (https://alaskansown.com/products/halibut-box, search page text) | KEEP (halibut, sablefish, rockfish, lingcod; certifier = brand claim) |
| Alaska Gold Seafood | Fishermen-owned co-op (above) | Not opened for halibut or sablefish | "co-op members use the traditional hook-and-line method"; halibut portions, black cod, rockfish (https://alaskagoldbrand.com/, fetched) | KEEP (hook-and-line; certifier UNVERIFIED) |
| Sena Sea | Family-owned (above) | None opened for these species | Halibut, sablefish, Pacific cod listed (https://senasea.com/, fetched; seattle.fish listing) | KEEP (small family owner; catch method per species not opened, so lean on halibut and sablefish) |
| Wild Alaskan Company | see above | None | Gear listed as gillnet, longline, pots, trawl, seine, not per product (https://wildalaskancompany.com/pages/why/our-sourcing, fetched) | Not recommended for white fish (trawl cod possible) |
| Clipper Seafoods (Seattle) | "Privately held", nine hook-and-line vessels, "In 2006, Clipper sponsored the first MSC certified cod fishery" (https://linkedin.com/company/clipper-seafoods-llc, search page text only) | MSC cod page opened is the withdrawn Alaska Pacific cod GOA entry (https://fisheries.msc.org/en/fisheries/alaska-pacific-cod-gulf-of-alaska/, search page text), not current | No own site opened | UNVERIFIED |

White fish KEEP count: 3, all Alaska halibut/sablefish/rockfish/lingcod from small longline or hook-and-line fleets. Cod, haddock and pollock: no brand cleared the bar (no hook-and-line cod brand with an opened owner and certifier; Atlantic haddock/pollock CSFs not verified). Off the Hook CSF (Nova Scotia hook-and-line groundfish, https://www.offthehookcsf.ca/, search page text) is Canadian and a regional CSF, so it is not on this list.

### Shrimp and shellfish

| brand | owner | certifier | ingredients | ships | verdict |
|---|---|---|---|---|---|
| Wood's Fisheries (Port St. Joe FL) | "five generations, our family has owned and operated Wood's Fisheries" since 1860 (https://woodsfisheries.com/, search page text) | None yet: "the fishery is now starting the process to become certified by MSC" (https://www.wulfsfishwholesale.com/portfolio-products/woods-fisheries-wild-american-shrimp, search page text). Caught with BRDs and TEDs, drag time two hours or less, frozen at sea in saltwater brine, "chem-free" (same page). | "SHRIMP"; Whole Foods page also states "Certain preservatives prohibited, including sodium bisulfite and STPP" (https://www.wholefoodsmarket.com/grocery/product/woods-fisheries-woods-fisheries-raw-peeled-deveined-white-shrimp-31-40-count-12-oz-b0fjshht75, search page text) | Whole Foods, The Fresh Market, Winn-Dixie, all locations (https://woodsfisheries.com/where-to-buy/, search page text) | KEEP (wild bags only; the company also sells farmed shrimp, check the bag says wild) |
| Sitka Seafood Market spot shrimp | see above | None found | "caught in pots by small-boat fishermen"; frozen onboard; "ice-glazed" so water is on the label side of the bag (https://sitkaseafoodmarket.com/products/spot-shrimp-box and https://sitkaseafoodmarket.com/pages/f-v-haley-marie, search page text) | Lower 48 | UNVERIFIED (ownership) |
| Alaskans Own spot prawns | ALFA non-profit | Not opened | "individually frozen at sea Spot Prawns" (https://alaskansown.com/products/taste-of-fall-alaskan-seafood-box, search page text) | FedEx overnight | HOLD, no standalone product or ingredient field seen |
| Last Island (Louisiana) | Page behind password this run (https://lastisland.co/ resolved to /password, fetched); search text said "no preservatives, phosphates, or sulfites" and wild Louisiana | None | Search text only | Ships by ground | UNVERIFIED (page not reachable) |
| Louisiana Direct Seafood, Sea Forager, SoPo Seafood | Not checked | None | Sea Forager: single boat, flash frozen at sea (https://www.seaforager.com/about-your-seafood-seaforager/sustainableshrimp, search page text); SoPo Gulf shrimp "chemical, preservative, and antibiotic-free" (https://www.soposeafood.com/products/wild-gulf-shrimp-usa, search page text) | | UNVERIFIED (owners not opened) |

Shrimp/shellfish KEEP count: 1 (Wood's). Short of 3: only a criteria line is safe for the rest (ingredient list "shrimp" only, no STPP, bisulfite or "sodium" additives, wild US-caught).

### Other candidates, reported only

| name | result |
|---|---|
| Pacific Seafood | "family-owned and operated" but "more than 40 facilities with more than 3,000 team members" (https://www.pacificseafood.com/about-us/, fetched). DROP, too large. |
| Trident Seafoods | Page returned 403 to the headless browser; not opened. DROP on size without a source; do not cite. |
| Vital Choice | Stays DROP (1-800-Flowers.com, pass 1). |
| Wild for Salmon, Aleutian Gold, Real Good Fish | Pages opened (https://wildforsalmon.com/, https://www.aleutiangold.com/, https://www.realgoodfish.com/) but showed no owner, certifier or ingredient facts in readable text. UNVERIFIED. |
| Sea Bear, Bristol Bay Reds, Dock to Dish, Cape Cod CSFs, Local Catch co-ops | Sea Bear about page 404; Bristol Bay Reds and Dock to Dish domains did not resolve; Cape Cod and Local Catch not fetched. UNVERIFIED. |
| Whole Foods and Trader Joe's wild lines | Whole Foods lists a standard: "Responsibly Farmed or sustainable wild-caught", sodium bisulfite and STPP prohibited, per Wood's product page above. Trader Joe's not opened. Report-only. |

### Summary for D3 (fresh/frozen)

| sub-category | KEEP | note |
|---|---|---|
| wild salmon | 4: Alaska Gold, Alaskans Own, Sena Sea, Wild Alaskan | Fishery-level MSC is open (Alaska salmon, troll and gillnet units); brand chain of custody is a brand claim in every case. |
| white fish | 3: Alaskans Own, Alaska Gold, Sena Sea | Halibut, sablefish, rockfish, lingcod only. No cod, haddock or pollock brand cleared. |
| shrimp, shellfish | 1: Wood's Fisheries | Criteria line for the rest. |
Categories that get no brand: cod, haddock, pollock, wild scallops and crab (not looked at beyond Sitka's list), Atlantic groundfish.

## Fish pass 3 (fetched 2026-12-02)

Method: Exa search/fetch plus cached headless Chromium (rendered pages, unsandboxed). "(rendered)" = page text read in Chromium this run; "(search page text)" = text returned by Exa search; Exa then hit its free rate limit, so later checks are rendered pages only. Anything not opened is UNVERIFIED. Positives only, no price. Ingredient lines are quoted only where the page printed them; otherwise the brand description is given and marked "line not seen".

### Ownership found this pass

| brand | owner (URL) |
|---|---|
| Raincoast Trading | Bought by St. Jean's Cannery and Smokehouse effective 2013 (https://stjeans.com/about-us/our-history/ , https://raincoasttrading.com/community/raincoast-trading-reeled-in-by-st-jeans/ , both search page text). St. Jean's: majority Nuu-chah-nulth (five Indigenous nations) from 2015, "100 per cent Nuu-chah-nulth owned" after the 2024 share purchase (https://www.nedc.info/st-jeans-65-years-of-innovation-community-and-growth/ , search page text, 2026-09-11). Brand page: founded by a multi-generation West Coast fishing family (https://www.raincoasttrading.com/pages/about-us , fetched). Mission-driven owner: KEEP. |
| Crown Prince Natural (Crown Prince, Inc.) | "American family-owned company, founded by Case Hoffman in 1948 and now led by the third generation" (https://blog.crownprince.com/2010/09/17/welcome-to-the-crown-prince-seafood-blog/ ; https://crownprincenatural.com/about-us/our-story/ , both search page text). President Dustan Hoffman (https://www.crownprince.com/home-office.htm , search page text). Not conglomerate, PE or public. |
| Alaska Gold (Seafood Producers Cooperative, Sitka) | Fishermen-owned co-op since 1944; "when there are profits, they go to the actual producers, the fishermen" (https://alaskagoldbrand.com/pages/about-us , search page text; https://www.spcsales.com/ , search page text). |
| Hook Point Fisheries | "fisherman owned business ... Wild-caught, Family-run" (https://hookpointfish.com/ , rendered); family fishes Kodiak, bought the Hook Point site in 2021 and runs it "as a family of five" (https://hookpointfish.com/pages/about , rendered). |
| Taylor Shellfish Farms | Family-owned since 1890, fifth generation, led by Bill and Paul Taylor and Jeff Pearson (https://www.taylorshellfishfarms.com/about-us , search page text). Also owns Ekone tinned oysters (link on its rendered site). |
| Hog Island Oyster Co. | Founded 1983 by John Finger and Terry Sawyer, who are still CEO and VP; shareholder-owned, over 300 employees (https://hogislandoysters.com/our-story/ , https://hogislandoysters.com/team/ , search page text). Online store moved to Goldbelly (https://hogislandoysters.com/shop/ , rendered). |
| Bangs Island Mussels | Moretti family (Matt and Gary) bought it in 2010; "Maine family owned and operated"; rope-grown, raft culture, trucked not flown (https://www.seafoodsource.com/news/premium/aquaculture/bangs-island-mussels-a-family-approach-to-revolutionizing-maine-mussel-farming ; https://legislature.maine.gov/testimony/resources/MAR20210413moretti132627481718554927.pdf , both search page text). Site: "A Regenerative Family Sea Farm" (https://www.bangsislandmussels.com/ , rendered). |
| Rappahannock Oyster Co. | Cousins Ryan and Travis Croxton, 4th generation, founded 1899, off-bottom cages, hatchery seed, sells to all 50 states (https://www.rroysters.com/our-story.html ; https://coastalvirginiamag.com/article/the-world-is-our-oyster/ , both search page text); online store and shipping policy page (https://www.rroysters.com/ , rendered). |
| Island Creek Oysters (Duxbury MA) | Founder and owner Skip Bennett, president Chris Sherman; own hatchery and farm (https://www.fisheries.noaa.gov/feature-story/tide-table-profile-island-creek-oysters , search page text). Current site sells oysters, live clams, scallops, tinned fish (https://www.islandcreekoysters.com/ , rendered). |
| Conservas Ortiz | Own history page: "five generations of the Ortiz family" since 1891 (https://www.conservasortiz.com/en/from-o-to-z/ortiz-family/ , rendered). Present-day ownership statement and US shipping not found. UNVERIFIED (ownership). |
| Natural Catch | Ingredient line on its own page: "TUNA, EXTRA VIRGIN OLIVE OIL, WATER, VEGETABLE BROTH, SEA SALT" (https://www.naturalcatch.com/ , fetched). Outside the bar. DROP. |
| Santo Amaro | Home page text claims pole-and-line tuna, no vegetable broth (https://www.santoamaro.com/ , fetched), but the page also carries injected casino-spam text, so the site looks compromised; ownership and ingredient lines not opened. UNVERIFIED. |
| Fishwife | Founded 2020 by Becca Millstein and Caroline Goldfarb; sources from MSC/ASC fisheries and FIPs; lineup includes chili and spiced items (https://eatfishwife.com/pages/our-story , fetched). Ownership not opened. UNVERIFIED, not counted. |
| Real Good Fish | Renders "Western U.S." delivery only (https://www.realgoodfish.com/pages/about-us , rendered, 404 page). Not nationwide. Not counted. |
| Aleutian Gold | "This site no longer active" (https://www.aleutiangold.com/ , rendered). |
| Wild for Salmon (Bloomsburg PA) | Rendered store lists sockeye, scallops, cod, white shrimp, "doing it the same way since 2002" (https://wildforsalmon.com/ , rendered); owner and certifier not stated. UNVERIFIED. |
| Lummi Island Wild | Reefnet method stated (https://lummiislandwild.com/pages/our-story , rendered); owner not stated. UNVERIFIED. |
| Sitka Seafood Market | Company-facts page lists a CEO, CFO and HQ in Madison WI; owner not stated (https://sitkaseafoodmarket.com/pages/company-facts , rendered). Stays UNVERIFIED. |
| Pure Food Fish Market | Run by the Amon family, 4th generation, Seattle since 1911 (https://www.purefoodfish.com/ , rendered); no certifier or ingredient fields on the page. UNVERIFIED, not counted. |
| Sea Bear, Bristol Bay Reds, Dock to Dish, Seatopia, Bluepoint, Wild Planet-like alternatives, Vital Choice, Trident | Sea Bear crab page says it partners with Keyport, "a five-generation, family operated crab fishery" (https://seabear.com/collections/crab-market , search page text); Sea Bear ownership not opened. Bristol Bay Reds, Dock to Dish and Bluepoint pages did not open this run; Seatopia rendered only a shipping banner. All UNVERIFIED. Vital Choice stays DROP (1-800-Flowers.com, pass 1). Trident stays out on size; no page cited. |

### Canned and tinned fish

| brand | what the page shows (URL) | verdict |
|---|---|---|
| Raincoast Trading | Albacore: "Ingredients: Albacore Tuna, Sea Salt." pole and line, MSC-certified fishery, no added water or oil (https://raincoasttrading.com/products/albacore-tuna-traditional/ , rendered). Pink salmon: "Ingredients: Wild Pink Salmon, Sea Salt." (https://raincoasttrading.com/products/wild-pink-salmon-traditional/ , rendered). Sockeye and sardines listed on the product index (https://raincoasttrading.com/products/ , rendered), pages not opened. Its smoked pink adds organic sugar (https://raincoasttrading.com/products/wild-pink-salmon-smoked/ , rendered): outside the bar. | KEEP tuna and salmon (plain/traditional only) |
| Crown Prince Natural | Tuna: solid white albacore in spring water, MSC, Dolphin Safe, Non-GMO Project Verified (https://crownprincenatural.com/products/tuna/ , rendered). Pink salmon from the Gulf of Alaska, "cooked in its own juice", MSC (https://crownprincenatural.com/products/salmon/ , rendered). Anchovies in pure olive oil, Friend of the Sea, wild Morocco, cured in sea salt (https://crownprincenatural.com/products/anchovies/ , rendered). Kipper snacks: Norway herring, hardwood smoked, "no salt added", MSC (https://crownprincenatural.com/products/kipper-snacks/ , rendered). Brisling sardines in spring water or olive oil, Scotland, family-owned boats (https://crownprincenatural.com/products/sardines/ , rendered). The per-product "Ingredients" panels did not render: ingredient lines not seen. | KEEP plain variants (water or olive oil); read the carton for the flavored ones |
| Alaska Gold canned salmon | "canned with a few grains of salt" for king, ivory king, sockeye, pink, coho (https://alaskagoldbrand.com/collections/canned-salmon , rendered); line-caught pink on a vintage canner (https://alaskagoldbrand.com/blogs/news/a-guide-to-our-wild-salmon-with-tasting-notes-alaska-gold-seafood , search page text). | KEEP |
| Safe Catch, American Tuna, BELA, Patagonia Provisions | Unchanged from the sections above. Patagonia's site was in maintenance this run (https://www.patagonia.com/shop/provisions/tinned-fish , rendered), so its anchovy and mackerel tins were not opened. | KEEP |
| Conservas Ortiz | See ownership table. | UNVERIFIED |

### Smoked salmon

Alaska Gold smoked king bellies list organic sugar and soy sauce (https://alaskagoldbrand.com/products/smoked-king-salmon-bellies , rendered): outside the bar. Hook Point lists Nova-style lox and smoked jars (https://hookpointfish.com/collections/all/products/nova-style-lox , rendered) but no ingredient line was readable: UNVERIFIED. Echo Falls (salt only, pass 1) is still the only clean one.

### Fresh and frozen additions

| item | brand and page | verdict |
|---|---|---|
| Wild salmon | Hook Point: wild Alaska sockeye and coho, set-net, bled and iced (https://hookpointfish.com/pages/about , rendered) | KEEP (adds to Alaska Gold, Alaskans Own, Sena Sea, Wild Alaskan) |
| Halibut, sablefish, rockfish, cod | Hook Point lists Pacific cod "harvested by small-boat fishermen and frozen at peak freshness", halibut, sablefish, rockfish (https://hookpointfish.com/collections/all/products/wild-pacific-cod , rendered); gear for cod not stated. | KEEP for halibut and sablefish; cod KEEP with gear unstated |
| Scallops | Alaska Gold Alaska weathervane scallops, wild, frozen at sea, "No preservatives added (dry-packed)", from a scallop co-op's boats (https://alaskagoldbrand.com/products/alaska-weathervane-scallops-alaska-gold-seafood , rendered). Luke's Lobster Maine dayboat dry scallops are described on its page (https://lukeslobster.com/pages/about-maine-dayboat-scallops , search page text) but ownership not checked. | KEEP Alaska Gold; Luke's UNVERIFIED |
| Spot prawns, crab | Alaska Gold spot prawns "frozen at sea within minutes" (https://alaskagoldbrand.com/products/wild-alaskan-spot-prawns , rendered; no preservative statement seen); Dungeness halves from one co-op family, pots, blast-frozen on the boat (https://alaskagoldbrand.com/products/dungeness-crab-clusters , rendered). | KEEP |
| Crab alternatives | Premier Catch (women-owned, wild, ships lower 48; no gear or certifier given) (https://www.premiercatch.com/ , search page text); Icy Strait Seafoods (MSC and RFM crab; ownership not opened) (https://www.icystraitseafoods.com/our-products/dungeness-crab/ , search page text). | UNVERIFIED |
| Shrimp | Wood's Fisheries (pass 2). | KEEP |

### Oysters, clams, mussels (farmed bivalves)

Taylor Shellfish, Hog Island, Bangs Island Mussels, Rappahannock Oyster Co., Island Creek: all farm-raised filter feeders with the owners above. Shipping evidence: Taylor ships next day to all states (https://www.nationalfisherman.com/national-international/buy-local-fish , search page text, 2020, self-submitted listing); Hog Island offers shipping through its online store (https://www.fisheries.noaa.gov/feature-story/tide-table-profiles-hog-island-oyster-co , search page text); Bangs Island reaches 46 states through distributors (Maine testimony PDF above); Rappahannock ships to all 50 states (Coastal Virginia article above). No third-party certifier page opened for any; method claims (rope, off-bottom, hatchery seed) are the brands' own. Verdict: KEEP all five.

### Roe

| brand | page | verdict |
|---|---|---|
| Hook Point | Wild Alaska salmon roe, 1.75 oz jar, "high-quality roe, harvested from wild salmon" (https://hookpointfish.com/collections/all/products/salmon-roe , rendered); ingredient line not seen | KEEP (check the jar for salt-only) |
| Alaska Fresh Seafood (Milwaukee and Cordova owners Adra and Juro, small-boat Prince William Sound sockeye, processed at Copper River Seafoods) | "no preservatives or additives" on its caviar collection (https://alaskafreshseafood.com/collections/caviar and https://alaskafreshseafood.com/products/wild-sockeye-salmon-ikura-red-caviar , both search page text); ownership is the two named owners | KEEP (line not seen) |
| Seagull Seafoods (Bradenton FL) | "Family-Owned", chum roe sourced from Silver Bay Seafoods, "salt-cured" (https://seagullseafoods.com/ , search page text) | KEEP (line not seen) |
| Vital Choice | "Pacific sockeye salmon eggs, water, salt" but owner is 1-800-Flowers (pass 1) | DROP |

### Kids and fish sticks

No fish-stick brand with a one-fish ingredient list was opened or found with an owner. Every breaded line seen in search results adds breading, and the family-owned mentions come from search summaries, not fetched pages. Result: none. Fallback is plain portions (Hook Point Pacific cod, Alaska Gold, Alaskans Own white fish, Sena Sea) that a shopper bakes or breads at home.

### Tuna steaks

None cleared. Sitka lists albacore but ownership is unopened.

### Summary for D3 (pass 3 totals, all passes)

| sub-category | KEEP | brands | short? |
|---|---|---|---|
| canned tuna | 4 | Safe Catch, American Tuna, Raincoast Trading, Crown Prince Natural | no |
| canned salmon | 4 | Safe Catch, Alaska Gold, Raincoast Trading, Crown Prince Natural | no |
| sardines | 4 | Safe Catch, BELA, Patagonia Provisions, Crown Prince Natural | no |
| mackerel | 2 | Safe Catch, BELA | yes (Patagonia mackerel unopened) |
| anchovies and herring | 1 | Crown Prince Natural (anchovies, kippers) | yes (Ortiz ownership unopened) |
| smoked salmon | 1 | Echo Falls | yes |
| wild salmon fresh/frozen | 5 | Alaska Gold, Alaskans Own, Sena Sea, Hook Point, Wild Alaskan | no |
| white fish | 4 | Alaskans Own, Alaska Gold, Sena Sea, Hook Point (halibut, sablefish, rockfish, lingcod, Pacific cod) | haddock and pollock: none |
| tuna steaks | 0 | none | yes |
| shrimp | 2 | Wood's Fisheries, Alaska Gold spot prawns | yes |
| scallops | 1 | Alaska Gold | yes |
| crab | 1 | Alaska Gold | yes |
| oysters, clams, mussels | 5 | Taylor, Hog Island, Bangs Island, Rappahannock, Island Creek | no |
| roe | 3 | Hook Point, Alaska Fresh Seafood, Seagull Seafoods (ingredient lines unseen) | no, check label |
| kids fish sticks | 0 | none | yes |
| anchovies for seasoning | same as anchovies | Crown Prince Natural | yes |

Not counted: Natural Catch (broth), Santo Amaro, Fishwife, Ortiz, Wild for Salmon, Lummi Island Wild, Sitka, Pure Food Fish, Sea Bear, Luke's Lobster, Premier Catch (all UNVERIFIED), Wild Planet and Vital Choice (DROP, ownership).
