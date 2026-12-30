export interface TechnicalSpec {
  availableSizes: string;
  flapsOrConfiguration: string;
  material: string;
  surfaceTreatment: string;
  availableColours: string;
  customizationOptions: string;
  movementType?: string;
  loadCapacity?: string;
  standardDimensions?: string;
}

export interface FlapDimensionRow {
  flaps: number;
  size8x2: { l: number; h: number; d: number; openD?: number };
  size8x4: { l: number; h: number; d: number; openD?: number };
  size10x4: { l: number; h: number; d: number; openD?: number };
}

export const BOOKLET_DIMENSIONS: FlapDimensionRow[] = [
  {
    flaps: 15,
    size8x2: { l: 1870, h: 2550, d: 710 },
    size8x4: { l: 2124, h: 2550, d: 1320.8 },
    size10x4: { l: 2124, h: 3155, d: 1320.8 },
  },
  {
    flaps: 20,
    size8x2: { l: 2070, h: 2550, d: 710 },
    size8x4: { l: 2324, h: 2550, d: 1320.8 },
    size10x4: { l: 2324, h: 3155, d: 1320.8 },
  },
  {
    flaps: 25,
    size8x2: { l: 2270, h: 2550, d: 710 },
    size8x4: { l: 2524, h: 2550, d: 1320.8 },
    size10x4: { l: 2524, h: 3155, d: 1320.8 },
  },
  {
    flaps: 30,
    size8x2: { l: 2470, h: 2550, d: 710 },
    size8x4: { l: 2724, h: 2550, d: 1320.8 },
    size10x4: { l: 2724, h: 3155, d: 1320.8 },
  },
  {
    flaps: 35,
    size8x2: { l: 2670, h: 2550, d: 710 },
    size8x4: { l: 2924, h: 2550, d: 1320.8 },
    size10x4: { l: 2924, h: 3155, d: 1320.8 },
  },
  {
    flaps: 40,
    size8x2: { l: 2870, h: 2550, d: 710 },
    size8x4: { l: 3124, h: 2550, d: 1320.8 },
    size10x4: { l: 3124, h: 3155, d: 1320.8 },
  },
  {
    flaps: 45,
    size8x2: { l: 3070, h: 2550, d: 710 },
    size8x4: { l: 3324, h: 2550, d: 1320.8 },
    size10x4: { l: 3324, h: 3155, d: 1320.8 },
  },
  {
    flaps: 50,
    size8x2: { l: 3270, h: 2550, d: 710 },
    size8x4: { l: 3524, h: 2550, d: 1320.8 },
    size10x4: { l: 3524, h: 3155, d: 1320.8 },
  },
];

export const ALBUM_DIMENSIONS: FlapDimensionRow[] = [
  {
    flaps: 15,
    size8x2: { l: 2140, h: 2550, d: 501, openD: 1122 },
    size8x4: { l: 3335, h: 2550, d: 501, openD: 1720 },
    size10x4: { l: 3335, h: 3155, d: 501, openD: 1720 },
  },
  {
    flaps: 20,
    size8x2: { l: 2398, h: 2550, d: 653, openD: 1276 },
    size8x4: { l: 3592, h: 2550, d: 653, openD: 1873 },
    size10x4: { l: 3592, h: 3155, d: 653, openD: 1873 },
  },
  {
    flaps: 25,
    size8x2: { l: 2656, h: 2550, d: 806, openD: 1429 },
    size8x4: { l: 3850, h: 2550, d: 806, openD: 2026 },
    size10x4: { l: 3850, h: 3155, d: 806, openD: 2026 },
  },
  {
    flaps: 30,
    size8x2: { l: 2916, h: 2550, d: 958, openD: 1582 },
    size8x4: { l: 4110, h: 2550, d: 958, openD: 2180 },
    size10x4: { l: 4110, h: 3155, d: 958, openD: 2180 },
  },
  {
    flaps: 35,
    size8x2: { l: 3174, h: 2550, d: 1111, openD: 1735 },
    size8x4: { l: 4368, h: 2550, d: 1111, openD: 2333 },
    size10x4: { l: 4368, h: 3155, d: 1111, openD: 2333 },
  },
  {
    flaps: 40,
    size8x2: { l: 3432, h: 2550, d: 1264, openD: 1889 },
    size8x4: { l: 4626, h: 2550, d: 1264, openD: 2486 },
    size10x4: { l: 4626, h: 3155, d: 1264, openD: 2486 },
  },
  {
    flaps: 45,
    size8x2: { l: 3690, h: 2550, d: 1416, openD: 2041 },
    size8x4: { l: 4884, h: 2550, d: 1416, openD: 2639 },
    size10x4: { l: 4884, h: 3155, d: 1416, openD: 2639 },
  },
  {
    flaps: 50,
    size8x2: { l: 3948, h: 2550, d: 1568, openD: 2185 },
    size8x4: { l: 5142, h: 2550, d: 1568, openD: 2783 },
    size10x4: { l: 5142, h: 3155, d: 1568, openD: 2783 },
  },
];

export const CENTRE_STRUCTURE_DIMENSIONS: FlapDimensionRow[] = [
  {
    flaps: 15,
    size8x2: { l: 3333, h: 2550, d: 501, openD: 1732 },
    size8x4: { l: 3333, h: 2550, d: 501, openD: 1732 },
    size10x4: { l: 3333, h: 3155, d: 501, openD: 1732 },
  },
  {
    flaps: 20,
    size8x2: { l: 3584, h: 2550, d: 653, openD: 1885 },
    size8x4: { l: 3584, h: 2550, d: 653, openD: 1885 },
    size10x4: { l: 3584, h: 3155, d: 653, openD: 1885 },
  },
  {
    flaps: 25,
    size8x2: { l: 3848, h: 2550, d: 806, openD: 2037 },
    size8x4: { l: 3848, h: 2550, d: 806, openD: 2037 },
    size10x4: { l: 3848, h: 3155, d: 806, openD: 2037 },
  },
  {
    flaps: 30,
    size8x2: { l: 4111, h: 2550, d: 959, openD: 2190 },
    size8x4: { l: 4111, h: 2550, d: 959, openD: 2190 },
    size10x4: { l: 4111, h: 3155, d: 959, openD: 2190 },
  },
  {
    flaps: 35,
    size8x2: { l: 4369, h: 2550, d: 1112, openD: 2343 },
    size8x4: { l: 4369, h: 2550, d: 1112, openD: 2343 },
    size10x4: { l: 4369, h: 3155, d: 1112, openD: 2343 },
  },
  {
    flaps: 40,
    size8x2: { l: 4628, h: 2550, d: 1264, openD: 2495 },
    size8x4: { l: 4628, h: 2550, d: 1264, openD: 2495 },
    size10x4: { l: 4628, h: 3155, d: 1264, openD: 2495 },
  },
];

