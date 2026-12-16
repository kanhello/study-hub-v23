// ==================== CHAPTER 12: ORGANIC CHEMISTRY (A-LEVEL EDITION + INTERACTIVE LABS) ====================
const CH12_EXTRA_CSS = `
  /* Typography & Chemical Formula Polish */
  #view-ch12 p, #view-ch12 li {
    line-height: 1.72;
  }
  #view-ch12 em {
    font-style: normal;
  }
  #view-ch12 sup, #view-ch12 sub {
    line-height: 0;
    font-size: 0.74em;
  }
  #view-ch12 h4 {
    margin: 22px 0 10px;
    padding-bottom: 5px;
    border-bottom: 1.5px solid #e2e8f0;
    color: #0f5e4b;
    font-size: 1.02rem;
  }
  #view-ch12 h4:first-of-type {
    margin-top: 8px;
  }

  /* Formula Box */
  .ch12-eq-box {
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
  .ch12-eq-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    line-height: 1.85;
    padding-bottom: 12px;
    border-bottom: 1px dashed #dde5ed;
  }
  .ch12-eq-row:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }
  .ch12-eq-row.highlight {
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    border-radius: 8px;
    padding: 12px 14px;
  }

  /* Formula Cards (Strictly 2 per row on desktop) */
  .ch12-formula-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
    margin: 14px 0 18px;
  }
  .ch12-fcard {
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-top: 4px solid #188C6F;
    border-radius: 12px;
    padding: 18px 20px;
  }
  .ch12-fcard.blue   { border-top-color: #2563eb; }
  .ch12-fcard.amber  { border-top-color: #d97706; }
  .ch12-fcard.purple { border-top-color: #7c3aed; }
  .ch12-fcard.rose   { border-top-color: #e11d48; }
  .ch12-fcard h5 {
    margin: 0 0 10px;
    font-size: 1.03rem;
    color: #0f172a;
  }
  .ch12-fcard p, .ch12-fcard li {
    margin: 5px 0 0;
    font-size: 0.92rem;
    color: #334155;
  }
  .ch12-fcard ul {
    margin: 6px 0 0;
    padding-left: 18px;
  }

  /* Reaction Box Grid (Bond-Line Cards — 2 large boxes per row) */
  .ch12-rxn-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
    margin: 14px 0 22px;
  }
  .ch12-rxn-card {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-top: 4px solid #188C6F;
    border-radius: 14px;
    padding: 18px 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
  }
  .ch12-rxn-card.amber  { border-top-color: #d97706; }
  .ch12-rxn-card.blue   { border-top-color: #2563eb; }
  .ch12-rxn-card.purple { border-top-color: #7c3aed; }
  .ch12-rxn-card.rose   { border-top-color: #e11d48; }
  .ch12-rxn-card.teal   { border-top-color: #0d9488; }
  .ch12-rxn-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ch12-rxn-title {
    font-size: 1.04rem;
    font-weight: 700;
    color: #0f172a;
  }
  .ch12-rxn-svgwrap {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 10px 12px;
    min-height: 148px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .ch12-rxn-svgwrap svg {
    width: 100%;
    height: auto;
    display: block;
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, sans-serif;
  }
  .ch12-rxn-note {
    font-size: 0.92rem;
    color: #334155;
    line-height: 1.72;
    margin: 0;
  }
  .ch12-rxn-badge {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 700;
    background: #ecfdf5;
    color: #0f5e4b;
    border: 1px solid #a7f3d0;
  }
  @media (max-width: 860px) {
    .ch12-rxn-grid,
    .ch12-formula-grid {
      grid-template-columns: 1fr;
    }
  }
  .ch12-rxn-badge.amber  { background: #fef3c7; color: #92400e; border-color: #fcd34d; }
  .ch12-rxn-badge.blue   { background: #eff6ff; color: #1d4ed8; border-color: #bfdbfe; }
  .ch12-rxn-badge.purple { background: #f3e8ff; color: #6b21a8; border-color: #d8b4fe; }
  .ch12-rxn-badge.rose   { background: #ffe4e6; color: #be123c; border-color: #fda4af; }

  /* SVG Diagram Grid & Cards */
  .ch12-svg-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 14px;
    margin: 14px 0 18px;
  }
  .ch12-svg-card {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 12px;
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ch12-svg-title {
    font-size: 0.93rem;
    font-weight: 700;
    color: #0f172a;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .ch12-svg-card svg {
    width: 100%;
    height: auto;
    display: block;
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, sans-serif;
  }
  .ch12-svg-caption {
    font-size: 0.83rem;
    color: #475569;
    line-height: 1.65;
    margin: 0;
  }

  /* Collapsible Worked Example */
  .ch12-work-box {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 10px;
    padding: 14px 18px;
    margin: 14px 0;
  }
  .ch12-work-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ch12-work-title {
    font-size: 0.94rem;
    font-weight: 700;
    color: #0f5e4b;
  }
  .ch12-toggle-btn {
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
  .ch12-toggle-btn:hover {
    background: #188C6F;
    color: #ffffff;
  }
  .ch12-solution-body {
    display: none;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1.5px dashed #cbd5e1;
    font-size: 0.91rem;
    color: #1e293b;
  }
  .ch12-solution-body.open {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .ch12-sol-step {
    line-height: 1.85;
  }

  /* ==================== INTERACTIVE LAB STYLES ==================== */
  .ch12-sim-box {
    background: linear-gradient(180deg, #f8fbfa 0%, #ffffff 100%);
    border: 1.5px solid #b7dfd4;
    border-radius: 14px;
    padding: 18px 20px;
    margin: 16px 0;
  }
  .ch12-sim-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
    padding-bottom: 10px;
    border-bottom: 1.5px solid #dce7e3;
  }
  .ch12-sim-header h4 {
    margin: 0 !important;
    padding: 0 !important;
    border: none !important;
    font-size: 1.02rem;
    color: #0f5e4b;
  }
  .ch12-controls-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 12px;
    margin-bottom: 14px;
  }
  .ch12-ctrl {
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 0.85rem;
    color: #334155;
    font-weight: 600;
  }
  .ch12-ctrl select {
    padding: 8px 10px;
    border: 1.5px solid #cbd5e1;
    border-radius: 8px;
    font-family: inherit;
    font-size: 0.88rem;
    color: #0f172a;
    background: #ffffff;
  }
  .ch12-quick-btns {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 8px 0 14px;
  }
  .ch12-qbtn {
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
  .ch12-qbtn:hover {
    border-color: #188C6F;
    background: #ecfdf5;
    color: #0f5e4b;
  }
  .ch12-diagram-stage {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 12px;
    padding: 12px;
    margin-bottom: 12px;
  }
  .ch12-diagram-stage svg {
    width: 100%;
    height: auto;
    display: block;
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, sans-serif;
  }
  .ch12-metrics {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 10px;
    margin-top: 10px;
  }
  .ch12-metric-card {
    background: #f8fafc;
    border: 1px solid #dbe4ec;
    border-radius: 10px;
    padding: 10px 12px;
    font-variant-numeric: tabular-nums;
  }
  .ch12-metric-label {
    font-size: 0.77rem;
    color: #64748b;
    font-weight: 600;
  }
  .ch12-metric-val {
    font-size: 0.98rem;
    font-weight: 700;
    color: #0f5e4b;
    margin-top: 3px;
  }
  .ch12-eq-summary {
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
  .ch12-eq-summary.neutral {
    background: #f8fafc;
    border-color: #cbd5e1;
    color: #334155;
  }
`;

function injectChapter12Styles() {
  if (document.getElementById('ch12-extra-styles')) return;
  const style = document.createElement('style');
  style.id = 'ch12-extra-styles';
  style.textContent = CH12_EXTRA_CSS;
  document.head.appendChild(style);
}

const CH12_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch12">
  <a href="#sec-ch12-isomer" onclick="closeSidebarMobile()">12.1 ไอโซเมอร์ของสารประกอบอินทรีย์</a>
  <a href="#sec-ch12-iupac" onclick="closeSidebarMobile()">12.2 หมู่ฟังก์ชันและการเรียกชื่อ IUPAC</a>
  <a href="#sec-ch12-props" onclick="closeSidebarMobile()">12.3 จุดเดือดและการละลายน้ำ</a>
  <a href="#sec-ch12-hc" onclick="closeSidebarMobile()">12.4 ฟอกจางสี, การเติม/แทนที่ &amp; ไกลคอล</a>
  <a href="#sec-ch12-on" onclick="closeSidebarMobile()">12.5 ปฏิกิริยาสารที่มี O และ N (เส้นพันธะ)</a>
  <a href="#sec-ch12-test-sim" onclick="closeSidebarMobile()">12.6 แล็บจำลอง 1: ทดสอบหมู่ฟังก์ชัน</a>
  <a href="#sec-ch12-ester-sim" onclick="closeSidebarMobile()">12.7 แล็บจำลอง 2: สร้างเอสเทอร์ &amp; IUPAC</a>
</nav>
`;

// ==================== STATIC SVG DIAGRAMS ====================

// SVG 1: Cis-Trans Geometric Isomers
const CH12_SVG_CISTRANS = `
<svg viewBox="0 0 460 210" role="img" aria-label="เปรียบเทียบไอโซเมอร์แบบซิสและทรานส์ของบิวต์-2-อีน">
  <rect x="0" y="0" width="460" height="210" rx="8" fill="#f8fafc"/>
  <line x1="230" y1="18" x2="230" y2="194" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 4"/>

  <!-- LEFT: cis-but-2-ene -->
  <text x="115" y="28" font-size="11.5" font-weight="700" fill="#0f5e4b" text-anchor="middle">cis-but-2-ene (หมู่เหมือนกันอยู่ฝั่งเดียวกัน)</text>
  <rect x="34" y="42" width="162" height="30" rx="12" fill="#dcfce7" opacity="0.75"/>
  <line x1="88" y1="103" x2="142" y2="103" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="88" y1="111" x2="142" y2="111" stroke="#0f172a" stroke-width="2.5"/>
  <text x="77" y="112" font-size="14" font-weight="700" fill="#0f172a" text-anchor="middle">C</text>
  <text x="153" y="112" font-size="14" font-weight="700" fill="#0f172a" text-anchor="middle">C</text>
  <line x1="72" y1="95" x2="54" y2="68" stroke="#334155" stroke-width="2"/>
  <line x1="158" y1="95" x2="176" y2="68" stroke="#334155" stroke-width="2"/>
  <text x="52" y="62" font-size="12" font-weight="700" fill="#15803d" text-anchor="middle">CH₃</text>
  <text x="178" y="62" font-size="12" font-weight="700" fill="#15803d" text-anchor="middle">CH₃</text>
  <line x1="72" y1="120" x2="54" y2="146" stroke="#334155" stroke-width="2"/>
  <line x1="158" y1="120" x2="176" y2="146" stroke="#334155" stroke-width="2"/>
  <text x="50" y="162" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">H</text>
  <text x="180" y="162" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">H</text>
  <text x="115" y="190" font-size="10" font-weight="600" fill="#475569" text-anchor="middle">มีขั้วสุทธิมากกว่า → จุดเดือดสูงกว่า (3.7 °C)</text>

  <!-- RIGHT: trans-but-2-ene -->
  <text x="345" y="28" font-size="11.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">trans-but-2-ene (อยู่ตรงข้ามกัน)</text>
  <line x1="318" y1="103" x2="372" y2="103" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="318" y1="111" x2="372" y2="111" stroke="#0f172a" stroke-width="2.5"/>
  <text x="307" y="112" font-size="14" font-weight="700" fill="#0f172a" text-anchor="middle">C</text>
  <text x="383" y="112" font-size="14" font-weight="700" fill="#0f172a" text-anchor="middle">C</text>
  <line x1="302" y1="95" x2="284" y2="68" stroke="#334155" stroke-width="2"/>
  <line x1="388" y1="120" x2="406" y2="146" stroke="#334155" stroke-width="2"/>
  <rect x="262" y="45" width="42" height="22" rx="8" fill="#dbeafe"/>
  <rect x="386" y="146" width="42" height="22" rx="8" fill="#dbeafe"/>
  <text x="283" y="61" font-size="12" font-weight="700" fill="#1d4ed8" text-anchor="middle">CH₃</text>
  <text x="407" y="162" font-size="12" font-weight="700" fill="#1d4ed8" text-anchor="middle">CH₃</text>
  <line x1="302" y1="120" x2="284" y2="146" stroke="#334155" stroke-width="2"/>
  <line x1="388" y1="95" x2="406" y2="68" stroke="#334155" stroke-width="2"/>
  <text x="280" y="162" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">H</text>
  <text x="410" y="62" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">H</text>
  <text x="345" y="190" font-size="10" font-weight="600" fill="#475569" text-anchor="middle">สมมาตรสูงกว่า → จุดเดือดต่ำกว่า (0.9 °C)</text>
</svg>
`;

// SVG 2: Hydrogen Bonding Comparison
const CH12_SVG_HBOND = `
<svg viewBox="0 0 460 215" role="img" aria-label="เปรียบเทียบพันธะไฮโดรเจนแบบไดเมอร์ของกรดคาร์บอกซิลิกกับแอลกอฮอล์">
  <rect x="0" y="0" width="460" height="215" rx="8" fill="#f8fafc"/>
  <line x1="252" y1="16" x2="252" y2="198" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 4"/>

  <!-- LEFT: Carboxylic Acid Dimer -->
  <text x="126" y="28" font-size="11" font-weight="700" fill="#be123c" text-anchor="middle">กรดคาร์บอกซิลิก (สร้าง H-bond 2 จุด = ไดเมอร์)</text>
  <text x="26" y="114" font-size="12" font-weight="700" fill="#334155" text-anchor="middle">R</text>
  <line x1="35" y1="109" x2="54" y2="109" stroke="#334155" stroke-width="2"/>
  <text x="64" y="114" font-size="13" font-weight="700" fill="#0f172a" text-anchor="middle">C</text>
  <line x1="69" y1="99" x2="86" y2="78" stroke="#334155" stroke-width="2"/>
  <line x1="74" y1="103" x2="91" y2="82" stroke="#334155" stroke-width="2"/>
  <text x="97" y="77" font-size="12.5" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <line x1="71" y1="120" x2="88" y2="140" stroke="#334155" stroke-width="2"/>
  <text x="97" y="152" font-size="12.5" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <line x1="105" y1="147" x2="120" y2="147" stroke="#334155" stroke-width="2"/>
  <text x="128" y="152" font-size="12" font-weight="700" fill="#2563eb" text-anchor="middle">H</text>

  <line x1="107" y1="72" x2="144" y2="72" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="4 3"/>
  <line x1="136" y1="147" x2="173" y2="147" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="4 3"/>
  <rect x="112" y="99" width="56" height="20" rx="6" fill="#ffe4e6"/>
  <text x="140" y="113" font-size="9.5" font-weight="700" fill="#be123c" text-anchor="middle">2 H-bonds</text>

  <text x="152" y="77" font-size="12" font-weight="700" fill="#2563eb" text-anchor="middle">H</text>
  <line x1="160" y1="72" x2="174" y2="72" stroke="#334155" stroke-width="2"/>
  <text x="183" y="77" font-size="12.5" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <line x1="190" y1="81" x2="206" y2="100" stroke="#334155" stroke-width="2"/>
  <text x="183" y="152" font-size="12.5" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <line x1="189" y1="138" x2="205" y2="118" stroke="#334155" stroke-width="2"/>
  <line x1="194" y1="142" x2="210" y2="122" stroke="#334155" stroke-width="2"/>
  <text x="214" y="114" font-size="13" font-weight="700" fill="#0f172a" text-anchor="middle">C</text>
  <line x1="223" y1="109" x2="236" y2="109" stroke="#334155" stroke-width="2"/>
  <text x="244" y="114" font-size="12" font-weight="700" fill="#334155" text-anchor="middle">R</text>
  <text x="126" y="192" font-size="9.8" font-weight="700" fill="#be123c" text-anchor="middle">แรงยึดเหนี่ยวแข็งแรงมาก → จุดเดือดสูงกว่าแอลกอฮอล์</text>

  <!-- RIGHT: Alcohol -->
  <text x="356" y="28" font-size="11" font-weight="700" fill="#0f766e" text-anchor="middle">แอลกอฮอล์ (สร้าง H-bond 1 จุด/คู่)</text>
  <text x="278" y="114" font-size="12" font-weight="700" fill="#334155" text-anchor="middle">R</text>
  <line x1="286" y1="109" x2="303" y2="109" stroke="#334155" stroke-width="2"/>
  <text x="312" y="114" font-size="12.5" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <line x1="320" y1="109" x2="334" y2="109" stroke="#334155" stroke-width="2"/>
  <text x="342" y="114" font-size="12" font-weight="700" fill="#2563eb" text-anchor="middle">H</text>

  <line x1="352" y1="109" x2="386" y2="109" stroke="#0f766e" stroke-width="2.4" stroke-dasharray="4 3"/>
  <rect x="345" y="76" width="52" height="19" rx="6" fill="#ccfbf1"/>
  <text x="371" y="89" font-size="9.5" font-weight="700" fill="#0f766e" text-anchor="middle">1 H-bond</text>

  <text x="396" y="114" font-size="12.5" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <line x1="404" y1="109" x2="420" y2="109" stroke="#334155" stroke-width="2"/>
  <text x="430" y="114" font-size="12" font-weight="700" fill="#334155" text-anchor="middle">R</text>
  <line x1="396" y1="120" x2="396" y2="138" stroke="#334155" stroke-width="2"/>
  <text x="396" y="152" font-size="12" font-weight="700" fill="#2563eb" text-anchor="middle">H</text>
  <text x="356" y="192" font-size="9.8" font-weight="700" fill="#0f766e" text-anchor="middle">จุดเดือดสูงกว่าคีโตน/อีเทอร์ แต่ต่ำกว่ากรดฯ</text>
