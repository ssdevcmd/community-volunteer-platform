"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Plus,
  Trash2,
  Loader2,
  RefreshCw,
  Users,
  CheckCircle2,
  FileEdit,
} from "lucide-react";
import { apiRequest } from "@/lib/api";
import type { Event, EventsResponse } from "@/types/event";

export default function ManageEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchEvents = async (showLoader = true) => {
    try {
      setError("");

      if (showLoader) {
        setLoading(true);
      }

      const data = await apiRequest<EventsResponse>(
        "/api/events/my-events"
      );

      setEvents(data.events);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load events."
      );
    } finally {
      if (showLoader) {
        setLoading(false);
      }
    }
  };

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      await fetchEvents(false);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const totalEvents = events.length;

  const publishedEvents = events.filter(
    (event) => event.status === "PUBLISHED"
  ).length;

  const totalRegistrations = events.reduce(
    (total, event) => total + (event.registeredCount || 0),
    0
  );

  const draftEvents = events.filter(
    (event) => event.status === "DRAFT"
  ).length;

  const updateStatus = async (
    id: string,
    status: Event["status"]
  ) => {
    try {
      await apiRequest(`/api/events/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      await fetchEvents();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Update failed.");
    }
  };

  const deleteEvent = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this event?")) {
      return;
    }

    try {
      await apiRequest(`/api/events/${id}`, {
        method: "DELETE",
      });

      setEvents((previous) =>
        previous.filter((event) => event._id !== id)
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed.");
    }
  };

  const statusStyle: Record<Event["status"], string> = {
    PUBLISHED:
      "border-emerald-200 bg-emerald-50 text-emerald-700",
    DRAFT:
      "border-amber-200 bg-amber-50 text-amber-700",
    CLOSED:
      "border-gray-200 bg-gray-100 text-gray-600",
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-600">
              ORGANIZER DASHBOARD
            </p>

            <h1 className="mt-1 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Manage Events
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
              Manage, monitor, and organize the community events created by you.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw
                size={16}
                className={refreshing ? "animate-spin" : ""}
              />
              {refreshing ? "Refreshing..." : "Refresh"}
            </button>

            <Link
              href="/dashboard/organizer/create-event"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 hover:shadow-md"
            >
              <Plus size={18} />
              Create Event
            </Link>
          </div>
        </div>

        {!loading && !error && (
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {/* Total Events */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Events
                </p>
                <h3 className="mt-2 text-2xl font-bold text-gray-900">
                  {totalEvents}
                </h3>
              </div>
              <div className="rounded-xl bg-blue-50 p-3">
                <CalendarDays className="text-blue-600" size={22} />
              </div>
            </div>
          </div>

          {/* Published Events */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Published Events
                </p>
                <h3 className="mt-2 text-2xl font-bold text-gray-900">
                  {publishedEvents}
                </h3>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3">
                <CheckCircle2 className="text-emerald-600" size={22} />
              </div>
            </div>
          </div>

          {/* Total Registrations */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Registrations
                </p>
                <h3 className="mt-2 text-2xl font-bold text-gray-900">
                  {totalRegistrations}
                </h3>
              </div>
              <div className="rounded-xl bg-purple-50 p-3">
                <Users className="text-purple-600" size={22} />
              </div>
            </div>
          </div>

          {/* Draft Events */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Draft Events
                </p>
                <h3 className="mt-2 text-2xl font-bold text-gray-900">
                  {draftEvents}
                </h3>
              </div>
              <div className="rounded-xl bg-amber-50 p-3">
                <FileEdit className="text-amber-600" size={22} />
              </div>
            </div>
          </div>
        </div>
        )}

        {loading ? (
          <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4">
            <div className="rounded-2xl bg-emerald-50 p-4">
              <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
            </div>

            <div className="text-center">
              <p className="font-semibold text-gray-800">
                Loading events
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Please wait while we fetch your events.
              </p>
            </div>
          </div>

        ) : error ? (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-5"
          >
            <p className="text-sm font-semibold text-red-700">
              Unable to load events
            </p>

            <p className="mt-1 text-sm leading-6 text-red-600">
              {error}
            </p>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="mt-3 text-sm font-semibold text-red-700 underline underline-offset-4 hover:text-red-800 disabled:opacity-50"
            >
              {refreshing ? "Retrying..." : "Try again"}
            </button>
          </div>
        ) : events.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50">
              <CalendarDays size={30} className="text-emerald-600" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-gray-900">
              No events yet
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
              You haven't created any community events yet. Start making a difference by organizing your first event.
            </p>

            <Link
              href="/dashboard/organizer/create-event"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <Plus size={17} />
              Create Your First Event
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="divide-y divide-gray-100">
              {events.map((event) => (
                <article
                  key={event._id}
                  className="group flex flex-col gap-5 p-5 transition-colors duration-200 hover:bg-gray-50/70 sm:flex-row sm:items-center sm:justify-between sm:p-6"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-lg font-bold tracking-tight text-gray-900 transition-colors group-hover:text-emerald-700">
                        {event.title}
                      </h2>

                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wide ${statusStyle[event.status]}`}
                      >
                        {event.status}
                      </span>
                    </div>

                    <p className="mt-2 max-w-2xl line-clamp-2 text-sm leading-6 text-gray-500">
                      {event.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={16} />
                        {new Date(event.date).toLocaleDateString()}
                      </span>

                      <span className="flex items-center gap-2">
                        <MapPin size={16} />
                        {event.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 pt-4 sm:border-0 sm:pt-0">
                    <select
                      aria-label={`Change status for ${event.title}`}
                      value={event.status}
                      onChange={(e) =>
                        updateStatus(
                          event._id,
                          e.target.value as Event["status"]
                        )
                      }
                      className="min-w-[130px] cursor-pointer rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm font-medium text-gray-700 shadow-sm outline-none transition hover:border-gray-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                    >
                      <option value="DRAFT">Draft</option>
                      <option value="PUBLISHED">Published</option>
                      <option value="CLOSED">Closed</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => deleteEvent(event._id)}
                      aria-label={`Delete ${event.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-100 bg-white text-red-500 shadow-sm transition duration-200 hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus:outline-none focus:ring-4 focus:ring-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
