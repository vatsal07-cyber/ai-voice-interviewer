
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { PageWrapper } from "../components/layout/PageWrapper";
import {
  ArrowRight,
  ArrowLeft,
  Briefcase,
  Clock,
  Brain,
  Mic,
  CheckCircle2,
  FileText,
  Settings2,
  AlertCircle,
  Loader2,
  ShieldCheck,
} from "lucide-react";

const difficulties = [
  {
    value: "easy",
    title: "Easy",
    subtitle: "Fresher / Junior",
    description: "Fundamental concepts and basic technical questions.",
  },
  {
    value: "medium",
    title: "Medium",
    subtitle: "Intermediate",
    description: "Practical scenarios and deeper technical questions.",
  },
  {
    value: "hard",
    title: "Hard",
    subtitle: "Senior / Advanced",
    description: "Complex problems and advanced technical concepts.",
  },
];

const templates = [
  {
    title: "Software Developer",
    text: "Software Developer role requiring knowledge of programming, object-oriented programming, data structures, algorithms, databases, REST APIs, Git, and problem-solving skills.",
  },
  {
    title: "Frontend Developer",
    text: "Frontend Developer role requiring HTML, CSS, JavaScript, React, responsive web design, REST API integration, state management, and debugging skills.",
  },
  {
    title: "Backend Developer",
    text: "Backend Developer role requiring server-side programming, REST APIs, SQL databases, authentication, API security, and system design fundamentals.",
  },
  {
    title: "Data Analyst",
    text: "Data Analyst role requiring SQL, Python, Excel, data visualization, statistics, data cleaning, and analytical problem-solving.",
  },
];

