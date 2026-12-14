export default function SettingsPage() {
  const info = [
    { label: 'Application', value: 'Employee Management System' },
    { label: 'Version', value: '1.0.0' },
    { label: 'Backend API', value: 'http://localhost:8080/api/employees' },
    { label: 'Database', value: 'MySQL 8 (via Spring Boot)' },
  ];

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500">Application configuration and information</p>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white divide-y divide-slate-100">
        {info.map((item) => (
          <div key={item.label} className="px-6 py-4 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-600">{item.label}</span>
            <span className="text-slate-900 font-mono text-xs sm:text-sm">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

