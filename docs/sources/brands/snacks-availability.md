# Snack and shelf brands, availability-filtered, researched 2026-12-04

Scope: positives only, no price. Rungs come from the cards in `server/kristy_perimeter_kb.json` (read only): potato_chips, tortilla_chips, breakfast_cereal, snack_bars, crackers, popcorn, trail_mix, nut_butter_ingredients, jerky, dried_fruit, dark_chocolate. Target: at least 5 brands per category that pass the bar and are consistently stocked at Whole Foods, Sprouts, Trader Joe's, Natural Grocers, Target/Kroger/Safeway.

Method: five parallel research passes (two categories each) fetched pages on 2026-12-04 with WebFetch, WebSearch and mcp__exa__web_search_exa / web_fetch_exa. Whole Foods, Kroger, Safeway and many brand pages returned 403/429 to direct fetch, so several stockist and panel facts were read from Exa search-result page text, not a direct fetch; those rows say so. Playwright was not available (Chrome not installed). The admin did not re-open every URL: the critic should re-open citations. Anything not fetched is marked UNVERIFIED and excluded from KEEP. Status words: KEEP = verified panel, owner and a stockist; CONDITIONAL = one named item missing or a judgment call for Devon.

## Known gaps, stated first

1. Target of 5 is met in only two categories (granola and cereal, nut butters), and both carry caveats. Every other category is short; counts are in the table below.
2. Trader Joe's was never confirmed for any brand (no TJ's page surfaced). Natural Grocers confirmed only for Eden, Gopal's (nuts). Sprouts or Whole Foods confirmed for most others.
3. No brand-published lead/cadmium testing was found for any dark chocolate brand.
4. Puffs were not researched (no candidate verified); popcorn has no fully verified brand.
5. Ownership by private equity is a recurring drop reason; several "family" claims rest on the brand's own about page only.
6. Retailer private labels (365 by Whole Foods, Sprouts brand, Natural Grocers Brand, Trader Joe's) were not assessed as brands.
7. Nature's Path Puffs stockist, Ayoba full current panel, Thunderbird owner, Bearded Brothers owner, Taza owner/stockist, Go Raw (PE, panel clean), Wasa owner, Foods Alive chain stockist remain UNVERIFIED.

## Counts vs target 5

| category | KEEP | CONDITIONAL | shortfall |
|---|---|---|---|
| potato / tortilla / veggie chips | 4 (Jackson's, Barnana, Reelie, Que Pasa) | 2 (Zack's Mighty, Natural Grocers Brand) | 1 |
| popcorn and puffs | 0 | 3 (Newman's Own, Jolly Time, Bob's Red Mill) | 5 (puffs unresearched) |
| granola and cereal | 5 (One Degree, Seven Sundays, Food For Life, Nature's Path, Bob's Red Mill; the last not organic) | 0 | 0 |
| snack and protein bars | 0 | 3 (Chomps, Thunderbird, That's it.) | 5 |
| crackers | 3 (Flackers, Mary's Gone Crackers, Finn Crisp) | 0 | 2 |
| nut butters | 5 (CB's, Once Again, Artisana, Georgia Grinders, Crazy Richard's; two not organic) | 0 | 0 |
| nuts, seeds, trail mix | 2 brands (Eden, Gopal's) | 0 | 3 |
| jerky and meat sticks | 2 (StarWalker, The New Primal) | 2 (Ayoba, Chomps) | 3 |
| dried fruit | 0 | 3 (Sol Simple, Solely, Natierra) + Eden apricots partial | 5 |
| dark chocolate | 2 (Equal Exchange, Pascha) | 1 pending (Taza) | 3 |

## 1. Potato / tortilla / veggie chips (rung: no seed oils, whole-food list)

| brand | product | owner (source) | stores confirmed | organic / non-GMO proof | ingredient panel verbatim | source URL |
|---|---|---|---|---|---|---|
| Jackson's | Sea Salt Sweet Potato Chips, avocado oil, 5 oz | Founders Megan and Scott Reamer, "Still A Family Business", no parent named (https://snackjacksons.com/pages/meet-our-founders) | Sprouts product page; brand locator names Whole Foods, Sprouts, Kroger, Albertsons, Publix (https://snackjacksons.com/pages/store-locator) | "non-GMO sweet potatoes" (Sprouts page); not organic | "Sweet Potatoes, Avocado Oil, Sea Salt." | https://shop.sprouts.com/landing?postal_code=30519&product_id=25898128&region_id=42548782848&retailer_id=279 |
| Barnana | Organic Himalayan Pink Sea Salt Plantain Chips, 5 oz | Privately held, venture-backed; founders Caue Suplicy and Nik Ingersoll (https://barnana.com/pages/about-us); investor list from a search snippet only | Sprouts product page | USDA Organic, QAI; Certified B Corp (Sprouts page) | "Organic Plantains, Organic Coconut Oil, Himalayan Pink Salt" | https://shop.sprouts.com/landing?product_id=18385763&retailer_id=279&postal_code=75202 |
| Reelie (formerly Artisan Tropic) | Cassava Strips, Sea Salt, 4.5 oz | "family business", no parent named (https://www.reelie.com/pages/about-us); ownership rests on that wording only | Sprouts product page | Non-GMO Verified, Certified Seed Oil Free (Sprouts page); not organic | "Cassava (Yuca), RSPO Sustainable Palm Fruit Oil, Sea Salt" (palm fruit oil is not a seed oil but is off the card's oil list: Devon decides) | https://shop.sprouts.com/landing?postal_code=74361&product_id=3158698&retailer_id=279 |
| Que Pasa (Nature's Path) | Organic Avocado Oil White Tortilla Chips, 7.5 oz | Nature's Path, family-run, founders Arran and Ratana Stephens (https://naturespath.com/pages/our-family) | Target product page only | Organic and Non-GMO Project Verified (Target page) | "volcanic stone ground corn*, avocado oil*, sea salt, trace of lime. *organic." | https://www.target.com/p/que-pasa-organic-avocado-oil-white-tortilla-chips-7-5oz/-/A-95001159 |

CONDITIONAL: Zack's Mighty organic avocado-oil tortilla chips (brand claims avocado oil, organic corn, Non-GMO; no full panel, no named retailer, owner not stated; one other SKU reportedly uses sunflower oil) https://zacksmighty.com/products/sea-salt-tortilla-chips ; Natural Grocers Brand Organic Restaurant-Style Tortilla Chips (page says "stone-ground corn, sea salt", organic, non-GMO; oil not shown) https://www.naturalgrocers.com/natural-grocers-brand-organic-restaurant-style-tortilla-chips

DROPPED: Xochitl (private equity, Forward Consumer Partners 50%, 2024); Siete, Boulder Canyon, Kettle, Late July, Good Health (conglomerate); Luke's Organic (owner and panel UNVERIFIED); Vista Hermosa and Sprouts-brand tortilla chips (seed oils per search results); Terra, Beanitos, Garden of Eatin', Hippeas (not researched).
Count: 4 of 5.

## 2. Popcorn and puffs

No KEEP. All three are CONDITIONAL (stockist not fetched).

| brand | product | owner (source) | stores | organic / non-GMO | ingredient panel verbatim | source URL |
|---|---|---|---|---|---|---|
| Newman's Own | Organic Butter Microwave Popcorn | "The Foundation owns the food company." (https://newmansown.org/about-us/) | UNVERIFIED (Whole Foods page 403) | USDA organic (Spanish product page) | "Organic Popcorn, Organic Palm Oil, Sea Salt, Organic Natural Flavor." | https://newmansown.com/es/product/organic-butter-microwave-popcorn/ |
| Jolly Time | Organic Yellow Popcorn Kernels, 20 oz | Family owned since 1914, still by the Smith descendants (https://www.jollytime.com/our-story-popcorn-best-popcorn/) | UNVERIFIED | USDA organic | "100% Whole Grain NON-GMO Organic Yellow Popcorn" | https://www.jollytime.com/popcorn-products/kernels/organic-yellow-popping-corn/ |
| Bob's Red Mill | Whole Grain Yellow Popcorn kernels | Employee-owned (page link only) | UNVERIFIED | Non-GMO Project Verified; not organic | "Whole Grain Yellow Corn." | https://bobsredmill.com/yellow-popcorn.html |

DROPPED: LesserEvil (reported Hershey, 2025, search result only); Quinn (Hershey minority stake); Pip's (sunflower oil on Whole Foods page; UpSnack Brands); Skinny Pop, Boom Chicka Pop, Orville Redenbacher, Smartfood, Pirate's Booty (conglomerate); Sprouts Organic Butter Popcorn (no panel shown). Puffs: no candidate researched.
Count: 0 of 5 verified, 3 conditional.

## 3. Granola and cereal (rung: sprouted or soaked-grain organic granola)

| brand | product | owner (source) | stores confirmed | organic / non-GMO proof | ingredient panel verbatim | source URL |
|---|---|---|---|---|---|---|
| One Degree Organic Foods | Sprouted Honey Bergamot Tea-Infused Granola, 10 oz | Family-owned (Stan and Kathy Smith), separate brand within the Silver Hills family business (https://silverhills.com/about-new/) | Whole Foods product page | USDA Organic, Non-GMO Project Verified (Whole Foods page) | "Organic sprouted gluten-free oats, Organic coconut sugar, Organic extra virgin olive oil, Organic honey, Organic flaxseeds, Organic vanilla extract, Unrefined salt, Tocopherols (Vitamin E), Organic bergamot oil." | https://www.wholefoodsmarket.com/grocery/product/one-degree-organic-foods-one-degree-organics-sprouted-honey-bergamot-tea-infused-granola-10oz-b0cb4k4yqt |
| Seven Sundays | Farmers Market Almond Date Currant Muesli, 12 oz | Private, founder-led, B Corp (https://www.nosh.com/news/2025/seven-sundays-acquires-longtime-manufacturer) | Whole Foods page; Nosh reports Target, Walmart, Kroger added 2025 | USDA Organic and Non-GMO (Whole Foods page) | "Organic Gluten Free Oats, Organic Dates (Organic Dates, Organic Rice Flour), Organic Buckwheat, Organic, Almonds, Organic Currants, Organic Sorghum Flakes, Organic Flax Seeds, Organic Sunflower Seeds." (stray comma as printed) | https://www.wholefoodsmarket.com/grocery/product/almond-date-currant-b07rn249l5 |
| Food For Life (Ezekiel 4:9) | Sprouted Whole Grain Cereal, Original | Family-owned and operated (Whole Foods page) | Whole Foods product page | USDA Organic badge (brand page) | "Organic Sprouted Wheat, Organic Sprouted Barley, Organic Sprouted Millet, Organic Sprouted Lentils, Organic Sprouted Soybeans, Organic Malted Barley, Organic Sprouted Spelt, Filtered Water, Sea Salt, Organic Rosemary Extract." | https://www.foodforlife.com/node/41158 (stockist: https://www.wholefoodsmarket.com/product/food-for-life-ezekiel-49-original-sprouted-grain-crunchy-cereal-16-oz-b000vk65eo) |
| Nature's Path | Organic Khorasan Wheat Puffs | Family-owned, Arran and Ratana Stephens (https://naturespath.com/en-us/our-path) | Brand stocked at Whole Foods and Kroger (Heritage Flakes pages); the Puffs SKU itself UNVERIFIED | "*Organic" on brand page | "Whole grain khorasan wheat*. *Organic. Contains: Wheat." | https://naturespath.com/products/puffed-khorasan-cold-cereal-np-us |
| Bob's Red Mill | Old Country Style Muesli, 18 oz | 100% employee-owned (Whole Foods page) | Whole Foods page | Non-GMO Project Verified; NOT organic | "Whole Grain Wheat, Dates, Sunflower Seeds, Raisins (Raisins, Sunflower Oil), Whole Grain Rye, Barley, Whole Grain Oats, Whole Grain Triticale (Wheat), Almonds, Flaxseed and Walnuts." | https://www.bobsredmill.com/product/old-country-style-muesli (stockist: https://www.wholefoodsmarket.com/grocery/product/18-ounce-pack-of-1-b000qsg10e) |

Notes for Devon: One Degree's granola uses coconut sugar and honey (sugar under other names); its strength is the sprouted oat. Bob's Red Mill is the one non-organic row; its raisins carry sunflower oil. Food For Life contains sprouted soybeans.
DROPPED: Purely Elizabeth (Ferrero deal reported Aug 2026, search result only); Really Good Granola and Sol Babe (no mainstream stockist found; the 2026-12-02 archive listed them, this pass supersedes); Bob's Red Mill other granolas (brown sugar, natural flavor); Nature's Path conventional granolas (sugars and soy oil).
Count: 5 of 5, with the caveats above.

## 4. Snack and protein bars (rung: nut and date bar, no sugar, no isolates)

No clean KEEP. All three CONDITIONAL.

| brand | product | owner (source) | stores | organic / non-GMO | ingredient panel verbatim | source URL | what is missing |
|---|---|---|---|---|---|---|---|
| Chomps | Original Beef Stick, 1.15 oz (meat-based protein) | Founder-run, "minority, family-owned" per Whole Foods page; Food Dive and New Hope report Stride Consumer Partners (2021) and Sixth Street minority stake: Devon rules on outside capital | Whole Foods, Kroger, Sprouts pages | Non-GMO Project Verified, B Corp, Certified Humane | "GRASS FED & FINISHED BEEF, WATER, LESS THAN 2% OF: ENCAPSULATED LACTIC ACID, SEA SALT, CULTURED CELERY POWDER (CELERY POWDER, SEA SALT), CHERRY POWDER, BLACK PEPPER, GARLIC POWDER, CORIANDER, STUFFED IN A BEEF COLLAGEN CASING" | https://www.wholefoodsmarket.com/product/chomps-original-beef-stick-115oz-b07l6r17ds | PE minority question; celery powder |
| Thunderbird | Real Food Bar, Cashew Fig Carrot | UNVERIFIED (snippets conflict) | Natural Grocers listing for a different flavor | none | "DATES, FIGS, CASHEWS, CARROTS, VANILLA EXTRACT, HIMALAYAN PINK SALT, NUTMEG." | https://www.brookshires.com/product/thunderbird-real-food-bar-cashew-fig-carrot-nutrition-17-ounce-id-00859392005182 | owner; WF/Sprouts |
| That's it. | Apple + Mango Fruit Bar | Founded 2012 by Dr. Lior Lewensztain; current ownership not stated (https://www.thatsitfruit.com/pages/about-us) | Whole Foods page | Non-GMO only | "Apples, Mangoes" | https://www.wholefoodsmarket.com/product/thats-it-apple-mango-fruit-bar-1-each-b00xmzoqpu | owner; not organic; fruit bar |

DROPPED: GoMacro (brown rice syrup first plus brown rice or pea protein); Rise Bar (whey isolate; USANA); Nature's Bakery (KIND/Mars; cane sugar, canola oil); Navitas (Laird Superfood 2026, PE-backed investor); Larabar, RXBar, Kind, Epic (conglomerate); Clif and Perfect Bar (not re-verified); Patagonia Provisions bars (no page found); Country Archer (owner unverified, brown sugar); Wild Zora (not fetched, UNVERIFIED); Bearded Brothers (owner and panel UNVERIFIED).
Count: 0 of 5, 3 conditional.

## 5. Crackers (rung: sprouted or sourdough, olive oil or butter, no seed oil)

| brand | product | owner (source) | stores confirmed | organic / non-GMO proof | ingredient panel verbatim | source URL |
|---|---|---|---|---|---|---|
| Doctor in the Kitchen (Flackers) | Flax Sea Salt, organic, 5 oz | Founders Alison Levitt and Donn Kelly, independent (https://www.startribune.com/flaxseed-rules-in-flackers-crackers/395140361) | Whole Foods page; Kroger listing for the Savory flavor | Whole Foods title: Organic, Non-GMO; Vitacost: USDA Organic / Non GMO Project Verified | "ORGANIC FLAX SEEDS, ORGANIC APPLE CIDER VINEGAR, SEA SALT" | https://www.wholefoodsmarket.com/grocery/product/flackers-doctor-in-the-kitchen-crackers-flax-sea-salt-organic-5-ounce-organic-gluten-free-non-gmo-vegan-keto-snack-9g-fiber-1g-net-carbs-b01naajkqd |
| Mary's Gone Crackers | Original (organic, whole grain) | Dare Foods, private and family-owned since 1889 (https://www.lincolninternational.com/transactions/kameda-seika-has-sold-marys-gone-crackers-to-a-subsidiary-of-dare/); Nosh calls Dare a Canadian food conglomerate: Devon rules | Whole Foods, Kroger, Publix pages | Brand FAQ: USDA Organic and Non-GMO (https://www.marysgonecrackers.com/pages/faq) | "Brown rice*, quinoa*, flax seeds*, sesame seeds*, tamari* (water, soybeans*, salt, vinegar*), sea salt. *Organic" (not sprouted or sourdough) | https://www.marysgonecrackers.com/products/marys-gone-crackers-original-crackers |
| Finn Crisp | Original Sourdough Rye Thins | Lantmännen, farmer-owned cooperative (https://news.cision.com/lantmannen/about) | Whole Foods page | none; not organic | "Wholegrain rye flour, sourdough 25% (Wholegrain rye flour, water), salt and yeast." | https://www.finncrisp.com/products/thins/original-thin-300g/ |

DROPPED: Patagonia Provisions (high oleic sunflower oil); Firehook (PE, Forward Consumer Partners, 2024); Rustic Bakery (PE majority, SF Equity Partners); Milton's (sunflower oil); Doctor Kracker (palm or canola oil on checked SKUs); Simple Mills, Back to Nature, Late July (ownership, not fetched); Foods Alive (no chain stockist found, UNVERIFIED); Go Raw seed crisps (PE-owned per batch D, clean panel); Wasa (owner UNVERIFIED, not organic).
Count: 3 of 5.

## 6. Nut butters (rung: nuts and salt, Non-GMO Project Verified)

| brand | product | owner (source) | stores confirmed | organic / non-GMO proof | ingredient panel verbatim | source URL |
|---|---|---|---|---|---|---|
| CB's Nuts | Organic Creamunchy Peanut Butter, 16 oz | Founders Clark and Tami, family-run (https://www.cbsnuts.com/pages/our-story) | Brand page lists Whole Foods, Albertsons, Safeway, Fred Meyer, QFC; no WF product page | Non-GMO Project Verified and USDA Organic badges (brand page) | "Pure and simple. One ingredient: organic peanuts, and nothing else. No palm oil. No added sugar. No stabilizers." | https://www.cbsnuts.com/products/cb-s-organic-creamunchy-1-ingredient-peanut-butter-16oz |
| Once Again Nut Butter | Organic Almond Butter, roasted creamy | "100% employee-owned." (https://www.onceagain.com/pages/people) | Sprouts and Whole Foods pages | USDA Organic (Oregon Tilth), Non GMO Project verified (Sprouts page) | "Dry Roasted Unblanched Organic Almonds." | https://shop.sprouts.com/landing?postal_code=93117&product_id=202188&region_id=2839452483&retailer_id=279 |
| Artisana Organics | Organic Raw Almond Butter, 14 oz | Premier Organics, founder-owned (https://www.snackandbakery.com/articles/103437-venezuelas-criollo-cacao-comeback-john-panagotacos-interviews-saul-amarista-of-premier-organics) | Sprouts and Whole Foods pages | QAI USDA organic, Non-GMO verified (https://www.premierorganics.org/about-us) | "Raw Organic Almonds" | https://www.wholefoodsmarket.com/grocery/product/artisana-artisana-organics-raw-almond-butter-14oz-usda-organic-no-sugar-added-no-palm-oil-vegan-paleo-and-keto-friendly-non-gmo-b014q32yws |
| Georgia Grinders | Original Almond Butter, 12 oz | Founder-led, Jaime and Harry Foster (https://georgiagrinders.com/pages/about-us) | Publix page; 2020 article names Whole Foods, Publix, Kroger, Sprouts (https://simplybuckhead.com/jaime-foster/): dated | Non-GMO Project verified (Publix page); not organic | "California Almonds (Steam Pasteurized), Kosher Sea Salt" | https://georgiagrinders.com/products/products-original-almond-butter-html |
| Crazy Richard's | Creamy Peanut Butter | Kimmi Wernli, president and owner, family-owned (https://www.crazyrichards.com/meet-kimmi-wernli/) | Brand PDF (2019) and 2020 press release name Whole Foods, Kroger banners, Safeway: dated | Non-GMO and B Corp per brand PDF; not organic (FAQ) | "Peanuts. (No, seriously. That's all.)" | https://www.crazyrichards.com/product/creamy-peanut-butter/ |

DROPPED: Barney Butter (palm fruit oil in Bare Smooth line; reported Chapter 7 filing 2026-11-25); Big Spoon Roasters (no nuts-and-salt jar found); Santa Cruz Organic (Smucker's); MaraNatha (Hain, not fetched); 365 by Whole Foods and Sprouts brand (not assessed).
Count: 5 of 5; Georgia Grinders and Crazy Richard's are not organic and their stockist evidence is dated.

## 7. Nuts, seeds and trail mix (rung: organic raw nuts and unsulphured fruit, nothing else)

| brand | product | owner (source) | stores confirmed | organic / non-GMO proof | ingredient panel verbatim | source URL |
|---|---|---|---|---|---|---|
| Eden Foods | Organic Pumpkin Seeds, dry roasted, 4 oz | Private, Michael Potter sole owner (https://law.justia.com/cases/federal/appellate-courts/ca6/13-1677/13-1677-2013-10-24.html; https://www.edenfoods.com/about/) | Natural Grocers, 173 stores (https://www.naturalgrocers.com/products/organic-low-sodium-dry-roasted-pumpkin-seeds-4-oz) | Organic and Non-GMO on product page | "Organic Pumpkin Seeds, Sea Salt" | https://store.edenfoods.com/pumpkin-seeds-organic-4-oz/ |
| Eden Foods | Organic Pistachios, shelled, dry roasted, 4 oz | same | Kroger banner City Market page (https://www.citymarket.com/p/eden-organic-pistachios/0002418200089) | OCIA certified organic (City Market page, sell sheet) | "Organic Pistachios (Pistacia vera), Sea Salt" | https://store.edenfoods.com/pistachios-organic-4-oz/ |
| Gopal's Healthfoods | Original Almond Sprouties, 2 oz | Founder-run, Stefan Knueppel, no outside owner found (https://gopalshealthfoods.com/pages/about-us) | Natural Grocers, 103 stores (https://www.naturalgrocers.com/products/organic-gluten-free-vegan-original-raw-sprouted-almonds-2-oz) | CCOF USDA NOP certified handler (https://ccof.org/directory-member/gopals-inc-dba-gopals-healthfoods/) | "Organic Sprouted Raw Almonds and Himalayan Crystal Salt" | https://gopalshealthfoods.com/products/original-almond-sprouties |

Eden Wild Berry Mix (organic) is a judgment call, not KEEP: panel "Organic Dry Roasted Pumpkin Seed, Organic Raw Sunflower Seed, Organic Dry Roasted Almonds, Organic Dried Cranberries (Organic Cranberries, Organic Apple Juice Concentrate, Organic Sunflower Oil), Organic Raisins, Organic Dried Wild Blueberries (Organic Wild Blueberries, Organic Apple Juice Concentrate, Organic Sunflower Oil)" https://store.edenfoods.com/wild-berry-mix-organic-4-oz/
Whole Foods and Sprouts stocking for Eden and Gopal's UNVERIFIED. Eden's own site returned 403; its store subdomain and sell sheet were read via Exa.
DROPPED: Go Raw (USK Capital, private equity); Navitas (Laird Superfood, PE-backed); Made in Nature (owner conflicting, no per-product panel; where-to-buy page lists Whole Foods, Sprouts, Safeway, Albertsons); Bob's Red Mill nuts, Woodstock, Terrasoul, 365, Natural Grocers Brand Bulk (not completed).
Count: 2 brands (3 product rows) of 5.

## 8. Jerky and meat sticks (rung: grass-fed, salt and real smoke only)

| brand | product | owner (source) | stores confirmed | organic / non-GMO proof | ingredient panel verbatim | source URL |
|---|---|---|---|---|---|---|
| StarWalker Organic Farms | Organic Simply Salt & Pepper Beef Jerky, 3 oz | Walker family ranch, third generation (https://starwalkerorganicfarms.com/pages/our-story) | Sprouts (https://shop.sprouts.com/store/sprouts/products/57637862-starwalker-meats-jerky-beef-salt-pepper-3-0-oz) | USDA Organic and Regenerative Organic Certified (Amazon listing) | "Organic Beef, Sea Salt & Organic Black Pepper" (from the Amazon listing; brand page 429) | https://www.amazon.com/StarWalker-Organic-Farms-Simply-Pepper/dp/B0DK452KL7 |
| The New Primal | Classic Beef Stick, 1 oz | Founder-led (Jason Burke); investors Manna Tree and SG Credit Partners debt (https://www.nosh.com/news/2021/the-new-primal-raises-15m-as-it-moves-beyond-meat-snacks/) | Whole Foods page; Sprouts and Target per trade press | Grass-fed; not organic | "GRASS-FED BEEF, SEA SALT, CONTAINS LESS THAN 2% OF ENCAPSULATED CITRIC ACID, CULTURED CELERY POWDER (CELERY POWDER, SEA SALT), GARLIC POWDER, ONION POWDER, GINGER, BLACK PEPPER, LEMON PEEL, IN BEEF COLLAGEN CASING." | https://origin-d8.wholefoodsmarket.com/product/the-new-primal-classic-100-grassfed-beef-meat-stick-b01lwzouns |

CONDITIONAL: Ayoba Traditional Grass-Fed Biltong (Stormberg Foods, family-controlled; Whole Foods page; brand FAQ lists grass-fed beef, sea salt, coriander, vinegar, Worcestershire powder; full current panel UNVERIFIED) https://ayobafoods.com/products/biltong ; Chomps Original Beef Stick (see section 4).
Celery powder in The New Primal and Chomps is for Devon to rule on.
DROPPED: Country Archer (soy sauce and brown sugar; sunflower oil in zero-sugar line; owner unresolved); Nick's Sticks (Castleray, PE); Krave (Hershey); 365 and Whole Foods store-brand jerky (soy sauce, sugar); Seven Sons Farms (direct only); Force of Nature (not jerky); Wild Zora (no panel or owner found); Stryve (public); Brooklyn Biltong, Brave Biltong, Barbell (no stockist evidence).
Count: 2 of 5, plus 2 conditional.

## 9. Dried fruit (rung: unsulphured, the fruit alone)

No KEEP. CONDITIONAL, each missing a verbatim panel or confirmed stockist.

| brand | product | owner (source) | stores | organic proof | panel | URL |
|---|---|---|---|---|---|---|
| Sol Simple | Solar Dried Mango, Regenerative Organic Certified, 6 oz | Founder-run Sol Organica LLC, B Corp (https://www.bcorporation.net/en-us/find-a-b-corp/company/sol-organica/) | Whole Foods listing | USDA Organic, ROC, Non-GMO (WFM page text) | not verbatim: "ONE INGREDIENT ... 100% organic with nothing added but the sun." | https://www.wholefoodsmarket.com/grocery/product/sol-simple-solsimple-organic-dried-mango-no-sugar-added-6oz-snack-pack-1-bag-dehydrated-fruit-organic-dried-fruit-no-sugar-added-healthy-snack-b06wpbwkz1 |
| Solely | Organic Mango Halves, 8 oz | Privately held, San Diego; mission not verified | Target page fetched | organic and non-GMO badges (Target) | "organic mango" | https://www.target.com/p/solely-organic-mango-halves-dried-fruit-8oz/-/A-95226026 |
| Natierra | Organic Dried Mango Cheeks, 8 oz | Global CPG LLC dba Nature's Earthly Choice, Eagle, Idaho (snippet); mission not verified | Whole Foods listing | USDA Organic Non-GMO Verified (same page) | not verbatim: "Single ingredient: organic dried mango and nothing else", "Unsulphured" | https://www.wholefoodsmarket.com/grocery/product/natierra-natierra-organic-dried-mango-cheeks-no-sugar-added-usda-organic-non-gmo-vegan-8-ounce-pack-of-1-b07qh7tx43 |

Partial: Eden Dried Apricots, organic, 8 oz (independent owner verified; panel "Organic Apricots, Unsulphured"; out of stock, no stockist confirmed) https://store.edenfoods.com/pantry/dried-fruit/apricot/ . Eden blueberries and cranberries carry apple juice concentrate and sunflower oil, so they are off the rung.
DROPPED: Made in Nature (owner unverified); Navitas (Laird, PE-backed investor); Natural Delights (no owner or retailer on page); Terrasoul (Walmart and Amazon only); 365 and similar store brands (not assessed).
Count: 0 of 5 verified, 3 conditional.

## 10. Dark chocolate (rung: organic, cacao first, tested for lead and cadmium, moderate percentage)

| brand | product | owner (source) | stores confirmed | organic proof | ingredient panel verbatim | source URL |
|---|---|---|---|---|---|---|
| Equal Exchange | Organic Very Dark Chocolate, 71% cacao | Worker-owned cooperative (https://shop.equalexchange.coop/pages/about-us) | Whole Foods and Ralphs/Kroger listings (search-highlight reads); Fred Meyer, Publix GreenWise also list | Certified Organic by Oregon Tilth | "*Organic Chocolate Liquor, *Organic Raw Cane Sugar, *Organic Cocoa Butter, *Organic Unrefined Whole Cane Sugar, *Organic Ground Vanilla Beans." | https://shop.equalexchange.coop/products/organic-very-dark-chocolate-71-cacao |
| Pascha | Organic 85% Cacao Dark Chocolate Bar, 2.82 oz | "small, family owned and operated" (LinkedIn post, search highlight); brand page names no parent | Kroger page (search highlight); brand page lists Publix, Hannaford, Fresh Market, Erewhon; Whole Foods/Sprouts only a 2017 blog | USDA Organic, Rainforest Alliance, non-GMO (https://paschachocolate.com/pages/pascha-difference) | "Organic Chocolate Liquor, Organic Cane Sugar, and Organic Cocoa Butter" | https://paschachocolate.com/products/85-cacao-organic-vegan-dark-chocolate-bar-2-8-oz-keto-friendly-single-bar |

Pending, not KEEP: Taza Organic 70% Deliciously Dark ("Organic Cacao Beans, Organic Cane Sugar, Organic Cocoa Butter"; owner and stockist unverified) https://www.tazachocolate.com/products/deliciously-dark-1
No brand-published lead or cadmium testing was found for any brand above. Pascha at 85% is at the darkest end of the card's rung.
DROPPED: Alter Eco (Trek One Capital, PE); Theo (merged with American Licorice 2023); Endangered Species (Chocxo, mission not verified); Chocolove (soy lecithin, not organic); Tony's Chocolonely (soy lecithin, not organic, owner not established); Pacari (sunflower lecithin, US stocking unconfirmed); Raaka (UNVERIFIED).
Count: 2 of 5, plus 1 pending.
