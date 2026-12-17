'use client'
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [users, setUsers] = useState([]);

  async function getUsers() {
    const Api = "api/users"
    const response = await fetch(Api);
    const data = await response.json()
    // console.log(data)
    setUsers(data)
  }
  useEffect(() => {
    getUsers();
  }, [])

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 p-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            {/* Header */}
            <div className="h-24 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500" />

            <div className="relative px-6 pb-6">
              {/* Avatar */}
              <div className="-mt-10 flex justify-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-white text-3xl font-bold text-indigo-600 shadow-lg">
                  {user.name.charAt(0)}
                </div>
              </div>

              {/* User */}
              <div className="mt-4 text-center">
                <h2 className="text-xl font-bold text-slate-800">
                  {user.name}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  User #{user.id}
                </p>
              </div>

              {/* Details */}
              <div className="mt-6 space-y-4">

                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Email
                  </p>

                  <p className="mt-1 truncate text-sm text-slate-700">
                    {user.email}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Phone
                  </p>

                  <p className="mt-1 text-sm text-slate-700">
                    {user.phone}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Address
                  </p>

                  <p className="mt-1 text-sm leading-6 text-slate-700">
                    {user.address}
                  </p>
                </div>

              </div>

              {/* Buttons */}
              <div className="mt-6 flex gap-3">
                <Link
                  href={`/${user.id}`}
                  className="flex flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:from-indigo-700 hover:to-violet-700 active:scale-95"
                >
                  View Profile →
                </Link>

                <button className="flex-1 rounded-xl border border-slate-300 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                  Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
