# Ipile Earth SEO plan

Last updated: 5 December 2026

## Status

The site is live. `ipileearth.com.ng` redirects (308) to `https://www.ipileearth.com.ng`, which matches `SITE_URL` and every canonical tag.

Search Console baseline, 6 November to 2 December 2026: 60 clicks, 2,846 impressions, 2.11% CTR, latest average position 6.8, peak 462 impressions in a day. The 90-day targets (directional, not promised): 800+ daily impressions, 20+ daily clicks, CTR 3%+.

## 90-day plan (from 5 December 2026)

### Done in the site code, 5 December 2026

| Plan item | Change |
| --- | --- |
| Block-price article (cluster B) | Title "Price of Blocks in Nigeria 2026: 6 & 9-Inch Prices", H1 "How much is a block in Nigeria in 2026?", new hollow vs solid section, FAQs for "how much is one block" and solid vs hollow, links to the cost guide, ₦20m guide, construction service and two projects |
| Cost guide (cluster A) | Title "Cost of Building a House in Nigeria 2026: Full Breakdown", new "mistakes that push up the cost" section, links to the construction service, projects page and Kuje project |
| ₦20m guide (cluster A) | Title and H1 "Can ₦20 Million Build a House in Nigeria in 2026?", new sections on Lagos and on land vs building, FAQs for "can 20 million build a house" and "in Lagos", links to the construction service and Kuje project |
| Internal linking | Service pages now link to guides (`guides` in `src/data/services.ts`). Every project page links to the cost guide |

No new prices were added. Every figure in the new text is already sourced elsewhere in the same guide. The new sections still need to be read by Engr. Olaniyan before the "Reviewed by" line can stand for them.

### Still to do

1. **Price refresh.** The block and cost guides were last checked on 22 November 2026. Re-check PlanLab and the other sources, then update the figures and the `updated` date. Do this monthly for the block guide.
2. **Search Console pages export.** Map each query to the URL that ranks for it. Check that "cost of building a house" queries land on the cost guide and not on the ₦20m guide (possible cannibalisation), and that block queries land on the block guide.
3. **CTR check.** Two to three weeks after these title changes are indexed, compare CTR per page with the baseline above.
4. **Commercial keywords (cluster C).** "Fireproof exterior cladding Abuja" has impressions, but Ipile does not list cladding as a service. Do not create a page for it unless Ipile actually offers it. "Construction company near me" needs a Google Business Profile for each real office.
5. **Project evidence.** Add unit counts, dates, scope and a client quote to each project page where the client allows it.
6. **Solid block prices and block counts by house type.** Add them only from a dated source or Ipile's own priced bills of quantities.
7. **Backlinks.** Nigerian construction and real-estate press, building material suppliers, industry associations, project partners. No paid or bulk links.

## Keyword map

Search terms come from Google autocomplete for Nigeria. Autocomplete confirms people search these terms, but it gives no search volumes or difficulty scores.

| Page | Main keyword | Supporting keywords |
| --- | --- | --- |
| `/` | affordable homes in nigeria | construction company in nigeria |
| `/affordable-housing-nigeria` | affordable housing in nigeria | low cost housing in nigeria, affordable houses in nigeria, low income housing in nigeria |
| `/compressed-earth-bricks` | compressed earth bricks | interlocking bricks nigeria, interlocking blocks nigeria, earth bricks, compressed earth brick house |
| `/services` | construction services nigeria | building construction company in nigeria |
| `/services/construction` | building construction company in nigeria | construction companies in nigeria, building contractors in nigeria, construction company in abuja |
| `/services/building-maintenance` | building maintenance company nigeria | building maintenance services |
| `/services/structural-design` | structural design nigeria | building plans nigeria |
| `/services/property-facility-management` | property management companies in nigeria | facility management companies in nigeria, facility management companies in abuja |
| `/services/general-contracts-procurement` | building materials suppliers nigeria | general contractor nigeria |

## Competitors seen in search

- Housing developers: Mixta Nigeria, Staplus Homes, Legrande Properties
- Earth brick and interlocking block: Hydraform Engineering Nigeria, Beacon Bricks Technology, NBRRI
- General construction: Julius Berger, Setraco, Reynolds Construction, Dutum Group (ranks through "best construction companies" blog posts)
- Housing news terms are led by BusinessDay, The Guardian Nigeria and Nairametrics

## Content to write next

These terms have clear search demand. They need real figures from Ipile, so they have not been written yet.

1. Cost of building a 3 bedroom bungalow in Nigeria (needs current Ipile costings)
2. Cost of building a house in Nigeria (needs current Ipile costings)
3. Cheapest way to build a house in Nigeria
4. Interlocking bricks price in Nigeria (needs Ipile's brick price)
5. One page per completed project, with photos, unit counts and client quotes

## Off-site work

- Claim a Google Business Profile for each real office
- Register in Google Search Console and Bing Webmaster Tools, then submit `/sitemap.xml`
- Earn links from Nigerian press, housing bodies and partners. The Navy projects are a strong story for this
- Collect client reviews

## AEO: where each question is answered

Every question below is a visible heading with a 40-60 word answer directly underneath, and the page carries matching FAQ markup.

| Question people ask | Answered on |
| --- | --- |
| How much does it cost to build a house in Nigeria? | `/guides/cost-of-building-a-house-in-nigeria` |
| How much does it cost per square metre? | same guide |
| How much can earth bricks save on a house? | same guide, with a worked example |
| What is the cheapest way to build a house in Nigeria? | same guide, FAQ |
| What is the price of blocks in Nigeria? How many blocks per square metre? | `/guides/price-of-blocks-in-nigeria` |
| Can you build a house for under ₦20 million / with ₦10 million? | `/guides/build-a-house-under-20-million-naira-nigeria` |
| Which is better: earth bricks, sandcrete blocks or burnt bricks? | `/guides/compressed-earth-bricks-vs-sandcrete-vs-burnt-bricks` |
| How strong are earth bricks compared with sandcrete? | same guide |
| What are the steps to build with interlocking earth bricks? | `/guides/how-to-build-with-interlocking-earth-bricks` |
| How long does it take to build a house with earth bricks? | same guide, FAQ |
| How are Compressed Earth Bricks made? | `/compressed-earth-bricks` and `/services` |
| How does Ipile make housing affordable in Nigeria? | `/affordable-housing-nigeria` |
| Who builds homes in Abuja, Cross River State and Ogun State? | `/locations/abuja`, `/locations/cross-river`, `/locations/ogun` |
| What services does Ipile Earth Synergy offer? | `/services` |
| What does each service include, and how does it work? | each page under `/services/` |

### Monthly check, once the site is live

1. Type each question above into Google, ChatGPT, Perplexity and Gemini and note whether Ipile is cited.
2. In Search Console, filter queries starting with how, what, cost or price, and watch impressions and position.
3. For any answer that is close to winning, tighten the 40-60 word block, add a table, or add a source.

### Not yet possible

- A named technical reviewer on the guides. Support is built in (`reviewedBy` on a guide). Set it only after the engineer has actually reviewed the guide.
- Social profile links for `sameAs`, and a Google Business Profile.
- Price questions such as "interlocking bricks price in Nigeria", until Ipile supplies its own prices.
