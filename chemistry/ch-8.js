// ==================== CHAPTER 8: CHEMICAL REACTION RATES (A-LEVEL EDITION — CONCISE & FORMULA-FOCUSED) ====================
const CH8_EXTRA_CSS = `
  /* Typography & Chemical Formula Polish */
  #view-ch8 p, #view-ch8 li {
    line-height: 1.72;
  }
  #view-ch8 em {
    font-style: normal;
  }
  #view-ch8 sup, #view-ch8 sub {
    line-height: 0;
    font-size: 0.74em;
  }
  #view-ch8 h4 {
    margin: 22px 0 10px;
    padding-bottom: 5px;
    border-bottom: 1.5px solid #e2e8f0;
    color: #0f5e4b;
    font-size: 1.02rem;
  }
  #view-ch8 h4:first-of-type {
    margin-top: 8px;
  }

  /* Pure HTML/CSS Inline Fraction (Clean Sans-Serif) */
  .ch8-frac {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: middle;
    margin: 2px 5px;
    line-height: 1.32;
    font-size: 0.94em;
    font-weight: 600;
  }
  .ch8-frac .ch8-num {
    padding: 0 7px 3px;
    border-bottom: 1.5px solid currentColor;
    text-align: center;
  }
  .ch8-frac .ch8-den {
    padding: 3px 7px 0;
    text-align: center;
  }

  /* Formula Box: Clean Font, No Italics, Generous Spacing */
  .ch8-eq-box {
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
  .ch8-eq-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    line-height: 1.9;
    padding-bottom: 14px;
    border-bottom: 1px dashed #dde5ed;
  }
  .ch8-eq-row:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }
  .ch8-eq-row.highlight {
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    border-radius: 8px;
    padding: 12px 14px;
  }

  /* Formula Cards */
  .ch8-formula-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(235px, 1fr));
    gap: 14px;
    margin: 12px 0 16px;
  }
  .ch8-fcard {
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-top: 4px solid #188C6F;
    border-radius: 10px;
    padding: 14px 16px;
  }
  .ch8-fcard.blue   { border-top-color: #2563eb; }
  .ch8-fcard.amber  { border-top-color: #d97706; }
  .ch8-fcard.purple { border-top-color: #7c3aed; }
  .ch8-fcard.rose   { border-top-color: #e11d48; }
  .ch8-fcard h5 {
    margin: 0 0 8px;
    font-size: 0.95rem;
    color: #0f172a;
  }
  .ch8-fcard .ch8-fmain {
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, -apple-system, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 0.96rem;
    font-weight: 700;
    color: #0f5e4b;
    margin: 10px 0 12px;
    line-height: 1.9;
  }
  .ch8-fcard p, .ch8-fcard li {
    margin: 4px 0 0;
    font-size: 0.86rem;
    color: #334155;
  }
  .ch8-fcard ul {
    margin: 6px 0 0;
    padding-left: 18px;
  }

  /* SVG Diagram Grid & Cards */
  .ch8-svg-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 14px;
    margin: 14px 0 18px;
  }
  .ch8-svg-card {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 12px;
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ch8-svg-card.full {
    grid-column: 1 / -1;
  }
  .ch8-svg-title {
    font-size: 0.93rem;
    font-weight: 700;
    color: #0f172a;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .ch8-svg-card svg {
    width: 100%;
    height: auto;
    display: block;
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, sans-serif;
  }
  .ch8-svg-caption {
    font-size: 0.83rem;
    color: #475569;
    line-height: 1.65;
    margin: 0;
  }

  /* Compact Experiment Data Table inside Worked Example */
  .ch8-mini-table {
    width: 100%;
    max-width: 560px;
    border-collapse: collapse;
    margin: 10px 0 6px;
    font-size: 0.86rem;
    font-variant-numeric: tabular-nums;
  }
  .ch8-mini-table th, .ch8-mini-table td {
    border: 1px solid #cbd5e1;
    padding: 6px 10px;
    text-align: center;
  }
  .ch8-mini-table th {
    background: #f1f5f9;
    color: #0f172a;
    font-weight: 700;
  }

  /* Collapsible Worked Example */
  .ch8-work-box {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 10px;
    padding: 14px 18px;
    margin: 14px 0;
  }
  .ch8-work-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ch8-work-title {
    font-size: 0.94rem;
    font-weight: 700;
    color: #0f5e4b;
  }
  .ch8-toggle-btn {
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
  .ch8-toggle-btn:hover {
    background: #188C6F;
    color: #ffffff;
  }
  .ch8-solution-body {
    display: none;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1.5px dashed #cbd5e1;
    font-size: 0.91rem;
    color: #1e293b;
  }
  .ch8-solution-body.open {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ch8-sol-step {
    line-height: 1.9;
  }
`;

function injectChapter8Styles() {
  if (document.getElementById('ch8-extra-styles')) return;
  const style = document.createElement('style');
  style.id = 'ch8-extra-styles';
  style.textContent = CH8_EXTRA_CSS;
  document.head.appendChild(style);
}

const CH8_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch8">
  <a href="#sec-ch8-rate" onclick="closeSidebarMobile()">8.1 อัตราการเกิดปฏิกิริยาและกฎอัตรา</a>
  <a href="#sec-ch8-energy" onclick="closeSidebarMobile()">8.2 ทฤษฎีการชนและกราฟพลังงาน (E<sub>a</sub>)</a>
  <a href="#sec-ch8-factors" onclick="closeSidebarMobile()">8.3 ปัจจัยที่มีผลต่ออัตราการเกิดปฏิกิริยา</a>
