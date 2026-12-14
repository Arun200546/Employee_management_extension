import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import EmployeesPage from './pages/EmployeesPage';
import AddEmployeePage from './pages/AddEmployeePage';
import EditEmployeePage from './pages/EditEmployeePage';
import PerformanceAnalyticsPage from './pages/PerformanceAnalyticsPage';
import EmployeePerformancePage from './pages/EmployeePerformancePage';
import AddPerformanceReviewPage from './pages/AddPerformanceReviewPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="employees" element={<EmployeesPage />} />
          <Route path="employees/new" element={<AddEmployeePage />} />
          <Route path="employees/:id/edit" element={<EditEmployeePage />} />
          <Route path="performance" element={<PerformanceAnalyticsPage />} />
          <Route path="performance/reviews/new" element={<AddPerformanceReviewPage />} />
          <Route path="performance/employees/:id" element={<EmployeePerformancePage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
