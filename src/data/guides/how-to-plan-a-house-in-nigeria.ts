import type { GuideItem } from "../guide-types";

/**
 * Regulations, approval requirements and cost figures are quoted from the sources listed at the end,
 * all fetched and checked on 29 November 2026. Rules are stated for the state they come from.
 * Floor areas, stage durations and plot arithmetic are our own estimates and are labelled as such.
 */
export const PLANNING_GUIDE: GuideItem = {
  slug: "how-to-plan-a-house-in-nigeria",
  short: "How to Plan a House",
  title: "How to Plan a House in Nigeria, Step by Step (2026)",
  seoTitle: "How to Plan a House in Nigeria: Step by Step",
  seoDescription:
    "Budget, soil test, drawings, approval, then 12 build stages in order with realistic times for each. Plus plot setbacks and the mistakes that cost most.",
  heroLines: ["HOW TO PLAN A HOUSE", "IN NIGERIA, STEP BY STEP"],
  heroText:
    "From the first budget to the last coat of paint: what to decide before you dig, the drawings and approvals you need, the stages of construction in order, and how to build in phases without wasting money.",
  image: "/images/service-photos/structural-design-1.webp",
  imageAlt: "A house under construction with earth-brick walls at lintel level and a concrete window surround in place",
  published: "2026-11-29",
  updated: "2026-11-29",
  cta: "boq",
  blocks: [
    {
      type: "p",
      text: "Most of the expensive mistakes we see on Nigerian building sites were made before anyone dug a trench. A plan bought off the internet that does not fit the plot. A foundation designed without knowing the soil. A budget that covered the walls and forgot the roof. This guide sets out the order we would follow if we were building our own house: what to decide first, what documents you need, how the construction stages run, and how to pause safely if the money runs out halfway.",
    },
    {
      type: "table",
      caption: "At a glance: the main steps, in order",
      headers: ["Step", "What you get out of it", "Who does it"],
      rows: [
        ["1. Budget", "A written figure and a list of what it must cover", "You, with a quantity surveyor or builder"],
        ["2. Land", "A plot with verified title and a survey plan", "You, a property lawyer and a registered surveyor"],
        ["3. Soil test and site survey", "Soil data for the foundation design, levels for drainage", "A geotechnical or civil engineer, a surveyor"],
        ["4. Design brief and drawings", "Architectural, structural and services drawings", "Architect (ARCON), engineer (COREN)"],
        ["5. Building approval", "A permit from the state or FCT planning authority", "Your architect usually files it"],
        ["6. Bill of quantities", "A priced list of every item in the design", "A quantity surveyor or your builder"],
        ["7. Choose a builder", "A written contract with scope, price and payment stages", "You"],
        ["8. Construction", "The house, built and inspected stage by stage", "Builder and site engineer"],
      ],
      foot: "Steps 2 to 6 often overlap. Approval cannot be filed without title documents and drawings, so land and design come first.",
    },
    {
      type: "cta",
      title: "Turn your plan into a budget",
      text: "Once you have drawings, a bill of quantities prices every item in them, from blocks to roofing. Send us your plan and where your land is.",
      offer: "boq",
      context: "How to plan a house in Nigeria",
    },
    {
      type: "h2",
      id: "budget",
      text: "What should your budget cover before you start building?",
      answer:
        "More than the building. A realistic budget covers land documents, soil test and survey, design fees, approval charges, the construction itself, a borehole and septic tank, fencing, and a contingency of at least 10%. Decide early which of these your money must pay for, because they can add several million naira to the total.",
    },
    {
      type: "p",
      text: "Write the budget down as a single figure and a list. The list matters more. Our guide to the [cost of building a house in Nigeria](/guides/cost-of-building-a-house-in-nigeria) collects the published 2026 ranges. As a reference point, Legit.ng puts a two-bedroom house of about 80 to 120 square metres at ₦20–40 million (August 2026), and in a separate piece puts a two-bedroom bungalow in Lagos at ₦25–35 million, both excluding land. If your number is closer to ₦20 million, read [what ₦20 million can realistically build](/guides/build-a-house-under-20-million-naira-nigeria) before you choose a plan.",
    },
    {
      type: "p",
      text: "Price the approval properly too. In Lagos, stage certification is charged at 35% of the planning permit processing fee, and practitioners quoted by Nairametrics (September 2026) advise a further 20–30% of approval charges for queries and amendments.",
    },
    {
      type: "h2",
      id: "land",
      text: "What should you check before you buy land to build on?",
      answer:
        "Verify the title with a property lawyer, confirm the size in square metres on a registered survey plan, and check that the land is zoned for residential use and is not under a government acquisition. Ask about access, drainage and flooding. Never pay family sellers or agents in full before the search is done.",
    },
    {
      type: "p",
      text: "Land is the step where people lose the most money with the least to show for it. A survey plan on its own does not prove ownership. The Tribune’s September 2026 guide puts it plainly: do not begin construction simply because someone has shown you a survey plan. Get a lawyer to search the title at the state lands registry, and be wary of the omo onile who turns up after you have paid. Our separate guide to [land documents in Nigeria](/guides/land-documents-in-nigeria) explains C of O, Governor’s Consent, deed of assignment and excision in detail.",
    },
    {
      type: "p",
      text: "Walk the land after heavy rain if you can. Standing water, a stream or a power line overhead all limit where you can build. Ekiti State’s 2017 regulations, for example, keep buildings 30 metres from a stream and 4.5 metres from the centre line of an 11kV line. Other states use different numbers.",
    },
    {
      type: "h2",
      id: "soil-test",
      text: "Do you need a soil test and site survey before building?",
      answer:
        "You need a registered surveyor’s survey plan in every state. A soil test is required by many states only for storey buildings or swampy, waterside sites, but it is cheap compared with the cost of a failed foundation. We recommend one for any build on wet, reclaimed or filled ground, whatever the regulations say.",
    },
    {
      type: "p",
      text: "The rules vary. In Lagos, the approval checklist reported by BusinessDay asks for a soil test report “if applicable”. Ekiti State’s regulations ask for a subsoil report for structures above a storey and for sites that are swampy, marshy or close to water. Niger State’s 2023 regulations require a detailed soil test for storey buildings and say a soil report should give the water table, the soil profile to at least 4 metres below ground, and the bearing capacity. A bungalow on firm ground in many states may not legally need one.",
    },
    {
      type: "p",
      text: "Our view: do not skip the soil test on reclaimed or swampy land, which covers parts of Lekki, Ajah and much of the Lagos coastline, or on any plot that was filled with sand before it was sold to you. The foundation is the one part of the house you cannot upgrade later. Beware cheap reports too: in September 2025 a past president of the Nigerian Institute of Building warned that fake and poorly executed soil tests are common. Get the report signed by a registered engineer.",
    },
    {
      type: "p",
      text: "For a sloping plot, ask the surveyor for a level survey too. It tells the architect how much cut and fill is needed and where rainwater will go, which affects the foundation and the cost of external works.",
    },
    {
      type: "h2",
      id: "house-size",
      text: "How big is a 2, 3 or 4-bedroom bungalow plan in Nigeria?",
      answer:
        "As a planning guide, a compact two-bedroom bungalow is about 60–90 square metres, a three-bedroom 90–130 square metres and a four-bedroom 130–180 square metres of floor area. These are our estimates, not a standard. Size is the biggest single driver of cost, so fix it before you ask anyone for a price.",
    },
    {
      type: "table",
      caption: "Typical floor areas for bungalows, our planning ranges",
      headers: ["House", "Floor area (our estimate)", "What usually fits"],
      rows: [
        ["Two-bedroom bungalow", "60 – 90 m²", "Two bedrooms, living and dining in one space, kitchen, one or two bathrooms"],
        ["Three-bedroom bungalow", "90 – 130 m²", "Master bedroom with en-suite, two bedrooms, shared bathroom, visitors’ toilet, living, dining, kitchen, store"],
        ["Four-bedroom bungalow", "130 – 180 m²", "As above with a fourth bedroom, often a second en-suite, larger living area and a laundry or store"],
      ],
      foot: "Our estimates for gross floor area, including walls and corridors. For comparison, Legit.ng describes a “decent” two-bedroom house as about 80–120 m² (August 2026). Ekiti State’s 2017 regulations set a minimum of 10.8 m² for a habitable room, with no side shorter than 2.4 metres, and a minimum kitchen of 5.4 m².",
    },
    {
      type: "p",
      text: "Every extra square metre costs money. At the Lagos rates in our cost guide, structure and finishes alone run at roughly ₦95,000–140,000 per square metre for a standard finish. So the difference between a 100 and a 130 square metre three-bedroom is around ₦2.9–4.2 million before roofing and services (our arithmetic). Long corridors and oversized living rooms are where that money usually goes.",
    },
    {
      type: "h2",
      id: "plot-size",
      text: "How much of a 50 by 100 plot can you build on?",
      answer:
        "Less than people expect. A 50 by 100 ft plot is about 15 by 30 metres, or 450–465 square metres. After typical setbacks of about 6 metres at the front and 1.8 metres at the sides, the buildable area is roughly 240–250 square metres, and some states cap total coverage at half the plot or less.",
    },
    {
      type: "p",
      text: "Plot sizes are market conventions, not law. Legit.ng gives 50 by 100 ft as the usual plot in most of the country and 60 by 120 ft, about 18 by 36 metres or 648 square metres, as common in Lagos. Abuja land is allocated in square metres. Always ask for the area in square metres from the survey plan, because a “plot” in one estate is not the same as in the next.",
    },
    {
      type: "table",
      caption: "Setbacks and coverage: examples from three published rule sets",
      headers: ["Rule set", "Front", "Sides", "Rear", "Coverage limit"],
      rows: [
        ["Niger State, 2023 (high-density plots 15–18 m wide)", "6 m", "1.8 m", "3 m", "Not stated in the table we read"],
        ["Ekiti State, 2017 (residential, major towns and other areas)", "6 m", "1.8 m", "1.8 m", "50% (30% in GRAs)"],
        ["Ekiti State, 2017 (core areas of major towns)", "3 m", "1.5 m", "1.5 m", "50%"],
        ["Federal Housing Authority estates (residential)", "6 m", "3 m", "3 m", "30–35% low, 40% medium, 45% high density"],
      ],
      foot: "From the published regulations listed in the sources. Lagos and the FCT set their own figures by zone and density; we could not confirm them from an official source, so ask your architect for the current rules for your plot.",
    },
    {
      type: "p",
      text: "Worked example, our arithmetic: on a 15 by 30 metre plot under the Niger State high-density setbacks, the building can sit inside an area about 11.4 metres wide and 21 metres deep, roughly 240 square metres. Under Ekiti’s 50% coverage rule, total building footprint is capped at about 225 square metres. A 90–130 square metre three-bedroom bungalow fits comfortably and leaves room for the septic tank, soakaway, borehole, parking and a future extension. A four-bedroom bungalow plus a boys’ quarters starts to get tight. Many states also require a gap of about 3 metres between the main house and a detached outbuilding. Niger State’s 2023 rules do.",
    },
    {
      type: "h2",
      id: "architect-brief",
      text: "How do you brief an architect for a house in Nigeria?",
      answer:
        "Give the architect your budget, the plot’s survey plan and soil report, the number of bedrooms and bathrooms, and how you live. Say whether you will extend upwards later, how many cars you park, and where the generator, water tank and borehole go. A clear brief saves redesign fees and approval delays.",
    },
    {
      type: "ul",
      items: [
        "**The real budget.** An architect who knows you have ₦25 million designs a different house from one who thinks you have ₦60 million.",
        "**Future plans.** If you might add a floor later, the foundation and columns must be designed for it now. Strengthening later costs far more.",
        "**Nigerian practicalities.** A generator house away from the bedrooms, an overhead tank stand, a gate wide enough for a car, and a security post if you want one.",
        "**Climate.** Cross ventilation, deep roof overhangs and fewer west-facing windows keep the house cooler.",
        "**Walling material.** If you want Compressed Earth Bricks, say so early. Interlocking bricks come in fixed module sizes, so walls and openings are best set out to suit them. See [earth bricks vs sandcrete vs burnt bricks](/guides/compressed-earth-bricks-vs-sandcrete-vs-burnt-bricks).",
        "**Simplicity.** A rectangular plan with a simple roof costs less to build and maintain than an L-shape with hips, valleys and parapets.",
      ],
    },
    {
      type: "p",
      text: "Avoid buying a ready-made plan online and asking a draughtsman to “stamp” it. It will not fit your plot’s setbacks, it was not designed for your soil, and approval authorities expect drawings signed by a registered architect and engineer.",
    },
    {
      type: "h2",
      id: "drawings",
      text: "Which drawings do you need to build a house in Nigeria?",
      answer:
        "Three sets: architectural drawings signed by an ARCON-registered architect, structural drawings and calculations signed by a COREN-registered engineer, and mechanical and electrical (M&E) drawings for plumbing, drainage and wiring. Lagos and FCT approval checklists list all three, though some states require M&E drawings only for larger or commercial buildings.",
    },
    {
      type: "ul",
      items: [
        "**Architectural:** site plan showing setbacks, floor plans, elevations, sections, roof plan, and door and window schedules. This is what you will look at most.",
        "**Structural:** foundation layout and details, column and beam details, lintels, any slab, and the roof structure, with calculation sheets. In Lagos, the approval checklist asks for structural drawings signed, sealed and dated, with a letter of supervision from a COREN-registered engineer.",
        "**Mechanical and electrical:** plumbing, drainage, septic tank and soakaway, electrical layout and distribution board. Lagos asks for them where applicable; Ekiti’s 2017 regulations require detailed M&E drawings for high-rise, commercial and public buildings.",
      ],
    },
    {
      type: "p",
      text: "Even where M&E drawings are not required for a bungalow, have them done. Without a plumbing and electrical layout, your plumber and electrician will decide where everything goes on the day, walls will be cut after plastering, and you will pay twice. Our [structural design](/services/structural-design) team prepares the structural set, including foundations matched to the soil report.",
    },
    {
      type: "h2",
      id: "approval",
      text: "Do you need building approval before you start building?",
      answer:
        "Yes. Every state and the FCT require a building or planning permit before construction, and buildings without one can be sealed or demolished. You will need title documents, a survey plan and signed drawings. In Lagos, applications have been fully online through the e-PPPS platform since 1 April 2026.",
    },
    {
      type: "p",
      text: "Approval is a step people are tempted to do “later”, after the foundation. Do not. Lagos building control requires notice before inspection stages, and in the FCT, Daily Trust’s guide to Development Control rules says a developer must apply for setting-out approval once excavation for the foundation is made, and that approved plans lapse if construction does not start within two years. That guide is from 2013, so confirm current rules. Our separate guide to [building approval in Nigeria](/guides/building-approval-in-nigeria) covers the process state by state.",
    },
    {
      type: "h2",
      id: "boq",
      text: "Why should you get a bill of quantities before construction?",
      answer:
        "A bill of quantities (BOQ) lists every item in your design, from cement and rods to sockets and tiles, with a quantity and price. It is the only reliable cost for your own house, it lets you compare builders on identical scope, and it tells you how much each phase will need.",
    },
    {
      type: "p",
      text: "A quantity surveyor, usually a member of the Nigerian Institute of Quantity Surveyors, prepares the BOQ from the approved drawings. Ask for it split by stage, foundation, walls to lintel, roof and so on, because that is how you will spend the money. When builders quote, give them all the same BOQ and ask them to price it. A builder who quotes a lump sum without one is quoting a guess, and you will meet the gap later as “variations”. Check block and cement rates against current market prices; our guide to the [price of blocks in Nigeria](/guides/price-of-blocks-in-nigeria) has dated 2026 figures.",
    },
    {
      type: "h2",
      id: "builder",
      text: "How do you choose who will build your house?",
      answer:
        "Choose a builder or contractor with completed houses you can visit, a registered engineer or builder on the team, and a written contract that sets out scope, price, payment stages and who supervises. Pay by completed stage, not in advance. If you live abroad, appoint someone independent to inspect each stage before you pay.",
    },
    {
      type: "p",
      text: "There are two common routes. Direct labour means you buy materials and hire the mason, carpenter and others yourself. It saves the contractor’s margin, but you carry the risk of waste, theft and poor work, and you need someone you trust on site most days. A contractor builds to the BOQ for an agreed price and carries more of that risk. Either way, insist on a qualified site engineer at the foundation, lintel and roof stages. Our guide to [choosing a building contractor in Nigeria](/guides/how-to-choose-a-building-contractor-in-nigeria) has the questions to ask and the red flags to watch for.",
    },
    {
      type: "h2",
      id: "stages",
      text: "What are the stages of building a house in Nigeria, in order?",
      answer:
        "Setting out, foundation and German floor up to DPC, blockwork to lintel, lintel and blockwork to wall plate, roofing, door and window frames, plumbing and electrical first fix, plastering and screeding, ceilings, tiling, second fix, painting and external works. With steady funding, a three-bedroom bungalow typically takes about five to eight months, by our estimate.",
    },
    {
      type: "table",
      caption: "Construction stages for a three-bedroom bungalow, with typical durations",
      headers: ["Stage", "What happens", "Typical time (our estimate)"],
      rows: [
        ["1. Clearing and setting out", "Site cleared, building lines pegged and profile boards set from the drawings", "2 – 5 days"],
        ["2. Foundation to DPC", "Trenches dug, concrete footing cast, foundation blockwork to damp-proof course, filling, hardcore, damp-proof membrane and German floor (oversite concrete)", "2 – 4 weeks"],
        ["3. Blockwork to lintel", "Walls raised to just above window height, door and window openings formed", "2 – 3 weeks"],
        ["4. Lintel and wall plate", "Reinforced lintel band cast over openings, walls carried up to roof level, gables formed", "1 – 2 weeks"],
        ["5. Roofing", "Timber or steel trusses, fascia, then roofing sheets or tiles, gutters", "2 – 3 weeks"],
        ["6. Doors and windows (frames)", "Door frames and window frames fixed; shutters and glazing often come later", "1 – 2 weeks"],
        ["7. Plumbing and electrical first fix", "Conduits, back boxes and water pipes chased into walls before plastering", "1 – 2 weeks"],
        ["8. Plastering and screeding", "Walls rendered inside and out, floor screed laid", "2 – 4 weeks"],
        ["9. Ceilings", "POP, PVC or board ceilings fixed", "1 – 2 weeks"],
        ["10. Tiling", "Floor and wall tiles in wet areas and living spaces", "2 – 3 weeks"],
        ["11. Second fix", "Sockets, switches, lights, sanitary fittings, kitchen units, doors hung", "1 – 2 weeks"],
        ["12. Painting", "Primer and finish coats inside and out", "1 – 2 weeks"],
        ["13. External works", "Septic tank and soakaway, borehole, fence and gate, drainage, paving", "3 – 6 weeks, overlapping earlier stages"],
      ],
      foot: "Durations are our estimates for a 90–130 m² bungalow with materials on site, steady payment and dry weather. Waiting for money, materials or approvals is not included, and that is usually what stretches a build to a year or more.",
    },
    {
      type: "p",
      text: "A few things about the order. Plumbing and electrical conduits go in before plastering, not after, so walls are not hacked open later. The Tribune guide makes a good suggestion here: photograph the pipe and cable routes before they are plastered over, so you know where not to drill. If you are moulding blocks on site, start well before blockwork so the blocks have time to cure; laying green blocks is a common cause of weak walls. Concrete in the foundation, lintel and any slab also needs to be kept wet and left to gain strength before it is loaded.",
    },
    {
      type: "p",
      text: "Plan around the rainy season. Open foundation trenches fill with water and collapse, and fresh blockwork without a roof takes a beating. If you can, start the foundation early in the dry season and aim to have the roof on before the heavy rains. With interlocking Compressed Earth Bricks, the walls go up with little or no mortar in the bed joints and need less plaster, which shortens stages 3 and 8, but the foundation, lintel and roof take about as long as with sandcrete. Our [construction](/services/construction) team builds in both.",
    },
    {
      type: "p",
      text: "In Lagos, the state building control agency inspects at stages, and Nairametrics reports that developers must give it seven days’ notice before each inspection stage. Build those days into your programme.",
    },
    {
      type: "h2",
      id: "phasing",
      text: "How do you build a house in phases without wasting money?",
      answer:
        "Stop only at safe points: foundation finished to DPC with the German floor cast, walls with the lintel cast, or best of all, roofed and weather-tight. Budget each phase from the BOQ, buy materials close to when you use them, protect exposed steel and wall tops, and keep the site fenced and watched.",
    },
    {
      type: "p",
      text: "Building as you earn is how a large share of Nigerian homes get built, and there is nothing wrong with it if it is planned. Legit.ng’s August 2026 piece on building on a ₦300,000 to ₦500,000 salary calls it “a marathon, not a race”, and suggests a modest bungalow designed for later extension. It also warns that phasing must not compromise the structure. Using Legit.ng’s two-bedroom cost breakdown, foundations, blockwork and roofing together come to roughly half the total (our arithmetic), so taking a house to roof level is a realistic first or second phase.",
    },
    {
      type: "table",
      caption: "Safe stopping points when building in phases",
      headers: ["Stopping point", "Roughly how much of the build cost is spent (our arithmetic)", "What to protect"],
      rows: [
        ["Foundation to DPC, German floor cast", "About 15%", "Column starter bars, drainage around the slab, the site boundary"],
        ["Walls to lintel, lintel band cast", "About 35%", "Wall tops from rain, starter bars for columns above, stored materials"],
        ["Roofed carcass, frames in", "About 45 – 55%", "Openings blocked or shuttered against theft, gutters draining away from walls"],
      ],
      foot: "Shares are our arithmetic from Legit.ng’s two-bedroom stage costs (26 August 2026): foundation about 15%, blockwork about 20%, roofing about 12.5%, doors and windows about 8%. Your own split comes from your BOQ.",
    },
    {
      type: "ul",
      items: [
        "**Do not stop with the lintel uncast.** Walls carried above the openings without a lintel crack. Cast it before you pause.",
        "**Protect the steel.** Column starter bars left out for years rust, especially near the coast. Ask your engineer how to protect them, and have them checked before work resumes.",
        "**Cover the wall tops.** A season of rain soaking into exposed blockwork weakens it.",
        "**Do not stockpile cement.** It takes up moisture and hardens in the bag. Buy it for the phase in hand.",
        "**Keep the site secure.** Fence the plot or block the openings, and have someone check it. Rods and roofing sheets disappear first.",
        "**Keep the approval valid.** In the FCT, approved plans lapse if work does not start within two years, according to Daily Trust’s guide. Check your state’s rule before a long pause.",
      ],
    },
    {
      type: "h2",
      id: "checklist",
      text: "What should be on your house planning checklist?",
      answer:
        "Title verified, survey plan in hand, soil test done, design brief written, architectural, structural and M&E drawings signed, approval granted, BOQ priced by stage, builder chosen with a written contract, phase budgets set with 10% contingency, and the build programme timed around the rainy season. Tick each one before you start digging.",
    },
    {
      type: "ol",
      items: [
        "**Budget** written down, with what it covers and at least 10% contingency.",
        "**Land title** verified by a lawyer, and a registered survey plan showing the area in square metres.",
        "**Zoning and setbacks** confirmed for your plot.",
        "**Soil test** signed by a registered engineer, and a level survey if the plot slopes.",
        "**Design brief:** bedrooms, bathrooms, future extension, parking, generator, water and walling material.",
        "**Drawings:** architectural (ARCON), structural with calculations (COREN), plumbing and electrical.",
        "**Building approval** granted before any digging.",
        "**Bill of quantities** from the approved drawings, split by stage.",
        "**Builder** chosen on visited past work, with a written contract, stage payments and a named site engineer.",
        "**Phase plan:** where you will stop if money runs out, and what each phase costs.",
        "**Programme:** foundation in the dry season, roof on before heavy rain.",
        "**Utilities:** water source, septic tank and soakaway position, power supply.",
      ],
    },
    {
      type: "h2",
      id: "mistakes",
      text: "Which house planning mistakes cost the most in Nigeria?",
      answer:
        "Buying land without a proper title search, skipping the soil test on poor ground, building without approval, changing the design during construction, and starting without a BOQ. Others include stopping at an unsafe stage, buying all the materials at once, and paying a builder far ahead of the work done.",
    },
    {
      type: "ul",
      items: [
        "**Building on unverified land.** No saving makes up for losing the plot to a competing claim or a government acquisition.",
        "**Guessing the foundation.** Professionals link poor soil testing to structural failures and collapses. Building Collapse Prevention Guild data, cited in a September 2025 report, record more than 500 collapses nationwide from 1974 to mid-2022, 320 of them in Lagos State.",
        "**Changing the plan halfway.** Moving walls after blockwork, or adding a floor the foundation was not designed for, is the dearest way to change your mind.",
        "**No BOQ, no contract.** Without both, you cannot compare quotes or hold anyone to a price.",
        "**Too big for the money.** A smaller house that gets finished beats a large carcass that stands for ten years.",
        "**Paying ahead of the work.** Pay for completed, inspected stages, especially if you are building from abroad.",
        "**Cheap blocks.** Field studies keep finding commercial sandcrete blocks below the Nigerian standard, as our [cost guide](/guides/cost-of-building-a-house-in-nigeria) sets out. Ask for strength test results, whatever walling you choose.",
      ],
    },
    {
      type: "p",
      text: "If you have a plot and a rough budget, [send us both](/contact#contact-form). We will tell you honestly what size of house it can build, what to do first, and where a phased plan should stop.",
    },
  ],
  faqs: [
    {
      q: "Can I start building before I get approval?",
      a: "You should not. Every state and the FCT require a permit before construction, and buildings without one can be sealed, fined or demolished. In the FCT, a separate setting-out approval is also needed once foundation excavation starts. Some people start while approval is in process, but that risks having to break down work that does not match the approved drawings.",
    },
    {
      q: "Can I build a house on half a plot?",
      a: "Often, yes. Half of a 50 by 100 ft plot is about 225 square metres. After setbacks, a compact two- or three-bedroom bungalow of 80 to 100 square metres can usually fit, though parking, septic tank and soakaway get tight. Check the setback and coverage rules for your area first, because some estates and states set minimum plot sizes (our assessment).",
    },
    {
      q: "Do I need an architect, or can a draughtsman do my plan?",
      a: "For approval, drawings must be signed by a registered architect, and structural drawings by a COREN-registered engineer. A draughtsman can draw, but cannot sign. More importantly, a good architect designs the house to fit your plot, budget and future plans, which a downloaded or copied plan cannot do.",
    },
    {
      q: "How can I build a house in Nigeria while living abroad?",
      a: "Use the same steps, with tighter control. Have a lawyer verify the land, hire a contractor rather than direct labour, pay only for completed stages, and appoint an independent engineer or quantity surveyor to inspect and certify each stage. Ask for dated photos and videos of every stage, including steel before concrete is poured.",
    },
    {
      q: "Is it better to build a bungalow or a storey building?",
      a: "A bungalow is usually cheaper and simpler to build per square metre, and many states do not demand a soil test for one. A storey building uses less land, which matters on a small Lagos plot, but needs a soil test, a heavier structural design and more careful supervision. If you might go up later, design the foundation for it now.",
    },
    {
      q: "When is the best time of year to start building?",
      a: "Early in the dry season, which in most of southern Nigeria runs from about November to March. That gives time to dig and cast the foundation, raise the walls and get the roof on before the heavy rains. Plastering, ceilings and finishes can then continue inside under the roof whatever the weather.",
    },
  ],
  sources: [
    {
      name: "Tribune Online: Plan your dream home, a step-by-step guide to building from scratch",
      url: "https://tribuneonlineng.com/plan-your-dream-home-complete-step-by-step-guide-building-scratch/",
      note: "News feature, 15 September 2026. Order of steps, warning about survey plans, advice to photograph services before plastering.",
    },
    {
      name: "Legit.ng: How to build a house on a ₦300,000 to ₦500,000 salary in Nigeria",
      url: "https://www.legit.ng/business-economy/economy/1726450-how-build-a-house-a-n300000-n500000-salary-nigeria/",
      note: "News article, 21 August 2026. Phased building advice and a two-bedroom bungalow range for Lagos.",
    },
    {
      name: "Legit.ng: How much it costs to build a 2-bedroom house in Nigeria (2026)",
      url: "https://www.legit.ng/business-economy/industry/1727359-how-costs-build-a-2-bedroom-house-nigeria-2026/",
      note: "News article, 26 August 2026. Floor area of a two-bedroom house and cost by construction stage, used for phase shares.",
    },
    {
      name: "Legit.ng: How many plots make an acre in Nigeria",
      url: "https://www.legit.ng/ask-legit/guides/1116075-how-plots-acre-nigeria/",
      note: "Guide, updated 18 September 2023. Common plot sizes in Lagos and elsewhere.",
    },
    {
      name: "BusinessDay: How to get building plan approval in Lagos and avoid demolition",
      url: "https://businessday.ng/real-estate/article/how-to-get-building-plan-approval-in-lagos-and-avoid-demolition/",
      note: "News article, 31 October 2023. Lagos approval documents: architectural, structural and M&E drawings, soil test where applicable.",
    },
    {
      name: "Nairametrics: Lagos govt automates building approvals, deploys EPPPS platform",
      url: "https://nairametrics.com/2026/04/14/lagos-govt-automates-building-approvals-deploys-eppps-platform/",
      note: "News report, 14 April 2026. Lagos planning permits fully online from 1 April 2026.",
    },
    {
      name: "Nairametrics: The 30% building tax that’s driving up the cost of housing in Lagos",
      url: "https://nairametrics.com/2026/09/06/the-30-building-tax-thats-driving-up-the-cost-of-housing-in-lagos/",
      note: "Analysis, 6 September 2026. Approval cost contingency, stage certification fee, inspection notice. Practitioner estimates.",
    },
    {
      name: "Daily Trust: Guide to obtaining building plans approval in FCT",
      url: "https://dailytrust.com/guide-to-obtaining-building-plans-approval-in-fct/",
      note: "News article, 1 July 2013. FCT drawing requirements, setting-out approval, two-year validity. Old source; confirm current rules.",
    },
    {
      name: "Ekiti State Building Regulations, 2017",
      url: "https://www.ekitistate.gov.ng/wp-content/uploads/saber/Ekiti%20State%20Building%20Regulation,%202017.(E).pdf",
      note: "State regulation. Setbacks, building coverage, distances to streams and power lines, minimum room sizes, soil test requirements.",
    },
    {
      name: "Niger State Urban Development Board Building Regulations, 2023",
      url: "https://nogp.nigerstate.gov.ng/wp-content/uploads/NIGER-STATE-URBAN-DEVELOPMENT-BOARD-BUILDING-REGULATIONS-2023.pdf",
      note: "State gazette, 1 June 2023. Residential plot sizes and setbacks by density, contents of a soil report.",
    },
    {
      name: "Federal Housing Authority: Architectural plan requirements",
      url: "https://fha.gov.ng/architectural-plan",
      note: "Agency page, undated. Minimum setbacks and site coverage for residential plots in FHA estates.",
    },
    {
      name: "Geoengineer.org (from Tribune): Experts warn proliferation of substandard soil tests threatens building safety in Nigeria",
      url: "https://www.geoengineer.org/news/experts-warn-proliferation-of-substandard-soil-tests-threatens-building-safety-in-nigeria",
      note: "News report, 30 September 2025. Malpractice in soil testing, as described by a past NIOB president, and Building Collapse Prevention Guild collapse figures.",
    },
  ],
  related: [
    {
      href: "/guides/cost-of-building-a-house-in-nigeria",
      title: "Cost of building a house in Nigeria",
      text: "Published 2026 price ranges, cost per square metre and where the money goes.",
    },
    {
      href: "/guides/building-approval-in-nigeria",
      title: "Building approval in Nigeria",
      text: "Documents, fees and timelines for a building permit, state by state.",
    },
    {
      href: "/guides/how-to-choose-a-building-contractor-in-nigeria",
      title: "How to choose a building contractor",
      text: "The questions to ask, the documents to check and the red flags to avoid.",
    },
  ],
};
