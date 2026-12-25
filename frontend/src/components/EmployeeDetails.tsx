
import type { Employee } from '../types/employee'

interface EmployeeDetailsProps {
    employee: Employee
    onClose: () => void
}

function EmployeeDetails({ employee, onClose }: EmployeeDetailsProps) {
    const fields = [
        { label: 'Employee Code', value: employee.employeeCode },
        { label: 'First Name', value: employee.firstName },
        { label: 'Last Name', value: employee.lastName },
        { label: 'Department', value: employee.department },
        { label: 'Position', value: employee.position },
        { label: 'Phone', value: employee.phone || '-' },
        { label: 'Status', value: employee.status },
    ]

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">
                    Employee Details
                </h2>

                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg border px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
                >
                    Close
                </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                {fields.map((field) => (
                    <div key={field.label}>
                        <p className="text-sm text-slate-500">{field.label}</p>
                        <p className="mt-1 font-medium text-slate-900">
                            {field.value}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default EmployeeDetails
