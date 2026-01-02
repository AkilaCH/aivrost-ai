import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>

        <div className={styles.left}>
          <p className={styles.eyebrow}>
            Top-Rated AI & Software Partner
          </p>

          <h1 className={styles.title}>
            Scale your AI projects with a team that feels in-house.
          </h1>

          <p className={styles.subtitle}>
            Aivrost pairs you with senior engineers and AI specialists who plug
            directly into your product team. Same time zone, same pace, zero drama.
          </p>

          <div className={styles.actions}>
            <button className={styles.primaryBtn}>
              Book a strategy call
            </button>
            <button className={styles.secondaryBtn}>
              View case studies
            </button>
          </div>

          <div className={styles.trustRow}>
            <p className={styles.trustLabel}>Trusted by teams who ship fast</p>
            <div className={styles.logoRow}>
              <span className={styles.logoPill}>Nova Labs</span>
              <span className={styles.logoPill}>Orbit Health</span>
              <span className={styles.logoPill}>Atlas Finance</span>
              <span className={styles.logoPill}>Vertex Retail</span>
            </div>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.radarCard}>
            <div className={styles.radar}>
              <div className={styles.micWrapper}>
              </div>
            </div>

            <div className={styles.radarFooter}>
              <div>
                <p className={styles.radarTitle}>Aivrost Copilot</p>
                <p className={styles.radarSubtitle}>
                  Always-on AI engineer that knows your stack.
                </p>
              </div>
              <button className={styles.chatBtn}>
                Speak with the bot
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BACKGROUND ORBS */}
      <div className={`${styles.bgOrb} ${styles.bgOrbOne}`} />
      <div className={`${styles.bgOrb} ${styles.bgOrbTwo}`} />

      {/* ANIMATED GRID OVERLAY */}
      <div className={styles.gridOverlay} />
    </section>
  );
}
