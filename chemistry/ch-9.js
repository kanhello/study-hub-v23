// ==================== CHAPTER 9: CHEMICAL EQUILIBRIUM (A-LEVEL EDITION — CONCISE & FORMULA-FOCUSED) ====================
const CH9_EXTRA_CSS = `
  /* Typography & Chemical Formula Polish */
  #view-ch9 p, #view-ch9 li {
    line-height: 1.72;
  }
  #view-ch9 em {
    font-style: normal;
  }
  #view-ch9 sup, #view-ch9 sub {
    line-height: 0;
    font-size: 0.74em;
  }
  #view-ch9 h4 {
    margin: 22px 0 10px;
    padding-bottom: 5px;
    border-bottom: 1.5px solid #e2e8f0;
    color: #0f5e4b;
    font-size: 1.02rem;
  }
  #view-ch9 h4:first-of-type {
    margin-top: 8px;
  }

  /* Pure HTML/CSS Inline Fraction (Clean Sans-Serif) */
  .ch9-frac {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: middle;
    margin: 2px 5px;
    line-height: 1.32;
    font-size: 0.94em;
    font-weight: 600;
  }
  .ch9-frac .ch9-num {
    padding: 0 7px 3px;
    border-bottom: 1.5px solid currentColor;
    text-align: center;
  }
  .ch9-frac .ch9-den {
    padding: 3px 7px 0;
    text-align: center;
  }

  /* Formula Box: Clean Font, No Italics, Generous Spacing */
  .ch9-eq-box {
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
  .ch9-eq-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    line-height: 1.9;
    padding-bottom: 14px;
    border-bottom: 1px dashed #dde5ed;
  }
  .ch9-eq-row:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }
  .ch9-eq-row.highlight {
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    border-radius: 8px;
    padding: 12px 14px;
  }

  /* Formula Cards */
  .ch9-formula-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(235px, 1fr));
    gap: 14px;
    margin: 12px 0 16px;
  }
  .ch9-fcard {
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-top: 4px solid #188C6F;
    border-radius: 10px;
    padding: 14px 16px;
  }
  .ch9-fcard.blue   { border-top-color: #2563eb; }
  .ch9-fcard.amber  { border-top-color: #d97706; }
  .ch9-fcard.purple { border-top-color: #7c3aed; }
  .ch9-fcard.rose   { border-top-color: #e11d48; }
  .ch9-fcard h5 {
    margin: 0 0 8px;
    font-size: 0.95rem;
    color: #0f172a;
  }
  .ch9-fcard .ch9-fmain {
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, -apple-system, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 0.96rem;
    font-weight: 700;
    color: #0f5e4b;
    margin: 10px 0 12px;
    line-height: 1.9;
  }
  .ch9-fcard p, .ch9-fcard li {
    margin: 4px 0 0;
    font-size: 0.86rem;
    color: #334155;
  }
  .ch9-fcard ul {
    margin: 6px 0 0;
    padding-left: 18px;
  }

  /* SVG Diagram Grid & Cards */
  .ch9-svg-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(305px, 1fr));
    gap: 14px;
    margin: 14px 0 18px;
  }
  .ch9-svg-card {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 12px;
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ch9-svg-card.full {
    grid-column: 1 / -1;
  }
  .ch9-svg-title {
    font-size: 0.93rem;
    font-weight: 700;
    color: #0f172a;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .ch9-svg-card svg {
    width: 100%;
    height: auto;
    display: block;
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, sans-serif;
  }
  .ch9-svg-caption {
    font-size: 0.83rem;
    color: #475569;
    line-height: 1.65;
    margin: 0;
  }

  /* Compact ICE Table inside Worked Example */
  .ch9-mini-table {
    width: 100%;
    max-width: 560px;
    border-collapse: collapse;
    margin: 8px 0 6px;
    font-size: 0.86rem;
    font-variant-numeric: tabular-nums;
  }
  .ch9-mini-table th, .ch9-mini-table td {
    border: 1px solid #cbd5e1;
    padding: 6px 10px;
    text-align: center;
  }
  .ch9-mini-table th {
    background: #f1f5f9;
    color: #0f172a;
    font-weight: 700;
  }
  .ch9-mini-table td:first-child {
    font-weight: 700;
    background: #f8fafc;
    color: #0f5e4b;
  }

  /* Collapsible Worked Example */
  .ch9-work-box {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 10px;
    padding: 14px 18px;
    margin: 14px 0;
  }
  .ch9-work-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ch9-work-title {
    font-size: 0.94rem;
    font-weight: 700;
    color: #0f5e4b;
  }
  .ch9-toggle-btn {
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
  .ch9-toggle-btn:hover {
    background: #188C6F;
    color: #ffffff;
  }
  .ch9-solution-body {
    display: none;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1.5px dashed #cbd5e1;
    font-size: 0.91rem;
    color: #1e293b;
  }
  .ch9-solution-body.open {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ch9-sol-step {
    line-height: 1.9;
  }
`;

function injectChapter9Styles() {
  if (document.getElementById('ch9-extra-styles')) return;
  const style = document.createElement('style');
  style.id = 'ch9-extra-styles';
  style.textContent = CH9_EXTRA_CSS;
  document.head.appendChild(style);
}

const CH9_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch9">
  <a href="#sec-ch9-state" onclick="closeSidebarMobile()">9.1 สภาวะสมดุลและกราฟเข้าสู่สมดุล</a>
  <a href="#sec-ch9-k" onclick="closeSidebarMobile()">9.2 ค่าคงที่สมดุล (K<sub>c</sub>, K<sub>p</sub>, Q)</a>
  <a href="#sec-ch9-factors" onclick="closeSidebarMobile()">9.3 เลอชาเตอลิเอและกราฟรบกวนสมดุล</a>
  <a href="#sec-ch9-app" onclick="closeSidebarMobile()">9.4 สมดุลเคมีในธรรมชาติและอุตสาหกรรม</a>
