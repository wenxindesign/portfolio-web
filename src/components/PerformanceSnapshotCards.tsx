import styles from "./PerformanceSnapshotCards.module.css";

/**
 * Static Performance Snapshot — the five outcome metrics from the MVP, rendered as
 * an inline React component (no iframe, no animation). Wrap in `.not-prose`.
 */
const METRICS = [
  { label: "Views", value: "87.9K", delta: "+12%", dir: "up", note: "vs last video" },
  { label: "Completion Rate", value: "43%", delta: "−5%", dir: "down", note: "vs last video" },
  { label: "Engagement Rate", value: "6.2%", delta: "+1.1%", dir: "up", note: "vs last video" },
  { label: "Growth Indicator", value: "+2.1K", delta: "", dir: "neutral", note: "Followers gained" },
  { label: "Avg Watch", value: "58%", delta: "", dir: "accent", note: "see retention curve ↓" },
] as const;

export default function PerformanceSnapshotCards() {
  return (
    <div className={styles.root} role="img" aria-label="Performance snapshot: views 87.9K, completion 43%, engagement 6.2%, +2.1K followers, 58% average watch">
      <div className={styles.header}>
        <span className={styles.title}>Performance Snapshot</span>
        <span className={styles.tag}>Outcome</span>
      </div>
      <div className={styles.grid}>
        {METRICS.map((m) => (
          <div key={m.label} className={`${styles.card} ${m.dir === "accent" ? styles.cardAccent : ""}`}>
            <div className={`${styles.label} ${m.dir === "accent" ? styles.labelAccent : ""}`}>{m.label}</div>
            <div className={`${styles.value} ${m.dir === "accent" ? styles.valueAccent : ""}`}>{m.value}</div>
            <div className={styles.delta}>
              {m.delta && (
                <span className={m.dir === "up" ? styles.up : styles.down}>
                  {m.dir === "up" ? "↑ " : "↓ "}
                  {m.delta}
                </span>
              )}
              <span className={m.dir === "accent" ? styles.noteDim : ""}>{m.note}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
