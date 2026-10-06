import styles from "./DiagnosisModelDiagram.module.css";

/**
 * Pain Point Breakdown → Diagnosis Model.
 * 4 rows (sub pain points / ideation direction / user mental model / ideas & functions)
 * × 3 columns (Outcome / Structure / Context). Inline React + CSS Module; wrap in `.not-prose`.
 */

const COLUMNS = [
  {
    key: "outcome",
    title: "Outcome confusion",
    sub: "Lack of a benchmark for performance evaluation",
    pains: [
      "Unsure whether reach / impressions are normal",
      "Unsure whether engagement is healthy",
      "Unsure whether the content drives conversion",
    ],
    ideation: { label: "Data-centric", items: ["Add more metrics", "Show more detailed dashboards", "Provide trend analysis"] },
    mental: ["Did this video perform well or not?"],
    functionTitle: "Outcome Analysis",
    functions: ["Post-publishing performance analysis", "Views · Completion · Engagement", "Conversion / growth change"],
  },
  {
    key: "structure",
    title: "Structural uncertainty",
    sub: "Lack of structural diagnosis of content quality",
    pains: [
      "Low views but unclear why",
      "Unsure whether the video length is appropriate",
      "Wants analysis on content quality and emotional tone",
    ],
    ideation: { label: "AI-driven", items: ["AI-generated insights", "Automatic suggestions", "Predictive performance modeling"] },
    mental: ["Why did it perform this way?"],
    functionTitle: "Structural Diagnosis",
    functions: [
      "Retention curve analysis",
      "Drop-off point detection",
      "Hook strength",
      "Video length fit",
      "Sentiment analysis (comments)",
      "UGC engagement rate",
    ],
  },
  {
    key: "context",
    title: "Contextual gap",
    sub: "No comparison across account and platform environments",
    pains: [
      "Unsure whether it matches the target audience",
      "Unsure how it compares with account history",
      "Unsure whether it suits different platforms",
    ],
    ideation: { label: "Structure-driven", items: ["Break performance into layers", "Connect metrics to video structure", "Compare across context"] },
    mental: ["Is this really bad?", "Compared to what?"],
    functionTitle: "Contextual Benchmark",
    functions: [
      "Account match analysis",
      "Similar video comparison",
      "Historical average comparison",
      "Platform average comparison",
      "Target audience alignment",
    ],
  },
] as const;

const ROWS = [
  { key: "pains", label: "Sub pain points" },
  { key: "ideation", label: "Pain-point-centric ideation" },
  { key: "mental", label: "User mental model" },
  { key: "functions", label: "Ideas & functions" },
] as const;

export default function DiagnosisModelDiagram() {
  return (
    <div className={styles.root} role="table" aria-label="Pain point breakdown leading to the three-layer diagnosis model">
      {/* header row */}
      <div className={styles.corner} />
      {COLUMNS.map((c) => (
        <div key={c.key} className={styles.colHeader} role="columnheader">
          <div className={styles.colTitle}>{c.title}</div>
          <div className={styles.colSub}>{c.sub}</div>
        </div>
      ))}

      {/* row: sub pain points */}
      <div className={styles.rowLabel}>{ROWS[0].label}</div>
      {COLUMNS.map((c) => (
        <div key={c.key} className={styles.cell}>
          <ul className={styles.list}>
            {c.pains.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      ))}

      {/* row: ideation direction */}
      <div className={styles.rowLabel}>{ROWS[1].label}</div>
      {COLUMNS.map((c) => (
        <div key={c.key} className={styles.cell}>
          <div className={styles.ideationLabel}>{c.ideation.label}</div>
          <ul className={styles.list}>
            {c.ideation.items.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      ))}

      {/* row: user mental model */}
      <div className={styles.rowLabel}>{ROWS[2].label}</div>
      {COLUMNS.map((c) => (
        <div key={c.key} className={styles.cell}>
          {c.mental.map((q) => (
            <p key={q} className={styles.question}>{q}</p>
          ))}
        </div>
      ))}

      {/* row: ideas & functions (highlighted) */}
      <div className={`${styles.rowLabel} ${styles.rowLabelLast}`}>{ROWS[3].label}</div>
      {COLUMNS.map((c) => (
        <div key={c.key} className={`${styles.cell} ${styles.cellLast}`}>
          <div className={styles.fnCard}>
            <div className={styles.fnTitle}>{c.functionTitle}</div>
            <ul className={styles.fnList}>
              {c.functions.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
