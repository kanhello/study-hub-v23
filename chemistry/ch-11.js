// ==================== CHAPTER 11: ELECTROCHEMISTRY (A-LEVEL EDITION + INTERACTIVE LABS) ====================
const CH11_EXTRA_CSS = `
  /* Typography & Chemical Formula Polish */
  #view-ch11 p, #view-ch11 li {
    line-height: 1.72;
  }
  #view-ch11 em {
    font-style: normal;
  }
  #view-ch11 sup, #view-ch11 sub {
    line-height: 0;
    font-size: 0.74em;
  }
  #view-ch11 h4 {
    margin: 22px 0 10px;
    padding-bottom: 5px;
    border-bottom: 1.5px solid #e2e8f0;
    color: #0f5e4b;
    font-size: 1.02rem;
  }
  #view-ch11 h4:first-of-type {
    margin-top: 8px;
  }

  /* Pure HTML/CSS Inline Fraction */
  .ch11-frac {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: middle;
    margin: 2px 5px;
    line-height: 1.32;
    font-size: 0.94em;
    font-weight: 600;
  }
  .ch11-frac .ch11-num {
    padding: 0 7px 3px;
    border-bottom: 1.5px solid currentColor;
    text-align: center;
  }
  .ch11-frac .ch11-den {
    padding: 3px 7px 0;
    text-align: center;
  }

  /* Formula Box */
  .ch11-eq-box {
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
    gap: 14px;
    overflow-x: auto;
  }
  .ch11-eq-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    line-height: 1.85;
    padding-bottom: 12px;
    border-bottom: 1px dashed #dde5ed;
  }
  .ch11-eq-row:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }
  .ch11-eq-row.highlight {
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    border-radius: 8px;
    padding: 12px 14px;
  }

  /* Formula Cards */
  .ch11-formula-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(245px, 1fr));
    gap: 14px;
    margin: 12px 0 16px;
  }
  .ch11-fcard {
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-top: 4px solid #188C6F;
    border-radius: 10px;
    padding: 14px 16px;
  }
  .ch11-fcard.blue   { border-top-color: #2563eb; }
  .ch11-fcard.amber  { border-top-color: #d97706; }
  .ch11-fcard.purple { border-top-color: #7c3aed; }
  .ch11-fcard.rose   { border-top-color: #e11d48; }
  .ch11-fcard h5 {
    margin: 0 0 8px;
    font-size: 0.96rem;
    color: #0f172a;
  }
  .ch11-fcard .ch11-fmain {
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, -apple-system, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 0.96rem;
    font-weight: 700;
    color: #0f5e4b;
    margin: 8px 0 10px;
    line-height: 1.8;
  }
  .ch11-fcard p, .ch11-fcard li {
    margin: 4px 0 0;
    font-size: 0.87rem;
    color: #334155;
  }
  .ch11-fcard ul {
    margin: 6px 0 0;
    padding-left: 18px;
  }

  /* SVG Diagram Grid & Cards */
  .ch11-svg-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 14px;
    margin: 14px 0 18px;
  }
  .ch11-svg-card {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 12px;
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ch11-svg-title {
    font-size: 0.93rem;
    font-weight: 700;
    color: #0f172a;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .ch11-svg-card svg {
    width: 100%;
    height: auto;
    display: block;
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, sans-serif;
  }
  .ch11-svg-caption {
    font-size: 0.83rem;
    color: #475569;
    line-height: 1.65;
    margin: 0;
  }

  /* Collapsible Worked Example */
  .ch11-work-box {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 10px;
    padding: 14px 18px;
    margin: 14px 0;
  }
  .ch11-work-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ch11-work-title {
    font-size: 0.94rem;
    font-weight: 700;
    color: #0f5e4b;
  }
  .ch11-toggle-btn {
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
  .ch11-toggle-btn:hover {
    background: #188C6F;
    color: #ffffff;
  }
  .ch11-solution-body {
    display: none;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1.5px dashed #cbd5e1;
    font-size: 0.91rem;
    color: #1e293b;
  }
  .ch11-solution-body.open {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .ch11-sol-step {
    line-height: 1.85;
  }

  /* ==================== INTERACTIVE LAB STYLES ==================== */
  .ch11-sim-box {
    background: linear-gradient(180deg, #f8fbfa 0%, #ffffff 100%);
    border: 1.5px solid #b7dfd4;
    border-radius: 14px;
    padding: 18px 20px;
    margin: 16px 0;
  }
  .ch11-sim-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
    padding-bottom: 10px;
    border-bottom: 1.5px solid #dce7e3;
  }
  .ch11-sim-header h4 {
    margin: 0 !important;
    padding: 0 !important;
    border: none !important;
    font-size: 1.02rem;
    color: #0f5e4b;
  }
  .ch11-controls-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 12px;
    margin-bottom: 14px;
  }
  .ch11-ctrl {
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 0.85rem;
    color: #334155;
    font-weight: 600;
  }
  .ch11-ctrl select {
    padding: 8px 10px;
    border: 1.5px solid #cbd5e1;
    border-radius: 8px;
    font-family: inherit;
    font-size: 0.88rem;
    color: #0f172a;
    background: #ffffff;
  }
  .ch11-quick-btns {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 8px 0 14px;
  }
  .ch11-qbtn {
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
  .ch11-qbtn:hover {
    border-color: #188C6F;
    background: #ecfdf5;
    color: #0f5e4b;
  }
  .ch11-diagram-stage {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 12px;
    padding: 12px;
    margin-bottom: 12px;
  }
  .ch11-diagram-stage svg {
    width: 100%;
    height: auto;
    display: block;
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, sans-serif;
  }
  .ch11-metrics {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 10px;
    margin-top: 10px;
  }
  .ch11-metric-card {
    background: #f8fafc;
    border: 1px solid #dbe4ec;
    border-radius: 10px;
    padding: 10px 12px;
    font-variant-numeric: tabular-nums;
  }
  .ch11-metric-label {
    font-size: 0.77rem;
    color: #64748b;
    font-weight: 600;
  }
  .ch11-metric-val {
    font-size: 1.02rem;
    font-weight: 700;
    color: #0f5e4b;
    margin-top: 3px;
  }
  .ch11-eq-summary {
    margin-top: 12px;
    padding: 12px 14px;
    border-radius: 10px;
    background: #f0fdf4;
    border: 1px solid #bbf7d0;
    color: #064e3b;
    font-size: 0.89rem;
    line-height: 1.8;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .ch11-eq-summary.warn {
    background: #fffbeb;
    border-color: #fde68a;
    color: #92400e;
  }
`;

function injectChapter11Styles() {
  if (document.getElementById('ch11-extra-styles')) return;
  const style = document.createElement('style');
  style.id = 'ch11-extra-styles';
  style.textContent = CH11_EXTRA_CSS;
  document.head.appendChild(style);
}

const CH11_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch11">
  <a href="#sec-ch11-redox" onclick="closeSidebarMobile()">11.1 เลขออกซิเดชันและปฏิกิริยารีดอกซ์</a>
  <a href="#sec-ch11-balance" onclick="closeSidebarMobile()">11.2 การดุลสมการรีดอกซ์ (กรด / เบส)</a>
  <a href="#sec-ch11-galvanic" onclick="closeSidebarMobile()">11.3 เซลล์กัลวานิกและศักย์ไฟฟ้า (E°)</a>
  <a href="#sec-ch11-galv-sim" onclick="closeSidebarMobile()">11.4 แล็บจำลอง 1: สร้างเซลล์กัลวานิก</a>
  <a href="#sec-ch11-electrolytic" onclick="closeSidebarMobile()">11.5 เซลล์อิเล็กโทรไลต์และการชุบโลหะ</a>
  <a href="#sec-ch11-elec-sim" onclick="closeSidebarMobile()">11.6 แล็บจำลอง 2: แยกสารละลายด้วยไฟฟ้า</a>
  <a href="#sec-ch11-tech" onclick="closeSidebarMobile()">11.7 แบตเตอรี่ เซลล์เชื้อเพลิง และสนิมเหล็ก</a>
</nav>
`;

// ==================== STATIC SVG DIAGRAMS ====================

// SVG 1: Galvanic Cell (Zn | Zn2+ || Cu2+ | Cu)
const CH11_SVG_GALVANIC = `
<svg viewBox="0 0 460 255" role="img" aria-label="แผนภาพเซลล์กัลวานิกมาตรฐาน Zn-Cu">
  <defs>
    <marker id="ch11ArrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="ch11ArrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="ch11ArrGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="460" height="255" rx="8" fill="#f8fafc"/>

  <!-- Top Wire & Voltmeter -->
  <polyline points="92,102 92,34 202,34" fill="none" stroke="#334155" stroke-width="2.2"/>
  <polyline points="258,34 368,34 368,102" fill="none" stroke="#334155" stroke-width="2.2"/>
  <circle cx="230" cy="34" r="24" fill="#ffffff" stroke="#0f766e" stroke-width="2.4"/>
  <text x="230" y="31" font-size="10.5" font-weight="700" fill="#0f5e4b" text-anchor="middle">1.10 V</text>
  <text x="230" y="43" font-size="8.5" font-weight="600" fill="#64748b" text-anchor="middle">โวลต์มิเตอร์</text>

  <!-- Electron flow arrows -->
  <line x1="112" y1="24" x2="184" y2="24" stroke="#2563eb" stroke-width="2" marker-end="url(#ch11ArrBlue)"/>
  <text x="148" y="17" font-size="9.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">กระแส e⁻ ไหล</text>
  <line x1="276" y1="24" x2="348" y2="24" stroke="#2563eb" stroke-width="2" marker-end="url(#ch11ArrBlue)"/>
  <text x="312" y="17" font-size="9.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">e⁻ เข้าแคโทด</text>

  <!-- Left Beaker (Anode: Zn) -->
  <rect x="34" y="138" width="116" height="84" rx="4" fill="#e2e8f0" opacity="0.65"/>
  <path d="M 32 108 L 32 220 C 32 223 35 225 39 225 L 145 225 C 149 225 152 223 152 220 L 152 108" fill="none" stroke="#475569" stroke-width="2"/>
  <!-- Zn electrode -->
  <rect x="81" y="92" width="22" height="106" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
  <text x="92" y="150" font-size="10.5" font-weight="700" fill="#ffffff" text-anchor="middle">Zn</text>
  <text x="64" y="84" font-size="10" font-weight="700" fill="#dc2626" text-anchor="middle">แอโนด (−)</text>
  <text x="92" y="213" font-size="9.5" font-weight="700" fill="#334155" text-anchor="middle">Zn²⁺ เพิ่มขึ้น (กร่อน)</text>
  <text x="92" y="242" font-size="9.5" font-weight="700" fill="#0f172a" text-anchor="middle">Zn → Zn²⁺ + 2e⁻</text>

  <!-- Right Beaker (Cathode: Cu) -->
  <rect x="310" y="138" width="116" height="84" rx="4" fill="#bae6fd" opacity="0.72"/>
  <path d="M 308 108 L 308 220 C 308 223 311 225 315 225 L 421 225 C 425 225 428 223 428 220 L 428 108" fill="none" stroke="#475569" stroke-width="2"/>
  <!-- Cu electrode -->
  <rect x="357" y="92" width="22" height="106" rx="3" fill="#d97706" stroke="#78350f" stroke-width="1.6"/>
  <text x="368" y="150" font-size="10.5" font-weight="700" fill="#ffffff" text-anchor="middle">Cu</text>
  <text x="396" y="84" font-size="10" font-weight="700" fill="#0f766e" text-anchor="middle">แคโทด (+)</text>
  <text x="368" y="213" font-size="9.5" font-weight="700" fill="#0369a1" text-anchor="middle">Cu²⁺ รับ e⁻ (พอกหนา)</text>
  <text x="368" y="242" font-size="9.5" font-weight="700" fill="#0f172a" text-anchor="middle">Cu²⁺ + 2e⁻ → Cu</text>

  <!-- Salt Bridge (Inverted U-tube) -->
  <path d="M 134 176 L 134 92 C 134 74 148 64 166 64 L 294 64 C 312 64 326 74 326 92 L 326 176"
        fill="none" stroke="#64748b" stroke-width="18" stroke-linecap="round"/>
  <path d="M 134 176 L 134 92 C 134 74 148 64 166 64 L 294 64 C 312 64 326 74 326 92 L 326 176"
        fill="none" stroke="#fef3c7" stroke-width="13" stroke-linecap="round"/>
  <text x="230" y="68" font-size="9.5" font-weight="700" fill="#92400e" text-anchor="middle">สะพานเกลือ (KNO₃)</text>

  <!-- Salt bridge ion movement -->
  <line x1="205" y1="84" x2="155" y2="84" stroke="#dc2626" stroke-width="1.6" marker-end="url(#ch11ArrRed)"/>
  <text x="180" y="96" font-size="8.8" font-weight="700" fill="#dc2626" text-anchor="middle">NO₃⁻ ไปแอโนด</text>
  <line x1="255" y1="84" x2="305" y2="84" stroke="#0f766e" stroke-width="1.6" marker-end="url(#ch11ArrGreen)"/>
  <text x="280" y="96" font-size="8.8" font-weight="700" fill="#0f766e" text-anchor="middle">K⁺ ไปแคโทด</text>
