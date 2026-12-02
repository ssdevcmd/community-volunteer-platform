"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  Search,
  Users,
  Loader2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import { apiRequest } from "@/lib/api";

type RegistrationStatus =
  | "PENDING"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED";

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
    description: "Events you've joined",
    icon: CalendarDays,
    color: "bg-blue-50 text-blue-600",
  },
  {
    key: "confirmed",
    title: "Confirmed",
    description: "Approved registrations",
    icon: CheckCircle2,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    key: "pending",
    title: "Pending",
    description: "Waiting for approval",
    icon: Clock,
    color: "bg-amber-50 text-amber-600",
  },
  {
    key: "completed",
    title: "Completed",
    description: "Events you've attended",
    icon: Users,
    color: "bg-purple-50 text-purple-600",
  },
] as const;

function formatDate(date: string) {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getStatusStyle(status: RegistrationStatus) {
  switch (status) {
    case "CONFIRMED":
      return "bg-emerald-50 text-emerald-700";

    case "PENDING":
      return "bg-amber-50 text-amber-700";

    case "COMPLETED":
      return "bg-blue-50 text-blue-700";

    case "CANCELLED":
      return "bg-gray-100 text-gray-600";

    default:
      return "bg-gray-100 text-gray-600";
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
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [statsData, registrationsData] = await Promise.all([
        apiRequest<StatsResponse>("/api/registrations/stats"),
        apiRequest<RegistrationsResponse>(
          "/api/registrations/my-registrations"
        ),
      ]);

      setStats(statsData.stats);
      setRegistrations(registrationsData.registrations);
    } catch (err) {
      console.error("Failed to load volunteer dashboard:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load dashboard data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const recentActivities = [...registrations]
    .sort(
      (a, b) =>
        new Date(b.registeredAt).getTime() -
        new Date(a.registeredAt).getTime()
    )
    .slice(0, 3);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <Loader2 className="h-9 w-9 animate-spin text-emerald-600" />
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
          Something went wrong
        </h2>

        <p className="mt-2 max-w-md text-sm text-gray-500">
          {error}
        </p>

        <button
          onClick={fetchDashboardData}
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
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 p-6 text-white shadow-sm sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <p className="text-sm font-semibold text-emerald-100">
            Volunteer Dashboard
          </p>

          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            Your Actions Make a Difference!
          </h2>

          <p className="mt-3 text-sm leading-6 text-emerald-50 sm:text-base">
            Thank you for being part of our community. Keep exploring
            opportunities and making a positive impact through volunteering.
          </p>

          <Link
            href="/events"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
          >
            Find Opportunities
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-28 right-24 h-64 w-64 rounded-full border-[35px] border-white/10" />
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            Your Overview
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Track your volunteering progress and participation.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statConfig.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.key}
                className="rounded-xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {stat.title}
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-gray-900">
                      {stats[stat.key]}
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

      {/* Recent Activities */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Recent Activities
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Your latest event registrations and their status.
            </p>
          </div>

          <Link
            href="/dashboard/volunteer/registrations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 transition hover:text-emerald-700"
          >
            View All
            <ArrowRight size={16} />
          </Link>
        </div>

        {recentActivities.length === 0 ? (
          <div className="flex flex-col items-center px-5 py-12 text-center">
            <div className="rounded-full bg-emerald-50 p-4 text-emerald-600">
              <CalendarDays size={28} />
            </div>

            <h3 className="mt-4 font-semibold text-gray-900">
              No activities yet
            </h3>

            <p className="mt-2 max-w-sm text-sm text-gray-500">
              You haven't registered for any events yet. Explore available
              opportunities and start making a difference.
            </p>

            <Link
              href="/events"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Explore Events
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {recentActivities.map((registration) => (
              <div
                key={registration._id}
                className="flex flex-col justify-between gap-4 p-5 transition hover:bg-gray-50/70 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <h3 className="font-semibold text-gray-900">
                    {registration.event?.title ?? "Event information unavailable"}
                  </h3>

                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays size={15} />
                      {registration.event?.date
                        ? formatDate(registration.event.date)
                        : "Date unavailable"}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <MapPin size={15} />
                      {registration.event?.location ?? "Location unavailable"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                      registration.status
                    )}`}
                  >
                    {registration.status}
                  </span>

                  {registration.event?._id && (
                    <Link
                      href={`/events/${registration.event._id}`}
                      className="text-sm font-semibold text-emerald-600 transition hover:text-emerald-700"
                    >
                      Details
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            Quick Actions
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Continue your volunteering journey.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-6 transition hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Search size={22} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              Discover More Events
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Explore community events that match your interests and skills.
            </p>

            <Link
              href="/events"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 transition hover:text-emerald-700"
            >
              Browse Events
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 transition hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <CheckCircle2 size={22} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              Track Your Progress
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Review your registrations and stay updated on your upcoming activities.
            </p>

            <Link
              href="/dashboard/volunteer/registrations"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 transition hover:text-emerald-700"
            >
              My Registrations
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
