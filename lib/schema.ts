import { site } from "@/lib/site";

const areaServed = [
  {
    "@type": "GeoCircle",
    name: "Greater Louisville, within about 100 miles of Sellersburg, Indiana",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 38.3812,
      longitude: -85.755,
      name: "Sellersburg, Indiana",
    },
    geoRadius: 160934,
  },
  { "@type": "AdministrativeArea", name: "Kentucky" },
  { "@type": "AdministrativeArea", name: "Indiana" },
];

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
    "@id": `${site.url}/#business`,
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phoneTel,
    image: `${site.url}/images/sage-craftsman-home.jpg`,
    slogan: site.tagline,
    foundingDate: site.foundingDate,
    founder: {
      "@type": "Person",
      name: site.owner,
      jobTitle: "Owner",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.street,
      addressLocality: site.city,
      addressRegion: site.region,
      postalCode: site.postalCode,
      addressCountry: site.country,
    },
    areaServed,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
      description: "Office hours, America/New_York",
    },
    sameAs: [site.facebook, site.houzz, site.bbb],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Woodfield Homes services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Home construction",
            description:
              "Pre-planned homes, custom plans designed with the client or built from the client’s own plans, and barndos. Built on the customer’s lot, on a lot Woodfield sells, or as a spec home, plus additions, finished basements, and remodeling.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Residential concrete",
            description:
              "Standalone residential concrete: driveways, patios, sidewalks, foundations, garage slabs, stamped and decorative concrete, repairs, and retaining walls. No home build required.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Disaster recovery",
            description:
              "In-house, 24/7 disaster recovery: water removal and drying, fire and smoke cleanup, mold remediation, storm damage, board-up and tarping, contents cleaning, and rebuilding. Woodfield works directly with insurance companies and helps homeowners with claims.",
          },
        },
      ],
    },
  };
}

export function serviceJsonLd(
  name: string,
  description: string,
  path: string,
  extra: Record<string, unknown> = {},
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    provider: { "@id": `${site.url}/#business` },
    areaServed,
    ...extra,
  };
}
