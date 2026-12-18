// "use client";

// import { useCallback, useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import {
//   ArrowRight,
//   CalendarDays,
//   MapPin,
//   Users,
//   Heart,
//   CalendarCheck,
//   LoaderCircle,
//   AlertCircle,
//   RefreshCw,
//   Leaf,
//   BookOpen,
//   Stethoscope,
//   HandHeart,
//   CalendarClock,
// } from "lucide-react";

// import { apiRequest } from "@/lib/api";
// import type { Event } from "@/types/event";

// type EventsResponse = {
//   success: boolean;
//   events: Event[];
// };

// const categoryIcons: Record<string, typeof Leaf> = {
//   Environment: Leaf,
//   Healthcare: Stethoscope,
//   Education: BookOpen,
//   "Social Welfare": HandHeart,
// };

// const categoryEmojis: Record<string, string> = {
//   Environment: "🌱",
//   Healthcare: "🩺",
//   Education: "📚",
//   "Social Welfare": "❤️",
// };

// function formatDate(date: string) {
//   if (!date) return "Date unavailable";

//   const parsedDate = new Date(date);

//   if (Number.isNaN(parsedDate.getTime())) {
//     return "Date unavailable";
//   }

//   return new Intl.DateTimeFormat("en-BD", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   }).format(parsedDate);
// }

// function getCategoryIcon(category: string) {
//   return categoryIcons[category] ?? Heart;
// }

// function getCategoryEmoji(category: string) {
//   return categoryEmojis[category] ?? "🤝";
// }

// export default function UserDashboardPage() {
//   const [events, setEvents] = useState<Event[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const fetchEvents = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await apiRequest<EventsResponse>(
//         "/api/events",
//         {},
//         { auth: "optional" }
//       );

//       setEvents(response.events ?? []);
//     } catch (err) {
//       console.error("Failed to load user dashboard:", err);

//       setError(
//         err instanceof Error
//           ? err.message
//           : "Unable to load events. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     void fetchEvents();
//   }, [fetchEvents]);

//   // Only show published events with future dates.
//   const upcomingEvents = useMemo(() => {
//     const now = new Date();

//     return events
//       .filter((event) => {
//         const eventDate = new Date(event.date);

//         return (
//           event.status === "PUBLISHED" &&
//           !Number.isNaN(eventDate.getTime()) &&
//           eventDate >= now
//         );
//       })
//       .sort(
//         (a, b) =>
//           new Date(a.date).getTime() - new Date(b.date).getTime()
//       );
//   }, [events]);

//   // Build categories dynamically from published upcoming events.
//   const categories = useMemo(() => {
//     const categoryCounts = new Map<string, number>();

//     upcomingEvents.forEach((event) => {
//       const category = event.category?.trim();

//       if (category) {
//         categoryCounts.set(
//           category,
//           (categoryCounts.get(category) ?? 0) + 1
//         );
//       }
//     });

//     return Array.from(categoryCounts.entries())
//       .map(([name, count]) => ({ name, count }))
//       .sort((a, b) => b.count - a.count);
//   }, [upcomingEvents]);

//   const currentMonthEvents = useMemo(() => {
//     const now = new Date();

//     return upcomingEvents.filter((event) => {
//       const date = new Date(event.date);

//       return (
//         date.getMonth() === now.getMonth() &&
//         date.getFullYear() === now.getFullYear()
//       );
//     }).length;
//   }, [upcomingEvents]);

//   const stats = [
//     {
//       title: "Available Events",
//       value: upcomingEvents.length,
//       description: "Upcoming published events",
//       icon: CalendarDays,
//       color: "bg-blue-50 text-blue-600",
//     },
//     {
//       title: "Active Categories",
//       value: categories.length,
//       description: "Categories with upcoming events",
//       icon: Heart,
//       color: "bg-rose-50 text-rose-600",
//     },
//     {
//       title: "This Month",
//       value: currentMonthEvents,
//       description: "Events happening this month",
//       icon: CalendarClock,
//       color: "bg-emerald-50 text-emerald-600",
//     },
//   ];

//   if (loading) {
//     return (
//       <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
//         <LoaderCircle className="h-9 w-9 animate-spin text-emerald-600" />
//         <p className="text-sm font-medium text-gray-500">
//           Loading your dashboard...
//         </p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
//         <div className="rounded-full bg-red-50 p-4 text-red-600">
//           <AlertCircle size={28} />
//         </div>

