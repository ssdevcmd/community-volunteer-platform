"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  Heart,
  CalendarCheck,
  AlertCircle,
  RefreshCw,
  Leaf,
  BookOpen,
  Stethoscope,
  HandHeart,
  CalendarClock,
  Sparkles,
  Search,
} from "lucide-react";
import { toast } from "react-toastify";

import { apiRequest } from "@/lib/api";
import type { Event } from "@/types/event";

type EventsResponse = {
  success: boolean;
  events: Event[];
  stats: {
    totalEvents: number;
    activeCategories: number;
    thisMonthEvents: number;
    categories: {
      name: string;
      count: number;
    }[];
  };
};

type VolunteerApplication = {
  status: "PENDING" | "APPROVED" | "REJECTED";
};

type VolunteerApplicationResponse = {
  success: boolean;
  application: VolunteerApplication | null;
};

const CATEGORY_ICONS: Record<string, typeof Leaf> = {
  Environment: Leaf,
  Healthcare: Stethoscope,
  Education: BookOpen,
  "Social Welfare": HandHeart,
};

const CATEGORY_EMOJIS: Record<string, string> = {
  Environment: "🌱",
  Healthcare: "🩺",
  Education: "📚",
  "Social Welfare": "❤️",
};

const DATE_FORMATTER = new Intl.DateTimeFormat("en-BD", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function formatDate(date: string) {
  if (!date) return "Date unavailable";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "Date unavailable";
  return DATE_FORMATTER.format(parsed);
}

function getStartOfTodayMs() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
}

function getCountdownLabel(eventDate: string) {
  const target = new Date(eventDate);
  if (Number.isNaN(target.getTime())) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);

  const diffDays = Math.round(
    (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays < 0) return null;
  if (diffDays === 0) return "Happening today";
  if (diffDays === 1) return "Tomorrow";
  return `In ${diffDays} days`;
}

