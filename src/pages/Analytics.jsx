import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Banknote, BarChart3, Target, TrendingUp } from 'lucide-react';
import ChartCard from '../components/ChartCard.jsx';
import MetricCard from '../components/MetricCard.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { branchPerformance, loanCategoryDistribution, monthlyOpportunity, opportunities } from '../data/mockData.js';

const chartColors = ['#008751', '#f4b400', '#f58220', '#0f766e', '#2563eb'];

const tooltipStyle = {
  border: '1px solid #d8e2dc',
  borderRadius: 8,
  boxShadow: '0 18px 45px rgba(23, 32, 51, 0.12)',
};

const branchComparison = branchPerformance.map((branch) => ({
  ...branch,
  opportunityValue: opportunities.filter((item) => item.branch === branch.branch).reduce((total, item) => total + item.estimatedValue, 0),
}));

const monthlyGrowth = monthlyOpportunity.map((item, index, source) => {
  const previous = source[index - 1]?.opportunities || item.opportunities;
  const growth = index === 0 ? 0 : Math.round(((item.opportunities - previous) / previous) * 100);

  return {
    ...item,
    growth,
    revenue: Math.round(item.value * 0.16),
  };
});

const revenuePotential = opportunities
  .map((item) => ({
    community: item.community,
    branch: item.branch,
    marketValue: item.estimatedValue,
    revenue: Math.round(item.estimatedValue * 0.16),
    score: item.score,
  }))
  .sort((a, b) => b.revenue - a.revenue)
  .slice(0, 6);

const analyticsMetrics = [
  { label: 'Demand Growth', value: '+29%', change: 'Average monthly opportunity lift', icon: TrendingUp, tone: 'green' },
  { label: 'Revenue Potential', value: 'NGN 158M', change: 'Modeled at 16% yield', icon: Banknote, tone: 'gold' },
  { label: 'High-Score Markets', value: '5', change: 'Opportunity score above 80', icon: Target, tone: 'green' },
  { label: 'Tracked Categories', value: '5', change: 'Across validated demand', icon: BarChart3, tone: 'gold' },
];

function formatNgn(value) {
  return `NGN ${value}M`;
}

export default function Analytics() {
  return (
    <>
      <PageHeader
        eyebrow="Business intelligence"
        title="Analytics"
        description="Executive analytics for LAPO market intelligence, demand growth, branch performance, category distribution, and revenue potential."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {analyticsMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.85fr]">
        <ChartCard title="Demand Growth Trend" subtitle="Estimated market demand and potential customer reach">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyOpportunity} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="demandGrowth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#008751" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#008751" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#64748b" tickLine={false} axisLine={false} />
              <YAxis yAxisId="left" stroke="#64748b" tickLine={false} axisLine={false} tickFormatter={formatNgn} />
              <YAxis yAxisId="right" orientation="right" stroke="#64748b" tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
              <Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [name === 'value' ? formatNgn(value) : value.toLocaleString(), name === 'value' ? 'Estimated market value' : 'Potential customers']} />
              <Legend iconType="circle" />
              <Area yAxisId="left" type="monotone" dataKey="value" name="Market value" stroke="#008751" fill="url(#demandGrowth)" strokeWidth={3} />
              <Line yAxisId="right" type="monotone" dataKey="customers" name="Potential customers" stroke="#f4b400" strokeWidth={3} dot={{ r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Opportunity Distribution by Category" subtitle="Share of validated demand by product">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 8, right: 8, bottom: 20, left: 8 }}>
              <Pie data={loanCategoryDistribution} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={3}>
                {loanCategoryDistribution.map((item, index) => (
                  <Cell key={item.name} fill={chartColors[index % chartColors.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} formatter={(value, name, item) => [`${value}% (${item.payload.amount})`, name]} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12, lineHeight: '18px' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <ChartCard title="Branch Performance Comparison" subtitle="Demand index, portfolio strength, and opportunity value by branch">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={branchComparison} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="branch" stroke="#64748b" tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [name === 'opportunityValue' ? formatNgn(value) : value, name === 'opportunityValue' ? 'Opportunity value' : name]} />
              <Legend iconType="circle" />
              <Bar dataKey="demand" name="Demand index" fill="#008751" radius={[6, 6, 0, 0]} />
              <Bar dataKey="portfolio" name="Portfolio index" fill="#f4b400" radius={[6, 6, 0, 0]} />
              <Bar dataKey="opportunityValue" name="Opportunity value" fill="#f58220" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Monthly Opportunity Growth" subtitle="Validated opportunity count with month-over-month growth">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={monthlyGrowth} margin={{ top: 10, right: 22, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#64748b" tickLine={false} axisLine={false} />
              <YAxis yAxisId="left" stroke="#64748b" tickLine={false} axisLine={false} />
              <YAxis yAxisId="right" orientation="right" stroke="#64748b" tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
              <Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [name === 'growth' ? `${value}%` : value, name === 'growth' ? 'MoM growth' : 'Opportunities']} />
              <Legend iconType="circle" />
              <Bar yAxisId="left" dataKey="opportunities" name="Opportunities" fill="#008751" radius={[6, 6, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="growth" name="MoM growth" stroke="#f58220" strokeWidth={3} dot={{ r: 4 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="mt-6">
        <ChartCard title="Estimated Revenue Potential" subtitle="Modeled revenue from top opportunity communities at 16% expected yield">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenuePotential} layout="vertical" margin={{ top: 6, right: 32, left: 44, bottom: 6 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
              <XAxis type="number" stroke="#64748b" tickLine={false} axisLine={false} tickFormatter={formatNgn} />
              <YAxis dataKey="community" type="category" width={145} stroke="#64748b" tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [formatNgn(value), name === 'revenue' ? 'Revenue potential' : 'Market value']} />
              <Legend iconType="circle" />
              <Bar dataKey="revenue" name="Revenue potential" fill="#008751" radius={[0, 6, 6, 0]} barSize={18} />
              <Bar dataKey="marketValue" name="Market value" fill="#f4b400" radius={[0, 6, 6, 0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </>
  );
}
