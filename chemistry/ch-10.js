// ==================== CHAPTER 10: ACIDS AND BASES (A-LEVEL EDITION + INTERACTIVE LABS) ====================
const CH10_EXTRA_CSS = `
  /* Typography & Chemical Formula Polish */
  #view-ch10 p, #view-ch10 li {
    line-height: 1.72;
  }
  #view-ch10 em {
    font-style: normal;
  }
  #view-ch10 sup, #view-ch10 sub {
    line-height: 0;
    font-size: 0.74em;
  }
  #view-ch10 h4 {
    margin: 22px 0 10px;
    padding-bottom: 5px;
    border-bottom: 1.5px solid #e2e8f0;
    color: #0f5e4b;
    font-size: 1.02rem;
  }
  #view-ch10 h4:first-of-type {
    margin-top: 8px;
  }

  /* Pure HTML/CSS Inline Fraction (Clean Sans-Serif) */
  .ch10-frac {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: middle;
    margin: 2px 5px;
    line-height: 1.32;
    font-size: 0.94em;
    font-weight: 600;
  }
  .ch10-frac .ch10-num {
    padding: 0 7px 3px;
    border-bottom: 1.5px solid currentColor;
    text-align: center;
  }
  .ch10-frac .ch10-den {
    padding: 3px 7px 0;
    text-align: center;
  }

  /* Clean Inline & Tall Square Root */
  .ch10-sqrt-inline {
    display: inline-flex;
    align-items: baseline;
    font-weight: 700;
    margin: 0 2px;
  }
  .ch10-sqrt-inline .ch10-rad-bar {
    border-top: 1.5px solid currentColor;
    padding: 0 4px;
    margin-left: -1px;
  }
  .ch10-sqrt-tall {
    display: inline-flex;
    align-items: stretch;
    vertical-align: middle;
    margin: 2px 5px;
  }
  .ch10-sqrt-svg {
    width: 13px;
    height: auto;
    flex-shrink: 0;
    display: block;
    color: inherit;
  }
  .ch10-sqrt-body {
    border-top: 1.6px solid currentColor;
    padding: 3px 5px 0 2px;
    display: inline-flex;
    align-items: center;
  }

  /* Formula Box: Clean Font, No Italics, Generous Spacing */
  .ch10-eq-box {
    background: #f8fafc;
    border: 1.5px solid #cbd5e1;
    border-left: 4px solid #188C6F;
    border-radius: 10px;
    padding: 16px 20px;
    margin: 10px 0 16px;
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, -apple-system, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 0.96rem;
    color: #0f172a;
    display: flex;
    flex-direction: column;
    gap: 16px;
    overflow-x: auto;
  }
  .ch10-eq-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    line-height: 1.9;
    padding-bottom: 14px;
    border-bottom: 1px dashed #dde5ed;
  }
  .ch10-eq-row:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }
  .ch10-eq-row.highlight {
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    border-radius: 8px;
    padding: 12px 14px;
  }

  /* Formula Cards */
  .ch10-formula-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(235px, 1fr));
    gap: 14px;
    margin: 12px 0 16px;
  }
  .ch10-fcard {
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-top: 4px solid #188C6F;
    border-radius: 10px;
    padding: 14px 16px;
  }
  .ch10-fcard.blue   { border-top-color: #2563eb; }
  .ch10-fcard.amber  { border-top-color: #d97706; }
  .ch10-fcard.purple { border-top-color: #7c3aed; }
  .ch10-fcard.rose   { border-top-color: #e11d48; }
  .ch10-fcard h5 {
    margin: 0 0 8px;
    font-size: 0.95rem;
    color: #0f172a;
  }
  .ch10-fcard .ch10-fmain {
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, -apple-system, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 0.96rem;
    font-weight: 700;
    color: #0f5e4b;
    margin: 10px 0 12px;
    line-height: 1.9;
  }
  .ch10-fcard p, .ch10-fcard li {
    margin: 4px 0 0;
    font-size: 0.86rem;
    color: #334155;
  }
  .ch10-fcard ul {
    margin: 6px 0 0;
    padding-left: 18px;
  }

  /* SVG Diagram Grid & Cards */
  .ch10-svg-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
    gap: 14px;
    margin: 14px 0 18px;
  }
  .ch10-svg-card {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 12px;
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ch10-svg-title {
    font-size: 0.93rem;
    font-weight: 700;
    color: #0f172a;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .ch10-svg-card svg {
    width: 100%;
    height: auto;
    display: block;
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, sans-serif;
  }
  .ch10-svg-caption {
    font-size: 0.83rem;
    color: #475569;
    line-height: 1.65;
    margin: 0;
  }

  /* Collapsible Worked Example */
  .ch10-work-box {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 10px;
    padding: 14px 18px;
    margin: 14px 0;
  }
  .ch10-work-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ch10-work-title {
    font-size: 0.94rem;
    font-weight: 700;
    color: #0f5e4b;
  }
  .ch10-toggle-btn {
    padding: 5px 12px;
    border-radius: 7px;
    border: 1.5px solid #188C6F;
    background: #ecfdf5;
    color: #0f5e4b;
    font-family: inherit;
    font-size: 0.8rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.14s ease;
  }
  .ch10-toggle-btn:hover {
    background: #188C6F;
    color: #ffffff;
  }
  .ch10-solution-body {
    display: none;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1.5px dashed #cbd5e1;
    font-size: 0.91rem;
    color: #1e293b;
  }
  .ch10-solution-body.open {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ch10-sol-step {
    line-height: 1.9;
  }

  /* ==================== INTERACTIVE LAB STYLES ==================== */
  .ch10-sim-box {
    background: linear-gradient(180deg, #f8fbfa 0%, #ffffff 100%);
    border: 1.5px solid #b7dfd4;
    border-radius: 14px;
    padding: 18px 20px;
    margin: 16px 0;
  }
  .ch10-sim-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
    padding-bottom: 10px;
    border-bottom: 1.5px solid #dce7e3;
  }
  .ch10-sim-header h4 {
    margin: 0 !important;
    padding: 0 !important;
    border: none !important;
    font-size: 1.02rem;
    color: #0f5e4b;
  }
  .ch10-controls-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 12px;
    margin-bottom: 14px;
  }
  .ch10-ctrl {
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 0.85rem;
    color: #334155;
    font-weight: 600;
  }
  .ch10-ctrl select,
  .ch10-ctrl input[type="number"] {
    padding: 8px 10px;
    border: 1.5px solid #cbd5e1;
    border-radius: 8px;
    font-family: inherit;
    font-size: 0.88rem;
    color: #0f172a;
    background: #ffffff;
  }
  .ch10-ctrl input[type="range"] {
    width: 100%;
    accent-color: #188C6F;
    cursor: pointer;
  }
  .ch10-quick-btns {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 8px 0 14px;
  }
  .ch10-qbtn {
    padding: 6px 11px;
    border-radius: 8px;
    border: 1.5px solid #cbd5e1;
    background: #ffffff;
    color: #0f172a;
    font-family: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.14s ease;
  }
  .ch10-qbtn:hover, .ch10-qbtn.active {
    border-color: #188C6F;
    background: #ecfdf5;
    color: #0f5e4b;
  }

  /* Titration Lab Layout */
  .ch10-tit-layout {
    display: grid;
    grid-template-columns: 205px 1fr;
    gap: 16px;
    align-items: stretch;
  }
  @media (max-width: 740px) {
    .ch10-tit-layout {
      grid-template-columns: 1fr;
    }
  }
  .ch10-flask-panel {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 12px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ch10-chart-panel {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 12px;
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .ch10-chart-panel svg {
    width: 100%;
    height: auto;
    display: block;
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, sans-serif;
  }
  .ch10-metrics {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
    gap: 10px;
    margin-top: 12px;
  }
  .ch10-metric-card {
    background: #f8fafc;
    border: 1px solid #dbe4ec;
    border-radius: 10px;
    padding: 10px 12px;
    font-variant-numeric: tabular-nums;
  }
  .ch10-metric-label {
    font-size: 0.77rem;
    color: #64748b;
    font-weight: 600;
  }
  .ch10-metric-val {
    font-size: 1.08rem;
    font-weight: 700;
    color: #0f5e4b;
    margin-top: 2px;
  }
  .ch10-status-banner {
    margin-top: 12px;
    padding: 10px 14px;
    border-radius: 10px;
    font-size: 0.87rem;
    line-height: 1.65;
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    color: #065f46;
  }
  .ch10-status-banner.warn {
    background: #fffbeb;
    border-color: #fde68a;
    color: #92400e;
  }
  .ch10-status-banner.bad {
    background: #fff1f2;
    border-color: #fecdd3;
    color: #9f1239;
  }

  /* pH Scale Bar for Tool 1 */
  .ch10-ph-bar-wrap {
    margin: 12px 0 8px;
  }
  .ch10-ph-bar {
    position: relative;
    height: 22px;
    border-radius: 999px;
    background: linear-gradient(90deg,
      #dc2626 0%, #ef4444 14%, #f97316 28%, #facc15 42%,
      #22c55e 50%, #14b8a6 60%, #3b82f6 76%, #6366f1 88%, #7c3aed 100%);
    border: 1.5px solid #cbd5e1;
  }
  .ch10-ph-marker {
    position: absolute;
    top: -6px;
    width: 14px;
    height: 32px;
    border-radius: 5px;
    background: #0f172a;
    border: 2px solid #ffffff;
    box-shadow: 0 2px 6px rgba(15,23,42,0.35);
    transform: translateX(-50%);
    transition: left 0.18s ease;
  }
  .ch10-ph-ticks {
    display: flex;
    justify-content: space-between;
    font-size: 0.74rem;
    font-weight: 700;
    color: #64748b;
    margin-top: 6px;
    font-variant-numeric: tabular-nums;
  }
`;

function injectChapter10Styles() {
  if (document.getElementById('ch10-extra-styles')) return;
  const style = document.createElement('style');
  style.id = 'ch10-extra-styles';
  style.textContent = CH10_EXTRA_CSS;
  document.head.appendChild(style);
}

const CH10_RAD_SVG = `<svg class="ch10-sqrt-svg" viewBox="0 0 14 40" preserveAspectRatio="none" aria-hidden="true"><path d="M 1 24 L 4.5 22 L 7.5 38 L 13.5 1" fill="none" stroke="currentColor" stroke-width="1.7" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg>`;

const CH10_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch10">
  <a href="#sec-ch10-theory" onclick="closeSidebarMobile()">10.1 ทฤษฎีกรด–เบสและคู่กรด–เบส</a>
  <a href="#sec-ch10-ion" onclick="closeSidebarMobile()">10.2 การแตกตัวของกรดและเบส (K<sub>a</sub>, K<sub>b</sub>)</a>
  <a href="#sec-ch10-ph" onclick="closeSidebarMobile()">10.3 การแตกตัวของน้ำ pH และอินดิเคเตอร์</a>
  <a href="#sec-ch10-mix" onclick="closeSidebarMobile()">10.4 ปฏิกิริยาสะเทินและผสมกรด–เบส</a>
  <a href="#sec-ch10-salt" onclick="closeSidebarMobile()">10.5 ไฮโดรลิซิสของเกลือ (Salt Hydrolysis)</a>
  <a href="#sec-ch10-buffer" onclick="closeSidebarMobile()">10.6 สารละลายบัฟเฟอร์ + เครื่องคำนวณ pH</a>
  <a href="#sec-ch10-titration" onclick="closeSidebarMobile()">10.7 การไทเทรต กราฟ SVG 3 แบบ + แล็บจำลอง</a>
