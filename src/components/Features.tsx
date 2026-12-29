import type { ReactNode } from "react";
import Reveal from "./Reveal";
import Corners from "./Corners";
import SectionHeading from "./SectionHeading";

type Feature = {
  icon: ReactNode;
  title: string;
  body: string;
  extra?: ReactNode;
};

const iconCls = "h-5 w-5";
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5 } as const;

const FEATURES: Feature[] = [
  {
    icon: (
      <svg viewBox="0 0 24 24" {...stroke} className={iconCls} aria-hidden>
        <path d="M12 3l7 2.8V11c0 4.8-3.3 8.3-7 9.9-3.7-1.6-7-5.1-7-9.9V5.8L12 3z" />
        <path d="M10.4 9.3l4.2 2.7-4.2 2.7z" fill="currentColor" stroke="none" />
      </svg>
    ),
    title: "Short-Form Shield",
    body: "Opt-in blocking for YouTube Shorts, Instagram Reels, Facebook Reels, and Snapchat Spotlight. Everything starts OFF until you choose to enable it.",
    extra: (
      <div className="mt-4 flex flex-wrap gap-1.5">
        {["YT SHORTS", "IG REELS", "FB REELS", "SNAP SPOTLIGHT"].map((t) => (
          <span
            key={t}
            className="border border-white/10 bg-night px-2 py-1 font-mono text-[9px] tracking-[0.16em] text-muted transition-colors duration-300 group-hover:border-gold/25 group-hover:text-champagne/80"
          >
            {t}
          </span>
        ))}
      </div>
    ),
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" {...stroke} className={iconCls} aria-hidden>
        <rect x="5" y="10.5" width="14" height="9.5" />
        <path d="M8.2 10.5V7.6a3.8 3.8 0 0 1 7.6 0v2.9" />
        <circle cx="12" cy="14.6" r="1.4" fill="currentColor" stroke="none" />
        <path d="M12 16v1.8" />
      </svg>
    ),
    title: "Strict Mode & Uninstall Protection",
    body: "Reboot-safe timers backed by Android Device Admin and Accessibility so you can't cheat mid-session. Your 1 a.m. self will thank you.",
    extra: (
      <div className="mt-4 flex flex-wrap gap-1.5">
        {["DEVICE ADMIN", "ACCESSIBILITY", "REBOOT-SAFE"].map((t) => (
          <span
            key={t}
            className="border border-live/20 bg-night px-2 py-1 font-mono text-[9px] tracking-[0.16em] text-live/75"
          >
            {t}
          </span>
        ))}
      </div>
    ),
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" {...stroke} className={iconCls} aria-hidden>
        <path d="M4 11.2L12 4l8 7.2" />
        <path d="M6.5 10v9.5h11V10" />
        <rect x="9" y="13" width="2.6" height="2.6" />
        <rect x="12.6" y="13" width="2.6" height="2.6" />
        <rect x="10.8" y="16.4" width="2.6" height="3.1" />
      </svg>
    ),
    title: "Minimalist Study Home",
    body: "Lock your phone down to only your chosen study apps — essential calls, emergency, and UPI/banking apps are always allowed.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" {...stroke} className={iconCls} aria-hidden>
        <circle cx="10.2" cy="12.5" r="7.2" />
        <path d="M10.2 8.6v3.9l2.9 1.9" />
        <path
          d="M17.8 3.2a4.4 4.4 0 1 0 4 6.3 5.2 5.2 0 0 1-4-6.3z"
          fill="currentColor"
          stroke="none"
          opacity="0.85"
        />
      </svg>
    ),
    title: "Schedules & Auto-DND",
    body: "Automated daily focus routines, per-app time limits, ambient focus audio, and automatic Do Not Disturb when sessions begin.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" {...stroke} className={iconCls} aria-hidden>
        <rect x="4.5" y="3.5" width="15" height="17" />
        <path d="M8 8.2l1.4 1.4L12 7" />
        <path d="M8 14.2l1.4 1.4L12 13" />
        <path d="M14 9h3.5M14 15h3.5" />
      </svg>
    ),
    title: "Honest 2-Step Setup",
    body: "Every required permission is explained upfront on one transparent screen — including built-in Redmi/MIUI/HyperOS reliability support.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" {...stroke} className={iconCls} aria-hidden>
        <circle cx="12" cy="12" r="8" />
        <path d="M4.5 9.5h15M4.5 14.5h15" opacity="0.55" />
        <path d="M12 4c-2.6 2.1-3.9 4.9-3.9 8s1.3 5.9 3.9 8c2.6-2.1 3.9-4.9 3.9-8S14.6 6.1 12 4z" opacity="0.55" />
        <path d="M5.5 5.5l13 13" stroke="#EDE0B8" strokeWidth="1.7" />
      </svg>
    ),
    title: "100% Offline Architecture",
    body: "Literally zero INTERNET permission and allowBackup=\"false\". Your screen time, schedules, and habits never leave your device — the OS makes sure of it.",
    extra: (
      <a
        href="#proof"
        className="mt-4 inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.22em] text-gold transition-colors hover:text-champagne"
      >
        INSPECT THE PROOF
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
          <path d="M12 4v14m0 0l-6-6m6 6l6-6" />
        </svg>
      </a>
    ),
  },
];

const SPANS = ["md:col-span-3", "md:col-span-3", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-6"];

export default function Features() {
  return (
    <section id="features" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          index="01"
          kicker="CORE FEATURES"
          title={
            <>
              Everything you need.{" "}
              <span className="text-champagne">Nothing you don&rsquo;t.</span>
            </>
          }
          sub="Six deliberate systems in v1.0 — no bloat, no &ldquo;premium&rdquo; upsell, no data collection. Each one earns its place or it doesn't ship."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 90} className={SPANS[i]}>
              <article
                className={`group relative h-full overflow-hidden border bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-28px_rgba(216,184,106,0.3)] sm:p-7 ${
                  i === 5
                    ? "border-gold/20 hover:border-gold/45"
                    : "border-white/[0.06] hover:border-gold/30"
                }`}
              >
                <Corners
                  className={i === 5 ? "border-gold/40 group-hover:border-gold/80" : "border-gold/15 group-hover:border-gold/60"}
                />
                <div className={i === 5 ? "grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center" : ""}>
                  <div>
                    <div className="flex items-start justify-between">
                      <span className="flex h-10 w-10 items-center justify-center border border-gold/25 bg-night text-gold transition-colors duration-300 group-hover:bg-gold/10 group-hover:text-champagne">
                        {f.icon}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.3em] text-gold/40">
                        F.0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-paper sm:text-xl">
                      {f.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{f.body}</p>
                    {f.extra && i !== 5 && f.extra}
                  </div>
                  {i === 5 && (
                    <div className="flex flex-col gap-2 font-mono text-[11px]">
                      <span className="border border-white/10 bg-night px-3 py-2.5 text-muted/75">
                        <span className="line-through decoration-live/70 decoration-2">
                          &lt;uses-permission …INTERNET /&gt;
                        </span>
                      </span>
                      <span className="border border-white/10 bg-night px-3 py-2.5 text-champagne/90">
                        android:allowBackup=<span className="text-gold">&quot;false&quot;</span>
                      </span>
                      <span className="border border-gold/25 bg-night px-3 py-2.5 text-gold">
                        analytics: 0 · ads: 0 · trackers: 0
                      </span>
                      {f.extra}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
