// export default  async function path({params}){
//     const response = await params;
//     console.log(response)

//     return (
//         <>
        
//         <h1>path : {response.path.join('/')}</h1>
//         </>
//     )
// }








export default async function Page({ params }) {
  const response = await params;
  const fullPath = response.path.join('/');

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080d16] px-5 py-16">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative w-full max-w-2xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-cyan-400">
            Next.js Dynamic Routing
          </span>

          <h1 className="mt-7 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Catch All <span className="text-cyan-400">Routes</span>
          </h1>

          <p className="mt-4 text-slate-400">
            Explore your dynamic URL segments.
          </p>
        </div>

        {/* Main Card */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#101a29]/90 shadow-2xl shadow-black/40">

          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
            </div>

            <span className="text-xs font-medium text-slate-500">
              page.jsx
            </span>
          </div>

          <div className="p-6 sm:p-9">

            <p className="text-sm font-medium text-slate-400">
              Current URL Path
            </p>

            <div className="mt-4 break-all rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-5">
              <span className="text-sm text-cyan-500">/</span>
              <span className="text-lg font-bold text-cyan-300">
                {fullPath}
              </span>
            </div>

            <div className="mt-8">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold text-white">
                  Path Segments
                </h2>
                <span className="rounded-lg bg-white/5 px-3 py-1 text-xs text-slate-400">
                  {response.path.length} Segments
                </span>
              </div>

              <div className="space-y-3">
                {response.path.map((segment, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition hover:border-cyan-400/30 hover:bg-cyan-400/5"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
                      {index + 1}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-slate-500">
                        Segment {index + 1}
                      </p>
                      <p className="break-all font-semibold text-white">
                        {segment}
                      </p>
                    </div>

                    <span className="text-xs text-emerald-400">
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 bg-white/[0.02] px-6 py-4">
            <p className="text-center text-xs text-slate-500">
              Powered by Next.js App Router
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}