</nav>
`;

// ==================== 3 STATIC SVG TITRATION CURVES ====================

// 1. Strong Acid + Strong Base (HCl + NaOH, Eq pH = 7)
const CH10_SVG_TIT_SASB = `
<svg viewBox="0 0 400 265" role="img" aria-label="กราฟการไทเทรตกรดแก่ด้วยเบสแก่">
  <defs>
    <marker id="ch10ArrAxis1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="400" height="265" rx="8" fill="#f8fafc"/>

  <!-- Steep jump indicator zone (pH 3 to 11 -> y=178 to y=64) -->
  <rect x="46" y="106" width="326" height="22" fill="#dcfce7" opacity="0.75"/>
  <text x="368" y="121" font-size="9.5" font-weight="700" fill="#15803d" text-anchor="end">บรอมอไทมอลบลู (6.0–7.6)</text>

  <!-- Axes -->
  <line x1="46" y1="220" x2="46" y2="20" stroke="#334155" stroke-width="2" marker-end="url(#ch10ArrAxis1)"/>
  <line x1="46" y1="220" x2="384" y2="220" stroke="#334155" stroke-width="2" marker-end="url(#ch10ArrAxis1)"/>
  <text x="15" y="122" font-size="11.5" font-weight="700" fill="#334155" transform="rotate(-90 15 122)" text-anchor="middle">ค่า pH</text>
  <text x="215" y="252" font-size="11" font-weight="700" fill="#334155" text-anchor="middle">ปริมาตรเบสแก่ (NaOH) ที่เติม</text>

  <!-- pH Y-axis ticks (0 -> 220, 7 -> 121, 14 -> 22; 14.14 px per pH) -->
  <line x1="42" y1="22" x2="46" y2="22" stroke="#334155" stroke-width="1.5"/>
  <text x="38" y="26" font-size="10" font-weight="700" fill="#475569" text-anchor="end">14</text>
  <line x1="42" y1="121" x2="372" y2="121" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>
  <text x="38" y="125" font-size="10.5" font-weight="700" fill="#0f766e" text-anchor="end">7</text>
  <text x="38" y="224" font-size="10" font-weight="700" fill="#475569" text-anchor="end">0</text>

  <!-- Equivalence vertical line at x=208 -->
  <line x1="208" y1="30" x2="208" y2="220" stroke="#0f766e" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="208" y="236" font-size="10.5" font-weight="700" fill="#0f766e" text-anchor="middle">V<tspan dy="2" font-size="8">สมมูล</tspan></text>

  <!-- Titration curve (pH 1 -> y=206, flat until near x=208, steep jump y=178 to y=64, flat at pH 12.5 -> y=43) -->
  <path d="M 48 206 C 115 203 176 196 198 182 C 206 172 207 150 208 121 C 209 92 210 70 218 60 C 240 46 300 42 370 39"
        fill="none" stroke="#188C6F" stroke-width="3" stroke-linecap="round"/>

  <!-- Equivalence point dot -->
  <circle cx="208" cy="121" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
  <text x="198" y="110" font-size="11" font-weight="700" fill="#dc2626" text-anchor="end">จุดสมมูล pH = 7.0</text>
  <text x="198" y="136" font-size="9.5" font-weight="600" fill="#475569" text-anchor="end">(ได้เกลือกลาง เช่น NaCl)</text>

  <!-- Jump range note -->
  <text x="220" y="88" font-size="9.5" font-weight="700" fill="#0f5e4b">ช่วงชันกว้าง (pH ≈ 3–11)</text>
</svg>
`;

// 2. Weak Acid + Strong Base (CH3COOH + NaOH, Eq pH > 7, Half-eq pH = pKa)
const CH10_SVG_TIT_WASB = `
<svg viewBox="0 0 400 265" role="img" aria-label="กราฟการไทเทรตกรดอ่อนด้วยเบสแก่">
  <defs>
    <marker id="ch10ArrAxis2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="400" height="265" rx="8" fill="#f8fafc"/>

  <!-- Phenolphthalein band (pH 8.3 to 10.0 -> y=103 to y=79) -->
  <rect x="46" y="79" width="326" height="24" fill="#fce7f3" opacity="0.85"/>
  <text x="368" y="94" font-size="9.5" font-weight="700" fill="#be185d" text-anchor="end">ฟีนอล์ฟทาลีน (8.3–10.0)</text>

  <!-- Buffer zone shading -->
  <rect x="78" y="138" width="102" height="82" fill="#fef3c7" opacity="0.4"/>
  <text x="129" y="212" font-size="9.5" font-weight="700" fill="#b45309" text-anchor="middle">โซนบัฟเฟอร์</text>

  <!-- Axes -->
  <line x1="46" y1="220" x2="46" y2="20" stroke="#334155" stroke-width="2" marker-end="url(#ch10ArrAxis2)"/>
  <line x1="46" y1="220" x2="384" y2="220" stroke="#334155" stroke-width="2" marker-end="url(#ch10ArrAxis2)"/>
  <text x="15" y="122" font-size="11.5" font-weight="700" fill="#334155" transform="rotate(-90 15 122)" text-anchor="middle">ค่า pH</text>
  <text x="215" y="252" font-size="11" font-weight="700" fill="#334155" text-anchor="middle">ปริมาตรเบสแก่ (NaOH) ที่เติม</text>

  <!-- pH ticks -->
  <text x="38" y="26" font-size="10" font-weight="700" fill="#475569" text-anchor="end">14</text>
  <line x1="42" y1="121" x2="372" y2="121" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4 4"/>
  <text x="38" y="125" font-size="10" font-weight="700" fill="#64748b" text-anchor="end">7</text>
  <text x="38" y="224" font-size="10" font-weight="700" fill="#475569" text-anchor="end">0</text>

  <!-- Half-eq & Eq vertical lines -->
  <line x1="127" y1="153" x2="127" y2="220" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="127" y="236" font-size="9.5" font-weight="700" fill="#b45309" text-anchor="middle">½V<tspan dy="2" font-size="7.5">สมมูล</tspan></text>
  <line x1="208" y1="30" x2="208" y2="220" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="208" y="236" font-size="10.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">V<tspan dy="2" font-size="8">สมมูล</tspan></text>

  <!-- Titration curve (starts pH ~2.9 y=179 -> buffer plateau around pH 4.74 y=153 -> eq pH 8.7 y=97 -> pH 12.5 y=43) -->
  <path d="M 48 179 C 65 162 95 156 127 153 C 165 149 192 140 202 126 C 207 116 207 107 208 97 C 209 82 213 62 224 54 C 250 44 305 41 370 39"
        fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>

  <!-- Half-equivalence dot -->
  <circle cx="127" cy="153" r="4.5" fill="#d97706" stroke="#ffffff" stroke-width="1.4"/>
  <text x="127" y="142" font-size="10" font-weight="700" fill="#b45309" text-anchor="middle">pH = pK<tspan dy="2" font-size="8">a</tspan></text>

  <!-- Equivalence point dot (pH ~8.7 -> y=97) -->
  <circle cx="208" cy="97" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
  <text x="198" y="72" font-size="11" font-weight="700" fill="#dc2626" text-anchor="end">จุดสมมูล pH &gt; 7</text>
  <text x="198" y="86" font-size="9.5" font-weight="600" fill="#475569" text-anchor="end">(ได้เกลือเบส เช่น CH<tspan dy="2" font-size="7.5">3</tspan><tspan dy="-2">COONa)</tspan></text>
</svg>
`;

// 3. Weak Base + Strong Acid (NH3 + HCl, Eq pH < 7, Half-eq pOH = pKb)
const CH10_SVG_TIT_WBSA = `
<svg viewBox="0 0 400 265" role="img" aria-label="กราฟการไทเทรตเบสอ่อนด้วยกรดแก่">
  <defs>
    <marker id="ch10ArrAxis3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="400" height="265" rx="8" fill="#f8fafc"/>

  <!-- Methyl Red band (pH 4.4 to 6.2 -> y=158 to y=132) -->
  <rect x="46" y="132" width="326" height="26" fill="#ffedd5" opacity="0.88"/>
  <text x="368" y="148" font-size="9.5" font-weight="700" fill="#c2410c" text-anchor="end">เมทิลเรด (4.4–6.2) / เมทิลออเรนจ์</text>

  <!-- Buffer zone shading -->
  <rect x="78" y="72" width="102" height="58" fill="#ede9fe" opacity="0.5"/>
  <text x="129" y="118" font-size="9.5" font-weight="700" fill="#6d28d9" text-anchor="middle">โซนบัฟเฟอร์เบส</text>

  <!-- Axes -->
  <line x1="46" y1="220" x2="46" y2="20" stroke="#334155" stroke-width="2" marker-end="url(#ch10ArrAxis3)"/>
  <line x1="46" y1="220" x2="384" y2="220" stroke="#334155" stroke-width="2" marker-end="url(#ch10ArrAxis3)"/>
  <text x="15" y="122" font-size="11.5" font-weight="700" fill="#334155" transform="rotate(-90 15 122)" text-anchor="middle">ค่า pH</text>
  <text x="215" y="252" font-size="11" font-weight="700" fill="#334155" text-anchor="middle">ปริมาตรกรดแก่ (HCl) ที่เติม</text>

  <!-- pH ticks -->
  <text x="38" y="26" font-size="10" font-weight="700" fill="#475569" text-anchor="end">14</text>
  <line x1="42" y1="121" x2="372" y2="121" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4 4"/>
  <text x="38" y="125" font-size="10" font-weight="700" fill="#64748b" text-anchor="end">7</text>
  <text x="38" y="224" font-size="10" font-weight="700" fill="#475569" text-anchor="end">0</text>

  <!-- Half-eq & Eq vertical lines -->
  <line x1="127" y1="89" x2="127" y2="220" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="127" y="236" font-size="9.5" font-weight="700" fill="#6d28d9" text-anchor="middle">½V<tspan dy="2" font-size="7.5">สมมูล</tspan></text>
  <line x1="208" y1="30" x2="208" y2="220" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="208" y="236" font-size="10.5" font-weight="700" fill="#6d28d9" text-anchor="middle">V<tspan dy="2" font-size="8">สมมูล</tspan></text>

  <!-- Titration curve (starts pH ~11.1 y=63 -> buffer plateau pH 9.25 y=89 -> eq pH 5.3 y=145 -> pH 1.5 y=199) -->
  <path d="M 48 63 C 66 80 96 86 127 89 C 165 93 192 103 202 117 C 207 127 207 136 208 145 C 209 162 214 180 226 189 C 254 197 308 200 370 202"
        fill="none" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/>

  <!-- Half-eq dot -->
  <circle cx="127" cy="89" r="4.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/>
  <text x="127" y="79" font-size="10" font-weight="700" fill="#6d28d9" text-anchor="middle">pOH = pK<tspan dy="2" font-size="8">b</tspan></text>

  <!-- Equivalence dot (pH 5.3 -> y=145) -->
  <circle cx="208" cy="145" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
  <text x="198" y="172" font-size="11" font-weight="700" fill="#dc2626" text-anchor="end">จุดสมมูล pH &lt; 7</text>
  <text x="198" y="186" font-size="9.5" font-weight="600" fill="#475569" text-anchor="end">(ได้เกลือกรด เช่น NH<tspan dy="2" font-size="7.5">4</tspan><tspan dy="-2">Cl)</tspan></text>
