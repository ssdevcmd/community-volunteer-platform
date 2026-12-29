"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock3,
  RefreshCw,
  UserCheck,
  XCircle,
  Loader2,
} from "lucide-react";
import { apiRequest } from "@/lib/api";
import type { VolunteerApplication } from "@/types/volunteer-application";

interface ApplicationsResponse {
  success: boolean;
  applications: VolunteerApplication[];
}

export default function VolunteerApplicationsPage() {
  const [applications, setApplications] = useState<
    VolunteerApplication[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchApplications = useCallback(async () => {
    setError("");

    try {
      const result = await apiRequest<ApplicationsResponse>(
        "/api/organizer/volunteer-applications"
      );

      setApplications(result.applications);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load volunteer applications."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      await fetchApplications();
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  async function updateApplication(
    id: string,
    status: "APPROVED" | "REJECTED"
  ) {
    const action = status === "APPROVED" ? "approve" : "reject";

    if (!window.confirm(`Are you sure you want to ${action} this application?`)) {
      return;
    }

    setUpdatingId(id);
    setError("");
    setMessage("");

    try {
      await apiRequest(
        `/api/organizer/volunteer-applications/${id}`,
        {
          method: "PATCH",
          body: JSON.stringify({ status }),
        }
      );

      setMessage(
        status === "APPROVED"
          ? "Volunteer application approved successfully."
          : "Volunteer application rejected."
      );

      await fetchApplications();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update application."
      );
    } finally {
      setUpdatingId(null);
    }
  }

  const pendingCount = applications.filter(
    (item) => item.status === "PENDING"
  ).length;

  const approvedCount = applications.filter(
    (item) => item.status === "APPROVED"
  ).length;

  const rejectedCount = applications.filter(
    (item) => item.status === "REJECTED"
  ).length;

  if (loading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
        <div className="rounded-2xl bg-emerald-50 p-4">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
        </div>

        <div className="text-center">
          <p className="font-semibold text-gray-800">
            Loading applications
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Please wait while we fetch volunteer applications.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-green-700">
            ORGANIZER DASHBOARD
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Volunteer Applications
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
            Review applications and approve new community volunteers.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
          />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Pending"
          value={pendingCount}
          icon={<Clock3 size={21} />}
          color="text-amber-700 bg-amber-50"
        />
        <StatCard
          title="Approved"
          value={approvedCount}
          icon={<CheckCircle2 size={21} />}
          color="text-green-700 bg-green-50"
        />
        <StatCard
          title="Rejected"
          value={rejectedCount}
          icon={<XCircle size={21} />}
          color="text-red-700 bg-red-50"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700 shadow-sm"
        >
          {error}
        </div>
      )}

      {message && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-700 shadow-sm"
        >
          {message}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-6 py-5">
          <h2 className="font-semibold text-gray-900">
            All Applications
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {applications.length} application(s) found
          </p>
        </div>

        {applications.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center sm:py-20">
            <UserCheck className="mb-4 rounded-2xl bg-emerald-50 p-4 text-emerald-500" size={36} />
            <p className="text-base font-semibold text-gray-900">
              No volunteer applications yet
            </p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              New applications will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {applications.map((application) => (
              <article key={application._id}
                className="border-b border-gray-100 p-5 transition-colors duration-200 last:border-b-0 hover:bg-gray-50/60 sm:p-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {application.name}
                      </h3>

                      <StatusBadge status={application.status} />
                    </div>

                    <div className="mt-3 space-y-1.5 text-sm leading-6 text-gray-500">
                      <p>{application.email}</p>
                      <p>Phone: {application.phone}</p>
                      <p>
                        Applied:{" "}
                        {new Date(application.submittedAt).toLocaleDateString(
                          "en-BD",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }
                        )}
                      </p>
                    </div>

                    <div className="mt-4">
                      <p className="text-sm font-semibold tracking-wide text-gray-800">
                        Motivation
                      </p>
                      <p className="mt-1 whitespace-pre-wrap text-sm leading-7 text-gray-600">
                        {application.motivation}
                      </p>
                    </div>

                    {application.skills.length > 0 && (
                      <div className="mt-4">
                        <p className="mb-3 text-sm font-semibold tracking-wide text-gray-800">
                          Skills
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {application.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-100"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {application.status === "PENDING" && (
                    <div className="flex shrink-0 flex-row gap-2 lg:flex-col">
                      <button
                        onClick={() =>
                          updateApplication(application._id, "APPROVED")
                        }
                        disabled={updatingId === application._id}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <CheckCircle2 size={16} />
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          updateApplication(application._id, "REJECTED")
                        }
                        disabled={updatingId === application._id}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 shadow-sm transition-all duration-200 hover:border-red-300 hover:bg-red-50 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <XCircle size={16} />
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="group rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={`rounded-xl p-3 transition-transform duration-300 group-hover:scale-105 ${color}`}>{icon}</div>
      </div>
      <p className="mt-4 text-3xl font-bold tracking-tight text-gray-900">{value}</p>
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: VolunteerApplication["status"];
}) {
  const styles = {
    PENDING: "border border-amber-200 bg-amber-50 text-amber-700",
    APPROVED: "border border-emerald-200 bg-emerald-50 text-emerald-700",
    REJECTED: "border border-red-200 bg-red-50 text-red-700",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${styles[status]}`}
    >
      {status}
    </span>
  );
}