</svg>
`;

// ==================== BOND-LINE REACTION SVGs: SECTION 12.4 (HYDROCARBONS, ADDITION, SUBSTITUTION, GLYCOL) ====================

// 12.4-A: Alkene + Br2 (Addition / Decolorization in Dark or Light)
const CH12_RXN_ALKENE_BR2 = `
<svg viewBox="0 0 420 124" role="img" aria-label="ปฏิกิริยาการเติมโบรมีนในแอลคีน">
  <!-- But-1-ene bond-line -->
  <polyline points="20,76 46,60 72,76 98,60" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="74" y1="70" x2="96" y2="56" stroke="#0d9488" stroke-width="2.3" stroke-linecap="round"/>
  <text x="58" y="102" font-size="10" font-weight="600" fill="#475569" text-anchor="middle">แอลคีน (C=C)</text>

  <text x="115" y="72" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="128" y="53" width="38" height="24" rx="6" fill="#ffedd5" stroke="#fb923c" stroke-width="1.3"/>
  <text x="147" y="69" font-size="11.5" font-weight="700" fill="#c2410c" text-anchor="middle">Br₂</text>
  <text x="147" y="92" font-size="9" font-weight="600" fill="#c2410c" text-anchor="middle">(ส้มแดง)</text>

  <!-- Arrow -->
  <line x1="176" y1="66" x2="252" y2="66" stroke="#0f766e" stroke-width="2.2"/>
  <polygon points="252,62 260,66 252,70" fill="#0f766e"/>
  <text x="216" y="54" font-size="9.5" font-weight="700" fill="#0f5e4b" text-anchor="middle">CCl₄ (มืด/สว่าง)</text>
  <text x="216" y="83" font-size="9" font-weight="700" fill="#0d9488" text-anchor="middle">ฟอกสีทันที!</text>

  <!-- 1,2-dibromobutane bond-line -->
  <polyline points="274,76 300,60 326,76 352,60" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <!-- Br at C2 (down) -->
  <line x1="326" y1="76" x2="326" y2="96" stroke="#ea580c" stroke-width="2.2"/>
  <text x="326" y="109" font-size="11.5" font-weight="700" fill="#c2410c" text-anchor="middle">Br</text>
  <!-- Br at C1 (up-right) -->
  <line x1="352" y1="60" x2="369" y2="44" stroke="#ea580c" stroke-width="2.2"/>
  <text x="380" y="42" font-size="11.5" font-weight="700" fill="#c2410c" text-anchor="middle">Br</text>
  <text x="336" y="24" font-size="9.8" font-weight="700" fill="#0f5e4b" text-anchor="middle">1,2-dibromobutane (ไม่มีสี)</text>
</svg>
`;

// 12.4-B: Alkyne + 2Br2 (Double Addition)
const CH12_RXN_ALKYNE_BR2 = `
<svg viewBox="0 0 420 124" role="img" aria-label="ปฏิกิริยาการเติมโบรมีน 2 ขั้นในแอลไคน์">
  <!-- Prop-1-yne / But-1-yne bond-line -->
  <polyline points="18,74 44,58 70,74" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <!-- Triple bond linear from (70,74) to (102,74) -->
  <line x1="70" y1="74" x2="104" y2="74" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
  <line x1="72" y1="68" x2="102" y2="68" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/>
  <line x1="72" y1="80" x2="102" y2="80" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/>
  <text x="60" y="102" font-size="10" font-weight="600" fill="#475569" text-anchor="middle">แอลไคน์ (C≡C)</text>

  <text x="118" y="74" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="130" y="55" width="44" height="24" rx="6" fill="#ffedd5" stroke="#fb923c" stroke-width="1.3"/>
  <text x="152" y="71" font-size="11.5" font-weight="700" fill="#c2410c" text-anchor="middle">2Br₂</text>

  <!-- Arrow -->
  <line x1="184" y1="68" x2="254" y2="68" stroke="#2563eb" stroke-width="2.2"/>
  <polygon points="254,64 262,68 254,72" fill="#2563eb"/>
  <text x="220" y="56" font-size="9.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">เติม 2 ขั้น</text>
  <text x="220" y="85" font-size="9" font-weight="700" fill="#1d4ed8" text-anchor="middle">ฟอกสี 2 เท่า</text>

  <!-- 1,1,2,2-tetrabromobutane -->
  <polyline points="274,74 300,58 326,74 358,74" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <!-- 2 Br at C2 -->
  <line x1="326" y1="74" x2="318" y2="48" stroke="#ea580c" stroke-width="2"/>
  <line x1="326" y1="74" x2="326" y2="96" stroke="#ea580c" stroke-width="2"/>
  <text x="316" y="43" font-size="10.5" font-weight="700" fill="#c2410c" text-anchor="middle">Br</text>
  <text x="326" y="109" font-size="10.5" font-weight="700" fill="#c2410c" text-anchor="middle">Br</text>
  <!-- 2 Br at C1 -->
  <line x1="358" y1="74" x2="366" y2="48" stroke="#ea580c" stroke-width="2"/>
  <line x1="358" y1="74" x2="366" y2="96" stroke="#ea580c" stroke-width="2"/>
  <text x="369" y="43" font-size="10.5" font-weight="700" fill="#c2410c" text-anchor="middle">Br</text>
  <text x="370" y="109" font-size="10.5" font-weight="700" fill="#c2410c" text-anchor="middle">Br</text>
  <text x="342" y="22" font-size="9.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">เตตระโบรโมแอลเคน</text>
</svg>
`;

// 12.4-C: Alkene + H2 (Hydrogenation Addition)
const CH12_RXN_HYDROGENATION = `
<svg viewBox="0 0 420 120" role="img" aria-label="ปฏิกิริยาการเติมไฮโดรเจนในแอลคีน">
  <!-- But-2-ene bond-line -->
  <polyline points="22,74 48,58 76,58 102,74" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="50" y1="64" x2="74" y2="64" stroke="#0d9488" stroke-width="2.3" stroke-linecap="round"/>
  <text x="62" y="100" font-size="10" font-weight="600" fill="#475569" text-anchor="middle">แอลคีน (ไม่อิ่มตัว)</text>

  <text x="120" y="70" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="134" y="52" width="38" height="24" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="153" y="68" font-size="11.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">H₂</text>

  <!-- Arrow -->
  <line x1="182" y1="64" x2="262" y2="64" stroke="#0f766e" stroke-width="2.2"/>
  <polygon points="262,60 270,64 262,68" fill="#0f766e"/>
  <text x="224" y="52" font-size="9.8" font-weight="700" fill="#0f5e4b" text-anchor="middle">Ni / Pt / Pd</text>
  <text x="224" y="81" font-size="9" font-weight="600" fill="#64748b" text-anchor="middle">ไฮโดรจิเนชัน</text>

  <!-- Butane bond-line -->
  <polyline points="288,74 316,58 344,74 372,58" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <!-- Added H markers -->
  <line x1="316" y1="58" x2="316" y2="38" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="3 2"/>
  <text x="316" y="33" font-size="10.5" font-weight="700" fill="#2563eb" text-anchor="middle">H</text>
  <line x1="344" y1="74" x2="344" y2="93" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="3 2"/>
  <text x="344" y="106" font-size="10.5" font-weight="700" fill="#2563eb" text-anchor="middle">H</text>
  <text x="372" y="100" font-size="10" font-weight="700" fill="#0f5e4b" text-anchor="middle">แอลเคน (อิ่มตัว)</text>
</svg>
`;

// 12.4-D: Alkane + Br2 (UV Substitution)
const CH12_RXN_ALKANE_SUB = `
<svg viewBox="0 0 420 124" role="img" aria-label="ปฏิกิริยาการแทนที่ของแอลเคนด้วยโบรมีนและแสง UV">
  <!-- Butane bond-line -->
  <polyline points="18,74 44,58 70,74 96,58" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="44" y1="58" x2="44" y2="38" stroke="#64748b" stroke-width="1.8"/>
  <text x="44" y="33" font-size="10.5" font-weight="700" fill="#475569" text-anchor="middle">H</text>
  <text x="56" y="100" font-size="10" font-weight="600" fill="#475569" text-anchor="middle">แอลเคน (C−C)</text>

  <text x="110" y="70" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="122" y="52" width="36" height="24" rx="6" fill="#ffedd5" stroke="#fb923c" stroke-width="1.3"/>
  <text x="140" y="68" font-size="11.5" font-weight="700" fill="#c2410c" text-anchor="middle">Br₂</text>

  <!-- Arrow with UV -->
  <line x1="168" y1="64" x2="236" y2="64" stroke="#d97706" stroke-width="2.2"/>
  <polygon points="236,60 244,64 236,68" fill="#d97706"/>
  <rect x="176" y="37" width="56" height="18" rx="9" fill="#fef08a" stroke="#eab308"/>
  <text x="204" y="49" font-size="9" font-weight="700" fill="#854d0e" text-anchor="middle">☀️ แสง UV</text>
  <text x="204" y="81" font-size="9" font-weight="700" fill="#b45309" text-anchor="middle">การแทนที่</text>

  <!-- 2-bromobutane -->
  <polyline points="256,74 282,58 308,74 334,58" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="282" y1="58" x2="282" y2="38" stroke="#ea580c" stroke-width="2.2"/>
  <text x="282" y="32" font-size="11.5" font-weight="700" fill="#c2410c" text-anchor="middle">Br</text>
  <text x="295" y="100" font-size="9.5" font-weight="600" fill="#475569" text-anchor="middle">2-bromobutane</text>

  <text x="348" y="70" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="360" y="52" width="50" height="24" rx="6" fill="#ffe4e6" stroke="#f43f5e" stroke-width="1.3"/>
  <text x="385" y="68" font-size="11" font-weight="700" fill="#be123c" text-anchor="middle">HBr ↑</text>
  <text x="385" y="92" font-size="8.8" font-weight="700" fill="#be123c" text-anchor="middle">(แก๊สกรด)</text>
</svg>
`;

// 12.4-E: Benzene + Br2 (FeBr3 Substitution)
const CH12_RXN_AROMATIC_SUB = `
<svg viewBox="0 0 420 124" role="img" aria-label="ปฏิกิริยาการแทนที่ของวงเบนซีนด้วยโบรมีนและตัวเร่ง FeBr3">
  <!-- Benzene hexagon -->
  <polygon points="56,34 80,48 80,76 56,90 32,76 32,48" fill="none" stroke="#0f172a" stroke-width="2.3" stroke-linejoin="round"/>
  <circle cx="56" cy="62" r="15" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 2"/>
  <text x="56" y="109" font-size="10" font-weight="600" fill="#475569" text-anchor="middle">วงเบนซีน (C₆H₆)</text>

  <text x="100" y="67" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="112" y="50" width="36" height="24" rx="6" fill="#ffedd5" stroke="#fb923c" stroke-width="1.3"/>
  <text x="130" y="66" font-size="11.5" font-weight="700" fill="#c2410c" text-anchor="middle">Br₂</text>

  <!-- Arrow with FeBr3 -->
  <line x1="158" y1="62" x2="228" y2="62" stroke="#7c3aed" stroke-width="2.2"/>
  <polygon points="228,58 236,62 228,66" fill="#7c3aed"/>
  <text x="194" y="50" font-size="10" font-weight="700" fill="#6b21a8" text-anchor="middle">ตัวเร่ง FeBr₃</text>
  <text x="194" y="79" font-size="9" font-weight="600" fill="#6b21a8" text-anchor="middle">(ไม่ฟอกในมืด/UV)</text>

  <!-- Bromobenzene -->
  <polygon points="274,34 298,48 298,76 274,90 250,76 250,48" fill="none" stroke="#0f172a" stroke-width="2.3" stroke-linejoin="round"/>
  <circle cx="274" cy="62" r="15" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 2"/>
  <line x1="298" y1="48" x2="316" y2="38" stroke="#ea580c" stroke-width="2.2"/>
  <text x="328" y="40" font-size="11.5" font-weight="700" fill="#c2410c" text-anchor="middle">Br</text>
  <text x="274" y="109" font-size="9.5" font-weight="600" fill="#475569" text-anchor="middle">Bromobenzene</text>

  <text x="348" y="67" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="360" y="50" width="50" height="24" rx="6" fill="#ffe4e6" stroke="#f43f5e" stroke-width="1.3"/>
  <text x="385" y="66" font-size="11" font-weight="700" fill="#be123c" text-anchor="middle">HBr ↑</text>
