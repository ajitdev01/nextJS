"use client"
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [users, setUsers] = useState([]);
  const API = `https://jsonplaceholder.typicode.com/users`;

  async function FetcUsers() {
    const response = await fetch(API);
    const data = await response.json();
    console.log(data)
    setUsers(data);
  }

  useEffect(() => {
    FetcUsers()
  }, [])

  return (
    <>
      {
        users.map((user) => (
          <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

            {/* Cover */}
            <div className="relative h-28 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600">

              <div className="absolute -bottom-10 left-6">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-white text-3xl font-bold text-indigo-600 shadow-xl">
                  {user.name.charAt(0)}
                </div>
              </div>

            </div>

            <div className="p-6 pt-14">

              {/* User Info */}
              <div className="flex items-start justify-between">

                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {user.name}
                  </h2>

                  <p className="text-sm text-slate-500">
                    @{user.username}
                  </p>
                </div>

                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                  Active
                </span>

              </div>

              {/* Company */}
              <div className="mt-5 rounded-xl bg-slate-50 p-3">

                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Company
                </p>

                <p className="mt-1 font-semibold text-slate-800">
                  {user.company.name}
                </p>

              </div>

              {/* Contact */}
              <div className="mt-6 grid gap-4">

                <div className="flex items-start gap-3 rounded-xl border border-slate-100 p-3">

                  <div className="rounded-lg bg-indigo-100 p-2">
                    📧
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>

                    <p className="truncate text-sm font-medium text-slate-700">
                      {user.email}
                    </p>
                  </div>

                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-100 p-3">

                  <div className="rounded-lg bg-green-100 p-2">
                    📱
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">Phone</p>

                    <p className="text-sm font-medium text-slate-700">
                      {user.phone}
                    </p>
                  </div>

                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-100 p-3">

                  <div className="rounded-lg bg-orange-100 p-2">
                    📍
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">Address</p>

                    <p className="text-sm text-slate-700 leading-6">
                      {user.address.street}
                      <br />
                      {user.address.city}, {user.address.zipcode}
                    </p>
                  </div>

                </div>

              </div>

              {/* Buttons */}
              <div className="mt-7 flex gap-3">

                <Link href={`/${user.id}`} className="flex-1 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]">
                  View Profile
                </Link>
              </div>

            </div>

          </div>
        ))
      }

    </>
  );
}
