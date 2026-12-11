import Image from "next/image";

export const metadata = {
  title: "Studio | Wenxin Li",
  description: "Design, research & paint places where you feel a presence.",
};

const projects = [
  {
    title: "Changchun Middle Mt. Framework Plan",
    subtitle: "Work done at Sasaki",
    award: "Honor | 2023 BSLA",
    tags: ["Hybrid Mapping", "GIS Calculating", "Data Visualize"],
    description:
      "This image depicts the overall vision for the Changchun Middle Water Landscape Master Plan. Through GIS research and ecological analysis, we aim to reconnect fragmented landscapes using landscape ecological restoration methods, injecting vitality into the landscape.",
    image: "/images/studio/changchun.jpg",
  },
  {
    title: "Perceptual Physicality of Space & Color",
    subtitle: "Work done at RISD",
    award: null,
    tags: ["Research on Cognitive Science"],
    description:
      'This artwork captures the breathtaking essence of the subject. Utilizing metrics to delve into cognition via phenomenology, spatial concepts, art, and perceptual psychology, this map presents a comprehensive understanding of vitality, relationships, and essence.',
    image: "/images/studio/perception-1.jpg",
  },
  {
    title: "Recording the Chinese Historical Landscape",
    subtitle: "Work done at Nanjing Forestry University",
    award: null,
    tags: ["The Initial of My Story: Painting"],
    description:
      "In 2014, I used a syringe pen to capture corners of classical gardens. Since then, I\u2019ve gradually begun to sense the power that time bestows upon space. The activities of people within historical events, and the events they generate, in turn, endow time with meaning.",
    image: "/images/studio/chinese-landscape.jpg",
  },
];

export default function StudioPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-[120px] pt-28 pb-20">
        <h1 className="font-thicccboi text-3xl md:text-4xl lg:text-5xl leading-snug tracking-[-0.02em] whitespace-nowrap">
          <span className="text-secondary">I also design, research &amp; paint </span>
          <span className="text-primary font-bold">places</span>
        </h1>
        <p className="font-thicccboi text-3xl md:text-4xl lg:text-5xl tracking-[-0.02em] mt-2">
          <span className="text-secondary">where you feel a </span>
          <span className="text-primary font-bold">presence</span>
          <span className="text-secondary">.</span>
        </p>
        <p className="text-secondary mt-4 max-w-3xl text-lg">
          Uncover the <strong className="text-primary">perception</strong> and <strong className="text-primary">physicality</strong> of space by generating visualized mapping, data, model, artwork, and more.
        </p>
      </section>

      {/* Projects */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-[120px] pb-16 space-y-20">
        {projects.map((project, i) => (
          <div key={i} className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 lg:gap-12">
            {/* Left: Info */}
            <div>
              <h2 className="font-thicccboi text-2xl font-medium tracking-[-0.02em] text-primary mb-2">{project.title}</h2>
              <p className="text-sm text-secondary mb-1">{project.subtitle}</p>
              {project.award && (
                <p className="text-sm text-accent font-medium mb-3">{project.award}</p>
              )}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs px-3 py-1 bg-background border border-black/5 rounded-full text-secondary">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-sm text-secondary leading-relaxed">{project.description}</p>
            </div>

            {/* Right: Image */}
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-surface border border-black/5 shadow-sm">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 800px"
              />
            </div>
          </div>
        ))}
      </section>

      {/* End */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-[120px] py-16 text-center">
        <p className="font-thicccboi text-2xl text-secondary tracking-[-0.02em]">The End</p>
        <p className="text-secondary mt-2">Thanks for Reading.</p>
      </section>
    </div>
  );
}
