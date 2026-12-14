import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  UserCheck,
  UserX,
  Building2,
  Star,
  Award,
  Plus,
  TrendingUp,
  RefreshCw,
} from 'lucide-react';
import { employeeApi, extractApiError } from '../services/employeeApi';
import { performanceApi } from '../services/performanceApi';
import StatusBadge from '../components/StatusBadge';
import PageHeader from '../components/ui/PageHeader';
import KpiCard from '../components/ui/KpiCard';
import ChartCard from '../components/ui/ChartCard';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function fetchDashboard() {
    setLoading(true);
    setError('');
    try {
      const [empStats, perfStats] = await Promise.all([
        employeeApi.getStats(),
        performanceApi.getAnalytics(),
      ]);
      setStats(empStats);
      setAnalytics(perfStats);
    } catch (err) {
      setError(extractApiError(err).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboard();
  }, []);

  const todayLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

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
          onClick={fetchDashboard}
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2563EB] rounded-lg hover:bg-blue-700"
        >
          <RefreshCw className="w-4 h-4" />
          Retry
        </button>
      </div>
    );
  }

  const departmentEntries = Object.entries(stats?.departmentCounts || {});
  const recentEmployees = stats?.recentEmployees || [];

  const kpiCards = [
    {
      label: 'Total Employees',
      value: stats?.totalEmployees ?? 0,
      description: 'Registered in directory',
      icon: Users,
      accentClass: 'bg-blue-50 text-[#2563EB]',
    },
    {
      label: 'Active Employees',
      value: stats?.activeEmployees ?? 0,
      description: 'Currently active',
      icon: UserCheck,
      accentClass: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Inactive Employees',
      value: stats?.inactiveEmployees ?? 0,
      description: 'On leave or inactive',
      icon: UserX,
      accentClass: 'bg-slate-100 text-slate-600',
    },
    {
      label: 'Total Departments',
      value: departmentEntries.length,
      description: 'Active business units',
      icon: Building2,
      accentClass: 'bg-indigo-50 text-[#14204F]',
    },
    {
      label: 'Average Performance',
      value: `${analytics?.averageRating ?? 0}/5`,
      description: `${analytics?.averageOverallScore ?? 0}/100 weighted`,
      icon: Star,
      accentClass: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'Performance Reviews',
      value: analytics?.totalReviews ?? 0,
      description: 'Recorded evaluations',
      icon: Award,
      accentClass: 'bg-blue-50 text-[#2563EB]',
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Welcome back, Admin"
        subtitle="Here is an overview of your workforce and performance metrics."
        meta={todayLabel}
        actions={
          <>
            <Link
              to="/performance"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#14204F] bg-white border border-slate-200 rounded-lg hover:bg-slate-50 shadow-2xs"
            >
              <TrendingUp className="w-4 h-4" />
              Analytics
            </Link>
            <Link
              to="/employees/new"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2563EB] rounded-lg hover:bg-blue-700 shadow-xs"
            >
              <Plus className="w-4 h-4" />
              Add Employee
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpiCards.map((card) => (
          <KpiCard key={card.label} {...card} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard
          title="Departments"
          description="Headcount by department"
        >
          {departmentEntries.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center">No department data yet.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {departmentEntries.map(([department, count]) => (
                <li key={department} className="py-3 flex items-center justify-between text-sm">
                  <span className="text-slate-700 font-medium">{department}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F5F7FC] text-[#14204F] border border-slate-200">
                    {count}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </ChartCard>

        <ChartCard
          title="Recently Added Employees"
          description="Latest additions to your organization"
          className="lg:col-span-2"
          action={
            <Link to="/employees" className="text-sm font-medium text-[#2563EB] hover:underline">
              View all
            </Link>
          }
        >
          {recentEmployees.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-slate-500">No employees found.</p>
              <Link
                to="/employees/new"
                className="mt-3 inline-block text-sm font-medium text-[#2563EB] hover:underline"
              >
                Add your first employee
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <th className="pb-3 font-semibold">ID</th>
                    <th className="pb-3 font-semibold">Name</th>
                    <th className="pb-3 font-semibold">Department</th>
                    <th className="pb-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentEmployees.map((emp) => (
                    <tr key={emp.id} className="hover:bg-[#F5F7FC]/60">
                      <td className="py-3 font-mono text-xs text-slate-600">
                        {emp.employeeId}
                        {emp.demo && (
                          <span className="ml-1.5 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
                            DEMO
                          </span>
                        )}
                      </td>
                      <td className="py-3 font-medium text-[#14204F]">{emp.fullName}</td>
                      <td className="py-3 text-slate-600">{emp.department}</td>
                      <td className="py-3">
                        <StatusBadge status={emp.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </ChartCard>
      </div>
    </div>
  );
}
