import { useEffect, useState } from 'react'
import { apiRequest } from '../services/api'
import type { Attendance } from '../types/attendance'

function EmployeeDashboard() {
    const [records, setRecords] = useState<Attendance[]>([])
    const [loading, setLoading] = useState(true)
    const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const today = new Date().toLocaleDateString('en-CA', {
        timeZone: 'Asia/Jakarta',
    })

    const todayAttendance = records.find(
        (record) =>
            new Date(record.attendanceDate).toLocaleDateString('en-CA', {
                timeZone: 'Asia/Jakarta',
            }) === today,
    )

    const hasClockedIn = !!todayAttendance?.clockInAt
    const hasClockedOut = !!todayAttendance?.clockOutAt

    async function loadAttendance() {
        const data = await apiRequest<Attendance[]>('/attendance/my')
        setRecords(data)
        setLoading(false)
    }

    async function handleClockIn() {
        if (!selectedPhoto) {
            setError('Please select an attendance photo first.')
            return
        }

        setError('')
        setMessage('')
        setSubmitting(true)

        try {
            const formData = new FormData()
            formData.append('photo', selectedPhoto)

            await apiRequest('/attendance/clock-in', {
                method: 'POST',
                body: formData,
            })

            setSelectedPhoto(null)
            await loadAttendance()

            setMessage('Clock in successful!')
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : 'Clock in failed. Please try again.',
            )
        } finally {
            setSubmitting(false)
        }
    }

    async function handleClockOut() {
        if (!selectedPhoto) {
            setError('Please select an attendance photo first.')
            return
        }

        setError('')
        setMessage('')
        setSubmitting(true)

        try {
            const formData = new FormData()
            formData.append('photo', selectedPhoto)

            await apiRequest('/attendance/clock-out', {
                method: 'POST',
                body: formData,
            })

            setSelectedPhoto(null)
            await loadAttendance()

            setMessage('Clock out successful!')
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : 'Clock out failed. Please try again.',
            )
        } finally {
            setSubmitting(false)
        }
    }

    useEffect(() => {
        loadAttendance()
    }, [])

    return (
        <main className="min-h-screen bg-slate-100 p-8">
            <div className="mx-auto max-w-5xl">
                <h1 className="text-3xl font-bold text-slate-900">
                    Employee Dashboard
                </h1>

                <p className="mt-2 text-slate-600">
                    Welcome to WorkTrack. Manage your daily attendance here.
                </p>

                <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-semibold text-slate-900">
                        Daily Attendance
                    </h2>

                    <div className="mt-3">
                        <p className="text-sm font-medium text-slate-700">
                            Today's Status:
                        </p>

                        <p className="mt-1 font-semibold text-blue-600">
                            {hasClockedOut
                                ? 'Completed'
                                : hasClockedIn
                                    ? 'Currently Working'
                                    : 'Not Clocked In'}
                        </p>
                    </div>

                    <div className="mt-4">
                        {message && (
                            <p className="mb-3 text-sm font-medium text-green-600">
                                {message}
                            </p>
                        )}

                        {error && (
                            <p className="mb-3 text-sm font-medium text-red-600">
                                {error}
                            </p>
                        )}

                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Attendance Photo
                        </label>

                        <input
                            type="file"
                            accept="image/*"
                            capture="user"
                            onChange={(event) =>
                                setSelectedPhoto(event.target.files?.[0] ?? null)
                            }
                            className="block w-full text-sm text-slate-600"
                        />

                        <button
                            type="button"
                            onClick={handleClockIn}
                            disabled={!selectedPhoto || hasClockedIn || submitting}
                            className="mt-4 rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Clock In
                        </button>

                        <button
                            type="button"
                            onClick={handleClockOut}
                            disabled={!selectedPhoto || !hasClockedIn || hasClockedOut || submitting}
                            className="ml-3 mt-4 rounded-lg bg-orange-600 px-5 py-2 font-semibold text-white hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Clock Out
                        </button>

                        {selectedPhoto && (
                            <p className="mt-2 text-sm text-green-600">
                                Selected: {selectedPhoto.name}
                            </p>
                        )}
                    </div>
                </div>

                <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-semibold text-slate-900">
                        My Attendance History
                    </h2>

                    {loading ? (
                        <p className="mt-4 text-slate-500">
                            Loading attendance...
                        </p>
                    ) : records.length === 0 ? (
                        <p className="mt-4 text-slate-500">
                            No attendance records found.
                        </p>
                    ) : (
                        <div className="mt-4 space-y-4">
                            {records.map((record) => (
                                <div
                                    key={record.id}
                                    className="rounded-lg border border-slate-200 p-4"
                                >
                                    <p className="font-semibold text-slate-900">
                                        {new Date(record.attendanceDate).toLocaleDateString()}
                                    </p>

                                    <p className="mt-2 text-sm text-slate-600">
                                        Clock In:{' '}
                                        {record.clockInAt
                                            ? new Date(record.clockInAt).toLocaleTimeString()
                                            : '-'}
                                    </p>

                                    {record.clockInPhotoUrl && (
                                        <img
                                            src={`http://localhost:3000${record.clockInPhotoUrl}`}
                                            alt="Clock in"
                                            className="mt-2 h-24 w-24 rounded-lg object-cover"
                                        />
                                    )}

                                    <p className="mt-2 text-sm text-slate-600">
                                        Clock Out:{' '}
                                        {record.clockOutAt
                                            ? new Date(record.clockOutAt).toLocaleTimeString()
                                            : '-'}
                                    </p>

                                    {record.clockOutPhotoUrl && (
                                        <img
                                            src={`http://localhost:3000${record.clockOutPhotoUrl}`}
                                            alt="Clock out"
                                            className="mt-2 h-24 w-24 rounded-lg object-cover"
                                        />
                                    )}

                                    {record.workingMinutes !== null && (
                                        <p className="mt-2 text-sm font-medium text-slate-700">
                                            Working Duration: {Math.floor(record.workingMinutes / 60)}h {record.workingMinutes % 60}m
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </main>
    )
}

export default EmployeeDashboard