</svg>
`;

// 12.4-F: Alkene + KMnO4 (Baeyer Test -> Glycol / Vicinal Diol!)
const CH12_RXN_GLYCOL = `
<svg viewBox="0 0 430 132" role="img" aria-label="ปฏิกิริยาฟอกสีโพแทสเซียมเปอร์แมงกาเนตของแอลคีนได้สารประกอบไกลคอล">
  <!-- Propene / But-1-ene bond-line -->
  <polyline points="18,74 44,58 70,74 96,58" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="72" y1="68" x2="94" y2="54" stroke="#9333ea" stroke-width="2.3" stroke-linecap="round"/>
  <text x="56" y="100" font-size="10" font-weight="600" fill="#475569" text-anchor="middle">แอลคีน (C=C)</text>

  <text x="110" y="70" font-size="13" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="120" y="48" width="56" height="28" rx="6" fill="#f3e8ff" stroke="#a855f7" stroke-width="1.4"/>
  <text x="148" y="66" font-size="11" font-weight="700" fill="#6b21a8" text-anchor="middle">KMnO₄</text>
  <text x="148" y="92" font-size="8.8" font-weight="700" fill="#7e22ce" text-anchor="middle">(ม่วง, เย็น)</text>

  <!-- Arrow -->
  <line x1="184" y1="62" x2="236" y2="62" stroke="#7c3aed" stroke-width="2.2"/>
  <polygon points="236,58 244,62 236,66" fill="#7c3aed"/>
  <text x="210" y="50" font-size="9.5" font-weight="700" fill="#6b21a8" text-anchor="middle">H₂O, เย็น</text>
  <text x="210" y="79" font-size="9" font-weight="700" fill="#6b21a8" text-anchor="middle">ออกซิเดชัน</text>

  <!-- Vicinal Diol (Glycol) bond-line -->
  <rect x="250" y="14" width="118" height="106" rx="9" fill="#ecfdf5" stroke="#10b981" stroke-width="1.3" stroke-dasharray="4 2"/>
  <polyline points="260,74 284,58 308,74 332,58" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <!-- OH at C2 (down) -->
  <line x1="308" y1="74" x2="308" y2="91" stroke="#dc2626" stroke-width="2.1"/>
  <text x="308" y="103" font-size="11" font-weight="700" fill="#dc2626" text-anchor="middle">OH</text>
  <!-- OH at C1 (up-right) -->
  <line x1="332" y1="58" x2="345" y2="43" stroke="#dc2626" stroke-width="2.1"/>
  <text x="352" y="38" font-size="11" font-weight="700" fill="#dc2626" text-anchor="middle">OH</text>
  <text x="309" y="28" font-size="9.5" font-weight="700" fill="#065f46" text-anchor="middle">สารประกอบไกลคอล</text>
  <text x="309" y="116" font-size="8.6" font-weight="700" fill="#047857" text-anchor="middle">(Diol: −OH ติดกัน 2 หมู่)</text>

  <!-- + MnO2 precipitate -->
  <text x="378" y="70" font-size="13" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="387" y="48" width="38" height="28" rx="6" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
  <text x="406" y="66" font-size="9.5" font-weight="700" fill="#78350f" text-anchor="middle">MnO₂↓</text>
  <text x="406" y="92" font-size="8.4" font-weight="700" fill="#78350f" text-anchor="middle">ตะกอน</text>
  <text x="406" y="102" font-size="8.4" font-weight="700" fill="#78350f" text-anchor="middle">น้ำตาล</text>
</svg>
`;

// ==================== BOND-LINE REACTION SVGs: SECTION 12.5 (O & N COMPOUNDS) ====================

// 12.5-A: Alcohol + Na -> Alkoxide + 1/2 H2
const CH12_RXN_ALC_NA = `
<svg viewBox="0 0 420 120" role="img" aria-label="ปฏิกิริยาแอลกอฮอล์กับโลหะโซเดียม">
  <!-- Propan-1-ol bond-line -->
  <polyline points="18,74 44,58 70,74 92,61" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="104" y="60" font-size="12" font-weight="700" fill="#dc2626" text-anchor="middle">OH</text>
  <text x="60" y="100" font-size="10" font-weight="600" fill="#475569" text-anchor="middle">แอลกอฮอล์</text>

  <text x="128" y="68" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="140" y="50" width="34" height="24" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.3"/>
  <text x="157" y="66" font-size="11.5" font-weight="700" fill="#1e293b" text-anchor="middle">Na</text>

  <!-- Arrow -->
  <line x1="184" y1="62" x2="232" y2="62" stroke="#0f766e" stroke-width="2.2"/>
  <polygon points="232,58 240,62 232,66" fill="#0f766e"/>

  <!-- Sodium alkoxide -->
  <polyline points="248,74 274,58 300,74 320,62" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="339" y="61" font-size="11.5" font-weight="700" fill="#dc2626" text-anchor="middle">O⁻Na⁺</text>
  <text x="296" y="100" font-size="9.5" font-weight="600" fill="#475569" text-anchor="middle">อัลคอกไซด์</text>

  <text x="366" y="68" font-size="13" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="375" y="49" width="41" height="26" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
  <text x="395" y="66" font-size="10.5" font-weight="700" fill="#0369a1" text-anchor="middle">½H₂↑</text>
</svg>
`;

// 12.5-B: Carboxylic acid + NaHCO3 -> Salt + H2O + CO2
const CH12_RXN_ACID_NAHCO3 = `
<svg viewBox="0 0 430 124" role="img" aria-label="ปฏิกิริยากรดคาร์บอกซิลิกกับโซเดียมไฮโดรเจนคาร์บอเนต">
  <!-- Propanoic acid bond-line -->
  <polyline points="16,62 42,76 68,62 88,73" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="65" y1="62" x2="65" y2="38" stroke="#dc2626" stroke-width="2"/>
  <line x1="71" y1="62" x2="71" y2="38" stroke="#dc2626" stroke-width="2"/>
  <text x="68" y="33" font-size="11.5" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <text x="100" y="81" font-size="11.5" font-weight="700" fill="#dc2626" text-anchor="middle">OH</text>
  <text x="58" y="106" font-size="9.8" font-weight="600" fill="#475569" text-anchor="middle">กรดคาร์บอกซิลิก</text>

  <text x="122" y="69" font-size="13" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="132" y="51" width="56" height="24" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="160" y="67" font-size="10.5" font-weight="700" fill="#92400e" text-anchor="middle">NaHCO₃</text>

  <!-- Arrow -->
  <line x1="196" y1="63" x2="232" y2="63" stroke="#be123c" stroke-width="2.2"/>
  <polygon points="232,59 240,63 232,67" fill="#be123c"/>

  <!-- Sodium carboxylate -->
  <polyline points="246,62 272,76 298,62 316,72" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="295" y1="62" x2="295" y2="38" stroke="#dc2626" stroke-width="2"/>
  <line x1="301" y1="62" x2="301" y2="38" stroke="#dc2626" stroke-width="2"/>
  <text x="298" y="33" font-size="11.5" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <text x="336" y="80" font-size="10.8" font-weight="700" fill="#dc2626" text-anchor="middle">O⁻Na⁺</text>

  <text x="364" y="68" font-size="12" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="373" y="40" width="52" height="24" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
  <text x="399" y="56" font-size="10.5" font-weight="700" fill="#0369a1" text-anchor="middle">CO₂ ↑</text>
  <text x="399" y="82" font-size="10" font-weight="700" fill="#64748b" text-anchor="middle">+ H₂O</text>
</svg>
`;

// 12.5-C: Aldehyde + Benedict's Reagent (Red-brick Cu2O)
const CH12_RXN_ALDEHYDE_BEN = `
<svg viewBox="0 0 430 124" role="img" aria-label="ปฏิกิริยาแอลดีไฮด์กับสารละลายเบเนดิกต์ได้ตะกอนแดงอิฐ">
  <!-- Propanal bond-line -->
  <polyline points="18,62 44,76 70,62 90,73" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="67" y1="62" x2="67" y2="38" stroke="#dc2626" stroke-width="2"/>
  <line x1="73" y1="62" x2="73" y2="38" stroke="#dc2626" stroke-width="2"/>
  <text x="70" y="33" font-size="11.5" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <text x="98" y="81" font-size="11.5" font-weight="700" fill="#2563eb" text-anchor="middle">H</text>
  <text x="58" y="106" font-size="9.8" font-weight="600" fill="#475569" text-anchor="middle">แอลดีไฮด์ (−CHO)</text>

  <!-- Arrow with Cu2+/OH- -->
  <line x1="116" y1="63" x2="216" y2="63" stroke="#0284c7" stroke-width="2.2"/>
  <polygon points="216,59 224,63 216,67" fill="#0284c7"/>
  <text x="168" y="48" font-size="9.5" font-weight="700" fill="#0369a1" text-anchor="middle">Cu²⁺ / OH⁻ (เบเนดิกต์)</text>
  <text x="168" y="80" font-size="9" font-weight="700" fill="#dc2626" text-anchor="middle">Δ (อุ่นร้อน)</text>

  <!-- Carboxylate -->
  <polyline points="236,62 262,76 288,62 308,73" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="285" y1="62" x2="285" y2="38" stroke="#dc2626" stroke-width="2"/>
  <line x1="291" y1="62" x2="291" y2="38" stroke="#dc2626" stroke-width="2"/>
  <text x="288" y="33" font-size="11.5" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <text x="318" y="80" font-size="11.5" font-weight="700" fill="#dc2626" text-anchor="middle">O⁻</text>

  <text x="338" y="68" font-size="13" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="348" y="46" width="74" height="32" rx="7" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.4"/>
  <text x="385" y="61" font-size="10.5" font-weight="700" fill="#991b1b" text-anchor="middle">Cu₂O ↓</text>
  <text x="385" y="74" font-size="8.5" font-weight="700" fill="#b91c1c" text-anchor="middle">(ตะกอนแดงอิฐ)</text>
</svg>
`;

// 12.5-D: Esterification (Acid + Alcohol <-> Ester + H2O)
const CH12_RXN_ESTER = `
<svg viewBox="0 0 440 130" role="img" aria-label="ปฏิกิริยาเอสเทอริฟิเคชันแบบเส้นพันธะ">
  <!-- Ethanoic acid (green acyl) -->
  <polyline points="14,76 40,62 60,74" fill="none" stroke="#047857" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="37" y1="62" x2="37" y2="38" stroke="#047857" stroke-width="2"/>
  <line x1="43" y1="62" x2="43" y2="38" stroke="#047857" stroke-width="2"/>
  <text x="40" y="33" font-size="11.5" font-weight="700" fill="#047857" text-anchor="middle">O</text>
  <rect x="61" y="64" width="26" height="19" rx="5" fill="#ffe4e6"/>
  <text x="74" y="78" font-size="11" font-weight="700" fill="#dc2626" text-anchor="middle">OH</text>
  <text x="44" y="106" font-size="9.5" font-weight="700" fill="#047857" text-anchor="middle">กรดคาร์บอกซิลิก</text>

  <text x="97" y="70" font-size="13" font-weight="700" fill="#334155" text-anchor="middle">+</text>

  <!-- Ethanol (blue alkoxy) -->
  <rect x="106" y="64" width="16" height="19" rx="5" fill="#ffe4e6"/>
  <text x="114" y="78" font-size="11" font-weight="700" fill="#dc2626" text-anchor="middle">H</text>
  <text x="128" y="78" font-size="11.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">O</text>
  <polyline points="136,72 156,62 180,76" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="148" y="106" font-size="9.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">แอลกอฮอล์</text>

  <!-- Reversible Arrow -->
  <text x="218" y="50" font-size="9" font-weight="700" fill="#b45309" text-anchor="middle">H₂SO₄ เข้มข้น</text>
  <text x="218" y="70" font-size="20" font-weight="700" fill="#0f172a" text-anchor="middle">⇌</text>
  <text x="218" y="86" font-size="9" font-weight="700" fill="#dc2626" text-anchor="middle">Δ (ผันกลับได้)</text>

  <!-- Ester product (green + blue) -->
  <polyline points="256,76 282,62 302,73" fill="none" stroke="#047857" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="279" y1="62" x2="279" y2="38" stroke="#047857" stroke-width="2"/>
  <line x1="285" y1="62" x2="285" y2="38" stroke="#047857" stroke-width="2"/>
  <text x="282" y="33" font-size="11.5" font-weight="700" fill="#047857" text-anchor="middle">O</text>
  <text x="312" y="80" font-size="11.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">O</text>
  <polyline points="320,73 340,62 364,76" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="312" y="106" font-size="9.5" font-weight="700" fill="#0f5e4b" text-anchor="middle">เอสเทอร์ (กลิ่นหอม)</text>

  <text x="378" y="70" font-size="13" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="389" y="53" width="42" height="24" rx="6" fill="#ffe4e6" stroke="#f43f5e" stroke-width="1.3"/>
  <text x="410" y="69" font-size="10.5" font-weight="700" fill="#be123c" text-anchor="middle">H₂O</text>
</svg>
`;

// 12.5-E: Acid Hydrolysis of Ester
const CH12_RXN_ESTER_HYD_ACID = `
<svg viewBox="0 0 430 124" role="img" aria-label="ไฮโดรลิซิสของเอสเทอร์ในกรดแบบเส้นพันธะ">
  <!-- Ester with cleavage line -->
  <polyline points="14,76 40,62 60,73" fill="none" stroke="#047857" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="37" y1="62" x2="37" y2="38" stroke="#047857" stroke-width="2"/>
  <line x1="43" y1="62" x2="43" y2="38" stroke="#047857" stroke-width="2"/>
  <text x="40" y="33" font-size="11.5" font-weight="700" fill="#047857" text-anchor="middle">O</text>
  <!-- Cleavage dash -->
  <line x1="56" y1="50" x2="48" y2="86" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3 2"/>
  <text x="69" y="80" font-size="11.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">O</text>
  <polyline points="77,73 97,62 121,76" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="68" y="106" font-size="9.5" font-weight="600" fill="#475569" text-anchor="middle">ตัดพันธะ C(=O)┆O−R′</text>

  <!-- Reversible Arrow -->
  <text x="172" y="50" font-size="9.5" font-weight="700" fill="#dc2626" text-anchor="middle">H⁺ / H₂O</text>
  <text x="172" y="70" font-size="20" font-weight="700" fill="#0f172a" text-anchor="middle">⇌</text>
  <text x="172" y="86" font-size="9" font-weight="700" fill="#64748b" text-anchor="middle">Δ (ผันกลับได้)</text>

  <!-- Carboxylic acid -->
  <polyline points="222,76 248,62 268,73" fill="none" stroke="#047857" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="245" y1="62" x2="245" y2="38" stroke="#047857" stroke-width="2"/>
  <line x1="251" y1="62" x2="251" y2="38" stroke="#047857" stroke-width="2"/>
  <text x="248" y="33" font-size="11.5" font-weight="700" fill="#047857" text-anchor="middle">O</text>
  <text x="280" y="80" font-size="11.5" font-weight="700" fill="#dc2626" text-anchor="middle">OH</text>
  <text x="256" y="106" font-size="9.5" font-weight="700" fill="#047857" text-anchor="middle">กรดคาร์บอกซิลิก</text>

  <text x="308" y="70" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">+</text>

  <!-- Alcohol -->
  <text x="334" y="80" font-size="11.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">HO</text>
  <polyline points="348,73 368,62 394,76" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="368" y="106" font-size="9.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">แอลกอฮอล์</text>
</svg>
`;

// 12.5-F: Saponification (Base Hydrolysis of Ester)
const CH12_RXN_SAPONIFICATION = `
<svg viewBox="0 0 430 124" role="img" aria-label="ปฏิกิริยาสะปอนนิฟิเคชันไฮโดรลิซิสเอสเทอร์ในเบส">
  <!-- Ester with cleavage line -->
  <polyline points="14,76 40,62 60,73" fill="none" stroke="#047857" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="37" y1="62" x2="37" y2="38" stroke="#047857" stroke-width="2"/>
  <line x1="43" y1="62" x2="43" y2="38" stroke="#047857" stroke-width="2"/>
  <text x="40" y="33" font-size="11.5" font-weight="700" fill="#047857" text-anchor="middle">O</text>
  <line x1="56" y1="50" x2="48" y2="86" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3 2"/>
  <text x="69" y="80" font-size="11.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">O</text>
  <polyline points="77,73 97,62 121,76" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="68" y="106" font-size="9.5" font-weight="600" fill="#475569" text-anchor="middle">เอสเทอร์ / ไขมัน</text>

  <!-- One-way Arrow with NaOH -->
  <line x1="134" y1="64" x2="200" y2="64" stroke="#d97706" stroke-width="2.3"/>
  <polygon points="200,60 208,64 200,68" fill="#d97706"/>
  <text x="170" y="51" font-size="9.8" font-weight="700" fill="#b45309" text-anchor="middle">NaOH, Δ</text>
  <text x="170" y="81" font-size="8.8" font-weight="700" fill="#b45309" text-anchor="middle">สมบูรณ์ไม่ผันกลับ</text>

  <!-- Carboxylate Salt (Soap) -->
  <polyline points="218,76 244,62 262,72" fill="none" stroke="#047857" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="241" y1="62" x2="241" y2="38" stroke="#047857" stroke-width="2"/>
  <line x1="247" y1="62" x2="247" y2="38" stroke="#047857" stroke-width="2"/>
  <text x="244" y="33" font-size="11.5" font-weight="700" fill="#047857" text-anchor="middle">O</text>
  <text x="283" y="80" font-size="10.8" font-weight="700" fill="#dc2626" text-anchor="middle">O⁻Na⁺</text>
  <text x="256" y="106" font-size="9.3" font-weight="700" fill="#047857" text-anchor="middle">เกลือคาร์บอกซิเลต (สบู่)</text>

  <text x="314" y="70" font-size="13" font-weight="700" fill="#334155" text-anchor="middle">+</text>

  <!-- Alcohol -->
  <text x="339" y="80" font-size="11.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">HO</text>
  <polyline points="353,73 373,62 399,76" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="374" y="106" font-size="9.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">แอลกอฮอล์</text>
