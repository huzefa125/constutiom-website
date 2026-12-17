import type { FaqItem } from "@/components/sections/services/ServiceFaq";
import type { EnquiryType } from "@/components/sections/EnquiryCta";

export interface ToolItem {
  slug: string;
  /** Short label for cards, navigation and breadcrumbs. */
  short: string;
  seoTitle: string;
  seoDescription: string;
  heroLines: [string, string];
  heroText: string;
  /** One-line summary for the tools hub. */
  summary: string;
  /** 40 to 60 word answer to the main question, shown under the first heading. */
  answer: string;
  question: string;
  /** Formula steps, in order. Supports **bold**. */
  method: string[];
  assumptions: string[];
  faqs: FaqItem[];
  related: { href: string; title: string; text: string }[];
  cta: EnquiryType;
  /** Date the tool or its explanation last changed. */
  updated: string;
}

export const TOOLS_DATA: ToolItem[] = [
  {
    slug: "block-calculator",
    short: "Block calculator",
    seoTitle: "Block Calculator: How Many Blocks Do I Need? (Nigeria)",
    seoDescription:
      "Free block calculator for 6-inch and 9-inch sandcrete blocks. Enter your walls, doors and windows to get the number of blocks, with wastage and your own prices.",
    heroLines: ["BLOCK QUANTITY", "CALCULATOR"],
    heroText:
      "Work out how many 6-inch and 9-inch blocks your walls need, with doors, windows and wastage taken off, and cost them at the prices your block yard quotes.",
    summary: "How many 6-inch and 9-inch blocks your walls need, less doors and windows, plus wastage.",
    question: "How many blocks do I need for my walls?",
    answer:
      "Work out the net wall area, which is length × height minus doors and windows, then divide by the area one block covers with its mortar joints. A standard 450 × 225mm block with 10mm joints covers 0.1081 m², which is about 9.25 blocks per square metre. Add 5–8% for breakage and cutting.",
    method: [
      "**Wall area.** For each wall: length × height. Walls are grouped by thickness, so 9-inch and 6-inch blocks are counted separately.",
      "**Openings.** For each door or window: width × height × how many. This is subtracted from the walls of the same thickness.",
      "**Area per block.** (block length + joint) × (block height + joint). For 450 × 225mm with 10mm joints: 0.460 × 0.235 = 0.1081 m².",
      "**Blocks.** Net wall area ÷ area per block, rounded up.",
      "**Wastage.** Blocks × (1 + wastage %), rounded up to whole blocks.",
      "**Cost (optional).** Blocks × the price per block you enter. Nothing is pre-filled.",
    ],
    assumptions: [
      "Block face of 450 × 225mm, the common Nigerian sandcrete size. Change it for other blocks. Interlocking earth bricks are a different size and are laid with little or no mortar, so set the joint to match.",
      "The joint is the same in both directions. If your mason lays thicker beds, the count goes down slightly.",
      "Columns, lintels, ring beams and stiffeners are not taken off. If your drawings have concrete in the wall line, subtract that area as an opening.",
      "Walls below damp-proof course and in the foundation are counted only if you enter them.",
      "The block price is yours. The calculator does not include mortar, sand, labour, delivery or plaster.",
    ],
    faqs: [
      {
        q: "How many blocks are in one square metre?",
        a: "About 9.25 standard 450 × 225mm blocks, allowing 10mm mortar joints. Many builders round this to 10 per square metre to cover breakage, which is close to adding 8% wastage.",
      },
      {
        q: "How many blocks do I need for a 3-bedroom bungalow?",
        a: "It depends on the plan: wall lengths, ceiling height and the number of openings. One published estimate (Nigeria Building Cost, February 2026) puts a three-bedroom bungalow at 2,500 to 4,000 nine-inch blocks. Enter the wall lengths from your own drawings to get a figure for your house.",
      },
      {
        q: "Should I count 6-inch and 9-inch blocks separately?",
        a: "Yes. 9-inch blocks are generally used for external and load-bearing walls and 6-inch blocks for internal partitions. They have the same face size, so the count per square metre is the same, but they are priced differently.",
      },
      {
        q: "How much wastage should I allow?",
        a: "5–8% is a common allowance for breakage, cutting at corners and openings, and blocks damaged in delivery. Allow more if blocks are handled several times or stored on soft ground.",
      },
    ],
    related: [
      { href: "/guides/price-of-blocks-in-nigeria", title: "Price of blocks in Nigeria", text: "Dated 2026 prices for 6-inch and 9-inch blocks by city, with sources." },
      { href: "/construction-tools/floor-area-calculator", title: "Floor area calculator", text: "Add up room sizes in square metres and square feet." },
      { href: "/guides/cost-of-building-a-house-in-nigeria", title: "Cost of building a house", text: "What the walls mean for the whole budget." },
      { href: "/compressed-earth-bricks", title: "Compressed Earth Bricks", text: "Interlocking earth bricks that need little or no bedding mortar." },
    ],
    cta: "boq",
    updated: "2026-12-11",
  },
  {
    slug: "concrete-estimator",
    short: "Concrete estimator",
    seoTitle: "Concrete Calculator: Cement, Sand & Granite for Any Mix",
    seoDescription:
      "Estimate bags of cement, sand and granite for a slab, footing or beam at 1:2:4, 1:1.5:3, 1:3:6 or your own mix. Free, with the formula and assumptions shown.",
    heroLines: ["CONCRETE MATERIAL", "ESTIMATOR"],
    heroText:
      "Bags of cement, cubic metres of sand and granite for a slab, footing or beam, at the mix ratio on your drawings.",
    summary: "Cement bags, sand and granite for a slab, footing or beam at any mix ratio.",
    question: "How many bags of cement are in a cubic metre of concrete?",
    answer:
      "By volume batching, a cubic metre of 1:2:4 concrete needs about 6.3 bags of 50kg cement, 0.44 m³ of sand and 0.88 m³ of granite, before wastage. The dry materials are taken as 1.54 times the finished volume, because they compact when water is added.",
    method: [
      "**Wet volume.** Length × width × depth × number of elements, or the volume you enter.",
      "**Dry volume.** Wet volume × 1.54 × (1 + wastage %). Loose dry materials fill more space than the finished concrete.",
      "**Split by ratio.** Each material gets its share of the dry volume: cement share = cement part ÷ (cement + sand + aggregate parts).",
      "**Cement in bags.** Cement volume × 1,440 kg/m³ ÷ 50 kg per bag, rounded up to whole bags.",
      "**Sand and granite.** Reported in cubic metres. Ask your supplier how many cubic metres or tonnes are in a trip.",
    ],
    assumptions: [
      "A dry-volume factor of 1.54. Textbooks use values from about 1.52 to 1.57.",
      "Cement at a loose bulk density of 1,440 kg/m³, in 50kg bags.",
      "Volume batching. Batching by weight, used on larger and engineered jobs, gives different and more precise quantities.",
      "Sand bulking is not adjusted for. Damp sand takes up more volume than dry sand, so you may need more.",
      "Water, admixtures and reinforcement are not included. The mix ratio must come from your engineer's drawings or specification.",
    ],
    faqs: [
      {
        q: "What does 1:2:4 mean?",
        a: "One part cement, two parts sand and four parts coarse aggregate (granite), measured by volume. It is a nominal mix. Your structural engineer specifies the mix or the concrete grade for each part of the building.",
      },
      {
        q: "How many bags of cement for a 1:2:4 cubic metre?",
        a: "About 6.3 bags of 50kg cement per cubic metre of finished concrete, before wastage, using a 1.54 dry-volume factor and cement at 1,440 kg/m³. Order 7 bags, or more for a larger wastage allowance.",
      },
      {
        q: "Can I use this for a decking (suspended slab)?",
        a: "You can estimate the materials, but a suspended slab must be designed by a structural engineer, who sets the thickness, concrete grade and reinforcement. Use this tool to check quantities against their bill of quantities, not to replace it.",
      },
    ],
    related: [
      { href: "/construction-tools/block-calculator", title: "Block calculator", text: "How many 6-inch and 9-inch blocks your walls need." },
      { href: "/guides/how-to-plan-a-house-in-nigeria", title: "How to plan a house", text: "The order of drawings, approvals and build stages." },
      { href: "/services/structural-design", title: "Structural design", text: "Drawings and specifications from our engineers." },
    ],
    cta: "boq",
    updated: "2026-12-11",
  },
  {
    slug: "roof-calculator",
    short: "Roof area calculator",
    seoTitle: "Roof Area Calculator: Pitch, Overhang & Roofing Sheets",
    seoDescription:
      "Calculate the sloped roof area from your building size, overhang and pitch, then the number of roofing sheets at your supplier's cover. Free, with the method shown.",
    heroLines: ["ROOF AREA", "CALCULATOR"],
    heroText:
      "The sloped area of a gable or hipped roof from the building footprint, overhang and pitch, with an optional sheet count at your supplier's cover.",
    summary: "Sloped roof area from footprint, overhang and pitch, plus sheets at your supplier's cover.",
    question: "How do you calculate the area of a roof?",
    answer:
      "Add the overhang to each side of the building to get the plan area of the roof, then divide by the cosine of the roof pitch. For a 12 × 9m building with 0.6m overhangs and a 25° pitch, that is 13.2 × 10.2 = 134.64 m² on plan, or about 148.6 m² of sloped roof.",
    method: [
      "**Plan area.** (length + 2 × overhang) × (width + 2 × overhang).",
      "**Sloped area.** Plan area ÷ cos(pitch). This holds for gable and hipped roofs on a rectangular plan when every plane has the same pitch.",
      "**Order area.** Sloped area × (1 + laps and wastage %).",
      "**Sheets (optional).** Order area ÷ the effective cover of one sheet, rounded up. Effective cover is the width a sheet covers after side laps, times its length.",
      "**Rise and rafter.** Rise = half the span × tan(pitch). Gable rafter, eaves to ridge = (half the span + overhang) ÷ cos(pitch).",
    ],
    assumptions: [
      "A rectangular plan with one pitch throughout. L-shaped roofs, valleys and dormers need to be split up or measured from drawings.",
      "The overhang is the same on all sides, measured horizontally.",
      "Rise and rafter lengths are geometry only. Timber sizes, spacing and connections are for your structural engineer.",
      "Ridge caps, flashings, fascia, gutters and fixings are not counted.",
      "Sheet cover varies by product and profile. Use the figure from your supplier's data sheet.",
    ],
    faqs: [
      {
        q: "Is a hipped roof bigger than a gable roof?",
        a: "Not on a rectangular plan with the same pitch on every plane: the sloped area is the same. A hipped roof needs more cutting and hip capping, so allow more wastage, and the framing is different.",
      },
      {
        q: "How do I convert a pitch of 1 in 2 to degrees?",
        a: "Pitch in degrees = arctan(rise ÷ run). A rise of 1 in a run of 2 is about 26.6°. The calculator converts this for you if you choose rise and run.",
      },
      {
        q: "How much should I add for laps and wastage?",
        a: "It depends on the covering, the roof shape and how much cutting there is. Long-span sheets cut to length waste little on a simple gable. Tiles and complex hipped roofs waste more. Check with your roofer or supplier.",
      },
    ],
    related: [
      { href: "/construction-tools/floor-area-calculator", title: "Floor area calculator", text: "Add up room sizes in square metres and square feet." },
      { href: "/guides/cost-of-building-a-house-in-nigeria", title: "Cost of building a house", text: "Roofing is about one-eighth of a typical budget." },
      { href: "/services/construction", title: "Building construction", text: "Roofing, walls and finishes by one accountable team." },
    ],
    cta: "quote",
    updated: "2026-12-11",
  },
  {
    slug: "floor-area-calculator",
    short: "Floor area calculator",
    seoTitle: "Floor Area Calculator: Square Metres & Square Feet",
    seoDescription:
      "Add up the floor area of every room in square metres and square feet. Enter sizes in metres or feet. Free, and works on your phone.",
    heroLines: ["FLOOR AREA", "CALCULATOR"],
    heroText:
      "Add up room sizes in metres or feet and get the total floor area in square metres and square feet, the figure most cost-per-square-metre rates use.",
    summary: "Total floor area of every room, in square metres and square feet.",
    question: "How do I calculate the floor area of a house?",
    answer:
      "Multiply the length by the width of each room and add the results. Split L-shaped rooms into rectangles. To convert, one square metre is 10.7639 square feet, and one foot is 0.3048 metres. Room areas add up to less than the gross floor area, which includes walls and circulation.",
    method: [
      "**Each room.** Length × width.",
      "**Feet to metres.** If you measure in feet, each dimension is multiplied by 0.3048 before the area is worked out.",
      "**Total.** The sum of all rooms, shown in m² and ft² (1 m² = 10.7639 ft²).",
    ],
    assumptions: [
      "Rooms are rectangles. Split other shapes into rectangles.",
      "The result is net (room) area. Gross floor area, measured to the outside of external walls, is larger, and that is the figure most cost-per-square-metre rates refer to.",
      "Corridors, stairs and stores are counted only if you add them as rooms.",
    ],
    faqs: [
      {
        q: "How many square feet is a square metre?",
        a: "One square metre is 10.7639 square feet. To go the other way, one square foot is 0.0929 square metres.",
      },
      {
        q: "Which floor area should I use for building cost estimates?",
        a: "Ask what the rate is based on. Cost-per-square-metre rates are normally for gross floor area, measured to the outside of the external walls, which is larger than the sum of the rooms.",
      },
    ],
    related: [
      { href: "/guides/cost-of-building-a-house-in-nigeria", title: "Cost per square metre", text: "2026 rates for basic, standard and premium finishes." },
      { href: "/construction-tools/block-calculator", title: "Block calculator", text: "How many 6-inch and 9-inch blocks your walls need." },
      { href: "/guides/build-a-house-under-20-million-naira-nigeria", title: "A house for ₦20 million?", text: "What floor area a fixed budget can realistically build." },
    ],
    cta: "quote",
    updated: "2026-12-11",
  },
  {
    slug: "house-cost-calculator",
    short: "House cost calculator",
    seoTitle: "House Construction Cost Calculator Nigeria (2026)",
    seoDescription:
      "Free building cost calculator for Nigeria. Enter your floor area and finish to get a 2026 naira range, a cost by stage, and US dollars at your own rate.",
    heroLines: ["HOUSE BUILDING COST", "CALCULATOR"],
    heroText:
      "A first estimate of what your house will cost to build in Nigeria, from its floor area and finish level, split by stage, in naira and in US dollars.",
    summary: "A 2026 naira range for your house from its floor area and finish, split by stage.",
    question: "How much will my house cost to build?",
    answer:
      "Multiply your floor area by a published rate for structure and finishes: ₦65,000–90,000 per m² basic, ₦95,000–140,000 standard and ₦160,000–220,000 or more premium (Ownkey, Lagos, Q2 2026). Roofing, services, kitchens and external works cost about as much again, so double it for a rough whole-house figure, excluding land.",
    method: [
      "**Structure and finishes.** Floor area × the published rate for your finish level, low and high.",
      "**Whole house.** Structure and finishes × 2. Published 2026 figures suggest everything outside those rates (roofing, services, kitchens and bathrooms, external works, contingency, the builder’s margin) costs about as much again, and sometimes more.",
      "**By stage.** The whole-house range split by Legit.ng’s August 2026 shares: foundation 15%, blockwork and structure 20%, roofing 12.5%, doors and windows 8%, electrical and plumbing 10%, tiling and ceilings 10%, painting 7.5%, kitchen, sanitary and other 17%.",
      "**US dollars (optional).** Naira ÷ the exchange rate you enter. Nothing is pre-filled.",
    ],
    assumptions: [
      "Rates are for Lagos in the second quarter of 2026. Published sources disagree about whether other cities are cheaper or dearer, so no city adjustment is made.",
      "Land, land documents, approvals, fencing, boreholes and furniture are not included.",
      "Premium finishes have no published upper limit. The top of the premium range is the lowest figure the source gives, marked with a +.",
      "The stage split comes from one breakdown for a two-bedroom house. Your drawings may split differently, especially for a storey building.",
      "Prices move with cement and the naira. This is a planning range, not a quote. See the [cost of building a house guide](/guides/cost-of-building-a-house-in-nigeria) for every source.",
    ],
    faqs: [
      {
        q: "How accurate is this calculator?",
        a: "It is a first estimate from published 2026 rates, good for deciding whether a plan fits your budget. Two houses with the same floor area can differ a lot in cost. A bill of quantities priced from your own drawings is the reliable number.",
      },
      {
        q: "Does the estimate include land?",
        a: "No. It covers building the house only. Land, documents, approvals, fencing, a borehole and furniture are extra.",
      },
      {
        q: "Why do you not convert to US dollars automatically?",
        a: "Because the rate you get depends on when and how you change money. Enter the rate you will actually use and the calculator converts every figure.",
      },
    ],
    related: [
      { href: "/guides/cost-of-building-a-house-in-nigeria", title: "Cost of building a house in Nigeria", text: "Published 2026 ranges by house size, with sources." },
      { href: "/guides/build-a-house-under-20-million-naira-nigeria", title: "Can ₦20 million build a house?", text: "What ₦5m to ₦30m can realistically build in 2026." },
      { href: "/services/construction", title: "Building construction services", text: "Homes, estates and civil works, from site assessment to handover." },
    ],
    cta: "boq",
    updated: "2026-12-17",
  },
];

export function getToolBySlug(slug: string) {
  return TOOLS_DATA.find((tool) => tool.slug === slug);
}
