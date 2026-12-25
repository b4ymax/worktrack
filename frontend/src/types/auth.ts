export interface LoginRequest {
    email: string
    password: string
}

export interface AuthUser {
    id: number
    email: string
    role: 'HR' | 'EMPLOYEE'
    employeeId: number | null
}

export interface LoginResponse {
    accessToken: string
    user: AuthUser
}

export interface CurrentUserResponse {
    userId: number
    role: 'HR' | 'EMPLOYEE'
}