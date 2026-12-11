import CaseStudyLayout from "@/components/CaseStudyLayout";
import ZoomableImage from "@/components/ZoomableImage";
import HmwBand from "@/components/HmwBand";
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
  fit = "cover",
}: {
  src: string;
  alt: string;
  caption?: string;
  aspect?: string;
  dark?: boolean;
  fit?: "cover" | "contain";
}) {
  return (
    <figure className="my-8 not-prose">
      <div
        className={`relative w-full rounded-xl overflow-hidden border ${dark ? "bg-[#000] border-white/5" : "bg-surface border-black/5"}`}
        style={{ aspectRatio: aspect }}
      >
        <Image src={src} alt={alt} fill className={fit === "cover" ? "object-cover" : "object-contain"} sizes="(max-width: 1440px) 100vw, 1040px" unoptimized />
      </div>
      {caption && <figcaption className="mt-2 t-caption text-center">{caption}</figcaption>}
    </figure>
  );
}

/** In-lens screen: 4:3 black frame */
function LensShot({ src, alt, label }: { src: string; alt: string; label?: string }) {
  return (
    <figure className="not-prose m-0">
      <div className="relative w-full rounded-xl overflow-hidden bg-black border border-white/5" style={{ aspectRatio: "4/3" }}>
        <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 1040px) 100vw, 520px" unoptimized />
      </div>
      {label && <figcaption className="mt-2 t-caption">{label}</figcaption>}
    </figure>
  );
}

/** Phone screen: 402×874 */
function PhoneShot({ src, alt, label }: { src: string; alt: string; label?: string }) {
  return (
    <figure className="not-prose m-0">
      <div className="relative w-full rounded-[18px] overflow-hidden border border-black/10 bg-white" style={{ aspectRatio: "402/874" }}>
        <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 1040px) 50vw, 250px" unoptimized />
      </div>
      {label && <figcaption className="mt-2 t-caption">{label}</figcaption>}
    </figure>
  );
}

