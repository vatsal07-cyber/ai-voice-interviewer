
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic2,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  Loader2,
  Mail,
  Lock,
  User,
  CheckCircle2,
  AlertCircle,
  Brain,
  BarChart3,
  Headphones,
} from "lucide-react";

interface Props {
  mode: "login" | "signup";
}

export default function AuthPage({ mode }: Props) {
  return <AuthForm key={mode} mode={mode} />;
}

function AuthForm({ mode }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const nav = useNavigate();
  const isSignup = mode === "signup";

const passwordScore = [
  password.length >= 8,
  /[A-Z]/.test(password),
  /[a-z]/.test(password),
  /[0-9]/.test(password),
  /[^A-Za-z0-9]/.test(password),
].filter(Boolean).length;

const passwordStrength =
  password.length === 0
    ? ""
    : password.length < 8 || passwordScore <= 2
      ? "Weak"
      : passwordScore <= 4
        ? "Medium"
        : "Strong";

const strengthColor =
  passwordStrength === "Strong"
    ? "bg-green-500"
    : passwordStrength === "Medium"
      ? "bg-yellow-500"
      : "bg-red-500";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    setErr("");

    const cleanEmail = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErr("Please enter a valid email address.");
      return;
    }

    if (isSignup && name.trim().length < 2) {
  setErr("Please enter your full name.");
  return;
}

if (isSignup && password.length < 8) {
  setErr("Please choose a password with at least 8 characters.");
  return;
}

if (!isSignup && password.length < 6) {
  setErr("Password must be at least 6 characters.");
  return;
}

