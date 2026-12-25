export interface AttendanceEmployee {
    id: number
    employeeCode: string
    firstName: string
    lastName: string
    department: string
    position: string
}

export interface Attendance {
    id: number
    attendanceDate: string
    clockInAt: string | null
    clockInPhotoUrl: string | null
    clockOutAt: string | null
    clockOutPhotoUrl: string | null
    workingMinutes: number | null
    employee: AttendanceEmployee
}