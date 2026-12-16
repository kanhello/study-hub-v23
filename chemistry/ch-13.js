// ==================== CHAPTER 13: POLYMERS (A-LEVEL EDITION + INTERACTIVE LAB) ====================
const CH13_EXTRA_CSS = `
  /* Typography & Chemical Formula Polish */
  #view-ch13 p, #view-ch13 li {
    line-height: 1.72;
  }
  #view-ch13 em {
    font-style: normal;
  }
  #view-ch13 sup, #view-ch13 sub {
    line-height: 0;
    font-size: 0.74em;
  }
  #view-ch13 h4 {
    margin: 22px 0 10px;
    padding-bottom: 5px;
    border-bottom: 1.5px solid #e2e8f0;
    color: #0f5e4b;
    font-size: 1.02rem;
  }
  #view-ch13 h4:first-of-type {
    margin-top: 8px;
  }

  /* Equation / Key Summary Box */
  .ch13-eq-box {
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
  .ch13-eq-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    line-height: 1.85;
    padding-bottom: 12px;
    border-bottom: 1px dashed #dde5ed;
  }
  .ch13-eq-row:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }
  .ch13-eq-row.highlight {
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    border-radius: 8px;
    padding: 12px 14px;
  }

  /* Formula / Concept Cards (Strictly 2 per row on desktop) */
  .ch13-formula-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
    margin: 14px 0 18px;
  }
  .ch13-fcard {
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-top: 4px solid #188C6F;
    border-radius: 12px;
    padding: 18px 20px;
  }
  .ch13-fcard.blue   { border-top-color: #2563eb; }
  .ch13-fcard.amber  { border-top-color: #d97706; }
  .ch13-fcard.purple { border-top-color: #7c3aed; }
  .ch13-fcard.rose   { border-top-color: #e11d48; }
  .ch13-fcard.teal   { border-top-color: #0d9488; }
  .ch13-fcard h5 {
    margin: 0 0 10px;
    font-size: 1.03rem;
    color: #0f172a;
  }
  .ch13-fcard p, .ch13-fcard li {
    margin: 5px 0 0;
    font-size: 0.92rem;
    color: #334155;
  }
  .ch13-fcard ul {
    margin: 6px 0 0;
    padding-left: 18px;
  }

  /* Visual SVG Card Grid (2 large boxes per row, matching ch-12.js) */
  .ch13-rxn-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
    margin: 14px 0 22px;
  }
  .ch13-rxn-card {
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
  .ch13-rxn-card.amber  { border-top-color: #d97706; }
  .ch13-rxn-card.blue   { border-top-color: #2563eb; }
  .ch13-rxn-card.purple { border-top-color: #7c3aed; }
  .ch13-rxn-card.rose   { border-top-color: #e11d48; }
  .ch13-rxn-card.teal   { border-top-color: #0d9488; }
  .ch13-rxn-card.span-2 { grid-column: span 2; }
  .ch13-rxn-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ch13-rxn-title {
    font-size: 1.04rem;
    font-weight: 700;
    color: #0f172a;
  }
  .ch13-rxn-svgwrap {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 10px 12px;
    min-height: 148px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .ch13-rxn-svgwrap svg {
    width: 100%;
    height: auto;
    display: block;
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, sans-serif;
  }
  .ch13-rxn-note {
    font-size: 0.92rem;
    color: #334155;
    line-height: 1.72;
    margin: 0;
  }
  .ch13-rxn-badge {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 700;
    background: #ecfdf5;
    color: #0f5e4b;
    border: 1px solid #a7f3d0;
  }
  .ch13-rxn-badge.blue   { background: #eff6ff; color: #1d4ed8; border-color: #bfdbfe; }
  .ch13-rxn-badge.amber  { background: #fffbeb; color: #b45309; border-color: #fde68a; }
  .ch13-rxn-badge.purple { background: #f5f3ff; color: #6d28d9; border-color: #ddd6fe; }
  .ch13-rxn-badge.rose   { background: #fff1f2; color: #be123c; border-color: #fecdd3; }
  .ch13-rxn-badge.teal   { background: #f0fdfa; color: #0f766e; border-color: #99f6e4; }

  /* Full-Width SVG Card */
  .ch13-svg-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
    margin: 14px 0 20px;
  }
  .ch13-svg-card {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 14px;
    padding: 16px 18px;
  }
  .ch13-svg-title {
    font-weight: 700;
    color: #0f172a;
    font-size: 0.98rem;
    margin-bottom: 10px;
  }
  .ch13-svg-card svg {
    width: 100%;
    height: auto;
    display: block;
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, sans-serif;
  }

  /* Tables */
  .ch13-table-wrap {
    overflow-x: auto;
    margin: 12px 0 18px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
  }
  .ch13-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
    background: #ffffff;
  }
  .ch13-table th {
    background: #0f5e4b;
    color: #ffffff;
    text-align: left;
    padding: 11px 13px;
    font-weight: 700;
    white-space: nowrap;
  }
  .ch13-table td {
    padding: 10px 13px;
    border-bottom: 1px solid #e2e8f0;
    color: #1e293b;
    vertical-align: top;
    line-height: 1.62;
  }
  .ch13-table tbody tr:nth-child(even) {
    background: #f8fafc;
  }
  .ch13-table tbody tr:last-child td {
    border-bottom: none;
  }
  .ch13-pill {
    display: inline-block;
    padding: 2px 9px;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 700;
    white-space: nowrap;
  }
  .ch13-pill.tp { background: #dbeafe; color: #1e40af; }
  .ch13-pill.ts { background: #ffe4e6; color: #be123c; }
  .ch13-pill.add { background: #dcfce7; color: #166534; }
  .ch13-pill.cond { background: #fef3c7; color: #92400e; }

  /* Collapsible Worked Example Box */
  .ch13-work-box {
    background: #f8fafc;
    border: 1.5px solid #cbd5e1;
    border-left: 4px solid #2563eb;
    border-radius: 12px;
    padding: 16px 18px;
    margin: 16px 0 8px;
  }
  .ch13-work-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .ch13-work-title {
    font-weight: 700;
    color: #0f172a;
    font-size: 0.97rem;
  }
  .ch13-toggle-btn {
    border: 1px solid #2563eb;
    background: #eff6ff;
    color: #1d4ed8;
    font-weight: 700;
    font-size: 0.85rem;
    padding: 6px 12px;
    border-radius: 8px;
    cursor: pointer;
    font-family: inherit;
  }
  .ch13-toggle-btn:hover {
    background: #dbeafe;
  }
  .ch13-solution-body {
    display: none;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px dashed #cbd5e1;
  }
  .ch13-solution-body.open {
    display: block;
  }
  .ch13-sol-step {
    margin: 6px 0;
    font-size: 0.92rem;
    color: #1e293b;
    line-height: 1.72;
  }

  /* Interactive Simulator Box */
  .ch13-sim-box {
    background: #f8fbfa;
    border: 1.5px solid #cbd5e1;
    border-radius: 14px;
    padding: 18px 20px;
    margin-top: 12px;
  }
  .ch13-sim-header {
    font-weight: 700;
    color: #0f5e4b;
    font-size: 1rem;
    margin-bottom: 12px;
  }
  .ch13-controls-row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin-bottom: 12px;
  }
  .ch13-ctrl {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 0.88rem;
    font-weight: 600;
    color: #334155;
  }
  .ch13-ctrl select,
  .ch13-ctrl input[type="range"] {
    width: 100%;
    padding: 8px 10px;
    border: 1.5px solid #cbd5e1;
    border-radius: 8px;
    font-family: inherit;
    font-size: 0.92rem;
    background: #ffffff;
    color: #0f172a;
  }
  .ch13-quick-btns {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 14px;
  }
  .ch13-qbtn {
    border: 1px solid #cbd5e1;
    background: #ffffff;
    color: #1e293b;
    border-radius: 999px;
    padding: 6px 12px;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
    font-family: inherit;
  }
  .ch13-qbtn:hover {
    border-color: #188C6F;
    color: #0f5e4b;
    background: #ecfdf5;
  }
  .ch13-diagram-stage {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 12px;
    margin-bottom: 14px;
  }
  .ch13-diagram-stage svg {
    width: 100%;
    height: auto;
    display: block;
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, sans-serif;
  }
  .ch13-metrics {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    margin-bottom: 12px;
  }
  .ch13-metric-card {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 10px 12px;
  }
  .ch13-metric-label {
    font-size: 0.78rem;
    color: #64748b;
    font-weight: 600;
    margin-bottom: 4px;
  }
  .ch13-metric-val {
    font-size: 0.95rem;
    font-weight: 700;
    color: #0f5e4b;
  }
  .ch13-eq-summary {
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    border-radius: 10px;
    padding: 12px 14px;
    font-size: 0.91rem;
    color: #0f172a;
    line-height: 1.7;
  }

  @media (max-width: 860px) {
    .ch13-formula-grid,
    .ch13-rxn-grid,
    .ch13-controls-row,
    .ch13-metrics {
      grid-template-columns: 1fr;
    }
    .ch13-rxn-card.span-2 {
      grid-column: span 1;
    }
  }
`;

function injectChapter13Styles() {
  if (document.getElementById('ch13-extra-css')) return;
  const style = document.createElement('style');
  style.id = 'ch13-extra-css';
  style.textContent = CH13_EXTRA_CSS;
  document.head.appendChild(style);
}

const CH13_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch13">
  <a href="#sec-ch13-intro" onclick="closeSidebarMobile()">13.1 ความหมายและการจำแนก</a>
  <a href="#sec-ch13-sequence" onclick="closeSidebarMobile()">13.2 รูปแบบการเรียงตัวมอนอเมอร์</a>
  <a href="#sec-ch13-thermal" onclick="closeSidebarMobile()">13.3 โครงสร้าง &amp; เทอร์มอพลาสติก vs เทอร์มอเซต</a>
  <a href="#sec-ch13-rxn" onclick="closeSidebarMobile()">13.4 ปฏิกิริยาพอลิเมอไรเซชัน</a>
  <a href="#sec-ch13-synth" onclick="closeSidebarMobile()">13.5 พลาสติกและเส้นใยสังเคราะห์</a>
  <a href="#sec-ch13-env" onclick="closeSidebarMobile()">13.6 การปรับปรุงสมบัติ &amp; สิ่งแวดล้อม</a>
  <a href="#sec-ch13-lab" onclick="closeSidebarMobile()">13.7 แล็บจำลองความร้อนพอลิเมอร์</a>
