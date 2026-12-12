import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Users, ShieldCheck, Clock, ArrowUpRight } from 'lucide-react';
import { useHCX } from '../context/HCXContext';
import { DEPARTMENTS } from '../data/skillTaxonomy';
import { Badge, Card, EmptyState, PageHeader, ProficiencyBadge } from '../components/ui/DesignSystem';

export default function EmployeesPage() {
  const { employees, taxonomy } = useHCX();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [skillFilter, setSkillFilter] = useState('All');
  const [availabilityOnly, setAvailabilityOnly] = useState(false);

  const filteredEmployees = useMemo(() => {
    const q = query.trim().toLowerCase();
    return employees.filter((emp) => {
      if (deptFilter !== 'All' && emp.department !== deptFilter) return false;
      if (availabilityOnly && emp.availabilityPct < 50) return false;
      if (
        skillFilter !== 'All' &&
        !emp.skills.some((s) => s.name.toLowerCase() === skillFilter.toLowerCase())
      ) {
        return false;
      }
      if (!q) return true;
      return (
        emp.name.toLowerCase().includes(q) ||
        emp.id.toLowerCase().includes(q) ||
        emp.title.toLowerCase().includes(q) ||
        emp.department.toLowerCase().includes(q) ||
        emp.skills.some((s) => s.name.toLowerCase().includes(q))
      );
    });
  }, [employees, query, deptFilter, skillFilter, availabilityOnly]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employee Skill Profiles"
        subtitle={`Searchable directory of ${employees.length} Nimbus Retail employees with evidence-backed capabilities and live availability.`}
      />

      {/* Filter Bar */}
      <Card padding="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-center">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name, ID, title, or skill..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-indigo-400"
            />
          </div>

          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400"
          >
            <option value="All">All Departments ({employees.length})</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-400"
          >
            <option value="All">All Canonical Skills</option>
            {taxonomy.map((s) => (
              <option key={s.name} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none px-2">
            <input
              type="checkbox"
              checked={availabilityOnly}
              onChange={(e) => setAvailabilityOnly(e.target.checked)}
              className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            Available &gt;= 50% only
          </label>
        </div>
      </Card>

      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>
          Showing <strong className="text-slate-900">{filteredEmployees.length}</strong> of{' '}
          {employees.length} employees
        </span>
        {(query || deptFilter !== 'All' || skillFilter !== 'All' || availabilityOnly) && (
          <button
            onClick={() => {
              setQuery('');
              setDeptFilter('All');
              setSkillFilter('All');
              setAvailabilityOnly(false);
            }}
            className="text-indigo-600 font-medium hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {filteredEmployees.length === 0 ? (
        <EmptyState
          icon={Filter}
          title="No matching employees"
          description="Try broadening your department, skill, or availability filters."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredEmployees.map((emp) => {
            const verifiedCount = emp.skills.filter((s) => s.verified).length;
            return (
              <Card
                key={emp.id}
                onClick={() => navigate(`/employees/${emp.id}`)}
                className="flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono text-slate-400">{emp.id}</span>
                        <Badge variant="neutral">{emp.department}</Badge>
                      </div>
                      <h3 className="text-sm font-semibold text-slate-900 mt-1 group-hover:text-indigo-600 transition-colors flex items-center gap-1">
                        {emp.name}
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h3>
                      <p className="text-xs text-slate-600">{emp.title}</p>
                    </div>
                    <Badge
                      variant={
                        emp.availabilityPct >= 70
                          ? 'emerald'
                          : emp.availabilityPct >= 50
                          ? 'blue'
                          : 'rose'
                      }
                    >
                      <Clock className="w-3 h-3" />
                      {emp.availabilityPct}% avail
                    </Badge>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                    <span>{emp.experienceYears} yrs exp</span>
                    <span className="flex items-center gap-1 text-emerald-700 font-medium">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {verifiedCount}/{emp.skills.length} verified
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {emp.skills.slice(0, 4).map((s) => (
                      <span
                        key={s.name}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-[11px] text-slate-700"
                      >
                        {s.name}
                        <span className="text-slate-400">•</span>
                        <span className="font-medium text-indigo-700">{s.proficiency}</span>
                      </span>
                    ))}
                    {emp.skills.length > 4 && (
                      <span className="text-[11px] text-slate-400 px-1 py-0.5">
                        +{emp.skills.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 truncate max-w-[200px]">{emp.currentAllocation}</span>
                  <span className="text-indigo-600 font-medium shrink-0">View Evidence →</span>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
