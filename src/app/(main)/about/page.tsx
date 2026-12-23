import type { ReactNode } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  Globe2,
  HandHeart,
  HeartHandshake,
  HeartPulse,
  Leaf,
  Target,
  Users,
} from "lucide-react";

type Card = { icon: LucideIcon; title: string; description: string };
type Category = Card & { tone: string };

const values: Card[] = [
  {
    icon: HeartHandshake,
    title: "Community First",
    description:
      "We believe meaningful change starts when people come together to support the needs of their communities.",
  },
  {
    icon: Users,
    title: "Stronger Together",
    description:
      "We connect organizers, volunteers, and community members to turn shared ideas into collective action.",
  },
  {
    icon: Target,
    title: "Purposeful Action",
    description:
      "We help people discover opportunities where their time, energy, and skills can make a real difference.",
  },
];

const categories: Category[] = [
  {
    icon: Leaf,
    title: "Environment",
    description: "Take part in clean-up drives, tree planting, and environmental awareness initiatives.",
    tone: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: BookOpen,
    title: "Education",
    description: "Support learning programs, educational workshops, and opportunities for young people.",
    tone: "bg-sky-100 text-sky-700",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    description: "Help organize health awareness campaigns and community wellness initiatives.",
    tone: "bg-rose-100 text-rose-700",
  },
  {
    icon: HandHeart,
    title: "Community",
    description: "Join local initiatives that support families and strengthen neighborhood connections.",
    tone: "bg-amber-100 text-amber-700",
  },
];

const steps = [
  {
    number: "01",
    title: "Discover opportunities",
    description: "Explore community events and find causes that match your interests.",
  },
  {
    number: "02",
    title: "Get involved",
    description: "Register for an event, volunteer your time, or organize an initiative of your own.",
  },
  {
    number: "03",
    title: "Make a difference",
    description: "Work alongside others and contribute to positive change in your community.",
  },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">{children}</p>;
}

export const metadata = {
  title: "About",
  description:
    "CommunityConnect brings people together through community events and volunteering opportunities.",
};