</nav>
`;

// ==================== SVG DIAGRAMS: SECTION 13.2 (MONOMER SEQUENCES) ====================
const CH13_SVG_HOMO = `
<svg viewBox="0 0 420 130" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="408" height="118" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <line x1="28" y1="62" x2="392" y2="62" stroke="#94a3b8" stroke-width="3.5" stroke-dasharray="4 3"/>
  <line x1="56" y1="62" x2="364" y2="62" stroke="#0f766e" stroke-width="3.5"/>
  <g font-size="13" font-weight="700" text-anchor="middle">
    <circle cx="58"  cy="62" r="18" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/><text x="58"  y="67" fill="#166534">A</text>
    <circle cx="118" cy="62" r="18" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/><text x="118" y="67" fill="#166534">A</text>
    <circle cx="178" cy="62" r="18" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/><text x="178" y="67" fill="#166534">A</text>
    <circle cx="238" cy="62" r="18" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/><text x="238" y="67" fill="#166534">A</text>
    <circle cx="298" cy="62" r="18" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/><text x="298" y="67" fill="#166534">A</text>
    <circle cx="358" cy="62" r="18" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/><text x="358" y="67" fill="#166534">A</text>
  </g>
  <text x="210" y="108" font-size="11.5" font-weight="700" fill="#0f5e4b" text-anchor="middle">−A−A−A−A−A−A− (มอนอเมอร์ชนิดเดียวกันทั้งสาย)</text>
</svg>
`;

const CH13_SVG_ALT = `
<svg viewBox="0 0 420 130" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="408" height="118" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <line x1="28" y1="62" x2="392" y2="62" stroke="#94a3b8" stroke-width="3.5" stroke-dasharray="4 3"/>
  <line x1="56" y1="62" x2="364" y2="62" stroke="#334155" stroke-width="3.5"/>
  <g font-size="13" font-weight="700" text-anchor="middle">
    <circle cx="58"  cy="62" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><text x="58"  y="67" fill="#1e40af">A</text>
    <circle cx="118" cy="62" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="118" y="67" fill="#b45309">B</text>
    <circle cx="178" cy="62" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><text x="178" y="67" fill="#1e40af">A</text>
    <circle cx="238" cy="62" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="238" y="67" fill="#b45309">B</text>
    <circle cx="298" cy="62" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><text x="298" y="67" fill="#1e40af">A</text>
    <circle cx="358" cy="62" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="358" y="67" fill="#b45309">B</text>
  </g>
  <text x="210" y="108" font-size="11.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">−A−B−A−B−A−B− (เรียงสลับกันอย่างเป็นระเบียบทีละหน่วย)</text>
</svg>
`;

const CH13_SVG_RANDOM = `
<svg viewBox="0 0 420 130" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="408" height="118" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <line x1="28" y1="62" x2="392" y2="62" stroke="#94a3b8" stroke-width="3.5" stroke-dasharray="4 3"/>
  <line x1="56" y1="62" x2="364" y2="62" stroke="#334155" stroke-width="3.5"/>
  <g font-size="13" font-weight="700" text-anchor="middle">
    <circle cx="58"  cy="62" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><text x="58"  y="67" fill="#1e40af">A</text>
    <circle cx="118" cy="62" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><text x="118" y="67" fill="#1e40af">A</text>
    <circle cx="178" cy="62" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="178" y="67" fill="#b45309">B</text>
    <circle cx="238" cy="62" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><text x="238" y="67" fill="#1e40af">A</text>
    <circle cx="298" cy="62" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="298" y="67" fill="#b45309">B</text>
    <circle cx="358" cy="62" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="358" y="67" fill="#b45309">B</text>
  </g>
  <text x="210" y="108" font-size="11.5" font-weight="700" fill="#b45309" text-anchor="middle">−A−A−B−A−B−B− (เรียงปะปนกันแบบไม่มีรูปแบบตายตัว)</text>
</svg>
`;

const CH13_SVG_BLOCK = `
<svg viewBox="0 0 420 130" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="408" height="118" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <rect x="30" y="34" width="174" height="54" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-dasharray="4 3"/>
  <rect x="216" y="34" width="174" height="54" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-dasharray="4 3"/>
  <line x1="22" y1="62" x2="398" y2="62" stroke="#334155" stroke-width="3.2"/>
  <g font-size="12.5" font-weight="700" text-anchor="middle">
    <circle cx="58"  cy="62" r="17" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><text x="58"  y="66" fill="#1e40af">A</text>
    <circle cx="116" cy="62" r="17" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><text x="116" y="66" fill="#1e40af">A</text>
    <circle cx="174" cy="62" r="17" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><text x="174" y="66" fill="#1e40af">A</text>
    <circle cx="246" cy="62" r="17" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="246" y="66" fill="#b45309">B</text>
    <circle cx="304" cy="62" r="17" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="304" y="66" fill="#b45309">B</text>
    <circle cx="362" cy="62" r="17" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="362" y="66" fill="#b45309">B</text>
  </g>
  <text x="117" y="26" font-size="10.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">บล็อก A</text>
  <text x="303" y="26" font-size="10.5" font-weight="700" fill="#b45309" text-anchor="middle">บล็อก B</text>
  <text x="210" y="110" font-size="11.5" font-weight="700" fill="#6d28d9" text-anchor="middle">−A−A−A−A−B−B−B−B− (จับกลุ่มต่อกันเป็นช่วง ๆ)</text>
</svg>
`;

const CH13_SVG_GRAFT = `
<svg viewBox="0 0 560 158" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="548" height="146" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <line x1="36" y1="42" x2="524" y2="42" stroke="#1e40af" stroke-width="3.2"/>
  <line x1="168" y1="42" x2="168" y2="122" stroke="#be123c" stroke-width="3"/>
  <line x1="392" y1="42" x2="392" y2="122" stroke="#be123c" stroke-width="3"/>
  <g font-size="12" font-weight="700" text-anchor="middle">
    <circle cx="56"  cy="42" r="15" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="56"  y="46" fill="#1e40af">A</text>
    <circle cx="112" cy="42" r="15" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="112" y="46" fill="#1e40af">A</text>
    <circle cx="168" cy="42" r="15" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="168" y="46" fill="#1e40af">A</text>
    <circle cx="224" cy="42" r="15" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="224" y="46" fill="#1e40af">A</text>
    <circle cx="280" cy="42" r="15" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="280" y="46" fill="#1e40af">A</text>
    <circle cx="336" cy="42" r="15" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="336" y="46" fill="#1e40af">A</text>
    <circle cx="392" cy="42" r="15" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="392" y="46" fill="#1e40af">A</text>
    <circle cx="448" cy="42" r="15" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="448" y="46" fill="#1e40af">A</text>
    <circle cx="504" cy="42" r="15" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="504" y="46" fill="#1e40af">A</text>

    <circle cx="168" cy="82"  r="14" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/><text x="168" y="86"  fill="#be123c">B</text>
    <circle cx="168" cy="118" r="14" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/><text x="168" y="122" fill="#be123c">B</text>
    <circle cx="392" cy="82"  r="14" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/><text x="392" y="86"  fill="#be123c">B</text>
    <circle cx="392" cy="118" r="14" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/><text x="392" y="122" fill="#be123c">B</text>
  </g>
  <text x="280" y="96" font-size="11.5" font-weight="700" fill="#334155" text-anchor="middle">โซ่หลักเป็นมอนอเมอร์ A</text>
  <text x="280" y="114" font-size="11.5" font-weight="700" fill="#be123c" text-anchor="middle">มีกิ่งแขนงของมอนอเมอร์ B แตกออกมา</text>
  <text x="280" y="144" font-size="11" font-weight="600" fill="#64748b" text-anchor="middle">ตัวอย่างเด่น: พลาสติก ABS (เหนียว แข็ง ทนแรงกระแทกสูง)</text>
</svg>
`;

// ==================== SVG DIAGRAMS: SECTION 13.3 (STRUCTURES & THERMAL) ====================
const CH13_SVG_LINEAR = `
<svg viewBox="0 0 420 140" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="408" height="128" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <path d="M36 36 Q95 28 155 36 T275 36 T384 36" fill="none" stroke="#188C6F" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M36 62 Q95 54 155 62 T275 62 T384 62" fill="none" stroke="#188C6F" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M36 88 Q95 80 155 88 T275 88 T384 88" fill="none" stroke="#188C6F" stroke-width="4.5" stroke-linecap="round"/>
  <g stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 3">
    <line x1="110" y1="40" x2="110" y2="57"/><line x1="210" y1="40" x2="210" y2="57"/><line x1="310" y1="40" x2="310" y2="57"/>
    <line x1="110" y1="66" x2="110" y2="83"/><line x1="210" y1="66" x2="210" y2="83"/><line x1="310" y1="66" x2="310" y2="83"/>
  </g>
  <text x="210" y="118" font-size="11.5" font-weight="700" fill="#0f5e4b" text-anchor="middle">โซ่เรียงชิดเป็นระเบียบ → แรงยึดระหว่างโซ่สูง หนาแน่น แข็ง เหนียว</text>
</svg>
`;

const CH13_SVG_BRANCHED = `
<svg viewBox="0 0 420 140" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="408" height="128" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <path d="M36 38 Q125 32 210 38 T384 38" fill="none" stroke="#2563eb" stroke-width="4.2" stroke-linecap="round"/>
  <path d="M115 36 L132 56 M245 38 L228 58 M315 38 L335 55" fill="none" stroke="#60a5fa" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M36 92 Q125 86 210 92 T384 92" fill="none" stroke="#2563eb" stroke-width="4.2" stroke-linecap="round"/>
  <path d="M90 91 L76 72 M195 92 L212 72 M300 92 L284 74" fill="none" stroke="#60a5fa" stroke-width="3.5" stroke-linecap="round"/>
  <text x="210" y="122" font-size="11.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">มีกิ่งเกะกะทำให้เรียงชิดไม่ได้ → หนาแน่นต่ำ นิ่ม ยืดหยุ่น จุดหลอมเหลวต่ำ</text>
</svg>
`;

const CH13_SVG_CROSSLINK = `
<svg viewBox="0 0 560 150" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="548" height="138" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <path d="M40 36 L520 36" stroke="#be123c" stroke-width="4.2" stroke-linecap="round"/>
  <path d="M40 72 L520 72" stroke="#be123c" stroke-width="4.2" stroke-linecap="round"/>
  <path d="M40 108 L520 108" stroke="#be123c" stroke-width="4.2" stroke-linecap="round"/>
  <g stroke="#f43f5e" stroke-width="3.5">
    <line x1="100" y1="36" x2="100" y2="72"/>
    <line x1="220" y1="36" x2="220" y2="72"/>
    <line x1="360" y1="36" x2="360" y2="72"/>
    <line x1="470" y1="36" x2="470" y2="72"/>
    <line x1="160" y1="72" x2="160" y2="108"/>
    <line x1="290" y1="72" x2="290" y2="108"/>
    <line x1="420" y1="72" x2="420" y2="108"/>
  </g>
  <g fill="#ffe4e6" stroke="#be123c" stroke-width="2">
    <circle cx="100" cy="36" r="5"/><circle cx="100" cy="72" r="5"/>
    <circle cx="220" cy="36" r="5"/><circle cx="220" cy="72" r="5"/>
    <circle cx="360" cy="36" r="5"/><circle cx="360" cy="72" r="5"/>
    <circle cx="470" cy="36" r="5"/><circle cx="470" cy="72" r="5"/>
    <circle cx="160" cy="72" r="5"/><circle cx="160" cy="108" r="5"/>
    <circle cx="290" cy="72" r="5"/><circle cx="290" cy="108" r="5"/>
    <circle cx="420" cy="72" r="5"/><circle cx="420" cy="108" r="5"/>
  </g>
  <text x="280" y="135" font-size="11.5" font-weight="700" fill="#be123c" text-anchor="middle">พันธะโคเวเลนต์เชื่อมขวาง (Cross-link) ทุกทิศทาง → คงรูป แข็งแรงมาก ไม่หลอมเหลวเมื่อโดนความร้อน</text>
