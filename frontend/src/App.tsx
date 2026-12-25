import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Employees from './pages/Employees'

function App() {
  const isAuthenticated = !!sessionStorage.getItem('accessToken')

  return (
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
            path="/dashboard"
            element={
              isAuthenticated ? <Dashboard /> : <Navigate to="/login" replace />
            }
        />

        <Route
            path="/employees"
            element={
              isAuthenticated ? <Employees /> : <Navigate to="/login" replace />
            }
        />

        <Route
            path="*"
            element={
              <Navigate
                  to={isAuthenticated ? '/dashboard' : '/login'}
                  replace
              />
            }
        />
      </Routes>
  )
}

export default App