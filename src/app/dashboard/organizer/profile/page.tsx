"use client";

import { useEffect, useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api";
import {
  User,
  Building2,
  Phone,
  MapPin,
  Globe,
  FileText,
  Save,
  Loader2,
  Pencil,
  X,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

interface OrganizerProfile {
  organizerId?: string;
  organizationName: string;
  phone: string;
  location: string;
  bio: string;
  website: string;
  createdAt?: string;
  updatedAt?: string;
}

interface ProfileResponse {
  success: boolean;
  profile: OrganizerProfile | null;
  message?: string;
}

const initialProfile: OrganizerProfile = {
  organizationName: "",
  phone: "",
  location: "",
  bio: "",
  website: "",
};

export default function OrganizerProfilePage() {
  const { data: session, isPending: sessionLoading } =
    authClient.useSession();

  const [profile, setProfile] =
    useState<OrganizerProfile>(initialProfile);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Account profile editing
  const [isEditing, setIsEditing] = useState(false);
  const [isSavingAccount, setIsSavingAccount] = useState(false);

  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  const [accountError, setAccountError] = useState("");
  const [accountSuccess, setAccountSuccess] = useState("");

  // Load organizer profile
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await apiRequest<ProfileResponse>(
            "/api/organizer/profile"
          );

        if (response.profile) {
          setProfile({
            organizationName:
              response.profile.organizationName || "",
            phone: response.profile.phone || "",
            location: response.profile.location || "",
            bio: response.profile.bio || "",
            website: response.profile.website || "",
          });
        }
      } catch (err) {
        console.error("Failed to load organizer profile:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load your profile."
        );
      } finally {
        setLoading(false);
      }
    };

    if (!sessionLoading && session?.user) {
      loadProfile();
    } else if (!sessionLoading && !session?.user) {
      setLoading(false);
    }
  }, [sessionLoading, session]);

  // Sync account information
  useEffect(() => {
    if (session?.user) {
      setName(session.user.name || "");
      setImage(session.user.image || "");
    }
  }, [session?.user]);

  const handleAccountCancel = () => {
    setName(session?.user?.name || "");
    setImage(session?.user?.image || "");
    setAccountError("");
    setAccountSuccess("");
    setIsEditing(false);
  };

  const handleAccountSave = async () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      setAccountError("Name is required.");
      return;
    }

    try {
      setIsSavingAccount(true);
      setAccountError("");
      setAccountSuccess("");

      const result = await authClient.updateUser({
        name: trimmedName,
        image: image.trim() || null,
      });

      if (result.error) {
        throw new Error(
          result.error.message || "Failed to update profile."
        );
      }

      setName(trimmedName);
      setImage(image.trim());
      setIsEditing(false);
      setAccountSuccess("Profile updated successfully.");
    } catch (err) {
      setAccountError(
        err instanceof Error
          ? err.message
          : "Failed to update profile."
      );
    } finally {
      setIsSavingAccount(false);
    }
  };

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Save organizer profile
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await apiRequest<ProfileResponse>(
        "/api/organizer/profile",
        {
          method: "PUT",
          body: JSON.stringify(profile),
        }
      );

      setMessage(
        response.message || "Profile saved successfully!"
      );

      if (response.profile) {
        setProfile({
          organizationName:
            response.profile.organizationName || "",
          phone: response.profile.phone || "",
          location: response.profile.location || "",
          bio: response.profile.bio || "",
          website: response.profile.website || "",
        });
      }
    } catch (err) {
      console.error("Failed to save organizer profile:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to save your profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (sessionLoading || loading) {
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

  const accountName = session.user.name || "Organizer";
  const accountEmail = session.user.email || "";

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-10">
      {/* Page Header */}
      <div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-emerald-600">
          Organizer Dashboard
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          My Profile
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
          Manage your personal account, update your profile, and keep your
          organization information up to date.
        </p>
      </div>

      {/* Profile Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 p-6 text-white shadow-lg sm:p-8">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10" />
        <div className="absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-white/5" />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-white/30 bg-white/15 text-3xl font-bold">
              {image ? (
                <img
                  src={image}
                  alt={name || "Organizer"}
                  className="h-full w-full object-cover"
                />
              ) : (
                (name || accountName).charAt(0).toUpperCase()
              )}
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-xl font-bold sm:text-2xl">
                {name || accountName}
              </h2>

              <p className="mt-1 truncate text-sm text-emerald-50">
                {accountEmail}
              </p>

              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium">
                <ShieldCheck className="h-3.5 w-3.5" />
                Organizer Account
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (isEditing) {
                handleAccountCancel();
              } else {
                setIsEditing(true);
                setAccountError("");
                setAccountSuccess("");
              }
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
          >
            {isEditing ? (
              <>
                <X className="h-4 w-4" />
                Cancel Editing
              </>
            ) : (
              <>
                <Pencil className="h-4 w-4" />
                Edit Profile
              </>
            )}
          </button>
        </div>
      </section>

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

        <div className="space-y-5 px-6 py-6">
          {isEditing ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAccountSave();
              }}
              className="space-y-5"
            >
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Profile Image URL
                </label>
                <input
                  type="url"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://example.com/profile.jpg"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
                <p className="mt-2 text-xs text-gray-500">
                  Provide a publicly accessible image URL.
                </p>
              </div>

              {accountError && (
                <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                  {accountError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSavingAccount}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSavingAccount ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {isSavingAccount ? "Saving..." : "Save Changes"}
              </button>
            </form>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  Full Name
                </p>
                <p className="mt-2 font-medium text-gray-900">
                  {accountName}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  Email Address
                </p>
                <p className="mt-2 break-all font-medium text-gray-900">
                  {accountEmail}
                </p>
              </div>
            </div>
          )}

          {accountSuccess && !isEditing && (
            <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {accountSuccess}
            </p>
          )}
        </div>
      </section>

      {/* Organization Profile Form */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-2.5">
              <Building2 className="h-5 w-5 text-emerald-600" />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Organization Details
              </h2>
              <p className="text-sm text-gray-500">
                Tell volunteers about your organization
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          {/* Organization Name */}
          <div>
            <label
              htmlFor="organizationName"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Organization Name <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <Building2 className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

              <input
                id="organizationName"
                name="organizationName"
                type="text"
                required
                value={profile.organizationName}
                onChange={handleChange}
                placeholder="Enter your organization name"
                className="w-full rounded-xl border border-gray-200 bg-gray-50/50 py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
              />
            </div>

            <p className="mt-2 text-xs text-gray-400">
              Enter the official name of your organization.
            </p>
          </div>

          {/* Phone and Location */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Phone Number
              </label>

              <div className="relative">
                <Phone className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="+880 1XXXXXXXXX"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/50 py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                />
              </div>

              <p className="mt-2 text-xs text-gray-400">
                Provide a contact number for volunteers.
              </p>
            </div>

            <div>
              <label
                htmlFor="location"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Organization Location
              </label>

              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                <input
                  id="location"
                  name="location"
                  type="text"
                  value={profile.location}
                  onChange={handleChange}
                  placeholder="e.g. Narayanganj, Bangladesh"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/50 py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                />
              </div>

              <p className="mt-2 text-xs text-gray-400">
                Enter your organization's city or operating area.
              </p>
            </div>
          </div>

          {/* Website */}
          <div>
            <label
              htmlFor="website"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Organization Website
            </label>

            <div className="relative">
              <Globe className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

              <input
                id="website"
                name="website"
                type="url"
                value={profile.website}
                onChange={handleChange}
                placeholder="https://example.com"
                className="w-full rounded-xl border border-gray-200 bg-gray-50/50 py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
              />
            </div>

            <p className="mt-2 text-xs text-gray-400">
              Add your organization's official website so volunteers can learn more.
            </p>
          </div>

          {/* Bio */}
          <div>
            <label
              htmlFor="bio"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              About Organization
            </label>

            <div className="relative">
              <FileText className="absolute left-4 top-4 h-4 w-4 text-gray-400" />

              <textarea
                id="bio"
                name="bio"
                rows={5}
                value={profile.bio}
                onChange={handleChange}
                placeholder="Tell volunteers about your organization's mission, activities, and goals..."
                className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50/50 py-3.5 pl-11 pr-4 text-sm leading-6 text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
              />
            </div>

            <div className="mt-2 flex items-center justify-between">
              <p className="text-xs text-gray-400">
                Share your organization's mission and community impact.
              </p>

              <span className="text-xs tabular-nums text-gray-400">
                {profile.bio.length} characters
              </span>
            </div>
          </div>

          {/* Feedback Messages */}
          {message && (
            <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <p className="text-sm font-medium text-emerald-700">
                {message}
              </p>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5">
              <X className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <p className="text-sm font-medium text-red-700">
                {error}
              </p>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
            <button
              type="submit"
              disabled={saving || !profile.organizationName.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Organization Profile
                </>
              )}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
