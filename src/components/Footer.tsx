const LOCATION = "Boston and New York";
const EMAIL = "wenxinli.design@gmail.com";

const LINKS = [
  { label: "Resume", href: "/resume.pdf" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/wenxin-li-design" },
  { label: "Instagram", href: "https://www.instagram.com/" },
];

export default function Footer() {
  return (
    <footer id="contact" className="mt-32">
      <div className="w-full px-6 lg:px-24">
        <div className="t-caption text-secondary pb-4 border-b border-black/10">Contact me</div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 pt-16 lg:pt-24 pb-16">
          <h2 className="font-thicccboi text-[40px] md:text-[56px] lg:text-[64px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary max-w-[560px]">
            A product designer based in {LOCATION}
          </h2>

          <div className="lg:pt-24">
            <a
              href={`mailto:${EMAIL}`}
              className="block font-thicccboi text-[24px] md:text-[32px] lg:text-[36px] text-secondary hover:text-primary transition-colors leading-tight break-all"
            >
              {EMAIL}
            </a>

            <div className="mt-20 lg:mt-28 flex items-center gap-8 text-[15px] font-medium">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-[#5B3FFF] transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between pb-10 pt-16">
          <div className="flex items-center gap-4">
            <span className="text-5xl font-semibold text-accent/70 leading-none" style={{ fontFamily: "'Caveat', cursive" }}>W</span>
            <span className="text-sm text-secondary">&copy; {new Date().getFullYear()} · All rights reserved</span>
          </div>
          <a
            href="#"
            aria-label="Back to top"
            className="w-10 h-10 flex items-center justify-center text-primary hover:text-[#5B3FFF] transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
