import styles from "./Logoslider.module.scss";

export default function TrustedBy() {
  return (
    <section className={styles.trustedSection}>
      <div className={styles.trustedInner}>

        <div className={styles.logoStrip}>
          <div className={styles.logoItem}>
            <span className={styles.logoMetaIcon}>∞</span>
            <span className={styles.logoText}>Meta</span>
          </div>

          <div className={styles.logoItem}>
            <span className={styles.logoText}>OMG</span>
            <span className={styles.logoSub}>Omnicom MediaGroup</span>
          </div>

          <div className={styles.logoItem}>
            <span className={styles.logoText}>United</span>
            <span className={styles.logoSub}>Healthcare</span>
          </div>

          <div className={styles.logoItem}>
            <span className={styles.logoText}>
              Wolters
              <br />
              Kluwer
            </span>
          </div>

          <div className={styles.logoItem}>
            <span className={styles.logoHorse}>♞</span>
            <span className={styles.logoText}>zynga</span>
          </div>
        </div>
      </div>
    </section>
  );
}
