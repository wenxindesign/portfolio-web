import CaseStudyLayout from "@/components/CaseStudyLayout";
import Image from "next/image";

export const metadata = {
  title: "Sanctify | Wenxin Li",
  description:
    "A faith-based investing app that lets everyday Catholics screen companies, build portfolios and invest in line with their values. Red Dot winner, iF finalist; 20,000+ waitlist sign-ups.",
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

/** Two GIFs side by side for mobile flows. */
function ImagePair({ a, b }: { a: { src: string; alt: string }; b: { src: string; alt: string } }) {
  return (
    <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-6">
      {[a, b].map((im) => (
        <div key={im.src} className="relative w-full aspect-video rounded-xl overflow-hidden bg-surface border border-black/5">
          <Image src={im.src} alt={im.alt} fill className="object-contain" sizes="(max-width: 1440px) 50vw, 520px" unoptimized />
        </div>
      ))}
    </div>
  );
}

const sections = [
  /* ───────────────────────── 01 IMPACT ───────────────────────── */
  {
    id: "impact",
    title: "Business Impact",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Launched, recognised, and waited for</h3>
        <div className="not-prose my-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { n: "−40%", l: "Onboarding drop-off" },
            { n: "20,000+", l: "Waitlist sign-ups" },
            { n: "Red Dot", l: "Winner · Design Concept 2023" },
            { n: "iF", l: "Finalist · iF Design Award 2023" },
          ].map((m) => (
            <div key={m.l}>
              <p className="font-thicccboi text-[40px] leading-none font-bold text-[#5B3FFF] mb-2">{m.n}</p>
              <p className="t-muted">{m.l}</p>
            </div>
          ))}
        </div>
        <p className="t-caption">Drop-off measured on the onboarding flow against the pre-redesign prototype in two rounds of user testing; waitlist figure from the client at launch.</p>
      </SectionText>
    ),
  },

  /* ───────────────────────── 02 SOLUTION ───────────────────────── */
  {
    id: "solution",
    title: "Solution",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">An investing app where faith is a filter, not a footnote</h3>
        <p>
          Sanctify lets everyday Catholics screen companies for alignment with their values, build and invest in portfolios, and join a community working toward the common good. Our brief was the onboarding and home experience; the three design moves below each answer one of the engagement problems we found in research.
        </p>

        <h4 className="t-h4 mb-1 !mt-10">1. From uncandid to informative</h4>
        <p className="!mt-0">
          Half of the users we tested did not understand how screening worked. We made it visible: transparent <strong>screen reports</strong>, smart collections organised under the FFV scorecard, and the ability to browse those collections before investing a dollar.
        </p>
        <SectionImage src="/images/sanctify/1_Screen_reports_3.gif" alt="Transparent screening reports" />

        <h4 className="t-h4 mb-1 !mt-12">2. From complicated to convenient</h4>
        <p className="!mt-0">
          A quick login and a home that surfaces <strong>popular market movers</strong> give users an investing channel in one tap instead of a form in six.
        </p>
        <ImagePair
          a={{ src: "/images/sanctify/2_Colelction.gif", alt: "Collections on the home screen" }}
          b={{ src: "/images/sanctify/4_Market_Mover.gif", alt: "Market movers feature" }}
        />

        <h4 className="t-h4 mb-1 !mt-12">3. From boring to delightful</h4>
        <p className="!mt-0">
          Onboarding uses original illustrations to leave a positive, relaxed and professional first impression &mdash; a deliberate counter to the cold, chart-first feel of most investing apps.
        </p>
        <ImagePair
          a={{ src: "/images/sanctify/5_New_1.gif", alt: "New user onboarding" }}
          b={{ src: "/images/sanctify/6_getting.gif", alt: "Getting started flow" }}
        />
        <SectionImage src="/images/sanctify/3_Welcomeback.gif" alt="Welcome back experience for returning users" caption="Returning users get a warm, personalised re-entry." />

        <h4 className="t-h4 mb-1 !mt-12">Core features at a glance</h4>
        <p className="!mt-0">
          Faith-based ESG news and categories; screening of 20,000+ securities through the exclusive FFV scorecard; and a guided, transparent onboarding that builds trust before the first trade.
        </p>
        <SectionImage src="/images/sanctify/feature-1.png" alt="Faith-based categories and sustainable stock information" />
        <SectionImage src="/images/sanctify/feature-2.png" alt="Screening through the FFV scorecard" />
        <SectionImage src="/images/sanctify/Feature-3-Getting on-board.png" alt="Onboarding with trustworthy guidance" />
      </SectionText>
    ),
  },

  /* ───────────────────────── 03 BUSINESS TRIGGER ───────────────────────── */
  {
    id: "business-trigger",
    title: "Business Trigger",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Faith-based investing existed &mdash; for institutions, not for people</h3>
        <p>
          Values-aligned investing weighs financial return against environmental, social and governance factors. For Catholic investors it adds a further screen: alignment with church teaching. The products that offered this were built for institutions and advisors; everyday Catholics had no accessible way in.
        </p>
        <p>
          Sanctify (IWP Capital) set out to change that with a consumer app. The high-level goal: make faith-based investing accessible to modern, everyday Catholics and individuals of similar faiths &mdash; and in doing so push demand for socially responsible investment.
        </p>
        <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { t: "Embrace business values", d: "Serve the underrepresented and promote human dignity. Advocate for investors to adopt faith-based ESG investing that enhances the common good." },
            { t: "Increase conscious practices", d: "Stimulate demand for socially responsible investments and encourage companies to adopt environmentally and socially conscious policies." },
          ].map((v) => (
            <div key={v.t} className="rounded-xl bg-white border border-black/5 p-6">
              <p className="t-h5 mb-2">{v.t}</p>
              <p className="t-muted">{v.d}</p>
            </div>
          ))}
        </div>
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
          <h3 className="t-h3 mb-3">Trust first, guidance second</h3>
          <p>
            Stakeholder meetings established the audience: U.S. Catholics and Catholic institutions make up a significant share of U.S. investors. To understand their habits, goals and preferences we interviewed <strong>five participants</strong> and synthesised three user profiles.
          </p>
          <SectionImage src="/images/sanctify/Users.png" alt="Target user demographics" />

          <ol className="not-prose my-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { n: "01", t: "Catholic values build instant trust", d: "A Catholic investing app earns credibility before the first screen." },
              { n: "02", t: "Updates keep people coming back", d: "Users create an account and stay when there are motivation triggers and visible updates." },
              { n: "03", t: "People want guidance", d: "Professional help or recommendations on which companies to invest in." },
            ].map((f) => (
              <li key={f.n} className="rounded-xl bg-white border border-black/5 p-6">
                <div className="t-eyebrow mb-3">{f.n}</div>
                <p className="t-h5 mb-2">{f.t}</p>
                <p className="t-muted">{f.d}</p>
              </li>
            ))}
          </ol>
          <SectionImage src="/images/sanctify/Personas.png" alt="User personas" />
          <SectionImage src="/images/sanctify/Personas-1.png" alt="User persona details" />

          <p>
            Looking at engagement data, three words kept describing why people dropped off: the experience felt <strong>uncandid</strong>, <strong>complicated</strong>, and <strong>boring</strong>. Those three became the structure for everything that followed.
          </p>
          <SectionImage src="/images/sanctify/Goal.png" alt="Design goals derived from the three engagement problems" />
        </SectionText>

        <div className="not-prose mt-12 rounded-2xl bg-[#1A1A1A] px-8 py-10 md:px-12 md:py-12">
          <p className="t-eyebrow !text-[#8B7BFF] mb-4">Design question</p>
          <h3 className="t-display text-white">
            How might we design an informative, convenient and delightful mobile experience where people can invest with purpose and screen with confidence?
          </h3>
        </div>
      </>
    ),
  },

  /* ───────────────────────── 05 COMPETITIVE ANALYSIS ───────────────────────── */
  {
    id: "competitive-analysis",
    title: "Competitive Analysis",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">What mainstream investing apps already taught users to expect</h3>
        <p>
          We examined six well-known investment apps &mdash; Robinhood, Stash, Ellevest among them &mdash; to understand the patterns our users already carried in their heads. Three carried over directly:
        </p>
        <ol className="not-prose my-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { n: "01", t: "Home as a hub", d: "Functions and overview on the surface for easy discovery." },
            { n: "02", t: "Personalisation", d: "Smart portfolios or system recommendations tailored to each user." },
            { n: "03", t: "Illustration", d: "Bright colour and illustration to lift engagement." },
          ].map((f) => (
            <li key={f.n} className="rounded-xl bg-white border border-black/5 p-6">
              <div className="t-eyebrow mb-3">{f.n}</div>
              <p className="t-h5 mb-2">{f.t}</p>
              <p className="t-muted">{f.d}</p>
            </li>
          ))}
        </ol>
        <SectionImage src="/images/sanctify/Competitive Analysis.png" alt="Competitive analysis of six investment apps" />
      </SectionText>
    ),
  },

  /* ───────────────────────── 06 ARCHITECTURE ───────────────────────── */
  {
    id: "architecture",
    title: "Architecture",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Key paths first, then the whole picture</h3>
        <p>
          We started from core path scenarios that include the screening steps &mdash; a fast way through wireframing and information architecture when the product is still being defined.
        </p>
        <SectionImage src="/images/sanctify/Kay path scenarios.png" alt="Key path scenarios" />
        <p>
          Workshops then built out the information architecture: the big picture of the flow, with screening and its related functions placed on each page.
        </p>
        <SectionImage src="/images/sanctify/IA.png" alt="Information architecture" />
        <SectionImage src="/images/sanctify/Userflow.png" alt="User flow" />
        <SectionImage src="/images/sanctify/Homepage User Flow.png" alt="Homepage user flow" caption="The homepage flow I owned." />
      </SectionText>
    ),
  },

  /* ───────────────────────── 07 DESIGN ITERATION ───────────────────────── */
  {
    id: "design-iteration",
    title: "Design Iteration",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Turning the home into a personalised hub</h3>
        <p>
          The question I kept returning to: <em>how can the home become a versatile, personalised centre where people are enriched with faith-based information and can invest with purpose in a few taps?</em> Three sub-questions drove the exploration:
        </p>
        <ol className="not-prose my-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { n: "01", t: "Which information sections belong on the home?" },
            { n: "02", t: "How do faith-based features live inside those sections?" },
            { n: "03", t: "What makes it delightful as well as informative?" },
          ].map((q) => (
            <li key={q.n} className="rounded-xl bg-white border border-black/5 p-6">
              <div className="t-eyebrow mb-3">{q.n}</div>
              <p className="t-h5">{q.t}</p>
            </li>
          ))}
        </ol>

        <h4 className="t-h4 mb-1 !mt-10">Wireframes &mdash; aligning user needs with business value</h4>
        <SectionImage src="/images/sanctify/Wireframe exploration-1.png" alt="Wireframe explorations" />
        <SectionImage src="/images/sanctify/Wireframe exploration-2.png" alt="Further wireframe iterations" />

        <h4 className="t-h4 mb-1 !mt-12">Mid-fi &mdash; testing green and white space</h4>
        <p className="!mt-0">How much green before the app stops feeling calm? Mid-fi rounds tested density and colour before any illustration was added.</p>
        <SectionImage src="/images/sanctify/Mid-fi.png" alt="Mid-fidelity explorations" />

        <h4 className="t-h4 mb-1 !mt-12">Hi-fi &mdash; two rounds of user testing</h4>
        <p className="!mt-0">The onboarding drop-off fell by 40% between the first and the refined round.</p>
        <SectionImage src="/images/sanctify/Final.png" alt="High-fidelity designs, first round" />
        <SectionImage src="/images/sanctify/Final-2.png" alt="Refined final designs" />
      </SectionText>
    ),
  },

  /* ───────────────────────── 08 VISUAL & BRANDING ───────────────────────── */
  {
    id: "visual-branding",
    title: "Visual & Branding",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Green for growth, illustration for warmth</h3>
        <p>
          Illustration was a primary design approach, not decoration: it set a positive, just and <strong>non-addictive</strong> investing environment that matched the moral values of the business. Green was chosen as the primary colour for growth, health, and social and moral responsibility.
        </p>
        <SectionImage src="/images/sanctify/Illustrative-1.png" alt="Illustration system" />
        <SectionImage src="/images/sanctify/Illustrative-2.png" alt="Illustration examples" />
        <SectionImage src="/images/sanctify/Design System.png" alt="Design system" />
        <SectionImage src="/images/sanctify/Deatils and color pallette.png" alt="Colour palette and component details" />
      </SectionText>
    ),
  },

  /* ───────────────────────── 09 REFLECTION ───────────────────────── */
  {
    id: "reflection",
    title: "Reflection",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">What Sanctify taught me</h3>
        <ol className="not-prose my-8 divide-y divide-black/10">
          {[
            {
              n: "01",
              t: "A niche is a market when the need is real",
              d: "Sanctify serves people who want their financial decisions to follow their faith. Designing for a clearly defined community made every trade-off easier to argue.",
            },
            {
              n: "02",
              t: "Collaboration multiplies impact",
              d: "Five designers, developers and a hands-on client, each with a different lens. The best decisions in this project were the ones nobody made alone.",
            },
            {
              n: "03",
              t: "Design is where technology meets ethics",
              d: "A screening engine is only useful if people trust and understand it. Making the screen transparent was as much an ethical choice as a usability one.",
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

export default function SanctifyPage() {
  return (
    <CaseStudyLayout
      title={
        <>
          <span className="block t-eyebrow mb-5">Sanctify &middot; UX Design &middot; 2022</span>
          <span className="text-primary font-bold">Faith-Based Investing, Made Approachable</span>
        </>
      }
      subtitle="A mobile investing app that lets everyday Catholics screen companies, build portfolios and invest in line with their values — Red Dot winner, iF finalist."
      tags={["B2C Fintech", "Mobile App", "Red Dot Winner", "Launched 2023"]}
      heroImage="/images/sanctify/Display.png"
      sections={sections}
      atAGlance={
        <p>
          One of five designers on an 18-week engagement for IWP Capital. I took part in research, ideation, user flows and wireframing across the product, and <strong>owned the home screen</strong> &mdash; the hub that surfaces screening, collections and market movers &mdash; working directly with the client&rsquo;s representatives through continuous iteration. The redesign cut onboarding drop-off by <strong>40%</strong>, drew <strong>20,000+</strong> waitlist sign-ups, and won a <strong>Red Dot Design Concept award</strong>.
        </p>
      }
      sidebar={{
        role: "UX Designer",
        teammates: ["Bing Liu (Lead)", "Amelia Wu", "Colette", "Sylvia", "Wenxin Li (Me)"],
        tools: ["Figma", "Illustrator", "User Survey"],
        timeline: "Jul – Nov 2022 (18 weeks) · Launched 2023",
        client: "IWP Capital",
        awards: ["Winner | 2023 Red Dot – Design Concept (NDA)", "Finalist | 2023 iF Design Awards"],
      }}
    />
  );
}
