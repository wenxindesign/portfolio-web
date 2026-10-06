import Image from "next/image";
import ScaledFrame from "./ScaledFrame";
import SectionNav from "./SectionNav";

interface Section {
  id: string;
  title: string;
  content: React.ReactNode;
  fullBleed?: boolean;
  dark?: boolean;
}

interface ImpactItem {
  number: string;
  label: string;
}

interface CaseStudyLayoutProps {
  title: React.ReactNode;
  subtitle: string;
  tags: string[];
  heroImage?: string;
  /** Full-bleed live HTML hero (e.g. /hero-opus-light.html). Takes precedence over heroImage. */
  heroIframe?: string;
  heroFullBleed?: boolean;
  heroBgColor?: string;
  /** 'cover' (default) fills the band; 'contain' shows the whole image inside a centered max-width box */
  heroFit?: "cover" | "contain";
  /** CSS aspect-ratio string for the image box, e.g. "2975/1829" */
  heroAspect?: string;
  /** Max width (px) of the image box when heroFit="contain" */
  heroMaxWidth?: number;
  sections: Section[];
  atAGlance?: React.ReactNode;
  impact?: ImpactItem[];
  sidebar: {
    role?: string;
    teammates?: string[];
    tools?: string[];
    timeline?: string;
    client?: string;
    awards?: string[];
  };
}