export const FLAG_STRUCTURE_DIMENSIONS: FlapDimensionRow[] = [
  {
    flaps: 15,
    size8x2: { l: 1687, h: 2550, d: 1723 },
    size8x4: { l: 1687, h: 2550, d: 1723 },
    size10x4: { l: 1687, h: 3155, d: 1723 },
  },
  {
    flaps: 20,
    size8x2: { l: 1794, h: 2550, d: 1885 },
    size8x4: { l: 1794, h: 2550, d: 1885 },
    size10x4: { l: 1794, h: 3155, d: 1885 },
  },
  {
    flaps: 25,
    size8x2: { l: 1924, h: 2550, d: 2037 },
    size8x4: { l: 1924, h: 2550, d: 2037 },
    size10x4: { l: 1924, h: 3155, d: 2037 },
  },
  {
    flaps: 30,
    size8x2: { l: 2053, h: 2550, d: 2190 },
    size8x4: { l: 2053, h: 2550, d: 2190 },
    size10x4: { l: 2053, h: 3155, d: 2190 },
  },
  {
    flaps: 35,
    size8x2: { l: 2182, h: 2550, d: 2343 },
    size8x4: { l: 2182, h: 2550, d: 2343 },
    size10x4: { l: 2182, h: 3155, d: 2343 },
  },
  {
    flaps: 40,
    size8x2: { l: 2311, h: 2550, d: 2495 },
    size8x4: { l: 2311, h: 2550, d: 2495 },
    size10x4: { l: 2311, h: 3155, d: 2495 },
  },
  {
    flaps: 45,
    size8x2: { l: 2442, h: 2550, d: 2639 },
    size8x4: { l: 2442, h: 2550, d: 2639 },
    size10x4: { l: 2442, h: 3155, d: 2639 },
  },
  {
    flaps: 50,
    size8x2: { l: 2571, h: 2550, d: 2783 },
    size8x4: { l: 2571, h: 2550, d: 2783 },
    size10x4: { l: 2571, h: 3155, d: 2783 },
  },
];

export const PDF_PRODUCT_DETAILS_DATA = {
  material: 'Metal & Plastic',
  sampleCost: '3 Times of Quotation',
  productionTime: '6 to 7 Days',
  size: "8'x4 ( 2438.5 mm / 1219.2 mm )\n8'x2 ( 2438.5 mm / 609.6 mm )\n10'x4 ( 1235 mm / 3060 mm )",
  surfaceTreatment: 'Powder Coating',
  packing: 'Use Bubble Pack / Foam With Stretch Film',
  packingDispatchTime: '7-10 Days',
  colour: 'White , Grey And Black Or Custom',
  application:
    'Display Exhibition, Promotion For Laminates, Stand For Laminates',
  materialDetails: {
    outerStructureBending: '75 X 35 X 2 MM ISI',
    panelPipe: '30 X 10 X 1.6 MM ISI',
    magnets: 'Magnets with plastic handle & tag',
    masterFrame: '40mm Master Frame',
    colours: ['Black', 'Grey', 'White'],
  },
};

export const ROYALE_COMPANY_INFO = {
  name: 'ROYALE DISPLAY',
  tagline:
    'Laminate Exhibits · Expertise of Laminate Exhibition racks for over 15 years.',
  established: '2005',
  certifications: [
    'ISO 9001:2015 Certified company by United Kingdom',
    'Certified by Government of India for Import and Export',
  ],
  phones: ['8822882293', '8898503084', '8828970860'],
  primaryPhone: '8822882293',
  email: 'contact@royaledisplay.com',
  website: 'www.royaledisplay.com',
  officeAddress:
    'A-1, 3 rd floor Gala no 1, TTC Industrial Area, MIDC Industrial Area, Pawne, Navi Mumbai, Maharashtra 400703',
};

export interface Product {
  id: string;
  number: string;
  name: string;
  category: string;
  categorySlug: 'booklet' | 'sliding' | 'freestanding' | 'wall' | 'compact';
  shortDescription: string;
  fullDescription: string;
  keyFeatures: string[];
  howItWorks: string;
  applications: string[];
  technicalSpecs: TechnicalSpec;
  image: string;
  secondaryImage?: string;
  featured?: boolean;
  highlight?: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  clientName: string;
  city: string;
  location: string;
  projectType: string;
  displaySystemsUsed: string[];
  challenge: string;
  solution: string;
  impact: string;
  image: string;
  galleryImages?: string[];
  videos?: string[];
  year: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  designation: string;
  company: string;
  location: string;
}

export interface ClientBrand {
  name: string;
  category: string;
  established?: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  sublabel: string;
}

export const INITIAL_STATS: StatItem[] = [
  {
    id: '1',
    value: '20+',
    label: 'YEARS',
    sublabel: 'Industry Experience Since 2005',
  },
  {
    id: '2',
    value: '10+',
    label: 'DISPLAY SYSTEMS',
    sublabel: 'Core Engineered Categories',
  },
  {
    id: '3',
    value: 'PAN INDIA',
    label: 'PROJECT PRESENCE',
    sublabel: 'Over 850+ Showroom Installs',
  },
  {
    id: '4',
    value: 'CUSTOM',
    label: 'ENGINEERED SOLUTIONS',
    sublabel: 'Bespoke Dimensions & Finishes',
  },
  {
    id: '5',
    value: 'ISO 9001:2015',
    label: 'CERTIFIED',
    sublabel: 'Precision Quality Assurance',
  },
];

