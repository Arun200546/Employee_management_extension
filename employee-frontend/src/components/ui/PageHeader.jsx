import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ title, subtitle, meta, breadcrumbs, actions }) {
  return (
    <div className="space-y-2 pb-2">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav className="flex items-center gap-1.5 text-xs text-[#64748B]">
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-[#172033] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-medium text-[#172033]">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-semibold tracking-tight text-[#14204F]">{title}</h1>
            {meta && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-white border border-[#E5EAF2] text-[#64748B]">
                {meta}
              </span>
            )}
          </div>
          {subtitle && <p className="mt-1 text-sm text-[#64748B]">{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center gap-2.5 shrink-0">{actions}</div>}
      </div>
    </div>
  );
}
