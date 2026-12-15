"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  Plus,
  Users,
  XCircle,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import { apiRequest } from "@/lib/api";
import type { Event } from "@/types/event";
import type React from "react";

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

  return new Intl.DateTimeFormat("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

function getStatusStyle(status: string) {
  switch (status) {
    case "PUBLISHED":
      return "bg-emerald-50 text-emerald-700";

    case "CLOSED":
      return "bg-amber-50 text-amber-700";

    case "DRAFT":
      return "bg-gray-100 text-gray-600";

    default:
      return "bg-gray-100 text-gray-600";
  }
}

function getRegistrationStatusStyle(status: Registration["status"]) {
  switch (status) {
    case "PENDING":
      return "bg-amber-50 text-amber-700";

    case "CONFIRMED":
      return "bg-emerald-50 text-emerald-700";

    case "COMPLETED":
      return "bg-blue-50 text-blue-700";

    case "CANCELLED":
      return "bg-gray-100 text-gray-600";

    case "REJECTED":
      return "bg-red-50 text-red-700";

    default:
      return "bg-gray-100 text-gray-600";
  }
}

export default function OrganizerDashboardPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [applications, setApplications] = useState<
    ApplicationsResponse["applications"]
  >([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [eventsData, registrationsData, applicationsData] =
        await Promise.all([
          apiRequest<EventsResponse>("/api/events/my-events"),
          apiRequest<RegistrationsResponse>("/api/organizer/volunteers"),
          apiRequest<ApplicationsResponse>(
            "/api/organizer/volunteer-applications",
          ),
        ]);

      setEvents(eventsData.events ?? []);
      setRegistrations(registrationsData.registrations ?? []);
      setApplications(applicationsData.applications ?? []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load dashboard data.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Statistics
  const totalEvents = events.length;

  const activeEvents = events.filter(
    (event) => event.status === "PUBLISHED",
  ).length;

  const validRegistrations = registrations.filter(
    (registration) =>
      registration.status !== "CANCELLED" &&
      registration.status !== "REJECTED",
  );

  const totalRegistrations = validRegistrations.length;

  const pendingRequests = registrations.filter(
    (registration) => registration.status === "PENDING",
  ).length;

  const pendingApplications = applications.filter(
    (application) => application.status === "PENDING",
  ).length;

  // Recent events
  const recentEvents = [...events]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime(),
    )
    .slice(0, 3);

  // Registration count for each event
  const getEventVolunteerCount = (eventId: string) => {
    return validRegistrations.filter(
      (registration) => getEventId(registration) === eventId,
    ).length;
  };

  // Recent registrations
  const recentRegistrations = [...registrations]
    .sort(
      (a, b) =>
        new Date(b.registeredAt).getTime() -
        new Date(a.registeredAt).getTime(),
    )
    .slice(0, 5);

  // Statistics cards
  const stats = [
    {
      title: "Total Events",
      value: totalEvents,
      description: "Events you've created",
      icon: CalendarDays,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Published Events",
      value: activeEvents,
      description: "Published community events",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Total Registrations",
      value: totalRegistrations,
      description: "Valid event registrations",
      icon: Users,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Pending Requests",
      value: pendingRequests,
      description: "Registrations to review",
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Pending Applications",
      value: pendingApplications,
      description: "Volunteer applications to review",
      icon: Users,
      color: "bg-indigo-50 text-indigo-600",
    },
  ];

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-48 rounded-2xl bg-gray-200" />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-32 rounded-2xl border border-gray-100 bg-white p-5"
            >
              <div className="h-4 w-24 rounded bg-gray-200" />
              <div className="mt-4 h-8 w-16 rounded bg-gray-200" />
              <div className="mt-3 h-3 w-32 rounded bg-gray-100" />
            </div>
          ))}
        </div>

        <div className="h-48 rounded-2xl bg-gray-100" />
        <div className="h-72 rounded-2xl bg-gray-100" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-8 text-center">
        <XCircle className="mx-auto text-red-500" size={36} />

        <h2 className="mt-3 text-lg font-bold text-gray-900">
          Unable to load dashboard
        </h2>

        <p className="mt-2 text-sm text-gray-500">{error}</p>

        <button
          type="button"
          onClick={fetchDashboardData}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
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
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-600 p-6 text-white shadow-lg shadow-emerald-100 sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <p className="text-sm font-semibold text-emerald-100">
            Organizer Dashboard
          </p>

          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            Create Events. Inspire People. Make an Impact.
          </h2>

          <p className="mt-3 text-sm leading-6 text-emerald-50 sm:text-base">
            Manage your community events, connect with volunteers,
            and organize meaningful activities that bring people together.
          </p>

          <Link
            href="/dashboard/organizer/create-event"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-700 transition hover:bg-lime-50"
          >
            <Plus size={18} />
            Create New Event
          </Link>
        </div>

        <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-24 right-24 h-64 w-64 rounded-full bg-lime-300/10 blur-2xl" />
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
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
      </section>

      {/* Quick Actions */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-950">
            Quick Actions
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage your events and volunteer activities.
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
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

        {/* Section Header */}
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-950">
              Recent Events
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Track the performance of your latest events.
            </p>
          </div>

          <Link
            href="/dashboard/organizer/my-events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
          >
            View All Events
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Event List */}
        {recentEvents.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <CalendarDays size={26} />
            </div>

            <h3 className="mt-4 font-semibold text-gray-900">
              No events created yet
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Start by creating your first community event.
            </p>

            <Link
              href="/dashboard/organizer/create-event"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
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
                  className="p-5 transition hover:bg-gray-50/70"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                    {/* Event Information */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-gray-900">
                          {event.title}
                        </h3>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${getStatusStyle(event.status)}`}
                        >
                          {event.status}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-gray-500">
                        {event.category}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1.5">
                          <CalendarDays size={15} />
                          {formatDate(event.date)}
                        </span>

                        <span className="flex items-center gap-1.5">
                          <MapPin size={15} />
                          {event.location}
                        </span>
                      </div>
                    </div>

                    {/* Volunteer Capacity */}
                    <div className="w-full lg:max-w-64">
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-gray-600">
                          Volunteer Capacity
                        </span>

                        <span className="text-sm font-bold text-gray-900">
                          {volunteerCount}/{capacity || "N/A"}
                        </span>
                      </div>

                      <div
                        className="h-2.5 overflow-hidden rounded-full bg-gray-100"
                        role="progressbar"
                        aria-label={`Volunteer capacity for ${event.title}`}
                        aria-valuenow={progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <p className="mt-2 text-xs text-gray-500">
                        {capacity > 0
                          ? remaining === 0
                            ? "All volunteer spots are filled"
                            : `${remaining} spots remaining`
                          : "No capacity limit specified"}
                      </p>
                    </div>

                    {/* View Event */}
                    <div className="shrink-0">
                      <Link
                        href={`/events/${event._id}`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 lg:w-auto"
                      >
                        View Details
                        <ArrowRight size={15} />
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
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-950">
              Recent Registrations
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Keep track of the latest volunteer registrations.
            </p>
          </div>

          <Link
            href="/dashboard/organizer/volunteers"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
          >
            View All Registrations
            <ArrowRight size={16} />
          </Link>
        </div>

        {recentRegistrations.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <Users size={26} />
            </div>

            <h3 className="mt-4 font-semibold text-gray-900">
              No registrations yet
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Volunteer registrations will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {recentRegistrations.map((registration) => (
              <div
                key={registration._id}
                className="flex flex-col justify-between gap-4 p-5 transition hover:bg-gray-50/70 sm:flex-row sm:items-center"
              >
                {/* Registration Information */}
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Users size={20} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-gray-900">
                      {registration.event?.title ??
                        "Event details unavailable"}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Volunteer ID: {registration.volunteerId}
                    </p>

                    <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-400">
                      <CalendarDays size={13} />
                      Registered on {formatDate(registration.registeredAt)}
                    </p>
                  </div>
                </div>

                {/* Status and Action */}
                <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${getRegistrationStatusStyle(registration.status)}`}
                  >
                    {registration.status}
                  </span>

                  <Link
                    href="/dashboard/organizer/volunteers"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
                  >
                    Review
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Organizer Reminder */}
      {pendingRequests > 0 || pendingApplications > 0 ? (
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-amber-100 p-2 text-amber-700">
              <Clock size={21} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                Pending requests need your attention!
              </h3>

              <p className="mt-1 text-sm leading-6 text-gray-600">
                You have {pendingRequests} pending event registrations
                and {pendingApplications} pending volunteer applications.
                Review them to keep your community organized.
              </p>

              <div className="mt-3 flex flex-wrap gap-4">
                <Link
                  href="/dashboard/organizer/volunteers"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-amber-800 hover:text-amber-900"
                >
                  Review Registrations <ArrowRight size={16} />
                </Link>

                <Link
                  href="/dashboard/organizer/volunteer-applications"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-amber-800 hover:text-amber-900"
                >
                  Review Applications <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
          <CheckCircle2 className="shrink-0 text-emerald-600" size={23} />

          <div>
            <h3 className="font-bold text-emerald-900">
              You're all caught up!
            </h3>
            <p className="mt-1 text-sm text-emerald-700">
              There are no pending registrations or applications to review.
            </p>
          </div>
        </section>
      )}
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
      className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-gray-900 transition-colors group-hover:text-emerald-700">
          {title}
        </h3>

        <p className="mt-1 text-sm leading-5 text-gray-500">
          {description}
        </p>
      </div>

      <ArrowRight
        size={18}
        className="shrink-0 text-gray-400 transition-all group-hover:translate-x-1 group-hover:text-emerald-600"
      />
    </Link>
  );
}
