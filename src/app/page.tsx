import CaseStudyCard from "@/components/CaseStudyCard";

const caseStudies = [
  {
    tags: ["B2C AI SaaS", "Performance Diagnosis"],
    title: "Opus Clip - From Metrics to Diagnosis",
    description:
      "Designing a structured system that helps creators understand performance and improve their videos.",
    awards: [],
    href: "/work/opus-clip",
    imageSrc: "/images/home/opus-preview.png",
    imageAlt: "Opus Clip dashboard showing performance analytics",
  },
  {
    tags: ["B2B SaaS", "Web"],
    title: "DrayEasy - Make your drayage easier",
    description:
      "Revamping the web platform and empowering freight agent's logistic journey with instant quotes.",
    awards: [],
    href: "/work/drayeasy",
    imageSrc: "/images/home/DrayEasy.png",
    imageAlt: "DrayEasy platform showing freight logistics interface",
  },
  {
    tags: ["Accessibility", "Smart Glasses", "Companion App"],
    title: "Captify - Captions for Real Life",
    description:
      "Smart glasses that turn speech and the sounds around you into real-time captions for the deaf and hard of hearing.",
    awards: ["Winner | Red Dot Design Award"],
    href: "/work/captify",
    imageSrc: "/images/home/captify-preview.jpg",
    imageAlt: "Captify smart glasses with captions on the lenses",
  },
  {
    tags: ["B2C Fintech", "Mobile App"],
    title: "Sanctify - Investment in Good Faith",
    description:
      "Launching a trustworthy and delightful onboarding experience for investors make well-informed decisions in line with Catholic values.",
    awards: [
      "Winner | 2023 Red Dot - Design Concept (NDA)",
      "Finalist | 2023 iF Design Awards",
    ],
    href: "/work/sanctify",
    imageSrc: "/images/home/sanctify-preview.png",
    imageAlt: "Sanctify app preview showing mobile screens",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient hero-soft w-full -mt-16">
        <div className="hero-shimmer" aria-hidden="true" />
        <div className="max-w-[1440px] mx-auto px-6 lg:px-[120px] pt-[calc(140px+64px)] pb-[140px] font-thicccboi relative">
          <div>
              <p className="text-base md:text-lg text-secondary tracking-[-0.01em] mb-6">
                AI-savvy · Research-driven · Red Dot Winner
              </p>

              <h1 className="text-4xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight max-w-4xl mb-4">
                <span className="text-primary font-semibold">I&apos;m </span>
                <span className="text-primary" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.25em", fontWeight: 600 }}>Wen</span>
                <span className="text-primary font-semibold">,</span>
              </h1>
              <h1 className="text-3xl md:text-4xl lg:text-[46px] tracking-[-0.01em] max-w-5xl mb-12" style={{ lineHeight: 1.4 }}>
                <span className="text-primary font-semibold">Product designer</span>
                <span className="text-primary"> who turns complex systems into clear decisions.</span>
              </h1>

              <div className="space-y-1 text-base md:text-lg text-secondary">
                {[
                  { pre: "Product designer at ", name: "Antigma.ai", href: "https://antigma.ai", post: " — AI agents and developer tools" },
                  { pre: "Ex-Design Lead at ", name: "Opus Clip", href: "https://www.opus.pro", post: " — AI video, B2C SaaS" },
                  { pre: "4 years of landscape architecture at ", name: "Sasaki", href: "https://www.sasaki.com/", post: " — designing systems before screens" },
                  { pre: "MDes from ", name: "Rhode Island School of Design", href: "https://www.risd.edu" },
                ].map((l) => (
                  <p key={l.name}>
                    {l.pre}
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-[#5B3FFF] font-medium hover:text-primary transition-colors">
                      {l.name} <span aria-hidden>↗</span>
                    </a>
                    {l.post && <span className="text-primary font-medium">{l.post}</span>}
                  </p>
                ))}
              </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-[120px] py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 auto-rows-fr">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.title} {...study} />
          ))}
        </div>
      </section>

      {/* More work */}
      <section className="w-full px-6 lg:px-24 pb-8">
        <div className="t-caption text-secondary pb-4 border-b border-black/10">Studio</div>
        <div className="pt-16 lg:pt-24">
          <h2 className="font-thicccboi text-[40px] md:text-[56px] lg:text-[64px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary whitespace-nowrap">
            Screens are only part of what I make.
          </h2>
          <a
            href="/studio"
            className="group inline-flex items-center gap-2 mt-6 font-thicccboi text-[24px] md:text-[32px] lg:text-[36px] text-secondary hover:text-primary transition-colors leading-tight"
          >
            See the studio
            <svg className="w-7 h-7 md:w-8 md:h-8 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
