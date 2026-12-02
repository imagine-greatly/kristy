# Pork, bacon, sausage, ham, hot dogs, deli, salami, lamb, bison, turkey, duck, organs: brand verification (R3), fetched 2026-12-02

Positives only, no price. Rungs come from `server/kristy_perimeter_kb.json` (read only): pork_cuts_and_enhanced ("Pork from pigs on pasture, never crated"), bacon ("pigs kept on pasture, smoked over real wood"; pick: no liquid smoke, no MSG), pick_sausage ("pastured pigs, with a welfare logo like Animal Welfare Approved"), ham ("dry-cured with pork, salt and time"; no "Water Added"), hot_dogs ("100% grass-fed beef, short ingredient list"), deli_meat_uncured ("whole roasted meat, nothing added"), cured_pork, lamb_goat ("grass to the end"), bison ("100% grass-fed and grass-finished, bison the only ingredient"), turkey_whole / ground_turkey (pasture or USDA Organic, outdoors), poultry_duck (pasture-raised, soy-free), organ_meats ("100% grass-fed or pasture-raised").

## Run limits, stated first
1. This run was cut short: mcp__exa__web_fetch_exa / web_search_exa hit Exa's free rate limit midway, WebFetch returned HTTP 429 on several pages, and curl hit a bot wall (grasslandbeef.com, forceofnature.com, hickorynutgap.com). Everything marked UNVERIFIED below was not opened, or only seen as a search summary.
2. Sources opened this run (2026-12-02) are exa fetch/search page text unless marked "WebSearch summary" (search-engine summary, not a page read; not citable as proof).
3. Verdict key: KEEP = ownership checked and certifier proof from the certifier's own directory/page (or the archived Certified Humane directory `certifiedhumane-whos-certified.md`, fetched earlier today, or the CCOF certifier directory). KEEP-B = ownership fine, but certifier proof is the brand's own page only (certifier page not opened). UNVERIFIED = a required fact is missing. DROP = fails the owner screen. NOT-FIT = ownership fine, but a card rung is not met by anything read.
4. Not opened at all: USDA Organic Integrity Database, GAP and AGW directories (GAP search surfaced only Whole Foods blog posts, which give Thompson Farms as both "Step 4" and "Step 5+": certifier record not seen), Savory EOV directory.
5. Certified Humane archive: White Oak Pastures is NOT in it (noted in pilot-verified.md too); Hickory Nut Gap, Koch's Turkey Farm, Pitman Family Farms, Anderson Sheep Company, Pederson's Natural Farms, Singing Pastures, Creminelli, Rocky Mountain Natural Meats (Force of Nature bison) are.
6. Bone broth: covered in `pantry-granola.md` (Bonafide KEEP flagged, Reber Rock regional); nothing added here.

## Per-brand records

