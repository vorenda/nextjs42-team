import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-primary)]">
      <div className="text-center px-4">
        <div className="mb-8">
          <span className="text-[var(--color-accent-500)] text-9xl font-bold font-[var(--font-display)]">
            404
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl mb-4">Page Not Found</h1>
        <p className="text-[var(--color-text-secondary)] mb-8 max-w-md mx-auto">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved or doesn&apos;t exist.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn btn-primary">
            Go Home
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
