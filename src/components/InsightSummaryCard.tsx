import styles from "./HifiStatic.module.css";

/**
 * Static Insight Summary — the system's verdict for a video.
 * Two variants show the same rule engine reaching different conclusions:
 *   "good"  → LeBron Game-Winner, 72, one strength + one issue
 *   "below" → Lakers vs Celtics Preview, 55, two issues, no strength
 * Inline React, no animation. Wrap in `.not-prose`.
 */

type Variant = "good" | "below";

const DATA: Record<
  Variant,
  {
    score: number;
    grade: string;
    overall: string;
    findings: { kind: "strength" | "issue"; text: React.ReactNode }[];
    tags: { tone: "green" | "orange"; text: string }[];
  }
> = {
  good: {
    score: 72,
    grade: "Good",
    overall: "Good · Performing above account avg",
    findings: [
      { kind: "strength", text: <><strong>Strong views and engagement</strong> on game-winner reaction (+22% vs account avg)</> },
      { kind: "issue", text: <><strong>Mid-video drop-off at 0:23</strong> lowering completion rate by 18%</> },
    ],
    tags: [
      { tone: "green", text: "↑ Views +22%" },
      { tone: "green", text: "↑ Engagement +5%" },
      { tone: "orange", text: "↓ Completion −8%" },
    ],
  },
  below: {
    score: 55,
    grade: "Below Average",
    overall: "Below similar-creator benchmark · multiple structural issues",
    findings: [
      { kind: "issue", text: <><strong>Weak hook</strong> — retention drops 35% in the first 3 seconds</> },
      { kind: "issue", text: <><strong>Premature drop-off at 0:05</strong> — viewers leave before the matchup tease delivers</> },
    ],
    tags: [
      { tone: "orange", text: "↓ Views −38%" },
      { tone: "orange", text: "↓ Completion −19%" },
      { tone: "orange", text: "↓ Engagement −2.8%" },
    ],
  },
};

export default function InsightSummaryCard({
  variant = "good",
  compact = false,
  label,
}: {
  variant?: Variant;
  /** tighter padding for side-by-side use */
  compact?: boolean;
  /** optional caption shown in the header instead of the generic title */
  label?: string;
}) {
  const d = DATA[variant];
  const below = variant === "below";

  return (
    <div
      className={`${styles.root} ${compact ? styles.rootCompact : ""}`}
      role="img"
      aria-label={`Insight summary: ${d.grade}, ${d.score} out of 100. ${d.overall}.`}
    >
      <div className={styles.header}>
        <span className={styles.title}>{label ?? "Insight Summary"}</span>
        <span className={styles.tag}>Insight</span>
      </div>

      <div className={styles.card}>
        <div className={styles.overallRow}>
          <div className={styles.scoreBlock}>
            <svg width="58" height="58" viewBox="0 0 58 58" className={styles.ring} aria-hidden>
              <circle cx="29" cy="29" r="23" fill="none" stroke="#26262F" strokeWidth="4" />
              <circle
                cx="29" cy="29" r="23" fill="none" strokeWidth="4" strokeLinecap="round"
                pathLength={100}
                style={{ stroke: "#A78BFA", strokeDasharray: "100", strokeDashoffset: String(100 - d.score) }}
                transform="rotate(-90 29 29)"
              />
              <text x="29" y="33" textAnchor="middle" className={styles.ringNum}>{d.score}</text>
            </svg>
            <div>
              <div className={styles.scoreLbl}>Performance Score</div>
              <div className={`${styles.scoreGrade} ${below ? styles.scoreGradeBelow : ""}`}>{d.grade}</div>
              <div className={styles.scoreSub}>{d.score} / 100</div>
            </div>
          </div>
          <div className={styles.overallText}>
            <span className={styles.overallLbl}>Overall</span>
            <span className={`${styles.overallVal} ${below ? styles.overallValBelow : ""}`}>{d.overall}</span>
          </div>
        </div>

        <div className={`${styles.findings} ${compact ? styles.findingsStack : ""}`}>
          {d.findings.map((f, i) => (
            <div key={i} className={styles.finding}>
              <span className={`${styles.badge} ${f.kind === "strength" ? styles.badgeStrength : styles.badgeIssue}`}>
                {f.kind === "strength" ? "Strength" : "Issue"}
              </span>
              <p className={styles.findingText}>{f.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.tags}>
          {d.tags.map((t) => (
            <span key={t.text} className={`${styles.pill} ${t.tone === "green" ? styles.pillGreen : styles.pillOrange}`}>
              {t.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
