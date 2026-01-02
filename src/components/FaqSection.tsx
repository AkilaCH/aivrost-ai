"use client";

import { useState } from "react";
import styles from "./FaqSection.module.scss";

type FaqItem = {
  question: string;
  answer: string;
};

const faqs: FaqItem[] = [
  {
    question: "What should you know about Aivrost?",
    answer:
      "Aivrost is an engineering partner focused on AI-first and modern web products. We embed senior developers into your team and take ownership of outcomes, not just tickets."
  },
  {
    question: "What types of software development projects does Aivrost specialize in?",
    answer:
      "We focus on AI-enabled applications, data-heavy platforms, SaaS products, and internal tools—typically built with modern stacks like Next.js, Node, Python, and cloud-native services."
  },
  {
    question: "Where are Aivrost's developers located, and what time zone do they work in?",
    answer:
      "Our core teams are time-zone aligned with US and EU hours so you can collaborate live during your normal working day."
  },
  {
    question: "What is Aivrost's pricing structure for software development services?",
    answer:
      "We usually work on dedicated squads or staff augmentation with monthly or sprint-based pricing. For well-scoped work, we can do project-based pricing as well."
  },
  {
    question:
      "Does Aivrost provide any guarantees or quality assurance measures for its services?",
    answer:
      "Yes. We use code reviews, automated testing, and clear acceptance criteria for each sprint. If something doesn’t meet the agreed definition of done, we fix it at our cost."
  },
  {
    question: "How does Aivrost hire its developers?",
    answer:
      "Every engineer goes through technical screening, system design interviews, and live coding focused on real-world product work—not puzzle questions."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.sectionInner}>
        <h2 className={styles.heading}>
          Frequently Asked Questions
          <br />
          about Aivrost
        </h2>

        <div className={styles.list}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className={styles.item}>
                <button
                  type="button"
                  className={styles.questionRow}
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.qPrefix}>Q:</span>
                  <span className={styles.questionText}>{faq.question}</span>
                  <span
                    className={`${styles.chevron} ${
                      isOpen ? styles.chevronOpen : ""
                    }`}
                  >
                    ▾
                  </span>
                </button>

                <div
                  className={`${styles.answer} ${
                    isOpen ? styles.answerOpen : ""
                  }`}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