const sections = [
  /* ───────────────────────── 01 Solution ───────────────────────── */
  {
    id: "solution",
    title: "Solution",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Captions in your line of sight, and nothing you didn&rsquo;t ask for</h3>
        <p>
          Captify is a pair of everyday glasses with a single-colour display in both lenses. I led the design of what appears on that display and of the companion app that drives it. Two rules shaped everything: the wearer should <strong>glance, not read</strong>, and the glasses should <strong>never demand attention</strong> the way a phone does.
        </p>

        <h4 className="t-h4 mb-1 !mt-12">1. Who said what, and what just happened</h4>
        <p className="t-muted">
          Each line is labelled by speaker. Sounds the wearer cannot hear &mdash; a dog barking, water running &mdash; are shown inline in parentheses, and the ones that matter &mdash; a doorbell, a fire alarm &mdash; appear as a short badge in the corner with a countdown, then leave.
        </p>
        <SectionImage
          src="/images/captify/hud-captions.jpg"
          alt="In-lens view: a conversation captioned by speaker, a dog barking noted inline, and a doorbell alert in the corner"
          aspect="1652/1664"
          dark
          fit="contain"
          caption="Lens view. Green on black: on a see-through display, black is transparent, so only the text exists."
        />

        <h4 className="t-h4 mb-1 !mt-12">2. Four modes, one tap</h4>
        <p className="t-muted">
          <strong>Watch</strong> for TV and video, <strong>Chat</strong> for conversation, <strong>Ambient</strong> for awareness only, <strong>Auto</strong> to let the glasses decide. The home screen is three circles; a tap on the temple moves between them.
        </p>
        <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <LensShot src="/images/captify/lens-start.png" alt="Lens home screen: Scenario, Start, Settings" label="Home — Start is the default target" />
          <LensShot src="/images/captify/lens-modes.png" alt="Lens scenario picker: Watch, Chat, Ambient, Auto" label="Scenario — four modes, one highlighted" />
        </div>

        <h4 className="t-h4 mb-1 !mt-12">3. A companion app that holds the complicated parts</h4>
        <p className="t-muted">
          Pairing, transcript history, translation and settings live on the phone, so the lens stays empty. The app also gives the wearer a one-tap way to tell others &ldquo;I can&rsquo;t hear&rdquo; without saying it.
        </p>
        <div className="not-prose my-8 grid grid-cols-2 md:grid-cols-4 gap-5">
          <PhoneShot src="/images/captify/app-no-device.png" alt="App home before pairing" label="No device yet" />
          <PhoneShot src="/images/captify/app-connected.png" alt="App home, glasses connected, list of sessions" label="Connected" />
          <PhoneShot src="/images/captify/app-transcribing.png" alt="Live transcript with speaker labels" label="Transcribing" />
          <PhoneShot src="/images/captify/app-translation.png" alt="Live translation showing English and Chinese" label="Translating" />
        </div>
      </SectionText>
    ),
  },

  /* ───────────────────────── 02 Impact ───────────────────────── */
  {
    id: "impact",
    title: "Impact",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Recognised, and shipped</h3>
        <div className="not-prose my-8 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {[
            { n: "Red Dot", l: "Winner", how: "Red Dot Design Award, Captify smart glasses." },
            { n: "4", l: "Modes", how: "Watch, Chat, Ambient and Auto, chosen from the lens with one tap." },
            { n: "40+", l: "Languages", how: "Caption and translation languages supported by the shipped product." },
            { n: "43 g", l: "Frame weight", how: "Light enough to wear all day, which is the only way captions help." },
          ].map((m) => (
            <div key={m.l}>
              <p className="font-thicccboi text-[40px] leading-none font-bold text-[#5B3FFF] mb-2">{m.n}</p>
              <p className="t-h5 mb-2">{m.l}</p>
              <p className="t-caption leading-relaxed">{m.how}</p>
            </div>
          ))}
        </div>
        <p>
          Captify also accepts vision insurance and FSA/HSA cards, which removes the barrier that keeps most assistive hardware out of reach.
        </p>
      </SectionText>
    ),
  },

  /* ───────────────────────── 03 Business Trigger ───────────────────────── */
  {
    id: "business-trigger",
    title: "Business Trigger",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Hearing aids amplify. They don&rsquo;t explain.</h3>
        <p>
          Roughly <strong>15% of American adults</strong> report some degree of hearing loss, rising to one in four over 60. Hearing aids make sound louder but don&rsquo;t solve comprehension in a noisy room, a group, or a second language. Phone captioning apps work, but they pull the eyes down to a screen and away from the person talking.
        </p>
        <p>
          Captify, a hard-of-hearing-owned company, had already shipped a first pair of caption glasses. The next generation needed an interface designed on purpose: what the lens shows, how the wearer controls it, and what the phone does instead.
        </p>

        <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-black/5 bg-white p-6">
            <div className="t-eyebrow !text-secondary mb-3">The brief I was given</div>
            <p className="font-thicccboi text-[19px] leading-[1.4] text-primary mb-3">
              &ldquo;Design the display UI and a companion app for the new glasses.&rdquo;
            </p>
            <p className="t-muted">A feature list: captions, translation, alerts, history, settings. Put them on the lens.</p>
          </div>
          <div className="rounded-xl border-2 border-accent/40 bg-white p-6">
            <div className="t-eyebrow mb-3">The problem I reframed it to</div>
            <p className="font-thicccboi text-[19px] leading-[1.4] text-primary mb-3">
              Decide what <em>not</em> to show on a single-colour display someone wears all day.
            </p>
            <p className="t-muted">Every element on the lens competes with the face in front of you. The design question was subtraction, and where the rest should go.</p>
          </div>
        </div>

        <SectionImage
          src="/images/captify/slide-5.jpg"
          alt="Percentage of the US population with hearing loss by age group, and the challenges and needs of deaf and hard of hearing users"
          caption="Hearing loss by age group, and what the community told us they need."
        />
      </SectionText>
    ),
  },

  /* ───────────────────────── 04 User Research ───────────────────────── */
  {
    id: "user-research",
    title: "User Research",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Four interviews, one surprise</h3>
        <p>
          We interviewed four deaf and hard-of-hearing users, two of whom already wore Captify&rsquo;s first-generation glasses daily. We expected to hear about accuracy. We heard about <strong>who is talking</strong>, <strong>what else is happening in the room</strong>, and a strong dislike of anything extra.
        </p>

        <h4 className="t-h4 mb-1 !mt-10">What they actually said</h4>
        <ul className="not-prose my-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { layer: "Who", q: "It’s important to identify who is saying, which direction the sound comes to.", who: "Moderate hearing loss since age 3, hearing-aid user" },
            { layer: "What else", q: "There’s a third layer: the notifications. In the airport I’m not aware of my flight status. It would be helpful if that showed on the glasses.", who: "Same interviewee" },
            { layer: "Not that", q: "I don’t need advice on my emotions. I’ve pretty well figured out in 80 years who I am. Emojis? That’s baloney.", who: "Deaf, first-generation Captify wearer" },
          ].map((item) => (
            <li key={item.layer} className="rounded-xl bg-white border border-black/5 p-6 flex flex-col">
              <div className="t-eyebrow mb-3">{item.layer}</div>
              <p className="font-thicccboi text-[18px] leading-[1.4] text-primary mb-4">&ldquo;{item.q}&rdquo;</p>
              <p className="t-caption mt-auto">{item.who}</p>
            </li>
          ))}
        </ul>

        <h4 className="t-h4 mb-1 !mt-10">From quotes to findings</h4>
        <p className="!mt-0">
          Every quote was tagged by user and sorted into situation, current issues, features wanted, and features not wanted. Click any board to zoom.
        </p>
        <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            { src: "/images/captify/research-users-situation.jpg", alt: "Users situation: quotations and findings", cap: "Situation — hearing aids first, Captify as backup" },
            { src: "/images/captify/research-current-issue.jpg", alt: "Current issues: contextual barriers", cap: "Current issues — mode switching, device control, internet" },
            { src: "/images/captify/research-feature.jpg", alt: "Features wanted", cap: "Wanted — auto mode, hearing-aid hand-off, offline" },
            { src: "/images/captify/research-other.jpg", alt: "Other issues: shutoff time, signalling I can't hear", cap: "Other — no auto-shutoff, a non-verbal “I can’t hear”" },
          ].map((b) => (
            <ZoomableImage key={b.src} src={b.src} alt={b.alt} width={2400} height={1350} caption={b.cap} className="w-full" />
          ))}
        </div>

        <h4 className="t-h4 mb-1 !mt-10">Three findings that became the brief</h4>
        <ol className="not-prose my-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { n: "01", t: "Flexibility", d: "Work across contexts and devices. Hand audio to hearing aids without re-pairing; keep transcription usable offline." },
            { n: "02", t: "Clarity", d: "Deliver one thing at a time. Short, time-limited overlays that never cover captions; show speaker direction; let the wearer signal “I can’t hear” in one tap." },
            { n: "03", t: "Recall", d: "Make the past findable without making it heavy. Save captions, attach time-stamped notes, summarise instead of archiving raw transcripts." },
          ].map((item) => (
            <li key={item.n} className="rounded-xl bg-white border border-black/5 p-6">
              <div className="t-eyebrow mb-3">{item.n}</div>
              <p className="t-h5 mb-3">{item.t}</p>
              <p className="t-muted">{item.d}</p>
            </li>
          ))}
        </ol>
      </SectionText>
    ),
  },

  /* ───────────────────────── 05 Competitive Audit ───────────────────────── */
  {
    id: "competitive-audit",
    title: "Competitive Audit",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Everyone else solved the display. Nobody solved the day.</h3>
        <p>
          The team audited the caption glasses on the market and the phone apps our interviewees already used. The pattern: products either did one thing well and ran out of battery by lunch, or did many things and buried captions under them.
        </p>
        <div className="not-prose my-8 overflow-hidden rounded-xl border border-black/10">
          <table className="w-full text-[15px] leading-[1.5]">
            <thead className="bg-surface text-left">
              <tr>
                <th className="px-5 py-3 t-caption font-semibold uppercase tracking-wider">Product</th>
                <th className="px-5 py-3 t-caption font-semibold uppercase tracking-wider">What it gets right</th>
                <th className="px-5 py-3 t-caption font-semibold uppercase tracking-wider">Where it breaks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 bg-white">
              {[
                ["XanderGlasses", "Standalone, no setup, nothing stored; caption position and size are adjustable.", "About three hours of battery; bulky; captions only. Bright green on a light scene is hard to read."],
                ["Even Realities G1", "Discreet 640×200 display; a slider on the frame scrolls back through captions; AI summaries and a translation mode.", "Built for hearing people: no speakers, floating text is hard to read outdoors, and captions sit beside navigation and notes."],
                ["Phone caption apps", "Accurate, free, familiar. Our interviewees used Google Meet captions and similar apps as a backup.", "Heads down. The wearer looks at a phone instead of the person, and every app wants the internet."],
              ].map(([p, s, w]) => (
                <tr key={p} className="align-top">
                  <td className="px-5 py-4 font-semibold text-primary whitespace-nowrap">{p}</td>
                  <td className="px-5 py-4 text-body">{s}</td>
                  <td className="px-5 py-4 text-body">{w}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="t-caption">Audit by the Captify design team, mid-2025. Observations are from product sites, reviews and hands-on use.</p>
      </SectionText>
    ),
  },

  /* ───────────────────────── 06 Strategic Framing ───────────────────────── */
  {
    id: "strategic-framing",
    title: "Strategic Framing",
    content: (
      <>
        <SectionText>
          <h3 className="t-h3 mb-3">Three layers, in the order people need them</h3>
          <p>
            One interviewee described his hearing as three layers: the person speaking, the sounds around him, and the information everyone else gets for free &mdash; a gate change, a doorbell. That became the information hierarchy for the lens. Speech is always first and largest. Environmental sound is inline and small. Notifications are a badge that arrives, counts down, and leaves.
          </p>
          <ol className="not-prose my-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { n: "Layer 1", t: "Speech", d: "Captions with speaker labels. Always on, always the biggest thing on the lens." },
              { n: "Layer 2", t: "Surroundings", d: "Non-speech sounds inline, in parentheses: (dog barking), (water flushing)." },
              { n: "Layer 3", t: "Alerts", d: "Doorbell, fire alarm, baby crying: a corner badge with a countdown, gone in under a minute." },
            ].map((item) => (
              <li key={item.n} className="rounded-xl bg-white border border-black/5 p-6">
                <div className="t-eyebrow mb-3">{item.n}</div>
                <p className="t-h5 mb-2">{item.t}</p>
                <p className="t-muted">{item.d}</p>
              </li>
            ))}
          </ol>
        </SectionText>
        <HmwBand label="Strategic Framing">
          How might we keep a hard-of-hearing person inside the conversation &mdash; speech, surroundings, alerts &mdash; on a display they glance at rather than stare at?
        </HmwBand>
      </>
    ),
  },

  /* ───────────────────────── 07 Flow ───────────────────────── */
  {
    id: "flow",
    title: "Flow & IA",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Before, during, after</h3>
        <p>
          The whole system split into three moments. <strong>Before use</strong>: sign up, Bluetooth, pairing, microphone permission &mdash; all on the phone, once. <strong>During</strong>: start captions, pick a mode, translate or transcribe, and let the lens handle the rest. <strong>After</strong>: review, summarise, save to cloud or let it expire locally after 30 days.
        </p>
        <ZoomableImage
          className="my-8 w-full not-prose"
          src="/images/captify/flow-map.png"
          alt="Captify flow map: onboarding and pairing, live caption and translation flow, and conversation review and storage"
          width={3200}
          height={2887}
          caption="Full flow map. Green band is the live session; above it onboarding, below it review and storage. Click to zoom."
        />
      </SectionText>
    ),
  },

  /* ───────────────────────── 08 Design Iteration ───────────────────────── */
  {
    id: "design-iteration",
    title: "Design Iteration",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">From wireframe to a lens that disappears</h3>
        <p>
          The app wireframes settled quickly: a device card at the top, then the session list, then a floating record button. The lens took longer, because every mistake there is in someone&rsquo;s eye all day.
        </p>

        <div className="not-prose my-8 grid grid-cols-2 md:grid-cols-4 gap-5">
          <PhoneShot src="/images/captify/wf-home.png" alt="App home wireframe" label="Wireframe — home" />
          <PhoneShot src="/images/captify/wf-live.png" alt="Live caption wireframe with quick replies" label="Wireframe — live, with “I can’t hear” quick reply" />
          <PhoneShot src="/images/captify/app-connected.png" alt="App home, final" label="Final — home" />
          <PhoneShot src="/images/captify/app-transcribing.png" alt="Live transcript, final" label="Final — live" />
        </div>

        <h4 className="t-h4 mb-1 !mt-12">The lens home screen</h4>
        <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <div className="t-eyebrow mb-2 !text-secondary">Mockup 1 · Grey ground, slider input</div>
            <LensShot src="/images/captify/lens-v1-start.png" alt="Early lens home screen on a grey background, 'Tap slider to select'" />
            <p className="t-caption mt-3 flex gap-2"><span className="text-[#f87171] font-bold">✕</span>Designed like a screen. On a see-through waveguide a grey background is a grey haze over the room, and the slider was a hardware control that moved mid-project.</p>
          </div>
          <div>
            <div className="t-eyebrow mb-2">Final · Black ground, touch panel</div>
            <LensShot src="/images/captify/lens-scenario.png" alt="Final lens home screen on black, 'Tap touch panel to select'" />
            <p className="t-caption mt-3">Black renders as transparent, so only the three circles exist. The selected one grows; a tap on the temple cycles. Settings stayed on the lens by request: one interviewee wanted to see settings change without pulling out a phone.</p>
          </div>
        </div>

        <h4 className="t-h4 mb-1 !mt-12">Alerts that leave</h4>
        <p className="t-muted">
          The first-generation wearers&rsquo; biggest complaint about anything on the lens was that it stayed: &ldquo;whatever is said last never goes away.&rdquo; Alerts got a countdown and a fixed corner so they never sit on top of a caption.
        </p>
        <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <LensShot src="/images/captify/lens-alerts.png" alt="Two stacked alerts: Baby crying 30s, Fire alarm 50s, with water flushing noted at the bottom" label="Stacked alerts with countdowns; ambient sound stays small at the bottom" />
          <LensShot src="/images/captify/lens-alert-doorbell.png" alt="Single doorbell alert" label="A single doorbell badge" />
        </div>
      </SectionText>
    ),
  },

  /* ───────────────────────── 09 Final Design ───────────────────────── */
  {
    id: "final-design",
    title: "Final Design",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">What the wearer sees</h3>
        <SectionImage
          src="/images/captify/lens-in-context.jpg"
          alt="The lens home screen overlaid on a woman waving in a living room"
          aspect="1708/960"
          dark
          caption="Home screen as seen through the lens: three circles over the room, nothing else."
        />
        <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <LensShot src="/images/captify/lens-modes-watch.png" alt="Watch mode selected" label="Watch" />
          <LensShot src="/images/captify/lens-modes-chat.png" alt="Chat mode selected" label="Chat" />
          <LensShot src="/images/captify/lens-modes-ambient.png" alt="Ambient mode selected" label="Ambient" />
        </div>

        <h4 className="t-h4 mb-1 !mt-12">The app, and the system behind it</h4>
        <SectionImage
          src="/images/captify/app-components.png"
          alt="Component library for the Captify app: buttons, session cards, chips, status badges"
          aspect="2400/1174"
          dark
          caption="Component library handed to engineering."
        />
        <SectionImage
          src="/images/captify/hero-glasses.jpg"
          alt="Captify smart glasses with green captions visible on the lenses"
          aspect="919/501"
          dark
          fit="contain"
        />
      </SectionText>
    ),
  },

  /* ───────────────────────── 10 Reflection ───────────────────────── */
  {
    id: "reflection",
    title: "Reflection",
    content: (
      <SectionText>
        <h3 className="t-h3 mb-3">Designing for a display you can&rsquo;t turn off</h3>
        <ol className="not-prose my-8 divide-y divide-black/10">
          {[
            { n: "01", t: "The users who already wore the product were the brief", d: "The two first-generation wearers told us more in an hour than any market research: what stays on the lens too long, what needs the internet, what they will never use." },
            { n: "02", t: "Subtraction is a feature", d: "Emotion detection, emojis, summaries on the lens: all proposed, all cut. The wearer with 80 years of practice did not want advice; he wanted the words." },
            { n: "03", t: "Hardware moves under you", d: "The input changed from a slider to a touch panel mid-project. Keeping the lens UI to three targets meant the change cost a label, not a redesign." },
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

export default function CaptifyPage() {
  return (
    <CaseStudyLayout
      title={
        <>
          <span className="block t-eyebrow mb-5">Captify &middot; Product Design &middot; 2025</span>
          <span className="text-primary font-bold">Captions for Real Life</span>
        </>
      }
      subtitle="Smart glasses that put speech, the sounds around you, and the alerts you'd otherwise miss into your line of sight — designed for the deaf and hard of hearing."
      tags={["Accessibility", "Smart Glasses", "AR Interface", "Companion App"]}
      heroImage="/images/captify/hero-glasses.jpg"
      heroFullBleed
      heroBgColor="#000000"
      heroFit="contain"
      heroAspect="919/501"
      heroMaxWidth={1100}
      sections={sections}
      atAGlance={
        <p>
          As design lead on Captify, I owned the <strong>in-lens interface</strong> and the <strong>companion app</strong>: the information hierarchy on a single-colour display, how alerts interrupt and leave, the mode system, and the app that carries everything the lens shouldn&rsquo;t. Four user interviews, two of them with first-generation wearers, turned the brief from &ldquo;put the features on the lens&rdquo; into &ldquo;decide what not to show&rdquo;. The glasses won a <strong>Red Dot Design Award</strong>.
        </p>
      }
      sidebar={{
        role: "Design Lead",
        teammates: ["3 designers"],
        tools: ["Figma", "Prototyping"],
        timeline: "Jun 2025 – Sep 2025",
        client: "Captify",
        awards: ["Winner · Red Dot Design Award"],
      }}
    />
  );
}
