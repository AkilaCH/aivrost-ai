"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./TestimonialsSection.module.scss";

type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "Aivrost plugs into our team like they’ve always been here. Clear communication, strong engineering instincts, and they own the outcomes.",
    name: "Jason V.",
    title: "Senior Delivery Manager",
    company: "Centegix",
  },
  {
    quote:
      "They ramped up quickly, took real responsibility for the roadmap, and gave us the confidence to ship ambitious features on schedule.",
    name: "Elena R.",
    title: "VP of Product",
    company: "Nova Health",
  },
  {
    quote:
      "From AI prototypes to production systems, Aivrost has been a reliable extension of our internal engineering org.",
    name: "Mark T.",
    title: "Head of Engineering",
    company: "Atlas Finance",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const current = testimonials[activeIndex];

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goPrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <section id="testimonials" className={styles.section}>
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
            <span className={styles.labelText}>Testimonials</span>
          </div>
        </div>

        {/* Image */}
        <div className={styles.imageWrapper}>
          {/* Replace src with your own image path */}
          <Image
            src="/images/testimonials/engineering-support.jpg"
            alt="Happy client in a modern office"
            fill
            sizes="(min-width: 1024px) 1120px, 100vw"
            className={styles.image}
          />
        </div>

        {/* Text + quote row */}
        <div className={styles.bottomRow}>
          <div className={styles.leftBlock}>
            <h2 className={styles.heading}>Engineering Support that just Works</h2>
            <p className={styles.bodyCopy}>
              We plug in quickly, communicate clearly, and help your team deliver
              software with less stress and more predictability.
            </p>
            <button className={styles.ctaButton}>
              See our work <span className={styles.ctaArrow}>→</span>
            </button>
          </div>

          <aside className={styles.testimonialCard}>
            <div className={styles.cardHeader}>
              <div />
              <div className={styles.navButtons}>
                <button
                  type="button"
                  className={styles.navButton}
                  onClick={goPrev}
                  aria-label="Previous testimonial"
                >
                  ←
                </button>
                <button
                  type="button"
                  className={styles.navButton}
                  onClick={goNext}
                  aria-label="Next testimonial"
                >
                  →
                </button>
              </div>
            </div>

            <p className={styles.quote}>“{current.quote}”</p>

            <div className={styles.personRow}>
              <div className={styles.avatar} aria-hidden="true">
                JV
              </div>
              <div className={styles.personInfo}>
                <p className={styles.personName}>{current.name}</p>
                <p className={styles.personTitle}>
                  {current.title}
                  <br />
                  <span className={styles.personCompany}>
                    {current.company}
                  </span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
