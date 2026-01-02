"use client";

import { useState } from "react";
import styles from "./ProcessSection.module.scss";

type ProcessTab = {
  id: string;
  label: string;
  leftIcon: string;
  leftTitle: string;
  leftSubtitle: string;
  leftBullets: string[];
  rightItems: string[];
};

const TABS: ProcessTab[] = [
  {
    id: "deep-dive",
    label: "Technical Deep Dive",
    leftIcon: "🧠",
    leftTitle: "Technical Discovery",
    leftSubtitle:
      "We start with your architecture, constraints, and roadmap so we can plug in with context.",
    leftBullets: [
      "Review current systems, codebases, and architecture diagrams.",
      "Align on priorities, risks, and assumptions.",
      "Shape a delivery plan that fits your sprint cadence."
    ],
    rightItems: [
      "Architecture review and technical risk mapping.",
      "Backlog triage with your product and engineering leads.",
      "Clear milestones and acceptance criteria per sprint.",
      "Ongoing alignment on scope and tradeoffs."
    ]
  },
  {
    id: "complete-team",
    label: "Complete Team",
    leftIcon: "👥",
    leftTitle: "Embedded Squads",
    leftSubtitle:
      "You get a complete team, not just individual freelancers scattered across time zones.",
    leftBullets: [
      "Product, design, and engineering working as one unit.",
      "Clear ownership of domains and services.",
      "Rituals that match your team’s ceremonies."
    ],
    rightItems: [
      "Dedicated leads who understand your business context.",
      "Stable team composition to avoid churn and knowledge loss.",
      "Shared tools and repos—no mystery black boxes.",
      "Transparent reporting on progress and blockers."
    ]
  },
  {
    id: "proactive",
    label: "Proactive Management",
    leftIcon: "📈",
    leftTitle: "Always-On Communication",
    leftSubtitle:
      "We don’t wait for things to break. We surface risks early and propose fixes.",
    leftBullets: [
      "Regular status updates that are actually readable.",
      "Early warnings when scope, timeline, or quality is at risk.",
      "Decisions documented where everyone can see them."
    ],
    rightItems: [
      "Predictable sprint planning and demos.",
      "Issue tracking wired into your existing tools.",
      "Clear escalation paths for critical work.",
      "Retro feedback that feeds directly into the next sprint."
    ]
  },
  {
    id: "redundant",
    label: "Redundant Systems",
    leftIcon: "📱",
    leftTitle: "Built-in Redundancy",
    leftSubtitle: "Our “bench strength” protocol keeps delivery steady.",
    leftBullets: [
      "Extra engineers learn your stack and sit in reserve.",
      "They can step in immediately if priorities shift.",
      "Keeps delivery on track, no matter what."
    ],
    rightItems: [
      "Dedicated project management with years of delivery experience.",
      "Personalized engagement model for each client’s needs.",
      "Clear communication channels that keep everyone aligned.",
      "Stringent QA practices to catch issues before they ship."
    ]
  }
];

export default function ProcessSection() {
  const [activeId, setActiveId] = useState<string>("redundant");
  const activeTab = TABS.find((t) => t.id === activeId) ?? TABS[0];

  return (
    <section id="process" className={styles.section}>
      <div className={styles.sectionInner}>
        <div className={styles.cornerTopLeft} />
        <div className={styles.cornerTopRight} />
        <div className={styles.cornerBottomLeft} />
        <div className={styles.cornerBottomRight} />

        <div className={styles.sectionLabelRow}>
          <div className={styles.labelGroup}>
            <span className={styles.labelDot} />
            <span className={styles.labelText}>Process Built for Success</span>
          </div>
        </div>

        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.heading}>How We Deliver Every Sprint</h2>
          </div>
          <div className={styles.headerRight}>
            <p>
              Our engineers are not freelancers and we are not a marketplace.
              Aivrost embeds dedicated teams who take ownership of your product,
              communicate clearly, and deliver predictable outcomes—sprint after
              sprint.
            </p>
          </div>
        </div>

        <div className={styles.tabsRow}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`${styles.tabButton} ${
                tab.id === activeId ? styles.tabButtonActive : ""
              }`}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className={styles.panelOuter}>
          <div className={styles.panelInner}>
            <div className={styles.leftColumn}>
              <div className={styles.leftIconCircle}>
                <span className={styles.leftIcon}>{activeTab.leftIcon}</span>
              </div>

              <h3 className={styles.leftTitle}>{activeTab.leftTitle}</h3>
              <p className={styles.leftSubtitle}>{activeTab.leftSubtitle}</p>

              <ul className={styles.leftList}>
                {activeTab.leftBullets.map((item) => (
                  <li key={item} className={styles.leftListItem}>
                    <span className={styles.bulletDot} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.rightColumn}>
              {activeTab.rightItems.map((item) => (
                <div key={item} className={styles.checkCard}>
                  <div className={styles.checkIconBox}>
                    <span className={styles.checkMark}>✓</span>
                  </div>
                  <p className={styles.checkText}>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
