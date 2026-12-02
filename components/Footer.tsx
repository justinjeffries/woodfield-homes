import Link from "next/link";
import { Logo } from "@/components/Logo";
import { nav, site } from "@/lib/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div>
          <Link href="/" className={styles.brand} aria-label="Woodfield Homes, home">
            <Logo />
          </Link>
          <p className={styles.tagline}>{site.tagline}</p>
          <p className={styles.muted}>Building since 1994. Founded by Ron and Donna Fonk.</p>
          <p className={styles.muted}>{site.serviceArea}</p>
        </div>
        <div>
          <h2>Visit</h2>
          <address className={styles.address}>
            <strong>{site.legalName}</strong>
            <span>{site.street}</span>
            <span>
              {site.city}, {site.region} {site.postalCode}
            </span>
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
          </address>
          <p className={styles.muted}>[Email TBD]</p>
          <p className={styles.muted}>{site.officeHours}.</p>
          <p className={styles.muted}>{site.anytimeLine}</p>
          <p className={styles.muted}>[License number TBD]</p>
        </div>
        <div>
          <h2>Explore</h2>
          <ul className={styles.navList}>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <a href={site.facebook} rel="noopener noreferrer">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className={styles.base}>
        <p>
          © {new Date().getFullYear()} {site.legalName}
        </p>
        <ul className={styles.fine}>
          <li>
            <a href={site.facebook} rel="noopener noreferrer">
              Facebook
            </a>
          </li>
          <li>
            <a href={site.houzz} rel="noopener noreferrer">
              Houzz profile
            </a>
          </li>
          <li>
            <a href={site.bbb} rel="noopener noreferrer">
              BBB profile
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
