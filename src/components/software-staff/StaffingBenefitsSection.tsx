import Link from "next/link";
import styles from "./StaffingBenefitsSection.module.scss";

type Benefit = {
  icon: string;
  title: string;
  body: string;
};

const benefits: Benefit[] = [
  {
    icon: "⭐",
    title: "Customer Success Focused",
    body: "An Aivrost Customer Success Lead and Technical Lead work with you and your product owner to make sure each engineer is the right fit for your project and culture.",
  },
  {
    icon: "🤝",
    title: "Hand Picked Developers",
    body: "Every developer we place is selected for their domain expertise with your stack and product type, not just years of experience. You get people who understand your world.",
  },
  {
    icon: "🎯",
    title: "Experienced and Well Trained",
    body: "Our engineers are senior-minded and used to joining ongoing products. They ramp quickly, collaborate smoothly, and help your team attack the backlog without drama.",
  },
  {
    icon: "🧩",
    title: "We Deliver Expertise",
    body: "Our staffing model is backed by strong engineering leadership, reviews, and standards so you get the same quality as a full-project engagement, not just raw headcount.",
  },
  {
    icon: "⚙️",
    title: "More Efficiency",
    body: "Skilled engineers, aligned time zones, and clear delivery processes mean faster feature delivery, more predictable output, and less pressure on your internal team.",
  },
  {
    icon: "📈",
    title: "Scale Up or Down",
    body: "Add or reduce capacity as your roadmap changes. Test new initiatives or support existing products without long-term hiring risk or painful downsizing later.",
  },
];

export default function StaffingBenefitsSection() {
  return (
    <section className={styles.section} id="staffing-benefits">
      <div className={styles.sectionInner}>
        {/* Label row */}
        <div className={styles.labelRow}>
          <div className={styles.labelGroup}>
            <span className={styles.labelDot} />
            <span className={styles.labelText}>Benefits</span>
          </div>
        </div>

        {/* Top header row */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.heading}>
              Benefits of Software
              <br />
              Staff Augmentation
              <br />
              with Aivrost
            </h2>
          </div>

          <div className={styles.headerRight}>
            <p>
              Software staff augmentation is a strategic way to scale your
              development team with skilled professionals. It reduces hiring
              risk and fixed costs while increasing flexibility and delivery
              capacity.
            </p>
            <p>
              With a nearshore team, you get aligned time zones, easier
              collaboration, and predictable outcomes—all without giving up
              control of your product roadmap.
            </p>

            <Link href="/#contact" className={styles.primaryCta}>
              <span>Schedule my call</span>
              <span className={styles.ctaArrow}>→</span>
            </Link>
          </div>
        </div>

        {/* Benefits cards */}
        <div className={styles.cardsWrapper}>
          <div className={styles.cardsGrid}>
            {benefits.map((b) => (
              <article key={b.title} className={styles.card}>
                <div className={styles.cardIcon}>{b.icon}</div>
                <h3 className={styles.cardTitle}>{b.title}</h3>
                <p className={styles.cardBody}>{b.body}</p>

                <button className={styles.cardLink}>
                  <span>Start today</span>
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
