export type Location = {
  slug: string;
  name: string;
  type: "county" | "city";
  /** Slug of the county this city belongs to, if any. */
  countySlug?: string;
  heroImage: string;
  heroAlt: string;
  tagline: string;
  intro: string;
  highlights: { title: string; description: string }[];
  /** Slugs of nearby locations to cross-link. */
  nearbySlugs: string[];
};

export const services = [
  { title: "Roof Repair", href: "/services/roof-repair" },
  { title: "Roof Replacement", href: "/services/roof-replacement" },
  { title: "Post-Hurricane Inspection", href: "/services/hurricane-inspection" },
  { title: "Lanai & Screen Enclosures", href: "/services/lanai" },
  { title: "Storm Shutters", href: "/services/shutters" },
  { title: "Carports", href: "/services/carports" },
  { title: "Siding", href: "/services/siding" },
  { title: "Gutters", href: "/services/gutters" },
  { title: "Screening", href: "/services/screening" },
];

export const locations: Location[] = [
  {
    slug: "manatee-county",
    name: "Manatee County",
    type: "county",
    heroImage: "/images/slider-1-slide-1-1770x742.jpg",
    heroAlt: "Tile roof on a home in Manatee County, Florida",
    tagline: "Roofing and exterior services across Manatee County",
    intro:
      "RL Spencer Roofing is headquartered in Manatee County, and it's where we've done more roofs than anywhere else since 2006. From the historic riverfront neighborhoods of Bradenton and Palmetto to the fast-growing communities around Parrish, Ellenton, and Lakewood Ranch, we know the building codes, HOA requirements, and storm exposure that shape roofing decisions here.",
    highlights: [
      {
        title: "Coastal Wind Codes",
        description:
          "Manatee County sits in a high-velocity hurricane zone, so every roof we install meets or exceeds Florida Building Code wind-uplift requirements.",
      },
      {
        title: "Mixed Housing Stock",
        description:
          "From decades-old ranch homes near downtown Bradenton to new-construction tile roofs in growth corridors, we service every roof type and age.",
      },
      {
        title: "HOA-Managed Communities",
        description:
          "Many Manatee County neighborhoods have strict tile color and material requirements — we handle HOA approvals as part of the job.",
      },
    ],
    nearbySlugs: ["bradenton", "parrish", "palmetto", "ellenton", "lakewood-ranch"],
  },
  {
    slug: "sarasota-county",
    name: "Sarasota County",
    type: "county",
    heroImage: "/images/roofing.png",
    heroAlt: "Roof on a home in Sarasota County, Florida",
    tagline: "Roofing and exterior services across Sarasota County",
    intro:
      "Sarasota County stretches from the barrier islands and historic bungalow neighborhoods of downtown Sarasota to the rapidly expanding communities of North Port and the quiet coastal streets of Venice, Osprey, and Englewood. We've worked on roofs throughout the county, from salt-exposed beachside homes to newer builds farther inland.",
    highlights: [
      {
        title: "Salt-Air Exposure",
        description:
          "Homes near Siesta Key, Casey Key, and Manasota Key face accelerated corrosion on flashing and fasteners — we use materials rated for coastal exposure.",
      },
      {
        title: "Historic & Newer Construction",
        description:
          "We repair and replace roofs on everything from 1950s bungalows in Sarasota's historic districts to new-construction homes in North Port.",
      },
      {
        title: "Barrier Island Access",
        description:
          "We regularly schedule crews for island communities, working around bridge traffic and seasonal population swings.",
      },
    ],
    nearbySlugs: ["sarasota", "venice", "osprey", "north-port", "englewood"],
  },
  {
    slug: "pinellas-county",
    name: "Pinellas County",
    type: "county",
    heroImage: "/images/rainingroof.jpg",
    heroAlt: "Roof on a home in Pinellas County, Florida",
    tagline: "Roofing and exterior services across Pinellas County",
    intro:
      "Pinellas County is one of the most densely built counties in Florida, and its housing stock reflects decades of growth — from mid-century bungalows in St. Petersburg's historic neighborhoods to condos and newer infill construction. RL Spencer Roofing brings the same licensed, insured crew and 10-Year Workmanship Warranty across the bay to Pinellas homeowners.",
    highlights: [
      {
        title: "Aging Roof Stock",
        description:
          "Many Pinellas County homes are 30-50+ years old, meaning roofs are often past or near the end of their insurable life — we offer free age assessments.",
      },
      {
        title: "Tight Urban Lots",
        description:
          "Narrow lots and close-set homes require careful staging and cleanup, which our crews are experienced in managing.",
      },
      {
        title: "City & County Permitting",
        description:
          "We handle permitting whether the job falls under a municipal building department, like St. Petersburg's, or unincorporated Pinellas County.",
      },
    ],
    nearbySlugs: ["st-petersburg"],
  },
  {
    slug: "bradenton",
    name: "Bradenton",
    type: "city",
    countySlug: "manatee-county",
    heroImage: "/images/roof-repair.jpeg",
    heroAlt: "Roof repair in Bradenton, Florida",
    tagline: "Roofing services in Bradenton, FL",
    intro:
      "As the Manatee County seat, Bradenton is minutes from our shop — it's where RL Spencer Roofing has built its reputation since 2006. We work throughout the city, from the historic homes near the Manatee River waterfront to the suburban developments spreading east and south of downtown.",
    highlights: [
      {
        title: "Riverfront Homes",
        description:
          "Older homes near the Manatee River waterfront often need flashing and structural attention alongside cosmetic repairs.",
      },
      {
        title: "Fast Local Response",
        description:
          "Being based in Bradenton means we can usually get a crew on-site for emergency repairs the same or next day.",
      },
      {
        title: "Tile & Shingle Expertise",
        description:
          "Bradenton's mix of tile and asphalt shingle roofs across different home ages means we bring the right materials and technique for each.",
      },
    ],
    nearbySlugs: ["palmetto", "ellenton", "parrish", "lakewood-ranch"],
  },
  {
    slug: "sarasota",
    name: "Sarasota",
    type: "city",
    countySlug: "sarasota-county",
    heroImage: "/images/about-1-519x564.jpg",
    heroAlt: "Roofing project in Sarasota, Florida",
    tagline: "Roofing services in Sarasota, FL",
    intro:
      "From the historic bungalows of Laurel Park and Southside Village to condos near downtown and homes close to Lido Key, Sarasota's housing stock is as varied as its skyline. We've served the city for years, balancing preservation-minded repairs with full replacements built for Gulf-coast storms.",
    highlights: [
      {
        title: "Historic Neighborhoods",
        description:
          "Homes in Sarasota's historic districts often call for repairs that match original rooflines and materials as closely as possible.",
      },
      {
        title: "Downtown & Barrier Island Proximity",
        description:
          "Salt air from nearby Lido and Siesta Key accelerates wear on metal components, so we spec corrosion-resistant flashing and fasteners.",
      },
      {
        title: "Storm-Ready Replacements",
        description:
          "New roofs we install in Sarasota meet current wind-uplift codes, which matters for both safety and insurance pricing.",
      },
    ],
    nearbySlugs: ["osprey", "lakewood-ranch", "venice", "bradenton"],
  },
  {
    slug: "parrish",
    name: "Parrish",
    type: "city",
    countySlug: "manatee-county",
    heroImage: "/images/screen-patio1.jpg",
    heroAlt: "New construction home exterior in Parrish, Florida",
    tagline: "Roofing services in Parrish, FL",
    intro:
      "Parrish is one of the fastest-growing communities in Manatee County, with new master-planned neighborhoods going up along the US-301 corridor. Most of the roofs we work on here are newer tile installations, so our Parrish jobs tend to focus on warranty inspections, storm damage, and lanai or screen enclosures for new homeowners settling in.",
    highlights: [
      {
        title: "New Construction Focus",
        description:
          "Many Parrish roofs are under 10 years old — we handle warranty claims, storm damage assessments, and manufacturer-defect repairs.",
      },
      {
        title: "Growing Communities",
        description:
          "We work regularly in North River Ranch and other new developments, familiar with the HOA design guidelines in the area.",
      },
      {
        title: "Outdoor Living Additions",
        description:
          "New homeowners in Parrish frequently add lanai or screen enclosures — we build and permit these to match existing rooflines.",
      },
    ],
    nearbySlugs: ["ellenton", "bradenton", "lakewood-ranch"],
  },
  {
    slug: "palmetto",
    name: "Palmetto",
    type: "city",
    countySlug: "manatee-county",
    heroImage: "/images/shutters.jpeg",
    heroAlt: "Home exterior in Palmetto, Florida",
    tagline: "Roofing services in Palmetto, FL",
    intro:
      "Sitting across the Manatee River from Bradenton, Palmetto has a historic downtown core with plenty of older homes that need experienced roofing hands. We also see a good amount of waterfront exposure here, which factors into the materials and flashing details we recommend.",
    highlights: [
      {
        title: "Historic Downtown Homes",
        description:
          "Palmetto's older housing stock often needs full roof-deck evaluation, not just a surface repair, before we replace shingles or tile.",
      },
      {
        title: "Riverfront Exposure",
        description:
          "Homes along the Manatee River waterfront see more moisture and wind exposure, which we account for in flashing and underlayment choices.",
      },
      {
        title: "Storm Shutters & Siding",
        description:
          "We regularly pair roof work in Palmetto with storm shutter installs and siding repair for full home protection.",
      },
    ],
    nearbySlugs: ["bradenton", "ellenton", "parrish"],
  },
  {
    slug: "ellenton",
    name: "Ellenton",
    type: "city",
    countySlug: "manatee-county",
    heroImage: "/images/carports.png",
    heroAlt: "Carport installation in Ellenton, Florida",
    tagline: "Roofing services in Ellenton, FL",
    intro:
      "Ellenton sits along the I-75 corridor near the Ellenton Premium Outlets, with a mix of established homes and newer subdivisions. Its low-lying areas near the Manatee River mean drainage and gutter performance matter as much as the roof itself, and it's a service area where our carport and gutter work comes up often.",
    highlights: [
      {
        title: "Drainage-Conscious Roofing",
        description:
          "Low-lying areas near the river make proper gutter and downspout sizing an important part of any roof job in Ellenton.",
      },
      {
        title: "Carports & Outbuildings",
        description:
          "We install and repair carports for Ellenton homeowners who need extra covered space for vehicles or equipment.",
      },
      {
        title: "Easy I-75 Access",
        description:
          "Ellenton's location just off I-75 means fast crew dispatch for both scheduled work and storm-response calls.",
      },
    ],
    nearbySlugs: ["palmetto", "bradenton", "parrish", "ruskin"],
  },
  {
    slug: "lakewood-ranch",
    name: "Lakewood Ranch",
    type: "city",
    countySlug: "manatee-county",
    heroImage: "/images/siding.png",
    heroAlt: "Home exterior in Lakewood Ranch, Florida",
    tagline: "Roofing services in Lakewood Ranch, FL",
    intro:
      "Lakewood Ranch spans the Manatee-Sarasota county line and is one of the largest master-planned communities in the country. Tile roofs are the norm here, and nearly every neighborhood has an HOA with specific color and material approval requirements — something we navigate on every job we take on in the Ranch.",
    highlights: [
      {
        title: "Tile Roof Specialists",
        description:
          "The vast majority of Lakewood Ranch homes have tile roofs, and we stock matching profiles and colors for repairs and full replacements.",
      },
      {
        title: "HOA Approval Handling",
        description:
          "We prepare and submit the documentation most Lakewood Ranch HOAs require before roof work begins.",
      },
      {
        title: "Straddles Two Counties",
        description:
          "Whether your address falls under Manatee or Sarasota County, we handle the permitting either way.",
      },
    ],
    nearbySlugs: ["bradenton", "sarasota", "parrish"],
  },
  {
    slug: "venice",
    name: "Venice",
    type: "city",
    countySlug: "sarasota-county",
    heroImage: "/images/inspections.jpg",
    heroAlt: "Roof inspection in Venice, Florida",
    tagline: "Roofing services in Venice, FL",
    intro:
      "Known as the Shark Tooth Capital of the World, Venice is a barrier-island beach community with a large share of long-time residents in homes built between the 1960s and 1980s. Many of the roofs we inspect here are approaching or past their insurable age, making our free roof-age assessments especially useful for Venice homeowners.",
    highlights: [
      {
        title: "Aging Roof Assessments",
        description:
          "A large share of Venice homes were built decades ago — we provide the inspection documentation insurers require for roofs 15+ years old.",
      },
      {
        title: "Island & Beachside Homes",
        description:
          "Salt spray and humidity near Venice Beach and Caspersen Beach accelerate wear on roofing materials and fasteners.",
      },
      {
        title: "Historic Downtown District",
        description:
          "We work carefully around Venice's historic downtown architecture when repairs need to preserve original rooflines.",
      },
    ],
    nearbySlugs: ["osprey", "sarasota", "north-port", "englewood"],
  },
  {
    slug: "osprey",
    name: "Osprey",
    type: "city",
    countySlug: "sarasota-county",
    heroImage: "/images/screen-patio2.jpg",
    heroAlt: "Home exterior in Osprey, Florida",
    tagline: "Roofing services in Osprey, FL",
    intro:
      "Osprey is a quieter, unincorporated community between Sarasota and Venice, home to Historic Spanish Point and a mix of waterfront estates and long-established homes along US-41. It's a service area where we frequently combine roof work with lanai and screen enclosure projects for homeowners along the bay.",
    highlights: [
      {
        title: "Waterfront Properties",
        description:
          "Homes along Little Sarasota Bay need roofing materials and flashing that hold up to sustained coastal humidity.",
      },
      {
        title: "Established Neighborhoods",
        description:
          "Many Osprey homes are decades old, and we regularly handle full tear-offs and replacements alongside minor repairs.",
      },
      {
        title: "Outdoor Living Space",
        description:
          "We build and repair lanai and screen enclosures to take advantage of Osprey's waterfront views.",
      },
    ],
    nearbySlugs: ["sarasota", "venice", "north-port"],
  },
  {
    slug: "north-port",
    name: "North Port",
    type: "city",
    countySlug: "sarasota-county",
    heroImage: "/images/gutters.png",
    heroAlt: "Gutter installation in North Port, Florida",
    tagline: "Roofing services in North Port, FL",
    intro:
      "North Port is the largest city by land area in Sarasota County and one of the fastest-growing in the state, with new subdivisions and canal-front homes spreading across its grid of platted lots. We see everything here from brand-new roofs needing gutter and drainage work to older homes ready for full replacement.",
    highlights: [
      {
        title: "Rapid New Growth",
        description:
          "North Port's newer neighborhoods mean a steady mix of new-construction warranty work and storm-damage repairs.",
      },
      {
        title: "Canal-Front Drainage",
        description:
          "Homes on North Port's canal system benefit from properly sized gutters and downspouts, which we size to the roof and lot grading.",
      },
      {
        title: "Wide Service Radius",
        description:
          "North Port's spread-out layout means we plan routes carefully so response times stay fast across the whole city.",
      },
    ],
    nearbySlugs: ["venice", "osprey", "englewood"],
  },
  {
    slug: "englewood",
    name: "Englewood",
    type: "city",
    countySlug: "sarasota-county",
    heroImage: "/images/screens.jpg",
    heroAlt: "Screen enclosure in Englewood, Florida",
    tagline: "Roofing services in Englewood, FL",
    intro:
      "Englewood straddles the Sarasota and Charlotte county line along the Gulf, with a laid-back mix of older beach cottages, manufactured homes, and newer builds near Manasota Key. Coastal exposure is a constant factor in the roofing and screen enclosure work we do throughout the area.",
    highlights: [
      {
        title: "Beachside Cottages",
        description:
          "Many Englewood homes near Manasota Key are older beach cottages that need careful, code-compliant roof replacements.",
      },
      {
        title: "Manufactured & Site-Built Mix",
        description:
          "We service both manufactured homes and traditional site-built construction, common throughout Englewood's neighborhoods.",
      },
      {
        title: "Screen Enclosure Repairs",
        description:
          "Salt air and storm exposure mean screen enclosures and lanais here need more frequent rescreening and frame repair.",
      },
    ],
    nearbySlugs: ["venice", "north-port"],
  },
  {
    slug: "st-petersburg",
    name: "St. Petersburg",
    type: "city",
    countySlug: "pinellas-county",
    heroImage: "/images/callus.jpg",
    heroAlt: "Historic home roof in St. Petersburg, Florida",
    tagline: "Roofing services in St. Petersburg, FL",
    intro:
      "St. Petersburg's historic neighborhoods — Old Northeast, Kenwood, Historic Uptown, and more — are known for their bungalows, Mediterranean Revival homes, and mature tree canopy. That combination means roof debris, aging materials, and preservation-minded repairs come up often on the jobs we run across the city.",
    highlights: [
      {
        title: "Historic District Homes",
        description:
          "We work to match original rooflines and materials on repairs in St. Petersburg's historic neighborhoods wherever possible.",
      },
      {
        title: "Mature Tree Canopy",
        description:
          "Heavy tree cover across much of the city means more debris and moss buildup — we factor that into maintenance recommendations.",
      },
      {
        title: "City Permitting",
        description:
          "We handle permitting directly with the City of St. Petersburg's building department, separate from unincorporated county process.",
      },
    ],
    nearbySlugs: [],
  },
  {
    slug: "ruskin",
    name: "Ruskin",
    type: "city",
    heroImage: "/images/after-1-570x453.jpg",
    heroAlt: "Completed roofing project near Ruskin, Florida",
    tagline: "Roofing services in Ruskin, FL",
    intro:
      "Ruskin sits along the Tampa Bay waterfront just north of the Manatee County line, with roots in agriculture and a growing number of new residential subdivisions. It's a natural extension of our Manatee County service area, and we regularly send crews here for both roofing and exterior work.",
    highlights: [
      {
        title: "Tampa Bay Waterfront",
        description:
          "Waterfront exposure along Tampa Bay calls for the same salt- and wind-resistant materials we use throughout our coastal service area.",
      },
      {
        title: "New Subdivisions",
        description:
          "Ruskin's newer developments mean a mix of warranty inspections and storm-damage repairs on relatively young roofs.",
      },
      {
        title: "Convenient From Our Manatee Base",
        description:
          "Being just north of the Manatee County line, Ruskin is an easy add-on stop for crews already working the area.",
      },
    ],
    nearbySlugs: ["ellenton", "palmetto", "bradenton"],
  },
];

export function getLocation(slug: string): Location | undefined {
  return locations.find((location) => location.slug === slug);
}

export function getNearbyLocations(location: Location): Location[] {
  return location.nearbySlugs
    .map((slug) => getLocation(slug))
    .filter((l): l is Location => Boolean(l));
}

export function getCountyCities(countySlug: string): Location[] {
  return locations.filter((location) => location.countySlug === countySlug);
}