</nav>
`;

// ==================== SVG ENERGY DIAGRAMS ====================
const CH8_SVG_EXO = `
<svg viewBox="0 0 420 250" role="img" aria-label="กราฟพลังงานปฏิกิริยาคายความร้อน">
  <defs>
    <marker id="ch8ArrRed" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="ch8ArrBlue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="ch8ArrGreen" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
    <marker id="ch8ArrAxis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="420" height="250" rx="8" fill="#f8fafc"/>

  <!-- Axes -->
  <line x1="48" y1="215" x2="48" y2="22" stroke="#334155" stroke-width="2" marker-end="url(#ch8ArrAxis)"/>
  <line x1="48" y1="215" x2="400" y2="215" stroke="#334155" stroke-width="2" marker-end="url(#ch8ArrAxis)"/>
  <text x="16" y="122" font-size="11.5" font-weight="700" fill="#334155" transform="rotate(-90 16 122)" text-anchor="middle">พลังงานศักย์ (E)</text>
  <text x="224" y="238" font-size="11.5" font-weight="700" fill="#334155" text-anchor="middle">การดำเนินไปของปฏิกิริยา</text>

  <!-- Reference dashed lines -->
  <line x1="125" y1="125" x2="365" y2="125" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>
  <line x1="198" y1="48" x2="310" y2="48" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>
  <line x1="280" y1="182" x2="365" y2="182" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>

  <!-- Energy curve (Reactants y=125 -> Peak y=48 -> Products y=182) -->
  <path d="M 65 125 L 128 125 C 162 125 170 48 202 48 C 234 48 248 182 288 182 L 368 182"
        fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>

  <!-- Peak dot -->
  <circle cx="202" cy="48" r="4.5" fill="#dc2626"/>
  <text x="202" y="34" font-size="11" font-weight="700" fill="#991b1b" text-anchor="middle">สารเชิงซ้อนกัมมันต์</text>

  <!-- Labels for Reactants & Products -->
  <text x="95" y="116" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">สารตั้งต้น</text>
  <text x="330" y="173" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">ผลิตภัณฑ์</text>

  <!-- Ea forward arrow -->
  <line x1="158" y1="122" x2="158" y2="52" stroke="#dc2626" stroke-width="1.8" marker-start="url(#ch8ArrRed)" marker-end="url(#ch8ArrRed)"/>
  <text x="150" y="90" font-size="11.5" font-weight="700" fill="#dc2626" text-anchor="end">E<tspan dy="3" font-size="9">a</tspan><tspan dy="-3">(หน้า)</tspan></text>

  <!-- Ea reverse arrow -->
  <line x1="262" y1="178" x2="262" y2="52" stroke="#2563eb" stroke-width="1.8" marker-start="url(#ch8ArrBlue)" marker-end="url(#ch8ArrBlue)"/>
  <text x="270" y="102" font-size="11.5" font-weight="700" fill="#2563eb" text-anchor="start">E<tspan dy="3" font-size="9">a</tspan><tspan dy="-3">(ย้อน)</tspan></text>

  <!-- Delta E arrow -->
  <line x1="354" y1="129" x2="354" y2="178" stroke="#0f766e" stroke-width="2" marker-end="url(#ch8ArrGreen)"/>
  <text x="362" y="152" font-size="11.5" font-weight="700" fill="#0f766e" text-anchor="start">ΔE &lt; 0</text>
  <text x="362" y="165" font-size="10" font-weight="600" fill="#0f766e" text-anchor="start">(คาย)</text>
</svg>
`;

const CH8_SVG_ENDO = `
<svg viewBox="0 0 420 250" role="img" aria-label="กราฟพลังงานปฏิกิริยาดูดความร้อน">
  <defs>
    <marker id="ch8ArrRed2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="ch8ArrBlue2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="ch8ArrAmber2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
    <marker id="ch8ArrAxis2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="420" height="250" rx="8" fill="#f8fafc"/>

  <!-- Axes -->
  <line x1="48" y1="215" x2="48" y2="22" stroke="#334155" stroke-width="2" marker-end="url(#ch8ArrAxis2)"/>
  <line x1="48" y1="215" x2="400" y2="215" stroke="#334155" stroke-width="2" marker-end="url(#ch8ArrAxis2)"/>
  <text x="16" y="122" font-size="11.5" font-weight="700" fill="#334155" transform="rotate(-90 16 122)" text-anchor="middle">พลังงานศักย์ (E)</text>
  <text x="224" y="238" font-size="11.5" font-weight="700" fill="#334155" text-anchor="middle">การดำเนินไปของปฏิกิริยา</text>

  <!-- Reference dashed lines -->
  <line x1="125" y1="180" x2="365" y2="180" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>
  <line x1="150" y1="48" x2="295" y2="48" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>
  <line x1="275" y1="118" x2="365" y2="118" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>

  <!-- Energy curve (Reactants y=180 -> Peak y=48 -> Products y=118) -->
  <path d="M 65 180 L 128 180 C 166 180 175 48 210 48 C 242 48 250 118 286 118 L 368 118"
        fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>

  <!-- Peak dot -->
  <circle cx="210" cy="48" r="4.5" fill="#2563eb"/>
  <text x="210" y="34" font-size="11" font-weight="700" fill="#1e40af" text-anchor="middle">สารเชิงซ้อนกัมมันต์</text>

  <!-- Labels for Reactants & Products -->
  <text x="95" y="171" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">สารตั้งต้น</text>
  <text x="328" y="109" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">ผลิตภัณฑ์</text>

  <!-- Ea forward arrow -->
  <line x1="158" y1="176" x2="158" y2="52" stroke="#dc2626" stroke-width="1.8" marker-start="url(#ch8ArrRed2)" marker-end="url(#ch8ArrRed2)"/>
  <text x="150" y="114" font-size="11.5" font-weight="700" fill="#dc2626" text-anchor="end">E<tspan dy="3" font-size="9">a</tspan><tspan dy="-3">(หน้า)</tspan></text>

  <!-- Ea reverse arrow -->
  <line x1="268" y1="114" x2="268" y2="52" stroke="#2563eb" stroke-width="1.8" marker-start="url(#ch8ArrBlue2)" marker-end="url(#ch8ArrBlue2)"/>
  <text x="276" y="86" font-size="11.5" font-weight="700" fill="#2563eb" text-anchor="start">E<tspan dy="3" font-size="9">a</tspan><tspan dy="-3">(ย้อน)</tspan></text>

  <!-- Delta E arrow (upward) -->
  <line x1="354" y1="176" x2="354" y2="122" stroke="#d97706" stroke-width="2" marker-end="url(#ch8ArrAmber2)"/>
  <text x="362" y="148" font-size="11.5" font-weight="700" fill="#b45309" text-anchor="start">ΔE &gt; 0</text>
  <text x="362" y="161" font-size="10" font-weight="600" fill="#b45309" text-anchor="start">(ดูด)</text>
