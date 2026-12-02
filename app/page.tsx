import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { disasterStock, homeGallery, photos } from "@/lib/images";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";
import styles from "@/components/site.module.css";

export const metadata = pageMeta(
  "Woodfield Homes | Custom & Pre-Planned Homes in Crestwood, KY",
  site.description,
  "/",
);

const serviceCards = [
  {
    num: "01",
    title: "Home construction",
    body: "Pre-planned floor plans, custom homes, and barndo builds, on your lot, on a lot we sell, or as a move-in-ready spec home. You work with the founders from the first meeting through closing.",
    href: "/home-construction",
    label: "Explore home construction",
  },
  {
    num: "02",
    title: "Residential concrete",
    body: "Driveways, patios, sidewalks, foundations, garage slabs, stamped and decorative concrete, repairs, and retaining walls. Concrete work on its own — no home build required.",
    href: "/residential-concrete",
    label: "Plan a pour",
  },
  {
    num: "03",
    title: "Disaster recovery",
    body: "Water removal and drying, fire and smoke cleanup, mold remediation, storm damage, board-up and tarping, contents cleaning, and rebuilding. In-house, 24/7, and we work directly with your insurance company.",
    href: "/disaster-recovery",
    label: "See disaster recovery",
    photo: disasterStock.burnedBrickRoof,
  },
];

