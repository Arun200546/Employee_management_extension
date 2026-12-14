import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { employeeApi, extractApiError } from '../services/employeeApi';
import { performanceApi } from '../services/performanceApi';
import StarRatingInput from '../components/StarRatingInput';

const REVIEW_PERIODS = ['Monthly Review', 'Quarterly Review'];

const RATING_CATEGORIES = [
  { key: 'taskCompletion', label: 'Task Completion (30%)', weight: 0.3 },
  { key: 'workQuality', label: 'Work Quality (30%)', weight: 0.3 },
  { key: 'productivity', label: 'Productivity (20%)', weight: 0.2 },
  { key: 'communication', label: 'Communication (10%)', weight: 0.1 },
  { key: 'teamwork', label: 'Teamwork (10%)', weight: 0.1 },
];

export default function AddPerformanceReviewPage() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loadingEmployees, setLoadingEmployees] = useState(true);

  const [employeeId, setEmployeeId] = useState('');
  const [reviewPeriod, setReviewPeriod] = useState('Monthly Review');
  const [ratings, setRatings] = useState({
    taskCompletion: 0,
    workQuality: 0,
    productivity: 0,
    communication: 0,
    teamwork: 0,
  });
  const [managerFeedback, setManagerFeedback] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    async function loadEmployees() {
      try {
        const data = await employeeApi.getAll();
        setEmployees(data);
      } catch (err) {
        setServerError(extractApiError(err).message);
      } finally {
        setLoadingEmployees(false);
      }
    }
    loadEmployees();
  }, []);

  const allRated = Object.values(ratings).every((val) => val >= 1 && val <= 5);
  const canSubmit = Boolean(employeeId) && allRated && !submitting;

  const weightedRating = allRated
    ? Math.round(
        RATING_CATEGORIES.reduce(
          (sum, cat) => sum + ratings[cat.key] * cat.weight,
          0
        ) * 100
      ) / 100
    : 0;
  const weightedScore = Math.round(weightedRating * 20 * 100) / 100;

  function handleRatingChange(key, value) {
    setRatings((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;

    setSubmitting(true);
    setServerError('');
    setValidationErrors({});
    try {
      await performanceApi.submitReview({
        employeeId: Number(employeeId),
        reviewPeriod,
        taskCompletionScore: ratings.taskCompletion * 20,
        workQualityScore: ratings.workQuality * 20,
        productivityScore: ratings.productivity * 20,
        communicationScore: ratings.communication * 20,
        teamworkScore: ratings.teamwork * 20,
        managerFeedback: managerFeedback.trim(),
        reviewDate: new Date().toISOString().slice(0, 10),
      });
      navigate('/performance');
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
        <h1 className="text-2xl font-semibold text-slate-900">Add Performance Review</h1>
        <p className="text-sm text-slate-500">
          Rate each category from 1 to 5 stars to calculate the overall score
        </p>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {serverError && (
            <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {serverError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="employeeId" className="block text-sm font-medium text-slate-700">
                Employee *
              </label>
              <select
                id="employeeId"
                name="employeeId"
                required
                disabled={loadingEmployees}
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                <option value="">Select an employee</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.fullName} ({emp.employeeId})
                  </option>
                ))}
              </select>
              {validationErrors.employeeId && (
                <p className="mt-1 text-xs text-red-600">{validationErrors.employeeId}</p>
              )}
            </div>

            <div>
              <label htmlFor="reviewPeriod" className="block text-sm font-medium text-slate-700">
                Review Period *
              </label>
              <select
                id="reviewPeriod"
                name="reviewPeriod"
                value={reviewPeriod}
                onChange={(e) => setReviewPeriod(e.target.value)}
                className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                {REVIEW_PERIODS.map((period) => (
                  <option key={period} value={period}>
                    {period}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-slate-100">
            {RATING_CATEGORIES.map((cat) => (
              <StarRatingInput
                key={cat.key}
                label={cat.label}
                value={ratings[cat.key]}
                onChange={(val) => handleRatingChange(cat.key, val)}
              />
            ))}
          </div>

          <div className="rounded-md bg-slate-50 border border-slate-200 p-4 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Live Overall Rating Preview</span>
            {allRated ? (
              <span className="text-base font-semibold text-[#2563EB]">
                {weightedRating}/5 ({weightedScore}/100)
              </span>
            ) : (
              <span className="text-sm text-slate-400">Select all 5 ratings to preview</span>
            )}
          </div>

          <div>
            <label htmlFor="managerFeedback" className="block text-sm font-medium text-slate-700">
              Manager Comments (Optional)
            </label>
            <textarea
              id="managerFeedback"
              name="managerFeedback"
              rows={3}
              value={managerFeedback}
              onChange={(e) => setManagerFeedback(e.target.value)}
              placeholder="Write a short performance comment..."
              className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => navigate('/performance')}
              disabled={submitting}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className="px-4 py-2 text-sm font-medium text-white bg-[#2563EB] rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
