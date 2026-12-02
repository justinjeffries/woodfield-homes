export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/**
 * Project photographs judged sharp enough to publish.
 * Left out: watermarked slider banners, low-resolution before/after strips,
 * the stock Houzz banner, unconfirmed membership and veteran badges, raster
 * logos, the holiday gingerbread photo, an obstructed lawn shot, in-progress
 * and collage frames, and a photo of a closing-day screen.
 */
export const photos = {
  sage: {
    src: "/images/sage-craftsman-home.jpg",
    width: 2500,
    height: 1612,
    alt: "Sage green craftsman home with stacked-stone gables, a standing-seam porch roof, and a dark front door",
    caption: "Craftsman home with stone gables and a covered entry",
  },
  brick: {
    src: "/images/two-story-brick-porch.jpg",
    width: 1400,
    height: 1050,
    alt: "Two-story red brick home with a covered front porch, white railings, and dark green shutters",
    caption: "Two-story brick home with a full front porch",
  },
  tanRanch: {
    src: "/images/tan-ranch-stone-entry.jpg",
    width: 1152,
    height: 1598,
    alt: "Cream board-and-batten ranch with a stone wainscot, wood shutters, and a covered entry",
    caption: "Ranch home with a stone base and covered entry",
  },
  whiteRanch: {
    src: "/images/white-ranch-concrete-driveway.jpg",
    width: 960,
    height: 720,
    alt: "White ranch home with brown shutters and a wide concrete driveway curving in from the road",
    caption: "Concrete driveway at a completed ranch home",
  },
  grayRanch: {
    src: "/images/gray-ranch-front-porch.jpg",
    width: 960,
    height: 606,
    alt: "Gray ranch home with a gabled covered porch, white railings, and a concrete walk and steps",
    caption: "Covered porch with a concrete walk and steps",
  },
  darkRanch: {
    src: "/images/dark-ranch-new-build.jpg",
    width: 2048,
    height: 1536,
    alt: "New dark brown ranch with a stone wainscot, timber porch posts, and a fresh concrete sidewalk",
    caption: "New ranch nearing completion, with a new sidewalk",
  },
  porch: {
    src: "/images/dark-ranch-concrete-porch.jpg",
    width: 2048,
    height: 1536,
    alt: "Covered porch of a new ranch with timber posts, a concrete slab, and a curved concrete walk",
    caption: "Concrete porch slab and walk on a new build",
  },
  garage: {
    src: "/images/garage-addition-exterior.jpg",
    width: 1080,
    height: 1440,
    alt: "Finished garage addition with blush board-and-batten siding, burgundy trim, and a fieldstone base",
    caption: "Garage addition with a stone base",
  },
  kitchen: {
    src: "/images/kitchen-white-peninsula.jpg",
    width: 2048,
    height: 1536,
    alt: "Remodeled kitchen with white shaker cabinets, a granite peninsula, subway tile, and hardwood floors",
    caption: "Kitchen remodel with a granite peninsula",
  },
  fireplace: {
    src: "/images/stacked-stone-fireplace.jpg",
    width: 1536,
    height: 2048,
    alt: "Floor-to-ceiling stacked-stone fireplace with a thick wood mantel and a tile hearth",
    caption: "Stacked-stone fireplace remodel",
  },
  dining: {
    src: "/images/dining-room-hardwood.jpg",
    width: 2448,
    height: 3264,
    alt: "Formal dining room with hardwood floors, white wainscoting, a wood table, and a chandelier",
    caption: "Dining room with wainscoting and hardwood floors",
  },
  coffee: {
    src: "/images/built-in-coffee-bar.jpg",
    width: 1536,
    height: 2048,
    alt: "Built-in coffee bar with blue-gray cabinets, black hardware, and a dark stone countertop",
    caption: "Built-in coffee bar",
  },
  shower: {
    src: "/images/glass-shower-remodel.jpg",
    width: 720,
    height: 960,
    alt: "Remodeled bathroom with a frameless glass shower and marble-look tile",
    caption: "Bathroom remodel with a glass shower",
  },
} satisfies Record<string, Photo>;

