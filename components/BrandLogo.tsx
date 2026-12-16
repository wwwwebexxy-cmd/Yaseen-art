import Image from "next/image";
import styles from "./BrandLogo.module.css";

export default function BrandLogo() {
  return (
    <span className={styles.brand} aria-hidden="true">
      <Image
        src="/images/yaseen/yaseen-artistic-works-horizontal-black-emblem-no-llcsp.png"
        alt=""
        width={2172}
        height={724}
        sizes="(max-width: 768px) 190px, 220px"
        className={styles.image}
      />
    </span>
  );
}
