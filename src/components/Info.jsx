export function Info({ label, value }) {
  return (
    <div className="min-w-0 rounded-md bg-stone-50 px-3 py-2">
      <dt className="text-xs font-bold uppercase tracking-wide text-stone-400">{label}</dt>
      <dd className="mt-1 break-words font-semibold text-stone-800">{value}</dd>
    </div>
  );
}
