
import Link from "next/link";
import { Search, ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-4 py-16">
      <div className="mx-auto max-w-xl text-center">
        {/* 404 Illustration */}
        <div className="relative mx-auto mb-8 flex h-36 w-36 items-center justify-center rounded-full bg-emerald-50">
          <Search
            size={64}
            strokeWidth={1.5}
            className="text-emerald-600"
          />

          <span className="absolute -right-2 -top-2 rounded-full bg-emerald-600 px-3 py-1 text-sm font-bold text-white">
            404
          </span>
        </div>

        {/* Content */}
        <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
          Page Not Found
        </p>

        <h1 className="mt-4 text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Oops! Lost Your Way?
        </h1>

        <p className="mt-5 text-base leading-7 text-gray-500">
          The page you're looking for doesn't exist or may have
          been moved. Let's get you back to making a difference!
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            <Home size={18} />
            Back to Home
          </Link>

          <Link
            href="/events"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
          >
            Explore Events
            <ArrowLeft size={17} className="rotate-180" />
          </Link>
        </div>

        <p className="mt-10 text-sm text-gray-400">
          Together, We Can Make a Difference.
        </p>
      </div>
    </main>
  );
}
