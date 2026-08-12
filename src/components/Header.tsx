import React from 'react';
import {
  FileCheck,
  BookOpen,
  Layers,
  BarChart2,
  Sparkles,
  Building2,
  Upload,
  RefreshCw,
  Plus
} from 'lucide-react';

interface HeaderProps {
  activeTab: 'simple' | 'studio' | 'rulebooks' | 'batch' | 'analytics';
  onTabChange: (tab: 'simple' | 'studio' | 'rulebooks' | 'batch' | 'analytics') => void;
  selectedOrg: string;
  onOrgChange: (org: string) => void;
  onOpenRuleExtractor: () => void;
  onUploadClick: () => void;
  hasGeminiKey: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onTabChange,
  selectedOrg,
  onOrgChange,
  onOpenRuleExtractor,
  onUploadClick,
  hasGeminiKey,
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-xl text-white shadow-md shadow-blue-500/20">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight text-white">VeriDoc AI</span>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  Compliance Auditor
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Visual Media, Slide Deck & Document Rule Auditor
              </p>
            </div>
          </div>

          {/* Navigation View Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800/80">
            <button
              onClick={() => onTabChange('simple')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
                activeTab === 'simple'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Simple Evaluator</span>
            </button>

            <button
              onClick={() => onTabChange('studio')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 transition-all ${
                activeTab === 'studio'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <FileCheck className="w-4 h-4" />
              <span>Visual Overlay Studio</span>
            </button>

            <button
              onClick={() => onTabChange('rulebooks')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 transition-all ${
                activeTab === 'rulebooks'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Rulebooks</span>
            </button>

            <button
              onClick={() => onTabChange('batch')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 transition-all ${
                activeTab === 'batch'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Batch Deck Auditor</span>
            </button>

            <button
              onClick={() => onTabChange('analytics')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 transition-all ${
                activeTab === 'analytics'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              <span>Analytics</span>
            </button>
          </nav>

          {/* Actions & Org Selector */}
          <div className="flex items-center gap-3">
            {/* Organization Selector */}
            <div className="hidden lg:flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-xs text-slate-300">
              <Building2 className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={selectedOrg}
                onChange={(e) => onOrgChange(e.target.value)}
                className="bg-transparent font-medium text-slate-200 focus:outline-none cursor-pointer"
              >
                <option value="Global Strategy Corp" className="bg-slate-900">Global Strategy Corp</option>
                <option value="Apex Healthcare & Clinical" className="bg-slate-900">Apex Healthcare QA</option>
                <option value="BioTech Data Labs" className="bg-slate-900">BioTech Data Labs</option>
                <option value="Federal Compliance Board" className="bg-slate-900">Federal Compliance Board</option>
              </select>
            </div>

            {/* AI Rule Extractor Button */}
            <button
              onClick={onOpenRuleExtractor}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-md shadow-purple-500/10 flex items-center gap-1.5 transition-all"
              title="Upload style guide or paste rules to extract dynamic rulebook using Gemini AI"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">AI Rule Extractor</span>
            </button>

            {/* Upload New Audit Media Button */}
            <button
              onClick={onUploadClick}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-1.5 transition-all shadow-sm"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Audit Image</span>
            </button>
          </div>
        </div>

        {/* Mobile Nav Tabs */}
        <div className="md:hidden flex items-center justify-between py-2 border-t border-slate-800/80 text-xs overflow-x-auto gap-2">
          <button
            onClick={() => onTabChange('studio')}
            className={`px-3 py-1 rounded-md whitespace-nowrap ${
              activeTab === 'studio' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400'
            }`}
          >
            Audit Studio
          </button>
          <button
            onClick={() => onTabChange('rulebooks')}
            className={`px-3 py-1 rounded-md whitespace-nowrap ${
              activeTab === 'rulebooks' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400'
            }`}
          >
            Rulebooks
          </button>
          <button
            onClick={() => onTabChange('batch')}
            className={`px-3 py-1 rounded-md whitespace-nowrap ${
              activeTab === 'batch' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400'
            }`}
          >
            Batch Auditor
          </button>
          <button
            onClick={() => onTabChange('analytics')}
            className={`px-3 py-1 rounded-md whitespace-nowrap ${
              activeTab === 'analytics' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400'
            }`}
          >
            Analytics
          </button>
        </div>
      </div>
    </header>
  );
};
