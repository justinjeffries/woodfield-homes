import Link from "next/link";
import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Testimonials } from "@/components/Testimonials";
import { constructionGallery, photos } from "@/lib/images";
import { pageMeta } from "@/lib/meta";
import { serviceJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";
import styles from "@/components/site.module.css";

export const metadata = pageMeta(
  "Pre-Planned and Custom Homes | Woodfield Homes",
  "Pre-planned homes, custom builds, and barndos from Woodfield Homes, plus additions, basements, and remodeling. Serving greater Louisville within about 100 miles of Sellersburg, Indiana.",
  "/home-construction",
);

const steps = [
  {
    title: "Meet with Ron and Donna",
    body: "Talk through the home, the lot, and the budget with the founders before anything is drawn for good.",
  },
  {
    title: "Choose a direction",
    body: "A pre-planned home, a custom design, a barndo, or a remodel, addition, or finished basement.",
  },
  {
    title: "Design with the cost in view",
    body: "Computer-aided design is used so the plan can move while the budget stays attached to the drawings.",
  },
  {
    title: "Build",
    body: "Woodfield manages the project so the schedule is not an excuse to drop the craftsmanship.",
  },
  {
    title: "Close, then stay for the warranty",
    body: "The founders stay through closing and the warranty period. The written warranty terms are still being confirmed.",
  },
];

export default function HomeConstructionPage() {
  return (
    <main id="main">
      <JsonLd
        data={serviceJsonLd(
          "Home construction",
          "Pre-planned homes, custom homes, barndos, additions, finished basements, and remodeling.",
          "/home-construction",
        )}
      />
      <PageHero
        eyebrow="Home construction"
        title="Pre-planned homes, then custom when you want it."
        lede="Woodfield leads with homes you can start from a plan, and builds custom work — including barndos — when the plan should be yours alone. Additions, finished basements, and remodeling stay under the same name."
        path="Home Construction"
        photo={photos.tanRanch}
      >
        <div className={styles.actions}>
          <Link className={styles.btnGold} href="/contact#quote">
            Request a plan book
          </Link>
          <Link className={styles.btnGhost} href="/contact#quote">
            Get a quote
          </Link>
        </div>
        <p className={styles.noteLight}>{site.serviceArea}</p>
      </PageHero>

      <section className={styles.section} aria-labelledby="planned-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Pre-planned homes</p>
            <h2 id="planned-title">A floor plan is a starting point, not a locked house.</h2>
            <p className={styles.lede}>
              You do not have to arrive with a finished set of drawings. Ask for the current plans
              and we will walk the options against your lot. Recent ranch completions the company
              has described include homes of about 1,100 square feet with 3 bedrooms and 2 baths.
            </p>
          </div>
          <p className={styles.tbdBlock}>
            [Plan names, square footage, beds, baths, elevations, and starting prices TBD. A 2026
            note described a floor-plan home and a price. What that price included is not confirmed,
            so it is not published here.]
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="custom-title">
        <div className={`${styles.wrap} ${styles.two}`}>
          <article>
            <p className={styles.eyebrow}>Custom and barndo</p>
            <h2 id="custom-title">Your plans, or a design we draw together.</h2>
            <p className={styles.lede}>
              Custom homes are shaped around the lot and the list you bring. Clients can build from
              plans they already have. Barndo builds are part of the work, including a custom barndo
              of about 5,000 square feet.
            </p>
            <p className={styles.note}>
              <span className={styles.tbd}>[How a barndo differs from a conventional custom home, in Woodfield’s own words, TBD.]</span>
            </p>
          </article>
          <article>
            <p className={styles.eyebrow}>Also in this shop</p>
            <h2>Additions, basements, and remodeling.</h2>
            <p className={styles.lede}>
              Finished basements, room additions, and remodeling have been part of Woodfield for
              years. A Crestwood remodel the company described included 3 bedrooms, 3.5 baths, about
              2,700 square feet, and a finished basement. An addition in Lexington, Indiana, added
              about 1,700 square feet, with 3 bedrooms and 2 bathrooms.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="process-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>How a home moves</p>
            <h2 id="process-title">From the first meeting to the warranty.</h2>
          </div>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className={styles.stepNum} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>
                    {step.body}
                    {index === 4 ? (
                      <>
                        {" "}
                        <span className={styles.tbd}>[Warranty terms TBD]</span>
                      </>
                    ) : null}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className={styles.note}>
            <span className={styles.tbd}>
              [The company has described a “Woodfield Way” in six steps. Those step names were not
              captured in full. Confirm before replacing this list.]
            </span>
          </p>
          <p className={styles.note}>
            What is included depends on the lot: site work, the driveway, septic or sewer, and
            appliances are not assumed.{" "}
            <span className={styles.tbd}>[Included items versus allowances TBD]</span>{" "}
            <span className={styles.tbd}>[Typical time from agreement to move-in TBD]</span>
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="gallery-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Project photos</p>
            <h2 id="gallery-title">Exteriors, kitchens, and the rooms in between.</h2>
          </div>
          <Gallery photos={constructionGallery} />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="notes-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Client notes</p>
            <h2 id="notes-title">From families who built with Ron.</h2>
          </div>
          <Testimonials />
          <div className={styles.actions}>
            <Link className={styles.btn} href="/contact#quote">
              Request a consult
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