export const CLIENT_BRANDS: ClientBrand[] = [
  { name: 'Royale Touché', category: 'Luxury Laminates' },
  { name: 'CenturyLaminates', category: 'My Design. My Style.' },
  { name: 'Merino', category: 'Economy · Excellence · Ethics' },
  { name: 'Advance', category: 'Decorative Laminates' },
  { name: 'Le Luxe', category: 'Luxury Lifestyle' },
  { name: 'Karnav', category: 'Plywood & Doors' },
  { name: 'Dalmia', category: 'Bharat Group' },
  { name: 'Labacha', category: 'Laminates' },
  { name: 'Delta', category: 'Laminates' },
  { name: 'Design Yatra / Dorby', category: 'Designer Surfaces' },
  { name: 'Timex', category: 'Plywood, Doors & Veneer' },
  { name: 'Ace Mica', category: 'The Space Changer' },
  { name: 'Decmore', category: 'Decorative Laminates' },
  { name: 'Real Touch', category: 'Exotic Laminates' },
  { name: 'Danube', category: 'No.1 Building Material Co.' },
  { name: 'Match Graphics', category: 'Surface Decors' },
  { name: 'Virgo Group', category: 'Laminates & Aluminium' },
  { name: 'Rang', category: 'Laminates' },
  { name: 'Laminate Plus', category: 'Premium Panels' },
  { name: 'Treelam', category: 'Elegantly Classy' },
  { name: 'Mkasa', category: 'Architectural Surfaces' },
  { name: 'Primark', category: 'Aspirational Interior Products' },
  { name: 'Sterlina Design', category: 'Custom Panels' },
  { name: 'Shiv Shakti', category: 'Laminates Pvt. Ltd.' },
  { name: 'Manilam', category: 'Laminates | Plywood' },
  { name: 'Amulya Mica', category: 'Decorative Panels' },
  { name: 'Airolam', category: 'Decorative Laminates' },
  { name: 'Next Level', category: 'Surface Galleria' },
  { name: 'Welmica', category: 'Laminates' },
  { name: 'Luvin Surfaces', category: 'Engineered Panels' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'booklet-display',
    number: '01',
    name: 'Booklet Display System',
    category: 'Multi-Flap Structure',
    categorySlug: 'booklet',
    shortDescription:
      'Dual-pivoting book mechanism engineered for full-sheet laminates and natural veneers.',
    fullDescription:
      'The Booklet Display System is an industry benchmark for presenting high volumes of 8x4 ft surface materials within a compact, ergonomic footprint. Engineered with industrial-grade needle bearing pivot axes, each flap swings effortlessly with gentle finger-tip pressure, enabling architects and interior clients to browse extensive surface collections seamlessly.',
    keyFeatures: [
      'Heavy-duty hardened steel needle-bearing pivot pins',
      'Dual-sided sample mounting with zero frame sag over 10+ years',
      'Integrated soft-touch bumper stops for acoustic dampening',
      'Quick-release sample retention clips for rapid collection updates',
    ],
    howItWorks:
      'Frames pivot smoothly along a precision vertical central spine. The ergonomic leverage ratio enables users to turn 30kg full-size veneer flaps with negligible resistance, locking gently into open viewing positions.',
    applications: [
      'High Pressure Laminates (8x4 ft)',
      'Natural Wood Veneers',
      'Acrylic Panels',
      'Solid Surface Samples',
    ],
    technicalSpecs: {
      availableSizes: '8 ft × 4 ft, 7 ft × 3 ft, or Custom Sizing',
      flapsOrConfiguration:
        '10 to 30 Double-sided Flaps (Up to 60 Full Sheets)',
      material:
        'Laser-Cut CRCA Steel Tube & Structural Rectangular Hollow Sections',
      surfaceTreatment:
        '7-Tank Pre-treatment with Anti-Corrosion Matte Epoxy Powder Coating',
      availableColours:
        'Charcoal Black (RAL 9005), Architectural Sand (RAL 1019), Warm Off-White (RAL 9002)',
      customizationOptions:
        'Integrated warm LED overhead downlighting, brand logo laser-etching, magnetic swatch holders',
      movementType: 'Precision radial pivot with self-aligning bearing cups',
      loadCapacity: 'Up to 900 kg total payload capacity',
      standardDimensions: '2550mm (H) × 1400mm (W) × 900mm (D)',
    },
    image: '/images/product_booklet_display_1790593595750.jpg',
    featured: true,
    highlight: 'Flagship Showroom Choice',
  },
  {
    id: 'album-structure',
    number: '02',
    name: 'Album Structure',
    category: 'Panoramic Book-Style Display',
    categorySlug: 'booklet',
    shortDescription:
      'Dual-wing panoramic presentation rack allowing two large leaves to be viewed side-by-side.',
    fullDescription:
      'Designed for luxury surface galleries and premium veneer studios, the Album Structure unfolds like an oversized architectural monograph. Allowing adjacent surface patterns, bookmatched veneers, and contrasting textures to be viewed synchronously in natural showroom lighting.',
    keyFeatures: [
      'Bookmatch alignment alignment rails for symmetrical veneer pairing',
      'Reinforced floor-anchored steel pedestal base',
      'Anti-friction polymer glide pads preventing surface scratches',
      'Discreet perimeter edge trim maximizing visible material surface area',
    ],
    howItWorks:
      'Dual articulating wings open outward at a 180° flat viewing plane or angled 120° corner presentation, replicating the tactile experience of turning oversized architectural sample leaves.',
    applications: [
      'Bookmatched Exotic Veneers',
      'Polished Stone Veneers',
      'Textured Laminates',
      'Architectural Glass Samples',
    ],
    technicalSpecs: {
      availableSizes: 'Standard 8x4 ft and 10x4 ft sheets',
      flapsOrConfiguration: '8 to 20 Twin Leaves (16 to 40 surfaces)',
      material: 'High-tensile Grade FE410 Cold-Rolled Structural Steel',
      surfaceTreatment:
        'Electrostatic powder coat with textured satin micro-finish',
      availableColours:
        'Deep Charcoal, Architectural Beige, Brushed Gunmetal Bronze',
      customizationOptions:
        'Under-base indirect lighting, soft-close magnetic catches, custom handle styles',
      movementType: 'Tandem gear-assisted swivel pivot',
      loadCapacity: '750 kg distributed payload',
      standardDimensions: '2600mm (H) × 1500mm (W) × 850mm (D)',
    },
    image: '/images/product_slider_system_1790593607221.jpg',
    featured: true,
    highlight: 'Ideal for Bookmatched Veneers',
  },
  {
    id: 'centre-structure',
    number: '03',
    name: 'Centre Island Structure',
    category: 'Freestanding Architectural Carousel',
    categorySlug: 'freestanding',
    shortDescription:
      'Freestanding 360° showroom centrepiece for multi-brand and high-traffic focal displays.',
    fullDescription:
      'The Centre Structure provides a prominent architectural landmark in the middle of large showroom floorplans. Engineered for 360-degree accessibility, it enables multiple clients and design teams to engage with surface palettes simultaneously without bottlenecking.',
    keyFeatures: [
      'Omnidirectional 360° visitor circulation geometry',
      'Dual-sided radial frame array with balanced counter-weighting',
      'Central raceway for concealed LED spotlights and power wiring',
      'Weighted stabilizer footings eliminating floor drilling where required',
    ],
    howItWorks:
      'Visitors can traverse around the circular or octagonal perimeter; individual leaves swing radially outward without intruding on central walkways.',
    applications: [
      'Flagship Experience Lounges',
      'Multi-brand Dealer Showrooms',
      'Exhibition Pavilions',
    ],
    technicalSpecs: {
      availableSizes: 'Diameter 1800mm to 2400mm; Height 2400mm to 2800mm',
      flapsOrConfiguration: '16 to 32 Double-sided radial wings',
      material: 'Heavy structural tubular steel and laser-profiled base plate',
      surfaceTreatment: 'Industrial thermoset powder coating (70-90 micron)',
      availableColours: 'Matte Charcoal (#181818), Oyster White, Sand Beige',
      customizationOptions:
        'Central digital screen mount, rotating header brand band, accent wood cladding',
      movementType: 'Balanced radial swing',
      loadCapacity: '1200 kg total',
      standardDimensions: '2500mm (H) × 2100mm (Dia)',
    },
    image: '/images/hero_surface_showroom_1790593563321.jpg',
    featured: true,
    highlight: 'Showroom Focal Island',
  },
  {
    id: 'flag-structure',
    number: '04',
    name: 'Flag Structure Display',
    category: 'Cantilevered Pivot Units',
    categorySlug: 'freestanding',
    shortDescription:
      'Cantilevered floor-to-ceiling single-pivot flag panels for dramatic architectural reveals.',
    fullDescription:
      'Featuring an ultra-slender vertical mast with cantilevered horizontal arms, the Flag Structure resembles suspended architectural flags. It provides maximum visible surface display with the absolute minimum floor obstruction, making it ideal for compact luxury boutiques.',
    keyFeatures: [
      'Ultra-minimal floor footprint with concealed top and bottom pivot cups',
      'Rigid internal box section preventing deflection on large 8x4 panels',
      'Silent glide dampers on rotation stops',
      'Modular add-on wings that can be expanded along a showroom wall',
    ],
    howItWorks:
      'Each flag panel is held by low-profile top and bottom heavy-duty stainless steel bearing brackets. The panels can be rotated freely to create dynamic showroom partitions.',
    applications: [
      'Textured Panels',
      'Metallic Laminates',
      'Lacquered Veneers',
      'Exterior Compact Laminates',
    ],
    technicalSpecs: {
      availableSizes: '8 ft × 4 ft & 9 ft × 4 ft',
      flapsOrConfiguration: '6 to 16 Cantilevered flags per master column',
      material: 'Seamless precision DOM steel tubing & structural plate',
      surfaceTreatment: 'UV-resistant architectural epoxy powder coating',
      availableColours: 'Matte Black, Textured Sand, Custom RAL shades',
      customizationOptions:
        'Perimeter LED glow channels, touch-to-open latching',
      movementType: '360° or 180° indexed swing',
      loadCapacity: '50 kg per individual flag panel',
      standardDimensions: '2700mm (H) × 1350mm (W) × 400mm (D)',
    },
    image: '/images/project_flagship_gallery_1790593618404.jpg',
    featured: false,
    highlight: 'Ultra-Minimal Footprint',
  },
  {
    id: 'louvers-panel',
    number: '05',
    name: 'Louvers & Fluted Panel Rack',
    category: 'Wall & Architectural Profile System',
    categorySlug: 'wall',
    shortDescription:
      'Engineered vertical display for interior acoustic battens, fluted wall panels, and louvers.',
    fullDescription:
      'With the rapid rise of fluted architectural panels, acoustic battens, and 3D surface profiles, Royale Display created this specialized multi-profile louver system. Custom clip-in channels hold various depths and widths of profile battens securely while allowing rapid tactile swapping.',
    keyFeatures: [
      'Adjustable tension clamp profiles accommodating 10mm to 50mm profile depths',
      'Dual orientation: Vertical battens or horizontal decorative slatted arrays',
      'Precision CNC milled locator slots ensuring uniform shadow gaps',
      'Modular wall-mounted or freestanding column configuration',
    ],
    howItWorks:
      'Profiles snap into spring-tensioned concealed clips with zero visible fasteners, allowing clients to examine profile depths, wood grain wraparound, and joint interlocking.',
    applications: [
      'Acoustic Louvers',
      'Charcoal Battens',
      'Exterior WPC Louvers',
      'Wooden Fluted Paneling',
    ],
    technicalSpecs: {
      availableSizes: '2400mm, 2700mm, and 3000mm heights',
      flapsOrConfiguration: '12 to 24 Profile mounting rows per bay',
      material: 'Extruded 6063-T6 Architectural Aluminium & Cold-rolled Steel',
      surfaceTreatment: 'Anodized Champagne / Matte Black Powder Coat',
      availableColours: 'Matte Charcoal, Bronze, Ivory Sand',
      customizationOptions:
        'Integrated linear LED graze lighting highlight grooves',
      movementType: 'Fixed or sliding multi-tier track',
      loadCapacity: '350 kg per bay',
      standardDimensions: '2600mm (H) × 1200mm (W) × 300mm (D)',
    },
    image: '/images/product_slider_system_1790593607221.jpg',
    featured: false,
    highlight: 'Engineered for 3D Wall Profiles',
  },
  {
    id: 'laminate-4-in-1',
    number: '06',
    name: 'Laminate 4 in 1 Compact Tower',
    category: 'High-Density Multi-Tier System',
    categorySlug: 'compact',
    shortDescription:
      'High-density display integrating full sheets, quarter-cuts, texture swatches, and catalogue storage.',
    fullDescription:
      'A versatile workhorse engineered for space-conscious retail dealerships. The 4 in 1 system combines full-size sheet swing flaps, tiered quarter-sheet pull-out sliders, a consultation table, and base storage for binders and swatches into a single cohesive unit.',
    keyFeatures: [
      '4 distinct sample presentation modes in 1 integrated footprint',
      'Heavy-duty lower pull-out drawers with 80kg rated ball-bearing slides',
      'Upper swing flaps for high-impact hero laminate sheets',
      'Built-in consultation ledge with integrated catalog storage',
    ],
    howItWorks:
      'Combines vertical pivot flaps on top with bottom telescopic horizontal sliding trays, delivering 400% more display capacity than conventional static shelving.',
    applications: [
      'High Pressure Laminates',
      'Compact Surface Swatches',
      'Edge-banding Rolls',
      'Sample Folders',
    ],
    technicalSpecs: {
      availableSizes: 'Compact 8x4 sheet format',
      flapsOrConfiguration:
        '10 Top Flaps + 4 Sliding Drawers + 2 Swatch Shelves',
      material:
        'Laser cut 2.5mm CRCA sheet steel & heavy gauge rectangular tubing',
      surfaceTreatment: 'Automotive grade thermoset polyester powder coating',
      availableColours: 'Matte Charcoal with Terracotta accents, Pearl White',
      customizationOptions:
        'Dealer branding header plate, lockable sample cabinets',
      movementType: 'Hybrid swing & telescopic slide',
      loadCapacity: '600 kg total',
      standardDimensions: '2450mm (H) × 1400mm (W) × 750mm (D)',
    },
    image: '/images/product_booklet_display_1790593595750.jpg',
    featured: false,
    highlight: 'Maximum Showroom Efficiency',
  },
  {
    id: 'door-pivots',
    number: '07',
    name: 'Architectural Door Pivots',
    category: 'Heavy-Duty Door & Large Panel System',
    categorySlug: 'freestanding',
    shortDescription:
      'Industrial pivot frames for displaying full-scale entrance doors, veneer doors, and cubicle panels.',
    fullDescription:
      'Specifically manufactured to sustain heavy architectural flush doors and designer door skins. Royale Display door pivots feature German-engineered self-centering pivot mechanisms with variable braking, ensuring effortless operation even with solid-core 90kg doors.',
    keyFeatures: [
      'Engineered for door weights from 40kg up to 120kg per leaf',
      'Floor-to-ceiling top and bottom concealed pivot cups with height adjustability',
      'Hold-open detents at 90° and 180° for hands-free client inspection',
      'Pre-routed perimeter channels for display of locksets and hardware',
    ],
    howItWorks:
      'A heavy steel overhead channel and solid stainless bottom pivot pins distribute door mass directly into the structural floor, ensuring zero frame deflection over decades.',
    applications: [
      'Engineered Veneer Doors',
      'Laminated Flush Doors',
      'Molded Skin Doors',
      'HPL Restroom Cubicle Partitions',
    ],
    technicalSpecs: {
      availableSizes:
        'Accommodates doors 7 ft × 3 ft up to 9 ft × 4 ft; thickness 30mm–55mm',
      flapsOrConfiguration: 'Modular rows of 4, 6, 8, or 12 Doors',
      material: 'Heavy structural steel box section 60×40×3mm',
      surfaceTreatment:
        'Zinc phosphate primer + high-impact textured powder coat',
      availableColours: 'Matte Deep Charcoal (#181818), Graphite Grey',
      customizationOptions:
        'Concealed LED top lights, integrated handle display mounts',
      movementType: 'Self-centering 180° floor pivot with hydraulic damping',
      loadCapacity: '120 kg per door leaf',
      standardDimensions: '2800mm (H) × 1200mm (W) per door module',
    },
    image: '/images/about_precision_factory_1790593578347.jpg',
    featured: true,
    highlight: 'Sustains 120kg Heavy Architectural Doors',
  },
  {
    id: 'wall-slider-panels',
    number: '08',
    name: 'Wall Slider Panel System',
    category: 'Sliding Telescopic Systems',
    categorySlug: 'sliding',
    shortDescription:
      'Multi-track wall-hung telescopic sliding panels for presenting continuous surface suites.',
    fullDescription:
      'The Wall Slider Panel system allows large surface sheets to glide horizontally across one another along precision ceiling and floor tracks. Ideal for comparing how laminates, quartz, and wall panels coordinate side-by-side.',
    keyFeatures: [
      'Ultra-smooth Delrin-wheeled ball bearing tandem rollers for silent transit',
      'Multi-track extrusions supporting 2, 3, 4, or 5 parallel sliding tiers',
      'Interlocking anti-jump safety guides preventing panel derailment',
      'Flush perimeter wall framing creating a refined architectural gallery look',
    ],
    howItWorks:
      'Panels slide effortlessly across precision ceiling tracks with floor-recessed or low-profile surface guide pins, allowing users to pull any sheet into the center viewing frame.',
    applications: [
      'Laminate Collections',
      'Engineered Quartz & Porcelain Slabs',
      'Solid Wood Panels',
      'Acoustic Wall Cladding',
    ],
    technicalSpecs: {
      availableSizes: 'Up to 3000mm (H) × 1300mm (W) per panel',
      flapsOrConfiguration: '3 to 12 Sliding panels across 2 to 6 tracks',
      material:
        'Heavy extruded architectural 6063 alloy aluminum tracks and steel panel carriers',
      surfaceTreatment:
        'Hard-anodized deep matte black or architect-spec powder finish',
      availableColours: 'Charcoal Black, Warm Beige, Titanium Grey',
      customizationOptions:
        'Soft-brake magnetic end stops, hidden motorized slide control',
      movementType: 'Linear horizontal multi-tier glide',
      loadCapacity: '150 kg per sliding panel',
      standardDimensions: 'Modular lengths up to 12 meters',
    },
    image: '/images/product_slider_system_1790593607221.jpg',
    featured: true,
    highlight: 'Silent Multi-Track Telescopic Glide',
  },
  {
    id: '360-rotational-slider',
    number: '09',
    name: '360° Rotational Slider',
    category: 'Dual-Axis Presentation System',
    categorySlug: 'sliding',
    shortDescription:
      'Dual-axis system combining horizontal linear sliding with full 360° axial rotation.',
    fullDescription:
      'Royale Display’s most technologically advanced interactive mechanism. The 360° Rotational Slider pulls forward from a wall bay along linear guide rails, then spins freely on a central vertical axis, allowing complete front-and-back inspection under showroom light angles.',
    keyFeatures: [
      'Patented dual-motion glide & spin carriage mechanism',
      'Allows comprehensive front, back, and raking light surface inspection',
      'Precision click-stop indexing at every 90 degrees',
      'Space-saving bay docking when retracted into wall pocket',
    ],
    howItWorks:
      'Step 1: Pull the frame forward from the resting wall stack. Step 2: Spin the panel 360 degrees on its heavy-duty axial turntable to inspect light reflections and edge details. Step 3: Slide back smoothly into the wall bay.',
    applications: [
      'High-Gloss Acrylics',
      'Mirror Finish Laminates',
      'Textured & Sync Veneers',
      'Backlit Translucent Surfaces',
    ],
    technicalSpecs: {
      availableSizes: '8 ft × 4 ft & 9 ft × 4 ft sheets',
      flapsOrConfiguration: 'Single or tandem multi-bay sliding carriages',
      material:
        'Cold drawn steel guide rails with laser welded structural chassis',
      surfaceTreatment: 'Dual-coat architectural powder finish',
      availableColours:
        'Deep Charcoal (#181818), Matte Sand, Accent Terracotta',
      customizationOptions:
        'Overhead spotlight carriage link, motorized forward pull',
      movementType: 'Dual-axis linear extraction with 360° center rotation',
      loadCapacity: '95 kg per rotating panel module',
      standardDimensions: '2750mm (H) × 1300mm (W) × 1200mm (Extension Depth)',
    },
    image: '/images/product_slider_system_1790593607221.jpg',
    featured: true,
    highlight: 'Glide Forward & Spin 360°',
  },
  {
    id: 'small-stand-display',
    number: '10',
    name: 'Small Stand Portfolio Display',
    category: 'Compact Swatch & Tabletop Units',
    categorySlug: 'compact',
    shortDescription:
      'Streamlined countertop and freestanding displays for sample swatches and folder presentations.',
    fullDescription:
      'Ideal for client consultation desks, reception tables, and architect presentation rooms. Delivers high-end steel craftsmanship at a manageable scale, holding mini swatch books, fandecks, and 1x1 ft sample tiles in structured order.',
    keyFeatures: [
      'Weighted steel base with non-slip neoprene footers protecting glass desks',
      'Stepped cascade angles for legible spine and edge indexing',
      'Integrated business card and brochure holder sleeve',
      'Modular tier dividers for varying swatch thicknesses',
    ],
    howItWorks:
      'Ergonomic 15° back-tilt angle presents surface samples at ideal sitting viewing angles during material specification meetings.',
    applications: [
      '1x1 ft Laminate Cutters',
      'Solid Surface Sample Chips',
      'Veneer Shade Books',
      'Architectural Swatches',
    ],
    technicalSpecs: {
      availableSizes:
        'Compact countertop (450mm H) and Standing pedestal (1200mm H)',
      flapsOrConfiguration: '4 to 8 Stepped tiered rows',
      material: 'Precision 2mm CRCA sheet with laser cut branding slots',
      surfaceTreatment: 'Textured micro-matte powder coat',
      availableColours: 'Matte Black, Warm Ivory, Terracotta',
      customizationOptions: 'Screen-printed brand logo, magnetic divider pins',
      movementType: 'Static or swivel turntable base',
      loadCapacity: '25 kg sample payload',
      standardDimensions: '450mm (H) × 600mm (W) × 350mm (D)',
    },
    image: '/images/about_precision_factory_1790593578347.jpg',
    featured: false,
    highlight: 'Desk & Consultation Companion',
  },
  {
    id: 'waterfall-ceramic-veneer',
    number: '11',
    name: 'Waterfall Ceramic & Veneer Unit',
    category: 'Stepped Waterfall Rack',
    categorySlug: 'freestanding',
    shortDescription:
      'Cascading stepped display unit for large format porcelain slabs and veneer panels.',
    fullDescription:
      'Engineered with a progressive stepped angle that showcases surface collections with zero visual clipping. Each tier projects forward slightly, allowing overhead showroom illumination to wash across every sample simultaneously.',
    keyFeatures: [
      'Progressive incline angle maximizing ambient light capture',
      'High-impact rubber cushion rails protecting porcelain and veneer edges',
      'Robust structural truss back-frame supporting extreme loads',
      'Front lip branding tag slots for specification and price cards',
    ],
    howItWorks:
      'Panels rest in stepped cushioned cradles. Architects can step up close to inspect texture finishes and color nuances across 10 large formats in one glance.',
    applications: [
      'Sintered Stone',
      'Large Porcelain Slabs',
      'Lacquered Veneers',
      'Exterior Compact Cladding',
    ],
    technicalSpecs: {
      availableSizes: '8 ft × 4 ft & 10 ft × 4 ft slabs',
      flapsOrConfiguration: '8 to 14 Cascading tiers',
      material: 'Structural hollow section steel with laser cut side brackets',
      surfaceTreatment: 'Zinc-rich primer with anti-scratch epoxy topcoat',
      availableColours: 'Charcoal Black, Sand Beige',
      customizationOptions:
        'Under-step LED strip lighting, modular width extension',
      movementType: 'Stationary inclined cascade',
      loadCapacity: '1100 kg distributed load',
      standardDimensions: '2400mm (H) × 1500mm (W) × 1800mm (D)',
    },
    image: '/images/hero_surface_showroom_1790593563321.jpg',
    featured: false,
    highlight: 'Zero Visual Clipping on Cascading Tiers',
  },
  {
    id: 'sliding-multipanel-drawer',
    number: '12',
    name: 'Sliding Multipanel Drawer Rack',
    category: 'Horizontal Pull-Out Systems',
    categorySlug: 'sliding',
    shortDescription:
      'Heavy-duty horizontal sliding drawers for storing and showcasing delicate veneer sheets flat.',
    fullDescription:
      'Specially built for ultra-premium natural veneers and delicate metallic laminates that cannot be suspended vertically without risk of curling. Large planar drawers glide out silently on industrial telescoping runners.',
    keyFeatures: [
      'Prevents curling and edge-splitting of delicate unbacked veneers',
      'Heavy-duty 100% full-extension telescoping slide tracks with soft dampers',
      'Integrated tempered glass top option converting unit into discussion table',
      'Dust-resistant perimeter seals keeping sheets pristine',
    ],
    howItWorks:
      'Drawers pull smoothly forward on synchronized triple-stage slides. Sheets lay flat on felt-lined composite beds for tactile inspection.',
    applications: [
      'Unbacked Natural Veneers',
      'Dyed Veneer Leafs',
      'Thin Stone Veneers',
      'Metallic Foiled Laminates',
    ],
    technicalSpecs: {
      availableSizes: '8 ft × 4 ft and 10 ft × 4 ft drawers',
      flapsOrConfiguration: '6 to 12 Horizontal drawers',
      material: 'Reinforced tubular steel framework with aluminum drawer trays',
      surfaceTreatment: 'Powder coated frame with anodized drawer handles',
      availableColours: 'Matte Charcoal, Architectural Ivory',
      customizationOptions:
        'Glass viewing top, integrated drawer-open sensor lights',
      movementType: 'Triple-stage horizontal telescoping slide',
      loadCapacity: '60 kg per individual drawer tray',
      standardDimensions: '1100mm (H) × 2600mm (W) × 1350mm (D)',
    },
    image: '/images/about_precision_factory_1790593578347.jpg',
    featured: false,
    highlight: 'Flat Preservation for Rare Veneers',
  },
  {
    id: 'vertical-pullout-showcase',
    number: '13',
    name: 'Vertical Pull-Out Corridor Showcase',
    category: 'Sliding Telescopic Systems',
    categorySlug: 'sliding',
    shortDescription:
      'Narrow corridor sliding pull-out system delivering 30 sheets in just 1.2 meters of wall space.',
    fullDescription:
      'Engineered for narrow showroom footprints and passage corridors. Each panel is stored vertically front-to-back in an ultra-compact rack. The user pulls a single handle forward, extracting the entire 8x4 sheet smoothly into the aisle for review.',
    keyFeatures: [
      'High-density corridor storage saving 75% floor space compared to swing units',
      'Precision top hanging tracks with floor guide wheels eliminating trip hazards',
      'Ergonomic full-height vertical grab rail on each panel leaf',
      'Air-cushioned soft deceleration on both push and pull movements',
    ],
    howItWorks:
      'Panels are stacked parallel to each other. Pulling the vertical handle draws the panel forward out of its nesting bay on ultra-low-friction bearings.',
    applications: [
      'High Pressure Laminates',
      'Plywood Grade Samples',
      'Cabinet Door Profiles',
      'Solid Acrylics',
    ],
    technicalSpecs: {
      availableSizes: '8 ft × 4 ft sheets',
      flapsOrConfiguration: '10 to 25 Pull-out leaves per module',
      material: 'Heavy gauge steel suspension gantry with alloy panel frames',
      surfaceTreatment: 'Heavy duty electrostatic powder coating',
      availableColours: 'Deep Charcoal Black, Titanium Grey, Warm Off-White',
      customizationOptions:
        'Numbered index tags, illuminated aisle header canopy',
      movementType: 'Linear longitudinal pull-out extraction',
      loadCapacity: '70 kg per pull-out leaf',
      standardDimensions: '2600mm (H) × 1200mm (W) × 2600mm (Extraction Aisle)',
    },
    image: '/images/product_booklet_display_1790593595750.jpg',
    featured: false,
    highlight: 'Saves 75% Corridor Space',
  },
  {
    id: 'acoustic-fluted-tower',
    number: '14',
    name: 'Acoustic & Fluted Louver Tower',
    category: 'Wall & Architectural Profile System',
    categorySlug: 'wall',
    shortDescription:
      'Four-sided rotating architectural tower presenting acoustic panels and textured ceiling baffles.',
    fullDescription:
      'A vertical display column created specifically for modern architectural interior finishes including acoustic felt louvers, fluted wood profiles, and ceiling baffle samples.',
    keyFeatures: [
      'Four distinct showcase faces for curated architectural palettes',
      'Precision swivel base with indexed detents',
      'Concealed slot-and-pin quick mounting mechanism',
      'Weighted low-profile circular base with scratch-free glides',
    ],
    howItWorks:
      'Users rotate the tower effortlessly with light hand contact, revealing coordinating wall-to-ceiling profile systems on four curated sides.',
    applications: [
      'PET Felt Acoustic Panels',
      'WPC Fluted Wall Cladding',
      'Timber Ceiling Battens',
      'Textured 3D Wall Tiles',
    ],
    technicalSpecs: {
      availableSizes: '600mm × 600mm footprint; 2200mm height',
      flapsOrConfiguration:
        '4-Sided vertical display faces (16 curated profile zones)',
      material:
        'Laser profiled sheet steel core with aluminum retention extrusions',
      surfaceTreatment: 'Satin architectural powder coat finish',
      availableColours: 'Charcoal Black, Sand Warm Grey',
      customizationOptions: 'Downlighting top cap, branding header',
      movementType: '360° axial bearing turntable',
      loadCapacity: '180 kg total payload',
      standardDimensions: '2200mm (H) × 650mm (W) × 650mm (D)',
    },
    image: '/images/project_flagship_gallery_1790593618404.jpg',
    featured: false,
    highlight: '360° 4-Sided Architectural Column',
  },
  {
    id: 'compact-swatch-carousel',
    number: '15',
    name: 'Compact Tabletop Swatch Carousel',
    category: 'Compact Swatch & Tabletop Units',
    categorySlug: 'compact',
    shortDescription:
      'Rotating precision tabletop carousel for sample chips, binder swatches, and veneer cards.',
    fullDescription:
      'Engineered for executive desks and VIP material selection cabins, this rotating swatch carousel keeps hundreds of laminate chips and veneer finishes organized and within arm’s reach during consultation sessions.',
    keyFeatures: [
      'Precision double-row steel ball bearing turntable for silky smooth rotation',
      'Balanced counterweights preventing tilting when samples are removed',
      'Matte architectural powder coating with fine tactile grain',
      'Silicone base ring gripping table surfaces without marks',
    ],
    howItWorks:
      'A gentle flick rotates the carousel; tiered holders position small 4x4 and 6x6 inch sample swatches at ergonomic reading angles.',
    applications: [
      'Laminate Color Swatch Chips',
      'Compact Laminate Edges',
      'Solid Surface Chips',
      'Veneer Finish Rings',
    ],
    technicalSpecs: {
      availableSizes: '380mm diameter × 420mm height',
      flapsOrConfiguration:
        '3 Tiers holding up to 120 sample chips or 8 swatch folders',
      material: 'Spun steel base and laser-cut anodized aluminum dividers',
      surfaceTreatment: 'Matte electrostatic powder coat',
      availableColours: 'Charcoal, Architectural Sand, Terracotta',
      customizationOptions:
        'Laser engraved brand crest, custom partition widths',
      movementType: 'Radial low-resistance swivel',
      loadCapacity: '15 kg sample capacity',
      standardDimensions: '420mm (H) × 380mm (Dia)',
    },
    image: '/images/about_precision_factory_1790593578347.jpg',
    featured: false,
    highlight: 'Silky Swivel for VIP Discussion Rooms',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'centuryply-experience-pavilion',
    number: '01',
    title: 'CenturyPly Experience Pavilion',
    clientName: 'CenturyPly & CenturyLaminates',
    city: 'Ahmedabad',
    location: 'S.G. Highway Commercial Hub, Ahmedabad',
    projectType: 'Flagship Brand Experience Centre (6,500 sq.ft)',
    displaySystemsUsed: [
      'Wall Slider Panel System',
      'Booklet Display System',
      'Door Pivots',
    ],
    challenge:
      'CenturyPly required a state-of-the-art facility to present over 450 laminate designs and 80 full-size veneer doors without visually overwhelming visitors or sacrificing showroom aisle circulation.',
    solution:
      'Royale Display custom-engineered a series of synchronized Wall Slider Panels paired with heavy-duty Door Pivots, creating an intuitive flow where clients browse categorized collections from standard sheets to premium exotic veneers.',
    impact:
      'Increased client dwell time by 65% and reduced sample retrieval handling time from 15 minutes to under 30 seconds.',
    image: '/images/project_flagship_gallery_1790593618404.jpg',
    galleryImages: [
      '/images/hero_surface_showroom_1790593563321.jpg',
      '/images/product_slider_system_1790593607221.jpg',
      '/images/about_precision_factory_1790593578347.jpg',
      '/images/project_flagship_gallery_1790593618404.jpg',
    ],
    year: '2024',
  },
  {
    id: 'greenlam-signature-studio',
    number: '02',
    title: 'Greenlam Signature Studio',
    clientName: 'Greenlam Industries',
    city: 'Mumbai',
    location: 'Lower Parel Design District, Mumbai',
    projectType: 'Architectural Surface Galleria (4,800 sq.ft)',
    displaySystemsUsed: [
      '360° Rotational Slider',
      'Flag Structure Display',
      'Louvers Panel',
    ],
    challenge:
      'High ceiling heights and intense natural daylight required custom display units that could reveal specular gloss and tactile micro-textures under fluctuating ambient lighting.',
    solution:
      'Engineered bespoke 360° Rotational Sliders with charcoal matte powder coat frames and integrated warm top LED rails, allowing architects to rotate 8x4 sheets toward natural daylight or controlled artificial lighting.',
    impact:
      'Adopted as the national standard showroom prototype for Greenlam brand studio rollouts across 12 tier-1 cities.',
    image: '/images/project_surface_pavilion_1790603901855.jpg',
    galleryImages: [
      '/images/product_booklet_display_1790593595750.jpg',
      '/images/project_flagship_gallery_1790593618404.jpg',
      '/images/product_slider_system_1790593607221.jpg',
      '/images/about_showroom_corridor_1790596403445.jpg',
    ],
    year: '2024',
  },
  {
    id: 'royale-touche-galleria',
    number: '03',
    title: 'Royale Touche Luxury Galleria',
    clientName: 'Royale Touche',
    city: 'Bengaluru',
    location: 'Indiranagar 100ft Road, Bengaluru',
    projectType: 'Boutique Surface Showcase (3,200 sq.ft)',
    displaySystemsUsed: [
      'Album Structure',
      'Laminate 4 in 1',
      'Small Stand Display',
    ],
    challenge:
      'A compact high-rent urban retail footprint that demanded maximum presentation capacity without feeling like a cluttered warehouse or traditional hardware shop.',
    solution:
      'Installed monolithic Album Structures with precision needle-bearing wings and custom 4-in-1 Compact Towers with hidden sample storage underneath.',
    impact:
      'Doubled visible sample presentation capacity within the same square footage while elevating brand perception to luxury interior tier.',
    image: '/images/product_slider_system_1790593607221.jpg',
    galleryImages: [
      '/images/hero_surface_showroom_1790593563321.jpg',
      '/images/product_booklet_display_1790593595750.jpg',
      '/images/product_booth_wood_1790596783052.jpg',
      '/images/about_showroom_library_1790596421311.jpg',
    ],
    year: '2023',
  },
  {
    id: 'merino-experience-lounge',
    number: '04',
    title: 'Merino Experience Lounge',
    clientName: 'Merino Laminates',
    city: 'Delhi NCR',
    location: 'Okhla Industrial Area Phase III, New Delhi',
    projectType: 'Commercial Surface Centre (8,000 sq.ft)',
    displaySystemsUsed: [
      'Centre Island Structure',
      'Door Pivots',
      'Wall Slider Panels',
    ],
    challenge:
      'High footfall showroom catering simultaneously to trade contractors, senior architects, and homeowners with vastly different browsing patterns.',
    solution:
      'Designed a central 360° Centre Structure serving as an interactive island hub, surrounded by peripheral high-capacity sliding wall systems for trade selection.',
    impact:
      'Streamlined visitor navigation with distinct zones for fast contractor pickups and deep architectural consultations.',
    image: '/images/hero_surface_showroom_1790593563321.jpg',
    galleryImages: [
      '/images/about_precision_factory_1790593578347.jpg',
      '/images/project_flagship_gallery_1790593618404.jpg',
      '/images/product_slider_system_1790593607221.jpg',
      '/images/about_showroom_table_1790596378745.jpg',
    ],
    year: '2023',
  },
  {
    id: 'decowood-veneer-atelier',
    number: '05',
    title: 'Decowood Luxury Veneer Atelier',
    clientName: 'Decowood Natural Veneers',
    city: 'Pune',
    location: 'Koregaon Park Annex, Pune',
    projectType: 'Exotic Wood Veneer Studio (3,800 sq.ft)',
    displaySystemsUsed: [
      'Flag Structure Display',
      'Sliding Multipanel Drawer Rack',
      'Album Structure',
    ],
    challenge:
      'Exotic natural wood veneers are prone to warping and scratching if mounted carelessly on basic racks without structural support.',
    solution:
      'Manufactured padded dual-hinged Album Units and zero-friction horizontal flat drawers with specialized edge dampeners and dust protection.',
    impact:
      'Zero veneer panel damage reported over 18 months of intensive daily showroom handling by interior clients.',
    image: '/images/project_veneer_atelier_1790603879211.jpg',
    galleryImages: [
      '/images/product_slider_system_1790593607221.jpg',
      '/images/hero_surface_showroom_1790593563321.jpg',
      '/images/project_veneer_atelier_1790603879211.jpg',
      '/images/about_showroom_library_1790596421311.jpg',
    ],
    year: '2024',
  },
  {
    id: 'durian-surface-experience',
    number: '06',
    title: 'Durian Surface Experience Centre',
    clientName: 'Durian Surfaces',
    city: 'Hyderabad',
    location: 'Banjara Hills, Hyderabad',
    projectType: 'Full-Spectrum Surface Gallery (5,200 sq.ft)',
    displaySystemsUsed: [
      'Waterfall Ceramic & Veneer Unit',
      'Booklet Display System',
      'Door Pivots',
    ],
    challenge:
      'Showcasing heavy solid timber doors alongside large ceramic slabs and decorative laminates in harmonious aesthetic balance.',
    solution:
      'Customized modular matte charcoal steel frameworks that unified varying product sizes and weights into a continuous architectural grid.',
    impact:
      'Showroom revenue grew by 42% in the first two quarters following the modern display overhaul.',
    image: '/images/product_booklet_display_1790593595750.jpg',
    galleryImages: [
      '/images/project_flagship_gallery_1790593618404.jpg',
      '/images/hero_surface_showroom_1790593563321.jpg',
      '/images/product_marble_corner_1790596802057.jpg',
      '/images/product_booklet_display_1790593595750.jpg',
    ],
    year: '2023',
  },
  {
    id: 'archidply-concept-showroom',
    number: '07',
    title: 'Archidply Concept Showroom',
    clientName: 'Archidply Decor',
    city: 'Chennai',
    location: 'Anna Nagar Commercial Corridor, Chennai',
    projectType: 'Surface Dealer Studio (2,800 sq.ft)',
    displaySystemsUsed: [
      'Laminate 4 in 1',
      'Vertical Pull-Out Showcase',
      'Small Stand Display',
    ],
    challenge:
      'Restricted corridor width and high moisture/humidity coastal conditions causing typical painted metal racks to corrode quickly.',
    solution:
      'Supplied corrosion-proof 7-tank epoxy powder coated vertical pull-out racks with stainless steel bearings that thrive in coastal atmospheric humidity.',
    impact:
      'Flawless mechanical operation with zero rust or surface deterioration 3 years post-installation.',
    image: '/images/project_flagship_gallery_1790593618404.jpg',
    galleryImages: [
      '/images/about_precision_factory_1790593578347.jpg',
      '/images/product_slider_system_1790593607221.jpg',
      '/images/hero_surface_showroom_1790593563321.jpg',
      '/images/product_booklet_display_1790593595750.jpg',
    ],
    year: '2022',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote:
      'Royale Display transformed our flagship showroom from a confusing maze of heavy sheets into an effortless architectural gallery. Architects now stay twice as long, and our staff never struggle to flip 8x4 panels.',
    author: 'Rajesh Agrawal',
    designation: 'Showroom Director',
    company: 'Century Surface Experience Centre',
    location: 'Ahmedabad',
  },
  {
    id: '2',
    quote:
      'The engineering difference is obvious the moment you touch a Royale Display flap. Zero wobble, silent bearings, and a finish that complements premium laminates instead of cheapening them.',
    author: 'Ananya Singhania',
    designation: 'Principal Architect',
    company: 'Studio A+D Designs',
    location: 'Mumbai',
  },
  {
    id: '3',
    quote:
      'We have tested many display rack vendors over 15 years. Royale Display is the only company that genuinely understands surface materials, structural load balances, and showroom durability.',
    author: 'Vikramaditya Patel',
    designation: 'VP Retail Expansion',
    company: 'National Decorative Surfaces Network',
    location: 'Bengaluru',
  },
];

