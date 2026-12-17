import type { GuideItem } from "../guide-types";

/**
 * Registration portals (COREN, ARCON, QSRBN, CORBON) were opened and checked on 29 November 2026.
 * Collapse figures, contract guidance and labour rates are quoted from the dated sources listed at the end.
 * Advice on payment stages, supervision and red flags is our own practice-based view and is labelled as such.
 */
export const CONTRACTOR_GUIDE: GuideItem = {
  slug: "how-to-choose-a-building-contractor-in-nigeria",
  short: "Choosing a Contractor",
  title: "How to Choose a Building Contractor in Nigeria, and Keep the Project on Track (2026)",
  seoTitle: "How to Choose a Building Contractor in Nigeria (2026 Guide)",
  seoDescription:
    "Check a building contractor’s COREN or CORBON registration online, compare quotes like for like, pay by stage rather than upfront, and supervise from abroad.",
  heroLines: ["HOW TO CHOOSE A", "BUILDING CONTRACTOR"],
  heroText:
    "Direct labour, a foreman or a registered contractor: how to choose, how to check registration, how to compare quotes and pay, and how to supervise the job, even from abroad.",
  image: "/images/service-photos/construction-2.webp",
  imageAlt: "Workers fixing roof tiles on a bungalow under construction while others work below",
  published: "2026-11-29",
  updated: "2026-11-29",
  cta: "quote",
  blocks: [
    {
      type: "p",
      text: "Most of the bad building stories we hear do not start with a collapse. They start with “the money finished at lintel level”, or “my brother is supervising it” followed six months later by photos that do not match what was paid for. Choosing who builds your house is the decision that decides most of the others. This guide sets out the options, how to check the people involved, and how to pay and supervise so the project stays on track.",
    },
    {
      type: "note",
      title: "The short version",
      text: "Get proper drawings and a **bill of quantities** first. Check every professional on the official register before you pay anyone. Compare quotes on the same drawings. Pay in stages for work you have seen, keep a retention, and put everything in writing. If you live abroad, pay for an independent person on site who reports to you, not to the contractor.",
    },
    {
      type: "h2",
      id: "options",
      text: "What are your options for building a house in Nigeria?",
      answer:
        "There are five common routes: direct labour, where you hire artisans yourself; a builder or foreman who runs the artisans; a registered contractor working from your drawings; a design-and-build firm that handles design and construction; and turnkey, where you pay for a finished house. Each step up costs more in fees and carries less risk for you.",
    },
    {
      type: "table",
      caption: "The main ways to build a house in Nigeria, compared",
      headers: ["Route", "How it works", "Pros", "Cons", "Risk to you"],
      rows: [
        ["Direct labour", "You or a relative hire masons, carpenters and other artisans, and buy materials yourself.", "No contractor margin. Full control of spending.", "You carry every decision, every delay and every mistake. Hard to run from abroad.", "High"],
        ["Builder or foreman", "One experienced person brings the artisans and runs the site, usually labour-only.", "Cheaper than a firm. Someone who knows the trades is in charge.", "Quality depends on one person. Often no written contract, no insurance, no design input.", "Medium to high"],
        ["Registered contractor", "A company builds from your architect’s and engineer’s drawings for an agreed price.", "Written contract, a registered builder, someone to hold responsible.", "Contractor margin. You still need independent checks on quality and valuations.", "Medium"],
        ["Design and build", "One firm designs and builds.", "One point of responsibility. Fewer gaps between design and site.", "Less independent checking, because the designer and builder are the same party.", "Low to medium"],
        ["Turnkey", "You agree a price for a finished house and receive the keys.", "Least work for you. Price risk sits with the builder.", "Highest price. You must define finishes very precisely or accept the builder’s choices.", "Low, if the contract and payment terms are sound"],
      ],
      foot: "Risk ratings are our own judgement, based on who carries the cost of mistakes under each route. They assume you check registration and sign a written contract.",
    },
    {
      type: "cta",
      title: "Comparing contractors?",
      text: "Ask us for a quotation alongside the others. Our CAC number is RC 1461757, our lead engineer is COREN-registered ([meet the team](/about)), and our finished work is on our [projects page](/projects).",
      offer: "quote",
      context: "How to choose a building contractor in Nigeria",
    },
    {
      type: "p",
      text: "No route is right for everyone. A retired engineer living next to the plot can run direct labour well. A nurse in Manchester with two weeks of leave a year usually cannot. Be honest about how much time you have, how close you are to the site, and how much you know about building, then choose the route that matches.",
    },
    {
      type: "h2",
      id: "direct-labour",
      text: "Is direct labour cheaper than hiring a contractor?",
      answer:
        "Sometimes, on paper. Direct labour removes the contractor’s margin, but you take on the cost of mistakes, delays, wastage and theft. Nigerian studies on public projects disagree about whether direct labour saves money overall. Unless you can be on site often and know what good work looks like, the saving is easily lost.",
    },
    {
      type: "p",
      text: "The research is mixed. A 2012 study of 130 Nigerian public projects in the Journal of Civil Engineering and Management found that time overruns differed between direct labour and conventional contracts, while cost overruns were about the same. Other Nigerian studies have found direct labour cheaper in some cases and dearer in others. Those were government projects, but the lesson carries over: direct labour is not automatically cheaper. It just moves the risk onto you.",
    },
    {
      type: "p",
      text: "Labour itself is a large share of the cost. The 2026 estimates in our guide to the [cost of building a house in Nigeria](/guides/cost-of-building-a-house-in-nigeria) put labour at roughly a quarter to more than a third of the build. For a sense of how artisans are paid: Structville reported in May 2022 that masons were paid either by the day, then about ₦5,000 to ₦8,000, or by the block, about ₦30 to ₦70 per block laid, with a labourer at ₦2,000 to ₦4,000 a day. Those rates are four years old and rates have risen since, so ask two or three local masons for current prices, and ask whether the price includes the labourer.",
    },
    {
      type: "h2",
      id: "professionals",
      text: "Which professionals should be involved in building a house?",
      answer:
        "At minimum, a registered architect for the design, a registered civil or structural engineer for the structure and foundation, a quantity surveyor for the bill of quantities and valuations, and a registered builder to manage construction on site. On a small bungalow one firm may provide several of these, but each should be properly registered.",
    },
    {
      type: "ul",
      items: [
        "**Architect.** Designs the house and produces the drawings you need for [building approval](/guides/building-approval-in-nigeria). Registered with ARCON.",
        "**Civil or structural engineer.** Designs the foundation, columns, beams and slabs, and should see the soil test. Registered with COREN.",
        "**Quantity surveyor.** Prepares the bill of quantities, checks quotes, and values work done before each payment. Registered with QSRBN, and usually a member of the Nigerian Institute of Quantity Surveyors (NIQS).",
        "**Builder.** Manages the actual construction: programme, quality, safety and the artisans. Registered with CORBON, and usually a member of the Nigerian Institute of Building (NIOB).",
        "**Artisans.** Masons, iron benders, carpenters, plumbers, electricians, tilers and painters. They do the work, but they should work under someone qualified.",
      ],
    },
    {
      type: "p",
      text: "CORBON points to section 13.12.4 of the National Building Code, which says the management of building works, including the supervision of artisans and tradesmen, should be carried out by a registered builder. In practice, many houses are built by a foreman with no registration at all. That is the gap where many problems start. If you are still at the design stage, our guide on [how to plan a house in Nigeria](/guides/how-to-plan-a-house-in-nigeria) covers drawings and soil tests in more detail.",
    },
    {
      type: "h2",
      id: "check-registration",
      text: "How do you check that a builder, engineer or architect is registered?",
      answer:
        "Ask for their registration number and check it yourself on the regulator’s website. COREN, ARCON, QSRBN and CORBON each have an online verification page. CORBON’s portal also accepts a surname. It takes a few minutes. Do not rely on a certificate photo sent over WhatsApp, and do not accept “I am a member” without a number.",
    },
    {
      type: "table",
      caption: "Who regulates whom, and how to check the register (checked 29 November 2026)",
      headers: ["Profession", "Regulator", "Where to check", "What you need"],
      rows: [
        ["Engineers and engineering firms", "COREN (Council for the Regulation of Engineering in Nigeria)", "[portal.coren.gov.ng/verification](https://portal.coren.gov.ng/verification)", "COREN number. Individuals start with R, firms with EF, consulting firms with F."],
        ["Architects and firms", "ARCON (Architects Registration Council of Nigeria)", "[arconigeria.gov.ng](https://arconigeria.gov.ng) (Verify Architect)", "ARCON registration number."],
        ["Quantity surveyors and firms", "QSRBN (Quantity Surveyors Registration Board of Nigeria)", "[qsrbn.gov.ng/register-of-rqs-and-firms](https://qsrbn.gov.ng/register-of-rqs-and-firms/)", "Search for the surveyor or the firm."],
        ["Builders", "CORBON (Council of Registered Builders of Nigeria)", "[bumap.corbon.gov.ng/search](https://bumap.corbon.gov.ng/search/)", "Licence number (format F.1234), surname, or the barcode on the licence."],
      ],
      foot: "NIQS and NIOB are professional institutes, not the statutory registers. Membership is a good sign, but the regulator’s register is what to check.",
    },
    {
      type: "p",
      text: "When you check, match the name on the register to the name on the ID card and the company documents, so a borrowed number does not pass. Ask who will actually sign the drawings and who will actually be on site. A registered engineer on the letterhead and none on your site gives you little protection.",
    },
    {
      type: "h2",
      id: "collapse",
      text: "Why do qualifications matter? What causes buildings to collapse in Nigeria?",
      answer:
        "The Building Collapse Prevention Guild recorded 47 collapses across 14 states in 2024 and 640 since 1974, with Lagos at more than half. Experts repeatedly cite the same causes: substandard materials, poor workmanship, unqualified people doing professional work, and weak supervision. Those are exactly the risks a careful choice of builder reduces.",
    },
    {
      type: "p",
      text: "Daily Trust reported the guild’s figures in January 2025: 47 recorded collapses in 2024, a total of 640 from October 1974 to 9 January 2025, and Lagos accounting for about 55% of recorded cases. Federal Government figures cited in November 2026 put the total at more than 650 collapses since 1974, with over 1,600 deaths. Counts differ between sources and reports, because they use different dates and definitions, but none of them is small.",
    },
    {
      type: "p",
      text: "A 2026 engineering study presented by the Chartered Institute of Forensics and Certified Fraud Investigators of Nigeria, which runs a collapse-prevention initiative with COREN and the Nigerian Building and Road Research Institute (NBRRI), identified 111 validated collapses between 2015 and 2025, with 321 deaths. The causes cited were substandard block-moulding and defective materials, unprofessional construction practices, inadequate supervision and the pressure to cut costs. We could not find a recent national study that puts a reliable percentage on each cause, so we will not invent one. But the list is consistent, and most of it comes down to who is building and who is checking.",
    },
    {
      type: "p",
      text: "If you are building a bungalow, a collapse may feel remote. It is still worth taking seriously. The same habits, weak blocks, too little cement, columns cast without the right steel, cause cracking, settlement and expensive repairs long before anything falls down.",
    },
    {
      type: "h2",
      id: "compare-quotes",
      text: "How do you compare quotes from different contractors?",
      answer:
        "Give every contractor the same drawings and the same bill of quantities, and ask them to price it line by line. Check whether each quote is labour-only or labour and materials, what is excluded, and how much sits in provisional sums. The cheapest total is often the one that has left the most out.",
    },
    {
      type: "ul",
      items: [
        "**Same drawings, same bill of quantities.** If one builder prices from a sketch and another from full drawings, the numbers mean nothing. Pay a quantity surveyor to prepare the bill of quantities once, and send it to everyone.",
        "**Labour-only or labour and materials.** A labour-only quote can look very cheap until you add cement, blocks, steel, sand and roofing. Put both kinds on the same basis before you compare.",
        "**Provisional sums.** These are allowances for items not yet decided, such as tiles or sanitary fittings. A quote with large provisional sums is not a fixed price. Ask what each sum covers.",
        "**Exclusions.** Look for fencing, external works, soakaway and septic tank, electrical fittings, plumbing fittings, water tanks, the soil test and the approval itself. Some quotes stop at the shell.",
        "**Rates you can check.** Compare a few unit rates directly, for example blockwork per square metre or concrete per cubic metre. A rate far below the others usually means a thinner mix, fewer blocks or poorer materials. See the [price of blocks in Nigeria](/guides/price-of-blocks-in-nigeria) for current block prices.",
        "**Time.** Ask for a programme with dates for each stage. A builder who cannot tell you roughly when the roof will go on is guessing.",
      ],
    },
    {
      type: "h2",
      id: "payments",
      text: "How should you pay a building contractor in Nigeria?",
      answer:
        "Pay in stages tied to work that has been completed and checked, not by the calendar and not in one large payment upfront. Keep back a retention, often 5% of each payment, until after the defects period. Any mobilisation payment should be small and buy something you can see, such as site setup or materials delivered.",
    },
    {
      type: "p",
      text: "The single most common way people lose money is paying ahead of the work. Once the contractor holds more of your money than the value of the work on site, you have lost your leverage. We could not find a published norm for mobilisation fees on private houses in Nigeria, and we will not quote one. Our view is simple: whatever you pay before work starts should be tied to a named purpose, and you should be able to see what it bought within days.",
    },
    {
      type: "table",
      caption: "A typical stage payment plan for a bungalow (our illustration, not a standard)",
      headers: ["Stage", "Pay when", "Check before paying"],
      rows: [
        ["Mobilisation", "Site cleared, setting out done, first materials on site", "Receipts for materials, photos of setting out against the drawing"],
        ["Foundation and DPC", "Foundation cast and damp-proof course level reached", "Engineer’s inspection of trenches and steel before casting"],
        ["Walls to lintel", "Blockwork up to lintel level and lintel cast", "Block quality, wall lines, openings in the right places"],
        ["Roof", "Roof structure and covering complete", "Timber or steel sizes, fixings, no leaks after rain"],
        ["Services and finishes", "Plumbing, electrical first fix, plastering, ceilings, tiling", "Pressure test of pipes, wiring checked before walls are closed"],
        ["Completion", "Practical completion and handover", "Snag list agreed. Retention held until the defects period ends"],
      ],
      foot: "The stages and checks are our own suggestion. The amount at each stage should come from the quantity surveyor’s valuation of work done, not a fixed percentage.",
    },
    {
      type: "p",
      text: "On retention, one Nigerian law firm’s guidance (Fred-Young & Evans) recommends holding 5% of the contract sum until the end of the defects liability period, which it says usually runs 12 months after practical completion. Other contracts use different figures. What matters is that the percentage and the release date are written into the contract.",
    },
    {
      type: "h2",
      id: "contract",
      text: "What should a building contract in Nigeria contain?",
      answer:
        "A clear scope tied to named drawings and a bill of quantities, the contract sum and payment stages, start and completion dates, how variations are priced and approved, retention and the defects period, who buys which materials, insurance, and a dispute clause. A two-page letter is better than nothing, but this checklist is the minimum.",
    },
    {
      type: "ul",
      items: [
        "**The parties.** Full names, addresses, company registration number, and the registration numbers of the builder and engineer responsible.",
        "**Scope of work.** The drawings and bill of quantities listed by name and date, attached to the contract.",
        "**Contract sum.** Whether it is fixed or re-measured, what happens if prices change, and what is excluded.",
        "**Payment stages.** Each stage, what must be complete, and who certifies it before you pay.",
        "**Retention and defects period.** The percentage held, how long the defects period runs, and when the money is released.",
        "**Programme.** Start date, completion date, and what happens if the job runs late.",
        "**Variations.** No extra work is paid for unless it is agreed in writing and priced before it is done.",
        "**Materials.** Who buys what, the specification for blocks, cement, steel and concrete, and the right to reject substandard materials.",
        "**Site rules.** Who controls the store, who holds the keys, and how deliveries are recorded.",
        "**Insurance and safety.** Who insures the works and the workers.",
        "**Termination.** How either side can end the contract, and how work done is valued if it ends.",
        "**Disputes.** A meeting within a fixed number of days, then mediation, then arbitration or court.",
      ],
    },
    {
      type: "p",
      text: "The same law firm guidance flags vague scope, unclear payment terms, scope changes and withheld retention as common sources of construction disputes in Nigeria. It also notes that Nigerian law does not provide a long liability period for hidden defects, so the contract should deal with them. If the sum is large, a lawyer’s review costs little compared with what is at stake.",
    },
    {
      type: "h2",
      id: "materials",
      text: "Should you buy building materials yourself or let the contractor buy them?",
      answer:
        "Either can work. Buying materials yourself controls price and quality, but you take on storage, theft and the risk of buying the wrong quantity. Letting the contractor buy is simpler, but you need receipts, delivery records and spot checks. Whichever you choose, write it into the contract and keep a store record.",
    },
    {
      type: "p",
      text: "Bags of cement disappearing is one of the oldest complaints on Nigerian sites. It is rarely dramatic. Two bags here, five there, a few lengths of rod sold at the end of the day. Over a whole house it adds up, and the cement that does not go into the mix is cement your foundation and blocks did not get. A few habits help:",
    },
    {
      type: "ul",
      items: [
        "**Keep a store book.** Every delivery in, every bag out, signed by the storekeeper and checked against the work done that day.",
        "**Buy close to use.** Do not stockpile months of cement. It hardens in damp storage and it walks.",
        "**Check the cement.** The bag should be intact, the brand and grade printed clearly, and the cement free of lumps. Weigh a few bags at random.",
        "**Check the blocks.** Ask how many bags of cement go into each batch, look for blocks that crumble at the corners, and ask for a strength test. Our [block price guide](/guides/price-of-blocks-in-nigeria) explains the Nigerian standard.",
        "**Check the steel.** Measure rod diameters with a gauge or a simple caliper. Thinner rod than specified is a common shortcut.",
        "**Pay suppliers directly where you can.** It removes one place where money can leak, and you get the receipt.",
      ],
    },
    {
      type: "h2",
      id: "abroad",
      text: "How do you supervise a building project from abroad?",
      answer:
        "Do not rely on one person, and especially not on someone who is also handling the money. Pay an independent site engineer or quantity surveyor to inspect each stage and report to you directly. Ask for dated photos and live video calls, keep payments tied to verified stages, and visit at key points if you can.",
    },
    {
      type: "p",
      text: "Many diaspora builds go wrong through people the owner trusted. In 2022 an executive director of the Federal Mortgage Bank of Nigeria spoke publicly about diaspora Nigerians who had been “swindled or defrauded by agents, friends and even relatives” while trying to own a house at home. That is not a reason to distrust your family. It is a reason not to make any one person both the supervisor and the paymaster.",
    },
    {
      type: "ul",
      items: [
        "**Hire independent eyes.** A registered engineer or quantity surveyor who is paid by you, not by the contractor, and who signs off each stage before you pay.",
        "**Separate the roles.** The person who receives money should not be the only person who reports on progress.",
        "**Ask for live video, not just photos.** Call at a time you choose and ask to see a specific wall, a specific store or the back of the site. Old photos can be resent. A live walk-round is harder to fake.",
        "**Insist on dated, located photos.** Ask for the same views each week, from the same corners, so progress is easy to compare.",
        "**Get a weekly written report.** Work done, materials delivered and used, problems, and next week’s plan. One page is enough.",
        "**Visit at the stages that matter.** If you can travel only once or twice, aim for the foundation before casting and the roof before finishes start.",
      ],
    },
    {
      type: "p",
      text: "Before any of this, make sure the land itself is secure. Our guide to [land documents in Nigeria](/guides/land-documents-in-nigeria) covers what to check before you build.",
    },
    {
      type: "h2",
      id: "red-flags",
      text: "What are the red flags when hiring a building contractor?",
      answer:
        "Be wary of a builder who asks for most of the money upfront, will not give a registration number, refuses a written contract, quotes far below everyone else, has no completed houses you can visit, or discourages independent inspections. Any one of these is a reason to slow down. Two or more is a reason to walk away.",
    },
    {
      type: "ul",
      items: [
        "**Large upfront payment.** “Send everything now so we can buy before prices go up.” Prices do rise, but that is a reason to buy in stages, not to hand over the whole budget.",
        "**No registration number, or one you cannot verify.** Check it yourself on the register.",
        "**No written contract.** “We are brothers, there is no need.” There is every need.",
        "**A price far below the rest.** Ask what has been left out. Usually it is cement, steel or the number of blocks.",
        "**No past work to visit.** A builder with years of experience can show you a house and a client you can call.",
        "**Resistance to inspection.** A good builder welcomes an engineer’s visit, because it protects them too.",
        "**Constant new requests for money with no progress.** If the money keeps finishing and the walls do not move, stop paying and get an independent valuation.",
        "**Skipping the drawings or approval.** A builder who offers to “manage” without approved drawings is putting your house at risk, not saving you time.",
      ],
    },
    {
      type: "h2",
      id: "disputes",
      text: "What should you do if you have a dispute with your contractor?",
      answer:
        "Stop paying for work in question, write down the problem with dates and photos, and ask for a meeting. Get an independent engineer or quantity surveyor to value the work done. If talking fails, use the dispute clause in your contract: mediation first, then arbitration or court. Report unsafe work to your state’s building control agency.",
    },
    {
      type: "ol",
      items: [
        "Pause further payments, but do not stop paying for work that has been properly done and certified. That keeps you on the right side of the contract.",
        "Put the complaint in writing, with photos, dates and the part of the contract it relates to. WhatsApp messages count as a record, but a signed letter is better.",
        "Get an independent valuation of the work done against what you have paid. This turns an argument into a number.",
        "Meet with the contractor and try to agree a way forward in writing, including a revised programme.",
        "If that fails, go to mediation. The Arbitration and Mediation Act 2023 provides for commercial mediation, and settlement agreements reached in mediation are binding on the parties. Arbitration or court comes after that.",
        "If the work is unsafe, such as cracked columns or a weak slab, report it to the state building control agency and stop work until an engineer has inspected it.",
      ],
    },
    {
      type: "h2",
      id: "next-steps",
      text: "How do you choose a building contractor, step by step?",
      answer:
        "Secure the land and get approved drawings first. Have a bill of quantities prepared, then invite two or three registered contractors to price it. Check their registrations, visit their past work and speak to former clients. Agree a written contract with stage payments and retention, and appoint someone independent to inspect each stage.",
    },
    {
      type: "ol",
      items: [
        "Confirm your land title and get approved drawings. See [building approval in Nigeria](/guides/building-approval-in-nigeria).",
        "Have a quantity surveyor prepare a bill of quantities for those drawings.",
        "Shortlist two or three contractors and check every registration number on the official register.",
        "Visit at least one house each contractor has finished, and call the owner.",
        "Compare the priced bills line by line, on the same basis.",
        "Sign a written contract with stage payments, retention, a defects period and a dispute clause.",
        "Appoint an independent engineer or quantity surveyor to inspect and certify each stage before you pay.",
      ],
    },
    {
      type: "p",
      text: "If you would like to talk through a project, including how we would run the [construction](/services/construction) and who would be on site, [send us your plan and location](/contact#contact-form). Ask us the same questions this guide tells you to ask anyone else.",
    },
  ],
  faqs: [
    {
      q: "Can I build a house in Nigeria while living abroad?",
      a: "Yes, and many people do. The ones who succeed usually have approved drawings, a written contract, payments tied to stages, and an independent engineer or quantity surveyor reporting to them directly. The ones who struggle usually sent money to one person who both spent it and reported on it. Plan at least one visit at the foundation stage if you can.",
    },
    {
      q: "Is it safe to let a family member supervise my building?",
      a: "It can be, if they are reporting rather than controlling the money alone, and if a qualified person checks the work. A relative is good at making sure people turn up. They are rarely able to tell whether the steel is the right size or the blocks are strong enough. Pair them with an independent engineer.",
    },
    {
      q: "How much do masons charge per block in Nigeria?",
      a: "Structville reported ₦30 to ₦70 per block laid in May 2022, depending on block size and difficulty, or ₦5,000 to ₦8,000 a day for a mason. Rates have risen since then with inflation and cement prices, so treat these as a floor and ask local masons for current prices, including whether the labourer is paid separately.",
    },
    {
      q: "What is the difference between NIOB and CORBON?",
      a: "NIOB, the Nigerian Institute of Building, is the professional institute for builders. CORBON, the Council of Registered Builders of Nigeria, is the statutory body that registers and licenses builders under the Builders (Registration etc) Act. To confirm someone may practise as a builder, check the CORBON register online by licence number or surname.",
    },
    {
      q: "What is a defects liability period?",
      a: "It is a period after practical completion, often 12 months though contracts vary, during which the contractor must return and fix defects that appear, such as cracks, leaks or faulty fittings. A retention, commonly around 5% of the contract sum, is usually held back until the period ends, so the contractor has a reason to come back.",
    },
    {
      q: "Do I need a written contract with a foreman or artisans?",
      a: "Yes. Even a short signed agreement helps: what work is included, the price, how and when payment is made, who buys materials, the expected finish date, and what happens if the work is poor. Most arguments with artisans come from things that were agreed verbally and remembered differently.",
    },
  ],
  sources: [
    {
      name: "COREN: Registration verification",
      url: "https://portal.coren.gov.ng/verification",
      note: "Official regulator portal, checked 29 November 2026. Verification of engineers and engineering firms by COREN number, with number formats.",
    },
    {
      name: "ARCON: Architects Registration Council of Nigeria",
      url: "https://arconigeria.gov.ng",
      note: "Official regulator website, checked 29 November 2026. Verify Architect tool using the ARCON registration number.",
    },
    {
      name: "QSRBN: Verify RQS and firms",
      url: "https://qsrbn.gov.ng/register-of-rqs-and-firms/",
      note: "Official regulator page, checked 29 November 2026. Search for registered quantity surveyors and firms.",
    },
    {
      name: "CORBON BuMaP: Builders’ licence verification",
      url: "https://bumap.corbon.gov.ng/search/",
      note: "Official regulator portal, checked 29 November 2026. Search by licence number, surname or licence barcode.",
    },
    {
      name: "CORBON: About us",
      url: "https://corbon.gov.ng/aboutUs",
      note: "Official regulator page, checked 29 November 2026. Legal basis, size of the register, and the National Building Code section on supervision by a registered builder.",
    },
    {
      name: "Daily Trust: How 14 states accounted for 47 building collapses in 2024",
      url: "https://dailytrust.com/how-14-states-accounted-for-47-building-collapse-in-2024-report",
      note: "News report on Building Collapse Prevention Guild figures, 27 January 2025. Collapses in 2024, total since 1974, Lagos share.",
    },
    {
      name: "Daily Trust via AllAfrica: N4.6trn lost to building collapse in four years",
      url: "https://allafrica.com/stories/202611030534.html",
      note: "News report, 2 November 2026. Federal collapse totals and a 2026 study of 111 collapses from 2015 to 2025, with causes cited.",
    },
    {
      name: "Legal500 (Fred-Young & Evans): Common disputes and essential provisions in a construction contract in Nigeria",
      url: "https://www.legal500.com/intelligence/nigeria/real-estate-and-construction/common-disputes-and-essential-provisions-in-a-construction-contract-in-nigeria",
      note: "Law firm article, 25 May 2016. Common disputes, recommended contract provisions, 5% retention and a 12-month defects period.",
    },
    {
      name: "Keating Chambers: Arbitration and Mediation Act 2023 (Nigeria)",
      url: "https://www.keatingchambers.com/resources/articles-and-publications/arbitration-and-mediation-act-2023-nigeria",
      note: "Barristers’ chambers article, 2 October 2024. The 2023 Act and the binding effect of mediation settlements.",
    },
    {
      name: "Journal of Civil Engineering and Management: Comparing direct labour and design-bid-build projects in Nigeria",
      url: "https://journals.vilniustech.lt/index.php/JCEM/article/view/4439",
      note: "Peer-reviewed paper by G. I. Idoro, 2012. Time and cost overruns on 130 Nigerian public projects. Only the abstract was used.",
    },
    {
      name: "Structville: The cost of laying blocks in Nigeria",
      url: "https://structville.com/2022/05/the-cost-of-laying-blocks-in-nigeria.html",
      note: "Engineering blog, 20 May 2022. How masons are paid, daily and per-block rates. Dated, used only to show how labour is priced.",
    },
    {
      name: "BusinessDay: NIDCOM, FMBN launch scheme to tackle diaspora Nigerians’ property buying woes",
      url: "https://businessday.ng/?p=666867",
      note: "News report, 9 August 2022. FMBN statement on diaspora Nigerians defrauded by agents, friends and relatives.",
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
      text: "What approval involves and the documents you need before you build.",
    },
    {
      href: "/guides/price-of-blocks-in-nigeria",
      title: "Price of blocks in Nigeria (2026)",
      text: "Current 6-inch and 9-inch block prices by city, with sources.",
    },
  ],
};
