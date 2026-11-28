/** The BurnKit mark, redrawn as vectors from public/burnkit-logo.png. */
export function Flame({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="203 92 816 1069" aria-hidden="true">
      <path fill="#cc4000" d="M877 92 362 507 203 852l94 195 234-219-41-188Z" />
      <path fill="#e8361b" d="m877 92-387 548 41 188 399 205 89-171-130-381-139 138-55-71Z" />
      <path fill="#fb9003" d="m531 828-234 219 52 114h397l3-28 84-81h87l10-19Z" />
    </svg>
  );
}