export default function AboutPage() {
  return (
    <div className="overflow-hidden bg-white text-gray-900">
     
      {/* Hero */}
      <section
        aria-labelledby="about-heading"
        className="relative isolate overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-lime-50"
      >
        {/* Decorative backgrounds */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-96 w-96 rounded-full bg-lime-200/40 blur-3xl"
        />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-20 lg:py-28">
          {/* Left content */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-semibold text-emerald-800 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              About CommunityConnect
            </p>

            <h1
              id="about-heading"
              className="mt-7 max-w-xl text-balance text-4xl font-extrabold leading-[1.12] tracking-tight text-gray-950 sm:text-5xl lg:text-6xl"
            >
              Small actions.
              <span className="mt-2 block text-emerald-600">
                Meaningful change.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              We bring people together through community events and
              volunteering opportunities. Our goal is to make it easier for
              everyone to find a cause they care about and turn good intentions
              into positive action.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/events"
                className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-4 font-semibold text-white shadow-lg shadow-emerald-600/20 transition duration-300 hover:-translate-y-1 hover:bg-emerald-700 hover:shadow-xl ${focusRing}`}
              >
                Explore events
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/register"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-white px-7 py-4 font-semibold text-gray-800 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-emerald-50 ${focusRing}`}
              >
                Join our community
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-gray-600">
              <span className="flex items-center gap-2">
                <Check size={17} className="text-emerald-600" />
                Discover opportunities
              </span>
              <span className="flex items-center gap-2">
                <Check size={17} className="text-emerald-600" />
                Make a difference
              </span>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-5 rounded-[2.5rem] bg-emerald-200/50 blur-2xl"
            />

            <div className="relative rounded-[2rem] border border-white/70 bg-white/70 p-4 shadow-2xl shadow-emerald-900/10 backdrop-blur-sm sm:p-6">
              {/* Main visual card */}
              <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-emerald-950 via-emerald-800 to-emerald-600 p-6 text-white sm:p-8">
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10"
                />
                <div
                  aria-hidden="true"
                  className="absolute -right-4 -top-8 h-40 w-40 rounded-full border border-white/10"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-lime-300/10 blur-2xl"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
                      <Globe2 size={25} aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-50">
                      Together for good
                    </span>
                  </div>

                  <h2 className="mt-8 max-w-sm text-3xl font-bold leading-tight sm:text-4xl">
                    Better communities start with us.
                  </h2>

                  <p className="mt-4 max-w-sm text-sm leading-7 text-emerald-100/85 sm:text-base">
                    Every helping hand brings us one step closer to a stronger,
                    more connected community.
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                      <Users
                        size={25}
                        className="text-lime-300"
                        aria-hidden="true"
                      />
                      <p className="mt-4 font-bold">Volunteers</p>
                      <p className="mt-1 text-xs leading-5 text-emerald-100/80">
                        People ready to help
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                      <CalendarDays
                        size={25}
                        className="text-lime-300"
                        aria-hidden="true"
                      />
                      <p className="mt-4 font-bold">Events</p>
                      <p className="mt-1 text-xs leading-5 text-emerald-100/80">
                        Opportunities to act
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom message */}
              <div className="relative mt-4 flex items-center gap-4 rounded-2xl border border-emerald-100 bg-white p-4 sm:p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <HeartHandshake size={25} aria-hidden="true" />
                </span>

                <div>
                  <h3 className="font-bold text-gray-900">
                    Every contribution matters
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    Small efforts can create lasting impact.
                  </p>
                </div>

                <span className="ml-auto hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime-100 text-emerald-700 sm:flex">
                  <Check size={19} strokeWidth={3} aria-hidden="true" />
                </span>
              </div>
            </div>

            {/* Floating label */}
            <div className="absolute -bottom-5 -left-2 hidden items-center gap-3 rounded-xl border border-emerald-100 bg-white px-4 py-3 shadow-xl sm:flex lg:-left-8">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                <HeartHandshake size={19} aria-hidden="true" />
              </span>
              <span className="text-sm font-bold text-gray-800">
                Purpose in action
              </span>
            </div>
          </div>
        </div>
      </section>
 
      
      {/* Mission */}
      <section
        aria-labelledby="mission-heading"
        className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-emerald-50 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          {/* Mission content */}
          <div className="lg:col-span-5">
            <Eyebrow>Our mission</Eyebrow>

            <h2
              id="mission-heading"
              className="mt-5 text-balance text-3xl font-extrabold leading-tight tracking-tight text-gray-950 sm:text-4xl lg:text-[2.7rem]"
            >
              Making community involvement{" "}
              <span className="text-emerald-600">accessible to everyone.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
              CommunityConnect is designed to bring event organizers,
              volunteers, and community members into one place. We want to
              simplify the process of discovering events, coordinating
              participation, and finding meaningful ways to help.
            </p>

            <Link
              href="/events"
              className={`group mt-8 inline-flex items-center gap-2 font-bold text-emerald-700 transition hover:gap-3 hover:text-emerald-800 ${focusRing}`}
            >
              Find an opportunity to help
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <div className="mt-10 h-1 w-24 rounded-full bg-gradient-to-r from-emerald-500 to-lime-400" />
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className={`group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl ${
                    index === 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-emerald-50 transition duration-300 group-hover:scale-150"
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                        <Icon size={23} aria-hidden="true" />
                      </span>

                      <span className="text-sm font-bold text-emerald-200">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-gray-900">
                      {value.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {value.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>


            {/* Causes */}
      <section
        aria-labelledby="causes-heading"
        className="relative overflow-hidden bg-[#f5faf6] py-20 sm:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-emerald-100/70 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-lime-100/70 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          {/* Section heading */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>What we support</Eyebrow>

              <h2
                id="causes-heading"
                className="mt-5 text-balance text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl lg:text-[2.7rem]"
              >
                Find a cause close to{" "}
                <span className="text-emerald-600">your heart.</span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
                Discover different ways to contribute your time, skills, and
                energy to your community. Every small action can create a
                meaningful impact.
              </p>
            </div>

            <Link
              href="/events"
              className={`group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-emerald-200 bg-white px-5 py-3 font-bold text-emerald-700 shadow-sm transition hover:border-emerald-500 hover:bg-emerald-600 hover:text-white ${focusRing}`}
            >
              Browse all events
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Category cards */}
          <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {categories.map(({ icon: Icon, title, description, tone }, index) => (
              <li key={title} className="h-full">
                <Link
                  href={`/events?category=${encodeURIComponent(title)}`}
                  className={`group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 ${focusRing}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-50 transition duration-500 group-hover:scale-150"
                  />

                  <div className="relative flex items-center justify-between">
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${tone} transition duration-300 group-hover:scale-105`}
                    >
                      <Icon size={27} aria-hidden="true" />
                    </span>

                    <span className="text-sm font-bold tracking-wider text-gray-300">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="relative mt-8 flex flex-1 flex-col">
                    <h3 className="text-xl font-bold text-gray-950 transition group-hover:text-emerald-700">
                      {title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
                      {description}
                    </p>

                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
                      Explore opportunities
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

            {/* How It Works */}
      <section
        aria-labelledby="how-it-works-heading"
        className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-emerald-50 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>How it works</Eyebrow>

            <h2
              id="how-it-works-heading"
              className="mt-5 text-balance text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl lg:text-[2.7rem]"
            >
              Making a difference is{" "}
              <span className="text-emerald-600">easier than you think.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-gray-600 sm:text-lg">
              Getting involved in your community takes just a few simple steps.
              Find an opportunity, take action, and create a positive impact.
            </p>
          </div>

          <div className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Connecting line */}
            <div
              aria-hidden="true"
              className="absolute left-[16.5%] right-[16.5%] top-9 hidden border-t-2 border-dashed border-emerald-200 md:block"
            />

            {steps.map((step) => (
              <article
                key={step.number}
                className="group relative rounded-2xl border border-gray-100 bg-white p-7 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 sm:p-8"
              >
                <div className="relative mx-auto flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl bg-emerald-600 text-xl font-extrabold text-white shadow-lg shadow-emerald-600/20 transition duration-300 group-hover:rotate-3 group-hover:scale-105">
                  {step.number}
                </div>

                <h3 className="mt-7 text-xl font-bold text-gray-950">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {step.description}
                </p>

                <div className="mx-auto mt-7 h-1 w-12 rounded-full bg-gradient-to-r from-emerald-500 to-lime-400 transition-all duration-300 group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

            {/* CTA */}
      <section
        aria-labelledby="cta-heading"
        className="relative overflow-hidden bg-emerald-950 py-20 sm:py-24 lg:py-28"
      >
        {/* Decorative backgrounds */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-lime-400/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-lime-300 shadow-lg shadow-black/10">
            <HeartHandshake size={32} aria-hidden="true" />
          </div>

          <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
            Be part of something meaningful
          </p>

          <h2
            id="cta-heading"
            className="mx-auto mt-5 max-w-3xl text-balance text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Your community needs you.{" "}
            <span className="text-lime-300">Let's make a difference together.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-emerald-100/80 sm:text-lg">
            Whether you have an hour to spare or a skill to share, your
            contribution can help build a stronger and more connected
            community. Start your journey with CommunityConnect today.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className={`group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-lime-300 px-7 py-4 font-bold text-emerald-950 shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:bg-lime-200 sm:w-auto ${focusRing}`}
            >
              Become a Volunteer
              <ArrowRight
                size={19}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/events"
              className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:border-white/40 hover:bg-white/10 sm:w-auto ${focusRing}`}
            >
              Explore Events
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </div>

          <div className="mx-auto mt-12 h-px max-w-xs bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <p className="mt-6 text-sm font-medium text-emerald-200/70">
            Small actions. Meaningful change. Stronger communities.
          </p>
        </div>
      </section>
    </div>
  );
}