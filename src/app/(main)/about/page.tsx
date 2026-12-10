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
    title: "Health",
    description: "Help organize health awareness campaigns and community wellness initiatives.",
    tone: "bg-rose-100 text-rose-700",
  },
  {
    icon: HandHeart,
    title: "Community Support",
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
      <section aria-labelledby="about-heading" className="relative isolate overflow-hidden bg-white">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-emerald-100/70 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 right-[-8rem] -z-10 h-[30rem] w-[30rem] rounded-full bg-lime-100/70 blur-3xl" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_65%_at_75%_40%,black,transparent)]"
          style={{ backgroundImage: "radial-gradient(rgb(16 185 129 / 0.22) 1.2px, transparent 1.2px)", backgroundSize: "24px 24px" }}
        />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2.5 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800 ring-1 ring-emerald-600/15">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              About CommunityConnect
            </p>

            <h1
              id="about-heading"
              className="mt-6 max-w-xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-gray-950 sm:text-5xl lg:text-[3.5rem]"
            >
              Small actions.{" "}
              <span className="relative inline-block text-emerald-600">
                Meaningful change.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 14"
                  preserveAspectRatio="none"
                  fill="none"
                  className="absolute -bottom-2 left-0 h-3 w-full text-lime-400"
                >
                  <path d="M3 9C60 3 150 2 297 8" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-gray-600 sm:text-lg">
              We bring people together through community events and volunteering opportunities. Our goal is to make it
              easier for everyone to find a cause they care about and turn good intentions into positive action.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/events"
                className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-4 font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:-translate-y-0.5 hover:bg-emerald-700 ${focusRing}`}
              >
                Explore events
                <ArrowRight size={18} aria-hidden="true" className="transition group-hover:translate-x-1" />
              </Link>
              <Link
                href="/register"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-7 py-4 font-semibold text-gray-800 transition hover:border-emerald-300 hover:bg-emerald-50 ${focusRing}`}
              >
                Join our community
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Visual */}
          <div className="relative mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none">
            <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-linear-to-tr from-emerald-200/60 via-lime-100/40 to-transparent blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-950 via-emerald-800 to-emerald-600 p-5 text-white shadow-2xl shadow-emerald-900/25 sm:p-7 sm:pb-14">
              <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
              <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/10" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-lime-300/10 blur-3xl" />

              <div className="relative flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                  <Globe2 size={22} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-emerald-100/80">Our shared purpose</p>
                  <h2 className="text-lg font-bold">Better, together.</h2>
                </div>
              </div>

              <div className="relative mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                  <Users size={26} aria-hidden="true" className="text-lime-300" />
                  <p className="mt-4 font-bold">Volunteers</p>
                  <p className="mt-1 text-sm leading-6 text-emerald-100/85">People ready to help</p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                  <CalendarDays size={26} aria-hidden="true" className="text-lime-300" />
                  <p className="mt-4 font-bold">Events</p>
                  <p className="mt-1 text-sm leading-6 text-emerald-100/85">Opportunities to act</p>
                </div>

                <div className="col-span-2 flex items-start gap-4 rounded-2xl border border-white/15 bg-emerald-950/40 p-5 backdrop-blur-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lime-300">
                    <HeartHandshake size={24} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-bold">Every contribution matters</h3>
                    <p className="mt-1.5 text-sm leading-6 text-emerald-100/85">
                      A little time, a helping hand, or a shared idea can create a lasting impact when we work together.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 left-3 hidden items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 pr-6 shadow-xl sm:flex lg:-left-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Check size={20} strokeWidth={3} aria-hidden="true" />
              </span>
              <p className="text-sm font-bold text-gray-900">Purpose in action</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section aria-labelledby="mission-heading" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Our mission</Eyebrow>
            <h2 id="mission-heading" className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
              Making community involvement accessible to everyone
            </h2>
            <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
              CommunityConnect is designed to bring event organizers, volunteers, and community members into one
              place. We want to simplify the process of discovering events, coordinating participation, and finding
              meaningful ways to help.
            </p>
            <Link
              href="/events"
              className={`mt-7 inline-flex items-center gap-2 rounded-lg font-semibold text-emerald-700 transition hover:text-emerald-900 ${focusRing}`}
            >
              See what is happening
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <ul className="space-y-4 lg:col-span-7">
            {values.map(({ icon: Icon, title, description }) => (
              <li
                key={title}
                className="group flex gap-5 rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-900/5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
                  <Icon size={25} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-gray-950">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-gray-600">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Causes */}
      <section aria-labelledby="causes-heading" className="bg-[#f5faf6] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>What we support</Eyebrow>
              <h2 id="causes-heading" className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
                Find a cause close to your heart
              </h2>
              <p className="mt-4 leading-7 text-gray-600">
                Discover different ways to contribute your time, skills, and energy to your community.
              </p>
            </div>

            <Link
              href="/events"
              className={`inline-flex w-fit items-center gap-2 rounded-lg font-semibold text-emerald-700 transition hover:text-emerald-900 ${focusRing}`}
            >
              Browse all events
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map(({ icon: Icon, title, description, tone }) => (
              <li key={title}>
                <Link
                  href={`/events?category=${encodeURIComponent(title)}`}
                  className={`group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-900/5 ${focusRing}`}
                >
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${tone}`}>
                    <Icon size={25} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-gray-950">{title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">{description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                    View events
                    <ArrowUpRight size={16} aria-hidden="true" className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-heading" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>How it works</Eyebrow>
          <h2 id="how-heading" className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
            Turn your good intentions into action
          </h2>
        </div>

        <div className="relative mt-16">
          {/* connector line (desktop) */}
          <div aria-hidden="true" className="absolute left-[16.7%] right-[16.7%] top-7 hidden border-t-2 border-dashed border-emerald-200 md:block" />

          <ol className="relative grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            {steps.map((step) => (
              <li key={step.number} className="flex flex-col items-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-lg font-extrabold text-emerald-700 shadow-sm ring-4 ring-emerald-100">
                  {step.number}
                </span>
                <h3 className="mt-6 text-xl font-bold text-gray-950">{step.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-7 text-gray-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="cta-heading" className="px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-950 via-emerald-800 to-emerald-600 px-6 py-16 text-center shadow-2xl shadow-emerald-900/20 sm:px-12 sm:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-lime-300/15 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/20">
              <HeartHandshake size={30} aria-hidden="true" />
            </span>

            <h2 id="cta-heading" className="mt-6 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Your community needs people like you.
            </h2>
            <p className="mt-5 leading-8 text-emerald-50/90">
              Discover an event, share your skills, or help organize something meaningful. Your next opportunity to
              make a difference is waiting.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/register"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold text-emerald-900 transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get started
                <ArrowRight size={18} aria-hidden="true" className="transition group-hover:translate-x-1" />
              </Link>
              <Link
                href="/events"
                className="inline-flex items-center justify-center rounded-xl border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore events
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}