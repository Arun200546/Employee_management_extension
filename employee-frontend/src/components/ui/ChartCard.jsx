export default function ChartCard({ title, description, action, children, className = '' }) {
  return (
    <div className={`rounded-xl border border-slate-200/80 bg-white p-6 shadow-xs ${className}`}>
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <h2 className="text-base font-semibold text-[#14204F]">{title}</h2>
          {description && <p className="mt-0.5 text-xs text-slate-500">{description}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <div>{children}</div>
    </div>
  );
}

