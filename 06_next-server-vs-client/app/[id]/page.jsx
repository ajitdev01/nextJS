"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function Page() {
    // const parm = useParams();
    // console.log(parm)
    const { id } = useParams();

    const [user, setUser] = useState(null);

    useEffect(() => {
        async function fetchUser() {
            const res = await fetch(
                `https://jsonplaceholder.typicode.com/users/${id}`
            );

            const data = await res.json();
            console.log(data)
            setUser(data);
        }

        if (id) {
            fetchUser();
        }
    }, [id]);

    if (!user) return <h1>Loading...</h1>;

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
            <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">

                {/* Cover */}
                <div className="h-32 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600"></div>

                <div className="px-6 pb-6">

                    {/* Avatar */}
                    <div className="-mt-12 flex justify-center">
                        <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-white text-4xl font-bold text-indigo-600 shadow-lg">
                            {user.name.charAt(0)}
                        </div>
                    </div>

                    {/* Name */}
                    <div className="mt-4 text-center">
                        <h1 className="text-2xl font-bold text-slate-900">
                            {user.name}
                        </h1>

                        <p className="text-slate-500">@{user.username}</p>
                    </div>

                    {/* Info */}
                    <div className="mt-8 space-y-4">

                        <div className="rounded-xl bg-slate-50 p-4">
                            <p className="text-xs uppercase text-slate-400">Email</p>
                            <p className="mt-1 font-medium">{user.email}</p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-4">
                            <p className="text-xs uppercase text-slate-400">Phone</p>
                            <p className="mt-1 font-medium">{user.phone}</p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-4">
                            <p className="text-xs uppercase text-slate-400">Website</p>
                            <p className="mt-1 font-medium text-indigo-600">
                                {user.website}
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-4">
                            <p className="text-xs uppercase text-slate-400">Company</p>
                            <p className="mt-1 font-semibold">
                                {user.company.name}
                            </p>
                            <p className="text-sm text-slate-500">
                                {user.company.catchPhrase}
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-4">
                            <p className="text-xs uppercase text-slate-400">Address</p>
                            <p className="mt-1">
                                {user.address.street}, {user.address.suite}
                            </p>
                            <p>
                                {user.address.city} - {user.address.zipcode}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}