//         <h2 className="mt-4 text-lg font-bold text-gray-900">
//           Unable to load dashboard
//         </h2>

//         <p className="mt-2 max-w-md text-sm text-gray-500">{error}</p>

//         <button
//           type="button"
//           onClick={fetchEvents}
//           className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
//         >
//           <RefreshCw size={16} />
//           Try Again
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-8">
//       {/* Welcome Section */}
//       <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-600 p-6 text-white shadow-lg shadow-emerald-100 sm:p-8">
//         <div className="relative z-10 max-w-2xl">
//           <p className="mb-2 text-sm font-semibold text-emerald-100">
//             Welcome to CommunityHub 👋
//           </p>

//           <h2 className="text-2xl font-bold sm:text-3xl">
//             Make a Difference in Your Community
//           </h2>

//           <p className="mt-3 text-sm leading-6 text-emerald-50 sm:text-base">
//             Discover meaningful events, connect with people, and be part
//             of something bigger. Every small action creates a positive
//             impact.
//           </p>

//           <Link
//             href="/events"
//             className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"
//           >
//             Explore Events
//             <ArrowRight size={18} />
//           </Link>
//         </div>

//         <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />
//         <div className="pointer-events-none absolute -bottom-24 right-32 h-64 w-64 rounded-full bg-lime-300/10 blur-2xl" />
//       </section>

//       {/* Statistics */}
//       <section>
//         <div className="mb-4">
//           <h2 className="text-lg font-bold text-gray-950">
//             Community Overview
//           </h2>
//           <p className="mt-1 text-sm text-gray-500">
//             Explore the latest volunteering opportunities.
//           </p>
//         </div>

//         <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
//           {stats.map((stat) => {
//             const Icon = stat.icon;

//             return (
//               <div
//                 key={stat.title}
//                 className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
//               >
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-medium text-gray-500">
//                       {stat.title}
//                     </p>

//                     <h3 className="mt-2 text-3xl font-bold text-gray-950">
//                       {stat.value.toLocaleString()}
//                     </h3>
//                   </div>

//                   <div className={`rounded-xl p-3 ${stat.color}`}>
//                     <Icon size={22} />
//                   </div>
//                 </div>

//                 <p className="mt-3 text-xs text-gray-500">
//                   {stat.description}
//                 </p>
//               </div>
//             );
//           })}
//         </div>
//       </section>

//       {/* Categories */}
//       <section>
//         <div className="mb-5 flex items-center justify-between gap-3">
//           <div>
//             <h2 className="text-xl font-bold text-gray-950">
//               Explore Categories
//             </h2>
//             <p className="mt-1 text-sm text-gray-500">
//               Find events based on your interests.
//             </p>
//           </div>

//           <Link
//             href="/events"
//             className="hidden items-center gap-1 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800 sm:flex"
//           >
//             View All <ArrowRight size={16} />
//           </Link>
//         </div>

//         {categories.length === 0 ? (
//           <EmptyState
//             title="No categories available"
//             description="Categories will appear here when upcoming events are published."
//           />
//         ) : (
//           <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
//             {categories.map((category) => {
//               const Icon = getCategoryIcon(category.name);

//               return (
//                 <Link
//                   key={category.name}
//                   href={`/events?category=${encodeURIComponent(category.name)}`}
//                   className="group rounded-2xl border border-gray-200/80 bg-white p-5 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md"
//                 >
//                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
//                     <Icon size={23} />
//                   </div>

//                   <h3 className="mt-4 font-semibold text-gray-900 transition group-hover:text-emerald-700">
//                     {category.name}
//                   </h3>

//                   <p className="mt-1 text-xs text-gray-500">
//                     {category.count}{" "}
//                     {category.count === 1 ? "Event" : "Events"}
//                   </p>
//                 </Link>
//               );
//             })}
//           </div>
//         )}
//       </section>

//       {/* Upcoming Events */}
//       <section>
//         <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
//           <div>
//             <h2 className="text-xl font-bold text-gray-950">
//               Upcoming Events
//             </h2>
//             <p className="mt-1 text-sm text-gray-500">
//               Discover opportunities to get involved.
//             </p>
//           </div>

//           <Link
//             href="/events"
//             className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
//           >
//             Browse All Events
//             <ArrowRight size={16} />
//           </Link>
//         </div>

