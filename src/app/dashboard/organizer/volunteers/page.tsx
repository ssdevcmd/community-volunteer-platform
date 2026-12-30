"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  MapPin,
  CheckCircle,
  XCircle,
  Users,
  RefreshCw,
  Loader2,
} from "lucide-react";
import { apiRequest } from "@/lib/api";

interface Registration {
  _id: string;
  volunteerId: string;
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED" | "REJECTED";
  registeredAt: string;
  event: {
    _id: string;
    title: string;
    date: string;
    location: string;
  } | null;
}

interface VolunteersResponse {
  success: boolean;
  registrations: Registration[];
}

export default function OrganizerVolunteersPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchVolunteers = async () => {
    try {
      setError("");

      const data = await apiRequest<VolunteersResponse>(
        "/api/organizer/volunteers"
      );

      setRegistrations(data.registrations);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load volunteers."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      await fetchVolunteers();
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const updateStatus = async (
    registrationId: string,
    status: "CONFIRMED" | "REJECTED"
  ) => {
    const action = status === "CONFIRMED" ? "approve" : "reject";

    if (!window.confirm(`Are you sure you want to ${action} this volunteer?`)) {
      return;
    }

    try {
      setUpdatingId(registrationId);
      setError("");

      await apiRequest(`/api/organizer/volunteers/${registrationId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      setRegistrations((previous) =>
        previous.map((registration) =>
          registration._id === registrationId
            ? { ...registration, status }
            : registration
        )
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update volunteer status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const completeParticipation = async (registrationId: string) => {
    if (
      !window.confirm(
        "Are you sure this volunteer has completed the event?"
      )
    ) {
      return;
    }
    try {
      setUpdatingId(registrationId);
      setError("");

      await apiRequest(
        `/api/organizer/volunteers/${registrationId}/complete`,
        {
          method: "PATCH",
        }
      );

      setRegistrations((previous) =>
        previous.map((registration) =>
          registration._id === registrationId
            ? { ...registration, status: "COMPLETED" }
            : registration
        )
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to complete volunteer participation."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const pending = registrations.filter(
    (item) => item.status === "PENDING"
  ).length;

  const confirmed = registrations.filter(
    (item) => item.status === "CONFIRMED"
  ).length;

  const completed = registrations.filter(
    (item) => item.status === "COMPLETED"
  ).length;

  if (loading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
        <div className="rounded-2xl bg-emerald-50 p-4">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
        </div>

        <div className="text-center">
          <p className="font-semibold text-gray-800">
            Loading volunteers
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Please wait while we fetch volunteer registrations.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-emerald-600">
            ORGANIZER DASHBOARD
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Volunteer Management
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
            Review volunteer registrations, manage participation, and keep your
            community events organized.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700 shadow-sm"
        >
          <div className="flex items-start gap-2">
            <XCircle size={18} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Registrations" value={registrations.length} />
        <StatCard title="Pending" value={pending} />
        <StatCard title="Confirmed" value={confirmed} />
        <StatCard title="Completed" value={completed} />
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
        <div className="border-b border-gray-100 bg-gray-50/60 p-5 sm:p-6">
          <h2 className="text-base font-semibold tracking-tight text-gray-900 sm:text-lg">
            Volunteer Registrations
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Review and manage your event registrations.
          </p>
        </div>

        {registrations.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center sm:py-20">
            <div className="mb-4 rounded-2xl bg-emerald-50 p-4">
              <Users size={32} className="text-emerald-600" />
            </div>

            <h3 className="text-base font-semibold text-gray-900">
              No volunteer registrations yet
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              Volunteer registrations for your events will appear here once people start
              joining your community activities.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {registrations.map((registration) => (
              <article
                key={registration._id}
                className="space-y-4 p-5 transition-colors duration-200 hover:bg-gray-50/60 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {registration.event?.title ?? "Event unavailable"}
                    </h3>

                    <p className="mt-1.5 text-xs font-medium text-gray-400">
                      Volunteer ID: {registration.volunteerId}
                    </p>
                  </div>

                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${registration.status === "PENDING"
                      ? "border-amber-200 bg-amber-50 text-amber-700"
                      : registration.status === "CONFIRMED"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : registration.status === "COMPLETED"
                          ? "border-blue-200 bg-blue-50 text-blue-700"
                          : registration.status === "REJECTED"
                            ? "border-red-200 bg-red-50 text-red-700"
                            : "border-gray-200 bg-gray-50 text-gray-600"
                      }`}
                  >
                    {registration.status}
                  </span>
                </div>

                {registration.event && (
                  <div className="space-y-2.5 text-sm leading-6 text-gray-500">
                    <p className="flex items-center gap-2">
                      <CalendarDays size={16}
                        className="shrink-0 text-emerald-600" />
                      {new Date(
                        registration.event.date
                      ).toLocaleDateString("en-BD")}
                    </p>

                    <p className="flex items-center gap-2">
                      <MapPin size={16}
                        className="shrink-0 text-emerald-600" />
                      {registration.event.location}
                    </p>
                  </div>
                )}

                {registration.status === "PENDING" && (
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() =>
                        updateStatus(registration._id, "CONFIRMED")
                      }
                      disabled={updatingId === registration._id}
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <CheckCircle size={16} />
                      Approve
                    </button>

                    <button
                      onClick={() =>
                        updateStatus(registration._id, "REJECTED")
                      }
                      disabled={updatingId === registration._id}
                      className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 shadow-sm transition-all duration-200 hover:border-red-300 hover:bg-red-50 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <XCircle size={16} />
                      Reject
                    </button>
                  </div>
                )}

                {registration.status === "CONFIRMED" &&
                  registration.event &&
                  new Date(registration.event.date) <= new Date() && (
                    <button
                      onClick={() => completeParticipation(registration._id)}
                      disabled={updatingId === registration._id}
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <CheckCircle size={16} />
                      {updatingId === registration._id
                        ? "Updating..."
                        : "Mark as Completed"}
                    </button>
                  )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="group rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="mt-3 text-3xl font-bold tracking-tight text-gray-900">{value}</p>
    </div>
  );
}
