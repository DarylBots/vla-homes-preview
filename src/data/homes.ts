export type HomeStatus = "Active" | "Coming Soon" | "Under Contract";

export type HomePhoto = {
  src: string;
  preview?: string;
  alt: string;
  caption: string;
  shortLabel?: string;
  tag?: string;
};

export type SellingHome = {
  id: string;
  address: string;
  cityLine: string;
  neighborhood: string;
  status: HomeStatus;
  statusNote?: string;
  priceLabel: string;
  price: number;
  mls?: string;
  kind: string;
  style: string;
  beds: number;
  baths: number;
  sqft: number;
  lot?: string;
  year?: string;
  summary: string;
  neighborhoodCopy: string;
  highlights: string[];
  photos: HomePhoto[];
  cover: string;
  video?: { src: string; poster: string; caption: string; label?: string };
};

export type UpcomingBuild = {
  id: string;
  address: string;
  cityLine: string;
  status: string;
  kind: string;
  summary: string;
  specs: { label: string; value: string }[];
  highlights: string[];
  cover?: string;
  conceptTag?: string;
  renders?: HomePhoto[];
  video?: { src: string; poster: string; caption: string; label?: string };
  sitePlans?: HomePhoto[];
  drawings?: HomePhoto[];
  anticipatedPrice?: string;
};

