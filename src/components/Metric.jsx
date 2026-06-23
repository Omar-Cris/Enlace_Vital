export function Metric({ label, value, tone = 'emerald' }) {
  const tones = {
    emerald: 'border-emerald-100 bg-emerald-50/70 text-emerald-800',
    amber: 'border-amber-100 bg-amber-50/70 text-amber-900',
    stone: 'border-stone-200 bg-white text-stone-950',
  };

  return (
    <div className={`rounded-lg border p-4 shadow-sm ${tones[tone] ?? tones.stone}`}>
      <p className="text-sm font-bold text-stone-500">{label}</p>
      <p className="mt-1 text-3xl font-black">{value}</p>
    </div>
  );
}
