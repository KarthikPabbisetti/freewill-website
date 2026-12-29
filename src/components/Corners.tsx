/**
 * Thin Art Deco corner brackets. Parent must be `relative`;
 * pair with `group` + `group-hover:` overrides for live states.
 */
export default function Corners({ className = "border-gold/35" }: { className?: string }) {
  const base = "pointer-events-none absolute h-3 w-3 transition-colors duration-300 " + className;
  return (
    <>
      <span aria-hidden className={`${base} -left-px -top-px border-l border-t`} />
      <span aria-hidden className={`${base} -right-px -top-px border-r border-t`} />
      <span aria-hidden className={`${base} -bottom-px -left-px border-b border-l`} />
      <span aria-hidden className={`${base} -bottom-px -right-px border-b border-r`} />
    </>
  );
}
