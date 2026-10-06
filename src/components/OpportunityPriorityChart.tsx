import styles from "./OpportunityPriorityChart.module.css";

/**
 * Opportunity Priority — 2-axis positioning of PP1 / PP2 / PP3.
 * X: strength of existing solutions · Y: long-term value.
 * Pure SVG, inline React (see WORK_LOG engineering rules). Wrap in `.not-prose`.
 */
export default function OpportunityPriorityChart() {
  return (
    <figure className={styles.root} aria-label="Opportunity priority chart: PP3 selected as high impact">
      <div className={styles.title}>Opportunity Priority</div>
      <svg viewBox="0 0 520 300" className={styles.svg} role="img">
        <defs>
          <marker id="opp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className={styles.arrowHead} />
          </marker>
        </defs>

        {/* axes */}
        <line x1="90" y1="248" x2="500" y2="248" className={styles.axis} markerEnd="url(#opp-arrow)" />
        <line x1="90" y1="248" x2="90" y2="36" className={styles.axis} markerEnd="url(#opp-arrow)" />

        {/* axis labels */}
        <text x="78" y="52" textAnchor="end" className={styles.axisLabel}>
          <tspan x="78" dy="0">Longterm</tspan>
          <tspan x="78" dy="15">Value</tspan>
        </text>
        <text x="92" y="270" textAnchor="start" className={styles.axisLabel}>
          <tspan x="92" dy="0">Weak Existing</tspan>
          <tspan x="92" dy="15">Solution</tspan>
        </text>
        <text x="498" y="270" textAnchor="end" className={styles.axisLabel}>
          <tspan x="498" dy="0">Strong Existing</tspan>
          <tspan x="498" dy="15">Solution</tspan>
        </text>

        {/* PP1 */}
        <circle cx="118" cy="214" r="6" className={styles.dot} />
        <text x="132" y="219" className={styles.dotLabel}>PP1</text>

        {/* PP2 */}
        <circle cx="200" cy="170" r="6" className={styles.dot} />
        <text x="214" y="175" className={styles.dotLabel}>PP2</text>

        {/* PP3 — selected */}
        <text x="420" y="78" textAnchor="middle" className={styles.impact}>High Impact</text>
        <path d="M414,88 L426,88 L420,98 z" className={styles.impactTri} transform="rotate(180 420 93)" />
        <circle cx="400" cy="124" r="9" className={styles.dotSelectedHalo} />
        <circle cx="400" cy="124" r="6" className={styles.dotSelected} />
        <text x="414" y="129" className={styles.dotLabelSelected}>PP3</text>
        <text x="414" y="147" className={styles.dotLabelSelectedSub}>(Selected)</text>
      </svg>
    </figure>
  );
}
