'use client';

import { useState } from "react";
import styles from "./Services.module.css";
import ScrollReveal from "./ScrollReveal";

const services = [
  {
    title: "Custom Sculptures & Models",
    description: "Custom sculptures, special-shaped installations and architectural models.",
    image: "/images/yaseen/service-sculptures.webp"
  },
  {
    title: "2D & 3D Figures",
    description: "Bespoke figures that bring creative visions to life in detailed 2D and 3D form.",
    image: "/images/yaseen/service-figures.webp"
  },
  {
    title: "Event & Wedding Decor",
    description: "Decorative elements and memorable settings for weddings and special events.",
    image: "/images/yaseen/service-events.webp"
  },
  {
    title: "Interior Decor & Fountains",
    description: "Interior decor elements, fountains and decorative water features (shalal).",
    image: "/images/yaseen/service-fountains.webp"
  },
  {
    title: "Steam Room Work",
    description: "Steam-room fit-outs with tiled seating, considered finishes and coordinated architectural details.",
    image: "/images/yaseen/service-steam-room.webp"
  },
  {
    title: "Hammam Work",
    description: "Custom hammam interiors featuring marble platforms, detailed stonework and warm architectural finishes.",
    image: "/images/yaseen/service-hammam.webp"
  },
  {
    title: "Painting & Building Works",
    description: "Painting, wall plastering, artwork, building works and maintenance.",
    image: "/images/yaseen/service-building.webp"
  },
  {
    title: "Decorative Materials & Installation",
    description: "Fiber mould, GRC and EIFS are durable, versatile materials for modern construction. Yaseen also provides expert fixing and decorative solutions with Styrofoam.",
    image: "/images/yaseen/service-installation.webp"
  },
  {
    title: "GRP Work",
    description: "Glass-reinforced polymer panels, columns and decorative architectural details, crafted and fitted for each project.",
    image: "/images/yaseen/service-grp.webp"
  },
  {
    title: "EPS Work",
    description: "Lightweight EPS mouldings and decorative features for ceilings, walls and facades, shaped and installed to suit your space.",
    image: "/images/yaseen/service-eps.webp"
  }
];

export default function Services() {
  const [expandedService, setExpandedService] = useState<number | null>(null);

  return (
    <section id="services" className={styles.servicesSection}>
      <div className="container">
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className="section-title text-gradient">Our Services</h2>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.2}>
          <p className="section-subtitle">
            From sculptures, fountains and event decor to steam rooms, hammams, GRP and EPS finishes, our team combines creative design with skilled installation.
          </p>
        </ScrollReveal>
        <div className={styles.grid}>
          {services.map((service, index) => (
            <ScrollReveal key={index} direction="up" delay={0.2 + (index * 0.1)}>
              <button
                type="button"
                className={styles.card}
                aria-label={`${service.title}. ${service.description}`}
                aria-expanded={expandedService === index}
                onClick={() => setExpandedService(expandedService === index ? null : index)}
              >
                <img src={service.image} alt={service.title} className={styles.cardImage} />
                <div className={styles.overlay}>
                  <div className={styles.cardText}>
                    <h3 className={styles.cardTitle}>{service.title}</h3>
                    <p className={styles.cardDescription}>{service.description}</p>
                  </div>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
