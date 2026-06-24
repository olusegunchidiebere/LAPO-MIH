export default function MetricCard({ label, value, change, icon: Icon, tone = 'green' }) {
  const toneClass = tone === 'gold' ? 'bg-amber-50 text-amber-700' : 'bg-lapo-mint text-lapo-emerald';

  return (
    <div className="metric-card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-3 text-2xl font-bold text-ink">{value}</p>
        </div>
        {Icon && (
          <div className={`grid h-11 w-11 place-items-center rounded-lg ${toneClass}`}>
            <Icon size={21} />
          </div>
        )}
      </div>
      <p className="mt-4 text-sm font-semibold text-lapo-green">{change}</p>
    </div>
  );
}
