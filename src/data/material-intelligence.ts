import type { GuideItem } from "./guide-types";

/**
 * Material Intelligence: articles on how building materials behave, starting with walling.
 *
 * Editorial rule for this division: these are literature-based reviews. Every figure is quoted from a named
 * source. The figures were first checked for our earlier guides (8 and 22 November 2026), and the source
 * links were confirmed working on 11 December 2026. Our own arithmetic is labelled as such. Ipile has not
 * published its own test results here. When we do, they will be labelled as measured, with method and date.
 * Set `reviewedBy` only after the engineer has actually reviewed an article.
 */

const SOURCES_NOTE =
  "This is a review of published research and guidance, not our own laboratory testing. Figures were checked against the sources below in November 2026, and the links were confirmed working on 11 December 2026.";

const SRC = {
  azojete: {
    name: "AZOJETE: Quality assessment of commercial sandcrete hollow blocks, Kaura District, Abuja",
    url: "https://azojete.com.ng/index.php/azojete/article/download/1019/588",
    note: "Peer-reviewed paper, March 2025. NIS 87 minimum strengths and 28-day strengths of blocks from ten factories.",
  },
  akwaIbom: {
    name: "Nigerian Journal of Technology: sandcrete block quality in Akwa Ibom",
    url: "https://www.nijotech.com/index.php/nijotech/article/view/2045",
    note: "Peer-reviewed paper, 2019. Strength of blocks from twelve firms.",
  },
  ikeja: {
    name: "FUTAJEET: Sandcrete block quality in Ikeja, Lagos",
    url: "https://jeet.futa.edu.ng/index.php/jeet/article/download/23/21/125",
    note: "Peer-reviewed paper, 2015. Strength of blocks from six factories.",
  },
  raheem: {
    name: "Raheem, Bello and Makinde: Comparative study of cement and lime stabilized lateritic interlocking blocks",
    url: "https://repository.run.edu.ng/items/cfdbcbc3-914c-44b3-855d-617927a6af92/full",
    note: "Peer-reviewed, 2010. 28-day strength of Ogbomoso laterite interlocking blocks at 5–25% cement, and the 2 N/mm² NBRRI minimum the authors cite.",
  },
  aurovilleCseb: {
    name: "Auroville Earth Institute: Compressed stabilised earth block",
    url: "https://earth-auroville.com/compressed_stabilised_earth_block_en.php",
    note: "Institution that promotes the technology. Dry and wet strength classes at 5% cement. Figures date from 2005.",
  },
  aurovilleCode: {
    name: "Auroville Earth Institute: Production and use of compressed stabilised earth blocks, code of practice TM06",
    url: "https://wiki.opensourceecology.org/images/3/3d/AVEI_production_and_use_of_compressed_stabalized_earth_blocks.pdf",
    note: "Institutional code of practice, revised 2015. Soil limits, cement share and the drop test for mix moisture.",
  },
  unhcr: {
    name: "UNHCR Geneva Technical Hub: Use of interlocking stabilized soil blocks",
    url: "https://drupalandia.unhcr.info/sites/default/files/2023-04/sustainable-construction-techniques-use-of-interlocking-stabilized-soil-blocks.pdf",
    note: "UN agency technical note, 2023. Clay content for suitable soil, and that soil tests are mandatory.",
  },
  liege: {
    name: "Nshimiyimana, Messan and Courard: Stabilised earth blocks, University of Liège",
    url: "https://orbi.uliege.be/bitstream/2268/256867/1/MTENG-11191-R1.pdf",
    note: "Peer-reviewed. Water erosion of unstabilised and stabilised earth blocks.",
  },
};

