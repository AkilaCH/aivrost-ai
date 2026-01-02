import styles from "./ClientsGrid.module.scss";

type ClientCard = {
  name: string;
  description: string;
  highlight?: boolean; 
};

const clients: ClientCard[] = [
  {
    name: "Angle Health",
    description:
      "Web application development. Designed and developed backend tooling.",
    highlight: false,
  },
  {
    name: "Discovery",
    description:
      "Developed generative AI voice assistant for gaming. Built standalone AI model.",
    highlight: true,
  },
  {
    name: "Facebook",
    description:
      "Designed, developed, and deployed automated knowledge discovery engine.",
    highlight: true,
  },
  {
    name: "FP",
    description:
      "Backend architectural design. Data engineering and application development.",
    highlight: false,
  },
  {
    name: "Imagine",
    description:
      "Application development and design. Deployment and management.",
    highlight: false,
  },
  {
    name: "Fastens",
    description:
      "Data engineering and custom development. Computer vision: super resolution.",
    highlight: false,
  },
  {
    name: "Meta",
    description:
      "Designed and developed semantic search using large language models.",
    highlight: false,
  },
  {
    name: "Ncsoft",
    description:
      "Designed and developed LiveOps and customer care solution.",
    highlight: true,
  },
  {
    name: "NGL",
    description:
      "Designed and developed AI-based operational management platform.",
    highlight: false,
  },
  {
    name: "OMG",
    description:
      "Built automated proposal generation. Streamlined RFP responses.",
    highlight: true,
  },
  {
    name: "Phaidra",
    description: "AI-driven anomaly detection for industrial systems.",
    highlight: false,
  },
  {
    name: "Twitter",
    description:
      "Designed, developed, and deployed private social media experience.",
    highlight: false,
  },
];

export default function ClientsGrid() {
  return (
    <section id="clients" className={styles.section}>
      <div className={styles.sectionInner}>

        <div className={styles.cornerTopLeft} />
        <div className={styles.cornerTopRight} />
        <div className={styles.cornerBottomLeft} />
        <div className={styles.cornerBottomRight} />

      
        <div className={styles.sectionLabelRow}>
          <div className={styles.labelGroup}>
            <span className={styles.labelDot} />
            <span className={styles.labelText}>Our Work</span>
          </div>
        </div>

    
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.heading}>A Few of Our Clients</h2>
          </div>
          <div className={styles.headerRight}>
            <p>
              A selection of teams that trust Aivrost for custom software and AI
              development. From early-stage startups to global enterprises, we
              plug into their roadmap and ship.
            </p>
          </div>
        </div>

     
        <div className={styles.grid}>
          {clients.map((client) => (
            <article key={client.name} className={styles.card}>
              <div className={styles.cardTopRow}>
                <div className={styles.logoMark}>{client.name}</div>
                {client.highlight && (
                  <button
                    type="button"
                    className={styles.externalBtn}
                    aria-label={`View more about ${client.name}`}
                  >
                    ↗
                  </button>
                )}
              </div>
              <p className={styles.cardDescription}>{client.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
