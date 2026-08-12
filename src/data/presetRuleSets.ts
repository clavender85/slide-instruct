import { RuleSet, SampleMediaItem } from '../types';

export const PRESET_RULESETS: RuleSet[] = [
  {
    id: 'deutsche-bank-investor-deck',
    title: 'Deutsche Bank Global Hausbank Deck Guidelines',
    organization: 'Deutsche Bank Investor Relations',
    description: 'Investor-facing design guidelines: plain sans-serif sentence case, Deutsche Bank logo mark top-right, navy/cyan division taxonomy, argument chevrons, metric cockpit pattern, and thin footer rules.',
    isDefault: true,
    version: '1.0.0',
    created: '2026-05-31',
    updated: '2026-08-11',
    rules: [
      {
        id: 'db-01',
        category: 'typography_color',
        name: 'Typography & Header Case Standard',
        description: 'Typography is plain sans-serif, sentence case, black for headlines, grey-blue for subtitles, compact black body copy.',
        condition: 'Headlines == sentence case & black sans-serif; Subtitles == grey-blue',
        expectedValue: 'Black sentence case headline, grey-blue subtitle, sans-serif body',
        severity: 'critical',
        enabled: true
      },
      {
        id: 'db-02',
        category: 'visual_layout',
        name: 'Core Frame Canvas & Logo Placement',
        description: 'Clean 16:9 white canvas with large left-aligned headline, Deutsche Bank mark fixed top-right, and thin footer rule with owner/event/page data.',
        condition: 'Logo position == Top Right & Footer rule present',
        expectedValue: 'Deutsche Bank logo mark fixed top-right, thin bottom footer rule',
        severity: 'critical',
        enabled: true
      },
      {
        id: 'db-03',
        category: 'typography_color',
        name: 'Color Taxonomy Discipline',
        description: 'Deep navy for emphasis/current state, bright cyan and pale cyan for business taxonomy, slate grey for history/context.',
        condition: 'Colors matched to taxonomy mapping',
        expectedValue: 'Navy, Bright Cyan, Pale Cyan, Slate Grey',
        severity: 'major',
        enabled: true
      },
      {
        id: 'db-04',
        category: 'visual_layout',
        name: 'Argument Chevron Pattern',
        description: 'Use open navy/cyan chevrons as bullets or connectors. Failure case: standard round bullets or multiple arrow styles.',
        condition: 'Bullets/connectors == chevrons',
        expectedValue: 'Thick open chevrons as connectors. No round bullets.',
        forbiddenElements: ['round bullets', 'decorative multi-style arrows'],
        severity: 'major',
        enabled: true
      },
      {
        id: 'db-05',
        category: 'data_chart',
        name: 'Metric Cockpit & Clean Cards',
        description: 'Cluster metrics with equal scale logic. Failure case: 3D charts, heavy legends, uncontrolled colors, side-tab border cards.',
        condition: 'Charts == flat 2D, minimal gridlines, clean cards',
        expectedValue: 'Flat 2D metric blocks without heavy side-tab border noise',
        forbiddenElements: ['3D charts', 'heavy legends', 'side-tab card borders'],
        severity: 'critical',
        enabled: true
      }
    ]
  },
  {
    id: 'mckinsey-executive-slides',
    title: 'Executive Presentation & Slide Deck Standard',
    organization: 'Global Strategy & Management',
    description: 'McKinsey & BCG-style slide formatting rules: clear single-line lead headers, structured 2/3 column layout, blue brand palette, zero 3D charts, and required footer disclosures.',
    isDefault: false,
    version: '2.4.0',
    created: '2026-01-15',
    updated: '2026-08-01',
    rules: [
      {
        id: 'mck-01',
        category: 'visual_layout',
        name: 'Slide Header & Lead Title',
        description: 'Main slide header must be a single takeaway line, max 12 words, sentence case, aligned left.',
        condition: 'Top title line length <= 12 words & sentence case',
        expectedValue: 'Single-line takeaway header (18-24pt, Left-aligned, Navy/Dark Blue)',
        severity: 'critical',
        enabled: true
      },
      {
        id: 'mck-02',
        category: 'typography_color',
        name: 'Brand Palette Compliance',
        description: 'Primary text must be Navy (#0F172A) or Slate (#334155). Accent colors must match brand blue (#2563EB or #0284C7). No unapproved neon colors.',
        condition: 'Colors in palette: #0F172A, #334155, #2563EB, #0284C7, #64748B',
        expectedValue: 'Approved Navy & Blue palette. Forbidden: #FF00FF, #00FF00, #FFFF00',
        forbiddenElements: ['neon colors', 'bright magenta', 'pure yellow background'],
        severity: 'major',
        enabled: true
      },
      {
        id: 'mck-03',
        category: 'data_chart',
        name: 'Zero 3D Charts or Heavy Shadows',
        description: 'Charts must be flat 2D vector style. 3D pie charts, 3D bar charts, and heavy drop shadows are strictly prohibited.',
        condition: 'Chart dimensions == 2D & shadow == none',
        expectedValue: 'Flat 2D bar/line/scatter chart with thin clean gridlines (opacity <= 0.15)',
        forbiddenElements: ['3D bar chart', '3D pie chart', 'heavy drop shadows', 'gradient fills'],
        severity: 'critical',
        enabled: true
      },
      {
        id: 'mck-04',
        category: 'governance',
        name: 'Mandatory Footer & Page Number',
        description: 'Every slide must include the corporate copyright notice and page number in the bottom margin.',
        condition: 'Footer text contains copyright and page number',
        expectedValue: 'Bottom footer: "Confidential | © 2026 Enterprise Corp" + Slide Number',
        severity: 'major',
        enabled: true
      },
      {
        id: 'mck-05',
        category: 'typography_color',
        name: 'Minimum Font Size & Hierarchy',
        description: 'Body text must be at least 14pt. Subtitles must be 14-16pt in muted slate color.',
        condition: 'Body font size >= 14pt, Subtitle color == #64748B or #475569',
        expectedValue: 'Body text >= 14pt; Subtitles in Slate Grey',
        severity: 'minor',
        enabled: true
      }
    ]
  },
  {
    id: 'fda-healthcare-worksheet',
    title: 'Healthcare & Regulatory Clinical Data Format',
    organization: 'Clinical Affairs & QA',
    description: 'FDA/EMA compliant laboratory worksheet and medical chart standards: explicit units, mandatory N/A values for missing data, high contrast, and no ambiguous color coding.',
    isDefault: false,
    version: '1.8.2',
    created: '2026-03-10',
    updated: '2026-07-22',
    rules: [
      {
        id: 'fda-01',
        category: 'data_chart',
        name: 'Explicit Unit Headers',
        description: 'All data table columns and chart axes must explicitly state units in parentheses e.g. (mg/dL), (%), (mmol/L).',
        condition: 'Column headers contain unit enclosed in parentheses',
        expectedValue: 'Column titles like "Blood Glucose (mg/dL)", "Trial Weight (kg)"',
        severity: 'critical',
        enabled: true
      },
      {
        id: 'fda-02',
        category: 'data_chart',
        name: 'No Blank Data Cells',
        description: 'Data cells cannot be left empty. Missing or non-applicable values must be explicitly marked as "N/A", "N/D", or "NR".',
        condition: 'Empty cell count == 0',
        expectedValue: 'All cells populated or explicitly tagged "N/A"',
        forbiddenElements: ['blank cells', 'empty white cells', 'question marks'],
        severity: 'critical',
        enabled: true
      },
      {
        id: 'fda-03',
        category: 'typography_color',
        name: 'Accessible WCAG AA Contrast',
        description: 'Text contrast ratio against cell background must meet WCAG AA minimum of 4.5:1.',
        condition: 'Contrast ratio >= 4.5:1',
        expectedValue: 'Dark text (#0F172A) on white/light grey cell (#F8FAFC)',
        severity: 'major',
        enabled: true
      },
      {
        id: 'fda-04',
        category: 'content_accuracy',
        name: 'Out-of-Range Value Warning Labels',
        description: 'Abnormal or out-of-range clinical values must include a text symbol indicator (e.g., "[H]", "[L]") and cannot rely solely on color.',
        condition: 'Color-coded anomaly includes textual tag',
        expectedValue: 'Red highlight accompanied by text marker "[H]" or "[CRITICAL]"',
        severity: 'major',
        enabled: true
      }
    ]
  },
  {
    id: 'stephen-few-dataviz',
    title: 'Data Visualization & Analytics Dashboard Guidelines',
    organization: 'Business Intelligence & Data Science',
    description: 'Stephen Few & Edward Tufte information design rules: max 4 series colors, zero-baseline bar charts, minimal gridlines, direct data labels, and no decorative clutter.',
    isDefault: false,
    version: '3.1.0',
    created: '2026-02-01',
    updated: '2026-08-05',
    rules: [
      {
        id: 'dataviz-01',
        category: 'data_chart',
        name: 'Bar Chart Zero Baseline Required',
        description: 'Bar and column charts must start the vertical numerical axis at zero to avoid distorting magnitude comparisons.',
        condition: 'Y-axis start value == 0',
        expectedValue: 'Y-axis baseline starting at 0.0',
        forbiddenElements: ['truncated Y-axis on bar chart', 'suppressed zero baseline'],
        severity: 'critical',
        enabled: true
      },
      {
        id: 'dataviz-02',
        category: 'data_chart',
        name: 'Pie Chart Slice Limit',
        description: 'Pie charts must not exceed 5 slices. Categorical data with > 5 categories must be represented as a horizontal bar chart.',
        condition: 'Pie chart slices <= 5',
        expectedValue: 'Max 5 slices or horizontal bar chart format',
        forbiddenElements: ['pie charts with > 5 slices', 'exploded 3D pie chart'],
        severity: 'major',
        enabled: true
      },
      {
        id: 'dataviz-03',
        category: 'visual_layout',
        name: 'Data-Ink Ratio & Gridline Subtlety',
        description: 'Gridlines must be faint grey (#E2E8F0) with opacity <= 0.15. Heavy black gridlines clutter visual noise.',
        condition: 'Gridline color opacity <= 0.15',
        expectedValue: 'Ultra-subtle gridlines or transparent background grid',
        forbiddenElements: ['heavy dark gridlines', 'patterned background fills'],
        severity: 'minor',
        enabled: true
      },
      {
        id: 'dataviz-04',
        category: 'typography_color',
        name: 'Color Palette Series Limit',
        description: 'Use a maximum of 4 distinct series colors per visualization to preserve cognitive focus.',
        condition: 'Series color count <= 4',
        expectedValue: '1-4 primary categorical colors',
        severity: 'minor',
        enabled: true
      }
    ]
  }
];

