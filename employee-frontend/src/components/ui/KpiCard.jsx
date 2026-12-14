export default function KpiCard({ label, value, description, icon: Icon, accentClass = 'bg-blue-50 text-[#2563EB]' }) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs hover:shadow-sm transition-shadow flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
        <p className="mt-2 text-3xl font-bold tracking-tight text-[#14204F]">{value}</p>
        {description && <p className="mt-1 text-xs text-slate-500">{description}</p>}
      </div>
      {Icon && (
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${accentClass}`}>
          <Icon className="w-5 h-5" />
        </div>
      )}
    </div>
  );
}