</svg>
`;

// 12.5-G: Amide Hydrolysis (Acid vs Base branches)
const CH12_RXN_AMIDE_HYD = `
<svg viewBox="0 0 430 144" role="img" aria-label="ไฮโดรลิซิสของเอไมด์ในกรดและในเบสแบบเส้นพันธะ">
  <!-- Amide on left -->
  <polyline points="14,82 40,68 60,79" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="37" y1="68" x2="37" y2="44" stroke="#dc2626" stroke-width="2"/>
  <line x1="43" y1="68" x2="43" y2="44" stroke="#dc2626" stroke-width="2"/>
  <text x="40" y="39" font-size="11.5" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <line x1="56" y1="56" x2="48" y2="92" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="3 2"/>
  <text x="76" y="86" font-size="11.5" font-weight="700" fill="#2563eb" text-anchor="middle">NH₂</text>
  <text x="52" y="114" font-size="9.8" font-weight="700" fill="#475569" text-anchor="middle">เอไมด์ (เป็นกลาง)</text>

  <!-- Top branch: Acid -->
  <path d="M 102 66 L 146 38 L 214 38" fill="none" stroke="#dc2626" stroke-width="2"/>
  <polygon points="214,34 222,38 214,42" fill="#dc2626"/>
  <text x="176" y="30" font-size="9.2" font-weight="700" fill="#be123c" text-anchor="middle">ในกรด (H⁺/H₂O, Δ)</text>

  <polyline points="232,46 254,34 272,44" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
  <line x1="251" y1="34" x2="251" y2="16" stroke="#dc2626" stroke-width="1.8"/>
  <line x1="257" y1="34" x2="257" y2="16" stroke="#dc2626" stroke-width="1.8"/>
  <text x="254" y="13" font-size="10.5" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <text x="284" y="50" font-size="10.5" font-weight="700" fill="#dc2626" text-anchor="middle">OH</text>
  <text x="308" y="44" font-size="12" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="320" y="25" width="46" height="24" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="343" y="41" font-size="10.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">NH₄⁺</text>

  <!-- Bottom branch: Base -->
  <path d="M 102 82 L 146 108 L 214 108" fill="none" stroke="#2563eb" stroke-width="2"/>
  <polygon points="214,104 222,108 214,112" fill="#2563eb"/>
  <text x="176" y="100" font-size="9.2" font-weight="700" fill="#1d4ed8" text-anchor="middle">ในเบส (OH⁻, Δ)</text>

  <polyline points="232,116 254,104 272,114" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
  <line x1="251" y1="104" x2="251" y2="86" stroke="#dc2626" stroke-width="1.8"/>
  <line x1="257" y1="104" x2="257" y2="86" stroke="#dc2626" stroke-width="1.8"/>
  <text x="254" y="83" font-size="10.5" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <text x="283" y="120" font-size="10.5" font-weight="700" fill="#dc2626" text-anchor="middle">O⁻</text>
  <text x="306" y="114" font-size="12" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="318" y="95" width="98" height="26" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="367" y="112" font-size="10" font-weight="700" fill="#1e40af" text-anchor="middle">NH₃↑ (ลิตมัส→น้ำเงิน)</text>
</svg>
`;

// 12.5-H: Acid-Base Properties (Carboxylic Acid vs Amine)
const CH12_RXN_ACID_BASE = `
<svg viewBox="0 0 430 144" role="img" aria-label="สมบัติกรดอ่อนของกรดคาร์บอกซิลิกและเบสอ่อนของเอมีน">
  <!-- Row 1: Carboxylic Acid -->
  <rect x="8" y="8" width="414" height="58" rx="8" fill="#fff1f2" stroke="#fecdd3"/>
  <polyline points="20,44 44,32 62,42" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
  <line x1="41" y1="32" x2="41" y2="18" stroke="#dc2626" stroke-width="1.8"/>
  <line x1="47" y1="32" x2="47" y2="18" stroke="#dc2626" stroke-width="1.8"/>
  <text x="44" y="16" font-size="9.8" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <text x="74" y="48" font-size="10.5" font-weight="700" fill="#dc2626" text-anchor="middle">OH</text>
  <text x="108" y="42" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">+ H₂O</text>
  <text x="150" y="44" font-size="16" font-weight="700" fill="#be123c" text-anchor="middle">⇌</text>
  <polyline points="172,44 196,32 214,42" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
  <line x1="193" y1="32" x2="193" y2="18" stroke="#dc2626" stroke-width="1.8"/>
  <line x1="199" y1="32" x2="199" y2="18" stroke="#dc2626" stroke-width="1.8"/>
  <text x="196" y="16" font-size="9.8" font-weight="700" fill="#dc2626" text-anchor="middle">O</text>
  <text x="224" y="48" font-size="10.5" font-weight="700" fill="#dc2626" text-anchor="middle">O⁻</text>
  <text x="260" y="42" font-size="10.8" font-weight="700" fill="#be123c" text-anchor="middle">+ H₃O⁺</text>
  <rect x="302" y="24" width="110" height="24" rx="12" fill="#ffe4e6" stroke="#f43f5e"/>
  <text x="357" y="40" font-size="9.5" font-weight="700" fill="#be123c" text-anchor="middle">กรดอ่อน (pH &lt; 7)</text>

  <!-- Row 2: Amine -->
  <rect x="8" y="78" width="414" height="58" rx="8" fill="#eff6ff" stroke="#bfdbfe"/>
  <polyline points="20,114 44,102 64,113" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
  <text x="80" y="118" font-size="10.8" font-weight="700" fill="#1d4ed8" text-anchor="middle">NH₂</text>
  <!-- Lone pair dots above N -->
  <circle cx="71" cy="103" r="1.6" fill="#2563eb"/>
  <circle cx="77" cy="103" r="1.6" fill="#2563eb"/>
  <text x="116" y="112" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">+ H₂O</text>
  <text x="155" y="114" font-size="16" font-weight="700" fill="#1d4ed8" text-anchor="middle">⇌</text>
  <polyline points="176,114 200,102 220,113" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
  <text x="238" y="118" font-size="10.8" font-weight="700" fill="#1d4ed8" text-anchor="middle">NH₃⁺</text>
  <text x="276" y="112" font-size="10.8" font-weight="700" fill="#1d4ed8" text-anchor="middle">+ OH⁻</text>
  <rect x="302" y="94" width="110" height="24" rx="12" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="357" y="110" font-size="9.5" font-weight="700" fill="#1e40af" text-anchor="middle">เบสอ่อน (pH &gt; 7)</text>
