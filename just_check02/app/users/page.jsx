import User from '../lib/schema'
import connectDB from '../lib/db';
import { createUser } from '../api/users/action';

export default async function RegisterPage() {
  await connectDB();
  const users = await User.find();

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Create Account
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Join us by filling in your details below
          </p>
        </div>

        {/* Registration Form */}
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <form action={createUser}>
            <div className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3
                    text-sm text-gray-900 outline-none transition
                    placeholder:text-gray-400
                    focus:border-black focus:bg-white focus:ring-2 focus:ring-black/5"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="john@example.com"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3
                    text-sm text-gray-900 outline-none transition
                    placeholder:text-gray-400
                    focus:border-black focus:bg-white focus:ring-2 focus:ring-black/5"
                />
              </div>

            
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="9876543210"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3
                    text-sm text-gray-900 outline-none transition
                    placeholder:text-gray-400
                    focus:border-black focus:bg-white focus:ring-2 focus:ring-black/5"
                />
              </div>

              {/* Address */}
              <div>
                <label
                  htmlFor="address"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Address
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  placeholder="123 Main St, City"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3
                    text-sm text-gray-900 outline-none transition
                    placeholder:text-gray-400
                    focus:border-black focus:bg-white focus:ring-2 focus:ring-black/5"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full rounded-xl bg-black px-6 py-3 text-sm font-semibold
                  text-white shadow-sm transition-all
                  hover:-translate-y-0.5 hover:bg-gray-800 hover:shadow-md
                  active:translate-y-0"
              >
                Create Account
              </button>

              {/* Login Link */}
              <p className="text-center text-sm text-gray-600">
                Already have an account?{' '}
                <a href="/login" className="font-medium text-black hover:underline">
                  Sign in
                </a>
              </p>
            </div>
          </form>
        </div>

        {/* Registered Users Counter */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            {users.length} {users.length === 1 ? "user" : "users"} already registered
          </p>
        </div>
      </div>
    </div>
  );
}