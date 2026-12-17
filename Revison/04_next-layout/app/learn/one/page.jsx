
import Link from "next/link";

export default function One() {
  return (
    <article>
      <div className="mb-8">
        <span className="rounded-full bg-cyan-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-700">
          Getting Started · Lesson 01
        </span>

        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900">
          Introduction to <span className="text-cyan-600">Next.js</span>
        </h1>

        <p className="mt-4 text-lg leading-8 text-slate-500">
          Learn how to build modern, fast, and scalable web applications
          using Next.js.
        </p>
      </div>

      <div className="rounded-2xl border border-cyan-100 bg-cyan-50/70 p-6">
        <h2 className="text-lg font-bold text-slate-900">
          What is Next.js?
        </h2>
        <p className="mt-3 leading-7 text-slate-600">
          Next.js is a React framework that provides features like
          server-side rendering, static generation, routing, and
          server components to build full-stack web applications.
        </p>
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-900">
          Why Learn Next.js?
        </h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {[
            ["01", "File-based Routing", "Create routes using folders and files."],
            ["02", "Server Components", "Render components on the server."],
            ["03", "Performance", "Optimize loading and rendering."],
            ["04", "Full Stack", "Build frontend and backend features."],
          ].map(([number, title, description]) => (
            <div key={number} className="rounded-xl border border-slate-200 p-5">
              <span className="text-sm font-bold text-cyan-600">{number}</span>
              <h3 className="mt-3 font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-900">
          Your First Next.js Page
        </h2>

        <p className="mt-3 leading-7 text-slate-600">
          Create a page.jsx file inside the app directory.
        </p>

        <pre className="mt-5 overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm leading-7 text-cyan-300">
{`export default function Home() {
  return (
    <h1>Hello Next.js!</h1>
  );
}`}
        </pre>
      </section>

      <div className="mt-12 flex justify-end border-t border-slate-200 pt-6">
        <Link
          href="/learn/two"
          className="rounded-xl bg-cyan-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
        >
          Next Lesson →
        </Link>
      </div>
    </article>
  );
}