</nav>
`;

// ==================== SVG GRAPHS (6 COMPLETE EQUILIBRIUM GRAPHS) ====================

// 1. Rate vs Time (Approaching Equilibrium)
const CH9_SVG_RATE = `
<svg viewBox="0 0 430 245" role="img" aria-label="กราฟอัตราการเกิดปฏิกิริยากับเวลาเมื่อเข้าสู่สมดุล">
  <defs>
    <marker id="ch9ArrAxis1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="430" height="245" rx="8" fill="#f8fafc"/>

  <!-- Equilibrium zone shading -->
  <rect x="230" y="26" width="170" height="179" fill="#ecfdf5" opacity="0.65"/>

  <!-- Axes -->
  <line x1="48" y1="205" x2="48" y2="20" stroke="#334155" stroke-width="2" marker-end="url(#ch9ArrAxis1)"/>
  <line x1="48" y1="205" x2="408" y2="205" stroke="#334155" stroke-width="2" marker-end="url(#ch9ArrAxis1)"/>
  <text x="16" y="114" font-size="11.5" font-weight="700" fill="#334155" transform="rotate(-90 16 114)" text-anchor="middle">อัตราการเกิดปฏิกิริยา (R)</text>
  <text x="228" y="232" font-size="11.5" font-weight="700" fill="#334155" text-anchor="middle">เวลา (t)</text>

  <!-- Vertical t_eq dashed line -->
  <line x1="230" y1="30" x2="230" y2="205" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="5 4"/>
  <text x="230" y="220" font-size="11" font-weight="700" fill="#0f766e" text-anchor="middle">t<tspan dy="2" font-size="8.5">eq</tspan></text>
  <text x="315" y="42" font-size="11" font-weight="700" fill="#065f46" text-anchor="middle">ภาวะสมดุลไดนามิก</text>

  <!-- R_forward curve (top -> 118) -->
  <path d="M 48 42 C 95 62 150 112 230 118 L 395 118" fill="none" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round"/>
  <!-- R_reverse curve (bottom -> 118) -->
  <path d="M 48 205 C 95 178 150 124 230 118 L 395 118" fill="none" stroke="#2563eb" stroke-width="2.8" stroke-linecap="round"/>
  <!-- Merged equilibrium line (emerald) -->
  <line x1="230" y1="118" x2="395" y2="118" stroke="#059669" stroke-width="3.2" stroke-linecap="round"/>
  <circle cx="230" cy="118" r="4.5" fill="#059669"/>

  <!-- Labels -->
  <text x="122" y="56" font-size="11.5" font-weight="700" fill="#dc2626">R<tspan dy="2" font-size="9">ไปข้างหน้า</tspan><tspan dy="-2"> (ลดลง)</tspan></text>
  <text x="122" y="182" font-size="11.5" font-weight="700" fill="#2563eb">R<tspan dy="2" font-size="9">ย้อนกลับ</tspan><tspan dy="-2"> (เพิ่มขึ้น)</tspan></text>
  <text x="315" y="106" font-size="11.5" font-weight="700" fill="#065f46" text-anchor="middle">R<tspan dy="2" font-size="9">หน้า</tspan><tspan dy="-2"> = R</tspan><tspan dy="2" font-size="9">ย้อน</tspan><tspan dy="-2"> ≠ 0</tspan></text>
</svg>
`;

// 2. Concentration vs Time (Approaching Equilibrium)
const CH9_SVG_CONC = `
<svg viewBox="0 0 430 245" role="img" aria-label="กราฟความเข้มข้นกับเวลาเมื่อเข้าสู่สมดุล">
  <defs>
    <marker id="ch9ArrAxis2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="430" height="245" rx="8" fill="#f8fafc"/>

  <!-- Equilibrium zone shading -->
  <rect x="230" y="26" width="170" height="179" fill="#ecfdf5" opacity="0.65"/>

  <!-- Axes -->
  <line x1="48" y1="205" x2="48" y2="20" stroke="#334155" stroke-width="2" marker-end="url(#ch9ArrAxis2)"/>
  <line x1="48" y1="205" x2="408" y2="205" stroke="#334155" stroke-width="2" marker-end="url(#ch9ArrAxis2)"/>
  <text x="16" y="114" font-size="11.5" font-weight="700" fill="#334155" transform="rotate(-90 16 114)" text-anchor="middle">ความเข้มข้น (M)</text>
  <text x="228" y="232" font-size="11.5" font-weight="700" fill="#334155" text-anchor="middle">เวลา (t)</text>

  <!-- Vertical t_eq dashed line -->
  <line x1="230" y1="30" x2="230" y2="205" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="5 4"/>
  <text x="230" y="220" font-size="11" font-weight="700" fill="#0f766e" text-anchor="middle">t<tspan dy="2" font-size="8.5">eq</tspan></text>
  <text x="315" y="42" font-size="11" font-weight="700" fill="#065f46" text-anchor="middle">ความเข้มข้นคงที่</text>
  <text x="315" y="56" font-size="10" font-weight="600" fill="#0f766e" text-anchor="middle">(ไม่จำเป็นต้องเท่ากัน)</text>

  <!-- Reactant curve (starts high 45 -> flattens at 150) -->
  <path d="M 48 45 C 95 95 150 144 230 150 L 395 150" fill="none" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round"/>
  <!-- Product curve (starts 0 -> flattens at 88) -->
  <path d="M 48 205 C 95 148 150 94 230 88 L 395 88" fill="none" stroke="#2563eb" stroke-width="2.8" stroke-linecap="round"/>

  <!-- Dots at t_eq -->
  <circle cx="230" cy="88" r="4" fill="#2563eb"/>
  <circle cx="230" cy="150" r="4" fill="#dc2626"/>

  <!-- Labels -->
  <text x="315" y="79" font-size="11.5" font-weight="700" fill="#2563eb" text-anchor="middle">[ผลิตภัณฑ์] คงที่</text>
  <text x="315" y="141" font-size="11.5" font-weight="700" fill="#dc2626" text-anchor="middle">[สารตั้งต้น] คงที่</text>
  <text x="64" y="52" font-size="10.5" font-weight="700" fill="#991b1b">เริ่มต้นมีสารตั้งต้น</text>
