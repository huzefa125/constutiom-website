import type { GuideItem } from "../guide-types";

/**
 * Rules, timelines and fee bases are quoted from the source named next to them, checked on 29 November 2026.
 * No naira fee amounts are given because we found no current official schedule we could verify.
 * Where official and reported timelines differ, both are shown. Our own advice is labelled as such.
 */
export const APPROVAL_GUIDE: GuideItem = {
  slug: "building-approval-in-nigeria",
  short: "Building Approval in Nigeria",
  title: "Building Approval in Nigeria: Process, Documents, Cost and Timelines (2026)",
  seoTitle: "Building Plan Approval in Nigeria: Steps, Cost & Time 2026",
  seoDescription:
    "Who approves building plans in Abuja, Lagos, Ogun and Cross River, the documents you need, how fees are set and how long it takes. Sourced, 2026.",
  heroLines: ["BUILDING APPROVAL", "IN NIGERIA"],
  heroText:
    "Who issues a building permit in Abuja, Lagos, Ogun and Cross River, the documents you need, how fees are worked out, how long it really takes, and what happens if you build without one.",
  image: "/images/service-photos/structural-design-2.webp",
  imageAlt: "Builders on timber scaffolding working at roof level on a brick bungalow under construction",
  published: "2026-11-29",
  updated: "2026-11-29",
  cta: "project",
  blocks: [
    {
      type: "p",
      text: "**To build legally in Nigeria you need an approved building plan from your state’s planning authority**: Development Control (AMMC) in Abuja, LASPPPA in Lagos, OGPDPA in Ogun. You apply with your title document, survey plan and drawings stamped by registered professionals, pay fees assessed for your building, and wait from a few weeks to three months.",
    },
    {
      type: "p",
      text: "Much of the trouble we see on Nigerian building sites starts before the first block is laid. Someone buys land, pays a draughtsman for a plan, and starts the foundation while the approval is “in process”. Months later a red X appears on the wall, or the site is sealed. This guide explains what building approval is, who issues it in the states where we work, what it costs to get and what it costs to skip.",
    },
    {
      type: "table",
      caption: "At a glance: building approval in four places, 2026",
      headers: ["Where", "Who approves", "What we know about timing"],
      rows: [
        ["Abuja (FCT)", "Department of Development Control, under the Abuja Metropolitan Management Council (AMMC), FCTA", "Planning law allows up to 3 months. A 2023 FCT statement said 90 days, with 60 as a target."],
        ["Lagos", "LASPPPA for the planning permit, LASBCA for building control and completion", "Official targets quoted between 10 and 28 working days after all documents and payment."],
        ["Ogun", "Ogun State Planning and Development Permit Authority (OGPDPA), under the Ministry of Physical Planning and Urban Development", "No published timeline we could verify."],
        ["Cross River", "Ministry of Lands, through the Urban Development Authority", "No published timeline we could verify."],
      ],
      foot: "Sources and dates for each line are in the sections below. Confirm current rules with the agency before you apply.",
    },
    {
      type: "cta",
      title: "Need drawings for your approval?",
      text: "An approval needs architectural and structural drawings stamped by registered professionals. Our [structural design service](/services/structural-design) prepares structural drawings under a COREN-registered engineer. Tell us where your land is and what you want to build.",
      offer: "project",
      context: "Building plan approval in Nigeria",
    },
    {
      type: "note",
      title: "Read this first",
      text: "This is general information from a builder, not legal advice. Rules, fees and portals change, sometimes several times a year. Check the current requirements with the agency for your plot, or ask a registered town planner who files there regularly.",
    },
    {
      type: "h2",
      id: "what-is",
      text: "What is building approval, and do you really need it?",
      answer:
        "Building approval, also called a building permit, planning permit or approved building plan, is the government’s written permission to put up a specific building on a specific plot. Federal planning law says any land development needs approval from the relevant Development Control Department. Without it, your building can be served notices, sealed or demolished.",
    },
    {
      type: "p",
      text: "The rule comes from the Nigerian Urban and Regional Planning Act. Section 28 says approval of the relevant Development Control Department “shall be required for any land development”, and section 30 says plans must be prepared by a registered architect, town planner or engineer. Each state then runs its own version through its own law and agencies. People use “building approval”, “building permit” and “planning permit” for the same document, and we will too.",
    },
    {
      type: "p",
      text: "Three practical reasons to get it, beyond the law. First, demolition and sealing risk: enforcement teams in Abuja and Lagos act on unapproved buildings, and an amnesty does not last forever. Second, money: if you later want to mortgage, sell or let the property, expect the buyer’s lawyer, valuer or lender to ask for the approved plan. Third, safety: the approval process is the only point at which a qualified official checks your structural drawings before concrete is poured.",
    },
    {
      type: "h2",
      id: "who-issues",
      text: "Who issues building approval in Abuja, Lagos, Ogun and Cross River?",
      answer:
        "In Abuja, the Department of Development Control under AMMC. In Lagos, LASPPPA issues the planning permit and LASBCA controls construction and issues the completion certificate. In Ogun, the Ogun State Planning and Development Permit Authority. In Cross River, the Ministry of Lands through the Urban Development Authority. Other states use their own planning boards.",
    },
    {
      type: "table",
      caption: "Which agency handles building approval, by state",
      headers: ["State", "Agency", "Notes"],
      rows: [
        ["FCT (Abuja)", "Department of Development Control, AMMC, Federal Capital Territory Administration", "Has an online submission portal with registration. Ground rent must be cleared before a plan is processed (FCTA, 2022)."],
        ["Lagos", "Lagos State Physical Planning Permit Authority (LASPPPA)", "Issues planning permits. Since 1 April 2026 all applications go through the online Electronic Planning Permit Processing System (EPPPS)."],
        ["Lagos", "Lagos State Building Control Agency (LASBCA)", "Inspects construction, certifies stages, removes illegal and distressed buildings, and issues the Certificate of Completion and Fitness for Habitation."],
        ["Ogun", "Ogun State Planning and Development Permit Authority (OGPDPA)", "Headquarters at Oke-Mosan, Abeokuta, with 22 town planning zonal offices (2023). E-planning piloted in six zones (2026)."],
        ["Cross River", "Ministry of Lands, through the Urban Development Authority", "The ministry said in July 2025 that building approval rests solely with it, not the Ministry of Housing."],
      ],
      foot: "Agency names checked against official statements and news reports dated 2022 to 2026. Other states have their own planning authorities. Ask at the state ministry responsible for physical planning.",
    },
    {
      type: "p",
      text: "Cross River is worth a word of caution. In July 2025 the Ministry of Housing published approval procedures, and the Ministry of Lands answered with a circular telling the public to disregard it and send all building approval applications to the Ministry of Lands. If two offices give you different instructions, get the answer in writing from the Ministry of Lands before you pay anyone.",
    },
    {
      type: "h2",
      id: "documents",
      text: "What documents do you need for building approval?",
      answer:
        "Expect to provide proof of title, a survey plan, architectural, structural, mechanical and electrical drawings stamped by registered professionals, a structural calculation sheet, tax clearance, and receipts for assessment fees. Bigger or riskier projects add a soil test report, an environmental impact assessment, and clearances from agencies such as fire, drainage and transport.",
    },
    {
      type: "table",
      caption: "Documents checklist for a typical residential application",
      headers: ["Document", "Lagos", "Abuja"],
      rows: [
        ["Title document (C of O, governor’s consent, registered deed or allocation)", "Certified true copy. A provisional permit is possible while title is being registered.", "Allocation or title document. Ground rent must be paid up."],
        ["Survey plan", "Original sun-print survey plan", "Ask the department"],
        ["Architectural drawings", "5 copies, stamped and sealed with an ARCON-endorsed stamp", "Prepared by registered professionals only"],
        ["Structural drawings and calculations", "5 copies, plus a COREN engineer’s calculation sheet and letter of supervision", "Required. Checked against the FCT development control manual."],
        ["Mechanical and electrical drawings", "5 copies, where applicable", "Required as a separate submission type"],
        ["Soil investigation report", "Where applicable. Needed at construction start for buildings above four floors or on weak soils.", "Needed if the building goes beyond two suspended floors"],
        ["Environmental impact assessment", "Where applicable", "For commercial developments"],
        ["Tax clearance or proof of income tax", "Yes. For companies, two directors plus PAYE returns.", "Ask the department"],
        ["Other", "2 passport photos, site photograph, development levy and land use charge receipts, agency clearances where applicable", "Ask the department"],
      ],
      foot: "Lagos list from T&A Legal’s May 2025 guide to the 2019 Lagos regulations. Abuja list from FCT Development Control statements reported in ThisDay (January 2023) and FCTA (2022). “Ask the department” means we found no published rule.",
    },
    {
      type: "p",
      text: "Two points catch first-time builders. The stamp matters: a drawing from an unregistered draughtsman, however neat, is not acceptable, because federal law requires plans to be prepared by a registered architect, town planner or engineer. And the title matters before the drawing does. If your land document is shaky, sort it out first. Our guide to [land documents in Nigeria](/guides/land-documents-in-nigeria) explains which documents carry weight.",
    },
    {
      type: "h2",
      id: "lagos-process",
      text: "How do you get building approval in Lagos?",
      answer:
        "Apply to LASPPPA for a planning permit through the online EPPPS platform, which became compulsory on 1 April 2026. Upload your title, survey and stamped drawings, pay the assessed fees, and wait for approval with conditions or rejection with reasons. Then give LASBCA seven days’ written notice and get authority to commence construction.",
    },
    {
      type: "ol",
      items: [
        "**Check the land use.** Confirm that your plot is zoned for what you want to build, and that the title is in order. A provisional permit is available while the title is still being registered.",
        "**Get stamped drawings.** Architectural drawings with an ARCON-endorsed stamp, and structural drawings signed and sealed by a COREN-registered engineer with a calculation sheet and a letter of supervision.",
        "**Apply on EPPPS.** The state says full automation began on 1 April 2026 and that processing permits outside EPPPS is illegal. Upload documents, receive the fee assessment and pay it.",
        "**Receive the permit.** LASPPPA issues a letter conveying the planning permit and its conditions, or rejects the application with reasons.",
        "**Notify LASBCA.** Give seven days’ written notice of your intention to start, with the permit, approved drawings, a sanitary inspection report, a letter of supervision, a programme of works and, where they apply, a soil report and contractors’ all-risk insurance (for buildings above two floors).",
        "**Start only after authority to commence.** A LASBCA inspector visits the site before the agency grants authority to commence construction works.",
      ],
    },
    {
      type: "p",
      text: "Lagos also requires a permit for renovation, fencing, extra floors and demolition, not only for new buildings. If you are a diaspora owner, note that the whole planning permit step is now online. That helps, but someone still has to receive inspectors on site.",
    },
    {
      type: "h2",
      id: "abuja-process",
      text: "How do you get building plan approval in Abuja?",
      answer:
        "Clear your ground rent, then submit your title, site documents and drawings by registered professionals to the Department of Development Control. Officials check the drawings against the FCT development control manual, compute the fee and stamp the plan after payment. Notify the department before you start, and expect stage inspections up to roofing.",
    },
    {
      type: "ol",
      items: [
        "**Confirm the plot and its land use.** Your design must suit the land use and density set for your area. Visit Development Control before design starts, as the department itself advises.",
        "**Pay up ground rent.** Since 2022 the FCTA has made clearance of all outstanding ground rent a condition for processing a building plan.",
        "**Submit.** Title, site documents and architectural, structural, mechanical and electrical drawings prepared by registered professionals. Add a soil investigation report above two suspended floors, and an environmental impact assessment for commercial work. The department has an online portal with separate submission types for each discipline.",
        "**Assessment and payment.** The drawings are reviewed against the development control manual, the fee is computed, and the plan is stamped after you pay.",
        "**Notify before you start.** Tell the department your commencement date. Excavation and foundations follow the initial approval, and further work follows once officials give the go-ahead.",
        "**Stage inspections and completion.** Inspections continue up to roofing, and a certificate of completion and habitation is issued at the end.",
      ],
    },
    {
      type: "p",
      text: "Satellite towns and Area Council land deserve extra care. Allocation papers alone do not make a building legal. Before you pay for land outside the city centre, ask Development Control whether plans are being approved in that district at all. The department has suspended approvals in some districts in the past while they were brought in line with the master plan.",
    },
    {
      type: "h2",
      id: "ogun-cross-river",
      text: "How does building approval work in Ogun and Cross River?",
      answer:
        "In Ogun, apply to the Ogun State Planning and Development Permit Authority at a zonal office or, in six pilot zones, through the e-planning system. New 2025 planning regulations and a state building code now apply. In Cross River, apply to the Ministry of Lands. A state taskforce began enforcing approvals in 2026.",
    },
    {
      type: "p",
      text: "**Ogun State.** In May 2026 the commissioner unveiled five regulations approved by the House of Assembly, including the Ogun State Planning and Development Permit Regulation 2025, and the Ogun State Building and Construction Code 2025, adapted from the National Building Code. Online permit applications were being piloted in Isheri, Ota, Abeokuta Metro, Abeokuta Central, Sagamu and Ijebu-Ode. The state said enforcement against illegal structures, especially buildings on road setbacks, would intensify. If your plot is in one of the pilot zones near Lagos, such as Ota or Isheri, our advice is to assume enforcement is active.",
    },
    {
      type: "p",
      text: "**Cross River State.** The Ministry of Lands handles building plan approvals through the Urban Development Authority. In February 2026 the state inaugurated a Building Planning and Development Control Taskforce to curb unapproved construction, and the deputy governor urged developers to “strictly adhere to approved building plans”. We did not find a published document list or fee schedule for Cross River, so ask the ministry in Calabar for the current checklist before you design.",
    },
    {
      type: "h2",
      id: "cost",
      text: "How much does building approval cost in Nigeria?",
      answer:
        "There is no single price. Fees are assessed for each building. In Lagos they depend on the planning zone, land use, building size and number of floors, and stage certification adds about 35% of the processing fee. In Abuja they depend on location, type of use and the building’s dimensions. Ask for a written assessment.",
    },
    {
      type: "p",
      text: "We looked for a current official fee schedule for Abuja, Lagos, Ogun and Cross River and did not find one we could verify, so we are not going to quote naira figures. Here is what the sources say about how fees are worked out.",
    },
    {
      type: "ul",
      items: [
        "**Lagos.** Assessment depends on “the location or planning zone, land use, building size or volume, and number of floors”, across four zones, from Zone 1 (Eti-Osa, Ikoyi, Victoria Island) to Zone 4 (Epe, Badagry). The e-planning procedure sets stage certification at 35% of the planning permit processing fee (Nairametrics, September 2026).",
        "**Lagos, other charges.** Depending on the project, the bill can also include application and processing fees, a Spatial Enhancement Contribution, a LASEMA levy and infrastructure development charges. Practitioners quoted by Nairametrics say total regulatory costs on some projects are getting close to 30% of project cost. That is a practitioner estimate for larger projects, not an official rate.",
        "**Abuja.** Fees vary by location, phase and type of use, and are based on the length, breadth, height and volume of the development (FCT Development Control, reported in ThisDay, January 2023). Clearing outstanding ground rent is a separate cost you must meet first.",
        "**Professional fees.** The architect, engineer and town planner who prepare and stamp your drawings charge separately. These are not government fees.",
      ],
    },
    {
      type: "p",
      text: "Our advice: get the official assessment in writing, pay only into government accounts, and keep every receipt. You will need them again for stage certification and for any future sale. The approval is a line in your budget like any other. Our guide to the [cost of building a house in Nigeria](/guides/cost-of-building-a-house-in-nigeria) shows where it sits among the other costs people forget.",
    },
    {
      type: "h2",
      id: "timelines",
      text: "How long does building approval take?",
      answer:
        "Officially, anything from a few weeks to three months. Lagos has quoted targets of 10 working days and, more recently, 28 working days after screening and payment. Federal planning law lets an authority delay a decision by up to 3 months, and a 2023 Abuja statement cited 90 days. Missing documents and queries are what stretch it.",
    },
    {
      type: "table",
      caption: "Official and reported approval timelines",
      headers: ["Where", "Figure", "Source and date", "What to know"],
      rows: [
        ["Lagos", "12–13 working days achieved, 10 working days targeted", "LASPPPA general manager, via Nairametrics, August 2021", "An old target. Applies once all documents are in."],
        ["Lagos", "28 working days after final screening and payment", "Nairametrics, September 2026", "Described as the official benchmark. Queries and clearances can add time."],
        ["Federal law (all states)", "Decision may be delayed up to 3 months", "Urban and Regional Planning Act, section 34", "Rejections must be in writing, with reasons."],
        ["Abuja", "90 days under planning law, 60 days targeted", "FCT Development Control, via ThisDay, January 2023", "A target, not a guarantee."],
        ["Ogun and Cross River", "No published figure found", "", "Ask the agency."],
      ],
      foot: "None of these is an independent measure of how long applications actually take.",
    },
    {
      type: "p",
      text: "The sources disagree, and that is normal. Official clocks start when the file is complete and the fee is paid, not when you first walk in. Our own planning rule, which is an estimate and not a published figure, is to allow at least two to three months from the start of design to an approved plan for a simple house, and longer if the title is still being perfected. Permits also expire. Federal law gives a permit two years: if work has not started in that time, it must be revalidated.",
    },
    {
      type: "h2",
      id: "during-construction",
      text: "What happens after approval: stage certification and the completion certificate?",
      answer:
        "Approval is not the end. In Lagos, LASBCA must authorise the start of work, certify stages during construction and issue a Certificate of Completion and Fitness for Habitation before anyone moves in. In Abuja, Development Control inspects stages up to roofing and issues a completion and habitation certificate at the end.",
    },
    {
      type: "p",
      text: "Lagos takes this seriously. Since April 2026, authority to commence construction and stage certifications are processed through EPPPS, the same platform as the planning permit. Stage certification is a separate fee, set at 35% of the processing fee in the e-planning procedure. The final Certificate of Completion and Fitness for Habitation is issued by LASBCA, and buyers should ask for it as well as the planning permit.",
    },
    {
      type: "p",
      text: "The practical point for anyone building from abroad: inspections happen on site, at set stages, and the inspector will ask who is supervising. Have your engineer’s letter of supervision on file and your approved drawings on site. Build exactly what was approved. If you want to change the design halfway, resubmit first. Adding a floor or converting a house to shops without approval is asking for a contravention notice.",
    },
    {
      type: "h2",
      id: "no-approval",
      text: "What happens if you build without approval?",
      answer:
        "Expect a contravention notice, then a stop-work order, sealing of the site and possible demolition. Federal law lets a Development Control Department order you to submit a plan, alter the building, pull it down or restore the land. In Lagos, a building put up without a planning permit is treated as illegal and liable to demolition.",
    },
    {
      type: "p",
      text: "The sequence on the ground usually starts with paint: a red X, a “Remove by order” mark, or a notice pasted on the wall. Under section 60 of the federal Act, the Control Department can require a developer to submit a plan for approval, make alterations, pull the building down or restore the land. Section 59 makes ignoring an enforcement notice or a stop-work order an offence. The fines written into that federal Act are small, but the real cost is the building. State laws carry their own penalties and are generally the ones enforced.",
    },
    {
      type: "p",
      text: "Do not be reassured by neighbours who built without approval and are still standing. Enforcement comes in waves. After the Lagos amnesty ended in December 2024, LASBCA carried out demolitions in Ogudu GRA and other parts of Lagos. A building that waits years for a visit has simply not had its visit yet.",
    },
    {
      type: "h2",
      id: "regularise",
      text: "Can you regularise a building that has no approval?",
      answer:
        "Often, yes, if the building meets minimum planning standards and is structurally sound. You apply for an as-built permit with your title, survey and as-built drawings, plus a structural integrity test where required, and pay the fees and a penalty. Lagos has run amnesty windows that waived the penalty, most recently in late 2025.",
    },
    {
      type: "p",
      text: "Lagos offers the clearest example. Its 2025 amnesty ran for 61 days, from 1 November to 31 December 2025, and let owners of unapproved residential, commercial and industrial buildings apply without the statutory penalty. Applicants needed a title document, survey plan and as-built architectural drawings and, where applicable, structural, electrical and mechanical drawings, a non-destructive integrity test report and a letter of structural stability, plus a Land Use Planning Analysis Report and tax documents. Only buildings meeting minimum standards were approved. It was the third such window under the current governor. Do not count on a fourth.",
    },
    {
      type: "p",
      text: "Ogun has also invited owners without permits to seek regularisation at its zonal offices or headquarters. Outside an amnesty, expect to pay the normal fees plus a penalty. If the building breaks a setback or sits on a drainage channel or under a power line, regularisation may not be possible at all, and that is the conversation to have with a town planner before you spend money on as-built drawings.",
    },
    {
      type: "h2",
      id: "rejections",
      text: "Why do building plan applications get rejected?",
      answer:
        "Typical reasons are a design that does not match the approved land use or density, missing or unstamped drawings, unclear title, unpaid ground rent in Abuja, and setback or coverage breaches. Federal law also allows rejection if the development would harm the environment or create a nuisance. Rejections must be given in writing, with reasons.",
    },
    {
      type: "ul",
      items: [
        "**Wrong land use.** A block of flats on a plot zoned for a single family house, or shops in a residential estate. Federal law allows rejection when a plan does not conform to the approved plan for the area.",
        "**Unregistered professionals.** Drawings without valid ARCON or COREN stamps, or without a structural calculation sheet.",
        "**Title problems.** Unregistered or disputed title, or an allocation that conflicts with the master plan.",
        "**Unpaid charges.** In Abuja, outstanding ground rent stops processing entirely.",
        "**Setbacks and coverage.** The building is too close to a boundary, road, drain or power line, or covers too much of the plot.",
        "**Missing clearances.** Fire, drainage, transport or environmental reports where the project needs them.",
      ],
    },
    {
      type: "p",
      text: "Nearly all of these are avoidable at design stage. A good architect checks the zoning and plot regulations before drawing a line, and a good engineer produces calculations that match the drawings. That is where our [structural design](/services/structural-design) work starts. If you are still at the drawing board, our guide on [how to plan a house in Nigeria](/guides/how-to-plan-a-house-in-nigeria) walks through the order of decisions.",
    },
    {
      type: "h2",
      id: "setbacks",
      text: "What are setbacks and plot coverage?",
      answer:
        "A setback is the minimum distance your building must keep from the boundaries, road, drains and power lines. Plot coverage is the share of the plot the building’s footprint may occupy. In Lagos, a 2010 regulation summarised in a 2022 study allowed 50% coverage in low-density areas, 60% in medium and 70% in high density.",
    },
    {
      type: "p",
      text: "These two rules decide how big your house can be before you consider the budget. On a typical residential plot, the space left after setbacks and coverage limits is often smaller than buyers expect. Setback distances vary by state, zone, road width and plot, and we did not find a current published figure we could verify, so we will not quote one. Ask for the planning parameters for your plot, in writing, before design starts. In Ogun, the state has singled out structures on road setbacks for enforcement.",
    },
    {
      type: "h2",
      id: "checklist",
      text: "What should you do before you apply for building approval?",
      answer:
        "Confirm your title and land use, get the planning parameters for your plot, hire registered professionals for every drawing, and budget for fees and time. Clear ground rent in Abuja and tax in Lagos. Then apply through the official channel, keep every receipt, and do not start work until you have authority to commence.",
    },
    {
      type: "ul",
      items: [
        "**Title in order.** C of O, governor’s consent, registered deed or allocation, with a survey plan that matches the land on the ground.",
        "**Land use confirmed.** What the plot is zoned for, and whether approvals are being issued in that district.",
        "**Planning parameters in writing.** Setbacks, coverage, height and parking for your plot.",
        "**Registered professionals.** An ARCON-registered architect and a COREN-registered engineer, with stamped drawings and calculations.",
        "**Reports where needed.** Soil test, environmental impact assessment and agency clearances.",
        "**Charges cleared.** Ground rent (Abuja), land use charge and personal income tax (Lagos).",
        "**Official channel only.** EPPPS in Lagos, the Development Control portal or office in Abuja, OGPDPA in Ogun, the Ministry of Lands in Cross River. No agents who promise to “stamp” a plan quietly.",
        "**Receipts kept.** Every payment, every letter, every stamped copy, in one file.",
        "**No work before authority to commence.** Not even the foundation.",
      ],
    },
    {
      type: "p",
      text: "A contractor who says approval is unnecessary, or offers to start while it is “being processed”, is telling you something about how they will handle the rest of your build. Our guide on [how to choose a building contractor in Nigeria](/guides/how-to-choose-a-building-contractor-in-nigeria) covers the other warning signs. If you have a plot in Abuja, Cross River or Ogun and want stamped structural drawings or a builder who will not start without a permit, [send us your details](/contact#contact-form).",
    },
  ],
  faqs: [
    {
      q: "Can I start building while my approval is being processed?",
      a: "You should not. Federal planning law requires approval before any land development, and in Lagos construction may begin only after LASBCA grants authority to commence, following seven days’ written notice. Starting early exposes you to a stop-work order, sealing and fines, and it can complicate the approval itself if what you built differs from the drawings.",
    },
    {
      q: "Do I need approval to renovate or fence my house in Lagos?",
      a: "Yes. Lagos requires a planning permit for renovation, remodelling, fencing, extra floors and demolition, as well as for new buildings. For work on an existing building, Lagos also asks for a letter of structural stability or an integrity report signed by a COREN-registered engineer.",
    },
    {
      q: "How long is a building approval valid?",
      a: "Under the federal Urban and Regional Planning Act, a development permit remains valid for two years from the date the approval is communicated. If work has not started in that time, the permit must be revalidated by the authority that issued it. Lagos applies the same two-year revalidation rule. Check your approval letter for any conditions.",
    },
    {
      q: "Can I get building approval without a C of O?",
      a: "Sometimes. Lagos offers a provisional planning permit to applicants whose title registration is still in progress, backed by evidence such as a stamped purchase receipt or an unregistered deed of assignment. A final permit follows once the title is registered. In Abuja you need your allocation or title document. Either way, unclear title is a common reason for delay.",
    },
    {
      q: "Can I apply for building approval from abroad?",
      a: "Partly. Lagos has handled every planning permit application online through EPPPS since April 2026, and Abuja’s Development Control has an online submission portal. You will still need registered professionals in Nigeria to prepare and stamp drawings, and someone on site to receive inspectors and supervise the work.",
    },
    {
      q: "What is a Certificate of Completion and Fitness for Habitation?",
      a: "It is the certificate LASBCA issues in Lagos after a final inspection to confirm that a building is complete and fit to occupy. It comes after the planning permit and the stage certifications. If you are buying a new house in Lagos, ask for it alongside the planning permit. Abuja issues a similar completion and habitation certificate.",
    },
  ],
  sources: [
    {
      name: "Nigerian Urban and Regional Planning Act (Cap. N138, LFN 2004)",
      url: "https://lawsofnigeria.placng.org/view2.php?sn=394",
      note: "Federal statute, PLAC copy, checked 29 November 2026. Sections 28 to 35 (approval, applications, rejection grounds, 3-month delay limit, two-year validity) and 59 to 60 (penalties, contravention notices).",
    },
    {
      name: "T&A Legal: A developer’s guide to securing building permits in Lagos State",
      url: "https://tundeadisa.com/wp-content/uploads/2025/05/A-Developers-Guide-to-Securing-Building-Permits-in-Lagos-State-1.pdf",
      note: "Law firm guide, May 2025. Lagos documents list, provisional and final permits, when a permit is needed, LASBCA’s role and the notice to commence construction.",
    },
    {
      name: "Nairametrics: Lagos govt automates building approvals, deploys EPPPS platform",
      url: "https://nairametrics.com/2026/04/14/lagos-govt-automates-building-approvals-deploys-eppps-platform/",
      note: "News report, 14 April 2026. Full automation from 1 April 2026, and commencement and stage certification processed on EPPPS.",
    },
    {
      name: "Nairametrics: The 30% building tax that’s driving up the cost of housing in Lagos",
      url: "https://nairametrics.com/2026/09/06/the-30-building-tax-thats-driving-up-the-cost-of-housing-in-lagos/",
      note: "News analysis, 6 September 2026. How Lagos permit fees are assessed, the four zones, stage certification at 35% of processing fee, the 28-working-day benchmark, and practitioner estimates of regulatory cost.",
    },
    {
      name: "Nairametrics: Lagos to further reduce physical planning permit processing time",
      url: "https://nairametrics.com/2021/08/17/lagos-to-further-reduce-physical-planning-permit-processing-time/",
      note: "News report, 17 August 2021. LASPPPA’s stated 12–13 working days and 10-day target. Older figure.",
    },
    {
      name: "Premium Times: Lagos govt reintroduces planning permit amnesty programme",
      url: "https://www.premiumtimesng.com/news/top-news/834269-lagos-govt-reintroduces-planning-permit-amnesty-programme-to-regularise-unapproved-buildings.html",
      note: "News report, 10 November 2025. Dates, documents and conditions of the 2025 amnesty, and demolitions after the 2024 window closed.",
    },
    {
      name: "ThisDay: Due process of obtaining development control in FCT",
      url: "https://www.thisdaylive.com/2023/01/26/due-process-of-obtaining-development-control-in-fct",
      note: "Interview with the FCT Development Control director, January 2023 (date from the page address). Abuja process, fee basis, 90-day timeline and 60-day target, stage inspections and completion certificate.",
    },
    {
      name: "Leadership: N29bn debt: FCTA declares no payment, no building plan approval",
      url: "https://leadership.ng/n29bn-debt-fcta-declares-no-payment-no-building-plan-approval/",
      note: "News report, 29 August 2022. Ground rent clearance as a condition for building plan approval in the FCT.",
    },
    {
      name: "Cross River State Government: Clarification on statutory responsibility for building approvals",
      url: "https://news.crossriverstate.gov.ng/clarification-on-statutory-responsibility-for-building-approvals-in-cross-river-state/",
      note: "Official news, 28 July 2025. Building approval rests with the Ministry of Lands through the Urban Development Authority.",
    },
    {
      name: "Voice of Nigeria: Ogun State unveils new rules to regulate urban sprawl",
      url: "https://von.gov.ng/ogun-state-unveils-new-rules-to-regulate-urban-sprawl/",
      note: "Public broadcaster, 5 May 2026. Ogun’s 2025 planning regulations, building code and e-planning pilot zones.",
    },
    {
      name: "Oasis Magazine: Obey physical planning laws, Ogun govt urges CDAs",
      url: "https://oasismagazine.com.ng/2023/12/obey-physical-planing-laws-ogun-govt-urges-cdas/",
      note: "News report, 16 December 2023. Names OGPDPA, its 22 zonal offices and Oke-Mosan headquarters, and invites owners to regularise.",
    },
    {
      name: "Acta Horticulturae et Regiotecturae: Private open space and building footprint coverage in Lagos (Fadera, 2022)",
      url: "https://reference-global.com/download/article/10.2478/ahr-2022-0008.pdf",
      note: "Peer-reviewed paper, 2022. Summarises Lagos plot coverage limits by density from the 2010 building regulation. May have been revised since.",
    },
  ],
  related: [
    {
      href: "/guides/land-documents-in-nigeria",
      title: "Land documents in Nigeria",
      text: "C of O, governor’s consent, deed of assignment and survey plan explained.",
    },
    {
      href: "/guides/how-to-plan-a-house-in-nigeria",
      title: "How to plan a house in Nigeria",
      text: "The order of decisions from plot to drawings to budget.",
    },
    {
      href: "/guides/how-to-choose-a-building-contractor-in-nigeria",
      title: "How to choose a building contractor",
      text: "What to check before you hand anyone your money.",
    },
  ],
};
