import Link from "next/link";
import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { concreteGallery, photos } from "@/lib/images";
import { pageMeta } from "@/lib/meta";
import { serviceJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";
import styles from "@/components/site.module.css";

export const metadata = pageMeta(
  "Driveways, Patios & Sidewalks | Woodfield Homes",
  "Driveways, patios, sidewalks, and flatwork from Woodfield Homes. Serving greater Louisville and communities within about 100 miles of Sellersburg, Indiana.",
  "/residential-concrete",
);

export default function ConcretePage() {
  return (
    <main id="main">
      <JsonLd
        data={serviceJsonLd(
          "Residential concrete",
          "Driveways, patios, sidewalks, and other residential flatwork.",
          "/residential-concrete",
        )}
      />
      <PageHero
        eyebrow="Residential concrete"
        title="Driveways, patios, sidewalks, and flatwork."
        lede="Woodfield pours residential concrete for homeowners — patios, driveways, sidewalks, and other flatwork. It can stand on its own, or it can be part of a home we are building."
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
        <div className={`${styles.wrap} ${styles.two}`}>
          <div>
            <p className={styles.eyebrow}>What we pour</p>
            <h2 id="menu-title">Flatwork for the house you live in.</h2>
            <p className={styles.lede}>
              The published scope is residential: the surfaces you walk and drive on around a home.
              Ask about a job that sits next to a build, or about a pour by itself.
            </p>
          </div>
          <ul className={styles.serviceList}>
            <li>
              <h3>Driveways</h3>
              <p>Approaches and drives for a house, including the concrete drives in the project photos.</p>
            </li>
            <li>
              <h3>Patios</h3>
              <p>Outdoor slabs for seating, a grill, or a walk-out from the house.</p>
            </li>
            <li>
              <h3>Sidewalks</h3>
              <p>Walks from the drive to the porch, and the paths around a new home.</p>
            </li>
            <li>
              <h3>Other flatwork</h3>
              <p>Other residential flat work in the same family. If it is not a fit, we will say so.</p>
            </li>
          </ul>
        </div>
        <div className={styles.wrap}>
          <p className={styles.tbdBlock}>
            [Foundations, garage slabs, stamped or decorative concrete, and repairs are not confirmed
            as a published menu. Lead time, season, materials, finish options, and warranty TBD.]
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="pour-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>How a pour goes</p>
            <h2 id="pour-title">A site visit before a date on the calendar.</h2>
            <p className={styles.lede}>
              A typical flatwork job starts with a look at the grade, the access, and what the slab
              has to do. Layout, base preparation, forming, placing, finishing, and curing follow
              from that visit.
            </p>
          </div>
          <p className={styles.tbdBlock}>
            [Woodfield’s own sequence, mix, joint plan, and cold-weather rules are TBD. This page
            does not quote a lead time.]
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="concrete-photos">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>On the ground</p>
            <h2 id="concrete-photos">Flatwork on Woodfield home projects.</h2>
            <p className={styles.lede}>
              These are drives, porch slabs, and walks from home projects, not a standalone concrete
              album. <span className={styles.tbd}>[Dedicated concrete project photos TBD]</span>
            </p>
          </div>
          <Gallery photos={concreteGallery} />
          <div className={styles.actions}>
            <Link className={styles.btn} href="/contact#quote">
              Request a concrete quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
