import type { LearningModule } from './types'

// Cannabis & Customer Training — from the Domes Dispensary Employee Training
// Manual (08.2025), Tabs 1–11, plus the Emergency Preparedness Guide.

export const TRAINING_MODULES: LearningModule[] = [
  {
    id: 'tr-story',
    track: 'training',
    title: 'Our Story & How We\'re Organized',
    minutes: 6,
    icon: 'ti-building-community',
    summary: 'The Domes history, what we stand for, and how Management, Inventory, and Customer Service work together.',
    source: 'Training Manual Tabs 1–2',
    sections: [
      {
        heading: 'Why a dome?',
        body: `Geodesic domes are **extremely strong for their weight**, their "omnitriangulated" surface is inherently stable, and a sphere **encloses the most volume for the least surface area**. Walther Bauersfeld designed the first after World War I; Buckminster Fuller coined "geodesic" and popularized it. A famous dome from the **1964 New York World's Fair** is now an aviary at the Queens Zoo.

In 2016, musician Joseph Stote and his wife Valerie built the Domes on Rt. 28 as a community hub for local organic plants and produce. When Jennie and David came looking for a dispensary home, Joe said he'd always thought it would be the perfect structure for a cannabis shop. They bought it on October 1, 2024 and finished construction in 49 days.

Our ethos, carried from Joe: **quality, community, and cannabis.** Customers love this story — know it well enough to tell it.`,
      },
      {
        heading: 'Mission, vision, culture — in your own words',
        body: `- **Mission:** elevate the cannabis experience with **high-quality, locally sourced** products in an **awe-inspiring setting**, delivered by a **caring, informed, passionate team** to enthusiasts *and* newcomers.
- **Vision:** be the **gold standard**, champion **local producers**, and unite the community around cannabis **grown with care by our neighbors** — every product tells a story.
- **Culture:** a family rooted in **honesty and kindness**, **transparent** in sourcing and in how we treat each other, where **curiosity and excellence** flourish.

The Domes experience should feel **enthusiastic, compassionate, joyful, and inspiring.**`,
      },
      {
        heading: 'Three departments, one customer',
        body: `**Management** sets direction, oversees operations (staffing, budgeting, **NY regulatory compliance**), builds producer relationships and curates the menu, runs training and coaching, and leads the customer experience.

**Inventory** tracks and organizes every product: accepting orders, entering inventory into the system, moving it through the facility, **regular audits**, quality control (freshness, labeling, COAs, expiration dates), and **picking and packing** online and walk-in orders, then handing finished orders to Customer Service.

**Customer Service** is the face of Domes: greet every customer warmly, ask thoughtful questions, know the products (effects, ingredients, usage), educate on **safe and responsible use**, build relationships with regulars, relay customer feedback to management and inventory, and resolve concerns quickly.

> The thread through all three: **customer obsession.** Inventory stocks what customers value; Customer Service feeds back what they're asking for.`,
      },
    ],
    quiz: [
      { q: 'Why is a geodesic dome such a strong structure?', options: ['It\'s made of steel only', 'Its triangulated surface is inherently stable and it\'s very strong for its weight', 'It has no windows', 'It\'s built underground'], answer: 1, why: 'Fuller liked the dome because it is extremely strong despite its weight and its omnitriangulated surface is inherently stable.' },
      { q: 'Our mission says we deliver the experience to…', options: ['Only experienced consumers', 'Cannabis enthusiasts and newcomers alike', 'Medical patients only', 'Wholesale buyers'], answer: 1, why: '"…to cannabis enthusiasts and newcomers alike."' },
      { q: 'Which department picks and packs customer orders?', options: ['Management', 'Inventory', 'Customer Service', 'Marketing'], answer: 1, why: 'Inventory assembles orders from online and walk-in sales and delivers them to Customer Service.' },
      { q: 'A customer keeps asking for a product we don\'t carry. What\'s the customer-obsessed move?', options: ['Ignore it', 'Relay the feedback to management/inventory', 'Tell them to shop elsewhere', 'Promise we\'ll carry it next week'], answer: 1, why: 'Customer Service captures and relays customer feedback to management and inventory to refine selection.' },
      { q: 'What three words capture the ethos Joe Stote left us?', options: ['Fast, cheap, easy', 'Quality, community, and cannabis', 'Profit, growth, scale', 'Local, organic, fresh'], answer: 1, why: 'Joe\'s spirit is embodied in the ethos of Domes Dispensary: quality, community, and cannabis.' },
    ],
  },

  {
    id: 'tr-expectations',
    track: 'training',
    title: 'Job Expectations & Performance',
    minutes: 6,
    icon: 'ti-target-arrow',
    summary: 'What your role includes, the KPIs you\'re measured on, how reviews work, and setting SMART goals.',
    source: 'Training Manual Tab 6',
    sections: [
      {
        heading: 'Your responsibilities',
        body: `- **Customer service:** greet and assist in a friendly, professional way, **meeting people where they are in their cannabis journey.** Our genuine goal is to be helpful.
- **Product knowledge & sales:** know our flower, edibles, concentrates, tinctures, and accessories; stay current on availability, pricing, promotions, and launches; handle transactions accurately.
- **Compliance & security:** **verify ID and age**, follow security protocols, watch for theft, handle cash and cannabis safely, keep accurate records.
- **Cleanliness & organization:** clean, safe, inviting store; sanitize high-touch surfaces.
- **Team collaboration:** communicate, support colleagues, be flexible, attend team meetings and trainings.`,
      },
      {
        heading: 'How performance is measured',
        body: `**KPIs:**
- Customer satisfaction
- Sales performance
- **Compliance adherence** (ID checks, product handling, transaction accuracy)
- Product knowledge
- Teamwork
- **Attendance and punctuality**
- Cleanliness and organization

**Reviews** happen on a regular basis and include a possible **self-assessment**, your **manager's assessment** (with input from colleagues/customers), a **feedback session**, and a **development plan** (more training, new responsibilities, or specific goals).

> Some of these KPIs — upsell %, average basket, sales per hour — show up every week in this app under My Stats and BINGO.`,
      },
      {
        heading: 'SMART goals',
        body: `Make goals **S**pecific, **M**easurable, **A**chievable, **R**elevant, and **T**ime-bound.

- *Specific:* "Increase my product knowledge of concentrates by attending a product training session."
- *Measurable:* "Achieve a customer satisfaction score of 90% or higher."
- *Achievable:* "Complete product training within the next 3 months."
- *Relevant:* "Recommend new products to 10 customers per week."
- *Time-bound:* "Reach a $5,000 sales target next quarter."

Mix **short-term** goals (a new product line, a POS function) with **long-term** ones (leadership, inventory, compliance expertise). Check in with your manager weekly or monthly, set milestones, and celebrate small wins. Ask for training or resources whenever they'd help.`,
      },
    ],
    quiz: [
      { q: 'Which is a compliance responsibility of every budtender?', options: ['Setting prices', 'Verifying customer identification and age', 'Approving vendor invoices', 'Choosing the menu'], answer: 1, why: 'Compliance & Security includes verifying customer identification and adhering to age restrictions.' },
      { q: 'Which of these is one of your KPIs?', options: ['Social media followers', 'Attendance and punctuality', 'Number of breaks taken', 'Hours on your phone'], answer: 1, why: 'Attendance and Punctuality is one of the listed KPIs.' },
      { q: 'What does the "M" in SMART stand for?', options: ['Motivated', 'Measurable', 'Monthly', 'Manageable'], answer: 1, why: 'Specific, Measurable, Achievable, Relevant, Time-bound.' },
      { q: '"Achieve a $5,000 sales target in the next quarter" is an example of which SMART quality?', options: ['Time-bound', 'Relevant', 'Specific', 'Achievable'], answer: 0, why: 'It sets a timeline — the training uses it as the Time-bound example.' },
      { q: 'What might come out of a performance review?', options: ['A development plan with training or goals', 'Automatic termination', 'Nothing', 'A schedule change only'], answer: 0, why: 'Your manager may work with you to develop a growth or improvement plan.' },
    ],
  },

  {
    id: 'tr-cultivation',
    track: 'training',
    title: 'How Cannabis Is Grown',
    minutes: 7,
    icon: 'ti-plant-2',
    summary: 'Indoor vs. outdoor cultivation, plant anatomy, and why it matters to the products on our shelves.',
    source: 'Training Manual Tab 8 (Cultivation) & Tab 9 (Flower)',
    sections: [
      {
        heading: 'Indoor cultivation',
        body: `Indoor growing gives **precise control** regardless of weather or season:
- **Controlled environment:** temperature, humidity, light cycles, and airflow — fewer pests and diseases.
- **Lighting:** LED, HID, or fluorescent, tuned to the **vegetative** vs. **flowering** stage.
- **Growing medium:** soil, coco coir, or **hydroponics** (nutrients delivered through water, no soil).
- **Nutrients:** more **nitrogen** in veg (leaves and stems); more **phosphorus and potassium** in flower (buds).
- **Space:** vertical farming and training methods like topping and low-stress training.
- **Post-harvest:** controlled **drying and curing** preserve cannabinoids and improve flavor.`,
      },
      {
        heading: 'Outdoor cultivation',
        body: `Outdoor growing is cost-effective and often produces **larger plants**.
- **Site:** at least **8 hours of sun a day**, good soil and drainage, wind protection, privacy and security.
- **Soil:** tested for pH and nutrients, amended with compost, manure, or fertilizer.
- **Climate** drives planting schedules and strain choice — frost and drought are risks.
- **Pests and disease:** more exposure (insects, rodents, birds, mold, mildew) → **integrated pest management** with natural predators and organic treatments.
- **Natural photoperiod:** plants veg in long days and **flower as days shorten.**
- **Harvest timing** is critical — excess moisture can cause **mold on buds**.

**Both methods:** strain selection, licensing and plant limits, sustainability practices, and **testing** for cannabinoids, contaminants, and quality.`,
      },
      {
        heading: 'Anatomy of the plant and the flower',
        body: `- **Seed / clone** → **cotyledon leaves** (first pair) → **stem** (almost no THC — customers don't want stems in their flower).
- **Nodes:** where branches emerge — and where growers can **tell the plant's sex** early. **Only female plants produce THC flower**, and more THC develops when the flower **isn't pollinated**, so males are removed.
- **Fan leaves:** the plant's solar panels. Long and thin on sativa-dominant plants; broad and close together on indica-dominant ones.
- **Cola:** a large cluster of flower; the main cola is at the top.
- **Sugar leaves:** small leaves around the buds, "sugary" with trichomes.

The flower itself:
- **Trichomes:** frosty resin glands where **most cannabinoids and terpenes are produced** — the reason flower works.
- **Pistils:** tiny hairs, white-yellow turning **rusty orange** as the plant matures.`,
      },
    ],
    quiz: [
      { q: 'During the flowering stage, which nutrients are increased?', options: ['Nitrogen', 'Phosphorus and potassium', 'Calcium only', 'None'], answer: 1, why: 'Higher nitrogen supports veg growth; increased phosphorus and potassium support bud formation.' },
      { q: 'What triggers outdoor plants to start flowering?', options: ['Fertilizer', 'Days getting shorter', 'Rain', 'Cold nights only'], answer: 1, why: 'Outdoor plants follow the natural photoperiod, transitioning to flowering as days shorten.' },
      { q: 'Why do growers remove male plants?', options: ['They\'re too tall', 'Only females produce THC flower and more THC develops when flowers aren\'t pollinated', 'Males smell bad', 'They need more water'], answer: 1, why: 'Only females produce THC flower, and more THC develops when the flower isn\'t pollinated.' },
      { q: 'Where are most cannabinoids and terpenes produced?', options: ['Stems', 'Fan leaves', 'Trichomes', 'Roots'], answer: 2, why: 'Trichomes are the resin glands where most cannabinoids and terpenes are developed.' },
      { q: 'A customer asks what the little orange hairs on the bud are. You say:', options: ['Mold', 'Pistils — the plant\'s reproductive organs, which turn rusty as it matures', 'Trichomes', 'Seeds'], answer: 1, why: 'Pistils appear as white-yellow hairs that shrivel and turn rusty amber as the plant matures.' },
      { q: 'What is the biggest harvest-time risk for outdoor crops?', options: ['Too much sun', 'Excess moisture causing mold on buds', 'Too many leaves', 'Low THC'], answer: 1, why: 'Weather around harvest is critical; excess moisture can lead to mold on buds.' },
    ],
  },

  {
    id: 'tr-extraction',
    track: 'training',
    title: 'Extraction & Infused Products',
    minutes: 8,
    icon: 'ti-flask-2',
    summary: 'Solvent and solventless extraction, refinement steps, and how edibles, tinctures, and topicals are made and tested.',
    source: 'Training Manual Tab 8 (Extraction; Infused Product Production) & Tab 9 (Concentrates)',
    sections: [
      {
        heading: 'Solvent-based extraction',
        body: `Extraction isolates cannabinoids (THC, CBD), terpenes, and flavonoids from the plant.

- **Hydrocarbon (butane/propane):** makes **shatter, wax, live resin, budder**. Needs closed-loop equipment and **purging** of residual solvent. Butane's low boiling point lets makers purge at low temps that protect terpenes. Quality BHO looks **light golden or amber** with strong aroma.
- **Ethanol:** used for **tinctures, full-spectrum oils, vape carts**; efficient and scalable, often run cold.
- **Supercritical CO₂:** CO₂ behaves like a liquid and a gas at once; **non-toxic, no solvent residue**, no purging needed — but tends to pull the same handful of terpenes, so products can taste alike.`,
      },
      {
        heading: 'Solventless extraction',
        body: `- **Ice water hash (bubble hash):** cannabis agitated in near-freezing water so brittle trichomes break off and are filtered through mesh bags. Preserves terpenes.
- **Rosin press:** **heat + pressure** squeeze resin from flower or bubble hash → **rosin**, prized for purity and flavor and for tasting like the original strain.
- **Dry sifting:** sifting dried cannabis through screens to collect **kief**, which can be pressed into hash.

Mechanical separation is ancient — hash production dates to at least the 12th century in Persia.`,
      },
      {
        heading: 'Refinement',
        body: `- **Winterization:** dissolve extract in alcohol and chill it to remove fats, waxes, and lipids — important for clear, smooth **vape oils and tinctures**.
- **Decarboxylation:** heat converts **THCA → THC** (activates it). Required for **edibles and tinctures**; it's also why raw flower eaten without heating won't do much.
- **Distillation:** separates compounds by boiling point → nearly pure **distillate** for vapes and edibles (but loses the full spectrum).
- **Isolation/crystallization:** isolates single cannabinoids (like CBD isolate, or THCA "diamonds").`,
      },
      {
        heading: 'Making infused products',
        body: `1. **Raw materials** — strain selection and lab-tested, contaminant-free cannabis
2. **Extraction & purification** — CO₂, ethanol, or hydrocarbon; then winterization/distillation
3. **Formulation** — product design, **dosage planning (mg per serving)**, compatible ingredients
4. **Infusion** — **homogenization** so every piece has the same dose; stability testing
5. **Manufacturing** — batch production under Good Manufacturing Practices (GMP)
6. **Testing** — potency, terpenes, contaminants
7. **Packaging & labeling** — protects from light/air/moisture, **child-resistant**, labeled with dose, ingredients, expiration, warnings
8. **Distribution** — temperature-controlled where needed

Product types: edibles (baked goods, gummies, chocolates, beverages), tinctures and capsules, topicals (creams, balms), and **transdermal patches** (extended release into the bloodstream).

> Dosing accuracy is the industry's big challenge — that's why lab testing and labels matter so much at the counter.`,
      },
    ],
    quiz: [
      { q: 'Which extraction method leaves no solvent residue and needs no purging?', options: ['Butane', 'Ethanol', 'Supercritical CO₂', 'Propane'], answer: 2, why: 'Supercritical CO₂ is non-toxic and leaves no residual solvent, so it doesn\'t require purging.' },
      { q: 'Rosin is made by…', options: ['Soaking flower in butane', 'Applying heat and pressure to flower or bubble hash', 'Freezing distillate', 'Mixing kief with ethanol'], answer: 1, why: 'A rosin press applies heat and pressure to squeeze out resinous sap — solventless.' },
      { q: 'What does decarboxylation do?', options: ['Removes waxes', 'Converts THCA to active THC with heat', 'Adds flavor', 'Freezes trichomes'], answer: 1, why: 'Decarboxylation heats the extract to activate cannabinoids, e.g., converting THCA to THC.' },
      { q: 'Why is homogenization important in an edible?', options: ['It makes it sweeter', 'It spreads cannabinoids evenly for consistent dosing', 'It removes THC', 'It speeds up onset'], answer: 1, why: 'Homogenization ensures even distribution of cannabinoids for consistent dosing.' },
      { q: 'Which product is made by separating trichomes in ice water?', options: ['Shatter', 'Bubble hash', 'Distillate', 'Budder'], answer: 1, why: 'Ice water hash (bubble hash) is made by agitating cannabis in ice-cold water to separate trichomes.' },
      { q: 'Winterization removes…', options: ['THC', 'Fats, waxes, and lipids', 'Terpenes only', 'Water'], answer: 1, why: 'Winterization removes unwanted fats, waxes, and lipids by dissolving in alcohol and chilling.' },
    ],
  },

  {
    id: 'tr-flower',
    track: 'training',
    title: 'Products: Flower & Pre-Rolls',
    minutes: 7,
    icon: 'ti-leaf',
    summary: 'THC vs. CBD flower, indica/sativa/hybrid, potency ranges, how flower is sold in NY, and the gear people use.',
    source: 'Training Manual Tab 9 — Cannabis Flower',
    sections: [
      {
        heading: 'What THC flower is',
        body: `**THC flower** is the dried and cured flower of a high-THC cultivar (strain). It's the most common product in a dispensary and produces THC's intoxicating effects when smoked or vaporized.

- Most THC flower has **1% CBD or less**, but some cultivars (like **AC/DC**) can have up to 20% CBD and 5% or less THC.
- Hemp-derived CBD flower is legally defined as **0.3% THC or less** — a different product.

**Indica vs. sativa vs. hybrid:** conventional wisdom says indicas relax and sativas energize, but that's **far from certain**. The **whole compound profile** (cannabinoids + terpenes) shapes the experience — and the best way to know is to try it and take notes.

You'll hear lots of nicknames — bud, ganja, herb, kush, loud, nug, zaza… a legacy of the coded language of prohibition.`,
      },
      {
        heading: 'Potency and how it\'s sold',
        body: `- Flower typically ranges **10%–30% THC** (outliers exist). Potency depends on strain, growing, harvesting, and storage.
- Lower tolerance / subtler experience: about **10–20%**. Higher tolerance / more intense: **20–30%+**.

**At a NY dispensary like Domes:** prepackaged in **3.5 g (eighth), quarter, half, and one-ounce** sizes, from "popcorn" smalls to premium trimmed buds. **Pre-rolls** come as singles and multi-packs, including **infused** options and **moonrocks** (flower rolled in concentrate and kief).

Customers can order online for pickup, use our **self-checkout kiosks**, get help from a budtender, or order delivery.

> **NY purchase limit:** adults **21+** can buy up to **3 ounces of flower** and up to **24 grams of concentrate.**`,
      },
      {
        heading: 'Ways to consume flower',
        body: `- **Joints and blunts:** classic, slow and even burn, easy to share ("puff, puff, pass").
- **Bowls (pipes):** small glass pipes; many have a **carb** hole you cover while lighting, then release to clear.
- **Bongs:** water-filtered; the water **cools the smoke** and reduces harshness; the **slider** holds the bowl.
- **Bubblers:** between a bowl and a bong — water-cooled but portable.
- **One-hitters:** small, for one or two quick hits on the go.
- **Portable and desktop vaporizers:** heat without combustion; always check the device is flower-compatible.
- **DIY edibles:** flower must be **decarboxylated** (baked low and slow) first, or eating it won't do much.`,
      },
      {
        heading: 'Keeping flower fresh',
        body: `Flower degrades from **UV light, oxygen, moisture, and heat.** Store it in an **airtight container** in a **cool, dry, dark** place. Don't leave ground flower sitting in a grinder — it goes stale fast.`,
      },
    ],
    quiz: [
      { q: 'What is the NY purchase limit for flower?', options: ['1 ounce', '3 ounces', '5 ounces', 'No limit'], answer: 1, why: 'Adults 21+ may purchase up to three ounces of flower and up to 24 grams of concentrate.' },
      { q: 'A customer says "I only want indica so I won\'t be energized." What\'s the most accurate guidance?', options: ['Indica always relaxes you', 'Indica/sativa is a rough guide; the whole cannabinoid and terpene profile shapes the experience', 'Sativa is stronger', 'It doesn\'t matter at all'], answer: 1, why: 'Conventional wisdom may sometimes be right, but the compound profile as a whole is a better indicator.' },
      { q: 'What is a "moonrock"?', options: ['A type of edible', 'Flower rolled in concentrate and kief', 'A CBD-only bud', 'A vape cartridge'], answer: 1, why: 'Moonrocks are flower rolled in concentrate and kief.' },
      { q: 'Why does a bong give a smoother hit?', options: ['It uses less flower', 'Water cools the smoke and reduces harshness', 'It filters out THC', 'It\'s made of glass'], answer: 1, why: 'The water serves to cool down the smoke and reduce the harshness of the hit.' },
      { q: 'What is the typical THC range for flower?', options: ['1–5%', '10–30%', '50–70%', '85–99%'], answer: 1, why: 'THC flower typically ranges in potency from 10 to 30 percent.' },
      { q: 'Best storage advice for a customer\'s flower?', options: ['In the grinder, ready to go', 'Airtight container in a cool, dry, dark place', 'On a sunny windowsill', 'In the freezer in a paper bag'], answer: 1, why: 'Store in an airtight container and place it in a cool, dry, dark place.' },
    ],
  },

  {
    id: 'tr-vapes-concentrates',
    track: 'training',
    title: 'Products: Vapes & Concentrates',
    minutes: 8,
    icon: 'ti-droplet',
    summary: '510 vs. all-in-one vs. pods, what\'s inside a cart, the major concentrate types, and how to store them.',
    source: 'Training Manual Tab 9 — Vapes, Concentrates',
    sections: [
      {
        heading: 'Vape cart types',
        body: `- **510-thread:** the industry standard; fits a wide range of batteries. Most carts are 510 unless stated otherwise.
- **All-in-one (disposable):** battery and cart in one unit; pre-charged (some rechargeable). Great for occasional consumers who don't want another battery.
- **Pods:** proprietary systems (like Keurig for coffee) — not compatible with 510 batteries. Brands control quality/authenticity (e.g., PAX Era's authenticity detection), some with apps for temperature control.

**How they work:** a battery powers a heating element that turns extract into vapor. Some batteries have a button; buttonless ones activate when you inhale.

**What customers weigh:** discretion, extract type, flavor/terpenes, strain-specific vs. straight THC, brand reputation, battery compatibility, and open vs. closed systems.`,
      },
      {
        heading: 'What\'s inside the cart',
        body: `- **Distillate:** liquid, nearly pure THC.
- **Live resin:** from **fresh frozen** cannabis; keeps most of the source strain's cannabinoids and terpenes.
- **Live rosin:** **solventless**, same cannabinoids and terpenes as the source strain.
- **CO₂ oil:** extracted with carbon dioxide.
- **THCa diamonds:** up to 99% pure THCa (becomes THC when heated).

Vapes are **more potent than flower** — customers may need much less. Effects are felt in about **15 minutes**. Odor is minimal and doesn't linger (no combustion), though flavored vapes smell like their flavor.

**Storage:** upright, **room temperature (avoid below 50°F or above 80°F)**, disconnected from the battery, away from light. If a cart is **more than a year old**, consider replacing it.`,
      },
      {
        heading: 'Concentrates',
        body: `Concentrates have far more THC than flower — **upwards of 85%** vs. flower's 15–30%.

- **Budder/badder:** whipped hydrocarbon extract; creamy; ~80–90% THC.
- **Crumble:** dried, flaky hydrocarbon extract; 90%+.
- **Diamonds:** crystalline THCA, ~99.9% pure.
- **Hash:** compressed trichomes; one of the oldest concentrates.
- **Kief:** the powder in the bottom of a grinder; sprinkle on flower or press into hash.
- **Live resin:** fresh-frozen extract, sold by strain name.
- **Oil / BHO:** thick, full-spectrum, ~90%.
- **Rosin:** solventless, from bubble hash; 60–90%, terpene-rich.
- **Sauce:** high-terpene full-spectrum extract; ~60% (cannabinoids crystallized out into diamonds).
- **Shatter:** glass-like sheets; often 90%+.

Same extract, different texture: poured on a sheet and chilled = **shatter**; whipped = **badder**.

> **Oil is not a tincture.** Tinctures are extract in a carrier oil and are taken **by mouth — never vaped**.`,
      },
      {
        heading: 'Using and storing concentrates',
        body: `- **Dab rig** with a nail heated by torch or e-nail; dab pens and concentrate-compatible vaporizers make it simpler.
- **Add to flower:** kief, hash, or crumble in a joint or bowl.
- Not every concentrate suits every device — check the manual.
- **"Dabs"** are extracts used in a rig; **"concentrates"** is the broader category that also includes kief and hash.

**Licensed only:** dispensary concentrates have passed **state-mandated testing**; check the package QR code for lab results. Unlicensed products risk residual solvents and contaminants.

**Storage:** airtight, dark, cool, and dry.`,
      },
    ],
    quiz: [
      { q: 'A customer has a battery from a smoke shop and wants a cart that fits. Which type?', options: ['Pod', '510-thread', 'All-in-one', 'Any of them'], answer: 1, why: '510-thread carts are the universal standard and fit a wide range of batteries; pods are proprietary.' },
      { q: 'What is live resin made from?', options: ['Dried, cured flower', 'Fresh frozen cannabis', 'Hemp', 'Kief only'], answer: 1, why: 'Live resin is a "live" extract made with fresh frozen cannabis flower.' },
      { q: 'A customer asks if they can put a tincture in their vape. You say:', options: ['Yes, it\'s the same as oil', 'No — tinctures are taken orally and should not be vaped', 'Only half a dropper', 'Only CBD tinctures'], answer: 1, why: 'Tinctures are extract in a carrier oil; they should not be vaped but taken orally.' },
      { q: 'How should vape carts be stored?', options: ['In a hot car', 'Upright, at room temperature, away from light, disconnected from the battery', 'In the freezer', 'Lying flat on a windowsill'], answer: 1, why: 'Store upright, at room temp (50–80°F), separate from the battery, and away from light.' },
      { q: 'Which concentrate is solventless?', options: ['Shatter', 'Budder', 'Rosin', 'BHO'], answer: 2, why: 'Rosin is pressed from bubble hash with heat and pressure — no solvents.' },
      { q: 'About how fast do vape effects typically begin?', options: ['Within about 15 minutes', '1–2 hours', '4 hours', 'The next day'], answer: 0, why: 'You can expect to experience effects within about 15 minutes of inhaling.' },
    ],
  },

  {
    id: 'tr-edibles-more',
    track: 'training',
    title: 'Products: Edibles, Beverages, Tinctures & Topicals',
    minutes: 8,
    icon: 'ti-candy',
    summary: 'How each is absorbed, onset and duration, the NY 100 mg package rule, dosing a tincture, and topical vs. transdermal.',
    source: 'Training Manual Tab 9 — Gummies, Beverages, Tinctures, Topicals',
    sections: [
      {
        heading: 'Gummies and edibles',
        body: `- In New York, a **package of edibles can't contain more than 100 mg THC total**; servings are usually **5 mg or 10 mg** (microdoses are growing).
- Edibles go through the digestive system and **liver** ("first-pass effect"), where THC becomes **11-hydroxy-THC** — more potent and longer-lasting.
- That's why edibles often **feel stronger** than smoking. Inhaled THC takes about 15 minutes and lasts 2–3 hours; edibles take **30 minutes to 2 hours** to kick in and last much longer.
- Experience varies with tolerance, metabolism, what you've eaten, and mindset.
- All licensed products are tested for **potency, contaminants, mycotoxins, heavy metals, and water activity**. Hemp-derived CBD gummies sold outside dispensaries often aren't held to the same standards.`,
      },
      {
        heading: 'Beverages',
        body: `Cannabis drinks use **water-soluble THC** (THC is naturally fat-soluble, which used to make drinks hard to produce).

- Absorbed through the mouth, esophagus, and stomach → **faster onset** than most edibles.
- Popular as a **social alternative to alcohol** ("California sober") and for discreet, sip-at-your-own-pace use.`,
      },
      {
        heading: 'Tinctures',
        body: `Liquid cannabis extract in a **carrier oil** (often MCT from coconut), made from **decarboxylated** cannabis. Available with THC, CBD, CBG, CBN, and more.

- Hold under the tongue **at least 30 seconds**, then swallow the rest.
- **Sublingual** absorption → onset often **10–15 minutes**; the swallowed part works like an edible → effects can last **up to ~4 hours**.
- Dropper bottles make **precise, adjustable dosing** easy; no smell, no gear; can be added to food or drinks.

**Dosing math:** total mg of THC in the bottle ÷ bottle size in mL = **mg per full dropper (1 mL)**. Example: 300 mg in a 30 mL bottle = 10 mg per dropper.`,
      },
      {
        heading: 'Topicals and transdermals',
        body: `Lotions, balms/salves, infused oils, roll-ons, bath soaks, and patches applied to the skin.

- Regular topicals **don't enter the bloodstream** → **non-intoxicating** when used as directed. They interact with cannabinoid receptors in the skin.
- **Transdermal** products (most patches) **do enter the bloodstream** — they *can* produce THC's effects. Always check the label.
- Use: clean, dry skin; spot-test first; wash hands after; avoid eyes and cuts. Effects in about 15 minutes to an hour.
- Ingredients often include terpenes (myrcene, limonene, linalool), carrier oils (coconut, jojoba, hemp seed), and moisturizers (shea, cocoa butter, beeswax).
- Check ingredients for allergies.

> **Compliance:** describe how a product works and what customers *report* — never promise it will treat or relieve a condition. No medical claims.`,
      },
    ],
    quiz: [
      { q: 'What is the maximum total THC in a package of edibles in New York?', options: ['50 mg', '100 mg', '250 mg', '1,000 mg'], answer: 1, why: 'In New York, a package of edibles cannot contain more than 100 mg of THC in total.' },
      { q: 'Why do edibles often feel stronger than smoking?', options: ['They contain more THC', 'The liver converts THC to 11-hydroxy-THC, which is more potent and longer-lasting', 'They\'re absorbed faster', 'They have no terpenes'], answer: 1, why: 'THC is transformed into 11-hydroxy-THC during the first-pass effect.' },
      { q: 'A tincture has 600 mg THC in a 30 mL bottle. How much is in one full dropper (1 mL)?', options: ['10 mg', '20 mg', '30 mg', '60 mg'], answer: 1, why: '600 mg ÷ 30 mL = 20 mg per mL (one full dropper).' },
      { q: 'Which topical product can enter the bloodstream and potentially produce a high?', options: ['Body lotion', 'Balm', 'Transdermal patch', 'Bath soak'], answer: 2, why: 'Transdermal topicals enter the bloodstream; regular topicals do not.' },
      { q: 'Why do THC beverages tend to kick in faster than gummies?', options: ['They\'re carbonated', 'They use water-soluble THC absorbed through the mouth, esophagus, and stomach', 'They have more THC', 'They skip the stomach entirely'], answer: 1, why: 'Water-soluble THC absorbs through mouth, esophagus, and stomach tissues as you drink.' },
      { q: 'A customer asks if a THC lotion will cure their arthritis. The compliant answer is:', options: ['"Yes, it works great for that."', 'Explain how topicals work and what customers report, without promising it will treat a condition — suggest they talk to their doctor', '"Only if you use the whole jar."', '"No, cannabis doesn\'t do anything."'], answer: 1, why: 'Never make medical claims or promises. Share factual product information and suggest consulting a healthcare professional.' },
    ],
  },

  {
    id: 'tr-consumption',
    track: 'training',
    title: 'Consumption Methods & Cheat Sheet',
    minutes: 6,
    icon: 'ti-list-details',
    summary: 'Ten ways to consume cannabis — onset, pros, cons — plus how to help a customer choose.',
    source: 'Training Manual Tab 10 — Consumption Methods; Passport Cheat Sheet',
    sections: [
      {
        heading: 'The cheat sheet',
        body: `- **Smoking** — ✓ rapid onset, easy to control dose · ✗ health risks from combustion, odor, secondhand smoke
- **Vaporizing** — ✓ fewer toxins, discreet, flavorful · ✗ costly devices, maintenance, additive concerns
- **Edibles** — ✓ long-lasting, discreet, no inhalation · ✗ **delayed onset (30 min–2 hrs)**, dosing challenges
- **Tinctures & sublinguals** — ✓ fast sublingual onset, precise dosing · ✗ taste, cost
- **Topicals** — ✓ localized, non-psychoactive · ✗ limited effects, variable absorption
- **Transdermal patches** — ✓ sustained release, discreet · ✗ slow onset, skin irritation
- **Dabbing** — ✓ high potency, immediate effects · ✗ complexity, burn/safety risks, tolerance buildup
- **Capsules & pills** — ✓ convenient, precise dose, no taste · ✗ delayed onset, less flexible dosing
- **Inhalers & nebulizers** — ✓ precise dosing, fast onset · ✗ cost, availability
- **Suppositories** — ✓ rapid absorption, alternative route · ✗ invasive, limited research`,
      },
      {
        heading: 'Helping a customer choose',
        body: `Consider:
- **Health:** respiratory issues may rule out inhalation; digestive issues can affect edibles.
- **Onset and duration:** quick effects → inhalation; longer-lasting → edibles or patches.
- **Lifestyle:** discreet options for social or work settings.
- **Taste and smell** preferences.
- **Legal/availability** factors.

> Recommend customers consult a healthcare professional, especially if they have health conditions, take medications, or are new to cannabis.`,
      },
    ],
    quiz: [
      { q: 'Which method has the biggest risk of accidental overconsumption because of delayed onset?', options: ['Smoking', 'Edibles', 'Vaping', 'Topicals'], answer: 1, why: 'Edibles\' delayed onset (30 minutes to 2 hours) increases the risk of overconsumption.' },
      { q: 'A customer doesn\'t want to smoke and wants something long-lasting and discreet. Which fits best?', options: ['Dabbing', 'Edibles or capsules', 'A bong', 'A joint'], answer: 1, why: 'Edibles and capsules are long-lasting, discreet, and avoid inhalation.' },
      { q: 'Which method is generally non-psychoactive?', options: ['Topicals', 'Dabbing', 'Edibles', 'Inhalers'], answer: 0, why: 'Topicals provide localized effects and generally don\'t produce psychoactive effects.' },
      { q: 'What\'s a disadvantage of dabbing?', options: ['Slow onset', 'Complexity and burn/safety risks', 'Low potency', 'No flavor'], answer: 1, why: 'Dabbing requires specialized equipment and knowledge and poses burn risks.' },
      { q: 'A customer wants the fastest-acting option. Which category fits?', options: ['Capsules', 'Inhalation (smoking/vaping)', 'Transdermal patch', 'Edibles'], answer: 1, why: 'Quick effects suggest inhalation; patches and edibles are slower.' },
    ],
  },

  {
    id: 'tr-dosage-storage',
    track: 'training',
    title: 'Dosage, Potency & Storage',
    minutes: 7,
    icon: 'ti-gauge',
    summary: 'Start low and go slow, factors that change a dose, risks and interactions, and how to store each product type.',
    source: 'Training Manual Tab 10 — Dosage & Potency; Storage & Handling',
    sections: [
      {
        heading: 'Potency and what changes a dose',
        body: `- **THC** is the primary psychoactive compound — from ~5% in low-potency flower up to ~90% in concentrates.
- **CBD** is non-psychoactive and can **soften THC's effects**; higher CBD:THC ratios tend to feel milder.
- Factors: **tolerance**, **body weight and metabolism**, **method** (inhaled = minutes; oral = 30 min–2 hrs and longer-lasting; sublingual = faster than edibles; topicals = local), and **set and setting** (mood and environment).`,
      },
      {
        heading: 'Start low, go slow',
        body: `Especially for new consumers:
- **Inhalation:** 1–2 puffs, then **wait several minutes** before more.
- **Edibles:** start with **2.5–5 mg THC** and **wait at least 2 hours** before taking more.
- **Microdosing:** very small amounts for subtle effects.

**Risks of too much:** anxiety, paranoia, panic; increased heart rate, dizziness, impaired coordination. Over time: tolerance and possible dependence.

**Interactions:** cannabis + **alcohol** intensifies impairment. Cannabis may interact with **medications** — customers should ask their healthcare provider.

**Use caution / talk to a professional:** youth (developing brains — and 21+ only in NY), **pregnant or nursing** individuals (generally advised to avoid), and people with a history of mental health conditions.`,
      },
      {
        heading: 'Storage and handling basics',
        body: `Cannabis degrades with **light, heat, air, and moisture**.

- **Temperature:** cool, about **60–70°F**. Avoid heat; freezing can make trichomes brittle.
- **Light:** opaque or amber containers, dark place.
- **Humidity (flower):** **55–65% RH** — too high grows mold, too low dries it out. Humidity packs help.
- **Air:** airtight containers; vacuum seal for long-term.
- **Containers:** glass jars for flower; avoid metal and non-food-grade plastic. **Child-resistant** packaging at home.
- **Handling:** clean hands or gloves; tongs for flower; don't crush.

By product: concentrates cool and in silicone/glass; edibles per food instructions, clearly labeled and **separate from regular food**; tinctures in dark glass; topicals sealed; capsules dry.

**At the store:** lock it up, track inventory, audit regularly, and rotate **first-in, first-out (FIFO)**. Don't flush cannabis — dispose per local rules.`,
      },
    ],
    quiz: [
      { q: 'What\'s the standard starting dose for an edible for a new consumer?', options: ['2.5–5 mg THC, then wait at least 2 hours', '20 mg', '50 mg', 'Half the package'], answer: 0, why: 'Start with 2.5 to 5 milligrams of THC and wait at least 2 hours before consuming more.' },
      { q: 'A customer plans to drink alcohol with their edible. What should you share?', options: ['Nothing', 'Combining cannabis with alcohol can intensify impairment', 'Alcohol cancels out THC', 'It speeds up onset safely'], answer: 1, why: 'Combining cannabis with alcohol can intensify impairment and increase the risk of adverse effects.' },
      { q: 'What does CBD tend to do when combined with THC?', options: ['Doubles the high', 'Can modulate/soften THC\'s effects', 'Nothing at all', 'Makes it work faster'], answer: 1, why: 'CBD is non-psychoactive and can modulate the effects of THC.' },
      { q: 'What humidity range is ideal for storing flower?', options: ['20–30%', '55–65%', '80–90%', '0%'], answer: 1, why: 'Maintain relative humidity between 55% and 65% for cannabis flower.' },
      { q: 'What does FIFO mean for stock rotation?', options: ['Fast in, fast out', 'First-in, first-out: use older products first', 'Freeze it, find it out', 'Final inventory, final order'], answer: 1, why: 'Use older products first to maintain freshness (first-in, first-out).' },
    ],
  },

  {
    id: 'tr-customer-service',
    track: 'training',
    title: 'Customer Service Excellence',
    minutes: 9,
    icon: 'ti-mood-heart',
    summary: 'Listening, needs assessment, compliant recommendations, upselling and cross-selling without pressure, and handling challenges.',
    source: 'Training Manual Tab 11; Passport — Customer Service Excellence 101',
    sections: [
      {
        heading: 'Communicate',
        body: `**Active listening:** eye contact, nods and "I see," and **don't interrupt**.

**Empathy:** put yourself in their shoes and acknowledge feelings. *First-timer Alex looks anxious → "Welcome, Alex! I know trying something new can be overwhelming. I'm here to help you find what you need."*

**Clear, informative dialogue:** simple language, no jargon, be concise, check for understanding, and invite questions.

**Trustworthy & consistent:** honest recommendations, keep customer information private, and make every visit meet the same high standard. Remember regulars: *"Welcome back, Patricia! Last time you liked the lavender tincture — looking for something similar?"*`,
      },
      {
        heading: 'Assess needs',
        body: `**Ask open-ended questions:**
- "What brings you in today?"
- "Can you tell me about your previous experiences with cannabis?"
- "What kind of experience are you hoping for?"

Avoid leading questions — let them tell you.

**Tailor to the person:** desired experience, preferred consumption method, and experience level. **Provide options** — a few products that fit, with pros and cons — so they can make an informed choice.

*Jordan doesn't want to smoke and wants something discreet → offer edibles or capsules and explain onset and what to expect.*`,
      },
      {
        heading: 'Recommend — compliantly',
        body: `Watch for cues: what they mention, what they ask, what they keep picking up, and their expressions.

> **Never make medical claims or promises.** You can say what a product is, how it works, its cannabinoid/terpene profile, and what **customers commonly report** — not that it will treat, cure, or relieve a condition. If someone mentions a health condition or medication, suggest they talk with their healthcare provider.

- Instead of "This will help you sleep" → "A lot of customers pick this one for winding down in the evening."
- Instead of "This cream fixes muscle pain" → "This is a topical — it stays local and isn't intoxicating. People often use it after workouts."
- Instead of "CBD treats anxiety" → "This one is CBD-rich, so it's non-intoxicating; customers describe it as mellow."`,
      },
      {
        heading: 'Upsell, cross-sell, accept gracefully',
        body: `- **Upselling:** a higher-quality or better-value option for a little more spend, with a clear reason why. *"We just got a gourmet edible with precise dosing — might be a nicer experience."*
- **Cross-selling:** complementary items. *Vape cart → "We have compatible batteries on sale if you want a backup."* *Dry herb vaporizer → a grinder.*
- **Suggest, don't push.** Present add-ons as helpful tips; if they hesitate, drop it.
- **Accept choice gracefully, no pressure, with gratitude:** *"Absolutely, I understand. If you ever want to explore more, we're here."*
- **Go the extra mile:** educational info, loyalty and promotions, dosing guidance for a first-time edible, invite them to call with questions.`,
      },
      {
        heading: 'When it gets hard',
        body: `- **Stay calm:** steady tone, let them finish.
- **Show understanding:** "I understand how that could be frustrating." Apologize when appropriate.
- **Find a solution:** offer alternatives; ask, "What would feel like a good resolution?"
- **Escalate to a Team Lead** for: **complaints, exchanges/returns, orders over $500, and ANY TIME YOU'RE CONFUSED.**

**Professional & respectful:** dress code, hygiene, punctuality; treat everyone equally, use inclusive language, and adapt communication (e.g., written notes for a customer who uses sign language).`,
      },
    ],
    quiz: [
      { q: 'Which is an open-ended needs question?', options: ['"Do you want indica?"', '"What brings you in today?"', '"Is that everything?"', '"You want the cheapest one, right?"'], answer: 1, why: 'Open-ended questions like "What brings you in today?" let customers express their needs without leading them.' },
      { q: 'Which statement is compliant?', options: ['"This strain will cure your insomnia."', '"A lot of customers pick this one for winding down in the evening."', '"This CBD treats anxiety."', '"This cream fixes back pain."'], answer: 1, why: 'Describe what customers commonly report; never promise to treat or cure a condition.' },
      { q: 'A customer declines your add-on suggestion. Best response?', options: ['Ask again at checkout', 'Explain why they\'re wrong', '"Absolutely, I understand — we\'re always here if you want to explore more."', 'Say nothing and look annoyed'], answer: 2, why: 'Accept their choice gracefully, with no pressure and gratitude.' },
      { q: 'A customer is buying a vape cart. A good cross-sell is…', options: ['A second identical cart at full price', 'A compatible battery', 'A different store\'s product', 'Nothing — never cross-sell'], answer: 1, why: 'Cross-selling suggests complementary items, like a compatible battery.' },
      { q: 'When should you escalate to a Team Lead?', options: ['Only for robberies', 'Complaints, exchanges/returns, orders over $500, and any time you\'re confused', 'Never — handle it yourself', 'Only if the customer asks'], answer: 1, why: 'The Passport lists: complaint, exchange/return, orders over $500, ANY TIME YOU\'RE CONFUSED.' },
      { q: 'A customer mentions they take a blood pressure medication. What should you do?', options: ['Recommend a high-CBD product to "fix" it', 'Suggest they check with their healthcare provider about cannabis and their medication', 'Ignore it', 'Tell them cannabis is always safe'], answer: 1, why: 'Advise customers to consult healthcare professionals, especially those on medication.' },
    ],
  },

  {
    id: 'tr-product-safety',
    track: 'training',
    title: 'Cannabis Product Safety & Responsibility',
    minutes: 8,
    icon: 'ti-shield-half',
    summary: 'OCM-required training: labeling, safe handling, storage and inventory, consumer safety, recalls, NY rules, and incidents.',
    source: 'Training Manual Tab 7 — OCM Product Safety & Responsibility (Regs Part 125.5)',
    sections: [
      {
        heading: 'Products and labels',
        body: `Know the product types (flower, concentrates, edibles, topicals, tinctures/sublinguals) and how to read a label:
- **THC vs. CBD** content and their different effects
- **Cannabinoid percentages and serving sizes**
- **Batch numbers** — used to trace a product's origin and testing (and for recalls)

Educate on appropriate dosing and the risks of overconsumption — especially with **edibles and concentrates**. Teach **start low, go slow.**

> Also complete the official OCM video course and attestation listed in your Passport.`,
      },
      {
        heading: 'Safe handling and storage',
        body: `**Hygiene:** wash hands before handling product; use gloves when needed; avoid direct contact with product customers will consume.

**Inspect** for mold, foreign objects, or degradation. **Document and report** product-safety complaints to management. Handle returns (if allowed) per state rules.

**Storage:** cannabis must be kept in **secure, locked** areas; cool and dry; separate from non-cannabis items; in sealed, labeled containers, out of direct sunlight, child-resistant when required.

**Inventory:** follow NY tracking rules (Metrc), reconcile inventory regularly to prevent **diversion or loss**, and keep batch records for recalls.`,
      },
      {
        heading: 'Consumer safety and recalls',
        body: `- **Only adults 21+** may purchase. **Verify every customer's age with valid ID.**
- Advise customers with medications or health conditions to consult a healthcare professional.
- Educate about the risks of **driving or operating machinery** after consuming.
- If a customer suspects contamination, faulty packaging, or has an adverse reaction → **report it**.
- **Recalls:** follow NYS guidelines — notify customers and **pull affected product from sale**.`,
      },
      {
        heading: 'NY rules and sales responsibility',
        body: `- Comply with state and local rules on **packaging (child-resistant), labeling (dosage, health warnings, test results), marketing, and sales.**
- **Prohibited:** selling to anyone under 21, consuming cannabis on dispensary premises, and false or misleading advertising.
- When selling: verify age, explain effects, **onset times**, and responsible use in clear, factual language; cover dosing, **safe storage at home**, and possible side effects.
- **No medical advice. Don't prescribe cannabis for health conditions.**`,
      },
      {
        heading: 'Adverse reactions and incidents',
        body: `**Recognize the signs** of overconsumption (anxiety, paranoia, dizziness, nausea, increased heart rate) or an allergic reaction.

Help the customer stay calm and hydrated in a calm space; **get a Lead**; call for medical help if it's serious.

**Report** adverse reactions to management and record them. **Product-related incidents are reported to the NY Office of Cannabis Management.** Keep records of complaints, returns, and safety concerns for regulatory inspection.`,
      },
    ],
    quiz: [
      { q: 'What is a batch number used for?', options: ['Pricing', 'Tracking a product\'s origin and testing, including recalls', 'Loyalty points', 'Nothing'], answer: 1, why: 'Batch numbers track product origins and testing and support recalls.' },
      { q: 'A product in the vault has visible mold. What do you do?', options: ['Sell it at a discount', 'Don\'t sell it — pull it and report it to management', 'Wipe it off', 'Mix it with other product'], answer: 1, why: 'Inspect products for contamination and report safety issues; never sell contaminated product.' },
      { q: 'A customer looks about 19 and says they left their ID in the car. What now?', options: ['Sell — they look close enough', 'No sale without valid ID verifying they\'re 21+', 'Sell only a small amount', 'Ask a coworker to vouch'], answer: 1, why: 'Verify all customers\' age (21+) using valid identification.' },
      { q: 'Who must product-related incidents be reported to (beyond management)?', options: ['The landlord', 'The NY Office of Cannabis Management', 'The brand\'s social media', 'No one'], answer: 1, why: 'Report product-related incidents to the New York Office of Cannabis Management.' },
      { q: 'Which is prohibited at a NY dispensary?', options: ['Child-resistant packaging', 'Consuming cannabis on dispensary premises', 'Explaining onset times', 'Checking ID'], answer: 1, why: 'Prohibited activities include selling to underage individuals and consuming on premises.' },
      { q: 'During a recall, what happens to affected product?', options: ['Sell it quickly before the deadline', 'Remove it from sale and follow notification procedures', 'Move it to the discount shelf', 'Keep selling until it\'s gone'], answer: 1, why: 'Follow NYS recall guidelines: notify customers and remove products from sale.' },
    ],
  },

  {
    id: 'tr-workforce',
    track: 'training',
    title: 'Cannabis Workforce Responsibility',
    minutes: 8,
    icon: 'ti-id',
    summary: 'DOL-required training: preventing underage sales, overconsumption, privacy, impaired driving, history, and the OCM/CCB.',
    source: 'Training Manual Tab 7 — Cannabis Workforce Responsibility (Regs Part 125.5)',
    sections: [
      {
        heading: 'Preventing underage sales and other risks',
        body: `- **Verify 21+ with valid, government-issued ID** — every customer, every time.
- Learn to **spot fake IDs** and know what to do if one seems suspicious (don't sell; get a Lead).
- Selling to minors carries **legal penalties** and risks **license suspension or revocation** — the whole store.
- Watch for **suspicious or illegal activity** (e.g., buying for minors, using on premises) and report it; follow security protocols (cameras, alarms).

> Also complete the official NYS DOL Cannabis Workforce video listed in your Passport.`,
      },
      {
        heading: 'Overconsumption and responsible use',
        body: `**Signs of overconsumption:** dizziness, anxiety, **paranoia**, nausea.

**Respond:** stay calm, offer water and a calm place to rest, encourage them to **stay until they feel safe to leave**, and call medical professionals if needed. Get your Lead.

**Cannabis Use Disorder:** frequent use can lead to dependency. Educate on responsible use and know how to share support resources when someone asks.`,
      },
      {
        heading: 'Privacy and confidentiality',
        body: `- Even where **HIPAA** doesn't apply, protect consumer privacy in every interaction and transaction.
- Securely handle customer ID info, **purchase history**, and any medical information.
- **Never share one customer's information with another customer** or unauthorized staff.`,
      },
      {
        heading: 'Effects on the body and impaired driving',
        body: `- **THC** is psychoactive; **CBD** is not. Lesser-known cannabinoids include **CBN** and **CBG**.
- **Driving under the influence of cannabis is illegal in NY** — fines, license suspension, possible jail. Cannabis impairs **reaction time, coordination, and perception**.
- Operating a **boat/watercraft** under the influence is also illegal.
- Tell customers: never consume before driving or operating heavy machinery.`,
      },
      {
        heading: 'History, stigma, and regulators',
        body: `- Cannabis was criminalized in the early 20th century; the **War on Drugs** disproportionately harmed certain communities.
- Medical legalization began in the 1990s (California); New York and other states have since legalized adult use.
- Be mindful of language and attitudes that perpetuate stigma — support normalization of legal, safe use.

**Office of Cannabis Management (OCM):** regulates licensing, cultivation, processing, distribution, sale, and advertising; monitors compliance and can **suspend or revoke licenses**.

**Cannabis Control Board (CCB):** sets policy for the OCM and **approves all regulations** governing cannabis businesses.`,
      },
    ],
    quiz: [
      { q: 'What\'s the right response to a customer showing signs of overconsumption in the store?', options: ['Ask them to leave immediately', 'Stay calm, offer water and a calm place, encourage them to stay until safe, get a Lead, call medical help if needed', 'Give them a CBD product to "fix" it', 'Ignore it'], answer: 1, why: 'Offer a calm environment and water, encourage them to stay until they feel safe, and call medical professionals if necessary.' },
      { q: 'A customer asks what their friend bought last week. What do you say?', options: ['Look it up and tell them', 'You can\'t share another customer\'s information', 'Tell them if the friend is a regular', 'Only tell them the brand'], answer: 1, why: 'Avoid sharing any personal information with other customers or unauthorized staff.' },
      { q: 'Which agency approves all regulations governing NY cannabis businesses?', options: ['The DMV', 'The Cannabis Control Board (CCB)', 'The FDA', 'The local police'], answer: 1, why: 'The CCB sets policy for the OCM and approves all regulations.' },
      { q: 'What can happen to the store if staff sell to minors?', options: ['Nothing', 'Legal penalties and license suspension or revocation', 'A small fine for the employee only', 'Extra inspections only'], answer: 1, why: 'Consequences of illegal sales include legal penalties and risk of license suspension or revocation.' },
      { q: 'Is it legal to drive under the influence of cannabis in New York?', options: ['Yes, if it\'s legal cannabis', 'No — it\'s illegal, with fines, license suspension, and possible imprisonment', 'Yes, under 10 mg', 'Only for medical patients'], answer: 1, why: 'Driving under the influence of cannabis is illegal in New York.' },
    ],
  },

  {
    id: 'tr-bias',
    track: 'training',
    title: 'Implicit Bias & Cultural Competency',
    minutes: 7,
    icon: 'ti-heart-handshake',
    summary: 'Recognizing unconscious bias, serving every customer equally, inclusion, equity vs. equality, and social equity in cannabis.',
    source: 'Training Manual Tab 7 — Implicit Bias & Cultural Competency (Regs Part 125.5)',
    sections: [
      {
        heading: 'What implicit bias is',
        body: `**Implicit biases** are **unconscious** attitudes or stereotypes that affect our understanding, actions, and decisions. They can be favorable or unfavorable and are often activated **without our awareness** — for example, assumptions based on race, gender, age, or socioeconomic status.

They affect how we see things personally, how we work with colleagues, and **how we serve customers** — sometimes leading to unequal experiences without anyone intending it.

Tools like the **Implicit Association Test (IAT)** can help reveal biases we don't consciously recognize.`,
      },
      {
        heading: 'Bias at the counter',
        body: `Common retail biases:
- **Customer stereotyping** — assuming someone's needs, preferences, or **purchasing power** from appearance, background, or behavior.
- **Service discrepancies** — spending less time with some customers, or offering different recommendations based on how they look.

**Strategies:**
- **Pause and reflect** — question your first reaction: is it based on facts or assumptions?
- **Keep learning** — challenge your biases and seek other perspectives.
- **Build empathy** — try to understand each customer's point of view.`,
      },
      {
        heading: 'Cultural competency and inclusion',
        body: `**Cultural competency** is the ability to understand, appreciate, and interact respectfully with people from different cultures, beliefs, and backgrounds. Our customers are diverse — so are we, and that makes us better at service and stronger in our community.

- Communicate clearly and respectfully; **avoid assumptions**; be open to learning.
- Be prepared to serve customers whose first language isn't English.
- Respect traditions and customs that may shape how people approach cannabis.
- **Inclusion** = every employee and customer feels valued, respected, and empowered — e.g., gender-neutral language, accessible service.
- **Equality** = treating everyone the same. **Equity** = providing resources based on individual needs.`,
      },
      {
        heading: 'Responding, and social equity',
        body: `If you witness bias or discrimination, **report it** to a manager or HR. Everyone should be able to raise concerns **without fear of retaliation**. NY law prohibits discrimination in the workplace (see the EEO module).

**Social equity in cannabis:** New York's cannabis laws aim to promote diversity in ownership and employment and to support communities disproportionately harmed by prohibition. Supporting equity initiatives is part of working in this industry.`,
      },
    ],
    quiz: [
      { q: 'What is implicit bias?', options: ['A conscious, intentional prejudice', 'Unconscious attitudes or stereotypes that affect our decisions', 'A store policy', 'A type of cannabis'], answer: 1, why: 'Implicit biases are unconscious attitudes or stereotypes, often activated without awareness.' },
      { q: 'You assume a customer can\'t afford premium flower because of how they\'re dressed. This is…', options: ['Good intuition', 'Customer stereotyping — an implicit bias to avoid', 'Required by policy', 'Upselling'], answer: 1, why: 'Avoid assumptions about a customer\'s needs or purchasing power based on appearance.' },
      { q: 'What\'s the difference between equity and equality?', options: ['They\'re the same', 'Equality treats everyone the same; equity provides resources based on individual needs', 'Equity is about money only', 'Equality is illegal'], answer: 1, why: 'Equity provides resources based on individual needs; equality treats everyone the same.' },
      { q: 'A good strategy for overcoming implicit bias is…', options: ['Trusting your first impression', 'Pausing and reflecting on whether your reaction is based on facts', 'Serving regulars first', 'Avoiding customers who are different from you'], answer: 1, why: 'Pause and reflect before making assumptions or decisions.' },
      { q: 'You see a coworker treating customers of a certain background differently. What should you do?', options: ['Nothing', 'Report it to a manager or HR', 'Join in', 'Post about it online'], answer: 1, why: 'Employees who witness bias or discrimination should report it to a manager or HR.' },
    ],
  },

  {
    id: 'tr-emergency',
    track: 'training',
    title: 'Emergency Preparedness',
    minutes: 9,
    icon: 'ti-alert-triangle',
    summary: 'Evacuation and accessibility, injuries, disturbances, robbery (Calm, Cooperate, Call, Collect, Control), fire, weather, threats, media, and inspections.',
    source: 'Emergency Preparedness Guide (Training Manual Tab 5); Passport — Emergency Preparedness',
    sections: [
      {
        heading: 'First things first',
        body: `- **Know every exit** — including accessible exits — and every **panic button** location.
- Know any **areas of temporary refuge**.
- **In ANY disturbance: ALWAYS get a Lead or Manager, and contact the owners if they're not on site.**
- **Your safety, and that of your coworkers and customers, is the number one priority.**`,
      },
      {
        heading: 'Evacuating everyone',
        body: `- Identify yourself as an employee (show your badge). **Ask** if someone needs help — don't assume, and speak to the person, not just their companion.
- **Blind or low vision:** give specific directions ("the exit is at 3 o'clock"), mention distance and obstacles, **offer your arm** — don't grab theirs.
- **Wheelchairs/scooters:** don't touch or move devices without permission.
- **Service animals:** never touch or distract a working service animal.
- **Do a physical sweep** — people may not hear or understand announcements (deafness, language, alarms, small children). Check restrooms, offices, and refuge areas.
- After evacuating, make sure everyone is out and take a **headcount**.

Evacuation announcement: *"Attention all employees and customers: we are currently experiencing difficulties that require the immediate evacuation of the Dispensary. Please use the main entrance to exit and move away from the building…"*`,
      },
      {
        heading: 'Injuries and disturbances',
        body: `**Injuries:** help the person and prevent further injury; help them get medical attention. **Serious injury (unconsciousness, broken bones): call 911 first**, then alert management. Collect names, what happened, and witness info; photograph the scene **after the injured person has left** (one of the only times photos inside are allowed); fix the hazard.

> If a customer demands an admission of fault or payment: their well-being is our priority, they'll be treated fairly and contacted by our insurance company. **Don't commit to paying medical bills.**

**Disturbances:** don't argue or discuss it on the sales floor — move it to a private room (customers) or the office (employees). Can't resolve it → get management.

**Violence or threats:** try to calm the person; if necessary — and always if an assault occurs — **call the police.**

**Protestors:** may gather outside but not inside. Call police if they block entrances, exits, or traffic, or become violent.`,
      },
      {
        heading: 'Robbery: the five C\'s',
        body: `1. **Stay CALM** — no rapid movements. Activate the silent alarm only if you can do it safely without rapid movement.
2. **COOPERATE** — do exactly as instructed. Don't do anything that could endanger you, coworkers, or customers.
3. **CALL** police **once the robber has left and is out of sight.** Ask witnesses to stay; if they insist on leaving, try to get contact info (if a customer refuses for confidentiality, let them go).
4. **COLLECT** — immediately write notes: appearance, identifying traits, vehicle, plate, direction. **Never put yourself in danger** to get this.
5. **CONTROL** — let only police into the area. **Don't estimate losses** — report only verified losses. Refer media to management.

**Burglary alarm call:** verify with the alarm company, notify management, and **never enter without police.** Don't disturb the scene.

**Gunfire inside:** move people away and out if safe — run away from the gunfire; otherwise hide in an interior space; call 911; stay until police say it's safe. **Outside:** lock doors if safe, move everyone away from windows and doors, call 911.`,
      },
      {
        heading: 'Fire, weather, power, bomb threats',
        body: `**Fire:** a trained employee may use the nearest extinguisher *if safe*. Otherwise, or if sprinklers activate, **evacuate**. Call the fire department (after everyone is out, from outside, if sprinklers haven't auto-notified). Afterward: secure cash and **regulated product**, gather witnesses, protect inventory from water.

**Tornado / sudden severe weather:** move everyone to the lowest level, an interior room, away from windows; crouch or get under something sturdy. **Flood:** raise regulated product off the floor, cover registers. **Snow:** keep fire exits clear; report excessive roof snow to the landlord. **Earthquake:** if inside, don't run out — get under solid support, away from glass and tall objects.

**Power failure:** contact the power company and management. If it'll be long, close the store; if the store will stay dark, dismiss staff before sunset and alert management that the store will be unalarmed.

**Bomb threat by phone:** get as much info as possible — when, where exactly, what it looks like, background noises, speech patterns. Then **call police**; evacuate if they advise. Secure cash and product, lock up, and wait for police. Threats by mail/email go to management; handle suspicious packages carefully.`,
      },
      {
        heading: 'Media and inspectors',
        body: `**Media:** stay calm and courteous. You're **not an authorized spokesperson.** Don't say "no comment" — say you're not authorized and that media contact goes through our authorized representative (the CEO). No cameras inside without approval. Notify management.

**Inspectors** (state regulators like OCM, police, town inspectors):
- **DO:** be professional, **check credentials**, notify management immediately, ask the reason for the visit (and for a copy of any written complaint), escort them, take accurate notes, track requested documents, allow interviews/photos, and make every reasonable effort to facilitate the inspection.
- **DON'T:** volunteer information, admit to a violation, destroy evidence or misrepresent anything, debate, or restage an event.`,
      },
    ],
    quiz: [
      { q: 'During a robbery, when do you call the police?', options: ['Immediately, in front of the robber', 'Once the robber has left and is out of sight', 'Only after counting the drawer', 'Never'], answer: 1, why: 'Contact Police when the robber/burglar has left the Dispensary and is out of sight.' },
      { q: 'What are the robbery steps in order?', options: ['Call, Chase, Collect, Count, Close', 'Calm, Cooperate, Call, Collect, Control', 'Cooperate, Count, Call, Calm, Close', 'Control, Call, Calm, Chase, Count'], answer: 1, why: 'Stay calm, cooperate, call, collect, control — matching the Passport\'s Emergency Preparedness page.' },
      { q: 'Helping a blind customer evacuate, you should…', options: ['Grab their arm and pull', 'Offer your arm and give specific directions like "the exit is at 3 o\'clock"', 'Speak only to their companion', 'Tell them to wait inside'], answer: 1, why: 'Communicate directly, use the clock reference method, and offer your arm — don\'t take theirs.' },
      { q: 'After a robbery, a manager asks how much was taken. You should…', options: ['Give your best guess', 'Not estimate — report only verified cash or inventory loss', 'Say "about $1,000"', 'Ask the customer'], answer: 1, why: 'Do not attempt to estimate cash loss. Report only verified loss.' },
      { q: 'A reporter shows up after an incident. What do you say?', options: ['"No comment."', 'That you\'re not an authorized spokesperson and media contact goes through our authorized representative', 'Give them the full story', 'Invite their camera crew in'], answer: 1, why: '"No comment" should not be used; explain you\'re not authorized and refer them to the authorized representative.' },
      { q: 'An inspector arrives unannounced. Which is a DO?', options: ['Debate their findings', 'Check credentials and notify management immediately', 'Admit to any violations to be helpful', 'Volunteer extra information'], answer: 1, why: 'Be professional, check credentials, and notify management immediately. Don\'t volunteer info, admit violations, or debate.' },
      { q: 'A customer is injured and demands that Domes pay their medical bills. You…', options: ['Promise to pay', 'Say their well-being is our priority, they\'ll be treated fairly and contacted by our insurance company — without committing to payment', 'Tell them it\'s their fault', 'Give them store credit'], answer: 1, why: 'Do not commit to the payment of medical bills; assure fair treatment and insurance contact.' },
    ],
  },
]
