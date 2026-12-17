import connectDB from "@/app/lib/db";
import User from "@/app/lib/schema";

import { createUser } from "@/app/api/users/action";
export default async function Home() {
  await connectDB();
  const users = await User.find();
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-10 text-slate-100">
        <div className="mx-auto max-w-7xl rounded-3xl border border-slate-800/60 bg-slate-900/50 p-8 shadow-2xl shadow-slate-900/80 backdrop-blur-xl backdrop-saturate-150">
          {/* Header */}
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                User Management
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Create, manage and browse all registered users
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/30 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                </span>
                Live · 8 users
              </span>
              <button className="rounded-lg bg-slate-800/80 px-3 py-1.5 text-xs text-slate-300 transition hover:bg-slate-700/80 hover:text-white">
                Refresh
              </button>
            </div>
          </div>

          {/* Form */}
          <form action={createUser} className="mb-12 rounded-2xl border border-slate-800/60 bg-slate-900/40 p-6 backdrop-blur-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-emerald-500/10 p-2">
                <svg className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h2 className="text-sm font-semibold text-slate-300">Add new user</h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  className="h-11 w-full rounded-xl border border-slate-700/60 bg-slate-800/50 px-4 text-sm text-slate-100 outline-none transition-all placeholder:text-slate-500 focus:border-emerald-500/60 focus:bg-slate-800/80 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  className="h-11 w-full rounded-xl border border-slate-700/60 bg-slate-800/50 px-4 text-sm text-slate-100 outline-none transition-all placeholder:text-slate-500 focus:border-emerald-500/60 focus:bg-slate-800/80 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="text"
                  placeholder="+91 98765 43210"
                  className="h-11 w-full rounded-xl border border-slate-700/60 bg-slate-800/50 px-4 text-sm text-slate-100 outline-none transition-all placeholder:text-slate-500 focus:border-emerald-500/60 focus:bg-slate-800/80 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400">Address</label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  placeholder="Patna, Bihar"
                  className="h-11 w-full rounded-xl border border-slate-700/60 bg-slate-800/50 px-4 text-sm text-slate-100 outline-none transition-all placeholder:text-slate-500 focus:border-emerald-500/60 focus:bg-slate-800/80 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <svg className="h-3.5 w-3.5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  All fields are required
                </span>
              </div>
              <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition-all hover:scale-[1.02] hover:shadow-emerald-500/50 active:scale-[0.98]">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
                Create User
              </button>
            </div>
          </form>

          {/* Users section */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h2 className="text-sm font-semibold text-slate-300">All Users</h2>
              <span className="rounded-full bg-slate-800/60 px-3 py-0.5 text-xs text-slate-400">8 members</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="rounded-lg bg-slate-800/40 px-3 py-1.5 text-xs text-slate-400 transition hover:bg-slate-700/60 hover:text-slate-200">
                <span className="flex items-center gap-1">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  Filter
                </span>
              </button>
              <button className="rounded-lg bg-slate-800/40 px-3 py-1.5 text-xs text-slate-400 transition hover:bg-slate-700/60 hover:text-slate-200">
                <span className="flex items-center gap-1">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  Sort
                </span>
              </button>
            </div>
          </div>

          {/* User cards grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {users.map((user) => (
              <div
                key={user._id}
                className="group relative overflow-hidden rounded-2xl border border-slate-800/40 bg-gradient-to-br from-slate-900/80 to-slate-800/40 p-5 shadow-lg shadow-slate-900/60 transition-all hover:border-emerald-500/50 hover:shadow-emerald-500/20 hover:shadow-xl"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 opacity-0 transition-opacity group-hover:opacity-100" />

                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-base font-semibold text-slate-50 group-hover:text-emerald-400 transition-colors">
                        {
                          user.name
                        }
                      </p>
                      <p className="mt-1 text-xs text-slate-400 truncate">
                        {
                          user.email
                        }
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-400 ring-1 ring-emerald-500/20">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                      Active
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-800/60 pt-4">
                    <div className="space-y-1 text-xs text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <svg className="h-3.5 w-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span>{
                          user.phone
                        }</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <svg className="h-3.5 w-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>
                          {
                            user.address
                          }
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <button className="rounded-lg bg-slate-800/60 px-3 py-1 text-[11px] font-medium text-slate-300 transition-all hover:bg-emerald-500 hover:text-slate-950 hover:shadow-lg hover:shadow-emerald-500/30">
                        Edit
                      </button>
                      <button className="rounded-lg bg-rose-500/10 px-3 py-1 text-[11px] font-medium text-rose-400 transition-all hover:bg-rose-500/20 hover:text-rose-300">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bottom glow effect */}
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-emerald-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            ))}
          </div>

          {/* Footer / Pagination */}
          <div className="mt-8 flex items-center justify-between border-t border-slate-800/60 pt-6">
            <p className="text-xs text-slate-500">Showing 1-8 of 8 users</p>
            <div className="flex items-center gap-2">
              <button className="rounded-lg bg-slate-800/40 px-3 py-1.5 text-xs text-slate-400 transition hover:bg-slate-700/60 hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-50" disabled>
                Previous
              </button>
              <button className="rounded-lg bg-emerald-500/20 px-3 py-1.5 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/30">
                1
              </button>
              <button className="rounded-lg bg-slate-800/40 px-3 py-1.5 text-xs text-slate-400 transition hover:bg-slate-700/60 hover:text-slate-200">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
