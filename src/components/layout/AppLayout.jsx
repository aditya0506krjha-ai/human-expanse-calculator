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
    <div className="flex flex-col h-full bg-white text-[#78716C] border-r border-[#EAE7E1]">
      <div className="px-5 py-5 border-b border-[#EAE7E1] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-linear-to-br from-[#E8EFE8] via-[#EFEDF4] to-[#FFE7E4] border border-[#EAE7E1] flex items-center justify-center text-[#292524] font-semibold text-sm shadow-2xs">
            HCX
          </div>
          <div>
            <div className="text-sm font-semibold text-[#292524] tracking-tight leading-tight">
              Human Capital
            </div>
            <div className="font-hand text-base text-[#78716C] leading-none mt-0.5">
              exchange workspace
            </div>
          </div>
        </div>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden text-[#78716C] hover:text-[#292524] p-1"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-3.5 pt-4 pb-2">
        <button
          onClick={() => {
            setDemoModalOpen(true);
            setMobileOpen(false);
          }}
          className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-[#FFF0EE] hover:bg-[#FFB7B2]/55 border border-[#FFB7B2] text-[#292524] text-xs font-medium transition-all duration-300"
        >
          <span className="flex items-center gap-2">
            <PlayCircle className="w-4 h-4 text-[#96423D]" />
            5-Min Nimbus Demo Guide
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-[#78716C]" />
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
                `flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#E8EFE8] text-[#292524] border border-[#D0DFD1] shadow-2xs'
                    : 'text-[#78716C] hover:bg-[#F7F5EF] hover:text-[#292524] border border-transparent'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-[#35523C]' : 'text-[#78716C]'
                    }`}
                  />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#EAE7E1]">
        <div className="rounded-[20px] bg-[#EFEDF4]/75 p-3.5 border border-[#EAE7E1]">
          <div className="flex items-center gap-2 text-xs font-medium text-[#292524]">
            <ShieldCheck className="w-4 h-4 shrink-0 text-[#4E4570]" />
            Evidence-First Governance
          </div>
          <p className="text-[11px] text-[#78716C] mt-1 leading-relaxed">
            Zero protected traits used. Human approval required for all staffing decisions.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#FDFCF8] text-[#292524]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#292524]/30 backdrop-blur-xs"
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
        <header className="sticky top-0 z-30 bg-[#FDFCF8]/90 backdrop-blur-md border-b border-[#EAE7E1] px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl text-[#78716C] hover:bg-[#E8EFE8] hover:text-[#292524]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav aria-label="Breadcrumb" className="hidden md:flex items-center gap-1.5 text-xs text-[#78716C]">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.to + idx}>
                  {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#C6C0B6]" />}
                  <button
                    onClick={() => navigate(crumb.to)}
                    className={`hover:text-[#292524] transition-colors ${
                      idx === breadcrumbs.length - 1 ? 'font-semibold text-[#292524]' : ''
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
              <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                placeholder="Search employees, skills (e.g. Forecasting), or projects..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-white text-[#292524] placeholder:text-[#78716C]/70 border border-[#EAE7E1] rounded-full focus:outline-none focus:border-[#B9CEBA] focus:ring-2 focus:ring-[#E8EFE8] transition-all"
              />
            </div>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white rounded-[22px] border border-[#EAE7E1] shadow-[0_12px_32px_-8px_rgba(41,37,36,0.12)] overflow-hidden z-40">
                {!hasSearchHits ? (
                  <div className="p-4 text-xs text-[#78716C] text-center">
                    No matching employees, projects, or canonical skills found.
                  </div>
                ) : (
                  <div className="divide-y divide-[#EAE7E1] max-h-80 overflow-y-auto">
                    {searchResults.employees.length > 0 && (
                      <div className="p-2.5">
                        <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#78716C]">
                          Employees
                        </div>
                        {searchResults.employees.map((emp) => (
                          <button
                            key={emp.id}
                            onMouseDown={() => {
                              navigate(`/employees/${emp.id}`);
                              setSearchQuery('');
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#E8EFE8]/60 flex items-center justify-between text-xs transition-colors"
                          >
                            <div>
                              <span className="font-medium text-[#292524]">{emp.name}</span>
                              <span className="text-[#78716C] ml-2">
                                {emp.title} • {emp.department}
                              </span>
                            </div>
                            <span className="text-[#35523C] font-medium">{emp.availabilityPct}% avail</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {searchResults.projects.length > 0 && (
                      <div className="p-2.5">
                        <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#78716C]">
                          Projects
                        </div>
                        {searchResults.projects.map((p) => (
                          <button
                            key={p.id}
                            onMouseDown={() => {
                              navigate('/matching');
                              setSearchQuery('');
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#EFEDF4]/70 text-xs flex items-center justify-between transition-colors"
                          >
                            <span className="font-medium text-[#292524]">{p.name}</span>
                            <span className="text-[#78716C]">{p.roles.length} roles</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {searchResults.skills.length > 0 && (
                      <div className="p-2.5">
                        <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#78716C]">
                          Canonical Skills
                        </div>
                        {searchResults.skills.map((s) => (
                          <button
                            key={s.name}
                            onMouseDown={() => {
                              navigate('/gap-analysis');
                              setSearchQuery('');
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#E8EFE8]/60 text-xs flex items-center justify-between transition-colors"
                          >
                            <span className="font-medium text-[#292524]">{s.name}</span>
                            <span className="text-[#78716C]">{s.category}</span>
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
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EFEDF4] border border-[#EAE7E1] text-[#292524] text-xs font-medium">
              <Building2 className="w-3.5 h-3.5 text-[#5B4F82]" />
              {organizationName}
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setProfileOpen(false);
                }}
                className="relative p-2 rounded-full bg-white border border-[#EAE7E1] text-[#78716C] hover:text-[#292524] hover:bg-[#F7F5EF] transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F29C96]" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-[22px] border border-[#EAE7E1] shadow-[0_12px_32px_-8px_rgba(41,37,36,0.12)] z-40 overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#EAE7E1] flex items-center justify-between bg-[#FDFCF8]">
                    <span className="text-xs font-semibold text-[#292524]">
                      Intelligence Alerts ({unreadCount})
                    </span>
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-medium text-[#78716C] hover:text-[#292524] underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="divide-y divide-[#EAE7E1] max-h-80 overflow-y-auto">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        onClick={() => {
                          setNotifOpen(false);
                          if (n.route) navigate(n.route);
                        }}
                        className={`w-full text-left px-4 py-3 hover:bg-[#E8EFE8]/45 transition-colors ${
                          !n.read ? 'bg-[#EFEDF4]/40' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#292524]">{n.title}</span>
                          <span className="text-[10px] text-[#78716C]">{n.time}</span>
                        </div>
                        <p className="text-xs text-[#78716C] mt-0.5 leading-snug">{n.message}</p>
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
                className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-white border border-[#EAE7E1] hover:bg-[#F7F5EF] transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-[#E8EFE8] border border-[#D0DFD1] text-[#292524] flex items-center justify-center text-xs font-semibold">
                  NR
                </div>
                <div className="hidden md:block text-left">
                  <div className="text-xs font-semibold text-[#292524] leading-none">
                    {currentUserRole === 'Employee Self-Service' ? 'Priya Sharma' : 'Demo Workspace'}
                  </div>
                  <div className="text-[10px] text-[#78716C] mt-0.5">{currentUserRole}</div>
                </div>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-[22px] border border-[#EAE7E1] shadow-[0_12px_32px_-8px_rgba(41,37,36,0.12)] z-40 p-2">
                  <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#78716C]">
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
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors ${
                        currentUserRole === opt.role
                          ? 'bg-[#E8EFE8] text-[#292524] font-semibold'
                          : 'text-[#78716C] hover:bg-[#F7F5EF] hover:text-[#292524]'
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
        <div className="bg-[#F6F3EC] border-b border-[#EAE7E1] px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#292524]">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 font-semibold px-2.5 py-0.5 rounded-full bg-[#EFEDF4] border border-[#DCD7EA] text-[#4E4570]">
              <FlaskConical className="w-3 h-3" />
              SYNTHETIC DEMO DATA
            </span>
            <span className="hidden sm:inline text-[#78716C]">
              Running locally on 60 synthetic Nimbus Retail profiles &amp; deterministic engines (zero external credentials required).
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDemoModalOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFB7B2] text-[#292524] font-semibold hover:bg-[#FFA49E] transition-colors"
            >
              <PlayCircle className="w-3 h-3" />
              Demo Mode (8 Steps)
            </button>
            <button
              onClick={() => navigate('/settings')}
              className="px-3 py-1 rounded-full border border-[#EAE7E1] bg-white hover:bg-[#E8EFE8]/50 font-medium text-[#292524] transition-colors"
            >
              Methodology &amp; Trust
            </button>
            <button
              onClick={() => {
                resetDemoData();
                navigate('/');
              }}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[#EAE7E1] bg-white hover:bg-[#FFF0EE] font-medium text-[#292524] transition-colors"
              title="Reset Nimbus Retail demo dataset to initial state"
            >
              <RotateCcw className="w-3 h-3 text-[#78716C]" />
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
