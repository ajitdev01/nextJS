


// "use client";

// import { useEffect, useState } from "react";
// import { useParams } from "next/navigation";

// export default function Page() {
//     const [students, setStudents] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const { id } = useParams();
//     console.log(id)


//     useEffect(() => {
//         async function getstudents() {
//             try {
//                 setLoading(true);
//                 const api = `./api/std/${id}`;
//                 const response = await fetch(api);

//                 if (!response.ok) {
//                     throw new Error('Failed to fetch data');
//                 }

//                 const data = await response.json();
//                 setStudents(data);
//                 setError(null);
//             } catch (err) {
//                 setError(err.message);
//             } finally {
//                 setLoading(false);
//             }
//         }

//         getstudents();
//     }, []);

//     // Loading State
//     if (loading) {
//         return (
//             <div className="p-6 flex items-center justify-center min-h-[400px]">
//                 <div className="text-center">
//                     <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent"></div>
//                     <p className="mt-4 text-gray-500 font-medium">Loading students...</p>
//                 </div>
//             </div>
//         );
//     }

//     // Error State
//     if (error) {
//         return (
//             <div className="p-6 flex items-center justify-center min-h-[400px]">
//                 <div className="text-center bg-red-50 rounded-2xl p-8 border border-red-200 max-w-md">
//                     <div className="text-5xl mb-4">⚠️</div>
//                     <h3 className="text-lg font-semibold text-red-700">Something went wrong</h3>
//                     <p className="text-sm text-red-600 mt-2">{error}</p>
//                     <button
//                         onClick={() => window.location.reload()}
//                         className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
//                     >
//                         Retry
//                     </button>
//                 </div>
//             </div>
//         );
//     }

//     // Empty State
//     if (students.length === 0) {
//         return (
//             <div className="p-6 flex items-center justify-center min-h-[400px]">
//                 <div className="text-center">
//                     <div className="text-6xl mb-4">📚</div>
//                     <h3 className="text-xl font-semibold text-gray-700">No students found</h3>
//                     <p className="text-gray-400 mt-2">No student records available</p>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <>
//             {/* Header */}
//             <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
//                 <div>
//                     <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Student Directory</h1>
//                     <p className="text-sm text-gray-500 mt-1">Total: {students.length} students</p>
//                 </div>
//                 <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl font-semibold transition shadow-lg shadow-orange-200">
//                     + Add Student
//                 </button>
//             </div>

//             {/* Student Grid */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 md:gap-6">
//                     <div
//                         key={students.st_id}
//                         className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100"
//                     >
//                         {/* Image Section */}
//                         <div className="relative">
//                             <img
//                                 src={students.st_imageLink || 'https://via.placeholder.com/400x300/FFA500/FFFFFF?text=Student'}
//                                 alt={students.st_name}
//                                 className="h-52 w-full object-cover group-hover:scale-105 transition-transform duration-300"
//                                 onError={(e) => {
//                                     e.target.src = 'https://via.placeholder.com/400x300/FFA500/FFFFFF?text=Student';
//                                 }}
//                             />

//                             <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

//                             {/* Roll Number */}
//                             <span className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full font-semibold">
//                                 #{students.st_rollno}
//                             </span>

//                             {/* Status Badge */}
//                             <span
//                                 className={`absolute top-3 right-3 text-xs px-3 py-1.5 rounded-full font-semibold backdrop-blur-sm ${students.st_status?.toLowerCase() === "active"
//                                     ? "bg-emerald-500/90 text-white"
//                                     : "bg-rose-500/90 text-white"
//                                     }`}
//                             >
//                                 <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1 ${students.st_status?.toLowerCase() === "active" ? "bg-white" : "bg-white"
//                                     }`}></span>
//                                 {students.st_status || "Unknown"}
//                             </span>
//                         </div>

//                         {/* Content Section */}
//                         <div className="p-5">
//                             {/* Name & Class */}
//                             <div className="mb-3">
//                                 <h2 className="text-lg font-bold text-gray-800 truncate">
//                                     {students.st_name}
//                                 </h2>
//                                 <p className="text-sm text-orange-500 font-medium">
//                                     🎓 {students.st_class}
//                                 </p>
//                             </div>