export default function UserDashboardPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [dashboardStats, setDashboardStats] = useState({
    totalEvents: 0,
    activeCategories: 0,
    thisMonthEvents: 0,
    categories: [] as { name: string; count: number }[],
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [application, setApplication] =
    useState<VolunteerApplication | null>(null);

  const [applicationLoading, setApplicationLoading] = useState(true);
  const [applicationError, setApplicationError] = useState(false);

  const fetchEvents = useCallback(async (isManualRefresh = false) => {
    try {
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError("");

      const response = await apiRequest<EventsResponse>(
        "/api/events/upcoming",
        {},
        { auth: "optional" }
      );

      if (
        !response?.success ||
        !Array.isArray(response.events) ||
        !response.stats ||
        typeof response.stats.totalEvents !== "number" ||
        typeof response.stats.activeCategories !== "number" ||
        typeof response.stats.thisMonthEvents !== "number" ||
        !Array.isArray(response.stats.categories)
      ) {
        throw new Error("Invalid events response.");
      }

      setEvents(response.events);
      setDashboardStats(response.stats);

      if (isManualRefresh) {
        toast.success("Dashboard updated");
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to load events. Please try again.";
      setError(message);

      if (isManualRefresh) {
        toast.error(message);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const fetchApplication = useCallback(async () => {
    try {
      setApplicationError(false);

      const response =
        await apiRequest<VolunteerApplicationResponse>(
          "/api/volunteer-applications/my-application",
          {},
          { auth: "required" }
        );

      if (!response?.success) {
        throw new Error("Unable to fetch application status.");
      }

      setApplication(response.application);
    } catch (error) {
      console.error("Failed to fetch volunteer application:", error);
      setApplicationError(true);
    } finally {
      setApplicationLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchEvents();
  }, [fetchEvents]);

  useEffect(() => {
    void fetchApplication();
  }, [fetchApplication]);

  // Published events from today onward, sorted chronologically.
  const upcomingItems = useMemo(() => {
    const startOfToday = getStartOfTodayMs();

    return events
      .filter((event) => event.status === "PUBLISHED" && Boolean(event.date))
      .map((event) => {
        const dateObj = new Date(event.date);
        return {
          event,
          dateObj,
          timestamp: dateObj.getTime(),
        };
      })
      .filter(
        (item) => !Number.isNaN(item.timestamp) && item.timestamp >= startOfToday
      )
      .sort((a, b) => a.timestamp - b.timestamp);
  }, [events]);

  const upcomingEvents = useMemo(
    () => upcomingItems.map((item) => item.event),
    [upcomingItems]
  );

  const nextUpcomingEvent = upcomingEvents[0] ?? null;

  const categories = useMemo(
    () => dashboardStats.categories,
    [dashboardStats.categories]
  );



  const stats = useMemo(
    () => [
      {
        title: "Available Events",
        value: dashboardStats.totalEvents,
        description: "Upcoming published events",
        icon: CalendarDays,
        iconBg: "bg-sky-50 text-sky-600 ring-sky-100",
        accent: "hover:border-sky-200",
      },
      {
        title: "Active Categories",
        value: dashboardStats.activeCategories,
        description: "Causes with open events",
        icon: Heart,
        iconBg: "bg-rose-50 text-rose-600 ring-rose-100",
        accent: "hover:border-rose-200",
      },
      {
        title: "This Month",
        value: dashboardStats.thisMonthEvents,
        description: "Happening this month",
        icon: CalendarClock,
        iconBg: "bg-emerald-50 text-emerald-600 ring-emerald-100",
        accent: "hover:border-emerald-200",
      },
    ],
    [
      dashboardStats.totalEvents,
      dashboardStats.activeCategories,
      dashboardStats.thisMonthEvents,
    ]
  );

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        {/* Hero Skeleton */}
        <div className="grid gap-6 rounded-3xl bg-gray-200/80 p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-6 w-36 rounded-full bg-gray-300" />
            <div className="h-9 w-3/4 rounded-lg bg-gray-300" />
            <div className="h-14 w-full rounded-lg bg-gray-300/70" />
            <div className="flex gap-3 pt-2">
              <div className="h-11 w-36 rounded-xl bg-gray-300" />
              <div className="h-11 w-40 rounded-xl bg-gray-300/70" />
            </div>
          </div>
          <div className="h-44 rounded-2xl bg-gray-300/70 lg:col-span-5" />
        </div>

        {/* Stats Skeleton */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-36 rounded-2xl border border-gray-100 bg-white p-5"
            >
              <div className="h-4 w-28 rounded bg-gray-200" />
              <div className="mt-4 h-8 w-16 rounded bg-gray-200" />
              <div className="mt-4 h-3 w-32 rounded bg-gray-100" />
            </div>
          ))}
        </div>

        {/* Categories Skeleton */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-32 rounded-2xl bg-gray-100" />
          ))}
        </div>

        {/* Events Skeleton */}
        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-80 rounded-2xl bg-gray-100" />
          ))}
        </div>
      </div>
    );
  }

  if (error && events.length === 0) {
    return (
      <div className="flex min-h-[55vh] flex-col items-center justify-center rounded-3xl border border-gray-200/80 bg-white p-8 text-center shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-100">
          <AlertCircle size={28} />
        </div>

        <h2 className="mt-5 text-xl font-bold text-gray-900">
          Unable to load dashboard
        </h2>

        <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">{error}</p>

        <button
          type="button"
          onClick={() => void fetchEvents()}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {error && events.length > 0 && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">
              Could not refresh events.
            </p>
            <p className="mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-950">
            Community Overview
          </h1>
          <p className="text-sm text-gray-500">
            Discover upcoming local events and ways to get involved.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void fetchEvents(true)}
          disabled={refreshing}
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-700 shadow-2xs transition hover:border-emerald-200 hover:bg-emerald-50/50 hover:text-emerald-700 disabled:opacity-60"
        >
          <RefreshCw
            size={14}
            className={refreshing ? "animate-spin text-emerald-600" : ""}
          />
          {refreshing ? "Refreshing..." : "Refresh Data"}
        </button>
      </div>

      {/* Hero + Next Event Spotlight */}
      <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-800 to-emerald-700 p-6 text-white shadow-xl shadow-emerald-950/10 sm:p-8">
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-100 backdrop-blur-xs">
              <Sparkles size={14} className="text-lime-300" />
              Welcome to CommunityHub
            </div>

            <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              Make a difference in your community.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-100/90 sm:text-base">
              Discover meaningful events, connect with people who care, and be
              part of something bigger. Every small action creates lasting
              impact.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-lime-50"
              >
                <Search size={17} />
                Explore Events
                <ArrowRight size={16} />
              </Link>

              {!applicationLoading && !applicationError && (
                application?.status === "APPROVED" ? (
                  <Link
                    href="/dashboard/volunteer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    <Users size={17} />
                    Volunteer Dashboard
                    <ArrowRight size={16} />
                  </Link>
                ) : application === null ? (
                  <Link
                    href="/dashboard/user/become-volunteer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-900 shadow-sm transition hover:bg-lime-50"
                  >
                    <CalendarCheck size={17} />
                    Become a Volunteer
                    <ArrowRight size={16} />
                  </Link>
                ) : null
              )}
            </div>
          </div>

          {/* Spotlight Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-lime-300">
                  <CalendarClock size={15} />
                  Coming Up Next
                </span>
                {nextUpcomingEvent?.date && (
                  <span className="rounded-full bg-lime-300/20 px-2.5 py-0.5 text-xs font-semibold text-lime-200">
                    {getCountdownLabel(nextUpcomingEvent.date)}
                  </span>
                )}
              </div>

              {nextUpcomingEvent ? (
                <div className="mt-4">
                  <h3 className="line-clamp-1 text-lg font-bold text-white">
                    {nextUpcomingEvent.title}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-xs text-emerald-100/85">
                    <p className="flex items-center gap-2">
                      <CalendarDays
                        size={14}
                        className="shrink-0 text-lime-300"
                      />
                      {formatDate(nextUpcomingEvent.date)}
                    </p>
                    {nextUpcomingEvent.location?.trim() && (
                      <p className="flex items-center gap-2">
                        <MapPin size={14} className="shrink-0 text-lime-300" />
                        <span className="line-clamp-1">
                          {nextUpcomingEvent.location.trim()}
                        </span>
                      </p>
                    )}
                  </div>

                  <Link
                    href={`/events/${nextUpcomingEvent._id}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-lime-300 transition hover:text-white"
                  >
                    View Event Details
                    <ArrowRight size={14} />
                  </Link>
                </div>
              ) : (
                <div className="mt-4">
                  <p className="text-sm font-semibold text-white">
                    No upcoming events scheduled yet
                  </p>
                  <p className="mt-1 text-xs leading-5 text-emerald-100/80">
                    Check back soon for new community initiatives or explore
                    past activities.
                  </p>
                  <Link
                    href="/events"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-lime-300 transition hover:text-white"
                  >
                    Browse Events
                    <ArrowRight size={14} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border-[36px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-lime-400/10 blur-3xl" />
      </section>

      {/* Volunteer Application Status */}
      {!applicationLoading && !applicationError && (
        <section>
          {application === null ? (
            <div className="flex flex-col gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                  <Heart size={21} />
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    Become a Volunteer
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Join our community and contribute your time and skills
                    to meaningful initiatives.
                  </p>
                </div>
              </div>

              <Link
                href="/dashboard/user/become-volunteer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Apply Now
                <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs sm:p-6">
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${application.status === "PENDING"
                    ? "bg-amber-50 text-amber-600"
                    : application.status === "APPROVED"
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-rose-50 text-rose-600"
                    }`}
                >
                  {application.status === "PENDING" ? (
                    <CalendarClock size={21} />
                  ) : application.status === "APPROVED" ? (
                    <CalendarCheck size={21} />
                  ) : (
                    <AlertCircle size={21} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-gray-900">
                      Volunteer Application
                    </h3>

                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${application.status === "PENDING"
                        ? "bg-amber-50 text-amber-700"
                        : application.status === "APPROVED"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-rose-50 text-rose-700"
                        }`}
                    >
                      {application.status}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {application.status === "PENDING"
                      ? "Your application has been submitted successfully and is currently under review by the organizer."
                      : application.status === "APPROVED"
                        ? "Congratulations! Your volunteer application has been approved. You can now participate as a volunteer."
                        : "Your volunteer application was not approved. You can contact the organizer for more information."}
                  </p>

                  {application.status === "APPROVED" && (
                    <Link
                      href="/dashboard/volunteer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      Go to Volunteer Dashboard
                      <ArrowRight size={15} />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            Activity Snapshot
          </h2>
          <p className="text-sm text-gray-500">
            Explore the latest volunteering opportunities around you.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className={`group rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${stat.accent}`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      {stat.title}
                    </p>
                    <h3 className="mt-2.5 text-3xl font-extrabold tracking-tight text-gray-950">
                      {stat.value.toLocaleString()}
                    </h3>
                  </div>

                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 transition-transform duration-200 group-hover:scale-105 ${stat.iconBg}`}
                  >
                    <Icon size={21} />
                  </div>
                </div>

                <p className="mt-4 text-xs text-gray-500">{stat.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-gray-950">
              Explore Categories
            </h2>
            <p className="text-sm text-gray-500">
              Find events based on your interests.
            </p>
          </div>

          <Link
            href="/events"
            className="hidden items-center gap-1.5 rounded-lg bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100 sm:inline-flex"
          >
            View All
            <ArrowRight size={14} />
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
              const Icon = CATEGORY_ICONS[category.name] ?? Heart;

              return (
                <Link
                  key={category.name}
                  href={`/events?category=${encodeURIComponent(category.name)}`}
                  className="group rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 transition-colors duration-200 group-hover:bg-emerald-600 group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-4 font-bold text-gray-900 transition-colors group-hover:text-emerald-700">
                    {category.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {category.count} {category.count === 1 ? "Event" : "Events"}
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Upcoming Events */}
      <section>
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-950">
              Upcoming Events
            </h2>
            <p className="text-sm text-gray-500">
              Discover opportunities to get involved right now.
            </p>
          </div>

          <Link
            href="/events"
            className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100"
          >
            Browse All ({dashboardStats.totalEvents})
            <ArrowRight size={14} />
          </Link>
        </div>

        {upcomingEvents.length === 0 ? (
          <EmptyState
            title="No upcoming events"
            description="There are no upcoming published events right now. Please check back soon."
            action={
              <Link
                href="/events"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                Explore Events
                <ArrowRight size={16} />
              </Link>
            }
          />
        ) : (
          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {upcomingEvents.slice(0, 3).map((event) => {
              const categoryLabel = event.category?.trim() || "General";
              const locationText = event.location?.trim();

              return (
                <article
                  key={event._id}
                  className="group overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
                >
                  <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-50 to-teal-100">
                    <div className="absolute inset-0 opacity-30">
                      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border-[18px] border-emerald-300" />
                      <div className="absolute -bottom-12 -left-6 h-32 w-32 rounded-full border-[18px] border-teal-300" />
                    </div>

                    <span className="relative text-6xl transition duration-300 group-hover:scale-110">
                      {CATEGORY_EMOJIS[categoryLabel] ?? "🤝"}
                    </span>
                  </div>

                  <div className="p-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/20">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {categoryLabel}
                    </span>

                    <h3 className="mt-3 line-clamp-1 text-lg font-bold text-gray-950">
                      {event.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-gray-500">
                      {event.description}
                    </p>

                    <div className="mt-4 space-y-2 text-xs text-gray-500 sm:text-sm">
                      <p className="flex items-center gap-2">
                        <CalendarDays
                          size={15}
                          className="shrink-0 text-gray-400"
                        />
                        {formatDate(event.date)}
                      </p>

                      {locationText && (
                        <p className="flex items-center gap-2">
                          <MapPin
                            size={15}
                            className="shrink-0 text-gray-400"
                          />
                          <span className="line-clamp-1">{locationText}</span>
                        </p>
                      )}

                      {event.maxVolunteers > 0 && (
                        <div className="space-y-1.5">
                          <p className="flex items-center gap-2">
                            <Users
                              size={15}
                              className="shrink-0 text-gray-400"
                            />
                            {event.registeredCount} / {event.maxVolunteers} volunteers registered
                          </p>

                          <p
                            className={`pl-6 text-xs font-semibold ${event.availableSlots === 0
                                ? "text-rose-600"
                                : "text-emerald-700"
                              }`}
                          >
                            {event.availableSlots === 0
                              ? "Fully booked"
                              : `${event.availableSlots} slots available`}
                          </p>
                        </div>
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
              );
            })}
          </div>
        )}
      </section>

      {/* Call to Action */}
      {!applicationLoading &&
        !applicationError &&
        application === null && (
          <section className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-emerald-200/70 bg-gradient-to-r from-emerald-50 to-teal-50 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <div className="inline-flex items-center gap-2 text-emerald-700">
                <Heart size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Be Part of the Change
                </span>
              </div>

              <h2 className="mt-2 text-xl font-bold text-gray-950">
                Ready to Become a Volunteer?
              </h2>

              <p className="mt-1.5 max-w-xl text-sm leading-6 text-gray-600">
                Join our volunteer community and start making a positive impact
                through meaningful local activities.
              </p>
            </div>
            <Link
              href="/dashboard/user/become-volunteer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-lime-50"
            >
              <CalendarCheck size={17} />
              Become a Volunteer
              <ArrowRight size={16} />
            </Link>
          </section>
        )}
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
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-14 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
        <CalendarDays size={28} />
      </div>

      <h3 className="mt-4 text-base font-bold text-gray-900">{title}</h3>

      <p className="mt-1.5 max-w-sm text-sm leading-6 text-gray-500">
        {description}
      </p>

      {action}
    </div>
  );
}