</svg>
`;

// SVG 2: Electroplating & Electrorefining of Copper
const CH11_SVG_REFINING = `
<svg viewBox="0 0 460 255" role="img" aria-label="แผนภาพการทำโลหะทองแดงให้บริสุทธิ์ด้วยเซลล์อิเล็กโทรไลต์">
  <rect x="0" y="0" width="460" height="255" rx="8" fill="#f8fafc"/>

  <!-- DC Power Supply at top -->
  <polyline points="135,96 135,34 202,34" fill="none" stroke="#334155" stroke-width="2.2"/>
  <polyline points="258,34 325,34 325,96" fill="none" stroke="#334155" stroke-width="2.2"/>
  <rect x="196" y="16" width="68" height="34" rx="7" fill="#1e293b"/>
  <text x="230" y="31" font-size="9.5" font-weight="700" fill="#f8fafc" text-anchor="middle">แหล่งจ่าย DC</text>
  <text x="208" y="45" font-size="11" font-weight="700" fill="#f87171" text-anchor="middle">+</text>
  <text x="252" y="45" font-size="11" font-weight="700" fill="#38bdf8" text-anchor="middle">−</text>

  <!-- Tank -->
  <rect x="64" y="106" width="332" height="122" rx="6" fill="#bae6fd" opacity="0.68"/>
  <path d="M 62 86 L 62 226 C 62 229 65 231 69 231 L 391 231 C 395 231 398 229 398 226 L 398 86"
        fill="none" stroke="#475569" stroke-width="2.2"/>

  <!-- Impure Cu Anode (+) -->
  <rect x="116" y="74" width="38" height="114" rx="4" fill="#b45309" stroke="#78350f" stroke-width="1.8"/>
  <circle cx="126" cy="118" r="2.5" fill="#fde047"/>
  <circle cx="142" cy="142" r="2.5" fill="#e2e8f0"/>
  <circle cx="128" cy="164" r="2.5" fill="#475569"/>
  <text x="135" y="64" font-size="10" font-weight="700" fill="#dc2626" text-anchor="middle">แอโนด (+): Cu ไม่บริสุทธิ์</text>

  <!-- Pure Cu Cathode (-) -->
  <rect x="313" y="74" width="24" height="114" rx="3" fill="#ea580c" stroke="#9a3412" stroke-width="1.8"/>
  <text x="325" y="64" font-size="10" font-weight="700" fill="#0369a1" text-anchor="middle">แคโทด (−): Cu บริสุทธิ์</text>

  <!-- Ion migration in solution -->
  <text x="230" y="132" font-size="10" font-weight="700" fill="#0369a1" text-anchor="middle">Cu²⁺ เคลื่อนที่ไปรับ e⁻ →</text>
  <text x="230" y="150" font-size="9.5" font-weight="600" fill="#1e3a8a" text-anchor="middle">สารละลาย CuSO₄(aq)</text>
  <text x="230" y="172" font-size="9" font-weight="600" fill="#475569" text-anchor="middle">Zn²⁺, Fe²⁺ ค้างในสารละลาย</text>

  <!-- Anode Mud -->
  <ellipse cx="135" cy="222" rx="34" ry="6" fill="#475569"/>
  <text x="135" y="246" font-size="9.5" font-weight="700" fill="#334155" text-anchor="middle">ตะกอนขั้วแอโนด (Ag, Au, Pt)</text>
  <text x="325" y="246" font-size="9.5" font-weight="700" fill="#c2410c" text-anchor="middle">ทองแดงบริสุทธิ์ 99.99% พอกหนา</text>