export default function HomePage() {
  return (
    <main id="main">
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroMedia}>
          <Image
            src={photos.sage.src}
            alt={photos.sage.alt}
            fill
            priority
            sizes="100vw"
            className={styles.photo}
          />
        </div>
        <div className={styles.heroInner}>
          <p className={styles.eyebrowLight}>
            Crestwood, Kentucky <span className={styles.keep}>· Building since 1994</span>
          </p>
          <h1 id="hero-title">{site.tagline}</h1>
          <p className={styles.ledeLight}>
            Woodfield Homes, Inc. is the builder Ron and Donna Fonk started for families who want a
            pre-planned home, a custom build, or a barndo, with the founders on the job from the first
            meeting through the warranty. Residential concrete and fire-and-water restoration sit with
            that same company.
          </p>
          <div className={styles.actions}>
            <Link className={styles.btnGold} href="/home-construction">
              Explore home construction
            </Link>
            <Link className={styles.btnGhost} href="#quote">
              Get a quote
            </Link>
          </div>
          <p className={styles.phoneLine}>
            Call{" "}
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="services-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Services</p>
            <h2 id="services-title">Three ways we can help</h2>
          </div>
          <ul className={styles.cardGrid}>
            {serviceCards.map((card) => (
              <li key={card.href}>
                <article className={styles.card}>
                  {"photo" in card && card.photo ? (
                    <figure>
                      <div className={styles.cardMedia}>
                        <Image
                          src={card.photo.src}
                          alt={card.photo.alt}
                          fill
                          sizes="(max-width: 720px) 100vw, 33vw"
                          className={styles.photo}
                        />
                      </div>
                      <figcaption className={styles.stockNote}>{card.photo.caption}</figcaption>
                    </figure>
                  ) : null}
                  <p className={styles.cardNum}>{card.num}</p>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                  <Link href={card.href}>{card.label}</Link>
                </article>
              </li>
            ))}
          </ul>
          <p className={styles.note}>
            Office hours are {site.officeHours}. {site.anytimeLine}
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="plans-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Pre-planned homes</p>
            <h2 id="plans-title">Start with a plan. Make it yours.</h2>
            <p className={styles.lede}>
              Begin with a pre-planned home, then shape it to the lot and the way you live. Bring
              your own plans, or we&apos;ll design a custom plan with you. Barndos are part of that
              custom work.
            </p>
          </div>
          <div className={styles.planGrid}>
            <article className={styles.plan}>
              <p className={styles.kicker}>Ranch</p>
              <h3>One-story living</h3>
              <p>
                Covered entries and a straightforward plan. Recent completions the company has
                described include ranch homes of about 1,100 square feet, with 3 bedrooms and 2 baths.
              </p>
              <p className={styles.tbd}>[Plan names, beds, and baths by plan TBD]</p>
            </article>
            <article className={styles.plan}>
              <p className={styles.kicker}>Two-story</p>
              <h3>Room to spread out</h3>
              <p>
                Porch-front homes with gathering rooms below and bedrooms above. Elevations in the
                project photos run from brick colonials to stone and siding.
              </p>
            </article>
            <article className={styles.plan}>
              <p className={styles.kicker}>Barndo and custom</p>
              <h3>Built around your list</h3>
              <p>
                Bring your own plans, or we&apos;ll design a custom plan with you. Barndo work is
                part of that, including a custom barndo of about 5,000 square feet.
              </p>
            </article>
          </div>
          <p className={styles.note}>
            Published starting prices are not listed until the plan book is confirmed.{" "}
            <span className={styles.tbd}>[Starting prices TBD]</span>
          </p>
          <div className={styles.actions}>
            <Link className={styles.btn} href="/contact#quote">
              Request the plan book
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="why-title">
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <p className={styles.eyebrow}>Why Woodfield</p>
            <h2 id="why-title">You will know who is building your home.</h2>
            <p className={styles.lede}>
              The company grew from a plain aim: keep the client’s concerns at the top of the list,
              and do not trade craftsmanship for a faster schedule. Ron and Donna Fonk stay with a
              project from the first meeting through construction, closing, and the warranty period.
            </p>
            <ul className={styles.whyList}>
              <li>
                <strong>Founder-led</strong>
                <span>One call reaches the people responsible for the work.</span>
              </li>
              <li>
                <strong>Craft, managed</strong>
                <span>
                  Projects are run so quality is not the item that gets cut when the calendar
                  tightens.
                </span>
              </li>
              <li>
                <strong>Plan and budget together</strong>
                <span>CAD planning moves the design along while the budget stays in view.</span>
              </li>
              <li>
                <strong>From lot to warranty</strong>
                <span>
                  Help with lot and subdivision selection, plan design, construction, and follow-up.{" "}
                  <span className={styles.tbd}>[Warranty terms TBD]</span>
                </span>
              </li>
            </ul>
            <div className={styles.recognition}>
              <p>
                In 2015, Best of Oldham readers voted Woodfield Homes Best Remodeler and runner-up
                for Best Builder/Contractor. <span className={styles.tbd}>[Awards since 2015 TBD]</span>
              </p>
              <p>
                Woodfield has been a member of the Home Builders Association of Louisville and a
                charter member of its Oldham County Council.{" "}
                <span className={styles.tbd}>[Current membership status TBD]</span>
              </p>
            </div>
          </div>
          <figure className={styles.figure}>
            <div className={styles.frame}>
              <Image
                src={photos.brick.src}
                alt={photos.brick.alt}
                fill
                sizes="(max-width: 960px) 100vw, 42vw"
                className={styles.photo}
              />
            </div>
            <figcaption>{photos.brick.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="work-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Featured work</p>
            <h2 id="work-title">Homes and remodels from the portfolio</h2>
            <p className={styles.lede}>
              A selection of Woodfield project photos. Newer homes from 2025 and 2026 are not in
              this set yet. <span className={styles.tbd}>[Recent project photos TBD]</span>
            </p>
          </div>
          <Gallery photos={homeGallery} featured />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="area-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Where we build</p>
            <h2 id="area-title">Based in Crestwood. Working across greater Louisville.</h2>
            <p className={styles.lede}>
              {site.legalName} is at {site.street}, {site.city}, {site.region} {site.postalCode}.{" "}
              {site.serviceArea}
            </p>
          </div>
          <ul className={styles.areaList}>
            {site.exampleCommunities.map((place) => (
              <li key={place}>{place}</li>
            ))}
          </ul>
          <p className={styles.note}>
            These towns are examples inside that radius, not a complete list.
          </p>
        </div>
      </section>

      <section className={styles.sectionAlt} aria-labelledby="stories-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Client notes</p>
            <h2 id="stories-title">What clients have said</h2>
            <p className={styles.lede}>
              Summaries of testimonials the company published on its previous site, plus one Houzz
              review. They are waiting on permission to be featured again.
            </p>
          </div>
          <Testimonials />
        </div>
      </section>

      <section className={styles.cta} id="quote" aria-labelledby="quote-title">
        <div className={`${styles.wrap} ${styles.quoteGrid}`}>
          <div>
            <p className={styles.eyebrowLight}>Start a conversation</p>
            <h2 id="quote-title">Tell us what you are planning.</h2>
            <p className={styles.ledeLight}>
              A new home, a concrete project, or help after fire or water damage. Call{" "}
              <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> or send a note. Office hours are{" "}
              {site.officeHours}. {site.anytimeLine}
            </p>
          </div>
          <ContactForm id="home-quote" />
        </div>
      </section>
    </main>
  );
}
