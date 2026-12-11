import styles from "./IterationMockups.module.css";

/**
 * Hi-fi renders of the directions that were explored and NOT chosen, one pair per module.
 * Rendered in the same dark tokens as the shipped cards so they read as real alternatives,
 * not sketches. Inline React, no animation. Wrap in `.not-prose`.
 */

/* ───────────────────────── shared bits ───────────────────────── */
function Head({ title, tag, ai }: { title: string; tag: string; ai?: boolean }) {
  return (
    <div className={styles.head}>
      <span className={styles.title}>
        {ai && <span className={styles.aiBadge}>AI</span>}
        {title}
      </span>
      <span className={styles.tag}>{tag}</span>
    </div>
  );
}

function Metric({ l, v, d, dir, accent }: { l: string; v: string; d?: string; dir?: "up" | "down"; accent?: boolean }) {
  return (
    <div className={`${styles.metric} ${accent ? styles.metricAccent : ""}`}>
      <div className={`${styles.mLbl} ${accent ? styles.mLblAccent : ""}`}>{l}</div>
      <div className={`${styles.mVal} ${accent ? styles.mValAccent : ""}`}>{v}</div>
      {d && <div className={styles.mDelta}><span className={dir === "down" ? styles.down : styles.up}>{dir === "down" ? "↓ " : "↑ "}{d}</span></div>}
    </div>
  );
}

function Bench({ title, sub, focus, rows }: { title: string; sub: string; focus?: boolean; rows: [string, number, "pos" | "neg" | "neu", string][] }) {
  return (
    <div className={`${styles.bench} ${focus ? styles.benchFocus : ""}`}>
      <div className={styles.bTitle}>{title} <span className={focus ? styles.bSubFocus : styles.bSub}>{sub}</span></div>
      {rows.map(([l, w, dir, v]) => (
        <div key={l} className={styles.brow}>
          <span className={styles.blbl}>{l}</span>
          <div className={styles.btrack}><div className={`${styles.bfill} ${styles[dir]}`} style={{ width: `${w}%` }} /></div>
          <span className={`${styles.bval} ${styles[`v_${dir}`]}`}>{v}</span>
        </div>
      ))}
    </div>
  );
}

function Ring({ score }: { score: number }) {
  return (
    <svg width="44" height="44" viewBox="0 0 58 58" aria-hidden>
      <circle cx="29" cy="29" r="23" fill="none" stroke="#26262F" strokeWidth="4" />
      <circle cx="29" cy="29" r="23" fill="none" strokeWidth="4" strokeLinecap="round" pathLength={100}
        style={{ stroke: "#A78BFA", strokeDasharray: "100", strokeDashoffset: String(100 - score) }} transform="rotate(-90 29 29)" />
      <text x="29" y="34" textAnchor="middle" className={styles.ringNum}>{score}</text>
    </svg>
  );
}

function Curve({ readout }: { readout?: "none" | "plain" }) {
  return (
    <div className={styles.curveWrap}>
      <div className={styles.cardLbl}>Retention Curve</div>
      <svg viewBox="0 0 580 120" className={styles.svg}>
        <defs>
          <linearGradient id="im-ret" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.22" /><stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.01" />
          </linearGradient>
        </defs>
        <line x1="42" y1="12" x2="572" y2="12" className={styles.grid} />
        <line x1="42" y1="60" x2="572" y2="60" className={styles.grid} />
        <line x1="42" y1="108" x2="572" y2="108" className={styles.grid} />
        <path d="M42,13 C70,13 100,15 130,18 C155,20 168,21 192,27 C214,38 224,54 250,64 C290,78 330,88 380,96 C415,102 430,106 440,108 L440,110 L42,110 Z" fill="url(#im-ret)" />
        <path d="M42,13 C70,13 100,15 130,18 C155,20 168,21 192,27 C214,38 224,54 250,64 C290,78 330,88 380,96 C415,102 430,106 440,108" fill="none" stroke="#A78BFA" strokeWidth="1.6" />
        <text x="42" y="119" className={styles.axis}>0:00</text><text x="440" y="119" className={styles.axis} textAnchor="middle">0:48</text>
      </svg>
      {readout === "plain" && (
        <div className={styles.plainReadout}>Length: 0:48 &nbsp;·&nbsp; Optimal: &lt;0:35 &nbsp;·&nbsp; Hook: ok &nbsp;·&nbsp; Drop-off: 0:23</div>
      )}
    </div>
  );
}

/* ───────────────────────── option frames ───────────────────────── */
function Option({ n, title, verdict, children }: { n: number; title: string; verdict: string; children: React.ReactNode }) {
  return (
    <figure className={styles.option}>
      <div className={styles.optionLbl}>Mockup {n} · {title}</div>
      <div className={styles.frame}>{children}</div>
      <figcaption className={styles.verdict}><span className={styles.x}>✕</span>{verdict}</figcaption>
    </figure>
  );
}

