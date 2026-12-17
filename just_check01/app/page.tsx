// "use client";

// import { useEffect, useState } from "react";

// export default function Page() {
//   const [studnet, setStuddent] = useState([]);
//   useEffect(() => {
//     async function getStd() {
//       // const API = "https://nilam.infinityfree.me/db/Student.php";
//       // const API = "https://jsonplaceholder.typicode.com/users";
//       // const API = "https://nilam.infinityfree.me/db/Student.php/1";
//       const api = 'api/std'

//       const response = await fetch(api);
//       const data = await response.json();

//       // console.log(data);
//       setStuddent(data);
//     }

//     getStd();
//   }, []);

//   return
//     <>
//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//         {studnet.map((std) => (
//           <div
//             key={std.st_id}
//             className="bg-white rounded-3xl overflow-hidden shadow-lg border border-orange-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
//           >
//             {/* Image */}
//             <div className="relative">
//               <img
//                 src={std.st_imageLink}
//                 alt={std.st_name}
//                 className="h-60 w-full object-cover"
//               />

//               {/* Roll */}
//               <span className="absolute top-4 left-4 bg-gray-800 text-white text-xs px-3 py-1 rounded-full font-semibold">
//                 #{std.st_rollno}
//               </span>

//               {/* Status */}
//               <span
//                 className={`absolute top-4 right-4 text-xs px-3 py-1 rounded-full font-semibold ${std.st_status === "Active"
//                   ? "bg-green-100 text-green-700"
//                   : "bg-red-100 text-red-600"
//                   }`}
//               >
//                 ● {std.st_status}
//               </span>
//             </div>

//             {/* Body */}
//             <div className="p-6">

//               <h2 className="text-2xl font-bold text-slate-800">
//                 {std.st_name}
//               </h2>

//               <p className="text-gray-500 mt-1">
//                 🎓 {std.st_class}
//               </p>

//               <div className="mt-5 space-y-3">

//                 <div className="flex items-center gap-3">
//                   <span>👨</span>
//                   <p>{std.st_father}</p>
//                 </div>

//                 <div className="flex items-center gap-3">
//                   <span>👩</span>
//                   <p>{std.st_mother}</p>
//                 </div>

//                 <div className="flex items-center gap-3">
//                   <span>📞</span>
//                   <p>{std.st_mobile}</p>
//                 </div>

//                 <div className="flex items-start gap-3">
//                   <span>📍</span>
//                   <p className="text-sm text-gray-600">
//                     {std.st_address}
//                   </p>
//                 </div>

//               </div>

//               {/* Buttons */}
//               <div className="flex gap-3 mt-6">

//                 <button className="flex-1 bg-gradient-to-r from-orange-500 to-orange-400 hover:from-orange-600 hover:to-orange-500 text-white py-3 rounded-xl font-semibold transition">
//                   👁 View
//                 </button>

//                 <button className="w-12 rounded-xl border hover:bg-slate-100 text-xl">
//                   ✏️
//                 </button>

//                 <button className="w-12 rounded-xl border hover:bg-red-50 text-red-500 text-xl">
//                   🗑
//                 </button>

//               </div>

//             </div>
//           </div>
//         ))}
//       </div>
//     </>


//       }






"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Page() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getStd() {
      try {
        setLoading(true);
        const api = './api/std';
        const response = await fetch(api);

        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }

        const data = await response.json();
        const st = await data.data.students;
        // console.log(data)
        // console.log(st)
        setStudents(st);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getStd();
  }, []);

  // Loading State
  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent"></div>
          <p className="mt-4 text-gray-500 font-medium">Loading students...</p>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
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
  if (students.length === 0) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-xl font-semibold text-gray-700">No students found</h3>
          <p className="text-gray-400 mt-2">No student records available</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Student Directory</h1>
          <p className="text-sm text-gray-500 mt-1">Total: {students.length} students</p>
        </div>
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl font-semibold transition shadow-lg shadow-orange-200">
          + Add Student
        </button>
      </div>

      {/* Student Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 md:gap-6">
        {students.map((std) => (
          <div
            key={std.st_id}
            className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100"
          >
            {/* Image Section */}
            <div className="relative">
              <img
                src={std.st_imageLink || 'https://via.placeholder.com/400x300/FFA500/FFFFFF?text=Student'}
                alt={std.st_name}
                className="h-52 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x300/FFA500/FFFFFF?text=Student';
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

              {/* Roll Number */}
              <span className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full font-semibold">
                #{std.st_rollno}
              </span>

              {/* Status Badge */}
              <span
                className={`absolute top-3 right-3 text-xs px-3 py-1.5 rounded-full font-semibold backdrop-blur-sm ${std.st_status?.toLowerCase() === "active"
                  ? "bg-emerald-500/90 text-white"
                  : "bg-rose-500/90 text-white"
                  }`}
              >
                <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1 ${std.st_status?.toLowerCase() === "active" ? "bg-white" : "bg-white"
                  }`}></span>
                {std.st_status || "Unknown"}
              </span>
            </div>

            {/* Content Section */}
            <div className="p-5">
              {/* Name & Class */}
              <div className="mb-3">
                <h2 className="text-lg font-bold text-gray-800 truncate">
                  {std.st_name}
                </h2>
                <p className="text-sm text-orange-500 font-medium">
                  🎓 {std.st_class}
                </p>
              </div>

              {/* Details Grid */}
              <div className="space-y-2 text-sm border-t border-gray-100 pt-3">
                <div className="flex items-center gap-2 text-gray-600">
                  <span className="text-base">👨</span>
                  <span className="font-medium">Father:</span>
                  <span className="text-gray-700 truncate">{std.st_father}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                  <span className="text-base">👩</span>
                  <span className="font-medium">Mother:</span>
                  <span className="text-gray-700 truncate">{std.st_mother}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                  <span className="text-base">📞</span>
                  <span className="font-medium">Mobile:</span>
                  <span className="text-gray-700">{std.st_mobile}</span>
                </div>

                <div className="flex items-start gap-2 text-gray-600">
                  <span className="text-base mt-0.5">📍</span>
                  <span className="font-medium">Address:</span>
                  <span className="text-gray-700 text-xs leading-relaxed line-clamp-2">
                    {std.st_address}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-4">
                <Link
                  href={`/${std.st_id}`}
                  className="  group flex-1  h-12  flex  items-center  justify-center  gap-2  rounded-xl  bg-gradient-to-r  from-orange-500  via-orange-400  to-orange-500  text-white  font-semibold shadow-lg  shadow-orange-200/70  hover:shadow-xl  hover:shadow-orange-300/70  hover:-translate-y-0.5  active:scale-95  transition-all  duration-300 "
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 group-hover:scale-110 duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5s8.268 2.943 9.542 7c-1.274 4.057-5.065 7-9.542 7S3.732 16.057 2.458 12z"
                    />
                    <circle cx="12" cy="12" r="3" />
                  </svg>

                  <span>View Profile</span>
                </Link>

                <button className="w-10 h-10 rounded-xl border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition flex items-center justify-center text-gray-600 hover:text-blue-600">
                  ✏️
                </button>

                <button className="w-10 h-10 rounded-xl border border-gray-200 hover:bg-red-50 hover:border-red-300 transition flex items-center justify-center text-gray-600 hover:text-red-600">
                  🗑
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}