//         {upcomingEvents.length === 0 ? (
//           <EmptyState
//             title="No upcoming events"
//             description="There are no upcoming published events right now. Please check back soon."
//             action={
//               <Link
//                 href="/events"
//                 className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
//               >
//                 Explore Events
//                 <ArrowRight size={16} />
//               </Link>
//             }
//           />
//         ) : (
//           <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
//             {upcomingEvents.slice(0, 3).map((event) => (
//               <article
//                 key={event._id}
//                 className="group overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
//               >
//                 <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-50 to-teal-100">
//                   <div className="absolute inset-0 opacity-30">
//                     <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border-[18px] border-emerald-300" />
//                     <div className="absolute -bottom-12 -left-6 h-32 w-32 rounded-full border-[18px] border-teal-300" />
//                   </div>

//                   <span className="relative text-6xl transition duration-300 group-hover:scale-110">
//                     {getCategoryEmoji(event.category)}
//                   </span>
//                 </div>

//                 <div className="p-5">
//                   <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
//                     {event.category}
//                   </span>

//                   <h3 className="mt-3 line-clamp-1 text-lg font-bold text-gray-950">
//                     {event.title}
//                   </h3>

//                   <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-gray-500">
//                     {event.description}
//                   </p>

//                   <div className="mt-4 space-y-2.5 text-sm text-gray-500">
//                     <p className="flex items-center gap-2">
//                       <CalendarDays
//                         size={16}
//                         className="shrink-0 text-emerald-600"
//                       />
//                       {formatDate(event.date)}
//                     </p>

//                     <p className="flex items-center gap-2">
//                       <MapPin
//                         size={16}
//                         className="shrink-0 text-emerald-600"
//                       />
//                       <span className="line-clamp-1">{event.location}</span>
//                     </p>

//                     {event.maxVolunteers > 0 && (
//                       <p className="flex items-center gap-2">
//                         <Users
//                           size={16}
//                           className="shrink-0 text-emerald-600"
//                         />
//                         Up to {event.maxVolunteers} volunteers
//                       </p>
//                     )}
//                   </div>

//                   <div className="mt-5 border-t border-gray-100 pt-4">
//                     <Link
//                       href={`/events/${event._id}`}
//                       className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
//                     >
//                       View Details
//                       <ArrowRight size={16} />
//                     </Link>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>
//         )}
//       </section>

//       {/* Call to Action */}
//       <section className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-teal-50 p-6 sm:flex-row sm:items-center sm:p-8">
//         <div>
//           <div className="flex items-center gap-2 text-emerald-700">
//             <Heart size={19} />
//             <span className="text-sm font-semibold">
//               Be Part of the Change
//             </span>
//           </div>

//           <h2 className="mt-2 text-xl font-bold text-gray-950">
//             Ready to Become a Volunteer?
//           </h2>

//           <p className="mt-2 max-w-xl text-sm leading-6 text-gray-600">
//             Join our volunteer community and start making a positive impact
//             through meaningful activities.
//           </p>
//         </div>

//         <Link
//           href="/dashboard/user/become-volunteer"
//           className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
//         >
//           <CalendarCheck size={18} />
//           Become a Volunteer
//         </Link>
//       </section>
//     </div>
//   );
// }

// function EmptyState({
//   title,
//   description,
//   action,
// }: {
//   title: string;
//   description: string;
//   action?: React.ReactNode;
// }) {
//   return (
//     <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">
//       <div className="rounded-full bg-emerald-50 p-4 text-emerald-600">
//         <CalendarDays size={28} />
//       </div>

//       <h3 className="mt-4 font-semibold text-gray-900">{title}</h3>

//       <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
//         {description}
//       </p>

//       {action}
//     </div>
//   );
// }

"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  Heart,
  CalendarCheck,
  AlertCircle,
  RefreshCw,
  Leaf,
  BookOpen,
  Stethoscope,
  HandHeart,
  CalendarClock,
  Sparkles,
  Search,
} from "lucide-react";
import { toast } from "react-toastify";

import { apiRequest } from "@/lib/api";
import type { Event } from "@/types/event";

type EventsResponse = {
  success: boolean;
  events: Event[];
};

const CATEGORY_ICONS: Record<string, typeof Leaf> = {
  Environment: Leaf,
  Healthcare: Stethoscope,
  Education: BookOpen,
  "Social Welfare": HandHeart,
};

const CATEGORY_EMOJIS: Record<string, string> = {
  Environment: "🌱",
  Healthcare: "🩺",
  Education: "📚",
  "Social Welfare": "❤️",
};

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

