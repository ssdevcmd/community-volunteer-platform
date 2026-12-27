"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Clock,
  LoaderCircle,
  MapPin,
  RefreshCw,
  Search,
  XCircle,
  Users, CircleDashed, CheckCircle2, CalendarCheck,
} from "lucide-react";
import { toast } from "react-toastify";

import { apiRequest } from "@/lib/api";

type RegistrationStatus =
  | "PENDING"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "REJECTED";

interface Registration {
  _id: string;
  eventId: string;
  status: RegistrationStatus;
  registeredAt: string;
  event: {
    _id: string;
    title: string;
    date: string;
    location: string;
    category: string;
  } | null;
}

interface RegistrationsResponse {
  success: boolean;
  registrations: Registration[];
}

type StatusFilter = "ALL" | RegistrationStatus;

const STATUS_TABS: { key: StatusFilter; label: string }[] = [
  { key: "ALL", label: "All" },
  { key: "CONFIRMED", label: "Confirmed" },
  { key: "PENDING", label: "Pending" },
  { key: "COMPLETED", label: "Completed" },
  { key: "CANCELLED", label: "Cancelled" },
  { key: "REJECTED", label: "Rejected" },
];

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

export default function MyRegistrationsPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [pendingCancel, setPendingCancel] = useState<Registration | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchRegistrations = useCallback(async (isManualRefresh = false) => {
    try {
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError("");

      const data = await apiRequest<RegistrationsResponse>(
        "/api/registrations/my-registrations"
      );

      setRegistrations(
        Array.isArray(data.registrations) ? data.registrations : []
      );

      if (isManualRefresh) {
        toast.success("Registrations updated");
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load registrations.";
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
    void fetchRegistrations();
  }, [fetchRegistrations]);

  const handleConfirmCancel = async () => {
    if (!pendingCancel) return;
    const registrationId = pendingCancel._id;

    try {
      setCancellingId(registrationId);

      await apiRequest(`/api/registrations/${registrationId}/cancel`, {
        method: "PATCH",
      });

      setRegistrations((previous) =>
        previous.map((registration) =>
          registration._id === registrationId
            ? { ...registration, status: "CANCELLED" }
            : registration
        )
      );

      toast.success("Registration cancelled successfully.");
      setPendingCancel(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to cancel registration.";
      toast.error(message);
    } finally {
      setCancellingId(null);
    }
  };

  const counts = useMemo(() => {
    const map: Record<StatusFilter, number> = {
      ALL: registrations.length,
      PENDING: 0,
      CONFIRMED: 0,
      COMPLETED: 0,
      CANCELLED: 0,
      REJECTED: 0,
    };

    for (const reg of registrations) {
      if (reg.status in map) {
        map[reg.status] += 1;
      }
    }

    return map;
  }, [registrations]);

  const filteredRegistrations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return [...registrations]
      .sort(
        (a, b) =>
          new Date(b.registeredAt).getTime() -
          new Date(a.registeredAt).getTime()
      )
      .filter((reg) => {
        if (statusFilter !== "ALL" && reg.status !== statusFilter) {
          return false;
        }

        if (!query) return true;

        const title = reg.event?.title?.toLowerCase() ?? "";
        const location = reg.event?.location?.toLowerCase() ?? "";
        const category = reg.event?.category?.toLowerCase() ?? "";

        return (
          title.includes(query) ||
          location.includes(query) ||
          category.includes(query)
        );
      });
  }, [registrations, statusFilter, searchQuery]);

  const stats = {
    total: registrations.length,
    pending: registrations.filter(
      (item) => item.status === "PENDING"
    ).length,
    confirmed: registrations.filter(
      (item) => item.status === "CONFIRMED"
    ).length,
    completed: registrations.filter(
      (item) => item.status === "COMPLETED"
    ).length,
    cancelled: registrations.filter(
      (item) => item.status === "CANCELLED"
    ).length,
    rejected: registrations.filter(
      (item) => item.status === "REJECTED"
    ).length,
  };

  if (loading) {
    return (
      <section className="space-y-6 animate-pulse">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <div className="h-7 w-48 rounded-lg bg-gray-200" />
            <div className="h-4 w-72 rounded bg-gray-100" />
          </div>
          <div className="h-9 w-28 rounded-xl bg-gray-200" />
        </div>

        <div className="h-12 w-full rounded-2xl bg-gray-100" />

        <div className="grid gap-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-40 rounded-2xl border border-gray-100 bg-white p-6"
            >
              <div className="flex justify-between">
                <div className="h-5 w-56 rounded bg-gray-200" />
                <div className="h-6 w-24 rounded-full bg-gray-200" />
              </div>
              <div className="mt-4 h-4 w-40 rounded bg-gray-100" />
              <div className="mt-2 h-4 w-64 rounded bg-gray-100" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error && registrations.length === 0) {
    return (
      <section className="flex min-h-[55vh] flex-col items-center justify-center rounded-3xl border border-gray-200/80 bg-white p-8 text-center shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-100">
          <AlertCircle size={28} />
        </div>

        <h2 className="mt-5 text-xl font-bold text-gray-900">
          Unable to load registrations
        </h2>

        <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">{error}</p>

        <button
          type="button"
          onClick={() => void fetchRegistrations()}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        {/* Page Header */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 p-6 text-white shadow-lg sm:p-8">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-16 right-1/3 h-40 w-40 rounded-full bg-cyan-300/10 blur-2xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-50">
                <CalendarCheck size={14} />
                Volunteer Workspace
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                My Registrations
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-emerald-50 sm:text-base">
                Track your event registrations, check application statuses,
                and manage your upcoming volunteer activities.
              </p>
            </div>

            <Link
              href="/events"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-emerald-700 shadow-sm transition hover:bg-emerald-50"
            >
              Explore Events
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void fetchRegistrations(true)}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-700 shadow-2xs transition hover:border-emerald-200 hover:bg-emerald-50/50 hover:text-emerald-700 disabled:opacity-60"
          >
            <RefreshCw
              size={14}
              className={refreshing ? "animate-spin text-emerald-600" : ""}
            />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      {registrations.length > 0 && (
        <div className="flex flex-col gap-3 rounded-2xl border border-gray-200/80 bg-white p-3.5 shadow-2xs lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {STATUS_TABS.filter(
              (tab) => tab.key === "ALL" || counts[tab.key] > 0
            ).map((tab) => {
              const active = statusFilter === tab.key;

              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStatusFilter(tab.key)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${active
                    ? "bg-emerald-600 text-white shadow-2xs"
                    : "bg-gray-50 text-gray-600 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                >
                  {tab.label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${active
                      ? "bg-white/20 text-white"
                      : "bg-gray-200/80 text-gray-600"
                      }`}
                  >
                    {counts[tab.key]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by event, location..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-2 pl-10 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-50"
            />
          </div>
        </div>
      )}

      {/* Registration Statistics */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {[
          {
            label: "Total",
            value: stats.total,
            icon: Users,
            color: "bg-emerald-50 text-emerald-600",
          },
          {
            label: "Pending",
            value: stats.pending,
            icon: CircleDashed,
            color: "bg-amber-50 text-amber-600",
          },
          {
            label: "Confirmed",
            value: stats.confirmed,
            icon: CheckCircle2,
            color: "bg-green-50 text-green-600",
          },
          {
            label: "Completed",
            value: stats.completed,
            icon: CalendarCheck,
            color: "bg-blue-50 text-blue-600",
          },
          {
            label: "Cancelled",
            value: stats.cancelled,
            icon: XCircle,
            color: "bg-red-50 text-red-600",
          },
          {
            label: "Rejected",
            value: stats.rejected,
            icon: AlertCircle,
            color: "bg-slate-100 text-slate-600",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-slate-500">
                  {item.label}
                </p>

                <div className={`rounded-xl p-2 ${item.color}`}>
                  <Icon size={18} />
                </div>
              </div>

              <p className="mt-3 text-2xl font-bold text-slate-900">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Empty States & Registration List */}
      {registrations.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
            <CalendarDays size={28} />
          </div>
          <h2 className="mt-4 text-base font-bold text-gray-900">
            No registrations yet
          </h2>
          <p className="mt-1.5 max-w-sm text-sm leading-6 text-gray-500">
            Browse upcoming community events and register as a volunteer to get
            started.
          </p>
          <Link
            href="/events"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            Browse Events
            <ArrowRight size={16} />
          </Link>
        </div>
      ) : filteredRegistrations.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100 text-gray-500">
            <Search size={22} />
          </div>
          <h2 className="mt-4 text-base font-bold text-gray-900">
            No matching registrations
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Try changing your search query or selecting a different status tab.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter("ALL");
              setSearchQuery("");
            }}
            className="mt-4 rounded-xl bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredRegistrations.map((registration) => {
            const badge = getStatusBadge(registration.status);
            const canCancel =
              registration.status === "PENDING" ||
              registration.status === "CONFIRMED";

            return (
              <article
                key={registration._id}
                className="group rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs transition-all duration-200 hover:border-emerald-200 hover:shadow-md sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100 transition group-hover:bg-emerald-600 group-hover:text-white">
                      <CalendarDays size={22} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="truncate text-lg font-bold text-gray-950">
                          {registration.event?.title ?? "Event unavailable"}
                        </h2>

                        {registration.event?.category && (
                          <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                            {registration.event.category}
                          </span>
                        )}
                      </div>

                      {registration.event ? (
                        <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-500 sm:text-sm">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays
                              size={15}
                              className="shrink-0 text-gray-400"
                            />
                            {formatDate(registration.event.date)}
                          </span>

                          <span className="inline-flex items-center gap-1.5">
                            <MapPin
                              size={15}
                              className="shrink-0 text-gray-400"
                            />
                            <span className="line-clamp-1">
                              {registration.event.location}
                            </span>
                          </span>

                          <span className="inline-flex items-center gap-1.5">
                            <Clock
                              size={15}
                              className="shrink-0 text-gray-400"
                            />
                            Registered {formatDate(registration.registeredAt)}
                          </span>
                        </div>
                      ) : (
                        <p className="mt-1.5 text-sm text-gray-400">
                          Details for this event are no longer available.
                        </p>
                      )}
                    </div>
                  </div>

                  <span
                    className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${badge.classes}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
                    {badge.label}
                  </span>
                </div>

                {(canCancel || registration.event?._id) && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                    <div>
                      {canCancel && (
                        <button
                          type="button"
                          onClick={() => setPendingCancel(registration)}
                          disabled={cancellingId === registration._id}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-600 ring-1 ring-rose-100 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <XCircle size={15} />
                          Cancel Registration
                        </button>
                      )}
                    </div>

                    {registration.event?._id && (
                      <Link
                        href={`/events/${registration.event._id}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                      >
                        View Event Details
                        <ArrowRight size={14} />
                      </Link>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {pendingCancel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/40 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cancel-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-100">
              <XCircle size={24} />
            </div>

            <h3
              id="cancel-dialog-title"
              className="mt-4 text-lg font-bold text-gray-950"
            >
              Cancel registration?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Are you sure you want to cancel your spot for{" "}
              <span className="font-semibold text-gray-800">
                {pendingCancel.event?.title ?? "this event"}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setPendingCancel(null)}
                disabled={cancellingId === pendingCancel._id}
                className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
              >
                Keep Spot
              </button>

              <button
                type="button"
                onClick={() => void handleConfirmCancel()}
                disabled={cancellingId === pendingCancel._id}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700 disabled:opacity-60"
              >
                {cancellingId === pendingCancel._id ? (
                  <>
                    <LoaderCircle size={16} className="animate-spin" />
                    Cancelling...
                  </>
                ) : (
                  "Yes, Cancel"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
