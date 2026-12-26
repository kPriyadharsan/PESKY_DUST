export function CrosshairTicks() {
  const tickBase = 'pointer-events-none absolute h-2.5 w-2.5 border-[var(--border-hairline)]';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-3 md:inset-5">
      <span className={`${tickBase} top-0 left-0 border-t border-l`} />
      <span className={`${tickBase} top-0 right-0 border-t border-r`} />
      <span className={`${tickBase} bottom-0 left-0 border-b border-l`} />
      <span className={`${tickBase} right-0 bottom-0 border-r border-b`} />
    </div>
  );
}