</svg>
`;

const CH11_HTML = `
<!-- ==================== CHAPTER 11: ELECTROCHEMISTRY ==================== -->
<div id="view-ch11" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">เคมี ม.5 • บทที่ 11 (เข้มข้นระดับ A-Level + แล็บจำลอง)</span>
    <h2>เคมีไฟฟ้า (Electrochemistry)</h2>
    <p>สรุปครบทุกประเด็นออกสอบ A-Level: <strong>เลขออกซิเดชันและปฏิกิริยารีดอกซ์</strong>, <strong>การดุลสมการในภาวะกรด–เบส</strong>, <strong>เซลล์กัลวานิกและค่าศักย์ไฟฟ้ามาตรฐาน (E°)</strong>, <strong>เซลล์อิเล็กโทรไลต์</strong>, <strong>แบตเตอรี่และสนิมเหล็ก</strong> พร้อมห้องแล็บจำลองสร้างเซลล์ไฟฟ้าแบบเรียลไทม์</p>
  </section>

  <!-- ==================== 11.1 OXIDATION NUMBER & REDOX ==================== -->
  <section class="card" id="sec-ch11-redox">
    <div class="section-title">
      <div class="section-num">11.1</div>
      <h3>เลขออกซิเดชันและปฏิกิริยารีดอกซ์ (Oxidation Numbers &amp; Redox)</h3>
    </div>

    <div class="ch11-formula-grid">
      <div class="ch11-fcard rose">
        <h5>ปฏิกิริยาออกซิเดชัน (Oxidation)</h5>
        <ul>
          <li><strong>การถ่ายโอน e<sup>−</sup>:</strong> <strong>จ่าย (สูญเสีย) e<sup>−</sup></strong></li>
          <li><strong>เลขออกซิเดชัน:</strong> <strong>เพิ่มขึ้น</strong></li>
          <li><strong>บทบาทสารตั้งต้น:</strong> เป็น <strong>ตัวรีดิวซ์ (Reducing Agent)</strong></li>
          <li><strong>ขั้วไฟฟ้าที่เกิด:</strong> เกิดที่ <strong>แอโนด (Anode)</strong> — จำว่า <em>AnOx</em></li>
        </ul>
      </div>
      <div class="ch11-fcard blue">
        <h5>ปฏิกิริยารีดักชัน (Reduction)</h5>
        <ul>
          <li><strong>การถ่ายโอน e<sup>−</sup>:</strong> <strong>รับ e<sup>−</sup></strong></li>
          <li><strong>เลขออกซิเดชัน:</strong> <strong>ลดลง</strong></li>
          <li><strong>บทบาทสารตั้งต้น:</strong> เป็น <strong>ตัวออกซิไดส์ (Oxidizing Agent)</strong></li>
          <li><strong>ขั้วไฟฟ้าที่เกิด:</strong> เกิดที่ <strong>แคโทด (Cathode)</strong> — จำว่า <em>RedCat</em></li>
        </ul>
      </div>
    </div>

    <h4>หลักการกำหนดเลขออกซิเดชันและข้อยกเว้นที่ออกสอบ A-Level บ่อย</h4>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ชนิดสาร / ธาตุ</th>
            <th>ค่าปกติ</th>
            <th>ข้อยกเว้นสำคัญ (ต้องระวัง!)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ธาตุอิสระทุกชนิด</strong></td>
            <td><strong>0</strong></td>
            <td>เช่น Fe(s), O<sub>2</sub>(g), Cl<sub>2</sub>(g), S<sub>8</sub>(s), P<sub>4</sub>(s) มีเลขออกซิเดชัน = 0 เสมอ</td>
          </tr>
          <tr>
            <td><strong>ไอออนอะตอมเดียว</strong></td>
            <td><strong>เท่ากับประจุ</strong></td>
            <td>เช่น Na<sup>+</sup> = +1, Fe<sup>3+</sup> = +3, S<sup>2−</sup> = −2</td>
          </tr>
          <tr>
            <td><strong>โลหะหมู่ 1, หมู่ 2, Al</strong></td>
            <td><strong>+1, +2, +3</strong></td>
            <td>ในสารประกอบมีค่าคงที่เสมอ (หมู่ 1 = +1, หมู่ 2 = +2, Al = +3, F = −1)</td>
          </tr>
          <tr>
            <td><strong>ไฮโดรเจน (H)</strong></td>
            <td><strong>+1</strong></td>
            <td>ใน <strong>ไฮไดรด์ของโลหะ</strong> (เช่น NaH, CaH<sub>2</sub>, LiAlH<sub>4</sub>) มีค่า <strong>= −1</strong></td>
          </tr>
          <tr>
            <td><strong>ออกซิเจน (O)</strong></td>
            <td><strong>−2</strong></td>
            <td>• <strong>เพอร์ออกไซด์</strong> (H<sub>2</sub>O<sub>2</sub>, Na<sub>2</sub>O<sub>2</sub>, BaO<sub>2</sub>) = <strong>−1</strong><br>• <strong>ซูเปอร์ออกไซด์</strong> (KO<sub>2</sub>) = <strong>−½</strong> &nbsp;|&nbsp; ใน <strong>OF<sub>2</sub></strong> = <strong>+2</strong></td>
          </tr>
          <tr>
            <td><strong>ผลรวมเลขออกซิเดชัน</strong></td>
            <td><strong>0 หรือ ประจุรวม</strong></td>
            <td>สารประกอบเป็นกลางรวมได้ 0, กลุ่มไอออนรวมได้เท่ากับประจุของไอออนนั้น</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="ch11-eq-box">
      <div class="ch11-eq-row highlight">
        <span>⚡ <strong>ปฏิกิริยา Disproportionation (รีดอกซ์ในตัวเอง):</strong></span>
        <span>สารตั้งต้นตัวเดียวกันเกิด <strong>ทั้งออกซิเดชันและรีดักชันพร้อมกัน</strong> เช่น Cl<sub>2</sub> + 2OH<sup>−</sup> → Cl<sup>−</sup> + ClO<sup>−</sup> + H<sub>2</sub>O (Cl เปลี่ยนจาก 0 ไปเป็น −1 และ +1)</span>
      </div>
    </div>

    <div class="ch11-work-box">
      <div class="ch11-work-header">
        <div class="ch11-work-title">🧮 ตัวอย่าง A-Level 11.1: หาเลขออกซิเดชันและระบุตัวรีดิวซ์ / ตัวออกซิไดส์</div>
        <button type="button" class="ch11-toggle-btn" onclick="ch11ToggleSolution(this, 'ch11SolOx')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">พิจารณาปฏิกิริยา: <strong>2MnO<sub>4</sub><sup>−</sup> + 5C<sub>2</sub>O<sub>4</sub><sup>2−</sup> + 16H<sup>+</sup> → 2Mn<sup>2+</sup> + 10CO<sub>2</sub> + 8H<sub>2</sub>O</strong> จงหาเลขออกซิเดชันของ Mn และ C พร้อมระบุตัวรีดิวซ์และตัวออกซิไดส์</p>
      <div class="ch11-solution-body" id="ch11SolOx">
        <div class="ch11-sol-step">1. หาเลขออกซิเดชันของ Mn:<br>
          • ใน MnO<sub>4</sub><sup>−</sup>: Mn + 4(−2) = −1 ⇒ Mn = <strong>+7</strong> &nbsp;→&nbsp; หลังเกิดปฏิกิริยาเป็น Mn<sup>2+</sup> = <strong>+2</strong> (ลดลง 5 หน่วย = <strong>รีดักชัน</strong>)
        </div>
        <div class="ch11-sol-step">2. หาเลขออกซิเดชันของ C:<br>
          • ใน C<sub>2</sub>O<sub>4</sub><sup>2−</sup>: 2C + 4(−2) = −2 ⇒ C = <strong>+3</strong> &nbsp;→&nbsp; ใน CO<sub>2</sub>: C + 2(−2) = 0 ⇒ C = <strong>+4</strong> (เพิ่มขึ้น 1 หน่วย/อะตอม = <strong>ออกซิเดชัน</strong>)
        </div>
        <div class="ch11-sol-step">3. สรุปบทบาทสารตั้งต้น:<br>
          • <strong>ตัวออกซิไดส์ (ตัวถูกรีดิวซ์):</strong> <strong>MnO<sub>4</sub><sup>−</sup></strong><br>
          • <strong>ตัวรีดิวซ์ (ตัวถูกออกซิไดส์):</strong> <strong>C<sub>2</sub>O<sub>4</sub><sup>2−</sup></strong>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== 11.2 BALANCING REDOX ==================== -->
  <section class="card" id="sec-ch11-balance">
    <div class="section-title">
      <div class="section-num">11.2</div>
      <h3>การดุลสมการรีดอกซ์ (วิธีครึ่งปฏิกิริยา — ภาวะกรดและภาวะเบส)</h3>
    </div>

    <div class="ch11-eq-box">
      <div class="ch11-eq-row">
        <span><strong>ขั้นที่ 1:</strong></span>
        <span>แยกสมการออกเป็น <strong>ครึ่งออกซิเดชัน</strong> และ <strong>ครึ่งรีดักชัน</strong></span>
      </div>
      <div class="ch11-eq-row">
        <span><strong>ขั้นที่ 2:</strong></span>
        <span>ดุลธาตุหลัก (ที่ไม่ใช่ O และ H) → ดุล <strong>O ด้วย H<sub>2</sub>O</strong> → ดุล <strong>H ด้วย H<sup>+</sup></strong></span>
      </div>
      <div class="ch11-eq-row">
        <span><strong>ขั้นที่ 3:</strong></span>
        <span>ดุลประจุรวมทั้งสองฝั่งให้เท่ากันด้วยการเติม <strong>e<sup>−</sup></strong></span>
      </div>
      <div class="ch11-eq-row">
        <span><strong>ขั้นที่ 4:</strong></span>
        <span>คูณตัวเลขให้จำนวน <strong>e<sup>−</sup> ของทั้งสองครึ่งเท่ากัน</strong> แล้วนำสมการมารวมกัน (ตัดสารที่ซ้ำกันซ้าย–ขวา)</span>
      </div>
      <div class="ch11-eq-row highlight">
        <span>🧪 <strong>ขั้นที่ 5 (ทำเพิ่มเฉพาะเมื่อดุลในภาวะเบส):</strong></span>
        <span>เติม <strong>OH<sup>−</sup> ทั้งสองข้างเท่ากับจำนวน H<sup>+</sup> ที่มีอยู่</strong> แล้วรวม H<sup>+</sup> + OH<sup>−</sup> → <strong>H<sub>2</sub>O</strong> จากนั้นตัด H<sub>2</sub>O ที่ซ้ำกันออก</span>
      </div>
    </div>

    <div class="ch11-work-box">
      <div class="ch11-work-header">
        <div class="ch11-work-title">🧮 ตัวอย่าง A-Level 11.2: ดุลสมการรีดอกซ์ในภาวะเบส</div>
        <button type="button" class="ch11-toggle-btn" onclick="ch11ToggleSolution(this, 'ch11SolBal')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">จงดุลสมการรีดอกซ์ต่อไปนี้ใน <strong>สารละลายเบส</strong>: <strong>Cr(OH)<sub>3</sub>(s) + IO<sub>3</sub><sup>−</sup>(aq) → CrO<sub>4</sub><sup>2−</sup>(aq) + I<sup>−</sup>(aq)</strong></p>
      <div class="ch11-solution-body" id="ch11SolBal">
        <div class="ch11-sol-step">1. ครึ่งออกซิเดชัน (Cr: +3 → +6):<br>
          Cr(OH)<sub>3</sub> + H<sub>2</sub>O → CrO<sub>4</sub><sup>2−</sup> + 5H<sup>+</sup> + 3e<sup>−</sup> &nbsp;<em>(คูณ 2 ตลอด → ได้ 6e<sup>−</sup>)</em>
        </div>
        <div class="ch11-sol-step">2. ครึ่งรีดักชัน (I: +5 → −1):<br>
          IO<sub>3</sub><sup>−</sup> + 6H<sup>+</sup> + 6e<sup>−</sup> → I<sup>−</sup> + 3H<sub>2</sub>O
        </div>
        <div class="ch11-sol-step">3. รวมสมการในรูปกรดก่อน:<br>
          2Cr(OH)<sub>3</sub> + IO<sub>3</sub><sup>−</sup> → 2CrO<sub>4</sub><sup>2−</sup> + I<sup>−</sup> + H<sub>2</sub>O + 4H<sup>+</sup>
        </div>
        <div class="ch11-sol-step">4. เปลี่ยนเป็นภาวะเบส (เติม <strong>4OH<sup>−</sup></strong> ทั้งสองข้าง):<br>
          2Cr(OH)<sub>3</sub> + IO<sub>3</sub><sup>−</sup> + 4OH<sup>−</sup> → 2CrO<sub>4</sub><sup>2−</sup> + I<sup>−</sup> + H<sub>2</sub>O + 4H<sub>2</sub>O<br>
          <strong>สมการสุทธิ:</strong> <strong>2Cr(OH)<sub>3</sub>(s) + IO<sub>3</sub><sup>−</sup>(aq) + 4OH<sup>−</sup>(aq) → 2CrO<sub>4</sub><sup>2−</sup>(aq) + I<sup>−</sup>(aq) + 5H<sub>2</sub>O(l)</strong>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== 11.3 GALVANIC CELLS & E° ==================== -->
  <section class="card" id="sec-ch11-galvanic">
    <div class="section-title">
      <div class="section-num">11.3</div>
      <h3>เซลล์กัลวานิกและศักย์ไฟฟ้ามาตรฐานของเซลล์ (E°<sub>cell</sub>)</h3>
    </div>

    <div class="ch11-eq-box">
      <div class="ch11-eq-row highlight">
        <span>🔑 <strong>สูตรคำนวณศักย์ไฟฟ้ามาตรฐานของเซลล์ (25 °C, 1 M, 1 atm):</strong></span>
        <span><strong>E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub></strong></span>
        <span class="pill green">E°<sub>cell</sub> &gt; 0 → ปฏิกิริยาเกิดได้เอง (เซลล์กัลวานิก)</span>
      </div>
      <div class="ch11-eq-row">
        <span>• <strong>กฎเหล็กค่า E° (ห้ามพลาด!):</strong></span>
        <span>ค่า E° เป็นสมบัติเฉพาะตัว (Intensive Property) <strong>ห้ามนำเลขดุลสมการไปคูณค่า E° เด็ดขาด</strong></span>
      </div>
      <div class="ch11-eq-row">
        <span>• <strong>เปรียบเทียบความแรง:</strong></span>
        <span><strong>E° สูง (บวกมาก)</strong> = รับ e<sup>−</sup> เก่ง = <strong>ตัวออกซิไดส์แรง</strong> (เป็นแคโทด) &nbsp;|&nbsp; <strong>E° ต่ำ (ลบมาก)</strong> = จ่าย e<sup>−</sup> เก่ง = <strong>ตัวรีดิวซ์แรง</strong> (เป็นแอโนด)</span>
      </div>
      <div class="ch11-eq-row">
        <span>• <strong>แผนภาพเซลล์ (Cell Notation):</strong></span>
        <span><strong>แอโนด | สารละลายแอโนด (1 M) || สารละลายแคโทด (1 M) | แคโทด</strong> &nbsp;(ถ้าไม่มีโลหะแข็ง ให้ใส่ขั้วเฉื่อย <strong>Pt(s)</strong> หรือ <strong>C(s)</strong> ไว้ปลายสุด)</span>
      </div>
    </div>

    <div class="ch11-svg-grid">
      <div class="ch11-svg-card">
        <div class="ch11-svg-title">
          <span>แผนภาพเซลล์กัลวานิก: Zn(s) | Zn<sup>2+</sup> || Cu<sup>2+</sup> | Cu(s)</span>
          <span class="pill green">E°<sub>cell</sub> = +1.10 V</span>
        </div>
        ${CH11_SVG_GALVANIC}
        <p class="ch11-svg-caption">อิเล็กตรอนไหลจาก <strong>แอโนด (−) ไป แคโทด (+)</strong> ผ่านลวดตัวนำ ส่วนในสะพานเกลือ <strong>ไอออนลบ (NO<sub>3</sub><sup>−</sup>) วิ่งเข้าแอโนด</strong> และ <strong>ไอออนบวก (K<sup>+</sup>) วิ่งเข้าแคโทด</strong> เพื่อรักษาสมดุลประจุ</p>
      </div>
    </div>

    <div class="ch11-work-box">
      <div class="ch11-work-header">
        <div class="ch11-work-title">🧮 ตัวอย่าง A-Level 11.3: คำนวณ E°<sub>cell</sub>, เขียนแผนภาพเซลล์ และทำนายปฏิกิริยา</div>
        <button type="button" class="ch11-toggle-btn" onclick="ch11ToggleSolution(this, 'ch11SolGalv')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">กำหนดค่าศักย์ไฟฟ้ารีดักชันมาตรฐาน: E°(Ag<sup>+</sup>/Ag) = +0.80 V และ E°(Fe<sup>2+</sup>/Fe) = −0.44 V จงหา <strong>E°<sub>cell</sub></strong>, <strong>สมการรีดอกซ์สุทธิ</strong> และ <strong>แผนภาพเซลล์</strong> ของเซลล์กัลวานิกนี้</p>
      <div class="ch11-solution-body" id="ch11SolGalv">
        <div class="ch11-sol-step">1. เลือกขั้วไฟฟ้า: Ag<sup>+</sup>/Ag มี E° สูงกว่า (+0.80 V) ⇒ เป็น <strong>แคโทด (+)</strong>, ส่วน Fe<sup>2+</sup>/Fe มี E° ต่ำกว่า (−0.44 V) ⇒ เป็น <strong>แอโนด (−)</strong></div>
        <div class="ch11-sol-step">2. คำนวณ E°<sub>cell</sub> (ห้ามคูณ 2 ที่ E° ของ Ag!):<br>
          E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> = (+0.80) − (−0.44) = <strong>+1.24 V</strong>
        </div>
        <div class="ch11-sol-step">3. สมการสุทธิ: <strong>Fe(s) + 2Ag<sup>+</sup>(aq) → Fe<sup>2+</sup>(aq) + 2Ag(s)</strong></div>
        <div class="ch11-sol-step">4. แผนภาพเซลล์: <strong>Fe(s) | Fe<sup>2+</sup>(aq, 1 M) || Ag<sup>+</sup>(aq, 1 M) | Ag(s)</strong></div>
      </div>
    </div>
  </section>

  <!-- ==================== 11.4 INTERACTIVE LAB 1: GALVANIC CELL BUILDER ==================== -->
  <section class="card" id="sec-ch11-galv-sim">
    <div class="section-title">
      <div class="section-num">11.4</div>
      <h3>ห้องแล็บจำลอง 1: สร้างเซลล์กัลวานิกและคำนวณ E°<sub>cell</sub> แบบเรียลไทม์</h3>
    </div>

    <div class="ch11-sim-box">
      <div class="ch11-sim-header">
        <h4>⚡ เครื่องมือจำลอง 1: จับคู่ครึ่งเซลล์กัลวานิก (อัตโนมัติจัดขั้วแอโนด–แคโทด)</h4>
        <span class="pill green">E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub></span>
      </div>

      <div class="ch11-controls-row">
        <label class="ch11-ctrl">
          ครึ่งเซลล์ที่ 1 (บีกเกอร์ซ้าย)
          <select id="ch11GalvLeft" onchange="ch11UpdateGalvSim()">
            <option value="mg">Mg²⁺(aq) / Mg(s)  (E° = −2.37 V)</option>
            <option value="zn" selected>Zn²⁺(aq) / Zn(s)  (E° = −0.76 V)</option>
            <option value="fe">Fe²⁺(aq) / Fe(s)  (E° = −0.44 V)</option>
            <option value="she">H⁺(aq) / H₂(g), Pt  (E° = 0.00 V)</option>
            <option value="cu">Cu²⁺(aq) / Cu(s)  (E° = +0.34 V)</option>
            <option value="fe32">Fe³⁺, Fe²⁺(aq) / Pt  (E° = +0.77 V)</option>
            <option value="ag">Ag⁺(aq) / Ag(s)  (E° = +0.80 V)</option>
          </select>
        </label>
        <label class="ch11-ctrl">
          ครึ่งเซลล์ที่ 2 (บีกเกอร์ขวา)
          <select id="ch11GalvRight" onchange="ch11UpdateGalvSim()">
            <option value="mg">Mg²⁺(aq) / Mg(s)  (E° = −2.37 V)</option>
            <option value="zn">Zn²⁺(aq) / Zn(s)  (E° = −0.76 V)</option>
            <option value="fe">Fe²⁺(aq) / Fe(s)  (E° = −0.44 V)</option>
            <option value="she">H⁺(aq) / H₂(g), Pt  (E° = 0.00 V)</option>
            <option value="cu" selected>Cu²⁺(aq) / Cu(s)  (E° = +0.34 V)</option>
            <option value="fe32">Fe³⁺, Fe²⁺(aq) / Pt  (E° = +0.77 V)</option>
            <option value="ag">Ag⁺(aq) / Ag(s)  (E° = +0.80 V)</option>
          </select>
        </label>
      </div>

      <div class="ch11-quick-btns">
        <button type="button" class="ch11-qbtn" onclick="ch11SetGalvPair('zn','cu')">เซลล์ดานิเอล (Zn–Cu)</button>
        <button type="button" class="ch11-qbtn" onclick="ch11SetGalvPair('mg','ag')">ศักย์สูงสุด (Mg–Ag)</button>
        <button type="button" class="ch11-qbtn" onclick="ch11SetGalvPair('she','cu')">วัดเทียบ SHE (H₂–Cu)</button>
        <button type="button" class="ch11-qbtn" onclick="ch11SetGalvPair('fe','fe32')">ขั้วเฉื่อย Pt (Fe–Fe³⁺/Fe²⁺)</button>
      </div>

      <div class="ch11-diagram-stage">
        <svg id="ch11GalvSvg" viewBox="0 0 540 265" aria-label="แผนภาพเซลล์กัลวานิกแบบเรียลไทม์"></svg>
      </div>

      <div class="ch11-metrics">
        <div class="ch11-metric-card">
          <div class="ch11-metric-label">ศักย์ไฟฟ้าเซลล์ (E°<sub>cell</sub>)</div>
          <div class="ch11-metric-val" id="ch11GalvVolt">+1.10 V</div>
        </div>
        <div class="ch11-metric-card">
          <div class="ch11-metric-label">ขั้วแอโนด (−) ออกซิเดชัน</div>
          <div class="ch11-metric-val" style="font-size:0.92rem; color:#dc2626;" id="ch11GalvAnode">Zn(s) (−0.76 V)</div>
        </div>
        <div class="ch11-metric-card">
          <div class="ch11-metric-label">ขั้วแคโทด (+) รีดักชัน</div>
          <div class="ch11-metric-val" style="font-size:0.92rem; color:#0f766e;" id="ch11GalvCathode">Cu(s) (+0.34 V)</div>
        </div>
        <div class="ch11-metric-card">
          <div class="ch11-metric-label">ทิศการไหลของอิเล็กตรอน</div>
          <div class="ch11-metric-val" style="font-size:0.9rem; color:#2563eb;" id="ch11GalvDir">ซ้าย (Zn) → ขวา (Cu)</div>
        </div>
      </div>

      <div class="ch11-eq-summary" id="ch11GalvSummary"></div>
    </div>
  </section>

  <!-- ==================== 11.5 ELECTROLYTIC CELLS ==================== -->
  <section class="card" id="sec-ch11-electrolytic">
    <div class="section-title">
      <div class="section-num">11.5</div>
      <h3>เซลล์อิเล็กโทรไลต์และการแยกสารละลายด้วยไฟฟ้า (Electrolytic Cells)</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>หัวข้อเปรียบเทียบ</th>
            <th>เซลล์กัลวานิก (Galvanic)</th>
            <th>เซลล์อิเล็กโทรไลต์ (Electrolytic)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>การเปลี่ยนพลังงาน</strong></td>
            <td>พลังงานเคมี → พลังงานไฟฟ้า</td>
            <td>พลังงานไฟฟ้า → พลังงานเคมี</td>
          </tr>
          <tr>
            <td><strong>ค่า E°<sub>cell</sub> / ความสามารถเกิดเอง</strong></td>
            <td><strong>E°<sub>cell</sub> &gt; 0</strong> (เกิดปฏิกิริยาได้เอง)</td>
            <td><strong>E°<sub>cell</sub> &lt; 0</strong> (ต้องจ่ายไฟ E<sub>แหล่งจ่าย</sub> &gt; |E°<sub>cell</sub>|)</td>
          </tr>
          <tr>
            <td><strong>ขั้วแอโนด (เกิดออกซิเดชันเสมอ)</strong></td>
            <td><strong>ขั้วลบ (−)</strong></td>
            <td><strong>ขั้วบวก (+)</strong> (ต่อเข้าขั้วบวกของแบตเตอรี่)</td>
          </tr>
          <tr>
            <td><strong>ขั้วแคโทด (เกิดรีดักชันเสมอ)</strong></td>
            <td><strong>ขั้วบวก (+)</strong></td>
            <td><strong>ขั้วลบ (−)</strong> (ต่อเข้าขั้วลบของแบตเตอรี่)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h4>หลักทำนายผลิตภัณฑ์จากการแยกสารละลายในน้ำด้วยขั้วเฉื่อย (Pt หรือ C)</h4>
    <div class="ch11-eq-box">
      <div class="ch11-eq-row">
        <span>• <strong>ที่แคโทด (−) แข่งกันรับ e<sup>−</sup> (เลือกตัวที่ E° สูงกว่า):</strong></span>
        <span>ไอออนโลหะหมู่ 1, หมู่ 2 และ Al<sup>3+</sup> มี E° ต่ำกว่าน้ำ ⇒ <strong>น้ำรับ e<sup>−</sup> แทน:</strong> &nbsp;<strong>2H<sub>2</sub>O(l) + 2e<sup>−</sup> → H<sub>2</sub>(g) + 2OH<sup>−</sup>(aq)</strong> (E° = −0.83 V)</span>
      </div>
      <div class="ch11-eq-row">
        <span>• <strong>ที่แอโนด (+) แข่งกันจ่าย e<sup>−</sup> (เลือกตัวที่ E° ต่ำกว่า):</strong></span>
        <span>ไอออนที่มี O เป็นองค์ประกอบ (SO<sub>4</sub><sup>2−</sup>, NO<sub>3</sub><sup>−</sup>, PO<sub>4</sub><sup>3−</sup>) และ F<sup>−</sup> จ่าย e<sup>−</sup> ยากกว่าน้ำ ⇒ <strong>น้ำจ่าย e<sup>−</sup> แทน:</strong> &nbsp;<strong>2H<sub>2</sub>O(l) → O<sub>2</sub>(g) + 4H<sup>+</sup>(aq) + 4e<sup>−</sup></strong> (E° = +1.23 V)</span>
      </div>
      <div class="ch11-eq-row highlight">
        <span>⚠️ <strong>ข้อยกเว้นออกสอบบ่อย:</strong></span>
        <span>1) สารละลาย <strong>NaCl เข้มข้น</strong> ที่แอโนดได้ <strong>Cl<sub>2</sub>(g)</strong> (เนื่องจาก Overvoltage ของ O<sub>2</sub>) &nbsp;|&nbsp; 2) ถ้าใช้ <strong>ขั้วแอโนดไม่เฉื่อย</strong> (เช่น Cu, Ag) <strong>ตัวขั้วโลหะจะกร่อนจ่าย e<sup>−</sup> เอง</strong></span>
      </div>
    </div>

    <div class="ch11-svg-grid">
      <div class="ch11-svg-card">
        <div class="ch11-svg-title">
          <span>การทำโลหะทองแดงให้บริสุทธิ์ (Electrorefining)</span>
          <span class="pill amber">แอโนดกร่อน → แคโทดพอก</span>
        </div>
        ${CH11_SVG_REFINING}
        <p class="ch11-svg-caption"><strong>หลักการชุบและทำบริสุทธิ์:</strong> ชิ้นงาน/โลหะบริสุทธิ์ไว้ที่ <strong>แคโทด (−)</strong> ส่วนโลหะที่ใช้ชุบ/ไม่บริสุทธิ์ไว้ที่ <strong>แอโนด (+)</strong> โลหะมีค่าที่ E° สูงกว่า Cu (เช่น Ag, Au, Pt) จะไม่ละลายและตกเป็นตะกอนก้นถัง</p>
      </div>
    </div>

    <div class="ch11-work-box">
      <div class="ch11-work-header">
        <div class="ch11-work-title">🧮 ตัวอย่าง A-Level 11.4: แยกสารละลาย CuSO<sub>4</sub>(aq) ด้วยขั้วแกรไฟต์ (ขั้วเฉื่อย)</div>
        <button type="button" class="ch11-toggle-btn" onclick="ch11ToggleSolution(this, 'ch11SolElec')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">เมื่อผ่านกระแสไฟฟ้าตรงลงในสารละลาย CuSO<sub>4</sub> เข้มข้น 1 M โดยใช้ขั้วแกรไฟต์ จงระบุปฏิกิริยาที่ขั้วแคโทด ขั้วแอโนด และการเปลี่ยนแปลงค่า pH ของสารละลาย (E°: Cu<sup>2+</sup>/Cu = +0.34 V, H<sub>2</sub>O/H<sub>2</sub> = −0.83 V, O<sub>2</sub>/H<sub>2</sub>O = +1.23 V)</p>
      <div class="ch11-solution-body" id="ch11SolElec">
        <div class="ch11-sol-step">1. <strong>ที่แคโทด (−):</strong> เทียบ Cu<sup>2+</sup> (+0.34 V) กับ H<sub>2</sub>O (−0.83 V) → Cu<sup>2+</sup> มี E° สูงกว่าจึงรับ e<sup>−</sup>:<br>
          <strong>Cu<sup>2+</sup>(aq) + 2e<sup>−</sup> → Cu(s)</strong> (มีทองแดงเกาะที่ขั้ว สีฟ้าของสารละลายจางลง)
        </div>
        <div class="ch11-sol-step">2. <strong>ที่แอโนด (+):</strong> SO<sub>4</sub><sup>2−</sup> ไม่เกิดออกซิเดชัน → น้ำจ่าย e<sup>−</sup> แทน:<br>
          <strong>2H<sub>2</sub>O(l) → O<sub>2</sub>(g) + 4H<sup>+</sup>(aq) + 4e<sup>−</sup></strong> (เกิดฟองแก๊ส O<sub>2</sub>)
        </div>
        <div class="ch11-sol-step">3. <strong>การเปลี่ยนแปลงค่า pH:</strong> ที่แอโนดเกิด <strong>H<sup>+</sup></strong> เพิ่มขึ้น ทำให้สารละลายมีสภาพเป็น <strong>กรดมากขึ้น (ค่า pH ลดลง)</strong></div>
      </div>
    </div>
  </section>

  <!-- ==================== 11.6 INTERACTIVE LAB 2: ELECTROLYSIS SIMULATOR ==================== -->
  <section class="card" id="sec-ch11-elec-sim">
    <div class="section-title">
      <div class="section-num">11.6</div>
      <h3>ห้องแล็บจำลอง 2: การแยกสารละลายด้วยไฟฟ้า (Electrolytic Lab)</h3>
    </div>

    <div class="ch11-sim-box">
      <div class="ch11-sim-header">
        <h4>🔋 เครื่องมือจำลอง 2: ทดลองแยกสารละลายอิเล็กโทรไลต์ด้วยไฟฟ้า</h4>
        <span class="pill blue">ทำนายผลิตภัณฑ์ + ค่า pH รอบขั้ว</span>
      </div>

      <div class="ch11-controls-row">
        <label class="ch11-ctrl">
          เลือกสารละลายอิเล็กโทรไลต์ในบีกเกอร์
          <select id="ch11ElecSol" onchange="ch11UpdateElecSim()">
            <option value="cuso4_pt" selected>CuSO₄(aq) 1 M — ใช้ขั้วเฉื่อยแกรไฟต์ (C)</option>
            <option value="cuso4_cu">CuSO₄(aq) 1 M — ใช้ขั้วโลหะทองแดง (Cu)</option>
            <option value="nacl_conc">NaCl(aq) เข้มข้น (น้ำเกลือ) — ใช้ขั้วแกรไฟต์ (C)</option>
            <option value="na2so4">Na₂SO₄(aq) 1 M — ใช้ขั้วแกรไฟต์ (C)</option>
            <option value="ki">KI(aq) 1 M — ใช้ขั้วแกรไฟต์ (C)</option>
          </select>
        </label>
      </div>

      <div class="ch11-diagram-stage">
        <svg id="ch11ElecSvg" viewBox="0 0 540 265" aria-label="แผนภาพเซลล์อิเล็กโทรไลต์แบบเรียลไทม์"></svg>
      </div>

      <div class="ch11-metrics">
        <div class="ch11-metric-card">
          <div class="ch11-metric-label">ผลิตภัณฑ์ที่แอโนด (+)</div>
          <div class="ch11-metric-val" style="font-size:0.92rem; color:#dc2626;" id="ch11ElecAnProd">แก๊ส O₂ + H⁺ (กรด)</div>
        </div>
        <div class="ch11-metric-card">
          <div class="ch11-metric-label">ผลิตภัณฑ์ที่แคโทด (−)</div>
          <div class="ch11-metric-val" style="font-size:0.92rem; color:#0369a1;" id="ch11ElecCatProd">โลหะ Cu เกาะขั้ว</div>
        </div>
        <div class="ch11-metric-card">
          <div class="ch11-metric-label">ค่า pH ของสารละลายรวม</div>
          <div class="ch11-metric-val" style="font-size:0.92rem;" id="ch11ElecPhChange">ลดลง (เป็นกรดมากขึ้น)</div>
        </div>
        <div class="ch11-metric-card">
          <div class="ch11-metric-label">ศักย์ไฟฟ้าขั้นต่ำที่ต้องจ่าย</div>
          <div class="ch11-metric-val" id="ch11ElecVmin">&gt; 0.89 V</div>
        </div>
      </div>

      <div class="ch11-eq-summary" id="ch11ElecSummary"></div>
    </div>
  </section>

  <!-- ==================== 11.7 BATTERIES, FUEL CELLS & CORROSION ==================== -->
  <section class="card" id="sec-ch11-tech">
    <div class="section-title">
      <div class="section-num">11.7</div>
      <h3>เทคโนโลยีเคมีไฟฟ้า แบตเตอรี่ เซลล์เชื้อเพลิง และการป้องกันสนิมเหล็ก</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ชนิดเซลล์ไฟฟ้า</th>
            <th>แอโนด (−) / แคโทด (+)</th>
            <th>อิเล็กโทรไลต์</th>
            <th>จุดเด่นและข้อสอบ A-Level</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ถ่านไฟฉาย (เซลล์แห้ง)</strong><br><span class="pill amber">ปฐมภูมิ (ชาร์จไม่ได้)</span></td>
            <td>แอโนด: Zn<br>แคโทด: MnO<sub>2</sub> + C</td>
            <td>NH<sub>4</sub>Cl + ZnCl<sub>2</sub> (เปียก)</td>
            <td>ให้ศักย์ ~1.5 V; NH<sub>4</sub><sup>+</sup> เป็นกรดอ่อนทำให้ Zn ผุกร่อนได้แม้ไม่ใช้งาน</td>
          </tr>
          <tr>
            <td><strong>เซลล์แอลคาไลน์</strong><br><span class="pill amber">ปฐมภูมิ (ชาร์จไม่ได้)</span></td>
            <td>แอโนด: Zn<br>แคโทด: MnO<sub>2</sub></td>
            <td>KOH (เบส)</td>
            <td>ใช้ได้นานกว่าถ่านไฟฉาย จ่ายกระแสสม่ำเสมอ ไม่เกิดแก๊ส NH<sub>3</sub> สะสม</td>
          </tr>
          <tr>
            <td><strong>แบตเตอรี่ตะกั่ว–กรด</strong><br><span class="pill green">ทุติยภูมิ (ชาร์จได้)</span></td>
            <td>แอโนด: Pb<br>แคโทด: PbO<sub>2</sub></td>
            <td>H<sub>2</sub>SO<sub>4</sub> (~38%)</td>
            <td><strong>ขณะจ่ายไฟ:</strong> ทั้งสองขั้วเกิด <strong>PbSO<sub>4</sub>(s)</strong> และความเข้มข้นกรดลดลง (6 เซลล์ = 12 V)<br><strong>ขณะชาร์จ:</strong> ทำงานแบบ <strong>เซลล์อิเล็กโทรไลต์</strong> (ย้อนปฏิกิริยากลับ)</td>
          </tr>
          <tr>
            <td><strong>แบตเตอรี่ลิเทียมไอออน</strong><br><span class="pill green">ทุติยภูมิ (ชาร์จได้)</span></td>
            <td>แอโนด: กราไฟต์ (Li<sub>x</sub>C<sub>6</sub>)<br>แคโทด: LiCoO<sub>2</sub></td>
            <td>เกลือลิเทียมในตัวทำละลายอินทรีย์ (ไม่มีน้ำ)</td>
            <td>น้ำหนักเบา ความหนาแน่นพลังงานสูง Li<sup>+</sup> เคลื่อนที่ไปมาระหว่างสองขั้ว</td>
          </tr>
          <tr>
            <td><strong>เซลล์เชื้อเพลิง H<sub>2</sub>–O<sub>2</sub></strong><br><span class="pill blue">ป้อนสารต่อเนื่อง</span></td>
            <td>แอโนด: แก๊ส H<sub>2</sub><br>แคโทด: แก๊ส O<sub>2</sub></td>
            <td>KOH ร้อน หรือแผ่นแลกเปลี่ยนโปรตอน</td>
            <td>ได้ผลิตภัณฑ์เป็น <strong>น้ำสะอาด (H<sub>2</sub>O)</strong> ไม่ก่อมลพิษ ประสิทธิภาพสูง</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h4>การผุกร่อนของเหล็ก (สนิมเหล็ก) และวิธีป้องกันที่ออกสอบบ่อย</h4>
    <div class="ch11-eq-box">
      <div class="ch11-eq-row">
        <span>• <strong>กลไกการเกิดสนิมเหล็ก:</strong></span>
        <span>เหล็กเป็นแอโนด: <strong>Fe(s) → Fe<sup>2+</sup>(aq) + 2e<sup>−</sup></strong> &nbsp;|&nbsp; บริเวณที่มีน้ำและ O<sub>2</sub> เป็นแคโทด: <strong>O<sub>2</sub>(g) + 2H<sub>2</sub>O(l) + 4e<sup>−</sup> → 4OH<sup>−</sup>(aq)</strong> → รวมเป็น Fe(OH)<sub>2</sub> และถูกออกซิไดส์ต่อเป็นสนิมเหล็ก <strong>Fe<sub>2</sub>O<sub>3</sub>·xH<sub>2</sub>O</strong> (กรดและเกลือเร่งให้ผุเร็วขึ้น)</span>
      </div>
      <div class="ch11-eq-row highlight">
        <span>🛡️ <strong>การป้องกันแบบแคโทดิก (Cathodic Protection):</strong></span>
        <span>เชื่อมต่อเหล็กเข้ากับโลหะที่มีค่า <strong>E° ต่ำกว่าเหล็ก</strong> (เช่น <strong>Mg, Zn</strong>) เพื่อให้โลหะนั้นเสียสละจ่าย e<sup>−</sup> (เป็นแอโนดสังเวย) แทนเหล็ก</span>
      </div>
      <div class="ch11-eq-row">
        <span>• <strong>กับดักข้อสอบ (เหล็กชุบ Zn vs เหล็กชุบ Sn):</strong></span>
        <span><strong>เหล็กชุบสังกะสี (Zn, E° &lt; Fe):</strong> แม้ผิวถลอก เหล็กก็ไม่เป็นสนิมเพราะ Zn ผุแทน &nbsp;|&nbsp; <strong>เหล็กชุบดีบุก (Sn, E° &gt; Fe):</strong> หากผิวเป็นรอย เหล็กจะผุเร็วกว่าปกติเพราะเหล็กมี E° ต่ำกว่าจึงกลายเป็นแอโนดแทน</span>
      </div>
      <div class="ch11-eq-row">
        <span>• <strong>วิธีอโนไดซ์ (Anodizing):</strong></span>
        <span>ต่อโลหะ <strong>อะลูมิเนียม (Al) เป็นขั้วแอโนด (+)</strong> ในเซลล์อิเล็กโทรไลต์ เพื่อเร่งสร้างชั้นออกไซด์ <strong>Al<sub>2</sub>O<sub>3</sub></strong> ที่หนาและแข็งแรงคลุมผิวป้องกันการผุกร่อน</span>
      </div>
    </div>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== HELPERS & INTERACTIVE LAB ENGINES ====================
