const ITEMS = [
  "NO INTERNET PERMISSION",
  "NO ACCOUNTS",
  "NO TRACKING",
  "NO SUBSCRIPTIONS",
  "NO ADS",
  "NO DARK PATTERNS",
  "NO CLOUD",
  "100% OFFLINE",
];

const Diamond = (
  <svg width="7" height="7" viewBox="0 0 10 10" className="text-gold/45" aria-hidden>
    <path d="M5 0L10 5L5 10L0 5Z" fill="currentColor" />
  </svg>
);

export default function Marquee() {
  return (
    <div className="marquee relative overflow-hidden border-y border-gold/10 bg-panel/30 py-3">
      <div className="marquee-track flex w-max items-center whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
            {ITEMS.map((item) => (
              <span key={`${copy}-${item}`} className="flex items-center">
                <span className="px-7 font-mono text-[10.5px] font-medium tracking-[0.32em] text-gold/55">
                  {item}
                </span>
                {Diamond}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
