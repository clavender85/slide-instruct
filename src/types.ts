export type RuleCategory =
  | 'visual_layout'
  | 'typography_color'
  | 'data_chart'
  | 'content_accuracy'
  | 'governance';

export type RuleSeverity = 'critical' | 'major' | 'minor' | 'info';

export type ComplianceStatus = 'PASS' | 'PARTIAL_PASS' | 'FAIL';

export interface RuleItem {
  id: string;
  category: RuleCategory;
  name: string;
  description: string;
  condition: string;
  expectedValue: string;
  forbiddenElements?: string[];
  severity: RuleSeverity;
  enabled: boolean;
}

export interface RuleSet {
  id: string;
  title: string;
  organization: string;
  description: string;
  isDefault?: boolean;
  version: string;
  created: string;
  updated: string;
  rules: RuleItem[];
}

export interface BoundingBox {
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  width: number; // percentage 0-100
  height: number; // percentage 0-100
}

export interface SlideAnalysisItem {
  slideIndex: number;
  slideTitle: string;
  status: ComplianceStatus;
  whatDoesWell: string;
  needsImprovement: string;
  violationsCount: number;
}

export interface Violation {
  id: string;
  ruleId?: string;
  category: RuleCategory;
  ruleName: string;
  severity: RuleSeverity;
  description: string;
  expected: string;
  actual: string;
  slideIndex?: number;
  location?: BoundingBox;
  actionableFix: string;
}

export interface AuditScoreBreakdown {
  layout: number;
  typography: number;
  dataIntegrity: number;
  contentAccuracy: number;
}

export interface ExtractedMetadata {
  fontsFound?: string[];
  colorsFound?: string[];
  chartTypesDetected?: string[];
  textExcerpt?: string;
  logoDetected?: boolean;
  logoPosition?: string;
}

export interface AuditResult {
  id: string;
  timestamp: string;
  mediaTitle: string;
  mediaType: 'slide' | 'worksheet' | 'dashboard' | 'chart' | 'document';
  imageUrl: string;
  rulesetTitle: string;
  status: ComplianceStatus;
  overallScore: number;
  breakdown: AuditScoreBreakdown;
  totalRulesChecked: number;
  totalViolationsCount: number;
  slideAnalysis?: SlideAnalysisItem[];
  violations: Violation[];
  actionableFixesSummary: string[];
  extractedMetadata?: ExtractedMetadata;
}

export interface SampleMediaItem {
  id: string;
  title: string;
  type: 'slide' | 'worksheet' | 'dashboard' | 'chart' | 'document';
  description: string;
  presetRuleSetId: string;
  isCompliant: boolean;
  imageUrl: string;
  sampleViolationsCount: number;
}

export interface OrganizationProfile {
  id: string;
  name: string;
  industry: string;
  defaultRuleSetId: string;
  totalAuditsPerformed: number;
  averageComplianceScore: number;
}
