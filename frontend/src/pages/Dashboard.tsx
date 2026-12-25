
import { useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import { apiRequest } from '../services/api'
import type { Employee } from '../types/employee'
import type { Attendance } from '../types/attendance'

export default function Dashboard() {
    const [employees, setEmployees] = useState<Employee[]>([])
    const [attendances, setAttendances] = useState<Attendance[]>([])
    const [todayAttendances, setTodayAttendances] = useState<Attendance[]>([])
    const [selectedDate, setSelectedDate] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    async function loadEmployees() {
        const data = await apiRequest<Employee[]>('/employees')
        setEmployees(data)
    }

    async function loadAttendances(date = selectedDate) {
        const params = new URLSearchParams()

        if (date) {
            params.append('date', date)
        }

        const data = await apiRequest<Attendance[]>(
            `/attendance?${params.toString()}`,
        )

        setAttendances(data)

        const today = new Date().toLocaleDateString('en-CA', {
            timeZone: 'Asia/Jakarta',
        })

        const todayData = await apiRequest<Attendance[]>(
            `/attendance?date=${today}`,
        )

        setTodayAttendances(todayData)
    }

    async function refreshDashboard(date = selectedDate) {
        setLoading(true)
        setError('')

        try {
            await Promise.all([
                loadEmployees(),
                loadAttendances(date),
            ])
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Failed to load dashboard data.',
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        refreshDashboard()
    }, [])

    const inactiveEmployees = employees.filter(
        (employee) => employee.status === 'INACTIVE',
    ).length

    const activeEmployees = employees.filter(
        (employee) => employee.status === 'ACTIVE',
    ).length

    const today = new Date().toLocaleDateString('en-CA', {
        timeZone: 'Asia/Jakarta',
    })

    const presentToday = todayAttendances.filter(
        (attendance) => attendance.clockInAt,
    ).length

    const notYetClockedIn = Math.max(
        activeEmployees - presentToday,
        0,
    )

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {error && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {error}
                    </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">
                            Overview
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Welcome to your WorkTrack administration dashboard.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => refreshDashboard()}
                        disabled={loading}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                        {loading ? 'Refreshing...' : 'Refresh Dashboard'}
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-xl border border-slate-200 bg-white p-5">
                        <p className="text-sm font-medium text-slate-500">
                            Total Employees
                        </p>
                        <p className="mt-2 text-3xl font-bold text-slate-900">
                            {loading ? '...' : employees.length}
                        </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-5">
                        <p className="text-sm font-medium text-slate-500">
                            Present Today
                        </p>
                        <p className="mt-2 text-3xl font-bold text-green-600">
                            {loading ? '...' : presentToday}
                        </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-5">
                        <p className="text-sm font-medium text-slate-500">
                            Not Yet Clocked In
                        </p>
                        <p className="mt-2 text-3xl font-bold text-orange-500">
                            {loading ? '...' : notYetClockedIn}
                        </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-5">
                        <p className="text-sm font-medium text-slate-500">
                            Inactive Employees
                        </p>
                        <p className="mt-2 text-3xl font-bold text-red-500">
                            {loading ? '...' : inactiveEmployees}
                        </p>
                    </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">
                            Recent Attendance
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            View employee attendance records.
                        </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(event) =>
                                setSelectedDate(event.target.value)
                            }
                            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        />

                        <button
                            type="button"
                            onClick={() => refreshDashboard()}
                            disabled={loading}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            Apply Filter
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setSelectedDate('')
                                refreshDashboard('')
                            }}
                            disabled={loading}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                        >
                            Clear
                        </button>
                    </div>

                    <div className="mt-5 overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-4 py-3">Employee</th>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3">Clock In</th>
                                <th className="px-4 py-3">Clock Out</th>
                                <th className="px-4 py-3">Duration</th>
                                <th className="px-4 py-3">Photos</th>
                            </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-4 py-8 text-center text-slate-500"
                                    >
                                        Loading attendance...
                                    </td>
                                </tr>
                            ) : attendances.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-4 py-8 text-center text-slate-500"
                                    >
                                        No attendance records found.
                                    </td>
                                </tr>
                            ) : (
                                attendances.map((attendance) => (
                                    <tr key={attendance.id}>
                                        <td className="px-4 py-3">
                                            <p className="font-medium text-slate-900">
                                                {attendance.employee.firstName}{' '}
                                                {attendance.employee.lastName}
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                {attendance.employee.employeeCode}
                                            </p>
                                        </td>

                                        <td className="px-4 py-3 text-slate-600">
                                            {new Date(
                                                attendance.attendanceDate,
                                            ).toLocaleDateString()}
                                        </td>

                                        <td className="px-4 py-3 text-slate-600">
                                            {attendance.clockInAt
                                                ? new Date(
                                                    attendance.clockInAt,
                                                ).toLocaleTimeString()
                                                : '-'}
                                        </td>

                                        <td className="px-4 py-3 text-slate-600">
                                            {attendance.clockOutAt
                                                ? new Date(
                                                    attendance.clockOutAt,
                                                ).toLocaleTimeString()
                                                : '-'}
                                        </td>

                                        <td className="px-4 py-3 text-slate-600">
                                            {attendance.workingMinutes !== null
                                                ? `${Math.floor(attendance.workingMinutes / 60)}h ${attendance.workingMinutes % 60}m`
                                                : '-'}
                                        </td>

                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                                {attendance.clockInPhotoUrl && (
                                                    <a
                                                        href={`http://localhost:3000${attendance.clockInPhotoUrl}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                    >
                                                        <img
                                                            src={`http://localhost:3000${attendance.clockInPhotoUrl}`}
                                                            alt="Clock-in"
                                                            className="h-12 w-12 rounded-lg object-cover"
                                                        />
                                                    </a>
                                                )}

                                                {attendance.clockOutPhotoUrl && (
                                                    <a
                                                        href={`http://localhost:3000${attendance.clockOutPhotoUrl}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                    >
                                                        <img
                                                            src={`http://localhost:3000${attendance.clockOutPhotoUrl}`}
                                                            alt="Clock-out"
                                                            className="h-12 w-12 rounded-lg object-cover"
                                                        />
                                                    </a>
                                                )}

                                                {!attendance.clockInPhotoUrl &&
                                                    !attendance.clockOutPhotoUrl &&
                                                    '-'}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
