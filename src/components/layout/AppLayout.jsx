import React, { useMemo, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  GitCompareArrows,
  BrainCircuit,
  AlertTriangle,
  Lightbulb,
  UserCheck,
  Settings,
  Search,
  Bell,
  Building2,
  ChevronRight,
  Menu,
  X,
  PlayCircle,
  ShieldCheck,
  RotateCcw,
  FlaskConical,
} from 'lucide-react';
import { useHCX } from '../../context/HCXContext';
import NimbusDemoWalkthrough from '../demo/NimbusDemoWalkthrough';

const NAV_ITEMS = [
  { label: 'Overview', to: '/', icon: LayoutDashboard },
  { label: 'Employees', to: '/employees', icon: Users },
  { label: 'Projects', to: '/projects', icon: FolderKanban },
  { label: 'Talent Matching', to: '/matching', icon: GitCompareArrows },
  { label: 'Skill Intelligence', to: '/skill-intelligence', icon: BrainCircuit },
  { label: 'Gap Analysis', to: '/gap-analysis', icon: AlertTriangle },
  { label: 'Recommendations', to: '/recommendations', icon: Lightbulb },
  { label: 'Employee Portal', to: '/portal', icon: UserCheck },
  { label: 'Settings', to: '/settings', icon: Settings },
];

const ROUTE_TITLES = {
  '/': 'Overview',
  '/employees': 'Employees',
  '/projects': 'Projects',
  '/matching': 'Talent Matching',
  '/skill-intelligence': 'Skill Intelligence',
  '/gap-analysis': 'Gap Analysis',
  '/recommendations': 'Recommendations & Insights',
  '/portal': 'Employee Portal',
  '/settings': 'Settings & Governance',
};

