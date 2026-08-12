import React, { useState } from 'react';
import { RuleSet, RuleItem, RuleCategory, RuleSeverity } from '../types';
import {
  BookOpen,
  Plus,
  Trash2,
  Edit2,
  Check,
  ToggleLeft,
  ToggleRight,
  ShieldAlert,
  Sparkles,
  Download,
  Upload,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  AlertCircle
} from 'lucide-react';

interface RulebooksManagerProps {
  ruleSets: RuleSet[];
  activeRulesetId: string;
  onSelectRuleset: (id: string) => void;
  onUpdateRuleset: (updatedRuleset: RuleSet) => void;
  onCreateRuleset: (newRuleset: RuleSet) => void;
  onOpenExtractor: () => void;
}

export const RulebooksManager: React.FC<RulebooksManagerProps> = ({
  ruleSets,
  activeRulesetId,
  onSelectRuleset,
  onUpdateRuleset,
  onCreateRuleset,
  onOpenExtractor,
}) => {
  const currentRuleset = ruleSets.find((r) => r.id === activeRulesetId) || ruleSets[0];
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [isAddingRule, setIsAddingRule] = useState<boolean>(false);

  // New Rule Form State
  const [newRuleName, setNewRuleName] = useState<string>('');
  const [newRuleCategory, setNewRuleCategory] = useState<RuleCategory>('visual_layout');
  const [newRuleSeverity, setNewRuleSeverity] = useState<RuleSeverity>('major');
  const [newRuleDescription, setNewRuleDescription] = useState<string>('');
  const [newRuleCondition, setNewRuleCondition] = useState<string>('');
  const [newRuleExpected, setNewRuleExpected] = useState<string>('');

  const handleToggleRule = (ruleId: string) => {
    const updatedRules = currentRuleset.rules.map((r) => {
      if (r.id === ruleId) return { ...r, enabled: !r.enabled };
      return r;
    });

    onUpdateRuleset({
      ...currentRuleset,
      rules: updatedRules,
      updated: new Date().toISOString().split('T')[0],
    });
  };

  const handleDeleteRule = (ruleId: string) => {
    const updatedRules = currentRuleset.rules.filter((r) => r.id !== ruleId);
    onUpdateRuleset({
      ...currentRuleset,
      rules: updatedRules,
      updated: new Date().toISOString().split('T')[0],
    });
  };

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleName || !newRuleExpected) return;

    const newRule: RuleItem = {
      id: `r-cust-${Date.now()}`,
      name: newRuleName,
      category: newRuleCategory,
      severity: newRuleSeverity,
      description: newRuleDescription || newRuleName,
      condition: newRuleCondition || 'Custom rule evaluation',
      expectedValue: newRuleExpected,
      enabled: true,
    };

    onUpdateRuleset({
      ...currentRuleset,
      rules: [...currentRuleset.rules, newRule],
      updated: new Date().toISOString().split('T')[0],
    });

    // Reset Form
    setNewRuleName('');
    setNewRuleDescription('');
    setNewRuleCondition('');
    setNewRuleExpected('');
    setIsAddingRule(false);
  };

  const filteredRules = currentRuleset.rules.filter((rule) => {
    const matchesSearch =
      rule.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rule.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || rule.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Rulebook Header & Switcher */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Active Enterprise Rulebook</span>
          </div>
          <h2 className="text-xl font-bold text-white">{currentRuleset.title}</h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            {currentRuleset.description}
          </p>
          <div className="flex items-center gap-4 text-[11px] text-slate-500 mt-2">
            <span>Org: <strong className="text-slate-300">{currentRuleset.organization}</strong></span>
            <span>Version: <strong className="text-slate-300">v{currentRuleset.version}</strong></span>
            <span>Last Updated: <strong className="text-slate-300">{currentRuleset.updated}</strong></span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenExtractor}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-md flex items-center gap-1.5 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Extract Rules with AI</span>
          </button>
        </div>
      </div>

      {/* Rulebooks List Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ruleSets.map((rs) => {
          const isActive = rs.id === currentRuleset.id;
          return (
            <div
              key={rs.id}
              onClick={() => onSelectRuleset(rs.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                isActive
                  ? 'bg-blue-950/40 border-blue-500 ring-1 ring-blue-500/50 shadow-lg'
                  : 'bg-slate-900 hover:bg-slate-900/80 border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {rs.organization}
                </span>
                {isActive && (
                  <span className="px-2 py-0.5 rounded-full bg-blue-500 text-white text-[10px] font-bold">
                    Active
                  </span>
                )}
              </div>
              <h3 className="text-sm font-bold text-white mb-1">{rs.title}</h3>
              <p className="text-xs text-slate-400 line-clamp-2 mb-3">{rs.description}</p>
              <div className="flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-800/80 pt-2">
                <span>{rs.rules.length} Active Rules</span>
                <span>v{rs.version}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Rules Table / Inspector */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
        {/* Filter Controls Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search rule specifications..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Category Filter */}
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-1.5 focus:outline-none"
            >
              <option value="all">All Categories</option>
              <option value="visual_layout">Visual & Layout</option>
              <option value="typography_color">Typography & Color</option>
              <option value="data_chart">Data & Chart Integrity</option>
              <option value="content_accuracy">Content Accuracy</option>
              <option value="governance">Governance</option>
            </select>
          </div>

          <button
            onClick={() => setIsAddingRule(!isAddingRule)}
            className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-1.5 transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Custom Rule</span>
          </button>
        </div>

        {/* Add New Rule Form Modal inline */}
        {isAddingRule && (
          <form onSubmit={handleCreateRule} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-4 text-xs">
            <div className="font-bold text-slate-200 text-sm border-b border-slate-800 pb-2">Create Custom Rule Specification</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Rule Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Header Max Words"
                  value={newRuleName}
                  onChange={(e) => setNewRuleName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Category</label>
                <select
                  value={newRuleCategory}
                  onChange={(e: any) => setNewRuleCategory(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200"
                >
                  <option value="visual_layout">Visual & Layout</option>
                  <option value="typography_color">Typography & Color</option>
                  <option value="data_chart">Data & Chart Integrity</option>
                  <option value="content_accuracy">Content Accuracy</option>
                  <option value="governance">Governance</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Severity</label>
                <select
                  value={newRuleSeverity}
                  onChange={(e: any) => setNewRuleSeverity(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200"
                >
                  <option value="critical">Critical</option>
                  <option value="major">Major</option>
                  <option value="minor">Minor</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Quantifiable Condition</label>
                <input
                  type="text"
                  placeholder="e.g. Title length <= 10 words"
                  value={newRuleCondition}
                  onChange={(e) => setNewRuleCondition(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Expected Visual Value</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Single-line lead header in Navy #0F172A"
                  value={newRuleExpected}
                  onChange={(e) => setNewRuleExpected(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAddingRule(false)}
                className="px-3 py-1.5 rounded-lg text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg"
              >
                Save Rule
              </button>
            </div>
          </form>
        )}

        {/* Rules Item Cards List */}
        <div className="space-y-3">
          {filteredRules.map((rule) => (
            <div
              key={rule.id}
              className={`p-4 rounded-xl border transition-all ${
                rule.enabled
                  ? 'bg-slate-950 border-slate-800'
                  : 'bg-slate-950/40 border-slate-900 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between gap-3 flex-wrap mb-2">
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => handleToggleRule(rule.id)}
                    className="text-slate-400 hover:text-blue-400 transition-colors"
                  >
                    {rule.enabled ? (
                      <ToggleRight className="w-6 h-6 text-blue-500" />
                    ) : (
                      <ToggleLeft className="w-6 h-6 text-slate-600" />
                    )}
                  </button>

                  <h4 className="font-bold text-sm text-slate-100">{rule.name}</h4>

                  <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {rule.category.replace('_', ' ')}
                  </span>

                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      rule.severity === 'critical'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : rule.severity === 'major'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    }`}
                  >
                    {rule.severity}
                  </span>
                </div>

                <button
                  onClick={() => handleDeleteRule(rule.id)}
                  className="p-1 text-slate-500 hover:text-red-400 transition-colors"
                  title="Delete rule"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-slate-300 mb-2 leading-relaxed pl-8">{rule.description}</p>

              <div className="pl-8 text-xs font-mono bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between flex-wrap gap-2 text-slate-300">
                <div>
                  <span className="text-slate-500">Condition:</span> {rule.condition}
                </div>
                <div>
                  <span className="text-slate-500">Expected:</span>{' '}
                  <span className="text-emerald-400 font-semibold">{rule.expectedValue}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
