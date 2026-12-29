import Logo from "./Logo";
import { REPO_URL, RELEASES_URL } from "../lib/links";

const SITE_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#proof", label: "Zero-Internet Proof" },
  { href: "#install", label: "How to Install" },
  { href: "#faq", label: "FAQ" },
];

const SOURCE_LINKS = [
  { href: REPO_URL, label: "GitHub Repo" },
  { href: RELEASES_URL, label: "Releases (APK)" },
];

const Arrow = (
  <svg
    width="10"
    height="10"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    aria-hidden
  >
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="relative border-t border-gold/10 bg-[#0d1017]">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          {/* brand */}
          <div className="max-w-xs">
            <a href="#top" className="flex items-center gap-3">
              <Logo size={38} />
              <span className="font-display text-lg font-bold tracking-tight text-paper">
                Freewill
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Built independently in India for distraction-free focus. 100% offline, by design.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {["v1.0", "ANDROID 8.0+", "0 NETWORK PERMISSIONS"].map((t) => (
                <span
                  key={t}
                  className="border border-white/10 bg-night px-2 py-1 font-mono text-[9px] tracking-[0.18em] text-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* sitemap */}
          <nav aria-label="Footer">
            <span className="font-mono text-[10px] tracking-[0.32em] text-gold/60">SITEMAP</span>
            <ul className="mt-4 space-y-2.5">
              {SITE_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted transition-colors duration-200 hover:text-champagne"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* source */}
          <div>
            <span className="font-mono text-[10px] tracking-[0.32em] text-gold/60">SOURCE</span>
            <ul className="mt-4 space-y-2.5">
              {SOURCE_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-champagne"
                  >
                    {l.label}
                    {Arrow}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[240px] font-mono text-[10px] leading-relaxed tracking-[0.08em] text-muted/60">
              This site loads zero trackers. It would be embarrassing if it didn&rsquo;t.
            </p>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[10.5px] tracking-[0.14em] text-muted/70">
            © 2026 FREEWILL — FREE &amp; OPEN SOURCE
          </span>
          <span className="flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-muted/70">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-live opacity-60" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-live" />
            </span>
            ALL SYSTEMS ON-DEVICE
          </span>
        </div>
      </div>
    </footer>
  );
}
