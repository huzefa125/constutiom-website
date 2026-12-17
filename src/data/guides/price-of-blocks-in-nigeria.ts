import type { GuideItem } from "../guide-types";

/**
 * Every figure here is quoted from the source named next to it and checked on 22 November 2026.
 * Derived numbers (blocks per square metre, totals) are our own arithmetic and are labelled as such.
 * Block prices move with cement. Re-check the sources and update `updated` at least every quarter.
 */
export const BLOCK_PRICE_GUIDE: GuideItem = {
  slug: "price-of-blocks-in-nigeria",
  short: "Price of Blocks in Nigeria",
  title: "Price of Blocks in Nigeria (Updated November 2026)",
  // Put the month of the latest price check in the title. Change it only when the prices are re-checked.
  seoTitle: "Price of Blocks in Nigeria Today (Nov 2026): 6 & 9 Inch",
  seoDescription:
    "9-inch blocks cost ₦1,000 and 6-inch ₦850 in Lagos (Nov 2026), ₦450–₦1,400 nationwide. Prices by city, blocks per house and a free block calculator.",
  heroLines: ["PRICE OF BLOCKS IN", "NIGERIA, NOVEMBER 2026"],
  heroText:
    "Current prices for 6-inch and 9-inch sandcrete blocks, how many you need, what a wall really costs, and why the cheapest block can cost you more.",
  image: "/images/service-photos/general-contracts-procurement-3.webp",
  imageAlt: "Blocks stacked on site and ready for the walls",
  published: "2026-11-22",
  updated: "2026-11-22",
  reviewedBy: { name: "Engr. Olaniyan Oluwaseun Wole", credential: "Lead Civil Engineer, COREN Reg. 42,512" },
  cta: "boq",
  blocks: [
    {
      type: "p",
      text: "**A 9-inch sandcrete block costs about ₦650 to ₦1,400 in Nigeria in 2026, and a 6-inch block about ₦450 to ₦1,000**, at the yard before delivery. The latest figures we found, from 20 November 2026, are ₦1,000 for a 9-inch and ₦850 for a 6-inch block in Lagos, and ₦800 and ₦650 in Kano. [Prices by city](#city-prices) are below.",
    },
    {
      type: "p",
      text: "**Last checked: 22 November 2026**, against the published price sources listed at the end of this guide. Block prices follow cement and change month to month, so treat these as a guide and get written quotes from yards near your site.",
    },
    {
      type: "table",
      caption: "2026 at a glance: price per block, sandcrete hollow blocks",
      headers: ["Block", "Typical published range", "Most recent figure"],
      rows: [
        ["9-inch (225mm) hollow block", "₦650 – ₦1,400", "₦1,000 in Lagos, ₦800 in Kano (PlanLab, 20 November 2026)"],
        ["6-inch (150mm) hollow block", "₦450 – ₦1,000", "₦850 in Lagos, ₦650 in Kano (PlanLab, 20 November 2026)"],
        ["Cement, 50kg bag (the main cost in a block)", "₦10,500 – ₦15,000", "₦13,200 in Lagos, ₦10,450 in Kano (PlanLab, 22 November 2026)"],
      ],
      foot: "Prices are per block at the yard, before delivery. Ranges are drawn from the sources in the tables below. These are market estimates, not supplier quotes.",
    },
    {
      type: "note",
      title: "Read this first",
      text: "No official body publishes a national block price. Every figure here comes from a cost-estimating tool, a property or marketplace blog, or a news report. Treat them as a guide to what is reasonable, then **get two or three written quotes** from block yards near your site before you buy.",
    },
    {
      type: "h2",
      id: "how-much",
      text: "How much is a block in Nigeria today (2026)?",
      answer:
        "A 9-inch hollow sandcrete block costs about ₦650 to ₦1,400 in 2026, and a 6-inch block about ₦450 to ₦1,000, depending on city, supplier and quality. The most recent figure we found, from 20 November 2026, puts a 9-inch block at ₦1,000 and a 6-inch block at ₦850 in Lagos.",
    },
    {
      type: "table",
      caption: "Published 2026 block prices, per block",
      headers: ["Source and date", "9-inch hollow", "6-inch hollow", "What to know"],
      rows: [
        ["PlanLab, updated 20 November 2026", "Lagos ₦1,000 (range ₦650 – ₦1,000). Kano ₦800", "Lagos ₦850 (range ₦750 – ₦850). Kano ₦650", "Construction pricing tool. Says its prices are checked every morning. Market rates, not quotes."],
        ["Marketplace.ng, 14 August 2026", "₦550 – ₦700 commonly, up to ₦1,000 or more in some markets", "₦450 – ₦550", "Marketplace blog. Prices are for vibrated blocks. No method stated."],
        ["Nigeria Building Cost, 27 June 2026", "Lagos ₦666. Abuja ₦663. Port Harcourt ₦657. Enugu, Onitsha, Ibadan ₦600 – ₦750", "Not given", "Cost-estimator blog. Says prices on the ground vary by ₦100 – ₦200. No method stated."],
        ["Nigeria Building Cost, 3 February 2026", "Lagos ₦950 – ₦1,400. Abuja ₦850 – ₦1,250. Ibadan, Enugu ₦700 – ₦1,050", "Lagos ₦700 – ₦1,000. Abuja ₦630 – ₦900. Ibadan, Enugu ₦550 – ₦800", "Same publisher as the row above, with much higher figures. No method stated."],
        ["Legit.ng, 27 February 2026", "Kano: up from ₦750 to ₦800 for a 9-inch “special” block", "Not given", "News report quoting a Kano block producer after a cement price rise."],
      ],
      foot: "Sources: planlab.com.ng, marketplace.ng, nigeriabuildingcost.ng and legit.ng. Full links are at the end of this guide.",
    },
    {
      type: "p",
      text: "Two things are worth saying about this table. First, even one publisher gives figures that disagree: Nigeria Building Cost quotes ₦666 for a Lagos 9-inch block in June and ₦950 – ₦1,400 in February. The likely reason is that one figure is a bare yard price and the other includes more, but neither page says. Second, one property blog, Ownkey (July 2026), lists a 9-inch block at ₦120 – ₦200. That is far below every other 2026 source, so we have not used it. Ownkey’s other figures are used in our [cost of building a house guide](/guides/cost-of-building-a-house-in-nigeria).",
    },
    {
      type: "h2",
      id: "nine-inch-price",
      text: "How much is a 9-inch block in Nigeria today?",
      answer:
        "The latest figure we found puts a 9-inch (225mm) hollow sandcrete block at ₦1,000 in Lagos and ₦800 in Kano (PlanLab, 20 November 2026). Across the 2026 sources the range is about ₦650 to ₦1,400 a block at the yard, before delivery. Abuja figures ran from ₦663 (June) to ₦850–₦1,250 (February).",
    },
    {
      type: "h2",
      id: "six-inch-price",
      text: "How much is a 6-inch block in Nigeria today?",
      answer:
        "A 6-inch (150mm) hollow sandcrete block costs about ₦450 to ₦1,000 in 2026. PlanLab put it at ₦850 in Lagos and ₦650 in Kano on 20 November 2026. Marketplace.ng gave ₦450 to ₦550 in August, and Nigeria Building Cost quoted ₦630–₦900 in Abuja and ₦550–₦800 in Ibadan and Enugu in February.",
    },
    {
      type: "p",
      text: "No one publishes a daily national block price, so a figure for “today” is always the most recent dated figure plus a phone call to your yard. Each price above shows the date it was published. Prices for the same block can differ by ₦100 to ₦200 between yards in one city, so the quickest way to today’s price is to ask two or three yards near your site for a written quote that includes delivery. If you also need to know how many blocks your plan takes, a [bill of quantities](/contact?enquiry=boq#contact-form) gives you the count and the cost together.",
    },
    {
      type: "h2",
      id: "city-prices",
      text: "Block prices by city: Lagos, Abuja, Ogun, Ibadan, Port Harcourt, Enugu",
      answer:
        "Lagos is usually the dearest: the latest figures are ₦1,000 for a 9-inch block and ₦850 for a 6-inch (PlanLab, 20 November 2026). Published 2026 figures for a 9-inch block run from ₦663 to ₦1,250 in Abuja and ₦600 to ₦1,050 in Ibadan and Enugu. We found no dated 2026 figure for Ogun State.",
    },
    {
      type: "table",
      caption: "Price per block by city, 2026",
      headers: ["City", "9-inch hollow", "6-inch hollow", "Source and date"],
      rowIds: ["lagos", "abuja", "ogun", "ibadan", "port-harcourt", "enugu", "kano"],
      rows: [
        ["Lagos", "₦1,000 (range ₦650 – ₦1,000). Earlier in 2026: ₦666 (June), ₦950 – ₦1,400 (February)", "₦850 (range ₦750 – ₦850). Earlier: ₦700 – ₦1,000 (February)", "PlanLab, 20 November 2026. Earlier figures: Nigeria Building Cost"],
        ["Abuja (FCT)", "₦663 (June). ₦850 – ₦1,250 (February)", "₦630 – ₦900 (February)", "Nigeria Building Cost, June and February 2026"],
        ["Ogun State", "No dated 2026 figure found", "No dated 2026 figure found", "None of the sources we checked lists Ogun. Ask yards near your site."],
        ["Ibadan (Oyo)", "₦600 – ₦750 (June). ₦700 – ₦1,050 (February)", "₦550 – ₦800 (February)", "Nigeria Building Cost, June and February 2026"],
        ["Port Harcourt (Rivers)", "₦657 (June)", "Not given", "Nigeria Building Cost, June 2026"],
        ["Enugu", "₦600 – ₦750 (June). ₦700 – ₦1,050 (February)", "₦550 – ₦800 (February)", "Nigeria Building Cost, June and February 2026"],
        ["Kano", "₦800", "₦650", "PlanLab, 20 November 2026"],
      ],
      foot: "Per block at the yard, before delivery. Nigeria Building Cost estimates delivery at 5–10% of the block bill. None of these sources gives a 5-inch block price, so we have not printed one.",
    },
    {
      type: "cta",
      title: "Get a block and materials estimate for your plan",
      text: "Send us your drawings and where your land is. We will tell you how many blocks your walls take, what cement and labour add, and what the walls would cost in Compressed Earth Brick instead.",
      offer: "boq",
      context: "Price of blocks in Nigeria",
    },
    {
      type: "h2",
      id: "six-vs-nine",
      text: "What is the difference between a 6-inch and a 9-inch block?",
      answer:
        "The thickness. A 9-inch block is 225mm thick and is generally used for external and load-bearing walls. A 6-inch block is 150mm thick and is generally used for internal partitions. Both have the same face size, so you need the same number per square metre, but a 9-inch block uses more cement and costs more.",
    },
    {
      type: "p",
      text: "A standard Nigerian sandcrete block has a face of 450mm by 225mm. Allowing about 10mm for mortar joints, each block covers about 0.108 square metres of wall, which works out to roughly **9 to 10 blocks per square metre** (our arithmetic). That is the number you need to turn a wall area into a block count. Most published price differences between the two sizes are ₦100 to ₦300 per block, and in the most recent PlanLab figures the gap is ₦150 in Lagos and Kano.",
    },
    {
      type: "h2",
      id: "hollow-vs-solid",
      text: "What is the difference between hollow and solid blocks?",
      answer:
        "A hollow block has open cores through it, and a solid block does not. Hollow blocks are lighter and use less sand and cement, so they cost less and are used for most walls. Solid blocks are heavier and dearer, and are generally used only where the structural drawings call for them, such as walls that carry extra load.",
    },
    {
      type: "p",
      text: "All the prices in this guide are for **hollow** sandcrete blocks, because that is what the published sources quote. None of the 2026 sources we checked gives a dated price for solid blocks, so we have not printed one. Expect a solid block of the same size to cost more than a hollow one, because it contains more material, and ask your yard to quote both. Whether you need solid blocks, and where, is a design decision: follow your structural drawings, not the block yard’s advice. If you do not have drawings yet, our [structural design service](/services/structural-design) can prepare them.",
    },
    {
      type: "h2",
      id: "per-square-metre",
      text: "How much does a square metre of block wall cost?",
      answer:
        "PlanLab’s November 2026 rate for laid 9-inch hollow blockwork is ₦13,450 per square metre in Lagos and ₦10,650 in Kano. For 6-inch blockwork it is ₦12,250 in Lagos and ₦9,700 in Kano. The per-square-metre figure is the better one to compare, because it includes laying, not just the block.",
    },
    {
      type: "table",
      caption: "Cost per square metre of laid blockwork, November 2026",
      headers: ["Wall", "Lagos", "Kano", "Lagos range"],
      rows: [
        ["225mm (9-inch) hollow sandcrete blockwork", "₦13,450", "₦10,650", "₦5,600 – ₦14,500"],
        ["150mm (6-inch) hollow sandcrete blockwork", "₦12,250", "₦9,700", "₦5,950 – ₦12,250"],
      ],
      foot: "Source: PlanLab price book, prices as of 22 November 2026. Plastering and painting are separate.",
    },
    {
      type: "p",
      text: "This is where the price per block can mislead you. At ten blocks per square metre, the blocks themselves make up most but not all of the wall. Mortar, labour, plaster on both faces and wastage come on top. If you are comparing two quotes, ask each supplier or builder for a price per square metre of finished wall, so you are comparing the same thing.",
    },
    {
      type: "h2",
      id: "how-many",
      text: "How many blocks do you need to build a house?",
      answer:
        "One estimate puts a three-bedroom bungalow at about 2,500 to 4,000 nine-inch blocks, plus 5–8% for wastage (Nigeria Building Cost, February 2026). At ₦650 to ₦1,000 a block, that is roughly ₦1.6 million to ₦4 million for blocks alone, before cement for mortar, labour and delivery.",
    },
    {
      type: "table",
      caption: "Worked example: blocks for a three-bedroom bungalow",
      headers: ["Price per block", "2,500 blocks", "4,000 blocks"],
      rows: [
        ["₦650 (lower 2026 figure)", "₦1.63 million", "₦2.6 million"],
        ["₦1,000 (Lagos, November 2026)", "₦2.5 million", "₦4 million"],
        ["₦1,400 (top of the Lagos range)", "₦3.5 million", "₦5.6 million"],
      ],
      foot: "Method: number of blocks × price per block. Block counts are from Nigeria Building Cost (3 February 2026). Totals are our arithmetic and exclude wastage, delivery, mortar and labour.",
    },
    {
      type: "cta",
      title: "How many blocks do you need?",
      text: "Enter your wall lengths, height, doors and windows, and the free block calculator gives you the count for 9-inch and 6-inch walls, with wastage, and the cost at your local price.",
      offer: "calculator",
      context: "Price of blocks in Nigeria",
    },
    {
      type: "p",
      text: "To work out your own count, use our free [block calculator](/construction-tools/block-calculator), or do it by hand: add up the length of every wall, multiply by the wall height to get the area, subtract doors and windows, and multiply by ten. Do this separately for 9-inch and 6-inch walls. Then add 5–8% for broken blocks and cutting. A quantity surveyor will do this from your drawings as part of a bill of quantities, which is more reliable than any rule of thumb. For what the blocks mean for the whole house, see our guide to the [cost of building a house in Nigeria](/guides/cost-of-building-a-house-in-nigeria), and if your budget is fixed, [what ₦20 million can build](/guides/build-a-house-under-20-million-naira-nigeria).",
    },
    {
      type: "h2",
      id: "why-rising",
      text: "Why do block prices keep rising?",
      answer:
        "Because of cement. A 50kg bag rose from about ₦9,300–₦9,700 in January 2026 to ₦10,500–₦11,000 by late February across several states, and PlanLab put it at ₦13,200 in Lagos on 22 November 2026. Block makers pass the rise on: one Kano producer raised 9-inch blocks from ₦750 to ₦800 in February.",
    },
    {
      type: "table",
      caption: "Cement price, 50kg bag, 2026",
      headers: ["Source and date", "Price", "Where"],
      rows: [
        ["Legit.ng (Daily Trust market survey), 27 February 2026", "₦10,500 – ₦11,000, from ₦9,300 – ₦9,700 in January", "Kwara, FCT, Kano, Kaduna, Jigawa. Up to ₦11,500 in parts of Lagos"],
        ["Marketplace.ng, 14 August 2026", "₦11,500 – ₦15,000 and above", "Nigeria, by location and brand"],
        ["PlanLab, 22 November 2026", "₦13,200 (range ₦11,000 – ₦13,200)", "Lagos. Kano ₦10,450"],
      ],
    },
    {
      type: "p",
      text: "Sand, transport and diesel for vibrating machines add to the cost, which is why blocks are usually dearer in Lagos and Abuja than in smaller towns. Nigeria Building Cost estimates delivery at 5–10% of your block bill. The practical lesson is to get quotes close to the date you buy, and to buy in the quantities you will lay soon rather than stockpiling.",
    },
    {
      type: "h2",
      id: "make-or-buy",
      text: "Is it cheaper to mould your own blocks on site?",
      answer:
        "It can be. Nigeria Building Cost (February 2026) puts on-site moulding, labour and materials, at ₦450–₦700 a block in Lagos against ₦950–₦1,400 for pre-made blocks, and says it can save 20–35%. You need machine hire, about ₦150,000–₦400,000, plus space, water, curing time and close supervision of the mix.",
    },
    {
      type: "p",
      text: "The saving disappears if the mix is wrong. Moulding on site gives you control over how much cement goes into each block, which is an advantage only if someone is checking. Hand-moulded blocks generally sell for less than machine-vibrated blocks: Nigeria Building Cost puts the gap at ₦50 – ₦150 per block. Whichever you choose, insist that blocks are cured, kept damp, for the full period before they are laid.",
    },
    {
      type: "h2",
      id: "quality",
      text: "Is the cheapest block really the cheapest?",
      answer:
        "Often not. The Nigerian standard, NIS 87, sets minimum strengths of 2.5 N/mm² for non-load-bearing and 3.45 N/mm² for load-bearing blocks. A 2025 study of ten Abuja factories found only four met 2.5 and none met 3.45. A weak block saves a few naira and can cost you a wall.",
    },
    {
      type: "p",
      text: "Cheap blocks are usually cheap because they contain less cement. The 2025 study in Kaura District, Abuja, measured 28-day strengths between 1.19 and 3.06 N/mm², and none of the factories used the mix the standard calls for. Before you buy in bulk, visit the yard, look at how blocks are cured, and ask for compressive strength test results. A simple field check is to drop a block from waist height onto firm ground: a well-made, cured block should not shatter. It is not a substitute for a lab test, but it will catch the worst. Our article on [how to test block strength](/material-intelligence/block-strength-testing) explains what a laboratory test involves and what to ask a yard.",
    },
    {
      type: "h2",
      id: "interlocking",
      text: "How much do interlocking and earth blocks cost?",
      answer:
        "We did not find a reliable, dated 2026 price for interlocking blocks. One 2026 article quotes ₦600–₦900 a block, but dates those figures to 2023. Interlocking blocks are a different size from sandcrete blocks, so compare the cost per square metre of finished wall, not the price per block.",
    },
    {
      type: "p",
      text: "Unit prices are especially misleading here. A 2020 study in Auchi, Edo State, found a Hydraform earth block at ₦57.85 against ₦168.57 for a sandcrete block, yet the finished walls differed by only about 3.7% per square metre. The interlocking wall’s advantage comes mostly from needing little or no bedding mortar and less plaster. Ipile’s own figure, from our company profile, is a saving of 30–40% of walling cost against sandcrete. That is a company figure; independent Nigerian studies report smaller savings of about 4–12% on the wall. Read more in our comparison of [earth bricks, sandcrete and burnt bricks](/guides/compressed-earth-bricks-vs-sandcrete-vs-burnt-bricks) and our guide to [Compressed Earth Bricks](/compressed-earth-bricks).",
    },
    {
      type: "h2",
      id: "next-steps",
      text: "How do you get the best price on blocks?",
      answer:
        "Work out your block count from your drawings, then get written quotes from two or three yards near your site that include delivery. Ask for strength test results, check curing, and buy in batches close to when you lay them. Compare builders on the cost per square metre of finished wall.",
    },
    {
      type: "ol",
      items: [
        "Count your blocks: wall area × 10, separately for 9-inch and 6-inch walls, plus 5–8% wastage.",
        "Get written quotes from at least three yards close to your site, with delivery included.",
        "Ask each yard for compressive strength test results, and visit to see how blocks are cured.",
        "Buy in batches you will lay within a few weeks, so you are not exposed to theft, rain or price changes on stock.",
        "When comparing builders, compare the price per square metre of finished, plastered wall.",
      ],
    },
    {
      type: "p",
      text: "If you would like a price for your walls in sandcrete and in interlocking earth blocks, [send us your plan](/contact#contact-form). We will give you both numbers per square metre, even if sandcrete comes out ahead for your site. You can see walls we have built, from the [100-unit Navy housing scheme at Kuje, Abuja](/projects/nigerian-navy-barracks-kuje) to the [RCCG Mission House at Redemption Camp](/projects/rccg-mission-house), and how our [building construction service](/services/construction) runs from site assessment to handover.",
    },
  ],
  faqs: [
    {
      q: "How much is one block in Nigeria?",
      a: "In 2026, one 9-inch hollow sandcrete block costs about ₦650 to ₦1,400 and one 6-inch block about ₦450 to ₦1,000, at the yard and before delivery. The most recent figures we found (PlanLab, 20 November 2026) are ₦1,000 and ₦850 in Lagos, and ₦800 and ₦650 in Kano.",
    },
    {
      q: "Are solid blocks more expensive than hollow blocks?",
      a: "Yes. A solid block of the same size contains more sand and cement, so it costs more. The published 2026 prices in this guide are all for hollow blocks. Ask your block yard to quote both, and use solid blocks only where your structural drawings call for them.",
    },
    {
      q: "What is the price of a 9-inch block in Lagos?",
      a: "PlanLab put a 9-inch hollow sandcrete block at ₦1,000 in Lagos on 20 November 2026, within a range of ₦650 to ₦1,000. Other 2026 sources give ₦666 (June) and ₦950 to ₦1,400 (February). Get local quotes, as prices differ between yards and areas of Lagos.",
    },
    {
      q: "What is the price of a 6-inch block in Nigeria?",
      a: "About ₦450 to ₦1,000 in 2026, depending on city and supplier. PlanLab put it at ₦850 in Lagos and ₦650 in Kano on 20 November 2026. Marketplace.ng gave ₦450 to ₦550 for a 6-inch vibrated block in August 2026.",
    },
    {
      q: "How much is a 9-inch block in Abuja?",
      a: "Nigeria Building Cost put a 9-inch hollow block in Abuja at ₦663 in June 2026, and at ₦850 to ₦1,250 in February 2026. The two figures come from the same publisher and neither states a method, so get written quotes from yards near your site.",
    },
    {
      q: "How many blocks are in one square metre?",
      a: "About 9 to 10. A standard sandcrete block face is 450mm by 225mm, and with mortar joints each block covers about 0.108 square metres (our arithmetic). Use ten per square metre for budgeting and add 5–8% for wastage.",
    },
    {
      q: "How much is a trip of blocks?",
      a: "There is no standard trip size: it depends on the truck and the supplier. Ask for the number of blocks per trip and the price per block, then multiply. Nigeria Building Cost estimates delivery at 5–10% of the block bill, so ask whether delivery is included in the quote.",
    },
    {
      q: "Will block prices go down in 2026?",
      a: "We have seen no sign of it. Block prices follow cement, which rose through 2026 from about ₦9,300–₦9,700 a bag in January to ₦13,200 in Lagos in November, according to the sources in this guide. Plan on current prices and buy close to when you build.",
    },
  ],
  sources: [
    {
      name: "PlanLab: construction material prices for Nigeria",
      url: "https://www.planlab.com.ng/ai-pro/prices",
      note: "Construction pricing tool, prices as of 22 November 2026 (blocks updated 20 November 2026). Block and cement prices for Lagos and Kano, and blockwork rates per square metre.",
    },
    {
      name: "Marketplace.ng: Building materials prices in Nigeria 2026",
      url: "https://www.marketplace.ng/blog/building-materials-prices-in-nigeria-2026-cement-blocks-iron-rods-roofing-sheets-and-more",
      note: "Marketplace blog, 14 August 2026. Indicative ranges for 6-inch and 9-inch vibrated blocks and for cement. No method stated.",
    },
    {
      name: "Nigeria Building Cost: Price of 9-inch blocks in Lagos vs Abuja (2026)",
      url: "https://nigeriabuildingcost.ng/blog/price-of-9-inch-blocks-lagos-abuja",
      note: "Cost-estimator blog, 27 June 2026. City prices for 9-inch blocks, machine-vibrated premium and delivery share. No method stated.",
    },
    {
      name: "Nigeria Building Cost: How many blocks to build a 3-bedroom bungalow in Nigeria",
      url: "https://nigeriabuildingcost.ng/blog/how-many-blocks-to-build-3-bedroom-bungalow-nigeria",
      note: "Cost-estimator blog, 3 February 2026. Block counts for a bungalow, pre-made and on-site moulding prices by city, machine hire. No method stated.",
    },
    {
      name: "Legit.ng: Dealers quote new prices as cement rises above ₦10,000 per bag",
      url: "https://www.legit.ng/business-economy/industry/1698876-dangote-bua-lafarge-cement-rise-n10000-bag-dealers-quote-prices",
      note: "News report, 27 February 2026, drawing on a Daily Trust market survey. Cement prices by state and a Kano block price increase.",
    },
    {
      name: "Ownkey: Nigeria build cost index per square metre",
      url: "https://ownkey.com/ng/blog/nigeria-build-cost-index-per-square-metre-rates",
      note: "Property marketing blog, 30 July 2026. Its 9-inch block figure of ₦120–₦200 is far below other 2026 sources and is not used in our ranges.",
    },
    {
      name: "AZOJETE: Quality assessment of commercial sandcrete hollow blocks, Kaura District, Abuja",
      url: "https://azojete.com.ng/index.php/azojete/article/download/1019/588",
      note: "Peer-reviewed paper, March 2025. Strength of blocks from ten factories against NIS 87.",
    },
    {
      name: "Journal of Natural Sciences Research: cost comparison of sandcrete and Hydraform walling, Auchi",
      url: "https://iiste.org/Journals/index.php/JNSR/article/view/54866",
      note: "Peer-reviewed paper, 2020. Unit prices and wall cost per square metre for sandcrete and Hydraform blocks.",
    },
    {
      name: "Nigerian Queries: The cost of moulding blocks in Nigeria (2026)",
      url: "https://nigerianqueries.com/cost-of-molding-blocks-in-nigeria-2/",
      note: "Information blog, 26 September 2026. Interlocking block range of ₦600–₦900, which the article itself dates to 2023. Weak source, cited only to explain the gap.",
    },
  ],
  related: [
    {
      href: "/guides/cost-of-building-a-house-in-nigeria",
      title: "Cost of building a house in Nigeria",
      text: "Published 2026 price ranges for two-, three- and four-bedroom houses, with sources.",
    },
    {
      href: "/guides/build-a-house-under-20-million-naira-nigeria",
      title: "Can ₦20 million build a house?",
      text: "What ₦10m, ₦15m and ₦20m can realistically build in 2026.",
    },
    {
      href: "/services/construction",
      title: "Building construction services",
      text: "Homes, estates and civil works, from site assessment to handover.",
    },
    {
      href: "/guides/compressed-earth-bricks-vs-sandcrete-vs-burnt-bricks",
      title: "Earth bricks vs sandcrete vs burnt bricks",
      text: "Strength, cost, speed and thermal performance compared, with sources.",
    },
    {
      href: "/compressed-earth-bricks",
      title: "Compressed Earth Bricks",
      text: "How we make interlocking earth bricks and what they save on your walls.",
    },
  ],
};
