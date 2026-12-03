'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function MeetingsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section role="alert" className="space-y-4">
      <h2 className="text-xl font-semibold text-slate-950">
        Meeting administration is unavailable
      </h2>
      <p className="text-slate-700">
        An unexpected error occurred. Please try again.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="rounded-md bg-blue-800 px-4 py-2 font-semibold text-white hover:bg-blue-900"
      >
        Try Again
      </button>
      <Link
        href="/meetings"
        className="ml-4 font-medium text-blue-800 underline underline-offset-4"
      >
        Back to meetings
      </Link>
    </section>
  );
}
