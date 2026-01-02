import styles from "./StaffingOnboardingSection.module.scss";

type Step = {
  icon: string;
  title: string;
  body: string;
};

const steps: Step[] = [
  {
    icon: "🔍",
    title: "Discover",
    body: "We meet to define your project goals, technical needs, and timeline so we understand exactly who you need and why.",
  },
  {
    icon: "🙋‍♂️",
    title: "Select",
    body: "Our architects handpick skilled professionals. You review, meet, and select the candidates who best fit your team.",
  },
  {
    icon: "➡️",
    title: "Integrate",
    body: "Engineers join your team seamlessly, supported by us. You keep full control and flexibility while we handle the heavy lifting.",
  },
];

export default function StaffingOnboardingSection() {
  return (
    <section className={styles.section} id="onboarding-process">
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
            <span className={styles.labelText}>Onboarding Process</span>
          </div>
        </div>

        {/* Heading + copy */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.heading}>
              Nearshore Software
              <br />
              Staffing Simple
            </h2>
          </div>

          <div className={styles.headerRight}>
            <p>
              Get the expert software talent you need, fast. Our streamlined,
              same–time–zone onboarding process keeps collaboration tight,
              communication clear, and your team aligned from day one.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className={styles.stepsRow}>
          {steps.map((step) => (
            <article key={step.title} className={styles.stepCard}>
              <div className={styles.stepInner}>
                <div className={styles.stepIcon}>{step.icon}</div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepBody}>{step.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
