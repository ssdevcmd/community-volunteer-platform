"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  Search,
  Users,
  AlertCircle,
  RefreshCw,
  Sparkles,
  CalendarClock,
  Award,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { toast } from "react-toastify";

import { apiRequest } from "@/lib/api";

type RegistrationStatus =
  | "PENDING"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "REJECTED";

type Registration = {
  _id: string;
  eventId: string;
  status: RegistrationStatus;
  registeredAt: string;
  event?: {
    _id: string;
    title: string;
    date: string;
    location: string;
  } | null;
};

type RegistrationStats = {
  total: number;
  confirmed: number;
  pending: number;
  completed: number;
};

type RegistrationsResponse = {
  success: boolean;
  registrations: Registration[];
};

type StatsResponse = {
  success: boolean;
  stats: RegistrationStats;
};

const statConfig = [
  {
    key: "total",
    title: "Total Registrations",
    description: "Events you've signed up for",
    icon: CalendarDays,
    iconBg: "bg-sky-50 text-sky-600 ring-sky-100",
    accent: "group-hover:border-sky-200",
  },
  {
    key: "confirmed",
    title: "Confirmed",
    description: "Approved & ready to attend",
    icon: CheckCircle2,
    iconBg: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    accent: "group-hover:border-emerald-200",
  },
  {
    key: "pending",
    title: "Pending Review",
    description: "Awaiting organizer approval",
    icon: Clock,
    iconBg: "bg-amber-50 text-amber-600 ring-amber-100",
    accent: "group-hover:border-amber-200",
  },
  {
    key: "completed",
    title: "Completed",
    description: "Events you've contributed to",
    icon: Award,
    iconBg: "bg-violet-50 text-violet-600 ring-violet-100",
    accent: "group-hover:border-violet-200",
  },
] as const;

