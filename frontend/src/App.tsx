import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Employees from './pages/Employees'
import Attendance from './pages/Attendance'
import EmployeeDashboard from './pages/EmployeeDashboard'

function App() {
    const token = sessionStorage.getItem('accessToken')
    const role = sessionStorage.getItem('userRole')

    return (
        <Routes>
            <Route path="/login" element={<Login />} />

            <Route
                path="/dashboard"
                element={
                    token && role === 'HR'
                        ? <Dashboard />
                        : <Navigate to="/login" replace />
                }
            />

            <Route
                path="/employees"
                element={
                    token && role === 'HR'
                        ? <Employees />
                        : <Navigate to="/login" replace />
                }
            />

            <Route
                path="/attendance"
                element={
                    token && role === 'HR'
                        ? <Attendance />
                        : <Navigate to="/login" replace />
                }
            />

            <Route
                path="/employee-dashboard"
                element={
                    token && role === 'EMPLOYEE'
                        ? <EmployeeDashboard />
                        : <Navigate to="/login" replace />
                }
            />

            <Route
                path="*"
                element={
                    <Navigate
                        to={
                            !token
                                ? '/login'
                                : role === 'HR'
                                    ? '/dashboard'
                                    : '/employee-dashboard'
                        }
                        replace
                    />
                }
            />
        </Routes>
    )
}

export default App