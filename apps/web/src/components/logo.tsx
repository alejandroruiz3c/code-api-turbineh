/* eslint-disable @next/next/no-img-element -- static SVG brand asset, no optimisation needed */

/** Official yesAI logo (vectorized from YES-AI/LOGO). Icon only when `withWordmark` is false. */
export function Logo({
  className,
  withWordmark = true,
}: {
  className?: string;
  withWordmark?: boolean;
}) {
  return (
    <span className={`inline-flex items-center ${className ?? ""}`}>
      {withWordmark ? (
        <img
          src="/brand/logo-yesai.svg"
          alt="yesAI"
          width={133}
          height={36}
          className="block h-9 w-auto"
        />
      ) : (
        <img
          src="/brand/icon-yesai.svg"
          alt="yesAI"
          width={38}
          height={36}
          className="block h-9 w-auto"
        />
      )}
    </span>
  );
}
