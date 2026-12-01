import Image from "next/image";
import type { Photo } from "@/lib/images";
import styles from "./site.module.css";

export function Gallery({ photos, featured = false }: { photos: Photo[]; featured?: boolean }) {
  return (
    <ul className={styles.gallery}>
      {photos.map((photo, index) => (
        <li key={photo.src} className={featured && index === 0 ? styles.feature : undefined}>
          <figure className={styles.figure}>
            <div className={styles.frame}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={
                  featured && index === 0
                    ? "(max-width: 960px) 100vw, 50vw"
                    : "(max-width: 720px) 100vw, (max-width: 960px) 50vw, 28vw"
                }
                className={styles.photo}
              />
            </div>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
