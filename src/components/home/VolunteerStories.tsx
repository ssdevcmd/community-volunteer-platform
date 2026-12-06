
import Link from "next/link";
import {
  ArrowUpRight,
  Heart,
  Leaf,
  BookOpen,
  HeartHandshake,
} from "lucide-react";

const stories = [
  {
    category: "Environment",
    title: "Making Our Neighborhood Greener",
    description:
      "Volunteers came together to plant trees and create a cleaner, greener environment for their community.",
    impact: "Community tree plantation",
    icon: Leaf,
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    category: "Education",
    title: "Sharing Knowledge, Creating Opportunities",
    description:
      "Dedicated volunteers helped children improve their learning through educational support and mentoring.",
    impact: "Educational support",
    icon: BookOpen,
    color: "bg-blue-100 text-blue-700",
  },
  {
    category: "Community",
    title: "Stronger Communities Through Kindness",
    description:
      "Community members joined hands to support people in need and make a meaningful difference.",
    impact: "Community support",
    icon: HeartHandshake,
    color: "bg-rose-100 text-rose-700",
  },
];

export default function VolunteerStories() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
            <Heart size={16} />
            Stories That Inspire
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Small Acts, <span className="text-emerald-600">Big Impact</span>
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Every volunteer has a story. Discover how people come together
            to create positive change in their communities.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => {
            const Icon = story.icon;

            return (
              <article
                key={story.title}
                className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${story.color}`}>
                    <Icon size={25} />
                  </div>

                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                    {story.category}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-gray-900 transition group-hover:text-emerald-700">
                  {story.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
                  {story.description}
                </p>

                <div className="mt-6 border-t border-gray-100 pt-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    Community focus
                  </p>

                  <p className="mt-1 font-semibold text-emerald-700">
                    {story.impact}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
          >
            Explore Events
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