</svg>
`;

const CH10_HTML = `
<!-- ==================== CHAPTER 10: ACIDS AND BASES ==================== -->
<div id="view-ch10" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">เคมี ม.5 • บทที่ 10 (เข้มข้นระดับ A-Level + แล็บจำลอง)</span>
    <h2>กรด–เบส (Acids and Bases)</h2>
    <p>สรุปครบสูตรสำคัญระดับ A-Level: <strong>ทฤษฎีกรด–เบส</strong>, <strong>การแตกตัว (K<sub>a</sub>, K<sub>b</sub>, K<sub>w</sub>)</strong>, <strong>pH ผสมกรด–เบส</strong>, <strong>ไฮโดรลิซิสของเกลือ</strong>, <strong>บัฟเฟอร์</strong> และ <strong>การไทเทรตพร้อมกราฟ SVG 3 แบบและห้องแล็บจำลองแบบเรียลไทม์</strong></p>
  </section>

  <!-- ==================== 10.1 THEORIES ==================== -->
  <section class="card" id="sec-ch10-theory">
    <div class="section-title">
      <div class="section-num">10.1</div>
      <h3>ทฤษฎีกรด–เบส และคู่กรด–คู่เบส (Acid–Base Theories)</h3>
    </div>

    <div class="ch10-formula-grid">
      <div class="ch10-fcard">
        <h5>1. อาร์เรเนียส (Arrhenius)</h5>
        <ul>
          <li><strong>กรด:</strong> ละลายน้ำแล้วแตกตัวให้ <strong>H<sup>+</sup></strong> (หรือ H<sub>3</sub>O<sup>+</sup>)</li>
          <li><strong>เบส:</strong> ละลายน้ำแล้วแตกตัวให้ <strong>OH<sup>−</sup></strong></li>
          <li><em>ข้อจำกัด:</em> อธิบายได้เฉพาะในน้ำ และอธิบาย NH<sub>3</sub> ไม่ได้</li>
        </ul>
      </div>
      <div class="ch10-fcard blue">
        <h5>2. เบรินสเตด–ลาวรี (Brønsted–Lowry)</h5>
        <ul>
          <li><strong>กรด:</strong> ผู้ให้โปรตอน (<strong>H<sup>+</sup></strong>)</li>
          <li><strong>เบส:</strong> ผู้รับโปรตอน (<strong>H<sup>+</sup></strong>)</li>
          <li>เกิด <strong>คู่กรด–คู่เบส</strong> ซึ่งมีสูตรต่างกันเพียง <strong>H<sup>+</sup> 1 ตัว</strong> (กรดมี H มากกว่าเบส 1 ตัว)</li>
        </ul>
      </div>
      <div class="ch10-fcard purple">
        <h5>3. ลิวอิส (Lewis) — ครอบคลุมที่สุด</h5>
        <ul>
          <li><strong>กรดลิวอิส:</strong> ผู้รับคู่อิเล็กตรอน (เช่น BF<sub>3</sub>, AlCl<sub>3</sub>, ไอออนโลหะ Cu<sup>2+</sup>)</li>
          <li><strong>เบสลิวอิส:</strong> ผู้ให้คู่อิเล็กตรอน (มีคู่โดดเดี่ยว เช่น NH<sub>3</sub>, H<sub>2</sub>O, OH<sup>−</sup>)</li>
        </ul>
      </div>
    </div>

    <div class="ch10-eq-box">
      <div class="ch10-eq-row">
        <span>• <strong>ตัวอย่างคู่กรด–คู่เบส:</strong></span>
        <span><strong>CH<sub>3</sub>COOH + H<sub>2</sub>O ⇌ CH<sub>3</sub>COO<sup>−</sup> + H<sub>3</sub>O<sup>+</sup></strong></span>
        <span>(คู่ที่ 1: CH<sub>3</sub>COOH / CH<sub>3</sub>COO<sup>−</sup> &nbsp;|&nbsp; คู่ที่ 2: H<sub>3</sub>O<sup>+</sup> / H<sub>2</sub>O)</span>
      </div>
      <div class="ch10-eq-row">
        <span>• <strong>สารแอมโฟเทอริก (Amphoteric / Amphiprotic):</strong></span>
        <span>ทำหน้าที่ได้ทั้งกรดและเบส (ทั้งให้และรับ H<sup>+</sup> ได้) เช่น <strong>H<sub>2</sub>O, HCO<sub>3</sub><sup>−</sup>, HSO<sub>4</sub><sup>−</sup>, H<sub>2</sub>PO<sub>4</sub><sup>−</sup>, HPO<sub>4</sub><sup>2−</sup></strong></span>
      </div>
    </div>
  </section>

  <!-- ==================== 10.2 IONIZATION ==================== -->
  <section class="card" id="sec-ch10-ion">
    <div class="section-title">
      <div class="section-num">10.2</div>
      <h3>การแตกตัวของกรดและเบส (K<sub>a</sub>, K<sub>b</sub> และร้อยละการแตกตัว)</h3>
    </div>

    <div class="ch10-formula-grid">
      <div class="ch10-fcard rose">
        <h5>กรดแก่ (Strong Acids — แตกตัว 100%)</h5>
        <p>มี 6 ตัวหลักที่ต้องจำแม่น: <strong>HCl, HBr, HI, HNO<sub>3</sub>, HClO<sub>4</sub>, H<sub>2</sub>SO<sub>4</sub></strong></p>
        <div class="ch10-fmain">[H<sub>3</sub>O<sup>+</sup>] = a · C<sub>a</sub></div>
        <p>(a = จำนวน H<sup>+</sup> ที่แตกตัวได้ เช่น HCl: a = 1)</p>
      </div>
      <div class="ch10-fcard blue">
        <h5>เบสแก่ (Strong Bases — แตกตัว 100%)</h5>
        <p>ไฮดรอกไซด์หมู่ 1 และหมู่ 2 (ยกเว้น Be, Mg): <strong>LiOH, NaOH, KOH, Ca(OH)<sub>2</sub>, Sr(OH)<sub>2</sub>, Ba(OH)<sub>2</sub></strong></p>
        <div class="ch10-fmain">[OH<sup>−</sup>] = b · C<sub>b</sub></div>
      </div>
    </div>

    <h4>กรดอ่อน (HA) และเบสอ่อน (B) — แตกตัวบางส่วน (เกิดสมดุล)</h4>
    <div class="ch10-eq-box">
      <div class="ch10-eq-row">
        <span>• <strong>ค่าคงที่การแตกตัว (กรดอ่อน HA ⇌ H<sup>+</sup> + A<sup>−</sup>):</strong></span>
        <span><strong>K<sub>a</sub></strong> = <span class="ch10-frac"><span class="ch10-num">[H<sub>3</sub>O<sup>+</sup>][A<sup>−</sup>]</span><span class="ch10-den">[HA]</span></span> = <span class="ch10-frac"><span class="ch10-num">x<sup>2</sup></span><span class="ch10-den">C<sub>a</sub> − x</span></span></span>
        <span class="pill green">K<sub>a</sub> ยิ่งมาก ยิ่งเป็นกรดแรง</span>
      </div>
      <div class="ch10-eq-row highlight">
        <span>🔑 <strong>สูตรลัด A-Level (ใช้เมื่อ C / K ≥ 1,000 หรือแตกตัว ≤ 5%):</strong></span>
        <span><strong>[H<sub>3</sub>O<sup>+</sup>]</strong> ≈ <span class="ch10-sqrt-inline">√<span class="ch10-rad-bar">K<sub>a</sub> · C<sub>a</sub></span></span></span>
        <span>&nbsp;|&nbsp;</span>
        <span><strong>[OH<sup>−</sup>]</strong> ≈ <span class="ch10-sqrt-inline">√<span class="ch10-rad-bar">K<sub>b</sub> · C<sub>b</sub></span></span></span>
      </div>
      <div class="ch10-eq-row">
        <span>• <strong>ร้อยละการแตกตัว (% α):</strong></span>
        <span><strong>% แตกตัว</strong> = <span class="ch10-frac"><span class="ch10-num">[H<sub>3</sub>O<sup>+</sup>]</span><span class="ch10-den">C<sub>a</sub></span></span> × 100 ≈ <span class="ch10-sqrt-tall">${CH10_RAD_SVG}<span class="ch10-sqrt-body"><span class="ch10-frac"><span class="ch10-num">K<sub>a</sub></span><span class="ch10-den">C<sub>a</sub></span></span></span></span> × 100</span>
        <span class="pill amber">เจือจาง (C↓) → % แตกตัวสูงขึ้น แต่ [H<sub>3</sub>O<sup>+</sup>] ลดลง</span>
      </div>
      <div class="ch10-eq-row">
        <span>• <strong>กรดพอลิโปรติก (เช่น H<sub>2</sub>CO<sub>3</sub>, H<sub>3</sub>PO<sub>4</sub>):</strong></span>
        <span><strong>K<sub>a1</sub> &gt;&gt; K<sub>a2</sub> &gt;&gt; K<sub>a3</sub></strong> → คิด [H<sub>3</sub>O<sup>+</sup>] จากขั้นแรก (K<sub>a1</sub>) เท่านั้น และที่สมดุล <strong>[A<sup>2−</sup>] ≈ K<sub>a2</sub></strong></span>
      </div>
    </div>

    <div class="ch10-work-box">
      <div class="ch10-work-header">
        <div class="ch10-work-title">🧮 ตัวอย่าง A-Level 10.1: หา [H<sub>3</sub>O<sup>+</sup>], ร้อยละการแตกตัว และค่า pH ของกรดอ่อน</div>
        <button type="button" class="ch10-toggle-btn" onclick="ch10ToggleSolution(this, 'ch10SolWeak')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">สารละลายกรดอ่อน HA เข้มข้น 0.20 M มีค่า K<sub>a</sub> = 2.0 × 10<sup>−5</sup> จงคำนวณ <strong>[H<sub>3</sub>O<sup>+</sup>]</strong>, <strong>ร้อยละการแตกตัว</strong> และ <strong>ค่า pH</strong> (กำหนด log 2 = 0.30)</p>
      <div class="ch10-solution-body" id="ch10SolWeak">
        <div class="ch10-sol-step">1. ตรวจเงื่อนไขสูตรลัด: &nbsp; <span class="ch10-frac"><span class="ch10-num">C<sub>a</sub></span><span class="ch10-den">K<sub>a</sub></span></span> = <span class="ch10-frac"><span class="ch10-num">0.20</span><span class="ch10-den">2.0 × 10<sup>−5</sup></span></span> = 10,000 ≥ 1,000 ⇒ ใช้สูตรลัดได้เลย</div>
        <div class="ch10-sol-step">2. หาความเข้มข้น [H<sub>3</sub>O<sup>+</sup>]: &nbsp; [H<sub>3</sub>O<sup>+</sup>] = <span class="ch10-sqrt-inline">√<span class="ch10-rad-bar">2.0 × 10<sup>−5</sup> × 0.20</span></span> = <span class="ch10-sqrt-inline">√<span class="ch10-rad-bar">4.0 × 10<sup>−6</sup></span></span> = <strong>2.0 × 10<sup>−3</sup> M</strong></div>
        <div class="ch10-sol-step">3. หาร้อยละการแตกตัว: &nbsp; % แตกตัว = <span class="ch10-frac"><span class="ch10-num">2.0 × 10<sup>−3</sup></span><span class="ch10-den">0.20</span></span> × 100 = <strong>1.0%</strong></div>
        <div class="ch10-sol-step">4. หาค่า pH: &nbsp; pH = −log(2.0 × 10<sup>−3</sup>) = 3 − log 2 = 3 − 0.30 = <strong>2.70</strong></div>
      </div>
    </div>
  </section>

  <!-- ==================== 10.3 WATER, pH & INDICATORS ==================== -->
  <section class="card" id="sec-ch10-ph">
    <div class="section-title">
      <div class="section-num">10.3</div>
      <h3>การแตกตัวของน้ำ (K<sub>w</sub>), ค่า pH / pOH และอินดิเคเตอร์</h3>
    </div>

    <div class="ch10-eq-box">
      <div class="ch10-eq-row highlight">
        <span>💧 <strong>ค่าคงที่การแตกตัวของน้ำ (ที่ 25 °C):</strong></span>
        <span><strong>K<sub>w</sub> = [H<sub>3</sub>O<sup>+</sup>][OH<sup>−</sup>] = 1.0 × 10<sup>−14</sup></strong></span>
        <span>&nbsp;|&nbsp; <strong>pH + pOH = 14</strong></span>
      </div>
      <div class="ch10-eq-row">
        <span>• <strong>นิยามค่า pH และ pOH:</strong></span>
        <span><strong>pH = −log[H<sub>3</sub>O<sup>+</sup>]</strong></span>
        <span>&nbsp;|&nbsp;</span>
        <span><strong>pOH = −log[OH<sup>−</sup>]</strong></span>
        <span>&nbsp;|&nbsp; ถ้า [H<sub>3</sub>O<sup>+</sup>] = a × 10<sup>−n</sup> ⇒ <strong>pH = n − log a</strong></span>
      </div>
      <div class="ch10-eq-row">
        <span>• <strong>ความสัมพันธ์ของคู่กรด–คู่เบส (A-Level):</strong></span>
        <span><strong>K<sub>a</sub> × K<sub>b</sub> = K<sub>w</sub> = 1.0 × 10<sup>−14</sup></strong></span>
        <span>&nbsp;|&nbsp;</span>
        <span><strong>pK<sub>a</sub> + pK<sub>b</sub> = 14</strong></span>
        <span class="pill blue">คู่กรดยิ่งแรง คู่เบสยิ่งอ่อน</span>
      </div>
      <div class="ch10-eq-row">
        <span>• <strong>ผลของอุณหภูมิต่อ K<sub>w</sub>:</strong></span>
        <span>การแตกตัวของน้ำเป็น <strong>ดูดความร้อน</strong> → เมื่ออุณหภูมิสูงกว่า 25 °C ค่า K<sub>w</sub> จะมากขึ้น ทำให้ <strong>น้ำบริสุทธิ์มี pH &lt; 7 แต่ยังคงเป็นกลาง</strong> เพราะ [H<sub>3</sub>O<sup>+</sup>] = [OH<sup>−</sup>]</span>
      </div>
    </div>

    <h4>อินดิเคเตอร์ที่ออกสอบ A-Level บ่อยที่สุด</h4>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ชื่ออินดิเคเตอร์</th>
            <th>ช่วง pH ที่เปลี่ยนสี</th>
            <th>สีฝั่งกรด → สีช่วงเปลี่ยน → สีฝั่งเบส</th>
            <th>นิยมใช้กับการไทเทรต</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>เมทิลออเรนจ์ (Methyl Orange)</strong></td>
            <td>3.1 – 4.4</td>
            <td>แดง → ส้ม → เหลือง</td>
            <td>เบสอ่อน + กรดแก่ (pH สมมูล &lt; 7)</td>
          </tr>
          <tr>
            <td><strong>เมทิลเรด (Methyl Red)</strong></td>
            <td>4.4 – 6.2</td>
            <td>แดง → ส้ม → เหลือง</td>
            <td>เบสอ่อน + กรดแก่ (pH สมมูล &lt; 7)</td>
          </tr>
          <tr>
            <td><strong>บรอมอไทมอลบลู (Bromothymol Blue)</strong></td>
            <td>6.0 – 7.6</td>
            <td>เหลือง → เขียว → น้ำเงิน</td>
            <td>กรดแก่ + เบสแก่ (pH สมมูล = 7)</td>
          </tr>
          <tr>
            <td><strong>ฟีนอล์ฟทาลีน (Phenolphthalein)</strong></td>
            <td>8.3 – 10.0</td>
            <td>ไม่มีสี → ชมพูอ่อน → ชมพูเข้ม</td>
            <td>กรดอ่อน + เบสแก่ (pH สมมูล &gt; 7) และแก่+แก่</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- ==================== 10.4 NEUTRALIZATION & MIXING ==================== -->
  <section class="card" id="sec-ch10-mix">
    <div class="section-title">
      <div class="section-num">10.4</div>
      <h3>ปฏิกิริยาสะเทินและการคำนวณ pH เมื่อผสมกรดแก่กับเบสแก่</h3>
    </div>

    <div class="ch10-eq-box">
      <div class="ch10-eq-row highlight">
        <span>⚡ <strong>สูตรลัดผสมกรดแก่ + เบสแก่ (หาตัวที่เหลือ):</strong></span>
        <span>เทียบ <strong>aC<sub>a</sub>V<sub>a</sub></strong> (mmol H<sup>+</sup>) กับ <strong>bC<sub>b</sub>V<sub>b</sub></strong> (mmol OH<sup>−</sup>)</span>
      </div>
      <div class="ch10-eq-row">
        <span>• <strong>ถ้ากรดเหลือ (aC<sub>a</sub>V<sub>a</sub> &gt; bC<sub>b</sub>V<sub>b</sub>):</strong></span>
        <span><strong>[H<sub>3</sub>O<sup>+</sup>]<sub>ผสม</sub></strong> = <span class="ch10-frac"><span class="ch10-num">aC<sub>a</sub>V<sub>a</sub> − bC<sub>b</sub>V<sub>b</sub></span><span class="ch10-den">V<sub>รวม</sub></span></span></span>
        <span>&nbsp;|&nbsp;</span>
        <span><strong>ถ้าเบสเหลือ:</strong></span>
        <span><strong>[OH<sup>−</sup>]<sub>ผสม</sub></strong> = <span class="ch10-frac"><span class="ch10-num">bC<sub>b</sub>V<sub>b</sub> − aC<sub>a</sub>V<sub>a</sub></span><span class="ch10-den">V<sub>รวม</sub></span></span></span>
      </div>
      <div class="ch10-eq-row">
        <span>• <strong>ถ้าพอดีกัน (aC<sub>a</sub>V<sub>a</sub> = bC<sub>b</sub>V<sub>b</sub>):</strong></span>
        <span>สะเทินพอดี ได้สารละลายเป็นกลาง <strong>pH = 7.00</strong> (เฉพาะกรดแก่ + เบสแก่ที่ 25 °C)</span>
      </div>
    </div>

    <div class="ch10-work-box">
      <div class="ch10-work-header">
        <div class="ch10-work-title">🧮 ตัวอย่าง A-Level 10.2: หาค่า pH หลังผสมกรดแก่ (H<sub>2</sub>SO<sub>4</sub>) กับเบสแก่ (NaOH)</div>
        <button type="button" class="ch10-toggle-btn" onclick="ch10ToggleSolution(this, 'ch10SolMix')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">ผสมสารละลาย H<sub>2</sub>SO<sub>4</sub> เข้มข้น 0.10 M ปริมาตร 40 mL กับ NaOH เข้มข้น 0.20 M ปริมาตร 60 mL จงหาค่า pH ของสารละลายหลังผสม (กำหนด log 4 = 0.60)</p>
      <div class="ch10-solution-body" id="ch10SolMix">
        <div class="ch10-sol-step">1. หามิลลิโมลของ H<sup>+</sup> และ OH<sup>−</sup> (ระวัง H<sub>2</sub>SO<sub>4</sub> มี a = 2):<br>
          • mmol H<sup>+</sup> = aC<sub>a</sub>V<sub>a</sub> = 2 × 0.10 × 40 = <strong>8.0 mmol</strong><br>
          • mmol OH<sup>−</sup> = bC<sub>b</sub>V<sub>b</sub> = 1 × 0.20 × 60 = <strong>12.0 mmol</strong>
        </div>
        <div class="ch10-sol-step">2. OH<sup>−</sup> เหลือมากกว่า ⇒ หาความเข้มข้น [OH<sup>−</sup>] หลังผสม (V<sub>รวม</sub> = 40 + 60 = 100 mL):<br>
          [OH<sup>−</sup>] = <span class="ch10-frac"><span class="ch10-num">12.0 − 8.0</span><span class="ch10-den">100</span></span> = <span class="ch10-frac"><span class="ch10-num">4.0</span><span class="ch10-den">100</span></span> = <strong>4.0 × 10<sup>−2</sup> M</strong>
        </div>
        <div class="ch10-sol-step">3. แปลงเป็น pOH และ pH:<br>
          • pOH = −log(4.0 × 10<sup>−2</sup>) = 2 − log 4 = 2 − 0.60 = <strong>1.40</strong><br>
          • pH = 14 − 1.40 = <strong>12.60</strong>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== 10.5 SALT HYDROLYSIS ==================== -->
  <section class="card" id="sec-ch10-salt">
    <div class="section-title">
      <div class="section-num">10.5</div>
      <h3>ปฏิกิริยาไฮโดรลิซิสของเกลือ (Salt Hydrolysis)</h3>
    </div>
    <p><strong>หลักจำไวสุด:</strong> ไอออนที่มาจาก <strong>กรดแก่หรือเบสแก่จะไม่เกิดไฮโดรลิซิส</strong> ส่วนไอออนที่มาจาก <strong>กรดอ่อนหรือเบสอ่อน</strong> จะทำปฏิกิริยากับน้ำทำให้สารละลายแสดงสมบัติกรดหรือเบส (<strong>“ตัวแก่ชนะ!”</strong>)</p>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ชนิดของเกลือ</th>
            <th>ตัวอย่าง</th>
            <th>ไอออนที่เกิดไฮโดรลิซิส</th>
            <th>สมบัติสารละลาย</th>
            <th>สูตรคำนวณ (A-Level)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>กรดแก่ + เบสแก่</strong></td>
            <td>NaCl, KNO<sub>3</sub>, BaCl<sub>2</sub></td>
            <td>ไม่มี</td>
            <td><strong>กลาง (pH = 7)</strong></td>
            <td>pH = 7.00</td>
          </tr>
          <tr>
            <td><strong>กรดแก่ + เบสอ่อน</strong></td>
            <td>NH<sub>4</sub>Cl, NH<sub>4</sub>NO<sub>3</sub></td>
            <td>ไอออนบวก (NH<sub>4</sub><sup>+</sup>)</td>
            <td><strong>กรด (pH &lt; 7)</strong></td>
            <td>K<sub>h</sub> = K<sub>w</sub> / K<sub>b</sub> &nbsp;⇒&nbsp; [H<sub>3</sub>O<sup>+</sup>] ≈ √(K<sub>h</sub>·C)</td>
          </tr>
          <tr>
            <td><strong>กรดอ่อน + เบสแก่</strong></td>
            <td>CH<sub>3</sub>COONa, KCN, NaF</td>
            <td>ไอออนลบ (CH<sub>3</sub>COO<sup>−</sup>)</td>
            <td><strong>เบส (pH &gt; 7)</strong></td>
            <td>K<sub>h</sub> = K<sub>w</sub> / K<sub>a</sub> &nbsp;⇒&nbsp; [OH<sup>−</sup>] ≈ √(K<sub>h</sub>·C)</td>
          </tr>
          <tr>
            <td><strong>กรดอ่อน + เบสอ่อน</strong></td>
            <td>CH<sub>3</sub>COONH<sub>4</sub>, NH<sub>4</sub>CN</td>
            <td>ทั้งบวกและลบ</td>
            <td>เทียบ K<sub>a</sub> กับ K<sub>b</sub></td>
            <td>K<sub>a</sub> &gt; K<sub>b</sub> (กรด) • K<sub>a</sub> = K<sub>b</sub> (กลาง) • K<sub>a</sub> &lt; K<sub>b</sub> (เบส)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="ch10-work-box">
      <div class="ch10-work-header">
        <div class="ch10-work-title">🧮 ตัวอย่าง A-Level 10.3: คำนวณค่า pH ของสารละลายเกลือเบส (NaA)</div>
        <button type="button" class="ch10-toggle-btn" onclick="ch10ToggleSolution(this, 'ch10SolSalt')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">จงคำนวณค่า pH ของสารละลายเกลือ NaA เข้มข้น 0.40 M ที่อุณหภูมิ 25 °C (กำหนด K<sub>a</sub> ของกรด HA = 1.0 × 10<sup>−5</sup> และ log 2 = 0.30)</p>
      <div class="ch10-solution-body" id="ch10SolSalt">
        <div class="ch10-sol-step">1. วิเคราะห์ชนิดเกลือ: Na<sup>+</sup> (จากเบสแก่ NaOH) ไม่ไฮโดรลิซิส, ส่วน A<sup>−</sup> (จากกรดอ่อน HA) เกิดไฮโดรลิซิสให้ OH<sup>−</sup> ⇒ <strong>เกลือเบส</strong></div>
        <div class="ch10-sol-step">2. หาค่าคงที่ไฮโดรลิซิส (K<sub>h</sub> = K<sub>b</sub> ของ A<sup>−</sup>): &nbsp; K<sub>h</sub> = <span class="ch10-frac"><span class="ch10-num">K<sub>w</sub></span><span class="ch10-den">K<sub>a</sub></span></span> = <span class="ch10-frac"><span class="ch10-num">1.0 × 10<sup>−14</sup></span><span class="ch10-den">1.0 × 10<sup>−5</sup></span></span> = <strong>1.0 × 10<sup>−9</sup></strong></div>
        <div class="ch10-sol-step">3. หา [OH<sup>−</sup>]: &nbsp; [OH<sup>−</sup>] ≈ <span class="ch10-sqrt-inline">√<span class="ch10-rad-bar">K<sub>h</sub> · C</span></span> = <span class="ch10-sqrt-inline">√<span class="ch10-rad-bar">1.0 × 10<sup>−9</sup> × 0.40</span></span> = <span class="ch10-sqrt-inline">√<span class="ch10-rad-bar">4.0 × 10<sup>−10</sup></span></span> = <strong>2.0 × 10<sup>−5</sup> M</strong></div>
        <div class="ch10-sol-step">4. หา pOH และ pH: &nbsp; pOH = 5 − log 2 = 4.70 &nbsp;⇒&nbsp; pH = 14 − 4.70 = <strong>9.30</strong></div>
      </div>
    </div>
  </section>

  <!-- ==================== 10.6 BUFFER SOLUTIONS + pH TOOL ==================== -->
  <section class="card" id="sec-ch10-buffer">
    <div class="section-title">
      <div class="section-num">10.6</div>
      <h3>สารละลายบัฟเฟอร์ (Buffer Solutions) และเครื่องคำนวณ pH</h3>
    </div>

    <div class="ch10-eq-box">
      <div class="ch10-eq-row">
        <span>🛡️ <strong>องค์ประกอบของบัฟเฟอร์ (ต้านทานการเปลี่ยน pH เมื่อเติมกรด/เบสเล็กน้อย):</strong></span>
        <span><strong>บัฟเฟอร์กรด</strong> = กรดอ่อน + เกลือของคู่เบส (เช่น CH<sub>3</sub>COOH + CH<sub>3</sub>COONa) &nbsp;|&nbsp; <strong>บัฟเฟอร์เบส</strong> = เบสอ่อน + เกลือของคู่กรด (เช่น NH<sub>3</sub> + NH<sub>4</sub>Cl)</span>
      </div>
      <div class="ch10-eq-row highlight">
        <span>🔑 <strong>บัฟเฟอร์กรด (ทั้ง 2 รูปแบบ — ค่าเท่ากัน):</strong></span>
        <span><strong>pH = pK<sub>a</sub> + log<span class="ch10-frac"><span class="ch10-num">n<sub>เกลือ (คู่เบส)</sub></span><span class="ch10-den">n<sub>กรดอ่อน</sub></span></span></strong></span>
        <span>=</span>
        <span><strong>pK<sub>a</sub> − log<span class="ch10-frac"><span class="ch10-num">n<sub>กรดอ่อน</sub></span><span class="ch10-den">n<sub>เกลือ (คู่เบส)</sub></span></span></strong></span>
      </div>
      <div class="ch10-eq-row highlight">
        <span>🔑 <strong>บัฟเฟอร์เบส (ทั้ง 2 รูปแบบ — ค่าเท่ากัน):</strong></span>
        <span><strong>pOH = pK<sub>b</sub> + log<span class="ch10-frac"><span class="ch10-num">n<sub>เกลือ (คู่กรด)</sub></span><span class="ch10-den">n<sub>เบสอ่อน</sub></span></span></strong></span>
        <span>=</span>
        <span><strong>pK<sub>b</sub> − log<span class="ch10-frac"><span class="ch10-num">n<sub>เบสอ่อน</sub></span><span class="ch10-den">n<sub>เกลือ (คู่กรด)</sub></span></span></strong></span>
      </div>
      <div class="ch10-eq-row">
        <span>• <strong>รูปความเข้มข้น [H<sub>3</sub>O<sup>+</sup>] และ [OH<sup>−</sup>]:</strong></span>
        <span><strong>[H<sub>3</sub>O<sup>+</sup>] = K<sub>a</sub> · <span class="ch10-frac"><span class="ch10-num">n<sub>กรด</sub></span><span class="ch10-den">n<sub>เกลือ</sub></span></span></strong></span>
        <span>&nbsp;|&nbsp;</span>
        <span><strong>[OH<sup>−</sup>] = K<sub>b</sub> · <span class="ch10-frac"><span class="ch10-num">n<sub>เบส</sub></span><span class="ch10-den">n<sub>เกลือ</sub></span></span></strong></span>
        <span class="pill green">ใช้โมล (n) แทนความเข้มข้นได้ทันที เพราะอยู่ในภาชนะเดียวกัน (V ตัดกัน)</span>
        <span class="pill amber">ระวัง: หน้า pK<sub>a</sub> / pK<sub>b</sub> เป็นบวกเสมอ (เพราะ pK = −log K รวมลบไว้แล้ว)</span>
      </div>
      <div class="ch10-eq-row">
        <span>• <strong>การเตรียมบัฟเฟอร์ทางอ้อม (ออกสอบบ่อยมาก!):</strong></span>
        <span>ผสม <strong>กรดอ่อน (มากเกินพอ) + เบสแก่ (หมด)</strong> → เหลือกรดอ่อน + เกิดเกลือคู่เบส = บัฟเฟอร์กรด (เช่นเดียวกันกับ เบสอ่อนเกินพอ + กรดแก่)</span>
      </div>
    </div>

    <div class="ch10-work-box">
      <div class="ch10-work-header">
        <div class="ch10-work-title">🧮 ตัวอย่าง A-Level 10.4: หา pH บัฟเฟอร์จากการผสมกรดอ่อนเกินพอ + เบสแก่</div>
        <button type="button" class="ch10-toggle-btn" onclick="ch10ToggleSolution(this, 'ch10SolBuf')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">ผสม CH<sub>3</sub>COOH เข้มข้น 0.20 M ปริมาตร 100 mL กับ NaOH เข้มข้น 0.20 M ปริมาตร 40 mL จงหาค่า pH ของสารละลายหลังผสม (กำหนด pK<sub>a</sub> = 4.74, log 2 = 0.30, log 3 = 0.48)</p>
      <div class="ch10-solution-body" id="ch10SolBuf">
        <div class="ch10-sol-step">1. หามิลลิโมลตั้งต้น:<br>
          • n(CH<sub>3</sub>COOH) = 0.20 × 100 = <strong>20 mmol</strong> &nbsp;|&nbsp; n(NaOH) = 0.20 × 40 = <strong>8 mmol</strong>
        </div>
        <div class="ch10-sol-step">2. ทำปฏิกิริยา 1:1 (NaOH หมดก่อน):<br>
          • เหลือกรดอ่อน CH<sub>3</sub>COOH = 20 − 8 = <strong>12 mmol</strong><br>
          • เกิดคู่เบส CH<sub>3</sub>COO<sup>−</sup> = <strong>8 mmol</strong> ⇒ ระบบเป็น <strong>บัฟเฟอร์กรด</strong>
        </div>
        <div class="ch10-sol-step">3. แทนในสมการบัฟเฟอร์ (ใช้ได้ทั้ง 2 รูปแบบ):<br>
          • รูปบวก: pH = 4.74 + log<span class="ch10-frac"><span class="ch10-num">8</span><span class="ch10-den">12</span></span>
          = 4.74 + log<span class="ch10-frac"><span class="ch10-num">2</span><span class="ch10-den">3</span></span>
          = 4.74 + (0.30 − 0.48) = <strong>4.56</strong><br>
          • รูปลบ: pH = 4.74 − log<span class="ch10-frac"><span class="ch10-num">12</span><span class="ch10-den">8</span></span>
          = 4.74 − log<span class="ch10-frac"><span class="ch10-num">3</span><span class="ch10-den">2</span></span>
          = 4.74 − (0.48 − 0.30) = 4.74 − 0.18 = <strong>4.56</strong>
        </div>
      </div>
    </div>

    <!-- INTERACTIVE TOOL 1: pH & BUFFER CALCULATOR -->
    <div class="ch10-sim-box">
      <div class="ch10-sim-header">
        <h4>🧪 เครื่องมือจำลอง 1: คำนวณค่า pH และสเกลกรด–เบส (กรด–เบสแก่ / อ่อน / บัฟเฟอร์)</h4>
        <span class="pill green">คำนวณสมดุลแม่นยำ 100%</span>
      </div>

      <div class="ch10-controls-row">
        <label class="ch10-ctrl">
          ชนิดสารละลาย
          <select id="ch10PhType" onchange="ch10UpdatePhTool()">
            <option value="sa">กรดแก่ (เช่น HCl)</option>
            <option value="sb">เบสแก่ (เช่น NaOH)</option>
            <option value="wa" selected>กรดอ่อน (เช่น CH₃COOH, Kₐ = 1.8×10⁻⁵)</option>
            <option value="wb">เบสอ่อน (เช่น NH₃, K_b = 1.8×10⁻⁵)</option>
            <option value="bufA">บัฟเฟอร์กรด (HA + A⁻)</option>
          </select>
        </label>
        <label class="ch10-ctrl" id="ch10PhConc1Wrap">
          <span id="ch10PhConc1Label">ความเข้มข้นกรด Cₐ (M)</span>
          <input type="number" id="ch10PhConc1" value="0.10" min="0.0001" max="5" step="0.01" oninput="ch10UpdatePhTool()">
        </label>
        <label class="ch10-ctrl" id="ch10PhKWrap">
          <span id="ch10PhKLabel">ค่า pKₐ (เช่น CH₃COOH = 4.74)</span>
          <input type="number" id="ch10PhPk" value="4.74" min="1" max="12" step="0.1" oninput="ch10UpdatePhTool()">
        </label>
        <label class="ch10-ctrl" id="ch10PhConc2Wrap" style="display:none;">
          <span>ความเข้มข้นคู่เบส [A⁻] (M)</span>
          <input type="number" id="ch10PhConc2" value="0.10" min="0.001" max="5" step="0.01" oninput="ch10UpdatePhTool()">
        </label>
      </div>

      <div class="ch10-ph-bar-wrap">
        <div class="ch10-ph-bar">
          <div class="ch10-ph-marker" id="ch10PhMarker" style="left: 20.5%;"></div>
        </div>
        <div class="ch10-ph-ticks">
          <span>0 (กรดจัด)</span><span>3</span><span>7 (กลาง)</span><span>11</span><span>14 (เบสจัด)</span>
        </div>
      </div>

      <div class="ch10-metrics">
        <div class="ch10-metric-card">
          <div class="ch10-metric-label">ค่า pH</div>
          <div class="ch10-metric-val" id="ch10OutPh">2.87</div>
        </div>
        <div class="ch10-metric-card">
          <div class="ch10-metric-label">ค่า pOH</div>
          <div class="ch10-metric-val" id="ch10OutPoh">11.13</div>
        </div>
        <div class="ch10-metric-card">
          <div class="ch10-metric-label">[H<sub>3</sub>O<sup>+</sup>] (M)</div>
          <div class="ch10-metric-val" id="ch10OutH">1.34 × 10⁻³</div>
        </div>
        <div class="ch10-metric-card">
          <div class="ch10-metric-label" id="ch10OutExtraLabel">ร้อยละการแตกตัว</div>
          <div class="ch10-metric-val" id="ch10OutExtra">1.34%</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== 10.7 TITRATION, 3 SVG CURVES & LIVE SIMULATOR ==================== -->
  <section class="card" id="sec-ch10-titration">
    <div class="section-title">
      <div class="section-num">10.7</div>
      <h3>การไทเทรตกรด–เบส, กราฟ SVG ครบ 3 แบบ และห้องแล็บจำลอง</h3>
    </div>

    <div class="ch10-eq-box">
      <div class="ch10-eq-row highlight">
        <span>🔑 <strong>สูตรคำนวณจุดสมมูล (Equivalence Point):</strong></span>
        <span><strong>a C<sub>a</sub> V<sub>a</sub> = b C<sub>b</sub> V<sub>b</sub></strong></span>
        <span>&nbsp;|&nbsp; หรือเทียบจำนวนโมล:</span>
        <span><span class="ch10-frac"><span class="ch10-num">n<sub>กรด</sub></span><span class="ch10-den">เลขดุลกรด</span></span> = <span class="ch10-frac"><span class="ch10-num">n<sub>เบส</sub></span><span class="ch10-den">เลขดุลเบส</span></span></span>
      </div>
      <div class="ch10-eq-row">
        <span>• <strong>จุดสมมูล vs จุดยุติ:</strong></span>
        <span><strong>จุดสมมูล (Equivalence Point)</strong> = จุดที่กรดกับเบสทำปฏิกิริยาหมดพอดีตามทฤษฎี &nbsp;|&nbsp; <strong>จุดยุติ (End Point)</strong> = จุดที่อินดิเคเตอร์เปลี่ยนสีในการทดลองจริง (ต้องเลือกอินดิเคเตอร์ที่ช่วงเปลี่ยนสี <strong>คร่อมช่วงชันของจุดสมมูล</strong>)</span>
      </div>
      <div class="ch10-eq-row">
        <span>• <strong>จุดครึ่งสมมูล (Half-Equivalence Point — A-Level):</strong></span>
        <span>เมื่อเติมไทแทรนต์ได้ <strong>½ V<sub>สมมูล</sub></strong> จะได้ <strong>pH = pK<sub>a</sub></strong> (กรดอ่อน + เบสแก่) หรือ <strong>pOH = pK<sub>b</sub></strong> (เบสอ่อน + กรดแก่)</span>
      </div>
    </div>

    <h4>กราฟ SVG การไทเทรตกรด–เบสครบทั้ง 3 แบบ</h4>
    <div class="ch10-svg-grid">
      <div class="ch10-svg-card">
        <div class="ch10-svg-title">
          <span>1. กรดแก่ + เบสแก่ (HCl + NaOH)</span>
          <span class="pill green">pH<sub>สมมูล</sub> = 7.0</span>
        </div>
        ${CH10_SVG_TIT_SASB}
        <p class="ch10-svg-caption">ช่วงชันกว้างมาก (pH ≈ 3–11) สามารถเลือกใช้อินดิเคเตอร์ได้หลายชนิด เช่น <strong>บรอมอไทมอลบลู</strong>, ฟีนอล์ฟทาลีน หรือเมทิลเรด</p>
      </div>

      <div class="ch10-svg-card">
        <div class="ch10-svg-title">
          <span>2. กรดอ่อน + เบสแก่ (CH<sub>3</sub>COOH + NaOH)</span>
          <span class="pill blue">pH<sub>สมมูล</sub> &gt; 7</span>
        </div>
        ${CH10_SVG_TIT_WASB}
        <p class="ch10-svg-caption">มีโซนบัฟเฟอร์ช่วงต้น (ที่ ½V<sub>สมมูล</sub> ได้ <strong>pH = pK<sub>a</sub></strong>) จุดสมมูลได้เกลือเบส (pH ≈ 8.7) จึงต้องใช้ <strong>ฟีนอล์ฟทาลีน</strong></p>
      </div>

      <div class="ch10-svg-card">
        <div class="ch10-svg-title">
          <span>3. เบสอ่อน + กรดแก่ (NH<sub>3</sub> + HCl)</span>
          <span class="pill purple">pH<sub>สมมูล</sub> &lt; 7</span>
        </div>
        ${CH10_SVG_TIT_WBSA}
        <p class="ch10-svg-caption">กราฟลดลงจากฝั่งเบส มีโซนบัฟเฟอร์เบส (ที่ ½V<sub>สมมูล</sub> ได้ <strong>pOH = pK<sub>b</sub></strong>) จุดสมมูลได้เกลือกรด (pH ≈ 5.3) จึงใช้ <strong>เมทิลเรด / เมทิลออเรนจ์</strong></p>
      </div>
    </div>

    <!-- INTERACTIVE TOOL 2: REAL-TIME TITRATION & INDICATOR SIMULATOR -->
    <div class="ch10-sim-box">
      <div class="ch10-sim-header">
        <h4>⚗️ ห้องแล็บจำลอง 2: การไทเทรตกรด–เบสและเลือกอินดิเคเตอร์แบบเรียลไทม์</h4>
        <span class="pill blue">วิเคราะห์สมดุลประจุจริงทุกจุด</span>
      </div>

      <div class="ch10-controls-row">
        <label class="ch10-ctrl">
          เลือกระบบการไทเทรต (สารในขวด 25.0 mL, 0.10 M)
          <select id="ch10TitSystem" onchange="ch10UpdateTitrationSim()">
            <option value="sasb">1. กรดแก่ (HCl) + ไทแทรนต์เบสแก่ (NaOH)</option>
            <option value="wasb" selected>2. กรดอ่อน (CH₃COOH) + ไทแทรนต์เบสแก่ (NaOH)</option>
            <option value="wbsa">3. เบสอ่อน (NH₃) + ไทแทรนต์กรดแก่ (HCl)</option>
          </select>
        </label>
        <label class="ch10-ctrl">
          เลือกอินดิเคเตอร์ในขวดรูปชมพู่
          <select id="ch10TitInd" onchange="ch10UpdateTitrationSim()">
            <option value="phen" selected>ฟีนอล์ฟทาลีน (ช่วงเปลี่ยนสี 8.3–10.0)</option>
            <option value="btb">บรอมอไทมอลบลู (ช่วงเปลี่ยนสี 6.0–7.6)</option>
            <option value="mred">เมทิลเรด (ช่วงเปลี่ยนสี 4.4–6.2)</option>
            <option value="morg">เมทิลออเรนจ์ (ช่วงเปลี่ยนสี 3.1–4.4)</option>
          </select>
        </label>
        <label class="ch10-ctrl">
          <span>ปริมาตรไทแทรนต์ที่หยดลงไป: <strong id="ch10TitVolDisp" style="color:#0f5e4b;">0.0 mL</strong></span>
          <input type="range" id="ch10TitVol" min="0" max="50" step="0.5" value="0" oninput="ch10UpdateTitrationSim()">
        </label>
      </div>

      <div class="ch10-quick-btns">
        <button type="button" class="ch10-qbtn" onclick="ch10SetTitVol(0)">เริ่มต้น (0.0 mL)</button>
        <button type="button" class="ch10-qbtn" onclick="ch10SetTitVol(12.5)">จุดครึ่งสมมูล (12.5 mL)</button>
        <button type="button" class="ch10-qbtn" onclick="ch10SetTitVol(24.5)">ก่อนสมมูลเล็กน้อย (24.5 mL)</button>
        <button type="button" class="ch10-qbtn" onclick="ch10SetTitVol(25)">🎯 จุดสมมูล (25.0 mL)</button>
        <button type="button" class="ch10-qbtn" onclick="ch10SetTitVol(25.5)">หลังสมมูลเล็กน้อย (25.5 mL)</button>
        <button type="button" class="ch10-qbtn" onclick="ch10SetTitVol(40)">เกินสมมูล (40.0 mL)</button>
      </div>

      <div class="ch10-tit-layout">
        <!-- Flask & Burette Live SVG -->
        <div class="ch10-flask-panel">
          <div style="font-size:0.83rem; font-weight:700; color:#0f172a; text-align:center;" id="ch10FlaskTitle">ขวดรูปชมพู่ (CH₃COOH)</div>
          <svg id="ch10FlaskSvg" viewBox="0 0 180 235" aria-label="แบบจำลองบิวเรตต์และขวดรูปชมพู่"></svg>
          <div style="font-size:0.8rem; font-weight:700; color:#334155; text-align:center;" id="ch10ColorLabel">สีสารละลาย: ไม่มีสี</div>
        </div>

        <!-- Live Dynamic SVG Titration Curve -->
        <div class="ch10-chart-panel">
          <svg id="ch10TitChartSvg" viewBox="0 0 480 265" aria-label="กราฟการไทเทรตแบบเรียลไทม์"></svg>
        </div>
      </div>

      <div class="ch10-metrics">
        <div class="ch10-metric-card">
          <div class="ch10-metric-label">ค่า pH ปัจจุบัน</div>
          <div class="ch10-metric-val" id="ch10TitPh">2.87</div>
        </div>
        <div class="ch10-metric-card">
          <div class="ch10-metric-label">ค่า pOH</div>
          <div class="ch10-metric-val" id="ch10TitPoh">11.13</div>
        </div>
        <div class="ch10-metric-card">
          <div class="ch10-metric-label">pH ณ จุดสมมูล (25.0 mL)</div>
          <div class="ch10-metric-val" id="ch10TitEqPh">8.72</div>
        </div>
        <div class="ch10-metric-card">
          <div class="ch10-metric-label">สถานะสารละลายในขวด</div>
          <div class="ch10-metric-val" style="font-size:0.9rem;" id="ch10TitStage">เริ่มต้น (กรดอ่อนล้วน)</div>
        </div>
      </div>

      <div class="ch10-status-banner" id="ch10TitAdvice"></div>
    </div>

    <div class="ch10-work-box">
      <div class="ch10-work-header">
        <div class="ch10-work-title">🧮 ตัวอย่าง A-Level 10.5: การไทเทรตน้ำส้มสายชู จุดครึ่งสมมูล และเลือกอินดิเคเตอร์</div>
        <button type="button" class="ch10-toggle-btn" onclick="ch10ToggleSolution(this, 'ch10SolTit')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">นำน้ำส้มสายชู (CH<sub>3</sub>COOH, pK<sub>a</sub> = 4.74) ปริมาตร 20.0 mL มาไทเทรตด้วยสารละลายมาตรฐาน NaOH เข้มข้น 0.25 M พบว่าถึงจุดสมมูลเมื่อใช้ NaOH ปริมาตร 32.0 mL จงหา <strong>ความเข้มข้นของกรดแอซีติก</strong>, <strong>ค่า pH ที่เติม NaOH ไป 16.0 mL</strong> และ <strong>อินดิเคเตอร์ที่เหมาะสม</strong></p>
      <div class="ch10-solution-body" id="ch10SolTit">
        <div class="ch10-sol-step">1. หาความเข้มข้นกรดที่จุดสมมูล (aC<sub>a</sub>V<sub>a</sub> = bC<sub>b</sub>V<sub>b</sub>):<br>
          1 × C<sub>a</sub> × 20.0 = 1 × 0.25 × 32.0 &nbsp;⇒&nbsp; C<sub>a</sub> = <span class="ch10-frac"><span class="ch10-num">8.0</span><span class="ch10-den">20.0</span></span> = <strong>0.40 M</strong>
        </div>
        <div class="ch10-sol-step">2. หา pH ที่เติม NaOH ไป 16.0 mL: ปริมาตรนี้คือ <strong>จุดครึ่งสมมูล</strong> (½ × 32.0 mL) ซึ่ง n(CH<sub>3</sub>COO<sup>−</sup>) = n(CH<sub>3</sub>COOH)<br>
          ดังนั้น <strong>pH = pK<sub>a</sub> = 4.74</strong>
        </div>
        <div class="ch10-sol-step">3. เลือกอินดิเคเตอร์: การไทเทรตกรดอ่อนด้วยเบสแก่จะได้เกลือเบส (CH<sub>3</sub>COONa) ทำให้จุดสมมูลมี <strong>pH &gt; 7</strong> ⇒ ควรเลือกใช้ <strong>ฟีนอล์ฟทาลีน (ช่วงเปลี่ยนสี 8.3–10.0)</strong></div>
      </div>
    </div>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== HELPERS & EXACT CHEMISTRY ENGINE ====================
