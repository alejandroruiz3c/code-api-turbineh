import { MARK_PATHS } from "./logo-paths";

/** yesAI brand: blue square with the white mark, plus the "yesAI" wordmark (unless `withWordmark` is false). */
export function Logo({
  className,
  withWordmark = true,
}: {
  className?: string;
  withWordmark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-ink ${className ?? ""}`}
      role="img"
      aria-label="yesAI"
    >
      <span className="inline-grid h-9 w-9 flex-none place-items-center bg-blue text-white">
        <svg viewBox="0 0 48 48" fill="currentColor" className="h-7 w-7" aria-hidden="true">
          {MARK_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      </span>
      {withWordmark ? (
        <span aria-hidden="true" className="text-xl font-semibold tracking-tight">
          yesAI
        </span>
      ) : null}
    </span>
  );
}