export default function AppLayout() {
  const {
    organizationName,
    employees,
    projects,
    taxonomy,
    notifications,
    markAllNotificationsRead,
    currentUserRole,
    setCurrentUserRole,
    setDemoModalOpen,
    resetDemoData,
  } = useHCX();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const breadcrumbs = useMemo(() => {
    const parts = location.pathname.split('/').filter(Boolean);
    if (parts.length === 0) return [{ label: 'Overview', to: '/' }];
    const baseRoute = `/${parts[0]}`;
    const crumbs = [{ label: 'HCX', to: '/' }];
    crumbs.push({ label: ROUTE_TITLES[baseRoute] || parts[0], to: baseRoute });
    if (parts[1]) {
      const emp = employees.find((e) => e.id === parts[1]);
      crumbs.push({ label: emp ? emp.name : parts[1], to: location.pathname });
    }
    return crumbs;
  }, [location.pathname, employees]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { employees: [], skills: [], projects: [] };
    return {
      employees: employees
        .filter(
          (e) =>
            e.name.toLowerCase().includes(q) ||
            e.title.toLowerCase().includes(q) ||
            e.department.toLowerCase().includes(q) ||
            e.skills.some((s) => s.name.toLowerCase().includes(q))
        )
        .slice(0, 4),
      projects: projects.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 3),
      skills: taxonomy
        .filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            (s.synonyms || []).some((syn) => syn.toLowerCase().includes(q))
        )
        .slice(0, 3),
    };
  }, [searchQuery, employees, projects, taxonomy]);

  const hasSearchHits =
    searchResults.employees.length > 0 ||
    searchResults.projects.length > 0 ||
    searchResults.skills.length > 0;

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-slate-900 text-slate-300">
      <div className="px-5 py-5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
            HCX
          </div>
          <div>
            <div className="text-sm font-semibold text-white tracking-tight leading-tight">
              Human Capital
            </div>
            <div className="text-[11px] text-indigo-300 font-medium">Exchange Platform</div>
          </div>
        </div>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden text-slate-400 hover:text-white p-1"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-3 pt-4 pb-2">
        <button
          onClick={() => {
            setDemoModalOpen(true);
            setMobileOpen(false);
          }}
          className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-200 text-xs font-medium transition-colors"
        >
          <span className="flex items-center gap-2">
            <PlayCircle className="w-4 h-4 text-indigo-400" />
            5-Min Nimbus Demo Guide
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="rounded-lg bg-slate-800/60 p-3 border border-slate-700/60">
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-300">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            Evidence-First Governance
          </div>
          <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
            Zero protected traits used. Human approval required for all staffing decisions.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/60"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-64 max-w-[80vw] h-full z-10">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav aria-label="Breadcrumb" className="hidden md:flex items-center gap-1.5 text-xs text-slate-500">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.to + idx}>
                  {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
                  <button
                    onClick={() => navigate(crumb.to)}
                    className={`hover:text-indigo-600 transition-colors ${
                      idx === breadcrumbs.length - 1 ? 'font-semibold text-slate-900' : ''
                    }`}
                  >
                    {crumb.label}
                  </button>
                </React.Fragment>
              ))}
            </nav>
          </div>

          {/* Global Search */}
          <div className="relative flex-1 max-w-md">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                placeholder="Search employees, skills (e.g. Forecasting), or projects..."
                className="w-full pl-9 pr-4 py-1.5 text-sm bg-slate-100/80 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-indigo-400 transition-colors"
              />
            </div>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden z-40">
                {!hasSearchHits ? (
                  <div className="p-4 text-xs text-slate-500 text-center">
                    No matching employees, projects, or canonical skills found.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                    {searchResults.employees.length > 0 && (
                      <div className="p-2">
                        <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Employees
                        </div>
                        {searchResults.employees.map((emp) => (
                          <button
                            key={emp.id}
                            onMouseDown={() => {
                              navigate(`/employees/${emp.id}`);
                              setSearchQuery('');
                            }}
                            className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-50 flex items-center justify-between text-xs"
                          >
                            <div>
                              <span className="font-medium text-slate-900">{emp.name}</span>
                              <span className="text-slate-500 ml-2">
                                {emp.title} • {emp.department}
                              </span>
                            </div>
                            <span className="text-indigo-600 font-medium">{emp.availabilityPct}% avail</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {searchResults.projects.length > 0 && (
                      <div className="p-2">
                        <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Projects
                        </div>
                        {searchResults.projects.map((p) => (
                          <button
                            key={p.id}
                            onMouseDown={() => {
                              navigate('/matching');
                              setSearchQuery('');
                            }}
                            className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-50 text-xs flex items-center justify-between"
                          >
                            <span className="font-medium text-slate-900">{p.name}</span>
                            <span className="text-slate-500">{p.roles.length} roles</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {searchResults.skills.length > 0 && (
                      <div className="p-2">
                        <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Canonical Skills
                        </div>
                        {searchResults.skills.map((s) => (
                          <button
                            key={s.name}
                            onMouseDown={() => {
                              navigate('/gap-analysis');
                              setSearchQuery('');
                            }}
                            className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-50 text-xs flex items-center justify-between"
                          >
                            <span className="font-medium text-slate-900">{s.name}</span>
                            <span className="text-slate-400">{s.category}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Controls: Org, Notifications, Profile */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-800 text-xs font-semibold">
              <Building2 className="w-3.5 h-3.5 text-indigo-600" />
              {organizationName}
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setProfileOpen(false);
                }}
                className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-indigo-600" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-slate-200 shadow-xl z-40 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-900">
                      Intelligence Alerts ({unreadCount})
                    </span>
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-medium text-indigo-600 hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        onClick={() => {
                          setNotifOpen(false);
                          if (n.route) navigate(n.route);
                        }}
                        className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors ${
                          !n.read ? 'bg-indigo-50/30' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-900">{n.title}</span>
                          <span className="text-[10px] text-slate-400">{n.time}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-snug">{n.message}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Switcher */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen((o) => !o);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 pl-2 pr-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-semibold">
                  NR
                </div>
                <div className="hidden md:block text-left">
                  <div className="text-xs font-semibold text-slate-900 leading-none">
                    {currentUserRole === 'Employee Self-Service' ? 'Priya Sharma' : 'Demo Workspace'}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{currentUserRole}</div>
                </div>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-60 bg-white rounded-xl border border-slate-200 shadow-xl z-40 p-2">
                  <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Switch Active Perspective
                  </div>
                  {[
                    { role: 'Head of Talent Intelligence', route: '/' },
                    { role: 'Project Lead (Demand Forecasting)', route: '/matching' },
                    { role: 'Employee Self-Service', route: '/portal' },
                  ].map((opt) => (
                    <button
                      key={opt.role}
                      onClick={() => {
                        setCurrentUserRole(opt.role);
                        setProfileOpen(false);
                        navigate(opt.route);
                      }}
                      className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors ${
                        currentUserRole === opt.role
                          ? 'bg-indigo-50 text-indigo-700 font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {opt.role}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Persistent Synthetic Demo Mode Strip */}
        <div className="bg-amber-50/90 border-b border-amber-200/80 px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-amber-950">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 font-semibold px-2 py-0.5 rounded bg-amber-200/70 text-amber-900">
              <FlaskConical className="w-3 h-3" />
              SYNTHETIC DEMO DATA
            </span>
            <span className="hidden sm:inline text-amber-800">
              Running locally on 60 synthetic Nimbus Retail profiles &amp; deterministic engines (zero external credentials required).
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDemoModalOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors"
            >
              <PlayCircle className="w-3 h-3" />
              Demo Mode (8 Steps)
            </button>
            <button
              onClick={() => navigate('/settings')}
              className="px-2 py-0.5 rounded border border-amber-300 bg-white/80 hover:bg-white font-medium text-amber-900"
            >
              Methodology &amp; Trust
            </button>
            <button
              onClick={() => {
                resetDemoData();
                navigate('/');
              }}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-amber-300 bg-white/80 hover:bg-white font-medium text-amber-900"
              title="Reset Nimbus Retail demo dataset to initial state"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Demo Data
            </button>
          </div>
        </div>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>

      <NimbusDemoWalkthrough />
    </div>
  );
}
