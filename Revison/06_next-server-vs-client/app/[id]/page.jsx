export default async function page({params}){

    const {id} = await params;

    async function getUser(id){
        const api = `https://dummyjson.com/users/${id}`;

        const response = await fetch(api);
        const data = await response.json();

        console.log(data);
        return data;
    }
    const user = await getUser(id);
    return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-blue-600">
              Dashboard / Users
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              User Profile
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              View and manage user information.
            </p>
          </div>

          <button className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700">
            Edit Profile
          </button>
        </div>

        {/* Profile Card */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Cover */}
          <div className="h-36 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600" />

          {/* Profile Info */}
          <div className="px-6 pb-6 md:px-8">
            <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-wrap items-end gap-4">
              

                <div className="pb-1">
                  <h2 className="text-xl font-bold text-slate-900">
                    {user.firstName} {user.lastName}
                  </h2>
                  <p className="text-sm text-slate-500">
                    @{user.username}
                  </p>
                </div>
              </div>

              <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Active User
              </span>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                { label: "Age", value: `${user.age} Years` },
                { label: "Gender", value: user.gender },
                { label: "Blood Group", value: user.bloodGroup },
                { label: "Eye Color", value: user.eyeColor },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                >
                  <p className="text-xs font-medium text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-2 text-lg font-bold text-slate-900">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Personal Information */}
            <div className="mt-8">
              <h3 className="text-base font-bold text-slate-900">
                Personal Information
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Basic details associated with this account.
              </p>

              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ["First Name", user.firstName],
                  ["Last Name", user.lastName],
                  ["Maiden Name", user.maidenName],
                  ["Username", user.username],
                  ["Email Address", user.email],
                  ["Phone Number", user.phone],
                  ["Date of Birth", user.birthDate],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs font-medium text-slate-400">
                      {label}
                    </p>
                    <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Physical Information */}
            <div className="mt-8 border-t border-slate-100 pt-7">
              <h3 className="text-base font-bold text-slate-900">
                Physical Information
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-slate-100 p-4">
                  <p className="text-xs text-slate-500">Height</p>
                  <p className="mt-2 text-xl font-bold text-slate-900">
                    {user.height} <span className="text-sm font-medium text-slate-400">cm</span>
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 p-4">
                  <p className="text-xs text-slate-500">Weight</p>
                  <p className="mt-2 text-xl font-bold text-slate-900">
                    {user.weight} <span className="text-sm font-medium text-slate-400">kg</span>
                  </p>
                </div>

                <div className="col-span-2 rounded-xl border border-slate-100 p-4 md:col-span-1">
                  <p className="text-xs text-slate-500">Eye Color</p>
                  <p className="mt-2 text-xl font-bold text-slate-900">
                    {user.eyeColor}
                  </p>
                </div>
              </div>
            </div>

            {/* Account Security */}
            <div className="mt-8 rounded-xl border border-amber-100 bg-amber-50 p-4">
              <p className="text-sm font-semibold text-amber-900">
                Account Security
              </p>
              <p className="mt-1 text-sm text-amber-800">
                Password is hidden for security reasons. Never expose user
                passwords in a profile UI.
              </p>
            </div>

          </div>
        </section>

        <p className="mt-5 text-center text-xs text-slate-400">
          User Profile Management · Demo Interface
        </p>
      </div>
    </main>
  );
}
