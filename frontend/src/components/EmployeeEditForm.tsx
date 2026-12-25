
import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Employee } from '../types/employee'

interface EmployeeEditFormProps {
    employee: Employee
    onSubmit: (data: Partial<Employee>) => Promise<void>
    onCancel: () => void
}

function EmployeeEditForm({
                              employee,
                              onSubmit,
                              onCancel,
                          }: EmployeeEditFormProps) {
    const [form, setForm] = useState({
        employeeCode: employee.employeeCode,
        firstName: employee.firstName,
        lastName: employee.lastName,
        department: employee.department,
        position: employee.position,
        phone: employee.phone ?? '',
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.target
        setForm((current) => ({ ...current, [name]: value }))
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setLoading(true)
        setError('')

        try {
            await onSubmit(form)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update employee')
        } finally {
            setLoading(false)
        }
    }

    const fields = [
        { name: 'employeeCode', label: 'Employee Code' },
        { name: 'firstName', label: 'First Name' },
        { name: 'lastName', label: 'Last Name' },
        { name: 'department', label: 'Department' },
        { name: 'position', label: 'Position' },
        { name: 'phone', label: 'Phone Number' },
    ]

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map((field) => (
                <div key={field.name}>
                    <label className="mb-1 block text-sm font-medium text-slate-700">
                        {field.label}
                    </label>
                    <input
                        name={field.name}
                        value={form[field.name as keyof typeof form]}
                        onChange={handleChange}
                        required={field.name !== 'phone'}
                        className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
                    />
                </div>
            ))}

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="flex justify-end gap-3">
                <button type="button" onClick={onCancel} className="rounded-lg border px-4 py-2">
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
                >
                    {loading ? 'Updating...' : 'Save Changes'}
                </button>
            </div>
        </form>
    )
}

export default EmployeeEditForm
