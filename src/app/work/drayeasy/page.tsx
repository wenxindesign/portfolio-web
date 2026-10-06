import CaseStudyLayout from "@/components/CaseStudyLayout";
import Image from "next/image";

export const metadata = {
  title: "DrayEasy | Wenxin Li",
  description:
    "Redesigning a drayage quoting portal so freight agents can search, compare and book in one flow. Launched 2023; order value doubled within three months.",
};

function SectionText({ children }: { children: React.ReactNode }) {
  return <div className="space-y-4">{children}</div>;
}

function SectionImage({
  src,
  alt,
  caption,
  aspect = "16/9",
}: {
  src: string;
  alt: string;
  caption?: string;
  aspect?: string;
}) {
  const isGif = src.toLowerCase().endsWith(".gif");
  return (
    <figure className="my-8">
      <div
        className="relative w-full rounded-xl overflow-hidden bg-surface border border-black/5"
        style={{ aspectRatio: aspect }}
      >
        <Image src={src} alt={alt} fill className="object-contain" sizes="(max-width: 1440px) 100vw, 1040px" unoptimized={isGif} />
      </div>
      {caption && <figcaption className="mt-2 t-caption text-center">{caption}</figcaption>}
    </figure>
  );
}

const sections = [
  /* ───────────────────────── 01 IMPACT ───────────────────────── */
  {
    id: "impact",
    title: "Business Impact",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Three months after launch</h3>
        <div className="not-prose my-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { n: "+100%", l: "Order value" },
            { n: "+62.7%", l: "Search rate" },
            { n: "16 wks", l: "Research to hand-off" },
            { n: "2", l: "Moderated usability rounds" },
          ].map((m) => (
            <div key={m.l}>
              <p className="font-thicccboi text-[40px] leading-none font-bold text-[#5B3FFF] mb-2">{m.n}</p>
              <p className="t-muted">{m.l}</p>
            </div>
          ))}
        </div>
        <p className="t-caption">Order value and search rate measured by the client against the pre-redesign portal, first three months after the September 2023 launch.</p>
      </SectionText>
    ),
  },

  /* ───────────────────────── 02 SOLUTION ───────────────────────── */
  {
    id: "solution",
    title: "Solution",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">A quoting portal agents can actually finish a job in</h3>
        <p>
          DrayEasy quotes and books container trucking (drayage) for freight forwarders across the US. The redesign turned a technical, form-heavy site into a three-step flow &mdash; <strong>search &rarr; compare &rarr; book</strong> &mdash; built around one screen: the rate comparison page.
        </p>

        <h4 className="t-h4 mb-1 !mt-10">1. Compare routes and terminals without decoding the industry</h4>
        <p className="!mt-0">
          Base-rate cards show each departure and its rate; a price-range table below shows the real cost per terminal once accessorial fees are added. Save-to-desktop, terminal codes and transport type sit one level down, so the first read is always &ldquo;which route, how much&rdquo;.
        </p>
        <SectionImage src="/images/drayeasy/20240220_Prototype/2.gif" alt="Rate comparison: base-rate cards and terminal price-range table" />

        <h4 className="t-h4 mb-1 !mt-12">2. See the route, not just the number</h4>
        <p className="!mt-0">
          An interactive Mapbox map mirrors the cards and tables &mdash; routes, terminals, port types and ramps &mdash; with live traffic. I led the map build, drawing on my urban-design background to keep the base map minimal so the logistics layer stays legible.
        </p>
        <SectionImage src="/images/drayeasy/20240220_Prototype/3.gif" alt="Interactive route map with live traffic updates" />

        <h4 className="t-h4 mb-1 !mt-12">3. A homepage that gets new agents moving</h4>
        <p className="!mt-0">
          Agents unfamiliar with the business process land on data highlights and recommended popular routes instead of a blank form, so the first search is one click away.
        </p>
        <SectionImage src="/images/drayeasy/20240220_Prototype/1.gif" alt="Homepage with data promotion and popular route recommendations" />

        <h4 className="t-h4 mb-1 !mt-12">4. Edge case: when one route has two prices</h4>
        <p className="!mt-0">
          A developer flagged that for two cities the base rate itself changes with the chosen terminal. Rather than break the card, we show a <strong>base-rate range</strong> for those cities and bundle terminals that share the same accessorial fee in the table &mdash; the card stays stable, the table stays honest.
        </p>
        <SectionImage src="/images/drayeasy/20240220_Prototype/4.gif" alt="Edge case: base rate shown as a range for two cities" />
      </SectionText>
    ),
  },

  /* ───────────────────────── 03 BUSINESS TRIGGER ───────────────────────── */
  {
    id: "business-trigger",
    title: "Business Trigger",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Agents could find a rate &mdash; they just couldn&rsquo;t finish the job</h3>
        <p>
          DrayEasy&rsquo;s first portal was built by engineers for a technical audience. Freight forwarders and cargo owners could reach it, but the journey from searching to comparing rates to booking kept breaking: long blank fields, industry abbreviations, and information scattered across pages. Orders were being quoted on the site and closed off it.
        </p>
        <SectionImage src="/images/drayeasy/overview.png" alt="Original DrayEasy homepage before redesign" caption="The original homepage: a search form with no guidance and no sense of what comes next." />

        <p>The brief was to make the portal something agents rely on for the whole flow. We set three goals:</p>
        <ol className="not-prose my-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { n: "01", t: "Enter a search without friction", d: "Guide the first input instead of presenting a blank form." },
            { n: "02", t: "Understand and compare rates intuitively", d: "Make route, base rate, price range and fees readable in one pass." },
            { n: "03", t: "Book with confidence", d: "Make the quoted price something an agent trusts enough to order on." },
          ].map((g) => (
            <li key={g.n} className="rounded-xl bg-white border border-black/5 p-6">
              <div className="t-eyebrow mb-3">{g.n}</div>
              <p className="t-h5 mb-2">{g.t}</p>
              <p className="t-muted">{g.d}</p>
            </li>
          ))}
        </ol>
      </SectionText>
    ),
  },

  /* ───────────────────────── 04 USER RESEARCH ───────────────────────── */
  {
    id: "user-research",
    title: "User Research",
    content: (
      <>
        <SectionText>
          <h3 className="t-h3 mb-3">Learning the domain before judging the product</h3>
          <p>
            None of us came from logistics, so research started with a 60-minute stakeholder interview &mdash; the product owner, a software engineer and a client representative &mdash; to map who the users are, how a quote actually moves from search to booking, and what the client already believed was broken.
          </p>
          <p>
            The users are <strong>freight forwarders and cargo owners acting as agents</strong>, organising shipments on behalf of shippers. Their world is time-poor and trust-poor: they spend hours hunting routes and comparing prices, they worry about quoted prices being wrong, fluctuating, or backed by unreliable truckers, and they want to place the order right where they found the rate.
          </p>
          <p>
            We then interviewed <strong>five agents</strong> while they worked through search, compare and book. Three pain points came up in every session:
          </p>

          <ol className="not-prose my-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { n: "01", t: "Not sure how to get started", q: "When I opened the main page, I saw a lot of long blank fields and a small button, and I don’t know how to start." },
              { n: "02", t: "Beyond understanding", q: "When I am comparing prices, there are many technical terms and abbreviations that I don’t understand." },
              { n: "03", t: "Lack of efficiency", q: "I need to spend a lot of time figuring out the relationship between the different pieces of information." },
            ].map((pp) => (
              <li key={pp.n} className="rounded-xl bg-white border border-black/5 p-6">
                <div className="t-eyebrow mb-3">{pp.n}</div>
                <p className="t-h5 mb-3">{pp.t}</p>
                <p className="t-muted italic">&ldquo;{pp.q}&rdquo;</p>
              </li>
            ))}
          </ol>
        </SectionText>

        <div className="not-prose mt-12 rounded-2xl bg-[#1A1A1A] px-8 py-10 md:px-12 md:py-12">
          <p className="t-eyebrow !text-[#8B7BFF] mb-4">Reframed design question</p>
          <h3 className="t-display text-white">
            How might we make searching, comparing and booking a drayage rate feel obvious to an agent who doesn&rsquo;t speak the industry&rsquo;s language?
          </h3>
        </div>
      </>
    ),
  },

  /* ───────────────────────── 05 WORKSHOPS & IDEATION ───────────────────────── */
  {
    id: "ideation",
    title: "Workshops & Ideation",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Diverge with the team, converge with the business</h3>
        <p>
          With 90% of the interface up for change, we needed the cross-functional team aligned before drawing anything. I ran the process as a sequence of short workshops, each ending in a decision.
        </p>

        <h4 className="t-h4 mb-1 !mt-10">1. Internal critique</h4>
        <p className="!mt-0">
          A quick product critique to collect every refinement idea on the table. I organised the findings into a deck and presented it to the cross-functional team so product vision and decisions started from the same picture.
        </p>
        <SectionImage src="/images/drayeasy/Internal Critic.png" alt="Internal product critique board" />

        <h4 className="t-h4 mb-1 !mt-12">2. Competitive analysis</h4>
        <p className="!mt-0">
          How do competitors handle our priority features? We compared user flow, information structure and visual language, and borrowed the patterns agents would already recognise.
        </p>
        <SectionImage src="/images/drayeasy/Competitve analysis-2.png" alt="Competitive analysis of logistics quoting platforms" />

        <h4 className="t-h4 mb-1 !mt-12">3. Ideas, organised along the user flow</h4>
        <p className="!mt-0">
          Concepts were framed step by step &mdash; search, compare, book &mdash; then voted on and clustered. Framing by flow kept the discussion about the agent&rsquo;s job rather than about features.
        </p>
        <SectionImage src="/images/drayeasy/Internal Critique-V3.png" alt="Ideas organised within the user flow framework" />

        <h4 className="t-h4 mb-1 !mt-12">4. Refine for customer value</h4>
        <p className="!mt-0">
          A second pass refined the clustered ideas against empathy and customer value. The diverge-converge rhythm is what surfaced the root problem: not missing data, but data agents couldn&rsquo;t relate to each other.
        </p>
        <SectionImage src="/images/drayeasy/Ideation.png" alt="Refined ideas focused on customer value" />

        <h4 className="t-h4 mb-1 !mt-12">5. Evaluate with PM and CTO</h4>
        <p className="!mt-0">
          I invited the PM, designers and the CTO to an evaluative workshop to rank the ideas by priority and technical feasibility. This is where the scope for the 16 weeks was fixed &mdash; and where the rate comparison page became the centre of the work.
        </p>
        <SectionImage src="/images/drayeasy/Evaluation.png" alt="Evaluative workshop results ranking ideas by priority and feasibility" />
      </SectionText>
    ),
  },

  /* ───────────────────────── 06 LAYOUT EXPLORATION ───────────────────────── */
  {
    id: "layout-exploration",
    title: "Layout Exploration",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">One layout that follows how an agent actually compares</h3>
        <p>
          Three other designers and I explored low-fidelity layouts for the rate comparison page. With the PM we settled on four sections &mdash; <strong>cards, a map, and two tables</strong> &mdash; ordered the way an agent reasons before booking: which route, what base rate, what price range, what extra fees.
        </p>
        <SectionImage src="/images/drayeasy/Layout Explore.jpg" alt="Low-fidelity layout explorations for the rate comparison page" />
      </SectionText>
    ),
  },

  /* ───────────────────────── 07 DESIGN ITERATION ───────────────────────── */
  {
    id: "design-iteration",
    title: "Design Iteration",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Two rounds of moderated testing, three components reshaped</h3>
        <p>
          We ran two moderated usability studies with five participants on the map and tables, recording reactions and comments, finding patterns, and reporting to the PM after each round. Three components changed materially.
        </p>

        <h4 className="t-h4 mb-1 !mt-10">1. Price-range table &mdash; from a rate list to a comparison</h4>
        <p className="!mt-0">
          The table exists to show the real price per terminal once the base rate is applied. Two iterations later the client, CTO and designers agreed the final version was more comparable, more digestible and easier on the eye &mdash; the test was whether an agent could rank terminals without doing arithmetic.
        </p>
        <SectionImage src="/images/drayeasy/Iterations-table of price range.png" alt="Iterations of the terminal price-range table" />

        <h4 className="t-h4 mb-1 !mt-12">2. Accessorial charges &mdash; from &ldquo;minor&rdquo; to &ldquo;how likely?&rdquo;</h4>
        <p className="!mt-0">
          Stakeholders saw accessorial fees as minor: small relative to the base rate and not always applied. Interviews showed agents cared less about the amount than about the <strong>likelihood of being charged</strong>. That gap between what the business thought mattered and what users asked for drove the redesign of this table.
        </p>
        <SectionImage src="/images/drayeasy/Iterations-table of accessorial charges.png" alt="Iterations of the accessorial charges table" />

        <h4 className="t-h4 mb-1 !mt-12">3. Interactive map &mdash; knowing what not to build</h4>
        <p className="!mt-0">
          The map mirrors cards and tables so agents can compare spatially. Testers asked for zoom-in with pop-up details when moving between cards and tables; after talking with the CTO we dropped it &mdash; the map is a third-party control and the behaviour wasn&rsquo;t feasible in scope. The decision kept the launch date and left a clear item for the next release.
        </p>
        <SectionImage src="/images/drayeasy/Iterations-interactive map.png" alt="Iterations of the interactive route map" />
      </SectionText>
    ),
  },

  /* ───────────────────────── 08 REFLECTION ───────────────────────── */
  {
    id: "reflection",
    title: "Reflection",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">What a B2B redesign taught me</h3>
        <ol className="not-prose my-8 divide-y divide-black/10">
          {[
            {
              n: "01",
              t: "In B2B, domain knowledge is the first deliverable",
              d: "Without understanding intermodal transport I knew less than the users, which skewed early research judgement. Front-loading stakeholder sessions — terminology, market context, an internal critique — fixed that before interviews started.",
            },
            {
              n: "02",
              t: "Affordances carry the flow",
              d: "Explicit affordances in the search field, fees tucked under a dropdown in the terminal table, and familiar patterns like cards and price-range bars let agents compare by instinct instead of by reading.",
            },
            {
              n: "03",
              t: "Ship what the engineers can build, then follow up",
              d: "Ninety percent of the interface changed and some features were cut for technical constraints; the launched version differed from the hi-fi. Proactive follow-ups after launch turned those gaps into a second round of iterative tests.",
            },
            {
              n: "04",
              t: "User needs and business goals are weighed, not ranked",
              d: "Under development-time pressure, every feature was prioritised against both. Effective B2B SaaS design is the discipline of making that trade visible to the team instead of deciding it alone.",
            },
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

export default function DrayEasyPage() {
  return (
    <CaseStudyLayout
      title={
        <>
          <span className="block t-eyebrow mb-5">DrayEasy &middot; Product Design &middot; 2023</span>
          <span className="text-primary font-bold">Instant Quotes for Freight</span>
        </>
      }
      subtitle="Redesigning a drayage quoting portal so freight agents can search, compare and book in one flow — launched September 2023."
      tags={["B2B SaaS", "Logistics", "Web App", "Launched 2023"]}
      heroImage="/images/drayeasy/Display.png"
      sections={sections}
      atAGlance={
        <p>
          One of five designers on a 16-week redesign for DrayEasy, a US drayage quoting and booking platform. I took part in research, ideation and evaluation workshops across the whole product, then owned the <strong>rate comparison experience</strong> &mdash; base-rate cards, terminal price-range tables and the interactive map &mdash; through two rounds of usability testing to hand-off. I also led the Mapbox implementation and completed the design system. Within three months of launch, <strong>order value doubled</strong> and <strong>search rate rose 62.7%</strong>.
        </p>
      }
      sidebar={{
        role: "Product Designer",
        teammates: ["Bing Liu (Lead)", "Wenxin Li (Me)", "Sherry Wei", "Su Wang", "Huiyi An"],
        tools: ["Figma", "Mapbox", "Adobe Illustrator", "Photoshop", "User Interview"],
        timeline: "Mar – Jun 2023 (16 weeks) · Launched Sep 2023",
        client: "DrayEasy Inc.",
      }}
    />
  );
}
