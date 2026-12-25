import { useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import EmployeeForm from '../components/EmployeeForm'
import { apiRequest } from '../services/api'
import type { Employee, CreateEmployeeRequest } from '../types/employee'
import EmployeeDetails from '../components/EmployeeDetails'
import EmployeeEditForm from '../components/EmployeeEditForm'

function Employees() {
    const [employees, setEmployees] = useState<Employee[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
    const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)

    async function loadEmployees() {
        try {
            setError('')
            const data = await apiRequest<Employee[]>('/employees')
            setEmployees(data)
        } catch (err) {
            setError(
                err instanceof Error ? err.message : 'Failed to load employees',
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadEmployees()
    }, [])

    async function handleCreateEmployee(data: CreateEmployeeRequest) {
        try {
            await apiRequest<Employee>('/employees', {
                method: 'POST',
                body: JSON.stringify(data),
            })

            setShowForm(false)
            await loadEmployees()
        } catch (err) {
            throw err instanceof Error
                ? err
                : new Error('Failed to create employee')
        }
    }

    async function handleUpdateEmployee(data: Partial<Employee>) {
        if (!editingEmployee) return

        await apiRequest<Employee>(`/employees/${editingEmployee.id}`, {
            method: 'PATCH',
            body: JSON.stringify(data),
        })

        setEditingEmployee(null)
        setSelectedEmployee(null)
        await loadEmployees()
    }

    async function handleDeleteEmployee(employee: Employee) {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${employee.firstName} ${employee.lastName}?`,
        )

        if (!confirmed) return

        await apiRequest(`/employees/${employee.id}`, {
            method: 'DELETE',
        })

        setSelectedEmployee(null)
        setEditingEmployee(null)
        await loadEmployees()
    }

    return (
        <DashboardLayout>
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Employees
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage your organization's employee records.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(!showForm)}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    {showForm ? 'Close Form' : '+ Add Employee'}
                </button>
            </div>

            {showForm && (
                <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="mb-5 font-semibold text-slate-900">
                        Create New Employee
                    </h2>

                    <EmployeeForm
                        onSubmit={handleCreateEmployee}
                        onCancel={() => setShowForm(false)}
                    />
                </div>
            )}

            {selectedEmployee && (
                <div className="mb-6">
                    <EmployeeDetails
                        employee={selectedEmployee}
                        onClose={() => setSelectedEmployee(null)}
                    />
                </div>
            )}

            {editingEmployee && (
                <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="mb-5 font-semibold text-slate-900">
                        Edit Employee
                    </h2>

                    <EmployeeEditForm
                        employee={editingEmployee}
                        onSubmit={handleUpdateEmployee}
                        onCancel={() => setEditingEmployee(null)}
                    />
                </div>
            )}

            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
                    <h2 className="font-semibold text-slate-900">
                        Employee List
                    </h2>

                    <span className="text-sm text-slate-500">
                        {employees.length} employees
                    </span>
                </div>

                {loading ? (
                    <p className="p-6 text-sm text-slate-500">
                        Loading employees...
                    </p>
                ) : error ? (
                    <p className="p-6 text-sm text-red-600">{error}</p>
                ) : employees.length === 0 ? (
                    <p className="p-6 text-sm text-slate-500">
                        No employees found.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-slate-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Employee Code</th>
                                <th className="px-6 py-3 font-medium">Name</th>
                                <th className="px-6 py-3 font-medium">Department</th>
                                <th className="px-6 py-3 font-medium">Position</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 font-medium">Actions</th>
                            </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                            {employees.map((employee) => (
                                <tr key={employee.id}>
                                    <td className="px-6 py-4 font-medium text-slate-900">
                                        {employee.employeeCode}
                                    </td>
                                    <td className="px-6 py-4 text-slate-700">
                                        {employee.firstName} {employee.lastName}
                                    </td>
                                    <td className="px-6 py-4 text-slate-700">
                                        {employee.department}
                                    </td>
                                    <td className="px-6 py-4 text-slate-700">
                                        {employee.position}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                                            {employee.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedEmployee(employee)}
                                            className="font-medium text-blue-600 hover:text-blue-800"
                                        >
                                            View
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSelectedEmployee(null)
                                                setEditingEmployee(employee)
                                            }}
                                            className="ml-3 font-medium text-amber-600 hover:text-amber-800"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDeleteEmployee(employee)}
                                            className="ml-3 font-medium text-red-600 hover:text-red-800"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}

export default Employees
