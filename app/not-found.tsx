import Link from 'next/link';
import './globals.css';

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#FCFBF9] px-4 text-zinc-950">
        <div className="max-w-md rounded-3xl border border-zinc-200 bg-white p-8 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
            404
          </p>
          <h1 className="mt-2 font-sans text-2xl font-bold tracking-tight">
            Page not found
          </h1>
          <p className="mt-3 text-sm text-zinc-600">
            Return to the portfolio homepage or configure a website order.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[42px] items-center rounded-xl bg-zinc-950 px-5 py-2 text-sm font-semibold text-white"
            >
              Home
            </Link>
            <Link
              href="/order"
              className="inline-flex min-h-[42px] items-center rounded-xl border border-zinc-300 px-5 py-2 text-sm font-medium text-zinc-900"
            >
              Order a website
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
