import type { ReactNode } from "react";
import Reveal from "./Reveal";
import Corners from "./Corners";
import SectionHeading from "./SectionHeading";

/* syntax colors */
const tag = "text-champagne/85";
const attr = "text-muted";
const val = "text-gold";
const com = "italic text-muted/50";
const pnc = "text-muted/70";

type Line = { n: number; content: ReactNode };

const LINES: Line[] = [
  {
    n: 1,
    content: (
      <>
        <span className={pnc}>&lt;</span>
        <span className={tag}>manifest</span> <span className={attr}>package=</span>
        <span className={val}>&quot;dev.freewill.app&quot;</span>
        <span className={pnc}>&gt;</span>
      </>
    ),
  },
  {
    n: 2,
    content: (
      <>
        {"    "}
        <span className={com}>&lt;!-- network access: deliberately never requested --&gt;</span>
      </>
    ),
  },
  {
    n: 3,
    content: (
      <>
        {"    "}
        <span className="text-muted/45 line-through decoration-live/60 decoration-2">
          &lt;uses-permission android:name=&quot;android.permission.INTERNET&quot; /&gt;
        </span>
        <span className="ml-3 text-live/90">← NOT REQUESTED</span>
      </>
    ),
  },
  { n: 4, content: "\u00A0" },
  {
    n: 5,
    content: (
      <>
        {"    "}
        <span className={pnc}>&lt;</span>
        <span className={tag}>application</span>
      </>
    ),
  },
  {
    n: 6,
    content: (
      <>
        {"        "}
        <span className={attr}>android:allowBackup=</span>
        <span className={val}>&quot;false&quot;</span>
        <span className="ml-3 text-live/90">← NO CLOUD BACKUP OF YOUR DATA</span>
      </>
    ),
  },
  {
    n: 7,
    content: (
      <>
        {"        "}
        <span className={attr}>android:usesCleartextTraffic=</span>
        <span className={val}>&quot;false&quot;</span>
      </>
    ),
  },
  {
    n: 8,
    content: (
      <>
        {"        "}
        <span className={attr}>android:label=</span>
        <span className={val}>&quot;Freewill&quot;</span>
        <span className={pnc}>&gt;</span>
      </>
    ),
  },
  {
    n: 9,
    content: (
      <>
        {"        "}
        <span className={com}>
          &lt;!-- blocking engines: Accessibility + Device Admin · on-device only --&gt;
        </span>
      </>
    ),
  },
  {
    n: 10,
    content: (
      <>
        {"    "}
        <span className={pnc}>&lt;/</span>
        <span className={tag}>application</span>
        <span className={pnc}>&gt;</span>
      </>
    ),
  },
  {
    n: 11,
    content: (
      <>
        <span className={pnc}>&lt;/</span>
        <span className={tag}>manifest</span>
        <span className={pnc}>&gt;</span>
        <span className="caret-blink ml-1 inline-block h-[13px] w-[7px] translate-y-[2px] bg-live/80" />
      </>
    ),
  },
];

const VERDICTS = [
  { k: "android.permission.INTERNET", v: "NOT REQUESTED" },
  { k: "android:allowBackup", v: "false" },
  { k: "cloud · analytics · ads SDKs", v: "NONE" },
];

const PERMS = [
  {
    badge: "ACCESSIBILITY_SERVICE",
    title: "Reading the foreground app",
    body: "Lets Freewill notice the moment a blocked shelf — Shorts, Reels, Spotlight — opens, and cover it with a blocking screen. The check runs locally, in milliseconds. Nothing is logged, nothing leaves the phone.",
  },
  {
    badge: "DEVICE_ADMIN",
    title: "Keeping sessions unbreakable",
    body: "Active focus timers survive reboots and can't be impulse-uninstalled mid-session. Outside a session you can revoke it in one tap — Freewill links you straight to the settings page.",
  },
];