export const homeGallery: Photo[] = [
  photos.sage,
  photos.brick,
  photos.tanRanch,
  photos.kitchen,
  photos.fireplace,
  photos.whiteRanch,
  photos.dining,
  photos.darkRanch,
];

export const constructionGallery: Photo[] = [
  photos.sage,
  photos.brick,
  photos.tanRanch,
  photos.grayRanch,
  photos.darkRanch,
  photos.garage,
  photos.kitchen,
  photos.fireplace,
  photos.dining,
  photos.coffee,
  photos.shower,
];

export const concreteGallery: Photo[] = [photos.whiteRanch, photos.porch, photos.grayRanch, photos.darkRanch];

/** Stock illustrations. Captions must not describe these as Woodfield jobs. */
const stockCaption = "Stock photo — not a Woodfield project";

export const disasterStock = {
  fireDamagedRoof: {
    src: "/images/disaster/fire-damaged-roof-exterior.jpg",
    width: 1200,
    height: 800,
    alt: "Stock photo of a house exterior with a fire-damaged roof and charred framing",
    caption: stockCaption,
  },
  ceilingInspection: {
    src: "/images/disaster/technician-inspecting-ceiling.jpg",
    width: 1200,
    height: 800,
    alt: "Stock photo of a technician inspecting a water-damaged ceiling with a tablet",
    caption: stockCaption,
  },
  burnedBrickRoof: {
    src: "/images/disaster/burned-roof-brick-house.jpg",
    width: 1200,
    height: 800,
    alt: "Stock photo of a brick house with a burned-out roof open to the sky",
    caption: stockCaption,
  },
  smokeKitchen: {
    src: "/images/disaster/smoke-damaged-kitchen.jpg",
    width: 1200,
    height: 800,
    alt: "Stock photo of a kitchen damaged by fire and smoke",
    caption: stockCaption,
  },
  floodedRoom: {
    src: "/images/disaster/flooded-room-hardwood.jpg",
    width: 1200,
    height: 800,
    alt: "Stock photo of a flooded room with a buckled hardwood floor",
    caption: stockCaption,
  },
  wallLeak: {
    src: "/images/disaster/water-leak-opened-wall.jpg",
    width: 1200,
    height: 800,
    alt: "Stock photo of a water leak behind opened drywall, with a bucket and a sponge",
    caption: stockCaption,
  },
  collapsedCeiling: {
    src: "/images/disaster/collapsed-ceiling-debris.jpg",
    width: 1200,
    height: 800,
    alt: "Stock photo of a living room with a collapsed ceiling and debris after water or storm damage",
    caption: stockCaption,
  },
  moldCeiling: {
    src: "/images/disaster/mold-on-ceiling.jpg",
    width: 1200,
    height: 800,
    alt: "Stock photo of mold growing in the corner of a ceiling",
    caption: stockCaption,
  },
  moldInspection: {
    src: "/images/disaster/mold-inspection-protective-suit.jpg",
    width: 1200,
    height: 800,
    alt: "Stock photo of a worker in a protective suit inspecting mold-stained walls",
    caption: stockCaption,
  },
  clipboard: {
    src: "/images/disaster/contractor-clipboard-paperwork.jpg",
    width: 1200,
    height: 800,
    alt: "Stock photo of a contractor with a clipboard reviewing paperwork",
    caption: stockCaption,
  },
  pipeRepair: {
    src: "/images/disaster/pipe-repair-opened-wall.jpg",
    width: 1200,
    height: 800,
    alt: "Stock photo of a technician repairing a pipe behind opened drywall",
    caption: stockCaption,
  },
  tileRebuild: {
    src: "/images/disaster/tile-installation-rebuild.jpg",
    width: 1200,
    height: 800,
    alt: "Stock photo of a worker installing wall tile during a rebuild",
    caption: stockCaption,
  },
} satisfies Record<string, Photo>;
