import Image from "next/image";
import styles from "./banner.module.css";

export default function Banner() {
  return (
    <section
      className={styles.banner}
      aria-label="University of Georgia Board Game Club"
    >
      <picture className={styles.headerArt}>
        <source media="(max-width: 600px)" srcSet="/bgc-header-mobile.png" />
        <Image
          src="/bgc-header.png"
          alt="Board Game Club at UGA"
          fill
          priority
          sizes="100vw"
        />
      </picture>
    </section>
  );
}