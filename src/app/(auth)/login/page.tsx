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
  Sparkles,
  Users,
  Eye,
  EyeOff,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { error: signInError } = await authClient.signIn.email({
        email: email.trim(),
        password,
        callbackURL: "/dashboard",
      });

      if (signInError) {
        const message = signInError.message || "Invalid email or password. Please try again.";
        setError(message);
        toast.error(message);
        return;
      }

      toast.success("Login successful !");

      router.push("/dashboard");
      router.refresh();
    } catch {
      const message = "Unable to sign in. Please try again later.";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f8f6] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl items-center">
        <div className="grid w-full overflow-hidden rounded-[2rem] bg-white shadow-[0_25px_80px_-25px_rgba(15,70,45,0.18)] lg:min-h-[690px] lg:grid-cols-2">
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
                Together, we create impact
              </span>

              <h1 className="mt-7 max-w-lg text-4xl font-extrabold leading-[1.15] tracking-tight xl:text-5xl">
                Small acts.
                <br />
                <span className="text-emerald-300">Big changes.</span>
                <br />
                One community.
              </h1>

              <p className="mt-6 max-w-md text-base leading-8 text-emerald-50/80">
                Your time, your skills, and your kindness can make a real
                difference. Connect with people who care and start creating
                positive change.
              </p>

              <div className="mt-10 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {["A", "S", "M", "R"].map((letter, index) => (
                    <div
                      key={letter}
                      className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#075c43] text-sm font-bold text-white ${
                        ["bg-emerald-500", "bg-teal-500", "bg-lime-600", "bg-green-700"][index]
                      }`}
                    >
                      {letter}
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-sm font-semibold">People making a difference</p>
                  <p className="text-xs text-emerald-100/70">
                    One volunteer at a time
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-2 text-sm text-emerald-100/60">
              <HeartHandshake size={17} />
              Making communities stronger, together.
            </div>

            <div className="absolute bottom-32 right-10 hidden h-28 w-28 items-center justify-center rounded-3xl border border-white/15 bg-white/10 backdrop-blur-sm xl:flex">
              <Users size={48} className="text-emerald-200" />
            </div>
          </section>

          {/* Login form */}
          <section className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14 xl:px-20">
            <div className="w-full max-w-md">
              <Link
                href="/"
                className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 lg:hidden"
              >
                <HeartHandshake size={23} />
                TogetherWeCan
              </Link>

              <div className="mb-8">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <HeartHandshake size={30} />
                </div>

                <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                  Welcome back
                </p>

                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
                  Sign in to your account
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  Welcome back! Sign in to discover opportunities and make a
                  difference in your community.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="login-email"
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
                      id="login-email"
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
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="login-password"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Password
                    </label>
                  </div>

                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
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
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign in to your account
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              <div className="my-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-xs font-medium text-gray-400">
                  NEW TO OUR COMMUNITY?
                </span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>

              <p className="text-center text-sm text-gray-600">
                Don't have an account?{" "}
                <Link
                  href="/register"
                  className="font-bold text-emerald-700 transition hover:text-emerald-900"
                >
                  Create an account
                </Link>
              </p>

              <p className="mt-10 text-center text-xs text-gray-400">
                © {new Date().getFullYear()} TogetherWeCan. All rights reserved.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
