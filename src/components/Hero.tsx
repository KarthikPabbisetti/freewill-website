import Reveal from "./Reveal";
import PhoneMockup from "./PhoneMockup";
import { REPO_URL, RELEASES_URL } from "../lib/links";

/* fanned art-deco sunburst rays */
const RAYS = Array.from({ length: 24 }, (_, i) => {
  const angle = (i * Math.PI) / 12;
  return {
    x2: 300 + Math.cos(angle) * 292,
    y2: 300 + Math.sin(angle) * 292,
    major: i % 3 === 0,
  };
});

const NOTES = ["≈12 MB APK", "SHA-256 signed", "Android 8.0+", "Open source"];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 lg:pb-24 lg:pt-36">
      {/* layered ambient background */}
      <div
        className="absolute inset-0 bg-blueprint [mask-image:linear-gradient(to_bottom,black,transparent_78%)]"
        aria-hidden
      />
      <div
        className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(216,184,106,0.13),transparent)]"
        aria-hidden
      />
      <div
        className="absolute -left-64 top-1/2 h-[480px] w-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(23,27,36,0.9),transparent)]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 lg:px-8">
        {/* ------- copy ------- */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-gold/25 bg-panel/70 px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.14em] text-champagne/90">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-live opacity-70" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-live" />
              </span>
              v1.0 &bull; Android 8.0+ &bull; Zero Internet Permission
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-6 font-display text-[42px] font-bold leading-[1.04] tracking-tight text-paper sm:text-6xl xl:text-[66px]">
              Reclaim your
              <br />
              attention.{" "}
              <span className="whitespace-nowrap">
                Keep your
                <br className="sm:hidden" />{" "}
                <span className="relative inline-block text-champagne">
                  privacy.
                  <svg
                    className="absolute -bottom-1.5 left-0 w-full sm:-bottom-2.5"
                    height="9"
                    viewBox="0 0 160 9"
                    preserveAspectRatio="none"
                    aria-hidden
                  >
                    <path
                      d="M2 6.5C42 2.5 118 2.5 158 5.5"
                      stroke="#D8B86A"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      fill="none"
                      opacity="0.9"
                    />
                  </svg>
                </span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={170}>
            <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-muted sm:text-[17px]">
              Freewill blocks Shorts, Reels, distracting apps, and websites—100% offline. No
              accounts, no tracking, no subscriptions, no dark patterns.
            </p>
          </Reveal>

          <Reveal delay={250}>
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
              <a
                href={RELEASES_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 bg-live px-7 py-3.5 text-[15px] font-bold text-night transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-12px_rgba(0,230,118,0.6)]"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="square"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden
                >
                  <path d="M12 3v12m0 0l-5-5m5 5l5-5M4 21h16" />
                </svg>
                Download APK (Free)
              </a>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 border border-white/15 px-7 py-3.5 text-[15px] font-semibold text-paper transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/50 hover:text-champagne"
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                </svg>
                View Source on GitHub
              </a>
            </div>
          </Reveal>

          <Reveal delay={330}>
            <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-2 font-mono text-[11px] text-muted">
              {NOTES.map((n, i) => (
                <span key={n} className="flex items-center gap-2.5">
                  {i > 0 && (
                    <svg width="6" height="6" viewBox="0 0 10 10" className="text-gold/50" aria-hidden>
                      <path d="M5 0L10 5L5 10L0 5Z" fill="currentColor" />
                    </svg>
                  )}
                  {n}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* ------- interactive phone ------- */}
        <div className="relative">
          {/* sunburst */}
          <svg
            viewBox="0 0 600 600"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 opacity-70"
            aria-hidden
          >
            <g className="spin-slow" style={{ transformOrigin: "50% 50%" }}>
              {RAYS.map((r, i) => (
                <line
                  key={i}
                  x1="300"
                  y1="300"
                  x2={r.x2}
                  y2={r.y2}
                  stroke={r.major ? "rgba(216,184,106,0.14)" : "rgba(216,184,106,0.06)"}
                  strokeWidth={r.major ? 1.2 : 0.7}
                />
              ))}
              <circle cx="300" cy="300" r="212" fill="none" stroke="rgba(216,184,106,0.12)" strokeWidth="0.8" />
              <circle cx="300" cy="300" r="258" fill="none" stroke="rgba(216,184,106,0.07)" strokeWidth="0.8" strokeDasharray="2 7" />
            </g>
          </svg>

          <Reveal delay={150} y={34}>
            <div className="relative z-10">
              <PhoneMockup />

              {/* floating proof chips */}
              <div className="floaty absolute -left-3 top-16 z-20 hidden border border-live/30 bg-night/95 px-3 py-2 font-mono text-[9px] tracking-[0.12em] text-live/90 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.8)] sm:block">
                <span className="mr-1.5 text-live">×</span> INTERNET — NOT REQUESTED
              </div>
              <div className="floaty-late absolute -right-2 bottom-32 z-20 hidden border border-gold/30 bg-night/95 px-3 py-2 font-mono text-[9px] tracking-[0.12em] text-champagne/90 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.8)] sm:block">
                allowBackup=<span className="text-gold">&quot;false&quot;</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
