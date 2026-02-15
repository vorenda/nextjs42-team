"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-primary)]">
      <div className="text-center px-4">
        <div className="mb-8">
          <span className="text-[var(--color-error)] text-9xl font-bold font-[var(--font-display)]">
            500
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl mb-4">Something went wrong</h1>
        <p className="text-[var(--color-text-secondary)] mb-8 max-w-md mx-auto">
          We encountered an unexpected error. Please try again or contact us if the problem persists.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => reset()} className="btn btn-primary">
            Try Again
          </button>
          <a href="/" className="btn btn-secondary">
            Go Home
          </a>
        </div>
      </div>
    </div>
  );
}
