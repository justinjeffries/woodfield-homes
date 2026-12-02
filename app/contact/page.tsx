import { ContactForm } from "@/components/ContactForm";
import { pageMeta } from "@/lib/meta";
import { mapsEmbedUrl, mapsUrl, site } from "@/lib/site";
import styles from "@/components/site.module.css";

export const metadata = pageMeta(
  "Contact Woodfield Homes | Crestwood, KY",
  "Call Woodfield Homes at (502) 817-3915. 6452 W Highway 146, Crestwood, KY 40014. Serving greater Louisville within about 100 miles of Sellersburg, Indiana.",
  "/contact",
);

export default function ContactPage() {
  return (
    <main id="main">
      <section className={styles.section} aria-labelledby="contact-title">
        <div className={`${styles.wrap} ${styles.quoteGrid}`}>
          <div>
            <p className={styles.eyebrow}>Contact</p>
            <h1 id="contact-title">Talk with Woodfield directly.</h1>
            <p className={styles.lede}>
              A pre-planned home, a custom or barndo build, a concrete project, or help after a
              loss. {site.owner} is the owner. You will hear back from the company, not from a call center.
            </p>
            <address className={styles.address}>
              <strong>{site.legalName}</strong>
              <span>{site.street}</span>
              <span>
                {site.city}, {site.region} {site.postalCode}
              </span>
              <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            </address>
            <dl className={styles.metaList}>
              <div>
                <dt>Email</dt>
                <dd className={styles.tbd}>[Email TBD]</dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>
                  {site.officeHours}. {site.anytimeLine}
                </dd>
              </div>
              <div>
                <dt>License</dt>
                <dd className={styles.tbd}>[License number TBD]</dd>
              </div>
            </dl>
            <p className={styles.note}>{site.serviceArea}</p>
            <p className={styles.note}>
              Examples in that radius include {site.exampleCommunities.join(", ")}. That is not a
              complete list of towns.
            </p>
            <p className={styles.note}>
              <a href={mapsUrl()} rel="noopener noreferrer">
                Open this address in Google Maps
              </a>
            </p>
            <div className={styles.map}>
              <iframe
                title="Map showing Woodfield Homes at 6452 W Highway 146, Crestwood, Kentucky"
                src={mapsEmbedUrl()}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div>
            <h2>Request a quote</h2>
            <p className={styles.lede}>
              Tell us the service, how you prefer to be reached, and what you need. Office hours are{" "}
              {site.officeHours}. {site.anytimeLine}
            </p>
            <ContactForm id="quote" />
          </div>
        </div>
      </section>
    </main>
  );
}
