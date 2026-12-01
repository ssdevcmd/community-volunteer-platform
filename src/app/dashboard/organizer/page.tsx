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

  const totalVolunteers = validRegistrations.length;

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
      title: "Active Events",
      value: activeEvents,
      description: "Published community events",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Total Volunteers",
      value: totalVolunteers,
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
  ];

  if (loading) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-3">
        <LoaderCircle
          size={36}
          className="animate-spin text-emerald-600"
        />
        <p className="text-sm font-medium text-gray-500">
          Loading your dashboard...
        </p>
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
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
        <h2 className="mb-4 text-lg font-bold text-gray-950">
          Quick Actions
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <QuickAction
            title="Create Event"
            description="Publish a new community event."
            href="/dashboard/organizer/create-event"
            icon={<Plus size={21} />}
          />

          <QuickAction
            title="Manage Events"
            description="Edit and manage your existing events."
            href="/dashboard/organizer/my-events"
            icon={<CalendarDays size={21} />}
          />

          <QuickAction
            title="Manage Volunteers"
            description="Review registrations and volunteer lists."
            href="/dashboard/organizer/volunteers"
            icon={<Users size={21} />}
          />
        </div>
      </section>

      {/* Recent Events */}
      <section className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-950">
              Your Recent Events
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Monitor your recently created community events.
            </p>
          </div>

          <Link
            href="/dashboard/organizer/my-events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
          >
            Manage All <ArrowRight size={16} />
          </Link>
        </div>

        {recentEvents.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <CalendarDays
              size={36}
              className="mx-auto text-gray-300"
            />

            <h3 className="mt-3 font-semibold text-gray-800">
              No events yet
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Create your first community event to get started.
            </p>

            <Link
              href="/dashboard/organizer/create-event"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <Plus size={16} />
              Create Event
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

              return (
                <div
                  key={event._id}
                  className="flex flex-col justify-between gap-4 p-5 xl:flex-row xl:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-gray-900">
                        {event.title}
                      </h3>

                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusStyle(event.status)}`}
                      >
                        {event.status}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-gray-500">
                      {event.category}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-500">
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

                  <div className="flex flex-wrap items-center justify-between gap-4 xl:justify-end">
                    <div className="min-w-36">
                      <div className="mb-2 flex justify-between text-xs">
                        <span className="text-gray-500">
                          Volunteers
                        </span>

                        <span className="font-semibold text-gray-800">
                          {volunteerCount}/{capacity || "N/A"}
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-emerald-600 transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    <Link
                      href={`/events/${event._id}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      View <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              );
            })}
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

function QuickAction({
  title,
  description,
  href,
  icon,
}: {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group flex items-start gap-4 rounded-2xl border border-gray-200/80 bg-white p-5 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md"
    >
      <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
        {icon}
      </div>

      <div className="min-w-0">
        <h3 className="font-semibold text-gray-900 transition group-hover:text-emerald-700">
          {title}
        </h3>

        <p className="mt-1 text-sm leading-5 text-gray-500">
          {description}
        </p>
      </div>
    </Link>
  );
}