</svg>
`;

const CH12_HTML = `
<!-- ==================== CHAPTER 12: ORGANIC CHEMISTRY ==================== -->
<div id="view-ch12" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">เคมี ม.6 • บทที่ 12 (เข้มข้นระดับ A-Level + แล็บจำลอง)</span>
    <h2>เคมีอินทรีย์ (Organic Chemistry)</h2>
    <p>สรุปครบทุกประเด็นออกสอบ A-Level: <strong>ไอโซเมอร์โครงสร้างและซิส–ทรานส์</strong>, <strong>12 หมู่ฟังก์ชันและการอ่านชื่อ IUPAC</strong>, <strong>การเปรียบเทียบจุดเดือดและการละลายน้ำ</strong>, <strong>ปฏิกิริยาการฟอกจางสี–การเติม–การแทนที่–สารประกอบไกลคอล</strong> และ <strong>ปฏิกิริยาสารที่มี O, N แบบเส้นพันธะ</strong> พร้อมห้องแล็บจำลอง 2 ชุด</p>
  </section>

  <!-- ==================== 12.1 ISOMERS ==================== -->
  <section class="card" id="sec-ch12-isomer">
    <div class="section-title">
      <div class="section-num">12.1</div>
      <h3>พันธะของคาร์บอนและไอโซเมอร์ของสารประกอบอินทรีย์ (Isomers)</h3>
    </div>

    <p>คาร์บอน (C) ในสารประกอบอินทรีย์สร้างพันธะโคเวเลนต์ครบ <strong>4 พันธะเสมอ</strong> (พันธะเดี่ยว, คู่ หรือสาม) โดย <strong>ไอโซเมอร์ (Isomers)</strong> คือสารที่มี <strong>สูตรโมเลกุลเหมือนกัน</strong> แต่ <strong>สูตรโครงสร้างต่างกัน</strong> จึงมีสมบัติทางกายภาพหรือเคมีต่างกัน</p>

    <div class="ch12-formula-grid">
      <div class="ch12-fcard">
        <h5>1. ไอโซเมอร์โครงสร้าง (Structural Isomers)</h5>
        <ul>
          <li><strong>ไอโซเมอร์แบบโซ่ (Chain):</strong> การแตกกิ่งต่างกัน เช่น บิวเทน vs 2-เมทิลโพรเพน (C<sub>4</sub>H<sub>10</sub>)</li>
          <li><strong>ไอโซเมอร์แบบตำแหน่ง (Position):</strong> ตำแหน่งพันธะคู่/หมู่ฟังก์ชันต่างกัน เช่น propan-1-ol vs propan-2-ol</li>
          <li><strong>ไอโซเมอร์ต่างหมู่ฟังก์ชัน (Functional):</strong> สูตรโมเลกุลเดียวกันแต่คนละหมู่ฟังก์ชัน (ออกสอบบ่อยมาก!)</li>
        </ul>
      </div>
      <div class="ch12-fcard blue">
        <h5>2. ไอโซเมอร์เรขาคณิต (Cis–Trans Isomers)</h5>
        <ul>
          <li>พบใน <strong>แอลคีน (C=C)</strong> ที่พันธะคู่หมุนรอบตัวเองไม่ได้</li>
          <li><strong>เงื่อนไขสำคัญ:</strong> คาร์บอนแต่ละฝั่งของพันธะคู่ต้องมี <strong>หมู่ที่มาเกาะต่างกัน 2 หมู่</strong> (a ≠ b และ c ≠ d)</li>
          <li><strong>cis:</strong> หมู่เหมือนกันอยู่ฝั่งเดียวกัน &nbsp;|&nbsp; <strong>trans:</strong> อยู่ตรงข้ามกัน</li>
        </ul>
      </div>
    </div>

    <h4>คู่ไอโซเมอร์ต่างหมู่ฟังก์ชันที่ออกสอบ A-Level บ่อยที่สุด</h4>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>สูตรโมเลกุลทั่วไป</th>
            <th>คู่หมู่ฟังก์ชันที่เป็นไอโซเมอร์กัน</th>
            <th>ตัวอย่างคู่ไอโซเมอร์</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>C<sub>n</sub>H<sub>2n</sub></strong> (n ≥ 3)</td>
            <td><strong>แอลคีน (Alkene)</strong> กับ <strong>ไซโคลแอลเคน (Cycloalkane)</strong></td>
            <td>Propene กับ Cyclopropane (C<sub>3</sub>H<sub>6</sub>)</td>
          </tr>
          <tr>
            <td><strong>C<sub>n</sub>H<sub>2n+2</sub>O</strong> (n ≥ 2)</td>
            <td><strong>แอลกอฮอล์ (Alcohol)</strong> กับ <strong>อีเทอร์ (Ether)</strong></td>
            <td>Ethanol กับ Methoxymethane (C<sub>2</sub>H<sub>6</sub>O)</td>
          </tr>
          <tr>
            <td><strong>C<sub>n</sub>H<sub>2n</sub>O</strong> (n ≥ 3)</td>
            <td><strong>แอลดีไฮด์ (Aldehyde)</strong> กับ <strong>คีโตน (Ketone)</strong></td>
            <td>Propanal กับ Propanone (C<sub>3</sub>H<sub>6</sub>O)</td>
          </tr>
          <tr>
            <td><strong>C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub></strong> (n ≥ 2)</td>
            <td><strong>กรดคาร์บอกซิลิก</strong> กับ <strong>เอสเทอร์ (Ester)</strong></td>
            <td>Ethanoic acid กับ Methyl methanoate (C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="ch12-svg-grid">
      <div class="ch12-svg-card">
        <div class="ch12-svg-title">
          <span>เปรียบเทียบไอโซเมอร์แบบซิส (cis) และทรานส์ (trans)</span>
          <span class="pill blue">C<sub>4</sub>H<sub>8</sub> (but-2-ene)</span>
        </div>
        ${CH12_SVG_CISTRANS}
        <p class="ch12-svg-caption">สังเกตว่า <strong>but-1-ene (CH<sub>2</sub>=CHCH<sub>2</sub>CH<sub>3</sub>) ไม่มี cis–trans</strong> เพราะคาร์บอนตัวแรกของพันธะคู่มี H เหมือนกัน 2 อะตอม</p>
      </div>
    </div>

    <div class="ch12-work-box">
      <div class="ch12-work-header">
        <div class="ch12-work-title">🧮 ตัวอย่าง A-Level 12.1: นับจำนวนไอโซเมอร์โครงสร้างของสูตร C<sub>4</sub>H<sub>10</sub>O</div>
        <button type="button" class="ch12-toggle-btn" onclick="ch12ToggleSolution(this, 'ch12SolIso')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">สารประกอบอินทรีย์สูตรโมเลกุล <strong>C<sub>4</sub>H<sub>10</sub>O</strong> มีไอโซเมอร์โครงสร้างที่เป็น <strong>แอลกอฮอล์</strong> และ <strong>อีเทอร์</strong> อย่างละกี่ไอโซเมอร์ (รวมทั้งหมดกี่ไอโซเมอร์)</p>
      <div class="ch12-solution-body" id="ch12SolIso">
        <div class="ch12-sol-step">1. <strong>แอลกอฮอล์ (C<sub>4</sub>H<sub>9</sub>−OH) มี 4 ไอโซเมอร์:</strong><br>
          • โซ่ตรง 4 C: <strong>butan-1-ol</strong>, <strong>butan-2-ol</strong> (2 แบบ)<br>
          • โซ่กิ่ง 3 C + 1 กิ่ง: <strong>2-methylpropan-1-ol</strong>, <strong>2-methylpropan-2-ol</strong> (2 แบบ)
        </div>
        <div class="ch12-sol-step">2. <strong>อีเทอร์ (R−O−R′) มี 3 ไอโซเมอร์:</strong><br>
          • แบ่ง C เป็น 1 + 3 (โซ่ตรง): <strong>1-methoxypropane</strong><br>
          • แบ่ง C เป็น 1 + 3 (โซ่กิ่ง): <strong>2-methoxypropane</strong><br>
          • แบ่ง C เป็น 2 + 2: <strong>ethoxyethane</strong>
        </div>
        <div class="ch12-sol-step">3. <strong>สรุป:</strong> แอลกอฮอล์ <strong>4</strong> ไอโซเมอร์ + อีเทอร์ <strong>3</strong> ไอโซเมอร์ = รวม <strong>7 ไอโซเมอร์</strong></div>
      </div>
    </div>
  </section>

  <!-- ==================== 12.2 FUNCTIONAL GROUPS & IUPAC ==================== -->
  <section class="card" id="sec-ch12-iupac">
    <div class="section-title">
      <div class="section-num">12.2</div>
      <h3>หมู่ฟังก์ชันและการเรียกชื่อตามระบบ IUPAC</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ประเภทสารประกอบ</th>
            <th>หมู่ฟังก์ชัน</th>
            <th>สูตรทั่วไป</th>
            <th>คำลงท้าย IUPAC</th>
            <th>ตัวอย่างชื่อ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>แอลเคน (Alkane)</strong></td>
            <td>พันธะเดี่ยว C−C</td>
            <td>C<sub>n</sub>H<sub>2n+2</sub></td>
            <td><strong>-ane</strong></td>
            <td>Propane (C<sub>3</sub>H<sub>8</sub>)</td>
          </tr>
          <tr>
            <td><strong>แอลคีน (Alkene)</strong></td>
            <td>พันธะคู่ C=C</td>
            <td>C<sub>n</sub>H<sub>2n</sub></td>
            <td><strong>-ene</strong></td>
            <td>Prop-1-ene</td>
          </tr>
          <tr>
            <td><strong>แอลไคน์ (Alkyne)</strong></td>
            <td>พันธะสาม C≡C</td>
            <td>C<sub>n</sub>H<sub>2n−2</sub></td>
            <td><strong>-yne</strong></td>
            <td>But-2-yne</td>
          </tr>
          <tr>
            <td><strong>แอโรมาติก (Aromatic)</strong></td>
            <td>วงเบนซีน (C<sub>6</sub>H<sub>6</sub>)</td>
            <td>Ar−H</td>
            <td><strong>-benzene</strong></td>
            <td>Methylbenzene</td>
          </tr>
          <tr>
            <td><strong>แอลกอฮอล์ (Alcohol)</strong></td>
            <td>ไฮดรอกซิล (−OH)</td>
            <td>R−OH</td>
            <td><strong>-ol</strong></td>
            <td>Ethanol, Propan-2-ol</td>
          </tr>
          <tr>
            <td><strong>อีเทอร์ (Ether)</strong></td>
            <td>แอลคอกซี (−O−)</td>
            <td>R−O−R′</td>
            <td><strong>alkoxy...ane</strong></td>
            <td>Methoxyethane</td>
          </tr>
          <tr>
            <td><strong>แอลดีไฮด์ (Aldehyde)</strong></td>
            <td>คาร์บอกซาลดีไฮด์ (−CHO)</td>
            <td>R−CHO</td>
            <td><strong>-al</strong></td>
            <td>Propanal</td>
          </tr>
          <tr>
            <td><strong>คีโตน (Ketone)</strong></td>
            <td>คาร์บอนิล (−CO−)</td>
            <td>R−CO−R′</td>
            <td><strong>-one</strong></td>
            <td>Propanone, Butan-2-one</td>
          </tr>
          <tr>
            <td><strong>กรดคาร์บอกซิลิก</strong></td>
            <td>คาร์บอกซิล (−COOH)</td>
            <td>R−COOH</td>
            <td><strong>-oic acid</strong></td>
            <td>Ethanoic acid</td>
          </tr>
          <tr>
            <td><strong>เอสเทอร์ (Ester)</strong></td>
            <td>แอลคอกซีคาร์บอนิล (−COO−)</td>
            <td>R−COO−R′</td>
            <td><strong>...yl ...oate</strong></td>
            <td>Ethyl ethanoate</td>
          </tr>
          <tr>
            <td><strong>เอมีน (Amine)</strong></td>
            <td>อะมิโน (−NH<sub>2</sub>)</td>
            <td>R−NH<sub>2</sub></td>
            <td><strong>-amine</strong></td>
            <td>Ethanamine</td>
          </tr>
          <tr>
            <td><strong>เอไมด์ (Amide)</strong></td>
            <td>เอไมด์ (−CONH<sub>2</sub>)</td>
            <td>R−CONH<sub>2</sub></td>
            <td><strong>-amide</strong></td>
            <td>Ethanamide</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="ch12-eq-box">
      <div class="ch12-eq-row">
        <span>📌 <strong>คำนำหน้าจำนวน C (1–10):</strong></span>
        <span>1 = <strong>meth-</strong> • 2 = <strong>eth-</strong> • 3 = <strong>prop-</strong> • 4 = <strong>but-</strong> • 5 = <strong>pent-</strong> • 6 = <strong>hex-</strong> • 7 = <strong>hept-</strong> • 8 = <strong>oct-</strong> • 9 = <strong>non-</strong> • 10 = <strong>dec-</strong></span>
      </div>
      <div class="ch12-eq-row">
        <span>• <strong>หลักอ่านชื่อ IUPAC 3 ขั้น:</strong></span>
        <span>1) เลือกโซ่ C ยาวสุดที่มีหมู่ฟังก์ชันหลัก &nbsp;→&nbsp; 2) นับเลขให้หมู่ฟังก์ชันหลักได้เลขต่ำสุด (−COOH, −CHO, −CONH<sub>2</sub> เป็นเลข 1 เสมอ) &nbsp;→&nbsp; 3) อ่านชื่อกิ่งเรียงตามลำดับอักษร A–Z นำหน้าโซ่หลัก</span>
      </div>
      <div class="ch12-eq-row highlight">
        <span>🔑 <strong>การอ่านชื่อเอสเทอร์ (R−COO−R′) — ห้ามสลับฝั่ง!:</strong></span>
        <span>อ่านฝั่ง <strong>แอลกอฮอล์ (−O−R′)</strong> ลงท้าย <strong>-yl</strong> ก่อน &nbsp;แล้วตามด้วยฝั่ง <strong>กรด (R−COO−)</strong> ลงท้าย <strong>-oate</strong> &nbsp;(เช่น CH<sub>3</sub>CH<sub>2</sub>COOCH<sub>3</sub> = <strong>Methyl propanoate</strong>)</span>
      </div>
    </div>
  </section>

  <!-- ==================== 12.3 PHYSICAL PROPERTIES ==================== -->
  <section class="card" id="sec-ch12-props">
    <div class="section-title">
      <div class="section-num">12.3</div>
      <h3>สมบัติทางกายภาพ: จุดเดือดและการละลายน้ำ</h3>
    </div>

    <div class="ch12-eq-box">
      <div class="ch12-eq-row highlight">
        <span>🔥 <strong>ลำดับจุดเดือด (เมื่อมวลโมเลกุลใกล้เคียงกัน):</strong></span>
        <span><strong>เอไมด์ (1°) &gt; กรดคาร์บอกซิลิก &gt; แอลกอฮอล์ &gt; เอมีน (1°) / คีโตน / แอลดีไฮด์ / เอสเทอร์ &gt; อีเทอร์ &gt; ไฮโดรคาร์บอน</strong></span>
      </div>
      <div class="ch12-eq-row">
        <span>• <strong>แรงยึดเหนี่ยวระหว่างโมเลกุล:</strong></span>
        <span><strong>H-bond:</strong> เอไมด์, กรดคาร์บอกซิลิก, แอลกอฮอล์, เอมีน (1°/2°) &nbsp;|&nbsp; <strong>Dipole–Dipole:</strong> คีโตน, แอลดีไฮด์, เอสเทอร์, อีเทอร์ &nbsp;|&nbsp; <strong>London:</strong> ไฮโดรคาร์บอน (จุดเดือดต่ำสุด)</span>
      </div>
      <div class="ch12-eq-row">
        <span>• <strong>ขนาดและรูปร่าง (หมู่ฟังก์ชันเดียวกัน):</strong></span>
        <span>จำนวน C ยิ่งมาก → มวลโมเลกุลสูง → <strong>จุดเดือดยิ่งสูง</strong> &nbsp;|&nbsp; <strong>โซ่ตรง</strong> พื้นที่ผิวสัมผัสมากกว่า <strong>โซ่กิ่ง</strong> → <strong>จุดเดือดโซ่ตรง &gt; โซ่กิ่ง</strong></span>
      </div>
      <div class="ch12-eq-row">
        <span>• <strong>การละลายน้ำ:</strong></span>
        <span>สารที่มีขั้วขนาดเล็ก (C<sub>1</sub>–C<sub>3</sub>) ละลายน้ำได้ดีเพราะเกิด H-bond กับน้ำได้ แต่เมื่อ <strong>โซ่คาร์บอน (ส่วนไม่มีขั้ว) ยาวขึ้น การละลายน้ำจะลดลงอย่างรวดเร็ว</strong> ส่วนไฮโดรคาร์บอนไม่ละลายน้ำทุกชนิด</span>
      </div>
    </div>

    <div class="ch12-svg-grid">
      <div class="ch12-svg-card">
        <div class="ch12-svg-title">
          <span>ทำไมกรดคาร์บอกซิลิกจึงจุดเดือดสูงกว่าแอลกอฮอล์?</span>
          <span class="pill amber">Hydrogen Bonding</span>
        </div>
        ${CH12_SVG_HBOND}
        <p class="ch12-svg-caption">กรดคาร์บอกซิลิก 2 โมเลกุลสามารถจับคู่สร้างพันธะไฮโดรเจนได้พร้อมกัน <strong>2 จุด (Dimer)</strong> ทำให้ต้องใช้พลังงานความร้อนแยกโมเลกุลสูงกว่าแอลกอฮอล์ที่มีมวลโมเลกุลใกล้เคียงกัน</p>
      </div>
    </div>

    <div class="ch12-work-box">
      <div class="ch12-work-header">
        <div class="ch12-work-title">🧮 ตัวอย่าง A-Level 12.2: เรียงลำดับจุดเดือดของสารอินทรีย์มวลใกล้เคียงกัน</div>
        <button type="button" class="ch12-toggle-btn" onclick="ch12ToggleSolution(this, 'ch12SolBp')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">จงเรียงลำดับจุดเดือดจาก <strong>มากไปน้อย</strong> ของสารต่อไปนี้ (มวลโมเลกุลใกล้เคียงกัน ~58–60 g/mol): <strong>A: CH<sub>3</sub>COOH</strong>, <strong>B: CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH</strong>, <strong>C: CH<sub>3</sub>COCH<sub>3</sub></strong>, <strong>D: CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub></strong></p>
      <div class="ch12-solution-body" id="ch12SolBp">
        <div class="ch12-sol-step">• <strong>A (กรดแอซีติก, M = 60):</strong> สร้าง H-bond แบบไดเมอร์ได้ 2 จุด → จุดเดือดสูงสุด (118 °C)</div>
        <div class="ch12-sol-step">• <strong>B (โพรแพน-1-ออล, M = 60):</strong> สร้าง H-bond ได้ 1 จุด → สูงรองลงมา (97 °C)</div>
        <div class="ch12-sol-step">• <strong>C (โพรพาโนน/คีโตน, M = 58):</strong> มีขั้ว (Dipole–Dipole) ไม่มี H-bond ระหว่างกัน → ปานกลาง (56 °C)</div>
        <div class="ch12-sol-step">• <strong>D (บิวเทน/แอลเคน, M = 58):</strong> ไม่มีขั้ว มีเฉพาะแรงลอนดอน → ต่ำที่สุด (−0.5 °C)<br>
          <strong>คำตอบ: A &gt; B &gt; C &gt; D</strong>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== 12.4 DECOLORIZATION, ADDITION, SUBSTITUTION & GLYCOL (BOND-LINE BOXES) ==================== -->
  <section class="card" id="sec-ch12-hc">
    <div class="section-title">
      <div class="section-num">12.4</div>
      <h3>ปฏิกิริยาการฟอกจางสี การเติม การแทนที่ และสารประกอบไกลคอล (แบบเส้นพันธะ)</h3>
    </div>

    <h4>1. ปฏิกิริยาการเติม (Addition) และการฟอกจางสี Br<sub>2</sub> / KMnO<sub>4</sub> → ไกลคอล</h4>
    <div class="ch12-rxn-grid">
      <div class="ch12-rxn-card teal">
        <div class="ch12-rxn-head">
          <span class="ch12-rxn-title">การเติมโบรมีนในแอลคีน (ฟอกสี Br<sub>2</sub>)</span>
          <span class="ch12-rxn-badge">การเติม (Addition)</span>
        </div>
        <div class="ch12-rxn-svgwrap">${CH12_RXN_ALKENE_BR2}</div>
        <p class="ch12-rxn-note">• พันธะคู่ <strong>C=C</strong> แตกออกรับอะตอม Br ทั้ง 2 ข้าง <strong>ฟอกสีส้มแดงทันทีทั้งในที่มืดและที่สว่าง</strong> โดย <strong>ไม่เกิดแก๊ส HBr</strong></p>
      </div>

      <div class="ch12-rxn-card blue">
        <div class="ch12-rxn-head">
          <span class="ch12-rxn-title">การเติมโบรมีน 2 ขั้นในแอลไคน์</span>
          <span class="ch12-rxn-badge blue">การเติม (Addition 2×)</span>
        </div>
        <div class="ch12-rxn-svgwrap">${CH12_RXN_ALKYNE_BR2}</div>
        <p class="ch12-rxn-note">• พันธะสาม <strong>C≡C</strong> เติม Br<sub>2</sub> ได้ถึง <strong>2 โมลต่อโมลแอลไคน์</strong> (ฟอกสี Br<sub>2</sub> ได้ 2 เท่าของแอลคีน) กลายเป็นเตตระโบรโมแอลเคน</p>
      </div>

      <div class="ch12-rxn-card">
        <div class="ch12-rxn-head">
          <span class="ch12-rxn-title">การเติมไฮโดรเจน (Hydrogenation)</span>
          <span class="ch12-rxn-badge">การเติม H<sub>2</sub></span>
        </div>
        <div class="ch12-rxn-svgwrap">${CH12_RXN_HYDROGENATION}</div>
        <p class="ch12-rxn-note">• เปลี่ยนไฮโดรคาร์บอนไม่อิ่มตัว (แอลคีน/แอลไคน์) เป็น <strong>แอลเคน (อิ่มตัว)</strong> โดยใช้โลหะ <strong>Ni, Pt หรือ Pd</strong> เป็นตัวเร่งปฏิกิริยา</p>
      </div>

      <div class="ch12-rxn-card purple">
        <div class="ch12-rxn-head">
          <span class="ch12-rxn-title">การฟอกสี KMnO<sub>4</sub> → สารประกอบไกลคอล</span>
          <span class="ch12-rxn-badge purple">Baeyer Test / ไกลคอล</span>
        </div>
        <div class="ch12-rxn-svgwrap">${CH12_RXN_GLYCOL}</div>
        <p class="ch12-rxn-note">• แอลคีนฟอกสีม่วงของ <strong>KMnO<sub>4</sub> (เย็น/เจือจาง)</strong> เกิด <strong>ตะกอนน้ำตาล MnO<sub>2</sub></strong> และได้ผลิตภัณฑ์เป็น <strong>สารประกอบไกลคอล (Vicinal Diol)</strong> ที่มีหมู่ −OH เกาะคาร์บอนติดกัน 2 หมู่ (แอลเคนและเบนซีนไม่ฟอกสี)</p>
      </div>
    </div>

    <h4>2. ปฏิกิริยาการแทนที่ (Substitution) ของแอลเคนและแอโรมาติก</h4>
    <div class="ch12-rxn-grid">
      <div class="ch12-rxn-card amber">
        <div class="ch12-rxn-head">
          <span class="ch12-rxn-title">การแทนที่ในแอลเคน (ฟอกสี Br<sub>2</sub> เมื่อมีแสง UV)</span>
          <span class="ch12-rxn-badge amber">การแทนที่ (Substitution)</span>
        </div>
        <div class="ch12-rxn-svgwrap">${CH12_RXN_ALKANE_SUB}</div>
        <p class="ch12-rxn-note">• ในที่มืดไม่ฟอกสี แต่เมื่อฉาย <strong>แสง UV</strong> อะตอม Br จะแทนที่ H ได้ <strong>แก๊ส HBr</strong> (เปลี่ยนกระดาษลิตมัสน้ำเงินชื้น → แดง)</p>
      </div>

      <div class="ch12-rxn-card purple">
        <div class="ch12-rxn-head">
          <span class="ch12-rxn-title">การแทนที่ในวงเบนซีน (ใช้ตัวเร่ง FeBr<sub>3</sub>)</span>
          <span class="ch12-rxn-badge purple">การแทนที่แอโรมาติก</span>
        </div>
        <div class="ch12-rxn-svgwrap">${CH12_RXN_AROMATIC_SUB}</div>
        <p class="ch12-rxn-note">• วงเบนซีนเสถียรจากเรโซแนนซ์ จึง <strong>ไม่ฟอกสี Br<sub>2</sub> ในที่มืดและแสง UV</strong> ต้องใช้ตัวเร่ง <strong>FeBr<sub>3</sub></strong> เกิดการแทนที่โดยยังคงวงเบนซีนไว้</p>
      </div>
    </div>

    <div class="ch12-eq-box">
      <div class="ch12-eq-row highlight">
        <span>🔥 <strong>เปรียบเทียบปริมาณเขม่าจากการเผาไหม้ (อัตราส่วน C : H ยิ่งสูง เขม่ายิ่งมาก):</strong></span>
        <span><strong>แอโรมาติก (เขม่าหนามากสุด) &gt; แอลไคน์ &gt; แอลคีน &gt; แอลเคน (เปลวไฟสะอาด ไม่มีเขม่า)</strong></span>
      </div>
    </div>
  </section>

  <!-- ==================== 12.5 O & N COMPOUNDS REACTIONS (BOND-LINE BOXES) ==================== -->
  <section class="card" id="sec-ch12-on">
    <div class="section-title">
      <div class="section-num">12.5</div>
      <h3>ปฏิกิริยาของสารอินทรีย์ที่มี O และ N (แบบกล่องเส้นพันธะ)</h3>
    </div>

    <div class="ch12-rxn-grid">
      <div class="ch12-rxn-card teal">
        <div class="ch12-rxn-head">
          <span class="ch12-rxn-title">1. แอลกอฮอล์ + โลหะโซเดียม (Na)</span>
          <span class="ch12-rxn-badge">แยกแอลกอฮอล์ vs อีเทอร์</span>
        </div>
        <div class="ch12-rxn-svgwrap">${CH12_RXN_ALC_NA}</div>
        <p class="ch12-rxn-note">• เกิดฟองแก๊ส <strong>H<sub>2</sub></strong> (กรดคาร์บอกซิลิกก็เกิดฟอง H<sub>2</sub> เร็วกว่า) ส่วน <strong>อีเทอร์ไม่ทำปฏิกิริยากับ Na</strong></p>
      </div>

      <div class="ch12-rxn-card rose">
        <div class="ch12-rxn-head">
          <span class="ch12-rxn-title">2. กรดคาร์บอกซิลิก + NaHCO<sub>3</sub></span>
          <span class="ch12-rxn-badge rose">แยกกรดฯ vs แอลกอฮอล์</span>
        </div>
        <div class="ch12-rxn-svgwrap">${CH12_RXN_ACID_NAHCO3}</div>
        <p class="ch12-rxn-note">• เกิดฟองแก๊ส <strong>CO<sub>2</sub></strong> ฟู่ชัดเจน <strong>เฉพาะกรดคาร์บอกซิลิกเท่านั้น</strong> (แอลกอฮอล์ไม่แรงพอที่จะทำปฏิกิริยากับ NaHCO<sub>3</sub>)</p>
      </div>

      <div class="ch12-rxn-card blue">
        <div class="ch12-rxn-head">
          <span class="ch12-rxn-title">3. แอลดีไฮด์ + เบเนดิกต์ / ทอลเลนส์</span>
          <span class="ch12-rxn-badge blue">แยกแอลดีไฮด์ vs คีโตน</span>
        </div>
        <div class="ch12-rxn-svgwrap">${CH12_RXN_ALDEHYDE_BEN}</div>
        <p class="ch12-rxn-note">• แอลดีไฮด์ให้ <strong>ตะกอนแดงอิฐ Cu<sub>2</sub>O</strong> กับเบเนดิกต์ และให้ <strong>กระจกเงาเงิน Ag</strong> กับทอลเลนส์ (Ag<sup>+</sup>/NH<sub>3</sub>) ส่วน <strong>คีโตนไม่เกิดปฏิกิริยา</strong></p>
      </div>

      <div class="ch12-rxn-card">
        <div class="ch12-rxn-head">
          <span class="ch12-rxn-title">4. ปฏิกิริยาเอสเทอริฟิเคชัน (Esterification)</span>
          <span class="ch12-rxn-badge">สังเคราะห์เอสเทอร์</span>
        </div>
        <div class="ch12-rxn-svgwrap">${CH12_RXN_ESTER}</div>
        <p class="ch12-rxn-note">• <strong>−OH หลุดจากกรด + −H หลุดจากแอลกอฮอล์</strong> รวมเป็น H<sub>2</sub>O ใช้ <strong>H<sub>2</sub>SO<sub>4</sub> เข้มข้น</strong> เป็นตัวเร่งและดูดน้ำ (ผันกลับได้)</p>
      </div>

      <div class="ch12-rxn-card rose">
        <div class="ch12-rxn-head">
          <span class="ch12-rxn-title">5. ไฮโดรลิซิสของเอสเทอร์ในกรด</span>
          <span class="ch12-rxn-badge rose">ผันกลับได้ (Acid Hydrolysis)</span>
        </div>
        <div class="ch12-rxn-svgwrap">${CH12_RXN_ESTER_HYD_ACID}</div>
        <p class="ch12-rxn-note">• ตัดพันธะเอสเทอร์ที่ <strong>C(=O)┆O−R′</strong> ด้วยน้ำและกรด ได้ <strong>กรดคาร์บอกซิลิก + แอลกอฮอล์</strong> กลับคืนมา (ปฏิกิริยาผันกลับได้)</p>
      </div>

      <div class="ch12-rxn-card amber">
        <div class="ch12-rxn-head">
          <span class="ch12-rxn-title">6. สะปอนนิฟิเคชัน (ไฮโดรลิซิสเอสเทอร์ในเบส)</span>
          <span class="ch12-rxn-badge amber">ทำสบู่ / เกิดสมบูรณ์</span>
        </div>
        <div class="ch12-rxn-svgwrap">${CH12_RXN_SAPONIFICATION}</div>
        <p class="ch12-rxn-note">• ต้มเอสเทอร์กับ <strong>NaOH</strong> เกิดสมบูรณ์ไม่ผันกลับ ได้ <strong>เกลือคาร์บอกซิเลต (สบู่) + แอลกอฮอล์</strong></p>
      </div>

      <div class="ch12-rxn-card purple">
        <div class="ch12-rxn-head">
          <span class="ch12-rxn-title">7. ไฮโดรลิซิสของเอไมด์ (กรด vs เบส)</span>
          <span class="ch12-rxn-badge purple">ตัดพันธะ C(=O)┆NH<sub>2</sub></span>
        </div>
        <div class="ch12-rxn-svgwrap">${CH12_RXN_AMIDE_HYD}</div>
        <p class="ch12-rxn-note">• <strong>ในกรด:</strong> ได้กรดคาร์บอกซิลิก + NH<sub>4</sub><sup>+</sup> &nbsp;|&nbsp; <strong>ในเบส:</strong> ได้เกลือคาร์บอกซิเลต + <strong>แก๊ส NH<sub>3</sub></strong> (กลิ่นฉุน เปลี่ยนลิตมัสแดงชื้น→น้ำเงิน)</p>
      </div>

      <div class="ch12-rxn-card blue">
        <div class="ch12-rxn-head">
          <span class="ch12-rxn-title">8. สมบัติกรด–เบสของกรดฯ, เอมีน และเอไมด์</span>
          <span class="ch12-rxn-badge blue">กรดอ่อน / เบสอ่อน / กลาง</span>
        </div>
        <div class="ch12-rxn-svgwrap">${CH12_RXN_ACID_BASE}</div>
        <p class="ch12-rxn-note">• <strong>กรดคาร์บอกซิลิก</strong> แตกตัวให้ H<sub>3</sub>O<sup>+</sup> (pH &lt; 7) • <strong>เอมีน</strong> มีอิเล็กตรอนคู่โดดเดี่ยวบน N รับ H<sup>+</sup> ได้ OH<sup>−</sup> (pH &gt; 7) • ส่วน <strong>เอไมด์เป็นกลาง</strong></p>
      </div>
    </div>

    <div class="ch12-work-box">
      <div class="ch12-work-header">
        <div class="ch12-work-title">🧮 ตัวอย่าง A-Level 12.3: วิเคราะห์สารอินทรีย์ปริศนาจากผลการทดลอง 3 ชุด</div>
        <button type="button" class="ch12-toggle-btn" onclick="ch12ToggleSolution(this, 'ch12SolUnk')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">สารอินทรีย์ X (C<sub>3</sub>H<sub>6</sub>O<sub>2</sub>) ไม่ทำปฏิกิริยากับ NaHCO<sub>3</sub> และไม่เกิดฟองแก๊สกับโลหะ Na เมื่อนำ X ไปต้มกับ NaOH แล้วกลั่นแยกได้สาร Y ที่เกิดฟองแก๊สกับ Na ได้ (แต่ไม่ทำปฏิกิริยากับ NaHCO<sub>3</sub>) และได้เกลือ CH<sub>3</sub>COONa จงหาสูตรโครงสร้างและชื่อ IUPAC ของ <strong>X</strong> และ <strong>Y</strong></p>
      <div class="ch12-solution-body" id="ch12SolUnk">
        <div class="ch12-sol-step">1. สูตร C<sub>3</sub>H<sub>6</sub>O<sub>2</sub> เป็นไปได้คือ <strong>กรดคาร์บอกซิลิก</strong> หรือ <strong>เอสเทอร์</strong> — แต่ X ไม่เกิดปฏิกิริยากับทั้ง NaHCO<sub>3</sub> และ Na ⇒ X ต้องเป็น <strong>เอสเทอร์</strong></div>
        <div class="ch12-sol-step">2. ต้มกับ NaOH (สะปอนนิฟิเคชัน) ได้เกลือ <strong>CH<sub>3</sub>COONa</strong> (2 C) ⇒ ฝั่งกรดของเอสเทอร์คือ <strong>CH<sub>3</sub>COO−</strong> (ethanoate)</div>
        <div class="ch12-sol-step">3. คาร์บอนที่เหลือ = 3 − 2 = 1 C ⇒ แอลกอฮอล์ <strong>Y</strong> คือ <strong>CH<sub>3</sub>OH (Methanol)</strong> และเอสเทอร์ <strong>X</strong> คือ <strong>CH<sub>3</sub>COOCH<sub>3</sub> (Methyl ethanoate)</strong></div>
      </div>
    </div>
  </section>

  <!-- ==================== 12.6 INTERACTIVE LAB 1: ORGANIC FUNCTIONAL GROUP TESTER ==================== -->
  <section class="card" id="sec-ch12-test-sim">
    <div class="section-title">
      <div class="section-num">12.6</div>
      <h3>ห้องแล็บจำลอง 1: ทดสอบจำแนกหมู่ฟังก์ชันสารประกอบอินทรีย์</h3>
    </div>

    <div class="ch12-sim-box">
      <div class="ch12-sim-header">
        <h4>🧪 เครื่องมือจำลอง 1: หยดรีเอเจนต์ทดสอบสารอินทรีย์ในหลอดทดลอง</h4>
        <span class="pill green">สังเกตสี ตะกอน และฟองแก๊สจริง</span>
      </div>

      <div class="ch12-controls-row">
        <label class="ch12-ctrl">
          เลือกสารอินทรีย์ตัวอย่างในหลอดทดลอง
          <select id="ch12TestSample" onchange="ch12UpdateTestSim()">
            <option value="alkane">แอลเคน — Hexane (C₆H₁₄)</option>
            <option value="alkene" selected>แอลคีน — Hex-1-ene (C₆H₁₂)</option>
            <option value="aromatic">แอโรมาติก — Benzene (C₆H₆)</option>
            <option value="alcohol">แอลกอฮอล์ — Ethanol (CH₃CH₂OH)</option>
            <option value="aldehyde">แอลดีไฮด์ — Ethanal (CH₃CHO)</option>
            <option value="ketone">คีโตน — Propanone (CH₃COCH₃)</option>
            <option value="acid">กรดคาร์บอกซิลิก — Ethanoic acid (CH₃COOH)</option>
            <option value="amine">เอมีน — Ethanamine (CH₃CH₂NH₂)</option>
          </select>
        </label>
        <label class="ch12-ctrl">
          เลือกรีเอเจนต์ที่หยดลงไปทดสอบ
          <select id="ch12TestReagent" onchange="ch12UpdateTestSim()">
            <option value="br2_dark" selected>Br₂ / CCl₄ (ในที่มืด)</option>
            <option value="br2_uv">Br₂ / CCl₄ (ในที่สว่าง / แสง UV)</option>
            <option value="kmno4">KMnO₄ เจือจางเย็น (ทดสอบ Baeyer → ไกลคอล)</option>
            <option value="na">โลหะโซเดียม (Na)</option>
            <option value="nahco3">สารละลาย NaHCO₃</option>
            <option value="benedict">สารละลายเบเนดิกต์ + อุ่นร้อน</option>
            <option value="litmus">ทดสอบกระดาษลิตมัส (ในน้ำ)</option>
          </select>
        </label>
      </div>

      <div class="ch12-quick-btns">
        <button type="button" class="ch12-qbtn" onclick="ch12SetTest('alkene','kmno4')">แอลคีน + KMnO₄ (ไกลคอล)</button>
        <button type="button" class="ch12-qbtn" onclick="ch12SetTest('alkane','br2_uv')">แอลเคน + Br₂ (UV)</button>
        <button type="button" class="ch12-qbtn" onclick="ch12SetTest('acid','nahco3')">กรดฯ + NaHCO₃</button>
        <button type="button" class="ch12-qbtn" onclick="ch12SetTest('alcohol','na')">แอลกอฮอล์ + Na</button>
        <button type="button" class="ch12-qbtn" onclick="ch12SetTest('aldehyde','benedict')">แอลดีไฮด์ + เบเนดิกต์</button>
        <button type="button" class="ch12-qbtn" onclick="ch12SetTest('amine','litmus')">เอมีน + ลิตมัส</button>
      </div>

      <div class="ch12-diagram-stage">
        <svg id="ch12TestSvg" viewBox="0 0 540 235" aria-label="แบบจำลองหลอดทดลองทดสอบสารอินทรีย์"></svg>
      </div>

      <div class="ch12-metrics">
        <div class="ch12-metric-card">
          <div class="ch12-metric-label">ผลการทดสอบ</div>
          <div class="ch12-metric-val" id="ch12TestVerdict">เกิดปฏิกิริยา (บวก)</div>
        </div>
        <div class="ch12-metric-card">
          <div class="ch12-metric-label">การเปลี่ยนแปลงที่สังเกตได้</div>
          <div class="ch12-metric-val" style="font-size:0.9rem;" id="ch12TestObs">ฟอกสีส้มแดงทันที</div>
        </div>
        <div class="ch12-metric-card">
          <div class="ch12-metric-label">ชนิดปฏิกิริยา</div>
          <div class="ch12-metric-val" style="font-size:0.9rem; color:#2563eb;" id="ch12TestType">ปฏิกิริยาการเติม (Addition)</div>
        </div>
      </div>

      <div class="ch12-eq-summary" id="ch12TestSummary"></div>
    </div>
  </section>

  <!-- ==================== 12.7 INTERACTIVE LAB 2: ESTERIFICATION & IUPAC BUILDER ==================== -->
  <section class="card" id="sec-ch12-ester-sim">
    <div class="section-title">
      <div class="section-num">12.7</div>
      <h3>ห้องแล็บจำลอง 2: สร้างปฏิกิริยาเอสเทอริฟิเคชันและอ่านชื่อ IUPAC</h3>
    </div>

    <div class="ch12-sim-box">
      <div class="ch12-sim-header">
        <h4>🍓 เครื่องมือจำลอง 2: ผสมกรดคาร์บอกซิลิก + แอลกอฮอล์ → เอสเทอร์กลิ่นผลไม้</h4>
        <span class="pill amber">แยกสีฝั่ง -yl (แอลกอฮอล์) และฝั่ง -oate (กรด)</span>
      </div>

      <div class="ch12-controls-row">
        <label class="ch12-ctrl">
          เลือกกรดคาร์บอกซิลิก (ส่วนที่ลงท้าย -oate)
          <select id="ch12EstAcid" onchange="ch12UpdateEsterSim()">
            <option value="1">Methanoic acid (HCOOH, 1 C)</option>
            <option value="2" selected>Ethanoic acid (CH₃COOH, 2 C)</option>
            <option value="3">Propanoic acid (CH₃CH₂COOH, 3 C)</option>
            <option value="4">Butanoic acid (CH₃CH₂CH₂COOH, 4 C)</option>
          </select>
        </label>
        <label class="ch12-ctrl">
          เลือกแอลกอฮอล์ (ส่วนที่ลงท้าย -yl)
          <select id="ch12EstAlc" onchange="ch12UpdateEsterSim()">
            <option value="1">Methanol (CH₃OH, 1 C)</option>
            <option value="2" selected>Ethanol (CH₃CH₂OH, 2 C)</option>
            <option value="3">Propan-1-ol (CH₃CH₂CH₂OH, 3 C)</option>
            <option value="4">Butan-1-ol (CH₃(CH₂)₃OH, 4 C)</option>
            <option value="5">Pentan-1-ol (CH₃(CH₂)₄OH, 5 C)</option>
          </select>
        </label>
      </div>

      <div class="ch12-quick-btns">
        <button type="button" class="ch12-qbtn" onclick="ch12SetEster(2,5)">🍌 กล้วยหอม (Pentyl ethanoate)</button>
        <button type="button" class="ch12-qbtn" onclick="ch12SetEster(4,2)">🍍 สับปะรด (Ethyl butanoate)</button>
        <button type="button" class="ch12-qbtn" onclick="ch12SetEster(4,1)">🍏 แอปเปิล (Methyl butanoate)</button>
        <button type="button" class="ch12-qbtn" onclick="ch12SetEster(2,4)">🍐 ลูกแพร์ (Butyl ethanoate)</button>
      </div>

      <div class="ch12-diagram-stage">
        <svg id="ch12EsterSvg" viewBox="0 0 560 205" aria-label="แผนภาพปฏิกิริยาเอสเทอริฟิเคชัน"></svg>
      </div>

      <div class="ch12-metrics">
        <div class="ch12-metric-card">
          <div class="ch12-metric-label">ชื่อ IUPAC ของเอสเทอร์</div>
          <div class="ch12-metric-val" id="ch12EstName">Ethyl ethanoate</div>
        </div>
        <div class="ch12-metric-card">
          <div class="ch12-metric-label">สูตรโมเลกุลเอสเทอร์</div>
          <div class="ch12-metric-val" id="ch12EstMol">C₄H₈O₂</div>
        </div>
        <div class="ch12-metric-card">
          <div class="ch12-metric-label">กลิ่นเฉพาะตัว</div>
          <div class="ch12-metric-val" style="font-size:0.9rem; color:#d97706;" id="ch12EstAroma">กลิ่นผลไม้ / น้ำยาล้างเล็บ</div>
        </div>
      </div>

      <div class="ch12-eq-summary" id="ch12EstSummary"></div>
    </div>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== HELPERS & INTERACTIVE LAB ENGINES ====================
