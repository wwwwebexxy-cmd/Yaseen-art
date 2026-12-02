import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import styles from "./FloatingContact.module.css";

export default function FloatingContact() {
  return (
    <nav className={styles.floatingContact} aria-label="Contact Yaseen Art & Decor">
      <a
        className={`${styles.contactButton} ${styles.whatsapp}`}
        href="https://wa.me/971558037572"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Yaseen Art & Decor on WhatsApp"
        title="WhatsApp"
      >
        <FaWhatsapp aria-hidden="true" className={styles.icon} />
      </a>
      <a
        className={`${styles.contactButton} ${styles.call}`}
        href="tel:+971558037572"
        aria-label="Call Yaseen Art & Decor"
        title="Call"
      >
        <FaPhoneAlt aria-hidden="true" className={styles.icon} />
      </a>
    </nav>
  );
}
