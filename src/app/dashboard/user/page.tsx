"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  Heart,
  CalendarCheck,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
  Leaf,
  BookOpen,
  Stethoscope,
  HandHeart,
  CalendarClock,
} from "lucide-react";

import { apiRequest } from "@/lib/api";
import type { Event } from "@/types/event";

type EventsResponse = {
  success: boolean;
  events: Event[];
};

const categoryIcons: Record<string, typeof Leaf> = {
  Environment: Leaf,
  Healthcare: Stethoscope,
  Education: BookOpen,
  "Social Welfare": HandHeart,
};

const categoryEmojis: Record<string, string> = {
  Environment: "🌱",
  Healthcare: "🩺",
  Education: "📚",
  "Social Welfare": "❤️",
};

function formatDate(date: string) {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

function getCategoryIcon(category: string) {
  return categoryIcons[category] ?? Heart;
}

function getCategoryEmoji(category: string) {
  return categoryEmojis[category] ?? "🤝";
}

export default function UserDashboardPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest<EventsResponse>(
        "/api/events",
        {},
        { auth: "optional" }
      );

      setEvents(response.events ?? []);
    } catch (err) {
      console.error("Failed to load user dashboard:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load events. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchEvents();
  }, [fetchEvents]);

  // Only show published events with future dates.
  const upcomingEvents = useMemo(() => {
    const now = new Date();

    return events
      .filter((event) => {
        const eventDate = new Date(event.date);

        return (
          event.status === "PUBLISHED" &&
          !Number.isNaN(eventDate.getTime()) &&
          eventDate >= now
        );
      })
      .sort(
        (a, b) =>
          new Date(a.date).getTime() - new Date(b.date).getTime()
      );
  }, [events]);

  // Build categories dynamically from published upcoming events.
  const categories = useMemo(() => {
    const categoryCounts = new Map<string, number>();

    upcomingEvents.forEach((event) => {
      const category = event.category?.trim();

      if (category) {
        categoryCounts.set(
          category,
          (categoryCounts.get(category) ?? 0) + 1
        );
      }
    });

    return Array.from(categoryCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [upcomingEvents]);

  const currentMonthEvents = useMemo(() => {
    const now = new Date();

    return upcomingEvents.filter((event) => {
      const date = new Date(event.date);

      return (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    }).length;
  }, [upcomingEvents]);

  const stats = [
    {
      title: "Available Events",
      value: upcomingEvents.length,
      description: "Upcoming published events",
      icon: CalendarDays,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Active Categories",
      value: categories.length,
      description: "Categories with upcoming events",
      icon: Heart,
      color: "bg-rose-50 text-rose-600",
    },
    {
      title: "This Month",
      value: currentMonthEvents,
      description: "Events happening this month",
      icon: CalendarClock,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <LoaderCircle className="h-9 w-9 animate-spin text-emerald-600" />
        <p className="text-sm font-medium text-gray-500">
          Loading your dashboard...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <div className="rounded-full bg-red-50 p-4 text-red-600">
          <AlertCircle size={28} />
        </div>

        <h2 className="mt-4 text-lg font-bold text-gray-900">
          Unable to load dashboard
        </h2>

        <p className="mt-2 max-w-md text-sm text-gray-500">{error}</p>

        <button
          type="button"
          onClick={fetchEvents}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-600 p-6 text-white shadow-lg shadow-emerald-100 sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-2 text-sm font-semibold text-emerald-100">
            Welcome to CommunityHub 👋
          </p>

          <h2 className="text-2xl font-bold sm:text-3xl">
            Make a Difference in Your Community
          </h2>

          <p className="mt-3 text-sm leading-6 text-emerald-50 sm:text-base">
            Discover meaningful events, connect with people, and be part
            of something bigger. Every small action creates a positive
            impact.
          </p>

          <Link
            href="/events"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"
          >
            Explore Events
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-24 right-32 h-64 w-64 rounded-full bg-lime-300/10 blur-2xl" />
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-950">
            Community Overview
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Explore the latest volunteering opportunities.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {stat.title}
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-gray-950">
                      {stat.value.toLocaleString()}
                    </h3>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={22} />
                  </div>
                </div>

                <p className="mt-3 text-xs text-gray-500">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-950">
              Explore Categories
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Find events based on your interests.
            </p>
          </div>

          <Link
            href="/events"
            className="hidden items-center gap-1 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800 sm:flex"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {categories.length === 0 ? (
          <EmptyState
            title="No categories available"
            description="Categories will appear here when upcoming events are published."
          />
        ) : (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = getCategoryIcon(category.name);

              return (
                <Link
                  key={category.name}
                  href={`/events?category=${encodeURIComponent(category.name)}`}
                  className="group rounded-2xl border border-gray-200/80 bg-white p-5 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-4 font-semibold text-gray-900 transition group-hover:text-emerald-700">
                    {category.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {category.count}{" "}
                    {category.count === 1 ? "Event" : "Events"}
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Upcoming Events */}
      <section>
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-950">
              Upcoming Events
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Discover opportunities to get involved.
            </p>
          </div>

          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
          >
            Browse All Events
            <ArrowRight size={16} />
          </Link>
        </div>

        {upcomingEvents.length === 0 ? (
          <EmptyState
            title="No upcoming events"
            description="There are no upcoming published events right now. Please check back soon."
            action={
              <Link
                href="/events"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Explore Events
                <ArrowRight size={16} />
              </Link>
            }
          />
        ) : (
          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {upcomingEvents.slice(0, 3).map((event) => (
              <article
                key={event._id}
                className="group overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-50 to-teal-100">
                  <div className="absolute inset-0 opacity-30">
                    <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border-[18px] border-emerald-300" />
                    <div className="absolute -bottom-12 -left-6 h-32 w-32 rounded-full border-[18px] border-teal-300" />
                  </div>

                  <span className="relative text-6xl transition duration-300 group-hover:scale-110">
                    {getCategoryEmoji(event.category)}
                  </span>
                </div>

                <div className="p-5">
                  <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {event.category}
                  </span>

                  <h3 className="mt-3 line-clamp-1 text-lg font-bold text-gray-950">
                    {event.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-gray-500">
                    {event.description}
                  </p>

                  <div className="mt-4 space-y-2.5 text-sm text-gray-500">
                    <p className="flex items-center gap-2">
                      <CalendarDays
                        size={16}
                        className="shrink-0 text-emerald-600"
                      />
                      {formatDate(event.date)}
                    </p>

                    <p className="flex items-center gap-2">
                      <MapPin
                        size={16}
                        className="shrink-0 text-emerald-600"
                      />
                      <span className="line-clamp-1">{event.location}</span>
                    </p>

                    {event.maxVolunteers > 0 && (
                      <p className="flex items-center gap-2">
                        <Users
                          size={16}
                          className="shrink-0 text-emerald-600"
                        />
                        Up to {event.maxVolunteers} volunteers
                      </p>
                    )}
                  </div>

                  <div className="mt-5 border-t border-gray-100 pt-4">
                    <Link
                      href={`/events/${event._id}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                    >
                      View Details
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Call to Action */}
      <section className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-teal-50 p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <div className="flex items-center gap-2 text-emerald-700">
            <Heart size={19} />
            <span className="text-sm font-semibold">
              Be Part of the Change
            </span>
          </div>

          <h2 className="mt-2 text-xl font-bold text-gray-950">
            Ready to Become a Volunteer?
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-gray-600">
            Join our volunteer community and start making a positive impact
            through meaningful activities.
          </p>
        </div>

        <Link
          href="/dashboard/user/become-volunteer"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          <CalendarCheck size={18} />
          Become a Volunteer
        </Link>
      </section>
    </div>
  );
}

function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">
      <div className="rounded-full bg-emerald-50 p-4 text-emerald-600">
        <CalendarDays size={28} />
      </div>

      <h3 className="mt-4 font-semibold text-gray-900">{title}</h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
        {description}
      </p>

      {action}
    </div>
  );
}
