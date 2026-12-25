export interface Employee {
    id: number
    employeeCode: string
    firstName: string
    lastName: string
    department: string
    position: string
    phone: string | null
    status: 'ACTIVE' | 'INACTIVE'
}

export interface CreateEmployeeRequest {
    employeeCode: string
    firstName: string
    lastName: string
    department: string
    position: string
    phone?: string
    email: string
    password: string
}