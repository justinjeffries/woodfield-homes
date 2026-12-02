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
  "Pre-planned and custom homes from Woodfield Homes, on your lot, a Woodfield lot, or as a spec home. Serving greater Louisville within about 100 miles of Sellersburg, Indiana.",
  "/home-construction",
);

const steps = [
  {
    title: "Talk through the project",
    body: "Start with the home, the lot, and the budget before anything is drawn for good. Bryant Layman is the owner.",
  },
  {
    title: "Choose a direction",
    body: "A pre-planned home, a custom design, a barndo, or a remodel — on your lot, on a lot Woodfield sells, or in a spec home already underway.",
  },
  {
    title: "Design with the cost in view",
    body: "Bring your own plans, or Woodfield will design a custom plan with you. Computer-aided design keeps those drawings tied to the budget.",
  },
  {
    title: "Build",
    body: "Woodfield manages the project so the schedule is not an excuse to drop the craftsmanship.",
  },
  {
    title: "Close, then stay for the warranty",
    body: "Woodfield stays through closing and the warranty period. The written warranty terms are still being confirmed.",
  },
];

export default function HomeConstructionPage() {
  return (
    <main id="main">
      <JsonLd
        data={serviceJsonLd(
          "Home construction",
          "Pre-planned homes first, plus custom plans Woodfield designs or plans the client brings. Homes are built on the customer’s lot, on a lot Woodfield sells, or as a spec home, with additions, finished basements, and remodeling.",
          "/home-construction",
        )}
      />
      <PageHero
        eyebrow="Home construction"
        title="Pre-planned homes, then custom when you want it."
        lede="Woodfield leads with pre-planned homes. Bring your own plans, or we'll design a custom plan with you, including a barndo. Additions, finished basements, and remodeling stay under the same name."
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
              Ask for the current plans and we will walk the options against your lot or a lot
              Woodfield is selling. Recent ranch completions the company
              has described include homes of about 1,100 square feet with 3 bedrooms and 2 baths.
              Bring your own plans, or we&apos;ll design a custom plan with you, when a pre-planned
              home is not the right start.
            </p>
          </div>
          <p className={styles.tbdBlock}>
            [Plan names, square footage, beds, baths, elevations, and starting prices TBD. A 2026
            note described a floor-plan home and a price. What that price included is not confirmed,
            so it is not published here.]
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="ways-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Land and timing</p>
            <h2 id="ways-title">Three ways to build with Woodfield</h2>
            <p className={styles.lede}>
              Woodfield builds on the customer’s own lot, sells lots, and builds spec homes. The
              practice is a mix of all three. Any of them can use a pre-planned home, plans you
              bring, or a custom plan we design with you.
            </p>
          </div>
          <ul className={styles.cardGrid}>
            <li>
              <article className={styles.card}>
                <p className={styles.cardNum}>01</p>
                <h3>Build on your lot</h3>
                <p>
                  You already have the land. Woodfield builds a pre-planned home, from plans you bring,
                  or from a custom plan we design with you, including a barndo.
                </p>
              </article>
            </li>
            <li>
              <article className={styles.card}>
                <p className={styles.cardNum}>02</p>
                <h3>Buy one of our lots</h3>
                <p>
                  Woodfield sells lots as well as homes. Which lots are open changes, so this page
                  does not list them.
                </p>
              </article>
            </li>
            <li>
              <article className={styles.card}>
                <p className={styles.cardNum}>03</p>
                <h3>Move-in-ready spec homes</h3>
                <p>
                  Some houses are started before a buyer is chosen. Ask which spec homes are
                  underway or ready to walk.
                </p>
              </article>
            </li>
          </ul>
          <div className={styles.actions}>
            <Link className={styles.btn} href="/contact#quote">
              Ask about available lots and homes
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="custom-title">
        <div className={`${styles.wrap} ${styles.two}`}>
          <article>
            <p className={styles.eyebrow}>Your plans or ours</p>
            <h2 id="custom-title">Bring your own plans, or we&apos;ll design a custom plan with you.</h2>
            <p className={styles.lede}>
              Both are part of the work. Woodfield builds from drawings you already have, and
              designs a custom plan with you when you want one drawn. Barndo builds are included,
              among them a custom barndo of about 5,000 square feet.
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

      <section className={styles.sectionAlt} aria-labelledby="process-title">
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

      <section className={styles.section} aria-labelledby="gallery-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Project photos</p>
            <h2 id="gallery-title">Exteriors, kitchens, and the rooms in between.</h2>
          </div>
          <Gallery photos={constructionGallery} />
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="notes-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Client notes</p>
            <h2 id="notes-title">From families who have built with Woodfield.</h2>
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
