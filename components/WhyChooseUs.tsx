import styles from "./WhyChooseUs.module.css";
import ScrollReveal from "./ScrollReveal";

const reasons = [
  {
    title: "Experience & material expertise",
    description:
      "With 15 years in interior design and installation, we work with fiber moulding, GRC, GRP, EIFS and Styrofoam design.",
  },
  {
    title: "Personalized design & craftsmanship",
    description:
      "We shape personalized designs around your style and space, with quality craftsmanship that brings function and aesthetic appeal together.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className={styles.section}>
      <div className="container">
        <div className={styles.intro}>
          <ScrollReveal direction="up" delay={0.1}>
            <p className={styles.eyebrow}>Yaseen Art &amp; Decor LLC</p>
            <h2 className="section-title text-gradient">Why Choose Us</h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <p className={styles.lead}>
              We bring creative design and practical experience together to
              transform spaces into beautiful, functional environments.
            </p>
          </ScrollReveal>
        </div>

        <div className={styles.grid}>
          {reasons.map((reason, index) => (
            <ScrollReveal key={reason.title} direction="up" delay={0.15 + index * 0.08}>
              <article className={styles.card}>
                <h3 className={styles.cardTitle}>{reason.title}</h3>
                <p className={styles.cardDescription}>{reason.description}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