export default function NewInterview() {
  const nav = useNavigate();

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [customDuration, setCustomDuration] = useState(false);

  const [form, setForm] = useState({
    jd_text: "",
    duration_min: 15,
    difficulty: "medium",
    save_transcript: true,
  });

  const selectedDifficulty = difficulties.find(
    (item) => item.value === form.difficulty
  );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    setErr("");

    if (!form.jd_text.trim()) {
      setErr("Please enter a job description or select a role template.");
      return;
    }

    if (
      !Number.isInteger(form.duration_min) ||
      form.duration_min < 5 ||
      form.duration_min > 60
    ) {
      setErr("Interview duration must be between 5 and 60 minutes.");
      return;
    }

    setLoading(true);

    try {
      const res = await api.createInterview({
        ...form,
        jd_text: form.jd_text.trim(),
      });

      nav(`/live/${res.id}`);
    } catch (error: unknown) {
      setErr(
        error instanceof Error
          ? error.message
          : "Unable to create the interview. Please try again."
      );

      setLoading(false);
    }
  };

  const cardClass =
    "rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-6";

  return (
    <PageWrapper className="container mx-auto max-w-6xl px-4 pb-10">
      {/* Page header */}
      <div className="mb-8">
        <button
          type="button"
          onClick={() => nav("/history")}
          className="mb-5 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to interview history
        </button>

        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-300">
          <Settings2 size={14} />
          Interview Configuration
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Prepare for your next interview
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Customize your AI-powered mock interview based on your
          target role, experience level and available time.
        </p>
      </div>

      <form onSubmit={submit} aria-busy={loading}>
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            {/* Role details */}
            <section className={cardClass}>
              <div className="mb-5 flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                  <Briefcase size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Role Details
                  </h2>

                  <p className="mt-1 text-sm text-zinc-400">
                    Tell the AI what position you are preparing for.
                  </p>
                </div>
              </div>

              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-500">
                Quick role templates
              </p>

              <div className="mb-5 flex flex-wrap gap-2">
                {templates.map((template) => (
                  <button
                    key={template.title}
                    type="button"
                    disabled={loading}
                    aria-pressed={form.jd_text === template.text}
                    onClick={() => {
                      setForm((prev) => ({
                        ...prev,
                        jd_text: template.text,
                      }));
                      setErr("");
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                      form.jd_text === template.text
                        ? "border-violet-500/50 bg-violet-500/15 text-violet-300"
                        : "border-white/10 bg-white/5 text-zinc-300 hover:border-violet-500/40"
                    }`}
                  >
                    {template.title}
                  </button>
                ))}
              </div>

              <label
                htmlFor="jobDescription"
                className="mb-2 block text-sm font-medium text-zinc-200"
              >
                Job Description
              </label>

              <textarea
                id="jobDescription"
                value={form.jd_text}
                disabled={loading}
                onChange={(e) => {
                  setForm((prev) => ({
                    ...prev,
                    jd_text: e.target.value,
                  }));
                  setErr("");
                }}
                placeholder="Paste the job description, required skills or topics you want to practice..."
                className="min-h-[180px] w-full resize-y rounded-xl border border-white/10 bg-black/20 p-4 text-sm leading-relaxed text-white placeholder:text-zinc-500 focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
              />

              <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-zinc-500">
                <span>Include relevant skills for focused questions.</span>
                <span>{form.jd_text.length} characters</span>
              </div>
            </section>

            {/* Difficulty selection */}
            <section className={cardClass}>
              <div className="mb-5 flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <Brain size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Difficulty Level
                  </h2>

                  <p className="mt-1 text-sm text-zinc-400">
                    Choose the level that matches your experience.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {difficulties.map((item) => {
                  const selected = form.difficulty === item.value;

                  return (
                    <button
                      key={item.value}
                      type="button"
                      disabled={loading}
                      aria-pressed={selected}
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          difficulty: item.value,
                        }))
                      }
                      className={`rounded-xl border p-4 text-left transition-all ${
                        selected
                          ? "border-violet-500/60 bg-violet-500/10"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-semibold text-white">
                          {item.title}
                        </span>

                        {selected && (
                          <CheckCircle2
                            size={17}
                            className="text-violet-400"
                          />
                        )}
                      </div>

                      <p className="text-xs font-medium text-violet-300">
                        {item.subtitle}
                      </p>

                      <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Duration */}
            <section className={cardClass}>
              <div className="mb-5 flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                  <Clock size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Interview Duration
                  </h2>

                  <p className="mt-1 text-sm text-zinc-400">
                    Select how long you want to practice.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[5, 10, 15, 30].map((minutes) => (
                  <button
                    key={minutes}
                    type="button"
                    disabled={loading}
                    aria-pressed={
                      !customDuration &&
                      form.duration_min === minutes
                    }
                    onClick={() => {
                      setCustomDuration(false);
                      setForm((prev) => ({
                        ...prev,
                        duration_min: minutes,
                      }));
                    }}
                    className={`rounded-xl border p-4 text-center transition-all ${
                      !customDuration &&
                      form.duration_min === minutes
                        ? "border-violet-500/60 bg-violet-500/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25"
                    }`}
                  >
                    <span className="block text-xl font-bold text-white">
                      {minutes}
                    </span>

                    <span className="text-xs text-zinc-400">
                      minutes
                    </span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={loading}
                aria-expanded={customDuration}
                onClick={() => setCustomDuration(true)}
                className="mt-4 text-sm font-medium text-violet-400 hover:text-violet-300"
              >
                Set custom duration
              </button>

              {customDuration && (
                <div className="mt-4">
                  <label
                    htmlFor="customDuration"
                    className="mb-2 block text-sm text-zinc-300"
                  >
                    Custom duration (5–60 minutes)
                  </label>

                  <input
                    id="customDuration"
                    type="number"
                    min={5}
                    max={60}
                    step={1}
                    required
                    disabled={loading}
                    value={form.duration_min || ""}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        duration_min: Number(e.target.value),
                      }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-violet-500"
                  />
                </div>
              )}
            </section>

            {/* Transcript settings */}
            <section className={cardClass}>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                    <FileText size={22} />
                  </div>

                  <div>
                    <h2 className="font-semibold text-white">
                      Save Interview Transcript
                    </h2>

                    <p className="mt-1 text-sm text-zinc-400">
                      Request that your interview transcript be
                      saved for later review.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-label="Save interview transcript"
                  aria-checked={form.save_transcript}
                  disabled={loading}
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      save_transcript: !prev.save_transcript,
                    }))
                  }
                  className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                    form.save_transcript
                      ? "bg-violet-600"
                      : "bg-zinc-700"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                      form.save_transcript
                        ? "left-6"
                        : "left-1"
                    }`}
                  />
                </button>
              </div>
            </section>
          </div>

          {/* Interview summary */}
          <aside className="space-y-5 lg:sticky lg:top-20">
            <section className={cardClass}>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white">
                  <Mic size={22} />
                </div>

                <h2 className="text-lg font-semibold text-white">
                  Interview Summary
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-zinc-400">Interview Type</span>
                  <span className="font-medium text-white">
                    AI Voice
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-zinc-400">Difficulty</span>
                  <span className="font-medium text-violet-300">
                    {selectedDifficulty?.title}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-zinc-400">Duration</span>
                  <span className="font-medium text-white">
                    {form.duration_min} min
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-zinc-400">Transcript</span>
                  <span className="font-medium text-white">
                    {form.save_transcript ? "Enabled" : "Disabled"}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-zinc-400">Role Details</span>
                  <span
                    className={
                      form.jd_text.trim()
                        ? "font-medium text-emerald-400"
                        : "font-medium text-amber-400"
                    }
                  >
                    {form.jd_text.trim() ? "Provided" : "Required"}
                  </span>
                </div>
              </div>

              <div className="my-6 h-px bg-white/10" />

              {err && (
                <div
                  role="alert"
                  className="mb-4 flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
                >
                  <AlertCircle size={17} className="shrink-0" />
                  {err}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all hover:from-violet-500 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Preparing Interview...
                  </>
                ) : (
                  <>
                    Start Interview
                    <ArrowRight size={17} />
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={() => nav("/history")}
                className="mt-3 w-full rounded-xl border border-white/10 py-3 text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                Cancel
              </button>
            </section>

            {/* Preparation tips */}
            <section className={cardClass}>
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-white">
                <ShieldCheck size={19} className="text-violet-400" />
                Before You Begin
              </h3>

              <div className="space-y-3 text-sm text-zinc-400">
                {[
                  "Use a quiet environment.",
                  "Check your microphone permissions.",
                  "Use headphones for clearer audio.",
                  "Ensure a stable internet connection.",
                  "Speak clearly and naturally.",
                ].map((tip) => (
                  <div key={tip} className="flex items-start gap-2">
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-emerald-400"
                    />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </form>
    </PageWrapper>
  );
}
