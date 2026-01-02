"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.scss";

type NavItem = {
  id: string;
  label: string;
  href?: string;
};

type MegaLink = {
  label: string;
  href: string;
};

type MegaColumn = {
  items: MegaLink[];
  cta?: MegaLink;
};

const navLinks: NavItem[] = [
  { id: "services", label: "Services", href: "#services" },
  { id: "technologies", label: "Technologies", href: "#technologies" },
  { id: "industries", label: "Industries", href: "#industries" },
  { id: "company", label: "Company", href: "#company" },
  { id: "ai-tools", label: "AI Tools", href: "#ai-tools" },
];

const megaMenus: Record<string, MegaColumn[]> = {
  // SERVICES (same as before)
  services: [
    {
      items: [
        { label: "Software Staffing", href: "/services/software-staffing" },
        { label: "Dedicated Team", href: "#services-dedicated-team" },
        { label: "Project Management", href: "#services-project-mgmt" },
        { label: "Virtual CTO", href: "#services-virtual-cto" },
      ],
      cta: { label: "All Nearshore Services", href: "#services" },
    },
    {
      items: [
        { label: "Artificial Intelligence", href: "#services-ai" },
        { label: "Data Engineering", href: "#services-data" },
        { label: "AI Chatbots", href: "#services-chatbots" },
        { label: "Cloud Services", href: "#services-cloud" },
      ],
      cta: { label: "All Custom Software Solutions", href: "#services" },
    },
    {
      items: [
        { label: "Custom Software Development", href: "#services-custom-dev" },
        { label: "Web Application Development", href: "#services-web-apps" },
        { label: "Mobile Development", href: "#services-mobile" },
        { label: "Game Development", href: "#services-games" },
      ],
    },
  ],

  // TECHNOLOGIES mega menu
  technologies: [
    {
      items: [
        { label: ".NET", href: "#tech-dotnet" },
        { label: "Angular", href: "#tech-angular" },
        { label: "Golang", href: "#tech-golang" },
        { label: "PHP", href: "#tech-php" },
        { label: "Ruby on Rails", href: "#tech-rails" },
        { label: "Unreal Engine", href: "#tech-unreal" },
      ],
      cta: { label: "All Technologies", href: "#technologies" },
    },
    {
      items: [
        { label: "AWS", href: "#tech-aws" },
        { label: "C#", href: "#tech-csharp" },
        { label: "Java", href: "#tech-java" },
        { label: "Python", href: "#tech-python" },
        { label: "TypeScript", href: "#tech-typescript" },
        { label: "Vector Databases", href: "#tech-vector-db" },
      ],
    },
    {
      items: [
        { label: "Android", href: "#tech-android" },
        { label: "DevOps", href: "#tech-devops" },
        { label: "Node", href: "#tech-node" },
        { label: "React", href: "#tech-react" },
        { label: "Unity Engine", href: "#tech-unity" },
        { label: "iOS", href: "#tech-ios" },
      ],
      cta: { label: "All Developers for Hire", href: "#developers" },
    },
    {
      items: [
        { label: "Airflow", href: "#tech-airflow" },
        { label: "Databricks", href: "#tech-databricks" },
        { label: "Firebase", href: "#tech-firebase" },
        { label: "Google Cloud", href: "#tech-gcp" },
        { label: "LLaMA", href: "#tech-llama" },
        { label: "Next.js", href: "#tech-nextjs" },
        { label: "Redshift", href: "#tech-redshift" },
        { label: "Snowflake", href: "#tech-snowflake" },
      ],
    },
    {
      items: [
        { label: "Azure", href: "#tech-azure" },
        { label: "Docker", href: "#tech-docker" },
        { label: "Flutter", href: "#tech-flutter" },
        { label: "Jenkins", href: "#tech-jenkins" },
        { label: "Mistral", href: "#tech-mistral" },
        { label: "PyTorch", href: "#tech-pytorch" },
        { label: "Rust", href: "#tech-rust" },
        { label: "Tableau", href: "#tech-tableau" },
      ],
    },
    {
      items: [
        { label: "Cohere", href: "#tech-cohere" },
        { label: "Elastic", href: "#tech-elastic" },
        { label: "Go", href: "#tech-go" },
        { label: "Kubernetes", href: "#tech-k8s" },
        { label: "MongoDB", href: "#tech-mongo" },
        { label: "React Native", href: "#tech-react-native" },
        { label: "Scala", href: "#tech-scala" },
        { label: "Terraform", href: "#tech-terraform" },
      ],
    },
  ],

  // INDUSTRIES mega menu
  industries: [
    {
      items: [
        { label: "Banking", href: "#ind-banking" },
        { label: "Enterprise", href: "#ind-enterprise" },
        { label: "Healthcare", href: "#ind-healthcare" },
        { label: "Manufacturing", href: "#ind-manufacturing" },
        { label: "SaaS", href: "#ind-saas" },
      ],
      cta: { label: "All Industries", href: "#industries" },
    },
    {
      items: [
        { label: "E-commerce", href: "#ind-ecommerce" },
        { label: "Financial Software", href: "#ind-financial" },
        { label: "Hospitality", href: "#ind-hospitality" },
        {
          label: "Media & Entertainment",
          href: "#ind-media",
        },
        { label: "Telemedicine", href: "#ind-telemed" },
      ],
    },
    {
      items: [
        { label: "Education", href: "#ind-education" },
        { label: "Fintech", href: "#ind-fintech" },
        { label: "Insurance", href: "#ind-insurance" },
        { label: "Retail", href: "#ind-retail" },
      ],
    },
  ],

  // COMPANY mega menu
  company: [
    {
      items: [
        { label: "About Us", href: "#company-about" },
        { label: "Awards", href: "#company-awards" },
        { label: "Join Our Team", href: "#company-careers" },
      ],
    },
    {
      items: [
        { label: "Clients", href: "#company-clients" },
        { label: "Blog", href: "#company-blog" },
      ],
    },
    {
      items: [
        { label: "Case Studies", href: "#company-case-studies" },
        { label: "Handbook", href: "#company-handbook" },
      ],
    },
  ],

  // AI TOOLS mega menu
  "ai-tools": [
    {
      items: [
        { label: "Charlibot", href: "#ai-charlibot" },
        { label: "AI Schema Generator", href: "#ai-schema-generator" },
        { label: "Project Pricing Estimator", href: "#ai-pricing" },
        { label: "AI Software Spec Writer", href: "#ai-spec-writer" },
      ],
      cta: { label: "All AI Tools", href: "#ai-tools" },
    },
    {
      items: [
        { label: "Valkyrie", href: "#ai-valkyrie" },
        { label: "AI Readiness Assessment", href: "#ai-readiness" },
        { label: "AI Road Map", href: "#ai-roadmap" },
      ],
    },
  ],
};


