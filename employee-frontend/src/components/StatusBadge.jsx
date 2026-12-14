export default function StatusBadge({ status }) {
  const isActive = status === 'ACTIVE';
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium border ${
        isActive
          ? 'bg-emerald-50 text-[#16A34A] border-emerald-200'
          : 'bg-slate-50 text-[#64748B] border-[#E5EAF2]'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#16A34A]' : 'bg-slate-400'}`}
      />
      {status}
    </span>
  );
}