function ch11ToggleSolution(btn, bodyId) {
  const body = document.getElementById(bodyId);
  if (!body) return;
  const isOpen = body.classList.toggle('open');
  btn.textContent = isOpen ? '🙈 ซ่อนวิธีทำ' : '👁️ แสดงวิธีทำ';
}

// ==================== LAB 1: GALVANIC CELL BUILDER ====================
const CH11_HALF_CELLS = {
  mg: {
    label: 'Mg²⁺ / Mg',
    electrode: 'Mg(s)',
    ion: 'Mg²⁺(aq)',
    e0: -2.37,
    oxEq: 'Mg(s) → Mg²⁺(aq) + 2e⁻',
    redEq: 'Mg²⁺(aq) + 2e⁻ → Mg(s)',
    oxLeft: 'Mg(s)', oxRight: 'Mg²⁺(aq)', eCount: 2,
    notationOx: 'Mg(s) | Mg²⁺(aq, 1 M)',
    notationRed: 'Mg²⁺(aq, 1 M) | Mg(s)',
    rodColor: '#cbd5e1', rodStroke: '#475569',
    solColor: '#f1f5f9', inert: false,
    anodeNote: 'แผ่น Mg กร่อน (Mg²⁺ เพิ่ม)',
    cathodeNote: 'Mg เกาะพอกที่ขั้ว'
  },
  zn: {
    label: 'Zn²⁺ / Zn',
    electrode: 'Zn(s)',
    ion: 'Zn²⁺(aq)',
    e0: -0.76,
    oxEq: 'Zn(s) → Zn²⁺(aq) + 2e⁻',
    redEq: 'Zn²⁺(aq) + 2e⁻ → Zn(s)',
    oxLeft: 'Zn(s)', oxRight: 'Zn²⁺(aq)', eCount: 2,
    notationOx: 'Zn(s) | Zn²⁺(aq, 1 M)',
    notationRed: 'Zn²⁺(aq, 1 M) | Zn(s)',
    rodColor: '#94a3b8', rodStroke: '#334155',
    solColor: '#e2e8f0', inert: false,
    anodeNote: 'แผ่น Zn กร่อน (Zn²⁺ เพิ่ม)',
    cathodeNote: 'Zn เกาะพอกที่ขั้ว'
  },
  fe: {
    label: 'Fe²⁺ / Fe',
    electrode: 'Fe(s)',
    ion: 'Fe²⁺(aq)',
    e0: -0.44,
    oxEq: 'Fe(s) → Fe²⁺(aq) + 2e⁻',
    redEq: 'Fe²⁺(aq) + 2e⁻ → Fe(s)',
    oxLeft: 'Fe(s)', oxRight: 'Fe²⁺(aq)', eCount: 2,
    notationOx: 'Fe(s) | Fe²⁺(aq, 1 M)',
    notationRed: 'Fe²⁺(aq, 1 M) | Fe(s)',
    rodColor: '#64748b', rodStroke: '#1e293b',
    solColor: '#dcfce7', inert: false,
    anodeNote: 'แผ่น Fe กร่อน (Fe²⁺ เพิ่ม)',
    cathodeNote: 'Fe เกาะพอกที่ขั้ว'
  },
  she: {
    label: 'H⁺ / H₂ (Pt)',
    electrode: 'Pt(s)',
    ion: 'H⁺(aq), H₂(g)',
    e0: 0.00,
    oxEq: 'H₂(g) → 2H⁺(aq) + 2e⁻',
    redEq: '2H⁺(aq) + 2e⁻ → H₂(g)',
    oxLeft: 'H₂(g)', oxRight: '2H⁺(aq)', eCount: 2,
    notationOx: 'Pt(s) | H₂(g, 1 atm) | H⁺(aq, 1 M)',
    notationRed: 'H⁺(aq, 1 M) | H₂(g, 1 atm) | Pt(s)',
    rodColor: '#334155', rodStroke: '#0f172a',
    solColor: '#e0f2fe', inert: true,
    anodeNote: 'H₂ แตกตัวเป็น H⁺ (pH ลด)',
    cathodeNote: 'เกิดฟองแก๊ส H₂ ที่ขั้ว Pt'
  },
  cu: {
    label: 'Cu²⁺ / Cu',
    electrode: 'Cu(s)',
    ion: 'Cu²⁺(aq)',
    e0: 0.34,
    oxEq: 'Cu(s) → Cu²⁺(aq) + 2e⁻',
    redEq: 'Cu²⁺(aq) + 2e⁻ → Cu(s)',
    oxLeft: 'Cu(s)', oxRight: 'Cu²⁺(aq)', eCount: 2,
    notationOx: 'Cu(s) | Cu²⁺(aq, 1 M)',
    notationRed: 'Cu²⁺(aq, 1 M) | Cu(s)',
    rodColor: '#d97706', rodStroke: '#78350f',
    solColor: '#bae6fd', inert: false,
    anodeNote: 'แผ่น Cu กร่อน (สีฟ้าเข้มขึ้น)',
    cathodeNote: 'Cu เกาะพอก (สีฟ้าจางลง)'
  },
  fe32: {
    label: 'Fe³⁺, Fe²⁺ / Pt',
    electrode: 'Pt(s)',
    ion: 'Fe³⁺, Fe²⁺(aq)',
    e0: 0.77,
    oxEq: 'Fe²⁺(aq) → Fe³⁺(aq) + e⁻',
    redEq: 'Fe³⁺(aq) + e⁻ → Fe²⁺(aq)',
    oxLeft: 'Fe²⁺(aq)', oxRight: 'Fe³⁺(aq)', eCount: 1,
    notationOx: 'Pt(s) | Fe²⁺(aq, 1 M), Fe³⁺(aq, 1 M)',
    notationRed: 'Fe³⁺(aq, 1 M), Fe²⁺(aq, 1 M) | Pt(s)',
    rodColor: '#334155', rodStroke: '#0f172a',
    solColor: '#fef3c7', inert: true,
    anodeNote: 'Fe²⁺ เปลี่ยนเป็น Fe³⁺',
    cathodeNote: 'Fe³⁺ รับ e⁻ เป็น Fe²⁺'
  },
  ag: {
    label: 'Ag⁺ / Ag',
    electrode: 'Ag(s)',
    ion: 'Ag⁺(aq)',
    e0: 0.80,
    oxEq: 'Ag(s) → Ag⁺(aq) + e⁻',
    redEq: 'Ag⁺(aq) + e⁻ → Ag(s)',
    oxLeft: 'Ag(s)', oxRight: 'Ag⁺(aq)', eCount: 1,
    notationOx: 'Ag(s) | Ag⁺(aq, 1 M)',
    notationRed: 'Ag⁺(aq, 1 M) | Ag(s)',
    rodColor: '#e2e8f0', rodStroke: '#475569',
    solColor: '#f8fafc', inert: false,
    anodeNote: 'แผ่น Ag กร่อน (Ag⁺ เพิ่ม)',
    cathodeNote: 'โลหะเงิน Ag เกาะพอกขั้ว'
  }
};