function formatDate(date: string) {
  if (!date) return "Date unavailable";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "Date unavailable";

  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatRelativeTime(date: string) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";

  const diffDays = Math.floor(
    (Date.now() - parsed.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays <= 0) return "Applied today";
  if (diffDays === 1) return "Applied yesterday";
  if (diffDays < 30) return `Applied ${diffDays}d ago`;
  return `Applied ${formatDate(date)}`;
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

function getStatusBadge(status: RegistrationStatus) {
  switch (status) {
    case "CONFIRMED":
      return {
        label: "Confirmed",
        classes: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20",
        dot: "bg-emerald-500",
      };
    case "PENDING":
      return {
        label: "Pending",
        classes: "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20",
        dot: "bg-amber-500",
      };
    case "COMPLETED":
      return {
        label: "Completed",
        classes: "bg-sky-50 text-sky-700 ring-1 ring-sky-600/20",
        dot: "bg-sky-500",
      };
    case "CANCELLED":
      return {
        label: "Cancelled",
        classes: "bg-gray-100 text-gray-600 ring-1 ring-gray-500/20",
        dot: "bg-gray-400",
      };
    case "REJECTED":
      return {
        label: "Rejected",
        classes: "bg-rose-50 text-rose-700 ring-1 ring-rose-600/20",
        dot: "bg-rose-500",
      };
    default:
      return {
        label: status,
        classes: "bg-gray-100 text-gray-600 ring-1 ring-gray-500/20",
        dot: "bg-gray-400",
      };
  }
}

export default function VolunteerDashboardPage() {
  const [stats, setStats] = useState<RegistrationStats>({
    total: 0,
    confirmed: 0,
    pending: 0,
    completed: 0,
  });

  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchDashboardData = useCallback(async (isManualRefresh = false) => {
    try {
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError("");

      const [statsData, registrationsData] = await Promise.all([
        apiRequest<StatsResponse>("/api/registrations/stats"),
        apiRequest<RegistrationsResponse>(
          "/api/registrations/my-registrations"
        ),
      ]);

      if (!statsData?.stats || !registrationsData?.registrations) {
        throw new Error("Invalid dashboard response. Please try again.");
      }

      setStats(statsData.stats);
      setRegistrations(registrationsData.registrations);

      if (isManualRefresh) {
        toast.success("Dashboard updated");
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to load dashboard data. Please try again.";
      setError(message);
      if (isManualRefresh) {
        toast.error(message);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const recentActivities = useMemo(() => {
    return [...registrations]
      .sort(
        (a, b) =>
          new Date(b.registeredAt).getTime() -
          new Date(a.registeredAt).getTime()
      )
      .slice(0, 4);
  }, [registrations]);

  const nextUpcomingEvent = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    return registrations
      .filter((reg) => {
        if (
          reg.status !== "CONFIRMED" ||
          !reg.event?.date
        ) {
          return false;
        }

        const eventDate = new Date(reg.event.date);

        return (
          !Number.isNaN(eventDate.getTime()) &&
          eventDate.getTime() >= now.getTime()
        );
      })
      .sort(
        (a, b) =>
          new Date(a.event!.date).getTime() -
          new Date(b.event!.date).getTime()
      )[0];
  }, [registrations]);

  const completionRate = useMemo(() => {
    if (stats.total === 0) return 0;

    return Math.round((stats.completed / stats.total) * 100);
  }, [stats.completed, stats.total]);

  const monthlyParticipationData = useMemo(() => {
    const now = new Date();

    const months = Array.from({ length: 6 }, (_, index) => {
      const date = new Date(
        now.getFullYear(),
        now.getMonth() - 5 + index,
        1
      );

      return {
        key: `${date.getFullYear()}-${String(
          date.getMonth() + 1
        ).padStart(2, "0")}`,
        month: date.toLocaleDateString("en-US", {
          month: "short",
        }),
        Completed: 0,
      };
    });

    registrations.forEach((registration) => {
      if (
        registration.status !== "COMPLETED" ||
        !registration.event?.date
      ) {
        return;
      }

      const eventDate = new Date(registration.event.date);

      if (Number.isNaN(eventDate.getTime())) return;

      const key = `${eventDate.getFullYear()}-${String(
        eventDate.getMonth() + 1
      ).padStart(2, "0")}`;

      const month = months.find((item) => item.key === key);

      if (month) {
        month.Completed += 1;
      }
    });

    return months;
  }, [registrations]);

  const participationStatusChartData = useMemo(() => {
    const statuses: RegistrationStatus[] = [
      "COMPLETED",
      "CONFIRMED",
      "PENDING",
      "CANCELLED",
      "REJECTED",
    ];

    return statuses.map((status) => ({
      name: status.charAt(0) + status.slice(1).toLowerCase(),
      value: registrations.filter(
        (registration) => registration.status === status
      ).length,
    }));
  }, [registrations]);

  const participationStatusColors = [
    "#0EA5E9",
    "#10B981",
    "#F59E0B",
    "#9CA3AF",
    "#F43F5E",
  ];

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="grid gap-6 rounded-3xl bg-gray-200/80 p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-6 w-36 rounded-full bg-gray-300" />
            <div className="h-9 w-3/4 rounded-lg bg-gray-300" />
            <div className="h-16 w-full rounded-lg bg-gray-300/70" />
            <div className="flex gap-3 pt-2">
              <div className="h-11 w-36 rounded-xl bg-gray-300" />
              <div className="h-11 w-36 rounded-xl bg-gray-300/70" />
            </div>
          </div>
          <div className="h-44 rounded-2xl bg-gray-300/70 lg:col-span-5" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-36 rounded-2xl border border-gray-100 bg-white p-5"
            >
              <div className="h-4 w-28 rounded bg-gray-200" />
              <div className="mt-4 h-8 w-16 rounded bg-gray-200" />
              <div className="mt-4 h-3 w-32 rounded bg-gray-100" />
            </div>
          ))}
        </div>

        <div className="h-80 rounded-2xl bg-gray-100" />
      </div>
    );
  }

  if (error && registrations.length === 0) {
    return (
      <div className="flex min-h-[55vh] flex-col items-center justify-center rounded-3xl border border-gray-200/80 bg-white p-8 text-center shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-100">
          <AlertCircle size={28} />
        </div>

        <h2 className="mt-5 text-xl font-bold text-gray-900">
          Couldn&apos;t load your dashboard
        </h2>

        <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">{error}</p>

        <button
          type="button"
          onClick={() => fetchDashboardData()}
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
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-950">
            Volunteer Overview
          </h1>
          <p className="text-sm text-gray-500">
            Track your upcoming commitments, applications, and community impact.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchDashboardData(true)}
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

      {/* Hero + Next Upcoming Event */}
      <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-800 to-emerald-700 p-6 text-white shadow-xl shadow-emerald-950/10 sm:p-8">
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-100 backdrop-blur-xs">
              <Sparkles size={14} className="text-lime-300" />
              Community Changemaker
            </div>

            <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              Your actions create lasting impact.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-100/90 sm:text-base">
              Discover new local initiatives, stay on top of your confirmed
              shifts, and keep building a stronger community.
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

              <Link
                href="/dashboard/volunteer/registrations"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                My Registrations
              </Link>
            </div>
          </div>

          {/* Next Up Spotlight Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-lime-300">
                  <CalendarClock size={15} />
                  Next Confirmed Event
                </span>
                {nextUpcomingEvent?.event?.date && (
                  <span className="rounded-full bg-lime-300/20 px-2.5 py-0.5 text-xs font-semibold text-lime-200">
                    {getCountdownLabel(nextUpcomingEvent.event.date)}
                  </span>
                )}
              </div>

              {nextUpcomingEvent?.event ? (
                <div className="mt-4">
                  <h3 className="line-clamp-1 text-lg font-bold text-white">
                    {nextUpcomingEvent.event.title}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-xs text-emerald-100/85">
                    <p className="flex items-center gap-2">
                      <CalendarDays size={14} className="shrink-0 text-lime-300" />
                      {formatDate(nextUpcomingEvent.event.date)}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin size={14} className="shrink-0 text-lime-300" />
                      <span className="line-clamp-1">
                        {nextUpcomingEvent.event.location}
                      </span>
                    </p>
                  </div>

                  <Link
                    href={`/events/${nextUpcomingEvent.event._id}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-lime-300 transition hover:text-white"
                  >
                    View Event Details
                    <ArrowRight size={14} />
                  </Link>
                </div>
              ) : (
                <div className="mt-4">
                  <p className="text-sm font-semibold text-white">
                    No upcoming confirmed shifts
                  </p>
                  <p className="mt-1 text-xs leading-5 text-emerald-100/80">
                    Browse open volunteer opportunities and lock in your next
                    community event.
                  </p>
                  <Link
                    href="/events"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-lime-300 transition hover:text-white"
                  >
                    Find an Event
                    <ArrowRight size={14} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border-[36px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-lime-400/10 blur-3xl" />
      </section>

      {/* Statistics Grid */}
      <section>
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Participation Metrics
            </h2>
            <p className="text-sm text-gray-500">
              A snapshot of your registrations and attendance record.
            </p>
          </div>

          {stats.total > 0 && (
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <span>Completion Rate</span>
              <div className="h-2 w-24 overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                  style={{ width: `${completionRate}%` }}
                />
              </div>
              <span className="font-bold text-gray-900">{completionRate}%</span>
            </div>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statConfig.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.key}
                className={`group rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${stat.accent}`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      {stat.title}
                    </p>
                    <p className="mt-2.5 text-3xl font-extrabold tracking-tight text-gray-950">
                      {stats[stat.key]}
                    </p>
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

      {/* Volunteer Analytics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            Participation Analytics
          </h2>
          <p className="text-sm text-gray-500">
            Track your completed participation and registration status.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          {/* Monthly Participation Bar Chart */}
          <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs sm:p-6">
            <h3 className="font-bold text-gray-900">
              Monthly Participation
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Completed events over the last six months.
            </p>

            {registrations.filter(
              (registration) =>
                registration.status === "COMPLETED" &&
                registration.event?.date
            ).length === 0 ? (
              <div className="flex h-72 items-center justify-center text-sm text-gray-400">
                No completed participation data yet.
              </div>
            ) : (
              <div className="mt-5 h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={monthlyParticipationData}
                    margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis dataKey="month" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Legend />
                    <Bar
                      dataKey="Completed"
                      fill="#10B981"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Participation Status Donut Chart */}
          <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs sm:p-6">
            <h3 className="font-bold text-gray-900">
              Participation Status Distribution
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Breakdown of your volunteer registration statuses.
            </p>

            {registrations.length === 0 ? (
              <div className="flex h-72 items-center justify-center text-sm text-gray-400">
                No registration data available yet.
              </div>
            ) : (
              <div className="mt-5 h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={participationStatusChartData.filter(
                        (item) => item.value > 0
                      )}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="45%"
                      innerRadius={65}
                      outerRadius={100}
                      paddingAngle={3}
                      label={({ name, percent }) =>
                        `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                      }
                    >
                      {participationStatusChartData
                        .filter((item) => item.value > 0)
                        .map((entry) => (
                          <Cell
                            key={entry.name}
                            fill={
                              participationStatusColors[
                              ["Completed", "Confirmed", "Pending", "Cancelled", "Rejected"].indexOf(
                                entry.name
                              )
                              ]
                            }
                          />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Recent Activities */}
      <section className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-2xs">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Recent Registrations
            </h2>
            <p className="mt-0.5 text-sm text-gray-500">
              Your latest volunteer applications and status updates.
            </p>
          </div>

          <Link
            href="/dashboard/volunteer/registrations"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100"
          >
            View All ({registrations.length})
            <ArrowRight size={14} />
          </Link>
        </div>

        {recentActivities.length === 0 ? (
          <div className="flex flex-col items-center px-5 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
              <CalendarDays size={28} />
            </div>

            <h3 className="mt-4 text-base font-bold text-gray-900">
              No registrations yet
            </h3>

            <p className="mt-1.5 max-w-sm text-sm leading-6 text-gray-500">
              You haven&apos;t signed up for any events yet. Explore upcoming
              community initiatives and get started.
            </p>

            <Link
              href="/events"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Explore Events
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {recentActivities.map((registration) => {
              const badge = getStatusBadge(registration.status);

              return (
                <div
                  key={registration._id}
                  className="group flex flex-col justify-between gap-4 p-5 transition hover:bg-gray-50/80 sm:flex-row sm:items-center sm:px-6"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100 transition group-hover:bg-emerald-600 group-hover:text-white">
                      <CalendarDays size={20} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate font-bold text-gray-900">
                          {registration.event?.title ??
                            "Event information unavailable"}
                        </h3>
                        {registration.registeredAt && (
                          <span className="text-xs text-gray-400">
                            • {formatRelativeTime(registration.registeredAt)}
                          </span>
                        )}
                      </div>

                      <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-gray-500 sm:text-sm">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays size={14} className="text-gray-400" />
                          {registration.event?.date
                            ? formatDate(registration.event.date)
                            : "Date unavailable"}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={14} className="text-gray-400" />
                          {registration.event?.location ??
                            "Location unavailable"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${badge.classes}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${badge.dot}`}
                      />
                      {badge.label}
                    </span>

                    {registration.event?._id && (
                      <Link
                        href={`/events/${registration.event._id}`}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold text-gray-600 transition hover:bg-emerald-50 hover:text-emerald-700"
                      >
                        Details
                        <ArrowRight size={14} />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900">Quick Actions</h2>
          <p className="text-sm text-gray-500">
            Jump straight into discovering or managing your volunteer work.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/events"
            className="group flex items-center gap-4 rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md sm:p-6"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100 transition-transform duration-200 group-hover:scale-105">
              <Search size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-gray-900 group-hover:text-emerald-700">
                Discover New Events
              </h3>
              <p className="mt-1 text-sm leading-5 text-gray-500">
                Browse upcoming causes and filter by skills or location.
              </p>
            </div>

            <ArrowRight
              size={20}
              className="shrink-0 text-gray-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-emerald-600"
            />
          </Link>

          <Link
            href="/dashboard/volunteer/registrations"
            className="group flex items-center gap-4 rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md sm:p-6"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 ring-1 ring-sky-100 transition-transform duration-200 group-hover:scale-105">
              <Users size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-gray-900 group-hover:text-sky-700">
                Manage Registrations
              </h3>
              <p className="mt-1 text-sm leading-5 text-gray-500">
                Review approval statuses, dates, or cancel upcoming shifts.
              </p>
            </div>

            <ArrowRight
              size={20}
              className="shrink-0 text-gray-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-sky-600"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
