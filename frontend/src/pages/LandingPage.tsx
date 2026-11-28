
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mic2,
  Brain,
  BarChart3,
  Target,
  Clock,
  ArrowRight,
  CheckCircle2,
  Zap,
} from "lucide-react";

const FEATURES = [
  {
    icon: Brain,
    title: "Intelligent AI Interviews",
    desc: "Practice with dynamic interview questions and intelligent follow-ups based on your responses.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Mic2,
    title: "Real-Time Voice Interaction",
    desc: "Speak naturally with an AI interviewer using voice-based conversation.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: BarChart3,
    title: "Performance Analysis",
    desc: "Understand your strengths and areas for improvement through detailed interview feedback.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Target,
    title: "Role-Specific Questions",
    desc: "Customize your practice using a job description and relevant technical skills.",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Clock,
    title: "Flexible Practice Sessions",
    desc: "Choose between 5, 10 and 15-minute sessions to fit your preparation schedule.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: CheckCircle2,
    title: "Personalized Study Guidance",
    desc: "Use interview feedback to identify knowledge gaps and plan your next preparation session.",
    color: "from-indigo-500 to-blue-600",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Configure Your Interview",
    desc: "Select your target role, provide a job description and choose your preferred duration.",
  },
  {
    number: "02",
    title: "Start Speaking",
    desc: "Answer questions naturally and experience an interactive AI-powered mock interview.",
  },
  {
    number: "03",
    title: "Review and Improve",
    desc: "Explore your performance report and identify areas that need further preparation.",
  },
];

export default function LandingPage() {
  const nav = useNavigate();

  return (
    <div className="min-h-screen bg-[#050507] text-white overflow-x-hidden">

      {/* Ambient Background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#050507]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex h-16 items-center justify-between gap-3">

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600">
              <Mic2 size={18} />
            </div>
            <span className="font-bold text-sm sm:text-lg tracking-tight">
              AI Voice Interviewer
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <button
              onClick={() =>
                document.getElementById("features")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="hover:text-white transition-colors"
            >
              Features
            </button>

            <button
              onClick={() =>
                document.getElementById("how-it-works")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="hover:text-white transition-colors"
            >
              How It Works
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => nav("/login")}
              className="text-sm text-zinc-300 hover:text-white"
            >
              Sign In
            </button>

            <button
              onClick={() => nav("/signup")}
              className="hidden sm:block rounded-lg bg-violet-600 hover:bg-violet-500 px-4 py-2 text-sm font-semibold transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 sm:pt-40 pb-20 px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-300 mb-8">
            <Zap size={14} />
            AI-Powered Interview Preparation
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6">
            Practice Smarter.
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Interview with Confidence.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-zinc-400 leading-relaxed mb-10">
            Prepare for your next career opportunity with realistic
            AI-powered voice interviews, role-specific questions and
            personalized performance feedback.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => nav("/signup")}
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-8 py-4 font-semibold shadow-xl shadow-violet-500/20 hover:brightness-110 transition-all"
            >
              Start Your Practice
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => nav("/login")}
              className="w-full sm:w-auto rounded-xl border border-white/15 px-8 py-4 font-medium hover:bg-white/5 transition-colors"
            >
              Sign In
            </button>
          </div>

          <p className="mt-6 text-sm text-zinc-500">
            Real-time voice interaction · Role-specific practice · Detailed feedback
          </p>
        </motion.div>

        {/* Interview Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="max-w-4xl mx-auto mt-16 rounded-2xl border border-white/10 bg-zinc-900/80 shadow-2xl overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Mic2 size={16} className="text-violet-400" />
              Sample Interview
            </div>
            <span className="text-xs text-zinc-400">
              Demonstration
            </span>
          </div>

          <div className="p-4 sm:p-8 space-y-6">
            <div className="max-w-[90%] sm:max-w-[75%]">
              <p className="text-xs text-violet-400 font-semibold mb-2">
                AI INTERVIEWER
              </p>
              <div className="rounded-2xl rounded-tl-sm bg-zinc-800 p-4 text-sm leading-relaxed">
                Can you explain the difference between REST APIs
                and WebSockets, and when you would use each?
              </div>
            </div>

            <div className="ml-auto max-w-[90%] sm:max-w-[75%]">
              <p className="text-xs text-zinc-400 text-right font-semibold mb-2">
                CANDIDATE
              </p>
              <div className="rounded-2xl rounded-tr-sm bg-gradient-to-r from-violet-600 to-blue-600 p-4 text-sm leading-relaxed">
                REST uses a request-response model, while WebSockets
                maintain a persistent connection for real-time communication.
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs sm:text-sm text-zinc-300">
                <Mic2 size={16} className="text-emerald-400" />
                Voice-based interview experience
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="relative scroll-mt-24 py-20 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-3">
              Platform Features
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold">
              Everything You Need to Prepare
            </h2>
            <p className="mt-4 text-zinc-400">
              Build confidence through focused and interactive practice.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 hover:bg-white/[0.06] hover:border-violet-500/30 transition-all duration-300"
              >
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} mb-5`}
                >
                  <feature.icon size={23} />
                </div>

                <h3 className="text-lg font-semibold mb-3">
                  {feature.title}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="relative scroll-mt-24 py-20 px-5 border-y border-white/5 bg-white/[0.02]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-3">
              Simple Process
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold">
              How It Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-8"
              >
                <span className="text-5xl font-extrabold text-violet-400/70">
                  {step.number}
                </span>

                <h3 className="text-xl font-bold mt-5 mb-3">
                  {step.title}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="relative py-20 px-5">
        <div className="max-w-4xl mx-auto rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-900/30 to-blue-900/20 p-8 sm:p-16 text-center">
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-5">
            Your Next Interview Starts Here.
          </h2>

          <p className="text-zinc-400 max-w-xl mx-auto mb-8 leading-relaxed">
            Practice consistently, understand your performance and
            approach your next interview with greater confidence.
          </p>

          <button
            onClick={() => nav("/signup")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-8 py-4 font-semibold hover:brightness-110 transition-all"
          >
            Get Started
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-8 px-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-semibold">
            <Mic2 size={18} className="text-violet-400" />
            AI Voice Interviewer
          </div>

          <p className="text-sm text-zinc-500 text-center">
            AI-powered practice for better interview preparation.
          </p>

          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} AI Voice Interviewer
          </p>
        </div>
      </footer>

    </div>
  );
}
