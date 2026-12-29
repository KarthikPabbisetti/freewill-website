import { useEffect, useState, type ReactNode } from "react";
import Logo from "./Logo";

const PRESETS = [15, 25, 50];
const RADIUS = 66;
const CIRC = 2 * Math.PI * RADIUS;

/* ---------- mini app glyphs (hand-drawn, geometric) ---------- */

const ShortsIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-[15px] w-[15px]" aria-hidden>
    <rect x="4.5" y="3" width="15" height="18" rx="4.5" />
    <path d="M10.2 9.2l4.4 2.8-4.4 2.8z" fill="currentColor" stroke="none" />
  </svg>
);

const ReelsIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[15px] w-[15px]" aria-hidden>
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <path d="M4 8.8h16M9.6 4l2.6 4.8M14.6 4l2.6 4.8" />
    <path d="M10.4 12.6l4 2.5-4 2.5z" fill="currentColor" stroke="none" />
  </svg>
);

const FbReelsIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[15px] w-[15px]" aria-hidden>
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <path d="M13.6 19v-5.4h2.2l.5-2.8h-2.7V9c0-.8.4-1.4 1.5-1.4h1.3V5.2c-.4 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.4v2.3H8.7v2.8h2.3V19" />
  </svg>
);

const GhostIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[15px] w-[15px]" aria-hidden>
    <path d="M12 3.6c3.5 0 6.4 2.7 6.4 6.1 0 1.2-.3 2.4-.8 3.4-.2.4-.1.8.3 1 .7.3 1.6.7 1.6 1.4 0 .7-1 1.1-2 1.3-.5.1-.8.4-.8.9 0 .8-.7 1.5-1.9 1.5-1 0-1.7-.6-2.8-.6s-1.8.6-2.8.6c-1.2 0-1.9-.7-1.9-1.5 0-.5-.3-.8-.8-.9-1-.2-2-.6-2-1.3 0-.7.9-1.1 1.6-1.4.4-.2.5-.6.3-1-.5-1-.8-2.2-.8-3.4 0-3.4 2.9-6.1 6.4-6.1z" />
  </svg>
);

const APPS: { name: string; sub: string; icon: ReactNode }[] = [
  { name: "YouTube Shorts", sub: "shorts shelf", icon: ShortsIcon },
  { name: "Instagram Reels", sub: "reels tab", icon: ReelsIcon },
  { name: "Facebook Reels", sub: "reels feed", icon: FbReelsIcon },
  { name: "Snapchat Spotlight", sub: "spotlight tab", icon: GhostIcon },
];

/* ---------- status bar micro-icons ---------- */

const SignalIcon = (
  <svg width="12" height="10" viewBox="0 0 12 10" aria-hidden>
    <rect x="0" y="6" width="2" height="4" fill="currentColor" />
    <rect x="3.3" y="4" width="2" height="6" fill="currentColor" />
    <rect x="6.6" y="2" width="2" height="8" fill="currentColor" />
    <rect x="9.9" y="0" width="2" height="10" fill="currentColor" opacity="0.35" />
  </svg>
);

const BatteryIcon = (
  <svg width="17" height="9" viewBox="0 0 17 9" aria-hidden>
    <rect x="0.5" y="0.5" width="13" height="8" rx="1.5" fill="none" stroke="currentColor" opacity="0.6" />
    <rect x="2" y="2" width="8.5" height="5" fill="currentColor" />
    <rect x="15" y="2.5" width="2" height="4" rx="0.8" fill="currentColor" opacity="0.6" />
  </svg>
);

const ShieldDot = (
  <svg width="10" height="11" viewBox="0 0 10 11" aria-hidden>
    <path d="M5 0.5L9.5 2v3.2c0 2.7-2 4.5-4.5 5.3C2.5 9.7 0.5 7.9 0.5 5.2V2L5 0.5z" fill="#00E676" />
  </svg>
);

/* ---------- the phone ---------- */

