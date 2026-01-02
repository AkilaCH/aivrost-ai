"use client";

import { useState } from "react";
import styles from "./StaffingProcessSection.module.scss";

type TabId = "technical" | "team" | "proactive" | "redundant";

type Tab = {
  id: TabId;
  label: string;
  leftTitle: string;
  leftSubtitle: string;
  bullets: string[];
  checks: string[];
};

const tabs: Tab[] = [
  {
    id: "technical",
    label: "Technical Deep Dive",
    leftTitle: "First Touch Deep Dive",
    leftSubtitle: "A pre-kickoff technical and strategic review",
    bullets: [
      "Full review of your stack, goals, and constraints before kickoff.",
      "Technical alignment session led by senior engineering leadership.",
      "We make sure the right architecture, tools, and people are in place before code is written.",
    ],
    checks: [
      "Dedicated project management team with years of delivery experience.",
      "Personalized solutions that match the needs of each engagement.",
      "Clear communication channels to keep all stakeholders aligned.",
      "Stringent quality processes to manage risk and ensure consistency.",
    ],
  },
  {
    id: "team",
    label: "Complete Team",
    leftTitle: "Complete Nearshore Team",
    leftSubtitle: "Engineers, leads, and support in one squad",
    bullets: [
      "Balanced mix of senior, mid, and support roles for your product.",
      "Architecture and delivery guidance baked into the team.",
      "Capacity to cover roadmap work, refactors, and support in parallel.",
    ],
    checks: [
      "Single squad that owns a full slice of the roadmap.",
      "Flexible role mix as priorities evolve.",
      "Shared rituals and processes across your onshore and nearshore teams.",
      "Ongoing performance reviews and coaching from Aivrost leadership.",
    ],
  },
  {
    id: "proactive",
    label: "Proactive Management",
    leftTitle: "Proactive Engagement Management",
    leftSubtitle: "Hands-on leadership instead of ‘body shopping’",
    bullets: [
      "Regular cadence of check-ins on roadmap, risks, and delivery.",
      "We surface blockers early and propose options, not just status.",
      "Continuous improvement on process, tooling, and collaboration.",
    ],
    checks: [
      "Named Customer Success Lead and Technical Lead.",
      "Structured reporting on velocity, quality, and satisfaction.",
      "Clear ownership between Aivrost and your internal team.",
      "Playbooks for onboarding, handoffs, and scale-up/scale-down.",
    ],
  },
  {
    id: "redundant",
    label: "Redundant Systems",
    leftTitle: "Built-in Redundancy",
    leftSubtitle: "Our bench strength protocol for resilience",
    bullets: [
      "Backup engineers learn your domain and codebase early.",
      "Coverage when priorities shift or key people roll off.",
      "Knowledge is spread across multiple team members, not one hero.",
    ],
    checks: [
      "Redundancy planning done during onboarding, not after a crisis.",
      "Shadowing and documentation to keep handoffs smooth.",
      "Continuity even during vacations, holidays, or ramp-downs.",
      "Consistent delivery regardless of individual changes.",
    ],
  },
];

export default function StaffingProcessSection() {
  const [activeId, setActiveId] = useState<TabId>("technical");
  const activeTab = tabs.find((t) => t.id === activeId)!;

  return (
    <section className={styles.section} id="process-built">
      <div className={styles.sectionInner}>
        {/* Corners */}
        <div className={styles.cornerTopLeft} />
        <div className={styles.cornerTopRight} />
        <div className={styles.cornerBottomLeft} />
        <div className={styles.cornerBottomRight} />

        {/* Label row */}
        <div className={styles.labelRow}>
          <div className={styles.labelGroup}>
            <span className={styles.labelDot} />
            <span className={styles.labelText}>Process Built for Success</span>
          </div>
        </div>

        {/* Heading + intro */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.heading}>
              How We Deliver
              <br />
              Every Sprint
            </h2>
          </div>
          <div className={styles.headerRight}>
            <p>
              Our developers are not freelancers and we are not a marketplace.
              We embed dedicated Aivrost engineers with your team who take
              ownership of the work and deliver real outcomes—sprint after
              sprint.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className={styles.tabsRow}>
          <div className={styles.tabList} role="tablist" aria-label="Process">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeId === tab.id}
                className={`${styles.tabButton} ${
                  activeId === tab.id ? styles.tabButtonActive : ""
                }`}
                onClick={() => setActiveId(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content panel */}
        <div className={styles.panel}>
          <div className={styles.panelInner}>
            {/* Left side */}
            <div className={styles.panelLeft}>
              <div className={styles.iconCircle}>
                <span className={styles.iconGlyph}>⦿</span>
              </div>

              <h3 className={styles.panelTitle}>{activeTab.leftTitle}</h3>
              <p className={styles.panelSubtitle}>{activeTab.leftSubtitle}</p>

              <ul className={styles.bulletList}>
                {activeTab.bullets.map((item) => (
                  <li key={item} className={styles.bulletItem}>
                    <span className={styles.bulletDot} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right side checks */}
            <div className={styles.panelRight}>
              {activeTab.checks.map((text) => (
                <div key={text} className={styles.checkCard}>
                  <span className={styles.checkIcon}>☑</span>
                  <p className={styles.checkText}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
