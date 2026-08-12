import React, { useState } from 'react';
import { Violation, BoundingBox } from '../types';
import { AlertTriangle, AlertCircle, Info, ZoomIn, ZoomOut, RotateCcw, Eye, EyeOff } from 'lucide-react';

interface VisualOverlayCanvasProps {
  imageUrl: string;
  violations: Violation[];
  selectedViolationId: string | null;
  onSelectViolation: (id: string | null) => void;
  mediaTitle: string;
}

export const VisualOverlayCanvas: React.FC<VisualOverlayCanvasProps> = ({
  imageUrl,
  violations,
  selectedViolationId,
  onSelectViolation,
  mediaTitle,
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [showBoxes, setShowBoxes] = useState<boolean>(true);
  const [activeFilter, setActiveFilter] = useState<'all' | 'critical' | 'major' | 'minor'>('all');

  const filteredViolations = violations.filter((v) => {
    if (activeFilter === 'all') return true;
    return v.severity === activeFilter;
  });

  const getSeverityColor = (severity: string, isSelected: boolean) => {
    switch (severity) {
      case 'critical':
        return isSelected
          ? 'border-red-600 bg-red-500/25 ring-4 ring-red-500/30 shadow-lg'
          : 'border-red-500 bg-red-500/15 hover:bg-red-500/25';
      case 'major':
        return isSelected
          ? 'border-amber-600 bg-amber-500/25 ring-4 ring-amber-500/30 shadow-lg'
          : 'border-amber-500 bg-amber-500/15 hover:bg-amber-500/25';
      case 'minor':
        return isSelected
          ? 'border-blue-600 bg-blue-500/25 ring-4 ring-blue-500/30 shadow-lg'
          : 'border-blue-500 bg-blue-500/15 hover:bg-blue-500/25';
      default:
        return 'border-slate-500 bg-slate-500/15';
    }
  };

  const getBadgeBg = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-600 text-white';
      case 'major':
        return 'bg-amber-600 text-white';
      case 'minor':
        return 'bg-blue-600 text-white';
      default:
        return 'bg-slate-600 text-white';
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
      {/* Canvas Top Bar Controls */}
      <div className="px-5 py-3 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-md">
            Visual Inspection Workspace
          </span>
          <h3 className="text-sm font-medium text-slate-200 truncate max-w-xs">{mediaTitle}</h3>
        </div>

        {/* Severity Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              activeFilter === 'all'
                ? 'bg-slate-800 text-slate-100 font-medium'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All ({violations.length})
          </button>
          <button
            onClick={() => setActiveFilter('critical')}
            className={`px-2.5 py-1 rounded-md transition-colors flex items-center gap-1 ${
              activeFilter === 'critical'
                ? 'bg-red-950 text-red-300 border border-red-800 font-medium'
                : 'text-slate-400 hover:text-red-300'
            }`}
          >
            <AlertCircle className="w-3 h-3 text-red-400" />
            Critical ({violations.filter((v) => v.severity === 'critical').length})
          </button>
          <button
            onClick={() => setActiveFilter('major')}
            className={`px-2.5 py-1 rounded-md transition-colors flex items-center gap-1 ${
              activeFilter === 'major'
                ? 'bg-amber-950 text-amber-300 border border-amber-800 font-medium'
                : 'text-slate-400 hover:text-amber-300'
            }`}
          >
            <AlertTriangle className="w-3 h-3 text-amber-400" />
            Major ({violations.filter((v) => v.severity === 'major').length})
          </button>
        </div>

        {/* Zoom & Overlay Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowBoxes(!showBoxes)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 border transition-all ${
              showBoxes
                ? 'bg-blue-600/20 border-blue-500/40 text-blue-300'
                : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
            title="Toggle violation bounding box overlays"
          >
            {showBoxes ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{showBoxes ? 'Overlays On' : 'Overlays Off'}</span>
          </button>

          <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-0.5">
            <button
              onClick={() => setZoom((z) => Math.max(0.7, z - 0.15))}
              className="p-1.5 text-slate-400 hover:text-slate-100 rounded hover:bg-slate-800 transition-colors"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-mono text-slate-300 px-1.5">{Math.round(zoom * 100)}%</span>
            <button
              onClick={() => setZoom((z) => Math.min(2.5, z + 0.15))}
              className="p-1.5 text-slate-400 hover:text-slate-100 rounded hover:bg-slate-800 transition-colors"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoom(1)}
              className="p-1.5 text-slate-400 hover:text-slate-100 rounded hover:bg-slate-800 transition-colors border-l border-slate-800 ml-0.5"
              title="Reset Zoom"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="relative flex-1 overflow-auto bg-slate-950 p-6 flex items-center justify-center min-h-[480px]">
        <div
          className="relative transition-transform duration-200 ease-out shadow-2xl rounded-lg overflow-hidden max-w-full"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'center center',
          }}
        >
          {/* Base Visual Image */}
          <img
            src={imageUrl}
            alt={mediaTitle}
            className="block max-h-[580px] w-auto object-contain select-none rounded border border-slate-800"
          />

          {/* Interactive Bounding Box Overlays */}
          {showBoxes &&
            filteredViolations.map((v, index) => {
              if (!v.location) return null;
              const isSelected = selectedViolationId === v.id;
              const { x, y, width, height } = v.location;

              return (
                <div
                  key={v.id || index}
                  onClick={() => onSelectViolation(v.id)}
                  className={`absolute cursor-pointer border-2 transition-all duration-150 group rounded ${getSeverityColor(
                    v.severity,
                    isSelected
                  )}`}
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    width: `${width}%`,
                    height: `${height}%`,
                  }}
                >
                  {/* Badge Marker */}
                  <div
                    className={`absolute -top-3 -left-3 px-2 py-0.5 text-[10px] font-bold rounded-full shadow-md flex items-center gap-1 z-20 ${getBadgeBg(
                      v.severity
                    )}`}
                  >
                    <span>#{index + 1}</span>
                    <span className="uppercase">{v.severity}</span>
                  </div>

                  {/* Hover Tooltip Card */}
                  <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block z-30 w-64 bg-slate-900/95 backdrop-blur text-slate-100 p-2.5 rounded-lg border border-slate-700 shadow-xl text-xs pointer-events-none">
                    <div className="font-semibold text-slate-200 mb-1">{v.ruleName}</div>
                    <div className="text-slate-300 text-[11px] leading-tight mb-1">{v.description}</div>
                    <div className="text-[10px] text-blue-400 font-mono">Click to view fix instructions</div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* Canvas Footer Status */}
      <div className="px-5 py-2.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>
            {violations.length === 0
              ? 'No visual rule violations detected'
              : `Found ${filteredViolations.length} visual non-compliance regions`}
          </span>
        </div>
        <div className="text-slate-500 text-[11px]">Click any highlight boundary to inspect specific violation</div>
      </div>
    </div>
  );
};
