"use client";

import { useState } from "react";
import { getUserById } from "../api/users/action";

export default function GetUser() {
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();

    setLoading(true);
    setUser(null);
    setMessage("");

    const result = await getUserById(userId);

    if (result.success) {
      setUser(result.user);
    } else {
      setMessage(result.message);
    }

    setLoading(false);
  }

  return (
    <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          Find User
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Search user using their 5-digit User ID
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <input
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="Enter User ID"
          maxLength={5}
          pattern="[0-9]{5}"
          required
          className="flex-1 rounded-xl border border-gray-200
                     bg-gray-50 px-4 py-3 text-sm text-gray-900
                     outline-none transition
                     placeholder:text-gray-400
                     focus:border-black focus:bg-white
                     focus:ring-2 focus:ring-black/5"
        />

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-black px-6 py-3
                     text-sm font-semibold text-white
                     transition hover:bg-gray-800
                     disabled:cursor-not-allowed
                     disabled:opacity-50"
        >
          {loading ? "Searching..." : "Search User"}
        </button>
      </form>

      {/* Error / Not Found */}
      {message && (
        <div className="mt-6 rounded-xl bg-red-50 p-4">
          <p className="text-sm font-medium text-red-600">
            {message}
          </p>
        </div>
      )}

      {/* User Found */}
      {user && (
        <div className="mt-6 overflow-hidden rounded-xl border border-gray-200">

          <div className="border-b border-gray-200 bg-gray-50 px-5 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              User ID
            </p>

            <p className="mt-1 text-lg font-bold text-gray-900">
              #{user.userId}
            </p>
          </div>

          <div className="divide-y divide-gray-100">

            <div className="px-5 py-4">
              <p className="text-xs text-gray-500">
                Full Name
              </p>
              <p className="mt-1 font-medium text-gray-900">
                {user.name}
              </p>
            </div>

            <div className="px-5 py-4">
              <p className="text-xs text-gray-500">
                Email
              </p>
              <p className="mt-1 font-medium text-gray-900">
                {user.email}
              </p>
            </div>

            <div className="px-5 py-4">
              <p className="text-xs text-gray-500">
                Phone
              </p>
              <p className="mt-1 font-medium text-gray-900">
                {user.phone}
              </p>
            </div>

            <div className="px-5 py-4">
              <p className="text-xs text-gray-500">
                Address
              </p>
              <p className="mt-1 font-medium text-gray-900">
                {user.address}
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}