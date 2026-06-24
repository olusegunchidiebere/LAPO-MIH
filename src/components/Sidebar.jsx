import { NavLink } from 'react-router-dom';
import {
  BarChart3,
  ClipboardList,
  FileBarChart,
  Home,
  Map,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  X,
} from 'lucide-react';
import lapoLogo from '../assets/lapo-logo.png';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: Home },
  { label: 'Field Visits', path: '/field-visits', icon: ClipboardList },
  { label: 'Opportunity Map', path: '/opportunity-map', icon: Map },
  { label: 'Analytics', path: '/analytics', icon: BarChart3 },
  { label: 'Branch Comparison', path: '/branch-comparison', icon: Users },
  { label: 'Reports', path: '/reports', icon: FileBarChart },
  { label: 'Admin', path: '/admin', icon: ShieldCheck },
  { label: 'Settings', path: '/settings', icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-ink/40 transition lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col overflow-y-auto border-r border-white/10 bg-ink text-white transition-transform duration-300 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="relative flex min-h-36 flex-col justify-between border-b border-white/10 px-5 pb-5 pt-4">
          <div className="flex items-start justify-between gap-3">
            <img src={lapoLogo} alt="LAPO Microfinance Bank" className="h-12 w-auto object-contain" />
            <button className="rounded-md p-2 text-white/70 hover:bg-white/10 lg:hidden" onClick={onClose} aria-label="Close sidebar">
              <X size={20} />
            </button>
          </div>
          <div>
            <h1 className="text-lg font-black leading-tight text-white">Market Intelligence Hub</h1>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-lapo-gold">Executive console</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition ${
                  isActive ? 'bg-lapo-green text-white shadow-lg shadow-lapo-green/25' : 'text-white/72 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="m-4 rounded-lg border border-white/10 bg-white/5 p-4">
          <div className="mb-3 flex items-center gap-2 text-lapo-gold">
            <SlidersHorizontal size={18} />
            <p className="text-sm font-bold">Active Role</p>
          </div>
          <p className="text-sm text-white/76">Regional Admin access with branch-level intelligence views.</p>
        </div>
      </aside>
    </>
  );
}