export default function PrivacyProof() {
  return (
    <section id="proof" className="relative scroll-mt-20 overflow-hidden py-20 lg:py-28">
      {/* faint oversized FW watermark */}
      <span
        className="pointer-events-none absolute -right-10 top-10 select-none font-display text-[220px] font-bold leading-none text-paper/[0.025] lg:text-[300px]"
        aria-hidden
      >
        FW
      </span>

      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          index="02"
          kicker="ZERO-INTERNET PROOF"
          title={
            <>
              Read the manifest. <span className="text-champagne">Trust nothing else.</span>
            </>
          }
          sub="Freewill's privacy isn't a promise buried in a policy — it's enforced by the Android kernel. Here is the proof, in the app's own words."
        />

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
          {/* ---- explanation column ---- */}
          <div className="flex flex-col gap-4">
            {PERMS.map((p, i) => (
              <Reveal key={p.badge} delay={i * 110}>
                <div className="group relative border border-white/[0.06] bg-panel p-5 transition-colors duration-300 hover:border-gold/30 sm:p-6">
                  <span className="inline-block border border-gold/25 bg-night px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-gold">
                    {p.badge}
                  </span>
                  <h3 className="mt-3.5 font-display text-[17px] font-bold text-paper">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}

            <Reveal delay={240}>
              <div className="relative border border-live/25 bg-live/[0.05] p-5 sm:p-6">
                <Corners className="border-live/50" />
                <span className="font-mono text-[10px] tracking-[0.3em] text-live">
                  KERNEL-ENFORCED PRIVACY
                </span>
                <p className="mt-3 text-sm leading-relaxed text-paper/85">
                  Freewill never requests the{" "}
                  <code className="bg-night px-1.5 py-0.5 font-mono text-[12px] text-champagne">
                    INTERNET
                  </code>{" "}
                  permission, so Android itself refuses every packet the app could ever attempt to
                  send. Your habits can&rsquo;t be exfiltrated —{" "}
                  <span className="font-semibold text-live">
                    there is simply no pipe to exfiltrate through.
                  </span>
                </p>
              </div>
            </Reveal>
          </div>

          {/* ---- terminal column ---- */}
          <Reveal delay={120}>
            <div className="relative overflow-hidden border border-gold/20 bg-screen shadow-[0_36px_90px_-32px_rgba(0,0,0,0.85)]">
              {/* scanline sweep */}
              <div
                className="scanline pointer-events-none absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-live/[0.05] to-transparent"
                aria-hidden
              />

              {/* title bar */}
              <div className="flex items-center gap-2 border-b border-white/[0.07] bg-panel/70 px-4 py-3">
                <span className="h-2 w-2 rotate-45 bg-gold/60" aria-hidden />
                <span className="h-2 w-2 rotate-45 bg-gold/40" aria-hidden />
                <span className="h-2 w-2 rotate-45 bg-gold/20" aria-hidden />
                <span className="ml-2 truncate font-mono text-[11px] text-muted">
                  AndroidManifest.xml — inspection
                </span>
                <span className="ml-auto hidden whitespace-nowrap border border-live/30 bg-live/10 px-2 py-0.5 font-mono text-[9.5px] tracking-[0.2em] text-live sm:inline-block">
                  VERDICT: CLEAN
                </span>
              </div>

              {/* manifest */}
              <div className="overflow-x-auto px-4 py-5 font-mono text-[12px] leading-6 sm:px-5 sm:text-[12.5px]">
                {LINES.map((line) => (
                  <div key={line.n} className="flex whitespace-pre">
                    <span className="mr-4 w-5 shrink-0 select-none text-right text-gold/30">
                      {line.n}
                    </span>
                    <span className="min-w-max">{line.content}</span>
                  </div>
                ))}
              </div>

              {/* verdicts */}
              <div className="border-t border-white/[0.07]">
                {VERDICTS.map((row) => (
                  <div
                    key={row.k}
                    className="flex items-center justify-between gap-4 border-b border-white/5 px-4 py-3.5 transition-colors duration-200 last:border-0 hover:bg-white/[0.02] sm:px-5"
                  >
                    <span className="truncate font-mono text-[11.5px] text-champagne/85 sm:text-[12.5px]">
                      {row.k}
                    </span>
                    <svg width="18" height="8" viewBox="0 0 18 8" className="shrink-0 text-gold/60" aria-hidden>
                      <path d="M0 4h15m0 0l-3.5-3.5M15 4l-3.5 3.5" stroke="currentColor" strokeWidth="1.2" fill="none" />
                    </svg>
                    <span className="inline-flex shrink-0 items-center gap-1.5 border border-live/30 bg-live/10 px-2 py-1 font-mono text-[9.5px] tracking-[0.18em] text-live">
                      <svg width="5" height="5" viewBox="0 0 10 10" aria-hidden>
                        <path d="M5 0L10 5L5 10L0 5Z" fill="currentColor" />
                      </svg>
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
