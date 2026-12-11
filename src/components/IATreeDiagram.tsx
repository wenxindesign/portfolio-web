import styles from "./IATreeDiagram.module.css";

/**
 * Information architecture tree: Dashboard → 5 modules → features.
 * Each module is tagged with the diagnosis-model layer it serves.
 * Inline React + CSS Module; wrap in `.not-prose`.
 */

const BRANCHES = [
  { title: "Performance snapshot", layer: "Outcome", items: ["Views", "Engagement", "Completion rate", "Growth change"] },
  { title: "Structural diagnosis", layer: "Structure", items: ["Retention curve", "Drop-off detection", "Hook strength", "Video length fit"] },
  { title: "Benchmark", layer: "Context", items: ["Account avg", "Similar videos", "Platform avg", "Audience alignment"] },
  { title: "Insight summary", layer: "Synthesis", items: ["Key issue", "Key strength", "Diagnosis tags"] },
  { title: "Optimization hints", layer: "Action", items: ["Improving hook", "Adjust pacing", "Shorten intro", "CTA suggestions"] },
] as const;

export default function IATreeDiagram() {
  return (
    <div className={styles.root} role="img" aria-label="Information architecture: Dashboard with five modules — performance snapshot, structural diagnosis, benchmark, insight summary, optimization hints">
      <div className={styles.rootNode}>Dashboard</div>

      {/* trunk + horizontal bus */}
      <div className={styles.trunk} />
      <div className={styles.bus}>
        <span className={styles.busLine} />
      </div>

      <div className={styles.columns}>
        {BRANCHES.map((b) => (
          <div key={b.title} className={styles.column}>
            <div className={styles.drop} />
            <div className={styles.moduleNode}>
              <div className={styles.moduleTitle}>{b.title}</div>
              <div className={styles.layerTag}>{b.layer}</div>
            </div>
            <ul className={styles.items}>
              {b.items.map((it) => (
                <li key={it} className={styles.item}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
