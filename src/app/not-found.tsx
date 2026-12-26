import Link from "next/link";
import { Compass, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <p className="font-display text-6xl font-extrabold text-coral mb-3">404</p>
      <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
        Oops! This idea hopped away.
      </h1>
      <p className="mt-2 text-sm sm:text-base text-ink-muted">
        यह पेज नहीं मिला — चलिए घर लौटते हैं या कोई नई गतिविधि खोजते हैं।
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white hover:bg-coral-dark"
        >
          <Home className="h-4 w-4" />
          Go Home
        </Link>
        <Link
          href="/finder"
          className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:bg-cream"
        >
          <Compass className="h-4 w-4" />
          Activity Finder
        </Link>
      </div>
    </div>
  );
}
