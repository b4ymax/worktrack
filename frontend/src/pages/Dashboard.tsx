import DashboardLayout from '../layouts/DashboardLayout'

function Dashboard() {
    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">
                    Overview
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Welcome to your WorkTrack administration dashboard.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">
                        Total Employees
                    </p>
                    <p className="mt-3 text-3xl font-bold text-slate-900">—</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">
                        Present Today
                    </p>
                    <p className="mt-3 text-3xl font-bold text-green-600">—</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">
                        Not Yet Clocked In
                    </p>
                    <p className="mt-3 text-3xl font-bold text-amber-600">—</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">
                        Inactive Employees
                    </p>
                    <p className="mt-3 text-3xl font-bold text-red-600">—</p>
                </div>
            </div>

            {/* Recent Attendance */}
            <div className="mt-8 rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 px-6 py-5">
                    <h2 className="font-semibold text-slate-900">
                        Recent Attendance
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Latest employee clock-in and clock-out records.
                    </p>
                </div>

                <div className="p-6 text-center text-sm text-slate-500">
                    Attendance records will appear here.
                </div>
            </div>
        </DashboardLayout>
    )
}

export default Dashboard