export const SAMPLE_MEDIA_LIBRARY: SampleMediaItem[] = [
  {
    id: 'sample-05-db-slide',
    title: 'Deutsche Bank Investor Deck - Slide 1: Q1 Operating Momentum',
    type: 'slide',
    description: 'Compliant Deutsche Bank Q1 2023 slide with metric blocks, sentence-case title, logo mark, and chevrons.',
    presetRuleSetId: 'deutsche-bank-investor-deck',
    isCompliant: true,
    sampleViolationsCount: 0,
    imageUrl: 'sample_db_slide_q1.png'
  },
  {
    id: 'sample-06-db-slide2',
    title: 'Deutsche Bank Investor Deck - Slide 2: Divisional Review',
    type: 'slide',
    description: 'Divisional revenue mix with round bullet points (violates chevron rule) and heavy side-tab card borders.',
    presetRuleSetId: 'deutsche-bank-investor-deck',
    isCompliant: false,
    sampleViolationsCount: 2,
    imageUrl: 'sample_db_slide_2.png'
  },
  {
    id: 'sample-07-db-slide3',
    title: 'Deutsche Bank Investor Deck - Slide 3: Capital & Risk Trajectory',
    type: 'slide',
    description: 'CET1 ratio evolution chart containing 3D bars and heavy gridlines (violates 2D flat chart rule).',
    presetRuleSetId: 'deutsche-bank-investor-deck',
    isCompliant: false,
    sampleViolationsCount: 2,
    imageUrl: 'sample_db_slide_3.png'
  },
  {
    id: 'sample-01-slide-fail',
    title: 'Q3 Financial Strategy Deck (Non-Compliant Slide)',
    type: 'slide',
    description: 'Contains a 3D bar chart with truncated baseline, missing footers, neon purple text, and improper header formatting.',
    presetRuleSetId: 'mckinsey-executive-slides',
    isCompliant: false,
    sampleViolationsCount: 4,
    imageUrl: 'sample_slide_q3_fail.png'
  },
  {
    id: 'sample-02-worksheet-partial',
    title: 'Patient Lab Trial Worksheet #104 (Partial Pass)',
    type: 'worksheet',
    description: 'Clinical trial table missing unit headers on 2 columns and missing explicit N/A tags on blank result cells.',
    presetRuleSetId: 'fda-healthcare-worksheet',
    isCompliant: false,
    sampleViolationsCount: 2,
    imageUrl: 'sample_worksheet_trial.png'
  },
  {
    id: 'sample-03-dashboard-pass',
    title: 'Global Operations Executive Dashboard (100% Pass)',
    type: 'dashboard',
    description: 'Fully compliant analytics view with zero-baseline charts, clean 2D layout, high contrast, and approved navy typography.',
    presetRuleSetId: 'stephen-few-dataviz',
    isCompliant: true,
    sampleViolationsCount: 0,
    imageUrl: 'sample_dashboard_executive.png'
  },
  {
    id: 'sample-04-chart-fail',
    title: 'Regional Revenue Distribution (Non-Compliant Pie Chart)',
    type: 'chart',
    description: 'Exploded 3D pie chart with 9 color slices, heavy legend, and suppressed percentages.',
    presetRuleSetId: 'stephen-few-dataviz',
    isCompliant: false,
    sampleViolationsCount: 3,
    imageUrl: 'sample_pie_chart_fail.png'
  }
];
