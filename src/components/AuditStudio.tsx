import React, { useState } from 'react';
import {
  AuditResult,
  RuleSet,
  Violation,
  SampleMediaItem
} from '../types';
import { VisualOverlayCanvas } from './VisualOverlayCanvas';
import {
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  FileCheck,
  Download,
  Upload,
  BookOpen,
  Filter,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  Info,
  ChevronRight,
  RefreshCw,
  Palette,
  Layout,
  BarChart,
  FileText
} from 'lucide-react';

interface AuditStudioProps {
  auditResult: AuditResult | null;
  activeRuleset: RuleSet;
  allRulesets: RuleSet[];
  sampleLibrary: SampleMediaItem[];
  onRulesetChange: (rulesetId: string) => void;
  onSelectSample: (sample: SampleMediaItem) => void;
  onUploadImage: (file: File) => void;
  onExportReport: () => void;
  isAuditing: boolean;
}

export const AuditStudio: React.FC<AuditStudioProps> = ({
  auditResult,
  activeRuleset,
  allRulesets,
  sampleLibrary,
  onRulesetChange,
  onSelectSample,
  onUploadImage,
  onExportReport,
  isAuditing,
}) => {
  const [selectedViolationId, setSelectedViolationId] = useState<string | null>(null);
  const [severityFilter, setSeverityFilter] = useState<'all' | 'critical' | 'major' | 'minor'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadImage(file);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PASS':
        return {
          bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
          icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
          label: '100% COMPLIANT (PASS)',
        };
      case 'PARTIAL_PASS':
        return {
          bg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          icon: <AlertTriangle className="w-5 h-5 text-amber-400" />,
          label: 'PARTIAL COMPLIANCE (NEEDS FIXES)',
        };
      case 'FAIL':
        return {
          bg: 'bg-red-500/10 text-red-400 border-red-500/30',
          icon: <AlertCircle className="w-5 h-5 text-red-400" />,
          label: 'NON-COMPLIANT (FAIL)',
        };
      default:
        return {
          bg: 'bg-slate-500/10 text-slate-400 border-slate-500/30',
          icon: <Info className="w-5 h-5 text-slate-400" />,
          label: 'AUDIT IN PROGRESS',
        };
    }
  };

  const filteredViolations = (auditResult?.violations || []).filter((v) => {
    if (severityFilter !== 'all' && v.severity !== severityFilter) return false;
    if (selectedCategory !== 'all' && v.category !== selectedCategory) return false;
    return true;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'visual_layout':
        return <Layout className="w-3.5 h-3.5 text-blue-400" />;
      case 'typography_color':
        return <Palette className="w-3.5 h-3.5 text-purple-400" />;
      case 'data_chart':
        return <BarChart className="w-3.5 h-3.5 text-emerald-400" />;
      default:
        return <FileText className="w-3.5 h-3.5 text-amber-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Controls Bar: Active Rulebook Selector & Sample Presets */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Active Rulebook Selector */}
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <div className="p-2 bg-blue-600/10 border border-blue-500/20 rounded-xl text-blue-400 shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Source of Truth Rulebook
            </label>
            <select
              value={activeRuleset.id}
              onChange={(e) => onRulesetChange(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-slate-100 text-xs font-semibold rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-500 mt-0.5 cursor-pointer"
            >
              {allRulesets.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title} ({r.organization})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Preset Sample Selector */}
        <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-1 lg:pb-0">
          <span className="text-xs font-semibold text-slate-400 shrink-0 hidden sm:inline">Try Preset Samples:</span>
          {sampleLibrary.map((sample) => (
            <button
              key={sample.id}
              onClick={() => onSelectSample(sample)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-all shrink-0 flex items-center gap-1.5"
            >
              <span className={`w-2 h-2 rounded-full ${sample.isCompliant ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
              <span>{sample.title.split('(')[0]}</span>
            </button>
          ))}
        </div>

        {/* Upload Custom Image */}
        <div className="shrink-0">
          <label className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-2 transition-all shadow-md shadow-blue-600/20">
            <Upload className="w-4 h-4" />
            <span>Upload New Image</span>
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          </label>
        </div>
      </div>

      {/* Loading Overlay State */}
      {isAuditing && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <h3 className="text-lg font-bold text-white">Analyzing Visual Media with Gemini AI...</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Extracting typography, color swatches, chart geometry, header structures, and cross-referencing strictly against ruleset "{activeRuleset.title}"...
          </p>
        </div>
      )}

      {/* Main Audit Workstation Grid */}
      {!isAuditing && auditResult && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (7 cols): Visual Inspection Canvas with Bounding Box Overlays */}
          <div className="lg:col-span-7 h-[680px]">
            <VisualOverlayCanvas
              imageUrl={auditResult.imageUrl}
              violations={auditResult.violations}
              selectedViolationId={selectedViolationId}
              onSelectViolation={(id) => setSelectedViolationId(id)}
              mediaTitle={auditResult.mediaTitle}
            />
          </div>

          {/* Right Column (5 cols): Structured Audit Report Panel */}
          <div className="lg:col-span-5 space-y-5">
            {/* Verdict Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Compliance Verdict
                </span>
                <button
                  onClick={onExportReport}
                  className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1 bg-blue-500/10 hover:bg-blue-500/20 px-3 py-1 rounded-lg border border-blue-500/20 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Report</span>
                </button>
              </div>

              {/* Status Badge & Score Gauge */}
              <div className="flex items-center justify-between gap-4">
                {(() => {
                  const statusInfo = getStatusBadge(auditResult.status);
                  return (
                    <div
                      className={`flex items-center gap-3 px-3.5 py-2 rounded-xl border font-bold text-xs ${statusInfo.bg}`}
                    >
                      {statusInfo.icon}
                      <span>{statusInfo.label}</span>
                    </div>
                  );
                })()}

                {/* Score Circle */}
                <div className="text-right">
                  <div className="text-2xl font-black text-white">{auditResult.overallScore}<span className="text-xs font-normal text-slate-400">/100</span></div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Compliance Rating</div>
                </div>
              </div>

              {/* Score Category Progress Bars */}
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                  <div className="flex justify-between text-[11px] text-slate-400 font-medium mb-1">
                    <span>Visual Layout</span>
                    <span className="font-bold text-slate-200">{auditResult.breakdown.layout}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-blue-500 h-full rounded-full" style={{ width: `${auditResult.breakdown.layout}%` }}></div>
                  </div>
                </div>

                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                  <div className="flex justify-between text-[11px] text-slate-400 font-medium mb-1">
                    <span>Typography & Color</span>
                    <span className="font-bold text-slate-200">{auditResult.breakdown.typography}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-purple-500 h-full rounded-full" style={{ width: `${auditResult.breakdown.typography}%` }}></div>
                  </div>
                </div>

                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                  <div className="flex justify-between text-[11px] text-slate-400 font-medium mb-1">
                    <span>Data Integrity</span>
                    <span className="font-bold text-slate-200">{auditResult.breakdown.dataIntegrity}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${auditResult.breakdown.dataIntegrity}%` }}></div>
                  </div>
                </div>

                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                  <div className="flex justify-between text-[11px] text-slate-400 font-medium mb-1">
                    <span>Content Accuracy</span>
                    <span className="font-bold text-slate-200">{auditResult.breakdown.contentAccuracy}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-amber-500 h-full rounded-full" style={{ width: `${auditResult.breakdown.contentAccuracy}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Detected Violations Inspector */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  <h4 className="text-sm font-bold text-white">Detected Violations ({filteredViolations.length})</h4>
                </div>

                {/* Filter */}
                <select
                  value={severityFilter}
                  onChange={(e: any) => setSeverityFilter(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1 focus:outline-none"
                >
                  <option value="all">All Severities</option>
                  <option value="critical">Critical</option>
                  <option value="major">Major</option>
                  <option value="minor">Minor</option>
                </select>
              </div>

              {filteredViolations.length === 0 ? (
                <div className="p-6 text-center bg-slate-950/60 rounded-xl border border-slate-800/80 text-xs text-slate-400">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <p className="font-semibold text-slate-200">No Violations Found</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Media fully satisfies all evaluated rules.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                  {filteredViolations.map((v, idx) => {
                    const isSelected = selectedViolationId === v.id;

                    return (
                      <div
                        key={v.id || idx}
                        onClick={() => setSelectedViolationId(v.id)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-950/40 border-blue-500 ring-1 ring-blue-500/50 shadow-md'
                            : 'bg-slate-950 hover:bg-slate-950/80 border-slate-800'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2">
                            {getCategoryIcon(v.category)}
                            <span className="font-bold text-xs text-slate-100">{v.ruleName}</span>
                          </div>
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                              v.severity === 'critical'
                                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                                : v.severity === 'major'
                                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                            }`}
                          >
                            {v.severity}
                          </span>
                        </div>

                        <p className="text-xs text-slate-300 mb-2 leading-relaxed">{v.description}</p>

                        <div className="bg-slate-900/90 rounded-lg p-2.5 text-[11px] space-y-1 text-slate-400 border border-slate-800/80">
                          <div>
                            <span className="font-semibold text-slate-300">Expected:</span>{' '}
                            <span className="text-emerald-400 font-mono">{v.expected}</span>
                          </div>
                          <div>
                            <span className="font-semibold text-slate-300">Actual Found:</span>{' '}
                            <span className="text-red-400 font-mono">{v.actual}</span>
                          </div>
                        </div>

                        <div className="mt-2.5 text-[11px] text-blue-400 bg-blue-500/10 p-2 rounded-lg border border-blue-500/20 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          <span><strong className="text-blue-300">Fix Step:</strong> {v.actionableFix}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Actionable Fix Summary Card */}
            {auditResult.actionableFixesSummary.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Actionable Source File Remediation Plan</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {auditResult.actionableFixesSummary.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                      <ChevronRight className="w-3.5 h-3.5 text-blue-400 mt-0.5 shrink-0" />
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
