import React, { useState } from 'react';
import { RuleSet, AuditResult, SampleMediaItem, SlideAnalysisItem } from '../types';
import { VisualOverlayCanvas } from './VisualOverlayCanvas';
import { CameraCaptureModal } from './CameraCaptureModal';
import {
  FileText,
  Upload,
  Link as LinkIcon,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Download,
  Info,
  ChevronRight,
  ShieldAlert,
  ArrowRight,
  BookOpen,
  Image as ImageIcon,
  Camera,
  Paperclip,
  RotateCcw,
  Trash2,
  Layers
} from 'lucide-react';

interface SimpleAuditorProps {
  auditResult: AuditResult | null;
  ruleSets: RuleSet[];
  activeRuleset: RuleSet;
  sampleLibrary: SampleMediaItem[];
  onRulesetChange: (rulesetId: string) => void;
  onSelectSample: (sample: SampleMediaItem) => void;
  onAuditCustom: (params: {
    instructions: string;
    imageBase64?: string;
    imagesBase64?: string[];
    textContent?: string;
    weblink?: string;
  }) => void;
  isAuditing: boolean;
  onExportReport: () => void;
}

const DEFAULT_DEUTSCHE_BANK_INSTRUCTIONS = `• Typography is plain sans-serif, sentence case, black for headlines, grey-blue for subtitles, compact black body copy.
• Usage: cluster four charts with equal scale logic and minimal gridlines.
• Failure case: 3D charts, heavy legends, uncontrolled colors, side-tab borders on cards.
• Core frame: Clean 16:9 canvas with large left-aligned headline, Deutsche Bank mark fixed top-right, thin footer rule carrying owner/event/page data.
• Argument chevrons: Thick open navy chevrons as connectors. No round bullets or decorative arrows.
• Portfolio taxonomy: Corporate Bank dark navy, Private Bank bright cyan, Investment Bank pale cyan.`;

