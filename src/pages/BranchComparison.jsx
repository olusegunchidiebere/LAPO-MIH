import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  Radar,
  RadarChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ComposedChart,
} from 'recharts';
import { Award, Banknote, MapPinned, UsersRound } from 'lucide-react';
import ChartCard from '../components/ChartCard.jsx';
import DataTable from '../components/DataTable.jsx';
import MetricCard from '../components/MetricCard.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { branchComparison } from '../data/mockData.js';

const tooltipStyle = {
  border: '1px solid #d8e2dc',
  borderRadius: 8,
  boxShadow: '0 18px 45px rgba(23, 32, 51, 0.12)',
};

const totals = branchComparison.reduce(
  (summary, branch) => ({
    opportunityCount: summary.opportunityCount + branch.opportunityCount,
    potentialCustomers: summary.potentialCustomers + branch.potentialCustomers,
    estimatedMarketValue: summary.estimatedMarketValue + branch.estimatedMarketValue,
    communityCoverage: summary.communityCoverage + branch.communityCoverage,
  }),
  { opportunityCount: 0, potentialCustomers: 0, estimatedMarketValue: 0, communityCoverage: 0 },
);

const topBranch = branchComparison[0];

const comparisonMetrics = [
  { label: 'Top Ranked Branch', value: topBranch.branch, change: `${topBranch.opportunityCount} active opportunities`, icon: Award, tone: 'gold' },
  { label: 'Total Opportunities', value: totals.opportunityCount.toLocaleString(), change: 'Across 8 priority branches', icon: MapPinned, tone: 'green' },
  { label: 'Potential Customers', value: totals.potentialCustomers.toLocaleString(), change: 'Estimated reachable customers', icon: UsersRound, tone: 'green' },
  { label: 'Estimated Market Value', value: `NGN ${totals.estimatedMarketValue}M`, change: `${totals.communityCoverage} communities covered`, icon: Banknote, tone: 'gold' },
];

const radarData = branchComparison.slice(0, 5).map((branch) => ({
  branch: branch.branch,
  Opportunities: branch.opportunityCount,
  Coverage: branch.communityCoverage * 3,
  Readiness: branch.conversionReadiness,
}));

function formatNgn(value) {
  return `NGN ${value}M`;
}

export default function BranchComparison() {
  return (
    <>
      <PageHeader
        eyebrow="Regional performance"
        title="Branch comparison"
        description="Compare branch rankings, opportunity volume, customer potential, market value, and community coverage for expansion decisions."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {comparisonMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <section className="panel mb-6 overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="section-title">Branch rankings</h2>
          <p className="mt-1 text-sm text-slate-500">Ranked by opportunity volume, market value, customer reach, and coverage readiness.</p>
        </div>
        <div className="grid gap-0 divide-y divide-slate-100 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {branchComparison.slice(0, 4).map((branch) => (
            <div key={branch.branch} className="bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-lapo-mint text-sm font-black text-lapo-emerald">#{branch.rank}</span>
                <span className="rounded-full bg-lapo-gold/15 px-2.5 py-1 text-xs font-bold text-amber-700">{branch.region}</span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-ink">{branch.branch}</h3>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Opportunities</span>
                  <span className="font-bold text-ink">{branch.opportunityCount}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Customers</span>
                  <span className="font-bold text-ink">{branch.potentialCustomers.toLocaleString()}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Market value</span>
                  <span className="font-bold text-ink">{formatNgn(branch.estimatedMarketValue)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.85fr]">
        <ChartCard title="Opportunity Counts and Market Value" subtitle="Branch-level opportunity volume against estimated value">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={branchComparison} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="branch" stroke="#64748b" tickLine={false} axisLine={false} />
              <YAxis yAxisId="left" stroke="#64748b" tickLine={false} axisLine={false} />
              <YAxis yAxisId="right" orientation="right" stroke="#64748b" tickLine={false} axisLine={false} tickFormatter={formatNgn} />
              <Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [name === 'estimatedMarketValue' ? formatNgn(value) : value.toLocaleString(), name === 'estimatedMarketValue' ? 'Market value' : 'Opportunity count']} />
              <Legend iconType="circle" />
              <Bar yAxisId="left" dataKey="opportunityCount" name="Opportunity count" fill="#008751" radius={[6, 6, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="estimatedMarketValue" name="Market value" stroke="#f58220" strokeWidth={3} dot={{ r: 4 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Top Branch Readiness" subtitle="Top 5 branches by opportunity, coverage, and conversion readiness">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="branch" tick={{ fill: '#64748b', fontSize: 12 }} />
              <PolarRadiusAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Radar dataKey="Opportunities" stroke="#008751" fill="#008751" fillOpacity={0.18} strokeWidth={2} />
              <Radar dataKey="Coverage" stroke="#f4b400" fill="#f4b400" fillOpacity={0.16} strokeWidth={2} />
              <Radar dataKey="Readiness" stroke="#f58220" fill="#f58220" fillOpacity={0.12} strokeWidth={2} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <ChartCard title="Potential Customers by Branch" subtitle="Estimated customer reach from field intelligence">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={branchComparison} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="branch" stroke="#64748b" tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
              <Tooltip contentStyle={tooltipStyle} formatter={(value) => value.toLocaleString()} />
              <Bar dataKey="potentialCustomers" name="Potential customers" fill="#008751" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Community Coverage" subtitle="Validated community coverage and conversion readiness">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={branchComparison} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="branch" stroke="#64748b" tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" />
              <Bar dataKey="communityCoverage" name="Community coverage" fill="#f4b400" radius={[6, 6, 0, 0]} />
              <Bar dataKey="conversionReadiness" name="Conversion readiness" fill="#f58220" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="mt-6">
        <DataTable
          rows={branchComparison}
          columns={[
            { key: 'rank', label: 'Rank', render: (row) => <span className="font-black text-lapo-green">#{row.rank}</span> },
            { key: 'branch', label: 'Branch' },
            { key: 'region', label: 'Region' },
            { key: 'opportunityCount', label: 'Opportunities' },
            { key: 'potentialCustomers', label: 'Potential Customers', render: (row) => row.potentialCustomers.toLocaleString() },
            { key: 'estimatedMarketValue', label: 'Market Value', render: (row) => formatNgn(row.estimatedMarketValue) },
            { key: 'communityCoverage', label: 'Community Coverage' },
            { key: 'conversionReadiness', label: 'Readiness', render: (row) => `${row.conversionReadiness}%` },
          ]}
        />
      </div>
    </>
  );
}
