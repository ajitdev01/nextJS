"use client"
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
export default function page() {
    const { id } = useParams()
    // console.log(id)
    const [user, setuser] = useState({})
    async function getUsers(id) {
        const api = ` ../api/users/${id}`;
        const response = await fetch(api);
        const data = await response.json();
        setuser(data)
    }
    useEffect(() => {
        getUsers(id);
    }, [id])
    return (
        <>
            {
                <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
                    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
                        {/* User Info */}
                        <div className="mt-5 text-center">
                            <h2 className="text-2xl font-bold text-slate-800">
                                {user.name}
                            </h2>

                            <p className="mt-1 text-slate-500">
                                {user.email}
                            </p>
                        </div>

                        {/* Details */}
                        <div className="mt-6 space-y-3">

                            <div className="rounded-lg bg-slate-50 p-3 text-black">
                                <p className="text-xs text-slate-00">📞 Phone</p>
                                <p className="font-medium">{user.phone}</p>
                            </div>



                        </div>

                        {/* Button */}
                        <button className="mt-6 w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700">
                            View Profile
                        </button>

                    </div>
                </div>
            }
        </>
    )
}
