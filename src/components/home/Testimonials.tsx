
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Volunteer Name",
    role: "Community Volunteer",
    initials: "VN",
    quote:
      "This platform makes it easier to discover meaningful volunteer opportunities and become part of positive community change.",
  },
  {
    name: "Organizer Name",
    role: "Event Organizer",
    initials: "ON",
    quote:
      "Organizing community events and connecting with volunteers becomes much easier with a dedicated platform.",
  },
  {
    name: "Volunteer Name",
    role: "Community Volunteer",
    initials: "VN",
    quote:
      "I love having a place where I can explore different causes, find events, and contribute my time and skills.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-emerald-50/50 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm">
            <Quote size={16} />
            Community Voices
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            What Our <span className="text-emerald-600">Community Says</span>
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Hear from the people who make community engagement meaningful.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              key={`${testimonial.role}-${index}`}
              className="flex flex-col rounded-2xl border border-emerald-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={17}
                    fill="currentColor"
                    strokeWidth={1.5}
                  />
                ))}
              </div>

              <Quote
                size={32}
                className="mt-6 text-emerald-200"
                fill="currentColor"
              />

              <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
                {testimonial.quote}
              </p>

              <div className="mt-7 flex items-center gap-3 border-t border-gray-100 pt-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
                  {testimonial.initials}
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    {testimonial.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-gray-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
