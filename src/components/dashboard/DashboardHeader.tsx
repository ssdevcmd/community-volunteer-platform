"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  ChevronDown,
  UserRound,
  LogOut,
  User,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

type DashboardHeaderProps = {
  onMenuClick?: () => void;
};

const pageInfo: Record<string, { title: string; subtitle: string }> = {
  "/dashboard/user": {
    title: "Dashboard",
    subtitle: "Explore events and manage your community activities.",
  },
  "/dashboard/volunteer": {
    title: "Volunteer Dashboard",
    subtitle: "Track your registrations and volunteering activities.",
  },
  "/dashboard/organizer": {
    title: "Organizer Dashboard",
    subtitle: "Manage your events and make a community impact.",
  },
};

const profileRoutes: Record<string, string> = {
  USER: "/dashboard/user/profile",
  VOLUNTEER: "/dashboard/volunteer/profile",
  ORGANIZER: "/dashboard/organizer/profile",
};

export default function DashboardHeader({
  onMenuClick,
}: DashboardHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();

  const { data: session } = authClient.useSession();

  const [profileOpen, setProfileOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const user = session?.user;
  const role = user?.role?.toUpperCase() ?? "USER";

  const currentPage =
    pageInfo[pathname] ??
    (pathname.includes("/create-event")
      ? {
          title: "Create Event",
          subtitle: "Create and publish a new community event.",
        }
      : pathname.includes("/volunteer-applications")
        ? {
            title: "Volunteer Applications",
            subtitle: "Review and manage volunteer applications.",
          }
        : pathname.includes("/registrations")
          ? {
              title: "My Registrations",
              subtitle: "Keep track of your volunteering activities.",
            }
          : pathname.includes("/profile")
            ? {
                title: "My Profile",
                subtitle: "Manage your personal information.",
              }
            : pathname.includes("/my-events") ||
                pathname.includes("/dashboard/organizer/events")
              ? {
                  title: "Manage Events",
                  subtitle: "View and manage your community events.",
                }
              : {
                  title: "Dashboard",
                  subtitle: "Welcome back! Here's your community overview.",
                });

  const profileHref = profileRoutes[role] ?? profileRoutes.USER;

  const handleLogout = async () => {
    try {
      setIsSigningOut(true);
      await authClient.signOut();
      router.replace("/");
      router.refresh();
    } finally {
      setIsSigningOut(false);
      setProfileOpen(false);
    }
  };

  const initials =
    user?.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "U";

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200/80 bg-white/95 shadow-sm shadow-gray-100/50 backdrop-blur-xl">
      <div className="flex h-[76px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left section */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          {onMenuClick && (
            <button
              type="button"
              onClick={onMenuClick}
              aria-label="Open sidebar"
              className="rounded-xl border border-gray-200 p-2.5 text-gray-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 lg:hidden"
            >
              <Menu size={21} />
            </button>
          )}

          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold tracking-tight text-gray-950 sm:text-xl">
              {currentPage.title}
            </h1>

            <p className="mt-0.5 hidden text-sm text-gray-500 sm:block">
              {currentPage.subtitle}
            </p>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Profile dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-label="Open profile menu"
              aria-expanded={profileOpen}
              aria-haspopup="menu"
              className={`flex items-center gap-2.5 rounded-xl border p-1.5 pr-2.5 transition ${
                profileOpen
                  ? "border-emerald-200 bg-emerald-50/70"
                  : "border-transparent hover:border-gray-200 hover:bg-gray-50"
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-500 text-sm font-bold text-white shadow-sm shadow-emerald-200">
                {initials}
              </div>

              <div className="hidden min-w-0 text-left sm:block">
                <p className="max-w-32 truncate text-sm font-semibold text-gray-900">
                  {user?.name ?? "Community Member"}
                </p>

                <p className="mt-0.5 text-xs font-medium text-emerald-700">
                  {role}
                </p>
              </div>

              <ChevronDown
                size={16}
                className={`hidden text-gray-400 transition-transform sm:block ${
                  profileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown */}
            {profileOpen && (
              <>
                <button
                  type="button"
                  aria-label="Close profile menu"
                  onClick={() => setProfileOpen(false)}
                  className="fixed inset-0 z-40 cursor-default"
                />

                <div
                  role="menu"
                  className="absolute right-0 z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl shadow-gray-200/60"
                >
                  <div className="border-b border-gray-100 bg-gradient-to-br from-emerald-50 to-white p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 font-bold text-white">
                        {initials}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-gray-900">
                          {user?.name ?? "Community Member"}
                        </p>

                        <p className="truncate text-xs text-gray-500">
                          {user?.email ?? ""}
                        </p>
                      </div>
                    </div>

                    <span className="mt-3 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-emerald-700">
                      {role}
                    </span>
                  </div>

                  <div className="p-2">
                    <Link
                      href={profileHref}
                      role="menuitem"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-emerald-50 hover:text-emerald-700"
                    >
                      <User size={17} />
                      My Profile
                    </Link>

                    <button
                      type="button"
                      role="menuitem"
                      disabled={isSigningOut}
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <LogOut size={17} />
                      {isSigningOut ? "Signing out..." : "Sign Out"}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