### Hickory Nut Gap (Fairview NC) KEEP (pork, bacon, sausage, salami)
- Owner: Jamie and Amy Ager, family farm, partner family farms (already recorded in `beef-more.md`; not re-fetched).
- Certifier: Certified Humane directory row "Hickory Nut Gap Meats, LLC": Bratwurst Links, Breakfast Sausage, Chorizo, "Classico Uncured Salami with Pink Peppercorns", "Hickory Smoked Uncured Bacon" (archive `certifiedhumane-whos-certified.md`; https://certifiedhumane.org/whos-certified/).
- Product text: bacon ingredients "Pasture Raised Pork, Water, Sea Salt, Contains 2% or less of Maple Syrup, Turbinado Sugar, Celery Powder" (Instacart listing, https://www.instacart.com/products/22812122-hickory-nut-gap-farm-meats-bacon-each; the brand page https://hickorynutgap.com/products/pasture-raised-uncured-pork-bacon says "NO ANTIBIOTICS, NO ADDED HORMONES, ALWAYS ON PASTURE" but shows no ingredient line). Contains sugar and celery powder (celery curing). Sausage and salami ingredient lists not opened.
- Ships: Sprouts nationwide per `beef-more.md`; pork shipping terms not read.

### White Oak Pastures (Bluffton GA) KEEP-B (pork, bacon, lamb, organs, turkey, duck)
- Owner: "six generation, 158-year-old family farm" (https://whiteoakpastures.com/); on-farm abattoirs (https://www.whiteoakpastures.com/pages/about-us).
- Certifier: own page only: hogs "Certified Non-GMO, Certified Humane, and Certified EOV by the Savory Institute"; sheep and goats "Certified Grassfed by the American Grassfed Association, Certified Humane"; turkeys "Certified Humane"; ducks "Certified Non-GMO and Certified EOV" (https://www.whiteoakpastures.com/pages/our-certifications). Not in the Certified Humane archive; not in the AGA render (`aga-producer-directory-rendered.txt`, completeness unknown).
- Bacon ingredients: "White Oak Pastures Pasture Raised Pork, Kosher Salt, Red Pepper Flakes, Black Pepper, Celery Powder, Cherry Powder"; sugar-free; cured by a neighbouring facility (https://whiteoakpastures.com/products/pastured-pork-bacon-sugar-free-naturally-cured; FAQ https://whiteoakpastures.com/pages/faqs).
- Lamb page: "Our lambs are Certified Grassfed by the American Grassfed Association ... raised without the use of antibiotics, steroids, and added growth hormones"; lamb liver, heart, kidneys listed (https://whiteoakpastures.sbs/collections/grassfed-lamb, mirror domain of the shop; treat as brand page). Ships nationwide (FAQ above).

### Thompson Farms (Dixie GA) KEEP-B (pork, bacon, ham), regional shipping
- Owner: "family owned and operated", Raymond and Andrew Thompson, Donna Storey (https://thompsonfarms.com/pages/about-us).
- Certifier: own page "GAP Step 4 Animal Welfare Certified", Certified NonGMO (https://thompsonfarms.com/collections/thompson-farms-pork). Whole Foods page calls it "G.A.P. Animal Welfare Certified to Step 4" (https://www.wholefoodsmarket.com/quality-standards/meat-standards). GAP's own record not opened; WebSearch summary showed Step 5+ on other Whole Foods posts.
- Bacon: "hand rubbing pork belly with a simple mixture of salt and sugar ... smoked ... peach wood ... NO NITRITES"; a "Sugar Free Bacon" is also listed (https://thompsonfarms.com/products/smoked-bacon). Full ingredient lines not shown.
- Ships to 12 states only (GA FL AL MS LA SC NC TN KY VA OH PA) plus Whole Foods South: fails "nationwide" unless Devon accepts regional.

### Seven Sons Farms (Roanoke IN) UNVERIFIED (certifier)
- Owner: "seven brothers. Four generations ... a family farm" (https://sevensons.net/). Ships everywhere in the continental US.
- Bacon (sugar free): "Pastured pork prepared with up to 20% water solution containing 2% or less of: celery juice powder, sea salt." Hogs "supplement their natural diet with non-GMO feed" (https://sevensons.net/store/product/12oz-pork-bacon-sugar-free, https://sevensons.net/store/pastured-pork/bacon). No certifier named on any page read. Breakfast sausage and sausage lines are listed "sugar free"; ingredients not read.

### Pederson's Natural Farms (Hamilton TX) NOT-FIT (pasture rung)
- Owner: independently owned, president Cody Lane (https://exa.ai/library/organization/d7fxwytzc4d, LinkedIn quotes; https://www.meatpoultry.com/articles/19163-cowboy-up). Certified Humane directory lists the bacon line. Pages read claim no pasture ("room to roam", Duroc, vegetarian fed). Fits "no sugar added" bacon, not the bacon card's pasture rung.

### Singing Pastures (Maine) NOT-FIT as a card brand
- Pork sticks, not fresh pork or bacon; pork sourced from partner farms, "certified humane and sourced from North America" (https://singingpastures.com/pages/faqs). Ingredients include turbinado sugar and cultured celery powder. Listed in the Certified Humane directory. Ownership: 9th-generation family farm per https://gather.tracegains.com/market/supplier/91a07716-3f32-4dc8-8ddc-f1911992d628. No card for snack sticks.

### Hot dogs
- US Wellness Meats (Canton MO) KEEP-B: "Our grass-fed beef hot dogs are made without nitrates, nitrites or celery powder, and contain no MSG or gluten"; 100% grass-fed, grass-finished (https://grasslandbeef.com/collections/franks, WebFetch summary, no full ingredient list). Owner: "owned and operated by family farms", John Wood owner and managing partner (https://discover.grasslandbeef.com/blog/healing-with-grass-fed-organ-meats-a-nutrient-dense-solution-for-keto-practitioners/; https://www.foodbusinessreview.com/u-s-wellness-meats). No certifier named.
- Thousand Hills Lifetime Grazed: beef KEEP in `pilot-verified.md`; hot dog ingredients not opened, so UNVERIFIED for this card.
- Teton Waters Ranch: DROP. Merged into Grass Fed Foods, LLC, "supported by private equity firms Sunrise Strategic Partners and Armonia" (https://meatingplace.com/grass-fed-beef-companies-to-merge/, https://www.einpresswire.com/article/601850755/sunrise-strategic-partners-announces-the-combination-of-teton-waters-ranch-and-sunfed-ranch).
- Niman Ranch: DROP. "acquired by Perdue in 2015" (https://www.nosh.com/news/2022/teton-waters-sunfed-combine-to-form-grass-fed-beef-giant/).
- Applegate: ownership not fetched this run, UNVERIFIED (flagged on the owner screen; do not use until checked).

### Deli turkey and chicken slices
- Diestel Family Ranch (Sonora CA) KEEP-B: "a real family farm run by a real family of farmers since 1949" (https://diestelturkey.com/pages/faqs); deli "Free from nitrates, nitrites ... phosphates, and MSG", whole muscle; GAP Step 3 and Non-GMO per https://www.nosh.com/brands/diestel-turkey/diestels-deli-meats (secondary). Organic Oven Roasted ingredients: "Organic turkey breast, sea salt, sodium carbonate, and natural flavoring" (Good Eggs retailer page https://www.goodeggs.com/diestelturkey/organic-oven-roasted-turkey/564a739ec663e403003ac068; includes two additives, so the card's "nothing added" is only met by the "Fresh Roasted (No Salt)" line, whose ingredients were not read). USDA Organic and a certifier record not opened.
- Mary's (Pitman Family Farms): organic sliced turkey lunch meat is on https://pittmanfamilyfarms.com/Products.htm; slice ingredients not read. UNVERIFIED for deli.
- Koch's Turkey Farm: deli oven roasted, hickory smoked, honey maple listed (https://kochsturkey.com/products.html); ingredients not read. UNVERIFIED for deli.
- Short: 1 KEEP-B; 3 needed.

### Salami, ham, cured
- Hickory Nut Gap "Classico Uncured Salami with Pink Peppercorns": see above (Certified Humane directory); ingredients not read.
- Creminelli (Utah): Certified Humane directory lists salamis. Varzi ingredients "Pork, sea salt, natural flavors (celery powder), sugars, organic spices, organic garlic, starter cultures" (https://creminelli.com/products/varzi/). "partnered with Chris and Jared" in 2006 (https://creminelli.com/about/); current owner not found: UNVERIFIED (owner).
- La Quercia (Norwalk IA): prosciutto "Berkshire Pork, Sea Salt" (Hy-Vee, https://www.hy-vee.com/aisles-online/p/2704458/la-quercia-prosciutto-americano); "GAP Step 3 & Non-GMO Project Verified" (distributor GFI, https://www.gfifoods.com/116901-la-quercia-prosciutto-americanosliced-non-gmo). Founders Herb and Kathy Eckhouse (https://laquercia.us/about/); current ownership not confirmed and Step 3 is below the Step 4 bar: UNVERIFIED.
- Ham (card: dry-cured, no "Water Added"): nothing clears this run. Thompson Farms lists a fully cooked smoked ham, ingredients not read.

### Lamb
- Anderson Ranches (Brownsville OR) KEEP: five-generation family, vertically integrated (https://www.oregon-lamb.com/); "Certified Humane" and "never fed grain or byproducts" (https://certifiedhumane.org/anderson-ranches/; https://www.oregon-lamb.com/about-oregon-lamb); directory row "Anderson Sheep Company" in the archive. Ground lamb retail listing: "grass-fed, pastured lambs ... without antibiotics or hormones" (Good Eggs). Shipping terms not read, ships via retailers.
- White Oak Pastures: KEEP-B (above).
- Flying B Bar Ranch (Strasburg CO): AGA directory row exists (listed as Beef, "Online, On Farm"), lamb AGA claim only from prior scratch research: UNVERIFIED for lamb.
- US Wellness lamb: no certifier read.
- Short: 1 KEEP, 1 KEEP-B.

### Bison
- Wild Idea Buffalo (Hermosa/Rapid City SD) KEEP: family (Dan and Jill O'Brien, Jilian and Colton Jones) (https://wildideabuffalo.com/pages/meet-our-founders); CCOF directory for Cheyenne River Buffalo Ranch LLC lists "ROC Animal Welfare, ROC Soil, ROC Social Welfare, USDA NOP: Certified, September 14, 2023" (https://ccof.org/directory-member/cheyenne-river-buffalo-ranch-llc/); certifications page (https://wildideabuffalo.com/pages/certifications): ROC Silver, USDA Organic, Audubon Bird Friendly; home page adds Certified Grassfed and Animal Welfare Approved (AGW directory not opened). Nationwide shipping, free over $250 (FAQ page title seen in search, not read).
- Force of Nature (anchor, Devon's word): Certified Humane archive row under Rocky Mountain Natural Meats LLC, "100% Grass-Fed Bison Ancestral Blend". Owner: private, VC minority backers per `pilot-verified.md`. Page: "many family owned ranches across the US", grass-fed and grass-finished, no hormones or antibiotics, no certifier named on the bison page (https://forceofnature.com/pages/bison, WebFetch summary).
- Northstar Bison (WI): "100% Grass Fed & Finished, Field Harvested", sells pork, beef, elk too (https://www.northstarbison.com/); owner names and certifier not found: UNVERIFIED.
- Lead not opened: Bitterroot Bison Farm (MT), "accepted into Certified Humane" (WebSearch summary, perishablenews.com). 
- Short: 2 KEEP; third needs one more fetch.

### Turkey, whole and ground
- Koch's Turkey Farm (Tamaqua PA) KEEP: "one of very few family owned turkey farms", "100% Certified Humane", GAP approved, USDA Organic line (https://www.kochsturkey.com/, https://www.kochsturkey.com/ourstory.html); Certified Humane archive row lists whole, ground turkey, parts and offal. Barn-raised (vegetarian corn and soy feed); fits the card via its organic line only, not a pasture claim.
- Mary's Turkeys, Pitman Family Farms (Sanger CA) KEEP: family owned since 1954, David Pitman (http://www.marys.pro/, https://marysturkeys.com/about-marys-turkey/); Certified Humane archive row "Pitman Family Farms". Ground turkey ingredients: "Turkey, Rosemary Extract" and "Organic Turkey, Organic Rosemary Extract" (https://pittmanfamilyfarms.com/Products.htm). Free-range; pasture not claimed.
- White Oak Pastures turkey: KEEP-B (Certified Humane, own page).
- Diestel pasture-raised line: KEEP-B (family; GAP Step 3 unconfirmed at certifier).

### Duck
- White Oak Pastures: KEEP-B (ducks "Certified Non-GMO and Certified EOV"; duck page and feed not opened, 429).
- US Wellness Meats whole duck: "pasture raised ... on sustainable family farms" only from a WebSearch summary (https://grasslandbeef.com/duck); UNVERIFIED.
- D'Artagnan: Certified Humane duck, barn-raised (WebSearch summary); ownership not checked: NOT-FIT (pasture).
- Heritage Foods / Good Shepherd Poultry Ranch Network: search summary only. UNVERIFIED.
- Short: 1 KEEP-B; no clean pasture + soy-free duck confirmed.

### Liver and organ meats
- US Wellness Meats KEEP-B: organs, ground organ blend (75% lean beef with heart, kidney, liver), liverwurst and braunschweiger; farmer-owned (links above). No certifier named.
- White Oak Pastures KEEP-B: lamb liver, heart, kidneys (lamb page above); beef AGA claim on own page.
- Greener Pastures Chicken: KEEP in `pilot-verified.md` (Certified Humane row "Chicken Parts and Offal"; Real Organic Project), chicken liver and offal.
- Koch's lists "Turkey Parts & Offal" in its Certified Humane row.
- Force of Nature bison page lists no organ products.

## Counts against the 3-5 KEEP target (KEEP + KEEP-B)
| sub-category | KEEP / KEEP-B | status |
|---|---|---|
| pork | Hickory Nut Gap; White Oak; Thompson (regional) | 3, one regional |
| bacon | Hickory Nut Gap (contains sugar); White Oak (sugar-free); Thompson (regional) | 3 |
| sausage | Hickory Nut Gap; White Oak (ingredients unread) | 2, short |
| ham | none | gap |
| hot dogs | US Wellness; Thousand Hills (hot dog list unread) | 1 to 2, short |
| deli turkey/chicken | Diestel | 1, short |
| salami, cured | Hickory Nut Gap | 1, short |
| lamb | Anderson Ranches; White Oak | 2, short |
| bison | Wild Idea; Force of Nature | 2, short |
| turkey whole | Koch's; Mary's; White Oak; Diestel | 4 |
| ground turkey | Mary's; Koch's | 2 |
| duck | White Oak | 1, short |
| liver/organs | US Wellness; White Oak; Greener Pastures (chicken) | 3 |
| broth | see pantry-granola.md | covered there |

Next fetches to close gaps (after the rate limit clears): GAP and AGW directories for Thompson, Wild Idea, Flying B, Autumn's Harvest Farm; Creminelli and La Quercia ownership; Mary's and Koch's deli ingredient lists; Thousand Hills and Hickory Nut Gap hot dog/sausage/salami ingredients; Bitterroot Bison; a second pasture duck; a dry-cured ham brand.
