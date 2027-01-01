'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[ui-error]', error?.message, error?.digest);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-4 text-center">
      <h1 className="text-xl font-semibold text-navy">Something went wrong</h1>
      <p className="text-sm text-slate-600">Ref: {error?.digest || 'unknown'}</p>
      <button type="button" onClick={() => reset()} className="rounded-lg bg-navy px-4 py-2 text-sm text-white">
        Try again
      </button>
      <Link href="/" className="text-sm underline">
        Home
      </Link>
    </div>
  );
}
