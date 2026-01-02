// components/EngagementModels.tsx
import styles from "./EngagementModels.module.scss";

type CellType = "circle" | "dash" | "none";

type Row = {
  label: string;
  staff: CellType;
  dedicated: CellType;
  pm: CellType;
};

const rows: Row[] = [
  {
    label: "Expand your team quickly",
    staff: "circle",
    dedicated: "circle",
    pm: "circle",
  },
  {
    label: "Add our developers to your team",
    staff: "circle",
    dedicated: "circle",
    pm: "dash",
  },
  {
    label: "Get a complete, dedicated team",
    staff: "dash",
    dedicated: "circle",
    pm: "circle",
  },
  {
    label: "You manage one of our teams",
    staff: "circle",
    dedicated: "circle",
    pm: "dash",
  },
  {
    label: "We handle everything",
    staff: "dash",
    dedicated: "dash",
    pm: "circle",
  },
  {
    label: "Access to our vCTO Consulting",
    staff: "circle",
    dedicated: "circle",
    pm: "circle",
  },
];

function CellIcon({ type }: { type: CellType }) {
  if (type === "circle") {
    return <span className={styles.circleIcon}>a</span>; // your “Aivrost” mark
  }
  if (type === "dash") {
    return <span className={styles.dash}>—</span>;
  }
  return null;
}

export default function EngagementModels() {
  return (
    <section id="engagement" className={styles.section}>
      <div className={styles.sectionInner}>
        {/* Top label + corners */}
        <div className={styles.sectionLabelRow}>
          <div className={styles.cornerTopLeft} />
          <div className={styles.cornerTopRight} />
          <div className={styles.labelGroup}>
            <span className={styles.labelDot} />
            <span className={styles.labelText}>Delivery Models</span>
          </div>
        </div>

        {/* Heading + copy */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.heading}>Our Engagement Models</h2>
          </div>
          <div className={styles.headerRight}>
            <p>
              No matter which model you choose, the goal is simple: give you the
              right mix of senior talent, process, and ownership. Aivrost plugs
              into your organization to deliver consistent outcomes, not just
              tickets closed.
            </p>
          </div>
        </div>

        {/* Table */}
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.firstHeader}>Delivery Models</th>
                <th>Software Staff Augmentation</th>
                <th>Dedicated Outsourced Development Team</th>
                <th>Software Project Management &amp; Delivery</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <td className={styles.rowLabel}>{row.label}</td>
                  <td className={styles.iconCell}>
                    <CellIcon type={row.staff} />
                  </td>
                  <td className={styles.iconCell}>
                    <CellIcon type={row.dedicated} />
                  </td>
                  <td className={styles.iconCell}>
                    <CellIcon type={row.pm} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* bottom corners */}
          <div className={styles.cornerBottomLeft} />
          <div className={styles.cornerBottomRight} />
        </div>
      </div>
    </section>
  );
}
