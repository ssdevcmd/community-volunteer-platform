
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import {
  User,
  Mail,
  ShieldCheck,
  CalendarDays,
  ArrowRight,
  HeartHandshake,
  Loader2,
} from "lucide-react";

export default function VolunteerProfilePage() {
  const { data: session, isPending } = authClient.useSession();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (session?.user) {
      setName(session.user.name || "");
      setImage(session.user.image || "");
    }
  }, [session?.user]);

  const handleSave = async () => {
    const trimmedName = name.trim();

    setError("");
    setSuccess("");

    if (!trimmedName || trimmedName.length < 2) {
      setError("Name must be at least 2 characters.");
      return;
    }

    if (image.trim()) {
      try {
        const imageUrl = new URL(image.trim());

        if (!["http:", "https:"].includes(imageUrl.protocol)) {
          setError("Please provide a valid image URL.");
          return;
        }
      } catch {
        setError("Please provide a valid image URL.");
        return;
      }
    }

    setIsSaving(true);

    try {
      const { error: updateError } = await authClient.updateUser({
        name: trimmedName,
        image: image.trim() || null,
      });

      if (updateError) {
        setError(updateError.message || "Failed to update profile.");
        return;
      }

      setSuccess("Your profile has been updated successfully.");
      setIsEditing(false);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
        <p className="text-gray-600">
          Please log in to view your profile.
        </p>
      </div>
    );
  }

  const user = session.user;

  const initials = (name || "Volunteer")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-10">
      {/* Page Header */}
      <div>
        <p className="mb-2 text-sm font-medium text-emerald-600">
          Volunteer Dashboard
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-gray-500 sm:text-base">
          View your account information and volunteer activities.
        </p>
      </div>

      {/* Success Message */}
      {success && (
        <p
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"
        >
          {success}
        </p>
      )}

      {/* Profile Overview */}
      <section className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
        {/* Cover */}
        <div className="relative h-44 overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-500 sm:h-52">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-28 right-32 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -left-12 bottom-0 h-36 w-36 rounded-full bg-teal-300/10" />

          <div className="absolute left-6 top-6 sm:left-8 sm:top-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
              <HeartHandshake size={15} />
              Volunteer Community
            </span>
          </div>

          <div className="absolute bottom-5 right-6 hidden text-white/20 sm:block">
            <HeartHandshake size={100} strokeWidth={1} />
          </div>
        </div>

        {/* Profile Details */}
        <div className="px-6 pb-7 sm:px-8">
          <div className="-mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end">
            {/* Avatar */}
            <div className="relative w-fit shrink-0">
              {user.image ? (
                <img
                  src={image}
                  alt={name || "Volunteer"}
                  className="h-28 w-28 rounded-3xl border-4 border-white bg-white object-cover shadow-lg sm:h-32 sm:w-32"
                />
              ) : (
                <div className="flex h-28 w-28 items-center justify-center rounded-3xl border-4 border-white bg-gradient-to-br from-emerald-100 to-teal-100 text-3xl font-bold text-emerald-700 shadow-lg sm:h-32 sm:w-32">
                  {initials}
                </div>
              )}

              <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-emerald-500 text-white">
                <ShieldCheck size={15} />
              </span>
            </div>

            {/* Name and Email */}
            <div className="min-w-0 flex-1 pb-1">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                {name || "Volunteer"}
              </h2>

              <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                <Mail size={15} className="shrink-0" />
                <span className="truncate">{user.email}</span>
              </p>
            </div>

            {/* Role Badge and Profile Actions */}
            <div className="flex flex-wrap items-center gap-3 pb-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                <HeartHandshake size={17} />
                Volunteer
              </span>

              {!isEditing && (
                <button
                  onClick={() => {
                    setName(user.name || "");
                    setImage(user.image || "");
                    setError("");
                    setSuccess("");
                    setIsEditing(true);
                  }}
                  className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  Edit Profile
                </button>
              )}

              {isEditing && (
                <button
                  onClick={() => {
                    setName(user.name || "");
                    setImage(user.image || "");
                    setError("");
                    setIsEditing(false);
                  }}
                  disabled={isSaving}
                  className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>

          {/* Profile Summary */}
          <div className="mt-7 grid gap-3 border-t border-gray-100 pt-6 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
              <div className="rounded-lg bg-white p-2.5 shadow-sm">
                <ShieldCheck size={19} className="text-emerald-600" />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-400">
                  Account Status
                </p>
                <p className="mt-0.5 text-sm font-semibold text-gray-800">
                  Active Volunteer
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
              <div className="rounded-lg bg-white p-2.5 shadow-sm">
                <User size={19} className="text-emerald-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-400">
                  Account Role
                </p>
                <p className="mt-0.5 text-sm font-semibold text-gray-800">
                  {user.role || "VOLUNTEER"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Edit Profile Form */}
      {isEditing && (
        <section className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-6 py-6 sm:px-8">
            <h2 className="text-lg font-bold text-gray-900">
              Edit Your Profile
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Update your personal information and profile picture.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSave();
            }}
            className="space-y-5 p-6 sm:p-8"
          >
            {/* Full Name */}
            <div>
              <label
                htmlFor="profile-name"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Full Name
              </label>

              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                maxLength={80}
                required
                disabled={isSaving}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:opacity-60"
              />
            </div>

            {/* Profile Image URL */}
            <div>
              <label
                htmlFor="profile-image"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Profile Image URL
              </label>

              <input
                id="profile-image"
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://example.com/profile.jpg"
                disabled={isSaving}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:opacity-60"
              />

              <p className="mt-2 text-xs text-gray-400">
                Provide a publicly accessible image URL. Leave empty to use your initials.
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
              >
                {error}
              </p>
            )}

            {/* Save Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:from-emerald-700 hover:to-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Account Information */}
      <section className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center gap-4 border-b border-gray-100 px-6 py-6 sm:px-8">
          <div className="rounded-2xl bg-emerald-50 p-3">
            <User className="h-6 w-6 text-emerald-600" />
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Account Information
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Your registered account details and personal information
            </p>
          </div>
        </div>

        <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
          {/* Full Name */}
          <div className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 transition hover:border-emerald-200 hover:bg-emerald-50/30">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-white p-2.5 shadow-sm">
                <User className="h-5 w-5 text-emerald-600" />
              </div>
              <label className="text-sm font-semibold text-gray-500">
                Full Name
              </label>
            </div>

            <p className="break-words text-base font-semibold text-gray-900">
              {name || "Not provided"}
            </p>
          </div>

          {/* Email */}
          <div className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 transition hover:border-emerald-200 hover:bg-emerald-50/30">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-white p-2.5 shadow-sm">
                <Mail className="h-5 w-5 text-emerald-600" />
              </div>
              <label className="text-sm font-semibold text-gray-500">
                Email Address
              </label>
            </div>

            <p className="break-all text-base font-semibold text-gray-900">
              {user.email || "Not provided"}
            </p>
          </div>

          {/* Role */}
          <div className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 transition hover:border-emerald-200 hover:bg-emerald-50/30">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-white p-2.5 shadow-sm">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
              </div>
              <label className="text-sm font-semibold text-gray-500">
                Account Role
              </label>
            </div>

            <p className="text-base font-semibold text-gray-900">
              {user.role || "VOLUNTEER"}
            </p>
          </div>

          {/* Account ID */}
          <div className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 transition hover:border-emerald-200 hover:bg-emerald-50/30">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-white p-2.5 shadow-sm">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
              </div>
              <label className="text-sm font-semibold text-gray-500">
                Account ID
              </label>
            </div>

            <p className="break-all font-mono text-sm font-medium text-gray-700">
              {user.id}
            </p>
          </div>
        </div>

        <div className="border-t border-gray-100 bg-gray-50/50 px-6 py-4 sm:px-8">
          <p className="flex items-center gap-2 text-xs leading-5 text-gray-400">
            <ShieldCheck size={14} className="shrink-0 text-emerald-500" />
            Your account information is securely managed through Better Auth.
          </p>
        </div>
      </section>

      {/* Volunteer Activities */}
      <section className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center gap-4 border-b border-gray-100 px-6 py-6 sm:px-8">
          <div className="rounded-2xl bg-emerald-50 p-3">
            <CalendarDays className="h-6 w-6 text-emerald-600" />
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Volunteer Activities
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Discover opportunities and keep track of your participation
            </p>
          </div>
        </div>

        <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
          {/* Browse Events */}
          <Link
            href="/events"
            className="group relative overflow-hidden rounded-2xl border border-gray-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-900/5"
          >
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-emerald-50 transition-transform duration-300 group-hover:scale-150" />

            <div className="relative">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
                <CalendarDays size={23} />
              </div>

              <h3 className="text-lg font-bold text-gray-900">
                Browse Events
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Discover upcoming community events and find meaningful ways to contribute.
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-emerald-600">
                Explore Events
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>

          {/* My Registrations */}
          <Link
            href="/dashboard/volunteer/registrations"
            className="group relative overflow-hidden rounded-2xl border border-gray-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg hover:shadow-teal-900/5"
          >
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-teal-50 transition-transform duration-300 group-hover:scale-150" />

            <div className="relative">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
                <HeartHandshake size={23} />
              </div>

              <h3 className="text-lg font-bold text-gray-900">
                My Registrations
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Review your registered events and track your volunteer participation.
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-teal-600">
                View Registrations
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
