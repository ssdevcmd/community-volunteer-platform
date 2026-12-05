import { CalendarDays } from "lucide-react";

export default function EventsLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Skeleton */}
      <section className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-600 px-4 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl animate-pulse">
          <div className="mx-auto h-7 w-52 rounded-full bg-white/20" />

          <div className="mx-auto mt-6 h-10 max-w-lg rounded-lg bg-white/20 sm:h-14" />

          <div className="mx-auto mt-4 h-4 max-w-xl rounded bg-white/20" />
          <div className="mx-auto mt-2 h-4 max-w-md rounded bg-white/20" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Search Skeleton */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 sm:flex-row">
          <div className="h-12 flex-1 animate-pulse rounded-xl bg-gray-100" />
          <div className="h-12 animate-pulse rounded-xl bg-gray-100 sm:w-56" />
        </div>

        {/* Heading */}
        <div className="mb-6">
          <div className="h-7 w-44 animate-pulse rounded bg-gray-200" />
          <div className="mt-2 h-4 w-28 animate-pulse rounded bg-gray-200" />
        </div>

        {/* Event Cards Skeleton */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
            >
              <div className="flex h-48 animate-pulse items-center justify-center bg-emerald-50">
                <CalendarDays size={48} className="text-emerald-200" />
              </div>

              <div className="space-y-4 p-5">
                <div className="h-5 w-3/4 animate-pulse rounded bg-gray-200" />
                <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-gray-100" />

                <div className="space-y-3 pt-3">
                  <div className="h-4 w-1/2 animate-pulse rounded bg-gray-100" />
                  <div className="h-4 w-3/4 animate-pulse rounded bg-gray-100" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-gray-100" />
                </div>

                <div className="h-11 animate-pulse rounded-xl bg-emerald-100" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
