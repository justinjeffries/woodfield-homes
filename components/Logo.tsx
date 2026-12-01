import styles from "./Logo.module.css";

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span className={`${styles.logo} ${tone === "dark" ? styles.dark : ""}`}>
      <svg className={styles.mark} viewBox="0 0 48 28" aria-hidden="true">
        <path fill="currentColor" d="M24 2.2 46 22h-7.2L24 9.4 9.2 22H2L24 2.2Z" />
      </svg>
      <span className={styles.words}>
        <span className={styles.word}>Woodfield</span>
        <span className={styles.homes}>Homes</span>
      </span>
    </span>
  );
}
