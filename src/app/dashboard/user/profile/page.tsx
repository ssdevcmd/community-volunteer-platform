
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import {
  User,
  Mail,
  ShieldCheck,
  CalendarDays,
  ArrowRight,
  Compass,
  Loader2,
} from "lucide-react";

export default function UserProfilePage() {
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
    setSuccess("");

    if (!trimmedName) {
      setError("Name cannot be empty.");
      return;
    }

    if (trimmedName.length < 2) {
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

    setError("");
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

  const initials = (name || "User")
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
          User Dashboard
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-gray-500 sm:text-base">
          Manage your account and explore community activities.
        </p>
      </div>

      {success && (
        <p
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"
        >
          {success}
        </p>
      )}

      {/* Profile Overview */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="h-32 bg-gradient-to-r from-emerald-500 to-teal-400" />

        <div className="px-6 pb-7">
          <div className="-mt-12 flex flex-col gap-5 sm:flex-row sm:items-end">
            {/* Profile Image */}
            {image ? (
              <img
                src={image}
                alt={name || "User"}
                className="h-24 w-24 rounded-2xl border-4 border-white bg-white object-cover shadow-sm"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-emerald-100 text-2xl font-bold text-emerald-700 shadow-sm">
                {initials}
              </div>
            )}

            <div className="pb-1">
              <h2 className="text-xl font-bold text-gray-900">
                {name || "User"}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {user.email}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:ml-auto sm:pb-1">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
                <User className="h-4 w-4" />
                Regular User
              </span>

              {!isEditing && (
                <button
                  onClick={() => {
                    setName(user.name || "");
                    setImage(user.image || "");
                    setError("");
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
        </div>
      </section>

      {isEditing && (
        <section className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900">
              Edit Your Profile
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Update your personal information.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSave();
            }}
            className="space-y-5"
          >
            {/* Full Name */}
            <div>
              <label
                htmlFor="profile-name"
                className="mb-2 block text-sm font-medium text-gray-700"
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
                className="mb-2 block text-sm font-medium text-gray-700"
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
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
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
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-2.5">
              <User className="h-5 w-5 text-emerald-600" />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Account Information
              </h2>
              <p className="text-sm text-gray-500">
                Your registered account details
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 p-6 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
              <User className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-700">
                {name || "Not provided"}
              </span>
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
              <Mail className="h-4 w-4 text-gray-400" />
              <span className="truncate text-sm text-gray-700">
                {user.email || "Not provided"}
              </span>
            </div>
          </div>

          {/* Role */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Account Role
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
              <ShieldCheck className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-700">
                {user.role || "USER"}
              </span>
            </div>
          </div>

          {/* Account ID */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Account ID
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
              <User className="h-4 w-4 shrink-0 text-gray-400" />
              <span className="truncate text-sm text-gray-700">
                {user.id}
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 px-6 py-3">
          <p className="text-xs text-gray-400">
            These details come from your Better Auth account.
          </p>
        </div>
      </section>

      {/* Explore Platform */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-2.5">
              <Compass className="h-5 w-5 text-emerald-600" />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Explore the Platform
              </h2>
              <p className="text-sm text-gray-500">
                Discover ways to participate in your community
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 p-6 sm:grid-cols-2">
          <Link
            href="/events"
            className="group flex items-center justify-between rounded-xl border border-gray-200 p-5 transition hover:border-emerald-300 hover:bg-emerald-50/50"
          >
            <div>
              <h3 className="font-semibold text-gray-900">
                Browse Events
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Find upcoming community events.
              </p>
            </div>

            <ArrowRight className="h-5 w-5 text-gray-400 transition group-hover:translate-x-1 group-hover:text-emerald-600" />
          </Link>

          <Link
            href="/"
            className="group flex items-center justify-between rounded-xl border border-gray-200 p-5 transition hover:border-emerald-300 hover:bg-emerald-50/50"
          >
            <div>
              <h3 className="font-semibold text-gray-900">
                Explore Home
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Learn more about our community platform.
              </p>
            </div>

            <ArrowRight className="h-5 w-5 text-gray-400 transition group-hover:translate-x-1 group-hover:text-emerald-600" />
          </Link>
        </div>
      </section>
    </div>
  );
}
