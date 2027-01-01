"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  X,
  Loader2,
  Sparkles,
} from "lucide-react";
import { apiRequest } from "@/lib/api";
import { toast } from "react-toastify";

const categories = [
  "Environment",
  "Education",
  "Healthcare",
  "Community",
  "Animal Welfare",
  "Other",
];

export default function CreateEventPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [skill, setSkill] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    category: "",
    maxVolunteers: "20",
    requiredSkills: [] as string[],
    registrationDeadline: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addSkill = () => {
    const value = skill.trim();

    if (
      value &&
      !form.requiredSkills.some(
        (item) => item.toLowerCase() === value.toLowerCase()
      )
    ) {
      setForm({
        ...form,
        requiredSkills: [...form.requiredSkills, value],
      });
    }

    setSkill("");
  };

  const removeSkill = (value: string) => {
    setForm({
      ...form,
      requiredSkills: form.requiredSkills.filter(
        (item) => item !== value
      ),
    });
  };

  const handleSubmit = async (
    status: "DRAFT" | "PUBLISHED"
  ) => {
    setError("");

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.date ||
      !form.location.trim() ||
      !form.category ||
      !form.registrationDeadline
    ) {
      const msg = "Please complete all required fields.";
      setError(msg);
      toast.warning(msg);
      return;
    }

    if (new Date(form.registrationDeadline) >= new Date(form.date)) {
      const msg = "Registration deadline must be before the event date.";
      setError(msg);
      toast.warning(msg);
      return;
    }

    try {
      setLoading(true);

      await apiRequest("/api/events", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          maxVolunteers: Number(form.maxVolunteers),
          status,
        }),
      });

      toast.success(
        status === "PUBLISHED"
          ? "Event published successfully!"
          : "Event saved as draft."
      );

      router.push("/dashboard/organizer/my-events");
      router.refresh();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to create event.";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50/70 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/dashboard/organizer"
          className="mb-6 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-gray-500 transition-all duration-200 hover:bg-emerald-50 hover:text-emerald-700"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-8 rounded-full bg-emerald-500" />
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-600">
              Organizer Workspace
            </p>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Create New Event
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
            Share a new opportunity with your community and bring people together to make a difference.
          </p>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-7 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow duration-200 sm:p-8 lg:p-9"
        >
          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
            >
              <div className="mt-0.5 rounded-full bg-red-100 p-1.5">
                <X size={16} className="text-red-600" />
              </div>

              <div>
                <p className="text-sm font-semibold text-red-700">
                  Something went wrong
                </p>
                <p className="mt-1 text-sm leading-6 text-red-600">
                  {error}
                </p>
              </div>
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Event Title *
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Community Tree Plantation"
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 shadow-sm outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Description *
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              placeholder="Describe your event..."
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 shadow-sm outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category *
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 shadow-sm outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Maximum Volunteers *
              </label>
              <input
                type="number"
                name="maxVolunteers"
                min="1"
                value={form.maxVolunteers}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 shadow-sm outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Event Date *
              </label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm leading-6 text-gray-800 shadow-sm outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Registration Deadline *
              </label>
              <input
                type="date"
                name="registrationDeadline"
                value={form.registrationDeadline}
                onChange={handleChange}
                className="w-full cursor-pointer rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 shadow-sm outline-none transition-all duration-200 hover:border-gray-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Location *
            </label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Narayanganj, Bangladesh"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Required Skills
            </label>

            <div className="flex gap-2">
              <input
                value={skill}
                onChange={(e) => setSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill();
                  }
                }}
                placeholder="e.g. Communication"
                className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 shadow-sm outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
              />

              <button
                type="button"
                onClick={addSkill}
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-emerald-500/20 active:scale-95"
              >
                <Plus size={20} />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {form.requiredSkills.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3.5 py-2 text-sm font-medium text-emerald-700 transition-colors"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() => removeSkill(item)}
                    className="inline-flex h-5 w-5 items-center justify-center rounded-full text-emerald-600 transition-colors hover:bg-emerald-100 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-7 sm:flex-row sm:justify-end">
            <button
              type="button"
              disabled={loading}
              onClick={() => handleSubmit("DRAFT")}
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-300 hover:bg-gray-50 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-gray-200/70 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Saving...
                </>
              ) : (
                "Save as Draft"
              )}
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => handleSubmit("PUBLISHED")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Sparkles size={17} />
                  Publish Event
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
