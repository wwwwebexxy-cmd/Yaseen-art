import styles from "./Footer.module.css";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.brand}>
          <a href="#home" className={styles.logo} aria-label="Yaseen Art & Decor LLC home">
            <span className={styles.logoMark} aria-hidden="true">
              <BrandLogo className={styles.logoImage} />
            </span>
            <span className={styles.brandCopy}>
              <span className={styles.brandName}>Yaseen</span>
              <span className={styles.brandDescriptor}>Art & Decor LLC</span>
            </span>
          </a>
          <p className={styles.description}>
            Fifteen years of interior design, installation and decorative work shaped around your space.
          </p>
        </div>
        
        <div className={styles.linksGroup}>
          <h4 className={styles.columnTitle}>Explore</h4>
          <a href="#about" className={styles.link}>About</a>
          <a href="#services" className={styles.link}>Services</a>
          <a href="#features" className={styles.link}>Products & Portfolio</a>
        </div>

        <div className={styles.linksGroup}>
          <h4 className={styles.columnTitle}>Contact</h4>
          <a href="tel:+971558037572" className={styles.link}>0558037572</a>
          <a href="mailto:info@infoyaseenartuae.com" className={styles.link}>info@infoyaseenartuae.com</a>
          <a href="mailto:sales@infoyaseenartuae.com" className={styles.link}>sales@infoyaseenartuae.com</a>
        </div>
      </div>
      
      <div className={styles.bottomBar}>
        <p>&copy; {currentYear} Yaseen Art & Decor LLC. All rights reserved.</p>
      </div>
    </footer>
  );
}
