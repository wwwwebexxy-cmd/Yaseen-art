import styles from "./BrandLogo.module.css";

export default function BrandLogo() {
  return (
    <span className={styles.brand} aria-hidden="true">
      <svg
        className={styles.emblem}
        viewBox="185 -10 320 330"
        preserveAspectRatio="xMidYMid meet"
        focusable="false"
      >
        <image
          href="/yaseen-art-decor-logo-full.png"
          x="0"
          y="0"
          width="617"
          height="491"
        />
      </svg>
      <span className={styles.wordmark}>
        <span className={styles.name}>Yaseen</span>
        <span className={styles.descriptor}>ART &amp; DECOR LLC</span>
      </span>
    </span>
  );
}
