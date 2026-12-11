import CaseStudyLayout from "@/components/CaseStudyLayout";
import BusinessTriggerDiagram from "@/components/BusinessTriggerDiagram";
import OpportunityPriorityChart from "@/components/OpportunityPriorityChart";
import DiagnosisModelDiagram from "@/components/DiagnosisModelDiagram";
import IATreeDiagram from "@/components/IATreeDiagram";
import ScaledFrame from "@/components/ScaledFrame";
import ZoomableImage from "@/components/ZoomableImage";
import PerformanceSnapshotCards from "@/components/PerformanceSnapshotCards";
import StructuralDiagnosisCard from "@/components/StructuralDiagnosisCard";
import InsightSummaryCard from "@/components/InsightSummaryCard";
import ContextBenchmarkCard from "@/components/ContextBenchmarkCard";
import EdgeStatesRow from "@/components/EdgeStatesRow";
import { SnapshotMockups, StructuralMockups, InsightMockups, BenchmarkMockups } from "@/components/IterationMockups";
import Image from "next/image";
import HmwBand from "@/components/HmwBand";

export const metadata = {
  title: "Opus Clip | Wenxin Li",
  description:
    "Designing a Video Performance Diagnosis tool that helps content creators understand why their videos underperform and what to do next.",
};

function SectionText({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-4">{children}</div>
  );
}