//                             {/* Details Grid */}
//                             <div className="space-y-2 text-sm border-t border-gray-100 pt-3">
//                                 <div className="flex items-center gap-2 text-gray-600">
//                                     <span className="text-base">👨</span>
//                                     <span className="font-medium">Father:</span>
//                                     <span className="text-gray-700 truncate">{students.st_father}</span>
//                                 </div>

//                                 <div className="flex items-center gap-2 text-gray-600">
//                                     <span className="text-base">👩</span>
//                                     <span className="font-medium">Mother:</span>
//                                     <span className="text-gray-700 truncate">{students.st_mother}</span>
//                                 </div>

//                                 <div className="flex items-center gap-2 text-gray-600">
//                                     <span className="text-base">📞</span>
//                                     <span className="font-medium">Mobile:</span>
//                                     <span className="text-gray-700">{students.st_mobile}</span>
//                                 </div>

//                                 <div className="flex items-start gap-2 text-gray-600">
//                                     <span className="text-base mt-0.5">📍</span>
//                                     <span className="font-medium">Address:</span>
//                                     <span className="text-gray-700 text-xs leading-relaxed line-clamp-2">
//                                         {students.st_address}
//                                     </span>
//                                 </div>
//                             </div>

//                             {/* Action Buttons */}
//                             <div className="flex gap-2 mt-4">
//                                 <button className="flex-1 bg-gradient-to-r from-orange-500 to-orange-400 hover:from-orange-600 hover:to-orange-500 text-white py-2.5 rounded-xl font-semibold transition shadow-lg shadow-orange-200 text-sm">
//                                     👁 View Profile
//                                 </button>

//                                 <button className="w-10 h-10 rounded-xl border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition flex items-center justify-center text-gray-600 hover:text-blue-600">
//                                     ✏️
//                                 </button>

//                                 <button className="w-10 h-10 rounded-xl border border-gray-200 hover:bg-red-50 hover:border-red-300 transition flex items-center justify-center text-gray-600 hover:text-red-600">
//                                     🗑
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//             </div>
//         </>
//     );
// }







