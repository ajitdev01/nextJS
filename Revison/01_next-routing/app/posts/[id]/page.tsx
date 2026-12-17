
export default async function Page({ params }) {
  const { id } = await params;

  console.log(id);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080d16] p-6">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#101a29] p-10 text-center shadow-2xl">

        <span className="rounded-full bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-400">
          Dynamic Route
        </span>

        <h1 className="mt-8 text-5xl font-extrabold text-white">
          User ID
        </h1>

        <div className="mt-6 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-5">
          <p className="break-all text-3xl font-bold text-cyan-400">
            {id}
          </p>
        </div>

        <p className="mt-6 text-sm text-slate-400">
          Dynamic route parameter fetched successfully.
        </p>

      </div>
    </main>
  );
}
