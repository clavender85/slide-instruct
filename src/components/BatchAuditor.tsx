import React, { useState } from 'react';
import { RuleSet, AuditResult, SampleMediaItem } from '../types';
import {
  Layers,
  Upload,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  FileCheck,
  ChevronRight,
  BarChart2,
  Sparkles
} from 'lucide-react';
import { generateSampleDataUrl } from '../utils/sampleImageGenerator';

interface BatchAuditorProps {
  activeRuleset: RuleSet;
  onSelectAuditForStudio: (result: AuditResult) => void;
}

interface DeckSlideItem {
  id: string;
  slideNumber: number;
  title: string;
  imageUrl: string;
  status: 'PASS' | 'PARTIAL_PASS' | 'FAIL';
  score: number;
  violationsCount: number;
  topViolation: string;
}

export const BatchAuditor: React.FC<BatchAuditorProps> = ({
  activeRuleset,
  onSelectAuditForStudio,
}) => {
  // Preset 4-slide deck data
  const [deckSlides, setDeckSlides] = useState<DeckSlideItem[]>([
    {
      id: 'deck-slide-1',
      slideNumber: 1,
      title: 'Title Slide & Executive Summary',
      imageUrl: generateSampleDataUrl('sample-03-dashboard-pass'),
      status: 'PASS',
      score: 100,
      violationsCount: 0,
      topViolation: 'None. 100% Compliant.',
    },
    {
      id: 'deck-slide-2',
      slideNumber: 2,
      title: 'Q3 Financial Revenue Breakdown',
      imageUrl: generateSampleDataUrl('sample-01-slide-fail'),
      status: 'FAIL',
      score: 42,
      violationsCount: 4,
      topViolation: '3D Column Chart & Truncated Y-Axis Baseline',
    },
    {
      id: 'deck-slide-3',
      slideNumber: 3,
      title: 'Regional Operations Worksheet Data',
      imageUrl: generateSampleDataUrl('sample-02-worksheet-trial'),
      status: 'PARTIAL_PASS',
      score: 72,
      violationsCount: 2,
      topViolation: 'Missing Unit Headers on 2 Data Columns',
    },
    {
      id: 'deck-slide-4',
      slideNumber: 4,
      title: 'Market Share Pie Distribution',
      imageUrl: generateSampleDataUrl('sample-04-chart-fail'),
      status: 'FAIL',
      score: 55,
      violationsCount: 3,
      topViolation: 'Pie Chart Exceeds 5 Slices (9 colors detected)',
    },
  ]);

  const deckAverageScore = Math.round(
    deckSlides.reduce((acc, s) => acc + s.score, 0) / deckSlides.length
  );

  const totalDeckViolations = deckSlides.reduce((acc, s) => acc + s.violationsCount, 0);

  return (
    <div className="space-y-6">
      {/* Deck Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
            <Layers className="w-4 h-4" />
            <span>Deck-Wide Compliance Matrix</span>
          </div>
          <h2 className="text-xl font-bold text-white">Q3 Executive Presentation Deck (4 Slides)</h2>
          <p className="text-xs text-slate-400 mt-1">
            Evaluated strictly against rulebook <strong className="text-slate-200">"{activeRuleset.title}"</strong>
          </p>
        </div>

        {/* Deck Health Score */}
        <div className="flex items-center gap-4 bg-slate-950 px-5 py-3 rounded-xl border border-slate-800 shrink-0">
          <div>
            <div className="text-2xl font-black text-white">{deckAverageScore}%</div>
            <div className="text-[10px] text-slate-400 uppercase font-bold">Deck Compliance Index</div>
          </div>
          <div className="h-8 w-px bg-slate-800"></div>
          <div>
            <div className="text-xl font-bold text-red-400">{totalDeckViolations}</div>
            <div className="text-[10px] text-slate-400 uppercase font-bold">Total Deck Violations</div>
          </div>
        </div>
      </div>

      {/* Slide Matrix Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {deckSlides.map((slide) => (
          <div
            key={slide.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col hover:border-slate-700 transition-all group"
          >
            {/* Slide Thumbnail Preview */}
            <div className="relative bg-slate-950 h-40 overflow-hidden border-b border-slate-800 flex items-center justify-center p-2">
              <img
                src={slide.imageUrl}
                alt={slide.title}
                className="max-h-full max-w-full object-contain rounded"
              />
              <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/90 text-slate-200 text-[10px] font-mono font-bold border border-slate-800">
                Slide {slide.slideNumber}
              </span>

              <span
                className={`absolute top-2 right-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase shadow-md ${
                  slide.status === 'PASS'
                    ? 'bg-emerald-500 text-white'
                    : slide.status === 'PARTIAL_PASS'
                    ? 'bg-amber-500 text-white'
                    : 'bg-red-500 text-white'
                }`}
              >
                {slide.status}
              </span>
            </div>

            {/* Slide Details Body */}
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h4 className="font-bold text-xs text-white line-clamp-1 mb-1">{slide.title}</h4>
                <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2 mb-2">
                  <span>Score: <strong className="text-slate-200">{slide.score}/100</strong></span>
                  <span className="text-red-400 font-semibold">{slide.violationsCount} Violations</span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                  <strong className="text-slate-300">Top Issue:</strong> {slide.topViolation}
                </p>
              </div>

              {/* Action Button */}
              <button
                onClick={() => {
                  // Construct audit result for studio view
                  const mockResult: AuditResult = {
                    id: `audit-${slide.id}`,
                    timestamp: new Date().toISOString(),
                    mediaTitle: `Slide ${slide.slideNumber}: ${slide.title}`,
                    mediaType: 'slide',
                    imageUrl: slide.imageUrl,
                    rulesetTitle: activeRuleset.title,
                    status: slide.status,
                    overallScore: slide.score,
                    breakdown: {
                      layout: slide.score,
                      typography: slide.score,
                      dataIntegrity: slide.score,
                      contentAccuracy: slide.score,
                    },
                    totalRulesChecked: 5,
                    totalViolationsCount: slide.violationsCount,
                    violations:
                      slide.violationsCount === 0
                        ? []
                        : [
                            {
                              id: `v-deck-${slide.id}`,
                              category: 'data_chart',
                              ruleName: slide.topViolation,
                              severity: 'critical',
                              description: `Detected non-compliance issue on Slide ${slide.slideNumber}: ${slide.topViolation}`,
                              expected: 'Strict adherence to active rulebook specifications',
                              actual: slide.topViolation,
                              location: { x: 10, y: 20, width: 80, height: 60 },
                              actionableFix: `Reformat Slide ${slide.slideNumber} source file according to rulebook instructions.`,
                            },
                          ],
                    actionableFixesSummary: [
                      `Fix detected issue on Slide ${slide.slideNumber}: ${slide.topViolation}`,
                    ],
                  };
                  onSelectAuditForStudio(mockResult);
                }}
                className="w-full py-2 bg-slate-950 hover:bg-blue-600 text-slate-300 hover:text-white rounded-xl text-xs font-bold border border-slate-800 hover:border-blue-500 flex items-center justify-center gap-1.5 transition-all"
              >
                <span>Inspect in Studio</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
