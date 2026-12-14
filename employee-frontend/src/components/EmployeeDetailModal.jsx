import { X } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function EmployeeDetailModal({ employee, onClose }) {
  if (!employee) return null;

  const details = [
    { label: 'Employee ID', value: employee.employeeId },
    { label: 'Full Name', value: employee.fullName },
    { label: 'Email', value: employee.email },
    { label: 'Phone', value: employee.phone },
    { label: 'Department', value: employee.department },
    { label: 'Designation', value: employee.designation },
    {
      label: 'Salary',
      value: employee.salary != null ? `$${Number(employee.salary).toLocaleString()}` : '-',
    },
    { label: 'Joining Date', value: employee.joiningDate || '-' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="bg-white rounded-lg border border-slate-200 shadow-lg max-w-lg w-full">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Employee Details</h3>
            <p className="text-xs text-slate-500">Database ID: {employee.id}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Status</span>
            <StatusBadge status={employee.status} />
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            {details.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-medium text-slate-500">{item.label}</dt>
                <dd className="mt-0.5 text-sm text-slate-900 break-words">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