function ch12ToggleSolution(btn, bodyId) {
  const body = document.getElementById(bodyId);
  if (!body) return;
  const isOpen = body.classList.toggle('open');
  btn.textContent = isOpen ? '🙈 ซ่อนวิธีทำ' : '👁️ แสดงวิธีทำ';
}

// ==================== LAB 1: ORGANIC TEST SIMULATOR ====================
const CH12_SAMPLE_NAMES = {
  alkane: 'Hexane (แอลเคน)',
  alkene: 'Hex-1-ene (แอลคีน)',
  aromatic: 'Benzene (แอโรมาติก)',
  alcohol: 'Ethanol (แอลกอฮอล์)',
  aldehyde: 'Ethanal (แอลดีไฮด์)',
  ketone: 'Propanone (คีโตน)',
  acid: 'Ethanoic acid (กรดคาร์บอกซิลิก)',
  amine: 'Ethanamine (เอมีน)'
};

function ch12EvalTest(sample, reagent) {
  const baseNeg = {
    br2_dark: {
      pos: false, verdict: 'ไม่เกิดปฏิกิริยา (−)', obs: 'ไม่ฟอกสี (คงสีส้มแดงของ Br₂)',
      type: 'ไม่เกิดปฏิกิริยาในที่มืด', beforeColor: '#fb923c', afterColor: '#fb923c',
      bubbles: false, gasLabel: '', precipColor: null, litmus: null,
      detail: 'ไม่มีพันธะคู่ (C=C) หรือพันธะสาม (C≡C) ที่ว่องไวพอจะเกิดปฏิกิริยาการเติมกับ Br₂ ในที่มืดได้'
    },
    br2_uv: {
      pos: false, verdict: 'ไม่เกิดปฏิกิริยา (−)', obs: 'ไม่ฟอกสีอย่างรวดเร็ว (คงสีส้มแดง)',
      type: 'ไม่ฟอกสี (วงเบนซีนเสถียร)', beforeColor: '#fb923c', afterColor: '#fb923c',
      bubbles: false, gasLabel: '', precipColor: null, litmus: null,
      detail: 'สารชนิดนี้ไม่เกิดปฏิกิริยาฟอกสี Br₂/CCl₄ ภายใต้สภาวะการทดสอบทั่วไป (วงเบนซีนต้องใช้ตัวเร่ง FeBr₃)'
    },
    kmno4: {
      pos: false, verdict: 'ไม่เกิดปฏิกิริยา (−)', obs: 'ไม่ฟอกสีม่วงของ KMnO₄',
      type: 'ไม่ถูกออกซิไดส์ในภาวะเย็น', beforeColor: '#9333ea', afterColor: '#9333ea',
      bubbles: false, gasLabel: '', precipColor: null, litmus: null,
      detail: 'ไม่มีพันธะคู่/สามที่ถูกออกซิไดส์ได้ง่ายด้วย KMnO₄ เย็นและเจือจาง สีม่วงจึงคงเดิม'
    },
    na: {
      pos: false, verdict: 'ไม่เกิดปฏิกิริยา (−)', obs: 'ไม่เกิดฟองแก๊ส',
      type: 'ไม่มี H ที่เป็นกรดในหมู่ −OH', beforeColor: '#e0f2fe', afterColor: '#e0f2fe',
      bubbles: false, gasLabel: '', precipColor: null, litmus: null,
      detail: 'ไม่มีหมู่ไฮดรอกซิล (−OH) หรือหมู่คาร์บอกซิล (−COOH) จึงไม่ทำปฏิกิริยากับโลหะโซเดียม'
    },
    nahco3: {
      pos: false, verdict: 'ไม่เกิดปฏิกิริยา (−)', obs: 'ไม่เกิดฟองแก๊ส CO₂',
      type: 'ความเป็นกรดไม่พอจะทำปฏิกิริยา', beforeColor: '#e0f2fe', afterColor: '#e0f2fe',
      bubbles: false, gasLabel: '', precipColor: null, litmus: null,
      detail: 'เฉพาะกรดคาร์บอกซิลิกเท่านั้นที่แรงพอจะทำปฏิกิริยากับ NaHCO₃ แล้วปล่อยแก๊ส CO₂ ออกมาได้'
    },
    benedict: {
      pos: false, verdict: 'ไม่เกิดปฏิกิริยา (−)', obs: 'สารละลายคงสีฟ้าใส',
      type: 'ไม่ถูกออกซิไดส์ด้วยเบเนดิกต์', beforeColor: '#38bdf8', afterColor: '#38bdf8',
      bubbles: false, gasLabel: '', precipColor: null, litmus: null,
      detail: 'ไม่มีหมู่แอลดีไฮด์ (−CHO) จึงไม่สามารถรีดิวซ์ Cu²⁺ ในสารละลายเบเนดิกต์ให้เป็นตะกอน Cu₂O ได้'
    },
    litmus: {
      pos: false, verdict: 'เป็นกลาง (pH ≈ 7)', obs: 'ไม่เปลี่ยนสีกระดาษลิตมัส',
      type: 'สมบัติเป็นกลาง', beforeColor: '#e0f2fe', afterColor: '#e0f2fe',
      bubbles: false, gasLabel: '', precipColor: null, litmus: 'neutral',
      detail: 'สารละลายไม่แตกตัวให้ H⁺ หรือรับ H⁺ ได้อย่างมีนัยสำคัญ จึงไม่เปลี่ยนสีกระดาษลิตมัส'
    }
  };

  if (sample === 'alkene' && (reagent === 'br2_dark' || reagent === 'br2_uv')) {
    return {
      pos: true, verdict: 'เกิดปฏิกิริยา (+) ทันที!', obs: 'ฟอกสีส้มแดงของ Br₂ เป็นไม่มีสีทันที',
      type: 'ปฏิกิริยาการเติม (Addition)', beforeColor: '#fb923c', afterColor: '#f1f5f9',
      bubbles: false, gasLabel: '', precipColor: null, litmus: null,
      detail: 'พันธะคู่ C=C ของแอลคีนแตกออกแล้วเติมอะตอม Br เข้าไปทั้ง 2 ข้าง: R−CH=CH₂ + Br₂ → R−CHBr−CH₂Br (ไม่เกิดแก๊ส HBr)'
    };
  }
  if (sample === 'alkane' && reagent === 'br2_uv') {
    return {
      pos: true, verdict: 'เกิดปฏิกิริยา (+) เมื่อมีแสง UV', obs: 'สีส้มแดงจางลง + เกิดฟองแก๊ส HBr',
      type: 'ปฏิกิริยาการแทนที่ (Substitution)', beforeColor: '#fb923c', afterColor: '#fef3c7',
      bubbles: true, gasLabel: 'แก๊ส HBr (กรด)', precipColor: null, litmus: null,
      detail: 'แสง UV ช่วยให้ Br แทนที่ H ในแอลเคนได้: C₆H₁₄ + Br₂ → C₆H₁₃Br + HBr(g) (ทดสอบแก๊ส HBr ด้วยลิตมัสน้ำเงินชื้นจะเปลี่ยนเป็นแดง)'
    };
  }
  if (sample === 'alkene' && reagent === 'kmno4') {
    return {
      pos: true, verdict: 'เกิดปฏิกิริยา (+) ทันที!', obs: 'ฟอกสีม่วง + เกิดตะกอนน้ำตาล MnO₂ + ไกลคอล',
      type: 'ออกซิเดชัน (Baeyer → สารประกอบไกลคอล)', beforeColor: '#9333ea', afterColor: '#f1f5f9',
      bubbles: false, gasLabel: '', precipColor: '#78350f', litmus: null,
      detail: 'แอลคีนถูกออกซิไดส์เป็นสารประกอบไกลคอล (R−CH(OH)−CH₂OH) และ MnO₄⁻ สีม่วงถูกรีดิวซ์เป็นตะกอนสีน้ำตาลเข้ม MnO₂(s)'
    };
  }
  if (sample === 'aldehyde' && reagent === 'kmno4') {
    return {
      pos: true, verdict: 'เกิดปฏิกิริยา (+)', obs: 'ฟอกสีม่วง + เกิดตะกอนน้ำตาล MnO₂',
      type: 'ปฏิกิริยาออกซิเดชัน', beforeColor: '#9333ea', afterColor: '#f1f5f9',
      bubbles: false, gasLabel: '', precipColor: '#78350f', litmus: null,
      detail: 'แอลดีไฮด์ถูกออกซิไดส์ได้ง่ายเป็นกรดคาร์บอกซิลิก (CH₃CHO → CH₃COOH) พร้อมได้ตะกอน MnO₂ ต่างจากคีโตนที่ไม่ฟอกสี'
    };
  }
  if (sample === 'alcohol' && reagent === 'na') {
    return {
      pos: true, verdict: 'เกิดปฏิกิริยา (+)', obs: 'เกิดฟองแก๊ส H₂ (ติดไฟมีเสียงดังป๊อป)',
      type: 'รีดอกซ์ (Na แทนที่ H ใน −OH)', beforeColor: '#e0f2fe', afterColor: '#e0f2fe',
      bubbles: true, gasLabel: 'แก๊ส H₂', precipColor: null, litmus: null,
      detail: '2CH₃CH₂OH + 2Na → 2CH₃CH₂ONa + H₂(g) — ใช้แยกแอลกอฮอล์ออกจากอีเทอร์ได้อย่างชัดเจน'
    };
  }
  if (sample === 'acid' && reagent === 'na') {
    return {
      pos: true, verdict: 'เกิดปฏิกิริยา (+) รุนแรง', obs: 'เกิดฟองแก๊ส H₂ อย่างรวดเร็ว',
      type: 'โลหะทำปฏิกิริยากับกรด', beforeColor: '#e0f2fe', afterColor: '#e0f2fe',
      bubbles: true, gasLabel: 'แก๊ส H₂ (เร็ว)', precipColor: null, litmus: null,
      detail: '2CH₃COOH + 2Na → 2CH₃COONa + H₂(g) — เกิดฟองแก๊สเร็วกว่าแอลกอฮอล์เพราะกรดคาร์บอกซิลิกให้โปรตอนได้ดีกว่า'
    };
  }
  if (sample === 'acid' && reagent === 'nahco3') {
    return {
      pos: true, verdict: 'เกิดปฏิกิริยา (+) เฉพาะกรด!', obs: 'เกิดฟองแก๊ส CO₂ ฟู่ชัดเจน',
      type: 'กรด + ไฮโดรเจนคาร์บอเนต', beforeColor: '#e0f2fe', afterColor: '#e0f2fe',
      bubbles: true, gasLabel: 'แก๊ส CO₂', precipColor: null, litmus: null,
      detail: 'CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂(g) — เป็นการทดสอบเอกลักษณ์ใช้แยกกรดคาร์บอกซิลิกออกจากแอลกอฮอล์'
    };
  }
  if (sample === 'aldehyde' && reagent === 'benedict') {
    return {
      pos: true, verdict: 'เกิดปฏิกิริยา (+) เฉพาะแอลดีไฮด์!', obs: 'เกิดตะกอนสีแดงอิฐ (Cu₂O)',
      type: 'ออกซิเดชัน (แอลดีไฮด์รีดิวซ์ Cu²⁺)', beforeColor: '#38bdf8', afterColor: '#bae6fd',
      bubbles: false, gasLabel: '', precipColor: '#b91c1c', litmus: null,
      detail: 'CH₃CHO + 2Cu²⁺ + 5OH⁻ → CH₃COO⁻ + Cu₂O(s, แดงอิฐ) + 3H₂O — ใช้แยกแอลดีไฮด์ออกจากคีโตนได้ชัดเจน'
    };
  }
  if (sample === 'acid' && reagent === 'litmus') {
    return {
      pos: true, verdict: 'แสดงสมบัติกรด (pH < 7)', obs: 'ลิตมัสน้ำเงินเปลี่ยนเป็นสีแดง',
      type: 'กรดอ่อนแตกตัวให้ H₃O⁺', beforeColor: '#e0f2fe', afterColor: '#fee2e2',
      bubbles: false, gasLabel: '', precipColor: null, litmus: 'acid',
      detail: 'CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺ ทำให้สารละลายมีสมบัติเป็นกรดอ่อน (เปลี่ยนลิตมัสน้ำเงิน→แดง)'
    };
  }
  if (sample === 'amine' && reagent === 'litmus') {
    return {
      pos: true, verdict: 'แสดงสมบัติเบส (pH > 7)', obs: 'ลิตมัสแดงเปลี่ยนเป็นสีน้ำเงิน',
      type: 'เบสอ่อนรับ H⁺ จากน้ำให้ OH⁻', beforeColor: '#e0f2fe', afterColor: '#dbeafe',
      bubbles: false, gasLabel: '', precipColor: null, litmus: 'base',
      detail: 'CH₃CH₂NH₂ + H₂O ⇌ CH₃CH₂NH₃⁺ + OH⁻ เพราะอะตอม N มีอิเล็กตรอนคู่โดดเดี่ยวรับโปรตอนได้ (เปลี่ยนลิตมัสแดง→น้ำเงิน)'
    };
  }
  return baseNeg[reagent];
}

