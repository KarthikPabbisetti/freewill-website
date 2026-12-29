import type { ReactNode } from "react";
import Reveal from "./Reveal";
import Corners from "./Corners";
import SectionHeading from "./SectionHeading";
import { RELEASES_URL } from "../lib/links";

type Step = {
  title: string;
  body: string;
  foot: ReactNode;
};

const chip =
  "inline-block border border-white/10 bg-night px-2 py-1 font-mono text-[9.5px] tracking-[0.14em] text-muted";

const STEPS: Step[] = [
  {
    title: "Download the APK",
    body: "Grab the latest release straight from GitHub. One file, a few megabytes, signed and SHA-verifiable — no store middleman.",
    foot: (
      <a
        href={RELEASES_URL}
        target="_blank"
        rel="noreferrer"
        className="group mt-4 inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.2em] text-gold transition-colors hover:text-champagne"
      >
        BROWSE RELEASES
        <svg
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        >
          <path d="M7 17L17 7M9 7h8v8" />
        </svg>
      </a>
    ),
  },
  {
    title: "Tap to install",
    body: "Open the APK. If Android asks, allow \u201CInstall unknown apps\u201D for your browser or file manager — one toggle, fully reversible.",
    foot: (
      <div className="mt-4 flex flex-wrap gap-1.5">
        <span className={chip}>SETTINGS → INSTALL UNKNOWN APPS</span>
      </div>
    ),
  },
  {
    title: "Complete the 2-step checklist",
    body: "Grant Accessibility and Device Admin on one transparent screen where every permission is explained in plain English — no surprise prompts, ever.",
    foot: (
      <div className="mt-4 flex flex-wrap gap-1.5">
        <span className="inline-block border border-live/25 bg-night px-2 py-1 font-mono text-[9.5px] tracking-[0.14em] text-live/80">
          ACCESSIBILITY ✓
        </span>
        <span className="inline-block border border-live/25 bg-night px-2 py-1 font-mono text-[9.5px] tracking-[0.14em] text-live/80">
          DEVICE ADMIN ✓
        </span>
      </div>
    ),
  },
];

export default function Install() {
  return (
    <section id="install" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          index="03"
          kicker="HOW TO INSTALL"
          title={
            <>
              Three steps. <span className="text-champagne">Ninety seconds.</span>
            </>
          }
          sub="No store account, no email gate, no &ldquo;create one to continue.&rdquo; Direct APK, the way Android intended."
        />

        <div className="relative grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* connecting hairline */}
          <span
            className="absolute left-[8%] right-[8%] top-9 hidden h-px bg-gradient-to-r from-gold/0 via-gold/25 to-gold/0 md:block"
            aria-hidden
          />

          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 130}>
              <div className="group relative h-full border border-white/[0.06] bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 sm:p-7">
                <Corners className="border-gold/15 group-hover:border-gold/60" />

                {/* ghost number */}
                <span
                  className="pointer-events-none absolute right-4 top-3 select-none font-display text-[64px] font-bold leading-none text-gold/[0.09] transition-colors duration-300 group-hover:text-gold/[0.16]"
                  aria-hidden
                >
                  0{i + 1}
                </span>

                <span className="relative flex h-11 w-11 items-center justify-center border border-gold/30 bg-night font-display text-[15px] font-bold text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-night">
                  {i + 1}
                </span>
                <span className="mt-4 block font-mono text-[9.5px] tracking-[0.3em] text-gold/50">
                  STEP 0{i + 1} / 03
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-paper sm:text-xl">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{s.body}</p>
                {s.foot}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
