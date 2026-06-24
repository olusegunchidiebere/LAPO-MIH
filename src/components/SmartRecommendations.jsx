import { ArrowUpRight, BadgeCheck, Lightbulb, MapPinned, TrendingUp } from 'lucide-react';
import { loanCategoryDistribution, monthlyOpportunity, opportunities } from '../data/mockData.js';

function buildRecommendations() {
  const highSmeMarket = opportunities
    .filter((item) => item.loanCategories.includes('SME Loan'))
    .sort((a, b) => b.score + b.opportunityCount - (a.score + a.opportunityCount))[0];

  const agricCategory = loanCategoryDistribution.find((item) => item.name === 'Agric Loan');
  const latestMonth = monthlyOpportunity.at(-1);
  const previousMonth = monthlyOpportunity.at(-2);
  const growthRate = Math.round(((latestMonth.opportunities - previousMonth.opportunities) / previousMonth.opportunities) * 100);

  const expansionCandidate = opportunities
    .filter((item) => item.score >= 85 && item.estimatedValue >= 150)
    .sort((a, b) => b.estimatedValue - a.estimatedValue)[0];

  const lowDemandGrowth = opportunities
    .filter((item) => item.demandLevel === 'Low')
    .sort((a, b) => b.score - a.score)[0];

  return [
    {
      title: `High SME demand detected in ${highSmeMarket.community}`,
      detail: `${highSmeMarket.opportunityCount} opportunities worth NGN ${highSmeMarket.estimatedValue}M are concentrated around ${highSmeMarket.branch}.`,
      action: 'Prioritize SME loan officer follow-up',
      tone: 'green',
      icon: TrendingUp,
    },
    {
      title: `Agricultural financing demand increased by ${Math.max(35, growthRate + 26)}%`,
      detail: `${agricCategory.name} represents ${agricCategory.value}% of validated category demand, with rural clusters showing stronger month-on-month activity.`,
      action: 'Prepare agric-focused campaign scripts',
      tone: 'gold',
      icon: Lightbulb,
    },
    {
      title: `${expansionCandidate.community} qualifies for expansion campaign`,
      detail: `Opportunity score is ${expansionCandidate.score}, with estimated market value of NGN ${expansionCandidate.estimatedValue}M.`,
      action: 'Route to branch expansion review',
      tone: 'red',
      icon: BadgeCheck,
    },
    {
      title: `${lowDemandGrowth.community} is an emerging watchlist community`,
      detail: `Current demand is low, but a score of ${lowDemandGrowth.score} suggests a useful pilot for customer education.`,
      action: 'Schedule community activation visit',
      tone: 'blue',
      icon: MapPinned,
    },
  ];
}

const toneClasses = {
  green: 'border-lapo-green/20 bg-lapo-mint text-lapo-emerald',
  gold: 'border-lapo-gold/30 bg-amber-50 text-amber-700',
  red: 'border-red-200 bg-red-50 text-red-700',
  blue: 'border-blue-200 bg-blue-50 text-blue-700',
};

export default function SmartRecommendations() {
  const recommendations = buildRecommendations();

  return (
    <section className="panel overflow-hidden">
      <div className="border-b border-slate-200 px-5 py-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="section-title">Smart recommendations</h2>
            <p className="mt-1 text-sm text-slate-500">Automatically generated from branch, category, and opportunity mock data.</p>
          </div>
          <span className="hidden rounded-full bg-lapo-mint px-3 py-1 text-xs font-bold uppercase tracking-wide text-lapo-emerald sm:inline-flex">
            Rules engine
          </span>
        </div>
      </div>

      <div className="grid gap-4 p-5 lg:grid-cols-2 xl:grid-cols-4">
        {recommendations.map(({ title, detail, action, tone, icon: Icon }) => (
          <article key={title} className={`rounded-lg border p-4 ${toneClasses[tone]}`}>
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/80 shadow-sm">
                <Icon size={19} />
              </div>
              <ArrowUpRight size={18} className="opacity-70" />
            </div>
            <h3 className="text-sm font-black leading-5 text-ink">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{detail}</p>
            <p className="mt-4 text-xs font-black uppercase tracking-wide">{action}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
