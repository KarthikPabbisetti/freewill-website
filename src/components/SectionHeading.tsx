import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  index: string;
  kicker: string;
  title: ReactNode;
  sub?: ReactNode;
};

export default function SectionHeading({ index, kicker, title, sub }: Props) {
  return (
    <div className="mb-12 sm:mb-16">
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] font-medium tracking-[0.35em] text-gold/80">
            {index}
          </span>
          <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden className="text-gold/70">
            <path d="M5 0L10 5L5 10L0 5Z" fill="currentColor" />
          </svg>
          <span className="font-mono text-[11px] font-medium tracking-[0.35em] text-muted">
            {kicker}
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-gold/40 via-gold/10 to-transparent" />
        </div>
      </Reveal>
      <Reveal delay={90}>
        <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-paper sm:text-4xl lg:text-[44px]">
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={160}>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}
