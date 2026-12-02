import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/meta";
import { serviceJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";
import styles from "@/components/site.module.css";

export const metadata = pageMeta(
  "Fire & Water Damage Restoration | Woodfield Homes",
  "Fire, smoke, water, mold, and storm restoration from Woodfield Homes, including cleanup, reconstruction, and insurance-claim help. Serving greater Louisville within about 100 miles of Sellersburg, Indiana.",
  "/disaster-recovery",
);

const groups = [
  {
    title: "Water",
    body: "Standing-water removal, structural drying, cleanup after overflows and floods, contents handling, and the repairs that follow.",
  },
  {
    title: "Fire and smoke",
    body: "Board-up and roof tarping, drying after firefighting, removal of damaged material, smoke and soot cleaning, odor treatment, and contents handling.",
  },
  {
    title: "Mold",
    body: "Inspection, containment, air filtration, removal of materials that cannot stay, cleaning, and the restoration that comes after.",
  },
  {
    title: "Storm",
    body: "Board-up, tarping, debris removal, and water mitigation after weather has opened the house.",
  },
  {
    title: "Cleanup",
    body: "Cleaning of the structure and the contents that can be saved after fire, water, or smoke, including odor removal.",
  },
  {
    title: "Reconstruction",
    body: "Rebuilding toward pre-loss condition with the same construction practice that has built and remodeled Woodfield homes since 1994.",
  },
];

const steps = [
  {
    title: "Assess",
    body: "Walk the house, photograph what happened, and agree on what has to be secured before anything is rebuilt.",
  },
  {
    title: "Secure",
    body: "Board-up, tarping, and stopping further water where that work is part of the job.",
  },
  {
    title: "Clean",
    body: "Remove what cannot be saved, dry what can, and clean the surfaces and contents that should stay.",
  },
  {
    title: "Restore",
    body: "Repair and rebuild toward the home you had, with Woodfield’s construction team carrying the work through.",
  },
];

export default function DisasterPage() {
  return (
    <main id="main">
      <JsonLd
        data={serviceJsonLd(
          "Fire and water damage restoration",
          "A new Woodfield Homes service for residential fire, smoke, water, mold, and storm damage, including cleanup, reconstruction, and insurance-claim help.",
          "/disaster-recovery",
        )}
      />
      <PageHero
        eyebrow="New service · Disaster recovery"
        title="Fire and water damage, then the rebuild."
        lede="When a house takes on water, smoke, or storm damage, Woodfield can help you stabilize it and rebuild it. This offering is new. It does not come with a long public track record, a certification we have not published, or a round-the-clock promise."
        path="Disaster Recovery"
      >
        <div className={styles.actions}>
          <a className={styles.btnGold} href={`tel:${site.phoneTel}`}>
            Call {site.phoneDisplay}
          </a>
          <Link className={styles.btnGhost} href="/contact#quote">
            Request a consult
          </Link>
        </div>
        <p className={styles.noteLight}>
          {site.serviceArea} <span className={styles.tbdLight}>[Response hours TBD]</span> This page
          does not promise 24/7 service or an arrival window.
        </p>
      </PageHero>

      <section className={styles.section} aria-labelledby="scope-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Residential scope</p>
            <h2 id="scope-title">The work this service is being built to cover.</h2>
            <p className={styles.lede}>
              Fire and water lead. Mold, storm damage, cleanup, reconstruction, and insurance-claim
              help sit with them. The list below is the intended residential scope, written as a
              service, not as jobs already photographed.
            </p>
          </div>
          <ul className={styles.cardGrid}>
            {groups.map((group) => (
              <li key={group.title}>
                <article className={styles.card}>
                  <h3>{group.title}</h3>
                  <p>{group.body}</p>
                </article>
              </li>
            ))}
          </ul>
          <p className={styles.tbdBlock}>
            [Which lines are in-house and which use a partner TBD. Specialty cleaning — air ducts,
            biohazard, trauma, and vandalism — is not offered on this page until it is confirmed.]
            [Equipment list TBD]
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="wait-title">
        <div className={`${styles.wrap} ${styles.two}`}>
          <div>
            <p className={styles.eyebrow}>While you wait</p>
            <h2 id="wait-title">A few things that keep a bad day from getting worse.</h2>
            <ul className={styles.waitList}>
              <li>If it is safe, stop the water at the source. Stay out of standing water and away from damaged electrical equipment.</li>
              <li>Keep people and pets out of the affected rooms.</li>
              <li>Photograph the damage before anything is thrown away.</li>
              <li>Start the insurance claim, and keep notes on who you speak with.</li>
              <li>Call Woodfield for a consult. We will not quote an arrival time until hours are confirmed.</li>
            </ul>
          </div>
          <div>
            <p className={styles.eyebrow}>Insurance</p>
            <h2>Help with the paperwork, not a promise about the carrier.</h2>
            <p className={styles.lede}>
              We can document the damage, prepare a scope and invoices, and help you organize what
              the carrier asks for. Self-pay is also a conversation when insurance is not the path.
            </p>
            <p className={styles.note}>
              <span className={styles.tbd}>
                [What Woodfield will not do on a claim, and whether the company is on any insurer
                panel, TBD. Financing is not offered here.]
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="recover-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Order of work</p>
            <h2 id="recover-title">Assess, secure, clean, restore.</h2>
            <p className={styles.lede}>
              This is the order a residential loss usually has to follow. It is not a guarantee of
              speed, and it is not a claim that every step is already staffed overnight.
            </p>
          </div>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className={styles.stepNum} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="open-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Still being confirmed</p>
            <h2 id="open-title">What this page will not invent.</h2>
          </div>
          <ul className={styles.serviceList}>
            <li>
              <h3>Certifications</h3>
              <p className={styles.tbd}>[IICRC or other restoration credentials TBD]</p>
            </li>
            <li>
              <h3>Insurance and bonding for this work</h3>
              <p className={styles.tbd}>[Restoration insurance and bonding TBD]</p>
            </li>
            <li>
              <h3>Hours</h3>
              <p className={styles.tbd}>[Hours, including nights and weekends, TBD]</p>
              <p>Emergency calls use the same area as the rest of the company: {site.serviceArea}</p>
            </li>
            <li>
              <h3>Project photos</h3>
              <p className={styles.tbd}>[Disaster-recovery project photos TBD — none are published, because this is a new service.]</p>
            </li>
          </ul>
          <div className={styles.actions}>
            <Link className={styles.btn} href="/contact#quote">
              Request a claim callback
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
