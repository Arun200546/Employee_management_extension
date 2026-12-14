import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';
import { performanceApi } from '../services/performanceApi';
import { extractApiError } from '../services/employeeApi';
import {
  CategoryRadarChart,
  TaskCompletionDonutChart,
  MonthlyTrendLineChart,
} from '../components/charts/PerformanceCharts';

export default function EmployeePerformancePage() {
  const { id } = useParams();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await performanceApi.getEmployeePerformance(id);
        if (active) setSummary(data);
      } catch (err) {
        if (active) setError(extractApiError(err).message);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <div className="p-6 text-sm text-slate-500">Loading employee performance...</div>;
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 space-y-3">
        <p className="text-sm text-red-700">{error}</p>
        <Link to="/performance" className="text-sm font-medium text-[#2563EB] hover:underline">
          Back to Performance Analytics
        </Link>
      </div>
    );
  }

  const latestReview =
    summary?.reviews?.length > 0 ? summary.reviews[summary.reviews.length - 1] : null;

  const historyTrend = (summary?.reviews || []).map((r) => ({
    month: r.reviewPeriod,
    averageScore: r.overallScore,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            to="/performance"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Performance Analytics
          </Link>
          <h1 className="text-2xl font-semibold text-slate-900">{summary.fullName}</h1>
          <p className="text-sm text-slate-500">
            {summary.employeeCode} · {summary.department} · {summary.designation}
          </p>
        </div>
        <Link
          to="/performance/reviews/new"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2563EB] rounded-md hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" />
          Add Review
        </Link>
      </div>

      {!latestReview ? (
        <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm text-slate-500">No performance reviews recorded for this employee yet.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <p className="text-sm font-medium text-slate-500">Latest Overall Score</p>
              <p className="mt-1 text-3xl font-semibold text-slate-900">
                {summary.latestOverallScore}
                <span className="text-base font-normal text-slate-400">/100</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <p className="text-sm font-medium text-slate-500">Latest Rating</p>
              <p className="mt-1 text-3xl font-semibold text-slate-900">
                {summary.latestRating}
                <span className="text-base font-normal text-slate-400">/5</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <p className="text-sm font-medium text-slate-500">Total Reviews</p>
              <p className="mt-1 text-3xl font-semibold text-slate-900">{summary.reviewCount}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <h2 className="text-base font-semibold text-slate-900 mb-4">Task Completion</h2>
              <TaskCompletionDonutChart score={latestReview.taskCompletionScore} />
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <h2 className="text-base font-semibold text-slate-900 mb-4">Category Breakdown</h2>
              <CategoryRadarChart scores={latestReview} />
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
              <h2 className="text-base font-semibold text-slate-900">Latest Category Scores</h2>
              {[
                ['Task Completion (30%)', latestReview.taskCompletionScore],
                ['Work Quality (30%)', latestReview.workQualityScore],
                ['Productivity (20%)', latestReview.productivityScore],
                ['Communication (10%)', latestReview.communicationScore],
                ['Teamwork (10%)', latestReview.teamworkScore],
              ].map(([label, val]) => (
                <div key={label} className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">{label}</span>
                  <span className="font-semibold text-slate-900">{val}/100</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <h2 className="text-base font-semibold text-slate-900 mb-4">Historical Performance</h2>
            <MonthlyTrendLineChart data={historyTrend} />
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <h2 className="text-base font-semibold text-slate-900 mb-4">Review History</h2>
            <div className="divide-y divide-slate-100">
              {summary.reviews.map((r) => (
                <div key={r.id} className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {r.reviewPeriod} · <span className="text-slate-500 font-normal">{r.reviewDate}</span>
                    </p>
                    {r.managerFeedback && (
                      <p className="text-sm text-slate-600 mt-0.5">{r.managerFeedback}</p>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-[#2563EB] shrink-0">
                    {r.overallScore}/100 ({r.rating}/5)
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

