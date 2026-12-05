import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { EMAIL_PURPOSE } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Free access — yesAI for Builders",
  robots: { index: false },
};

/** Free access (ADR-0077): only an email, no invitation token. */
export default async function AccessPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { next = "/", error } = await searchParams;
  return (
    <main className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-6">
      <Logo />
      <h1 className="display mt-10 text-5xl text-ink">Free access</h1>
      <p className="mt-4 text-base text-muted">
        Verified software capabilities, ready to integrate. Free and open: just your email, no
        invitation, no card.
      </p>
      <form action="/api/access" method="post" className="mt-8 flex flex-col gap-3">
        <input type="hidden" name="next" value={next} />
        <label htmlFor="email" className="text-xs text-muted">
          Your email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          autoFocus
          maxLength={254}
          aria-describedby="email-purpose"
          className="border border-line bg-soft px-3 py-3 text-base text-ink focus:border-blue focus:outline-none"
        />
        <p id="email-purpose" className="text-xs text-muted" data-testid="email-purpose">
          {EMAIL_PURPOSE}
        </p>
        {error ? (
          <p role="alert" className="text-sm text-bad">
            Enter a valid email address.
          </p>
        ) : null}
        <button
          type="submit"
          className="mt-2 bg-blue px-5 py-3 text-base font-medium text-white transition-colors hover:bg-blue-hover"
        >
          Enter
        </button>
      </form>
    </main>
  );
}