function ch11SetGalvPair(leftKey, rightKey) {
  const l = document.getElementById('ch11GalvLeft');
  const r = document.getElementById('ch11GalvRight');
  if (!l || !r) return;
  l.value = leftKey;
  r.value = rightKey;
  ch11UpdateGalvSim();
}

function ch11FormatStoich(coeff, species) {
  return coeff === 1 ? species : `${coeff}${species}`;
}

function ch11UpdateGalvSim() {
  const leftEl = document.getElementById('ch11GalvLeft');
  const rightEl = document.getElementById('ch11GalvRight');
  if (!leftEl || !rightEl) return;

  const lKey = leftEl.value;
  const rKey = rightEl.value;
  const L = CH11_HALF_CELLS[lKey];
  const R = CH11_HALF_CELLS[rKey];

  const voltEl = document.getElementById('ch11GalvVolt');
  const anEl = document.getElementById('ch11GalvAnode');
  const catEl = document.getElementById('ch11GalvCathode');
  const dirEl = document.getElementById('ch11GalvDir');
  const sumEl = document.getElementById('ch11GalvSummary');

  if (lKey === rKey) {
    voltEl.textContent = '0.00 V';
    anEl.textContent = 'ไม่มีความต่างศักย์';
    catEl.textContent = 'ไม่มีความต่างศักย์';
    dirEl.textContent = 'ไม่มีกระแส e⁻ ไหล';
    sumEl.className = 'ch11-eq-summary warn';
    sumEl.innerHTML = '⚠️ <strong>ครึ่งเซลล์ทั้งสองข้างเหมือนกัน:</strong> ศักย์ไฟฟ้ามาตรฐานเท่ากัน (E°<sub>cell</sub> = 0.00 V) จึงไม่มีการถ่ายโอนอิเล็กตรอนสุทธิ — กรุณาเลือกครึ่งเซลล์ที่ต่างกันครับ';
    document.getElementById('ch11GalvSvg').innerHTML = `
      <rect x="0" y="0" width="540" height="265" rx="8" fill="#f8fafc"/>
      <text x="270" y="135" font-size="13" font-weight="700" fill="#92400e" text-anchor="middle">ครึ่งเซลล์ซ้ายและขวาเหมือนกัน (E°cell = 0.00 V) — ไม่มีกระแสไฟฟ้าไหล</text>
    `;
    return;
  }

  const leftIsAnode = L.e0 < R.e0;
  const an = leftIsAnode ? L : R;
  const cat = leftIsAnode ? R : L;
  const eCell = cat.e0 - an.e0;

  voltEl.textContent = `+${eCell.toFixed(2)} V`;
  anEl.textContent = `${an.electrode} (${an.e0 >= 0 ? '+' : ''}${an.e0.toFixed(2)} V)`;
  catEl.textContent = `${cat.electrode} (${cat.e0 >= 0 ? '+' : ''}${cat.e0.toFixed(2)} V)`;
  dirEl.textContent = leftIsAnode ? `ซ้าย (${an.electrode}) → ขวา (${cat.electrode})` : `ขวา (${an.electrode}) → ซ้าย (${cat.electrode})`;

  // Balanced overall equation (LCM of eCount is always 2 since eCount is 1 or 2)
  const multAn = 2 / an.eCount;
  const multCat = 2 / cat.eCount;
  const overallEq = `${ch11FormatStoich(multAn, an.oxLeft)} + ${ch11FormatStoich(multCat, cat.oxRight)} → ${ch11FormatStoich(multAn, an.oxRight)} + ${ch11FormatStoich(multCat, cat.oxLeft)}`;
  const cellNotation = `${an.notationOx} || ${cat.notationRed}`;

  sumEl.className = 'ch11-eq-summary';
  sumEl.innerHTML = `
    <div>• <strong>ครึ่งออกซิเดชัน (แอโนด −):</strong> ${an.oxEq} &nbsp;|&nbsp; <strong>ครึ่งรีดักชัน (แคโทด +):</strong> ${cat.redEq}</div>
    <div>• <strong>สมการรีดอกซ์สุทธิ:</strong> <strong>${overallEq}</strong></div>
    <div>• <strong>แผนภาพเซลล์:</strong> <strong>${cellNotation}</strong></div>
  `;

  // Render Dynamic Galvanic Cell SVG
  const eArrowLeft = leftIsAnode
    ? `<line x1="130" y1="24" x2="215" y2="24" stroke="#2563eb" stroke-width="2.2" marker-end="url(#ch11SimBlue)"/>
       <text x="172" y="16" font-size="10" font-weight="700" fill="#1d4ed8" text-anchor="middle">e⁻ ไหลไปขวา</text>`
    : `<line x1="215" y1="24" x2="130" y2="24" stroke="#2563eb" stroke-width="2.2" marker-end="url(#ch11SimBlue)"/>
       <text x="172" y="16" font-size="10" font-weight="700" fill="#1d4ed8" text-anchor="middle">e⁻ เข้าแคโทด</text>`;

  const eArrowRight = leftIsAnode
    ? `<line x1="325" y1="24" x2="410" y2="24" stroke="#2563eb" stroke-width="2.2" marker-end="url(#ch11SimBlue)"/>
       <text x="368" y="16" font-size="10" font-weight="700" fill="#1d4ed8" text-anchor="middle">e⁻ เข้าแคโทด</text>`
    : `<line x1="410" y1="24" x2="325" y2="24" stroke="#2563eb" stroke-width="2.2" marker-end="url(#ch11SimBlue)"/>
       <text x="368" y="16" font-size="10" font-weight="700" fill="#1d4ed8" text-anchor="middle">e⁻ ไหลไปซ้าย</text>`;

  const sbLeftText = leftIsAnode ? 'NO₃⁻ ไปแอโนด' : 'K⁺ ไปแคโทด';
  const sbRightText = leftIsAnode ? 'K⁺ ไปแคโทด' : 'NO₃⁻ ไปแอโนด';
  const sbLeftColor = leftIsAnode ? '#dc2626' : '#0f766e';
  const sbRightColor = leftIsAnode ? '#0f766e' : '#dc2626';

  document.getElementById('ch11GalvSvg').innerHTML = `
    <defs>
      <marker id="ch11SimBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>
    <rect x="0" y="0" width="540" height="265" rx="8" fill="#f8fafc"/>

    <!-- Wires & Voltmeter -->
    <polyline points="108,104 108,34 238,34" fill="none" stroke="#334155" stroke-width="2.2"/>
    <polyline points="302,34 432,34 432,104" fill="none" stroke="#334155" stroke-width="2.2"/>
    <circle cx="270" cy="34" r="26" fill="#ffffff" stroke="#188C6F" stroke-width="2.5"/>
    <text x="270" y="31" font-size="11.5" font-weight="700" fill="#0f5e4b" text-anchor="middle">+${eCell.toFixed(2)} V</text>
    <text x="270" y="44" font-size="8.5" font-weight="600" fill="#64748b" text-anchor="middle">E°cell</text>
    ${eArrowLeft}
    ${eArrowRight}

    <!-- Left Beaker -->
    <rect x="44" y="138" width="128" height="86" rx="4" fill="${L.solColor}"/>
    <path d="M 42 108 L 42 222 C 42 225 45 227 49 227 L 167 227 C 171 227 174 225 174 222 L 174 108" fill="none" stroke="#475569" stroke-width="2"/>
    <rect x="96" y="92" width="24" height="106" rx="3" fill="${L.rodColor}" stroke="${L.rodStroke}" stroke-width="1.6"/>
    <text x="108" y="148" font-size="10" font-weight="700" fill="${lKey === 'ag' || lKey === 'mg' ? '#0f172a' : '#ffffff'}" text-anchor="middle">${L.electrode.replace('(s)','')}</text>
    <text x="72" y="83" font-size="10" font-weight="700" fill="${leftIsAnode ? '#dc2626' : '#0f766e'}" text-anchor="middle">${leftIsAnode ? 'แอโนด (−)' : 'แคโทด (+)'}</text>
    <text x="108" y="216" font-size="9.5" font-weight="700" fill="#1e293b" text-anchor="middle">${L.ion}</text>
    <text x="108" y="246" font-size="9.5" font-weight="600" fill="#475569" text-anchor="middle">${leftIsAnode ? L.anodeNote : L.cathodeNote}</text>

    <!-- Right Beaker -->
    <rect x="368" y="138" width="128" height="86" rx="4" fill="${R.solColor}"/>
    <path d="M 366 108 L 366 222 C 366 225 369 227 373 227 L 491 227 C 495 227 498 225 498 222 L 498 108" fill="none" stroke="#475569" stroke-width="2"/>
    <rect x="420" y="92" width="24" height="106" rx="3" fill="${R.rodColor}" stroke="${R.rodStroke}" stroke-width="1.6"/>
    <text x="432" y="148" font-size="10" font-weight="700" fill="${rKey === 'ag' || rKey === 'mg' ? '#0f172a' : '#ffffff'}" text-anchor="middle">${R.electrode.replace('(s)','')}</text>
    <text x="468" y="83" font-size="10" font-weight="700" fill="${!leftIsAnode ? '#dc2626' : '#0f766e'}" text-anchor="middle">${!leftIsAnode ? 'แอโนด (−)' : 'แคโทด (+)'}</text>
    <text x="432" y="216" font-size="9.5" font-weight="700" fill="#1e293b" text-anchor="middle">${R.ion}</text>
    <text x="432" y="246" font-size="9.5" font-weight="600" fill="#475569" text-anchor="middle">${!leftIsAnode ? R.anodeNote : R.cathodeNote}</text>

    <!-- Salt Bridge -->
    <path d="M 156 178 L 156 96 C 156 78 170 68 188 68 L 352 68 C 370 68 384 78 384 96 L 384 178"
          fill="none" stroke="#64748b" stroke-width="18" stroke-linecap="round"/>
    <path d="M 156 178 L 156 96 C 156 78 170 68 188 68 L 352 68 C 370 68 384 78 384 96 L 384 178"
          fill="none" stroke="#fef3c7" stroke-width="13" stroke-linecap="round"/>
    <text x="270" y="72" font-size="9.5" font-weight="700" fill="#92400e" text-anchor="middle">สะพานเกลือ (KNO₃)</text>
    <text x="208" y="96" font-size="9.2" font-weight="700" fill="${sbLeftColor}" text-anchor="middle">← ${sbLeftText}</text>
    <text x="332" y="96" font-size="9.2" font-weight="700" fill="${sbRightColor}" text-anchor="middle">${sbRightText} →</text>
  `;
}