</svg>
`;

const CH13_SVG_THERMAL_COMPARE = `
<svg viewBox="0 0 760 215" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="752" height="207" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
  <!-- Left Panel: Thermoplastic -->
  <rect x="16" y="16" width="356" height="183" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="194" y="38" font-size="13" font-weight="700" fill="#1e40af" text-anchor="middle">เทอร์มอพลาสติก (Thermoplastic)</text>
  <rect x="28" y="50" width="136" height="92" rx="8" fill="#ffffff" stroke="#bfdbfe"/>
  <path d="M42 74 L150 74 M42 96 L150 96 M42 118 L150 118" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="74" y1="77" x2="74" y2="93" stroke="#94a3b8" stroke-dasharray="2 2" stroke-width="1.6"/>
  <line x1="120" y1="99" x2="120" y2="115" stroke="#94a3b8" stroke-dasharray="2 2" stroke-width="1.6"/>
  <text x="96" y="135" font-size="10" font-weight="600" fill="#475569" text-anchor="middle">แรงระหว่างโมเลกุล (อ่อน)</text>
  <text x="194" y="88" font-size="11" font-weight="700" fill="#d97706" text-anchor="middle">🔥 ความร้อน</text>
  <line x1="170" y1="98" x2="218" y2="98" stroke="#d97706" stroke-width="2.5"/>
  <polygon points="218,98 210,93 210,103" fill="#d97706"/>
  <text x="194" y="114" font-size="9.5" font-weight="600" fill="#0f766e" text-anchor="middle">❄ เย็นตัวกลับได้</text>
  <rect x="224" y="50" width="136" height="92" rx="8" fill="#ffffff" stroke="#bfdbfe"/>
  <path d="M236 72 Q265 60 295 76 T348 70" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M238 98 Q272 110 302 92 T348 102" fill="none" stroke="#3b82f6" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M240 120 Q282 112 315 126 T348 118" fill="none" stroke="#60a5fa" stroke-width="3.2" stroke-linecap="round"/>
  <text x="292" y="136" font-size="10" font-weight="700" fill="#1d4ed8" text-anchor="middle">สายโซ่เลื่อนไหล → หลอมเหลว</text>
  <text x="194" y="168" font-size="11" font-weight="700" fill="#1e3a8a" text-anchor="middle">♻️ หลอมขึ้นรูปใหม่และรีไซเคิลได้หลายครั้ง</text>
  <text x="194" y="186" font-size="10" fill="#334155" text-anchor="middle">ตัวอย่าง: PE, PP, PVC, PS, PET, ไนลอน, อะคริลิก</text>

  <!-- Right Panel: Thermoset -->
  <rect x="388" y="16" width="356" height="183" rx="10" fill="#fff1f2" stroke="#fda4af"/>
  <text x="566" y="38" font-size="13" font-weight="700" fill="#be123c" text-anchor="middle">พลาสติกเทอร์มอเซต (Thermoset)</text>
  <rect x="400" y="50" width="136" height="92" rx="8" fill="#ffffff" stroke="#fecdd3"/>
  <path d="M414 74 L522 74 M414 96 L522 96 M414 118 L522 118" stroke="#be123c" stroke-width="3.2" stroke-linecap="round"/>
  <line x1="440" y1="74" x2="440" y2="96" stroke="#f43f5e" stroke-width="2.6"/>
  <line x1="494" y1="74" x2="494" y2="96" stroke="#f43f5e" stroke-width="2.6"/>
  <line x1="468" y1="96" x2="468" y2="118" stroke="#f43f5e" stroke-width="2.6"/>
  <text x="468" y="135" font-size="10" font-weight="600" fill="#9f1239" text-anchor="middle">พันธะเชื่อมขวาง (แข็งแรงมาก)</text>
  <text x="566" y="88" font-size="11" font-weight="700" fill="#dc2626" text-anchor="middle">🔥🔥 ร้อนจัด</text>
  <line x1="542" y1="98" x2="590" y2="98" stroke="#dc2626" stroke-width="2.5"/>
  <polygon points="590,98 582,93 582,103" fill="#dc2626"/>
  <text x="566" y="114" font-size="9.5" font-weight="600" fill="#9f1239" text-anchor="middle">ไม่ผันกลับ</text>
  <rect x="596" y="50" width="136" height="92" rx="8" fill="#1e293b" stroke="#475569"/>
  <path d="M614 74 L650 74 M672 74 L712 74 M618 98 L658 98 M680 98 L716 98 M622 118 L662 118" stroke="#f87171" stroke-width="2.8" stroke-dasharray="4 3"/>
  <text x="664" y="92" font-size="12" font-weight="700" fill="#fca5a5" text-anchor="middle">แตกสลาย / ไหม้</text>
  <text x="664" y="135" font-size="10" font-weight="700" fill="#e2e8f0" text-anchor="middle">ไม่หลอมเหลว (Charring)</text>
  <text x="566" y="168" font-size="11" font-weight="700" fill="#9f1239" text-anchor="middle">🚫 ขึ้นรูปได้ครั้งเดียว ไม่สามารถหลอมรีไซเคิลได้</text>
  <text x="566" y="186" font-size="10" fill="#334155" text-anchor="middle">ตัวอย่าง: เมลามีน, เบเคอไลต์, อีพ็อกซี, ยูเรีย-ฟอร์มาลดีไฮด์</text>
</svg>
`;

// ==================== SVG DIAGRAMS: SECTION 13.4 (POLYMERIZATION REACTIONS) ====================
const CH13_RXN_ADD_PE = `
<svg viewBox="0 0 430 148" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="418" height="136" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="26" y="76" font-size="14" font-weight="700" fill="#0f5e4b">n</text>
  <rect x="40" y="38" width="118" height="66" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="99" y="75" font-size="14" font-weight="700" fill="#0f172a" text-anchor="middle">CH₂ = CH₂</text>
  <text x="99" y="96" font-size="10" font-weight="600" fill="#047857" text-anchor="middle">เอทิลีน (มีพันธะคู่ C=C)</text>
  <text x="195" y="56" font-size="9.5" font-weight="700" fill="#d97706" text-anchor="middle">ตัวเร่ง / ความร้อน</text>
  <line x1="166" y1="70" x2="224" y2="70" stroke="#334155" stroke-width="2.4"/>
  <polygon points="224,70 216,65 216,75" fill="#334155"/>
  <text x="195" y="88" font-size="9.5" font-weight="700" fill="#0f766e" text-anchor="middle">พันธะคู่แตกออก</text>
  <rect x="234" y="38" width="174" height="66" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="321" y="75" font-size="14" font-weight="700" fill="#1e3a8a" text-anchor="middle">−[ CH₂ − CH₂ ]ₙ−</text>
  <text x="321" y="96" font-size="10" font-weight="600" fill="#1d4ed8" text-anchor="middle">พอลิเอทิลีน (PE)</text>
  <text x="215" y="128" font-size="10.5" font-weight="700" fill="#15803d" text-anchor="middle">✓ ไม่มีผลิตภัณฑ์พลอยได้ (อะตอมทั้งหมดอยู่ในพอลิเมอร์)</text>
</svg>
`;

const CH13_RXN_ADD_PVC = `
<svg viewBox="0 0 430 148" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="418" height="136" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="22" y="76" font-size="14" font-weight="700" fill="#1d4ed8">n</text>
  <rect x="36" y="34" width="124" height="72" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="98" y="68" font-size="13.5" font-weight="700" fill="#0f172a" text-anchor="middle">CH₂ = CH−<tspan fill="#e11d48">Cl</tspan></text>
  <text x="98" y="94" font-size="10" font-weight="600" fill="#1d4ed8" text-anchor="middle">ไวนิลคลอไรด์</text>
  <text x="196" y="56" font-size="9.5" font-weight="700" fill="#d97706" text-anchor="middle">Addition</text>
  <line x1="168" y1="70" x2="224" y2="70" stroke="#334155" stroke-width="2.4"/>
  <polygon points="224,70 216,65 216,75" fill="#334155"/>
  <rect x="234" y="34" width="178" height="72" rx="8" fill="#f5f3ff" stroke="#c4b5fd"/>
  <text x="323" y="68" font-size="13.5" font-weight="700" fill="#5b21b6" text-anchor="middle">−[ CH₂ − CH(<tspan fill="#e11d48">Cl</tspan>) ]ₙ−</text>
  <text x="323" y="94" font-size="10" font-weight="600" fill="#6d28d9" text-anchor="middle">พอลิไวนิลคลอไรด์ (PVC)</text>
  <text x="215" y="128" font-size="10.5" font-weight="700" fill="#6d28d9" text-anchor="middle">ทริค: ตัดพันธะคู่ (=) เป็นพันธะเดี่ยว (−) แล้วต่อแขน 2 ข้าง</text>
</svg>
`;

const CH13_RXN_COND_PET = `
<svg viewBox="0 0 430 156" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="418" height="144" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <rect x="16" y="22" width="176" height="44" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
  <text x="104" y="42" font-size="10.5" font-weight="700" fill="#92400e" text-anchor="middle">HOOC−(C₆H₄)−COOH</text>
  <text x="104" y="57" font-size="9" font-weight="600" fill="#b45309" text-anchor="middle">กรดเทเรฟทาลิก (หมู่ −COOH)</text>
  <text x="206" y="48" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="220" y="22" width="192" height="44" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="316" y="42" font-size="10.5" font-weight="700" fill="#065f46" text-anchor="middle">HO−CH₂−CH₂−OH</text>
  <text x="316" y="57" font-size="9" font-weight="600" fill="#047857" text-anchor="middle">เอทิลีนไกลคอล (หมู่ −OH)</text>
  <line x1="215" y1="68" x2="215" y2="88" stroke="#334155" stroke-width="2.2"/>
  <polygon points="215,90 210,82 220,82" fill="#334155"/>
  <text x="290" y="83" font-size="9.5" font-weight="700" fill="#be123c">ควบแน่น (ปล่อย H₂O)</text>
  <rect x="16" y="94" width="318" height="44" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="175" y="114" font-size="10.8" font-weight="700" fill="#1e3a8a" text-anchor="middle">−[ OC−(C₆H₄)−<tspan fill="#e11d48">COO</tspan>−CH₂−CH₂−O ]ₙ−</text>
  <text x="175" y="129" font-size="9.5" font-weight="600" fill="#1d4ed8" text-anchor="middle">พอลิเอสเทอร์ (PET) — พันธะเอสเทอร์ (−COO−)</text>
  <rect x="342" y="94" width="70" height="44" rx="8" fill="#ffe4e6" stroke="#fda4af"/>
  <text x="377" y="115" font-size="11.5" font-weight="700" fill="#be123c" text-anchor="middle">+ H₂O</text>
  <text x="377" y="130" font-size="8.8" font-weight="600" fill="#9f1239" text-anchor="middle">ผลพลอยได้</text>
