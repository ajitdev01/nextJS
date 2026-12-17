
export default function About() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="max-w-xl text-center">
        <h1 className="text-4xl font-bold text-white">
          About <span className="text-cyan-400">Us</span>
        </h1>

        <p className="mt-5 leading-7 text-slate-400">
          Welcome to our website! We are passionate about technology,
          innovation, and building amazing digital experiences.
        </p>

        <div className="mt-8 rounded-xl border border-white/10 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold text-white">
            Our Mission
          </h2>
          <p className="mt-3 text-slate-400">
            Learn, build, innovate, and grow together.
          </p>
        </div>
      </div>
    </main>
  );
}