"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function Page() {
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        async function getStudent() {
            try {
                setLoading(true);
                const api = `../api/std/${id}`;
                const response = await fetch(api);

                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }

                const data = await response.json();
                console.log(data);

                // Handle both array and object response
                if (Array.isArray(data) && data.length > 0) {
                    setStudent(data[0]);
                } else if (data && typeof data === 'object' && data.st_id) {
                    setStudent(data);
                } else {
                    setStudent(null);
                }

                setError(null);
            } catch (err) {
                setError(err.message);
                setStudent(null);
            } finally {
                setLoading(false);
            }
        }

        if (id) {
            getStudent();
        }
    }, [id]);

    // Loading State
    if (loading) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center p-6">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-orange-500 border-t-transparent"></div>
                    <p className="mt-4 text-gray-500 font-medium">Loading student details...</p>
                </div>
            </div>
        );
    }

    // Error State
    if (error) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center p-6">
                <div className="text-center bg-red-50 rounded-2xl p-8 border border-red-200 max-w-md">
                    <div className="text-5xl mb-4">⚠️</div>
                    <h3 className="text-lg font-semibold text-red-700">Something went wrong</h3>
                    <p className="text-sm text-red-600 mt-2">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    // Empty State
    if (!student || !student.st_id) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center p-6">
                <div className="text-center">
                    <div className="text-6xl mb-4">📚</div>
                    <h3 className="text-xl font-semibold text-gray-700">Student not found</h3>
                    <p className="text-gray-400 mt-2">No student record available for ID: {id}</p>
                    <Link href="/students">
                        <button className="mt-6 px-6 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition">
                            ← Back to Students
                        </button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4 md:p-6">
            <div className="w-full max-w-3xl">
                {/* Back Button */}
                <Link href="/">
                    <button className="mb-4 flex items-center gap-2 text-gray-600 hover:text-orange-500 transition font-medium">
                        <span className="text-xl">←</span> Back to Students
                    </button>
                </Link>

                {/* Student Card */}
                <div className="bg-white rounded-[28px] overflow-hidden border border-orange-200 shadow-xl hover:shadow-2xl transition-all duration-300">
                    {/* Cover Image */}
                    <div className="relative h-64 overflow-hidden">
                        <img
                            src={student.st_imageLink || ''}
                            alt={student.st_name}
                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"

                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                        {/* Roll Number */}
                        <span className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm text-white px-4 py-1.5 rounded-lg text-sm font-semibold">
                            #{student.st_rollno}
                        </span>

                        {/* Status */}
                        <span
                            className={`absolute top-4 right-4 px-4 py-1.5 rounded-full text-xs font-bold backdrop-blur-sm ${student.st_status?.toLowerCase() === "active"
                                ? "bg-emerald-500 text-white"
                                : "bg-red-500 text-white"
                                }`}
                        >
                            ● {student.st_status}
                        </span>
                    </div>

                    {/* Content */}
                    <div className="p-6 md:p-8">
                        {/* Name & Class */}
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-3xl font-bold text-slate-800">
                                    {student.st_name}
                                </h2>
                                <p className="text-orange-500 font-medium mt-1 flex items-center gap-2">
                                    <span>🎓</span> {student.st_class}
                                </p>
                            </div>
                            <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-semibold">
                                ID: {student.st_id}
                            </span>
                        </div>

                        <div className="border-t my-6"></div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Father */}
                            <div className="flex items-center gap-3 p-3 rounded-xl bg-orange-50 border border-orange-100">
                                <div className="w-10 h-10 rounded-xl bg-orange-200 flex items-center justify-center text-xl">
                                    👨
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Father</p>
                                    <p className="font-semibold text-gray-800">{student.st_father}</p>
                                </div>
                            </div>

                            {/* Mother */}
                            <div className="flex items-center gap-3 p-3 rounded-xl bg-pink-50 border border-pink-100">
                                <div className="w-10 h-10 rounded-xl bg-pink-200 flex items-center justify-center text-xl">
                                    👩
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Mother</p>
                                    <p className="font-semibold text-gray-800">{student.st_mother}</p>
                                </div>
                            </div>

                            {/* Mobile */}
                            <div className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 border border-blue-100">
                                <div className="w-10 h-10 rounded-xl bg-blue-200 flex items-center justify-center text-xl">
                                    📞
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Mobile</p>
                                    <p className="font-semibold text-gray-800">{student.st_mobile}</p>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-center gap-3 p-3 rounded-xl bg-purple-50 border border-purple-100">
                                <div className="w-10 h-10 rounded-xl bg-purple-200 flex items-center justify-center text-xl">
                                    ✉️
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Email</p>
                                    <p className="font-semibold text-gray-800 truncate">{student.st_email || 'Not provided'}</p>
                                </div>
                            </div>

                            {/* Address - Full Width */}
                            <div className="sm:col-span-2 flex items-start gap-3 p-3 rounded-xl bg-green-50 border border-green-100">
                                <div className="w-10 h-10 rounded-xl bg-green-200 flex items-center justify-center text-xl flex-shrink-0">
                                    📍
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Address</p>
                                    <p className="font-semibold text-gray-800 leading-relaxed">
                                        {student.st_address}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 mt-7">
                            <button className="flex-1 h-12 rounded-xl bg-gradient-to-r from-orange-500 to-orange-400 text-white font-semibold hover:from-orange-600 hover:to-orange-500 transition-all duration-300 shadow-lg shadow-orange-200">
                                ✏️ Edit Profile
                            </button>
                            <button className="flex-1 h-12 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition-all duration-300 shadow-lg shadow-red-200">
                                🗑 Delete Student
                            </button>
                        </div>

                        {/* Meta Info */}
                        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                            <span>Created: {new Date(student.st_created_at).toLocaleDateString()}</span>
                            <span>Updated: {new Date(student.st_updated_at).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}