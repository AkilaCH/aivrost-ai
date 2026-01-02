import Link from "next/link";
import styles from "./SoftwareStaffingHero.module.scss";

export default function SoftwareStaffingHero() {
  return (
    <section className={styles.hero}>
      {/* grid-ish background overlay */}
      <div className={styles.gridOverlay} />

      <div className={styles.inner}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/" className={styles.breadcrumbLink}>
            Home
          </Link>
          <span className={styles.breadcrumbSeparator}>›</span>
          <span className={styles.breadcrumbCurrent}>
            Software Staff Augmentation
          </span>
        </div>

        {/* Dark content panel */}
        <div className={styles.panel}>
          <p className={styles.eyebrow}>Nearshore Software Staff Augmentation</p>

          <h1 className={styles.heading}>
            Scale your team with our
            <br />
            nearshore software
            <br />
            augmentation services
          </h1>

          <p className={styles.body}>
            Hire Aivrost for your nearshore software staff augmentation needs.
            Gain access to a diverse pool of skilled software engineers with deep
            experience across frameworks, data, and AI. Add mid–senior developers
            who can plug into your roadmap and ship from day one.
          </p>

          <button className={styles.cta}>
            <span>Scale your team</span>
            <span className={styles.ctaArrow}>→</span>
          </button>
        </div>
      </div>

      {/* Floating icon on the right */}
      <div className={styles.floatingIcon}>
        <div className={styles.iconCircle}>
          {/* simple placeholder glyph – swap for an SVG later if you want */}
          <span className={styles.iconGlyph}>🧑‍💻</span>
        </div>
      </div>
    </section>
  );
}
