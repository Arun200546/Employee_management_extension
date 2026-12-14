import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  UserCheck,
  UserX,
  Building2,
  Star,
  Award,
  TrendingUp,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { performanceApi } from '../services/performanceApi';
import { extractApiError } from '../services/employeeApi';
import PageHeader from '../components/ui/PageHeader';
import KpiCard from '../components/ui/KpiCard';
import ChartCard from '../components/ui/ChartCard';
import {
  MonthlyTrendLineChart,
  DepartmentPieChart,
  ActiveInactiveDonutChart,
  EmployeeComparisonBarChart,
  DepartmentPerformanceChart,
  CategoryRadarChart,
} from '../components/charts/PerformanceCharts';

export default function PerformanceAnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadAnalytics() {
    setLoading(true);
    setError('');
    try {
      const data = await performanceApi.getAnalytics();
      setAnalytics(data);
    } catch (err) {
      setError(extractApiError(err).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-64 bg-white rounded-lg animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-28 bg-white rounded-xl border border-slate-200 animate-pulse" />
          ))}
        </div>
        <div className="h-64 bg-white rounded-xl border border-slate-200 animate-pulse" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-white p-8 text-center shadow-xs">
        <p className="text-sm font-medium text-red-700">{error}</p>
        <button
          type="button"
          onClick={loadAnalytics}
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2563EB] rounded-lg hover:bg-blue-700"
        >
          <RefreshCw className="w-4 h-4" />
          Retry
        </button>
      </div>
    );
  }

  const kpiCards = [
    {
      label: 'Total Employees',
      value: analytics?.totalEmployees ?? 0,
      description: 'Across all departments',
      icon: Users,
      accentClass: 'bg-blue-50 text-[#2563EB]',
    },
    {
      label: 'Active Employees',
      value: analytics?.activeEmployees ?? 0,
      description: 'Currently active',
      icon: UserCheck,
      accentClass: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Inactive Employees',
      value: analytics?.inactiveEmployees ?? 0,
      description: 'On leave or inactive',
      icon: UserX,
      accentClass: 'bg-slate-100 text-slate-600',
    },
    {
      label: 'Total Departments',
      value: analytics?.totalDepartments ?? 0,
      description: 'With assigned staff',
      icon: Building2,
      accentClass: 'bg-indigo-50 text-[#14204F]',
    },
    {
      label: 'Average Performance Rating',
      value: `${analytics?.averageRating ?? 0}/5`,
      description: `${analytics?.averageOverallScore ?? 0}/100 weighted`,
      icon: Star,
      accentClass: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'Total Performance Reviews',
      value: analytics?.totalReviews ?? 0,
      description: 'Historical evaluations',
      icon: Award,
      accentClass: 'bg-blue-50 text-[#2563EB]',
    },
  ];

  const hasReviews = (analytics?.totalReviews ?? 0) > 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Performance Analytics"
        subtitle="Workforce distribution, department benchmarks, and monthly performance trends"
        actions={
          <Link
            to="/performance/reviews/new"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2563EB] rounded-lg hover:bg-blue-700 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            Add Performance Review
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpiCards.map((card) => (
          <KpiCard key={card.label} {...card} />
        ))}
      </div>

      {!hasReviews ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center shadow-xs space-y-3">
          <TrendingUp className="w-9 h-9 text-slate-400 mx-auto" />
          <h2 className="text-base font-semibold text-[#14204F]">No Performance Reviews Yet</h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Submit your first employee performance review to populate trend, category, and comparison charts.
          </p>
          <Link
            to="/performance/reviews/new"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2563EB] rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            Submit First Review
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartCard
              title="Monthly Performance Trend"
              description="Average weighted score over time"
            >
              <MonthlyTrendLineChart data={analytics.monthlyTrends} />
            </ChartCard>

            <ChartCard
              title="Department Distribution"
              description="Employee headcount and share by department"
            >
              <DepartmentPieChart data={analytics.departmentDistribution} />
            </ChartCard>

            <ChartCard
              title="Employee Performance Comparison"
              description="Top-performing employees by average score"
            >
              <EmployeeComparisonBarChart data={analytics.topPerformers} />
            </ChartCard>

            <ChartCard
              title="Active vs Inactive Employees"
              description="Current workforce status breakdown"
            >
              <ActiveInactiveDonutChart
                active={analytics.activeEmployees}
                inactive={analytics.inactiveEmployees}
              />
            </ChartCard>

            <ChartCard
              title="Performance Category Comparison"
              description="Average scores across the 5 weighted categories"
            >
              <CategoryRadarChart scores={analytics.categoryAverages} />
            </ChartCard>

            <ChartCard
              title="Department Average Performance"
              description="Average score and rating per department"
            >
              <DepartmentPerformanceChart data={analytics.departmentPerformance} />
            </ChartCard>
          </div>

          <ChartCard
            title="Highest-Performing Employees"
            description="Click any employee to view their detailed performance history"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <th className="pb-3 font-semibold">Employee</th>
                    <th className="pb-3 font-semibold">Department</th>
                    <th className="pb-3 font-semibold">Avg Score</th>
                    <th className="pb-3 font-semibold">Avg Rating</th>
                    <th className="pb-3 font-semibold text-right">Profile</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {analytics.topPerformers.map((emp) => (
                    <tr key={emp.employeeDbId} className="hover:bg-[#F5F7FC]/60">
                      <td className="py-3 font-medium text-[#14204F]">{emp.fullName}</td>
                      <td className="py-3 text-slate-600">{emp.department}</td>
                      <td className="py-3 font-semibold text-[#2563EB]">{emp.averageScore}/100</td>
                      <td className="py-3 text-slate-700">{emp.averageRating}/5</td>
                      <td className="py-3 text-right">
                        <Link
                          to={`/performance/employees/${emp.employeeDbId}`}
                          className="text-xs font-semibold text-[#2563EB] hover:underline"
                        >
                          View Profile
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ChartCard>
        </>
      )}
    </div>
  );
}