/* ───────────────────────── 1 · Performance Snapshot ───────────────────────── */
export function SnapshotMockups() {
  return (
    <div className={styles.pair}>
      <Option n={1} title="Six metrics" verdict="Two more cards made the row scan like a spreadsheet; Shares and Saves moved into Engagement Distribution.">
        <Head title="Performance Snapshot" tag="Outcome" />
        <div className={`${styles.grid6}`}>
          <Metric l="Views" v="87.9K" d="+12%" />
          <Metric l="Completion" v="43%" d="−5%" dir="down" />
          <Metric l="Engagement" v="6.2%" d="+1.1%" />
          <Metric l="Shares" v="1.4K" d="+9%" />
          <Metric l="Saves" v="820" d="+3%" />
          <Metric l="Growth" v="+2.1K" />
        </div>
      </Option>
      <Option n={2} title="Avg Watch first" verdict="The most diagnostic number buried Views, the one every creator looks for first. It stays last, highlighted, as the hand-off to the next layer.">
        <Head title="Performance Snapshot" tag="Outcome" />
        <div className={styles.grid5}>
          <Metric l="Avg Watch" v="58%" accent />
          <Metric l="Views" v="87.9K" d="+12%" />
          <Metric l="Completion" v="43%" d="−5%" dir="down" />
          <Metric l="Engagement" v="6.2%" d="+1.1%" />
          <Metric l="Growth" v="+2.1K" />
        </div>
      </Option>
    </div>
  );
}

/* ───────────────────────── 2 · Structural Diagnosis ───────────────────────── */
export function StructuralMockups() {
  return (
    <div className={styles.pair}>
      <Option n={1} title="Curve only" verdict="In review, three of eight comments were “so what do I do with this?”. The chart showed the shape but never named the cause.">
        <Head title="Structural Diagnosis" tag="Structure" />
        <Curve readout="none" />
      </Option>
      <Option n={2} title="Readout as plain text" verdict="Readable but not glanceable: four facts in one grey line, nothing to anchor the eye. Became the three-signal row and the two-tone length bar.">
        <Head title="Structural Diagnosis" tag="Structure" />
        <Curve readout="plain" />
      </Option>
    </div>
  );
}

/* ───────────────────────── 3 · Insight Summary ───────────────────────── */
export function InsightMockups() {
  return (
    <div className={styles.pair}>
      <Option n={1} title="“AI Diagnosis”" verdict="Dropped for the MVP: there was no model behind it. A rule engine labelled as AI would have been a promise the product could not keep.">
        <Head title="AI Diagnosis" tag="Insight" ai />
        <div className={styles.insightRow}>
          <Ring score={72} />
          <div>
            <div className={styles.mLbl}>AI Score</div>
            <div className={styles.grade}>Good</div>
          </div>
        </div>
        <div className={styles.aiInsight}>
          <div className={styles.aiInsightLbl}><span className={styles.aiBadge}>AI</span> AI Insight</div>
          <div className={styles.aiInsightText}>Our model detected a mid-video engagement dip. Consider tightening the edit around 0:23 to improve completion.</div>
        </div>
      </Option>
      <Option n={2} title="Ring only, no verdict" verdict="A number without a grade sent people straight to the tags to work out whether 72 was fine. The grade line answers it in one word.">
        <Head title="Insight Summary" tag="Insight" />
        <div className={styles.insightRow}>
          <Ring score={72} />
          <div>
            <div className={styles.mLbl}>Performance Score</div>
            <div className={styles.scoreSubOnly}>72 / 100</div>
          </div>
        </div>
        <div className={styles.tags}>
          <span className={`${styles.pill} ${styles.pillGreen}`}>↑ Views +22%</span>
          <span className={`${styles.pill} ${styles.pillGreen}`}>↑ Engagement +5%</span>
          <span className={`${styles.pill} ${styles.pillOrange}`}>↓ Completion −8%</span>
        </div>
      </Option>
    </div>
  );
}

/* ───────────────────────── 4 · Context Benchmark ───────────────────────── */
export function BenchmarkMockups() {
  const acct: [string, number, "pos" | "neg" | "neu", string][] = [["Views", 80, "pos", "+22%"], ["Completion", 38, "neg", "−8%"], ["Engagement", 62, "pos", "+5%"]];
  const plat: [string, number, "pos" | "neg" | "neu", string][] = [["Views", 90, "pos", "Top 20%"], ["Completion", 50, "neu", "Avg"], ["Engagement", 74, "pos", "Top 30%"]];
  const sim: [string, number, "pos" | "neg" | "neu", string][] = [["Views", 55, "pos", "+10%"], ["Completion", 30, "neg", "−12%"], ["Engagement", 68, "pos", "+8%"]];
  return (
    <div className={styles.pair}>
      <Option n={1} title="Two baselines" verdict="The gap between “me” and “everyone” was too wide to act on. Similar Videos sits between them and is the card creators actually use.">
        <Head title="Context Benchmark" tag="Context" />
        <div className={styles.grid2}>
          <Bench title="vs Account Average" sub="Account avg" rows={acct} />
          <Bench title="vs Platform Average" sub="Platform percentile" rows={plat} />
        </div>
      </Option>
      <Option n={2} title="Similar Videos last" verdict="Reading order put the most relevant comparison in the least-read position. It moved to the middle and took the purple border.">
        <Head title="Context Benchmark" tag="Context" />
        <div className={styles.grid3}>
          <Bench title="vs Account Average" sub="Account avg" rows={acct} />
          <Bench title="vs Platform Average" sub="Platform percentile" rows={plat} />
          <Bench title="vs Similar Videos" sub="NBA fan creators" rows={sim} focus />
        </div>
      </Option>
    </div>
  );
}
