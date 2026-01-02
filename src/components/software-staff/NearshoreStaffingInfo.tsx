import Link from "next/link";
import styles from "./NearshoreStaffingInfo.module.scss";

export default function NearshoreStaffingInfo() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionInner}>
        {/* Top two-column explanation */}
        <div className={styles.topRow}>
          <div className={styles.left}>
            <h2 className={styles.heading}>
              What is Nearshore
              <br />
              Software Staff
              <br />
              Augmentation?
            </h2>
          </div>

          <div className={styles.right}>
            <p className={styles.paragraph}>
              Nearshore software staff augmentation means boosting your
              engineering capacity without long–term commitments. Working with
              teams in similar time zones keeps collaboration real-time,
              improves communication, and aligns business hours.
            </p>
            <p className={styles.paragraph}>
              At Aivrost, we connect you with experienced developers who share
              your culture, time zone, and language—so they can plug into your
              current team and help you deliver projects efficiently.
            </p>

            <Link href="/#contact" className={styles.primaryCta}>
              <span>Schedule my call</span>
              <span className={styles.ctaArrow}>→</span>
            </Link>
          </div>
        </div>

        {/* Handbook callout */}
        <div className={styles.handbook}>
          <div className={styles.handbookInner}>
            <div className={styles.handbookText}>
              <h3 className={styles.handbookHeading}>
                Are You New to Outsourcing?
                <br />
                We Wrote the Handbook.
              </h3>
              <p className={styles.handbookBody}>
                We believe an educated partner is the best partner. That’s why
                we created a free{" "}
                <span className={styles.handbookEmphasis}>
                  Project Outsourcing Handbook
                </span>{" "}
                that walks through everything from the basics to advanced
                strategies. Before you hire, use the guide to make the most
                informed decision possible.
              </p>
            </div>

            <Link
              href="/outsourcing-handbook"
              className={styles.handbookCta}
            >
              <span>Read Chapter 1: Outsourcing 101</span>
              <span className={styles.handbookArrow}>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