export const sellingHomes: SellingHome[] = [
  {
    id: "jasper",
    address: "1264 Jasper Street SW",
    cityLine: "Atlanta, GA 30314",
    neighborhood: "West Atlanta · SOBU",
    status: "Coming Soon",
    statusNote: "Active January 2027",
    priceLabel: "$569,900",
    price: 569900,
    mls: "7881757",
    kind: "New Construction",
    style: "Two-Story Craftsman",
    beds: 4,
    baths: 3,
    sqft: 2216,
    lot: "0.23 acre",
    year: "2026",
    cover: "/homes/jasper/mls-01-front-exterior.jpg",
    summary:
      "A 2026 new-construction Craftsman with a deep wraparound porch, dark timber columns, and a two-story plan finished for everyday living in west Atlanta.",
    neighborhoodCopy:
      "Jasper Street sits in Atlanta 30314, west of downtown and inside the broader SOBU — South of Buckhead — conversation. The house is a short drive from intown corridors while keeping a residential street scale.",
    highlights: [
      "New construction completed in 2026",
      "Two-story Craftsman with wraparound porch",
      "4 bedrooms and 3 baths across 2,216 sq ft",
      "0.23-acre lot",
      "Coming Soon · MLS 7881757 · Active January 2027",
    ],
    photos: [
      {
        src: "/homes/jasper/mls-01-front-exterior.jpg",
        alt: "Front exterior of 1264 Jasper Street SW with wraparound porch",
        caption: "Front elevation and wraparound porch",
      },
      {
        src: "/homes/jasper/mls-02-front-exterior-wide.jpg",
        alt: "Wide street view of 1264 Jasper Street SW",
        caption: "Street view of the finished Craftsman",
      },
      {
        src: "/homes/jasper/mls-03-kitchen.jpg",
        alt: "Kitchen at 1264 Jasper Street SW with island and white cabinetry",
        caption: "Kitchen with island, range, and subway tile",
      },
      {
        src: "/homes/jasper/mls-04-staircase.jpg",
        alt: "Open staircase and chandelier at 1264 Jasper Street SW",
        caption: "Stair hall with chandelier",
      },
      {
        src: "/homes/jasper/mls-05-primary-shower.jpg",
        alt: "Primary shower with dual fixtures at 1264 Jasper Street SW",
        caption: "Primary shower with dual fixtures",
      },
      {
        src: "/homes/jasper/mls-06-rear-exterior.jpg",
        alt: "Rear exterior of 1264 Jasper Street SW",
        caption: "Rear elevation",
      },
    ],
  },
  {
    id: "glen-mora",
    address: "3608 Glen Mora Drive",
    cityLine: "Decatur, GA 30032",
    neighborhood: "Glenmar · Decatur",
    status: "Active",
    priceLabel: "$315,000",
    price: 315000,
    mls: "10883350",
    kind: "Renovated",
    style: "Split-Level",
    beds: 4,
    baths: 2,
    sqft: 2122,
    cover: "/homes/glen-mora/mls-01-front-exterior.jpg",
    summary:
      "A renovated split-level in Glenmar with a painted-brick exterior, attached garage, and a refreshed kitchen opening to the living levels.",
    neighborhoodCopy:
      "Glen Mora Drive is in Decatur 30032, in the Glenmar neighborhood of DeKalb County. The setting is residential and tree-lined, with access to Decatur and east-metro routes.",
    highlights: [
      "Renovated split-level in Glenmar",
      "4 bedrooms and 2 baths across 2,122 sq ft",
      "Painted brick exterior and attached garage",
      "Updated kitchen with island and stainless appliances",
      "Active · MLS 10883350",
    ],
    photos: [
      {
        src: "/homes/glen-mora/mls-01-front-exterior.jpg",
        alt: "Front exterior of 3608 Glen Mora Drive in Decatur",
        caption: "Front elevation",
      },
      {
        src: "/homes/glen-mora/mls-02-front-exterior-angle.jpg",
        alt: "Angled front exterior of 3608 Glen Mora Drive",
        caption: "Front approach",
      },
      {
        src: "/homes/glen-mora/mls-04-rear-exterior.jpg",
        alt: "Rear exterior of 3608 Glen Mora Drive",
        caption: "Rear elevation",
      },
      {
        src: "/homes/glen-mora/mls-06-living-room.jpg",
        alt: "Renovated living room at 3608 Glen Mora Drive",
        caption: "Living room",
      },
      {
        src: "/homes/glen-mora/mls-08-kitchen.jpg",
        alt: "Renovated kitchen with island at 3608 Glen Mora Drive",
        caption: "Kitchen with island",
      },
      {
        src: "/homes/glen-mora/mls-10-living-area.jpg",
        alt: "Living area at 3608 Glen Mora Drive",
        caption: "Living area",
      },
      {
        src: "/homes/glen-mora/mls-11-bathroom-vanity.jpg",
        alt: "Bathroom vanity at 3608 Glen Mora Drive",
        caption: "Bathroom vanity",
      },
      {
        src: "/homes/glen-mora/mls-13-bedroom.jpg",
        alt: "Bedroom at 3608 Glen Mora Drive",
        caption: "Bedroom",
      },
    ],
  },
  {
    id: "ferguson",
    address: "1026 Ferguson Court",
    cityLine: "Forest Park, GA 30297",
    neighborhood: "Forest Park · Clayton County",
    status: "Under Contract",
    priceLabel: "Listed $225,000",
    price: 225000,
    kind: "Renovated",
    style: "Ranch",
    beds: 3,
    baths: 2,
    sqft: 1002,
    lot: "0.26 acre",
    cover: "/homes/ferguson/mls-01-front-exterior.jpg",
    video: {
      src: "/videos/1026-ferguson-before-and-after.mp4",
      poster: "/homes/ferguson/mls-01-front-exterior.jpg",
      caption: "1026 Ferguson Court · Before and after remodel transformation",
      label: "Before & After Video",
    },
    summary:
      "A renovated ranch on a 0.26-acre lot, shown with a staged interior, updated kitchen, and a new rear deck.",
    neighborhoodCopy:
      "Ferguson Court is in Forest Park 30297, south of Atlanta in Clayton County. The house sits on a residential lot with a simple ranch footprint and outdoor space at the rear.",
    highlights: [
      "Renovated ranch with staged interior",
      "3 bedrooms and 2 baths across 1,002 sq ft",
      "0.26-acre lot",
      "Rear deck and included floor plan",
      "Under Contract · Listed at $225,000",
    ],
    photos: [
      {
        src: "/homes/ferguson/mls-01-front-exterior.jpg",
        alt: "Front exterior of 1026 Ferguson Court in Forest Park",
        caption: "Front elevation",
      },
      {
        src: "/homes/ferguson/mls-02-front-exterior-driveway.jpg",
        alt: "Driveway view of 1026 Ferguson Court",
        caption: "Driveway approach",
      },
      {
        src: "/homes/ferguson/mls-03-living-room-staged.jpg",
        alt: "Staged living room at 1026 Ferguson Court",
        caption: "Staged living room",
      },
      {
        src: "/homes/ferguson/mls-05-kitchen.jpg",
        alt: "Kitchen at 1026 Ferguson Court",
        caption: "Kitchen",
      },
      {
        src: "/homes/ferguson/mls-07-kitchen-island.jpg",
        alt: "Kitchen island at 1026 Ferguson Court",
        caption: "Kitchen island",
      },
      {
        src: "/homes/ferguson/mls-11-bathroom.jpg",
        alt: "Bathroom at 1026 Ferguson Court",
        caption: "Bathroom",
      },
      {
        src: "/homes/ferguson/mls-15-rear-exterior-deck.jpg",
        alt: "Rear exterior and deck at 1026 Ferguson Court",
        caption: "Rear elevation and deck",
      },
      {
        src: "/homes/ferguson/mls-19-floor-plan.jpg",
        alt: "Floor plan of 1026 Ferguson Court",
        caption: "Floor plan",
      },
    ],
  },
  {
    id: "womack",
    address: "1324 Womack Avenue",
    cityLine: "East Point, GA 30344",
    neighborhood: "East Point",
    status: "Coming Soon",
    statusNote: "Staged Concept",
    priceLabel: "$435,000",
    price: 435000,
    kind: "Renovation + Addition",
    style: "Single-Family",
    beds: 3,
    baths: 2,
    sqft: 1840,
    cover: "/homes/womack/01-front-exterior.jpg",
    video: {
      src: "/videos/1324-womack-beginning-to-end.mp4",
      poster: "/homes/womack/01-front-exterior.jpg",
      caption: "1324 Womack Avenue · Beginning-to-end renovation showcase (1:02)",
      label: "Beginning-to-End Video",
    },
    summary:
      "A 1,840 sq ft renovation and addition in East Point (960 sq ft existing + 880 sq ft new addition) with 3 bedrooms, 2 baths, a primary suite, an updated kitchen, and a new rear deck. Planned list $435,000.",
    neighborhoodCopy:
      "Womack Avenue is in East Point 30344, just south of Atlanta. Staged concept images show the planned renovation and addition, and the original exterior photo shows the house before work began.",
    highlights: [
      "Coming Soon · Planned list $435,000",
      "3 bedrooms and 2 baths across 1,840 sq ft",
      "960 sq ft existing + 880 sq ft new addition",
      "New primary suite, open kitchen, and rear deck",
    ],
    photos: [
      {
        src: "/homes/womack/01-front-exterior.jpg",
        alt: "Staged concept of the front exterior at 1324 Womack Avenue",
        caption: "Front exterior with covered porch",
        tag: "Staged Concept · Coming Soon",
      },
      {
        src: "/homes/womack/02-living-room.jpg",
        alt: "Staged concept of the living room at 1324 Womack Avenue",
        caption: "Living room",
        tag: "Staged Concept · Coming Soon",
      },
      {
        src: "/homes/womack/03-kitchen.jpg",
        alt: "Staged concept of the kitchen at 1324 Womack Avenue",
        caption: "Kitchen with island and seating",
        tag: "Staged Concept · Coming Soon",
      },
      {
        src: "/homes/womack/04-dining.jpg",
        alt: "Staged concept of the dining room at 1324 Womack Avenue",
        caption: "Dining room opening to the kitchen",
        tag: "Staged Concept · Coming Soon",
      },
      {
        src: "/homes/womack/05-primary-bedroom.jpg",
        alt: "Staged concept of the primary bedroom at 1324 Womack Avenue",
        caption: "Primary bedroom",
        tag: "Staged Concept · Coming Soon",
      },
      {
        src: "/homes/womack/06-primary-bath.jpg",
        alt: "Staged concept of the primary bath at 1324 Womack Avenue",
        caption: "Primary bath with dual vanity and soaking tub",
        tag: "Staged Concept · Coming Soon",
      },
      {
        src: "/homes/womack/07-guest-bath.jpg",
        alt: "Staged concept of the guest bath at 1324 Womack Avenue",
        caption: "Guest bath",
        tag: "Staged Concept · Coming Soon",
      },
      {
        src: "/homes/womack/08-rear-deck.jpg",
        alt: "Staged concept of the rear deck at 1324 Womack Avenue",
        caption: "Rear deck and addition",
        tag: "Staged Concept · Coming Soon",
      },
      {
        src: "/homes/womack/00-before-exterior.jpg",
        alt: "Original exterior of 1324 Womack Avenue before renovation",
        caption: "Original exterior before renovation",
        tag: "Original Exterior",
      },
    ],
  },
];

