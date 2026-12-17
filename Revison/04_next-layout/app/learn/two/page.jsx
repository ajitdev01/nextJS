
import Link from "next/link";

export default function Two() {
  return (
    <article>
      <div className="mb-8">
        <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
          Getting Started · Lesson 02
        </span>

        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900">
          Understanding <span className="text-indigo-600">Routing</span>
        </h1>

        <p className="mt-4 text-lg leading-8 text-slate-500">
          Learn how Next.js uses its file system to create dynamic
          and nested application routes.
        </p>
      </div>

      <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-6">
        <h2 className="text-lg font-bold text-slate-900">
          What is Routing?
        </h2>
        <p className="mt-3 leading-7 text-slate-600">
          Routing determines which page is displayed when a user
          visits a particular URL. Next.js App Router uses folders
          and special files to define routes.
        </p>
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-900">
          Types of Routes
        </h2>

        <div className="mt-5 space-y-4">
          {[
            ["Static Route", "app/about/page.jsx", "/about"],
            ["Dynamic Route", "app/blog/[id]/page.jsx", "/blog/101"],
            ["Catch-All Route", "app/docs/[...slug]/page.jsx", "/docs/react/hooks"],
          ].map(([title, file, url]) => (
            <div key={title} className="rounded-xl border border-slate-200 p-5">
              <h3 className="font-bold text-slate-900">{title}</h3>
              <code className="mt-3 block overflow-x-auto text-xs text-indigo-600">
                {file}
              </code>
              <p className="mt-2 text-sm text-slate-500">
                Example: {url}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-slate-900">
          Navigation with Link
        </h2>

        <p className="mt-3 leading-7 text-slate-600">
          Next.js provides the Link component for navigation between
          application routes without a full page reload.
        </p>

        <pre className="mt-5 overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm leading-7 text-indigo-300">
{`import Link from "next/link";

export default function Home() {
  return (
    <Link href="/about">
      About Us
    </Link>
  );
}`}
        </pre>
      </section>

      <div className="mt-12 flex items-center justify-between border-t border-slate-200 pt-6">
        <Link
          href="/learn/one"
          className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          ← Previous
        </Link>

        <Link
          href="/learn"
          className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          All Lessons
        </Link>
      </div>
    </article>
  );
}