function ch10ToggleSolution(btn, bodyId) {
  const body = document.getElementById(bodyId);
  if (!body) return;
  const isOpen = body.classList.toggle('open');
  btn.textContent = isOpen ? '🙈 ซ่อนวิธีทำ' : '👁️ แสดงวิธีทำ';
}

function ch10FormatSci(val) {
  if (!isFinite(val) || val <= 0) return '0';
  const exp = Math.floor(Math.log10(val));
  const mant = val / Math.pow(10, exp);
  const supMap = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  const supStr = String(exp).split('').map(ch => supMap[ch] || ch).join('');
  return `${mant.toFixed(2)} × 10${supStr}`;
}

// Exact charge-balance solver for titration curves (returns exact pH in [0, 14])
function ch10ExactTitrationPh(system, volAdded) {
  const Kw = 1e-14;
  const Va = 25.0; // mL analyte
  const Ca0 = 0.10; // M analyte
  const Ct0 = 0.10; // M titrant
  const Vt = Va + volAdded;
  const cAnalyte = (Ca0 * Va) / Vt;
  const cTitrant = (Ct0 * volAdded) / Vt;
  const KaAc = 1.8e-5; // CH3COOH
  const KbNh = 1.8e-5; // NH3
  const KaNh4 = Kw / KbNh;

  function f(h) {
    if (system === 'sasb') {
      // HCl (cAnalyte) + NaOH (cTitrant): [H+] + [Na+] = [OH-] + [Cl-]
      return h + cTitrant - (Kw / h) - cAnalyte;
    } else if (system === 'wasb') {
      // CH3COOH (cAnalyte) + NaOH (cTitrant): [H+] + [Na+] = [OH-] + [A-]
      return h + cTitrant - (Kw / h) - (cAnalyte * KaAc) / (h + KaAc);
    } else {
      // NH3 (cAnalyte) + HCl (cTitrant): [H+] + [NH4+] = [OH-] + [Cl-]
      return h + (cAnalyte * h) / (h + KaNh4) - (Kw / h) - cTitrant;
    }
  }

  // Bisection on pH from 0 (h=1) to 14 (h=1e-14); f(h) decreases as pH increases
  let lo = 0.0;
  let hi = 14.0;
  for (let i = 0; i < 55; i++) {
    const mid = 0.5 * (lo + hi);
    const h = Math.pow(10, -mid);
    if (f(h) > 0) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return 0.5 * (lo + hi);
}

// ==================== TOOL 1: pH & BUFFER CALCULATOR ====================
function ch10UpdatePhTool() {
  const typeEl = document.getElementById('ch10PhType');
  if (!typeEl) return;

  const type = typeEl.value;
  const c1Input = document.getElementById('ch10PhConc1');
  const c2Input = document.getElementById('ch10PhConc2');
  const pkInput = document.getElementById('ch10PhPk');
  const c1Label = document.getElementById('ch10PhConc1Label');
  const kWrap = document.getElementById('ch10PhKWrap');
  const kLabel = document.getElementById('ch10PhKLabel');
  const c2Wrap = document.getElementById('ch10PhConc2Wrap');
  const extraLabel = document.getElementById('ch10OutExtraLabel');

  const C1 = Math.max(1e-7, parseFloat(c1Input.value) || 0.1);
  const C2 = Math.max(1e-7, parseFloat(c2Input.value) || 0.1);
  const pK = Math.min(13, Math.max(0.5, parseFloat(pkInput.value) || 4.74));
  const K = Math.pow(10, -pK);
  const Kw = 1e-14;

  // Toggle visibility & labels
  if (type === 'sa') {
    c1Label.textContent = 'ความเข้มข้นกรดแก่ Cₐ (M)';
    kWrap.style.display = 'none';
    c2Wrap.style.display = 'none';
    extraLabel.textContent = 'การแตกตัว';
  } else if (type === 'sb') {
    c1Label.textContent = 'ความเข้มข้นเบสแก่ C_b (M)';
    kWrap.style.display = 'none';
    c2Wrap.style.display = 'none';
    extraLabel.textContent = 'การแตกตัว';
  } else if (type === 'wa') {
    c1Label.textContent = 'ความเข้มข้นกรดอ่อน Cₐ (M)';
    kWrap.style.display = 'flex';
    kLabel.textContent = 'ค่า pKₐ (CH₃COOH = 4.74)';
    c2Wrap.style.display = 'none';
    extraLabel.textContent = 'ร้อยละการแตกตัว';
  } else if (type === 'wb') {
    c1Label.textContent = 'ความเข้มข้นเบสอ่อน C_b (M)';
    kWrap.style.display = 'flex';
    kLabel.textContent = 'ค่า pK_b (NH₃ = 4.74)';
    c2Wrap.style.display = 'none';
    extraLabel.textContent = 'ร้อยละการแตกตัว';
  } else {
    c1Label.textContent = 'ความเข้มข้นกรดอ่อน [HA] (M)';
    kWrap.style.display = 'flex';
    kLabel.textContent = 'ค่า pKₐ ของกรดอ่อน';
    c2Wrap.style.display = 'flex';
    extraLabel.textContent = 'อัตราส่วน [A⁻] / [HA]';
  }

  let H = 1e-7;
  let extraText = '100%';

  if (type === 'sa') {
    H = 0.5 * (C1 + Math.sqrt(C1 * C1 + 4 * Kw));
    extraText = '100% (กรดแก่)';
  } else if (type === 'sb') {
    const OH = 0.5 * (C1 + Math.sqrt(C1 * C1 + 4 * Kw));
    H = Kw / OH;
    extraText = '100% (เบสแก่)';
  } else if (type === 'wa') {
    // Exact quadratic + water floor
    const x = 0.5 * (-K + Math.sqrt(K * K + 4 * K * C1));
    H = Math.max(x, 1e-7);
    const pct = (x / C1) * 100;
    extraText = `${pct.toFixed(2)}%`;
  } else if (type === 'wb') {
    const x = 0.5 * (-K + Math.sqrt(K * K + 4 * K * C1));
    const OH = Math.max(x, 1e-7);
    H = Kw / OH;
    const pct = (x / C1) * 100;
    extraText = `${pct.toFixed(2)}%`;
  } else {
    // Buffer exact charge balance: H + C2 = Kw/H + (C1+C2)*K/(H+K)
    let lo = 0, hi = 14;
    for (let i = 0; i < 50; i++) {
      const mid = 0.5 * (lo + hi);
      const h = Math.pow(10, -mid);
      const fval = h + C2 - Kw / h - ((C1 + C2) * K) / (h + K);
      if (fval > 0) lo = mid; else hi = mid;
    }
    const phBuf = 0.5 * (lo + hi);
    H = Math.pow(10, -phBuf);
    extraText = (C2 / C1).toFixed(2);
  }

  const pH = Math.min(14, Math.max(0, -Math.log10(H)));
  const pOH = 14 - pH;

  document.getElementById('ch10OutPh').textContent = pH.toFixed(2);
  document.getElementById('ch10OutPoh').textContent = pOH.toFixed(2);
  document.getElementById('ch10OutH').textContent = ch10FormatSci(H);
  document.getElementById('ch10OutExtra').textContent = extraText;

  const pctPos = (pH / 14) * 100;
  document.getElementById('ch10PhMarker').style.left = `${pctPos.toFixed(1)}%`;
}

// ==================== TOOL 2: REAL-TIME TITRATION & INDICATOR SIMULATOR ====================
const CH10_INDICATORS = {
  phen: {
    name: 'ฟีนอล์ฟทาลีน',
    low: 8.3, high: 10.0,
    bandFill: '#fce7f3', bandText: '#be185d',
    getColor(pH) {
      if (pH < 8.3) return { fill: '#e0f2fe', opacity: 0.48, label: 'ไม่มีสี (ใส)' };
      if (pH <= 10.0) return { fill: '#f9a8d4', opacity: 0.78, label: 'ชมพูอ่อน (ช่วงเปลี่ยนสี!)' };
      return { fill: '#ec4899', opacity: 0.85, label: 'ชมพูเข้ม (ฝั่งเบส)' };
    }
  },
  btb: {
    name: 'บรอมอไทมอลบลู',
    low: 6.0, high: 7.6,
    bandFill: '#dcfce7', bandText: '#15803d',
    getColor(pH) {
      if (pH < 6.0) return { fill: '#facc15', opacity: 0.78, label: 'เหลือง (ฝั่งกรด)' };
      if (pH <= 7.6) return { fill: '#22c55e', opacity: 0.78, label: 'เขียว (ช่วงเปลี่ยนสี!)' };
      return { fill: '#2563eb', opacity: 0.80, label: 'น้ำเงิน (ฝั่งเบส)' };
    }
  },
  mred: {
    name: 'เมทิลเรด',
    low: 4.4, high: 6.2,
    bandFill: '#ffedd5', bandText: '#c2410c',
    getColor(pH) {
      if (pH < 4.4) return { fill: '#ef4444', opacity: 0.80, label: 'แดง (ฝั่งกรด)' };
      if (pH <= 6.2) return { fill: '#fb923c', opacity: 0.82, label: 'ส้ม (ช่วงเปลี่ยนสี!)' };
      return { fill: '#facc15', opacity: 0.78, label: 'เหลือง (ฝั่งเบส)' };
    }
  },
  morg: {
    name: 'เมทิลออเรนจ์',
    low: 3.1, high: 4.4,
    bandFill: '#fee2e2', bandText: '#b91c1c',
    getColor(pH) {
      if (pH < 3.1) return { fill: '#dc2626', opacity: 0.82, label: 'แดง (ฝั่งกรด)' };
      if (pH <= 4.4) return { fill: '#f97316', opacity: 0.82, label: 'ส้ม (ช่วงเปลี่ยนสี!)' };
      return { fill: '#fde047', opacity: 0.80, label: 'เหลือง (ฝั่งเบส)' };
    }
  }
};

const CH10_SYSTEMS = {
  sasb: {
    analyte: 'HCl 0.10 M',
    titrant: 'NaOH 0.10 M',
    color: '#188C6F',
    goodInds: ['btb', 'phen', 'mred'],
    bestText: 'บรอมอไทมอลบลู (6.0–7.6) หรือ ฟีนอล์ฟทาลีน / เมทิลเรด (ช่วงชันกว้าง pH ≈ 3–11)',
    saltNote: 'เกลือกลาง NaCl'
  },
  wasb: {
    analyte: 'CH₃COOH 0.10 M',
    titrant: 'NaOH 0.10 M',
    color: '#2563eb',
    goodInds: ['phen'],
    bestText: 'ฟีนอล์ฟทาลีน (8.3–10.0) เพราะจุดสมมูลอยู่ในฝั่งเบส (pH = 8.72)',
    saltNote: 'เกลือเบส CH₃COONa'
  },
  wbsa: {
    analyte: 'NH₃ 0.10 M',
    titrant: 'HCl 0.10 M',
    color: '#7c3aed',
    goodInds: ['mred', 'morg'],
    bestText: 'เมทิลเรด (4.4–6.2) หรือ เมทิลออเรนจ์ (3.1–4.4) เพราะจุดสมมูลอยู่ในฝั่งกรด (pH = 5.28)',
    saltNote: 'เกลือกรด NH₄Cl'
  }
};

function ch10SetTitVol(v) {
  const slider = document.getElementById('ch10TitVol');
  if (!slider) return;
  slider.value = v;
  ch10UpdateTitrationSim();
}

function ch10UpdateTitrationSim() {
  const sysEl = document.getElementById('ch10TitSystem');
  const indEl = document.getElementById('ch10TitInd');
  const volEl = document.getElementById('ch10TitVol');
  if (!sysEl || !indEl || !volEl) return;

  const sysKey = sysEl.value;
  const indKey = indEl.value;
  const vol = parseFloat(volEl.value) || 0;
  const sys = CH10_SYSTEMS[sysKey];
  const ind = CH10_INDICATORS[indKey];

  const curPh = ch10ExactTitrationPh(sysKey, vol);
  const eqPh = ch10ExactTitrationPh(sysKey, 25.0);
  const halfPh = ch10ExactTitrationPh(sysKey, 12.5);
  const colInfo = ind.getColor(curPh);

  document.getElementById('ch10TitVolDisp').textContent = `${vol.toFixed(1)} mL`;
  document.getElementById('ch10TitPh').textContent = curPh.toFixed(2);
  document.getElementById('ch10TitPoh').textContent = (14 - curPh).toFixed(2);
  document.getElementById('ch10TitEqPh').textContent = eqPh.toFixed(2);
  document.getElementById('ch10FlaskTitle').textContent = `ขวดรูปชมพู่ (${sys.analyte})`;
  document.getElementById('ch10ColorLabel').textContent = `สีสารละลาย: ${colInfo.label}`;

  // Stage label
  let stage = '';
  if (vol === 0) {
    stage = sysKey === 'sasb' ? 'เริ่มต้น (กรดแก่ล้วน)' : sysKey === 'wasb' ? 'เริ่มต้น (กรดอ่อนล้วน)' : 'เริ่มต้น (เบสอ่อนล้วน)';
  } else if (Math.abs(vol - 12.5) < 0.01 && sysKey !== 'sasb') {
    stage = sysKey === 'wasb' ? 'จุดครึ่งสมมูล (pH = pKₐ)' : 'จุดครึ่งสมมูล (pOH = pK_b)';
  } else if (vol < 25) {
    stage = sysKey === 'sasb' ? 'ก่อนสมมูล (กรดแก่เหลือ)' : 'โซนบัฟเฟอร์ (ก่อนสมมูล)';
  } else if (Math.abs(vol - 25) < 0.01) {
    stage = `จุดสมมูล (${sys.saltNote})`;
  } else {
    stage = sysKey === 'wbsa' ? 'เกินสมมูล (กรดแก่เหลือ)' : 'เกินสมมูล (เบสแก่เหลือ)';
  }
  document.getElementById('ch10TitStage').textContent = stage;

  // Suitability banner
  const banner = document.getElementById('ch10TitAdvice');
  const isSuitable = sys.goodInds.includes(indKey);
  banner.className = isSuitable ? 'ch10-status-banner' : 'ch10-status-banner bad';
  if (isSuitable) {
    banner.innerHTML = `✅ <strong>อินดิเคเตอร์เหมาะสม!</strong> แถบช่วงเปลี่ยนสีของ <strong>${ind.name} (${ind.low}–${ind.high})</strong> ตัดผ่านช่วงชันรอบจุดสมมูล (pH = ${eqPh.toFixed(2)}) ได้อย่างแม่นยำ ทำให้จุดยุติใกล้เคียงจุดสมมูลมากที่สุด`;
  } else {
    banner.innerHTML = `❌ <strong>อินดิเคเตอร์ไม่เหมาะสมกับคู่นี้:</strong> แถบช่วงเปลี่ยนสีของ <strong>${ind.name} (${ind.low}–${ind.high})</strong> ไม่อยู่ในช่วงชันของจุดสมมูล (pH = ${eqPh.toFixed(2)}) จะทำให้สีเปลี่ยนผิดจังหวะ (คลาดเคลื่อนสูง) — <strong>แนะนำให้เลือก:</strong> ${sys.bestText}`;
  }

  // Render Burette & Erlenmeyer Flask SVG
  const buretteFillTop = 18 + (vol / 50) * 56; // empties as vol increases
  const liquidTopY = 178 - (vol / 50) * 26;    // rises inside flask as vol increases
  // Flask trapezoid interior: top neck y=120..140 x=78..102; conical body y=140 (x=78..102) -> y=214 (x=36..144)
  const tFrac = (liquidTopY - 140) / (214 - 140);
  const lxLeft = 78 - tFrac * (78 - 38);
  const lxRight = 102 + tFrac * (142 - 102);

  const dropVisible = vol > 0 && vol < 50 ? 1 : 0;
  document.getElementById('ch10FlaskSvg').innerHTML = `
    <rect x="0" y="0" width="180" height="235" rx="8" fill="#f8fafc"/>
    <!-- Burette glass -->
    <rect x="82" y="12" width="16" height="72" rx="2" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>
    <rect x="83.5" y="${buretteFillTop.toFixed(1)}" width="13" height="${Math.max(2, 83 - buretteFillTop).toFixed(1)}" fill="#bae6fd"/>
    <line x1="86" y1="24" x2="94" y2="24" stroke="#64748b" stroke-width="1"/>
    <line x1="86" y1="42" x2="94" y2="42" stroke="#64748b" stroke-width="1"/>
    <line x1="86" y1="60" x2="94" y2="60" stroke="#64748b" stroke-width="1"/>
    <!-- Stopcock & tip -->
    <path d="M 85 84 L 95 84 L 92 106 L 88 106 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
    <rect x="75" y="88" width="30" height="6" rx="2" fill="#0f766e"/>
    <text x="104" y="50" font-size="9.5" font-weight="700" fill="#475569">${sys.titrant}</text>
    <!-- Drop -->
    <path d="M 90 112 C 93 117 93 121 90 121 C 87 121 87 117 90 112 Z" fill="#38bdf8" opacity="${dropVisible}"/>

    <!-- Liquid inside Erlenmeyer flask -->
    <polygon points="${lxLeft.toFixed(1)},${liquidTopY.toFixed(1)} ${lxRight.toFixed(1)},${liquidTopY.toFixed(1)} 142,213 38,213"
             fill="${colInfo.fill}" opacity="${colInfo.opacity}"/>
    <line x1="${lxLeft.toFixed(1)}" y1="${liquidTopY.toFixed(1)}" x2="${lxRight.toFixed(1)}" y2="${liquidTopY.toFixed(1)}"
          stroke="#475569" stroke-width="1.1" opacity="0.45"/>

    <!-- Erlenmeyer Flask outline -->
    <path d="M 74 122 L 106 122 M 78 122 L 78 140 L 36 210 C 34 214 37 217 42 217 L 138 217 C 143 217 146 214 144 210 L 102 140 L 102 122"
          fill="none" stroke="#334155" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>

    <!-- pH badge on flask -->
    <rect x="57" y="182" width="66" height="22" rx="6" fill="#ffffff" opacity="0.9" stroke="#cbd5e1" stroke-width="1"/>
    <text x="90" y="197" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">pH ${curPh.toFixed(2)}</text>
  `;

  // Render Live SVG Titration Curve
  const padL = 50, padR = 22, padT = 20, padB = 42;
  const W = 480, H = 265;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const xMap = v => padL + (v / 50) * plotW;
  const yMap = p => padT + ((14 - p) / 14) * plotH;

  // Generate high-res path points (extra dense near 25 mL)
  const vols = [];
  for (let v = 0; v <= 50; v += 1) {
    vols.push(v);
    if (v === 23 || v === 24 || v === 25 || v === 26) {
      vols.push(v + 0.25, v + 0.5, v + 0.75);
    }
  }
  const uniqueVols = Array.from(new Set(vols)).filter(v => v >= 0 && v <= 50).sort((a, b) => a - b);
  const pathD = uniqueVols.map((v, idx) => {
    const p = ch10ExactTitrationPh(sysKey, v);
    return `${idx === 0 ? 'M' : 'L'} ${xMap(v).toFixed(1)} ${yMap(p).toFixed(1)}`;
  }).join(' ');

  const bandY1 = yMap(ind.high);
  const bandY2 = yMap(ind.low);
  const eqX = xMap(25);
  const eqY = yMap(eqPh);
  const curX = xMap(vol);
  const curY = yMap(curPh);

  const halfMarkerSvg = sysKey !== 'sasb' ? `
    <circle cx="${xMap(12.5).toFixed(1)}" cy="${yMap(halfPh).toFixed(1)}" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.3"/>
    <text x="${xMap(12.5).toFixed(1)}" y="${(yMap(halfPh) - 9).toFixed(1)}" font-size="9.5" font-weight="700" fill="#b45309" text-anchor="middle">${sysKey === 'wasb' ? '½สมมูล (pH=4.74)' : '½สมมูล (pH=9.26)'}</text>
  ` : '';

  document.getElementById('ch10TitChartSvg').innerHTML = `
    <defs>
      <marker id="ch10SimAxis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
      </marker>
    </defs>
    <rect x="0" y="0" width="${W}" height="${H}" rx="8" fill="#f8fafc"/>

    <!-- Indicator transition band -->
    <rect x="${padL}" y="${bandY1.toFixed(1)}" width="${plotW}" height="${(bandY2 - bandY1).toFixed(1)}" fill="${ind.bandFill}" opacity="0.85"/>
    <text x="${W - padR - 4}" y="${(bandY1 + (bandY2 - bandY1) / 2 + 3.5).toFixed(1)}" font-size="9.5" font-weight="700" fill="${ind.bandText}" text-anchor="end">ช่วง ${ind.name} (${ind.low}–${ind.high})</text>

    <!-- Grid lines pH 7 & V=25 -->
    <line x1="${padL}" y1="${yMap(7).toFixed(1)}" x2="${W - padR}" y2="${yMap(7).toFixed(1)}" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4 4"/>
    <line x1="${eqX.toFixed(1)}" y1="${padT}" x2="${eqX.toFixed(1)}" y2="${H - padB}" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5 4"/>

    <!-- Axes -->
    <line x1="${padL}" y1="${H - padB}" x2="${padL}" y2="${padT - 8}" stroke="#334155" stroke-width="2" marker-end="url(#ch10SimAxis)"/>
    <line x1="${padL}" y1="${H - padB}" x2="${W - padR + 8}" y2="${H - padB}" stroke="#334155" stroke-width="2" marker-end="url(#ch10SimAxis)"/>

    <!-- Y-axis ticks -->
    ${[0, 2, 4, 6, 7, 8, 10, 12, 14].map(p => `
      <line x1="${padL - 4}" y1="${yMap(p).toFixed(1)}" x2="${padL}" y2="${yMap(p).toFixed(1)}" stroke="#475569" stroke-width="1.2"/>
      <text x="${padL - 7}" y="${(yMap(p) + 3.5).toFixed(1)}" font-size="9.5" font-weight="${p === 7 ? '700' : '600'}" fill="${p === 7 ? '#0f766e' : '#475569'}" text-anchor="end">${p}</text>
    `).join('')}

    <!-- X-axis ticks -->
    ${[0, 12.5, 25, 37.5, 50].map(v => `
      <line x1="${xMap(v).toFixed(1)}" y1="${H - padB}" x2="${xMap(v).toFixed(1)}" y2="${H - padB + 4}" stroke="#475569" stroke-width="1.2"/>
      <text x="${xMap(v).toFixed(1)}" y="${H - padB + 16}" font-size="9.5" font-weight="${v === 25 ? '700' : '600'}" fill="${v === 25 ? '#0f766e' : '#475569'}" text-anchor="middle">${v}</text>
    `).join('')}

    <!-- Axis Titles -->
    <text x="15" y="${(padT + plotH / 2).toFixed(1)}" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 15 ${(padT + plotH / 2).toFixed(1)})" text-anchor="middle">ค่า pH</text>
    <text x="${(padL + plotW / 2).toFixed(1)}" y="${H - 7}" font-size="11" font-weight="700" fill="#334155" text-anchor="middle">ปริมาตรไทแทรนต์ ${sys.titrant} ที่เติม (mL)</text>

    <!-- Exact titration curve -->
    <path d="${pathD}" fill="none" stroke="${sys.color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Half-equivalence marker -->
    ${halfMarkerSvg}

    <!-- Equivalence marker -->
    <circle cx="${eqX.toFixed(1)}" cy="${eqY.toFixed(1)}" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.4"/>
    <text x="${(eqX + 7).toFixed(1)}" y="${(eqY - 6).toFixed(1)}" font-size="9.5" font-weight="700" fill="#dc2626">สมมูล (${eqPh.toFixed(2)})</text>

    <!-- Active current point crosshair + dot -->
    <line x1="${curX.toFixed(1)}" y1="${curY.toFixed(1)}" x2="${curX.toFixed(1)}" y2="${H - padB}" stroke="#0f172a" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.5"/>
    <line x1="${padL}" y1="${curY.toFixed(1)}" x2="${curX.toFixed(1)}" y2="${curY.toFixed(1)}" stroke="#0f172a" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.5"/>
    <circle cx="${curX.toFixed(1)}" cy="${curY.toFixed(1)}" r="6.5" fill="#0f172a" stroke="#ffffff" stroke-width="2"/>
  `;
}

// ==================== REGISTER CHAPTER 10 ====================
registerChapter({
  id: 'ch10',
  subNavHtml: CH10_SUBNAV_HTML,
  contentHtml: CH10_HTML,
  init() {
    injectChapter10Styles();
    ch10UpdatePhTool();
    ch10UpdateTitrationSim();
  }
});
