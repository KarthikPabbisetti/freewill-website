import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const FAQS = [
  {
    q: "Is Freewill really free and offline?",
    a: "Yes — completely. Freewill is free, open source, and requests no INTERNET permission, so Android itself blocks the app from ever touching a network. There are no accounts, no analytics, no ads, no subscriptions, and no \u201Cpro tier\u201D waiting in the wings. The full app ships in one APK, forever free.",
  },
  {
    q: "Why does it need Accessibility Service and Device Admin?",
    a: "Accessibility lets Freewill detect when a blocked app or shelf (Shorts, Reels, Spotlight) opens and raise its blocking overlay — the check happens entirely on your device, in milliseconds. Device Admin makes active focus sessions reboot-safe and tamper-proof, so you can't impulse-uninstall mid-session. Both permissions are explained upfront, granted explicitly, and can be revoked any time outside a session.",
  },
  {
    q: "Will it block calls or UPI apps like GPay/PhonePe during Study Mode?",
    a: "No — and deliberately so. Calls, emergency services, and UPI/banking apps sit on a permanent allowlist, even in the strictest Study Mode. Focus should make you deliberate, not unreachable.",
  },
  {
    q: "Does it work on Redmi / Xiaomi (MIUI & HyperOS)?",
    a: "Yes. Freewill ships with guided setup for MIUI and HyperOS quirks — Autostart, battery-saver exceptions, and background lock — so timers survive reboots and Xiaomi's aggressive task killers. The 2-step checklist walks you through each toggle on your exact ROM.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          index="04"
          kicker="FAQ"
          title={
            <>
              Fair questions. <span className="text-champagne">Straight answers.</span>
            </>
          }
        />

        <div className="mx-auto max-w-3xl border-t border-white/[0.07]">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 70}>
                <div className="border-b border-white/[0.07]">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="group flex w-full items-start gap-4 py-5 text-left sm:gap-5"
                  >
                    <span
                      className={`pt-0.5 font-mono text-[11px] tracking-[0.2em] transition-colors duration-300 ${
                        isOpen ? "text-live" : "text-gold/50 group-hover:text-gold"
                      }`}
                    >
                      Q{i + 1}
                    </span>
                    <span
                      className={`flex-1 font-display text-[16px] font-bold leading-snug transition-colors duration-300 sm:text-lg ${
                        isOpen ? "text-paper" : "text-paper/85 group-hover:text-paper"
                      }`}
                    >
                      {f.q}
                    </span>
                    <span
                      className={`relative mt-1 flex h-6 w-6 shrink-0 items-center justify-center border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-live/50 text-live"
                          : "border-white/15 text-muted group-hover:border-gold/50 group-hover:text-gold"
                      }`}
                      aria-hidden
                    >
                      <svg width="10" height="10" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.6">
                        <path d="M6 1v10M1 6h10" fill="none" />
                      </svg>
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pl-9 pr-8 text-[14.5px] leading-relaxed text-muted sm:pl-10 sm:text-[15px]">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
