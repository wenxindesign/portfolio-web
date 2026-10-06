import styles from "./BusinessTriggerDiagram.module.css";

/**
 * Business Trigger — Competitive Landscape diagram
 * Inline React component (no iframe) for predictable sizing.
 */
export default function BusinessTriggerDiagram() {
  return (
    <div className={styles.root}>
      {/* Left: Table */}
      <div className={styles.left}>
        <div className={styles.grid}>
          {/* Header row */}
          <div className={styles.corner} />
          <div className={styles.colHeader}>
            <h2>Editing</h2>
          </div>
          <div className={styles.colHeader}>
            <h2>Analytics</h2>
          </div>
          <div className={styles.colHeader}>
            <h2>Optimization</h2>
          </div>

          {/* Products */}
          <div className={styles.rowLabel}>Products</div>
          <div className={styles.cell}>
            <div className={styles.competitorsCell}>
              <span className={styles.compPill}>
                <svg className={styles.brandIcon} viewBox="0 0 16 16">
                  <rect rx="3" width="16" height="16" fill="#00CACD" />
                  <path d="M5 4.5v7l6-3.5z" fill="#fff" />
                </svg>
                Capcut
              </span>
              <span className={styles.compPill}>
                <svg className={styles.brandIcon} viewBox="0 0 16 16">
                  <rect rx="3" width="16" height="16" fill="#4263EB" />
                  <path d="M4 5h3v6H4zM9 5h3v6H9z" fill="#fff" />
                </svg>
                Descript
              </span>
            </div>
          </div>
          <div className={styles.cell}>
            <div className={styles.competitorsCell}>
              <span className={styles.compPill}>
                <svg className={styles.brandIcon} viewBox="0 0 16 16">
                  <rect rx="3" width="16" height="16" fill="#010101" />
                  <path
                    d="M10.3 6.5c.8.5 1.7.8 2.7.8V5.5c-.5 0-1-.1-1.5-.4-.4-.3-.8-.7-1-1.1H9v6.2c0 .7-.6 1.3-1.3 1.3S6.4 10.9 6.4 10.2s.6-1.3 1.3-1.3c.1 0 .3 0 .4.1V7c-1.3 0-2.4 1-2.4 2.3S6.4 11.5 7.7 11.5 10.1 10.5 10.1 9.2V6.5h.2z"
                    fill="#fff"
                  />
                </svg>
                TikTok Analytics
              </span>
              <span className={styles.compPill}>
                <svg className={styles.brandIcon} viewBox="0 0 16 16">
                  <rect rx="3" width="16" height="16" fill="#FF0000" />
                  <path d="M6.5 5.5l4 2.5-4 2.5z" fill="#fff" />
                </svg>
                YouTube Studio
              </span>
            </div>
          </div>
          <div className={styles.cell}>
            <div className={styles.competitorsCell}>
              <span className={styles.compPill}>
                <svg className={styles.brandIcon} viewBox="0 0 16 16">
                  <rect rx="3" width="16" height="16" fill="#FF8C00" />
                  <path d="M4 5.5l3 2.5-3 2.5zM8 5.5h4v5H8z" fill="#fff" />
                </svg>
                VidIQ
              </span>
              <span className={styles.compPill}>
                <svg className={styles.brandIcon} viewBox="0 0 16 16">
                  <rect rx="3" width="16" height="16" fill="#37B24D" />
                  <path
                    d="M4 8l3 3 5-6"
                    stroke="#fff"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                TubeBuddy
              </span>
            </div>
          </div>

          {/* Core Strength */}
          <div className={styles.rowLabel}>Core Strength</div>
          <div className={styles.cell}>
            <span className={styles.iconCheck}>
              <svg viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8.5L6.5 12L13 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className={`${styles.cellText} ${styles.cellTextHas}`}>
              Create
            </span>
          </div>
          <div className={styles.cell}>
            <span className={styles.iconCheck}>
              <svg viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8.5L6.5 12L13 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className={`${styles.cellText} ${styles.cellTextHas}`}>
              Measure
            </span>
          </div>
          <div className={styles.cell}>
            <span className={styles.iconCheck}>
              <svg viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8.5L6.5 12L13 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className={`${styles.cellText} ${styles.cellTextHas}`}>
              Suggest
            </span>
          </div>

          {/* Missing row 1 */}
          <div className={styles.rowLabel}>Missing</div>
          <div className={`${styles.cell} ${styles.gapCell}`}>
            <span className={`${styles.cellText} ${styles.cellTextMissing}`}>
              Understand
            </span>
          </div>
          <div className={`${styles.cell} ${styles.gapCell}`}>
            <span className={`${styles.cellText} ${styles.cellTextMissing}`}>
              Explain why
            </span>
          </div>
          <div className={`${styles.cell} ${styles.gapCell}`}>
            <span className={`${styles.cellText} ${styles.cellTextMissing}`}>
              Context-aware
            </span>
          </div>

          {/* Missing row 2 */}
          <div className={styles.rowLabel}>Missing</div>
          <div className={`${styles.cell} ${styles.gapCell}`}>
            <span className={`${styles.cellText} ${styles.cellTextMissing}`}>
              Improve
            </span>
          </div>
          <div className={`${styles.cell} ${styles.gapCell}`}>
            <span className={`${styles.cellText} ${styles.cellTextMissing}`}>
              Guide action
            </span>
          </div>
          <div className={`${styles.cell} ${styles.gapCell}`}>
            <span className={`${styles.cellText} ${styles.cellTextMissing}`}>
              End-to-end flow
            </span>
          </div>
        </div>
      </div>

      {/* Right: Insight cards */}
      <div className={styles.right}>
        <div className={`${styles.insightItem} ${styles.insightGap}`}>
          <div className={styles.insightIcon}>
            <svg viewBox="0 0 12 12" fill="none">
              <path
                d="M6 3v3.5M6 8.5h.01"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className={styles.insightText}>
            <div className={styles.insightLabel}>Market Gap</div>
            <p>
              An opportunity to{" "}
              <strong>unify editing, analytics, and optimization</strong> into a
              single system that helps creators move from{" "}
              <strong>data → insight → action</strong>.
            </p>
          </div>
        </div>
        <div className={`${styles.insightItem} ${styles.insightOpp}`}>
          <div className={styles.insightIcon}>
            <svg viewBox="0 0 12 12" fill="none">
              <path
                d="M6 2v8M2 6h8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className={styles.insightText}>
            <div className={styles.insightLabel}>Opportunity</div>
            <p>
              <strong>Optimization should extend beyond editing</strong> — into
              a continuous workflow
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