export const upcomingBuilds: UpcomingBuild[] = [
  {
    id: "almont",
    address: "1409 Almont Drive SW",
    cityLine: "Atlanta, GA 30310",
    status: "In Development · New Construction",
    kind: "Two-story single-family residence",
    cover: "/renderings/almont/renders/01-front-exterior.jpg",
    conceptTag: "Pre-Construction Concept",
    summary:
      "An updated Dream Catcher Designs new-construction residence with modern white HardiePanel architectural square siding, a 2-car garage, and living spaces downstairs with the bedroom suites upstairs.",
    specs: [
      { label: "Finished area", value: "2,216 sq ft" },
      { label: "First floor", value: "1,136 sq ft" },
      { label: "Second floor", value: "1,080 sq ft" },
      { label: "Program", value: "4 Bed + Office" },
      { label: "Garage", value: "2-Car · 20' × 22'" },
      { label: "Lot", value: "8,840 SF · 65' × 136'" },
      { label: "Zoning", value: "R-4" },
      { label: "Architect", value: "Dream Catcher Designs" },
    ],
    highlights: [
      "2,216 sq ft (1,136 sq ft first floor + 1,080 sq ft second floor)",
      "4 Bed + Office",
      "2-car garage, 20' × 22', attached or detached option",
      "8,840 SF surveyed lot (65' × 136', R-4 zoning)",
      "Modern white HardiePanel architectural siding",
      "Warm under-eave soffit lighting",
      "Downstairs: guest bedroom, office, great room, dining, and kitchen",
      "Upstairs: primary suite plus bedrooms 3 and 4",
    ],
    renders: [
      {
        src: "/renderings/almont/renders/01-front-exterior.jpg",
        alt: "Pre-construction concept of the front exterior at 1409 Almont Drive SW",
        caption: "Front exterior · attached 2-car garage",
      },
      {
        src: "/renderings/almont/renders/02-front-porch.jpg",
        alt: "Pre-construction concept of the front porch at 1409 Almont Drive SW",
        caption: "Front porch with ceiling fans",
      },
      {
        src: "/renderings/almont/renders/03-living-room.jpg",
        alt: "Pre-construction concept of the living room at 1409 Almont Drive SW",
        caption: "Living room",
      },
      {
        src: "/renderings/almont/renders/04-kitchen-dining.jpg",
        alt: "Pre-construction concept of the kitchen and dining area at 1409 Almont Drive SW",
        caption: "Kitchen and dining",
      },
      {
        src: "/renderings/almont/renders/05-office-hallway.jpg",
        alt: "Pre-construction concept of the office and hallway at 1409 Almont Drive SW",
        caption: "Office and hallway",
      },
      {
        src: "/renderings/almont/renders/06-master-suite.jpg",
        alt: "Pre-construction concept of the master suite at 1409 Almont Drive SW",
        caption: "Master suite",
      },
      {
        src: "/renderings/almont/renders/07-spa-bath.jpg",
        alt: "Pre-construction concept of the spa bath at 1409 Almont Drive SW",
        caption: "Spa bath",
      },
      {
        src: "/renderings/almont/renders/08-secondary-bedroom.jpg",
        alt: "Pre-construction concept of a secondary bedroom at 1409 Almont Drive SW",
        caption: "Secondary bedroom",
      },
      {
        src: "/renderings/almont/renders/09-rear-elevation.jpg",
        alt: "Pre-construction concept of the rear elevation at 1409 Almont Drive SW",
        caption: "Rear elevation",
      },
      {
        src: "/renderings/almont/renders/10-detached-2car-garage-option.jpg",
        alt: "Pre-construction concept of the detached 2-car garage option at 1409 Almont Drive SW",
        caption: "Detached 2-car garage option",
      },
    ],
    video: {
      src: "/videos/1409-almont-walkthrough-attached-garage.mp4",
      poster: "/renderings/almont/renders/01-front-exterior.jpg",
      caption: "41-second walkthrough of the attached-garage concept",
      label: "Walkthrough Video",
    },
    sitePlans: [
      {
        src: "/renderings/almont/site-plans/SP1-attached-garage-site-plan.png",
        preview: "/renderings/almont/site-plans/SP1-attached-garage-site-plan-preview.png",
        alt: "SP1 attached garage site plan for 1409 Almont Drive SW on the 65 by 136 foot lot",
        caption: "SP1 · Attached garage site plan",
        shortLabel: "SP1 Attached",
      },
      {
        src: "/renderings/almont/site-plans/SP2-detached-garage-site-plan.png",
        preview: "/renderings/almont/site-plans/SP2-detached-garage-site-plan-preview.png",
        alt: "SP2 detached garage site plan for 1409 Almont Drive SW on the 65 by 136 foot lot",
        caption: "SP2 · Detached garage site plan",
        shortLabel: "SP2 Detached",
      },
    ],
    drawings: [
      {
        src: "/renderings/almont/front-elevation-A201.png",
        preview: "/renderings/almont/front-elevation-A201-preview.png",
        alt: "Front elevation drawing for 1409 Almont Drive SW",
        caption: "Front elevation · A201",
        shortLabel: "Front A201",
      },
      {
        src: "/renderings/almont/right-side-elevation-A201.png",
        preview: "/renderings/almont/right-side-elevation-A201-preview.png",
        alt: "Right side elevation drawing for 1409 Almont Drive SW",
        caption: "Right side elevation · A201",
        shortLabel: "Right A201",
      },
      {
        src: "/renderings/almont/rear-elevation-A202.png",
        preview: "/renderings/almont/rear-elevation-A202-preview.png",
        alt: "Rear elevation drawing for 1409 Almont Drive SW",
        caption: "Rear elevation · A202",
        shortLabel: "Rear A202",
      },
      {
        src: "/renderings/almont/sheet-A200-floor-plans.png",
        preview: "/renderings/almont/sheet-A200-floor-plans-preview.png",
        alt: "Main and upper floor plans for 1409 Almont Drive SW",
        caption: "Floor plans · A200",
        shortLabel: "Floor plans",
      },
    ],
  }
];

export const interestProperties = [
  { id: "general", label: "General search" },
  ...sellingHomes.map((home) => ({
    id: home.id,
    label: `${home.address}, ${home.cityLine}`,
  })),
  ...upcomingBuilds.map((home) => ({
    id: home.id,
    label: `${home.address}, ${home.cityLine}`,
  })),
];

export const homeTypes = [
  "Two-story home",
  "Townhome",
  "Duplex",
  "Ranch / single-story home",
  "Home with a basement",
  "Luxury home",
  "Tiny, manufactured, or modular home",
  "Not sure yet",
];

export const moveTimelines = [
  "As soon as possible",
  "Within 3 months",
  "3–6 months",
  "6–12 months",
  "More than 12 months",
  "Just exploring",
];

export const mortgageOptions = ["Yes", "No", "Maybe later"];

export function getSellingHome(id: string) {
  return sellingHomes.find((home) => home.id === id);
}

export function formatSqft(value: number) {
  return `${value.toLocaleString("en-US")} sq ft`;
}
