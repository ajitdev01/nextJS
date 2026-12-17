
export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#080d16] px-6">
      <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-[#101a29] p-10 text-center shadow-2xl sm:p-16">

        {/* Background Glow */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            Welcome, Dost!
          </span>

          <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Jai Hind,
            <span className="block mt-2 bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Doston!
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-slate-400 sm:text-lg">
            Together we grow, together we learn, and together we make a difference.
            Keep moving forward!
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="rounded-xl bg-cyan-400 px-7 py-3.5 font-semibold text-slate-950 transition-all hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/20">
              Let's Go →
            </button>

            <button className="rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 font-semibold text-white transition-all hover:border-cyan-400/50 hover:bg-white/10">
              Learn More
            </button>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-sm text-slate-500">
            Made with ❤️ • Keep inspiring
          </div>
        </div>
      </div>
    </main>
  );
}
