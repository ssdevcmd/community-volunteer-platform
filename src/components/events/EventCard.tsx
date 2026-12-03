import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Users,
  ArrowRight,
  HeartHandshake,
} from "lucide-react";
import type { Event } from "@/types/event";

export default function EventCard({ event }: { event: Event }) {
  const date = new Date(event.date);

  const formattedDate = date.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl">
      {/* Event Image Placeholder */}
      <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-green-100">
        <HeartHandshake
          size={64}
          strokeWidth={1.2}
          className="text-emerald-300 transition duration-300 group-hover:scale-110"
        />

        <span className="absolute right-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm">
          {event.category}
        </span>
      </div>

      {/* Event Details */}
      <div className="flex flex-1 flex-col p-5">
        <h2 className="line-clamp-1 text-lg font-bold text-gray-900 transition group-hover:text-emerald-700">
          {event.title}
        </h2>

        <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-gray-500">
          {event.description}
        </p>

        {/* Event Information */}
        <div className="mt-5 space-y-3 text-sm text-gray-600">
          <div className="flex items-center gap-3">
            <CalendarDays
              size={17}
              className="shrink-0 text-emerald-600"
            />
            <span>{formattedDate}</span>
          </div>

          <div className="flex items-center gap-3">
            <MapPin
              size={17}
              className="shrink-0 text-emerald-600"
            />
            <span className="line-clamp-1">{event.location}</span>
          </div>

          <div className="flex items-center gap-3">
            <Users
              size={17}
              className="shrink-0 text-emerald-600"
            />
            <span>Maximum {event.maxVolunteers} volunteers</span>
          </div>
        </div>

        {/* View Details */}
        <div className="mt-auto border-t border-gray-100 pt-5">
          <Link
            href={`/events/${event._id}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            View Details
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