</svg>
`;

const CH13_RXN_COND_NYLON = `
<svg viewBox="0 0 430 156" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="418" height="144" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
  <rect x="16" y="22" width="176" height="44" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
  <text x="104" y="42" font-size="10.5" font-weight="700" fill="#92400e" text-anchor="middle">HOOC−(CH₂)₄−COOH</text>
  <text x="104" y="57" font-size="9" font-weight="600" fill="#b45309" text-anchor="middle">กรดอะดิปิก (C 6 อะตอม)</text>
  <text x="206" y="48" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">+</text>
  <rect x="220" y="22" width="192" height="44" rx="8" fill="#f5f3ff" stroke="#c4b5fd"/>
  <text x="316" y="42" font-size="10.5" font-weight="700" fill="#5b21b6" text-anchor="middle">H₂N−(CH₂)₆−NH₂</text>
  <text x="316" y="57" font-size="9" font-weight="600" fill="#6d28d9" text-anchor="middle">เฮกซะเมทิลีนไดเอมีน (C 6 อะตอม)</text>
  <line x1="215" y1="68" x2="215" y2="88" stroke="#334155" stroke-width="2.2"/>
  <polygon points="215,90 210,82 220,82" fill="#334155"/>
  <text x="290" y="83" font-size="9.5" font-weight="700" fill="#be123c">ควบแน่น (ปล่อย H₂O)</text>
  <rect x="16" y="94" width="318" height="44" rx="8" fill="#f0fdfa" stroke="#5eead4"/>
  <text x="175" y="114" font-size="10.5" font-weight="700" fill="#0f766e" text-anchor="middle">−[ OC−(CH₂)₄−<tspan fill="#e11d48">CONH</tspan>−(CH₂)₆−NH ]ₙ−</text>
  <text x="175" y="129" font-size="9.5" font-weight="600" fill="#0d9488" text-anchor="middle">ไนลอน-6,6 (พอลิเอไมด์) — พันธะเอไมด์ (−CONH−)</text>
  <rect x="342" y="94" width="70" height="44" rx="8" fill="#ffe4e6" stroke="#fda4af"/>
  <text x="377" y="115" font-size="11.5" font-weight="700" fill="#be123c" text-anchor="middle">+ H₂O</text>
  <text x="377" y="130" font-size="8.8" font-weight="600" fill="#9f1239" text-anchor="middle">ผลพลอยได้</text>
