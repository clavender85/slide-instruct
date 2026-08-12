import React from 'react';
import {
  BarChart2,
  TrendingUp,
  ShieldCheck,
  AlertTriangle,
  FileCheck,
  Calendar,
  Building2,
  ChevronRight
} from 'lucide-react';

export const ComplianceAnalytics: React.FC = () => {
  const auditLogsHistory = [
    {
      id: 'log-101',
      date: '2026-08-11 18:42',
      document: 'Q3 Financial Strategy Deck.pdf',
      ruleset: 'Executive Presentation & Slide Deck Standard',
      status: 'FAIL',
      score: 42,
      violations: 4,
      auditor: 'Senior UX Auditor',
    },
    {
      id: 'log-102',
      date: '2026-08-11 17:15',
      document: 'Clinical Trial Subject Worksheet.png',
      ruleset: 'Healthcare & Regulatory Clinical Data Format',
      status: 'PARTIAL_PASS',
      score: 72,
      violations: 2,
      auditor: 'QA Regulatory Lead',
    },
    {
      id: 'log-103',
      date: '2026-08-10 14:30',
      document: 'Global Operations Executive Dashboard.png',
      ruleset: 'Data Visualization & Analytics Dashboard Guidelines',
      status: 'PASS',
      score: 100,
      violations: 0,
      auditor: 'Lead BI Architect',
    },
    {
      id: 'log-104',
      date: '2026-08-09 11:20',
      document: 'Regional Revenue Pie Chart.png',
      ruleset: 'Data Visualization & Analytics Dashboard Guidelines',
      status: 'FAIL',
      score: 55,
      violations: 3,
      auditor: 'Senior UX Auditor',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <span>Total Visual Audits</span>
            <FileCheck className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-black text-white">1,428</div>
          <p className="text-[11px] text-emerald-400 font-medium mt-1">+14.2% from last month</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <span>Average Compliance Index</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-emerald-400">84.6%</div>
          <p className="text-[11px] text-emerald-400 font-medium mt-1">+6.1% average quality gain</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <span>First-Pass Rate</span>
            <ShieldCheck className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-3xl font-black text-white">71.8%</div>
          <p className="text-[11px] text-purple-400 font-medium mt-1">Passing without remediation</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <span>Top Violation Category</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-xl font-bold text-amber-400 truncate">3D Charts & Scale</div>
          <p className="text-[11px] text-slate-400 font-medium mt-1">Accounted for 38% of total failures</p>
        </div>
      </div>

      {/* Audit History Log Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-blue-400" />
            <h3 className="text-sm font-bold text-white">Recent Organizational Audit Logs</h3>
          </div>
          <span className="text-xs text-slate-500 font-mono">Showing 4 recent records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Date & Time</th>
                <th className="py-3 px-4">Document / Media</th>
                <th className="py-3 px-4">Rulebook</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Score</th>
                <th className="py-3 px-4">Violations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {auditLogsHistory.map((log) => (
                <tr key={log.id} className="hover:bg-slate-950/60 transition-colors">
                  <td className="py-3 px-4 font-mono text-slate-400">{log.date}</td>
                  <td className="py-3 px-4 font-bold text-slate-100">{log.document}</td>
                  <td className="py-3 px-4 text-slate-400 max-w-xs truncate">{log.ruleset}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        log.status === 'PASS'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : log.status === 'PARTIAL_PASS'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}
                    >
                      {log.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-bold text-slate-200">{log.score}%</td>
                  <td className="py-3 px-4 font-mono text-slate-400">{log.violations} detected</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
