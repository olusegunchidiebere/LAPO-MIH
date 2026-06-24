import { useMemo, useState } from 'react';
import { CircleMarker, MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import { divIcon } from 'leaflet';
import { Filter, Flame, MapPin, RotateCcw } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import lapoLogo from '../assets/lapo-logo.png';
import { opportunities } from '../data/mockData.js';

const demandStyles = {
  Low: { color: '#008751', label: 'Green = Low Demand' },
  Medium: { color: '#f4b400', label: 'Yellow = Medium Demand' },
  High: { color: '#dc2626', label: 'Red = High Demand' },
};

const emptyFilters = {
  branch: 'All',
  category: 'All',
  demandLevel: 'All',
  fromDate: '',
  toDate: '',
};

function createMarkerIcon(demandLevel) {
  const color = demandStyles[demandLevel]?.color || demandStyles.Low.color;

  return divIcon({
    className: '',
    html: `
      <div style="
        width: 24px;
        height: 24px;
        border-radius: 999px;
        background: ${color};
        border: 4px solid #ffffff;
        box-shadow: 0 12px 26px rgba(23, 32, 51, 0.28);
      "></div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
}

function formatValue(value) {
  return `NGN ${value.toLocaleString()}M`;
}

export default function OpportunityMap() {
  const [filters, setFilters] = useState(emptyFilters);

  const branchOptions = useMemo(() => ['All', ...new Set(opportunities.map((item) => item.branch))], []);
  const categoryOptions = useMemo(() => ['All', ...new Set(opportunities.flatMap((item) => item.loanCategories))], []);

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) => {
      const matchesBranch = filters.branch === 'All' || item.branch === filters.branch;
      const matchesCategory = filters.category === 'All' || item.loanCategories.includes(filters.category);
      const matchesDemand = filters.demandLevel === 'All' || item.demandLevel === filters.demandLevel;
      const matchesFromDate = !filters.fromDate || item.date >= filters.fromDate;
      const matchesToDate = !filters.toDate || item.date <= filters.toDate;

      return matchesBranch && matchesCategory && matchesDemand && matchesFromDate && matchesToDate;
    });
  }, [filters]);

  const totals = useMemo(
    () =>
      filteredOpportunities.reduce(
        (summary, item) => ({
          opportunities: summary.opportunities + item.opportunityCount,
          value: summary.value + item.estimatedValue,
          communities: summary.communities + 1,
        }),
        { opportunities: 0, value: 0, communities: 0 },
      ),
    [filteredOpportunities],
  );

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
  };

  return (
    <>
      <PageHeader
        eyebrow="Geospatial intelligence"
        title="Opportunity map"
        description="Track demand concentration, community opportunity scores, estimated market value, and loan category patterns across Nigerian LAPO branch markets."
      />

      <section className="panel mb-6 overflow-hidden">
        <div className="grid gap-5 p-5 lg:grid-cols-[220px_1fr] lg:items-end">
          <div className="rounded-lg border border-lapo-green/15 bg-lapo-mint p-4">
            <img src={lapoLogo} alt="LAPO Microfinance Bank" className="h-10 w-auto" />
            <p className="mt-3 text-sm font-semibold text-lapo-emerald">Market demand intelligence</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            <label className="block">
              <span className="form-label">Branch</span>
              <select className="form-input" name="branch" value={filters.branch} onChange={handleFilterChange}>
                {branchOptions.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="form-label">From Date</span>
              <input className="form-input" type="date" name="fromDate" value={filters.fromDate} onChange={handleFilterChange} />
            </label>

            <label className="block">
              <span className="form-label">To Date</span>
              <input className="form-input" type="date" name="toDate" value={filters.toDate} onChange={handleFilterChange} />
            </label>

            <label className="block">
              <span className="form-label">Category</span>
              <select className="form-input" name="category" value={filters.category} onChange={handleFilterChange}>
                {categoryOptions.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="form-label">Demand Level</span>
              <select className="form-input" name="demandLevel" value={filters.demandLevel} onChange={handleFilterChange}>
                {['All', 'Low', 'Medium', 'High'].map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-bold text-ink ring-1 ring-slate-200">
              <MapPin size={16} className="text-lapo-green" />
              {totals.communities} communities
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-bold text-ink ring-1 ring-slate-200">
              <Filter size={16} className="text-lapo-green" />
              {totals.opportunities.toLocaleString()} opportunities
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-bold text-ink ring-1 ring-slate-200">
              <Flame size={16} className="text-lapo-orange" />
              {formatValue(totals.value)}
            </span>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100" onClick={() => setFilters(emptyFilters)}>
            <RotateCcw size={16} />
            Reset Filters
          </button>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1fr_370px]">
        <section className="panel min-h-[620px] overflow-hidden p-3">
          <MapContainer center={[7.8, 6.2]} zoom={6} scrollWheelZoom className="z-0 min-h-[590px]">
            <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {filteredOpportunities.map((item) => (
              <CircleMarker
                key={`${item.name}-heat`}
                center={item.position}
                radius={Math.max(24, item.opportunityCount * 1.8)}
                pathOptions={{
                  color: demandStyles[item.demandLevel].color,
                  fillColor: demandStyles[item.demandLevel].color,
                  fillOpacity: item.demandLevel === 'High' ? 0.2 : 0.14,
                  opacity: 0.18,
                  weight: 1,
                }}
              />
            ))}

            {filteredOpportunities.map((item) => (
              <Marker key={item.name} position={item.position} icon={createMarkerIcon(item.demandLevel)}>
                <Popup>
                  <div className="min-w-56">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{item.branch} Branch</p>
                    <h3 className="mt-1 text-base font-bold text-ink">{item.community}</h3>
                    <div className="mt-3 space-y-1 text-sm text-slate-700">
                      <p>
                        <strong>Opportunity Count:</strong> {item.opportunityCount}
                      </p>
                      <p>
                        <strong>Estimated Value:</strong> {formatValue(item.estimatedValue)}
                      </p>
                      <p>
                        <strong>Opportunity Score:</strong> {item.score}
                      </p>
                      <p>
                        <strong>Loan Categories:</strong> {item.loanCategories.join(', ')}
                      </p>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </section>

        <aside className="space-y-4">
          <section className="panel p-5">
            <h3 className="section-title">Demand legend</h3>
            <div className="mt-4 space-y-3">
              {Object.entries(demandStyles).map(([level, style]) => (
                <div key={level} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                  <div className="flex items-center gap-3">
                    <span className="h-4 w-4 rounded-full ring-4 ring-white" style={{ backgroundColor: style.color }} />
                    <span className="text-sm font-bold text-ink">{level} Demand</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">{style.label.split(' = ')[0]}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">The translucent circles show heatmap concentration. Larger circles represent more opportunity volume in that community.</p>
          </section>

          {filteredOpportunities.map((item) => (
            <section key={item.name} className="panel p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-ink">{item.community}</h3>
                  <p className="text-sm text-slate-500">
                    {item.region} - {item.branch}
                  </p>
                </div>
                <span className="rounded-md px-2.5 py-1 text-sm font-bold text-white" style={{ backgroundColor: demandStyles[item.demandLevel].color }}>
                  {item.score}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.insight}</p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs font-semibold uppercase text-slate-500">Opportunities</p>
                  <p className="mt-1 font-bold text-ink">{item.opportunityCount}</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs font-semibold uppercase text-slate-500">Value</p>
                  <p className="mt-1 font-bold text-ink">{formatValue(item.estimatedValue)}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.loanCategories.map((category) => (
                  <span key={category} className="rounded-full bg-lapo-mint px-2.5 py-1 text-xs font-bold text-lapo-emerald">
                    {category}
                  </span>
                ))}
              </div>
            </section>
          ))}

          {!filteredOpportunities.length && (
            <section className="panel p-6 text-center">
              <p className="font-bold text-ink">No communities match these filters.</p>
              <p className="mt-2 text-sm text-slate-500">Reset filters or broaden the date range to view more demand signals.</p>
            </section>
          )}
        </aside>
      </div>
    </>
  );
}