</svg>
`;

// ==================== CHAPTER 13 MAIN HTML ====================
const CH13_HTML = `
<!-- ==================== CHAPTER 13: POLYMERS ==================== -->
<div id="view-ch13" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">เคมี ม.6 เล่ม 5 • บทที่ 13 (เข้มข้นระดับ A-Level + แล็บจำลอง)</span>
    <h2>พอลิเมอร์ (Polymers)</h2>
    <p>สรุปครบทุกประเด็นออกสอบ A-Level: <strong>โครงสร้างมอนอเมอร์และโคพอลิเมอร์ 4 แบบ</strong>, <strong>เทอร์มอพลาสติก vs เทอร์มอเซต</strong>, <strong>ปฏิกิริยาพอลิเมอไรเซชันแบบเติมและแบบควบแน่น</strong>, <strong>พลาสติกและเส้นใยสังเคราะห์</strong> ไปจนถึง <strong>การปรับปรุงสมบัติและสิ่งแวดล้อม</strong> พร้อมภาพ SVG และห้องแล็บจำลอง</p>
  </section>

  <!-- 13.1 INTRO & CLASSIFICATION -->
  <section class="card" id="sec-ch13-intro">
    <div class="section-title">
      <div class="section-num">13.1</div>
      <h3>ความหมายและการจำแนกประเภทของพอลิเมอร์</h3>
    </div>

    <div class="ch13-eq-box">
      <div class="ch13-eq-row highlight">
        <span><strong>พอลิเมอร์ (Polymer)</strong> คือ สารประกอบที่มีโมเลกุลขนาดใหญ่และมวลโมเลกุลสูง เกิดจากหน่วยย่อยขนาดเล็กที่เรียกว่า <strong>มอนอเมอร์ (Monomer)</strong> จำนวนมากมาเชื่อมต่อกันด้วยพันธะโคเวเลนต์ผ่านปฏิกิริยา <strong>พอลิเมอไรเซชัน (Polymerization)</strong></span>
      </div>
    </div>

    <div class="ch13-formula-grid">
      <div class="ch13-fcard">
        <h5>1. จำแนกตามแหล่งกำเนิด</h5>
        <ul>
          <li><strong>พอลิเมอร์ธรรมชาติ (Natural):</strong> พบในสิ่งมีชีวิต เช่น แป้งและเซลลูโลส (มอนอเมอร์คือกลูโคส), โปรตีน (กรดอะมิโน), ยางธรรมชาติ (ไอโซพรีน) และกรดนิวคลีอิก</li>
          <li><strong>พอลิเมอร์สังเคราะห์ (Synthetic):</strong> มนุษย์สร้างขึ้นจากสารตั้งต้นปิโตรเคมี เช่น พลาสติก (PE, PP, PVC, PET, เมลามีน) และเส้นใยสังเคราะห์ (ไนลอน, พอลิเอสเทอร์, เคฟลาร์)</li>
        </ul>
      </div>

      <div class="ch13-fcard blue">
        <h5>2. จำแนกตามชนิดของมอนอเมอร์</h5>
        <ul>
          <li><strong>โฮโมพอลิเมอร์ (Homopolymer):</strong> ประกอบด้วยมอนอเมอร์เพียง <strong>1 ชนิด</strong> ตลอดสายโซ่ เช่น พอลิเอทิลีน (PE), พอลิไวนิลคลอไรด์ (PVC), เทฟลอน, แป้ง</li>
          <li><strong>โคพอลิเมอร์ (Copolymer):</strong> ประกอบด้วยมอนอเมอร์ตั้งแต่ <strong>2 ชนิดขึ้นไป</strong> เช่น โปรตีน, ไนลอน-6,6, พอลิเอสเทอร์ (PET), พลาสติก ABS</li>
        </ul>
      </div>
    </div>
  </section>

  <!-- 13.2 MONOMER SEQUENCES (2-COLUMN SVG CARDS) -->
  <section class="card" id="sec-ch13-sequence">
    <div class="section-title">
      <div class="section-num">13.2</div>
      <h3>รูปแบบการเรียงตัวของมอนอเมอร์ (Homopolymer &amp; Copolymer 4 แบบ)</h3>
    </div>

    <div class="ch13-rxn-grid">
      <div class="ch13-rxn-card">
        <div class="ch13-rxn-head">
          <span class="ch13-rxn-title">1. โฮโมพอลิเมอร์ (Homopolymer)</span>
          <span class="ch13-rxn-badge">−A−A−A−A−A−A−</span>
        </div>
        <div class="ch13-rxn-svgwrap">${CH13_SVG_HOMO}</div>
        <p class="ch13-rxn-note">• มอนอเมอร์ชนิดเดียวกันทั้งหมดต่อกันเป็นสายยาว<br>• <strong>ตัวอย่าง:</strong> PE, PP, PVC, PS, เทฟลอน (PTFE), แป้ง</p>
      </div>

      <div class="ch13-rxn-card blue">
        <div class="ch13-rxn-head">
          <span class="ch13-rxn-title">2. โคพอลิเมอร์แบบสลับ (Alternating)</span>
          <span class="ch13-rxn-badge blue">−A−B−A−B−A−B−</span>
        </div>
        <div class="ch13-rxn-svgwrap">${CH13_SVG_ALT}</div>
        <p class="ch13-rxn-note">• มอนอเมอร์ A และ B เรียงสลับกันอย่างเป็นระเบียบทีละหน่วยตลอดสาย<br>• <strong>ตัวอย่าง:</strong> ไนลอน-6,6, พอลิเอสเทอร์ (PET)</p>
      </div>

      <div class="ch13-rxn-card amber">
        <div class="ch13-rxn-head">
          <span class="ch13-rxn-title">3. โคพอลิเมอร์แบบสุ่ม (Random)</span>
          <span class="ch13-rxn-badge amber">−A−A−B−A−B−B−</span>
        </div>
        <div class="ch13-rxn-svgwrap">${CH13_SVG_RANDOM}</div>
        <p class="ch13-rxn-note">• มอนอเมอร์ A และ B เรียงตัวปะปนกันอย่างไม่เป็นระเบียบ ไม่มีรูปแบบตายตัว<br>• <strong>สมบัติ:</strong> ช่วยลดความเป็นผลึก ทำให้วัสดุอ่อนนุ่มและยืดหยุ่นขึ้น</p>
      </div>

      <div class="ch13-rxn-card purple">
        <div class="ch13-rxn-head">
          <span class="ch13-rxn-title">4. โคพอลิเมอร์แบบบล็อก (Block)</span>
          <span class="ch13-rxn-badge purple">−A−A−A−A−B−B−B−B−</span>
        </div>
        <div class="ch13-rxn-svgwrap">${CH13_SVG_BLOCK}</div>
        <p class="ch13-rxn-note">• มอนอเมอร์ชนิดเดียวกันจับกลุ่มต่อกันเป็นช่วง ๆ แล้วค่อยต่อกับกลุ่มของอีกชนิดหนึ่ง<br>• <strong>ตัวอย่าง:</strong> เส้นใยสเปนเด็กซ์ (Spandex) ที่มีความยืดหยุ่นสูงมาก</p>
      </div>

      <div class="ch13-rxn-card rose span-2">
        <div class="ch13-rxn-head">
          <span class="ch13-rxn-title">5. โคพอลิเมอร์แบบกราฟต์ / แบบต่อกิ่ง (Graft Copolymer)</span>
          <span class="ch13-rxn-badge rose">โซ่หลัก A + กิ่งแขนง B</span>
        </div>
        <div class="ch13-rxn-svgwrap">${CH13_SVG_GRAFT}</div>
        <p class="ch13-rxn-note">• มีสายโซ่หลักเป็นมอนอเมอร์ชนิดหนึ่ง (A) แล้วมีสายกิ่งของมอนอเมอร์อีกชนิด (B) แตกแขนงออกมา<br>• <strong>ตัวอย่าง:</strong> พลาสติก <strong>ABS</strong> (ทนแรงกระแทกสูง ใช้ทำตัวต่อเลโก้ หมวกกันน็อก ชิ้นส่วนรถยนต์)</p>
      </div>
    </div>
  </section>

  <!-- 13.3 POLYMER STRUCTURES & THERMOPLASTIC VS THERMOSET -->
  <section class="card" id="sec-ch13-thermal">
    <div class="section-title">
      <div class="section-num">13.3</div>
      <h3>โครงสร้างพอลิเมอร์ และ เทอร์มอพลาสติก vs เทอร์มอเซต</h3>
    </div>

    <h4>โครงสร้างของพอลิเมอร์ 3 รูปแบบ</h4>
    <div class="ch13-rxn-grid">
      <div class="ch13-rxn-card">
        <div class="ch13-rxn-head">
          <span class="ch13-rxn-title">แบบเส้น (Linear Polymer)</span>
          <span class="ch13-rxn-badge">เทอร์มอพลาสติก</span>
        </div>
        <div class="ch13-rxn-svgwrap">${CH13_SVG_LINEAR}</div>
        <p class="ch13-rxn-note">• สายโซ่เรียงชิดเป็นระเบียบ แรงยึดระหว่างโซ่สูง → <strong>หนาแน่นสูง แข็ง เหนียว จุดหลอมเหลวสูง</strong><br>• <strong>ตัวอย่าง:</strong> HDPE, PVC, PP, ไนลอน</p>
      </div>

      <div class="ch13-rxn-card blue">
        <div class="ch13-rxn-head">
          <span class="ch13-rxn-title">แบบกิ่ง (Branched Polymer)</span>
          <span class="ch13-rxn-badge blue">เทอร์มอพลาสติก</span>
        </div>
        <div class="ch13-rxn-svgwrap">${CH13_SVG_BRANCHED}</div>
        <p class="ch13-rxn-note">• มีโซ่กิ่งแตกแขนงทำให้เรียงชิดกันไม่ได้ → <strong>หนาแน่นต่ำกว่าแบบเส้น ยืดหยุ่น จุดหลอมเหลวต่ำกว่า</strong><br>• <strong>ตัวอย่าง:</strong> LDPE (ถุงพลาสติกนิ่ม ฟิล์มถนอมอาหาร)</p>
      </div>

      <div class="ch13-rxn-card rose span-2">
        <div class="ch13-rxn-head">
          <span class="ch13-rxn-title">แบบร่างแห (Cross-linked / Network Polymer)</span>
          <span class="ch13-rxn-badge rose">พลาสติกเทอร์มอเซต</span>
        </div>
        <div class="ch13-rxn-svgwrap">${CH13_SVG_CROSSLINK}</div>
        <p class="ch13-rxn-note">• โซ่พอลิเมอร์เชื่อมโยงกันด้วย <strong>พันธะโคเวเลนต์ทุกทิศทาง</strong> → แข็งแรงมาก คงรูป ทนความร้อนสูง แต่เปราะ<br>• <strong>ตัวอย่าง:</strong> เมลามีน, เบเคอไลต์, อีพ็อกซี, ยูเรีย-ฟอร์มาลดีไฮด์</p>
      </div>
    </div>

    <h4>เจาะลึก: ทำไมเทอร์มอพลาสติกและเทอร์มอเซตจึงต่างกันเมื่อโดนความร้อน?</h4>
    <div class="ch13-svg-grid">
      <div class="ch13-svg-card">
        <div class="ch13-svg-title">🔥 เปรียบเทียบพฤติกรรมระดับโมเลกุลเมื่อได้รับความร้อน</div>
        ${CH13_SVG_THERMAL_COMPARE}
      </div>
    </div>

    <div class="ch13-table-wrap">
      <table class="ch13-table">
        <thead>
          <tr>
            <th>หัวข้อเปรียบเทียบ</th>
            <th>เทอร์มอพลาสติก (Thermoplastic)</th>
            <th>พลาสติกเทอร์มอเซต (Thermosetting)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>โครงสร้างโมเลกุล</strong></td>
            <td>แบบเส้น (Linear) หรือ แบบกิ่ง (Branched)</td>
            <td>แบบร่างแห (Cross-linked / Network)</td>
          </tr>
          <tr>
            <td><strong>แรงยึดระหว่างสายโซ่</strong></td>
            <td>แรงยึดเหนี่ยวระหว่างโมเลกุล (อ่อน)</td>
            <td>พันธะโคเวเลนต์เชื่อมขวาง (แข็งแรงมาก)</td>
          </tr>
          <tr>
            <td><strong>เมื่อได้รับความร้อน</strong></td>
            <td>อ่อนตัวและหลอมเหลวเป็นของเหลวหนืด (เย็นตัวแข็งใหม่ได้)</td>
            <td>คงรูป <strong>ไม่หลอมเหลว</strong> (ถ้าร้อนจัดจะไหม้หรือแตกสลาย)</td>
          </tr>
          <tr>
            <td><strong>การขึ้นรูปใหม่ / รีไซเคิล</strong></td>
            <td><span class="ch13-pill tp">ทำได้หลายครั้ง</span></td>
            <td><span class="ch13-pill ts">ทำไม่ได้ (คงรูปถาวร)</span></td>
          </tr>
          <tr>
            <td><strong>สมบัติทางกายภาพ</strong></td>
            <td>ยืดหยุ่นได้ระดับหนึ่ง ทนแรงกระแทกได้ดี</td>
            <td>แข็งมาก ทนความร้อนสูง แต่เปราะ (ตกแรง ๆ อาจแตก)</td>
          </tr>
          <tr>
            <td><strong>รหัสรีไซเคิล</strong></td>
            <td>หมายเลข 1–6 (1=PET, 2=HDPE, 3=PVC, 4=LDPE, 5=PP, 6=PS)</td>
            <td>กลุ่มหมายเลข 7 (Other) หรือไม่มีรหัสรีไซเคิล</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- 13.4 POLYMERIZATION REACTIONS -->
  <section class="card" id="sec-ch13-rxn">
    <div class="section-title">
      <div class="section-num">13.4</div>
      <h3>ปฏิกิริยาพอลิเมอไรเซชัน (Addition vs Condensation)</h3>
    </div>

    <div class="ch13-rxn-grid">
      <div class="ch13-rxn-card">
        <div class="ch13-rxn-head">
          <span class="ch13-rxn-title">1. แบบเติม: การสังเคราะห์ PE</span>
          <span class="ch13-rxn-badge">Addition • ไม่มีผลพลอยได้</span>
        </div>
        <div class="ch13-rxn-svgwrap">${CH13_RXN_ADD_PE}</div>
        <p class="ch13-rxn-note">• มอนอเมอร์มีพันธะคู่ (C=C) พันธะคู่แตกออกเพื่อเชื่อมต่อกันเป็นสายยาวต่อเนื่อง โดยไม่มีอะตอมใดหลุดออกไป</p>
      </div>

      <div class="ch13-rxn-card blue">
        <div class="ch13-rxn-head">
          <span class="ch13-rxn-title">2. แบบเติม: การสังเคราะห์ PVC</span>
          <span class="ch13-rxn-badge blue">Addition • ตัด C=C</span>
        </div>
        <div class="ch13-rxn-svgwrap">${CH13_RXN_ADD_PVC}</div>
        <p class="ch13-rxn-note">• ใช้หลักเดียวกันกับ PP, PS, PTFE (เทฟลอน) และ PMMA (อะคริลิก) — หาพันธะคู่ให้เจอแล้วแตกออกต่อแขนซ้าย-ขวา</p>
      </div>

      <div class="ch13-rxn-card amber">
        <div class="ch13-rxn-head">
          <span class="ch13-rxn-title">3. แบบควบแน่น: การสังเคราะห์ PET</span>
          <span class="ch13-rxn-badge amber">Condensation • ปล่อย H₂O</span>
        </div>
        <div class="ch13-rxn-svgwrap">${CH13_RXN_COND_PET}</div>
        <p class="ch13-rxn-note">• หมู่ −COOH ทำปฏิกิริยากับหมู่ −OH เกิดเป็น <strong>พันธะเอสเทอร์ (−COO−)</strong> พร้อมปล่อยโมเลกุลน้ำ (H<sub>2</sub>O)</p>
      </div>

      <div class="ch13-rxn-card teal">
        <div class="ch13-rxn-head">
          <span class="ch13-rxn-title">4. แบบควบแน่น: การสังเคราะห์ไนลอน-6,6</span>
          <span class="ch13-rxn-badge teal">Condensation • ปล่อย H₂O</span>
        </div>
        <div class="ch13-rxn-svgwrap">${CH13_RXN_COND_NYLON}</div>
        <p class="ch13-rxn-note">• หมู่ −COOH ทำปฏิกิริยากับหมู่ −NH<sub>2</sub> เกิดเป็น <strong>พันธะเอไมด์ (−CONH−)</strong> พร้อมปล่อยน้ำ (H<sub>2</sub>O) เลข 6,6 มาจากจำนวนคาร์บอนของมอนอเมอร์ทั้ง 2 ตัว</p>
      </div>
    </div>

    <div class="ch13-table-wrap">
      <table class="ch13-table">
        <thead>
          <tr>
            <th>หัวข้อเปรียบเทียบ</th>
            <th>แบบเติม (Addition Polymerization)</th>
            <th>แบบควบแน่น (Condensation Polymerization)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ลักษณะมอนอเมอร์</strong></td>
            <td>มีพันธะคู่ (C=C) หรือพันธะสามในโมเลกุล</td>
            <td>มีหมู่ฟังก์ชันอย่างน้อย 2 หมู่ (เช่น −OH, −COOH, −NH<sub>2</sub>)</td>
          </tr>
          <tr>
            <td><strong>ผลิตภัณฑ์พลอยได้</strong></td>
            <td><strong>ไม่มี</strong> (มวลพอลิเมอร์ = ผลรวมมวลมอนอเมอร์)</td>
            <td><strong>มี</strong> เช่น H<sub>2</sub>O, NH<sub>3</sub> หรือ HCl</td>
          </tr>
          <tr>
            <td><strong>ตัวอย่างสำคัญ</strong></td>
            <td>PE, PP, PVC, PS, PTFE (เทฟลอน), PMMA, PAN</td>
            <td>PET, ไนลอน-6,6, เคฟลาร์, เบเคอไลต์, เมลามีน, แป้ง, โปรตีน</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="ch13-work-box">
      <div class="ch13-work-header">
        <div class="ch13-work-title">🧮 ตัวอย่าง A-Level 13.1: แยกประเภทปฏิกิริยาและหามอนอเมอร์จากโครงสร้างพอลิเมอร์</div>
        <button type="button" class="ch13-toggle-btn" onclick="ch13ToggleSolution(this, 'ch13SolRxn')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.92rem; color:#334155;">
        กำหนดพอลิเมอร์ 2 ชนิด: (ก) <code>−[−CF<sub>2</sub>−CF<sub>2</sub>−]<sub>n</sub>−</code> และ (ข) <code>−[−NH−(CH<sub>2</sub>)<sub>6</sub>−NH−CO−(CH<sub>2</sub>)<sub>4</sub>−CO−]<sub>n</sub>−</code> จงระบุชนิดปฏิกิริยาและมอนอเมอร์ตั้งต้น
      </p>
      <div class="ch13-solution-body" id="ch13SolRxn">
        <div class="ch13-sol-step"><strong>1) พิจารณา (ก) −[−CF<sub>2</sub>−CF<sub>2</sub>−]<sub>n</sub>− :</strong> สายโซ่หลักมีแต่คาร์บอนต่อกัน ไม่มีหมู่เอสเทอร์/เอไมด์ → เกิดจาก <strong>แบบเติม (Addition)</strong> เติมพันธะคู่กลับเข้าไประหว่าง C ได้มอนอเมอร์คือ <strong>CF<sub>2</sub>=CF<sub>2</sub> (เตตระฟลูออโรเอทิลีน)</strong> ซึ่งเป็นพอลิเมอร์ <strong>เทฟลอน (PTFE)</strong></div>
        <div class="ch13-sol-step"><strong>2) พิจารณา (ข) :</strong> พบพันธะเอไมด์ (<strong>−NH−CO−</strong>) ในสายโซ่หลัก → เกิดจาก <strong>แบบควบแน่น (Condensation)</strong> ให้ตัดพันธะระหว่าง N และ C=O แล้วเติม −H ให้ฝั่ง N และเติม −OH ให้ฝั่ง C=O จะได้มอนอเมอร์ 2 ตัวคือ <strong>H<sub>2</sub>N−(CH<sub>2</sub>)<sub>6</sub>−NH<sub>2</sub></strong> และ <strong>HOOC−(CH<sub>2</sub>)<sub>4</sub>−COOH</strong> (ไนลอน-6,6)</div>
      </div>
    </div>
  </section>

  <!-- 13.5 SYNTHETIC PLASTICS & FIBERS (NO SYNTHETIC RUBBERS) -->
  <section class="card" id="sec-ch13-synth">
    <div class="section-title">
      <div class="section-num">13.5</div>
      <h3>พอลิเมอร์สังเคราะห์ที่สำคัญ (พลาสติก &amp; เส้นใยสังเคราะห์)</h3>
    </div>

    <h4>กลุ่มที่ 1: พลาสติกสังเคราะห์ (Synthetic Plastics)</h4>
    <div class="ch13-table-wrap">
      <table class="ch13-table">
        <thead>
          <tr>
            <th>ชื่อพอลิเมอร์</th>
            <th>มอนอเมอร์ตั้งต้น</th>
            <th>ปฏิกิริยา</th>
            <th>ชนิดทางความร้อน</th>
            <th>สมบัติเด่นและการใช้งาน</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>PE</strong><br>(พอลิเอทิลีน)</td>
            <td>เอทิลีน</td>
            <td><span class="ch13-pill add">แบบเติม</span></td>
            <td><span class="ch13-pill tp">เทอร์มอพลาสติก</span></td>
            <td><strong>LDPE:</strong> นิ่ม ยืดหยุ่น (ถุงก๊อปแก๊ป ฟิล์มถนอมอาหาร)<br><strong>HDPE:</strong> แข็ง เหนียว (ขวดนม แกลลอน ลังพลาสติก)</td>
          </tr>
          <tr>
            <td><strong>PP</strong><br>(พอลิโพรพิลีน)</td>
            <td>โพรพิลีน</td>
            <td><span class="ch13-pill add">แบบเติม</span></td>
            <td><span class="ch13-pill tp">เทอร์มอพลาสติก</span></td>
            <td>ทนความร้อนสูงกว่า PE แข็ง เหนียว (กล่องข้าวเวฟได้ หลอดดูด เชือกฟาง กระบอกฉีดยา)</td>
          </tr>
          <tr>
            <td><strong>PVC</strong><br>(พอลิไวนิลคลอไรด์)</td>
            <td>ไวนิลคลอไรด์</td>
            <td><span class="ch13-pill add">แบบเติม</span></td>
            <td><span class="ch13-pill tp">เทอร์มอพลาสติก</span></td>
            <td>ไม่ติดไฟ ทนสารเคมี (ท่อน้ำประปา สายยาง ฉนวนสายไฟ หนังเทียม)</td>
          </tr>
          <tr>
            <td><strong>PS</strong><br>(พอลิสไตรีน)</td>
            <td>สไตรีน</td>
            <td><span class="ch13-pill add">แบบเติม</span></td>
            <td><span class="ch13-pill tp">เทอร์มอพลาสติก</span></td>
            <td>แข็ง ใส เปราะ ถ้าอัดแก๊สจะเป็นโฟม (กล่องโฟม แก้วใสแข็ง กล่องซีดี ฉนวนความร้อน)</td>
          </tr>
          <tr>
            <td><strong>PTFE</strong><br>(เทฟลอน)</td>
            <td>เตตระฟลูออโรเอทิลีน</td>
            <td><span class="ch13-pill add">แบบเติม</span></td>
            <td><span class="ch13-pill tp">เทอร์มอพลาสติก</span></td>
            <td>ลื่น ไม่ติดอาหาร ทนความร้อนและสารเคมีสูงมาก (เคลือบกระทะ ซีลทนสารเคมี)</td>
          </tr>
          <tr>
            <td><strong>PMMA</strong><br>(อะคริลิก)</td>
            <td>เมทิลเมทาคริเลต</td>
            <td><span class="ch13-pill add">แบบเติม</span></td>
            <td><span class="ch13-pill tp">เทอร์มอพลาสติก</span></td>
            <td>ใสคล้ายกระจก น้ำหนักเบา ทนแรงกระแทกกว่าแก้ว (แผ่นอะคริลิก ไฟท้ายรถ คอนแทกต์เลนส์แข็ง)</td>
          </tr>
          <tr>
            <td><strong>PET</strong><br>(พอลิเอทิลีนเทเรฟทาเลต)</td>
            <td>กรดเทเรฟทาลิก + เอทิลีนไกลคอล</td>
            <td><span class="ch13-pill cond">แบบควบแน่น</span></td>
            <td><span class="ch13-pill tp">เทอร์มอพลาสติก</span></td>
            <td>ใส แข็งแรง ป้องกันแก๊สซึมผ่านได้ดี (ขวดน้ำดื่มใส ขวดน้ำอัดลม)</td>
          </tr>
          <tr>
            <td><strong>PC</strong><br>(พอลิคาร์บอเนต)</td>
            <td>บิสฟีนอล เอ + ฟอสจีน</td>
            <td><span class="ch13-pill cond">แบบควบแน่น</span></td>
            <td><span class="ch13-pill tp">เทอร์มอพลาสติก</span></td>
            <td>ใสมาก แข็งแรง ทนแรงกระแทกสูง (เลนส์แว่นตา แผ่นหลังคาโปร่งแสง กระจกกันกระสุน)</td>
          </tr>
          <tr>
            <td><strong>ABS</strong></td>
            <td>อะคริโลไนไตรล์ + บิวทาไดอีน + สไตรีน</td>
            <td><span class="ch13-pill add">แบบเติม</span></td>
            <td><span class="ch13-pill tp">เทอร์มอพลาสติก</span></td>
            <td>เหนียว แข็ง ทนแรงกระแทกและรอยขีดข่วน (หมวกกันน็อก ตัวต่อเลโก้ ชิ้นส่วนรถ คีย์บอร์ด)</td>
          </tr>
          <tr>
            <td><strong>PVA / PVAc</strong></td>
            <td>ไวนิลอะซิเตต</td>
            <td><span class="ch13-pill add">แบบเติม</span></td>
            <td><span class="ch13-pill tp">เทอร์มอพลาสติก</span></td>
            <td>ยึดเกาะดี (กาวลาเท็กซ์ สีทาบ้าน หมากฝรั่ง)</td>
          </tr>
          <tr>
            <td><strong>เบเคอไลต์</strong><br>(ฟีนอล-ฟอร์มาลดีไฮด์)</td>
            <td>ฟีนอล + ฟอร์มาลดีไฮด์</td>
            <td><span class="ch13-pill cond">แบบควบแน่น</span></td>
            <td><span class="ch13-pill ts">เทอร์มอเซต</span></td>
            <td>แข็ง ทนความร้อน เป็นฉนวนไฟฟ้าดีเยี่ยม (หูจับหม้อ/กระทะ ปลั๊กไฟ สวิตช์ไฟ)</td>
          </tr>
          <tr>
            <td><strong>เมลามีน</strong><br>(เมลามีน-ฟอร์มาลดีไฮด์)</td>
            <td>เมลามีน + ฟอร์มาลดีไฮด์</td>
            <td><span class="ch13-pill cond">แบบควบแน่น</span></td>
            <td><span class="ch13-pill ts">เทอร์มอเซต</span></td>
            <td>แข็ง ผิวมันเงา ทนความร้อนและรอยขีดข่วน (จาน ชาม ช้อนเมลามีน ผิวโต๊ะลามิเนต)</td>
          </tr>
          <tr>
            <td><strong>ยูเรีย-ฟอร์มาลดีไฮด์</strong></td>
            <td>ยูเรีย + ฟอร์มาลดีไฮด์</td>
            <td><span class="ch13-pill cond">แบบควบแน่น</span></td>
            <td><span class="ch13-pill ts">เทอร์มอเซต</span></td>
            <td>แข็งแรง ขึ้นรูปง่าย ราคาถูก (กาวอัดไม้อัด เต้าเสียบไฟฟ้า กระดุม)</td>
          </tr>
          <tr>
            <td><strong>อีพ็อกซี</strong><br>(Epoxy)</td>
            <td>อีพิคลอโรไฮดริน + บิสฟีนอล เอ</td>
            <td><span class="ch13-pill cond">แบบควบแน่น</span></td>
            <td><span class="ch13-pill ts">เทอร์มอเซต</span></td>
            <td>ยึดเกาะสูงมาก ทนสารเคมี (กาวอีพ็อกซี 2 ตัน เคลือบพื้นโรงงาน แผงวงจรไฟฟ้า)</td>
          </tr>
          <tr>
            <td><strong>พอลิยูรีเทน (PU)</strong></td>
            <td>ไดไอโซไซยาเนต + พอลิออล</td>
            <td><span class="ch13-pill cond">ขั้นบันได*</span></td>
            <td><span class="ch13-pill ts">เทอร์มอเซต / ยืดหยุ่น</span></td>
            <td>ปรับสมบัติได้หลากหลาย (ฟองน้ำ เบาะรถ ฉนวนความร้อน หนังเทียม PU สารเคลือบไม้)</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p style="font-size:0.84rem; color:#64748b; margin-top:-10px;">*หมายเหตุ: พอลิยูรีเทนเกิดจากปฏิกิริยาแบบขั้นบันได (Step-growth) โดยไม่มีผลิตภัณฑ์พลอยได้</p>

    <h4>กลุ่มที่ 2: เส้นใยสังเคราะห์ (Synthetic Fibers)</h4>
    <div class="ch13-table-wrap">
      <table class="ch13-table">
        <thead>
          <tr>
            <th>ชื่อเส้นใย</th>
            <th>มอนอเมอร์ตั้งต้น</th>
            <th>ปฏิกิริยา</th>
            <th>สมบัติเด่นและการใช้งาน</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ไนลอน-6,6</strong><br>(พอลิเอไมด์)</td>
            <td>กรดอะดิปิก + เฮกซะเมทิลีนไดเอมีน</td>
            <td><span class="ch13-pill cond">แบบควบแน่น</span></td>
            <td>เหนียวมาก ทนแรงดึงและแรงเสียดสี (เชือก แห อวน ถุงน่อง ขนแปรงสีฟัน เฟืองพลาสติก)</td>
          </tr>
          <tr>
            <td><strong>ไนลอน-6</strong></td>
            <td>คาโพรแลกแทม</td>
            <td><span class="ch13-pill add">แบบเปิดวง</span></td>
            <td>คล้ายไนลอน-6,6 แต่ยืดหยุ่นกว่าเล็กน้อย (ผ้าใบ พรม เส้นเอ็นตกปลา)</td>
          </tr>
          <tr>
            <td><strong>พอลิเอสเทอร์ / ดาครอน</strong></td>
            <td>กรดเทเรฟทาลิก + เอทิลีนไกลคอล (โครงสร้างเดียวกับ PET)</td>
            <td><span class="ch13-pill cond">แบบควบแน่น</span></td>
            <td>ไม่ยับง่าย แห้งเร็ว ไม่ดูดซับน้ำ ทนเชื้อรา (เสื้อผ้ากีฬา ผ้าม่าน ใยสังเคราะห์ยัดหมอน)</td>
          </tr>
          <tr>
            <td><strong>ออร์ลอน / อะคริลิก (PAN)</strong></td>
            <td>อะคริโลไนไตรล์</td>
            <td><span class="ch13-pill add">แบบเติม</span></td>
            <td>นุ่ม ฟู น้ำหนักเบา คล้ายขนสัตว์ เก็บความอบอุ่นได้ดี (เสื้อกันหนาว ไหมพรม พรม)</td>
          </tr>
          <tr>
            <td><strong>เคฟลาร์ (Kevlar)</strong></td>
            <td>พารา-ฟีนิลีนไดเอมีน + เทเรฟทาโลอิลคลอไรด์</td>
            <td><span class="ch13-pill cond">แบบควบแน่น</span></td>
            <td>แข็งแรงกว่าเหล็กกล้าหลายเท่าเมื่อเทียบน้ำหนักเท่ากัน ทนไฟ (เสื้อเกราะกันกระสุน ถุงมือกันบาด)</td>
          </tr>
          <tr>
            <td><strong>สเปนเด็กซ์ / ไลครา</strong></td>
            <td>พอลิยูรีเทนแบบบล็อกโคพอลิเมอร์</td>
            <td><span class="ch13-pill cond">ขั้นบันได</span></td>
            <td>ยืดขยายได้ถึง 5–8 เท่าแล้วคืนรูปเดิมได้ดี (ชุดว่ายน้ำ ชุดออกกำลังกาย ขอบยางยืด)</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- 13.6 PROPERTY MODIFICATION & ENVIRONMENT -->
  <section class="card" id="sec-ch13-env">
    <div class="section-title">
      <div class="section-num">13.6</div>
      <h3>การปรับปรุงสมบัติและผลกระทบต่อสิ่งแวดล้อม</h3>
    </div>

    <div class="ch13-formula-grid">
      <div class="ch13-fcard teal">
        <h5>🔧 4 แนวทางการปรับปรุงสมบัติพอลิเมอร์</h5>
        <ul>
          <li><strong>การเติมสารเติมแต่ง (Additives):</strong> เช่น เติมพลาสติไซเซอร์ใน PVC เพื่อให้นิ่ม (ทำสายยาง/ฉนวนสายไฟ) หรือเติมสารกันรังสี UV</li>
          <li><strong>การปรับเปลี่ยนโครงสร้าง (Vulcanization):</strong> นำยางธรรมชาติ (พอลิไอโซพรีน) มาให้ความร้อนกับ <strong>กำมะถัน (S)</strong> เพื่อสร้างพันธะเชื่อมขวาง ทำให้คงรูป ทนความร้อน ไม่เหนียวเหนอะหนะ</li>
          <li><strong>การสังเคราะห์โคพอลิเมอร์:</strong> ผสมมอนอเมอร์ต่างชนิดเพื่อรวมจุดเด่น เช่น พลาสติก ABS ที่ทนแรงกระแทกสูง</li>
          <li><strong>พอลิเมอร์นำไฟฟ้า:</strong> พอลิเมอร์ที่มีพันธะคู่สลับพันธะเดี่ยวตลอดสาย (เช่น พอลิอะเซทิลีน) เมื่อเติมสารเจือ (Doping) จะนำไฟฟ้าได้</li>
        </ul>
      </div>

      <div class="ch13-fcard amber">
        <h5>🌱 สิ่งแวดล้อม การจัดการขยะ และพลาสติกชีวภาพ</h5>
        <ul>
          <li><strong>ปัญหาขยะพอลิเมอร์:</strong> พลาสติกสังเคราะห์ย่อยสลายยาก เกิดขยะตกค้างและ <strong>ไมโครพลาสติก</strong> สะสมในห่วงโซ่อาหาร</li>
          <li><strong>หลัก 3Rs:</strong> ลดการใช้ (<strong>Reduce</strong>), ใช้ซ้ำ (<strong>Reuse</strong>) และแปรรูปใหม่ (<strong>Recycle</strong>) โดยกลุ่มที่หลอมรีไซเคิลได้คือ <strong>เทอร์มอพลาสติก (รหัส 1–6)</strong></li>
          <li><strong>พลาสติกย่อยสลายได้ทางชีวภาพ (Biodegradable):</strong> จุลินทรีย์ย่อยสลายเป็น H<sub>2</sub>O และ CO<sub>2</sub> ได้ เช่น <strong>PLA (พอลิแลกติกแอซิด)</strong> จากข้าวโพด/มันสำปะหลัง และ <strong>PBS</strong></li>
        </ul>
      </div>
    </div>
  </section>

  <!-- 13.7 INTERACTIVE THERMAL SIMULATOR LAB -->
  <section class="card" id="sec-ch13-lab">
    <div class="section-title">
      <div class="section-num">13.7</div>
      <h3>ห้องแล็บจำลอง: ทดสอบความร้อนและโครงสร้างพอลิเมอร์</h3>
    </div>

    <div class="ch13-sim-box">
      <div class="ch13-sim-header">🔬 Polymer Thermal Behavior Lab</div>
      <div class="ch13-controls-row">
        <label class="ch13-ctrl">
          <span>เลือกชนิดพอลิเมอร์</span>
          <select id="ch13LabPolymer" onchange="ch13UpdateThermalSim()">
            <option value="ldpe">LDPE (พอลิเอทิลีนความหนาแน่นต่ำ — แบบกิ่ง)</option>
            <option value="hdpe" selected>HDPE (พอลิเอทิลีนความหนาแน่นสูง — แบบเส้น)</option>
            <option value="pet">PET (ขวดน้ำดื่ม — แบบเส้น / ควบแน่น)</option>
            <option value="melamine">เมลามีน (จานชาม — แบบร่างแห / เทอร์มอเซต)</option>
            <option value="bakelite">เบเคอไลต์ (หูจับหม้อ — แบบร่างแห / เทอร์มอเซต)</option>
          </select>
        </label>
        <label class="ch13-ctrl">
          <span>อุณหภูมิที่ใช้ทดสอบ: <strong id="ch13TempLabel" style="color:#d97706;">25 °C</strong></span>
          <input type="range" id="ch13LabTemp" min="25" max="350" step="5" value="25" oninput="ch13UpdateThermalSim()" />
        </label>
      </div>

      <div class="ch13-quick-btns">
        <button type="button" class="ch13-qbtn" onclick="ch13SetLab('ldpe', 130)">LDPE ที่ 130 °C</button>
        <button type="button" class="ch13-qbtn" onclick="ch13SetLab('hdpe', 160)">HDPE ที่ 160 °C</button>
        <button type="button" class="ch13-qbtn" onclick="ch13SetLab('pet', 270)">PET ที่ 270 °C</button>
        <button type="button" class="ch13-qbtn" onclick="ch13SetLab('melamine', 220)">เมลามีน ที่ 220 °C</button>
        <button type="button" class="ch13-qbtn" onclick="ch13SetLab('bakelite', 330)">เบเคอไลต์ ที่ 330 °C</button>
      </div>

      <div class="ch13-diagram-stage">
        <svg id="ch13LabSvg" viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg"></svg>
      </div>

      <div class="ch13-metrics">
        <div class="ch13-metric-card">
          <div class="ch13-metric-label">ประเภททางความร้อน</div>
          <div class="ch13-metric-val" id="ch13LabClass">เทอร์มอพลาสติก</div>
        </div>
        <div class="ch13-metric-card">
          <div class="ch13-metric-label">สถานะปัจจุบัน</div>
          <div class="ch13-metric-val" id="ch13LabState">ของแข็งคงรูป</div>
        </div>
        <div class="ch13-metric-card">
          <div class="ch13-metric-label">การรีไซเคิลด้วยความร้อน</div>
          <div class="ch13-metric-val" id="ch13LabRecycle">รีไซเคิลได้</div>
        </div>
      </div>

      <div class="ch13-eq-summary" id="ch13LabSummary"></div>
    </div>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== HELPERS & INTERACTIVE LAB ENGINE ====================
