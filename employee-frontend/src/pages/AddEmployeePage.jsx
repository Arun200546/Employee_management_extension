import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { employeeApi, extractApiError } from '../services/employeeApi';

export default function AddEmployeePage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  async function handleSubmit(payload) {
    setSubmitting(true);
    setServerError('');
    setValidationErrors({});
    try {
      await employeeApi.create(payload);
      navigate('/employees');
    } catch (err) {
      const parsed = extractApiError(err);
      setServerError(parsed.message);
      setValidationErrors(parsed.validationErrors);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Add Employee</h1>
        <p className="text-sm text-slate-500">Create a new employee record</p>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <EmployeeForm
          onSubmit={handleSubmit}
          submitLabel="Create Employee"
          submitting={submitting}
          serverError={serverError}
          serverValidationErrors={validationErrors}
          onCancel={() => navigate('/employees')}
        />
      </div>
    </div>
  );
}