// ==================== LAB 2: ELECTROLYSIS SIMULATOR ====================
const CH11_ELEC_CASES = {
  cuso4_pt: {
    solName: 'CuSO₄(aq) 1 M',
    solFill: '#bae6fd',
    anRod: '#334155', catRod: '#334155',
    anLabel: 'แกรไฟต์ (C)', catLabel: 'แกรไฟต์ (C)',
    anProd: 'แก๊ส O₂ + H⁺ (กรด)',
    catProd: 'โลหะ Cu เกาะขั้ว',
    phChange: 'ลดลง (เป็นกรดมากขึ้น)',
    vMin: '> 0.89 V',
    anEq: '2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻  (E° = +1.23 V)',
    catEq: 'Cu²⁺(aq) + 2e⁻ → Cu(s)  (E° = +0.34 V)',
    overall: '2Cu²⁺(aq) + 2H₂O(l) → 2Cu(s) + O₂(g) + 4H⁺(aq)',
    note: 'ที่แอโนดน้ำจ่าย e⁻ แทน SO₄²⁻ ได้แก๊ส O₂ และ H⁺ ทำให้สารละลายเป็นกรดมากขึ้น ส่วนสีฟ้าของ Cu²⁺ จะค่อยๆ จางลง',
    anBubbles: true, catBubbles: false, catPlated: true, iodineStreak: false
  },
  cuso4_cu: {
    solName: 'CuSO₄(aq) 1 M (ขั้ว Cu)',
    solFill: '#bae6fd',
    anRod: '#b45309', catRod: '#ea580c',
    anLabel: 'ทองแดง (Cu)', catLabel: 'ทองแดง (Cu)',
    anProd: 'ขั้ว Cu กร่อนเป็น Cu²⁺',
    catProd: 'โลหะ Cu เกาะพอกหนา',
    phChange: 'คงที่ (สีฟ้าคงเดิม)',
    vMin: '> 0.00 V (ต่ำมาก)',
    anEq: 'Cu(s) → Cu²⁺(aq) + 2e⁻  (E° = +0.34 V)',
    catEq: 'Cu²⁺(aq) + 2e⁻ → Cu(s)  (E° = +0.34 V)',
    overall: 'Cu(แอโนด) → Cu(แคโทด)  (ความเข้มข้น Cu²⁺ คงที่)',
    note: 'เพราะใช้ขั้วโลหะทองแดงที่ไม่เฉื่อย ตัวขั้วแอโนดจึงจ่าย e⁻ ได้ง่ายกว่าน้ำ เกิดการย้ายเนื้อทองแดงจากแอโนดไปพอกที่แคโทด (หลักการชุบและทำ Cu บริสุทธิ์)',
    anBubbles: false, catBubbles: false, catPlated: true, iodineStreak: false
  },
  nacl_conc: {
    solName: 'NaCl(aq) เข้มข้น',
    solFill: '#f1f5f9',
    anRod: '#334155', catRod: '#334155',
    anLabel: 'แกรไฟต์ (C)', catLabel: 'แกรไฟต์ (C)',
    anProd: 'แก๊สคลอรีน (Cl₂)',
    catProd: 'แก๊ส H₂ + OH⁻ (เบส)',
    phChange: 'เพิ่มขึ้น (เป็นเบส NaOH)',
    vMin: '> 2.19 V',
    anEq: '2Cl⁻(aq) → Cl₂(g) + 2e⁻  (เกิด Cl₂ จาก Overvoltage)',
    catEq: '2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻(aq)  (E° = −0.83 V)',
    overall: '2Cl⁻(aq) + 2H₂O(l) → Cl₂(g) + H₂(g) + 2OH⁻(aq)',
    note: 'Na⁺ มี E° ต่ำกว่าน้ำมาก น้ำจึงรับ e⁻ ที่แคโทดได้ H₂ + OH⁻ ส่วนที่แอโนดความเข้มข้น Cl⁻ สูงและผลของ Overvoltage ทำให้ได้แก๊ส Cl₂ แทน O₂',
    anBubbles: true, catBubbles: true, catPlated: false, iodineStreak: false
  },
  na2so4: {
    solName: 'Na₂SO₄(aq) 1 M',
    solFill: '#e0f2fe',
    anRod: '#334155', catRod: '#334155',
    anLabel: 'แกรไฟต์ (C)', catLabel: 'แกรไฟต์ (C)',
    anProd: 'แก๊ส O₂ (1 ส่วน) + H⁺',
    catProd: 'แก๊ส H₂ (2 ส่วน) + OH⁻',
    phChange: 'รวมคงที่ (กรดรอบแอโนด, เบสรอบแคโทด)',
    vMin: '> 2.06 V (เทียบเท่าแยกน้ำ)',
    anEq: '2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻  (E° = +1.23 V)',
    catEq: '4H₂O(l) + 4e⁻ → 2H₂(g) + 4OH⁻(aq)  (E° = −0.83 V)',
    overall: '2H₂O(l) → 2H₂(g) [แคโทด] + O₂(g) [แอโนด]',
    note: 'ทั้ง Na⁺ และ SO₄²⁻ ไม่เกิดปฏิกิริยา น้ำจึงเกิดทั้งออกซิเดชันและรีดักชัน ได้ปริมาตรแก๊ส H₂ ที่แคโทดเป็น 2 เท่าของแก๊ส O₂ ที่แอโนดเสมอ',
    anBubbles: true, catBubbles: true, catPlated: false, iodineStreak: false
  },
  ki: {
    solName: 'KI(aq) 1 M',
    solFill: '#fef9c3',
    anRod: '#334155', catRod: '#334155',
    anLabel: 'แกรไฟต์ (C)', catLabel: 'แกรไฟต์ (C)',
    anProd: 'ไอโอดีน I₂ (สีน้ำตาลเหลือง)',
    catProd: 'แก๊ส H₂ + OH⁻ (เบส)',
    phChange: 'เพิ่มขึ้น (เป็นเบส KOH)',
    vMin: '> 1.37 V',
    anEq: '2I⁻(aq) → I₂(aq) + 2e⁻  (E° = +0.54 V)',
    catEq: '2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻(aq)  (E° = −0.83 V)',
    overall: '2I⁻(aq) + 2H₂O(l) → I₂(aq) + H₂(g) + 2OH⁻(aq)',
    note: 'I⁻ มี E° (+0.54 V) ต่ำกว่าน้ำ (+1.23 V) จึงจ่าย e⁻ ได้ง่ายกว่า เกิดสารละลาย I₂ สีน้ำตาลเหลืองรอบขั้วแอโนด ส่วนที่แคโทดน้ำรับ e⁻ ได้ H₂ และ OH⁻',
    anBubbles: false, catBubbles: true, catPlated: false, iodineStreak: true
  }
};

