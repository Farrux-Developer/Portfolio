import Link from 'next/link';
import './globals.css';

/** Addresses outside every language, so there are no translations to use. */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-sheet px-4 text-ink">
        <main className="max-w-md">
          <p className="font-mono text-sm text-faint">404</p>
          <h1 className="mt-3 text-title font-bold">Page not found</h1>
          <p className="mt-4 text-soft">
            The page may have moved, or the address has a typo.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex min-h-11 items-center rounded-xl bg-ink px-5 text-sm font-semibold text-paper"
          >
            Go to the home page
          </Link>
        </main>
      </body>
    </html>
  );
}
