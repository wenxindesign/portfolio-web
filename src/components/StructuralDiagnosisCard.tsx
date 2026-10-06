import styles from "./StructuralDiagnosisCard.module.css";

/**
 * Static Structural Diagnosis — retention curve with the 0:23 drop-off annotation,
 * the three-signal readout, engagement distribution and length match.
 * Ported from the MVP hi-fi (72-score video). Inline React, no animation. Wrap in `.not-prose`.
 */
export default function StructuralDiagnosisCard() {
  return (
    <div className={styles.root} role="img" aria-label="Structural diagnosis: retention curve with drop-off at 0:23, strong hook, slightly long length; engagement distribution; length match 0:48 vs TikTok optimal under 0:35">
      <div className={styles.header}>
        <span className={styles.title}>Structural Diagnosis</span>
        <span className={styles.tag}>Structure</span>
      </div>

      <div className={styles.grid}>
        {/* ── Retention curve ── */}
        <div className={styles.card}>
          <div className={styles.cardLabel}>Retention Curve</div>
          <svg viewBox="0 0 580 148" className={styles.svg} xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="sd-retGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.01" />
              </linearGradient>
              <linearGradient id="sd-lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#C084FC" />
              </linearGradient>
            </defs>
            {/* hook zone 0–3s */}
            <rect x="42" y="12" width="41" height="108" fill="rgba(52,211,153,0.06)" rx="2" />
            <line x1="83" y1="12" x2="83" y2="120" stroke="#34D399" strokeWidth="0.8" strokeDasharray="2 2" />
            <rect x="44" y="14" width="46" height="13" rx="2" fill="rgba(52,211,153,0.12)" stroke="rgba(52,211,153,0.3)" strokeWidth="0.5" />
            <text x="67" y="23" textAnchor="middle" className={styles.mono} fontSize="7" fill="#34D399">Hook 0–3s</text>
            {/* grid */}
            <line x1="42" y1="12" x2="572" y2="12" className={styles.gridLine} />
            <line x1="42" y1="45" x2="572" y2="45" className={styles.gridLine} />
            <line x1="42" y1="111" x2="572" y2="111" className={styles.gridLine} />
            <line x1="42" y1="78" x2="572" y2="78" stroke="#3E3E60" strokeWidth="1" strokeDasharray="4 3" />
            <rect x="534" y="70" width="38" height="13" rx="2" fill="rgba(62,62,96,0.6)" />
            <text x="553" y="79" textAnchor="middle" className={styles.mono} fontSize="6.5" fill="#6666AA">Median</text>
            {/* axes */}
            <text x="36" y="15" textAnchor="end" className={styles.axis}>100%</text>
            <text x="36" y="48" textAnchor="end" className={styles.axis}>75%</text>
            <text x="36" y="81" textAnchor="end" className={styles.axis}>50%</text>
            <text x="36" y="114" textAnchor="end" className={styles.axis}>25%</text>
            <text x="42" y="132" textAnchor="middle" className={styles.axis}>0:00</text>
            <text x="192" y="132" textAnchor="middle" className={styles.axis}>0:23</text>
            <text x="308" y="132" textAnchor="middle" className={styles.axis}>0:36</text>
            <text x="440" y="132" textAnchor="middle" className={styles.axis}>0:48</text>
            {/* area + line */}
            <path
              d="M42,13 C70,13 100,15 130,18 C155,20 168,21 192,27 C214,38 224,54 250,64 C290,78 330,88 380,96 C415,102 430,106 440,110 L440,120 L42,120 Z"
              fill="url(#sd-retGrad)"
            />
            <path
              d="M42,13 C70,13 100,15 130,18 C155,20 168,21 192,27 C214,38 224,54 250,64 C290,78 330,88 380,96 C415,102 430,106 440,110"
              fill="none"
              stroke="url(#sd-lineGrad)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* drop-off annotation */}
            <line x1="192" y1="12" x2="192" y2="120" stroke="#FB923C" strokeWidth="1" strokeDasharray="3 2" />
            <circle cx="192" cy="27" r="3.2" fill="#FB923C" />
            <circle cx="192" cy="27" r="6.5" fill="#FB923C" fillOpacity="0.18" />
            <rect x="156" y="36" width="72" height="16" rx="3" fill="rgba(251,146,60,0.12)" stroke="rgba(251,146,60,0.35)" strokeWidth="0.5" />
            <text x="192" y="47" textAnchor="middle" className={styles.mono} fontSize="7.5" fill="#FB923C">↓ drop-off 0:23</text>
          </svg>

          <div className={styles.readout}>
            <div className={styles.readCell}>
              <div className={styles.readLabel}>Hook (0–3s)</div>
              <div className={`${styles.readValue} ${styles.green}`}>Strong</div>
            </div>
            <div className={`${styles.readCell} ${styles.readCellMid}`}>
              <div className={styles.readLabel}>Drop-off</div>
              <div className={`${styles.readValue} ${styles.orange}`}>0:23 mark</div>
            </div>
            <div className={styles.readCell}>
              <div className={styles.readLabel}>Length Fit</div>
              <div className={`${styles.readValue} ${styles.yellow}`}>Slightly long</div>
            </div>
          </div>
        </div>

        {/* ── Right column ── */}
        <div className={styles.rightCol}>
          <div className={styles.card}>
            <div className={styles.cardLabel}>Engagement Distribution</div>
            <svg viewBox="0 0 200 78" className={styles.svg} xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="sd-engGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.07" />
                </linearGradient>
              </defs>
              {[
                [8, 54, 16], [26, 36, 34], [44, 22, 48], [62, 12, 58, "#8B5CF6", 0.55], [80, 28, 42],
                [98, 8, 62, "#A78BFA", 0.6], [116, 42, 28], [134, 48, 22], [152, 38, 32], [170, 46, 24],
              ].map(([x, y, h, fill, op], i) => (
                <rect key={i} x={x} y={y} width="9" height={h} rx="2" fill={(fill as string) || "url(#sd-engGrad)"} fillOpacity={(op as number) || 1} />
              ))}
              <line x1="4" y1="72" x2="188" y2="72" stroke="#26262F" strokeWidth="0.5" />
              <text x="6" y="77" className={styles.mono} fontSize="7" fill="#3E3E52">0:00</text>
              <text x="174" y="77" className={styles.mono} fontSize="7" fill="#3E3E52">0:48</text>
            </svg>
          </div>

          <div className={styles.card}>
            <div className={styles.cardLabel}>Length Match</div>
            <div className={styles.lmRow}>
              <span className={styles.lmLabel}>This video</span>
              <span className={`${styles.lmVal} ${styles.orange}`}>0:48</span>
            </div>
            <div className={styles.lmTrack}>
              <div className={styles.lmFill} />
              <div className={styles.lmOver} />
            </div>
            <div className={styles.lmRow}>
              <span className={styles.lmLabel}>TikTok optimal</span>
              <span className={`${styles.lmVal} ${styles.purple}`}>&lt; 0:35</span>
            </div>
            <div className={styles.lmNote}>+13s over platform optimal length</div>
          </div>
        </div>
      </div>
    </div>
  );
}
