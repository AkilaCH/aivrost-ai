"use client";

import { useState } from "react";
import styles from "./StaffingFaqSection.module.scss";

type FaqItem = {
  question: string;
  answer: string;
};

const faqs: FaqItem[] = [
  {
    question: "What is Nearshore Software Staff Augmentation?",
    answer:
      "Nearshore software staff augmentation gives you access to vetted engineers in nearby time zones who join your existing team. You keep ownership of the roadmap and product, while we provide additional developers that work alongside your in-house staff using your tools, processes, and ceremonies.",
  },
  {
    question: "How does Aivrost select developers for my project?",
    answer:
      "We start with your tech stack, domain, and seniority needs, then match you with engineers from our bench who’ve already passed technical screening, communication checks, and cultural-fit interviews. For key roles, you can meet and interview final candidates before they join your team.",
  },
  {
    question: "How do you ensure project success with staff augmentation?",
    answer:
      "We plug our engineers into a structured delivery framework: regular standups, sprint rituals, progress reporting, and clear ownership for each role. A dedicated engagement lead stays close to the work, tracks risks, and adjusts resourcing as your priorities evolve.",
  },
  {
    question:
      "What is the difference between staff augmentation and software outsourcing?",
    answer:
      "With staff augmentation, developers join your existing team and follow your roadmap, tools, and processes. With outsourcing, an external team usually owns a full project or product area and makes more decisions independently. Augmentation gives you more day-to-day control while still adding capacity.",
  },
  {
    question: "Why do companies use staff augmentation?",
    answer:
      "Teams use staff augmentation to move faster without the delay and overhead of full-time hiring. It’s ideal when you need specific skills, temporary capacity for a major push, or flexibility to scale your team up or down as your roadmap changes.",
  },
  {
    question: "What are the benefits of nearshore staffing services?",
    answer:
      "Nearshore staffing combines overlapping work hours, strong English communication, and cultural alignment with competitive rates. You get real-time collaboration—no midnight standups—and talent that can join your existing meetings and workflows with minimal friction.",
  },
  {
    question:
      "What are some best practices for successful software staffing?",
    answer:
      "Set clear goals, define ownership early, and give your augmented engineers access to the same tools, rituals, and context as your core team. Maintain a single product backlog, treat external developers as teammates (not temps), and keep communication tight through regular check-ins.",
  },
  {
    question: "Should I have a project manager?",
    answer:
      "For most multi-developer engagements, yes. A dedicated PM or delivery lead creates structure, keeps priorities aligned, and shields your engineers from churn. You can use your own PM or have us provide one as part of a managed team engagement.",
  },
];

export default function StaffingFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className={styles.section} id="staffing-faq">
      <div className={styles.sectionInner}>
        <div className={styles.header}>
          <h2 className={styles.heading}>
            Frequently Asked Questions
            <br />
            about Software Staff
            <br />
            Augmentation
          </h2>
        </div>

        <div className={styles.accordion} role="list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `staffing-faq-panel-${index}`;
            const buttonId = `staffing-faq-button-${index}`;

            return (
              <div
                key={item.question}
                className={`${styles.item} ${
                  isOpen ? styles.itemOpen : ""
                }`}
                role="listitem"
              >
                <button
                  id={buttonId}
                  type="button"
                  className={styles.questionRow}
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className={styles.qLabel}>Q:</span>
                  <span className={styles.questionText}>
                    {item.question}
                  </span>
                  <span className={styles.chevron}>
                    {isOpen ? "−" : "＋"}
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={styles.answerWrapper}
                  hidden={!isOpen}
                >
                  <p className={styles.answer}>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
