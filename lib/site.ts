export const site = {
  name: "Woodfield Homes",
  legalName: "Woodfield Homes, Inc.",
  tagline: "Crafted with Integrity. Built for Life.",
  description:
    "Founder-led builder in Crestwood, Kentucky, serving greater Louisville and communities within about 100 miles of Sellersburg, Indiana. Homes, barndos, concrete, and fire and water restoration since 1994.",
  serviceArea:
    "Serving greater Louisville and communities within about 100 miles of Sellersburg, Indiana, across Kentucky and Southern Indiana.",
  phoneDisplay: "(502) 817-3915",
  phoneTel: "+15028173915",
  officeHours: "Monday–Friday, 8:00 AM–5:00 PM Eastern",
  anytimeLine: "Call anytime, 24/7, for disaster recovery, job quotes, and active projects.",
  street: "6452 W Highway 146",
  city: "Crestwood",
  region: "KY",
  postalCode: "40014",
  country: "US",
  facebook: "https://www.facebook.com/woodfieldhomesky/",
  houzz:
    "https://www.houzz.com/professionals/design-build-firms/woodfield-homes-pfvwus-pf~26078347",
  bbb: "https://www.bbb.org/us/ky/crestwood/profile/home-builders/woodfield-homes-inc-0402-10002068",
  foundingDate: "1994-01-01",
  founders: ["Ron Fonk", "Donna Fonk"] as const,
  exampleCommunities: [
    "Louisville",
    "Sellersburg",
    "Jeffersonville",
    "New Albany",
    "Crestwood",
    "La Grange",
    "Shelbyville",
    "Elizabethtown",
    "Bardstown",
    "Frankfort",
    "Lexington",
    "Madison, IN",
    "Columbus, IN",
  ] as const,
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://woodfieldhomes.com").replace(
    /\/$/,
    "",
  ),
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/home-construction", label: "Home Construction" },
  { href: "/residential-concrete", label: "Residential Concrete" },
  { href: "/disaster-recovery", label: "Disaster Recovery" },
  { href: "/contact", label: "Contact" },
] as const;

export const services = [
  "Home Construction",
  "Concrete",
  "Disaster Recovery",
  "Other",
] as const;

export const contactMethods = ["Phone", "Email"] as const;

export type ServiceOption = (typeof services)[number];
export type ContactMethod = (typeof contactMethods)[number];

export function mapsUrl() {
  const query = encodeURIComponent(
    `${site.legalName}, ${site.street}, ${site.city}, ${site.region} ${site.postalCode}`,
  );
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function mapsEmbedUrl() {
  const query = encodeURIComponent(
    `${site.street}, ${site.city}, ${site.region} ${site.postalCode}`,
  );
  return `https://www.google.com/maps?q=${query}&z=15&output=embed`;
}
