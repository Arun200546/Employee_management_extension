const CHART_COLORS = [
  '#2563EB',
  '#14204F',
  '#0EA5E9',
  '#10B981',
  '#F59E0B',
  '#6366F1',
  '#EC4899',
  '#64748B',
];

export function MonthlyTrendLineChart({ data = [] }) {
  if (!data.length) {
    return <p className="text-sm text-slate-500 py-8 text-center">No trend data available.</p>;
  }

  const width = 520;
  const height = 210;
  const padX = 40;
  const padY = 24;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const points = data.map((item, idx) => {
    const x = data.length === 1 ? padX + innerW / 2 : padX + (idx / (data.length - 1)) * innerW;
    const y = padY + innerH - (Math.min(100, Math.max(0, item.averageScore)) / 100) * innerH;
    return { ...item, x, y };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-end gap-4 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
          Average Score (0–100)
        </span>
      </div>
      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-52">
          {[0, 25, 50, 75, 100].map((tick) => {
            const y = padY + innerH - (tick / 100) * innerH;
            return (
              <g key={tick}>
                <line x1={padX} y1={y} x2={width - padX} y2={y} stroke="#e2e8f0" strokeDasharray="3 3" />
                <text x={padX - 8} y={y + 4} textAnchor="end" className="fill-slate-400 text-[10px]">
                  {tick}
                </text>
              </g>
            );
          })}

          {points.length > 1 && (
            <polyline
              fill="none"
              stroke="#2563EB"
              strokeWidth="2.5"
              points={polylinePoints}
            />
          )}

          {points.map((p) => (
            <g key={p.month}>
              <circle cx={p.x} cy={p.y} r="4.5" fill="#14204F" stroke="#2563EB" strokeWidth="2">
                <title>{`${p.month}: ${p.averageScore}/100 (${p.reviewCount ?? ''} reviews)`}</title>
              </circle>
              <text x={p.x} y={height - 4} textAnchor="middle" className="fill-slate-500 text-[10px]">
                {p.month}
              </text>
              <text x={p.x} y={p.y - 9} textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">
                {p.averageScore}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export function DepartmentPieChart({ data = [] }) {
  if (!data.length) {
    return <p className="text-sm text-slate-500 py-8 text-center">No department data available.</p>;
  }

  const total = data.reduce((sum, d) => sum + d.count, 0);
  if (total === 0) {
    return <p className="text-sm text-slate-500 py-8 text-center">No employees yet.</p>;
  }

  let cumulative = 0;
  const segments = data.map((item, idx) => {
    const startPct = (cumulative / total) * 100;
    cumulative += item.count;
    const endPct = (cumulative / total) * 100;
    const color = CHART_COLORS[idx % CHART_COLORS.length];
    return { ...item, color, startPct, endPct };
  });

  const gradient = segments
    .map((s) => `${s.color} ${s.startPct.toFixed(2)}% ${s.endPct.toFixed(2)}%`)
    .join(', ');

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div
        className="w-36 h-36 rounded-full shrink-0 border border-slate-200"
        style={{ background: `conic-gradient(${gradient})` }}
        aria-label="Employee distribution by department"
      />
      <ul className="flex-1 w-full space-y-2 text-xs">
        {segments.map((s) => (
          <li key={s.department} className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-slate-700 font-medium truncate">
              <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: s.color }} />
              {s.department}
            </span>
            <span className="text-slate-600 shrink-0">
              {s.count} ({s.percentage}%)
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ActiveInactiveDonutChart({ active = 0, inactive = 0 }) {
  const total = active + inactive;
  if (total === 0) {
    return <p className="text-sm text-slate-500 py-8 text-center">No employee status data.</p>;
  }

  const activePct = Math.round((active / total) * 100);
  const r = 40;
  const circumference = 2 * Math.PI * r;
  const activeOffset = circumference - (activePct / 100) * circumference;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle cx="50" cy="50" r={r} fill="none" stroke="#cbd5e1" strokeWidth="12" />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="#2563EB"
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={activeOffset}
          />
        </svg>
        <div className="absolute text-center">
          <p className="text-xl font-semibold text-slate-900">{activePct}%</p>
          <p className="text-[10px] text-slate-500">Active</p>
        </div>
      </div>

      <div className="space-y-2.5 text-xs w-full">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-slate-700 font-medium">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#2563EB]" />
            Active Employees
          </span>
          <span className="font-semibold text-slate-900">{active}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-slate-700 font-medium">
            <span className="w-2.5 h-2.5 rounded-sm bg-slate-300" />
            Inactive Employees
          </span>
          <span className="font-semibold text-slate-900">{inactive}</span>
        </div>
      </div>
    </div>
  );
}

export function EmployeeComparisonBarChart({ data = [] }) {
  if (!data.length) {
    return <p className="text-sm text-slate-500 py-8 text-center">No comparison data available.</p>;
  }

  return (
    <div className="space-y-3">
      {data.map((emp) => (
        <div key={emp.employeeDbId} className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-700 truncate">
              {emp.fullName} <span className="text-slate-400">({emp.department})</span>
            </span>
            <span className="font-semibold text-[#14204F]">{emp.averageScore}/100</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(0, emp.averageScore))}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DepartmentPerformanceChart({ data = [] }) {
  if (!data.length) {
    return <p className="text-sm text-slate-500 py-8 text-center">No department performance data.</p>;
  }

  return (
    <div className="space-y-3">
      {data.map((dept) => (
        <div key={dept.department} className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-700">{dept.department}</span>
            <span className="font-semibold text-[#14204F]">
              {dept.averageScore}/100 · {dept.averageRating}/5
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#14204F] rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(0, dept.averageScore))}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CategoryRadarChart({ scores }) {
  const categories = [
    { label: 'Task', value: scores?.taskCompletionScore ?? scores?.taskCompletion ?? 0 },
    { label: 'Quality', value: scores?.workQualityScore ?? scores?.workQuality ?? 0 },
    { label: 'Productivity', value: scores?.productivityScore ?? scores?.productivity ?? 0 },
    { label: 'Comm.', value: scores?.communicationScore ?? scores?.communication ?? 0 },
    { label: 'Teamwork', value: scores?.teamworkScore ?? scores?.teamwork ?? 0 },
  ];

  const size = 240;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 78;
  const angleStep = (Math.PI * 2) / categories.length;

  const getPoint = (value, index) => {
    const angle = -Math.PI / 2 + index * angleStep;
    const r = (Math.min(100, Math.max(0, value)) / 100) * radius;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const polygonPoints = categories
    .map((c, idx) => getPoint(c.value, idx).join(','))
    .join(' ');

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[240px] mx-auto">
      {[25, 50, 75, 100].map((ring) => {
        const ringPoints = categories
          .map((_, idx) => getPoint(ring, idx).join(','))
          .join(' ');
        return (
          <polygon
            key={ring}
            points={ringPoints}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        );
      })}

      {categories.map((c, idx) => {
        const [x, y] = getPoint(100, idx);
        const [lx, ly] = getPoint(118, idx);
        return (
          <g key={c.label}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="#e2e8f0" strokeWidth="1" />
            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-600 text-[10px] font-medium"
            >
              {c.label}
            </text>
          </g>
        );
      })}

      <polygon
        points={polygonPoints}
        fill="rgba(37, 99, 235, 0.22)"
        stroke="#2563EB"
        strokeWidth="2"
      />
    </svg>
  );
}

export function TaskCompletionDonutChart({ score = 0 }) {
  const clamped = Math.min(100, Math.max(0, score));
  const r = 42;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#e2e8f0" strokeWidth="10" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#2563EB"
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-xl font-semibold text-slate-900">{clamped}%</p>
        <p className="text-[10px] text-slate-500">Task Score</p>
      </div>
    </div>
  );
}
