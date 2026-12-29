import Reveal from "./Reveal";
import { REPO_URL, RELEASES_URL } from "../lib/links";

const RAYS = Array.from({ length: 14 }, (_, i) => {
  const angle = Math.PI / 2 + (i - 6.5) * 0.085;
  return { x2: 600 - Math.cos(angle) * 640, y2: 400 - Math.sin(angle) * 640 };
});

export default function ClosingCta() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal y={34}>
          <div className="relative overflow-hidden bg-gold">
            {/* deco fan */}
            <svg
              viewBox="0 0 600 400"
              preserveAspectRatio="xMaxYMid slice"
              className="pointer-events-none absolute inset-y-0 right-0 h-full w-[55%] opacity-100"
              aria-hidden
            >
              {RAYS.map((r, i) => (
                <line
                  key={i}
                  x1="600"
                  y1="400"
                  x2={r.x2}
                  y2={r.y2}
                  stroke="#11141B"
                  strokeOpacity={i % 2 === 0 ? 0.14 : 0.07}
                  strokeWidth={i % 2 === 0 ? 1.4 : 0.8}
                />
              ))}
              <circle cx="600" cy="400" r="150" fill="none" stroke="#11141B" strokeOpacity="0.12" />
              <circle cx="600" cy="400" r="220" fill="none" stroke="#11141B" strokeOpacity="0.08" strokeDasharray="3 8" />
            </svg>

            {/* giant FW watermark */}
            <span
              className="pointer-events-none absolute -bottom-10 right-6 select-none font-display text-[150px] font-bold leading-none text-night/[0.06] sm:text-[200px]"
              aria-hidden
            >
              FW
            </span>

            {/* inner hairline frame */}
            <div className="relative m-3 border border-night/25 px-6 py-14 sm:m-4 sm:px-12 sm:py-20">
              <span className="font-mono text-[10px] tracking-[0.35em] text-night/60">
                FINAL CALL — FREE, FOREVER
              </span>
              <h2 className="mt-5 max-w-3xl font-display text-[32px] font-bold leading-[1.06] tracking-tight text-night sm:text-5xl">
                Take your attention back—privately, permanently, free.
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-night/75">
                Download the APK, complete the two-step checklist, and your phone starts working
                for you again. No account. No trial clock. No catch.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center justify-center gap-2.5 bg-night px-8 py-4 text-[15px] font-bold text-champagne transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-14px_rgba(17,20,27,0.7)]"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="square"
                    className="text-live transition-transform duration-300 group-hover:translate-y-0.5"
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
                  className="inline-flex items-center justify-center gap-2 font-mono text-[11px] tracking-[0.2em] text-night/80 underline decoration-night/30 underline-offset-4 transition-colors hover:text-night hover:decoration-night"
                >
                  STAR IT ON GITHUB ↗
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10.5px] tracking-[0.14em] text-night/60">
                <span>FREE APK</span>
                <span className="h-1 w-1 rotate-45 bg-night/40" aria-hidden />
                <span>GITHUB RELEASES</span>
                <span className="h-1 w-1 rotate-45 bg-night/40" aria-hidden />
                <span>ANDROID 8.0+</span>
                <span className="h-1 w-1 rotate-45 bg-night/40" aria-hidden />
                <span>ZERO INTERNET PERMISSION</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
