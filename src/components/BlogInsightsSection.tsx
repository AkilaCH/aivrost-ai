"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./BlogInsightsSection.module.scss";

type BlogPost = {
  title: string;
  date: string;
  excerpt: string;
  href: string;
  imageSrc: string;
};

const posts: BlogPost[] = [
  {
    title: "The AI-Orchestrated Development System",
    date: "October 23, 2025",
    excerpt:
      "Reimagining software project execution with AI-assisted planning and delivery.",
    href: "/blog/ai-orchestrated-development",
    imageSrc: "/images/blog/ai-orchestrated.jpg",
  },
  {
    title: "Inside Aivrost’s Toolkit",
    date: "October 23, 2025",
    excerpt:
      "How our internal AI tools shape better decisions and faster customer projects.",
    href: "/blog/aivrost-toolkit",
    imageSrc: "/images/blog/toolkit.jpg",
  },
  {
    title: "What Kind of AI Do You Really Need?",
    date: "October 20, 2025",
    excerpt:
      "A practical guide for founders and tech leads choosing between LLMs, RAG, and classic ML.",
    href: "/blog/what-kind-of-ai",
    imageSrc: "/images/blog/ai-guide.jpg",
  },
  {
    title: "The Logic Behind Match-3 Games",
    date: "October 20, 2025",
    excerpt:
      "How modern engines and C# make the magic work behind the scenes.",
    href: "/blog/match-three-logic",
    imageSrc: "/images/blog/match3.jpg",
  },
];

export default function BlogInsightsSection() {
  return (
    <section id="insights" className={styles.section}>
      <div className={styles.sectionInner}>
        {/* Corners */}
        <div className={styles.cornerTopLeft} />
        <div className={styles.cornerTopRight} />
        <div className={styles.cornerBottomLeft} />
        <div className={styles.cornerBottomRight} />

        {/* Label row */}
        <div className={styles.sectionLabelRow}>
          <div className={styles.labelGroup}>
            <span className={styles.labelDot} />
            <span className={styles.labelText}>Insights from our blog</span>
          </div>
        </div>

        {/* Heading + button */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.heading}>
              Software Development
              <br />
              Insights from Our Team
            </h2>
          </div>
          <div className={styles.headerRight}>
            <Link href="/blog" className={styles.moreBtn}>
              <span>More insights</span>
              <span className={styles.moreArrow}>→</span>
            </Link>
          </div>
        </div>

        {/* Posts grid */}
        <div className={styles.grid}>
          {posts.map((post) => (
            <article key={post.href} className={styles.card}>
              <Link href={post.href} className={styles.cardImageLink}>
                <div className={styles.imageWrapper}>
                  {/* Replace with real images in /public */}
                  <Image
                    src={post.imageSrc}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1024px) 260px, 50vw"
                    className={styles.image}
                  />
                  <div className={styles.imageOverlay} />
                  <div className={styles.imageBadge}>A</div>
                </div>
              </Link>

              <div className={styles.cardBody}>
                <p className={styles.date}>{post.date}</p>
                <Link href={post.href} className={styles.titleLink}>
                  <h3 className={styles.title}>{post.title}</h3>
                </Link>
                <p className={styles.excerpt}>{post.excerpt}</p>

                <Link href={post.href} className={styles.readLink}>
                  <span>Read post</span>
                  <span className={styles.readArrow}>↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
