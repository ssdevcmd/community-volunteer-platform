"use client";

import { useEffect, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import EventCard from "@/components/events/EventCard";
import { apiRequest } from "@/lib/api";
import type { Event } from "@/types/event";
import { useSearchParams } from "next/navigation";

type Pagination = {
  currentPage: number;
  totalPages: number;
  totalEvents: number;
  limit: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

type EventsResponse = {
  success: boolean;
  events: Event[];
  pagination: Pagination;
};

const categories = [
  "All",
  "Environment",
  "Education",
  "Healthcare",
  "Community",
  "Animal Welfare",
  "Other",
];

export default function EventsPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const [events, setEvents] = useState<Event[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(0);

  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 1,
    totalPages: 0,
    totalEvents: 0,
    limit: 6,
    hasNextPage: false,
    hasPrevPage: false,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    // Debounce search to avoid unnecessary API requests
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          page: String(page),
          limit: "6",
          category,
        });

        if (search.trim()) {
          params.set("search", search.trim());
        }

        const data = await apiRequest<EventsResponse>(
          `/api/events?${params.toString()}`,
          {},
          { auth: "optional" },
        );

        if (!active) return;

        setEvents(data.events);
        setPagination(data.pagination);
      } catch (err) {
        if (!active) return;

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load events.",
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }, 300);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [page, category, search, refresh]);

  function handleCategoryChange(value: string) {
    setCategory(value);
    setPage(1);
  }

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleClearFilters() {
    setSearch("");
    setCategory("All");
    setPage(1);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-600 px-4 py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl">
          <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
            Make a Difference Together
          </span>

          <h1 className="mt-6 text-3xl font-bold sm:text-5xl">
            Discover Community Events
          </h1>

          <p className="mt-4 text-sm leading-7 text-emerald-50 sm:text-base">
            Find meaningful volunteering opportunities, connect with
            your community, and help create a better future.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Search and Filters */}
        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="search"
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search by event name, location..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal
                size={18}
                className="shrink-0 text-gray-500"
              />

              <select
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500 sm:w-56"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item === "All" ? "All Categories" : item}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Available Events
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {loading
                ? "Loading events..."
                : `${pagination.totalEvents} events found`}
            </p>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-96 animate-pulse rounded-2xl bg-gray-200"
              />
            ))}
          </div>
        ) : error ? (
          /* Error */
          <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">
            <p className="font-medium text-red-700">{error}</p>

            <p className="mt-2 text-sm text-red-600">
              Please check your backend server and try again.
            </p>

            <button
              onClick={() => setRefresh((prev) => prev + 1)}
              className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        ) : events.length === 0 ? (
          /* Empty State */
          <div className="rounded-xl border border-gray-200 bg-white px-5 py-16 text-center">
            <Search
              className="mx-auto text-gray-400"
              size={40}
            />

            <h3 className="mt-4 text-lg font-semibold text-gray-800">
              No events found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try another search term or category.
            </p>

            <button
              onClick={handleClearFilters}
              className="mt-5 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            {/* Event Cards */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 sm:flex-row">
                <p className="text-sm text-gray-500">
                  Showing page{" "}
                  <span className="font-semibold text-gray-900">
                    {pagination.currentPage}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-gray-900">
                    {pagination.totalPages}
                  </span>
                </p>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPage((prev) => prev - 1)}
                    disabled={!pagination.hasPrevPage || loading}
                    className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft size={17} />
                    Previous
                  </button>

                  {Array.from(
                    { length: pagination.totalPages },
                    (_, index) => index + 1,
                  ).map((pageNumber) => (
                    <button
                      key={pageNumber}
                      onClick={() => setPage(pageNumber)}
                      disabled={loading}
                      aria-current={
                        page === pageNumber ? "page" : undefined
                      }
                      className={`h-10 min-w-10 rounded-lg px-3 text-sm font-semibold transition ${page === pageNumber
                        ? "bg-emerald-600 text-white"
                        : "border border-gray-200 bg-white text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
                        }`}
                    >
                      {pageNumber}
                    </button>
                  ))}

                  <button
                    onClick={() => setPage((prev) => prev + 1)}
                    disabled={!pagination.hasNextPage || loading}
                    className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
