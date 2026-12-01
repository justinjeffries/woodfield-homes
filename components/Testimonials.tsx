import { testimonials } from "@/lib/testimonials";
import styles from "./site.module.css";

export function Testimonials() {
  return (
    <div>
      <ul className={styles.quotes}>
        {testimonials.map((item) => (
          <li key={item.name}>
            <figure className={styles.quote}>
              <p>{item.summary}</p>
              <footer>
                <strong>{item.name}</strong>
                {item.source}
              </footer>
            </figure>
          </li>
        ))}
      </ul>
      <p className={styles.note}>
        Pending permission. These are summaries of notes Woodfield published before, not new
        reviews collected for this site.
      </p>
    </div>
  );
}
