/** The Sevenroses mark, traced from the logo on a 900 x 900 grid. The right half mirrors the left. */
export const PETAL_UPPER = "M8 0H130L380 245Q412 278 412 318H40Q8 318 8 286Z";
export const PETAL_LOWER = "M412 336L401 598Q400 632 375 656L128 900H8V722Q8 694 30 674L372 336Z";

export default function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 900 900" fill="currentColor" className={className} aria-hidden="true">
      <path d={PETAL_UPPER} />
      <path d={PETAL_LOWER} />
      <g transform="translate(900 0) scale(-1 1)">
        <path d={PETAL_UPPER} />
        <path d={PETAL_LOWER} />
      </g>
    </svg>
  );
}