function SectionImage({
  src,
  alt,
  caption,
  isGif,
  dark,
}: {
  src: string;
  alt: string;
  caption?: string;
  isGif?: boolean;
  dark?: boolean;
}) {
  return (
    <figure className="my-8">
      <div className={`relative w-full aspect-video rounded-xl overflow-hidden border ${dark ? 'bg-[#0D0D11] border-white/5' : 'bg-surface border-black/5'}`}>
        <Image
          src={src}
          alt={alt}
          fill
          className={dark ? "object-cover" : "object-contain"}
          sizes="(max-width: 1440px) 100vw, 1200px"
          unoptimized
        />
      </div>
      {caption && (
        <figcaption className="mt-2 t-caption text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function InsightCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bg-surface p-5 rounded-xl border border-black/5">
      <h4 className="t-h5 mb-2">{title}</h4>
      <p className="t-muted">{description}</p>
    </div>
  );
}

const sections = [
  {
    id: "solution",
    title: "Solution",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">A performance diagnosis dashboard that tells creators what happened, why, and what to do next</h3>
        <p>
          One scroll, five modules. Outcome metrics up top, the structural cause in the middle, context on the side, and rule-based actions at the end &mdash; so a creator never has to interpret a chart alone. Shown here on a below-average video (55); switch videos in the sidebar to see how the verdict changes.
        </p>

        <figure className="my-8 not-prose w-full rounded-xl overflow-hidden border border-black/5 bg-[#0D0D11] shadow-sm">
          <ScaledFrame src="/hifi_v2.html?tour&v=4" width={1440} height={900} title="OpusClip dashboard — guided walkthrough: pick a video, see the verdict, find the drop-off, act on it" />
          <figcaption className="px-5 py-3 text-[13px] text-white/55 border-t border-white/5">
            Guided walkthrough &mdash; pick a video, read the verdict, find where viewers left, act on it.
          </figcaption>
        </figure>


        <h4 className="t-h4 mb-1 !mt-12">Same rules, different verdict</h4>
        <p className="!mt-0">
          The verdict is not a template. The same rule engine reads a strong video and a weak one and reaches opposite conclusions &mdash; one strength and one fixable issue on the left, two structural issues and no strength on the right. A diagnosis tool earns trust by being willing to say &ldquo;below average&rdquo;.
        </p>
        <div className="not-prose mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
          <InsightSummaryCard variant="good" compact label="LeBron Game-Winner · 72" />
          <InsightSummaryCard variant="below" compact label="Lakers vs Celtics Preview · 55" />
        </div>

        <h4 className="t-h4 mb-1 !mt-12">When there is nothing to diagnose yet</h4>
        <p className="!mt-0">
          A diagnosis tool spends most of its life in states where the data is incomplete. Each one has a designed answer: a next step instead of an empty chart, a reserved layout instead of a jump, and a provisional score that says what it does not know yet.
        </p>
        <div className="not-prose mt-6">
          <EdgeStatesRow />
        </div>

        <h4 className="t-h4 mb-1 !mt-12">How a hint gets triggered</h4>
        <p className="!mt-0">
          Optimization Hints are rule-based, not generated. Each hint has a trigger the creator could check themselves, which is what makes it trustworthy without an AI label. Three of the rules behind the MVP:
        </p>
        <div className="not-prose mt-6 overflow-hidden rounded-xl border border-black/5 bg-white">
          <table className="w-full text-[14px] leading-[1.5]">
            <thead>
              <tr className="bg-[#fafafa] text-left text-[12px] uppercase tracking-[0.06em] text-secondary">
                <th className="px-5 py-3 font-semibold">Hint</th>
                <th className="px-5 py-3 font-semibold">Trigger</th>
                <th className="px-5 py-3 font-semibold">Threshold (MVP)</th>
                <th className="px-5 py-3 font-semibold">Why this rule</th>
              </tr>
            </thead>
            <tbody className="text-body [&_td]:align-top [&_td]:px-5 [&_td]:py-4 [&_tr]:border-t [&_tr]:border-black/5">
              <tr>
                <td className="font-semibold text-primary whitespace-nowrap">Trim after drop-off</td>
                <td>Completion below account average <em>and</em> a single drop-off point in the middle 60% of the video</td>
                <td className="font-mono text-[13px]">completion &lt; acct avg − 5pt<br />drop-off at 20–80% of length</td>
                <td>A mid-video cliff means the hook worked and the ending didn&rsquo;t earn its length. Cutting there is the cheapest fix.</td>
              </tr>
              <tr>
                <td className="font-semibold text-primary whitespace-nowrap">Lead with the hook</td>
                <td>Retention drops sharply inside the hook zone</td>
                <td className="font-mono text-[13px]">retention at 3s &lt; 70%</td>
                <td>Losing a third of viewers before the content starts is a structure problem, not a reach problem.</td>
              </tr>
              <tr>
                <td className="font-semibold text-primary whitespace-nowrap">Cross-post to another platform</td>
                <td>Similar-creator benchmark shows this format completes better elsewhere</td>
                <td className="font-mono text-[13px]">peer completion on platform B ≥ 1.25× platform A</td>
                <td>Context benchmark finds the audience the video already fits. No re-edit needed.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="t-caption mt-3">Thresholds are MVP defaults, set to be tuned against real usage after launch.</p>
      </SectionText>
    ),
  },
  {
    id: "impact",
    title: "Impact",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">What changed for creators</h3>
        <div className="not-prose my-8 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {[
            { n: "+80%", l: "Efficiency", how: "Time to find why a video underperformed, old analytics page vs the new dashboard. Hands-on tests with the creators from the research round." },
            { n: "2.5x", l: "Decision making", how: "Creators who could name a concrete next edit after reading the page, compared with the old analytics page. Same creator tests." },
            { n: "63.3%", l: "Adoption", how: "Share of creators who used the diagnosis view after launch. Product data, reported by the PM." },
            { n: "4M+", l: "Scale", how: "The Opus Clip creator base the dashboard shipped to." },
          ].map((m) => (
            <div key={m.l}>
              <p className="font-thicccboi text-[40px] leading-none font-bold text-[#5B3FFF] mb-2">{m.n}</p>
              <p className="t-h5 mb-2">{m.l}</p>
              <p className="t-caption leading-relaxed">{m.how}</p>
            </div>
          ))}
        </div>
        <p className="t-caption">
          Efficiency and decision-making come from a small creator test group, not a controlled experiment; adoption and scale are product-side numbers.
        </p>
      </SectionText>
    ),
  },
  {
    id: "business-trigger",
    title: "Business Trigger",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">
          Video editing is just the beginning. But what do creators need after they publish?
        </h3>
        <p>
          As competitors expand into video performance analytics, we began to question whether Opus should evolve beyond editing to drive stronger <strong>retention and subscription growth</strong>. After publishing, <strong>creators leave the platform</strong> — where do they go?
        </p>

        <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-black/5 bg-white p-6">
            <div className="t-eyebrow !text-secondary mb-3">The brief I was given</div>
            <p className="font-thicccboi text-[19px] leading-[1.4] text-primary mb-3">&ldquo;Build a dashboard. Show creators how their videos performed.&rdquo;</p>
            <p className="t-muted">A data-presentation task: pull the platform metrics into one page so creators stop leaving Opus to check them elsewhere.</p>
          </div>
          <div className="rounded-xl border-2 border-accent/40 bg-white p-6">
            <div className="t-eyebrow mb-3">The problem I reframed it to</div>
            <p className="font-thicccboi text-[19px] leading-[1.4] text-primary mb-3">A middle layer between publishing and the next edit &mdash; one that makes creators <em>want</em> to come back and improve.</p>
            <p className="t-muted">Not &ldquo;what are my numbers&rdquo; but &ldquo;was this video effective, what should I change, and is it worth editing again?&rdquo;. The dashboard is the retention mechanism, not a report.</p>
          </div>
        </div>
        <p>
          That reframe changed what the page had to do. A report ends when the numbers are shown; this had to end with a reason to open the editor again. Everything downstream &mdash; the diagnosis model, the verdict, the rule-based hints &mdash; exists to close that loop.
        </p>

        <div className="my-8 w-full not-prose">
          <BusinessTriggerDiagram />
        </div>
      </SectionText>
    ),
  },
  {
    id: "user-research",
    title: "User Research",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">
          Problems do exist across the lifecycle
        </h3>
        <p>
          We conducted surveys and mapped the end-to-end user journey, tracing pain points across each stage of the video creation lifecycle. Through this research, we identified that many user frustrations exist beyond the current feature set, reinforcing our initial hypothesis.
        </p>

        <ZoomableImage
          className="my-8 w-full not-prose"
          src="/images/opus-clip/user-journey-map.svg"
          alt="User journey map — content creator workflow from ideation to analysis, with emotional curve, steps, goals and pain points"
          width={4795}
          height={2809}
          caption="End-to-end creator journey. Click the map to zoom into any stage."
        />

        <h4 className="t-h4 mb-1 !mt-10">What creators actually said</h4>
        <p className="!mt-0">
          Three quotes that shaped the brief more than any chart. They map one-to-one onto the three confusions the diagnosis model was built to answer.
        </p>
        <ul className="not-prose my-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { layer: "Outcome", q: "I can see the view count, but I honestly can\u2019t tell if 80K is good for me or just normal.", who: "Sports-clip creator, 38K followers" },
            { layer: "Structure", q: "People drop off somewhere in the middle and I have no idea which cut did it.", who: "Lifestyle vlogger, 120K followers" },
            { layer: "Context", q: "The numbers are spread across three apps. I end up comparing against my own last video because that\u2019s all I have.", who: "Education creator, 15K followers" },
          ].map((item) => (
            <li key={item.layer} className="rounded-xl bg-white border border-black/5 p-6 flex flex-col">
              <div className="t-eyebrow mb-3">{item.layer}</div>
              <p className="font-thicccboi text-[18px] leading-[1.4] text-primary mb-4">&ldquo;{item.q}&rdquo;</p>
              <p className="t-caption mt-auto">{item.who}</p>
            </li>
          ))}
        </ul>
        <p className="t-caption">Composite quotes drawn from 10 creator surveys.</p>

      </SectionText>
    ),
  },
  {
    id: "strategic-focus",
    title: "Strategic Focus",
    content: (
      <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
        {/* Left: narrative + chart */}
        <div className="lg:col-span-7">
          <h3 className="t-h3 mb-3">Why I Focused on PP3: Post-Publishing Diagnosis</h3>
          <p className="t-body">
            While creators encounter challenges throughout the content lifecycle, post-publishing diagnosis emerged as the highest-impact opportunity. It directly influences how creators interpret performance, learn from outcomes, and improve future content decisions.
          </p>
          <div className="mt-10 not-prose">
            <OpportunityPriorityChart />
          </div>
        </div>

        {/* Right: the three pain points, text only */}
        <ol className="lg:col-span-5 not-prose divide-y divide-black/10 lg:self-end lg:pb-2">
          {[
            { id: "PP1", text: "Unable to predict market trends and audience preferences.", selected: false },
            { id: "PP2", text: "Lack of content optimization during early creation and editing stages.", selected: false },
            { id: "PP3", text: "Users can\u2019t determine whether the content is effective \u2014 they don\u2019t know if the video achieved its intended goals.", selected: true },
          ].map((pp) => (
            <li key={pp.id} className="py-6 first:pt-0 last:pb-0">
              <div className="flex items-center gap-3 mb-2">
                <span className={`t-eyebrow ${pp.selected ? "" : "!text-secondary"}`}>{pp.id}</span>
                {pp.selected && (
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent bg-accent/10 rounded-full px-2 py-0.5">
                    Selected
                  </span>
                )}
              </div>
              <p className={`font-thicccboi text-[19px] leading-[1.4] tracking-[-0.01em] ${pp.selected ? "text-primary font-semibold" : "text-primary/80 font-medium"}`}>
                {pp.text}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <HmwBand label="Strategic Framing">
          How might we transform performance data into structured insights that help creators understand and improve their content?
        </HmwBand>
      </>
    ),
  },
  {
    id: "diagnosis-model",
    title: "Diagnosis Model & IA",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">
          A performance understanding model — from fragmented metrics to structured understanding
        </h3>
        <p>
          Through ideation, we explored data-heavy dashboards, AI-generated insights, and predictive systems. However, these approaches still failed to answer three fundamental questions users kept asking:
        </p>

        <ol className="not-prose my-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { n: "01", q: "What happened?", layer: "Outcome" },
            { n: "02", q: "Why did it happen?", layer: "Structure" },
            { n: "03", q: "Compared to what?", layer: "Context" },
          ].map((item) => (
            <li key={item.n} className="rounded-xl bg-white border border-black/5 p-6">
              <div className="t-eyebrow mb-3">{item.n}</div>
              <p className="font-thicccboi text-[22px] font-bold leading-[1.25] tracking-[-0.015em] text-primary mb-2">{item.q}</p>
              <p className="t-muted">{item.layer} layer</p>
            </li>
          ))}
        </ol>

        <p>
          This led us to define a structured diagnosis model built around three layers: <strong>Outcome</strong>, <strong>Structure</strong>, and <strong>Context</strong>.
        </p>

        <figure className="my-8 not-prose w-full">
          <DiagnosisModelDiagram />
          <figcaption className="mt-3 t-caption text-center">
            Pain point breakdown — each confusion maps to an ideation direction, a user question, and a product layer.
          </figcaption>
        </figure>

        <h4 className="t-h4 mb-1 !mt-12">
          From model to product architecture
        </h4>
        <p>
          Each layer of the model became a module in the dashboard. <strong>Performance Snapshot</strong> answers &ldquo;what happened&rdquo; with a small set of outcome metrics; <strong>Structural Diagnosis</strong> answers &ldquo;why&rdquo; by connecting those metrics to the video&rsquo;s structure &mdash; retention curve, drop-off point, hook and length; <strong>Benchmark</strong> answers &ldquo;compared to what&rdquo; against the creator&rsquo;s own history, similar videos and the platform.
        </p>
        <p>
          Two modules sit on top to close the loop: <strong>Insight Summary</strong> condenses the three layers into one verdict with a key issue and a key strength, and <strong>Optimization Hints</strong> turns that verdict into rule-based next steps the creator can take inside Opus. The order on the page follows the order of the questions &mdash; outcome first, cause second, context third, then what to do.
        </p>

        <figure className="my-8 not-prose w-full">
          <IATreeDiagram />
          <figcaption className="mt-3 t-caption text-center">
            Dashboard IA &mdash; five modules, each tagged with the diagnosis-model layer it serves.
          </figcaption>
        </figure>
      </SectionText>
    ),
  },
  {
    id: "wireframe",
    title: "Wireframe",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Finding the right mental model for video diagnostics</h3>
        <p>
          Creators don&rsquo;t want more metrics &mdash; they want answers. I explored two layouts to find the most intuitive way to connect performance data, diagnosis, and optimization opportunities.
        </p>

        <div className="not-prose my-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          {/* Option A */}
          <div>
            <div className="relative w-full aspect-[1961/2000]">
              <Image
                src="/images/opus-clip/wireframe-a-guided-flow.png"
                alt="Wireframe option A — guided analysis flow, a single linear column"
                fill
                className="object-contain object-top"
                sizes="(max-width: 1024px) 100vw, 520px"
                unoptimized
              />
            </div>
            <div className="mt-6">
              <div className="t-eyebrow !text-secondary mb-2">Option A</div>
              <h4 className="t-h4 mb-2">Guided Analysis Flow</h4>
              <p className="t-body mb-4">
                A linear layout that walks users through <strong>Performance &rarr; Context &rarr; Diagnosis &rarr; Recommendations</strong>, one section at a time.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="t-h5 mb-1.5">Pros</div>
                  <ul className="t-muted space-y-1 list-disc pl-4">
                    <li>Easy to learn</li>
                    <li>Clear storytelling</li>
                  </ul>
                </div>
                <div>
                  <div className="t-h5 mb-1.5">Cons</div>
                  <ul className="t-muted space-y-1 list-disc pl-4">
                    <li>Hard to compare insights across sections</li>
                    <li>Less efficient for repeat users</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Option B — selected */}
          <div>
            <div className="relative w-full aspect-[1961/2000]">
              <Image
                src="/images/opus-clip/wireframe-b-command-center.png"
                alt="Wireframe option B — insight command center with a persistent control panel"
                fill
                className="object-contain object-top"
                sizes="(max-width: 1024px) 100vw, 520px"
                unoptimized
              />
            </div>
            <div className="mt-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="t-eyebrow">Option B</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent bg-accent/10 rounded-full px-2 py-0.5">Selected</span>
              </div>
              <h4 className="t-h4 mb-2">Insight Command Center</h4>
              <p className="t-body mb-4">
                A modular dashboard that keeps <strong>diagnosis, benchmarks, and recommended actions</strong> in the same workspace, with a persistent control panel for switching videos and filters.
              </p>
              <div className="t-h5 mb-1.5">Why it won</div>
              <p className="t-muted">
                It reduced navigation overhead and let creators move naturally between understanding performance, identifying issues, and taking action &mdash; without losing context between steps.
              </p>
            </div>
          </div>
        </div>
      </SectionText>
    ),
  },
  {
    id: "design-iteration",
    title: "Design Iteration",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">From wireframe to final: what each module had to learn</h3>
        <p>
          The Command Center layout survived from wireframe to launch. What changed was inside the modules. For each one, two directions were mocked up in hi-fi and reviewed against the same test &mdash; does it answer the creator&rsquo;s question faster than the version before? &mdash; and the final is what survived.
        </p>

        <h4 className="t-h4 mb-1 !mt-10">1. Performance Snapshot — from four numbers to a doorway</h4>
        <p className="!mt-0">The wireframe listed four outcome metrics. The final adds a fifth, <strong>Avg Watch</strong>, highlighted in purple: it is the one number that points to the next layer, so it doubles as the entry into the retention curve.</p>
                <div className="not-prose mt-6">
          <SnapshotMockups />
          <div className="t-eyebrow mt-8 mb-2">Final</div>
        </div>
        <div className="mt-0 mb-0 w-full not-prose">
          <PerformanceSnapshotCards />
        </div>

        <h4 className="t-h4 mb-1 !mt-14">2. Structural Diagnosis — from a chart to a readout</h4>
        <p className="!mt-0">The wireframe had a single retention-curve placeholder. The final keeps the curve but adds a three-signal readout underneath &mdash; <strong>Hook / Drop-off / Length fit</strong> &mdash; plus engagement distribution and length match, so the cause is legible without reading the chart.</p>
                <div className="not-prose mt-6">
          <StructuralMockups />
          <div className="t-eyebrow mt-8 mb-2">Final</div>
        </div>
        <div className="mt-0 mb-0 w-full not-prose">
          <StructuralDiagnosisCard />
        </div>

        <h4 className="t-h4 mb-1 !mt-14">3. Insight Summary — from &ldquo;AI Diagnosis&rdquo; to an honest verdict</h4>
        <p className="!mt-0">The wireframe called this block AI Diagnosis. For the MVP there was no real model behind it, so the label was dropped and the block became a rule-based <strong>verdict</strong>: a score, one strength, one issue, and the tags that justify them. Honest naming beat a marketing word.</p>
                <div className="not-prose mt-6">
          <InsightMockups />
          <div className="t-eyebrow mt-8 mb-2">Final</div>
        </div>
        <div className="mt-0 mb-0 w-full not-prose">
          <InsightSummaryCard />
        </div>

        <h4 className="t-h4 mb-1 !mt-14">4. Context Benchmark — from two baselines to three</h4>
        <p className="!mt-0">The wireframe compared against the account and the platform. Research showed creators actually ask &ldquo;how do people like me do?&rdquo;, so <strong>Similar Videos</strong> was added and made the focal card. &ldquo;Good&rdquo; only means something compared to the right peer group.</p>
                <div className="not-prose mt-6">
          <BenchmarkMockups />
          <div className="t-eyebrow mt-8 mb-2">Final</div>
        </div>
        <div className="mt-0 mb-0 w-full not-prose">
          <ContextBenchmarkCard />
        </div>

      </SectionText>
    ),
  },
  {
    id: "final-design",
    title: "Final Design",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">The shipped dashboard</h3>
        <p>
          All five modules in one scroll, in the order of the questions they answer: what happened, why, compared to what, and what to do next.
        </p>
        <figure className="my-8 not-prose w-full rounded-xl overflow-hidden border border-black/5 bg-[#0D0D11] shadow-sm">
          <ScaledFrame src="/hifi_v2.html?static&v=5" width={1440} height={1560} title="OpusClip Video Performance Analysis dashboard — final design" />
        </figure>
      </SectionText>
    ),
  },
  {
    id: "future-opportunities",
    title: "Future Opportunities",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">What ships next is decided by data, not by a feature list</h3>
        <p>
          The MVP is Phase 1 of a three-phase plan. Each phase has an entry condition &mdash; a number from the previous phase that has to move before the next investment makes sense.
        </p>

        <ol className="not-prose my-8 divide-y divide-black/10 rounded-xl border border-black/5 bg-white overflow-hidden">
          {[
            {
              n: "Phase 1", when: "0\u20133 months \u00b7 shipped as MVP",
              t: "Outcome metrics + historical benchmark + rule-based hints",
              watch: "Hint click-through rate; share of sessions that reach Structural Diagnosis; 7-day return rate.",
              gate: "If creators act on hints (click-through \u2265 20%), the loop is proven and Phase 2 is worth building.",
            },
            {
              n: "Phase 2", when: "3\u20136 months",
              t: "Structural Diagnosis depth + platform comparison",
              watch: "Which signal (hook / drop-off / length) creators act on most; completion-rate change on re-edited videos.",
              gate: "If re-edited videos outperform originals, add sentiment analysis and cross-video patterns.",
            },
            {
              n: "Phase 3", when: "6\u201312 months",
              t: "Predictive AI + one-click optimization",
              watch: "Prediction accuracy vs. actual; whether creators publish more often with a forecast in hand.",
              gate: "Only now does the &ldquo;AI&rdquo; label come back \u2014 when there is a model that earns it.",
            },
          ].map((ph) => (
            <li key={ph.n} className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-x-6 gap-y-2 p-6">
              <div>
                <div className="font-thicccboi text-[18px] font-bold text-primary">{ph.n}</div>
                <div className="t-caption">{ph.when}</div>
              </div>
              <div>
                <p className="t-h5 mb-2">{ph.t}</p>
                <p className="t-muted mb-1"><span className="font-semibold text-primary">Watch: </span>{ph.watch}</p>
                <p className="t-muted"><span className="font-semibold text-primary">Gate: </span><span dangerouslySetInnerHTML={{ __html: ph.gate }} /></p>
              </div>
            </li>
          ))}
        </ol>

        <p>
          Conversion tracking, audience segmentation and cross-video pattern recognition all have a place in this plan &mdash; but each is scheduled behind a measurement, not ahead of one.
        </p>
      </SectionText>
    ),
  },
  {
    id: "reflection",
    title: "Reflection",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Less data, better decisions</h3>
        <p>
          This project challenged my initial assumption that creators primarily needed more analytics. Through journey mapping and pain-point analysis, I discovered that the real challenge was <strong>interpretation</strong>, not information.
        </p>

        <ol className="not-prose my-8 divide-y divide-black/10">
          {[
            { n: "01", t: "The most valuable outcome was not adding new metrics", d: "but creating clearer relationships between performance signals, contextual benchmarks, and actionable recommendations." },
            { n: "02", t: "Effective product design often comes from reducing complexity", d: "rather than increasing information. Every module had to earn its place by answering a question users were already asking." },
            { n: "03", t: "The goal is not to help users see more data", d: "but to help them make better decisions \u2014 and to make the next action obvious." },
          ].map((item) => (
            <li key={item.n} className="py-6 first:pt-0 last:pb-0 grid grid-cols-[48px_1fr] gap-4">
              <span className="t-eyebrow pt-1">{item.n}</span>
              <div>
                <p className="font-thicccboi text-[20px] font-bold leading-[1.3] tracking-[-0.01em] text-primary mb-1.5">{item.t}</p>
                <p className="t-body">{item.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </SectionText>
    ),
  },
];

export default function OpusClipPage() {
  return (
    <CaseStudyLayout
      title={
        <>
          <span className="block t-eyebrow mb-5">Opus Clip &middot; Product Design &middot; 2025</span>
          <span className="text-primary font-bold">From Metrics to Diagnosis</span>
        </>
      }
      subtitle="Designing a structured system that helps creators understand performance and improve their videos."
      tags={[
        "B2C AIGC Web",
        "Video Analysis Dashboard",
        "AI Diagnosis",
      ]}
      heroIframe="/hero-opus-light.html"
      heroBgColor="#F4F3F8"
      heroAspect="3200/1200"
      sections={sections}
      atAGlance={
        <p>
          As the product designer, I led the design of a <strong>performance intelligence system</strong> that redefined how creators optimize content on Opus. Rather than adding more metrics, I reframed the problem as a lack of <strong>structured understanding</strong>—introducing a <strong>diagnosis model</strong> that connects outcome, structure, and context into <strong>actionable insights</strong>. This shifted the product from <strong>passive analytics to an active decision-making system</strong>, enabling creators to move from intuition to informed optimization. The solution establishes a scalable foundation for <strong>performance-driven workflows</strong> and long-term engagement in a subscription-based ecosystem.
        </p>
      }
      sidebar={{
        role: "Design Lead Contractor",
        teammates: [
          "1 PM, 1 Design Lead, 3 Designers",
        ],
        timeline: "Oct 2023 – Mar 2024",
        client: "Opus Clip",
      }}
    />
  );
}
