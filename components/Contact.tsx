"use client";

import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import styles from "./Contact.module.css";
import ScrollReveal from "./ScrollReveal";

export default function Contact() {
  return (
    <section id="contact" className={styles.contactSection}>
      <div className={`container ${styles.container}`}>
        
        {/* Left Column: Info Blocks */}
        <div className={styles.infoColumn}>
          <ScrollReveal direction="right" delay={0.05}>
            <div className={styles.contactIntro}>
              <h2 className="section-title text-gradient" style={{ textAlign: "left", margin: 0 }}>Thank You</h2>
              <p>For any questions or concerns, please contact us.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.1}>
            <div className={styles.infoBlock}>
              <span className={styles.icon}><FaPhoneAlt /></span>
              <a className={styles.infoText} href="tel:+971558037572">0558037572</a>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.2}>
            <div className={styles.infoBlock}>
              <span className={styles.icon}><FaWhatsapp /></span>
              <a className={styles.infoText} href="https://wa.me/971558037572">WhatsApp Us</a>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.3}>
            <div className={styles.infoBlock}>
              <span className={styles.icon}><FaMapMarkerAlt /></span>
              <div className={styles.locationDetails}>
                <span className={styles.locationLabel}>Nearest landmark</span>
                <a
                  className={`${styles.infoText} ${styles.locationLink}`}
                  href="https://maps.app.goo.gl/pNC462ku3jkNwRoh8"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ESSAB STEEL - WAREHOUSE NO. 09 - Arqoub Industrial - Sharjah - United Arab Emirates
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Column: Map */}
        <div className={styles.mapColumn}>
          <ScrollReveal direction="left" delay={0.2} style={{ width: '100%', height: '100%' }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109608.31783845134!2d55.47365669726564!3d25.419497000000018!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5da0cf3be97b%3A0x6c55ad1ccf0f41c5!2sYASEEN%20ARTISTIC%20WORKS%20L.L.C.S.P!5e1!3m2!1sen!2sus!4v1797398120543!5m2!1sen!2sus"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen
              loading="lazy" 
              referrerPolicy="strict-origin-when-cross-origin"
              title="Map showing Yaseen Artistic Works in Sharjah, United Arab Emirates"
              className={styles.mapIframe}
            ></iframe>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}
