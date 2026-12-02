import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { disasterStock } from "@/lib/images";
import { pageMeta } from "@/lib/meta";
import { serviceJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";
import styles from "@/components/site.module.css";

const services = [
  {
    title: "Water removal and drying",
    body: "Standing water is removed and the structure is dried after a leak, overflow, or flood.",
    photo: disasterStock.floodedRoom,
  },
  {
    title: "Fire and smoke cleanup",
    body: "Smoke and fire residue are cleaned from the house after a fire.",
    photo: disasterStock.smokeKitchen,
  },
  {
    title: "Mold remediation",
    body: "Mold is remediated as part of the same in-house restoration work.",
    photo: disasterStock.moldInspection,
  },
  {
    title: "Storm damage",
    body: "Homes opened up or soaked by a storm are secured and put back in order.",
    photo: disasterStock.collapsedCeiling,
  },
  {
    title: "Board-up and tarping",
    body: "Openings are boarded and roofs are tarped so the weather stays out.",
    photo: disasterStock.fireDamagedRoof,
  },
  {
    title: "Contents cleaning",
    body: "Belongings that can be saved are cleaned, not only the structure around them.",
    photo: disasterStock.ceilingInspection,
  },
  {
    title: "Rebuilding and reconstruction",
    body: "The same team rebuilds the home after the emergency work is done.",
    photo: disasterStock.tileRebuild,
  },
];

const emergencyHours = {
  "@type": "OpeningHoursSpecification",
  name: "Emergency disaster recovery, 24 hours a day",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: "00:00",
  closes: "23:59",
};

export const metadata = pageMeta(
  "24/7 Fire & Water Damage Restoration | Woodfield Homes",
  "24/7 in-house disaster recovery from Woodfield Homes: water removal and drying, fire and smoke cleanup, mold remediation, storm damage, board-up and tarping, contents cleaning, and rebuilding. We work directly with insurance companies. Serving greater Louisville within about 100 miles of Sellersburg, Indiana.",
  "/disaster-recovery",
);

export default function DisasterPage() {
  return (
    <main id="main">
      <JsonLd
        data={serviceJsonLd(
          "Disaster recovery",
          "In-house emergency service, available 24/7: water removal and drying, fire and smoke cleanup, mold remediation, storm damage, board-up and tarping, contents cleaning, and rebuilding. Woodfield works directly with insurance companies and helps homeowners with claims. One team from the first call to the final rebuild.",
          "/disaster-recovery",
          { hoursAvailable: emergencyHours },
        )}
      />
      <PageHero
        eyebrow="Disaster recovery · 24/7"
        title="From the first call to the final rebuild."
        lede="Water, fire and smoke, mold, and storm damage are handled in-house. One Woodfield team stays on the job from the emergency through the reconstruction, and works directly with your insurance company on the claim."
        path="Disaster Recovery"
        photo={disasterStock.burnedBrickRoof}
      >
        <p className={styles.noteLight}>{site.serviceArea}</p>
      </PageHero>

      <section className={styles.cta} aria-labelledby="emergency-title">
        <div className={styles.wrap}>
          <p className={styles.eyebrowLight}>Emergencies</p>
          <h2 id="emergency-title">Available 24/7 for emergencies.</h2>
          <p className={styles.ledeLight}>
            Call{" "}
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            . Office hours are {site.officeHours}. {site.anytimeLine} This is not an arrival-time
            promise.
          </p>
          <div className={styles.actions}>
            <a className={styles.btnGold} href={`tel:${site.phoneTel}`}>
              Call {site.phoneDisplay}
            </a>
            <Link className={styles.btnGhost} href="/contact#quote">
              Request a claim callback
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="scope-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Offered from day one</p>
            <h2 id="scope-title">Seven services, all handled here.</h2>
            <p className={styles.lede}>
              In-house from first call to final rebuild. No partner company is handed the job.
              The photos are stock images of this kind of damage and work. They are not Woodfield
              projects.
            </p>
          </div>
          <ul className={styles.cardGrid}>
            {services.map((service) => (
              <li key={service.title}>
                <article className={styles.card}>
                  <figure>
                    <div className={styles.cardMedia}>
                      <Image
                        src={service.photo.src}
                        alt={service.photo.alt}
                        fill
                        sizes="(max-width: 720px) 100vw, (max-width: 960px) 50vw, 30vw"
                        className={styles.photo}
                      />
                    </div>
                    <figcaption className={styles.stockNote}>{service.photo.caption}</figcaption>
                  </figure>
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="insurance-title">
        <div className={`${styles.wrap} ${styles.two}`}>
          <div>
            <p className={styles.eyebrow}>Insurance-claim help</p>
            <h2 id="insurance-title">We work directly with the insurance company.</h2>
            <p className={styles.lede}>
              Woodfield works directly with insurance companies and helps homeowners with claims.
              The same in-house team that takes the emergency call carries the job through the
              rebuild.
            </p>
            <div className={styles.actions}>
              <a className={styles.btn} href={`tel:${site.phoneTel}`}>
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
          <figure className={styles.figure}>
            <div className={styles.frame}>
              <Image
                src={disasterStock.clipboard.src}
                alt={disasterStock.clipboard.alt}
                fill
                sizes="(max-width: 960px) 100vw, 46vw"
                className={styles.photo}
              />
            </div>
            <figcaption>{disasterStock.clipboard.caption}</figcaption>
          </figure>
        </div>
        <div className={`${styles.wrap} ${styles.follow}`}>
          <div>
            <p className={styles.eyebrow}>While you wait for us</p>
            <h2>A few things that keep a bad day from getting worse.</h2>
            <ul className={styles.waitList}>
              <li>If it is safe, stop the water at the source. Stay out of standing water and away from damaged electrical equipment.</li>
              <li>Keep people and pets out of the affected rooms.</li>
              <li>Photograph the damage before anything is thrown away.</li>
              <li>
                Call {site.phoneDisplay}. Emergency calls are answered 24/7. Keep notes on the
                insurance conversations you have already had.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="photos-title">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>Project photos</p>
          <h2 id="photos-title">No disaster-recovery photos are published yet.</h2>
          <p className={styles.lede}>
            <span className={styles.tbd}>[Disaster-recovery project photos TBD]</span>
          </p>
        </div>
      </section>
    </main>
  );
}
