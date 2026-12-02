import styles from "./BrandLogo.module.css";

export default function BrandLogo() {
  return (
    <span className={styles.brand} aria-hidden="true">
      <svg
        className={styles.lockup}
        viewBox="0 0 192 55"
        preserveAspectRatio="xMidYMid meet"
        focusable="false"
      >
        <svg x="0" y="0" width="52" height="55" viewBox="180 -12 320 350">
          <image href="/yaseen-art-decor-logo-full.png" x="0" y="0" width="617" height="491" />
        </svg>
        <svg x="59" y="4" width="133" height="32" viewBox="0 298 617 148">
          <image href="/yaseen-art-decor-logo-full.png" x="0" y="0" width="617" height="491" />
        </svg>
        <svg x="59" y="39" width="133" height="12" viewBox="75 452 470 39">
          <image href="/yaseen-art-decor-logo-full.png" x="0" y="0" width="617" height="491" />
        </svg>
      </svg>
    </span>
  );
}
