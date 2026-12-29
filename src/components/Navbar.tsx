import { useEffect, useState } from "react";
import Logo from "./Logo";
import { RELEASES_URL } from "../lib/links";

const LINKS = [
  { id: "features", label: "Features" },
  { id: "proof", label: "Zero-Internet Proof" },
  { id: "install", label: "How to Install" },
  { id: "faq", label: "FAQ" },
];

export default function Navbar() {
  const [active, setActive] = useState<string>("");
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  /* scroll progress hairline */
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* scroll-spy */
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-42% 0px -52% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/10 bg-night/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:px-8">
        {/* brand */}
        <a href="#top" className="group flex items-center gap-3">
          <Logo size={34} className="transition-transform duration-300 group-hover:rotate-[3deg]" />
          <span className="font-display text-lg font-bold tracking-tight text-paper">
            Freewill
          </span>
          <span className="hidden rounded-sm border border-gold/25 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.18em] text-gold/70 sm:inline-block">
            v1.0 · OFFLINE
          </span>
        </a>

        {/* desktop links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`relative text-[13px] font-medium transition-colors duration-200 ${
                active === l.id ? "text-champagne" : "text-muted hover:text-paper"
              }`}
            >
              {l.label}
              <span
                className={`absolute -bottom-[7px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-gold transition-all duration-300 ${
                  active === l.id ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden
              />
            </a>
          ))}
        </nav>

        {/* right */}
        <div className="flex items-center gap-3">
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 bg-live px-4 py-2 text-[13px] font-bold text-night transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-8px_rgba(0,230,118,0.55)]"
          >
            <svg
              width="13"
              height="13"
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
            <span className="hidden sm:inline">Download APK</span>
            <span className="sm:hidden">APK</span>
          </a>

          {/* hamburger */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-white/10 transition-colors hover:border-gold/40 md:hidden"
          >
            <span
              className={`h-px w-4 bg-paper transition-transform duration-300 ${
                open ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-4 bg-paper transition-transform duration-300 ${
                open ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* scroll progress */}
      <div
        className="absolute bottom-[-1px] left-0 h-px bg-gradient-to-r from-gold via-gold/70 to-live transition-[width] duration-150 ease-out"
        style={{ width: `${progress * 100}%` }}
        aria-hidden
      />

      {/* mobile panel */}
      <div
        className={`absolute inset-x-0 top-full origin-top border-b border-gold/10 bg-night/95 backdrop-blur-lg transition-all duration-300 md:hidden ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav className="px-6 py-4" aria-label="Mobile">
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-white/5 py-3.5 font-display text-[15px] font-semibold text-paper transition-colors hover:text-champagne"
            >
              {l.label}
              <span className="font-mono text-[10px] tracking-[0.3em] text-gold/50">
                0{i + 1}
              </span>
            </a>
          ))}
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 bg-live px-4 py-3 text-sm font-bold text-night"
          >
            Download APK — Free
          </a>
        </nav>
      </div>
    </header>
  );
}