function ch13ToggleSolution(btn, bodyId) {
  const body = document.getElementById(bodyId);
  if (!body) return;
  const open = body.classList.toggle('open');
  btn.textContent = open ? '🙈 ซ่อนวิธีทำ' : '👁️ แสดงวิธีทำ';
}

const CH13_POLYMER_DB = {
  ldpe: {
    name: 'LDPE (พอลิเอทิลีนความหนาแน่นต่ำ)',
    structure: 'branched',
    thermalType: 'เทอร์มอพลาสติก',
    tm: 115,
    rxn: 'แบบเติม (มอนอเมอร์: เอทิลีน)',
    recycle: 'รีไซเคิลได้ (รหัส 4)',
    color: '#2563eb'
  },
  hdpe: {
    name: 'HDPE (พอลิเอทิลีนความหนาแน่นสูง)',
    structure: 'linear',
    thermalType: 'เทอร์มอพลาสติก',
    tm: 135,
    rxn: 'แบบเติม (มอนอเมอร์: เอทิลีน)',
    recycle: 'รีไซเคิลได้ (รหัส 2)',
    color: '#188C6F'
  },
  pet: {
    name: 'PET (พอลิเอทิลีนเทเรฟทาเลต)',
    structure: 'linear',
    thermalType: 'เทอร์มอพลาสติก',
    tm: 255,
    rxn: 'แบบควบแน่น (กรดเทเรฟทาลิก + เอทิลีนไกลคอล)',
    recycle: 'รีไซเคิลได้ (รหัส 1)',
    color: '#0d9488'
  },
  melamine: {
    name: 'เมลามีน (เมลามีน-ฟอร์มาลดีไฮด์)',
    structure: 'crosslink',
    thermalType: 'พลาสติกเทอร์มอเซต',
    td: 300,
    rxn: 'แบบควบแน่น (เมลามีน + ฟอร์มาลดีไฮด์)',
    recycle: 'หลอมรีไซเคิลไม่ได้ (กลุ่ม 7)',
    color: '#e11d48'
  },
  bakelite: {
    name: 'เบเคอไลต์ (ฟีนอล-ฟอร์มาลดีไฮด์)',
    structure: 'crosslink',
    thermalType: 'พลาสติกเทอร์มอเซต',
    td: 310,
    rxn: 'แบบควบแน่น (ฟีนอล + ฟอร์มาลดีไฮด์)',
    recycle: 'หลอมรีไซเคิลไม่ได้ (กลุ่ม 7)',
    color: '#b45309'
  }
};

