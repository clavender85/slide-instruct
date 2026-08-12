import React, { useState } from 'react';
import { Sparkles, X, Upload, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { RuleItem } from '../types';

interface AIRuleExtractorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRulesExtracted: (newRules: RuleItem[]) => void;
}

export const AIRuleExtractorModal: React.FC<AIRuleExtractorModalProps> = ({
  isOpen,
  onClose,
  onRulesExtracted,
}) => {
  const [guideText, setGuideText] = useState<string>('');
  const [guideImageBase64, setGuideImageBase64] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [extractedCount, setExtractedCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setGuideImageBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleExtract = async () => {
    if (!guideText && !guideImageBase64) {
      setError('Please provide text guidelines or upload a style guide document/image.');
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const response = await fetch('/api/extract-rules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guideText,
          guideImageBase64,
          organization: 'Custom Enterprise',
        }),
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      const rules: RuleItem[] = data.rules || [];
      if (rules.length > 0) {
        setExtractedCount(rules.length);
        setTimeout(() => {
          onRulesExtracted(rules);
          onClose();
          setIsProcessing(false);
          setExtractedCount(null);
          setGuideText('');
          setGuideImageBase64(null);
        }, 1200);
      } else {
        setError('No structured rules could be extracted. Please try providing more detailed guidelines.');
        setIsProcessing(false);
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to extract rules.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">AI Rulebook Extractor</h3>
              <p className="text-xs text-slate-400">
                Paste brand guidelines or upload style guide slides to automatically parse dynamic rule items.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 text-sm">
          {error && (
            <div className="p-3 bg-red-950/60 border border-red-800/80 rounded-xl text-red-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {extractedCount !== null && (
            <div className="p-4 bg-emerald-950/60 border border-emerald-800 rounded-xl text-emerald-200 text-xs flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <div className="font-bold">Successfully Extracted {extractedCount} Rules!</div>
                <div>Adding new dynamic rules to active rulebook...</div>
              </div>
            </div>
          )}

          {/* Text Area Input */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Paste Corporate Style Guide or Formatting Instructions
            </label>
            <textarea
              value={guideText}
              onChange={(e) => setGuideText(e.target.value)}
              placeholder="e.g. Headers must be single-line sentence case in Navy (#0F172A). Subtitles in muted grey (#64748B). 3D charts, neon purple fills, and pie charts with > 5 slices are strictly forbidden. Copyright notice required in bottom footer..."
              className="w-full h-32 px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-xs leading-relaxed resize-none"
            />
          </div>

          {/* File Upload Option */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Or Upload Style Guide Image / Slide Page
            </label>
            <label className="border-2 border-dashed border-slate-800 hover:border-purple-500/50 bg-slate-950/60 rounded-xl p-4 flex items-center justify-center gap-3 cursor-pointer transition-colors group">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <Upload className="w-5 h-5 text-slate-400 group-hover:text-purple-400 transition-colors" />
              <div className="text-xs">
                {guideImageBase64 ? (
                  <span className="text-emerald-400 font-medium">Style guide image attached ✓</span>
                ) : (
                  <span className="text-slate-400">Click to upload brand guide screenshot (PNG, JPG)</span>
                )}
              </div>
            </label>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleExtract}
            disabled={isProcessing}
            className="px-5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg shadow-purple-500/20 flex items-center gap-2 transition-all disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Extracting with Gemini...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Extract Rules Now</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
