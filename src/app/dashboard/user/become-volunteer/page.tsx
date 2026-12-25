"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import type { VolunteerApplication } from "@/types/volunteer-application";
import {
  HeartHandshake,
  CheckCircle2,
  Clock3,
  XCircle,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Users,
  CalendarCheck,
} from "lucide-react";

interface ApplicationResponse {
  success: boolean;
  application: VolunteerApplication | null;
}

export default function BecomeVolunteerPage() {
  const [application, setApplication] =
    useState<VolunteerApplication | null>(null);

  const [phone, setPhone] = useState("");
  const [motivation, setMotivation] = useState("");
  const [skills, setSkills] = useState("");
  const [availability, setAvailability] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadApplication() {
    try {
      const result = await apiRequest<ApplicationResponse>(
        "/api/volunteer-applications/my-application"
      );

      setApplication(result.application);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load your application."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadApplication();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!phone.trim() || !motivation.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    const skillsArray = skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    setSubmitting(true);

    try {
      const result = await apiRequest<ApplicationResponse>(
        "/api/volunteer-applications",
        {
          method: "POST",
          body: JSON.stringify({
            phone: phone.trim(),
            motivation: motivation.trim(),
            skills: skillsArray,
            availability,
          }),
        }
      );

      setApplication(result.application);
      setMessage("Your volunteer application was submitted successfully.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to submit your application."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500">
        Loading your application...
      </div>
    );
  }

  if (application) {
    const statusConfig = {
      PENDING: {
        label: "Pending Review",
        icon: Clock3,
        color: "text-amber-700 bg-amber-50",
        description:
          "Your application has been submitted. Please wait for the organizer to review it.",
      },
      APPROVED: {
        label: "Approved",
        icon: CheckCircle2,
        color: "text-green-700 bg-green-50",
        description:
          "Congratulations! Your volunteer application has been approved. Sign out and sign in again to refresh your account role.",
      },
      REJECTED: {
        label: "Rejected",
        icon: XCircle,
        color: "text-red-700 bg-red-50",
        description:
          "Your previous application was rejected. You can submit a new application.",
      },
    };

    const config = statusConfig[application.status];
    const StatusIcon = config.icon;

    if (application.status !== "REJECTED") {
      return (
        <div className="mx-auto max-w-3xl p-6 sm:p-10">
          <div className="rounded-2xl border border-gray-200 bg-white p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-green-50 p-3 text-green-700">
                <HeartHandshake size={26} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Volunteer Application
                </h1>
                <p className="text-sm text-gray-500">
                  Your application information
                </p>
              </div>
            </div>

            <div
              className={`mb-5 flex items-center gap-2 rounded-xl p-4 ${config.color}`}
            >
              <StatusIcon size={21} />
              <span className="font-semibold">{config.label}</span>
            </div>

            <p className="mb-6 text-sm leading-7 text-gray-600">
              {config.description}
            </p>

            <div className="space-y-3 text-sm text-gray-700">
              <p><strong>Phone:</strong> {application.phone}</p>
              <p><strong>Motivation:</strong> {application.motivation}</p>
              <p>
                <strong>Skills:</strong>{" "}
                {application.skills.join(", ") || "Not provided"}
              </p>
              <p>
                <strong>Availability:</strong>{" "}
                {application.availability || "Not provided"}
              </p>
            </div>
          </div>
        </div>
      );
    }
  }

  return (
    <div className="mx-auto max-w-3xl p-6 sm:p-10">
      <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-500 px-6 py-9 text-white shadow-lg shadow-emerald-900/10 sm:px-10 sm:py-12">
        {/* Decorative Elements */}
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-white/10" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-emerald-50 backdrop-blur-sm">
            <Sparkles size={16} />
            Make a Difference Together
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Become a Volunteer.
            <span className="mt-1 block text-emerald-100">
              Create Real Impact.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-emerald-50 sm:text-base">
            Your time, skills, and compassion can make a meaningful
            difference. Join our community and help build a better
            future for everyone.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-emerald-50">
            <div className="flex items-center gap-2">
              <Users size={18} />
              <span>Join the Community</span>
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck size={18} />
              <span>Application Review</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden lg:block">
          <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-white/20 bg-white/10 shadow-xl backdrop-blur-md">
            <HeartHandshake size={58} className="text-white" />
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-7 rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm shadow-gray-200/50 sm:p-8 lg:p-10"
      >
        {/* Form Header */}
        <div className="border-b border-gray-100 pb-6">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-600">
            <CalendarCheck size={17} />
            Volunteer Registration
          </div>

          <h2 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
            Tell Us About Yourself
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Complete the information below to start your volunteer journey.
            Fields marked with an asterisk are required.
          </p>
        </div>
        <div>
          <label
            htmlFor="volunteer-phone"
            className="mb-2.5 block text-sm font-semibold text-gray-700"
          >
            Phone Number <span className="text-red-500">*</span>
          </label>

          <input
            id="volunteer-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 01XXXXXXXXX"
            required
            maxLength={20}
            disabled={submitting}
            className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-60"
          />

          <p className="mt-2 text-xs text-gray-400">
            Provide an active phone number so organizers can contact you.
          </p>
        </div>

        <div>
          <div className="mb-2.5 flex items-center justify-between gap-3">
            <label
              htmlFor="volunteer-motivation"
              className="text-sm font-semibold text-gray-700"
            >
              Why do you want to volunteer?
              <span className="text-red-500"> *</span>
            </label>

            <span className="text-xs text-gray-400">
              {motivation.length}/1000
            </span>
          </div>

          <textarea
            id="volunteer-motivation"
            value={motivation}
            onChange={(e) => setMotivation(e.target.value)}
            rows={6}
            required
            maxLength={1000}
            disabled={submitting}
            placeholder="Tell us about your passion, your motivation, and how you would like to contribute to your community..."
            className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm leading-7 text-gray-900 outline-none transition-all placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-60"
          />

          <p className="mt-2 text-xs leading-5 text-gray-400">
            Share your interests and what inspires you to make a difference.
          </p>
        </div>

        <div>
          <label
            htmlFor="volunteer-skills"
            className="mb-2.5 block text-sm font-semibold text-gray-700"
          >
            Your Skills
            <span className="ml-2 text-xs font-normal text-gray-400">
              (Optional)
            </span>
          </label>

          <input
            id="volunteer-skills"
            type="text"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="First aid, teaching, communication..."
            disabled={submitting}
            className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-60"
          />

          <div className="mt-3 flex items-start gap-2 text-xs leading-5 text-gray-400">
            <Sparkles size={15} className="mt-0.5 shrink-0 text-emerald-500" />
            <p>
              List your relevant skills separated by commas. For example:
              teaching, photography, first aid, or event management.
            </p>
          </div>


        </div>
        {/* Availability */}
        <div>
          <label
            htmlFor="volunteer-availability"
            className="mb-2.5 block text-sm font-semibold text-gray-700"
          >
            Your Availability
            <span className="ml-2 text-xs font-normal text-gray-400">
              (Optional)
            </span>
          </label>

          <select
            id="volunteer-availability"
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            disabled={submitting}
            className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3.5 text-sm text-gray-700 outline-none transition-all hover:border-gray-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <option value="">Select your availability</option>
            <option value="Weekdays">Weekdays</option>
            <option value="Weekends">Weekends</option>
            <option value="Both weekdays and weekends">
              Both weekdays and weekends
            </option>
            <option value="Flexible">Flexible</option>
          </select>

          <p className="mt-2 text-xs leading-5 text-gray-400">
            Let organizers know when you are available to participate in volunteer activities.
          </p>
        </div>
        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {message && (
          <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3.5 font-semibold text-white shadow-md shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-emerald-700 hover:to-teal-700 hover:shadow-lg hover:shadow-emerald-600/25 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {submitting ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </div>
  );
}
