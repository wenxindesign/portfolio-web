import styles from "./EdgeStatesRow.module.css";

/**
 * Four states of the Insight Summary module: empty, loading, low-data (<24h), normal.
 * Shows that the diagnosis has a designed answer when there is nothing to diagnose.
 * Inline React, no animation. Wrap in `.not-prose`.
 */

function Ring({ score, dim }: { score?: number; dim?: boolean }) {
  return (
    <svg width="44" height="44" viewBox="0 0 58 58" className={styles.ring} aria-hidden>
      <circle cx="29" cy="29" r="23" fill="none" stroke="#26262F" strokeWidth="4" />
      {score !== undefined && (
        <circle
          cx="29" cy="29" r="23" fill="none" strokeWidth="4" strokeLinecap="round" pathLength={100}
          style={{ stroke: dim ? "#4A4A62" : "#A78BFA", strokeDasharray: "100", strokeDashoffset: String(100 - score) }}
          transform="rotate(-90 29 29)"
        />
      )}
      <text x="29" y="34" textAnchor="middle" className={`${styles.ringNum} ${dim ? styles.ringNumDim : ""}`}>
        {score === undefined ? "—" : score}
      </text>
    </svg>
  );
}

function Skeleton({ w }: { w: string }) {
  return <span className={styles.skeleton} style={{ width: w }} />;
}

export default function EdgeStatesRow() {
  return (
    <div className={styles.root} role="img" aria-label="Four states of the insight summary: empty, loading, low data, and normal">
      {/* 1 · Empty */}
      <div className={styles.cell}>
        <div className={styles.stateLbl}>Empty</div>
        <div className={styles.card}>
          <div className={styles.row}>
            <Ring />
            <div>
              <div className={styles.lbl}>Performance Score</div>
              <div className={`${styles.grade} ${styles.gradeMuted}`}>No video yet</div>
            </div>
          </div>
          <p className={styles.msg}>Connect a platform or publish a clip to get your first diagnosis.</p>
          <span className={styles.cta}>Connect TikTok →</span>
        </div>
        <p className={styles.note}>One action, no empty chart. The first thing a new creator sees is a next step.</p>
      </div>

      {/* 2 · Loading */}
      <div className={styles.cell}>
        <div className={styles.stateLbl}>Loading</div>
        <div className={styles.card}>
          <div className={styles.row}>
            <Ring />
            <div>
              <div className={styles.lbl}>Performance Score</div>
              <Skeleton w="88px" />
            </div>
          </div>
          <div className={styles.skelStack}>
            <Skeleton w="92%" />
            <Skeleton w="70%" />
          </div>
          <div className={styles.status}><span className={styles.dot} /> Diagnosing · 3 of 5 layers</div>
        </div>
        <p className={styles.note}>Layout is reserved so nothing jumps; the status line names the layer being computed.</p>
      </div>

      {/* 3 · Low data */}
      <div className={styles.cell}>
        <div className={styles.stateLbl}>Low data · published &lt; 24h</div>
        <div className={styles.card}>
          <div className={styles.row}>
            <Ring score={61} dim />
            <div>
              <div className={styles.lbl}>Provisional score</div>
              <div className={`${styles.grade} ${styles.gradeMuted}`}>Too early to call</div>
            </div>
          </div>
          <p className={styles.msg}>Published 6h ago. Benchmarks need 24h of data; retention and drop-off are shown, context is not.</p>
          <div className={styles.pills}>
            <span className={styles.pillOn}>Structure</span>
            <span className={styles.pillOff}>Context · 18h</span>
          </div>
        </div>
        <p className={styles.note}>Partial is better than wrong: show what is reliable, label what is not, say when it will be.</p>
      </div>

      {/* 4 · Normal */}
      <div className={styles.cell}>
        <div className={styles.stateLbl}>Normal</div>
        <div className={styles.card}>
          <div className={styles.row}>
            <Ring score={72} />
            <div>
              <div className={styles.lbl}>Performance Score</div>
              <div className={styles.grade}>Good</div>
            </div>
          </div>
          <div className={styles.findingMini}><span className={styles.badgeS}>Strength</span> Strong views +22%</div>
          <div className={styles.findingMini}><span className={styles.badgeI}>Issue</span> Drop-off at 0:23</div>
        </div>
        <p className={styles.note}>Full verdict once all five layers have data.</p>
      </div>
    </div>
  );
}
