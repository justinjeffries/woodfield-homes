import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Photo } from "@/lib/images";
import styles from "./site.module.css";

export function PageHero({
  eyebrow,
  title,
  lede,
  path,
  photo,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  path: string;
  photo?: Photo;
  children?: ReactNode;
}) {
  return (
    <header className={photo ? styles.pageHero : styles.pageHeroPlain}>
      <div className={`${styles.wrap} ${styles.pageHeroGrid}`}>
        <div>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">{path}</li>
            </ol>
          </nav>
          <p className={styles.eyebrowLight}>{eyebrow}</p>
          <h1>{title}</h1>
          <p className={styles.ledeLight}>{lede}</p>
          {children}
        </div>
        {photo ? (
          <figure className={styles.figure}>
            <div className={styles.frame}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority
                sizes="(max-width: 960px) 100vw, 46vw"
                className={styles.photo}
              />
            </div>
            {photo.caption ? <figcaption>{photo.caption}</figcaption> : null}
          </figure>
        ) : null}
      </div>
    </header>
  );
}
