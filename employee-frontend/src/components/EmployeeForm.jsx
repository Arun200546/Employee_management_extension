import { useState, useEffect } from 'react';
import { DEPARTMENTS, DEPARTMENT_DESIGNATIONS } from '../constants/departments';

const EMPTY_FORM = {
  employeeId: '',
  fullName: '',
  email: '',
  phone: '',
  department: '',
  designation: '',
  salary: '',
  joiningDate: '',
  status: 'ACTIVE',
};

const NAME_REGEX = /^[\p{L} ]+$/u;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;

export default function EmployeeForm({
  initialValues,
  onSubmit,
  submitLabel = 'Save Employee',
  submitting = false,
  serverError = '',
  serverValidationErrors = {},
  onCancel,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [clientErrors, setClientErrors] = useState({});

  const isEditMode = Boolean(initialValues?.id);

  useEffect(() => {
    if (initialValues) {
      setForm({
        employeeId: initialValues.employeeId || '',
        fullName: initialValues.fullName || '',
        email: initialValues.email || '',
        phone: initialValues.phone || '',
        department: initialValues.department || '',
        designation: initialValues.designation || '',
        salary: initialValues.salary != null ? String(initialValues.salary) : '',
        joiningDate: initialValues.joiningDate || '',
        status: initialValues.status || 'ACTIVE',
      });
    }
  }, [initialValues]);

  const mergedErrors = { ...clientErrors, ...serverValidationErrors };
  const availableDesignations = form.department
    ? DEPARTMENT_DESIGNATIONS[form.department] || []
    : [];

  function clearFieldError(field) {
    if (clientErrors[field]) {
      setClientErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    if (name === 'department') {
      setForm((prev) => ({ ...prev, department: value, designation: '' }));
      clearFieldError('department');
      clearFieldError('designation');
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name);
  }

  function validate() {
    const errors = {};
    const trimmedName = form.fullName.trim();
    if (!trimmedName) {
      errors.fullName = 'Full name is required';
    } else if (!NAME_REGEX.test(trimmedName)) {
      errors.fullName = 'Full name must contain only letters and spaces';
    }

    const trimmedEmail = form.email.trim();
    if (!trimmedEmail) {
      errors.email = 'Email is required';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Email must be valid';
    }

    const trimmedPhone = form.phone.trim();
    if (!trimmedPhone) {
      errors.phone = 'Phone is required';
    } else if (!PHONE_REGEX.test(trimmedPhone)) {
      errors.phone = 'Phone must be exactly 10 digits';
    }

    if (!form.department || !DEPARTMENTS.includes(form.department)) {
      errors.department = 'Please select a valid department';
    }

    if (!form.designation || !availableDesignations.includes(form.designation)) {
      errors.designation = 'Please select a valid designation';
    }

    const numericSalary = Number(form.salary);
    if (!form.salary || Number.isNaN(numericSalary) || numericSalary <= 0) {
      errors.salary = 'Salary must be a positive number';
    }

    if (!form.joiningDate) {
      errors.joiningDate = 'Joining date is required';
    }

    if (!form.status) {
      errors.status = 'Employment status is required';
    }

    return errors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setClientErrors(errors);
      return;
    }
    setClientErrors({});
    onSubmit({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      department: form.department,
      designation: form.designation,
      salary: Number(form.salary),
      joiningDate: form.joiningDate,
      status: form.status,
    });
  }

  const inputClass = (field) =>
    `mt-1 block w-full rounded-md border px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
      mergedErrors[field] ? 'border-red-500' : 'border-slate-300'
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {serverError && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="employeeId" className="block text-sm font-medium text-slate-700">
            Employee ID
          </label>
          <input
            id="employeeId"
            name="employeeId"
            type="text"
            readOnly
            disabled
            value={isEditMode ? form.employeeId : 'Auto-generated (e.g. EMP-000001)'}
            className="mt-1 block w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 font-mono cursor-not-allowed"
          />
        </div>

        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-slate-700">
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange}
            placeholder="e.g. Alice Johnson"
            className={inputClass('fullName')}
          />
          {mergedErrors.fullName && (
            <p className="mt-1 text-xs text-red-600">{mergedErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="alice@example.com"
            className={inputClass('email')}
          />
          {mergedErrors.email && (
            <p className="mt-1 text-xs text-red-600">{mergedErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
            Phone (10 digits) *
          </label>
          <input
            id="phone"
            name="phone"
            type="text"
            inputMode="numeric"
            maxLength={10}
            value={form.phone}
            onChange={handleChange}
            placeholder="9876543210"
            className={inputClass('phone')}
          />
          {mergedErrors.phone && (
            <p className="mt-1 text-xs text-red-600">{mergedErrors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="department" className="block text-sm font-medium text-slate-700">
            Department *
          </label>
          <select
            id="department"
            name="department"
            value={form.department}
            onChange={handleChange}
            className={`${inputClass('department')} bg-white`}
          >
            <option value="">Select Department</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {mergedErrors.department && (
            <p className="mt-1 text-xs text-red-600">{mergedErrors.department}</p>
          )}
        </div>

        <div>
          <label htmlFor="designation" className="block text-sm font-medium text-slate-700">
            Designation *
          </label>
          <select
            id="designation"
            name="designation"
            value={form.designation}
            onChange={handleChange}
            disabled={!form.department}
            className={`${inputClass('designation')} ${
              !form.department ? 'bg-slate-50 text-slate-400 cursor-not-allowed' : 'bg-white'
            }`}
          >
            <option value="">
              {form.department ? 'Select Designation' : 'Select a department first'}
            </option>
            {availableDesignations.map((desig) => (
              <option key={desig} value={desig}>
                {desig}
              </option>
            ))}
          </select>
          {mergedErrors.designation && (
            <p className="mt-1 text-xs text-red-600">{mergedErrors.designation}</p>
          )}
        </div>

        <div>
          <label htmlFor="salary" className="block text-sm font-medium text-slate-700">
            Salary *
          </label>
          <input
            id="salary"
            name="salary"
            type="number"
            step="0.01"
            min="0.01"
            value={form.salary}
            onChange={handleChange}
            placeholder="75000.00"
            className={inputClass('salary')}
          />
          {mergedErrors.salary && (
            <p className="mt-1 text-xs text-red-600">{mergedErrors.salary}</p>
          )}
        </div>

        <div>
          <label htmlFor="joiningDate" className="block text-sm font-medium text-slate-700">
            Joining Date *
          </label>
          <input
            id="joiningDate"
            name="joiningDate"
            type="date"
            value={form.joiningDate}
            onChange={handleChange}
            className={inputClass('joiningDate')}
          />
          {mergedErrors.joiningDate && (
            <p className="mt-1 text-xs text-red-600">{mergedErrors.joiningDate}</p>
          )}
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-slate-700">
            Employment Status *
          </label>
          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
            className={`${inputClass('status')} bg-white`}
          >
            <option value="ACTIVE">ACTIVE</option>
            <option value="INACTIVE">INACTIVE</option>
          </select>
          {mergedErrors.status && (
            <p className="mt-1 text-xs text-red-600">{mergedErrors.status}</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="px-4 py-2 text-sm font-medium text-white bg-[#2563EB] rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
