"use client";

import { useState } from "react";
import styles from "./ServicesTabs.module.scss";

type ServiceItem = {
  category: string;
  title: string;
  description: string;
  linkLabel: string;
};

type TabConfig = {
  id: string;
  label: string;
  items: ServiceItem[];
};

const tabs: TabConfig[] = [
  {
    id: "solutions",
    label: "Solutions",
    items: [
      {
        category: "AI",
        title: "AI and ML Development",
        description: "Custom AI and machine learning implementations tailored to your data and domain.",
        linkLabel: "AI / ML",
      },
      {
        category: "Apps",
        title: "Custom Software Development",
        description: "Modern web applications and enterprise platforms that scale with your roadmap.",
        linkLabel: "Custom Software",
      },
      {
        category: "Mobile",
        title: "Mobile App Development",
        description: "Native iOS, Android, and cross-platform apps for product-market fit and beyond.",
        linkLabel: "Mobile",
      },
      {
        category: "Data",
        title: "Data Engineering",
        description: "Data platforms, analytics pipelines, and real-time insights you can actually trust.",
        linkLabel: "Data",
      },
      {
        category: "Gaming",
        title: "Game Development",
        description: "Immersive experiences using modern engines and realtime multiplayer backends.",
        linkLabel: "Gaming",
      },
      {
        category: "Chatbots",
        title: "Chatbot Development",
        description: "AI copilots, assistants, and workflow bots that live inside your existing tools.",
        linkLabel: "Chatbots",
      },
    ],
  },
  {
    id: "ai-services",
    label: "AI Services",
    items: [
      {
        category: "Strategy",
        title: "AI Readiness & Roadmapping",
        description: "Workshops and discovery to prioritize high-ROI AI initiatives for your org.",
        linkLabel: "AI Strategy",
      },
      {
        category: "LLMs",
        title: "LLM Integration",
        description: "RAG, custom tooling, and evaluation frameworks built into your product.",
        linkLabel: "LLM Apps",
      },
      {
        category: "Automation",
        title: "Process Automation",
        description: "Agents and workflows that reduce manual work across ops, support, and finance.",
        linkLabel: "Automation",
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    items: [
      {
        category: "Teams",
        title: "Dedicated Squads",
        description: "Embedded product, design, and engineering pods that ship with your team.",
        linkLabel: "Squads",
      },
      {
        category: "Staff Aug",
        title: "Senior Talent on Demand",
        description: "Top-tier engineers that plug into your stack with minimal onboarding.",
        linkLabel: "Staff Augmentation",
      },
    ],
  },
  {
    id: "technologies",
    label: "Technologies",
    items: [
      {
        category: "Frontend",
        title: "Web & Frontend",
        description: "Next.js, React, and performant frontends tuned for real users, not benchmarks.",
        linkLabel: "Frontend",
      },
      {
        category: "Cloud",
        title: "Cloud & DevOps",
        description: "Infra, CI/CD, and observability setups across AWS, GCP, and Azure.",
        linkLabel: "Cloud",
      },
    ],
  },
  {
    id: "industries",
    label: "Industries",
    items: [
      {
        category: "SaaS",
        title: "B2B SaaS",
        description: "From zero to one and beyond for high-growth SaaS teams.",
        linkLabel: "SaaS",
      },
      {
        category: "Health",
        title: "Healthcare & Life Sciences",
        description: "Secure, compliant builds for healthcare, biotech, and research teams.",
        linkLabel: "Healthcare",
      },
      {
        category: "Finance",
        title: "Fintech & Banking",
        description: "Risk-aware, auditable systems for financial products and internal tools.",
        linkLabel: "Fintech",
      },
    ],
  },
];

export default function ServicesTabs() {
  const [activeTabId, setActiveTabId] = useState<string>("solutions");

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  return (
    <section id="services" className={styles.section}>
      <div className={styles.sectionInner}>
        <div className={styles.sectionLabelRow}>
          <div className={styles.cornerTopLeft} />
          <div className={styles.cornerTopRight} />
          <div className={styles.labelGroup}>
            <span className={styles.labelDot} />
            <span className={styles.labelText}>What we do</span>
          </div>
        </div>

        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.heading}>
              Software Development
              <br />
              for the Age of AI
            </h2>
          </div>
          <div className={styles.headerRight}>
            <p>
              From a single pair of hands to entire teams, Aivrost provides expert
              technical guidance, delivery, and ongoing maintenance to keep your
              products evolving with your customers.
            </p>
          </div>
        </div>

        <div className={styles.tabsRow}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`${styles.tabButton} ${
                tab.id === activeTabId ? styles.tabButtonActive : ""
              }`}
              onClick={() => setActiveTabId(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className={styles.gridOuter}>
          <div className={styles.gridCornersTop} />
          <div className={styles.gridCornersBottom} />
          <div className={styles.gridInner}>
            {activeTab.items.map((item) => (
              <article key={item.title} className={styles.card}>
                <div className={styles.cardIcon}>{item.category[0]}</div>

                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDescription}>{item.description}</p>

                <button type="button" className={styles.cardLink}>
                  <span>{item.linkLabel}</span>
                  <span className={styles.cardArrow}>↗</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
