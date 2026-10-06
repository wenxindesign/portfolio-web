import styles from "./HifiStatic.module.css";

/**
 * Static Context Benchmark — the same video against three baselines.
 * Inline React, no animation. Wrap in `.not-prose`.
 */
const CARDS = [
  {
    title: "vs Account Average",
    sub: "Account avg",
    focus: false,
    rows: [
      { label: "Views", w: 80, dir: "pos", val: "+22%" },
      { label: "Completion", w: 38, dir: "neg", val: "−8%" },
      { label: "Engagement", w: 62, dir: "pos", val: "+5%" },
    ],
  },
  {
    title: "vs Similar Videos",
    sub: "NBA fan creators",
    focus: true,
    rows: [
      { label: "Views", w: 55, dir: "pos", val: "+10%" },
      { label: "Completion", w: 30, dir: "neg", val: "−12%" },
      { label: "Engagement", w: 68, dir: "pos", val: "+8%" },
    ],
  },
  {
    title: "vs Platform Average",
    sub: "Platform percentile",
    focus: false,
    rows: [
      { label: "Views", w: 90, dir: "pos", val: "Top 20%", big: true },
      { label: "Completion", w: 50, dir: "neu", val: "Avg" },
      { label: "Engagement", w: 74, dir: "pos", val: "Top 30%" },
    ],
  },
] as const;

export default function ContextBenchmarkCard() {
  return (
    <div className={styles.root} role="img" aria-label="Context benchmark: above account average on views and engagement, below on completion; below similar creators on completion by 12%; top 20% of platform on views.">
      <div className={styles.header}>
        <span className={styles.title}>Context Benchmark</span>
        <span className={styles.tag}>Context</span>
      </div>

      <div className={styles.grid3}>
        {CARDS.map((c) => (
          <div key={c.title} className={`${styles.card} ${c.focus ? styles.cardFocus : ""}`}>
            <div className={styles.bcTitle}>
              {c.title} <span className={`${styles.bcSub} ${c.focus ? styles.bcSubFocus : ""}`}>{c.sub}</span>
            </div>
            {c.rows.map((r) => (
              <div key={r.label} className={styles.brow}>
                <span className={styles.blbl}>{r.label}</span>
                <div className={styles.btrack}>
                  <div className={`${styles.bfill} ${styles[r.dir]}`} style={{ width: `${r.w}%` }} />
                </div>
                <span className={`${styles.bval} ${styles[`v_${r.dir}`]} ${"big" in r && r.big ? styles.bvalBig : ""}`}>{r.val}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
