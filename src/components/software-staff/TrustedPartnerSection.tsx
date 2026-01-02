import Link from "next/link";
import styles from "./TrustedPartnerSection.module.scss";

type Stat = {
  value: string;
  label: string;
  note: string;
};

type Award = {
  title: string;
  subtitle?: string;
};

const stats: Stat[] = [
  {
    value: "4.9",
    label: "Verified Client Rating",
    note: "Based on reviews from independent rating platforms.",
  },
  {
    value: "93%",
    label: "Net Promoter Score",
    note: "Clients willing to recommend us to others.",
  },
  {
    value: "150%",
    label: "Retention Rate",
    note: "Average year-over-year growth in renewals.",
  },
];

const awards: Award[] = [
  {
    title: "Top AI Development Company",
    subtitle: "Top Software Developers · Top Staff Augmentation Company",
  },
  {
    title: "Top AI Development Company",
    subtitle: "Top Machine Learning Company · Top Staff Augmentation Company",
  },
  {
    title: "Top AI Development Company",
    subtitle: "Top Software Developers",
  },
  {
    title: "Top Software Development Company",
    subtitle: "Impact Company of the Year",
  },
  {
    title: "Top Software Development Company",
    subtitle: "Top Custom Software Provider",
  },
  {
    title: "Best in the West",
    subtitle: "Regional recognition for software excellence",
  },
  {
    title: "Hot Vendor for AI",
    subtitle: "Recognized for innovation in AI solutions",
  },
];

export default function TrustedPartnerSection() {
  return (
    <section className={styles.section} id="trusted-partner">
      <div className={styles.sectionInner}>
        {/* Corner brackets */}
        <div className={styles.cornerTopLeft} />
        <div className={styles.cornerTopRight} />
        <div className={styles.cornerBottomLeft} />
        <div className={styles.cornerBottomRight} />

        {/* Label */}
        <div className={styles.labelRow}>
          <div className={styles.labelGroup}>
            <span className={styles.labelDot} />
            <span className={styles.labelText}>Trusted Partner</span>
          </div>
        </div>

        {/* Header */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.heading}>
              A Proven Partner for
              <br />
              Software Development
            </h2>
          </div>

          <div className={styles.headerRight}>
            <p>
              We provide highly skilled software engineers, data specialists,
              and cloud experts who consistently deliver, sprint after sprint.
              By quickly connecting you with experienced developers, we help
              you ship faster and de-risk your most critical projects.
            </p>
            <p>
              Our long-term partnerships and repeat engagements come from one
              thing: reliable outcomes and teams that feel like an extension of
              your own.
            </p>

            <Link href="/#contact" className={styles.primaryCta}>
              <span>Schedule my call</span>
              <span className={styles.ctaArrow}>→</span>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className={styles.statsRow}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
              <div className={styles.statNote}>{stat.note}</div>
            </div>
          ))}
        </div>

        {/* Awards label */}
        <div className={styles.awardsLabelRow}>
          <div className={styles.awardsLabelGroup}>
            <span className={styles.labelDot} />
            <span className={styles.awardsLabelText}>Award Winning Development</span>
          </div>
        </div>

        {/* Awards grid */}
        <div className={styles.awardsPanel}>
          <div className={styles.awardsInner}>
            {awards.map((award, index) => (
              <div key={`${award.title}-${index}`} className={styles.awardCard}>
                <div className={styles.awardLogoPlaceholder}>
                  {/* plug real logos here later */}
                  <span className={styles.awardLogoGlyph}>🏆</span>
                </div>
                <div className={styles.awardText}>
                  <div className={styles.awardTitle}>{award.title}</div>
                  {award.subtitle && (
                    <div className={styles.awardSubtitle}>{award.subtitle}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
