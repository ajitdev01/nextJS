
import Link from "next/link";

export default function LearnLayout({ children }) {
  const topics = [
    { name: "Installation", href: "/learn/installation", number: "01" },
    { name: "Routing", href: "/learn/routing", number: "02" },
    { name: "Layout", href: "/learn/layout-guide", number: "03" },
    { name: "Pagination", href: "/learn/pagination", number: "04" },
    { name: "API References", href: "/learn/api", number: "05" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/learn" className="text-2xl font-bold text-slate-900">
            Learn<span className="text-cyan-500">Hub.</span>
          </Link>

          <span className="rounded-full bg-cyan-50 px-4 py-2 text-xs font-semibold text-cyan-700">
            Documentation
          </span>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-10 lg:grid-cols-[240px_minmax(0,1fr)_200px]">

        {/* Left Sidebar */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-5 text-xs font-bold uppercase tracking-widest text-slate-400">
            Getting Started
          </h2>

          <nav className="space-y-2">
            {topics.map((topic) => (
              <Link
                key={topic.number}
                href={topic.href}
                className="group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-cyan-50 hover:text-cyan-700"
              >
                <span className="text-xs text-slate-400 group-hover:text-cyan-500">
                  {topic.number}
                </span>
                {topic.name}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="min-h-[500px] rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          {children}
        </main>

        {/* Right Sidebar */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-sm font-bold text-slate-900">
            On this page
          </h2>

          <div className="space-y-3 text-sm text-slate-500">
            <p className="border-l-2 border-cyan-500 pl-3 text-cyan-600">
              Introduction
            </p>
            <p className="border-l-2 border-transparent pl-3">
              Overview
            </p>
            <p className="border-l-2 border-transparent pl-3">
              Examples
            </p>
          </div>

          <div className="mt-8 rounded-xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-800">
              Need help?
            </p>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Explore our documentation to learn more.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-block text-xs font-bold text-cyan-600 hover:underline"
            >
              Contact Us →
            </Link>
          </div>
        </aside>

      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        LearnHub Documentation · Built with Next.js
      </footer>

    </div>
  );
}
