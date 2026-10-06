import CaseStudyLayout from "@/components/CaseStudyLayout";
import Image from "next/image";

export const metadata = {
  title: "Captify | Wenxin Li",
  description:
    "Smart glasses that turn speech and environmental sound into real-time captions for the deaf and hard of hearing.",
};

function SectionText({ children }: { children: React.ReactNode }) {
  return <div className="space-y-4">{children}</div>;
}

function SectionImage({
  src,
  alt,
  caption,
  aspect = "16/9",
  dark,
}: {
  src: string;
  alt: string;
  caption?: string;
  aspect?: string;
  dark?: boolean;
}) {
  return (
    <figure className="my-8">
      <div
        className={`relative w-full rounded-xl overflow-hidden border ${dark ? "bg-[#0B0B0F] border-white/5" : "bg-surface border-black/5"}`}
        style={{ aspectRatio: aspect }}
      >
        <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 1440px) 100vw, 1040px" unoptimized />
      </div>
      {caption && <figcaption className="mt-2 t-caption text-center">{caption}</figcaption>}
    </figure>
  );
}

// TODO(Wenxin): fill in your specific role, process and decisions — see PROJECT_LOG for prompts.
const sections = [
  {
    id: "business-trigger",
    title: "Business Trigger",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Hearing loss shouldn&rsquo;t mean missing out on the conversation</h3>
        <p>
          Roughly <strong>15% of American adults</strong> report some degree of hearing loss, rising to one in four people over 60. Hearing aids amplify sound but don&rsquo;t solve comprehension in noisy rooms, group settings, or across languages. Live captioning exists on phones, but it forces people to look down at a screen instead of at the person they&rsquo;re talking to.
        </p>
        <p>
          Captify is a hard-of-hearing-owned company with a simple purpose: <strong>make every conversation accessible</strong>. The design brief was to move captions from the phone to the user&rsquo;s line of sight &mdash; a pair of everyday glasses that show who said what, in real time.
        </p>
        <SectionImage
          src="/images/captify/slide-5.jpg"
          alt="Percentage of the US population with hearing loss by age group, and the challenges and needs of deaf and hard of hearing users"
          caption="Hearing loss by age group, and what the community told us they need."
        />
      </SectionText>
    ),
  },
  {
    id: "user-research",
    title: "User Research",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Three challenges, three needs</h3>
        <p>
          Talking with deaf and hard of hearing users surfaced a consistent pattern: the problem isn&rsquo;t only hearing speech, it&rsquo;s staying aware of everything else &mdash; a doorbell, a baby crying, applause &mdash; and doing it without a device that demands constant attention.
        </p>

        <ol className="not-prose my-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { n: "01", challenge: "Difficulty detecting important daily sounds", need: "Instant awareness of critical sounds" },
            { n: "02", challenge: "Reliance on visual cues or assistive devices", need: "A simple, glanceable interface — large text, clear icons" },
            { n: "03", challenge: "Hard to follow conversations with heavy information flow", need: "Peace of mind that they are connected and won’t miss anything" },
          ].map((item) => (
            <li key={item.n} className="rounded-xl bg-white border border-black/5 p-6">
              <div className="t-eyebrow mb-3">{item.n}</div>
              <p className="t-h5 mb-3">{item.challenge}</p>
              <p className="t-muted">
                <span className="font-semibold text-primary">Need: </span>
                {item.need}
              </p>
            </li>
          ))}
        </ol>
      </SectionText>
    ),
  },
  {
    id: "strategic-framing",
    title: "Strategic Framing",
    fullBleed: true,
    dark: true,
    content: (
      <SectionText>
        <h3 className="t-display mt-2 mb-0 !text-inherit">
          How might we put captions &mdash; and the sounds around them &mdash; in a person&rsquo;s line of sight, without making them look like they&rsquo;re wearing a device?
        </h3>
      </SectionText>
    ),
  },
  {
    id: "final-design",
    title: "Final Design",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Real-time captions and AI translation, built for everyday wear</h3>
        <p>
          Captify pairs a lightweight (43 g) frame with a dual-eye display and dual beamforming microphones. Speech becomes captions in the wearer&rsquo;s field of view; environmental sounds become short alerts; a companion app handles modes, history and settings.
        </p>

        <SectionImage
          src="/images/captify/hero-glasses.jpg"
          alt="Captify smart glasses with green captions visible on the lenses"
          aspect="919/501"
          dark
          caption="Captions appear on both lenses — a balanced view with no squinting or strain."
        />

        <h4 className="t-h4 mb-1 !mt-12">1. Glanceable captions with speaker labels</h4>
        <p className="t-muted">
          Green monospaced captions sit low in the field of view. Each line is labelled by speaker, and non-speech sounds are shown inline in parentheses.
        </p>
        <SectionImage
          src="/images/captify/hud-captions.jpg"
          alt="In-lens view showing a conversation captioned by speaker, with a doorbell alert and a dog barking noted inline"
          aspect="4/3"
          dark
        />

        <h4 className="t-h4 mb-1 !mt-12">2. Alerts for the sounds that matter</h4>
        <p className="t-muted">
          Beyond speech, Captify listens for doorbells, alarms, a baby crying, laughter or applause and surfaces a brief notification &mdash; so the wearer stays aware without being flooded.
        </p>
        <SectionImage
          src="/images/captify/slide-2.jpg"
          alt="In-lens start screen next to the companion app showing notifications for a car horn, dog barking and people shouting, and four modes: Watch, Chat, Ambient, Auto"
          caption="The glasses&rsquo; start screen (left) and the companion app (right) with Watch, Chat, Ambient and Auto modes."
        />

        <h4 className="t-h4 mb-1 !mt-12">3. A companion app that stays out of the way</h4>
        <p className="t-muted">
          Four modes &mdash; <strong>Watch</strong> for TV and video, <strong>Chat</strong> for conversation, <strong>Ambient</strong> for awareness, and <strong>Auto</strong> that switches for you &mdash; plus transcript history, translation into 40+ languages, and routing to hearing aids.
        </p>

        <h4 className="t-h4 mb-1 !mt-12">4. Designed to disappear</h4>
        <p className="t-muted">
          Prescription-lens support, open-ear speakers, all-day battery and IPX4 rating were treated as accessibility requirements, not spec-sheet extras: the device only works if people are willing to wear it all day.
        </p>
        <SectionImage
          src="/images/captify/slide-7.jpg"
          alt="Captify hardware details: real-time captions, all-day battery, sweat and rain resistance, directional microphones"
        />
      </SectionText>
    ),
  },
  {
    id: "impact",
    title: "Impact",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Equitable access, recognised</h3>
        <p>
          Captify accepts vision insurance and FSA/HSA cards &mdash; removing a financial barrier that keeps most assistive hardware out of reach. The product received a <strong>Red Dot Design Award</strong>.
        </p>
        <SectionImage
          src="/images/captify/slide-4.jpg"
          alt="Equitable access: Captify accepts FSA/HSA cards and major vision insurance plans"
        />
      </SectionText>
    ),
  },
];

