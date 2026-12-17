
import Link from "next/link";

export default function Learn() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080d16] px-6 py-12">

      <div className="w-full max-w-3xl">

        {/* Header */}
        <div className="mb-10 text-center">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Learning Portal
          </span>

          <h1 className="mt-6 text-4xl font-extrabold text-white sm:text-5xl">
            Start <span className="text-cyan-400">Learning</span>
          </h1>

          <p className="mt-4 text-slate-400">
            Choose a lesson and explore something new.
          </p>
        </div>

        {/* Learning Cards */}
        <div className="grid gap-5 sm:grid-cols-2">

          <Link
            href="/learn/one"
            className="group rounded-2xl border border-white/10 bg-[#101a29] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/10"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-2xl text-cyan-400">
              01
            </div>

            <h2 className="mt-6 text-2xl font-bold text-white">
              Lesson One
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Start your learning journey with the first lesson.
            </p>

            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm font-semibold text-cyan-400">
                Explore Lesson
              </span>
              <span className="text-xl text-cyan-400 transition-transform group-hover:translate-x-2">
                →
              </span>
            </div>
          </Link>

          <Link
            href="/learn/two"
            className="group rounded-2xl border border-white/10 bg-[#101a29] p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-400/50 hover:shadow-xl hover:shadow-blue-500/10"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-400/10 text-2xl text-blue-400">
              02
            </div>

            <h2 className="mt-6 text-2xl font-bold text-white">
              Lesson Two
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Continue your journey and discover the next lesson.
            </p>

            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm font-semibold text-blue-400">
                Explore Lesson
              </span>
              <span className="text-xl text-blue-400 transition-transform group-hover:translate-x-2">
                →
              </span>
            </div>
          </Link>

        </div>

        <p className="mt-10 text-center text-xs text-slate-600">
          Keep learning. Keep building. Keep growing.
        </p>

      </div>
    </main>
  );
}
