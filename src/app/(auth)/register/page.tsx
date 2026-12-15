"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  HeartHandshake,
  LoaderCircle,
  Mail,
  LockKeyhole,
  UserRound,
  Sparkles,
  Users,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      const message = "Passwords do not match.";
      setError(message);
      toast.warn(message);
      return;
    }

    if (password.length < 8) {
      const message ="Password must contain at least 8 characters.";
      setError(message);
      toast.warn(message);
      return;
    }

    setLoading(true);

    try {
      const { error: signUpError } = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        callbackURL: "/dashboard",
      });

      if (signUpError) {
        const message = signUpError.message || "Unable to create your account.";
        setError(message);
        toast.error(message);
        return;
      }
      
      toast.success("Account created! Welcome to the community.")
      router.push("/dashboard");
      router.refresh();
    } catch {
      const message = "Something went wrong. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f8f6] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl items-center">
        <div className="grid w-full overflow-hidden rounded-[2rem] bg-white shadow-[0_25px_80px_-25px_rgba(15,70,45,0.18)] lg:min-h-[750px] lg:grid-cols-2">
          {/* Left visual panel */}
          <section className="relative hidden overflow-hidden bg-[#075c43] p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
            <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full border border-white/10" />
            <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-emerald-400/10 blur-2xl" />

            <Link href="/" className="relative z-10 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                <HeartHandshake size={27} />
              </span>
              <span className="text-2xl font-extrabold tracking-tight">
                Together<span className="text-emerald-300">WeCan</span>
              </span>
            </Link>

            <div className="relative z-10 my-12">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-emerald-100">
                <Sparkles size={15} />
                Be part of something meaningful
              </span>

              <h1 className="mt-7 max-w-lg text-4xl font-extrabold leading-[1.15] tracking-tight xl:text-5xl">
                Your community.
                <br />
                <span className="text-emerald-300">Your impact.</span>
                <br />
                Your journey.
              </h1>

              <p className="mt-6 max-w-md text-base leading-8 text-emerald-50/80">
                Join a community of passionate people who believe that even the
                smallest act of kindness can create a better tomorrow.
              </p>

              <div className="mt-10 space-y-4">
                {[
                  "Discover meaningful volunteer opportunities",
                  "Connect with people who share your passion",
                  "Make a positive impact in your community",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-emerald-300"
                    />
                    <span className="text-sm text-emerald-50/90">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-2 text-sm text-emerald-100/60">
              <HeartHandshake size={17} />
              Every helping hand makes a difference.
            </div>

            <div className="absolute bottom-32 right-10 hidden h-28 w-28 items-center justify-center rounded-3xl border border-white/15 bg-white/10 backdrop-blur-sm xl:flex">
              <Users size={48} className="text-emerald-200" />
            </div>
          </section>

          {/* Registration form */}
          <section className="flex items-center justify-center px-6 py-10 sm:px-12 lg:px-14 xl:px-20">
            <div className="w-full max-w-md">
              <Link
                href="/"
                className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 lg:hidden"
              >
                <HeartHandshake size={23} />
                TogetherWeCan
              </Link>

              <div className="mb-7">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <HeartHandshake size={30} />
                </div>

                <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                  Join our community
                </p>

                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
                  Create your account
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  Start your journey of making a difference. It only takes a
                  minute to join us.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="register-name"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Full name
                  </label>

                  <div className="relative">
                    <UserRound
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      id="register-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      required
                      maxLength={100}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-50"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="register-email"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Email address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      id="register-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-50"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="register-password"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      id="register-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="At least 8 characters"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      minLength={8}
                      maxLength={128}
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3.5 pl-11 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-50"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-emerald-700"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="confirm-password"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Confirm password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      id="confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Enter your password again"
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3.5 pl-11 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-50"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword((value) => !value)
                      }
                      aria-label={
                        showConfirmPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-emerald-700"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-700/15 transition hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-emerald-700/25 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <>
                      <LoaderCircle size={19} className="animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create your account
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-gray-600">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-bold text-emerald-700 transition hover:text-emerald-900"
                >
                  Sign in
                </Link>
              </p>

              <p className="mt-5 text-center text-xs leading-5 text-gray-400">
                New accounts start with the Regular User role.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
