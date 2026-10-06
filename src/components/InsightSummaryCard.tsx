import styles from "./HifiStatic.module.css";

/**
 * Static Insight Summary — the system's verdict for the 72-score video:
 * overall grade, one strength, one issue, and the metric tags behind them.
 * Inline React, no animation. Wrap in `.not-prose`.
 */
export default function InsightSummaryCard() {
  return (
    <div className={styles.root} role="img" aria-label="Insight summary: Good, performing above account average. Strength: strong views and engagement. Issue: mid-video drop-off at 0:23 lowering completion rate.">
      <div className={styles.header}>
        <span className={styles.title}>Insight Summary</span>
        <span className={styles.tag}>Insight</span>
      </div>

      <div className={styles.card}>
        {/* overall row */}
        <div className={styles.overallRow}>
          <div className={styles.scoreBlock}>
            <svg width="58" height="58" viewBox="0 0 58 58" className={styles.ring} aria-hidden>
              <defs>
                <linearGradient id="is-ringGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#C084FC" />
                </linearGradient>
              </defs>
              <circle cx="29" cy="29" r="23" fill="none" stroke="#26262F" strokeWidth="4" />
              <circle
                cx="29" cy="29" r="23" fill="none" stroke="url(#is-ringGrad)" strokeWidth="4" strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 23}
                strokeDashoffset={2 * Math.PI * 23 * (1 - 72 / 100)}
                transform="rotate(-90 29 29)"
              />
              <text x="29" y="33" textAnchor="middle" className={styles.ringNum}>72</text>
            </svg>
            <div>
              <div className={styles.scoreLbl}>Performance Score</div>
              <div className={styles.scoreGrade}>Good</div>
              <div className={styles.scoreSub}>72 / 100</div>
            </div>
          </div>
          <div className={styles.overallText}>
            <span className={styles.overallLbl}>Overall</span>
            <span className={styles.overallVal}>Good · Performing above account avg</span>
          </div>
        </div>

        {/* findings */}
        <div className={styles.findings}>
          <div className={styles.finding}>
            <span className={`${styles.badge} ${styles.badgeStrength}`}>Strength</span>
            <p className={styles.findingText}>
              <strong>Strong views and engagement</strong> on game-winner reaction (+22% vs account avg)
            </p>
          </div>
          <div className={styles.finding}>
            <span className={`${styles.badge} ${styles.badgeIssue}`}>Issue</span>
            <p className={styles.findingText}>
              <strong>Mid-video drop-off at 0:23</strong> lowering completion rate by 18%
            </p>
          </div>
        </div>

        {/* tags */}
        <div className={styles.tags}>
          <span className={`${styles.pill} ${styles.pillGreen}`}>↑ Views +22%</span>
          <span className={`${styles.pill} ${styles.pillGreen}`}>↑ Engagement +5%</span>
          <span className={`${styles.pill} ${styles.pillOrange}`}>↓ Completion −8%</span>
        </div>
      </div>
    </div>
  );
}
