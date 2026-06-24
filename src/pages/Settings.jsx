import PageHeader from '../components/PageHeader.jsx';

const settings = [
  { title: 'Visit validation', description: 'Require branch manager approval for high opportunity scores.', enabled: true },
  { title: 'Regional alerts', description: 'Notify regional admins when new underserved clusters are discovered.', enabled: true },
  { title: 'Offline capture', description: 'Allow loan officers to draft visit records while connectivity is limited.', enabled: false },
  { title: 'Monthly brief automation', description: 'Prepare scheduled market opportunity reports for leadership.', enabled: true },
];

export default function Settings() {
  return (
    <>
      <PageHeader
        eyebrow="Workspace controls"
        title="Settings"
        description="Configure intelligence collection rules, notifications, reporting cadence, and field workflow preferences."
      />

      <section className="panel divide-y divide-slate-100">
        {settings.map((item) => (
          <div key={item.title} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-bold text-ink">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{item.description}</p>
            </div>
            <button
              className={`relative h-7 w-12 rounded-full transition ${item.enabled ? 'bg-lapo-green' : 'bg-slate-300'}`}
              aria-label={`${item.title} toggle`}
            >
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${item.enabled ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
        ))}
      </section>
    </>
  );
}