function getStartOfTodayMs() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
}

function getCountdownLabel(eventDate: string) {
  const target = new Date(eventDate);
  if (Number.isNaN(target.getTime())) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);

  const diffDays = Math.round(
    (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays < 0) return null;
  if (diffDays === 0) return "Happening today";
  if (diffDays === 1) return "Tomorrow";
  return `In ${diffDays} days`;
}

export default function UserDashboardPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchEvents = useCallback(async (isManualRefresh = false) => {
    try {
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError("");

      const response = await apiRequest<EventsResponse>(
        "/api/events/upcoming",
        {},
        { auth: "optional" }
      );

      if (!response?.success || !Array.isArray(response.events)) {
        throw new Error("Invalid events response.");
      }

      setEvents(response.events);

      if (isManualRefresh) {
        toast.success("Dashboard updated");
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to load events. Please try again.";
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
    void fetchEvents();
  }, [fetchEvents]);

  // Published events from today onward, sorted chronologically.
  const upcomingItems = useMemo(() => {
    const startOfToday = getStartOfTodayMs();

    return events
      .filter((event) => event.status === "PUBLISHED" && Boolean(event.date))
      .map((event) => {
        const dateObj = new Date(event.date);
        return {
          event,
          dateObj,
          timestamp: dateObj.getTime(),
        };
      })
      .filter(
        (item) => !Number.isNaN(item.timestamp) && item.timestamp >= startOfToday
      )
      .sort((a, b) => a.timestamp - b.timestamp);
  }, [events]);

  const upcomingEvents = useMemo(
    () => upcomingItems.map((item) => item.event),
    [upcomingItems]
  );

  const nextUpcomingEvent = upcomingEvents[0] ?? null;

  const categories = useMemo(() => {
    const counts = new Map<string, number>();

    for (const { event } of upcomingItems) {
      const category = event.category?.trim();
      if (category) {
        counts.set(category, (counts.get(category) ?? 0) + 1);
      }
    }

    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [upcomingItems]);

  const currentMonthEventsCount = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return upcomingItems.filter(
      ({ dateObj }) =>
        dateObj.getMonth() === currentMonth &&
        dateObj.getFullYear() === currentYear
    ).length;
  }, [upcomingItems]);

  const stats = useMemo(
    () => [
      {
        title: "Available Events",
        value: upcomingItems.length,
        description: "Upcoming published events",
        icon: CalendarDays,
        iconBg: "bg-sky-50 text-sky-600 ring-sky-100",
        accent: "hover:border-sky-200",
      },
      {
        title: "Active Categories",
        value: categories.length,
        description: "Causes with open events",
        icon: Heart,
        iconBg: "bg-rose-50 text-rose-600 ring-rose-100",
        accent: "hover:border-rose-200",
      },
      {
        title: "This Month",
        value: currentMonthEventsCount,
        description: "Happening this month",
        icon: CalendarClock,
        iconBg: "bg-emerald-50 text-emerald-600 ring-emerald-100",
        accent: "hover:border-emerald-200",
      },
    ],
    [upcomingItems.length, categories.length, currentMonthEventsCount]
  );

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        {/* Hero Skeleton */}
        <div className="grid gap-6 rounded-3xl bg-gray-200/80 p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-6 w-36 rounded-full bg-gray-300" />
            <div className="h-9 w-3/4 rounded-lg bg-gray-300" />
            <div className="h-14 w-full rounded-lg bg-gray-300/70" />
            <div className="flex gap-3 pt-2">
              <div className="h-11 w-36 rounded-xl bg-gray-300" />
              <div className="h-11 w-40 rounded-xl bg-gray-300/70" />
            </div>
          </div>
          <div className="h-44 rounded-2xl bg-gray-300/70 lg:col-span-5" />
        </div>

        {/* Stats Skeleton */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-36 rounded-2xl border border-gray-100 bg-white p-5"
            >
              <div className="h-4 w-28 rounded bg-gray-200" />
              <div className="mt-4 h-8 w-16 rounded bg-gray-200" />
              <div className="mt-4 h-3 w-32 rounded bg-gray-100" />
            </div>
          ))}
        </div>

        {/* Categories Skeleton */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-32 rounded-2xl bg-gray-100" />
          ))}
        </div>

        {/* Events Skeleton */}
        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-80 rounded-2xl bg-gray-100" />
          ))}
        </div>
      </div>
    );
  }

  if (error && events.length === 0) {
    return (
      <div className="flex min-h-[55vh] flex-col items-center justify-center rounded-3xl border border-gray-200/80 bg-white p-8 text-center shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-100">
          <AlertCircle size={28} />
        </div>

        <h2 className="mt-5 text-xl font-bold text-gray-900">
          Unable to load dashboard
        </h2>

        <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">{error}</p>

        <button
          type="button"
          onClick={() => void fetchEvents()}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {error && events.length > 0 && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">
              Could not refresh events.
            </p>
            <p className="mt-1">{error}</p>
          </div>
        </div>
      )}
      
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-950">
            Community Overview
          </h1>
          <p className="text-sm text-gray-500">
            Discover upcoming local events and ways to get involved.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void fetchEvents(true)}
          disabled={refreshing}
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-700 shadow-2xs transition hover:border-emerald-200 hover:bg-emerald-50/50 hover:text-emerald-700 disabled:opacity-60"
        >
          <RefreshCw
            size={14}
            className={refreshing ? "animate-spin text-emerald-600" : ""}
          />
          {refreshing ? "Refreshing..." : "Refresh Data"}
        </button>
      </div>

      {/* Hero + Next Event Spotlight */}
      <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-800 to-emerald-700 p-6 text-white shadow-xl shadow-emerald-950/10 sm:p-8">
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-100 backdrop-blur-xs">
              <Sparkles size={14} className="text-lime-300" />
              Welcome to CommunityHub
            </div>

            <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              Make a difference in your community.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-100/90 sm:text-base">
              Discover meaningful events, connect with people who care, and be
              part of something bigger. Every small action creates lasting
              impact.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-lime-50"
              >
                <Search size={17} />
                Explore Events
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/dashboard/user/become-volunteer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                <CalendarCheck size={17} />
                Become a Volunteer
              </Link>
            </div>
          </div>

          {/* Spotlight Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-lime-300">
                  <CalendarClock size={15} />
                  Coming Up Next
                </span>
                {nextUpcomingEvent?.date && (
                  <span className="rounded-full bg-lime-300/20 px-2.5 py-0.5 text-xs font-semibold text-lime-200">
                    {getCountdownLabel(nextUpcomingEvent.date)}
                  </span>
                )}
              </div>

              {nextUpcomingEvent ? (
                <div className="mt-4">
                  <h3 className="line-clamp-1 text-lg font-bold text-white">
                    {nextUpcomingEvent.title}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-xs text-emerald-100/85">
                    <p className="flex items-center gap-2">
                      <CalendarDays
                        size={14}
                        className="shrink-0 text-lime-300"
                      />
                      {formatDate(nextUpcomingEvent.date)}
                    </p>
                    {nextUpcomingEvent.location?.trim() && (
                      <p className="flex items-center gap-2">
                        <MapPin size={14} className="shrink-0 text-lime-300" />
                        <span className="line-clamp-1">
                          {nextUpcomingEvent.location.trim()}
                        </span>
                      </p>
                    )}
                  </div>

                  <Link
                    href={`/events/${nextUpcomingEvent._id}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-lime-300 transition hover:text-white"
                  >
                    View Event Details
                    <ArrowRight size={14} />
                  </Link>
                </div>
              ) : (
                <div className="mt-4">
                  <p className="text-sm font-semibold text-white">
                    No upcoming events scheduled yet
                  </p>
                  <p className="mt-1 text-xs leading-5 text-emerald-100/80">
                    Check back soon for new community initiatives or explore
                    past activities.
                  </p>
                  <Link
                    href="/events"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-lime-300 transition hover:text-white"
                  >
                    Browse Events
                    <ArrowRight size={14} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border-[36px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-lime-400/10 blur-3xl" />
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            Activity Snapshot
          </h2>
          <p className="text-sm text-gray-500">
            Explore the latest volunteering opportunities around you.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className={`group rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${stat.accent}`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      {stat.title}
                    </p>
                    <h3 className="mt-2.5 text-3xl font-extrabold tracking-tight text-gray-950">
                      {stat.value.toLocaleString()}
                    </h3>
                  </div>

                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 transition-transform duration-200 group-hover:scale-105 ${stat.iconBg}`}
                  >
                    <Icon size={21} />
                  </div>
                </div>

                <p className="mt-4 text-xs text-gray-500">{stat.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-gray-950">
              Explore Categories
            </h2>
            <p className="text-sm text-gray-500">
              Find events based on your interests.
            </p>
          </div>

          <Link
            href="/events"
            className="hidden items-center gap-1.5 rounded-lg bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100 sm:inline-flex"
          >
            View All
            <ArrowRight size={14} />
          </Link>
        </div>

        {categories.length === 0 ? (
          <EmptyState
            title="No categories available"
            description="Categories will appear here when upcoming events are published."
          />
        ) : (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = CATEGORY_ICONS[category.name] ?? Heart;

              return (
                <Link
                  key={category.name}
                  href={`/events?category=${encodeURIComponent(category.name)}`}
                  className="group rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 transition-colors duration-200 group-hover:bg-emerald-600 group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-4 font-bold text-gray-900 transition-colors group-hover:text-emerald-700">
                    {category.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {category.count} {category.count === 1 ? "Event" : "Events"}
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Upcoming Events */}
      <section>
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-950">
              Upcoming Events
            </h2>
            <p className="text-sm text-gray-500">
              Discover opportunities to get involved right now.
            </p>
          </div>

          <Link
            href="/events"
            className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100"
          >
            Browse All ({upcomingEvents.length})
            <ArrowRight size={14} />
          </Link>
        </div>

        {upcomingEvents.length === 0 ? (
          <EmptyState
            title="No upcoming events"
            description="There are no upcoming published events right now. Please check back soon."
            action={
              <Link
                href="/events"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                Explore Events
                <ArrowRight size={16} />
              </Link>
            }
          />
        ) : (
          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {upcomingEvents.slice(0, 3).map((event) => {
              const categoryLabel = event.category?.trim() || "General";
              const locationText = event.location?.trim();

              return (
                <article
                  key={event._id}
                  className="group overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
                >
                  <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-50 to-teal-100">
                    <div className="absolute inset-0 opacity-30">
                      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border-[18px] border-emerald-300" />
                      <div className="absolute -bottom-12 -left-6 h-32 w-32 rounded-full border-[18px] border-teal-300" />
                    </div>

                    <span className="relative text-6xl transition duration-300 group-hover:scale-110">
                      {CATEGORY_EMOJIS[categoryLabel] ?? "🤝"}
                    </span>
                  </div>

                  <div className="p-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/20">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {categoryLabel}
                    </span>

                    <h3 className="mt-3 line-clamp-1 text-lg font-bold text-gray-950">
                      {event.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-gray-500">
                      {event.description}
                    </p>

                    <div className="mt-4 space-y-2 text-xs text-gray-500 sm:text-sm">
                      <p className="flex items-center gap-2">
                        <CalendarDays
                          size={15}
                          className="shrink-0 text-gray-400"
                        />
                        {formatDate(event.date)}
                      </p>

                      {locationText && (
                        <p className="flex items-center gap-2">
                          <MapPin
                            size={15}
                            className="shrink-0 text-gray-400"
                          />
                          <span className="line-clamp-1">{locationText}</span>
                        </p>
                      )}

                      {event.maxVolunteers > 0 && (
                        <p className="flex items-center gap-2">
                          <Users
                            size={15}
                            className="shrink-0 text-gray-400"
                          />
                          Up to {event.maxVolunteers} volunteers
                        </p>
                      )}
                    </div>

                    <div className="mt-5 border-t border-gray-100 pt-4">
                      <Link
                        href={`/events/${event._id}`}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                      >
                        View Details
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Call to Action */}
      <section className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-emerald-200/70 bg-gradient-to-r from-emerald-50 to-teal-50 p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <div className="inline-flex items-center gap-2 text-emerald-700">
            <Heart size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">
              Be Part of the Change
            </span>
          </div>

          <h2 className="mt-2 text-xl font-bold text-gray-950">
            Ready to Become a Volunteer?
          </h2>

          <p className="mt-1.5 max-w-xl text-sm leading-6 text-gray-600">
            Join our volunteer community and start making a positive impact
            through meaningful local activities.
          </p>
        </div>

        <Link
          href="/dashboard/user/become-volunteer"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
        >
          <CalendarCheck size={18} />
          Become a Volunteer
        </Link>
      </section>
    </div>
  );
}

function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-14 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
        <CalendarDays size={28} />
      </div>

      <h3 className="mt-4 text-base font-bold text-gray-900">{title}</h3>

      <p className="mt-1.5 max-w-sm text-sm leading-6 text-gray-500">
        {description}
      </p>

      {action}
    </div>
  );
}

