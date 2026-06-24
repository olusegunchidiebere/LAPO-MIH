export default function ChartCard({ title, subtitle, children }) {
  return (
    <section className="panel p-5">
      <div className="mb-5">
        <h3 className="section-title">{title}</h3>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      <div className="h-80 overflow-hidden">{children}</div>
    </section>
  );
}
