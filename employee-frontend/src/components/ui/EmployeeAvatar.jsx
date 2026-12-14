export default function EmployeeAvatar({ name = '' }) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const initials =
    parts.length >= 2
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : (parts[0]?.slice(0, 2) || 'EM').toUpperCase();

  return (
    <div className="w-9 h-9 rounded-lg bg-[#14204F]/8 text-[#14204F] border border-[#E5EAF2] flex items-center justify-center text-xs font-semibold shrink-0">
      {initials}
    </div>
  );
}

