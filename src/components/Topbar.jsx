import { Bell, Menu, Search } from 'lucide-react';
import lapoLogo from '../assets/lapo-logo.png';

export default function Topbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-[#f5f7f4]/90 backdrop-blur">
      <div className="flex h-20 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button className="rounded-md border border-slate-200 bg-white p-2 text-slate-700 lg:hidden" onClick={onMenuClick} aria-label="Open sidebar">
            <Menu size={21} />
          </button>
          <div className="hidden h-10 w-20 place-items-center rounded-lg bg-white px-2 ring-1 ring-slate-200 sm:grid lg:hidden">
            <img src={lapoLogo} alt="LAPO Microfinance Bank" className="h-7 w-auto" />
          </div>
          <div>
            <p className="muted-label">Market Intelligence Operations</p>
            <h2 className="text-xl font-bold text-ink sm:text-2xl">LAPO MIH Command Center</h2>
          </div>
        </div>

        <div className="hidden min-w-72 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 md:flex">
          <Search size={18} className="text-slate-400" />
          <input className="w-full bg-transparent text-sm outline-none" placeholder="Search communities, branches, officers" />
        </div>

        <div className="flex items-center gap-3">
          <button className="relative rounded-lg border border-slate-200 bg-white p-2.5 text-slate-700">
            <Bell size={19} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-lapo-gold" />
          </button>
          <div className="hidden items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 sm:flex">
            <div className="grid h-9 w-9 place-items-center rounded-md bg-lapo-mint text-sm font-bold text-lapo-emerald">GA</div>
            <div className="text-sm">
              <p className="font-bold text-ink">Grace Admin</p>
              <p className="text-xs text-slate-500">Regional Admin</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
