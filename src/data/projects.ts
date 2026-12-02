export interface ProjectItem {
  id: string;
  /** Page address under /projects/. The id only names the photo folder and links data together. */
  slug: string;
  /** Slug of the matching page under /locations/. */
  locationSlug: string;
  seoTitle: string;
  seoDescription: string;
  name: string;
  category: "Residential" | "Infrastructure" | "Commercial";
  location: string;
  description: string;
  image: string;
  highlight: string;
  client?: string;
  photos: string[];
  /** Details already published on the location pages. */
  facts?: string[];
}

const photos = (folder: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/images/projects/${folder}/${folder}-${String(i + 1).padStart(2, "0")}.webp`);

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "navy-barracks-kuje",
    slug: "nigerian-navy-barracks-kuje",
    locationSlug: "abuja",
    seoTitle: "Nigerian Navy Barracks, Kuje, Abuja",
    seoDescription:
      "See the Nigerian Navy Barracks at Kuje, Abuja: 100 housing units built by Ipile Earth Synergy in interlocking Compressed Earth Brick, with site photos.",
    name: "Nigerian Navy Barracks",
    category: "Infrastructure",
    location: "Kuje, Abuja, Nigeria",
    description:
      "Large-scale defense residential quarters constructed with interlocking Compressed Earth Bricks (CEB), achieving superior thermal comfort and structural resilience.",
    image: "/images/projects/navy-barracks-kuje/navy-barracks-kuje-01.webp",
    highlight: "CEB Interlocking Block Technology",
    client: "Nigerian Navy",
    photos: photos("navy-barracks-kuje", 5),
    facts: [
      "Our first major contract: 100 housing units for Nigerian Navy personnel.",
      "20 two-bedroom, 30 three-bedroom, 20 single-room and 30 studio apartments.",
      "The Chief of the Naval Staff then awarded us a second contract, which led to our work in Cross River State.",
    ],
  },
  {
    id: "rccg-mission-house",
    slug: "rccg-mission-house",
    locationSlug: "ogun",
    seoTitle: "RCCG Mission House, Redemption Camp",
    seoDescription:
      "See the RCCG Mission House at Redemption Camp, Ogun State: a detached earth-brick home with a hipped tile roof and landscaped paving, by Ipile Earth.",
    name: "RCCG Mission House",
    category: "Residential",
    location: "Redemption Camp, Ogun State",
    description:
      "A detached earth-brick residence with a hipped tile roof, steel balustrades and a landscaped approach of interlocking paving, set among mature trees.",
    image: "/images/projects/rccg-mission-house/rccg-mission-house-01.webp",
    highlight: "Earth Brick Masonry & Landscaping",
    photos: photos("rccg-mission-house", 5),
  },
  {
    id: "rccg-multipurpose-pavilion",
    slug: "rccg-mini-estate",
    locationSlug: "ogun",
    seoTitle: "RCCG 2&24 Mini Estate, Redemption Camp",
    seoDescription:
      "See the RCCG 2&24 Mini Estate at Redemption Camp, Ogun State: a gated estate of single-storey earth-brick homes built by Ipile Earth, with site photos.",
    name: "RCCG 2&24 Mini Estate",
    category: "Residential",
    location: "Redemption Camp, Ogun State",
    description:
      "A gated mini estate of single-storey earth-brick homes with exposed brick walls inside and out, paved forecourts, perimeter walls and drainage.",
    image: "/images/projects/rccg-multipurpose-pavilion/rccg-multipurpose-pavilion-01.webp",
    highlight: "Exposed CEB Walls Inside & Out",
    photos: photos("rccg-multipurpose-pavilion", 6),
  },
  {
    id: "karu-housing-development",
    slug: "karu-residential-development",
    locationSlug: "abuja",
    seoTitle: "Karu Residential Development, Abuja",
    seoDescription:
      "See the Karu Residential Development in the Abuja corridor: homes in precision-pressed earth brick with passive cooling design, built by Ipile Earth.",
    name: "Karu Residential Development",
    category: "Residential",
    location: "Karu, Abuja Corridor",
    description:
      "Modern sustainable residential blocks featuring precision-pressed earth brick masonry and passive microclimate cooling design.",
    image: "/images/projects/karu-housing-development/karu-housing-development-01.webp",
    highlight: "Passive Thermal Architecture",
    photos: photos("karu-housing-development", 6),
  },
  {
    id: "navy-barracks-atimbo",
    slug: "navy-barracks-atimbo",
    locationSlug: "cross-river",
    seoTitle: "Navy Barracks, Atimbo, Cross River",
    seoDescription:
      "See the Navy Barracks at Atimbo, Cross River State: rows of single-storey quarters in exposed Compressed Earth Brick, built by Ipile Earth Synergy.",
    name: "Navy Barracks, Atimbo",
    category: "Infrastructure",
    location: "Atimbo, Cross River State",
    description:
      "Rows of single-storey quarters in exposed Compressed Earth Brick, finished with blue hip roofs, terraced retaining walls and paved access.",
    image: "/images/projects/navy-barracks-atimbo/navy-barracks-atimbo-01.webp",
    highlight: "Exposed CEB Masonry",
    client: "Nigerian Navy",
    photos: photos("navy-barracks-atimbo", 6),
    facts: [
      "The contract was awarded after the handover of our Kuje housing units.",
      "Atimbo has heavier rainfall than Kuje, which tested our method in a wetter climate.",
    ],
  },
  {
    id: "navy-school-akpabuyo",
    slug: "navy-school-akpabuyo",
    locationSlug: "cross-river",
    seoTitle: "Navy School, Akpabuyo, Cross River",
    seoDescription:
      "See the Navy School at Akpabuyo, Cross River State: an earth-brick campus with deep covered walkways that keep classrooms cool, built by Ipile Earth.",
    name: "Navy School, Akpabuyo",
    category: "Infrastructure",
    location: "Akpabuyo, Cross River State",
    description:
      "A campus of colonnaded single-storey blocks in earth brick, with deep covered walkways that keep classrooms cool in a humid coastal climate.",
    image: "/images/projects/navy-school-akpabuyo/navy-school-akpabuyo-01.webp",
    highlight: "Covered Walkways & Passive Cooling",
    client: "Nigerian Navy",
    photos: photos("navy-school-akpabuyo", 6),
  },
  {
    id: "brickville-court",
    slug: "brickville-court",
    locationSlug: "ogun",
    seoTitle: "Brickville Court, Redemption Camp",
    seoDescription:
      "See Brickville Court at Redemption Camp, Ogun State: two-storey homes with stepped entrances, steel railings and patterned paving, by Ipile Earth.",
    name: "Brickville Court",
    category: "Residential",
    location: "Redemption Camp, Ogun State",
    description:
      "Two-storey residences in textured brick-effect masonry, finished in grey and green with stepped entrances, steel railings, fitted canopies and patterned paving.",
    image: "/images/projects/brickville-court/brickville-court-01.webp",
    highlight: "Textured Masonry Finish",
    photos: photos("brickville-court", 7),
  },
];

export const projectPath = (project: ProjectItem) => `/projects/${project.slug}`;

export function getProjectBySlug(slug: string) {
  return PROJECTS_DATA.find((project) => project.slug === slug);
}