if (isSignup && password !== confirmPassword) {
  setErr("Passwords do not match.");
  return;
}

    setLoading(true);

    try {
      const res = isSignup
        ? await api.signup(cleanEmail, password, name)
        : await api.login(cleanEmail, password);

      localStorage.setItem("token", res.token);
      nav("/history");
    } catch (error: unknown) {
      setErr(
        error instanceof Error
          ? error.message
          : isSignup
            ? "Failed to create account."
            : "Unable to sign in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: Brain,
      title: "Intelligent Interview Practice",
      description: "Prepare with AI-powered interview questions.",
    },
    {
      icon: Headphones,
      title: "Voice-Based Experience",
      description: "Practice speaking in realistic interview sessions.",
    },
    {
      icon: BarChart3,
      title: "Performance Insights",
      description: "Understand your progress and areas for improvement.",
    },
  ];

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-zinc-600 outline-none transition-all focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20 disabled:opacity-60";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050507] text-white">
      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[140px]" />
        <div className="absolute -bottom-40 right-0 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-5 sm:px-10">
        {/* Header */}
        <header className="flex items-center justify-between py-6">
          <Link
            to="/"
            className="inline-flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 shadow-lg shadow-violet-500/20">
              <Mic2 size={20} />
            </div>

            <span className="hidden text-sm font-bold tracking-tight sm:block">
              AI Voice Interviewer
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>
        </header>

        <main className="grid flex-1 items-center gap-12 py-10 lg:grid-cols-2 lg:gap-20">
          {/* Desktop branding section */}
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden lg:block"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs font-medium text-violet-300">
              <CheckCircle2 size={14} />
              Your AI Interview Preparation Partner
            </div>

            <h2 className="text-5xl font-extrabold leading-tight tracking-tight xl:text-6xl">
              Your next opportunity
              <span className="block bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                starts here.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400">
              Build confidence, sharpen your communication skills,
              and prepare for your next interview with personalized
              AI-powered practice.
            </p>

            <div className="mt-10 space-y-4">
              {features.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.025] p-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/15 bg-violet-500/10 text-violet-400">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-zinc-100">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Authentication form */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mx-auto w-full max-w-md"
          >
            <div className="rounded-3xl border border-white/10 bg-[#101014]/80 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-9">
              <div className="mb-7">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 shadow-lg shadow-violet-500/20">
                  <Mic2 size={26} />
                </div>

                <h1 className="text-3xl font-bold tracking-tight">
                  {isSignup ? "Create your account" : "Welcome back"}
                </h1>

                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {isSignup
                    ? "Begin your journey toward better interviews."
                    : "Sign in to continue your interview preparation."}
                </p>
              </div>

              <AnimatePresence>
                {err && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="mb-5 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-3.5 text-sm text-red-400"
                  >
                    <AlertCircle
                      size={18}
                      className="mt-0.5 shrink-0"
                    />
                    <span>{err}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                aria-busy={loading}
              >
                {isSignup && (
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-zinc-300"
                    >
                      Full Name
                    </label>

                    <div className="relative">
                      <User
                        size={18}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                      />

                      <input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        autoComplete="name"
                        value={name}
                        disabled={loading}
                        onChange={(e) => setName(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-zinc-300"
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                    />

                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      value={email}
                      required
                      disabled={loading}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErr("");
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-medium text-zinc-300"
                  >
                    Password
                  </label>

                  <div className="relative">
                    <Lock
                      size={18}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                    />

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder={
                        isSignup
                          ? "At least 8 characters"
                          : "Enter your password"
                      }
                      autoComplete={
                        isSignup
                          ? "new-password"
                          : "current-password"
                      }
                      value={password}
                      required
                      disabled={loading}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setErr("");
                      }}
                      className={`${inputClass} pr-12`}
                    />

                    <button
                      type="button"
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                      aria-controls="password"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

{isSignup && (
  <>
    {/* Password strength indicator */}
    {password.length > 0 && (
      <div className="space-y-3">
        <div className="flex gap-1.5">
          {[1, 2, 3, 4, 5].map((level) => (
            <div
              key={level}
              className={`h-1.5 flex-1 rounded-full transition-all ${
                passwordScore >= level
                  ? strengthColor
                  : "bg-white/10"
              }`}
            />
          ))}
        </div>

        <p className="text-xs text-zinc-400" aria-live="polite">
          Password strength:{" "}
          <span
            className={`font-semibold ${
              passwordStrength === "Strong"
                ? "text-green-400"
                : passwordStrength === "Medium"
                  ? "text-yellow-400"
                  : "text-red-400"
            }`}
          >
            {passwordStrength}
          </span>
        </p>

        <div className="grid grid-cols-2 gap-2">
          {[
            {
              label: "8+ characters",
              valid: password.length >= 8,
            },
            {
              label: "Uppercase letter",
              valid: /[A-Z]/.test(password),
            },
            {
              label: "Lowercase letter",
              valid: /[a-z]/.test(password),
            },
            {
              label: "Number",
              valid: /[0-9]/.test(password),
            },
            {
              label: "Special character",
              valid: /[^A-Za-z0-9]/.test(password),
            },
          ].map(({ label, valid }) => (
            <div
              key={label}
              className={`flex items-center gap-1.5 text-xs ${
                valid ? "text-green-400" : "text-zinc-500"
              }`}
            >
              <CheckCircle2 size={13} />
              {label}
            </div>
          ))}
        </div>
      </div>
    )}

    {/* Confirm password field */}
    <div>
      <label
        htmlFor="confirmPassword"
        className="mb-2 block text-sm font-medium text-zinc-300"
      >
        Confirm Password
      </label>

      <div className="relative">
        <Lock
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
        />

        <input
          id="confirmPassword"
          type={showPassword ? "text" : "password"}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          value={confirmPassword}
          required
          disabled={loading}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            setErr("");
          }}
          className={`${inputClass} ${
            confirmPassword && password !== confirmPassword
              ? "border-red-500/50"
              : ""
          }`}
          aria-invalid={
            confirmPassword.length > 0 &&
            password !== confirmPassword
          }
        />
      </div>

      {confirmPassword.length > 0 && (
        <p
          aria-live="polite"
          className={`mt-2 text-xs ${
            password === confirmPassword
              ? "text-green-400"
              : "text-red-400"
          }`}
        >
          {password === confirmPassword
            ? "Passwords match."
            : "Passwords do not match."}
        </p>
      )}
    </div>
  </>
)}


                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all hover:from-violet-500 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      {isSignup
                        ? "Creating account..."
                        : "Signing in..."}
                    </>
                  ) : (
                    <>
                      {isSignup ? "Create Account" : "Sign In"}
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>
              </form>

              <div className="my-6 h-px bg-white/10" />

              <p className="text-center text-sm text-zinc-400">
                {isSignup
                  ? "Already have an account?"
                  : "New to AI Voice Interviewer?"}
                {" "}
                <Link
                  to={isSignup ? "/login" : "/signup"}
                  className="font-semibold text-violet-400 transition-colors hover:text-violet-300"
                >
                  {isSignup ? "Sign in" : "Create an account"}
                </Link>
              </p>
            </div>

            <p className="mt-6 text-center text-xs text-zinc-500">
              Practice. Improve. Interview with confidence.
            </p>
          </motion.section>
        </main>

        <footer className="border-t border-white/5 py-5 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} AI Voice Interviewer
        </footer>
      </div>
    </div>
  );
}
