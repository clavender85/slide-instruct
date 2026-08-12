// Generates high-definition Data URL images for preset sample media items

export function generateSampleDataUrl(sampleId: string): string {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 675; // 16:9 aspect ratio
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, 1200, 675);

  if (sampleId === 'sample-05-db-slide') {
    // Deutsche Bank Slide 7: Strong start into 2023 despite volatility
    // Top Headline (Black, sentence case, plain sans-serif)
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText('Strong start into 2023 despite volatility', 60, 70);

    // Subtitle (Grey)
    ctx.fillStyle = '#64748B';
    ctx.font = '16px sans-serif';
    ctx.fillText("Q1 operating momentum was consistent with the group's 2025 revenue-growth ambitions.", 60, 105);

    // Secondary Takeaway Header (Navy)
    ctx.fillStyle = '#0B2545';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('A disciplined franchise is converting volatility into resilient earnings.', 60, 160);

    // Logo Mark Top Right (Blue square icon + DEUTSCHE BANK)
    ctx.fillStyle = '#0018A8'; // Deutsche Bank Blue
    ctx.fillRect(1020, 45, 32, 32);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('/', 1030, 68);
    ctx.fillStyle = '#0B2545';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('DEUTSCHE BANK', 1060, 65);

    // 4 Metric Cards Grid
    const cards = [
      { label: 'Net revenues', main: '€7.7bn', sub: '+5% year on year', barCol: '#0018A8' },
      { label: 'RoTE', main: '8.3%', sub: 'Q1 2023', barCol: '#00A3E0' },
      { label: 'CET1 ratio', main: '13.6%', sub: 'Q1 2023', barCol: '#00A3E0' },
      { label: 'Cost / income', main: '71.0%', sub: 'Q1 2023', barCol: '#00A3E0' }
    ];

    cards.forEach((c, idx) => {
      const x = 60 + idx * 265;
      const y = 195;
      const w = 245;
      const h = 140;

      // Card BG
      ctx.fillStyle = '#FAFAFA';
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 12);
      ctx.fill();
      ctx.stroke();

      // Side tab border accent
      ctx.fillStyle = c.barCol;
      ctx.beginPath();
      ctx.roundRect(x + 12, y + 20, 6, 100, 3);
      ctx.fill();

      // Card Content
      ctx.fillStyle = '#64748B';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(c.label, x + 30, y + 42);

      ctx.fillStyle = '#0B2545';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText(c.main, x + 30, y + 85);

      ctx.fillStyle = '#475569';
      ctx.font = '12px sans-serif';
      ctx.fillText(c.sub, x + 30, y + 115);
    });

    // Lower Bullet Rows with Chevron Icons
    const bullets = [
      { title: 'Revenue growth', body: 'Group revenue CAGR remains in line with 2025 targets.' },
      { title: 'Cost discipline', body: 'CIR improved with pro-rata annualised bank levies already reflected.' },
      { title: 'Capital resilience', body: 'CET1 ratio remained above the management buffer despite market volatility.' }
    ];

    bullets.forEach((b, idx) => {
      const x = 60 + idx * 360;
      const y = 370;

      // Chevron Symbol (>)
      ctx.fillStyle = '#00A3E0';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('›', x, y + 25);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(b.title, x + 20, y + 15);

      ctx.fillStyle = '#64748B';
      ctx.font = '12px sans-serif';
      ctx.fillText(b.body, x + 20, y + 38, 320);
    });

    // Thin Footer Rule & Text
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(60, 620);
    ctx.lineTo(1140, 620);
    ctx.stroke();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '11px sans-serif';
    ctx.fillText('Deutsche Bank Investor Relations • DB Global Financial Services Conference • May 31, 2023', 60, 642);

  } else if (sampleId === 'sample-06-db-slide2') {
    // Deutsche Bank Slide 2: Divisional Revenue Performance (Has chevron violation)
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText('Divisional performance demonstrates revenue diversification', 60, 70);

    ctx.fillStyle = '#64748B';
    ctx.font = '16px sans-serif';
    ctx.fillText('Corporate Bank and Private Bank delivered strong double-digit momentum in Q1.', 60, 105);

    // Deutsche Bank Logo Mark Top Right
    ctx.fillStyle = '#0018A8';
    ctx.fillRect(1020, 45, 32, 32);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('/', 1030, 68);
    ctx.fillStyle = '#0B2545';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('DEUTSCHE BANK', 1060, 65);

    // Divisional Cards with non-compliant side tab borders
    const divisions = [
      { name: 'Corporate Bank', rev: '€2.0bn', growth: '+35% YoY', col: '#0018A8' },
      { name: 'Private Bank', rev: '€2.4bn', growth: '+10% YoY', col: '#00A3E0' },
      { name: 'Investment Bank', rev: '€2.7bn', growth: '-19% YoY', col: '#00A3E0' },
      { name: 'Asset Management', rev: '€589m', growth: '-14% YoY', col: '#64748B' }
    ];

    divisions.forEach((d, idx) => {
      const x = 60 + idx * 265;
      const y = 160;
      ctx.fillStyle = '#FAFAFA';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1;
      ctx.fillRect(x, y, 245, 180);
      ctx.strokeRect(x, y, 245, 180);

      // Heavy 8px side-tab card border - VIOLATION
      ctx.fillStyle = d.col;
      ctx.fillRect(x, y, 8, 180);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText(d.name, x + 22, y + 35);

      ctx.fillStyle = '#0B2545';
      ctx.font = 'bold 32px sans-serif';
      ctx.fillText(d.rev, x + 22, y + 90);

      ctx.fillStyle = '#475569';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(d.growth, x + 22, y + 130);
    });

    // Bullets with Round Dots - VIOLATION (Rule requires chevrons)
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('Key Divisional Highlights:', 60, 380);

    const roundBullets = [
      '• Standard round dot bullets used instead of open navy chevrons.',
      '• Corporate Bank net interest income expanded across all regions.',
      '• Private Bank attracted €5bn net new assets in investment products.'
    ];

    roundBullets.forEach((b, idx) => {
      ctx.fillStyle = '#334155';
      ctx.font = '14px sans-serif';
      ctx.fillText(b, 60, 415 + idx * 35);
    });

    // Footer Rule
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(60, 620);
    ctx.lineTo(1140, 620);
    ctx.stroke();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '11px sans-serif';
    ctx.fillText('Deutsche Bank Investor Relations • Slide 2: Divisional Review • May 31, 2023', 60, 642);

  } else if (sampleId === 'sample-07-db-slide3') {
    // Deutsche Bank Slide 3: Capital & Risk Trajectory (Has 3D Chart Violation)
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText('Capital trajectory remains strong with disciplined RWA management', 60, 70);

    ctx.fillStyle = '#64748B';
    ctx.font = '16px sans-serif';
    ctx.fillText('CET1 ratio of 13.6% provides substantial 250 bps buffer above regulatory requirement.', 60, 105);

    // Deutsche Bank Logo Mark Top Right
    ctx.fillStyle = '#0018A8';
    ctx.fillRect(1020, 45, 32, 32);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('/', 1030, 68);
    ctx.fillStyle = '#0B2545';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('DEUTSCHE BANK', 1060, 65);

    // 3D Chart Box - VIOLATION (Rule forbids 3D charts and heavy gridlines)
    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#CBD5E1';
    ctx.strokeRect(60, 150, 650, 420);
    ctx.fillRect(60, 150, 650, 420);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('CET1 Ratio Evolution (%) - Non-Compliant 3D Chart', 80, 185);

    // Heavy gridlines
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1.5;
    for (let y = 230; y <= 500; y += 60) {
      ctx.beginPath();
      ctx.moveTo(100, y);
      ctx.lineTo(670, y);
      ctx.stroke();
    }

    // 3D Bars
    const cBars = [
      { label: 'Q1 2022', val: 180, col: '#0018A8' },
      { label: 'Q3 2022', val: 200, col: '#00A3E0' },
      { label: 'Q4 2022', val: 210, col: '#00A3E0' },
      { label: 'Q1 2023', val: 230, col: '#0018A8' }
    ];

    cBars.forEach((b, idx) => {
      const x = 140 + idx * 130;
      const h = b.val;
      const y = 500 - h;

      // 3D side
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(x + 50, y);
      ctx.lineTo(x + 65, y - 15);
      ctx.lineTo(x + 65, 500 - 15);
      ctx.lineTo(x + 50, 500);
      ctx.fill();

      // Front
      ctx.fillStyle = b.col;
      ctx.fillRect(x, y, 50, h);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(b.label, x + 5, 525);
    });

    // Right Side Callouts
    ctx.fillStyle = '#FAFAFA';
    ctx.strokeStyle = '#E2E8F0';
    ctx.strokeRect(740, 150, 400, 420);
    ctx.fillRect(740, 150, 400, 420);

    ctx.fillStyle = '#0B2545';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('Capital Highlights', 760, 185);

    ctx.fillStyle = '#334155';
    ctx.font = '13px sans-serif';
    const cNotes = [
      '› CET1 ratio increased to 13.6% in Q1',
      '› Leverage ratio held steady at 4.6%',
      '› RWA optimization plan on track',
      '› Strong organic capital generation'
    ];
    cNotes.forEach((n, idx) => {
      ctx.fillText(n, 760, 230 + idx * 45);
    });

    // Footer Rule
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(60, 620);
    ctx.lineTo(1140, 620);
    ctx.stroke();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '11px sans-serif';
    ctx.fillText('Deutsche Bank Investor Relations • Slide 3: Capital & Risk • May 31, 2023', 60, 642);

  } else if (sampleId === 'sample-01-slide-fail') {
    // Non-compliant Q3 financial slide
    // Header line - WRONG (too long, all caps, neon color)
    ctx.fillStyle = '#EC4899'; // Neon Pink - BANNED
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('Q3 FINANCIAL RESULTS & GLOBAL STRATEGY FOR ALL INTERNATIONAL DEPARTMENTS AND DIVISIONS', 50, 60);

    // Subtitle - WRONG (black, wrong font size)
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('Key Revenue Drivers by Quarter & Year-over-Year Comparative Growth Metrics', 50, 95);

    // Left Column: 3D-looking Bar Chart - WRONG (3D, truncated y-axis starting at 50, neon colors)
    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.strokeRect(50, 130, 520, 420);
    ctx.fillRect(50, 130, 520, 420);

    ctx.fillStyle = '#1E293B';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('Quarterly Revenue ($ Millions) - Truncated Y-Axis', 70, 165);

    // Heavy dark gridlines - WRONG
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1.5;
    for (let y = 200; y <= 480; y += 70) {
      ctx.beginPath();
      ctx.moveTo(110, y);
      ctx.lineTo(540, y);
      ctx.stroke();
    }

    // Y-axis labels starting at 50 - WRONG
    ctx.fillStyle = '#000000';
    ctx.font = '14px sans-serif';
    ctx.fillText('$100M', 60, 205);
    ctx.fillText('$85M', 60, 275);
    ctx.fillText('$70M', 60, 345);
    ctx.fillText('$55M', 60, 415);
    ctx.fillText('$50M', 60, 485); // Non-zero baseline!

    // 3D Bars with neon gradient fill and heavy shadow
    const bars = [
      { label: 'Q1', val: 140, col: '#8B5CF6' },
      { label: 'Q2', val: 210, col: '#06B6D4' },
      { label: 'Q3', val: 260, col: '#F59E0B' },
      { label: 'Q4 (Est)', val: 230, col: '#EF4444' }
    ];

    bars.forEach((b, idx) => {
      const x = 140 + idx * 100;
      const h = b.val;
      const y = 480 - h;

      // 3D top/side effect
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(x + 50, y);
      ctx.lineTo(x + 65, y - 15);
      ctx.lineTo(x + 65, 480 - 15);
      ctx.lineTo(x + 50, 480);
      ctx.closePath();
      ctx.fill();

      // Front face
      ctx.fillStyle = b.col;
      ctx.fillRect(x, y, 50, h);

      ctx.fillStyle = '#000000';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText(b.label, x + 12, 505);
    });

    // Right Column: Unformatted Text Block & Missing Footer
    ctx.fillStyle = '#1E293B';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('Executive Summary & Bullet Items', 610, 165);

    ctx.fillStyle = '#334155';
    ctx.font = '15px sans-serif';
    const textLines = [
      '• Revenue grew 24% year-over-year in North America.',
      '• Operating expenses increased due to marketing campaigns.',
      '• EBITDA margin sustained at 31.2% across key accounts.',
      '• Missing slide numbers and confidentiality footer at bottom.'
    ];
    textLines.forEach((tl, i) => {
      ctx.fillText(tl, 610, 210 + i * 35);
    });

    // NO Footer drawn -> violation!

  } else if (sampleId === 'sample-02-worksheet-trial') {
    // Clinical Worksheet - Partial Pass
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('CLINICAL TRIAL WORKSHEET - SUBJECT LAB DATA (FDA FORM 104-B)', 50, 50);

    ctx.fillStyle = '#475569';
    ctx.font = '14px sans-serif';
    ctx.fillText('Site ID: USA-PHX-012 | Study Protocol: COVID-Vax-2026 | Principal Investigator: Dr. E. Vance', 50, 80);

    // Table Header
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(50, 110, 1100, 45);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText('Subject ID', 70, 138);
    ctx.fillText('Visit', 200, 138);
    ctx.fillText('Glucose', 320, 138); // WRONG: Missing (mg/dL) unit!
    ctx.fillText('Weight (kg)', 480, 138); // CORRECT
    ctx.fillText('Systolic BP', 650, 138); // WRONG: Missing (mmHg) unit!
    ctx.fillText('Status Tag', 830, 138);
    ctx.fillText('Notes', 1000, 138);

    // Rows
    const rows = [
      { id: 'SUBJ-101', visit: 'V1-Baseline', gluc: '95', wt: '78.5', bp: '120', status: 'Normal', note: 'Cleared' },
      { id: 'SUBJ-102', visit: 'V1-Baseline', gluc: '142', wt: '82.1', bp: '138', status: '[H] Elevated', note: 'Follow-up' },
      { id: 'SUBJ-103', visit: 'V2-Week 4', gluc: '', wt: '69.0', bp: '118', status: 'Pending', note: '' }, // WRONG: Blank cells!
      { id: 'SUBJ-104', visit: 'V2-Week 4', gluc: '108', wt: '74.2', bp: '122', status: 'Normal', note: 'Cleared' }
    ];

    rows.forEach((r, idx) => {
      const y = 155 + idx * 60;
      ctx.fillStyle = idx % 2 === 0 ? '#F8FAFC' : '#FFFFFF';
      ctx.fillRect(50, y, 1100, 60);

      ctx.strokeStyle = '#E2E8F0';
      ctx.strokeRect(50, y, 1100, 60);

      ctx.fillStyle = '#0F172A';
      ctx.font = '14px sans-serif';
      ctx.fillText(r.id, 70, y + 35);
      ctx.fillText(r.visit, 200, y + 35);

      // Glucose cell
      if (r.gluc === '') {
        // Blank cell - WRONG
        ctx.fillStyle = '#FEF2F2';
        ctx.fillRect(310, y + 5, 120, 50);
      } else {
        ctx.fillText(r.gluc, 320, y + 35);
      }

      ctx.fillStyle = '#0F172A';
      ctx.fillText(r.wt, 480, y + 35);
      ctx.fillText(r.bp, 650, y + 35);

      if (r.status.includes('[H]')) {
        ctx.fillStyle = '#DC2626';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText(r.status, 830, y + 35);
      } else {
        ctx.fillStyle = '#16A34A';
        ctx.fillText(r.status, 830, y + 35);
      }

      ctx.fillStyle = '#64748B';
      ctx.font = '14px sans-serif';
      ctx.fillText(r.note || '(blank)', 1000, y + 35);
    });

    // Footer
    ctx.fillStyle = '#94A3B8';
    ctx.font = '12px sans-serif';
    ctx.fillText('FDA Regulatory Quality Audit Standard v1.8 | Certified Lab Copy', 50, 630);

  } else if (sampleId === 'sample-03-dashboard-pass') {
    // 100% Compliant Executive Dashboard
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('Global Operations Performance & Analytics Dashboard', 50, 50);

    ctx.fillStyle = '#64748B';
    ctx.font = '14px sans-serif';
    ctx.fillText('Executive Overview • Single-Line Lead Title • Approved Navy Palette', 50, 75);

    // Card 1: Metric 1
    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#E2E8F0';
    ctx.strokeRect(50, 100, 350, 160);
    ctx.fillRect(50, 100, 350, 160);

    ctx.fillStyle = '#64748B';
    ctx.font = '13px sans-serif';
    ctx.fillText('TOTAL ARR (RUN RATE)', 70, 130);
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText('$48.2M', 70, 180);
    ctx.fillStyle = '#16A34A';
    ctx.font = '14px sans-serif';
    ctx.fillText('+18.4% YoY Growth (Target $45.0M)', 70, 220);

    // Card 2: Metric 2
    ctx.strokeRect(425, 100, 350, 160);
    ctx.fillRect(425, 100, 350, 160);
    ctx.fillStyle = '#64748B';
    ctx.font = '13px sans-serif';
    ctx.fillText('NET RETENTION RATE', 445, 130);
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText('124.8%', 445, 180);
    ctx.fillStyle = '#2563EB';
    ctx.font = '14px sans-serif';
    ctx.fillText('Top Decile Enterprise Benchmark', 445, 220);

    // Card 3: Metric 3
    ctx.strokeRect(800, 100, 350, 160);
    ctx.fillRect(800, 100, 350, 160);
    ctx.fillStyle = '#64748B';
    ctx.font = '13px sans-serif';
    ctx.fillText('OPERATING MARGIN', 820, 130);
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText('31.2%', 820, 180);
    ctx.fillStyle = '#16A34A';
    ctx.font = '14px sans-serif';
    ctx.fillText('+2.8% vs. Q2 Projection', 820, 220);

    // Large Chart: Clean 2D Bar Chart with Zero Baseline & Faint Gridlines
    ctx.strokeRect(50, 280, 1100, 320);
    ctx.fillRect(50, 280, 1100, 320);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('Regional Revenue Distribution ($M) — Zero-Baseline Compliant', 80, 315);

    // Faint gridlines opacity 0.1
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    for (let y = 350; y <= 530; y += 45) {
      ctx.beginPath();
      ctx.moveTo(120, y);
      ctx.lineTo(1100, y);
      ctx.stroke();
    }

    // Y Axis zero baseline
    ctx.fillStyle = '#64748B';
    ctx.font = '12px sans-serif';
    ctx.fillText('$20M', 75, 355);
    ctx.fillText('$15M', 75, 400);
    ctx.fillText('$10M', 75, 445);
    ctx.fillText('$5M', 80, 490);
    ctx.fillText('$0M', 80, 535); // Zero baseline!

    const regions = [
      { name: 'North America', val: 18.2, col: '#0284C7' },
      { name: 'Europe (EMEA)', val: 14.5, col: '#2563EB' },
      { name: 'Asia-Pacific', val: 11.8, col: '#0D9488' },
      { name: 'Latin America', val: 3.7, col: '#4F46E5' }
    ];

    regions.forEach((r, i) => {
      const x = 160 + i * 230;
      const height = (r.val / 20) * 180;
      const y = 535 - height;

      ctx.fillStyle = r.col;
      ctx.fillRect(x, y, 90, height);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(`$${r.val}M`, x + 22, y - 8);

      ctx.fillStyle = '#334155';
      ctx.font = '13px sans-serif';
      ctx.fillText(r.name, x, 560);
    });

    // Footer
    ctx.fillStyle = '#64748B';
    ctx.font = '12px sans-serif';
    ctx.fillText('Confidential • Internal Executive Audit Board • Page 1 of 1', 50, 640);

  } else if (sampleId === 'sample-04-chart-fail') {
    // Non-compliant pie chart
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('REGIONAL MARKET SHARE DISTRIBUTION', 50, 50);

    // Exploded 3D Pie Chart with 9 slices - WRONG
    const centerX = 400;
    const centerY = 350;
    const radius = 180;

    const slices = [
      { pct: 0.25, color: '#EF4444', label: 'North' },
      { pct: 0.18, color: '#F97316', label: 'South' },
      { pct: 0.15, color: '#F59E0B', label: 'East' },
      { pct: 0.12, color: '#10B981', label: 'West' },
      { pct: 0.10, color: '#06B6D4', label: 'Central' },
      { pct: 0.08, color: '#3B82F6', label: 'Overseas 1' },
      { pct: 0.05, color: '#6366F1', label: 'Overseas 2' },
      { pct: 0.04, color: '#8B5CF6', label: 'Overseas 3' },
      { pct: 0.03, color: '#EC4899', label: 'Other' }
    ];

    let startAngle = 0;
    slices.forEach((s) => {
      const endAngle = startAngle + s.pct * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = s.color;
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.stroke();
      startAngle = endAngle;
    });

    // Heavy Legend on Right - WRONG (> 5 slices, 9 colors)
    ctx.fillStyle = '#F1F5F9';
    ctx.fillRect(680, 120, 470, 480);
    ctx.strokeStyle = '#94A3B8';
    ctx.strokeRect(680, 120, 470, 480);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('Legend (9 Series Colors - Violates Max 5 Limit)', 700, 160);

    slices.forEach((s, idx) => {
      const y = 200 + idx * 42;
      ctx.fillStyle = s.color;
      ctx.fillRect(700, y, 20, 20);

      ctx.fillStyle = '#0F172A';
      ctx.font = '14px sans-serif';
      ctx.fillText(`${s.label}: ${(s.pct * 100).toFixed(0)}% (Heavy Legend Noise)`, 735, y + 16);
    });
  }

  return canvas.toDataURL('image/png');
}