export const SimpleAuditor: React.FC<SimpleAuditorProps> = ({
  auditResult,
  ruleSets,
  activeRuleset,
  sampleLibrary,
  onRulesetChange,
  onSelectSample,
  onAuditCustom,
  isAuditing,
  onExportReport,
}) => {
  // Instruction text box state & multiple instruction images state
  const [instructionsText, setInstructionsText] = useState<string>(DEFAULT_DEUTSCHE_BANK_INSTRUCTIONS);
  const [instructionImages, setInstructionImages] = useState<string[]>([]);
  const [isExtractingRules, setIsExtractingRules] = useState<boolean>(false);

  // Input area tab mode: 'image' | 'text' | 'weblink'
  const [inputTab, setInputTab] = useState<'image' | 'text' | 'weblink'>('image');

  // Multiple content images state (up to 15 images)
  const [contentImages, setContentImages] = useState<{ base64: string; name: string }[]>([]);

  // Other input states
  const [writtenTextContent, setWrittenTextContent] = useState<string>(
    `Deutsche Bank investor update on Global Hausbank execution and returns.
Accelerated execution of Global Hausbank strategy to drive returns
Presented by Christian Sewing, Chief Executive Officer.
DB Global Financial Services Conference, May 31, 2023.`
  );
  const [weblinkUrl, setWeblinkUrl] = useState<string>('https://www.db.com/investor-relations/en/reports-and-events/');
  const [selectedViolationId, setSelectedViolationId] = useState<string | null>(null);

  // Camera modal state
  const [isCameraOpen, setIsCameraOpen] = useState<boolean>(false);
  const [cameraMode, setCameraMode] = useState<'instructions' | 'content'>('instructions');

  // Handle extracting instructions from multiple instruction images
  const processImagesToRules = async (imagesList: string[]) => {
    if (imagesList.length === 0) return;
    setIsExtractingRules(true);
    try {
      const res = await fetch('/api/extract-instructions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imagesBase64: imagesList,
          mimeType: 'image/jpeg',
        }),
      });

      const data = await res.json();
      if (data.instructionsText) {
        setInstructionsText(data.instructionsText);
      }
    } catch (err) {
      console.error('Failed to extract rules from images:', err);
    } finally {
      setIsExtractingRules(false);
    }
  };

  // Upload file for instructions (can append multiple)
  const handleInstructionFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      Array.from(files).forEach((f) => {
        const file = f as File;
        const reader = new FileReader();
        reader.onload = () => {
          const base64 = reader.result as string;
          setInstructionImages((prev) => {
            const next = [...prev, base64];
            processImagesToRules(next);
            return next;
          });
        };
        reader.readAsDataURL(file);
      });
    }
  };

  // Handle local content file uploads (up to 15 images at once)
  const handleContentFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const remainingSlots = 15 - contentImages.length;
      const filesToProcess = Array.from(files).slice(0, remainingSlots);

      filesToProcess.forEach((f) => {
        const file = f as File;
        const reader = new FileReader();
        reader.onload = () => {
          const base64 = reader.result as string;
          setContentImages((prev) => [...prev, { base64, name: file.name }]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  // Camera capture callback
  const handleCameraCapture = (base64Image: string) => {
    if (cameraMode === 'instructions') {
      setInstructionImages((prev) => {
        const next = [...prev, base64Image];
        processImagesToRules(next);
        return next;
      });
    } else {
      if (contentImages.length < 15) {
        setContentImages((prev) => [...prev, { base64: base64Image, name: `Camera_Snap_${Date.now()}.jpg` }]);
      }
    }
  };

  // Trigger evaluation with multiple content images
  const handleRunEvaluation = () => {
    onAuditCustom({
      instructions: instructionsText,
      imagesBase64: inputTab === 'image' && contentImages.length > 0 ? contentImages.map((c) => c.base64) : undefined,
      imageBase64: inputTab === 'image' && contentImages.length === 0 ? auditResult?.imageUrl || undefined : undefined,
      textContent: inputTab === 'text' ? writtenTextContent : undefined,
      weblink: inputTab === 'weblink' ? weblinkUrl : undefined,
    });
  };

  // Helper status badge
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

  return (
    <div className="space-y-6">
      {/* Camera Modal */}
      <CameraCaptureModal
        isOpen={isCameraOpen}
        title={cameraMode === 'instructions' ? 'Snap Photo of Rule / Guideline Page' : 'Snap Photo of Slide / Document'}
        subtitle={cameraMode === 'instructions' ? 'Take sequential photos of rules (Part 1, Part 2, etc.) to stitch together' : 'Capture up to 15 slide photos or document pages'}
        onClose={() => setIsCameraOpen(false)}
        onCapture={handleCameraCapture}
      />

      {/* Quick Preset Selector Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600/10 border border-blue-500/20 rounded-xl text-blue-400 shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Rule-Based Compliance Evaluator</h3>
            <p className="text-xs text-slate-400">Upload multiple instruction pages and up to 15 slide images for slide-by-slide AI analysis</p>
          </div>
        </div>

        {/* Load Preset Instructions Dropdown */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs text-slate-400 font-semibold shrink-0">Load Rule Preset:</span>
          <select
            value={activeRuleset.id}
            onChange={(e) => {
              onRulesetChange(e.target.value);
              const found = ruleSets.find((r) => r.id === e.target.value);
              if (found) {
                const formattedText = found.rules
                  .map((r) => `• ${r.name}: ${r.description}`)
                  .join('\n');
                setInstructionsText(formattedText);
              }
            }}
            className="bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-500 cursor-pointer w-full md:w-auto"
          >
            {ruleSets.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main 2-Column Split: Inputs (Left) and Feedback (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Area (5 Cols): 1. Instructions Box + 2. Content Input */}
        <div className="lg:col-span-5 space-y-5">
          {/* Box 1: List of Instructions / Rules with Multiple Images */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <label className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">1</span>
                Instructions / List of Rules
              </label>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    setCameraMode('instructions');
                    setIsCameraOpen(true);
                  }}
                  className="px-2 py-1 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-all"
                  title="Take sequential photo of instruction pages"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Snap Rule Photo</span>
                </button>

                <label className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-all">
                  <Paperclip className="w-3.5 h-3.5" />
                  <span>Upload Rule Files</span>
                  <input type="file" accept="image/*,application/pdf" multiple onChange={handleInstructionFileUpload} className="hidden" />
                </label>

                <button
                  onClick={() => {
                    setInstructionImages([]);
                    setInstructionsText(DEFAULT_DEUTSCHE_BANK_INSTRUCTIONS);
                  }}
                  className="p-1 text-slate-400 hover:text-white transition-all"
                  title="Reset Rules"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Instruction Images Thumbnails */}
            {instructionImages.length > 0 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {instructionImages.map((img, idx) => (
                  <div key={idx} className="relative shrink-0 w-16 h-16 rounded-lg border border-slate-700 overflow-hidden bg-slate-950">
                    <img src={img} alt={`Rule part ${idx + 1}`} className="w-full h-full object-cover" />
                    <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[9px] text-white text-center font-bold">
                      Part {idx + 1}
                    </span>
                    <button
                      onClick={() => {
                        const next = instructionImages.filter((_, i) => i !== idx);
                        setInstructionImages(next);
                        if (next.length > 0) processImagesToRules(next);
                      }}
                      className="absolute top-0.5 right-0.5 p-0.5 bg-red-600 text-white rounded-full hover:bg-red-500"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* AI Extraction Progress Notice */}
            {isExtractingRules && (
              <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl text-blue-300 text-xs flex items-center gap-2 animate-pulse">
                <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin shrink-0"></div>
                <span>Stitching & interpreting multiple instruction pages with AI vision...</span>
              </div>
            )}

            <textarea
              value={instructionsText}
              onChange={(e) => setInstructionsText(e.target.value)}
              rows={6}
              placeholder="Enter instructions, or snap/upload multiple rule pages to patch together..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 font-mono focus:outline-none focus:border-blue-500 leading-relaxed resize-y"
            />
          </div>

          {/* Box 2: Input Content Area (Multiple Images up to 15, Text, or Weblink) */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">2</span>
                Select Content Input (Up to 15 Images)
              </label>
              <span className="text-[11px] text-slate-400">{contentImages.length}/15 uploaded</span>
            </div>

            {/* Input Type Navigation Tabs */}
            <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setInputTab('image')}
                className={`py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                  inputTab === 'image'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Images ({contentImages.length})</span>
              </button>

              <button
                onClick={() => setInputTab('text')}
                className={`py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                  inputTab === 'text'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Text</span>
              </button>

              <button
                onClick={() => setInputTab('weblink')}
                className={`py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                  inputTab === 'weblink'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <LinkIcon className="w-3.5 h-3.5" />
                <span>Weblink</span>
              </button>
            </div>

            {/* Tab 1: Multiple Image Upload & Camera Snap (Up to 15) */}
            {inputTab === 'image' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <label className="block border-2 border-dashed border-slate-800 hover:border-blue-500/50 rounded-xl p-4 text-center cursor-pointer transition-all bg-slate-950/50 hover:bg-slate-950">
                    <Upload className="w-6 h-6 text-blue-400 mx-auto mb-1" />
                    <span className="text-xs font-bold text-slate-200 block">Upload Multiple</span>
                    <span className="text-[10px] text-slate-500 block">Select up to 15 files</span>
                    <input type="file" accept="image/*" multiple onChange={handleContentFileUpload} className="hidden" />
                  </label>

                  <button
                    onClick={() => {
                      setCameraMode('content');
                      setIsCameraOpen(true);
                    }}
                    disabled={contentImages.length >= 15}
                    className="border-2 border-dashed border-slate-800 hover:border-blue-500/50 rounded-xl p-4 text-center cursor-pointer transition-all bg-slate-950/50 hover:bg-slate-950 flex flex-col items-center justify-center disabled:opacity-50"
                  >
                    <Camera className="w-6 h-6 text-indigo-400 mb-1" />
                    <span className="text-xs font-bold text-slate-200 block">Snap Camera</span>
                    <span className="text-[10px] text-slate-500 block">Take slide photo</span>
                  </button>
                </div>

                {/* Content Image Thumbnails Grid */}
                {contentImages.length > 0 && (
                  <div className="grid grid-cols-4 gap-2 max-h-[180px] overflow-y-auto p-1 bg-slate-950 rounded-xl border border-slate-800">
                    {contentImages.map((img, idx) => (
                      <div key={idx} className="relative group aspect-video bg-black rounded-lg overflow-hidden border border-slate-800">
                        <img src={img.base64} alt={img.name} className="w-full h-full object-cover" />
                        <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[9px] text-white text-center font-medium truncate px-1">
                          Slide {idx + 1}
                        </span>
                        <button
                          onClick={() => setContentImages((prev) => prev.filter((_, i) => i !== idx))}
                          className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Remove image"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Preset Sample Selector Button */}
                <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                  <span>Or load sample deck:</span>
                  <div className="flex gap-1.5 flex-wrap">
                    {sampleLibrary.slice(0, 3).map((s) => (
                      <button
                        key={s.id}
                        onClick={() => onSelectSample(s)}
                        className="px-2 py-1 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-lg text-[10px] font-medium transition-all"
                      >
                        {s.title.split('-')[1]?.trim() || s.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Write Text Area */}
            {inputTab === 'text' && (
              <div className="space-y-2">
                <textarea
                  value={writtenTextContent}
                  onChange={(e) => setWrittenTextContent(e.target.value)}
                  rows={6}
                  placeholder="Type or paste slide copy, investor notes, or document transcript here..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 font-sans focus:outline-none focus:border-blue-500 leading-relaxed resize-y"
                />
              </div>
            )}

            {/* Tab 3: Weblink Input */}
            {inputTab === 'weblink' && (
              <div className="space-y-2">
                <input
                  type="url"
                  value={weblinkUrl}
                  onChange={(e) => setWeblinkUrl(e.target.value)}
                  placeholder="Paste URL to slide deck, PDF, or report..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-blue-500"
                />
                <p className="text-[11px] text-slate-500">
                  The system will inspect content at this URL against the rules provided above.
                </p>
              </div>
            )}

            {/* Primary Submit Button */}
            <button
              onClick={handleRunEvaluation}
              disabled={isAuditing}
              className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {isAuditing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Interpreting Rules & Analyzing {contentImages.length > 0 ? `${contentImages.length} Images` : 'Content'}...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Interpret Rules & Audit {contentImages.length > 0 ? `(${contentImages.length} Slides)` : ''}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Area (7 Cols): Feedback Output & Slide-by-Slide Analysis */}
        <div className="lg:col-span-7 space-y-5">
          {/* Image Canvas with Bounding Boxes (If single image input is active) */}
          {auditResult?.imageUrl && inputTab === 'image' && contentImages.length <= 1 && (
            <div className="h-[400px]">
              <VisualOverlayCanvas
                imageUrl={auditResult.imageUrl}
                violations={auditResult.violations}
                selectedViolationId={selectedViolationId}
                onSelectViolation={(id) => setSelectedViolationId(id)}
                mediaTitle={auditResult.mediaTitle}
              />
            </div>
          )}

          {/* Evaluation Results Card */}
          {auditResult ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
              {/* Top Verdict Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase text-slate-400">Rule-by-Rule & Slide Feedback</span>
                </div>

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
                    <div className={`flex items-center gap-3 px-3.5 py-2 rounded-xl border font-bold text-xs ${statusInfo.bg}`}>
                      {statusInfo.icon}
                      <span>{statusInfo.label}</span>
                    </div>
                  );
                })()}

                <div className="text-right">
                  <div className="text-2xl font-black text-white">{auditResult.overallScore}<span className="text-xs font-normal text-slate-400">/100</span></div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Compliance Rating</div>
                </div>
              </div>

              {/* Slide-by-Slide / Section-by-Section Analysis Section */}
              {auditResult.slideAnalysis && auditResult.slideAnalysis.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-blue-400" />
                    <span>Slide-by-Slide Analysis ({auditResult.slideAnalysis.length} Slides)</span>
                  </h4>

                  <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                    {auditResult.slideAnalysis.map((slide, sIdx) => (
                      <div key={sIdx} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-white">
                            Slide {slide.slideIndex}: {slide.slideTitle}
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                              slide.status === 'PASS'
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : slide.status === 'PARTIAL_PASS'
                                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                : 'bg-red-500/20 text-red-400 border border-red-500/30'
                            }`}
                          >
                            {slide.status} ({slide.violationsCount} violations)
                          </span>
                        </div>

                        {/* What does well */}
                        <div className="text-xs bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2.5 text-emerald-300 space-y-0.5">
                          <span className="font-bold uppercase text-[10px] text-emerald-400 tracking-wider block">What does well:</span>
                          <p className="leading-relaxed">{slide.whatDoesWell}</p>
                        </div>

                        {/* Needs improvement */}
                        <div className="text-xs bg-red-500/10 border border-red-500/20 rounded-lg p-2.5 text-red-300 space-y-0.5">
                          <span className="font-bold uppercase text-[10px] text-red-400 tracking-wider block">Needs improvement:</span>
                          <p className="leading-relaxed">{slide.needsImprovement}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* List of Detected Violations / Rule Critique Items */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  <span>Specific Rule Critiques ({auditResult.violations.length})</span>
                </h4>

                {auditResult.violations.length === 0 ? (
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-300 text-xs text-center font-medium">
                    ✨ Perfect compliance! All checked content strictly adheres to the specified rules.
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                    {auditResult.violations.map((v, idx) => (
                      <div
                        key={v.id || idx}
                        onClick={() => setSelectedViolationId(v.id)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                          selectedViolationId === v.id
                            ? 'bg-blue-950/40 border-blue-500 ring-1 ring-blue-500/50'
                            : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            {v.slideIndex && (
                              <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 text-[10px] font-bold px-2 py-0.5 rounded">
                                Slide {v.slideIndex}
                              </span>
                            )}
                            <span className="font-bold text-xs text-slate-100">{v.ruleName}</span>
                          </div>
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                              v.severity === 'critical'
                                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                                : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            }`}
                          >
                            {v.severity}
                          </span>
                        </div>

                        <p className="text-xs text-slate-300 mb-2 leading-relaxed">{v.description}</p>

                        <div className="bg-slate-900 rounded-lg p-2.5 text-[11px] space-y-1 text-slate-400 border border-slate-800">
                          <div>
                            <span className="font-semibold text-slate-300">Rule Requirement:</span>{' '}
                            <span className="text-emerald-400">{v.expected}</span>
                          </div>
                          <div>
                            <span className="font-semibold text-slate-300">Detected Finding:</span>{' '}
                            <span className="text-red-400">{v.actual}</span>
                          </div>
                        </div>

                        <div className="mt-2 text-[11px] text-blue-400 bg-blue-500/10 p-2 rounded-lg border border-blue-500/20 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          <span><strong>Actionable Fix:</strong> {v.actionableFix}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Actionable Summary Steps */}
              {auditResult.actionableFixesSummary.length > 0 && (
                <div className="border-t border-slate-800 pt-3 space-y-2">
                  <span className="text-xs font-bold text-slate-200 uppercase tracking-wider block">Recommended Next Steps</span>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {auditResult.actionableFixesSummary.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2 bg-slate-950 p-2 rounded-lg border border-slate-800/80">
                        <ChevronRight className="w-3.5 h-3.5 text-blue-400 mt-0.5 shrink-0" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3">
              <Sparkles className="w-10 h-10 text-blue-400 mx-auto" />
              <h4 className="text-sm font-bold text-white">Ready for Multi-Slide Evaluation</h4>
              <p className="text-xs max-w-sm mx-auto text-slate-400">
                Upload up to 15 slide images and click <strong>"Interpret Rules & Audit"</strong> to receive slide-by-slide AI analysis.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