function ch12SetTest(sample, reagent) {
  const s = document.getElementById('ch12TestSample');
  const r = document.getElementById('ch12TestReagent');
  if (!s || !r) return;
  s.value = sample;
  r.value = reagent;
  ch12UpdateTestSim();
}

function ch12UpdateTestSim() {
  const sEl = document.getElementById('ch12TestSample');
  const rEl = document.getElementById('ch12TestReagent');
  if (!sEl || !rEl) return;

  const sample = sEl.value;
  const reagent = rEl.value;
  const res = ch12EvalTest(sample, reagent);

  const verdictEl = document.getElementById('ch12TestVerdict');
  verdictEl.textContent = res.verdict;
  verdictEl.style.color = res.pos ? '#0f766e' : '#64748b';
  document.getElementById('ch12TestObs').textContent = res.obs;
  document.getElementById('ch12TestType').textContent = res.type;

  const sumEl = document.getElementById('ch12TestSummary');
  sumEl.className = res.pos ? 'ch12-eq-summary' : 'ch12-eq-summary neutral';
  sumEl.innerHTML = `
    <div>• <strong>สารทดสอบ:</strong> ${CH12_SAMPLE_NAMES[sample]}</div>
    <div>• <strong>คำอธิบายทางเคมี:</strong> ${res.detail}</div>
  `;

  const bubblesSvg = res.bubbles ? `
    <circle cx="386" cy="176" r="4.5" fill="#ffffff" stroke="#0284c7" stroke-width="1.3"/>
    <circle cx="400" cy="156" r="5" fill="#ffffff" stroke="#0284c7" stroke-width="1.3"/>
    <circle cx="390" cy="135" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.3"/>
    <circle cx="398" cy="112" r="4.5" fill="#ffffff" stroke="#0284c7" stroke-width="1.3"/>
    <rect x="434" y="88" width="90" height="24" rx="6" fill="#e0f2fe" stroke="#38bdf8"/>
    <text x="479" y="104" font-size="9.5" font-weight="700" fill="#0369a1" text-anchor="middle">↑ ${res.gasLabel}</text>
  ` : '';

  const precipSvg = res.precipColor ? `
    <path d="M 372 184 Q 394 198 416 184 L 416 196 Q 394 212 372 196 Z" fill="${res.precipColor}"/>
    <rect x="434" y="170" width="92" height="24" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="480" y="186" font-size="9.5" font-weight="700" fill="#92400e" text-anchor="middle">ตะกอนก้นหลอด</text>
  ` : '';

  const litmusSvg = res.litmus ? `
    <rect x="387" y="72" width="14" height="62" rx="2" fill="${res.litmus === 'acid' ? '#3b82f6' : res.litmus === 'base' ? '#ef4444' : '#cbd5e1'}"/>
    <rect x="387" y="122" width="14" height="44" rx="2" fill="${res.litmus === 'acid' ? '#ef4444' : res.litmus === 'base' ? '#2563eb' : '#cbd5e1'}"/>
  ` : '';

  const uvBadge = reagent === 'br2_uv'
    ? `<rect x="218" y="34" width="104" height="24" rx="12" fill="#fef08a" stroke="#eab308"/><text x="270" y="50" font-size="9.5" font-weight="700" fill="#854d0e" text-anchor="middle">☀️ ฉายแสง UV</text>`
    : '';

  document.getElementById('ch12TestSvg').innerHTML = `
    <defs>
      <marker id="ch12ArrTest" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
      </marker>
    </defs>
    <rect x="0" y="0" width="540" height="235" rx="8" fill="#f8fafc"/>
    ${uvBadge}

    <!-- Left Test Tube -->
    <text x="146" y="28" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">ก่อนทำปฏิกิริยา (เริ่มต้น)</text>
    <path d="M 124 128 L 168 128 L 168 188 A 22 22 0 0 1 124 188 Z" fill="${res.beforeColor}" opacity="0.82"/>
    <path d="M 122 54 L 122 188 A 24 24 0 0 0 170 188 L 170 54" fill="none" stroke="#334155" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="117" y1="54" x2="175" y2="54" stroke="#334155" stroke-width="2.6" stroke-linecap="round"/>

    <!-- Center Arrow -->
    <line x1="210" y1="126" x2="326" y2="126" stroke="#0f766e" stroke-width="2.8" marker-end="url(#ch12ArrTest)"/>
    <text x="270" y="114" font-size="10.5" font-weight="700" fill="#0f5e4b" text-anchor="middle">หยดรีเอเจนต์ &amp; เขย่า</text>
    <text x="270" y="146" font-size="10" font-weight="700" fill="${res.pos ? '#15803d' : '#64748b'}" text-anchor="middle">${res.pos ? '✓ เกิดการเปลี่ยนแปลง' : '✕ คงเดิม'}</text>

    <!-- Right Test Tube -->
    <text x="394" y="28" font-size="11" font-weight="700" fill="${res.pos ? '#0f5e4b' : '#475569'}" text-anchor="middle">หลังทำปฏิกิริยา</text>
    <path d="M 372 128 L 416 128 L 416 188 A 22 22 0 0 1 372 188 Z" fill="${res.afterColor}" opacity="0.86"/>
    ${precipSvg}
    ${litmusSvg}
    ${bubblesSvg}
    <path d="M 370 54 L 370 188 A 24 24 0 0 0 418 188 L 418 54" fill="none" stroke="#334155" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="365" y1="54" x2="423" y2="54" stroke="#334155" stroke-width="2.6" stroke-linecap="round"/>
  `;
}