export default function CaptifyPage() {
  return (
    <CaseStudyLayout
      title={
        <>
          <span className="text-primary font-semibold">Captify</span>
          <br />
          <span className="text-secondary font-normal">Captions for Real Life</span>
        </>
      }
      subtitle="Smart glasses that turn speech and the sounds around you into real-time captions — designed for the deaf and hard of hearing."
      tags={["Accessibility", "Smart Glasses", "AR Interface", "Companion App", "Red Dot Award"]}
      heroImage="/images/captify/hero-glasses.jpg"
      heroFullBleed
      heroBgColor="#000000"
      heroFit="contain"
      heroAspect="919/501"
      heroMaxWidth={1100}
      sections={sections}
      atAGlance={
        <p>
          As a product designer on Captify, I worked on the <strong>in-lens caption experience</strong> and the <strong>companion app</strong> &mdash; from how captions are labelled and placed in the field of view, to how environmental alerts interrupt without overwhelming, to the app&rsquo;s mode structure. The work was recognised with a <strong>Red Dot Design Award</strong>.
          {/* TODO(Wenxin): tighten to your actual scope. */}
        </p>
      }
      impact={[
        { number: "40+", label: "Caption languages" },
        { number: "43 g", label: "Frame weight" },
        { number: "Dual-eye", label: "Display, no squinting" },
        { number: "Red Dot", label: "Design Award" },
      ]}
      sidebar={{
        role: "Product Designer",
        teammates: ["Captify team"],
        tools: ["Figma", "Prototyping"],
        timeline: "TODO",
        awards: ["Winner | Red Dot Design Award — Captify Smart Glasses"],
      }}
    />
  );
}
