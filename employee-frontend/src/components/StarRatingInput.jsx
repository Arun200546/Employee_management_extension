import { Star } from 'lucide-react';

export default function StarRatingInput({ label, value, onChange, error }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-700">{label} *</span>
        <span className="text-xs font-medium text-slate-500">
          {value > 0 ? `${value}/5` : 'Not rated'}
        </span>
      </div>

      <div className="flex items-center gap-1.5" role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5].map((star) => {
          const selected = star <= value;
          return (
            <button
              key={star}
              type="button"
              onClick={() => onChange(star)}
              aria-label={`${star} out of 5 stars`}
              aria-checked={value === star}
              role="radio"
              className="p-1.5 rounded-md hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-colors"
            >
              <Star
                className={`w-6 h-6 ${
                  selected
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-slate-300'
                }`}
              />
            </button>
          );
        })}
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

