import Link from "next/link";
import styles from "./RelatedServicesSection.module.scss";

type ServiceCard = {
  title: string;
  subtitle?: string;
  body: string;
  ctaLabel: string;
  href: string;
  icon: string; // simple glyph for now
};

const services: ServiceCard[] = [
  {
    title: "Nearshore Development Team",
    subtitle: "Team",
    body: "Seamlessly expand your Agile teams with nearshore developers who understand your workflows and integrate into your existing processes.",
    ctaLabel: "Scale your agile team now",
    href: "/services/nearshore-development-team",
    icon: "↗",
  },
  {
    title: "Surge Capacity Staffing",
    subtitle: "Staffing",
    body: "Rapidly scale engineering capacity to hit critical deadlines, handle unexpected demand, and navigate high-pressure delivery periods.",
    ctaLabel: "Get emergency support now",
    href: "/services/surge-capacity-staffing",
    icon: "⚡",
  },
  {
    title: "Technical Leadership Staffing",
    subtitle: "Leadership",
    body: "Engage experienced technology leaders to guide strategy, shape architecture, and accelerate digital transformation initiatives.",
    ctaLabel: "Consult with a technical leader",
    href: "/services/technical-leadership-staffing",
    icon: "✦",
  },
  {
    title: "Industry-Specific Development Teams",
    subtitle: "Domain Experts",
    body: "Build teams that combine nearshore engineering talent with deep domain experience in your specific industry.",
    ctaLabel: "Find domain-expert developers",
    href: "/services/industry-teams",
    icon: "▢",
  },
  {
    title: "Specialized Technical Talent Staffing",
    subtitle: "Specialists",
    body: "Access senior-level specialists in high-demand technologies to accelerate innovation and tackle complex projects.",
    ctaLabel: "Find your technical specialist",
    href: "/services/technical-talent-staffing",
    icon: "◧",
  },
];

export default function RelatedServicesSection() {
  return (
    <section className={styles.section} id="related-services">
      <div className={styles.sectionInner}>
        {/* Corners */}
        <div className={styles.cornerTopLeft} />
        <div className={styles.cornerTopRight} />
        <div className={styles.cornerBottomLeft} />
        <div className={styles.cornerBottomRight} />

        {/* Label */}
        <div className={styles.labelRow}>
          <div className={styles.labelGroup}>
            <span className={styles.labelDot} />
            <span className={styles.labelText}>Related Services</span>
          </div>
        </div>

        {/* Header */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.heading}>
              Explore Related
              <br />
              Services
            </h2>
          </div>

          <div className={styles.headerRight}>
            <p>
              We’re here to match the way you work. From a single key engineer
              to entire teams and expert advisory support, our model flexes to
              meet your needs without slowing down your roadmap.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className={styles.cardsGrid}>
          {services.map((service) => (
            <article key={service.title} className={styles.card}>
              <div className={styles.cardInner}>
                <div className={styles.cardIconRow}>
                  <div className={styles.iconCircle}>
                    <span className={styles.iconGlyph}>{service.icon}</span>
                  </div>
                </div>

                <h3 className={styles.cardTitle}>{service.title}</h3>

                {service.subtitle && (
                  <p className={styles.cardSubtitle}>{service.subtitle}</p>
                )}

                <p className={styles.cardBody}>{service.body}</p>

                <Link href={service.href} className={styles.cardCta}>
                  <span>{service.ctaLabel}</span>
                  <span className={styles.cardCtaArrow}>↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
