import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Eye, Pencil, Trash2, RefreshCw, X, Users } from 'lucide-react';
import { employeeApi, extractApiError } from '../services/employeeApi';
import { DEPARTMENTS } from '../constants/departments';
import StatusBadge from '../components/StatusBadge';
import ConfirmDialog from '../components/ConfirmDialog';
import EmployeeDetailModal from '../components/EmployeeDetailModal';
import PageHeader from '../components/ui/PageHeader';
import EmployeeAvatar from '../components/ui/EmployeeAvatar';
import EmptyState from '../components/ui/EmptyState';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';

const PAGE_SIZE = 10;

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [keyword, setKeyword] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function loadEmployees(override = {}) {
    const activeKeyword = override.keyword !== undefined ? override.keyword : keyword;
    const activeDept = override.department !== undefined ? override.department : departmentFilter;
    const activeStatus = override.status !== undefined ? override.status : statusFilter;

    setLoading(true);
    setError('');
    try {
      let data;
      if (activeKeyword.trim()) {
        data = await employeeApi.search(activeKeyword.trim());
        if (activeDept) {
          data = data.filter((e) => e.department?.toLowerCase() === activeDept.toLowerCase());
        }
        if (activeStatus) {
          data = data.filter((e) => e.status === activeStatus);
        }
      } else {
        data = await employeeApi.getAll({
          department: activeDept || undefined,
          status: activeStatus || undefined,
        });
      }
      setEmployees(data);
      setPage(1);
    } catch (err) {
      setError(extractApiError(err).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEmployees();
  }, [departmentFilter, statusFilter]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    loadEmployees();
  }

  function handleClearFilters() {
    setKeyword('');
    setDepartmentFilter('');
    setStatusFilter('');
    loadEmployees({ keyword: '', department: '', status: '' });
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await employeeApi.remove(deleteTarget.id);
      setDeleteTarget(null);
      await loadEmployees();
    } catch (err) {
      setError(extractApiError(err).message);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  const hasFilters = Boolean(keyword.trim() || departmentFilter || statusFilter);
  const totalPages = Math.max(1, Math.ceil(employees.length / PAGE_SIZE));
  const paginatedEmployees = employees.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employees"
        subtitle="Manage your organization's employee directory, roles, and statuses."
        breadcrumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Employees' }]}
        actions={
          <Link
            to="/employees/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#2563EB] rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            Add Employee
          </Link>
        }
      />

      <div className="rounded-xl border border-[#E5EAF2] bg-white p-4">
        <form onSubmit={handleSearchSubmit} className="flex flex-col lg:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search by employee ID, name, or email..."
              className="w-full h-10 pl-10 pr-3 text-sm text-[#172033] border border-[#E5EAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="h-10 px-3 text-sm text-[#172033] border border-[#E5EAF2] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              <option value="">All Departments</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 px-3 text-sm text-[#172033] border border-[#E5EAF2] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              <option value="">All Statuses</option>
              <option value="ACTIVE">ACTIVE</option>
              <option value="INACTIVE">INACTIVE</option>
            </select>

            <button
              type="submit"
              className="h-10 px-4 text-sm font-medium text-white bg-[#14204F] rounded-lg hover:bg-[#1e2f6e]"
            >
              Search
            </button>

            {hasFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="h-10 px-3 text-sm font-medium text-[#64748B] border border-[#E5EAF2] rounded-lg hover:bg-[#F5F7FC] inline-flex items-center justify-center gap-1.5"
              >
                <X className="w-4 h-4" />
                Clear
              </button>
            )}
          </div>
        </form>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-white p-4 flex items-center justify-between">
          <p className="text-sm text-[#DC2626]">{error}</p>
          <button
            type="button"
            onClick={() => loadEmployees()}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:underline"
          >
            <RefreshCw className="w-4 h-4" />
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <LoadingSkeleton cards={0} rows={6} />
      ) : paginatedEmployees.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No employees found"
          description={
            hasFilters
              ? 'Try adjusting your search keyword or department/status filters.'
              : 'Get started by adding your first employee.'
          }
          action={
            hasFilters ? (
              <button
                type="button"
                onClick={handleClearFilters}
                className="px-4 py-2 text-sm font-medium text-[#14204F] bg-white border border-[#E5EAF2] rounded-lg hover:bg-[#F5F7FC]"
              >
                Clear Filters
              </button>
            ) : (
              <Link
                to="/employees/new"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2563EB] rounded-lg hover:bg-blue-700"
              >
                <Plus className="w-4 h-4" />
                Add Employee
              </Link>
            )
          }
        />
      ) : (
        <div className="rounded-xl border border-[#E5EAF2] bg-white overflow-hidden">
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F5F7FC] border-b border-[#E5EAF2] text-xs uppercase tracking-wider text-[#64748B]">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Employee</th>
                  <th className="px-5 py-3.5 font-semibold">ID</th>
                  <th className="px-5 py-3.5 font-semibold">Department</th>
                  <th className="px-5 py-3.5 font-semibold">Designation</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF2]">
                {paginatedEmployees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-[#F5F7FC]/70 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <EmployeeAvatar name={emp.fullName} />
                        <div className="min-w-0">
                          <p className="font-semibold text-[#172033] truncate">{emp.fullName}</p>
                          <p className="text-xs text-[#64748B] truncate">{emp.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-[#64748B]">
                      <span>{emp.employeeId}</span>
                      {emp.demo && (
                        <span className="ml-1.5 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
                          DEMO
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#F5F7FC] text-[#14204F] border border-[#E5EAF2]">
                        {emp.department}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-[#172033]">{emp.designation}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={emp.status} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => setSelectedEmployee(emp)}
                          className="p-2 rounded-lg text-[#64748B] hover:text-[#14204F] hover:bg-[#F5F7FC]"
                          title="View details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <Link
                          to={`/employees/${emp.id}/edit`}
                          className="p-2 rounded-lg text-[#64748B] hover:text-[#2563EB] hover:bg-blue-50"
                          title="Edit employee"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(emp)}
                          className="p-2 rounded-lg text-[#64748B] hover:text-[#DC2626] hover:bg-red-50"
                          title="Delete employee"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-[#E5EAF2]">
            {paginatedEmployees.map((emp) => (
              <div key={emp.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <EmployeeAvatar name={emp.fullName} />
                    <div className="min-w-0">
                      <p className="font-semibold text-[#172033] truncate">{emp.fullName}</p>
                      <p className="text-xs text-[#64748B] truncate">{emp.email}</p>
                    </div>
                  </div>
                  <StatusBadge status={emp.status} />
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-mono">{emp.employeeId}</span>
                  {emp.demo && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
                      DEMO
                    </span>
                  )}
                  <span>·</span>
                  <span>{emp.department}</span>
                  <span>·</span>
                  <span>{emp.designation}</span>
                </div>
                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedEmployee(emp)}
                    className="px-3 py-1.5 text-xs font-medium text-[#14204F] border border-[#E5EAF2] rounded-lg"
                  >
                    View
                  </button>
                  <Link
                    to={`/employees/${emp.id}/edit`}
                    className="px-3 py-1.5 text-xs font-medium text-[#2563EB] border border-blue-200 rounded-lg"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(emp)}
                    className="px-3 py-1.5 text-xs font-medium text-[#DC2626] border border-red-200 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {employees.length > PAGE_SIZE && (
            <div className="px-5 py-3.5 border-t border-[#E5EAF2] flex items-center justify-between text-xs text-[#64748B]">
              <span>
                Page {page} of {totalPages} · {employees.length} employees
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="px-3 py-1.5 border border-[#E5EAF2] rounded-lg hover:bg-[#F5F7FC] disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="px-3 py-1.5 border border-[#E5EAF2] rounded-lg hover:bg-[#F5F7FC] disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <EmployeeDetailModal
        employee={selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Employee"
        message={
          deleteTarget
            ? `Are you sure you want to delete ${deleteTarget.fullName} (${deleteTarget.employeeId})? This action cannot be undone.`
            : ''
        }
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
