import type { GuideItem } from "../guide-types";

/**
 * Checked on 29 November 2026. The Land Use Act is quoted from the published text. Lagos fee rates come from the
 * Lands Bureau service level agreement (dated September 2025) and press reports of the 2026 Blue Book. FCT fees come
 * from the AGIS processes page, which carries no revision date. Worked costs are our own arithmetic and are labelled
 * as such. Rules differ by state, and fees change, so every figure here should be confirmed before paying.
 */
export const LAND_GUIDE: GuideItem = {
  slug: "land-documents-in-nigeria",
  short: "Land Documents in Nigeria",
  title: "Land Documents in Nigeria, and How to Check Land Before You Buy (2026)",
  seoTitle: "Land Documents in Nigeria: C of O, Consent & How to Verify",
  seoDescription:
    "C of O, Governor’s consent, excision, gazette: which papers protect you, how a land search works in Lagos and Abuja, and the scams to spot first.",
  heroLines: ["LAND DOCUMENTS", "IN NIGERIA"],
  heroText:
    "What each land document means, which ones actually protect a buyer, how to search and chart a plot in Lagos, Abuja, Ogun and Cross River, and what it costs to perfect your title.",
  image: "/images/service-photos/construction-overview.webp",
  imageAlt: "Builders laying earth-brick walls on a residential plot",
  published: "2026-11-29",
  updated: "2026-11-29",
  cta: "project",
  blocks: [
    {
      type: "p",
      text: "Some of the most expensive building problems in Nigeria start before the first block is laid. A buyer pays for a plot and a foundation, then learns the land is under government acquisition, or that another branch of the family sold it to someone else. Good construction cannot fix bad land. This guide explains the documents you will be shown, what each is worth, and how to check a plot before any money changes hands.",
    },
    {
      type: "note",
      title: "Read this first",
      text: "This is general information from a builder, not legal advice. Rules and fees differ from state to state and change often. Before you pay for any land, instruct a **property lawyer** to search the title and a **registered surveyor** to chart the plot. Their fees are small next to the cost of losing the land.",
    },
    {
      type: "h2",
      id: "who-owns-land",
      text: "Who actually owns land in Nigeria under the Land Use Act?",
      answer:
        "Under the Land Use Act 1978, all land in each state is vested in the Governor, who holds it in trust for Nigerians. What you buy is a right of occupancy, usually for a fixed term, not outright ownership. Urban land is controlled by the Governor, while land outside urban areas is managed by the local government.",
    },
    {
      type: "p",
      text: "Section 1 of the Act vests the land in the Governor, to be “held in trust and administered for the use and common benefit of all Nigerians”. The Governor grants **statutory rights of occupancy** (section 5), and local governments grant **customary rights of occupancy** outside urban areas (section 6). In Abuja the Minister of the FCT exercises these powers, which is why FCT papers speak of the Minister’s consent.",
    },
    {
      type: "p",
      text: "Two consequences matter to a buyer. A holder of a statutory right of occupancy cannot sell, mortgage or sublease it “without the consent of the Governor first had and obtained” (section 22). That is Governor’s consent. And the Governor can revoke a right of occupancy for “overriding public interest”, including land the government needs for public purposes (section 28). That is what “under acquisition” means.",
    },
    {
      type: "h2",
      id: "c-of-o",
      text: "What is a Certificate of Occupancy (C of O)?",
      answer:
        "A Certificate of Occupancy is the state’s written evidence that someone holds a right of occupancy over a specific plot, usually for 99 years. It is the strongest document you will normally see, but not a guarantee: it can still be revoked for public purposes, or set aside if someone held a better earlier title.",
    },
    {
      type: "p",
      text: "You will hear several related terms. They are not the same thing, and sellers sometimes blur them on purpose.",
    },
    {
      type: "ul",
      items: [
        "**Right of Occupancy (R of O).** The grant itself. In Abuja, AGIS asks for the original R of O acknowledgement before it releases the C of O. An R of O without the C of O is a step on the way, not the finished title.",
        "**Customary Right of Occupancy.** Granted by a local government over non-urban land, often farmland. Under section 21 of the Act, it cannot be sold without the local government’s approval.",
        "**Global C of O.** One C of O covering a whole estate or a large parcel, held by the developer or the family. Your plot sits inside it, but the certificate is not in your name. You will need your own deed, with consent, carved out of that head title.",
        "**Letter of Allocation.** A government or estate scheme offering you a plot, subject to payment and conditions. It is an offer, not a title, and it can lapse if you miss the conditions.",
      ],
    },
    {
      type: "h2",
      id: "c-of-o-vs-consent",
      text: "What is the difference between a C of O and Governor’s Consent?",
      answer:
        "A C of O is the first grant of the land from government to a holder. Governor’s Consent is the government’s approval when that holder later sells to you. Buying land that already has a C of O does not give you a fresh C of O. You get a Deed of Assignment, consented to by the Governor and registered.",
    },
    {
      type: "p",
      text: "A seller says “the land has C of O”, and the buyer assumes it becomes theirs. It does not. The C of O stays in the original holder’s name, and your proof is the deed to you, stamped, consented and registered. In Lagos, a March 2026 law firm guide describes the route: charting at the Surveyor-General, a clean report to the Lands Bureau, fees assessed and paid, then a title number showing consent was obtained. Until then, you hold a contract, not a perfected title.",
    },
    {
      type: "h2",
      id: "deed-survey",
      text: "What do a Deed of Assignment and a survey plan actually prove?",
      answer:
        "A Deed of Assignment is the instrument that transfers the seller’s interest to you, drafted by a lawyer and registered after consent. A survey plan, signed by a registered surveyor, fixes the plot’s position and boundaries. Neither is a title on its own. The deed proves the transfer, and the plan proves which ground you bought.",
    },
    {
      type: "p",
      text: "An unregistered deed is better than nothing, but get it stamped and registered with consent as soon as you can afford to. A survey plan should be prepared by a surveyor registered with the Surveyors Council of Nigeria and lodged with the state Surveyor-General. Treat the plan the seller hands you as a claim to be checked. Have your own surveyor find the beacons and chart the coordinates.",
    },
    {
      type: "p",
      text: "A **Registered Conveyance** is an older registered deed, usually from before the Land Use Act. Under section 34, developed urban land held before the Act is treated as held under a statutory right of occupancy, and the holder can apply for a C of O. A genuine conveyance with a clean chain of later transfers can be a good root of title, but a lawyer must trace that chain.",
    },
    {
      type: "h2",
      id: "excision-gazette",
      text: "What do excision and gazette mean in Lagos and Ogun?",
      answer:
        "Excision is the government releasing part of land it acquired back to the original community or family. The gazette is the official publication that records which land was excised, with its boundaries. Neither is an individual title. Gazetted excised land is generally safer to buy from the family, but you still need your own deed, consent and registration.",
    },
    {
      type: "p",
      text: "Excision comes up most in Lagos, in areas such as Lekki, Ibeju-Lekki and Epe where large tracts were acquired. Ask for the gazette number and date, get a full copy, and have your surveyor chart your plot against the gazetted boundary. “The village is excised” does not prove that your plot is.",
    },
    {
      type: "p",
      text: "Be very careful with **“excision in progress”**. It means the application has not been approved. The land may still be under acquisition and could be taken back. We would not build on it, and we advise clients not to buy it unless the price reflects the risk and they can afford to lose the money.",
    },
    {
      type: "h2",
      id: "strongest-documents",
      text: "Which land documents are strongest, and which are weak?",
      answer:
        "Strongest: a C of O in the seller’s name, a registered Deed of Assignment with Governor’s consent, or a genuine registered conveyance with a clean chain. Middling: gazetted excision, a customary right of occupancy, a letter of allocation. Weak on their own: receipts, contracts of sale, unregistered deeds, powers of attorney and survey plans without title.",
    },
    {
      type: "table",
      caption: "How strong each land document is, from a buyer’s point of view",
      headers: ["Document", "Who issues it", "What it shows", "Strength on its own"],
      rows: [
        ["Certificate of Occupancy", "State Governor (FCT: Minister)", "The holder has a statutory or customary right of occupancy", "Strong, if genuine and in the seller’s name"],
        ["Governor’s Consent and registered Deed of Assignment", "Lands Bureau, after consent and registration", "Title has passed lawfully from a C of O holder to a buyer", "Strong. This is what a perfected purchase looks like"],
        ["Registered Conveyance", "Older registered deed, pre-1978 or soon after", "A transfer recorded in the land registry", "Strong if the chain is clean, but needs a lawyer to trace"],
        ["Global C of O", "State Governor", "Title over a whole estate or family parcel", "Strong for the holder. You still need your own consented deed"],
        ["Gazette", "State government", "Land has been excised and released to a community or family", "Good evidence that the family can sell. Not your title"],
        ["Excision (approved)", "State government", "Release of acquired land to its original owners", "Middling. Check it is gazetted and covers your plot"],
        ["Customary Right of Occupancy", "Local government", "A right over non-urban land", "Middling. Transfer needs local government approval"],
        ["Right of Occupancy / R of O", "State or FCT", "An offer or grant on the way to a C of O", "Middling. Confirm the C of O has been or can be issued"],
        ["Letter of Allocation", "Government or estate scheme", "An offer of a plot on conditions", "Weak to middling. Can lapse"],
        ["Deed of Assignment (unregistered)", "Seller and buyer, through a lawyer", "A transfer has been agreed and signed", "Weak until stamped, consented and registered"],
        ["Survey Plan", "Registered surveyor, lodged with the Surveyor-General", "The plot’s position and boundaries", "Not a title. Must be charted"],
        ["Contract of Sale", "Seller and buyer", "Agreed terms before the deed", "Weak. Not registrable on its own"],
        ["Power of Attorney", "Owner to an agent", "Someone may act for the owner", "Weak. Does not transfer ownership"],
        ["Receipt (including family receipt)", "Seller or family", "Money was paid", "Weakest. Proof of payment, not of title"],
      ],
      foot: "Our summary of the Land Use Act and the law firm guides listed at the end. A strong document can still be forged or overtaken by acquisition, so every one of them needs a search.",
    },
    {
      type: "cta",
      title: "Land sorted? Plan the build",
      text: "When your title is in order, tell us where the land is and what you want to build. We will talk you through design, drawings and cost.",
      offer: "project",
      context: "Land documents in Nigeria",
    },
    {
      type: "p",
      text: "A **Power of Attorney** lets one person act for another. It does not transfer ownership, whatever the seller says. In the FCT, AGIS lists the Minister’s consent to a Deed of Assignment as requiring a developed plot, which is why undeveloped plots there often change hands by registered power of attorney. You are still relying on the donor’s title. A **receipt**, even a family receipt signed by the Baale, proves only that you paid someone. Keep every receipt, but do not mistake a file of receipts for a title.",
    },
    {
      type: "h2",
      id: "land-search-lagos",
      text: "How do you do a land search in Lagos?",
      answer:
        "Your lawyer applies to the Lagos Land Registry at Alausa, Ikeja, with the title document and survey plan, pays the assessed fee and collects a search report. Your surveyor takes the survey plan to the Surveyor-General’s office for charting, which shows whether the plot is free from acquisition. Tribune reported in 2026 that this takes five to fourteen working days.",
    },
    {
      type: "ol",
      items: [
        "**Get copies** of the title, with its registration details, and the survey plan. Insist on seeing originals before you pay.",
        "**Land Registry search.** Your lawyer files at the Lagos State Land Registry, Alausa, pays the assessed fee and receives a report showing the registered holder, mortgages and other entries.",
        "**Charting.** Your surveyor submits the survey plan to the Office of the Surveyor-General, also at Alausa. The charting report shows whether the plot is free, under acquisition, or committed to a road or other public use.",
        "**Physical inspection.** Your surveyor visits the site, finds the beacons and confirms the coordinates on the plan match the ground you were shown.",
        "**Compare the three.** The names, plot size and coordinates on the title, the search report and the charting report must agree. If they do not, stop.",
      ],
    },
    {
      type: "p",
      text: "On fees, the sources disagree. The Lands Bureau’s own service level agreement, dated September 2025, lists a search fee of ₦3,750. Tribune, in June 2026, said a standard search “typically starts at ₦25,000”. The gap may reflect other charges on top of the bare search fee. Either way, ask for an official assessment and pay only through government channels. Lagos also launched an online e-GIS platform in January 2024 for searching and applying for titles, so ask your lawyer which steps can now be done online.",
    },
    {
      type: "h2",
      id: "verify-other-states",
      text: "How do you verify land in Abuja, Ogun and Cross River?",
      answer:
        "In Abuja, search the plot at AGIS, the Abuja Geographic Information Systems, which lists a search fee of ₦10,000 for individual files. In Ogun, the state has told buyers to verify with the Bureau of Lands and Survey before paying. In Cross River, the Cross River Geographic Information Agency (CRGIA) in Calabar handles land administration and titles.",
    },
    {
      type: "h3",
      text: "Abuja (FCT)",
    },
    {
      type: "p",
      text: "AGIS says a legal search needs an application to the Director of Land Administration, payment of ₦10,000 for an individual file or ₦20,000 for a corporate one, and the original title shown with valid ID. Results are usually ready within 24 hours and at most three days. The page carries no revision date, so confirm the fee. Be especially careful with Area Council papers. In February 2026, the FCT Minister cancelled 485 Area Council land documents across Bwari, AMAC and Kuje layouts after they failed verification and were confirmed fake. An AGIS search is not optional in Abuja.",
    },
    {
      type: "h3",
      text: "Ogun State",
    },
    {
      type: "p",
      text: "Ogun has large areas under government acquisition, and the state government has warned buyers that buying acquired land “would not guarantee legal ownership” and can end in wasted money or punitive charges. Its advice, from 2018, was to verify with the Bureau of Lands and Survey, or the Ministry of Agriculture for farmland, before paying anyone. Confirm the current procedure with the Bureau, and have your surveyor chart the plot before you commit.",
    },
    {
      type: "h3",
      text: "Cross River State",
    },
    {
      type: "p",
      text: "The Cross River Geographic Information Agency (CRGIA) in Calabar runs land administration. In July 2026 the state government said Certificates of Occupancy were being processed and released weekly. Outside Calabar, much land is family or community land, so expect to deal with customary rights and local government approval as well as the state.",
    },
    {
      type: "h2",
      id: "acquisition-setbacks-flood",
      text: "How do you know if land is under acquisition, on a setback or in a flood zone?",
      answer:
        "Charting at the Surveyor-General’s office or AGIS shows government acquisition and land committed to roads and public uses. For drainage channels, rivers and road setbacks, ask the state physical planning office about the plot. For flooding, visit in the rainy season and talk to neighbours. A clean title does not protect a building that blocks a drainage right of way.",
    },
    {
      type: "p",
      text: "Lagos regularly demolishes buildings on drainage setbacks and rights of way. In July 2025 it announced demolitions of buildings encroaching on the Ikota River in Lekki, and told owners to install sheet piles at their own expense to restore the river boundary. Ask your surveyor to show the nearest canal, river or major road on the plan, and your architect to confirm the setback the planning authority will require.",
    },
    {
      type: "ul",
      items: [
        "**Visit in July or September**, not only in the dry season. Look for water marks on fences and walls nearby.",
        "**Look at the soil.** Black, spongy or waterlogged ground often means wetland, and it means deeper and costlier foundations.",
        "**Ask the neighbours** whether the road floods, whether anyone has been served a demolition notice, and who they bought from.",
        "**Check the state’s road and drainage plans.** A quiet road today can be on the alignment of a planned expressway.",
      ],
    },
    {
      type: "h2",
      id: "omo-onile",
      text: "How do you deal with family land and omo onile?",
      answer:
        "Buy family land only from the recognised head of family with the principal members signing, and confirm through the families’ own records and the community who has authority to sell. Expect demands for foundation and roofing money from omo onile in parts of Lagos and Ogun. Both states have anti-land grabbing laws, but enforcement is uneven.",
    },
    {
      type: "p",
      text: "Family land is sold by the family, not by an individual member. The sale should be signed by the head of family and principal members, and your lawyer should confirm who those people are. Disputes between branches of a family are a common reason the same plot gets sold twice.",
    },
    {
      type: "p",
      text: "Omo onile are members of land-owning families who demand payments from buyers at each stage. BusinessDay reported in 2023 that builders in Lagos and Ogun were asked for “owo foundation, owo decking, owo roofing and owo fence”, unreceipted, with work blocked if they refused. One paid about ₦200,000 for a family receipt and then more than ₦1.5 million in stage payments. Lagos passed a Properties Protection Law in 2016, and Ogun an anti-land grabbing law the same year, but the same report found the demands continuing. Our practical advice: buy titled land, fence early, know your neighbours, and agree any genuine community levy once, in writing, with a receipt.",
    },
    {
      type: "h2",
      id: "cost-to-perfect",
      text: "How much does it cost to perfect a land title in Nigeria?",
      answer:
        "In Lagos, the Lands Bureau schedule charges Governor’s consent at 1.5% of the Fair Market Value, with capital gains tax, stamp duty and registration at 0.5% each: about 3% of the Bureau’s valuation in total. The valuation base rose from 1 May 2026, so costs are higher. AGIS lists 8% of value for the Minister’s consent to an assignment.",
    },
    {
      type: "table",
      caption: "Published statutory charges for perfecting a purchase",
      headers: ["Charge", "Rate", "Where and source"],
      rows: [
        ["Governor’s consent fee", "1.5% of Fair Market Value", "Lagos. Lands Bureau service level agreement, September 2025"],
        ["Capital gains tax on land services", "0.5% of Fair Market Value", "Lagos. Same schedule"],
        ["Stamp duty on land services", "0.5% of Fair Market Value", "Lagos. Same schedule"],
        ["Registration fee on land services", "0.5% of Fair Market Value", "Lagos. Same schedule"],
        ["Minister’s consent to a Deed of Assignment or Gift", "8% of the value of the property", "FCT. AGIS processes page, undated"],
        ["Registration of a Power of Attorney", "₦102,000, plus ₦2,000 per extra copy", "FCT. AGIS processes page, undated"],
        ["Legal search", "₦10,000 individual, ₦20,000 corporate", "FCT. AGIS processes page, undated"],
      ],
      foot: "Fair Market Value is the Lands Bureau’s valuation from its Blue Book, not the price you paid. A revised Blue Book took effect in Lagos on 1 May 2026. Professional fees for the lawyer and surveyor are extra and should be agreed in writing.",
    },
    {
      type: "p",
      text: "The Lagos percentages apply to the state’s valuation of the land, and that valuation changed in 2026. Banwo & Ighodalo reported that the revised Blue Book took effect on 1 May 2026, the first revision since 2021. BusinessDay reported that experts put the overall increase at about 300%, with consent charges in Lekki Phase 1 moving from ₦12–18 million in 2015 to ₦40–90 million. Neither source says the percentages themselves changed. So, as our own arithmetic: if the Bureau values your plot at ₦20 million, 3% comes to about ₦600,000 in statutory charges, before survey, charting and legal fees. Get the actual assessment before you budget.",
    },
    {
      type: "p",
      text: "For Ogun and Cross River we did not find a current published fee schedule we could verify, so ask the Bureau of Lands and Survey or CRGIA for a written assessment. Whatever the state, budget for perfecting title from the start. Our guide to the [cost of building a house in Nigeria](/guides/cost-of-building-a-house-in-nigeria) lists it among the costs people most often forget.",
    },
    {
      type: "h2",
      id: "scams",
      text: "What are the most common land scams in Nigeria?",
      answer:
        "Selling the same plot to several buyers, fake or borrowed survey plans, selling land under government acquisition, “excision in progress” sold as excised, forged C of Os and Area Council papers, and agents who sell without the family’s authority. Almost all of them are caught by a registry search, charting and a site visit before payment.",
    },
    {
      type: "ul",
      items: [
        "**Multiple sales.** The same plot sold to two or more people, often by rival family branches. Search before you pay, and register quickly afterwards.",
        "**Fake survey plans.** Real-looking stamps on a plan that charts somewhere else, or nowhere. Never pay a deposit on a photo of a survey plan sent on WhatsApp.",
        "**Land under acquisition.** Cheap plots near new roads and industrial zones are often cheap for a reason.",
        "**Pressure to pay today.** “Another buyer is paying tomorrow” is a sales line. A genuine seller can wait a week for your search.",
        "**Personal accounts for “consent” or “search”.** Government fees are paid through official channels against an assessment.",
        "**Diaspora buying blind.** Hire your own lawyer and surveyor, ask for dated video of the beacons, and do not let a relative’s goodwill replace a search.",
      ],
    },
    {
      type: "h2",
      id: "checklist",
      text: "What should you check before you pay for land?",
      answer:
        "Before paying, get copies of the title and survey plan, have a lawyer search the registry, have a surveyor chart the plot and inspect the beacons, confirm the seller’s authority, check for acquisition, setbacks and flooding, and agree the price and the perfection costs in writing. Pay only after every check comes back clean.",
    },
    {
      type: "ol",
      items: [
        "**Hire your own lawyer and registered surveyor** before you negotiate seriously. Not the agent’s, not the seller’s.",
        "**Collect copies** of the title document, survey plan and any gazette or excision papers.",
        "**Search the title** at the state land registry or AGIS, and check for mortgages, cautions and other buyers.",
        "**Chart the plot** at the Surveyor-General’s office or the state GIS agency to confirm it is free from acquisition.",
        "**Inspect the site** with your surveyor, find every beacon, and walk the boundary.",
        "**Confirm the seller.** For family land, the head of family and principal members. For companies, check registration and who can sign.",
        "**Check setbacks, drainage and flooding**, and ask what the planning office will allow you to build.",
        "**Sign a contract of sale** prepared by your lawyer, then pay, by bank transfer, against receipts.",
        "**Execute the Deed of Assignment** and survey plan in your name, and apply for consent and registration straight away.",
        "**Fence the plot and keep records** of every payment, letter and receipt.",
      ],
    },
    {
      type: "h2",
      id: "documents-for-building",
      text: "What land documents will a builder, bank or approval office ask for?",
      answer:
        "A building approval application normally needs proof of title and a survey plan, along with drawings. Banks generally want a registered title before lending against land. We ask to see the title and survey plan, and we set out on the surveyor’s beacons, because building on the wrong plot or over a boundary is expensive to undo.",
    },
    {
      type: "p",
      text: "A March 2026 law firm guide notes that banks generally require registered titles and an equity contribution before they lend. Planning offices want to know you have a lawful interest in the land and exactly where it is. Our guide to [building approval in Nigeria](/guides/building-approval-in-nigeria) covers what each office asks for. Once the land is clean, read [how to plan a house in Nigeria](/guides/how-to-plan-a-house-in-nigeria) and [how to choose a building contractor in Nigeria](/guides/how-to-choose-a-building-contractor-in-nigeria) before you commit to a design or a builder.",
    },
    {
      type: "p",
      text: "We build in Abuja, Cross River and Ogun State. If you have found a plot and want a builder’s view before you pay, [send us the details](/contact#contact-form). We will tell you what to check, and what the plot will cost to build on. You can also see [how we deliver affordable housing in Nigeria](/affordable-housing-nigeria).",
    },
  ],
  faqs: [
    {
      q: "Is a C of O better than a Deed of Assignment?",
      a: "They do different jobs. A C of O is the original grant to the first holder. A Deed of Assignment transfers that holder’s interest to you. If you are buying land that already has a C of O, the right document for you is a Deed of Assignment with Governor’s consent, stamped and registered. That is a perfected title.",
    },
    {
      q: "Can I build on land with only a receipt and survey plan?",
      a: "You can physically build, and many people do, but you are building on a weak position. A receipt proves payment and a survey plan proves location, neither proves title. If the land turns out to be under acquisition or sold to someone else, the building is at risk. At minimum, search and chart the plot first, then perfect title as soon as you can afford it.",
    },
    {
      q: "How long does Governor’s consent take in Lagos?",
      a: "We did not find a reliable published timeline for consent in 2026, and in practice it varies with the file, the charting result and how complete your documents are. A land search and charting were reported in 2026 to take about five to fourteen working days. Ask your lawyer for a realistic estimate for your file before you plan a construction start date.",
    },
    {
      q: "Can a diaspora Nigerian buy land safely from abroad?",
      a: "Yes, if you pay for independent checks. Appoint your own lawyer and registered surveyor, have them search and chart the plot, and ask for dated video of the beacons. Pay by traceable bank transfer, never cash through a relative. Give a power of attorney only to someone you trust, limited to the specific transaction, and make sure the deed is in your own name.",
    },
    {
      q: "What happens if land I bought is later acquired by government?",
      a: "The Land Use Act allows revocation for overriding public interest, and compensation is generally for improvements such as buildings and crops rather than the full market value of the land. Recovery from a seller who sold acquired land usually means a lawsuit. This is why charting before payment matters more than anything you can do afterwards. Speak to a lawyer immediately if you receive a notice.",
    },
    {
      q: "Is estate land with a global C of O safe to buy?",
      a: "It can be, if the developer’s global C of O is genuine, unencumbered and actually covers your plot. Your lawyer should search the head title for mortgages, confirm the developer’s authority to sell, and make sure you receive a Deed of Assignment or sublease that will be consented and registered. Do not accept a copy of the global C of O as your own title.",
    },
  ],
  sources: [
    {
      name: "Land Use Act 1978 (published text, Ekiti State Government copy)",
      url: "https://www.ekitistate.gov.ng/wp-content/uploads/saber/Land-Use-Act-1978-LawGlobal-Hub.pdf",
      note: "Federal statute, checked 29 November 2026. Sections 1, 2, 5, 6, 21, 22, 28, 34 and 36 on vesting, rights of occupancy, consent and revocation.",
    },
    {
      name: "Lagos State Ministry of Lands: Lands Bureau Service Level Agreement",
      url: "https://lagosmepb.org/wp-content/uploads/SLA-Lands-1.pdf",
      note: "Official fee schedule, file dated September 2025. Consent fee, capital gains tax, stamp duty and registration percentages of Fair Market Value, and the ₦3,750 search fee.",
    },
    {
      name: "Banwo & Ighodalo: Lands Bureau revises fair market value of properties within Lagos State",
      url: "https://www.legal500.com/intelligence/nigeria/real-estate-and-construction/lands-bureau-revises-fair-market-value-of-properties-within-lagos-state",
      note: "Law firm briefing, 28 April 2026. Revised Blue Book effective 1 May 2026, last revised 2021, transitional rule for earlier applications.",
    },
    {
      name: "BusinessDay: Lagos raises land transaction fees to reflect fair market value",
      url: "https://businessday.ng/news/article/lagos-raises-land-transaction-fees-to-reflect-fair-market-value/",
      note: "News report, 13 May 2026. Estimated 300% increase and naira examples for Lekki Phase 1 and Ikoyi.",
    },
    {
      name: "Tribune Online: How to verify a land title document at Alausa Secretariat",
      url: "https://tribuneonlineng.com/verify-land-title-document-alausa-secretariat-guide/",
      note: "News guide, 16 June 2026. Lagos Land Registry search and Surveyor-General charting steps, documents, ₦25,000 starting fee and five to fourteen working days.",
    },
    {
      name: "Nairametrics: Lagos State Govt launches e-GIS platform to apply and verify land titles online",
      url: "https://nairametrics.com/2024/01/27/lagos-state-govt-launches-e-gis-platform-to-apply-and-verify-land-titles-online/",
      note: "News report, 27 January 2024. Launch of Lagos e-GIS for searching and applying for titles.",
    },
    {
      name: "Nairametrics: Lagos govt to demolish buildings encroaching on Ikota River in Lekki area",
      url: "https://nairametrics.com/2025/07/11/lagos-govt-to-demolish-buildings-encroaching-on-ikota-river-in-lekki-area/",
      note: "News report, 11 July 2025. Enforcement of the Ikota River right of way and the sheet-pile requirement.",
    },
    {
      name: "Firmus Advisory: Land acquisition in Lagos State, step-by-step guide",
      url: "https://www.legal500.com/intelligence/nigeria/real-estate-and-construction/land-acquisition-in-lagos-state-step-by-step-guide-and-key-legal-considerations",
      note: "Law firm guide, 24 March 2026. Consent and registration route in Lagos and bank requirements for registered title.",
    },
    {
      name: "AGIS: Processes and payments requirements",
      url: "https://www.agis.fcta.gov.ng/processes-and-payments-requirements/",
      note: "Official FCT page, checked 29 November 2026, no revision date shown. Search fees, power of attorney registration, Minister’s consent at 8% of value, C of O collection.",
    },
    {
      name: "Premium Times: Wike nullifies 485 Abuja land documents over forgery concerns",
      url: "https://www.premiumtimesng.com/news/headlines/858992-wike-nullifies-485-abuja-land-documents-over-forgery-concerns.html",
      note: "News report, 23 February 2026. Cancellation of Area Council documents in Bwari, AMAC and Kuje.",
    },
    {
      name: "BusinessDay: How omo-onile menace in Lagos, Ogun is worsening builders’ woes",
      url: "https://businessday.ng/news/article/how-omo-onile-menace-in-lagos-ogun-is-worsening-builders-woes/",
      note: "News feature, 8 October 2023. Stage payments demanded by omo onile, the 2016 Lagos and Ogun laws.",
    },
    {
      name: "Business Post: Ogun cautions against buying unauthenticated land",
      url: "https://businesspost.ng/general/ogun-cautions-buying-unauthenticated-land",
      note: "News report, 18 February 2018. Ogun State advice to verify with the Bureau of Lands and Survey or Ministry of Agriculture, and its warning on acquired land. Older source, used only for that advice.",
    },
    {
      name: "Cross River State Government: People First, Cross River simplifies Certificate of Occupancy process",
      url: "https://news.crossriverstate.gov.ng/people-first-cross-river-simplifies-certificate-of-occupancy-process-expands-land-title-access/",
      note: "State government news release, 30 July 2026. Role of CRGIA and weekly C of O processing. A government claim, not independently checked.",
    },
  ],
  related: [
    {
      href: "/guides/building-approval-in-nigeria",
      title: "Building approval in Nigeria",
      text: "What the planning office asks for once your land is clean.",
    },
    {
      href: "/guides/how-to-plan-a-house-in-nigeria",
      title: "How to plan a house in Nigeria",
      text: "From plot to drawings to a budget you can trust.",
    },
    {
      href: "/guides/cost-of-building-a-house-in-nigeria",
      title: "Cost of building a house in Nigeria",
      text: "Published 2026 price ranges, cost per square metre and where the money goes.",
    },
  ],
};