function ch13SetLab(polyKey, tempVal) {
  const sel = document.getElementById('ch13LabPolymer');
  const rng = document.getElementById('ch13LabTemp');
  if (sel) sel.value = polyKey;
  if (rng) rng.value = tempVal;
  ch13UpdateThermalSim();
}

function ch13UpdateThermalSim() {
  const sel = document.getElementById('ch13LabPolymer');
  const rng = document.getElementById('ch13LabTemp');
  const svg = document.getElementById('ch13LabSvg');
  if (!sel || !rng || !svg) return;

  const p = CH13_POLYMER_DB[sel.value] || CH13_POLYMER_DB.hdpe;
  const temp = parseInt(rng.value, 10) || 25;

  const lbl = document.getElementById('ch13TempLabel');
  if (lbl) lbl.textContent = temp + ' °C';

  const isThermoset = p.structure === 'crosslink';
  let stateText = '';
  let stateColor = '#0f5e4b';
  let summaryText = '';
  let visualHtml = '';

  if (!isThermoset) {
    const melted = temp >= p.tm;
    const softening = !melted && temp >= p.tm - 35;

    if (melted) {
      stateText = 'หลอมเหลวเป็นของเหลวหนืด (พร้อมขึ้นรูปใหม่)';
      stateColor = '#d97706';
      summaryText = `<strong>${p.name}</strong> เป็น<strong>เทอร์มอพลาสติก</strong> (${p.rxn}) ที่อุณหภูมิ <strong>${temp} °C</strong> (สูงกว่าจุดหลอมเหลว ~${p.tm} °C) แรงยึดเหนี่ยวระหว่างโมเลกุลถูกทำลาย ทำให้สายโซ่เลื่อนไหลผ่านกันได้ สามารถหลอมขึ้นรูปใหม่เมื่อลดอุณหภูมิ`;
      visualHtml = `
        <rect x="20" y="20" width="520" height="150" rx="12" fill="#fffbeb" stroke="#fcd34d"/>
        <path d="M50 58 Q130 34 210 66 T370 52 T510 68" fill="none" stroke="${p.color}" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M46 102 Q135 126 225 90 T390 112 T512 94" fill="none" stroke="${p.color}" stroke-width="4.2" stroke-linecap="round" opacity="0.88"/>
        <path d="M58 140 Q150 120 245 148 T410 132 T506 146" fill="none" stroke="${p.color}" stroke-width="4.2" stroke-linecap="round" opacity="0.76"/>
        <text x="280" y="39" font-size="12" font-weight="700" fill="#b45309" text-anchor="middle">🔥 แรงระหว่างโมเลกุลสลาย → สายโซ่เลื่อนไหลหลอมเหลว (T ≥ ${p.tm} °C)</text>
      `;
    } else if (softening) {
      stateText = 'เริ่มอ่อนตัว (สายโซ่เริ่มสั่นแรง)';
      stateColor = '#2563eb';
      summaryText = `<strong>${p.name}</strong> กำลังเข้าใกล้จุดหลอมเหลว (~${p.tm} °C) แรงยึดเหนี่ยวระหว่างสายโซ่อ่อนลง ทำให้เนื้อพลาสติกเริ่มนิ่มและดัดโค้งได้ง่ายขึ้น`;
      visualHtml = `
        <rect x="20" y="20" width="520" height="150" rx="12" fill="#eff6ff" stroke="#93c5fd"/>
        <path d="M54 66 Q160 54 270 66 T506 66" fill="none" stroke="${p.color}" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M54 102 Q160 112 270 100 T506 104" fill="none" stroke="${p.color}" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M54 138 Q160 128 270 140 T506 136" fill="none" stroke="${p.color}" stroke-width="4.2" stroke-linecap="round"/>
        <text x="280" y="42" font-size="12" font-weight="700" fill="#1d4ed8" text-anchor="middle">🌡️ พลาสติกเริ่มอ่อนตัว ใกล้จุดหลอมเหลว (${p.tm} °C)</text>
      `;
    } else {
      stateText = 'ของแข็งคงรูป';
      stateColor = '#0f5e4b';
      summaryText = `<strong>${p.name}</strong> เป็นโครงสร้าง${p.structure === 'branched' ? '<strong>แบบกิ่ง</strong> (เรียงชิดไม่ได้ จุดหลอมเหลวต่ำกว่าแบบเส้น)' : '<strong>แบบเส้น</strong> (สายโซ่เรียงชิด แรงยึดระหว่างโซ่สูง)'} ที่ ${temp} °C ยังคงรูปแข็งแรง`;
      const branchExtras = p.structure === 'branched'
        ? `<path d="M150 68 L170 86 M320 68 L302 86 M220 132 L240 114 M410 132 L392 114" stroke="#60a5fa" stroke-width="3.4" stroke-linecap="round"/>`
        : `<g stroke="#94a3b8" stroke-dasharray="3 3" stroke-width="1.8"><line x1="140" y1="72" x2="140" y2="96"/><line x1="280" y1="72" x2="280" y2="96"/><line x1="420" y1="72" x2="420" y2="96"/><line x1="140" y1="106" x2="140" y2="128"/><line x1="280" y1="106" x2="280" y2="128"/><line x1="420" y1="106" x2="420" y2="128"/></g>`;
      visualHtml = `
        <rect x="20" y="20" width="520" height="150" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <line x1="56" y1="68"  x2="504" y2="68"  stroke="${p.color}" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="56" y1="100" x2="504" y2="100" stroke="${p.color}" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="56" y1="132" x2="504" y2="132" stroke="${p.color}" stroke-width="4.5" stroke-linecap="round"/>
        ${branchExtras}
        <text x="280" y="42" font-size="12" font-weight="700" fill="#0f5e4b" text-anchor="middle">โครงสร้าง${p.structure === 'branched' ? 'แบบกิ่ง (Branched)' : 'แบบเส้น (Linear)'} — ของแข็งที่ ${temp} °C</text>
      `;
    }
  } else {
    const charred = temp >= p.td;
    if (charred) {
      stateText = 'ไหม้ / แตกสลาย (ไม่หลอมเหลว)';
      stateColor = '#be123c';
      summaryText = `<strong>${p.name}</strong> เป็น<strong>พลาสติกเทอร์มอเซต</strong> (${p.rxn}) ที่อุณหภูมิสูงจัด <strong>${temp} °C</strong> พันธะโคเวเลนต์ในโครงสร้างร่างแหทนไม่ไหวจึงเกิดการ<strong>แตกสลายและไหม้เกรียม</strong>แทนการหลอมเหลว ไม่สามารถนำกลับมาขึ้นรูปใหม่ได้`;
      visualHtml = `
        <rect x="20" y="20" width="520" height="150" rx="12" fill="#1e293b" stroke="#475569"/>
        <path d="M60 72 L150 72 M195 72 L305 72 M360 72 L490 72 M70 106 L210 106 M260 106 L480 106 M85 138 L245 138 M300 138 L465 138" stroke="#f87171" stroke-width="3.8" stroke-dasharray="6 4"/>
        <text x="280" y="46" font-size="13" font-weight="700" fill="#fca5a5" text-anchor="middle">🔥🔥 พันธะโคเวเลนต์แตกสลาย — ไหม้เป็นถ่าน (Charring) ที่ ${temp} °C</text>
        <text x="280" y="160" font-size="11" font-weight="600" fill="#cbd5e1" text-anchor="middle">โครงสร้างร่างแหไม่หลอมเหลวและไม่สามารถผันกลับได้</text>
      `;
    } else {
      stateText = 'แข็งคงรูป ทนความร้อนสูง';
      stateColor = '#be123c';
      summaryText = `<strong>${p.name}</strong> มีโครงสร้าง<strong>แบบร่างแห (Cross-linked)</strong> ยึดโยงด้วยพันธะโคเวเลนต์เชื่อมขวาง จึงยังคงรูปแข็งแรงแม้ที่อุณหภูมิ <strong>${temp} °C</strong> (ไม่หลอมเหลวเหมือนเทอร์มอพลาสติก)`;
      visualHtml = `
        <rect x="20" y="20" width="520" height="150" rx="12" fill="#fff1f2" stroke="#fda4af"/>
        <line x1="56" y1="68"  x2="504" y2="68"  stroke="${p.color}" stroke-width="4.2" stroke-linecap="round"/>
        <line x1="56" y1="102" x2="504" y2="102" stroke="${p.color}" stroke-width="4.2" stroke-linecap="round"/>
        <line x1="56" y1="136" x2="504" y2="136" stroke="${p.color}" stroke-width="4.2" stroke-linecap="round"/>
        <g stroke="#f43f5e" stroke-width="3.4">
          <line x1="120" y1="68" x2="120" y2="102"/><line x1="250" y1="68" x2="250" y2="102"/><line x1="400" y1="68" x2="400" y2="102"/>
          <line x1="185" y1="102" x2="185" y2="136"/><line x1="330" y1="102" x2="330" y2="136"/><line x1="455" y1="102" x2="455" y2="136"/>
        </g>
        <text x="280" y="42" font-size="12" font-weight="700" fill="#be123c" text-anchor="middle">โครงสร้างแบบร่างแห (Cross-linked) — คงรูปแข็งแรงที่ ${temp} °C</text>
      `;
    }
  }

  svg.innerHTML = visualHtml;
  const clsEl = document.getElementById('ch13LabClass');
  const stEl = document.getElementById('ch13LabState');
  const recEl = document.getElementById('ch13LabRecycle');
  const sumEl = document.getElementById('ch13LabSummary');

  if (clsEl) {
    clsEl.textContent = p.thermalType;
    clsEl.style.color = isThermoset ? '#be123c' : '#1d4ed8';
  }
  if (stEl) {
    stEl.textContent = stateText;
    stEl.style.color = stateColor;
  }
  if (recEl) {
    recEl.textContent = p.recycle;
    recEl.style.color = isThermoset ? '#be123c' : '#0f5e4b';
  }
  if (sumEl) sumEl.innerHTML = summaryText;
}

// ==================== REGISTER CHAPTER 13 ====================
registerChapter({
  id: 'ch13',
  subNavHtml: CH13_SUBNAV_HTML,
  contentHtml: CH13_HTML,
  init() {
    injectChapter13Styles();
    ch13UpdateThermalSim();
  }
});