export const STRENGTH_ARTICLE: GuideItem = {
  slug: "block-strength-testing",
  short: "Testing block strength",
  title: "How to Test the Strength of Building Blocks in Nigeria",
  seoTitle: "How to Test Block Strength: Sandcrete & Earth Blocks (Nigeria)",
  seoDescription:
    "A sandcrete block should reach 2.5 N/mm², yet many tested market blocks fall short. How strength is measured, what earth blocks reach, and what to ask a yard.",
  heroLines: ["HOW TO TEST", "BLOCK STRENGTH"],
  heroText:
    "The strength a block should have, how to prove it, the quick checks that weed out bad blocks at the yard, and what happened when Nigerian researchers crushed blocks bought off the market.",
  image: "/images/service-photos/general-contracts-procurement-1.webp",
  imageAlt: "Workers watering rows of freshly pressed earth bricks laid out on plastic sheeting to cure",
  published: "2026-12-11",
  updated: "2026-12-11",
  sourcesNote: SOURCES_NOTE,
  cta: "ceb",
  blocks: [
    {
      type: "p",
      text: "Two blocks can look identical in a stack and still differ by half in strength. The difference is in the cement, the mixing and the curing, and none of that is visible once the block is dry. This is why we tell every client the same thing: do not judge a block by its look or its price. Judge it by a number. Here is what that number should be, how it is measured, and how to protect yourself when you buy.",
    },
    {
      type: "table",
      caption: "The numbers that matter, at 28 days",
      headers: ["Block", "What to expect"],
      rows: [
        ["Sandcrete, non-load-bearing wall", "At least 2.5 N/mm²"],
        ["Sandcrete, load-bearing wall", "At least 3.45 N/mm²"],
        ["Cement-stabilised laterite earth block", "At least 2 N/mm²"],
        ["Sandcrete bought from ten Abuja factories", "1.19 – 3.06 N/mm². Only four of ten reached 2.5"],
        ["Laterite interlocking block with 10% cement", "2.60 N/mm², dry"],
      ],
      foot: "Sandcrete minimums are from the Nigerian Industrial Standard NIS 87. The earth-block minimum is the NBRRI figure cited by Raheem, Bello and Makinde (2010), whose laterite results are also shown. The Abuja results are from a 2025 AZOJETE study. N/mm² is the same as MPa. Links are at the end.",
    },
    {
      type: "note",
      title: "How we put this together",
      text: "We built this page from published Nigerian research and standards, not from our own laboratory. Each figure is credited to its source. When we publish test results from our own blocks, we will mark them as our measurements and give the method and the date.",
    },
    {
      type: "h2",
      id: "what-is-strength",
      text: "What does compressive strength mean for a block?",
      answer:
        "It is how much squeezing a block can take before it crushes. A laboratory presses the block until it fails, then divides the failure load by the area of the face it pressed on. The answer is in newtons per square millimetre (N/mm²). The higher the number, the more load the block can carry.",
    },
    {
      type: "p",
      text: "A quick worked example, using our own arithmetic: the top face of a 9-inch block is roughly 450mm × 225mm, about 101,250 mm². Suppose it crushes at 250 kN, which is 250,000 newtons. Divide 250,000 by 101,250 and you get about 2.5 N/mm², right at the sandcrete minimum. One trap with **hollow** blocks: the area can be taken with the holes (gross) or without them (net). Net area is smaller, so the same block reads stronger. Any certificate you are shown should say which area was used and which standard was followed. If it does not, ask.",
    },
    {
      type: "h2",
      id: "sandcrete-minimum",
      text: "How strong should a sandcrete block be in Nigeria?",
      answer:
        "Under the Nigerian Industrial Standard for sandcrete blocks, NIS 87, a non-load-bearing block must reach at least 2.5 N/mm² and a load-bearing block at least 3.45 N/mm². Quote these two numbers to any block yard you buy from, and hold their test results up against them.",
    },
    {
      type: "p",
      text: "Which number applies to you depends on how your building works, and your structural drawings settle that. In a framed building, the concrete columns and beams carry the weight and the block walls mostly fill the gaps. Where the walls themselves hold up the roof or an upper floor, you need the higher figure. If you are unsure which kind of building you have, our [structural design team](/services/structural-design) can read it off your plan.",
    },
    {
      type: "h2",
      id: "market-blocks",
      text: "How strong are the blocks sold in Nigerian markets?",
      answer:
        "Often weaker than they should be. When researchers tested blocks from ten Abuja factories in 2025, they measured 1.19 to 3.06 N/mm²: four reached 2.5 and none reached 3.45. Earlier studies in Akwa Ibom and in Ikeja, Lagos found every block they tested below 2.5. These were local studies, not a national survey.",
    },
    {
      type: "table",
      caption: "Commercial sandcrete blocks tested by Nigerian researchers",
      headers: ["Where", "Blocks tested", "Strength at 28 days", "Met 2.5 N/mm²?"],
      rows: [
        ["Kaura District, Abuja (2025)", "Ten factories", "1.19 – 3.06 N/mm²", "Four of ten. None met 3.45, and none used the mix ratio the standard calls for"],
        ["Akwa Ibom (2019)", "Twelve firms", "0.19 – 1.32 N/mm²", "None"],
        ["Ikeja, Lagos (2015)", "Six factories", "About 0.34 – 0.38 N/mm²", "None"],
      ],
      foot: "Sources, in order: AZOJETE (2025), Nigerian Journal of Technology (2019), FUTAJEET (2015). The researchers mainly blame poor mixing, too little cement and short curing.",
    },
    {
      type: "p",
      text: "None of this means sandcrete is a poor material. Made properly, it meets the standard. It means strength is decided at the yard, and the easiest savings a yard can make are less cement and fewer days of curing. That is why the cheapest block on offer can end up as the most expensive wall. Our [block price guide](/guides/price-of-blocks-in-nigeria) goes into this in detail.",
    },
    {
      type: "h2",
      id: "earth-block-strength",
      text: "How strong should a compressed earth block be?",
      answer:
        "The usual reference for cement-stabilised laterite blocks is a 28-day minimum of 2 N/mm². In a Nigerian study of laterite from Ogbomoso, blocks with 5% cement reached only 1.63 N/mm², while 10% cement reached 2.60. The right dose depends on the soil, so it has to be found by testing.",
    },
    {
      type: "table",
      caption: "Laterite interlocking blocks: cement dose against 28-day dry strength",
      headers: ["Cement in the block", "Compressive strength"],
      rows: [
        ["5%", "1.63 N/mm²"],
        ["10%", "2.60 N/mm²"],
        ["15%", "2.78 N/mm²"],
        ["20%", "2.82 N/mm²"],
        ["25%", "3.12 N/mm²"],
      ],
      foot: "Source: Raheem, Bello and Makinde (2010). One laterite from Ogbomoso. Your soil will give different results.",
    },
    {
      type: "p",
      text: "Two things stand out in those results. First, more cement stops paying off quickly: going from 10% to 20% added only about 0.2 N/mm². The aim is the lowest dose that passes for your soil, not the most you can afford. Second, earth blocks lose strength when wet. The Auroville Earth Institute grades its best blocks at 5% cement as 5–7 N/mm² dry but only 3–4 N/mm² wet. So ask for the wet figure, and design walls that stay dry: a raised plinth, a damp-proof course and generous roof overhangs.",
    },
    {
      type: "h2",
      id: "lab-test",
      text: "How is block strength tested in a laboratory?",
      answer:
        "Blocks are picked at random from the batch, left to cure to the test age (normally 28 days), measured, and then crushed one by one in a compression machine. The load at failure, divided by the loaded area, is the strength. A useful report gives the average, the lowest result and the standard used.",
    },
    {
      type: "ol",
      items: [
        "**Pick at random.** Take blocks from different parts of the stack and from different production days. Do not let the yard choose the best-looking ones for you.",
        "**Wait for the test age.** The usual reference is 28 days. A younger block will normally test lower.",
        "**Test wet as well as dry.** For earth blocks, soak some before crushing, because the wet strength is what matters in the rainy season.",
        "**Measure, then crush.** The laboratory measures each block, loads it until it breaks and records the load.",
        "**Read the full report.** Look for every individual result, the average, the lowest, the area used (gross or net), the age and the standard followed.",
      ],
    },
    {
      type: "p",
      text: "Most university civil engineering departments and commercial materials laboratories in Nigeria can run compression tests. Before you send blocks, ask how many they need and how they will report the results. That way the test answers the question you are actually asking.",
    },
    {
      type: "h2",
      id: "site-checks",
      text: "Which checks can you do on site without a laboratory?",
      answer:
        "Go to the yard and look at how blocks are cured. Check that edges and corners are crisp and do not crumble. Drop a cured block from waist height onto firm ground: a sound block should not shatter. For earth blocks, soak a cured block in water for a day and see that it holds together.",
    },
    {
      type: "ul",
      items: [
        "**How they cure.** New blocks belong in the shade, kept damp. Fresh blocks drying in full sun on the day they were made should worry you.",
        "**Edges and faces.** Look for sharp edges and corners. A block that sheds sand or crumbles in your hand is a warning, though it does not prove low cement on its own.",
        "**The drop.** Let a cured block fall from waist height onto firm ground. If it breaks into pieces, walk away. This catches the worst blocks, but passing it does not mean a block is strong enough.",
        "**The soak, for earth blocks.** Leave a fully cured block in a bucket of water for a day. If it softens or falls apart, it was poorly stabilised. Again, this screens out bad blocks; it does not measure strength.",
        "**How old they are.** Ask when the blocks were made. A block sold a few days after pressing is nowhere near its final strength.",
      ],
    },
    {
      type: "p",
      text: "Think of these as ways to say no quickly. None of them can tell you that a block reaches 2.5 or 3.45 N/mm². Only a laboratory result on the batch you are buying can do that.",
    },
    {
      type: "h2",
      id: "ask-supplier",
      text: "What should you ask a block supplier before you buy?",
      answer:
        "Ask for recent, dated strength results, the mix ratio or cement dose, how long blocks cure before sale, and whether results use gross or net area. For earth blocks, ask for the wet strength too. A good supplier answers easily. One who cannot answer has told you what you need to know.",
    },
    {
      type: "ol",
      items: [
        "May I see your latest strength test results, with the date and the name of the laboratory?",
        "What is your mix ratio or cement dose, and how do you measure it out?",
        "How many days do blocks cure before you sell them, and how do you keep them damp?",
        "For earth blocks: what strength do they reach after soaking?",
        "Can I pick blocks at random from this batch and send them for testing?",
      ],
    },
    {
      type: "p",
      text: "We are happy to be asked the same questions about our own blocks. To work out how many blocks your walls need before you buy, use our [block calculator](/construction-tools/block-calculator). To see how the soil and the cement dose decide an earth block's strength, read our article on [soil for compressed earth blocks](/material-intelligence/soil-suitability).",
    },
  ],
  faqs: [
    {
      q: "What is the minimum strength of a sandcrete block in Nigeria?",
      a: "Under NIS 87, a non-load-bearing sandcrete block must reach 2.5 N/mm² and a load-bearing block 3.45 N/mm², measured as compressive strength at 28 days.",
    },
    {
      q: "Is the drop test a reliable strength test?",
      a: "No. Dropping a cured block from waist height weeds out very weak blocks, but it cannot show whether a block reaches 2.5 or 3.45 N/mm². For that you need a laboratory compression test on a random sample from your batch.",
    },
    {
      q: "Are compressed earth blocks as strong as sandcrete blocks?",
      a: "They can be. In a Nigerian study, laterite interlocking blocks with 10% cement reached 2.60 N/mm² at 28 days, above the 2 N/mm² minimum usually applied to them. Earth blocks are weaker when wet, so ask for the wet strength and design the walls to stay dry.",
    },
    {
      q: "At what age should blocks be tested?",
      a: "28 days is the usual reference age, and it is the age used in the Nigerian studies on this page. Younger blocks normally test lower, so check the age on any certificate you are given.",
    },
  ],
  sources: [SRC.azojete, SRC.akwaIbom, SRC.ikeja, SRC.raheem, SRC.aurovilleCseb],
  related: [
    { href: "/material-intelligence/soil-suitability", title: "Soil for earth blocks", text: "How to tell whether a soil can make good compressed earth blocks." },
    { href: "/guides/compressed-earth-bricks-vs-sandcrete-vs-burnt-bricks", title: "Earth bricks vs sandcrete", text: "Strength, cost, speed and thermal performance compared." },
    { href: "/guides/price-of-blocks-in-nigeria", title: "Price of blocks in Nigeria", text: "Dated 2026 prices for 6-inch and 9-inch blocks, with sources." },
    { href: "/construction-tools/block-calculator", title: "Block calculator", text: "How many blocks your walls need." },
  ],
};