</svg>
`;

const CH8_SVG_CATALYST = `
<svg viewBox="0 0 680 260" role="img" aria-label="กราฟเปรียบเทียบผลของตัวเร่งปฏิกิริยาต่อพลังงานก่อกัมมันต์">
  <defs>
    <marker id="ch8ArrCatAxis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="ch8ArrCatRed" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="ch8ArrCatGreen" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
    </marker>
    <marker id="ch8ArrCatSlate" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="680" height="260" rx="8" fill="#f8fafc"/>

  <!-- Legend box -->
  <rect x="435" y="16" width="225" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <line x1="450" y1="36" x2="482" y2="36" stroke="#dc2626" stroke-width="3"/>
  <text x="492" y="40" font-size="11.5" font-weight="700" fill="#991b1b">ไม่มีตัวเร่ง (E<tspan dy="2" font-size="9">a</tspan><tspan dy="-2"> สูง)</tspan></text>
  <line x1="450" y1="59" x2="482" y2="59" stroke="#059669" stroke-width="3" stroke-dasharray="7 4"/>
  <text x="492" y="63" font-size="11.5" font-weight="700" fill="#065f46">มีตัวเร่งปฏิกิริยา (E<tspan dy="2" font-size="9">a</tspan><tspan dy="-2">' ลดลง)</tspan></text>

  <!-- Axes -->
  <line x1="56" y1="224" x2="56" y2="20" stroke="#334155" stroke-width="2" marker-end="url(#ch8ArrCatAxis)"/>
  <line x1="56" y1="224" x2="652" y2="224" stroke="#334155" stroke-width="2" marker-end="url(#ch8ArrCatAxis)"/>
  <text x="20" y="124" font-size="12" font-weight="700" fill="#334155" transform="rotate(-90 20 124)" text-anchor="middle">พลังงานศักย์ (E)</text>
  <text x="354" y="248" font-size="12" font-weight="700" fill="#334155" text-anchor="middle">การดำเนินไปของปฏิกิริยา</text>

  <!-- Reference horizontal lines -->
  <line x1="155" y1="134" x2="585" y2="134" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>
  <line x1="210" y1="42" x2="360" y2="42" stroke="#fca5a5" stroke-width="1.2" stroke-dasharray="4 4"/>
  <line x1="295" y1="92" x2="405" y2="92" stroke="#6ee7b7" stroke-width="1.2" stroke-dasharray="4 4"/>
  <line x1="465" y1="190" x2="585" y2="190" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>

  <!-- Uncatalyzed curve (High peak y=42) -->
  <path d="M 76 134 L 165 134 C 218 134 242 42 308 42 C 374 42 405 190 468 190 L 605 190"
        fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>

  <!-- Catalyzed curve (Lower peak y=92, dashed emerald) -->
  <path d="M 165 134 C 218 134 248 92 308 92 C 368 92 405 190 468 190"
        fill="none" stroke="#059669" stroke-width="3" stroke-dasharray="8 5" stroke-linecap="round"/>

  <!-- Reactants & Products labels -->
  <text x="118" y="124" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">สารตั้งต้น</text>
  <text x="526" y="180" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">ผลิตภัณฑ์</text>

  <!-- Ea (uncatalyzed) -->
  <line x1="226" y1="130" x2="226" y2="46" stroke="#dc2626" stroke-width="2" marker-start="url(#ch8ArrCatRed)" marker-end="url(#ch8ArrCatRed)"/>
  <text x="218" y="88" font-size="12" font-weight="700" fill="#dc2626" text-anchor="end">E<tspan dy="3" font-size="9">a</tspan></text>

  <!-- Ea' (catalyzed) -->
  <line x1="308" y1="130" x2="308" y2="96" stroke="#059669" stroke-width="2" marker-start="url(#ch8ArrCatGreen)" marker-end="url(#ch8ArrCatGreen)"/>
  <text x="318" y="117" font-size="12" font-weight="700" fill="#059669" text-anchor="start">E<tspan dy="3" font-size="9">a</tspan><tspan dy="-3">' (ต่ำลง)</tspan></text>

  <!-- Delta E unchanged -->
  <line x1="572" y1="138" x2="572" y2="186" stroke="#475569" stroke-width="2" marker-start="url(#ch8ArrCatSlate)" marker-end="url(#ch8ArrCatSlate)"/>
  <text x="582" y="160" font-size="12" font-weight="700" fill="#0f172a" text-anchor="start">ΔE เท่าเดิม</text>
  <text x="582" y="175" font-size="10.5" font-weight="600" fill="#475569" text-anchor="start">(ไม่เปลี่ยน)</text>
</svg>
`;

const CH8_SVG_MAXWELL = `
<svg viewBox="0 0 680 220" role="img" aria-label="กราฟการกระจายพลังงานจลน์ของแมกซ์เวลล์-โบลตซ์มันน์เมื่อเพิ่มอุณหภูมิ">
  <defs>
    <marker id="ch8ArrMbAxis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="680" height="220" rx="8" fill="#f8fafc"/>

  <!-- Shaded area >= Ea for T2 (orange light) -->
  <path d="M 430 128 C 470 150 520 176 615 184 L 430 184 Z" fill="#fed7aa" opacity="0.75"/>
  <!-- Shaded area >= Ea for T1 (blue) -->
  <path d="M 430 164 C 465 174 510 182 615 184 L 430 184 Z" fill="#93c5fd" opacity="0.8"/>

  <!-- Axes -->
  <line x1="56" y1="184" x2="56" y2="20" stroke="#334155" stroke-width="2" marker-end="url(#ch8ArrMbAxis)"/>
  <line x1="56" y1="184" x2="645" y2="184" stroke="#334155" stroke-width="2" marker-end="url(#ch8ArrMbAxis)"/>
  <text x="20" y="106" font-size="11.5" font-weight="700" fill="#334155" transform="rotate(-90 20 106)" text-anchor="middle">จำนวนอนุภาค</text>
  <text x="350" y="208" font-size="11.5" font-weight="700" fill="#334155" text-anchor="middle">พลังงานจลน์ของอนุภาค (E<tspan dy="2" font-size="9">k</tspan><tspan dy="-2">)</tspan></text>

  <!-- Curve T1 (Lower temperature: taller, narrower, peak left) -->
  <path d="M 56 184 C 95 182 140 38 195 38 C 250 38 305 148 430 164 C 485 172 545 182 615 184"
        fill="none" stroke="#2563eb" stroke-width="2.8"/>

  <!-- Curve T2 (Higher temperature: shorter, wider, shifted right) -->
  <path d="M 56 184 C 110 182 195 76 285 76 C 350 76 392 108 430 128 C 485 156 545 178 615 184"
        fill="none" stroke="#ea580c" stroke-width="2.8"/>

  <!-- Ea vertical threshold line -->
  <line x1="430" y1="32" x2="430" y2="184" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="430" y="24" font-size="12" font-weight="700" fill="#dc2626" text-anchor="middle">E<tspan dy="2" font-size="9">a</tspan><tspan dy="-2"> (คงเดิม)</tspan></text>

  <!-- Curve labels -->
  <text x="195" y="28" font-size="11.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">T<tspan dy="2" font-size="9">1</tspan><tspan dy="-2"> (อุณหภูมิต่ำ)</tspan></text>
  <text x="315" y="68" font-size="11.5" font-weight="700" fill="#c2410c" text-anchor="middle">T<tspan dy="2" font-size="9">2</tspan><tspan dy="-2"> (อุณหภูมิสูงกว่า, T</tspan><tspan dy="2" font-size="9">2</tspan><tspan dy="-2"> &gt; T</tspan><tspan dy="2" font-size="9">1</tspan><tspan dy="-2">)</tspan></text>

  <!-- Shaded area callout -->
  <text x="526" y="114" font-size="11" font-weight="700" fill="#9a3412" text-anchor="middle">อนุภาคที่มี E<tspan dy="2" font-size="8.5">k</tspan><tspan dy="-2"> ≥ E</tspan><tspan dy="2" font-size="8.5">a</tspan></text>
  <text x="526" y="129" font-size="10.5" font-weight="600" fill="#9a3412" text-anchor="middle">เพิ่มขึ้นมากเมื่อเพิ่มอุณหภูมิ</text>
</svg>
`;

const CH8_HTML = `
<!-- ==================== CHAPTER 8: CHEMICAL REACTION RATES ==================== -->
<div id="view-ch8" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">เคมี ม.5 • บทที่ 8 (เข้มข้นระดับ A-Level)</span>
    <h2>อัตราการเกิดปฏิกิริยาเคมี (Chemical Reaction Rates)</h2>
    <p>สรุปกระชับเน้นสูตรและภาพจำลองชัดเจน: <strong>การคำนวณอัตราจากสมการเคมี</strong>, <strong>กฎอัตรา (Rate Law)</strong>, <strong>ทฤษฎีการชนและกราฟพลังงาน E<sub>a</sub> (ดูด/คาย/ตัวเร่ง)</strong> และ <strong>ปัจจัยที่มีผลต่ออัตรา</strong></p>
  </section>

  <!-- ==================== 8.1 RATE & RATE LAW ==================== -->
  <section class="card" id="sec-ch8-rate">
    <div class="section-title">
      <div class="section-num">8.1</div>
      <h3>ความหมาย การคำนวณอัตรา และกฎอัตรา (Rate &amp; Rate Law)</h3>
    </div>

    <h4>1. ชนิดของอัตราการเกิดปฏิกิริยาเคมี</h4>
    <div class="ch8-formula-grid">
      <div class="ch8-fcard">
        <h5>อัตราเฉลี่ย (Average Rate)</h5>
        <div class="ch8-fmain">R<sub>เฉลี่ย</sub> = <span class="ch8-frac"><span class="ch8-num">ปริมาณสารที่เปลี่ยนทั้งหมด</span><span class="ch8-den">เวลาทั้งหมดตั้งแต่เริ่มจนสิ้นสุด</span></span></div>
        <p>คิดตั้งแต่เวลา t = 0 จนปฏิกิริยาสิ้นสุด (มีค่าเดียวตลอดการทดลอง)</p>
      </div>
      <div class="ch8-fcard blue">
        <h5>อัตรา ณ ช่วงเวลาใดเวลาหนึ่ง</h5>
        <div class="ch8-fmain">R<sub>ช่วง</sub> = <span class="ch8-frac"><span class="ch8-num">|Δปริมาณสาร|</span><span class="ch8-den">t<sub>2</sub> − t<sub>1</sub></span></span></div>
        <p>คิดเฉพาะช่วงเวลาที่สนใจ เช่น ช่วงวินาทีที่ 10 ถึง 30 (มักลดลงเมื่อเวลาผ่านไป)</p>
      </div>
      <div class="ch8-fcard amber">
        <h5>อัตรา ณ จุดใดจุดหนึ่ง (Instantaneous)</h5>
        <div class="ch8-fmain">R<sub>จุด</sub> = ความชันของเส้นสัมผัสกราฟ ณ เวลา t</div>
        <p>กราฟปริมาณสารกับเวลา: เส้นสัมผัสยิ่งชัน ปฏิกิริยายิ่งเกิดเร็ว (เร็วสุดที่ t = 0)</p>
      </div>
    </div>

    <h4>2. ความสัมพันธ์ของอัตรากับเลขดุลสมการเคมี</h4>
    <p>สำหรับปฏิกิริยาที่ดุลแล้ว <strong>aA + bB → cC + dD</strong> อัตราการเกิดปฏิกิริยาจะมีค่าเท่ากันเมื่อหารอัตราการเปลี่ยนแปลงของแต่ละสารด้วย <strong>เลขสัมประสิทธิ์</strong> ของสารนั้น:</p>

    <div class="ch8-eq-box">
      <div class="ch8-eq-row highlight">
        <span>🔑 <strong>สูตรความสัมพันธ์อัตรา:</strong></span>
        <span><strong>R<sub>ปฏิกิริยา</sub></strong> =</span>
        <span>−<span class="ch8-frac"><span class="ch8-num">1</span><span class="ch8-den">a</span></span><span class="ch8-frac"><span class="ch8-num">Δ[A]</span><span class="ch8-den">Δt</span></span></span>
        <span>=</span>
        <span>−<span class="ch8-frac"><span class="ch8-num">1</span><span class="ch8-den">b</span></span><span class="ch8-frac"><span class="ch8-num">Δ[B]</span><span class="ch8-den">Δt</span></span></span>
        <span>=</span>
        <span>+<span class="ch8-frac"><span class="ch8-num">1</span><span class="ch8-den">c</span></span><span class="ch8-frac"><span class="ch8-num">Δ[C]</span><span class="ch8-den">Δt</span></span></span>
        <span>=</span>
        <span>+<span class="ch8-frac"><span class="ch8-num">1</span><span class="ch8-den">d</span></span><span class="ch8-frac"><span class="ch8-num">Δ[D]</span><span class="ch8-den">Δt</span></span></span>
      </div>
      <div class="ch8-eq-row">
        <span>• <strong>อัตราส่วนอัตราของแต่ละสาร:</strong></span>
        <span><strong>R<sub>A</sub> : R<sub>B</sub> : R<sub>C</sub> : R<sub>D</sub> = a : b : c : d</strong></span>
        <span>(เครื่องหมาย <strong>−</strong> แทนสารตั้งต้นที่ลดลง และ <strong>+</strong> แทนผลิตภัณฑ์ที่เพิ่มขึ้น เพื่อให้อัตราเป็นค่าบวกเสมอ)</span>
      </div>
    </div>

    <div class="ch8-work-box">
      <div class="ch8-work-header">
        <div class="ch8-work-title">🧮 ตัวอย่าง A-Level 8.1: เทียบอัตราการเกิดสารจากเลขดุลสมการ</div>
        <button type="button" class="ch8-toggle-btn" onclick="ch8ToggleSolution(this, 'ch8SolStoich')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">จากปฏิกิริยา <strong>2N<sub>2</sub>O<sub>5</sub>(g) → 4NO<sub>2</sub>(g) + O<sub>2</sub>(g)</strong> ถ้าในช่วงเวลาหนึ่งอัตราการสลายตัวของ N<sub>2</sub>O<sub>5</sub> เท่ากับ 1.2 × 10<sup>−3</sup> mol·dm<sup>−3</sup>·s<sup>−1</sup> จงหา <strong>อัตราการเกิดปฏิกิริยา</strong> และ <strong>อัตราการเกิดแก๊ส NO<sub>2</sub></strong></p>
      <div class="ch8-solution-body" id="ch8SolStoich">
        <div class="ch8-sol-step">1. หาอัตราการเกิดปฏิกิริยา (หารด้วยเลขดุลของ N<sub>2</sub>O<sub>5</sub> คือ 2):<br>
          R<sub>ปฏิกิริยา</sub> = <span class="ch8-frac"><span class="ch8-num">1</span><span class="ch8-den">2</span></span> R(N<sub>2</sub>O<sub>5</sub>) = <span class="ch8-frac"><span class="ch8-num">1.2 × 10<sup>−3</sup></span><span class="ch8-den">2</span></span> = <strong>6.0 × 10<sup>−4</sup> mol·dm<sup>−3</sup>·s<sup>−1</sup></strong>
        </div>
        <div class="ch8-sol-step">2. หาอัตราการเกิด NO<sub>2</sub> (เลขดุล = 4):<br>
          <span class="ch8-frac"><span class="ch8-num">R(NO<sub>2</sub>)</span><span class="ch8-den">4</span></span> = R<sub>ปฏิกิริยา</sub> &nbsp;⇒&nbsp; R(NO<sub>2</sub>) = 4 × (6.0 × 10<sup>−4</sup>) = <strong>2.4 × 10<sup>−3</sup> mol·dm<sup>−3</sup>·s<sup>−1</sup></strong>
        </div>
      </div>
    </div>

    <h4>3. กฎอัตรา (Rate Law) และอันดับปฏิกิริยา — เสริมระดับ A-Level</h4>
    <p>กฎอัตราแสดงความสัมพันธ์ระหว่าง <strong>อัตราการเกิดปฏิกิริยา (R)</strong> กับ <strong>ความเข้มข้นของสารตั้งต้น</strong> โดยเลขชี้กำลัง (อันดับปฏิกิริยา) ต้องหาจาก <strong>ข้อมูลการทดลองเท่านั้น</strong> ไม่สามารถหยิบจากเลขดุลสมการมาใช้ได้โดยตรง</p>

    <div class="ch8-eq-box">
      <div class="ch8-eq-row highlight">
        <span>⚡ <strong>สมการกฎอัตรา (Rate Law):</strong></span>
        <span><strong>R = k [A]<sup>m</sup> [B]<sup>n</sup></strong></span>
        <span class="pill green">อันดับรวมของปฏิกิริยา = m + n</span>
      </div>
      <div class="ch8-eq-row">
        <span>• <strong>ความหมายตัวแปร:</strong></span>
        <span><strong>k</strong> = ค่าคงที่อัตรา (ขึ้นอยู่กับ <strong>อุณหภูมิ</strong> และ <strong>ตัวเร่ง</strong> เท่านั้น ไม่เปลี่ยนตามความเข้มข้น) &nbsp;|&nbsp; <strong>m, n</strong> = อันดับเทียบกับสาร A และ B</span>
      </div>
      <div class="ch8-eq-row">
        <span>• <strong>สูตรลัดหาอันดับ (เปรียบเทียบ 2 การทดลองที่คุมตัวแปรอื่นคงที่):</strong></span>
        <span class="ch8-frac"><span class="ch8-num">R<sub>2</sub></span><span class="ch8-den">R<sub>1</sub></span></span>
        <span>=</span>
        <span>(<span class="ch8-frac"><span class="ch8-num">[A]<sub>2</sub></span><span class="ch8-den">[A]<sub>1</sub></span></span>)<sup>m</sup></span>
        <span>&nbsp;|&nbsp; <strong>หน่วยของ k (อันดับรวม p):</strong> <strong>M<sup>1−p</sup>·s<sup>−1</sup></strong> (เช่น อันดับ 1 = s<sup>−1</sup>, อันดับ 2 = M<sup>−1</sup>·s<sup>−1</sup>, อันดับ 3 = M<sup>−2</sup>·s<sup>−1</sup>)</span>
      </div>
    </div>

    <div class="ch8-work-box">
      <div class="ch8-work-header">
        <div class="ch8-work-title">🧮 ตัวอย่าง A-Level 8.2: หากฎอัตรา อันดับปฏิกิริยา และค่าคงที่อัตรา k จากตารางการทดลอง</div>
        <button type="button" class="ch8-toggle-btn" onclick="ch8ToggleSolution(this, 'ch8SolRateLaw')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 4px; font-size:0.9rem;">จากผลการทดลองวัดอัตราเริ่มต้นของปฏิกิริยา <strong>A + 2B → C</strong> ที่อุณหภูมิคงที่ จงเขียน <strong>กฎอัตรา</strong> หา <strong>อันดับรวม</strong> และคำนวณ <strong>ค่าคงที่อัตรา k พร้อมหน่วย</strong>:</p>
      <table class="ch8-mini-table">
        <thead>
          <tr>
            <th>การทดลองที่</th>
            <th>[A] เริ่มต้น (M)</th>
            <th>[B] เริ่มต้น (M)</th>
            <th>อัตราเริ่มต้น R (M·s<sup>−1</sup>)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>0.10</td><td>0.10</td><td>2.0 × 10<sup>−3</sup></td></tr>
          <tr><td>2</td><td>0.20</td><td>0.10</td><td>8.0 × 10<sup>−3</sup></td></tr>
          <tr><td>3</td><td>0.20</td><td>0.20</td><td>1.6 × 10<sup>−2</sup></td></tr>
        </tbody>
      </table>
      <div class="ch8-solution-body" id="ch8SolRateLaw">
        <div class="ch8-sol-step">1. หาอันดับ m เทียบกับ [A] (เทียบการทดลองที่ 2 กับ 1 ซึ่ง [B] คงที่ = 0.10 M):<br>
          <span class="ch8-frac"><span class="ch8-num">8.0 × 10<sup>−3</sup></span><span class="ch8-den">2.0 × 10<sup>−3</sup></span></span>
          = (<span class="ch8-frac"><span class="ch8-num">0.20</span><span class="ch8-den">0.10</span></span>)<sup>m</sup>
          &nbsp;⇒&nbsp; 4 = 2<sup>m</sup> &nbsp;⇒&nbsp; <strong>m = 2</strong>
        </div>
        <div class="ch8-sol-step">2. หาอันดับ n เทียบกับ [B] (เทียบการทดลองที่ 3 กับ 2 ซึ่ง [A] คงที่ = 0.20 M):<br>
          <span class="ch8-frac"><span class="ch8-num">1.6 × 10<sup>−2</sup></span><span class="ch8-den">8.0 × 10<sup>−3</sup></span></span>
          = (<span class="ch8-frac"><span class="ch8-num">0.20</span><span class="ch8-den">0.10</span></span>)<sup>n</sup>
          &nbsp;⇒&nbsp; 2 = 2<sup>n</sup> &nbsp;⇒&nbsp; <strong>n = 1</strong>
        </div>
        <div class="ch8-sol-step">3. เขียนกฎอัตราและหาอันดับรวม: &nbsp; <strong>R = k [A]<sup>2</sup> [B]</strong> &nbsp;⇒&nbsp; อันดับรวม = 2 + 1 = <strong>3</strong></div>
        <div class="ch8-sol-step">4. แทนค่าจากการทดลองที่ 1 เพื่อหาค่า k:<br>
          k = <span class="ch8-frac"><span class="ch8-num">R</span><span class="ch8-den">[A]<sup>2</sup> [B]</span></span>
          = <span class="ch8-frac"><span class="ch8-num">2.0 × 10<sup>−3</sup></span><span class="ch8-den">(0.10)<sup>2</sup> (0.10)</span></span>
          = <span class="ch8-frac"><span class="ch8-num">2.0 × 10<sup>−3</sup></span><span class="ch8-den">1.0 × 10<sup>−3</sup></span></span>
          = <strong>2.0 M<sup>−2</sup>·s<sup>−1</sup></strong>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== 8.2 COLLISION THEORY & ENERGY DIAGRAMS ==================== -->
  <section class="card" id="sec-ch8-energy">
    <div class="section-title">
      <div class="section-num">8.2</div>
      <h3>ทฤษฎีการชน พลังงานก่อกัมมันต์ (E<sub>a</sub>) และกราฟพลังงาน</h3>
    </div>

    <p><strong>ทฤษฎีการชน (Collision Theory):</strong> ปฏิกิริยาเคมีจะเกิดผลิตภัณฑ์ได้ก็ต่อเมื่ออนุภาคสารตั้งต้นชนกันครบ <strong>2 เงื่อนไขพร้อมกัน</strong> คือ ① <strong>ทิศทางเหมาะสม</strong> และ ② <strong>มีพลังงานจลน์สูงอย่างน้อยเท่ากับพลังงานก่อกัมมันต์ (E<sub>k</sub> ≥ E<sub>a</sub>)</strong></p>

    <div class="ch8-eq-box">
      <div class="ch8-eq-row">
        <span>• <strong>พลังงานก่อกัมมันต์ (Activation Energy):</strong></span>
        <span><strong>E<sub>a(หน้า)</sub> = E<sub>สารเชิงซ้อนฯ</sub> − E<sub>สารตั้งต้น</sub></strong></span>
        <span>&nbsp;|&nbsp;</span>
        <span><strong>E<sub>a(ย้อน)</sub> = E<sub>สารเชิงซ้อนฯ</sub> − E<sub>ผลิตภัณฑ์</sub></strong></span>
        <span class="pill green">E<sub>a</sub> ยิ่งต่ำ ปฏิกิริยายิ่งเกิดเร็ว</span>
      </div>
      <div class="ch8-eq-row highlight">
        <span>🔑 <strong>พลังงานของปฏิกิริยา (ΔE):</strong></span>
        <span><strong>ΔE = E<sub>ผลิตภัณฑ์</sub> − E<sub>สารตั้งต้น</sub> = E<sub>a(หน้า)</sub> − E<sub>a(ย้อน)</sub></strong></span>
      </div>
      <div class="ch8-eq-row">
        <span>• <strong>การจำแนกดูด–คายความร้อน:</strong></span>
        <span><strong>คายความร้อน (ΔE &lt; 0)</strong> เมื่อ E<sub>ผลิตภัณฑ์</sub> &lt; E<sub>สารตั้งต้น</sub> (E<sub>a(หน้า)</sub> &lt; E<sub>a(ย้อน)</sub>) &nbsp;|&nbsp; <strong>ดูดความร้อน (ΔE &gt; 0)</strong> เมื่อ E<sub>ผลิตภัณฑ์</sub> &gt; E<sub>สารตั้งต้น</sub> (E<sub>a(หน้า)</sub> &gt; E<sub>a(ย้อน)</sub>)</span>
      </div>
      <div class="ch8-eq-row">
        <span>• <strong>ปฏิกิริยาหลายขั้นตอน:</strong></span>
        <span>ขั้นที่มี <strong>E<sub>a</sub> สูงที่สุด</strong> จะเกิดช้าที่สุด และเป็น <strong>ขั้นกำหนดอัตรา (Rate-Determining Step)</strong> ของปฏิกิริยารวม</span>
      </div>
    </div>

    <h4>กราฟพลังงานกับการดำเนินไปของปฏิกิริยา (ดูดความร้อน / คายความร้อน / ตัวเร่ง)</h4>
    <div class="ch8-svg-grid">
      <div class="ch8-svg-card">
        <div class="ch8-svg-title">
          <span>🔥 ปฏิกิริยาคายความร้อน (Exothermic)</span>
          <span class="pill green">ΔE &lt; 0</span>
        </div>
        ${CH8_SVG_EXO}
        <p class="ch8-svg-caption">สารตั้งต้นมีพลังงานสูงกว่าผลิตภัณฑ์ ทำให้ <strong>E<sub>a(หน้า)</sub> &lt; E<sub>a(ย้อน)</sub></strong> และปล่อยพลังงานส่วนต่างออกมาสู่สิ่งแวดล้อม</p>
      </div>

      <div class="ch8-svg-card">
        <div class="ch8-svg-title">
          <span>❄️ ปฏิกิริยาดูดความร้อน (Endothermic)</span>
          <span class="pill amber">ΔE &gt; 0</span>
        </div>
        ${CH8_SVG_ENDO}
        <p class="ch8-svg-caption">ผลิตภัณฑ์มีพลังงานสูงกว่าสารตั้งต้น ทำให้ <strong>E<sub>a(หน้า)</sub> &gt; E<sub>a(ย้อน)</sub></strong> ระบบต้องดูดพลังงานจากสิ่งแวดล้อมเข้าไป</p>
      </div>

      <div class="ch8-svg-card full">
        <div class="ch8-svg-title">
          <span>⚡ ผลของตัวเร่งปฏิกิริยา (Catalyst) ต่อพลังงานก่อกัมมันต์ (E<sub>a</sub>)</span>
          <span class="pill blue">ลดทั้ง E<sub>a(หน้า)</sub> และ E<sub>a(ย้อน)</sub> • แต่ ΔE คงเดิม</span>
        </div>
        ${CH8_SVG_CATALYST}
        <p class="ch8-svg-caption">ตัวเร่งปฏิกิริยาช่วยเปลี่ยนกลไกให้เกิดเส้นทางใหม่ที่มี <strong>E<sub>a</sub> ลดลง</strong> ทำให้ทั้งปฏิกิริยาไปข้างหน้าและย้อนกลับเกิดเร็วขึ้นเท่ากัน โดย <strong>ไม่เปลี่ยนแปลงระดับพลังงานของสารตั้งต้น ผลิตภัณฑ์ และค่า ΔE</strong></p>
      </div>
    </div>

    <div class="ch8-work-box">
      <div class="ch8-work-header">
        <div class="ch8-work-title">🧮 ตัวอย่าง A-Level 8.3: คำนวณ E<sub>a</sub>, ΔE และผลเมื่อเติมตัวเร่งปฏิกิริยา</div>
        <button type="button" class="ch8-toggle-btn" onclick="ch8ToggleSolution(this, 'ch8SolEnergy')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">ปฏิกิริยาผันกลับได้ <strong>A + B ⇌ C</strong> มีพลังงานสารตั้งต้น 40 kJ, พลังงานสารเชิงซ้อนกัมมันต์ 150 kJ และพลังงานผลิตภัณฑ์ 95 kJ เมื่อเติมตัวเร่งปฏิกิริยาพบว่าพลังงานสารเชิงซ้อนกัมมันต์ลดลงเหลือ 115 kJ จงหา <strong>E<sub>a(หน้า)</sub>, E<sub>a(ย้อน)</sub>, ΔE</strong> (ระบุชนิดดูด/คาย) และค่า <strong>E<sub>a</sub>'(หน้า) กับ ΔE'</strong> หลังเติมตัวเร่ง</p>
      <div class="ch8-solution-body" id="ch8SolEnergy">
        <div class="ch8-sol-step">1. ก่อนเติมตัวเร่งปฏิกิริยา:<br>
          • E<sub>a(หน้า)</sub> = 150 − 40 = <strong>110 kJ</strong><br>
          • E<sub>a(ย้อน)</sub> = 150 − 95 = <strong>55 kJ</strong><br>
          • ΔE = E<sub>ผลิตภัณฑ์</sub> − E<sub>สารตั้งต้น</sub> = 95 − 40 = <strong>+55 kJ</strong> (ค่าบวก ⇒ <strong>ปฏิกิริยาดูดความร้อน</strong>)
        </div>
        <div class="ch8-sol-step">2. หลังเติมตัวเร่งปฏิกิริยา (ยอดพลังงานลดเหลือ 115 kJ):<br>
          • E<sub>a</sub>'(หน้า) = 115 − 40 = <strong>75 kJ</strong> (ลดลง 35 kJ ทำให้อัตราเร็วขึ้น)<br>
          • ΔE' = 95 − 40 = <strong>+55 kJ (เท่าเดิมไม่เปลี่ยนแปลง)</strong>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== 8.3 FACTORS AFFECTING RATE ==================== -->
  <section class="card" id="sec-ch8-factors">
    <div class="section-title">
      <div class="section-num">8.3</div>
      <h3>ปัจจัยที่มีผลต่ออัตราการเกิดปฏิกิริยาเคมี</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ปัจจัย</th>
            <th>กลไกที่ทำให้อัตราเร็วขึ้น</th>
            <th>ผลต่อค่า E<sub>a</sub></th>
            <th>ผลต่อค่า k</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. ธรรมชาติของสารตั้งต้น</strong></td>
            <td>พันธะแตกง่ายหรือเป็นไอออนอิสระในสารละลายจะเกิดเร็วกว่าพันธะโคเวเลนต์แข็งแรง</td>
            <td>ขึ้นกับชนิดสาร</td>
            <td>เปลี่ยนตามสาร</td>
          </tr>
          <tr>
            <td><strong>2. ความเข้มข้น / ความดันแก๊ส</strong></td>
            <td>อนุภาคต่อปริมาตรหนาแน่นขึ้น → ชนกันถี่ขึ้น (ไม่เพิ่มพลังงานจลน์ต่อโมเลกุล)</td>
            <td><strong>ไม่เปลี่ยน</strong></td>
            <td><strong>ไม่เปลี่ยน</strong></td>
          </tr>
          <tr>
            <td><strong>3. พื้นที่ผิว (ของแข็ง)</strong></td>
            <td>บดให้ละเอียดเป็นผง → ผิวสัมผัสมากขึ้น → โอกาสชนกันที่ผิวเพิ่มขึ้น</td>
            <td><strong>ไม่เปลี่ยน</strong></td>
            <td><strong>ไม่เปลี่ยน</strong></td>
          </tr>
          <tr>
            <td><strong>4. อุณหภูมิ (T)</strong></td>
            <td>อนุภาคเคลื่อนที่เร็วขึ้นและ <strong>สัดส่วนอนุภาคที่มี E<sub>k</sub> ≥ E<sub>a</sub> เพิ่มขึ้นมาก</strong></td>
            <td><strong>ไม่เปลี่ยน</strong></td>
            <td><strong>เพิ่มขึ้น</strong></td>
          </tr>
          <tr>
            <td><strong>5. ตัวเร่งปฏิกิริยา (Catalyst)</strong></td>
            <td>เปลี่ยนกลไกเกิดเส้นทางใหม่ที่ข้ามกำแพงพลังงานได้ง่ายขึ้น (ตัวหน่วงให้ผลตรงข้าม)</td>
            <td><strong>ลดลง (E<sub>a</sub>↓)</strong></td>
            <td><strong>เพิ่มขึ้น</strong></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="ch8-svg-card" style="margin-top:14px;">
      <div class="ch8-svg-title">
        <span>📈 กราฟการกระจายพลังงานจลน์ (Maxwell–Boltzmann): ผลของการเพิ่มอุณหภูมิ</span>
        <span class="pill amber">T<sub>2</sub> &gt; T<sub>1</sub> • เส้น E<sub>a</sub> อยู่ตำแหน่งเดิม</span>
      </div>
      ${CH8_SVG_MAXWELL}
      <p class="ch8-svg-caption">เมื่อเพิ่มอุณหภูมิจาก T<sub>1</sub> เป็น T<sub>2</sub> ยอดกราฟจะเตี้ยลงและเลื่อนไปทางขวา ส่งผลให้ <strong>พื้นที่ใต้กราฟฝั่งขวาของ E<sub>a</sub> (จำนวนอนุภาคที่มีพลังงานพอจะเกิดปฏิกิริยา)</strong> ขยายใหญ่ขึ้นอย่างชัดเจน ทั้งที่ค่า E<sub>a</sub> ไม่ได้ลดลง</p>
    </div>

    <div class="callout warn">
      <strong>⚠️ จุดหลอกยอดฮิตในข้อสอบ A-Level:</strong><br>
      • การเพิ่ม <strong>ความเข้มข้น พื้นที่ผิว หรืออุณหภูมิ</strong> จะ <strong>ไม่ทำให้ค่า E<sub>a</sub> ลดลง</strong> มีเพียง <strong>ตัวเร่งปฏิกิริยา</strong> เท่านั้นที่ลดค่า E<sub>a</sub> ได้<br>
      • ตัวเร่งปฏิกิริยามีส่วนร่วมในกลไกการเกิดปฏิกิริยาจริง แต่จะถูกสร้างกลับคืนมาในขั้นสุดท้าย (ปริมาณและสมบัติเคมีหลังจบปฏิกิริยาคงเดิม) และ <strong>ไม่ช่วยเพิ่มปริมาณผลิตภัณฑ์รวม</strong> เมื่อปฏิกิริยาสิ้นสุด
    </div>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== HELPER ====================
function ch8ToggleSolution(btn, bodyId) {
  const body = document.getElementById(bodyId);
  if (!body) return;
  const isOpen = body.classList.toggle('open');
  btn.textContent = isOpen ? '🙈 ซ่อนวิธีทำ' : '👁️ แสดงวิธีทำ';
}

// ==================== REGISTER CHAPTER 8 ====================
registerChapter({
  id: 'ch8',
  subNavHtml: CH8_SUBNAV_HTML,
  contentHtml: CH8_HTML,
  init() {
    injectChapter8Styles();
  }
});
