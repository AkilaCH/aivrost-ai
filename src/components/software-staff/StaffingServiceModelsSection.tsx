import styles from "./StaffingServiceModelsSection.module.scss";

type Cell = "a" | "-";

type ServiceRow = {
  label: string;
  nearshore: Cell;
  dedicated: Cell;
  management: Cell;
};

const rows: ServiceRow[] = [
  {
    label: "Expand Your Development Team",
    nearshore: "a",
    dedicated: "a",
    management: "a",
  },
  {
    label: "Staff Our Developer to Your Team",
    nearshore: "a",
    dedicated: "a",
    management: "-",
  },
  {
    label: "Hire a Dedicated Team of Our Developers",
    nearshore: "a",
    dedicated: "a",
    management: "-",
  },
  {
    label: "We Manage Everything and Deliver",
    nearshore: "-",
    dedicated: "a",
    management: "a",
  },
  {
    label: "Gain Access to Our vCTO Consultants",
    nearshore: "a",
    dedicated: "a",
    management: "a",
  },
];

export default function StaffingServiceModelsSection() {
  return (
    <section className={styles.section} id="service-models">
      <div className={styles.sectionInner}>
        {/* Label row */}
        <div className={styles.labelRow}>
          <div className={styles.labelGroup}>
            <span className={styles.labelDot} />
            <span className={styles.labelText}>Service Models</span>
          </div>
        </div>

        {/* Heading + copy */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.heading}>
              Why Hire Us for
              <br />
              Software Staff
              <br />
              Augmentation
            </h2>
          </div>
          <div className={styles.headerRight}>
            <p>
              You gain immediate access to experienced developers and tech
              talent who work alongside your in-house team, filling specific
              roles as needed while you stay in control.
            </p>
            <p>
              By partnering with nearshore engineers, you can scale quickly,
              reduce costs, and minimize time zone friction—leading to better
              delivery and smoother collaboration.
            </p>
          </div>
        </div>

        {/* Table card */}
        <div className={styles.tableCard}>
          <div className={styles.tableInner}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.firstHeader}>
                    Our Engagement
                    <br />
                    Service Models
                  </th>
                  <th className={styles.primaryHeader}>
                    Nearshore Software Staff
                    <br />
                    Augmentation
                  </th>
                  <th className={styles.secondaryHeader}>
                    Dedicated
                    <br />
                    Development Team
                  </th>
                  <th className={styles.secondaryHeader}>
                    Software Project
                    <br />
                    Management &amp; Delivery
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label}>
                    <td className={styles.rowLabel}>{row.label}</td>
                    <td>{renderCell(row.nearshore)}</td>
                    <td>{renderCell(row.dedicated)}</td>
                    <td>{renderCell(row.management)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

function renderCell(value: Cell) {
  if (value === "a") {
    return <span className={styles.checkIcon}>a</span>;
  }
  return <span className={styles.dash}>—</span>;
}