export const SOIL_ARTICLE: GuideItem = {
  slug: "soil-suitability",
  short: "Soil for earth blocks",
  title: "Soil Suitability for Compressed Earth Blocks: How to Test Your Soil",
  seoTitle: "Soil for Compressed Earth Blocks: Clay Content & Simple Tests",
  seoDescription:
    "Good earth-block soil has 15–35% clay and no topsoil; laterite is the usual pick. Simple field tests, the jar test, cement dose and why trial blocks decide it.",
  heroLines: ["SOIL FOR", "EARTH BLOCKS"],
  heroText:
    "How to tell whether the ground on your plot can become your walls: what good soil looks like, the tests you can run with a bottle and your hands, when to call a laboratory, and why trial blocks have the final say.",
  image: "/images/service-photos/ceb-press.webp",
  imageAlt: "Crew in orange overalls at manual earth-brick presses, with soil in buckets and finished bricks beside the press",
  published: "2026-12-11",
  updated: "2026-12-11",
  sourcesNote: SOURCES_NOTE,
  cta: "ceb",
  blocks: [
    {
      type: "p",
      text: "A compressed earth block is mostly soil, so the soil sets the terms for everything after it: how much cement you buy, how strong the blocks get and how they cope with rain. Some soils make excellent blocks. Others will not work at any sensible cement dose. Finding out which you have costs very little, and finding out too late costs a great deal. Here is how to check.",
    },
    {
      type: "table",
      caption: "What good earth-block soil looks like",
      headers: ["Check", "What to look for"],
      rows: [
        ["Clay content", "Between 15% and 35%"],
        ["Too much clay", "Above 40% clay, the soil is not suitable"],
        ["Topsoil and organic soil", "Never. Dig past it to the sub-soil"],
        ["Laterite", "The usual Nigerian choice. In one study, 10% cement or more met the strength minimum"],
        ["Testing", "Always test before you produce"],
      ],
      foot: "Clay range and the testing rule: UNHCR technical note (2023). Clay limit and topsoil rule: Auroville Earth Institute code of practice. Laterite results: Raheem, Bello and Makinde (2010). Links are at the end.",
    },
    {
      type: "note",
      title: "How we put this together",
      text: "We built this page from published research and guidance, not from our own soil tests. Each limit is credited to its source. Soil can change within a single plot, so use these figures to screen your soil, then confirm with trial blocks made from it.",
    },
    {
      type: "h2",
      id: "suitable-soil",
      text: "What soil makes good compressed earth blocks?",
      answer:
        "A sub-soil with enough clay to hold together and enough sand to stop it cracking. Published guidance puts the sweet spot at 15–35% clay and rules out anything above 40%. Topsoil and soil rich in organic matter should never be used. In Nigeria, laterite dug from below the topsoil is the usual choice.",
    },
    {
      type: "p",
      text: "Think of clay as the soil's own glue. With too little, the block crumbles. With too much, the block swells when wet and shrinks as it dries, and it cracks. Sand and gravel are the skeleton that keeps it in shape. Organic matter, the dark layer at the surface, weakens the block and rots over time, so it has to be stripped off and set aside. That is why the red laterite underneath is so widely used for earth blocks in Nigeria, and why it was the soil tested in the Nigerian strength study we cite below.",
    },
    {
      type: "h2",
      id: "field-tests",
      text: "How can you test soil on site?",
      answer:
        "Three free tests give you a first read. Smell a damp sample: a musty smell means organic matter. Rub it between your fingers to feel how gritty, floury or sticky it is. Then do a jar test, shaking soil and water in a clear bottle and reading the layers as they settle. These tests screen a soil; they cannot approve it.",
    },
    {
      type: "ol",
      items: [
        "**Dig past the topsoil.** Take samples from the depth you will actually be digging, and from several spots, because soil changes across a plot.",
        "**Smell it.** Sniff a freshly dug, damp handful. Musty or rotten means humus, and that soil is out.",
        "**Feel it.** Rub moist soil between your fingers. Sand is gritty, silt feels like flour, clay is sticky and smooth.",
        "**Jar test.** Fill a clear bottle a quarter to a third with soil, top it up with water, shake hard and leave it. Sand drops in seconds; silt and clay take much longer. After a day, compare the thickness of each layer to estimate the mix.",
      ],
    },
    {
      type: "p",
      text: "Treat the jar test as an estimate. Fine clay can stay cloudy in the water for a long time, and the boundary between layers is often blurred. It is good for ruling out soil that is plainly too sandy or too clayey, and for comparing two or three pits on the same site.",
    },
    {
      type: "h2",
      id: "lab-tests",
      text: "When do you need a laboratory soil test?",
      answer:
        "When your field results sit on the borderline, when you plan to press blocks in large numbers, or when the walls will carry load. A geotechnical laboratory can measure the soil's particle sizes and its plasticity, which give you a much firmer starting point for the cement dose than a jar ever can.",
    },
    {
      type: "p",
      text: "Even a full laboratory report cannot tell you how strong the finished block will be. That also depends on the cement dose, the press, how wet the mix is and how well the blocks are cured. Only trial blocks bring all of that together.",
    },
    {
      type: "h2",
      id: "cement-dose",
      text: "How much cement does a soil need?",
      answer:
        "There is no single answer; it depends on the soil. Published guidance suggests 3% as a minimum, about 5% as typical and 8–10% as the most that is usually economic, by weight. In one Nigerian laterite, 5% cement fell short of the 2 N/mm² minimum, while 10% passed at 2.60 N/mm².",
    },
    {
      type: "table",
      caption: "Cement dose: guidance and one Nigerian result",
      headers: ["What it is", "Cement share", "Note"],
      rows: [
        ["Code of practice guidance", "Minimum 3%, typical 5%, economic maximum 8–10%", "By weight of soil. No technical upper limit is given."],
        ["Laterite blocks from Ogbomoso", "5% gave 1.63 N/mm². 10% gave 2.60. 25% gave 3.12", "28-day dry strength."],
      ],
      foot: "Sources: Auroville Earth Institute code of practice; Raheem, Bello and Makinde (2010). They cover different soils and methods, so use them as a range to test, not a recipe.",
    },
    {
      type: "h2",
      id: "mix-moisture",
      text: "How do you check the moisture of the mix?",
      answer:
        "Use the drop test. Squeeze a ball of the mixed soil and cement in your hand and drop it from about one metre onto a hard surface. Three or four pieces means the moisture is right. If it bursts into dust, it needs more water. If it flattens or barely cracks, it is too wet.",
    },
    {
      type: "h2",
      id: "trial-blocks",
      text: "Why are trial blocks the test that matters?",
      answer:
        "Because they test everything at once: your soil, your cement dose, your press and your curing. Press a few blocks at two or three cement doses, cure them, soak some, crush them, and pick the lowest dose that reaches the strength you need. It takes a few days and a little cement, and it protects the whole build.",
    },
    {
      type: "p",
      text: "Our article on [how to test block strength](/material-intelligence/block-strength-testing) explains how blocks are crushed and which numbers to aim for. Curing is as important as the mix: fresh blocks have to stay damp while the cement gains strength. Our [step-by-step guide to building with interlocking earth bricks](/guides/how-to-build-with-interlocking-earth-bricks#curing) covers curing in detail.",
    },
    {
      type: "h2",
      id: "wrong-soil",
      text: "What goes wrong with unsuitable soil?",
      answer:
        "Clay-heavy soil shrinks and cracks as the blocks dry. Very sandy soil will not bind and eats cement. Organic topsoil weakens the blocks. And earth with no cement in it cannot stand up to water: in a University of Liège laboratory study, unstabilised earth blocks began breaking down as soon as they went into water.",
    },
    {
      type: "p",
      text: "Most of these problems show up at the trial-block stage, which is the best reason to make trial blocks. Water is the one that waits until the wall is built. Even well-stabilised blocks are weaker when soaked, so the design has to keep water off the walls with a raised plinth, a damp-proof course and wide roof overhangs. Our [earth brick building guide](/guides/how-to-build-with-interlocking-earth-bricks) covers each of these.",
    },
    {
      type: "p",
      text: "Have a plot and wondering whether its soil could become your walls? [Tell us about it](/contact?enquiry=ceb#contact-form). You can also read more about [Compressed Earth Bricks](/compressed-earth-bricks) and how they compare with [sandcrete and burnt bricks](/guides/compressed-earth-bricks-vs-sandcrete-vs-burnt-bricks).",
    },
  ],
  faqs: [
    {
      q: "Can I use any soil to make compressed earth blocks?",
      a: "No. Topsoil and organic soil are out, and so is soil with more than 40% clay. Published guidance treats 15–35% clay as suitable. Test your soil first, then press trial blocks before full production.",
    },
    {
      q: "Is laterite good for earth blocks?",
      a: "Laterite from below the topsoil is the most common choice for cement-stabilised blocks in Nigeria. In one Nigerian study, laterite blocks with 10% cement met the 2 N/mm² minimum while 5% did not. Every laterite is different, so test yours.",
    },
    {
      q: "How accurate is the jar test?",
      a: "It gives a rough split of sand, silt and clay, which is enough to rule out obviously unsuitable soil and to compare pits. It is not a laboratory particle-size test, and it cannot predict block strength. Trial blocks do that.",
    },
    {
      q: "Why must the topsoil be removed?",
      a: "Topsoil holds organic matter, which weakens blocks and rots over time. Strip it off and press your blocks from the sub-soil underneath.",
    },
  ],
  sources: [SRC.unhcr, SRC.aurovilleCode, SRC.raheem, SRC.liege],
  related: [
    { href: "/material-intelligence/block-strength-testing", title: "Testing block strength", text: "What strength a block should have and how it is tested." },
    { href: "/guides/how-to-build-with-interlocking-earth-bricks", title: "Building with earth bricks", text: "Eleven steps from soil test to finished wall." },
    { href: "/compressed-earth-bricks", title: "Compressed Earth Bricks", text: "How we make interlocking earth bricks and what they save." },
  ],
};

export const MATERIAL_ARTICLES: GuideItem[] = [STRENGTH_ARTICLE, SOIL_ARTICLE];

/** Existing guides that belong to this division. They keep their /guides URLs. */
export const MATERIAL_GUIDES = [
  "compressed-earth-bricks-vs-sandcrete-vs-burnt-bricks",
  "how-to-build-with-interlocking-earth-bricks",
  "price-of-blocks-in-nigeria",
];

export function getMaterialArticle(slug: string) {
  return MATERIAL_ARTICLES.find((a) => a.slug === slug);
}
