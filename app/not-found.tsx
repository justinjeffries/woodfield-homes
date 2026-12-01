import Link from "next/link";
import styles from "@/components/site.module.css";

export default function NotFound() {
  return (
    <main id="main" className={styles.section}>
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>404</p>
        <h1>That page is not on this site.</h1>
        <p className={styles.lede}>The address may have changed. The pages we do have are below.</p>
        <div className={styles.actions}>
          <Link className={styles.btn} href="/">
            Back to home
          </Link>
          <Link className={styles.btnDarkGhost} href="/contact">
            Contact Woodfield
          </Link>
        </div>
      </div>
    </main>
  );
}
