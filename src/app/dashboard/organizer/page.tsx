"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type React from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  Plus,
  Users,
  XCircle,
  RefreshCw,
  Sparkles,
  Inbox,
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
import type { Event } from "@/types/event";

type Registration = {
  _id: string;
  volunteerId: string;
  eventId: string;
  status:
  | "PENDING"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "REJECTED";
  registeredAt: string;
  event?: {
    _id: string;
    title: string;
    date: string;
    location: string;
  } | null;
};

type EventsResponse = {
  success: boolean;
  events: Event[];
};

type RegistrationsResponse = {
  success: boolean;
  registrations: Registration[];
};

type ApplicationsResponse = {
  success: boolean;
  applications: {
    _id: string;
    status: string;
  }[];
};

function getEventId(registration: Registration) {
  return String(registration.event?._id ?? registration.eventId);
}

function formatDate(date: string) {
  if (!date) return "Date not available";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "Date not available";

  return new Intl.DateTimeFormat("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

function formatRelativeTime(date: string) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";

  const diffDays = Math.floor(
    (Date.now() - parsed.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 30) return `${diffDays}d ago`;
  return formatDate(date);
}

function getEventStatusBadge(status: string) {
  switch (status) {
    case "PUBLISHED":
      return {
        label: "Published",
        classes: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20",
        dot: "bg-emerald-500",
      };
    case "CLOSED":
      return {
        label: "Closed",
        classes: "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20",
        dot: "bg-amber-500",
      };
    case "DRAFT":
      return {
        label: "Draft",
        classes: "bg-gray-100 text-gray-600 ring-1 ring-gray-500/20",
        dot: "bg-gray-400",
      };
    default:
      return {
        label: status,
        classes: "bg-gray-100 text-gray-600 ring-1 ring-gray-500/20",
        dot: "bg-gray-400",
      };
  }
}

function getRegistrationStatusBadge(status: Registration["status"]) {
  switch (status) {
    case "PENDING":
      return {
        label: "Pending",
        classes: "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20",
        dot: "bg-amber-500",
      };
    case "CONFIRMED":
      return {
        label: "Confirmed",
        classes: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20",
        dot: "bg-emerald-500",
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

export default function OrganizerDashboardPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [applications, setApplications] = useState<
    ApplicationsResponse["applications"]
  >([]);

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

      const results = await Promise.allSettled([
        apiRequest<EventsResponse>("/api/events/my-events"),
        apiRequest<RegistrationsResponse>("/api/organizer/volunteers"),
        apiRequest<ApplicationsResponse>(
          "/api/organizer/volunteer-applications"
        ),
      ]);

      const [eventsResult, registrationsResult, applicationsResult] =
        results;

      const failedRequests: string[] = [];

      if (
        eventsResult.status === "fulfilled" &&
        eventsResult.value?.success &&
        Array.isArray(eventsResult.value.events)
      ) {
        setEvents(eventsResult.value.events);
      } else {
        failedRequests.push("events");
      }

      if (
        registrationsResult.status === "fulfilled" &&
        registrationsResult.value?.success &&
        Array.isArray(registrationsResult.value.registrations)
      ) {
        setRegistrations(registrationsResult.value.registrations);
      } else {
        failedRequests.push("registrations");
      }

      if (
        applicationsResult.status === "fulfilled" &&
        applicationsResult.value?.success &&
        Array.isArray(applicationsResult.value.applications)
      ) {
        setApplications(applicationsResult.value.applications);
      } else {
        failedRequests.push("applications");
      }

      if (failedRequests.length > 0) {
        setError(`Failed to load: ${failedRequests.join(", ")}`);
      } else {
        setError("");
      }

      if (isManualRefresh) {
        toast.success("Organizer dashboard updated");
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to load dashboard data.";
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

  const totalEvents = events.length;

  const activeEvents = useMemo(
    () => events.filter((event) => event.status === "PUBLISHED").length,
    [events]
  );

  const validRegistrations = useMemo(
    () =>
      registrations.filter(
        (registration) =>
          registration.status !== "CANCELLED" &&
          registration.status !== "REJECTED"
      ),
    [registrations]
  );

  const totalRegistrations = validRegistrations.length;

  const pendingRequests = useMemo(
    () =>
      registrations.filter(
        (registration) => registration.status === "PENDING"
      ).length,
    [registrations]
  );

  const pendingApplications = useMemo(
    () =>
      applications.filter(
        (application) => application.status === "PENDING"
      ).length,
    [applications]
  );

  const totalPendingItems = pendingRequests + pendingApplications;

  const recentEvents = useMemo(
    () =>
      [...events]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        )
        .slice(0, 3),
    [events]
  );

  const getEventVolunteerCount = useCallback(
    (eventId: string) =>
      validRegistrations.filter(
        (registration) => getEventId(registration) === eventId
      ).length,
    [validRegistrations]
  );

  const recentRegistrations = useMemo(
    () =>
      [...registrations]
        .sort(
          (a, b) =>
            new Date(b.registeredAt).getTime() -
            new Date(a.registeredAt).getTime()
        )
        .slice(0, 5),
    [registrations]
  );

  const eventRegistrationChartData = useMemo(() => {
    return events
      .map((event) => {
        const eventRegistrations = registrations.filter(
          (registration) => getEventId(registration) === event._id
        );

        return {
          name:
            event.title.length > 18
              ? `${event.title.slice(0, 18)}...`
              : event.title,
          Pending: eventRegistrations.filter(
            (registration) => registration.status === "PENDING"
          ).length,
          Confirmed: eventRegistrations.filter(
            (registration) => registration.status === "CONFIRMED"
          ).length,
        };
      })
      .sort(
        (a, b) =>
          b.Pending + b.Confirmed - (a.Pending + a.Confirmed)
      )
      .slice(0, 8);
  }, [events, registrations]);

  const registrationStatusChartData = useMemo(() => {
    const statuses: Registration["status"][] = [
      "PENDING",
      "CONFIRMED",
      "COMPLETED",
      "REJECTED",
      "CANCELLED",
    ];

    return statuses.map((status) => ({
      name: status.charAt(0) + status.slice(1).toLowerCase(),
      value: registrations.filter(
        (registration) => registration.status === status
      ).length,
    }));
  }, [registrations]);

  const registrationStatusColors = [
    "#F59E0B",
    "#10B981",
    "#0EA5E9",
    "#F43F5E",
    "#9CA3AF",
  ];

  const stats = useMemo(
    () => [
      {
        title: "Total Events",
        value: totalEvents,
        description: "Events you've created",
        icon: CalendarDays,
        iconBg: "bg-sky-50 text-sky-600 ring-sky-100",
        accent: "hover:border-sky-200",
      },
      {
        title: "Published Events",
        value: activeEvents,
        description: "Live community events",
        icon: CheckCircle2,
        iconBg: "bg-emerald-50 text-emerald-600 ring-emerald-100",
        accent: "hover:border-emerald-200",
      },
      {
        title: "Registrations",
        value: totalRegistrations,
        description: "Valid volunteer sign-ups",
        icon: Users,
        iconBg: "bg-violet-50 text-violet-600 ring-violet-100",
        accent: "hover:border-violet-200",
      },
      {
        title: "Pending Requests",
        value: pendingRequests,
        description: "Registrations to review",
        icon: Clock,
        iconBg: "bg-amber-50 text-amber-600 ring-amber-100",
        accent: "hover:border-amber-200",
      },
      {
        title: "Pending Applications",
        value: pendingApplications,
        description: "Volunteer applications",
        icon: Inbox,
        iconBg: "bg-indigo-50 text-indigo-600 ring-indigo-100",
        accent: "hover:border-indigo-200",
      },
    ],
    [
      totalEvents,
      activeEvents,
      totalRegistrations,
      pendingRequests,
      pendingApplications,
    ]
  );

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="grid gap-6 rounded-3xl bg-gray-200/80 p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-6 w-36 rounded-full bg-gray-300" />
            <div className="h-9 w-3/4 rounded-lg bg-gray-300" />
            <div className="h-14 w-full rounded-lg bg-gray-300/70" />
            <div className="h-11 w-44 rounded-xl bg-gray-300" />
          </div>
          <div className="h-44 rounded-2xl bg-gray-300/70 lg:col-span-5" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-36 rounded-2xl border border-gray-100 bg-white p-5"
            >
              <div className="h-4 w-24 rounded bg-gray-200" />
              <div className="mt-4 h-8 w-16 rounded bg-gray-200" />
              <div className="mt-4 h-3 w-32 rounded bg-gray-100" />
            </div>
          ))}
        </div>

        <div className="h-64 rounded-2xl bg-gray-100" />
        <div className="h-72 rounded-2xl bg-gray-100" />
      </div>
    );
  }

  if (error && events.length === 0 && registrations.length === 0 && applications.length === 0) {
    return (
      <div className="flex min-h-[55vh] flex-col items-center justify-center rounded-3xl border border-gray-200/80 bg-white p-8 text-center shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-100">
          <XCircle size={28} />
        </div>

        <h2 className="mt-5 text-xl font-bold text-gray-900">
          Unable to load organizer dashboard
        </h2>

        <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
          {error}
        </p>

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
      {/* Top Header Bar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-950">
            Organizer Overview
          </h1>
          <p className="text-sm text-gray-500">
            Manage community events, volunteer capacity, and incoming requests.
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

      {/* Hero + Action Queue Spotlight */}
      <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-800 to-emerald-700 p-6 text-white shadow-xl shadow-emerald-950/10 sm:p-8">
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-100 backdrop-blur-xs">
              <Sparkles size={14} className="text-lime-300" />
              Organizer Workspace
            </div>

            <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              Create events. Inspire people. Make an impact.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-100/90 sm:text-base">
              Launch local initiatives, coordinate volunteers, and track
              participation across your community events in one place.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/dashboard/organizer/create-event"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-lime-50"
              >
                <Plus size={18} />
                Create New Event
              </Link>

              <Link
                href="/dashboard/organizer/my-events"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                Manage Events
              </Link>
            </div>
          </div>

          {/* Pending Review Spotlight */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-lime-300">
                  <Clock size={15} />
                  Review Queue
                </span>
                <span className="rounded-full bg-lime-300/20 px-2.5 py-0.5 text-xs font-semibold text-lime-200">
                  {totalPendingItems} pending
                </span>
              </div>

              {totalPendingItems > 0 ? (
                <div className="mt-4">
                  <h3 className="text-lg font-bold text-white">
                    {totalPendingItems} item{totalPendingItems === 1 ? "" : "s"}{" "}
                    awaiting review
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-emerald-100/85">
                    {pendingRequests} event registration
                    {pendingRequests === 1 ? "" : "s"} and{" "}
                    {pendingApplications} volunteer application
                    {pendingApplications === 1 ? "" : "s"} need a decision.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                      href="/dashboard/organizer/volunteers"
                      className="inline-flex items-center gap-1 text-xs font-bold text-lime-300 transition hover:text-white"
                    >
                      Registrations
                      <ArrowRight size={14} />
                    </Link>

                    <Link
                      href="/dashboard/organizer/volunteer-applications"
                      className="inline-flex items-center gap-1 text-xs font-bold text-lime-300 transition hover:text-white"
                    >
                      Applications
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="mt-4">
                  <h3 className="text-lg font-bold text-white">
                    You&apos;re all caught up
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-emerald-100/85">
                    No pending registrations or volunteer applications right now.
                  </p>
                  <Link
                    href="/dashboard/organizer/create-event"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-lime-300 transition hover:text-white"
                  >
                    Plan Another Event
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

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            Organizer Metrics
          </h2>
          <p className="text-sm text-gray-500">
            Key figures across your events, registrations, and applications.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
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

                <p className="mt-4 text-xs text-gray-500">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Organizer Analytics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            Event Analytics
          </h2>
          <p className="text-sm text-gray-500">
            Understand registration activity and volunteer status across your events.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          {/* Event Registration Bar Chart */}
          <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs sm:p-6">
            <h3 className="font-bold text-gray-900">
              Event Registration Overview
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Pending and confirmed registrations per event.
            </p>

            {eventRegistrationChartData.length === 0 ? (
              <div className="flex h-72 items-center justify-center text-sm text-gray-400">
                No event data available yet.
              </div>
            ) : (
              <div className="mt-5 h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={eventRegistrationChartData}
                    margin={{ top: 10, right: 10, left: -20, bottom: 45 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="name"
                      angle={-25}
                      textAnchor="end"
                      interval={0}
                      tick={{ fontSize: 11 }}
                    />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Legend verticalAlign="top" height={36} />
                    <Bar
                      dataKey="Pending"
                      fill="#F59E0B"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="Confirmed"
                      fill="#10B981"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Registration Status Donut Chart */}
          <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs sm:p-6">
            <h3 className="font-bold text-gray-900">
              Registration Status Distribution
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Breakdown of all volunteer registration statuses.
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
                      data={registrationStatusChartData.filter(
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
                      {registrationStatusChartData
                        .filter((item) => item.value > 0)
                        .map((entry) => (
                          <Cell
                            key={entry.name}
                            fill={
                              registrationStatusColors[
                              ["Pending", "Confirmed", "Completed", "Rejected", "Cancelled"].indexOf(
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

      {/* Quick Actions */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-950">
            Quick Actions
          </h2>
          <p className="text-sm text-gray-500">
            Jump straight into creating events or managing your roster.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <QuickAction
            title="Create Event"
            description="Create and publish a new community event."
            href="/dashboard/organizer/create-event"
            icon={<Plus size={21} />}
          />

          <QuickAction
            title="Manage Events"
            description="Edit, publish, and manage your events."
            href="/dashboard/organizer/my-events"
            icon={<CalendarDays size={21} />}
          />

          <QuickAction
            title="Manage Volunteers"
            description="Review registrations and manage volunteers."
            href="/dashboard/organizer/volunteers"
            icon={<Users size={21} />}
          />
        </div>
      </section>

      {/* Recent Events */}
      <section className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-2xs">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-gray-950">
              Recent Events
            </h2>
            <p className="mt-0.5 text-sm text-gray-500">
              Track volunteer capacity across your latest events.
            </p>
          </div>

          <Link
            href="/dashboard/organizer/my-events"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100"
          >
            View All ({events.length})
            <ArrowRight size={14} />
          </Link>
        </div>

        {recentEvents.length === 0 ? (
          <div className="flex flex-col items-center px-5 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
              <CalendarDays size={28} />
            </div>

            <h3 className="mt-4 text-base font-bold text-gray-900">
              No events created yet
            </h3>

            <p className="mt-1.5 max-w-sm text-sm leading-6 text-gray-500">
              Start by creating your first community event and inviting local
              volunteers.
            </p>

            <Link
              href="/dashboard/organizer/create-event"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <Plus size={16} />
              Create Your First Event
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {recentEvents.map((event) => {
              const volunteerCount = getEventVolunteerCount(event._id);
              const capacity = event.maxVolunteers || 0;
              const statusBadge = getEventStatusBadge(event.status);

              const progress =
                capacity > 0
                  ? Math.min((volunteerCount / capacity) * 100, 100)
                  : 0;

              const remaining =
                capacity > 0
                  ? Math.max(capacity - volunteerCount, 0)
                  : null;

              return (
                <div
                  key={event._id}
                  className="p-5 transition hover:bg-gray-50/80 sm:px-6"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="truncate font-bold text-gray-900">
                          {event.title}
                        </h3>

                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusBadge.classes}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${statusBadge.dot}`}
                          />
                          {statusBadge.label}
                        </span>

                        {event.category && (
                          <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                            {event.category}
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-gray-500 sm:text-sm">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays size={14} className="text-gray-400" />
                          {formatDate(event.date)}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={14} className="text-gray-400" />
                          {event.location}
                        </span>
                      </div>
                    </div>

                    {/* Volunteer Capacity */}
                    <div className="w-full lg:max-w-64">
                      <div className="mb-1.5 flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                          Capacity
                        </span>

                        <span className="text-sm font-bold text-gray-900">
                          {volunteerCount}/{capacity || "N/A"}
                        </span>
                      </div>

                      <div
                        className="h-2 overflow-hidden rounded-full bg-gray-100"
                        role="progressbar"
                        aria-label={`Volunteer capacity for ${event.title}`}
                        aria-valuenow={Math.round(progress)}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <p className="mt-1.5 text-xs text-gray-500">
                        {capacity > 0
                          ? remaining === 0
                            ? "All volunteer spots filled"
                            : `${remaining} spot${remaining === 1 ? "" : "s"} remaining`
                          : "No capacity limit specified"}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <Link
                        href={`/events/${event._id}`}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-bold text-gray-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 lg:w-auto"
                      >
                        View Details
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Recent Registrations */}
      <section className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-2xs">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-gray-950">
              Recent Registrations
            </h2>
            <p className="mt-0.5 text-sm text-gray-500">
              Latest volunteer sign-ups across your events.
            </p>
          </div>

          <Link
            href="/dashboard/organizer/volunteers"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100"
          >
            View All ({registrations.length})
            <ArrowRight size={14} />
          </Link>
        </div>

        {recentRegistrations.length === 0 ? (
          <div className="flex flex-col items-center px-5 py-14 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
              <Users size={28} />
            </div>

            <h3 className="mt-4 text-base font-bold text-gray-900">
              No registrations yet
            </h3>

            <p className="mt-1.5 max-w-sm text-sm leading-6 text-gray-500">
              Volunteer registrations will appear here as people sign up for your
              events.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {recentRegistrations.map((registration) => {
              const statusBadge = getRegistrationStatusBadge(
                registration.status
              );

              return (
                <div
                  key={registration._id}
                  className="group flex flex-col justify-between gap-4 p-5 transition hover:bg-gray-50/80 sm:flex-row sm:items-center sm:px-6"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100 transition group-hover:bg-emerald-600 group-hover:text-white">
                      <Users size={20} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate font-bold text-gray-900">
                          {registration.event?.title ??
                            "Event details unavailable"}
                        </h3>
                        {registration.registeredAt && (
                          <span className="text-xs text-gray-400">
                            • {formatRelativeTime(registration.registeredAt)}
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                        Volunteer ID: {registration.volunteerId}
                      </p>

                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-gray-400">
                        <CalendarDays size={13} />
                        Registered {formatDate(registration.registeredAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${statusBadge.classes}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${statusBadge.dot}`}
                      />
                      {statusBadge.label}
                    </span>

                    <Link
                      href="/dashboard/organizer/volunteers"
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold text-gray-600 transition hover:bg-emerald-50 hover:text-emerald-700"
                    >
                      Review
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

type QuickActionProps = {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
};

function QuickAction({
  title,
  description,
  href,
  icon,
}: QuickActionProps) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md sm:p-6"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100 transition-colors duration-200 group-hover:bg-emerald-600 group-hover:text-white">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-bold text-gray-900 transition-colors group-hover:text-emerald-700">
          {title}
        </h3>

        <p className="mt-1 text-sm leading-5 text-gray-500">
          {description}
        </p>
      </div>

      <ArrowRight
        size={18}
        className="shrink-0 text-gray-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-emerald-600"
      />
    </Link>
  );
}
