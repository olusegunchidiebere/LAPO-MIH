import { Banknote, BarChart3, Building2, Download, TrendingUp, UsersRound } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import ChartCard from '../components/ChartCard.jsx';
import MetricCard from '../components/MetricCard.jsx';
import PageHeader from '../components/PageHeader.jsx';
import SmartRecommendations from '../components/SmartRecommendations.jsx';
import {
  loanCategoryDistribution,
  monthlyOpportunity,
  summaryMetrics,
  topOpportunityCommunities,
} from '../data/mockData.js';

const icons = [TrendingUp, UsersRound, Banknote, Building2, BarChart3];
const pieColors = ['#008751', '#f4b400', '#0f766e', '#2563eb', '#9333ea'];

const formatNgn = (value) => `NGN ${value}M`;
const tooltipStyle = {
  border: '1px solid #d8e2dc',
  borderRadius: 8,
  boxShadow: '0 18px 45px rgba(23, 32, 51, 0.12)',
};

export default function Dashboard() {
  return (
    <>
      <PageHeader
        eyebrow="Executive dashboard"
        title="LAPO market opportunity command center"
        description="A boardroom-ready view of high-value communities, likely customer reach, and the loan products creating the strongest field demand."
        actions={
          <button className="inline-flex items-center gap-2 rounded-lg bg-lapo-green px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-lapo-green/20 transition hover:bg-lapo-emerald">
            <Download size={17} />
            Export Brief
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {summaryMetrics.map((metric, index) => (
          <MetricCard key={metric.label} {...metric} icon={icons[index]} />
        ))}
      </div>

      <div className="mt-6">
        <SmartRecommendations />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
        <ChartCard title="Opportunity Trend" subtitle="Monthly growth in validated opportunities and reachable customers">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyOpportunity} margin={{ top: 12, right: 24, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#64748b" tickLine={false} axisLine={false} />
              <YAxis yAxisId="left" stroke="#64748b" tickLine={false} axisLine={false} />
              <YAxis yAxisId="right" orientation="right" stroke="#64748b" tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
              <Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [name === 'customers' ? value.toLocaleString() : value, name === 'opportunities' ? 'Opportunities' : 'Potential customers']} />
              <Legend verticalAlign="top" height={36} iconType="circle" />
              <Line yAxisId="left" type="monotone" dataKey="opportunities" stroke="#008751" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 7 }} />
              <Line yAxisId="right" type="monotone" dataKey="customers" stroke="#f4b400" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 7 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Loan Category Distribution" subtitle="Validated demand share by requested LAPO product">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 8, right: 8, bottom: 20, left: 8 }}>
              <Pie
                data={loanCategoryDistribution}
                dataKey="value"
                nameKey="name"
                innerRadius={58}
                outerRadius={92}
                paddingAngle={3}
              >
                {loanCategoryDistribution.map((entry, index) => (
                  <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} formatter={(value, name, item) => [`${value}% (${item.payload.amount})`, name]} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12, lineHeight: '18px' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="mt-6">
        <ChartCard title="Top Opportunity Communities" subtitle="Communities ranked by active opportunities and estimated market value">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topOpportunityCommunities} layout="vertical" margin={{ top: 6, right: 36, left: 42, bottom: 6 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
              <XAxis type="number" stroke="#64748b" tickLine={false} axisLine={false} />
              <YAxis dataKey="community" type="category" width={145} stroke="#64748b" tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [name === 'value' ? formatNgn(value) : value, name === 'value' ? 'Market value' : 'Opportunities']} />
              <Legend verticalAlign="top" height={36} iconType="circle" />
              <Bar dataKey="opportunities" name="Opportunities" fill="#008751" radius={[0, 6, 6, 0]} barSize={18} />
              <Bar dataKey="value" name="Market value" fill="#f4b400" radius={[0, 6, 6, 0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </>
  );
}
