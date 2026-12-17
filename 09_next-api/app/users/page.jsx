
"use client";

import { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function GetUsers() {
    try {
      const response = await fetch("./api/users");

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();

      // Supports both API response formats:
      // [...] OR { users: [...] }
      setUsers(data);
    } catch (error) {
      setError(error.message || "Something went wrong");
      console.log("worng")
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    GetUsers();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading users...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-bold text-red-600">
            Something went wrong!
          </h2>
          <p className="mt-2 text-sm text-slate-500">{error}</p>
          <button
            onClick={() => {
              setLoading(true);
              setError("");
              GetUsers();
            }}
            className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Dashboard
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Users Directory
            </h1>
            <p className="mt-2 text-slate-500">
              Manage and view all registered users.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
            <p className="text-xs font-medium text-slate-400">
              Total Users
            </p>
            <p className="text-2xl font-bold text-indigo-600">
              {users.length}
            </p>
          </div>
        </div>

        {/* Empty State */}
        {users.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">
            <h2 className="text-xl font-semibold text-slate-800">
              No users found
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              There are no registered users yet.
            </p>
          </div>
        ) : (

          /* User Cards */
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {users.map((user) => (
              <article
                key={user._id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Card Header */}
                <div className="h-24 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600" />

                <div className="px-6 pb-6">
                  {/* Avatar */}
                  <div className="-mt-11 flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-indigo-100 text-2xl font-bold text-indigo-700 shadow-sm">
                    {user.name
                      ?.split(" ")
                      .map((word) => word[0])
                      .join("")
                      .toUpperCase() || "U"}
                  </div>

                  {/* Name */}
                  <h2 className="mt-4 text-xl font-bold text-slate-900">
                    {user.name || "Unknown User"}
                  </h2>

                  <span className="mt-2 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Registered User
                  </span>

                  {/* Details */}
                  <div className="mt-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                        ✉
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-400">
                          Email Address
                        </p>
                        <p className="break-all text-sm font-medium text-slate-700">
                          {user.email || "Not available"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                        ☎
                      </span>
                      <div>
                        <p className="text-xs font-medium text-slate-400">
                          Phone Number
                        </p>
                        <p className="text-sm font-medium text-slate-700">
                          {user.phone || "Not available"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                        ⌖
                      </span>
                      <div>
                        <p className="text-xs font-medium text-slate-400">
                          Address
                        </p>
                        <p className="text-sm font-medium text-slate-700">
                          {user.address || "Not available"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="truncate text-xs text-slate-400">
                      ID: {user._id}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