// ==================== LAB 2: ESTERIFICATION BUILDER ====================
const CH12_ACIDS = {
  1: { name: 'Methanoic acid', oate: 'methanoate', rGroup: 'H', formula: 'HCOOH', salt: 'HCOONa' },
  2: { name: 'Ethanoic acid', oate: 'ethanoate', rGroup: 'CH₃', formula: 'CH₃COOH', salt: 'CH₃COONa' },
  3: { name: 'Propanoic acid', oate: 'propanoate', rGroup: 'CH₃CH₂', formula: 'CH₃CH₂COOH', salt: 'CH₃CH₂COONa' },
  4: { name: 'Butanoic acid', oate: 'butanoate', rGroup: 'CH₃(CH₂)₂', formula: 'CH₃(CH₂)₂COOH', salt: 'CH₃(CH₂)₂COONa' }
};

const CH12_ALCS = {
  1: { name: 'Methanol', yl: 'Methyl', rGroup: 'CH₃', formula: 'CH₃OH' },
  2: { name: 'Ethanol', yl: 'Ethyl', rGroup: 'CH₂CH₃', formula: 'CH₃CH₂OH' },
  3: { name: 'Propan-1-ol', yl: 'Propyl', rGroup: '(CH₂)₂CH₃', formula: 'CH₃CH₂CH₂OH' },
  4: { name: 'Butan-1-ol', yl: 'Butyl', rGroup: '(CH₂)₃CH₃', formula: 'CH₃(CH₂)₃OH' },
  5: { name: 'Pentan-1-ol', yl: 'Pentyl', rGroup: '(CH₂)₄CH₃', formula: 'CH₃(CH₂)₄OH' }
};

const CH12_AROMAS = {
  '1-1': 'กลิ่นหอมคล้ายเหล้ารัม / อีเทอร์',
  '1-2': 'กลิ่นเหล้ารัม (Rum) / ราสป์เบอร์รี',
  '2-1': 'กลิ่นน้ำยาล้างเล็บ / กาวหอม',
  '2-2': 'กลิ่นผลไม้ / น้ำยาล้างเล็บ',
  '2-3': 'กลิ่นลูกแพร์ (Pear)',
  '2-4': 'กลิ่นลูกแพร์ / แอปเปิล',
  '2-5': 'กลิ่นกล้วยหอม (Banana) 🍌',
  '3-2': 'กลิ่นสับปะรด / ผลไม้สุก',
  '4-1': 'กลิ่นแอปเปิล (Apple) 🍏',
  '4-2': 'กลิ่นสับปะรด (Pineapple) 🍍',
  '4-5': 'กลิ่นแอพริคอต / ลูกแพร์'
};

function ch12ToSub(n) {
  const m = { '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉' };
  return String(n).split('').map(c => m[c] || c).join('');
}

function ch12SetEster(acidC, alcC) {
  const a = document.getElementById('ch12EstAcid');
  const b = document.getElementById('ch12EstAlc');
  if (!a || !b) return;
  a.value = String(acidC);
  b.value = String(alcC);
  ch12UpdateEsterSim();
}

function ch12UpdateEsterSim() {
  const aEl = document.getElementById('ch12EstAcid');
  const bEl = document.getElementById('ch12EstAlc');
  if (!aEl || !bEl) return;

  const aC = parseInt(aEl.value, 10);
  const bC = parseInt(bEl.value, 10);
  const acid = CH12_ACIDS[aC];
  const alc = CH12_ALCS[bC];

  const totalC = aC + bC;
  const totalH = 2 * totalC;
  const iupacName = `${alc.yl} ${acid.oate}`;
  const molFormula = `C${ch12ToSub(totalC)}H${ch12ToSub(totalH)}O₂`;
  const aroma = CH12_AROMAS[`${aC}-${bC}`] || 'กลิ่นหอมผลไม้เฉพาะตัว';
  const esterShort = `${acid.rGroup}COO${alc.rGroup}`;

  document.getElementById('ch12EstName').textContent = iupacName;
  document.getElementById('ch12EstMol').textContent = molFormula;
  document.getElementById('ch12EstAroma').textContent = aroma;

  document.getElementById('ch12EstSummary').innerHTML = `
    <div>• <strong>ปฏิกิริยาเอสเทอริฟิเคชัน:</strong> ${acid.formula} + ${alc.formula} ⇌ <strong>${esterShort}</strong> + H₂O &nbsp;(ตัวเร่ง H₂SO₄ เข้มข้น, Δ)</div>
    <div>• <strong>เมื่อนำไปทำไฮโดรลิซิสในกรด (H⁺/H₂O, Δ):</strong> ได้ <strong>${acid.name}</strong> + <strong>${alc.name}</strong></div>
    <div>• <strong>เมื่อนำไปทำสะปอนนิฟิเคชันในเบส (NaOH, Δ):</strong> ได้เกลือ <strong>${acid.salt}</strong> + <strong>${alc.name}</strong></div>
  `;

  document.getElementById('ch12EsterSvg').innerHTML = `
    <rect x="0" y="0" width="560" height="205" rx="8" fill="#f8fafc"/>

    <!-- Reactants Box -->
    <rect x="14" y="28" width="114" height="72" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>
    <text x="71" y="54" font-size="11.5" font-weight="700" fill="#065f46" text-anchor="middle">${acid.rGroup}−CO−<tspan fill="#dc2626">OH</tspan></text>
    <text x="71" y="76" font-size="9.5" font-weight="600" fill="#047857" text-anchor="middle">${acid.name}</text>
    <text x="71" y="92" font-size="8.8" font-weight="700" fill="#0f766e" text-anchor="middle">(ฝั่งกรด → −${acid.oate})</text>

    <text x="142" y="69" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">+</text>

    <rect x="156" y="28" width="114" height="72" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>
    <text x="213" y="54" font-size="11.5" font-weight="700" fill="#1e40af" text-anchor="middle"><tspan fill="#dc2626">H</tspan>−O−${alc.rGroup}</text>
    <text x="213" y="76" font-size="9.5" font-weight="600" fill="#1d4ed8" text-anchor="middle">${alc.name}</text>
    <text x="213" y="92" font-size="8.8" font-weight="700" fill="#2563eb" text-anchor="middle">(ฝั่งแอลกอฮอล์ → ${alc.yl})</text>

    <!-- Reversible Arrow with H2SO4 -->
    <text x="311" y="48" font-size="9" font-weight="700" fill="#b45309" text-anchor="middle">H₂SO₄ เข้มข้น</text>
    <text x="311" y="68" font-size="19" font-weight="700" fill="#0f172a" text-anchor="middle">⇌</text>
    <text x="311" y="84" font-size="9" font-weight="700" fill="#dc2626" text-anchor="middle">Δ (ความร้อน)</text>

    <!-- Ester Product Box -->
    <rect x="352" y="24" width="144" height="80" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
    <text x="424" y="54" font-size="12" font-weight="700" text-anchor="middle"><tspan fill="#047857">${acid.rGroup}−COO</tspan><tspan fill="#1d4ed8">−${alc.rGroup}</tspan></text>
    <text x="424" y="75" font-size="10.5" font-weight="700" text-anchor="middle"><tspan fill="#1d4ed8">${alc.yl}</tspan> <tspan fill="#047857">${acid.oate}</tspan></text>
    <text x="424" y="94" font-size="9" font-weight="600" fill="#64748b" text-anchor="middle">เอสเทอร์ (${molFormula})</text>

    <text x="508" y="69" font-size="15" font-weight="700" fill="#334155" text-anchor="middle">+</text>
    <rect x="518" y="44" width="34" height="40" rx="8" fill="#ffe4e6" stroke="#f43f5e" stroke-width="1.4"/>
    <text x="535" y="68" font-size="10.5" font-weight="700" fill="#be123c" text-anchor="middle">H₂O</text>

    <!-- Bottom Color-coded Naming Rule Legend -->
    <rect x="14" y="124" width="532" height="64" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
    <text x="280" y="147" font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">💡 ทริคจำการอ่านชื่อเอสเทอร์ (อ่านจากขวาไปซ้ายถ้าเขียนแบบ R−COO−R′)</text>
    <text x="280" y="170" font-size="10.5" font-weight="700" text-anchor="middle">
      <tspan fill="#1d4ed8">1) ฝั่งแอลกอฮอล์ (${alc.rGroup} → ${alc.yl})</tspan>
      <tspan fill="#475569">  +  </tspan>
      <tspan fill="#047857">2) ฝั่งกรด (${acid.rGroup}COO → ${acid.oate})</tspan>
      <tspan fill="#0f172a">  =  ${iupacName}</tspan>
    </text>
  `;
}

// ==================== REGISTER CHAPTER 12 ====================
registerChapter({
  id: 'ch12',
  subNavHtml: CH12_SUBNAV_HTML,
  contentHtml: CH12_HTML,
  init() {
    injectChapter12Styles();
    ch12UpdateTestSim();
    ch12UpdateEsterSim();
  }
});
