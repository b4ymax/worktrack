import { useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import { apiRequest } from '../services/api'
import type { Attendance } from '../types/attendance'

function AttendancePage() {
    const [records, setRecords] = useState<Attendance[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [date, setDate] = useState('')

    async function loadAttendance() {
        setError('')
        setLoading(true)

        const params = new URLSearchParams()

        if (search) params.append('search', search)
        if (date) params.append('date', date)

        const data = await apiRequest<Attendance[]>(
            `/attendance?${params.toString()}`,
        )

        setRecords(data)
        setLoading(false)
    }

    useEffect(() => {
        loadAttendance()
    }, [])

    return (
        <DashboardLayout>
            <div>
                <h1 className="text-2xl font-bold text-slate-900">
                    Attendance
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Monitor employee clock-in and clock-out records.
                </p>

                <div className="mt-6 rounded-xl border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-200 px-6 py-5">
                        <h2 className="font-semibold text-slate-900">
                            Attendance Records
                        </h2>

                        <div className="mt-4 flex flex-wrap gap-3">
                            <input
                                type="text"
                                placeholder="Search employee name or code..."
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />

                            <input
                                type="date"
                                value={date}
                                onChange={(event) => setDate(event.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />

                            <button
                                onClick={loadAttendance}
                                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
                            >
                                Apply Filters
                            </button>

                            <button
                                onClick={() => {
                                    setSearch('')
                                    setDate('')
                                }}
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm"
                            >
                                Clear
                            </button>
                        </div>
                    </div>

                    {loading ? (
                        <p className="p-6 text-sm text-slate-500">
                            Loading attendance records...
                        </p>
                    ) : error ? (
                        <p className="p-6 text-sm text-red-600">{error}</p>
                    ) : records.length === 0 ? (
                        <p className="p-6 text-sm text-slate-500">
                            No attendance records found.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-slate-500">
                                <tr>
                                    <th className="px-6 py-3 font-medium">Employee</th>
                                    <th className="px-6 py-3 font-medium">Date</th>
                                    <th className="px-6 py-3 font-medium">Clock In</th>
                                    <th className="px-6 py-3 font-medium">Clock Out</th>
                                    <th className="px-6 py-3 font-medium">Clock In Photo</th>
                                    <th className="px-6 py-3 font-medium">Clock Out Photo</th>
                                    <th className="px-6 py-3 font-medium">Working Hours</th>
                                </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">
                                {records.map((record) => (
                                    <tr key={record.id}>
                                        <td className="px-6 py-4">
                                            <p className="font-medium text-slate-900">
                                                {record.employee.firstName}{' '}
                                                {record.employee.lastName}
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                {record.employee.employeeCode}
                                            </p>
                                        </td>

                                        <td className="px-6 py-4 text-slate-700">
                                            {new Date(record.attendanceDate).toLocaleDateString()}
                                        </td>

                                        <td className="px-6 py-4 text-slate-700">
                                            {record.clockInAt
                                                ? new Date(record.clockInAt).toLocaleTimeString()
                                                : '-'}
                                        </td>

                                        <td className="px-6 py-4 text-slate-700">
                                            {record.clockOutAt
                                                ? new Date(record.clockOutAt).toLocaleTimeString()
                                                : '-'}
                                        </td>

                                        <td className="px-6 py-4">
                                            {record.clockInPhotoUrl ? (
                                                <img
                                                    src={`http://localhost:3000${record.clockInPhotoUrl}`}
                                                    alt="Clock in"
                                                    className="h-16 w-16 rounded-lg object-cover"
                                                />
                                            ) : (
                                                '-'
                                            )}
                                        </td>

                                        <td className="px-6 py-4">
                                            {record.clockOutPhotoUrl ? (
                                                <img
                                                    src={`http://localhost:3000${record.clockOutPhotoUrl}`}
                                                    alt="Clock out"
                                                    className="h-16 w-16 rounded-lg object-cover"
                                                />
                                            ) : (
                                                '-'
                                            )}
                                        </td>

                                        <td className="px-6 py-4 text-slate-700">
                                            {record.workingMinutes !== null
                                                ? `${Math.floor(record.workingMinutes / 60)}h ${record.workingMinutes % 60}m`
                                                : '-'}
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    )
}

export default AttendancePage