</svg>
`;

// 3. Disturbance Graph 1: Concentration Change (Adding N2 at t1)
// Reaction: N2(g) + 3H2(g) <=> 2NH3(g), exothermic
const CH9_SVG_DIST_CONC = `
<svg viewBox="0 0 430 250" role="img" aria-label="กราฟรบกวนสมดุลด้วยการเติมสารตั้งต้น N2">
  <defs>
    <marker id="ch9ArrAxis3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="430" height="250" rx="8" fill="#f8fafc"/>

  <!-- Adjustment zone shading -->
  <rect x="165" y="24" width="130" height="184" fill="#fef3c7" opacity="0.45"/>

  <!-- Axes -->
  <line x1="48" y1="208" x2="48" y2="20" stroke="#334155" stroke-width="2" marker-end="url(#ch9ArrAxis3)"/>
  <line x1="48" y1="208" x2="408" y2="208" stroke="#334155" stroke-width="2" marker-end="url(#ch9ArrAxis3)"/>
  <text x="16" y="114" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 16 114)" text-anchor="middle">ความเข้มข้น (M)</text>
  <text x="228" y="236" font-size="11" font-weight="700" fill="#334155" text-anchor="middle">เวลา (t)</text>

  <!-- Vertical lines t1 & t2 -->
  <line x1="165" y1="26" x2="165" y2="208" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>
  <line x1="295" y1="26" x2="295" y2="208" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="165" y="222" font-size="10.5" font-weight="700" fill="#b45309" text-anchor="middle">t<tspan dy="2" font-size="8">1</tspan><tspan dy="-2"> (เติม N</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">)</tspan></text>
  <text x="295" y="222" font-size="10.5" font-weight="700" fill="#0f766e" text-anchor="middle">t<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> (สมดุลใหม่)</tspan></text>

  <!-- N2 curve (red): flat at 120 -> vertical SPIKE up to 44 -> curves down to 82 -> flat -->
  <path d="M 52 120 L 165 120 L 165 44 C 200 66 240 80 295 82 L 392 82" fill="none" stroke="#dc2626" stroke-width="2.7" stroke-linejoin="round"/>
  <!-- H2 curve (amber): flat at 152 -> smooth curve down to 184 -> flat -->
  <path d="M 52 152 L 165 152 C 205 168 245 182 295 184 L 392 184" fill="none" stroke="#d97706" stroke-width="2.7" stroke-linecap="round"/>
  <!-- NH3 curve (blue): flat at 180 -> smooth curve up to 132 -> flat -->
  <path d="M 52 180 L 165 180 C 205 156 245 135 295 132 L 392 132" fill="none" stroke="#2563eb" stroke-width="2.7" stroke-linecap="round"/>

  <!-- Spike callout -->
  <circle cx="165" cy="44" r="3.8" fill="#dc2626"/>
  <text x="174" y="42" font-size="10.5" font-weight="700" fill="#991b1b">เส้นพุ่งดิ่งเฉพาะ N<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> ตัวเดียว!</tspan></text>

  <!-- Substance labels at right -->
  <text x="394" y="86" font-size="11" font-weight="700" fill="#dc2626" text-anchor="end">N<tspan dy="2" font-size="8">2</tspan></text>
  <text x="394" y="126" font-size="11" font-weight="700" fill="#2563eb" text-anchor="end">NH<tspan dy="2" font-size="8">3</tspan><tspan dy="-2"> (↑)</tspan></text>
  <text x="394" y="178" font-size="11" font-weight="700" fill="#b45309" text-anchor="end">H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> (↓)</tspan></text>
</svg>
`;

// 4. Disturbance Graph 2: Pressure / Volume Change (Increase P / Decrease V at t1)
// All gas concentrations spike UP simultaneously, then shift toward fewer gas moles (NH3)
const CH9_SVG_DIST_PRESS = `
<svg viewBox="0 0 430 250" role="img" aria-label="กราฟรบกวนสมดุลด้วยการเพิ่มความดันหรือลดปริมาตร">
  <defs>
    <marker id="ch9ArrAxis4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="430" height="250" rx="8" fill="#f8fafc"/>

  <!-- Adjustment zone shading -->
  <rect x="165" y="24" width="130" height="184" fill="#dbeafe" opacity="0.4"/>

  <!-- Axes -->
  <line x1="48" y1="208" x2="48" y2="20" stroke="#334155" stroke-width="2" marker-end="url(#ch9ArrAxis4)"/>
  <line x1="48" y1="208" x2="408" y2="208" stroke="#334155" stroke-width="2" marker-end="url(#ch9ArrAxis4)"/>
  <text x="16" y="114" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 16 114)" text-anchor="middle">ความเข้มข้น (M)</text>
  <text x="228" y="236" font-size="11" font-weight="700" fill="#334155" text-anchor="middle">เวลา (t)</text>

  <!-- Vertical lines t1 & t2 -->
  <line x1="165" y1="26" x2="165" y2="208" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4"/>
  <line x1="295" y1="26" x2="295" y2="208" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="165" y="222" font-size="10.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">t<tspan dy="2" font-size="8">1</tspan><tspan dy="-2"> (เพิ่ม P / ลด V)</tspan></text>
  <text x="295" y="222" font-size="10.5" font-weight="700" fill="#0f766e" text-anchor="middle">t<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> (สมดุลใหม่)</tspan></text>

  <!-- NH3 (blue): 110 -> spike UP to 74 -> continues UP to 46 -> flat -->
  <path d="M 52 110 L 165 110 L 165 74 C 205 58 245 48 295 46 L 392 46" fill="none" stroke="#2563eb" stroke-width="2.7" stroke-linejoin="round"/>
  <!-- H2 (amber): 150 -> spike UP to 114 -> curves DOWN to 136 -> flat -->
  <path d="M 52 150 L 165 150 L 165 114 C 205 124 245 134 295 136 L 392 136" fill="none" stroke="#d97706" stroke-width="2.7" stroke-linejoin="round"/>
  <!-- N2 (red): 185 -> spike UP to 156 -> curves DOWN to 170 -> flat -->
  <path d="M 52 185 L 165 185 L 165 156 C 205 162 245 168 295 170 L 392 170" fill="none" stroke="#dc2626" stroke-width="2.7" stroke-linejoin="round"/>

  <!-- Callout -->
  <text x="174" y="34" font-size="10.5" font-weight="700" fill="#1e40af">แก๊สทุกตัวพุ่งดิ่งขึ้นพร้อมกัน!</text>

  <!-- Labels -->
  <text x="394" y="42" font-size="11" font-weight="700" fill="#2563eb" text-anchor="end">NH<tspan dy="2" font-size="8">3</tspan><tspan dy="-2"> (2 mol ↑)</tspan></text>
  <text x="394" y="131" font-size="11" font-weight="700" fill="#b45309" text-anchor="end">H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> (↓)</tspan></text>
  <text x="394" y="165" font-size="11" font-weight="700" fill="#dc2626" text-anchor="end">N<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> (↓)</tspan></text>
