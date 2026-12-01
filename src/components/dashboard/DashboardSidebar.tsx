"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { authClient } from "@/lib/auth-client";

import {
  LayoutDashboard,
  User,
  CalendarDays,
  PlusCircle,
  Users,
  ClipboardList,
  LogOut,
  HeartHandshake,
  X,
  CalendarCheck,
  UserCheck,
  LoaderCircle,
} from "lucide-react";

type Role = "USER" | "VOLUNTEER" | "ORGANIZER";

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

type DashboardSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

const navigation: Record<Role, NavItem[]> = {
  USER: [
    {
      label: "Dashboard",
      href: "/dashboard/user",
      icon: LayoutDashboard,
    },
    {
      label: "Browse Events",
      href: "/events",
      icon: CalendarDays,
    },
    {
      label: "Become a Volunteer",
      href: "/dashboard/user/become-volunteer",
      icon: HeartHandshake,
    },
    {
      label: "My Profile",
      href: "/dashboard/user/profile",
      icon: User,
    },
  ],

  VOLUNTEER: [
    {
      label: "Dashboard",
      href: "/dashboard/volunteer",
      icon: LayoutDashboard,
    },
    {
      label: "Browse Events",
      href: "/events",
      icon: CalendarDays,
    },
    {
      label: "My Registrations",
      href: "/dashboard/volunteer/registrations",
      icon: ClipboardList,
    },
    {
      label: "My Profile",
      href: "/dashboard/volunteer/profile",
      icon: User,
    },
  ],

  ORGANIZER: [
    {
      label: "Dashboard",
      href: "/dashboard/organizer",
      icon: LayoutDashboard,
    },
    {
      label: "Create Event",
      href: "/dashboard/organizer/create-event",
      icon: PlusCircle,
    },
    {
      label: "Manage Events",
      href: "/dashboard/organizer/my-events",
      icon: CalendarDays,
    },
    {
      label: "Volunteer Applications",
      href: "/dashboard/organizer/volunteer-applications",
      icon: UserCheck,
    },
    {
      label: "Volunteers",
      href: "/dashboard/organizer/volunteers",
      icon: Users,
    },
    {
      label: "My Profile",
      href: "/dashboard/organizer/profile",
      icon: User,
    },
  ],
};

export default function DashboardSidebar({
  isOpen,
  onClose,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [isSigningOut, setIsSigningOut] = useState(false);

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  const userRole = user?.role?.toUpperCase();

  const role: Role =
    userRole === "VOLUNTEER" || userRole === "ORGANIZER"
      ? userRole
      : "USER";

  const navItems = navigation[role];

  const initials =
    user?.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "U";

  const handleLogout = async () => {
    try {
      setIsSigningOut(true);
      await authClient.signOut();
      onClose();
      router.replace("/");
      router.refresh();
    } finally {
      setIsSigningOut(false);
    }
  };

  const isActive = (href: string) => {
    if (href === "/dashboard/user" ||
        href === "/dashboard/volunteer" ||
        href === "/dashboard/organizer") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const sidebarContent = (
    <aside className="flex h-full w-72 flex-col border-r border-gray-200/80 bg-white">
      {/* Brand */}
      <div className="border-b border-gray-100 px-6 py-6">
        <Link
          href="/"
          onClick={onClose}
          className="group flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-700 to-emerald-500 text-white shadow-md shadow-emerald-200 transition group-hover:scale-105">
            <HeartHandshake size={24} />
          </div>

          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-gray-950">
              CommunityHub
            </h2>

            <p className="mt-0.5 text-[11px] font-medium tracking-wide text-gray-500">
              VOLUNTEER PLATFORM
            </p>
          </div>
        </Link>
      </div>

      {/* User Information */}
      <div className="border-b border-gray-100 p-5">
        {isPending ? (
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 animate-pulse rounded-xl bg-gray-100" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-28 animate-pulse rounded bg-gray-100" />
              <div className="h-2.5 w-36 animate-pulse rounded bg-gray-100" />
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50/80 to-white p-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-500 text-sm font-bold text-white shadow-sm">
                {initials}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-bold text-gray-900">
                  {user?.name ?? "Community Member"}
                </h3>

                <p className="mt-0.5 truncate text-xs text-gray-500">
                  {user?.email ?? ""}
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                Account Role
              </span>

              <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold tracking-wide text-emerald-700">
                {role}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-6">
        <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-gray-400">
          Workspace
        </p>

        <div className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`group relative flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "bg-gradient-to-r from-emerald-700 to-emerald-600 text-white shadow-md shadow-emerald-200"
                    : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-800"
                }`}
              >
                <Icon
                  size={19}
                  strokeWidth={active ? 2.4 : 2}
                  className={`shrink-0 transition ${
                    active
                      ? "text-white"
                      : "text-gray-400 group-hover:text-emerald-600"
                  }`}
                />

                <span className="flex-1">{item.label}</span>

                {active && (
                  <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-gray-100 p-4">
        <div className="mb-3 rounded-xl bg-gray-50 px-3 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
              <HeartHandshake size={17} />
            </div>

            <div>
              <p className="text-xs font-bold text-gray-800">
                Make a Difference
              </p>
              <p className="text-[10px] text-gray-500">
                Together, we can help.
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={isSigningOut}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSigningOut ? (
            <LoaderCircle size={19} className="animate-spin" />
          ) : (
            <LogOut size={19} />
          )}

          {isSigningOut ? "Signing out..." : "Sign Out"}
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={onClose}
            className="absolute inset-0 bg-gray-950/40 backdrop-blur-[2px]"
          />

          <div className="relative h-full w-72 animate-in slide-in-from-left duration-200">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation"
              className="absolute right-3 top-4 z-10 rounded-lg border border-gray-200 bg-white p-2 text-gray-500 shadow-sm hover:bg-gray-50"
            >
              <X size={19} />
            </button>

            {sidebarContent}
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="fixed inset-y-0 left-0 z-40 hidden w-72 lg:block">
        {sidebarContent}
      </div>
    </>
  );
}

