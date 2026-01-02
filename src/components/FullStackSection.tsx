"use client";

import { useState } from "react";
import styles from "./FullStackSection.module.scss";

type TechItem = {
  name: string;
};

type TabConfig = {
  id: string;
  label: string;
  hireLabel: string;
  items: TechItem[];
};

const TABS: TabConfig[] = [
  {
    id: "backend",
    label: "Back End",
    hireLabel: "Backend",
    items: [
      { name: "AWS Redshift" },
      { name: "Airflow" },
      { name: "C Sharp" },
      { name: "Dot Net" },
      { name: "Elastic" },
      { name: "Firebase" },
      { name: "Flutter" },
      { name: "Golang" },
      { name: "GraphQL" },
      { name: "Java" },
      { name: "Kafka" },
      { name: "Kubernetes" },
      { name: "LangChain" },
      { name: "Laravel" },
      { name: "MongoDB" },
      { name: "Next.js" },
      { name: "Node.js" },
      { name: "PHP" },
      { name: "PostgreSQL" },
      { name: "Redis" },
    ],
  },
  {
    id: "frontend",
    label: "Front-End",
    hireLabel: "Frontend",
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Redux" },
      { name: "Vue" },
      { name: "Svelte" },
      { name: "Framer Motion" },
    ],
  },
  {
    id: "ai",
    label: "AI",
    hireLabel: "AI",
    items: [
      { name: "OpenAI" },
      { name: "Transformers" },
      { name: "LangChain" },
      { name: "PyTorch" },
      { name: "TensorFlow" },
      { name: "Vertex AI" },
      { name: "Anthropic" },
    ],
  },
  {
    id: "data",
    label: "Data",
    hireLabel: "Data",
    items: [
      { name: "Snowflake" },
      { name: "BigQuery" },
      { name: "dbt" },
      { name: "Airflow" },
      { name: "Spark" },
      { name: "Kafka" },
      { name: "Looker" },
    ],
  },
  {
    id: "devops",
    label: "DevOps",
    hireLabel: "DevOps",
    items: [
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "Terraform" },
      { name: "GitHub Actions" },
      { name: "AWS" },
      { name: "GCP" },
      { name: "Azure" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    hireLabel: "Mobile",
    items: [
      { name: "Swift" },
      { name: "Kotlin" },
      { name: "React Native" },
      { name: "Flutter" },
      { name: "Expo" },
    ],
  },
];

export default function FullStackSection() {
  const [activeTabId, setActiveTabId] = useState<string>("backend");
  const activeTab = TABS.find((t) => t.id === activeTabId) ?? TABS[0];

  return (
    <section id="full-stack" className={styles.section}>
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
            <span className={styles.labelText}>Full Stack Expertise</span>
          </div>
        </div>

        {/* Heading + copy + CTA */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.heading}>Full Stack Software Development</h2>
          </div>
          <div className={styles.headerRight}>
            <p>
              We assemble senior engineers who know the frameworks and
              technologies behind modern products. From backend systems to
              pixel-perfect frontends, Aivrost ships across the stack.
            </p>
            <button className={styles.primaryCta}>
              Schedule my call <span className={styles.ctaArrow}>→</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className={styles.tabsRow}>
          {TABS.map((tab) => (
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

        {/* Dotted tech grid */}
        <div className={styles.gridOuter}>
          <div className={styles.gridHeader}>
            <span className={styles.gridTitle}>{activeTab.label}</span>
            <button type="button" className={styles.gridHireLink}>
              Hire {activeTab.hireLabel} Developer{" "}
              <span className={styles.gridArrow}>↗</span>
            </button>
          </div>

          <div className={styles.gridInner}>
            {activeTab.items.map((item) => (
              <article key={item.name} className={styles.card}>
                <button
                  type="button"
                  className={styles.cardArrowBtn}
                  aria-label={`View ${item.name}`}
                >
                  ↗
                </button>
                <div className={styles.cardLogo}>
                  <div className={styles.cardLogoGlyph}>
                    {item.name[0] ?? "•"}
                  </div>
                </div>
                <p className={styles.cardName}>{item.name}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