</svg>
`;

// 5. Disturbance Graph 3: Temperature Change (Increase T in Exothermic Reaction -> shifts reverse smoothly, NO spikes!)
const CH9_SVG_DIST_TEMP = `
<svg viewBox="0 0 430 250" role="img" aria-label="กราฟรบกวนสมดุลด้วยการเพิ่มอุณหภูมิในปฏิกิริยาคายความร้อน">
  <defs>
    <marker id="ch9ArrAxis5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="430" height="250" rx="8" fill="#f8fafc"/>

  <!-- Adjustment zone shading -->
  <rect x="165" y="24" width="130" height="184" fill="#fee2e2" opacity="0.4"/>

  <!-- Axes -->
  <line x1="48" y1="208" x2="48" y2="20" stroke="#334155" stroke-width="2" marker-end="url(#ch9ArrAxis5)"/>
  <line x1="48" y1="208" x2="408" y2="208" stroke="#334155" stroke-width="2" marker-end="url(#ch9ArrAxis5)"/>
  <text x="16" y="114" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 16 114)" text-anchor="middle">ความเข้มข้น (M)</text>
  <text x="228" y="236" font-size="11" font-weight="700" fill="#334155" text-anchor="middle">เวลา (t)</text>

  <!-- Vertical lines t1 & t2 -->
  <line x1="165" y1="26" x2="165" y2="208" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="5 4"/>
  <line x1="295" y1="26" x2="295" y2="208" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="165" y="222" font-size="10.5" font-weight="700" fill="#be123c" text-anchor="middle">t<tspan dy="2" font-size="8">1</tspan><tspan dy="-2"> (เพิ่ม T)</tspan></text>
  <text x="295" y="222" font-size="10.5" font-weight="700" fill="#0f766e" text-anchor="middle">t<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> (สมดุลใหม่, K↓)</tspan></text>

  <!-- NH3 (blue): smooth curve DOWN from 68 to 118 -->
  <path d="M 52 68 L 165 68 C 205 90 245 115 295 118 L 392 118" fill="none" stroke="#2563eb" stroke-width="2.7" stroke-linecap="round"/>
  <!-- H2 (amber): smooth curve UP from 142 to 92 -->
  <path d="M 52 142 L 165 142 C 205 118 245 95 295 92 L 392 92" fill="none" stroke="#d97706" stroke-width="2.7" stroke-linecap="round"/>
  <!-- N2 (red): smooth curve UP from 182 to 156 -->
  <path d="M 52 182 L 165 182 C 205 170 245 158 295 156 L 392 156" fill="none" stroke="#dc2626" stroke-width="2.7" stroke-linecap="round"/>

  <!-- Callout -->
  <text x="174" y="38" font-size="10.5" font-weight="700" fill="#be123c">ค่อยๆ โค้งทุกเส้น (ไม่มีเส้นพุ่งดิ่ง!)</text>

  <!-- Labels -->
  <text x="394" y="87" font-size="11" font-weight="700" fill="#b45309" text-anchor="end">H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> (↑)</tspan></text>
  <text x="394" y="133" font-size="11" font-weight="700" fill="#2563eb" text-anchor="end">NH<tspan dy="2" font-size="8">3</tspan><tspan dy="-2"> (↓)</tspan></text>
  <text x="394" y="151" font-size="11" font-weight="700" fill="#dc2626" text-anchor="end">N<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> (↑)</tspan></text>
</svg>
`;

// 6. Disturbance Graph 4: Effect of Catalyst (Same equilibrium levels, reached faster!)
const CH9_SVG_DIST_CAT = `
<svg viewBox="0 0 430 250" role="img" aria-label="กราฟผลของตัวเร่งปฏิกิริยาต่อสมดุลเคมี">
  <defs>
    <marker id="ch9ArrAxis6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="430" height="250" rx="8" fill="#f8fafc"/>

  <!-- Legend -->
  <rect x="235" y="14" width="180" height="46" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <line x1="246" y1="29" x2="274" y2="29" stroke="#059669" stroke-width="2.6" stroke-dasharray="6 3"/>
  <text x="282" y="33" font-size="10.5" font-weight="700" fill="#065f46">มีตัวเร่ง (สมดุลเร็วขึ้น)</text>
  <line x1="246" y1="48" x2="274" y2="48" stroke="#64748b" stroke-width="2.4"/>
  <text x="282" y="52" font-size="10.5" font-weight="700" fill="#334155">ไม่มีตัวเร่ง (สมดุลช้ากว่า)</text>

  <!-- Axes -->
  <line x1="48" y1="208" x2="48" y2="20" stroke="#334155" stroke-width="2" marker-end="url(#ch9ArrAxis6)"/>
  <line x1="48" y1="208" x2="408" y2="208" stroke="#334155" stroke-width="2" marker-end="url(#ch9ArrAxis6)"/>
  <text x="16" y="114" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 16 114)" text-anchor="middle">ความเข้มข้นผลิตภัณฑ์</text>
  <text x="228" y="236" font-size="11" font-weight="700" fill="#334155" text-anchor="middle">เวลา (t)</text>

  <!-- Time vertical dashed lines -->
  <line x1="158" y1="90" x2="158" y2="208" stroke="#059669" stroke-width="1.5" stroke-dasharray="4 4"/>
  <line x1="268" y1="90" x2="268" y2="208" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4"/>
  <text x="158" y="222" font-size="10.5" font-weight="700" fill="#065f46" text-anchor="middle">t<tspan dy="2" font-size="8">มีตัวเร่ง</tspan></text>
  <text x="268" y="222" font-size="10.5" font-weight="700" fill="#475569" text-anchor="middle">t<tspan dy="2" font-size="8">ไม่มีตัวเร่ง</tspan></text>

  <!-- Uncatalyzed curve (slate) reaches y=90 at x=268 -->
  <path d="M 48 208 C 95 162 170 98 268 90 L 395 90" fill="none" stroke="#64748b" stroke-width="2.6" stroke-linecap="round"/>

  <!-- Catalyzed curve (emerald dashed) reaches SAME y=90 faster at x=158 -->
  <path d="M 48 208 C 72 135 106 94 158 90 L 395 90" fill="none" stroke="#059669" stroke-width="2.8" stroke-dasharray="7 4" stroke-linecap="round"/>

  <circle cx="158" cy="90" r="4" fill="#059669"/>
  <circle cx="268" cy="90" r="4" fill="#64748b"/>

  <!-- Level label -->
  <text x="332" y="81" font-size="10.5" font-weight="700" fill="#0f5e4b" text-anchor="middle">ปริมาณผลิตภัณฑ์สมดุลเท่าเดิม</text>
  <text x="332" y="108" font-size="10" font-weight="600" fill="#475569" text-anchor="middle">(ไม่เปลี่ยนตำแหน่งสมดุลและค่า K)</text>
