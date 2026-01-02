import Link from "next/link";
import styles from "./FullstackExpertiseSection.module.scss";

type TechItem = {
  name: string;
  href: string;
  // optional – if you later wire real SVGs, you can use this
  icon?: string;
};

const techItems: TechItem[] = [
  { name: "Android", href: "/technologies/android" },
  { name: "Angular", href: "/technologies/angular" },
  { name: "AWS", href: "/technologies/aws" },
  { name: "C#", href: "/technologies/csharp" },
  { name: "DevOps", href: "/technologies/devops" },

  { name: "Golang", href: "/technologies/golang" },
  { name: "iOS", href: "/technologies/ios" },
  { name: "JavaScript", href: "/technologies/javascript" },
  { name: "Java", href: "/technologies/java" },
  { name: "MongoDB", href: "/technologies/mongodb" },

  { name: ".NET", href: "/technologies/dotnet" },
  { name: "Node", href: "/technologies/node" },
  { name: "PHP", href: "/technologies/php" },
  { name: "Python", href: "/technologies/python" },
  { name: "Ruby on Rails", href: "/technologies/rails" },

  { name: "React", href: "/technologies/react" },
  { name: "TypeScript", href: "/technologies/typescript" },
  { name: "Unity Engine", href: "/technologies/unity" },
  { name: "Unreal Engine", href: "/technologies/unreal" },
  { name: "Vue", href: "/technologies/vue" },
];

export default function FullstackExpertiseSection() {
  return (
    <section className={styles.section} id="fullstack-expertise">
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
            <span className={styles.labelText}>Fullstack Expertise</span>
          </div>
        </div>

        {/* Heading + copy */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.heading}>
              Hire Our Nearshore
              <br />
              Software Developers
              <br />
              to Staff Your Team
            </h2>
          </div>

          <div className={styles.headerRight}>
            <p>
              We’ve built a business around assembling talented developers who
              have mastered the frameworks and technologies that power modern
              products. You get experts who ship production-grade software, not
              just people who “know” the stack.
            </p>

            <Link href="/#contact" className={styles.primaryCta}>
              <span>Find your developers</span>
              <span className={styles.ctaArrow}>↗</span>
            </Link>
          </div>
        </div>

        {/* Tech grid */}
        <div className={styles.gridWrapper}>
          <div className={styles.grid}>
            {techItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={styles.card}
              >
                <div className={styles.cardInner}>
                  <div className={styles.cardTop}>
                    <div className={styles.iconCircle}>
                      {/* swap this for actual SVG/logo later */}
                      <span className={styles.iconGlyph}>
                        {item.icon ?? item.name[0]}
                      </span>
                    </div>
                    <span className={styles.cardArrow}>↗</span>
                  </div>
                  <span className={styles.cardName}>{item.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