export default function CaseStudyLayout({
  title,
  subtitle,
  tags,
  heroImage,
  heroIframe,
  heroFullBleed,
  heroBgColor,
  heroFit = "cover",
  heroAspect,
  heroMaxWidth,
  sections,
  atAGlance,
  impact,
  sidebar,
}: CaseStudyLayoutProps) {
  return (
    <>
    <div className="min-h-screen relative">
      {/* Sticky Sidebar Nav - fixed to left edge, outside body padding */}
      <aside className="hidden lg:block fixed left-0 top-1/2 -translate-y-1/2 z-40 w-[180px] pl-6">
        <SectionNav items={sections.map((s) => ({ id: s.id, title: s.title }))} />
      </aside>

      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-[200px] pt-24 pb-1">
        <h1 className="font-thicccboi text-4xl md:text-5xl lg:text-[56px] tracking-[-0.025em] leading-[1.08] mb-3">
          {title}
        </h1>
        <p className="text-[18px] md:text-[20px] text-body font-normal leading-[1.55] max-w-[760px] mb-6">
          {subtitle}
        </p>
        <div className="flex flex-wrap gap-3 mb-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 text-sm border border-black/15 rounded-full text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* Hero */}
      {heroIframe ? (
        <section className="w-full overflow-hidden" style={{ backgroundColor: heroBgColor || '#F4F3F8' }}>
          <ScaledFrame
            src={heroIframe}
            width={3200}
            height={heroAspect ? Math.round(3200 / (Number(heroAspect.split("/")[0]) / Number(heroAspect.split("/")[1]))) : 1080}
            title="Case study hero"
          />
        </section>
      ) : heroImage && heroFullBleed ? (
        <section className="w-full overflow-hidden" style={{ backgroundColor: heroBgColor || '#0a1628' }}>
          {heroFit === "contain" ? (
            <div className="mx-auto px-6 py-14 md:py-20" style={{ maxWidth: heroMaxWidth ? `${heroMaxWidth}px` : '1240px' }}>
              <div className="relative w-full" style={{ aspectRatio: heroAspect || '16/10' }}>
                <Image
                  src={heroImage}
                  alt="Case study hero image"
                  fill
                  className="object-contain"
                  sizes="(max-width: 1240px) 100vw, 1240px"
                  priority
                  unoptimized
                />
              </div>
            </div>
          ) : (
            <div className="relative w-full" style={{ aspectRatio: heroAspect || '3200/1080' }}>
              <Image
                src={heroImage}
                alt="Case study hero image"
                fill
                className="object-cover"
                sizes="100vw"
                priority
                unoptimized
              />
            </div>
          )}
        </section>
      ) : heroImage ? (
        <section className="max-w-[1440px] mx-auto px-6 lg:px-[200px] pb-12">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#0a1628] shadow-md">
            <Image
              src={heroImage}
              alt="Case study hero image"
              fill
              className="object-cover"
              sizes="(max-width: 1440px) 100vw, 1200px"
              priority
              unoptimized
            />
          </div>
        </section>
      ) : null}

      {/* Content Area */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[200px] pt-16">
        {/* At-a-Glance */}
        {atAGlance && (
          <div className="mb-8">
            <h2 className="t-h4 mb-2.5">At-A-Glance</h2>
            <div className="t-body [&_strong]:font-semibold [&_strong]:text-primary">{atAGlance}</div>
          </div>
        )}

        {/* Project Info */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-10 gap-y-6 mb-8">
          {sidebar.role && (
            <div className="flex flex-col gap-2.5">
              <p className="t-meta-label">Role</p>
              <p className="t-meta-value">{sidebar.role}</p>
            </div>
          )}
          {sidebar.teammates && sidebar.teammates.length > 0 && (
            <div className="flex flex-col gap-2.5">
              <p className="t-meta-label">Team</p>
              <p className="t-meta-value">{sidebar.teammates.join(", ")}</p>
            </div>
          )}
          {sidebar.timeline && (
            <div className="flex flex-col gap-2.5">
              <p className="t-meta-label">Timeline</p>
              <p className="t-meta-value">{sidebar.timeline}</p>
            </div>
          )}
          {sidebar.client && (
            <div className="flex flex-col gap-2.5">
              <p className="t-meta-label">Client</p>
              <p className="t-meta-value">{sidebar.client}</p>
            </div>
          )}
          {sidebar.awards && sidebar.awards.length > 0 && (
            <div className="flex flex-col gap-2.5 col-span-2">
              <p className="t-meta-label">Awards</p>
              {sidebar.awards.map((award, i) => (
                <p key={i} className="t-meta-value">{award}</p>
              ))}
            </div>
          )}
        </div>

        {/* Impact */}
        {impact && impact.length > 0 && (
          <div className="mb-4">
            <h2 className="t-h4 mb-1.5">Impact</h2>
            <div className="flex justify-between">
              {impact.map((item, i) => (
                <div key={i} className="flex flex-col gap-1.5">
                  <p className="font-thicccboi text-[35px] font-bold text-[#5B3FFF]">{item.number}</p>
                  <p className="t-meta-value">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>

    {/* Sections - rendered at top level to allow full-bleed */}
    {sections.map((section) => (
      section.fullBleed ? (
        <section
          key={section.id}
          id={section.id}
          className={`w-full scroll-mt-24 ${section.dark ? 'bg-[#1A1A1A]' : 'bg-surface'}`}
          style={{ marginTop: '96px' }}
        >
          <div className="max-w-[1440px] mx-auto px-6 lg:px-[120px] py-16 md:py-20">
            <h2 className={`font-thicccboi text-[14px] font-semibold mb-2 uppercase tracking-wider ${section.dark ? 'text-[#8B7BFF]' : 'text-[#5B3FFF]'}`}>{section.title}</h2>
            <div className={`prose max-w-none t-body [&_p:not(.not-prose_*)]:text-[17px] [&_p:not(.not-prose_*)]:leading-[1.7] [&_p:not(.not-prose_*)]:text-body [&_li:not(.not-prose_*)]:text-[17px] [&_li:not(.not-prose_*)]:leading-[1.7] [&_li:not(.not-prose_*)]:text-body [&_strong:not(.not-prose_*)]:font-semibold [&_strong:not(.not-prose_*)]:text-primary [&>*:first-child]:mt-0 [&>*:first-child>*:first-child]:mt-0 [&_h3:first-child]:mt-0 ${section.dark ? '!text-white/80 [&_h3]:text-white [&_strong]:text-white [&_p:not(.not-prose_*)]:!text-white/80' : ''}`}>
              {section.content}
            </div>
          </div>
        </section>
      ) : (
        <div key={section.id} className="max-w-[1440px] mx-auto px-6 lg:px-[200px]" style={{ marginTop: '96px' }}>
          <section id={section.id} className="scroll-mt-24">
            <h2 className="font-thicccboi text-[14px] font-semibold text-[#5B3FFF] mb-2 uppercase tracking-wider">{section.title}</h2>
            <div className="prose max-w-none t-body [&_p:not(.not-prose_*)]:text-[17px] [&_p:not(.not-prose_*)]:leading-[1.7] [&_p:not(.not-prose_*)]:text-body [&_li:not(.not-prose_*)]:text-[17px] [&_li:not(.not-prose_*)]:leading-[1.7] [&_li:not(.not-prose_*)]:text-body [&_strong:not(.not-prose_*)]:font-semibold [&_strong:not(.not-prose_*)]:text-primary [&>*:first-child]:mt-0 [&>*:first-child>*:first-child]:mt-0 [&_h3:first-child]:mt-0">
              {section.content}
            </div>
          </section>
        </div>
      )
    ))}
    </>
  );
}
