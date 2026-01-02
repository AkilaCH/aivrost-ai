"use client";

import Image from "next/image";
import styles from "./BenefitsSection.module.scss";

type Benefit = {
  icon: string;
  title: string;
  body: string;
};

const benefits: Benefit[] = [
  {
    icon: "⏱",
    title: "Time Zone Aligned",
    body: "Collaborate throughout the working day with engineers who share your core hours."
  },
  {
    icon: "⭐",
    title: "Industry Experts",
    body: "We hire for seniority, product sense, and the ability to own complex systems."
  },
  {
    icon: "📊",
    title: "Manage Velocity & Budget",
    body: "Scale your team up or down while keeping predictable costs and timelines."
  },
  {
    icon: "🌀",
    title: "Agile Approach",
    body: "Structured rituals, clear sprint goals, and demos that tie to real business outcomes."
  },
  {
    icon: "🧩",
    title: "Flexible Model",
    body: "Dedicated squads or targeted specialists—whatever fits your roadmap best."
  }
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className={styles.section}>
      <div className={styles.sectionInner}>
        {/* Corners */}
        <div className={styles.cornerTopLeft} />
        <div className={styles.cornerTopRight} />
        <div className={styles.cornerBottomLeft} />
        <div className={styles.cornerBottomRight} />

        {/* Label row */}
        <div className={styles.sectionLabelRow}>
          <div className={styles.labelGroup}>
            <span className={styles.labelDot} />
            <span className={styles.labelText}>Benefits of Aivrost</span>
          </div>
        </div>

        {/* Main content row */}
        <div className={styles.contentRow}>
          {/* Left: portrait */}
          <div className={styles.imageWrapper}>
            {/* Swap this path for your real image in /public */}
            <Image
              src="/images/benefits/aivrost-lead.jpg"
              alt="Engineering leader at Aivrost"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className={styles.image}
            />
          </div>

          {/* Right: panel */}
          <div className={styles.panel}>
            <h2 className={styles.heading}>
              Why Aivrost for Your
              <br />
              Software Development
            </h2>

            <p className={styles.subheading}>
              Ship software faster and staff your teams more reliably with an
              engineering partner that feels in-house, not outsourced.
            </p>

            <button className={styles.ctaButton}>
              Schedule my call <span className={styles.ctaArrow}>→</span>
            </button>

            <div className={styles.benefitsList}>
              {benefits.map((benefit) => (
                <div key={benefit.title} className={styles.benefitItem}>
                  <div className={styles.benefitIconCircle}>
                    <span className={styles.benefitIcon}>{benefit.icon}</span>
                  </div>
                  <div className={styles.benefitText}>
                    <p className={styles.benefitTitle}>{benefit.title}</p>
                    <p className={styles.benefitBody}>{benefit.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
