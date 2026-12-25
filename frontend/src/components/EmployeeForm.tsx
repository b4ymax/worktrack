
import { useState } from 'react'
import type { CreateEmployeeRequest } from '../types/employee'

interface EmployeeFormProps {
    onSubmit: (data: CreateEmployeeRequest) => Promise<void>
    onCancel: () => void
}

function EmployeeForm({ onSubmit, onCancel }: EmployeeFormProps) {
    const [form, setForm] = useState<CreateEmployeeRequest>({
        employeeCode: '',
        firstName: '',
        lastName: '',
        department: '',
        position: '',
        phone: '',
        email: '',
        password: '',
    })

    const [loading, setLoading] = useState(false)

    function handleChange(
        event: React.ChangeEvent<HTMLInputElement>,
    ) {
        const { name, value } = event.target

        setForm((current) => ({
            ...current,
            [name]: value,
        }))
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setLoading(true)

        try {
            await onSubmit(form)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {[
                { name: 'employeeCode', label: 'Employee Code' },
                { name: 'firstName', label: 'First Name' },
                { name: 'lastName', label: 'Last Name' },
                { name: 'department', label: 'Department' },
                { name: 'position', label: 'Position' },
                { name: 'phone', label: 'Phone Number' },
                { name: 'email', label: 'Email Address' },
                { name: 'password', label: 'Password' },
            ].map((field) => (
                <div key={field.name}>
                    <label className="mb-1 block text-sm font-medium text-slate-700">
                        {field.label}
                    </label>

                    <input
                        name={field.name}
                        type={field.name === 'password' ? 'password' : 'text'}
                        value={form[field.name as keyof CreateEmployeeRequest] ?? ''}
                        onChange={handleChange}
                        required={field.name !== 'phone'}
                        className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
                    />
                </div>
            ))}

            <div className="flex justify-end gap-3 pt-2">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg border px-4 py-2 text-slate-600 hover:bg-slate-50"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? 'Saving...' : 'Create Employee'}
                </button>
            </div>
        </form>
    )
}

export default EmployeeForm
