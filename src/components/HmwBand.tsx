/**
 * Full-bleed dark band for the "How might we" statement.
 * Breaks out of the 1040px content column to the viewport edges; inner text
 * aligns to the same 1200px column the layout uses for full-bleed sections.
 */
export default function HmwBand({ label = "Strategic Framing", children }: { label?: string; children: React.ReactNode }) {
  return (
    <div className="not-prose mt-16 relative left-1/2 w-screen -translate-x-1/2 bg-[#1A1A1A]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[120px] py-16 md:py-20">
        <p className="t-eyebrow !text-[#8B7BFF] mb-5">{label}</p>
        <h3 className="t-display text-white max-w-[1000px]">{children}</h3>
      </div>
    </div>
  );
}
