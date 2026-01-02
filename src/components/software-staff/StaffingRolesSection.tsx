import Link from "next/link";
import styles from "./StaffingRolesSection.module.scss";

const roles = [
  "Software Developer",
  "Software Architect",
  "Project Manager",
  "QA Engineer",
  "Data Engineer",
  "DevOps Engineer",
  "Business Analyst",
  "UI/UX Designer",
  "Mobile App Developer",
  "Data Analyst",
];

export default function StaffingRolesSection() {
  return (
    <section className={styles.section} id="staffing-roles">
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
            <span className={styles.labelText}>Roles</span>
          </div>
        </div>

        {/* Main content */}
        <div className={styles.contentRow}>
          {/* Left copy */}
          <div className={styles.left}>
            <h2 className={styles.heading}>
              Augment Your
              <br />
              Software
              <br />
              Development Team
              <br />
              with Us
            </h2>

            <div className={styles.copy}>
              <p>
                We keep a strong bench of experienced, battle-tested engineers
                ready to plug into your roadmap.
              </p>
              <p>
                Our developers bring deep domain expertise to help you modernize,
                innovate, and maintain critical applications without slowing
                down day-to-day delivery.
              </p>
              <p>
                You get consistent outcomes and predictable velocity, no matter
                how complex the software challenge.
              </p>
            </div>
          </div>

          {/* Right: map + role tiles */}
          <div className={styles.right}>
            <div className={styles.mapLayer}>
              <p className={styles.mapHeading}>
                Add the roles you
                <br />
                need from Aivrost
              </p>
            </div>

            <div className={styles.rolesGrid}>
              {roles.map((role) => (
                <Link
                  key={role}
                  href="/#contact"
                  className={styles.roleCard}
                >
                  <span className={styles.roleLabel}>{role}</span>
                  <span className={styles.roleArrow}>↗</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

