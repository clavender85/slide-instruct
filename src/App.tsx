import React, { useState, useEffect } from 'react';
import {
  RuleSet,
  AuditResult,
  SampleMediaItem,
  RuleItem
} from './types';
import { PRESET_RULESETS, SAMPLE_MEDIA_LIBRARY } from './data/presetRuleSets';
import { generateSampleDataUrl } from './utils/sampleImageGenerator';
import { Header } from './components/Header';
import { SimpleAuditor } from './components/SimpleAuditor';
import { AuditStudio } from './components/AuditStudio';
import { RulebooksManager } from './components/RulebooksManager';
import { BatchAuditor } from './components/BatchAuditor';
import { ComplianceAnalytics } from './components/ComplianceAnalytics';
import { AIRuleExtractorModal } from './components/AIRuleExtractorModal';
import { ReportExportModal } from './components/ReportExportModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<'simple' | 'studio' | 'rulebooks' | 'batch' | 'analytics'>('simple');
  const [selectedOrg, setSelectedOrg] = useState<string>('Deutsche Bank Investor Relations');
  const [ruleSets, setRuleSets] = useState<RuleSet[]>(PRESET_RULESETS);
  const [activeRulesetId, setActiveRulesetId] = useState<string>('deutsche-bank-investor-deck');
  const [sampleLibrary, setSampleLibrary] = useState<SampleMediaItem[]>(SAMPLE_MEDIA_LIBRARY);

  const activeRuleset = ruleSets.find((r) => r.id === activeRulesetId) || ruleSets[0];

  // Audit state
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null);
  const [isAuditing, setIsAuditing] = useState<boolean>(false);
  const [hasGeminiKey, setHasGeminiKey] = useState<boolean>(true);

  // Modals state
  const [isExtractorOpen, setIsExtractorOpen] = useState<boolean>(false);
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);

  // Initial demo load on mount
  useEffect(() => {
    // Check backend health
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        setHasGeminiKey(data.hasGeminiKey ?? true);
      })
      .catch(() => {});

    // Initial audit with Deutsche Bank Q1 slide sample
    const dbSample = SAMPLE_MEDIA_LIBRARY.find((s) => s.id === 'sample-05-db-slide') || SAMPLE_MEDIA_LIBRARY[0];
    const dataUrl = generateSampleDataUrl(dbSample.id);
    performAudit({
      imageBase64: dataUrl,
      mediaTitle: dbSample.title,
      ruleset: activeRuleset,
      mediaType: 'slide',
    });
  }, []);

  // Perform Visual / Custom Audit Call to Server
  const performAudit = async (params: {
    imageBase64?: string;
    imagesBase64?: string[];
    customInstructions?: string;
    textContent?: string;
    weblink?: string;
    mediaTitle?: string;
    ruleset?: RuleSet;
    mediaType?: 'slide' | 'worksheet' | 'dashboard' | 'chart' | 'document';
  }) => {
    setIsAuditing(true);

    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: params.imageBase64,
          imagesBase64: params.imagesBase64,
          mimeType: 'image/png',
          customInstructions: params.customInstructions,
          textContent: params.textContent,
          weblink: params.weblink,
          ruleset: params.ruleset || activeRuleset,
          mediaTitle: params.mediaTitle || 'Uploaded Content',
          mediaType: params.mediaType || 'slide',
        }),
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setAuditResult(data);
    } catch (err) {
      console.error('Audit failed:', err);
    } finally {
      setIsAuditing(false);
    }
  };

  // Handle Preset Sample Selection
  const handleSelectSample = (sample: SampleMediaItem) => {
    const dataUrl = generateSampleDataUrl(sample.id);
    const matchingRuleset = ruleSets.find((r) => r.id === sample.presetRuleSetId) || activeRuleset;
    setActiveRulesetId(matchingRuleset.id);
    performAudit({
      imageBase64: dataUrl,
      mediaTitle: sample.title,
      ruleset: matchingRuleset,
      mediaType: sample.type,
    });
  };

  // Handle User File Upload
  const handleUploadImage = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64Url = reader.result as string;
      performAudit({
        imageBase64: base64Url,
        mediaTitle: file.name,
        ruleset: activeRuleset,
        mediaType: 'slide',
      });
    };
    reader.readAsDataURL(file);
  };

  // Handle Changing Rulebook
  const handleRulesetChange = (newRulesetId: string) => {
    setActiveRulesetId(newRulesetId);
    const newRuleset = ruleSets.find((r) => r.id === newRulesetId) || activeRuleset;
    if (auditResult?.imageUrl) {
      performAudit({
        imageBase64: auditResult.imageUrl,
        mediaTitle: auditResult.mediaTitle,
        ruleset: newRuleset,
        mediaType: auditResult.mediaType,
      });
    }
  };

  // Handle Extracted Rules from AI Extractor Modal
  const handleRulesExtracted = (newRules: RuleItem[]) => {
    const updated = {
      ...activeRuleset,
      rules: [...activeRuleset.rules, ...newRules],
      updated: new Date().toISOString().split('T')[0],
    };

    setRuleSets((prev) => prev.map((rs) => (rs.id === activeRuleset.id ? updated : rs)));

    if (auditResult?.imageUrl) {
      performAudit({
        imageBase64: auditResult.imageUrl,
        mediaTitle: auditResult.mediaTitle,
        ruleset: updated,
        mediaType: auditResult.mediaType,
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Top Enterprise Header */}
      <Header
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        selectedOrg={selectedOrg}
        onOrgChange={(org) => setSelectedOrg(org)}
        onOpenRuleExtractor={() => setIsExtractorOpen(true)}
        onUploadClick={() => {
          const input = document.createElement('input');
          input.type = 'file';
          input.accept = 'image/*';
          input.onchange = (e: any) => {
            const file = e.target.files?.[0];
            if (file) handleUploadImage(file);
          };
          input.click();
        }}
        hasGeminiKey={hasGeminiKey}
      />

      {/* Main Workspace Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'simple' && (
          <SimpleAuditor
            auditResult={auditResult}
            ruleSets={ruleSets}
            activeRuleset={activeRuleset}
            sampleLibrary={sampleLibrary}
            onRulesetChange={handleRulesetChange}
            onSelectSample={handleSelectSample}
            onAuditCustom={(params) =>
              performAudit({
                customInstructions: params.instructions,
                imageBase64: params.imageBase64,
                textContent: params.textContent,
                weblink: params.weblink,
                ruleset: activeRuleset,
              })
            }
            isAuditing={isAuditing}
            onExportReport={() => setIsExportOpen(true)}
          />
        )}

        {activeTab === 'studio' && (
          <AuditStudio
            auditResult={auditResult}
            activeRuleset={activeRuleset}
            allRulesets={ruleSets}
            sampleLibrary={sampleLibrary}
            onRulesetChange={handleRulesetChange}
            onSelectSample={handleSelectSample}
            onUploadImage={handleUploadImage}
            onExportReport={() => setIsExportOpen(true)}
            isAuditing={isAuditing}
          />
        )}

        {activeTab === 'rulebooks' && (
          <RulebooksManager
            ruleSets={ruleSets}
            activeRulesetId={activeRulesetId}
            onSelectRuleset={handleRulesetChange}
            onUpdateRuleset={(updated) => {
              setRuleSets((prev) => prev.map((rs) => (rs.id === updated.id ? updated : rs)));
            }}
            onCreateRuleset={(newRs) => {
              setRuleSets((prev) => [...prev, newRs]);
              setActiveRulesetId(newRs.id);
            }}
            onOpenExtractor={() => setIsExtractorOpen(true)}
          />
        )}

        {activeTab === 'batch' && (
          <BatchAuditor
            activeRuleset={activeRuleset}
            onSelectAuditForStudio={(result) => {
              setAuditResult(result);
              setActiveTab('studio');
            }}
          />
        )}

        {activeTab === 'analytics' && <ComplianceAnalytics />}
      </main>

      {/* Modals */}
      <AIRuleExtractorModal
        isOpen={isExtractorOpen}
        onClose={() => setIsExtractorOpen(false)}
        onRulesExtracted={handleRulesExtracted}
      />

      {auditResult && (
        <ReportExportModal
          isOpen={isExportOpen}
          onClose={() => setIsExportOpen(false)}
          auditResult={auditResult}
        />
      )}
    </div>
  );
}
