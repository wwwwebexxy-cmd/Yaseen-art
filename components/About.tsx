import styles from "./About.module.css";
import ScrollReveal from "./ScrollReveal";

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={`container ${styles.container}`}>
        <div className={styles.imageWrapper}>
          <ScrollReveal direction="right" className={styles.imageMain}>
            <img 
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80" 
              alt="Beautifully designed living room" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </ScrollReveal>
          <ScrollReveal direction="left" delay={0.3} className={styles.imageOverlap}>
            <img 
              src="https://images.unsplash.com/photo-1554995207-c18c203602cb?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Interior design detail" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </ScrollReveal>
        </div>
        <div className={styles.textContent}>
          <ScrollReveal direction="up" delay={0.1}>
            <h2 className="section-title text-gradient" style={{ textAlign: 'left', margin: 0 }}>About Us</h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <h3 className={styles.heading}>Creative design, made personal.</h3>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.3}>
            <p className={styles.paragraph}>
              We are delighted to welcome you as a valued customer to Yaseen Art & Decor LLC. We specialize in transforming spaces into beautiful, functional and inspiring environments. Whether you are redesigning your home, office or any other space, our skilled designers bring your vision to life with unique, personalized designs that reflect your style and needs. Thank you for choosing us to accompany you on your journey to a more beautiful space.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.35}>
            <p className={styles.paragraph}>
              Yaseen Art & Decor blends creativity with functionality across artistic and decorative solutions for homes and offices. Known for its unique designs and attention to detail, the company creates everything from bespoke wall art to elegant home accessories, adding sophistication and personality to a space. Whether revamping a living room with a striking centerpiece or adding subtle elegance to an office, Yaseen Art & Decor brings quality craftsmanship and imaginative designs to a variety of aesthetic preferences.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.4}>
            <ul className={styles.featureList}>
              <li>15 years of interior design and installation experience</li>
              <li>Bespoke 2D and 3D designs</li>
              <li>Fiber moulding, GRC, GRP, EIFS and Styrofoam expertise</li>
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
