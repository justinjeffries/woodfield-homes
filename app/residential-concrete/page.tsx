import Link from "next/link";
import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { concreteGallery, photos } from "@/lib/images";
import { pageMeta } from "@/lib/meta";
import { serviceJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";
import styles from "@/components/site.module.css";

const concreteServices = [
  {
    title: "Driveways",
    body: "Approaches and drives for a house, including replacement of a drive that has failed.",
  },
  {
    title: "Patios",
    body: "Outdoor slabs for seating, a grill, or a walk-out from the house.",
  },
  {
    title: "Sidewalks",
    body: "Walks from the drive to the door, and the paths around a home.",
  },
  {
    title: "Foundations",
    body: "Concrete foundations for a new home, an addition, or a similar structure.",
  },
  {
    title: "Garage slabs",
    body: "Slabs for garages and other residential outbuildings.",
  },
  {
    title: "Stamped and decorative",
    body: "Stamped and decorative concrete when a plain finish is not what you want.",
  },
  {
    title: "Concrete repairs",
    body: "Repair of existing residential concrete, not only a full replacement.",
  },
  {
    title: "Retaining walls",
    body: "Concrete retaining walls as part of the same residential concrete work.",
  },
];

export const metadata = pageMeta(
  "Residential Concrete | Woodfield Homes",
  "Concrete work on its own — no home build required. Driveways, patios, sidewalks, foundations, garage slabs, stamped concrete, repairs, and retaining walls. Serving greater Louisville within about 100 miles of Sellersburg, Indiana.",
  "/residential-concrete",
);

export default function ConcretePage() {
  return (
    <main id="main">
      <JsonLd
        data={serviceJsonLd(
          "Residential concrete",
          "Standalone residential concrete with no home build required: driveways, patios, sidewalks, foundations, garage slabs, stamped and decorative concrete, repairs, and retaining walls.",
          "/residential-concrete",
        )}
      />
      <PageHero
        eyebrow="Residential concrete"
        title="Concrete work on its own — no home build required."
        lede="Hire Woodfield for concrete alone. The menu is driveways, patios, sidewalks, foundations, garage slabs, stamped and decorative concrete, concrete repairs, and retaining walls. The same work can also be part of a home we are building."
        path="Residential Concrete"
        photo={photos.whiteRanch}
      >
        <div className={styles.actions}>
          <Link className={styles.btnGold} href="/contact#quote">
            Get on the schedule
          </Link>
          <a className={styles.btnGhost} href={`tel:${site.phoneTel}`}>
            Call {site.phoneDisplay}
          </a>
        </div>
        <p className={styles.noteLight}>{site.serviceArea}</p>
      </PageHero>

      <section className={styles.section} aria-labelledby="menu-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>What we pour</p>
            <h2 id="menu-title">Concrete work on its own — no home build required.</h2>
            <p className={styles.lede}>
              All eight of these are work Woodfield takes on. A home under construction is not
              required.
            </p>
          </div>
          <ul className={styles.cardGrid}>
            {concreteServices.map((item) => (
              <li key={item.title}>
                <article className={styles.card}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              </li>
            ))}
          </ul>
          <div className={styles.actions}>
            <Link className={styles.btn} href="/contact#quote">
              Request a concrete quote
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="concrete-photos">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>On the ground</p>
            <h2 id="concrete-photos">Drives, slabs, and walks from Woodfield projects.</h2>
            <p className={styles.lede}>
              These photos show concrete on Woodfield home projects. They are not a full album of
              every service above. <span className={styles.tbd}>[Dedicated concrete project photos TBD]</span>
            </p>
          </div>
          <Gallery photos={concreteGallery} />
        </div>
      </section>
    </main>
  );
}
