export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="rounded-xl border border-[#E5EAF2] bg-white p-12 text-center">
      {Icon && (
        <div className="w-11 h-11 rounded-xl bg-[#F5F7FC] border border-[#E5EAF2] text-[#64748B] flex items-center justify-center mx-auto mb-4">
          <Icon className="w-5 h-5" />
        </div>
      )}
      <h3 className="text-base font-semibold text-[#172033]">{title}</h3>
      {description && <p className="mt-1.5 text-sm text-[#64748B] max-w-md mx-auto">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

