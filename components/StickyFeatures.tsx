"use client";

import Image from "next/image";
import styles from "./StickyFeatures.module.css";
import ScrollReveal from "./ScrollReveal";

const features = [
  {
    id: 1,
    title: "European-Designed Pillars",
    description: "The Yaseen Art & Decor European-designed pillar adds elegance and sophistication to a space.",
    image: "/portfolio/decorative-pillar.jpg",
    width: 239,
    height: 512,
  },
  {
    id: 2,
    title: "3D Figures & Sculptures",
    description: "Exquisite 3D figures bring creativity and character to a space.",
    image: "/portfolio/horse-figure.jpg",
    width: 410,
    height: 308,
  },
  {
    id: 3,
    title: "Bespoke 2D Figures",
    description: "Custom figure designs turn creative visions into personalized artistic expressions.",
    image: "/portfolio/swan-sculpture.jpg",
    width: 615,
    height: 615,
  },
  {
    id: 4,
    title: "Styrofoam Shapes & Sculptures",
    description: "3D and 2D shapes and sculptures, including expanded and extruded polystyrene blocks and sheets.",
    image: "/portfolio/sculptural-chair.jpg",
    width: 458,
    height: 812,
  },
  {
    id: 5,
    title: "Building Decor & Installation",
    description: "Supply and installation of interior and exterior building decor, EIFS, exhibition stands and cabin partitions.",
    image: "/portfolio/decorative-arch.jpg",
    width: 615,
    height: 615,
  },
  {
    id: 6,
    title: "Event Decor & Finishes",
    description: "Social and commercial event decor, wall plastering and paint artwork, Rockwool, GRC, fiber, GRP, fibre moulding and boxes.",
    image: "/portfolio/eagle-sculpture.jpg",
    width: 615,
    height: 615,
  }
];

export default function StickyFeatures() {
  return (
    <section id="features" className={styles.sectionContainer}>
      <div className="container">

        {/* Top Split Layout */}
        <div className={styles.splitLayout}>
          <div className={styles.textContent}>
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className="section-title text-gradient" style={{ textAlign: 'left', margin: 0 }}>Products & Specialties</h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.3}>
              <p className={styles.description}>
                Yaseen Art & Decor LLC boasts 15 years of experience in interior design and installation, specializing in innovative materials and techniques. The team works with fiber moulding, Glass Reinforced Concrete (GRC), Glass Reinforced Plastic (GRP), Exterior Insulation and Finish System (EIFS), and Styrofoam design. Whether creating intricate 3D models or detailed 2D designs, Yaseen Art & Decor combines quality and creativity in bespoke solutions that bring functionality and aesthetic appeal together with precision and artistry.
              </p>
            </ScrollReveal>
          </div>
          <div className={styles.imageContent}>
            <ScrollReveal direction="left" delay={0.2}>
              <Image
                src="/portfolio/decorative-arch.jpg"
                alt="Decorative arch and pillar installation"
                width={615}
                height={615}
                className={styles.mainImage}
              />
            </ScrollReveal>
          </div>
        </div>

        {/* Movement Carts (Horizontal Slider) */}
        <ScrollReveal direction="up" delay={0.4}>
          <div className={styles.sliderContainer}>
          <div className={styles.sliderTrack}>
            {features.concat(features).map((feature, index) => (
              <div key={`${feature.id}-${index}`} className={styles.slideCard}>
                <Image
                  src={feature.image}
                  alt={feature.title}
                  width={feature.width}
                  height={feature.height}
                  className={styles.slideImage}
                />
                <div className={styles.slideContent}>
                  <h3 className={styles.slideTitle}>{feature.title}</h3>
                  <p className={styles.slideDesc}>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