</svg>
`;

const CH9_HTML = `
<!-- ==================== CHAPTER 9: CHEMICAL EQUILIBRIUM ==================== -->
<div id="view-ch9" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">เคมี ม.5 • บทที่ 9 (เข้มข้นระดับ A-Level)</span>
    <h2>สมดุลเคมี (Chemical Equilibrium)</h2>
    <p>สรุปกระชับเน้นสูตรและกราฟ SVG ครบทุกแบบที่ออกสอบ: <strong>สมดุลไดนามิก</strong>, <strong>ค่าคงที่สมดุล (K<sub>c</sub>, K<sub>p</sub>) และผลหารปฏิกิริยา (Q)</strong>, <strong>ตาราง ร–ป–ส</strong> และ <strong>หลักของเลอชาเตอลิเอพร้อมกราฟรบกวนสมดุล</strong></p>
  </section>

  <!-- ==================== 9.1 EQUILIBRIUM STATE ==================== -->
  <section class="card" id="sec-ch9-state">
    <div class="section-title">
      <div class="section-num">9.1</div>
      <h3>สภาวะสมดุล (Equilibrium State) และกราฟเข้าสู่สมดุล</h3>
    </div>

    <div class="ch9-eq-box">
      <div class="ch9-eq-row highlight">
        <span>⚖️ <strong>เงื่อนไขสมดุลไดนามิก (Dynamic Equilibrium):</strong></span>
        <span>ต้องเกิดใน <strong>ระบบปิด</strong> และเป็น <strong>ปฏิกิริยาผันกลับได้ (⇌)</strong> โดย ณ สมดุล <strong>R<sub>ไปข้างหน้า</sub> = R<sub>ย้อนกลับ</sub> ≠ 0</strong></span>
      </div>
      <div class="ch9-eq-row">
        <span>• <strong>สมบัติมหภาคคงที่:</strong></span>
        <span>ความเข้มข้น ความดัน สี และอุณหภูมิของทุกสาร <strong>คงที่ตลอดเวลา</strong> (แต่ความเข้มข้นสารตั้งต้นและผลิตภัณฑ์ <strong>ไม่จำเป็นต้องเท่ากัน</strong> และปฏิกิริยายังดำเนินต่อตลอดเวลาไม่หยุดนิ่ง)</span>
      </div>
    </div>

    <h4>กราฟการเข้าสู่สมดุล (อัตราการเกิดปฏิกิริยา vs ความเข้มข้น)</h4>
    <div class="ch9-svg-grid">
      <div class="ch9-svg-card">
        <div class="ch9-svg-title">
          <span>📉 กราฟอัตราการเกิดปฏิกิริยากับเวลา</span>
          <span class="pill green">R<sub>หน้า</sub> = R<sub>ย้อน</sub></span>
        </div>
        ${CH9_SVG_RATE}
        <p class="ch9-svg-caption">เมื่อเวลาผ่านไป R<sub>หน้า</sub> ลดลง และ R<sub>ย้อน</sub> เพิ่มขึ้น จนเส้นทั้งสองมา <strong>บรรจบเป็นเส้นเดียวกัน</strong> ที่เวลา t<sub>eq</sub></p>
      </div>

      <div class="ch9-svg-card">
        <div class="ch9-svg-title">
          <span>📊 กราฟความเข้มข้นกับเวลา</span>
          <span class="pill blue">คงที่ แต่ไม่จำเป็นต้องเท่ากัน</span>
        </div>
        ${CH9_SVG_CONC}
        <p class="ch9-svg-caption">ความเข้มข้นสารตั้งต้นลดลง ผลิตภัณฑ์เพิ่มขึ้น จนตั้งแต่เวลา t<sub>eq</sub> เป็นต้นไป <strong>ทุกเส้นขนานกับแกนเวลา</strong></p>
      </div>
    </div>
  </section>

  <!-- ==================== 9.2 EQUILIBRIUM CONSTANT ==================== -->
  <section class="card" id="sec-ch9-k">
    <div class="section-title">
      <div class="section-num">9.2</div>
      <h3>ค่าคงที่สมดุล (K<sub>c</sub>, K<sub>p</sub>), ผลหารปฏิกิริยา (Q) และตาราง ร–ป–ส</h3>
    </div>

    <h4>1. นิพจน์ค่าคงที่สมดุล (K<sub>c</sub>) และความสัมพันธ์กับ K<sub>p</sub></h4>
    <p>สำหรับปฏิกิริยาที่ดุลแล้ว <strong>aA(g) + bB(g) ⇌ cC(g) + dD(g)</strong> ที่อุณหภูมิคงที่:</p>

    <div class="ch9-eq-box">
      <div class="ch9-eq-row highlight">
        <span>🔑 <strong>ค่าคงที่สมดุลจากความเข้มข้น (K<sub>c</sub>):</strong></span>
        <span><strong>K<sub>c</sub></strong> =</span>
        <span class="ch9-frac">
          <span class="ch9-num">[C]<sup>c</sup> [D]<sup>d</sup></span>
          <span class="ch9-den">[A]<sup>a</sup> [B]<sup>b</sup></span>
        </span>
        <span class="pill amber">ห้ามใส่ของแข็ง (s) และของเหลวบริสุทธิ์ (l)</span>
      </div>
      <div class="ch9-eq-row">
        <span>• <strong>ค่าคงที่สมดุลจากความดันย่อย (K<sub>p</sub> — เฉพาะแก๊ส):</strong></span>
        <span><strong>K<sub>p</sub></strong> =</span>
        <span class="ch9-frac">
          <span class="ch9-num">(P<sub>C</sub>)<sup>c</sup> (P<sub>D</sub>)<sup>d</sup></span>
          <span class="ch9-den">(P<sub>A</sub>)<sup>a</sup> (P<sub>B</sub>)<sup>b</sup></span>
        </span>
        <span>&nbsp;|&nbsp; <strong>สูตรเชื่อม K<sub>p</sub> กับ K<sub>c</sub> (A-Level):</strong></span>
        <span><strong>K<sub>p</sub> = K<sub>c</sub> (RT)<sup>Δn</sup></strong></span>
      </div>
      <div class="ch9-eq-row">
        <span>• <strong>โดย Δn</strong> = (ผลรวมเลขดุลแก๊สฝั่งผลิตภัณฑ์) − (ผลรวมเลขดุลแก๊สฝั่งสารตั้งต้น) &nbsp;|&nbsp; <strong>R = 0.0821</strong> &nbsp;|&nbsp; ถ้า Δn = 0 จะได้ <strong>K<sub>p</sub> = K<sub>c</sub></strong></span>
      </div>
      <div class="ch9-eq-row">
        <span>• <strong>การแปลความหมายขนาดของ K:</strong></span>
        <span><strong>K &gt;&gt; 1</strong> (เกิดผลิตภัณฑ์มาก) &nbsp;|&nbsp; <strong>K &lt;&lt; 1</strong> (เหลือสารตั้งต้นมาก เกิดปฏิกิริยาไปข้างหน้าน้อย)</span>
      </div>
    </div>

    <h4>2. กฎการดัดแปลงสมการเคมีกับค่า K &amp; การทำนายทิศทางด้วยค่า Q</h4>
    <div class="ch9-formula-grid">
      <div class="ch9-fcard">
        <h5>กลับสมการ (หน้า ⇄ หลัง)</h5>
        <div class="ch9-fmain">K<sub>ใหม่</sub> = <span class="ch9-frac"><span class="ch9-num">1</span><span class="ch9-den">K<sub>เดิม</sub></span></span></div>
        <p>เมื่อสลับฝั่งสารตั้งต้นกับผลิตภัณฑ์ ค่า K จะกลับเศษเป็นส่วน</p>
      </div>
      <div class="ch9-fcard blue">
        <h5>คูณสมการทั้งสมการด้วยเลข n</h5>
        <div class="ch9-fmain">K<sub>ใหม่</sub> = (K<sub>เดิม</sub>)<sup>n</sup></div>
        <p>เช่น คูณ 2 ยกกำลัง 2 &nbsp;|&nbsp; หาร 2 (คูณ 1/2) ถอดรากที่สอง (<span style="font-weight:700;">√K</span>)</p>
      </div>
      <div class="ch9-fcard amber">
        <h5>รวมสมการหลายขั้นเข้าด้วยกัน</h5>
        <div class="ch9-fmain">K<sub>รวม</sub> = K<sub>1</sub> × K<sub>2</sub> × ...</div>
        <p>นำสมการย่อยมาบวกกัน ให้นำค่า K มา <strong>คูณกัน</strong> (หากลบสมการ ให้นำมาหารกัน)</p>
      </div>
      <div class="ch9-fcard purple">
        <h5>ผลหารปฏิกิริยา (Q) เทียบ K</h5>
        <ul>
          <li><strong>Q &lt; K</strong> → เลื่อน <strong>ไปข้างหน้า (→)</strong> สร้างผลิตภัณฑ์เพิ่ม</li>
          <li><strong>Q = K</strong> → ระบบ <strong>อยู่ในภาวะสมดุลแล้ว</strong></li>
          <li><strong>Q &gt; K</strong> → เลื่อน <strong>ย้อนกลับ (←)</strong> สร้างสารตั้งต้นเพิ่ม</li>
        </ul>
      </div>
    </div>

    <div class="ch9-work-box">
      <div class="ch9-work-header">
        <div class="ch9-work-title">🧮 ตัวอย่าง A-Level 9.1: คำนวณ K<sub>c</sub> ด้วยตาราง ร–ป–ส (ICE Table)</div>
        <button type="button" class="ch9-toggle-btn" onclick="ch9ToggleSolution(this, 'ch9SolICE')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">บรรจุแก๊ส CO 0.40 mol และ H<sub>2</sub>O(g) 0.40 mol ในภาชนะปิดปริมาตร 2.0 dm<sup>3</sup> เมื่อเข้าสู่สมดุลตามสมการ <strong>CO(g) + H<sub>2</sub>O(g) ⇌ CO<sub>2</sub>(g) + H<sub>2</sub>(g)</strong> พบว่าเกิดแก๊ส CO<sub>2</sub> เท่ากับ 0.30 mol จงคำนวณค่าคงที่สมดุล <strong>K<sub>c</sub></strong></p>
      <div class="ch9-solution-body" id="ch9SolICE">
        <div class="ch9-sol-step">1. แปลงเป็นความเข้มข้นเริ่มต้น (หารด้วยปริมาตร 2.0 dm<sup>3</sup>): &nbsp; [CO]<sub>เริ่มต้น</sub> = 0.20 M, [H<sub>2</sub>O]<sub>เริ่มต้น</sub> = 0.20 M และที่สมดุล [CO<sub>2</sub>] = 0.30 ÷ 2.0 = <strong>0.15 M</strong></div>
        <div class="ch9-sol-step">2. สร้างตาราง <strong>ร–ป–ส</strong> (หน่วย mol/dm<sup>3</sup>):
          <table class="ch9-mini-table">
            <thead>
              <tr><th>สถานะ</th><th>CO(g)</th><th>H<sub>2</sub>O(g)</th><th>CO<sub>2</sub>(g)</th><th>H<sub>2</sub>(g)</th></tr>
            </thead>
            <tbody>
              <tr><td>เริ่มต้น (ร)</td><td>0.20</td><td>0.20</td><td>0</td><td>0</td></tr>
              <tr><td>เปลี่ยนแปลง (ป)</td><td>−0.15</td><td>−0.15</td><td>+0.15</td><td>+0.15</td></tr>
              <tr><td>สมดุล (ส)</td><td><strong>0.05</strong></td><td><strong>0.05</strong></td><td><strong>0.15</strong></td><td><strong>0.15</strong></td></tr>
            </tbody>
          </table>
        </div>
        <div class="ch9-sol-step">3. แทนค่าความเข้มข้น ณ สมดุลลงในสูตร K<sub>c</sub>:<br>
          K<sub>c</sub> = <span class="ch9-frac"><span class="ch9-num">[CO<sub>2</sub>][H<sub>2</sub>]</span><span class="ch9-den">[CO][H<sub>2</sub>O]</span></span>
          = <span class="ch9-frac"><span class="ch9-num">(0.15)(0.15)</span><span class="ch9-den">(0.05)(0.05)</span></span>
          = 3 × 3 = <strong>9.0</strong>
        </div>
      </div>
    </div>

    <div class="ch9-work-box">
      <div class="ch9-work-header">
        <div class="ch9-work-title">🧮 ตัวอย่าง A-Level 9.2: ดัดแปลงสมการหา K<sub>รวม</sub> และคำนวณ K<sub>p</sub></div>
        <button type="button" class="ch9-toggle-btn" onclick="ch9ToggleSolution(this, 'ch9SolManip')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">ที่อุณหภูมิ 500 K กำหนดให้:<br>
        (1) A(g) + B(g) ⇌ C(g) &nbsp;&nbsp; K<sub>1</sub> = 4.0<br>
        (2) 2D(g) ⇌ 2C(g) &nbsp;&nbsp; K<sub>2</sub> = 16.0<br>
        จงหาค่า <strong>K<sub>c</sub></strong> และ <strong>K<sub>p</sub></strong> ของปฏิกิริยา <strong>A(g) + B(g) ⇌ D(g)</strong> (กำหนด R = 0.0821)</p>
      <div class="ch9-solution-body" id="ch9SolManip">
        <div class="ch9-sol-step">1. ดัดแปลงสมการ (2) ให้เหลือ D(g) ฝั่งขวา 1 โมล (กลับสมการและคูณ 1/2):<br>
          C(g) ⇌ D(g) &nbsp;⇒&nbsp; K<sub>2</sub>' = (<span class="ch9-frac"><span class="ch9-num">1</span><span class="ch9-den">16.0</span></span>)<sup>1/2</sup> = <span class="ch9-frac"><span class="ch9-num">1</span><span class="ch9-den">4.0</span></span> = <strong>0.25</strong>
        </div>
        <div class="ch9-sol-step">2. นำสมการ (1) บวกกับสมการใหม่ (C ตัด C):<br>
          K<sub>c</sub> = K<sub>1</sub> × K<sub>2</sub>' = 4.0 × 0.25 = <strong>1.0</strong>
        </div>
        <div class="ch9-sol-step">3. หา K<sub>p</sub> จาก K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup> โดย Δn = 1 − (1 + 1) = <strong>−1</strong>:<br>
          K<sub>p</sub> = 1.0 × (0.0821 × 500)<sup>−1</sup> = <span class="ch9-frac"><span class="ch9-num">1</span><span class="ch9-den">41.05</span></span> ≈ <strong>0.0244</strong>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== 9.3 LE CHATELIER & DISTURBANCE GRAPHS ==================== -->
  <section class="card" id="sec-ch9-factors">
    <div class="section-title">
      <div class="section-num">9.3</div>
      <h3>หลักของเลอชาเตอลิเอและกราฟรบกวนสมดุล (ครบทั้ง 4 แบบ)</h3>
    </div>

    <p><strong>หลักของเลอชาเตอลิเอ (Le Chatelier's Principle):</strong> เมื่อระบบที่อยู่ในสมดุลถูกรบกวน ระบบจะปรับตัวไปในทิศทางที่ <strong>ลดผลของการรบกวนนั้น</strong> จนเข้าสู่สมดุลใหม่</p>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>การรบกวนสมดุล</th>
            <th>ทิศทางการปรับตัวของสมดุล</th>
            <th>ลักษณะกราฟที่จุดรบกวน (t<sub>1</sub>)</th>
            <th>ผลต่อค่า K</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. ความเข้มข้น</strong><br>(เติม/ดึงสาร (aq),(g))</td>
            <td>เติมฝั่งไหน → หนีไปฝั่งตรงข้าม<br>ดึงฝั่งไหนออก → วิ่งมาทดแทนฝั่งนั้น</td>
            <td><strong>พุ่งดิ่งขึ้น/ลงเฉพาะสารที่เติม–ดึง 1 เส้น</strong> (ตัวอื่นค่อยๆ โค้ง)</td>
            <td><strong>คงเดิม</strong></td>
          </tr>
          <tr>
            <td><strong>2. ความดัน / ปริมาตร</strong><br>(เฉพาะระบบที่มีแก๊ส)</td>
            <td>เพิ่ม P (ลด V) → ไปฝั่ง <strong>โมลแก๊สน้อยกว่า</strong><br>ลด P (เพิ่ม V) → ไปฝั่ง <strong>โมลแก๊สมากกว่า</strong></td>
            <td><strong>พุ่งดิ่งขึ้น/ลงพร้อมกันทุกแก๊ส</strong> (หาก Δn<sub>แก๊ส</sub> = 0 สมดุลไม่เลื่อน)</td>
            <td><strong>คงเดิม</strong></td>
          </tr>
          <tr>
            <td><strong>3. อุณหภูมิ (T)</strong></td>
            <td>เพิ่ม T → เลื่อนไปทาง <strong>ดูดความร้อน</strong><br>ลด T → เลื่อนไปทาง <strong>คายความร้อน</strong></td>
            <td><strong>ไม่มีเส้นพุ่งดิ่งเลย!</strong> ทุกเส้นค่อยๆ โค้งเปลี่ยนอย่างต่อเนื่อง</td>
            <td><strong>เปลี่ยนค่า K!</strong><br>(ดูด: T↑ K↑ • คาย: T↑ K↓)</td>
          </tr>
          <tr>
            <td><strong>4. ตัวเร่งปฏิกิริยา</strong></td>
            <td><strong>ไม่เลื่อนสมดุล</strong> (เร่ง R<sub>หน้า</sub> และ R<sub>ย้อน</sub> เท่ากัน)</td>
            <td>เข้าสู่ระดับความเข้มข้นเดิม แต่ <strong>ใช้เวลาน้อยลง</strong></td>
            <td><strong>คงเดิม</strong></td>
          </tr>
        </tbody>
      </table>
    </div>

    <h4>กราฟ SVG รบกวนสมดุลครบทั้ง 4 แบบ (อ้างอิง: N<sub>2</sub>(g) + 3H<sub>2</sub>(g) ⇌ 2NH<sub>3</sub>(g), คายความร้อน ΔH &lt; 0)</h4>
    <div class="ch9-svg-grid">
      <div class="ch9-svg-card">
        <div class="ch9-svg-title">
          <span>🧪 1. รบกวนด้วยความเข้มข้น (เติม N<sub>2</sub>)</span>
          <span class="pill amber">พุ่งดิ่ง 1 เส้น • K เดิม</span>
        </div>
        ${CH9_SVG_DIST_CONC}
        <p class="ch9-svg-caption">เติม N<sub>2</sub> ที่ t<sub>1</sub> → เส้น N<sub>2</sub> พุ่งดิ่งขึ้นตัวเดียว จากนั้นระบบปรับไปทางขวา ทำให้ N<sub>2</sub> และ H<sub>2</sub> ค่อยๆ ลด ส่วน NH<sub>3</sub> เพิ่มขึ้น</p>
      </div>

      <div class="ch9-svg-card">
        <div class="ch9-svg-title">
          <span>🎈 2. รบกวนด้วยความดัน (เพิ่ม P / ลด V)</span>
          <span class="pill blue">พุ่งดิ่งทุกแก๊ส • K เดิม</span>
        </div>
        ${CH9_SVG_DIST_PRESS}
        <p class="ch9-svg-caption">ลดปริมาตรที่ t<sub>1</sub> → ความเข้มข้นแก๊สทุกชนิดพุ่งขึ้นพร้อมกัน จากนั้นระบบปรับไปฝั่งโมลแก๊สน้อยกว่า (4 mol → 2 mol) NH<sub>3</sub> จึงโค้งขึ้นต่อ</p>
      </div>

      <div class="ch9-svg-card">
        <div class="ch9-svg-title">
          <span>🌡️ 3. รบกวนด้วยอุณหภูมิ (เพิ่ม T)</span>
          <span class="pill">ไม่มีเส้นพุ่งดิ่ง • K ลดลง</span>
        </div>
        ${CH9_SVG_DIST_TEMP}
        <p class="ch9-svg-caption">ปฏิกิริยาคายความร้อน เมื่อเพิ่ม T ระบบปรับย้อนกลับ (ดูดความร้อน) ทำให้ NH<sub>3</sub> ค่อยๆ โค้งลด ส่วน N<sub>2</sub>, H<sub>2</sub> ค่อยๆ โค้งเพิ่ม ค่า K ลดลง</p>
      </div>

      <div class="ch9-svg-card">
        <div class="ch9-svg-title">
          <span>⚡ 4. การเติมตัวเร่งปฏิกิริยา (Catalyst)</span>
          <span class="pill green">สมดุลเร็วขึ้น • K เดิม</span>
        </div>
        ${CH9_SVG_DIST_CAT}
        <p class="ch9-svg-caption">ตัวเร่งลด E<sub>a</sub> ทั้งไปข้างหน้าและย้อนกลับเท่ากัน ทำให้เข้าสู่สมดุลเร็วขึ้น (t<sub>มีตัวเร่ง</sub> &lt; t<sub>ไม่มีตัวเร่ง</sub>) แต่ความเข้มข้นสมดุลเท่าเดิมทุกประการ</p>
      </div>
    </div>

    <div class="callout warn">
      <strong>⚠️ จุดหลอกยอดฮิตในข้อสอบ A-Level:</strong><br>
      • <strong>การเติมของแข็ง (s) หรือของเหลวบริสุทธิ์ (l)</strong> ไม่ทำให้ความเข้มข้นเปลี่ยน → <strong>ไม่รบกวนสมดุล</strong><br>
      • <strong>การเติมแก๊สเฉื่อย (เช่น He, Ar)</strong> หาก <strong>ปริมาตรคงที่</strong> ความดันย่อยของแก๊สในปฏิกิริยาไม่เปลี่ยน → <strong>สมดุลไม่เลื่อน</strong> (แต่ถ้าเติมที่ <em>ความดันรวมคงที่</em> ปริมาตรจะขยายตัว ทำให้สมดุลเลื่อนไปฝั่งโมลแก๊สมากกว่า)<br>
      • <strong>อุณหภูมิเป็นปัจจัยเดียวเท่านั้น</strong> ที่ทำให้ค่าคงที่สมดุล <strong>K</strong> เปลี่ยนแปลงได้!
    </div>

    <div class="ch9-work-box">
      <div class="ch9-work-header">
        <div class="ch9-work-title">🧮 ตัวอย่าง A-Level 9.3: วิเคราะห์ทิศทางสมดุลและผลต่อค่า K</div>
        <button type="button" class="ch9-toggle-btn" onclick="ch9ToggleSolution(this, 'ch9SolLeChat')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">พิจารณาสมดุลดูดความร้อน: <strong>CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g)</strong> (ΔH &gt; 0) หากดำเนินการต่อไปนี้จะส่งผลต่อ <strong>ปริมาณแก๊ส CO<sub>2</sub></strong> และ <strong>ค่า K<sub>c</sub></strong> อย่างไร?<br>
        (ก) เติมผง CaCO<sub>3</sub>(s) เพิ่มลงไป &nbsp;|&nbsp; (ข) เพิ่มอุณหภูมิ &nbsp;|&nbsp; (ค) ลดปริมาตรภาชนะที่อุณหภูมิคงที่</p>
      <div class="ch9-solution-body" id="ch9SolLeChat">
        <div class="ch9-sol-step">• <strong>(ก) เติม CaCO<sub>3</sub>(s):</strong> เป็นของแข็ง ไม่ปรากฏในนิพจน์ K<sub>c</sub> = [CO<sub>2</sub>] ⇒ <strong>สมดุลไม่เลื่อน, CO<sub>2</sub> เท่าเดิม, K<sub>c</sub> คงเดิม</strong></div>
        <div class="ch9-sol-step">• <strong>(ข) เพิ่มอุณหภูมิ:</strong> ปฏิกิริยาดูดความร้อน (ΔH &gt; 0) เพิ่ม T สมดุลเลื่อนไปข้างหน้า (→) ⇒ <strong>CO<sub>2</sub> เพิ่มขึ้น และ K<sub>c</sub> เพิ่มขึ้น</strong></div>
        <div class="ch9-sol-step">• <strong>(ค) ลดปริมาตร (เพิ่ม P):</strong> สมดุลเลื่อนย้อนกลับไปฝั่งโมลแก๊สน้อยกว่า (1 mol → 0 mol) เพื่อลดจำนวนโมล CO<sub>2</sub> ⇒ <strong>จำนวนโมล CO<sub>2</sub> ลดลง แต่ความเข้มข้น [CO<sub>2</sub>] ที่สมดุลใหม่จะกลับมาเท่าเดิมเพราะ K<sub>c</sub> = [CO<sub>2</sub>] คงเดิมที่ T คงที่!</strong></div>
      </div>
    </div>
  </section>

  <!-- ==================== 9.4 APPLICATIONS ==================== -->
  <section class="card" id="sec-ch9-app">
    <div class="section-title">
      <div class="section-num">9.4</div>
      <h3>สมดุลเคมีในสิ่งมีชีวิต สิ่งแวดล้อม และอุตสาหกรรม</h3>
    </div>

    <div class="ch9-formula-grid">
      <div class="ch9-fcard">
        <h5>🩸 การลำเลียง O<sub>2</sub> ในเลือด</h5>
        <p><strong>Hb + 4O<sub>2</sub> ⇌ Hb(O<sub>2</sub>)<sub>4</sub></strong><br>
        ที่ปอดมี O<sub>2</sub> สูง สมดุลเลื่อนขวาจับ O<sub>2</sub>; ที่เนื้อเยื่อมี O<sub>2</sub> ต่ำ สมดุลเลื่อนซ้ายปล่อย O<sub>2</sub> (หากสูดดม CO จะแย่งจับ Hb แน่นกว่า O<sub>2</sub> มาก ทำให้ขาดออกซิเจน)</p>
      </div>
      <div class="ch9-fcard blue">
        <h5>🪨 การเกิดหินงอก–หินย้อย</h5>
        <p><strong>CaCO<sub>3</sub>(s) + H<sub>2</sub>O(l) + CO<sub>2</sub>(g) ⇌ Ca<sup>2+</sup>(aq) + 2HCO<sub>3</sub><sup>−</sup>(aq)</strong><br>
        น้ำฝนที่มี CO<sub>2</sub> สูงละลายหินปูน (เลื่อนขวา) เมื่อหยดลงถ้ำและ CO<sub>2</sub> ระเหยออก สมดุลเลื่อนซ้ายตกตะกอน CaCO<sub>3</sub> เป็นหินงอกหินย้อย</p>
      </div>
      <div class="ch9-fcard amber">
        <h5>🏭 กระบวนการฮาเบอร์–บอช (ผลิต NH<sub>3</sub>)</h5>
        <p><strong>N<sub>2</sub>(g) + 3H<sub>2</sub>(g) ⇌ 2NH<sub>3</sub>(g)</strong> (คายความร้อน)<br>
        เพิ่มผลผลิตโดยใช้ <strong>ความดันสูง</strong>, <strong>ดึง NH<sub>3</sub> ออกต่อเนื่อง</strong>, <strong>อุณหภูมิปานกลาง (~450 °C)</strong> เพื่อไม่ให้ช้าเกินไป และใช้ <strong>ตัวเร่งเหล็ก (Fe)</strong></p>
      </div>
      <div class="ch9-fcard purple">
        <h5>⚗️ กระบวนการคอนแทคต์ (ผลิต H<sub>2</sub>SO<sub>4</sub>)</h5>
        <p><strong>2SO<sub>2</sub>(g) + O<sub>2</sub>(g) ⇌ 2SO<sub>3</sub>(g)</strong> (คายความร้อน)<br>
        ใช้ <strong>ตัวเร่ง V<sub>2</sub>O<sub>5</sub></strong>, อุณหภูมิ ~450 °C และเติม O<sub>2</sub> (อากาศ) มากเกินพอเพื่อผลักสมดุลไปทางขวาให้ได้แก๊ส SO<sub>3</sub> สูงสุด</p>
      </div>
    </div>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== HELPER ====================
function ch9ToggleSolution(btn, bodyId) {
  const body = document.getElementById(bodyId);
  if (!body) return;
  const isOpen = body.classList.toggle('open');
  btn.textContent = isOpen ? '🙈 ซ่อนวิธีทำ' : '👁️ แสดงวิธีทำ';
}

// ==================== REGISTER CHAPTER 9 ====================
registerChapter({
  id: 'ch9',
  subNavHtml: CH9_SUBNAV_HTML,
  contentHtml: CH9_HTML,
  init() {
    injectChapter9Styles();
  }
});