export default function PhoneMockup() {
  const [total, setTotal] = useState(25 * 60);
  const [remaining, setRemaining] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [on, setOn] = useState<boolean[]>([false, false, false, false]);
  const armed = on.filter(Boolean).length;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (running && remaining === 0) setRunning(false);
  }, [running, remaining]);

  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");
  const progress = total > 0 ? remaining / total : 0;

  const startPause = () => {
    if (!running && remaining === 0) {
      setRemaining(total);
    }
    setRunning((v) => !v);
  };

  const reset = () => {
    setRunning(false);
    setRemaining(total);
  };

  const pick = (minutes: number) => {
    setRunning(false);
    setTotal(minutes * 60);
    setRemaining(minutes * 60);
  };

  const status = running
    ? { label: "FOCUSING", tone: "border-live/40 bg-live/10 text-live", live: true }
    : armed > 0
      ? { label: `SHIELDED ×${armed}`, tone: "border-gold/40 bg-gold/10 text-champagne", live: false }
      : { label: "STANDBY", tone: "border-white/10 bg-white/[0.03] text-muted", live: false };

  return (
    <div className="relative mx-auto w-[298px] select-none sm:w-[324px]">
      {/* ambient halo */}
      <div
        className="absolute -inset-10 rounded-[70px] bg-[radial-gradient(closest-side,rgba(216,184,106,0.14),transparent)] blur-2xl"
        aria-hidden
      />

      {/* frame */}
      <div className="relative rounded-[46px] border border-white/10 bg-gradient-to-b from-[#242a37] via-[#151a23] to-[#0b0e14] p-[10px] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.85),0_0_70px_-26px_rgba(216,184,106,0.38)]">
        <span className="absolute -left-[2px] top-24 h-12 w-[3px] rounded-l bg-[#2b3242]" aria-hidden />
        <span className="absolute -left-[2px] top-40 h-8 w-[3px] rounded-l bg-[#2b3242]" aria-hidden />
        <span className="absolute -right-[2px] top-32 h-16 w-[3px] rounded-r bg-[#2b3242]" aria-hidden />

        {/* screen */}
        <div className="relative flex min-h-[604px] flex-col overflow-hidden rounded-[36px] bg-screen">
          {/* punch-hole camera */}
          <span
            className="absolute left-1/2 top-2.5 h-[9px] w-[9px] -translate-x-1/2 rounded-full bg-[#04060a] ring-1 ring-white/10"
            aria-hidden
          />

          {/* status bar */}
          <div className="flex items-center justify-between px-6 pt-3.5 font-mono text-[10px] text-muted">
            <span className="tabular-nums">21:47</span>
            <span className="flex items-center gap-2">
              <span className="text-muted/90">{SignalIcon}</span>
              <span className="text-muted/90">{BatteryIcon}</span>
              <span title="No network radios needed">{ShieldDot}</span>
            </span>
          </div>

          {/* app header */}
          <div className="flex items-center gap-2 px-5 pt-3">
            <Logo size={22} />
            <span className="font-display text-[13px] font-bold tracking-tight text-paper">
              Freewill
            </span>
            <span
              className={`ml-auto inline-flex items-center gap-1.5 rounded-full border px-2 py-[3px] font-mono text-[8px] font-medium tracking-[0.18em] transition-colors duration-300 ${status.tone}`}
            >
              {status.live && (
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-live opacity-70" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-live" />
                </span>
              )}
              {status.label}
            </span>
          </div>

          {/* focus timer */}
          <div className="mt-3 flex flex-col items-center">
            <div className="relative">
              <svg width="172" height="172" viewBox="0 0 172 172">
                <circle
                  cx="86"
                  cy="86"
                  r="82"
                  fill="none"
                  stroke="rgba(216,184,106,0.22)"
                  strokeWidth="1"
                  strokeDasharray="1 5.9"
                  className="spin-slow"
                  style={{ transformOrigin: "50% 50%" }}
                />
                <circle cx="86" cy="86" r={RADIUS} fill="none" stroke="#1e2431" strokeWidth="8" />
                <circle
                  cx="86"
                  cy="86"
                  r={RADIUS}
                  fill="none"
                  stroke={running ? "#EDE0B8" : "#D8B86A"}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={CIRC}
                  strokeDashoffset={CIRC * (1 - progress)}
                  transform="rotate(-90 86 86)"
                  style={{ transition: "stroke-dashoffset 1s linear, stroke 0.4s ease" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-[30px] font-semibold tabular-nums tracking-tight text-paper">
                  {mm}:{ss}
                </span>
                <span className="mt-1 font-mono text-[8px] tracking-[0.32em] text-muted">
                  FOCUS SESSION
                </span>
              </div>
            </div>

            {/* controls */}
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={reset}
                aria-label="Reset timer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted transition-all duration-200 hover:border-gold/50 hover:text-champagne active:scale-90"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden>
                  <path d="M4 4v6h6" />
                  <path d="M20 12a8 8 0 1 1-2.4-5.7L20 8.5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={startPause}
                aria-label={running ? "Pause focus timer" : "Start focus timer"}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-live text-night shadow-[0_0_26px_-4px_rgba(0,230,118,0.6)] transition-all duration-200 hover:scale-105 active:scale-95"
              >
                {running ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <rect x="6" y="5" width="4" height="14" />
                    <rect x="14" y="5" width="4" height="14" />
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                )}
              </button>
              <div className="flex gap-1.5">
                {PRESETS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => pick(p)}
                    className={`rounded-full border px-2.5 py-1 font-mono text-[9.5px] transition-all duration-200 ${
                      total === p * 60
                        ? "border-gold/60 bg-gold/10 text-champagne"
                        : "border-white/10 text-muted hover:border-white/25 hover:text-paper"
                    }`}
                  >
                    {p}m
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* shield list */}
          <div className="mt-4 flex items-center gap-2 px-5">
            <span className="h-px flex-1 bg-white/[0.06]" aria-hidden />
            <span className="font-mono text-[8px] tracking-[0.28em] text-gold/70">
              SHORT-FORM SHIELD
            </span>
            <span className="h-px flex-1 bg-white/[0.06]" aria-hidden />
            <span
              className={`font-mono text-[9px] tabular-nums tracking-widest transition-colors duration-300 ${
                armed > 0 ? "text-live" : "text-muted/70"
              }`}
            >
              {armed}/4
            </span>
          </div>

          <div className="px-3 pt-1">
            {APPS.map((app, i) => (
              <div
                key={app.name}
                className="flex items-center gap-2.5 rounded-md border-b border-white/[0.045] px-2 py-[7px] transition-colors duration-200 last:border-0 hover:bg-white/[0.02]"
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-md border transition-colors duration-300 ${
                    on[i]
                      ? "border-live/30 bg-live/[0.08] text-live"
                      : "border-white/[0.07] bg-panel text-champagne/80"
                  }`}
                >
                  {app.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11.5px] font-semibold leading-tight text-paper">
                    {app.name}
                  </span>
                  <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-muted/80">
                    {app.sub}
                  </span>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on[i]}
                  aria-label={`Block ${app.name}`}
                  onClick={() =>
                    setOn((prev) => prev.map((v, j) => (j === i ? !v : v)))
                  }
                  className={`relative h-5 w-9 shrink-0 rounded-full transition-all duration-300 ${
                    on[i]
                      ? "bg-live shadow-[0_0_12px_rgba(0,230,118,0.5)]"
                      : "bg-[#272e3c] hover:bg-[#323a4b]"
                  }`}
                >
                  <span
                    className={`absolute left-[3px] top-[3px] h-3.5 w-3.5 rounded-full transition-all duration-300 ${
                      on[i] ? "translate-x-4 bg-night" : "translate-x-0 bg-[#6d7687]"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          {/* footer strip */}
          <div className="mt-auto px-4 pb-5 pt-3">
            <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-panel/80 px-3 py-2">
              <span
                className={`flex items-center gap-1.5 font-mono text-[8px] tracking-[0.16em] transition-colors duration-300 ${
                  running ? "text-live" : armed > 0 ? "text-champagne/80" : "text-muted/70"
                }`}
              >
                {running ? (
                  <>
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inset-0 animate-ping rounded-full bg-live opacity-70" />
                      <span className="relative h-1.5 w-1.5 rounded-full bg-live" />
                    </span>
                    STRICT SESSION LIVE
                  </>
                ) : armed > 0 ? (
                  `${armed}/4 SHIELDS ARMED`
                ) : (
                  "SHIELDS STANDBY"
                )}
              </span>
              <span className="font-mono text-[8px] tracking-[0.16em] text-gold/50">
                FW v1.0 · OFFLINE
              </span>
            </div>
          </div>

          {/* home indicator */}
          <span
            className="absolute bottom-1.5 left-1/2 h-[3px] w-24 -translate-x-1/2 rounded-full bg-white/15"
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}
