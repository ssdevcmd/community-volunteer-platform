"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Users,
  CheckCircle,
} from "lucide-react";
import { apiRequest } from "@/lib/api";

interface ImpactStatsData {
  events: number;
  volunteers: number;
  completedParticipations: number;
}

interface HomeResponse {
  success: boolean;
  stats: ImpactStatsData;
}

const statsConfig = [
  {
    label: "Events Organized",
    key: "events" as const,
    icon: CalendarDays,
  },
  {
    label: "Active Volunteers",
    key: "volunteers" as const,
    icon: Users,
  },
  {
    label: "Completed Participations",
    key: "completedParticipations" as const,
    icon: CheckCircle,
  },
];

export default function ImpactStats() {
  const [stats, setStats] = useState<ImpactStatsData>({
    events: 0,
    volunteers: 0,
    completedParticipations: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchImpactStats = async () => {
      try {
        setError("");

        const response = await apiRequest<HomeResponse>(
          "/api/home/hero",
          {},
          { auth: "none" },
        );

        if (response.success) {
          setStats(response.stats);
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load impact statistics.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchImpactStats();
  }, []);

  return (
    <section className="bg-emerald-800 py-16 text-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-200">
            The difference we can make
          </p>

          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Every contribution matters
          </h2>

          <p className="mt-4 leading-7 text-emerald-100">
            A stronger community begins when people come together to help.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {statsConfig.map((stat) => {
            const Icon = stat.icon;
            const value = stats[stat.key];

            return (
              <div key={stat.key} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-emerald-100">
                  <Icon size={27} />
                </div>

                <p className="mt-5 text-3xl font-black sm:text-4xl">
                  {loading
                    ? "..."
                    : value.toLocaleString("en-US")}
                </p>

                <p className="mt-2 text-sm text-emerald-100">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        {error && (
          <p className="mt-8 text-center text-sm text-red-200">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}
