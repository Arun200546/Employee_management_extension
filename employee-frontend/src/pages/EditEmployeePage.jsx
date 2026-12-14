import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { employeeApi, extractApiError } from '../services/employeeApi';

export default function EditEmployeePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [validationErrors, setValidationErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setLoadError('');
      try {
        const data = await employeeApi.getById(id);
        if (active) setEmployee(data);
      } catch (err) {
        if (active) setLoadError(extractApiError(err).message);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [id]);

  async function handleSubmit(payload) {
    setSubmitting(true);
    setServerError('');
    setValidationErrors({});
    setSuccessMessage('');
    try {
      const updated = await employeeApi.update(id, payload);
      setEmployee(updated);
      setSuccessMessage('Employee updated successfully.');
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
        <h1 className="text-2xl font-semibold text-slate-900">Edit Employee</h1>
        <p className="text-sm text-slate-500">Update employee information</p>
      </div>

      {loading ? (
        <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-500">
          Loading employee details...
        </div>
      ) : loadError ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 space-y-3">
          <p className="text-sm text-red-700">{loadError}</p>
          <button
            type="button"
            onClick={() => navigate('/employees')}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50"
          >
            Back to Employees
          </button>
        </div>
      ) : (
        <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
          {successMessage && (
            <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {successMessage}
            </div>
          )}

          <EmployeeForm
            initialValues={employee}
            onSubmit={handleSubmit}
            submitLabel="Update Employee"
            submitting={submitting}
            serverError={serverError}
            serverValidationErrors={validationErrors}
            onCancel={() => navigate('/employees')}
          />
        </div>
      )}
    </div>
  );
}

