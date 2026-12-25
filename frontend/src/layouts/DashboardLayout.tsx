import type { ReactNode } from 'react'

interface DashboardLayoutProps {
    children: ReactNode
}

function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <div className="flex min-h-screen bg-slate-100">
            {/* Sidebar */}
            <aside className="hidden w-64 flex-col bg-slate-900 text-white md:flex">
                <div className="border-b border-slate-700 px-6 py-6">
                    <h1 className="text-2xl font-bold">WorkTrack</h1>
                    <p className="mt-1 text-xs text-slate-400">
                        Employee Management
                    </p>
                </div>

                <nav className="flex-1 space-y-2 px-4 py-6">
                    <a
                        href="/dashboard"
                        className="block rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
                    >
                        Overview
                    </a>

                    <a
                        href="/employees"
                        className="block rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
                    >
                        Employees
                    </a>

                    <a
                        href="#"
                        className="block rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
                    >
                        Attendance
                    </a>
                </nav>


                <div className="border-t border-slate-700 px-6 py-4">
                    <p className="text-sm font-medium">HR Administrator</p>
                    <p className="mt-1 text-xs text-slate-400">
                        WorkTrack Admin
                    </p>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
                    <h2 className="text-lg font-semibold text-slate-800">
                        Dashboard
                    </h2>

                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
            HR
          </span>
                </header>

                <main className="flex-1 p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}

export default DashboardLayout