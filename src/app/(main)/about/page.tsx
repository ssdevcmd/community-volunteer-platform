import Link from "next/link";
import {
  HeartHandshake,
  Users,
  Target,
  Leaf,
  BookOpen,
  HeartPulse,
  HandHeart,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Globe2,
  CalendarDays,
  Sprout,
  ShieldCheck,
  Lightbulb,
} from "lucide-react";

const values = [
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

const categories = [
  {
    icon: Leaf,
    title: "Environment",
    description:
      "Take part in clean-up drives, tree planting, and environmental awareness initiatives.",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: BookOpen,
    title: "Education",
    description:
      "Support learning programs, educational workshops, and opportunities for young people.",
    color: "bg-blue-50 text-blue-700",
  },
  {
    icon: HeartPulse,
    title: "Health",
    description:
      "Help organize health awareness campaigns and community wellness initiatives.",
    color: "bg-rose-50 text-rose-700",
  },
  {
    icon: HandHeart,
    title: "Community Support",
    description:
      "Join local initiatives that support families and strengthen neighborhood connections.",
    color: "bg-amber-50 text-amber-700",
  },
];

const steps = [
  {
    number: "01",
    title: "Discover opportunities",
    description:
      "Explore community events and find causes that match your interests.",
    icon: Globe2,
  },
  {
    number: "02",
    title: "Get involved",
    description:
      "Register for an event, volunteer your time, or organize an initiative of your own.",
    icon: Users,
  },
  {
    number: "03",
    title: "Make a difference",
    description:
      "Work alongside others and contribute to positive change in your community.",
    icon: Sprout,
  },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600";

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-lime-50">
        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-lime-200/40 blur-3xl" />

        <div className="pointer-events-none absolute right-[8%] top-16 hidden h-20 w-20 rounded-full border-[12px] border-emerald-200/40 lg:block" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-bold text-emerald-800 shadow-sm">
              <Sparkles size={16} />
              About CommunityConnect
            </span>

            <h1 className="mt-7 max-w-2xl text-4xl font-black leading-[1.12] tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
              Together, we can
              <span className="mt-2 block text-emerald-600">
                create meaningful change.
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
                className={`inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-4 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700 ${focusRing}`}
              >
                Explore events
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/register"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-white px-7 py-4 font-bold text-gray-800 transition hover:border-emerald-300 hover:bg-emerald-50 ${focusRing}`}
              >
                Join our community
                <HeartHandshake size={18} />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-gray-600">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-600" />
                Community driven
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-600" />
                Purpose focused
              </span>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-5 rounded-[2.5rem] bg-emerald-300/40 blur-3xl" />

            <div className="relative rounded-[2rem] border border-emerald-100/80 bg-white/90 p-5 shadow-2xl shadow-emerald-950/10 backdrop-blur sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-emerald-700">
                    Our shared purpose
                  </p>
                  <h2 className="mt-2 text-2xl font-black tracking-tight text-gray-950">
                    Better, together.
                  </h2>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <Globe2 size={28} />
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
                  <Users size={27} className="text-emerald-700" />
                  <p className="mt-5 font-bold text-gray-900">Volunteers</p>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    People ready to help
                  </p>
                </div>

                <div className="rounded-2xl border border-lime-100 bg-lime-50 p-5">
                  <CalendarDays size={27} className="text-lime-700" />
                  <p className="mt-5 font-bold text-gray-900">Events</p>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Opportunities to act
                  </p>
                </div>

                <div className="col-span-2 rounded-2xl bg-gray-950 p-6 text-white">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                      <HeartHandshake size={26} />
                    </div>

                    <div>
                      <h3 className="font-bold">
                        Every contribution matters
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-gray-300">
                        A little time, a helping hand, or a shared idea can
                        create a lasting impact when we work together.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -right-3 top-[28%] hidden items-center gap-2 rounded-xl border border-emerald-100 bg-white px-4 py-3 shadow-xl sm:flex">
              <CheckCircle2 size={19} className="text-emerald-600" />
              <span className="text-sm font-bold text-gray-800">
                Purpose in action
              </span>
            </div>

            <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-xl border border-lime-100 bg-white px-4 py-3 shadow-xl sm:flex">
              <Sprout size={20} className="text-emerald-600" />
              <span className="text-sm font-bold text-gray-800">
                Growing together
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold uppercase tracking-wider text-emerald-700">
            <Target size={16} />
            Our mission
          </span>

          <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
            Making community involvement
            <span className="text-emerald-600"> accessible to everyone.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            CommunityConnect is designed to bring event organizers,
            volunteers, and community members into one place. We want to
            simplify the process of discovering events, coordinating
            participation, and finding meaningful ways to help.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={value.title}
                className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
                  <Icon size={26} />
                </div>

                <h3 className="mt-6 text-xl font-extrabold tracking-tight text-gray-950">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {value.description}
                </p>

                <div className="mt-6 h-1 w-12 rounded-full bg-emerald-200 transition-all duration-300 group-hover:w-20 group-hover:bg-emerald-600" />
              </article>
            );
          })}
        </div>
      </section>

      {/* Categories Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50/80 via-white to-lime-50/70 py-20 lg:py-28">
        <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold uppercase tracking-wider text-emerald-700 shadow-sm">
                What we support
              </span>

              <h2 className="mt-5 text-3xl font-black tracking-tight text-gray-950 sm:text-4xl">
                Find a cause close to your heart
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Discover different ways to contribute your time, skills, and
                energy to your community.
              </p>
            </div>

            <Link
              href="/events"
              className={`inline-flex w-fit items-center gap-2 font-bold text-emerald-700 transition hover:gap-3 hover:text-emerald-900 ${focusRing}`}
            >
              Browse all events
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <article
                  key={category.title}
                  className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${category.color} transition group-hover:scale-105`}
                  >
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-lg font-extrabold text-gray-950">
                    {category.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {category.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold uppercase tracking-wider text-emerald-700">
            <Lightbulb size={16} />
            How it works
          </span>

          <h2 className="mt-6 text-3xl font-black tracking-tight text-gray-950 sm:text-4xl">
            Turn your good intentions into action
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="relative rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-5xl font-black tracking-tight text-emerald-100">
                    {step.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Icon size={24} />
                  </div>
                </div>

                <h3 className="mt-7 text-xl font-extrabold text-gray-950">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-700 via-emerald-700 to-emerald-900 px-6 py-16 text-center shadow-xl shadow-emerald-900/10 sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full bg-lime-300/20 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white">
              <HeartHandshake size={32} />
            </div>

            <span className="mt-6 inline-block text-sm font-bold uppercase tracking-[0.2em] text-emerald-200">
              Be part of something meaningful
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Your community needs people like you.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-emerald-50">
              Discover an event, share your skills, or help organize
              something meaningful. Your next opportunity to make a
              difference is waiting.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/register"
                className={`inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-emerald-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-50 ${focusRing}`}
              >
                Get started
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/events"
                className={`inline-flex items-center justify-center rounded-xl border border-white/40 px-7 py-4 font-bold text-white transition hover:bg-white/10 ${focusRing}`}
              >
                Explore events
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