export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMegaId, setOpenMegaId] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (item: NavItem) => {
    const hasMega = !!megaMenus[item.id];

    if (hasMega) {
      setOpenMegaId((prev) => (prev === item.id ? null : item.id));
      return;
    }

    if (item.href) {
      const el = document.querySelector(item.href);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`${styles.navWrapper} ${
        isScrolled ? styles.navWrapperScrolled : ""
      }`}
    >
      <div
        className={styles.desktopShell}
        onMouseLeave={() => setOpenMegaId(null)}
      >
        <div className={styles.navInner}>
          <Link href="/" className={styles.logo}>
            aivrost
          </Link>

          <nav className={styles.desktopNav} aria-label="Main navigation">
            {navLinks.map((item) => {
              const hasMega = !!megaMenus[item.id];
              const isOpen = openMegaId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.navItem} ${
                    isOpen ? styles.navItemActive : ""
                  }`}
                  onMouseEnter={() => hasMega && setOpenMegaId(item.id)}
                  onClick={() => handleNavClick(item)}
                  aria-expanded={hasMega ? isOpen : undefined}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <Link href="#contact" className={styles.contactBtn}>
            <span>Contact</span>
            <span className={styles.contactArrow}>→</span>
          </Link>

          <button
            type="button"
            className={styles.mobileToggle}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            <span className={styles.bar} />
            <span className={styles.bar} />
          </button>
        </div>

        {openMegaId && megaMenus[openMegaId] && (
          <div className={styles.megaMenu}>
            <div className={styles.megaInner}>
              {megaMenus[openMegaId].map((col, colIndex) => (
                <div key={colIndex} className={styles.megaColumn}>
                  <ul className={styles.megaList}>
                    {col.items.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href} className={styles.megaItem}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {col.cta && (
                    <Link href={col.cta.href} className={styles.megaCta}>
                      <span>{col.cta.label}</span>
                      <span className={styles.megaArrow}>↗</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {mobileOpen && (
        <nav className={styles.mobileNav} aria-label="Mobile navigation">
          {navLinks.map((item) => (
            <Link
              key={item.id}
              href={item.href ?? "#"}
              className={styles.mobileNavItem}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#contact"
            className={styles.mobileContactBtn}
            onClick={() => setMobileOpen(false)}
          >
            Contact →
          </Link>
        </nav>
      )}
    </header>
  );
}