function ch11UpdateElecSim() {
  const sel = document.getElementById('ch11ElecSol');
  if (!sel) return;
  const c = CH11_ELEC_CASES[sel.value];

  document.getElementById('ch11ElecAnProd').textContent = c.anProd;
  document.getElementById('ch11ElecCatProd').textContent = c.catProd;
  document.getElementById('ch11ElecPhChange').textContent = c.phChange;
  document.getElementById('ch11ElecVmin').textContent = c.vMin;

  document.getElementById('ch11ElecSummary').innerHTML = `
    <div>• <strong>ที่แอโนด (+) ออกซิเดชัน:</strong> ${c.anEq}</div>
    <div>• <strong>ที่แคโทด (−) รีดักชัน:</strong> ${c.catEq}</div>
    <div>• <strong>สมการสุทธิ:</strong> <strong>${c.overall}</strong></div>
    <div>💡 <strong>สรุปข้อสอบ:</strong> ${c.note}</div>
  `;

  const anBubblesSvg = c.anBubbles ? `
    <circle cx="152" cy="175" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
    <circle cx="188" cy="155" r="4.5" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
    <circle cx="150" cy="135" r="3.5" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
    <circle cx="190" cy="122" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
  ` : '';

  const catBubblesSvg = c.catBubbles ? `
    <circle cx="350" cy="175" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
    <circle cx="388" cy="152" r="4.5" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
    <circle cx="352" cy="130" r="3.5" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
  ` : '';

  const catPlatedSvg = c.catPlated ? `
    <rect x="355" y="114" width="28" height="84" rx="4" fill="#ea580c" opacity="0.88"/>
  ` : '';

  const iodineSvg = c.iodineStreak ? `
    <ellipse cx="170" cy="162" rx="34" ry="44" fill="#b45309" opacity="0.34"/>
  ` : '';

  document.getElementById('ch11ElecSvg').innerHTML = `
    <defs>
      <marker id="ch11ElBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>
    <rect x="0" y="0" width="540" height="265" rx="8" fill="#f8fafc"/>

    <!-- DC Battery at top -->
    <polyline points="170,92 170,34 232,34" fill="none" stroke="#334155" stroke-width="2.2"/>
    <polyline points="308,34 370,34 370,92" fill="none" stroke="#334155" stroke-width="2.2"/>
    <rect x="228" y="16" width="84" height="36" rx="8" fill="#0f172a"/>
    <text x="270" y="31" font-size="9.5" font-weight="700" fill="#f8fafc" text-anchor="middle">แหล่งจ่ายไฟ DC</text>
    <text x="244" y="46" font-size="11.5" font-weight="700" fill="#f87171" text-anchor="middle">+</text>
    <text x="296" y="46" font-size="11.5" font-weight="700" fill="#38bdf8" text-anchor="middle">−</text>

    <!-- Electron arrows from - terminal to Cathode, and Anode to + terminal -->
    <line x1="215" y1="24" x2="175" y2="24" stroke="#2563eb" stroke-width="2" marker-end="url(#ch11ElBlue)"/>
    <text x="195" y="16" font-size="9.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">e⁻ ออก</text>
    <line x1="322" y1="24" x2="362" y2="24" stroke="#2563eb" stroke-width="2" marker-end="url(#ch11ElBlue)"/>
    <text x="342" y="16" font-size="9.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">e⁻ เข้า</text>

    <!-- Electrolytic Tank -->
    <rect x="86" y="114" width="368" height="114" rx="6" fill="${c.solFill}"/>
    ${iodineSvg}
    <path d="M 84 94 L 84 226 C 84 229 87 231 91 231 L 449 231 C 453 231 456 229 456 226 L 456 94"
          fill="none" stroke="#475569" stroke-width="2.2"/>

    <!-- Anode (+) -->
    <rect x="158" y="82" width="24" height="114" rx="3" fill="${c.anRod}" stroke="#0f172a" stroke-width="1.6"/>
    <text x="170" y="72" font-size="10.5" font-weight="700" fill="#dc2626" text-anchor="middle">แอโนด (+): ${c.anLabel}</text>
    ${anBubblesSvg}

    <!-- Cathode (-) -->
    ${catPlatedSvg}
    <rect x="358" y="82" width="22" height="114" rx="3" fill="${c.catRod}" stroke="#0f172a" stroke-width="1.6"/>
    <text x="370" y="72" font-size="10.5" font-weight="700" fill="#0369a1" text-anchor="middle">แคโทด (−): ${c.catLabel}</text>
    ${catBubblesSvg}

    <!-- Solution Label & Products -->
    <text x="270" y="170" font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">${c.solName}</text>
    <text x="170" y="248" font-size="9.8" font-weight="700" fill="#dc2626" text-anchor="middle">${c.anProd}</text>
    <text x="370" y="248" font-size="9.8" font-weight="700" fill="#0369a1" text-anchor="middle">${c.catProd}</text>
  `;
}

// ==================== REGISTER CHAPTER 11 ====================
registerChapter({
  id: 'ch11',
  subNavHtml: CH11_SUBNAV_HTML,
  contentHtml: CH11_HTML,
  init() {
    injectChapter11Styles();
    ch11UpdateGalvSim();
    ch11UpdateElecSim();
  }
});