export const WHY_ROYALE_POINTS = [
  {
    number: '01',
    title: 'PRODUCT PRACTICALITY',
    description: 'Display systems designed for everyday showroom performance.',
    detail:
      'Engineered with smooth pivot kinematics, acoustic damping, and ergonomic leverage that makes flipping 30kg full sheets as effortless as turning a page.',
  },
  {
    number: '02',
    title: 'CUSTOM ENGINEERING',
    description:
      'Sizes, colours and configurations designed around your requirement.',
    detail:
      'From custom ceiling heights to brand-matched powder coatings, our in-house engineering team crafts tailor-made fixtures matching exact showroom blueprints.',
  },
  {
    number: '03',
    title: 'DESIGN EXCELLENCE',
    description: 'Functional engineering without compromising presentation.',
    detail:
      'Monolithic steel profiles, clean architectural sightlines, and concealed hardware ensure the surface product remains the hero, never the rack.',
  },
  {
    number: '04',
    title: 'BUILT TO LAST',
    description:
      'Reliable materials and precision manufacturing for long-term use.',
    detail:
      'Laser-cut structural steel, sealed needle bearings, and 7-tank anti-corrosion pre-treatment provide enduring durability through decades of high showroom traffic.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'DISCUSS',
    subtitle: 'Consultation & Spatial Audit',
    description:
      'Understand the collection, showroom floorplan, ceiling heights, and specific display requirements.',
  },
  {
    number: '02',
    title: 'DESIGN',
    subtitle: 'Engineering & 3D Layout',
    description:
      'Develop the ideal display configuration, spatial circulation paths, and capacity projections.',
  },
  {
    number: '03',
    title: 'CUSTOMIZE',
    subtitle: 'Finishes & Kinematics',
    description:
      'Refine dimensions, RAL powder coat shades, integrated LED lighting, and brand laser etching.',
  },
  {
    number: '04',
    title: 'MANUFACTURE',
    subtitle: 'Laser Cutting & Quality Audit',
    description:
      'Precision fabrication, robotic welding, 7-tank anti-corrosion treatment, and ISO 9001:2015 QC.',
  },
  {
    number: '05',
    title: 'DELIVER / INSTALL',
    subtitle: 'Pan-India Commissioning',
    description:
      'Direct factory dispatch, structural anchoring, and calibration by trained technicians ready for opening day.',
  },
];
