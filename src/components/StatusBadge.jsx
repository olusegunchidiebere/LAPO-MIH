const styles = {
  Validated: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Ready: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Active: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Draft: 'bg-slate-100 text-slate-700 ring-slate-200',
  Review: 'bg-amber-50 text-amber-700 ring-amber-200',
  'Manager Review': 'bg-amber-50 text-amber-700 ring-amber-200',
};

export default function StatusBadge({ children }) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${styles[children] || styles.Draft}`}>{children}</span>;
}
