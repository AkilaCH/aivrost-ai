import Link from "next/link";
import styles from "./Footer.module.scss";

const footerColumns = [
  {
    heading: "Services",
    links: [
      "Dedicated Teams",
      "Software Staffing",
      "Project Management",
      "Virtual CTO",
      "Chatbot",
      "Enterprise Search",
    ],
  },
  {
    heading: "Expertise",
    links: [
      "Artificial Intelligence",
      "Custom Software Development",
      "Web Application Development",
      "Mobile Development",
      "AI Chatbots",
      "Data Engineering",
      "Cloud Services",
      "All Technologies",
      "All Software Skills",
      "Industry Expertise",
    ],
  },
  {
    heading: "About",
    links: [
      "Clients",
      "Join Us",
      "Values",
      "About Us",
      "Awards",
      "Referral Program",
    ],
  },
  {
    heading: "Resources",
    links: [
      "Outsourcing Handbook",
      "Why Outsource",
      "Why Nearshore",
      "Insights",
      "Newsletter",
      "Tools",
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      {/* TOP BLUE CTA STRIP */}
      <section className={styles.ctaStrip}>
        <div className={styles.ctaInner}>
          <div className={styles.ctaLeft}>
            <h2 className={styles.ctaHeading}>
              Top-Rated
              <br />
              Software Development
              <br />
              Company
            </h2>
          </div>

          <div className={styles.ctaRight}>
            <h3 className={styles.ctaSubheading}>Ready to Get Started?</h3>
            <p className={styles.ctaBody}>
              Get consistent results. Collaborate in real-time.
              <br />
              Build intelligent products with Aivrost at your side.
            </p>
            <Link href="#contact" className={styles.ctaButton}>
              <span>Schedule a call</span>
              <span className={styles.ctaArrow}>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* MAIN DARK FOOTER */}
      <section className={styles.footerMain}>
        <div className={styles.footerInner}>
          {/* Brand + contact */}
          <div className={styles.brandBlock}>
            <div className={styles.logo}>aivrost</div>
            <p className={styles.location}>Colombo, SL</p>
            <Link href="tel:+14156107002" className={styles.phone}>
              415.610.7002
            </Link>

            <div className={styles.socialRow}>
              <Link href="https://twitter.com" className={styles.socialIcon}>
                X
              </Link>
              <Link href="https://linkedin.com" className={styles.socialIcon}>
                in
              </Link>
              <Link href="https://github.com" className={styles.socialIcon}>
                gh
              </Link>
              <Link href="https://wa.me" className={styles.socialIcon}>
                wa
              </Link>
            </div>

            <Link href="/security" className={styles.socLink}>
              <span>We are SOC 2 compliant. Learn more</span>
              <span className={styles.socArrow}>↗</span>
            </Link>
          </div>

          {/* Nav columns */}
          <div className={styles.columnsWrapper}>
            {footerColumns.map((col) => (
              <div key={col.heading} className={styles.column}>
                <h4 className={styles.columnHeading}>{col.heading}</h4>
                <ul className={styles.columnList}>
                  {col.links.map((item) => (
                    <li key={item}>
                      <Link href="#" className={styles.columnLink}>
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copy}>
            Copyright © {year} Aivrost. All rights reserved{" "}
            <span className={styles.separator}>|</span>{" "}
            <Link href="/privacy" className={styles.copyLink}>
              Privacy Policy
            </Link>
          </p>
        </div>
      </section>
    </footer>
  );
}
