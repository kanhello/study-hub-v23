// ==================== CHAPTER 3: CHEMICAL BONDING (A-LEVEL EDITION — UX UPGRADED) ====================
const CH3_EXTRA_CSS = `
  /* Typography & Chemical Formula Polish */
  #view-ch3 p, #view-ch3 li {
    line-height: 1.68;
  }
  #view-ch3 sup, #view-ch3 sub {
    line-height: 0;
    font-size: 0.74em;
  }
  #view-ch3 h4 {
    margin: 22px 0 10px;
    padding-bottom: 6px;
    border-bottom: 1.5px solid #e2e8f0;
    color: #0f5e4b;
    font-size: 1.04rem;
  }
  #view-ch3 h4:first-child {
    margin-top: 6px;
  }

  /* Key Takeaway Banner */
  .ch3-takeaway {
    background: linear-gradient(135deg, #ecfdf5 0%, #f0f9ff 100%);
    border: 1.5px solid #a7f3d0;
    border-left: 5px solid #188C6F;
    border-radius: 10px;
    padding: 12px 16px;
    margin: 0 0 16px;
    font-size: 0.9rem;
    color: #0f172a;
  }
  .ch3-takeaway-title {
    font-size: 0.82rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: #0f5e4b;
    margin-bottom: 4px;
  }

  /* VS Comparison Card (Intramolecular vs Intermolecular) */
  .ch3-vs-wrap {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 14px;
    align-items: stretch;
    margin: 12px 0 14px;
  }
  @media (max-width: 780px) {
    .ch3-vs-wrap {
      grid-template-columns: 1fr;
    }
    .ch3-vs-badge {
      justify-self: center;
    }
  }
  .ch3-vs-card {
    border-radius: 12px;
    padding: 16px 18px;
    border: 1.5px solid #dce7e3;
    background: #ffffff;
  }
  .ch3-vs-card.intra {
    border-top: 4px solid #188C6F;
    background: #f7fbf9;
  }
  .ch3-vs-card.inter {
    border-top: 4px solid #2563eb;
    background: #f8fbff;
  }
  .ch3-vs-card h5 {
    margin: 0 0 6px;
    font-size: 0.98rem;
    color: #0f172a;
  }
  .ch3-vs-card ul {
    margin: 8px 0 0;
    padding-left: 18px;
    font-size: 0.88rem;
    color: #334155;
  }
  .ch3-vs-badge {
    align-self: center;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: #0f172a;
    color: #ffffff;
    font-weight: 800;
    font-size: 0.85rem;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 10px rgba(15, 23, 42, 0.15);
  }

  /* Sub-Tabs System */
  .ch3-tab-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0 0 18px;
    padding: 6px;
    background: #f1f5f9;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
  }
  .ch3-tab-btn {
    flex: 1 1 180px;
    padding: 9px 14px;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: #475569;
    font-family: inherit;
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.16s ease;
    text-align: center;
  }
  .ch3-tab-btn:hover {
    color: #0f5e4b;
    background: rgba(255, 255, 255, 0.7);
  }
  .ch3-tab-btn.active {
    background: #ffffff;
    color: #0f5e4b;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);
  }
  .ch3-tab-pane {
    display: none;
    animation: ch3FadeIn 0.2s ease;
  }
  .ch3-tab-pane.active {
    display: block;
  }
  @keyframes ch3FadeIn {
    from { opacity: 0; transform: translateY(4px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Equation & Worked Example (Collapsible) */
  .ch3-eq-box {
    background: #f8fafc;
    border: 1.5px solid #cbd5e1;
    border-left: 4px solid #188C6F;
    border-radius: 8px;
    padding: 12px 16px;
    margin: 10px 0 14px;
    font-family: 'JetBrains Mono', 'IBM Plex Sans Thai', monospace;
    font-size: 0.9rem;
    color: #0f172a;
    line-height: 1.7;
    overflow-x: auto;
  }
  .ch3-work-box {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 12px;
    padding: 16px 18px;
    margin: 14px 0;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
  }
  .ch3-work-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 8px;
  }
  .ch3-work-title {
    font-size: 0.96rem;
    font-weight: 700;
    color: #0f5e4b;
  }
  .ch3-toggle-btn {
    padding: 6px 13px;
    border-radius: 8px;
    border: 1.5px solid #188C6F;
    background: #ecfdf5;
    color: #0f5e4b;
    font-family: inherit;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.14s ease;
  }
  .ch3-toggle-btn:hover {
    background: #188C6F;
    color: #ffffff;
  }
  .ch3-solution-body {
    display: none;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1.5px dashed #cbd5e1;
  }
  .ch3-solution-body.open {
    display: block;
    animation: ch3FadeIn 0.2s ease;
  }
  .ch3-step-list {
    margin: 6px 0 0;
    padding-left: 20px;
    font-size: 0.9rem;
    color: #1e293b;
  }
  .ch3-step-list li {
    margin-bottom: 5px;
  }

  /* Blur-to-Reveal Flashcard Mode */
  .ch3-quiz-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin: 12px 0 8px;
  }
  .ch3-quiz-switch {
    padding: 6px 12px;
    border-radius: 8px;
    border: 1.5px solid #2563eb;
    background: #eff6ff;
    color: #1d4ed8;
    font-family: inherit;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.15s ease;
  }
  .ch3-quiz-switch.active {
    background: #2563eb;
    color: #ffffff;
  }
  .ch3-mask {
    display: inline-block;
    padding: 1px 5px;
    border-radius: 4px;
    transition: filter 0.18s ease, background 0.18s ease;
  }
  .ch3-quiz-active .ch3-mask:not(.revealed) {
    filter: blur(5.5px);
    background: #dbeafe;
    cursor: pointer;
    user-select: none;
  }
  .ch3-quiz-active .ch3-mask:not(.revealed):hover {
    filter: blur(3px);
  }
  .ch3-quiz-active .ch3-mask.revealed {
    background: #dcfce7;
    color: #166534;
    cursor: pointer;
  }

  /* Topic Cards Grid */
  .ch3-compare-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 14px;
    margin: 12px 0 16px;
  }
  .ch3-topic-card {
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-top: 4px solid #188C6F;
    border-radius: 10px;
    padding: 14px 16px;
  }
  .ch3-topic-card.blue   { border-top-color: #2563eb; }
  .ch3-topic-card.amber  { border-top-color: #d97706; }
  .ch3-topic-card.rose   { border-top-color: #e11d48; }
  .ch3-topic-card.purple { border-top-color: #7c3aed; }
  .ch3-topic-card h5 {
    margin: 0 0 8px;
    font-size: 0.95rem;
    color: #0f172a;
  }
  .ch3-topic-card p, .ch3-topic-card li {
    font-size: 0.87rem;
    color: #334155;
  }
  .ch3-topic-card ul {
    margin: 0;
    padding-left: 18px;
  }

  /* VSEPR Simulator & Clickable Table */
  .ch3-preset-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 14px;
  }
  .ch3-preset-btn {
    padding: 5px 10px;
    border-radius: 7px;
    border: 1.5px solid #cbd5e1;
    background: #ffffff;
    color: #1e293b;
    font-family: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.14s ease;
  }
  .ch3-preset-btn:hover {
    border-color: #188C6F;
    color: #0f5e4b;
    background: #ecfdf5;
  }
  .ch3-preset-btn.active {
    background: #188C6F;
    border-color: #188C6F;
    color: #ffffff;
  }
  .ch3-vsepr-layout {
    display: grid;
    grid-template-columns: minmax(290px, 1.15fr) minmax(280px, 1fr);
    gap: 16px;
    align-items: start;
  }
  @media (max-width: 820px) {
    .ch3-vsepr-layout {
      grid-template-columns: 1fr;
    }
  }
  .ch3-vsepr-stage {
    background: radial-gradient(circle at 50% 45%, #1e293b 0%, #0f172a 100%);
    border-radius: 12px;
    border: 1.5px solid #334155;
    padding: 12px;
  }
  .ch3-vsepr-controls {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 12px;
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ch3-ctrl-row label {
    display: block;
    font-size: 0.82rem;
    font-weight: 700;
    color: #0f5e4b;
    margin-bottom: 6px;
  }
  .ch3-seg-group {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .ch3-seg-btn {
    flex: 1;
    min-width: 44px;
    padding: 6px 8px;
    border-radius: 7px;
    border: 1.5px solid #cbd5e1;
    background: #f8fafc;
    color: #334155;
    font-family: inherit;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
    text-align: center;
    transition: all 0.12s ease;
  }
  .ch3-seg-btn.active {
    background: #0f5e4b;
    border-color: #0f5e4b;
    color: #ffffff;
  }
  .ch3-seg-btn:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
  .ch3-vsepr-readout {
    margin-top: 14px;
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-radius: 12px;
    padding: 14px 16px;
  }
  .ch3-readout-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 10px;
    margin-top: 10px;
  }
  .ch3-metric {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 10px 12px;
  }
  .ch3-metric-lbl {
    font-size: 0.74rem;
    font-weight: 700;
    color: #64748b;
    margin-bottom: 3px;
  }
  .ch3-metric-val {
    font-size: 0.92rem;
    font-weight: 700;
    color: #0f172a;
    line-height: 1.45;
  }
  .ch3-badge-polar {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 700;
    background: #fee2e2;
    color: #b91c1c;
  }
  .ch3-badge-nonpolar {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 700;
    background: #dcfce7;
    color: #15803d;
  }
  .ch3-sn-filter-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin: 10px 0 10px;
  }
  .ch3-sn-chip {
    padding: 5px 12px;
    border-radius: 999px;
    border: 1.5px solid #cbd5e1;
    background: #ffffff;
    color: #334155;
    font-family: inherit;
    font-size: 0.8rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.14s ease;
  }
  .ch3-sn-chip.active {
    background: #0f5e4b;
    border-color: #0f5e4b;
    color: #ffffff;
  }
  .ch3-vsepr-row {
    cursor: pointer;
    transition: background 0.12s ease;
  }
  .ch3-vsepr-row:hover td {
    background: #ecfdf5 !important;
  }
  .ch3-vsepr-row.active-row td {
    background: #d1fae5 !important;
    font-weight: 600;
  }
`;

function injectChapter3Styles() {
  if (document.getElementById('ch3-extra-styles')) return;
  const style = document.createElement('style');
  style.id = 'ch3-extra-styles';
  style.textContent = CH3_EXTRA_CSS;
  document.head.appendChild(style);
}

// Sidebar sub-nav: ONLY the 3 chemical bonds as requested
const CH3_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch3">
  <a href="#sec-ch3-ionic" onclick="closeSidebarMobile()">3.1 พันธะไอออนิก</a>
  <a href="#sec-ch3-covalent" onclick="closeSidebarMobile()">3.2 พันธะโคเวเลนต์</a>
  <a href="#sec-ch3-metallic" onclick="closeSidebarMobile()">3.3 พันธะโลหะ</a>
</nav>
`;

const CH3_HTML = `
<!-- ==================== CHAPTER 3: CHEMICAL BONDING ==================== -->
<div id="view-ch3" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">เคมี ม.4 • บทที่ 3 (ฉบับเข้มข้น A-Level)</span>
    <h2>พันธะเคมี (Chemical Bonding)</h2>
    <p>แยกโครงสร้างเนื้อหาเป็นแท็บอ่านง่าย ครบทั้ง <strong>พันธะไอออนิก</strong>, <strong>พันธะโคเวเลนต์</strong> และ <strong>พันธะโลหะ</strong> พร้อมโหมดปิดคำตอบฝึกจำ ตัวอย่างคำนวณซ่อนเฉลย และเครื่องมือจำลองรูปร่าง VSEPR ครบ 13 รูปทรง</p>
  </section>

  <!-- PRE-CONCEPT: INTRAMOLECULAR VS INTERMOLECULAR (VS LAYOUT) -->
  <section class="card">
    <div class="ch3-takeaway" style="margin-bottom:14px;">
      <div class="ch3-takeaway-title">💡 ภาพรวมก่อนเริ่มบท: แยกให้ออกก่อนทำโจทย์</div>
      <strong>แรงยึดเหนี่ยวภายใน (พันธะเคมี)</strong> ควบคุมสมบัติทางเคมีและโครงผลึกต่อเนื่อง ส่วน <strong>แรงยึดเหนี่ยวระหว่างโมเลกุล (IMF)</strong> ควบคุมจุดเดือด–จุดหลอมเหลวของสารโคเวเลนต์โมเลกุลเดี่ยว
    </div>

    <div class="ch3-vs-wrap">
      <div class="ch3-vs-card intra">
        <h5>🔗 แรงยึดเหนี่ยวภายในโมเลกุล / ผลึก <span class="pill green">150–1,000+ kJ/mol</span></h5>
        <ul>
          <li><strong>ชนิดแรง:</strong> พันธะไอออนิก, พันธะโคเวเลนต์, พันธะโลหะ</li>
          <li><strong>ความแข็งแรง:</strong> สูงมาก ใช้พลังงานมากในการสลาย</li>
          <li><strong>คุมสมบัติ:</strong> สมบัติทางเคมี และจุดหลอมเหลวของ <strong>โครงผลึกต่อเนื่อง</strong> (NaCl, โลหะ, เพชร, SiO₂)</li>
        </ul>
      </div>

      <div class="ch3-vs-badge">VS</div>

      <div class="ch3-vs-card inter">
        <h5>🧲 แรงยึดเหนี่ยวระหว่างโมเลกุล (IMF) <span class="pill blue">0.5–40 kJ/mol</span></h5>
        <ul>
          <li><strong>ชนิดแรง:</strong> พันธะไฮโดรเจน (H-bond), แรงระหว่างขั้ว, แรงลอนดอน</li>
          <li><strong>ความแข็งแรง:</strong> อ่อนกว่าพันธะเคมีหลายสิบเท่า</li>
          <li><strong>คุมสมบัติ:</strong> จุดเดือด–จุดหลอมเหลว ความดันไอ ความหนืด และการละลายของ <strong>สารโคเวเลนต์โมเลกุลเดี่ยว</strong></li>
        </ul>
      </div>
    </div>

    <div class="callout warn" style="margin-bottom:0;">
      <strong>⚠️ จุดหลอก A-Level:</strong> การต้มน้ำเดือด (H₂O(l) → H₂O(g)) <strong>ไม่ได้สลายพันธะโคเวเลนต์ O–H</strong> แต่สลายเฉพาะ <strong>พันธะไฮโดรเจนระหว่างโมเลกุล</strong> เท่านั้น
    </div>
  </section>

  <!-- ==================== 3.1 IONIC BOND ==================== -->
  <section class="card" id="sec-ch3-ionic">
    <div class="section-title">
      <div class="section-num">3.1</div>
      <h3>พันธะไอออนิก (Ionic Bond)</h3>
    </div>

    <div class="ch3-takeaway">
      <div class="ch3-takeaway-title">⚡ สรุป 10 วินาที — พันธะไอออนิก</div>
      แรงดึงดูดไฟฟ้าสถิตระหว่าง <strong>ไอออนบวก (มักเป็นโลหะ IE ต่ำ)</strong> กับ <strong>ไอออนลบ (มักเป็นอโลหะ EA สูง)</strong> เกิดเป็นโครงผลึก 3 มิติ • ไม่มีสูตรโมเลกุล มีแค่สูตรเอมพิริคัล • แรงแลตทิซขึ้นกับ <strong>|q⁺q⁻| / (r⁺ + r⁻)</strong> (เช็กประจุก่อนขนาดเสมอ!)
    </div>

    <div class="ch3-tab-bar" role="tablist">
      <button type="button" class="ch3-tab-btn active" data-tab-group="ionic" data-tab="basics" onclick="ch3SwitchTab('ionic', 'basics')">① การเกิด สูตรเคมี &amp; อ่านชื่อ</button>
      <button type="button" class="ch3-tab-btn" data-tab-group="ionic" data-tab="energy" onclick="ch3SwitchTab('ionic', 'energy')">② บอร์น–ฮาเบอร์ แลตทิซ &amp; ไฮเดรชัน</button>
      <button type="button" class="ch3-tab-btn" data-tab-group="ionic" data-tab="props" onclick="ch3SwitchTab('ionic', 'props')">③ สมบัติ &amp; การละลายน้ำ</button>
    </div>

    <!-- IONIC TAB 1: BASICS, FORMULAS & NAMING -->
    <div class="ch3-tab-pane active" data-tab-group="ionic" data-pane="basics">
      <h4>การเกิดพันธะและข้อยกเว้น A-Level</h4>
      <p>อะตอมโลหะเสียเวเลนซ์อิเล็กตรอนให้แก่อโลหะเพื่อให้ทั้งคู่มีโครงสร้างอิเล็กตรอนครบออกเตต เกิดแรงดึงดูดทางไฟฟ้าสถิตทุกทิศทางเป็น <strong>โครงผลึกไอออนิก (Crystal Lattice)</strong></p>
      <div class="callout info">
        <strong>ข้อยกเว้นออกสอบบ่อย:</strong> สารไอออนิกไม่จำเป็นต้องมีโลหะ เช่น <strong>NH₄Cl, NH₄NO₃, (NH₄)₂SO₄</strong> • ในทางกลับกัน โลหะบางตัวจับกับอโลหะแล้วเกิดพันธะโคเวเลนต์ เช่น <strong>BeCl₂, BeF₂, AlCl₃</strong> (เพราะ Be²⁺, Al³⁺ เล็กและประจุสูง ดึงกลุ่มหมอก e⁻ เข้ามามาก)
      </div>

      <h4>สูตรเคมีและการอ่านชื่อสารประกอบไอออนิก</h4>
      <div class="grid-2">
        <div class="mini-card">
          <h5>หลักการเขียนสูตร (กฎไขว้ประจุ)</h5>
          <ul>
            <li>เขียน <strong>ไอออนบวกไว้หน้า</strong> ไอออนลบไว้หลัง แล้วไขว้ขนาดประจุเป็นเลขห้อย</li>
            <li>ทำเป็น <strong>อัตราส่วนอย่างต่ำเสมอ</strong> เช่น Mg²⁺ + O²⁻ → <strong>MgO</strong></li>
            <li>ไอออนกลุ่มมากกว่า 1 หน่วยต้องใส่วงเล็บ เช่น <strong>Ca(NO₃)₂</strong>, <strong>Al₂(SO₄)₃</strong></li>
          </ul>
        </div>
        <div class="mini-card">
          <h5>หลักการอ่านชื่อ (ห้ามใส่ mono, di, tri!)</h5>
          <ul>
            <li><strong>หมู่ 1A, 2A, Al³⁺, Zn²⁺, Ag⁺:</strong> อ่านชื่อโลหะ + ชื่ออโลหะลงท้าย <strong>-ไอด์</strong> หรือชื่อไอออนกลุ่ม เช่น CaCl₂ = แคลเซียมคลอไรด์</li>
            <li><strong>โลหะทรานซิชัน (หลายประจุ):</strong> ระบุเลขออกซิเดชันด้วยเลขโรมัน เช่น FeCl₂ = ไอร์ออน(II)คลอไรด์, Cu₂O = คอปเปอร์(I)ออกไซด์</li>
          </ul>
        </div>
      </div>

      <div class="ch3-quiz-toolbar">
        <h4 style="margin:0; border:none; padding:0;">ตารางไอออนกลุ่มที่ต้องจำ (Polyatomic Ions)</h4>
        <button type="button" class="ch3-quiz-switch" id="ch3IonQuizBtn" onclick="ch3ToggleQuizMode('ch3IonTable', 'ch3IonQuizBtn')">🧠 โหมดปิดชื่อเพื่อทบทวน</button>
      </div>
      <div class="table-wrap" id="ch3IonTable">
        <table>
          <thead>
            <tr>
              <th>ประจุ +1</th>
              <th>ประจุ −1 (ออกสอบบ่อย)</th>
              <th>ประจุ −2</th>
              <th>ประจุ −3</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>NH₄⁺</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">แอมโมเนียม</span><br>
                <strong>H₃O⁺</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">ไฮโดรเนียม</span>
              </td>
              <td>
                <strong>OH⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">ไฮดรอกไซด์</span> • <strong>CN⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">ไซยาไนด์</span><br>
                <strong>NO₃⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">ไนเทรต</span> • <strong>NO₂⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">ไนไทรต์</span><br>
                <strong>HCO₃⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">ไฮโดรเจนคาร์บอเนต</span><br>
                <strong>CH₃COO⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">อะซิเตต</span> • <strong>MnO₄⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">เปอร์แมงกาเนต</span><br>
                <strong>ClO⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">ไฮโปคลอไรต์</span> • <strong>ClO₃⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">คลอเรต</span> • <strong>ClO₄⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">เปอร์คลอเรต</span>
              </td>
              <td>
                <strong>CO₃²⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">คาร์บอเนต</span><br>
                <strong>SO₄²⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">ซัลเฟต</span> • <strong>SO₃²⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">ซัลไฟต์</span><br>
                <strong>S₂O₃²⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">ไทโอซัลเฟต</span><br>
                <strong>CrO₄²⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">โครเมต (เหลือง)</span><br>
                <strong>Cr₂O₇²⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">ไดโครเมต (ส้ม)</span><br>
                <strong>C₂O₄²⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">ออกซาเลต</span>
              </td>
              <td>
                <strong>PO₄³⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">ฟอสเฟต</span><br>
                <strong>PO₃³⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">ฟอสไฟต์</span><br>
                <strong>AsO₄³⁻</strong> <span class="ch3-mask" onclick="ch3RevealMask(this)">อาร์เซเนต</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- IONIC TAB 2: BORN-HABER, LATTICE & HYDRATION -->
    <div class="ch3-tab-pane" data-tab-group="ionic" data-pane="energy">
      <h4>พลังงานกับการเกิดสารประกอบไอออนิก &amp; วัฏจักรบอร์น–ฮาเบอร์</h4>
      <p>ตามกฎของเฮสส์ การเกิดผลึกไอออนิกจากธาตุในภาวะมาตรฐานแบ่งออกเป็น <strong>5 ขั้นตอนย่อย</strong> (ขั้นดูดพลังงานใช้เครื่องหมาย <strong style="color:#dc2626;">+</strong>, ขั้นคายพลังงานใช้เครื่องหมาย <strong style="color:#0f5e4b;">−</strong>):</p>

      <div class="svg-stage" id="ch3BornHaberSvg"></div>

      <div class="ch3-work-box">
        <div class="ch3-work-header">
          <div class="ch3-work-title">🧮 ตัวอย่างคำนวณ A-Level: วัฏจักรบอร์น–ฮาเบอร์ของ NaCl(s)</div>
          <button type="button" class="ch3-toggle-btn" onclick="ch3ToggleSolution(this, 'ch3SolBH')">👁️ แสดงวิธีทำทีละขั้น</button>
        </div>
        <p style="margin:0 0 8px; font-size:0.9rem;">จงหาพลังงานการก่อตัวมาตรฐาน (ΔH<sub>f</sub>°) ของ <strong>Na(s) + ½Cl₂(g) → NaCl(s)</strong> เมื่อกำหนด:</p>
        <div class="ch3-eq-box" style="margin-bottom:0;">
          • ระเหิด Na(s)→Na(g) : ΔH<sub>sub</sub> = <strong style="color:#dc2626;">+108</strong> kJ/mol &nbsp;|&nbsp; • IE₁ ของ Na : <strong style="color:#dc2626;">+496</strong> kJ/mol<br>
          • สลายพันธะ Cl–Cl (1 โมล) : D = <strong style="color:#dc2626;">+242</strong> kJ/mol &nbsp;|&nbsp; • EA ของ Cl : <strong style="color:#0f5e4b;">−349</strong> kJ/mol<br>
          • พลังงานแลตทิซ (ก่อผลึก Na⁺+Cl⁻→NaCl) : ΔH<sub>lat(ก่อตัว)</sub> = <strong style="color:#0f5e4b;">−787</strong> kJ/mol
        </div>
        <div class="ch3-solution-body" id="ch3SolBH">
          <ol class="ch3-step-list">
            <li>ใช้ Cl₂ เพียง ½ โมล ดังนั้นพลังงานสลายพันธะ = ½(+242) = <strong>+121 kJ/mol</strong></li>
            <li>ตั้งสมการตามกฎของเฮสส์: <strong>ΔH<sub>f</sub>° = ΔH<sub>sub</sub> + IE₁ + ½D + EA + ΔH<sub>lat(ก่อตัว)</sub></strong></li>
            <li>แทนค่าพร้อมเครื่องหมาย: ΔH<sub>f</sub>° = (+108) + (+496) + (+121) + (−349) + (−787) = (+725) + (−1,136) = <strong>−411 kJ/mol (คายความร้อน)</strong></li>
          </ol>
          <div class="callout warn" style="margin:10px 0 0;">
            <strong>⚠️ จุดหลอก A-Level (เช่น MgCl₂ หรือ Na₂O):</strong><br>
            • <strong>MgCl₂</strong>: ต้องบวกทั้ง <strong>IE₁ + IE₂</strong>, ใช้ D ของ Cl₂ เต็ม <strong>1 โมล</strong> และคูณ <strong>2 × EA</strong> ของ Cl<br>
            • <strong>O²⁻</strong>: ขั้น EA₁ คายพลังงาน (−) แต่ <strong>EA₂ ดูดพลังงาน (+)</strong> เพราะต้องฝืนแรงผลักยัด e⁻ ใส่ O⁻
          </div>
        </div>
      </div>

      <h4>พลังงานแลตทิซ (Lattice) และพลังงานไฮเดรชัน (Hydration)</h4>
      <div class="grid-2">
        <div class="mini-card">
          <h5>พลังงานแลตทิซ (U<sub>L</sub>)</h5>
          <ul>
            <li>พลังงานที่ใช้สลายผลึกเป็นไอออนแก๊ส (<strong>ดูด, +</strong>) หรือสร้างผลึก (<strong>คาย, −</strong>)</li>
            <li><strong>กฎคูลอมบ์:</strong> <strong>|U<sub>L</sub>| ∝ |q⁺ · q⁻| / (r⁺ + r⁻)</strong></li>
            <li><strong>ลำดับการเปรียบเทียบ:</strong> เทียบ <strong>ผลคูณประจุก่อน</strong> ถ้าเท่ากันค่อยเทียบ <strong>ขนาดไอออน</strong> (เล็กกว่า → แรงกว่า → MP สูงกว่า) เช่น <strong>MgO &gt; MgCl₂ &gt; NaF &gt; NaCl &gt; KBr</strong></li>
          </ul>
        </div>
        <div class="mini-card">
          <h5>พลังงานไฮเดรชัน (ΔH<sub>hyd</sub>) และการละลาย</h5>
          <ul>
            <li>พลังงานที่ <strong>คายออกมาเสมอ (−)</strong> เมื่อน้ำเข้าล้อมรอบไอออนแก๊ส (ประจุสูงและขนาดเล็ก → คายมาก)</li>
            <li><strong>สูตรพลังงานการละลาย:</strong> <strong>ΔH<sub>sol</sub> = ΔH<sub>lat(สลาย, +)</sub> + ΔH<sub>hyd(คาย, −)</sub></strong></li>
            <li>|ΔH<sub>lat</sub>| &gt; |ΔH<sub>hyd</sub>| → <strong style="color:#dc2626;">ดูดความร้อน (เย็นลง)</strong></li>
            <li>|ΔH<sub>lat</sub>| &lt; |ΔH<sub>hyd</sub>| → <strong style="color:#0f5e4b;">คายความร้อน (ร้อนขึ้น)</strong></li>
          </ul>
        </div>
      </div>

      <div class="ch3-work-box">
        <div class="ch3-work-header">
          <div class="ch3-work-title">🧮 ตัวอย่างคำนวณ: เปรียบเทียบการละลายน้ำของ NaCl(s) กับ NaOH(s)</div>
          <button type="button" class="ch3-toggle-btn" onclick="ch3ToggleSolution(this, 'ch3SolSol')">👁️ แสดงวิธีทำทีละขั้น</button>
        </div>
        <div class="ch3-eq-box" style="margin-bottom:0;">
          • <strong>NaCl(s):</strong> ΔH<sub>lat(สลาย)</sub> = +787 kJ/mol, ΔH<sub>hyd</sub> = −783 kJ/mol<br>
          • <strong>NaOH(s):</strong> ΔH<sub>lat(สลาย)</sub> = +887 kJ/mol, ΔH<sub>hyd</sub> = −932 kJ/mol
        </div>
        <div class="ch3-solution-body" id="ch3SolSol">
          <ul class="ch3-step-list" style="list-style:disc;">
            <li><strong>NaCl(s):</strong> ΔH<sub>sol</sub> = (+787) + (−783) = <strong style="color:#dc2626;">+4 kJ/mol</strong> → ดูดความร้อนเล็กน้อย (สารละลายเย็นลงนิดหน่อย)</li>
            <li><strong>NaOH(s):</strong> ΔH<sub>sol</sub> = (+887) + (−932) = <strong style="color:#0f5e4b;">−45 kJ/mol</strong> → คายความร้อนสูง (บีกเกอร์ร้อนขึ้นชัดเจน)</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- IONIC TAB 3: PROPERTIES & SOLUBILITY -->
    <div class="ch3-tab-pane" data-tab-group="ionic" data-pane="props">
      <h4>สมบัติสำคัญของสารประกอบไอออนิก</h4>
      <div class="ch3-compare-grid">
        <div class="ch3-topic-card">
          <h5>🧱 แข็งแต่เปราะ (Brittle)</h5>
          <p>เมื่อถูกแรงกระแทก ชั้นไอออนจะเลื่อนไถลทำให้ไอออน <strong>ประจุชนิดเดียวกันมาอยู่ตรงกัน</strong> (+ เจอ + / − เจอ −) เกิดแรงผลักรุนแรงจนผลึกแตกหักทันที</p>
        </div>
        <div class="ch3-topic-card blue">
          <h5>🔥 จุดเดือด–จุดหลอมเหลวสูง</h5>
          <p>แรงดึงดูดไฟฟ้าสถิตยึดเหนี่ยวต่อเนื่องทั่วทั้งผลึก จึงเป็นของแข็งที่อุณหภูมิห้องทุกชนิดและต้องใช้พลังงานสูงมากในการหลอมเหลว</p>
        </div>
        <div class="ch3-topic-card amber">
          <h5>⚡ การนำไฟฟ้า</h5>
          <p><strong>ของแข็งไม่นำไฟฟ้า</strong> (ไอออนถูกตรึงอยู่กับที่) แต่ <strong>นำไฟฟ้าได้ดีเมื่อหลอมเหลว (l) หรือละลายน้ำ (aq)</strong> เพราะไอออนเคลื่อนที่อิสระได้</p>
        </div>
        <div class="ch3-topic-card rose">
          <h5>💧 เกณฑ์การละลายน้ำ (ออกสอบบ่อย)</h5>
          <p>หมู่ 1A, NH₄⁺, NO₃⁻, ClO₄⁻, CH₃COO⁻ <strong>ละลายน้ำได้ดีทุกตัว</strong> • ส่วน CO₃²⁻, PO₄³⁻, S²⁻, OH⁻ มักตกตะกอน (ยกเว้นจับกับ 1A, NH₄⁺)</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== 3.2 COVALENT BOND ==================== -->
  <section class="card" id="sec-ch3-covalent">
    <div class="section-title">
      <div class="section-num">3.2</div>
      <h3>พันธะโคเวเลนต์ (Covalent Bond)</h3>
    </div>

    <div class="ch3-takeaway">
      <div class="ch3-takeaway-title">⚡ สรุป 10 วินาที — พันธะโคเวเลนต์</div>
      อโลหะ <strong>ใช้เวเลนซ์อิเล็กตรอนร่วมกัน</strong> • พันธะสามสั้นสุดและแรงสุด • สูตรพลังงานปฏิกิริยา <strong>ΔH = ΣE<sub>สลาย</sub> − ΣE<sub>สร้าง</sub></strong> (เฉพาะแก๊ส) • รูปร่างและสภาพขั้วคุมแรงระหว่างโมเลกุล (H-Bond &gt; Dipole–Dipole &gt; London)
    </div>

    <div class="ch3-tab-bar" role="tablist">
      <button type="button" class="ch3-tab-btn active" data-tab-group="covalent" data-tab="bonding" onclick="ch3SwitchTab('covalent', 'bonding')">① การเกิด โคออร์ดิเนต ออกเตต &amp; เรโซแนนซ์</button>
      <button type="button" class="ch3-tab-btn" data-tab-group="covalent" data-tab="energy" onclick="ch3SwitchTab('covalent', 'energy')">② อ่านชื่อ &amp; พลังงานพันธะ (ΔH)</button>
      <button type="button" class="ch3-tab-btn" data-tab-group="covalent" data-tab="vsepr" onclick="ch3SwitchTab('covalent', 'vsepr')">③ VSEPR สภาพขั้ว IMF &amp; สมบัติ</button>
    </div>

    <!-- COVALENT TAB 1: BONDING, COORDINATE, OCTET, RESONANCE -->
    <div class="ch3-tab-pane active" data-tab-group="covalent" data-pane="bonding">
      <h4>การเกิดพันธะโคเวเลนต์ และ พันธะโคออร์ดิเนตโคเวเลนต์</h4>
      <div class="grid-2">
        <div class="mini-card">
          <h5>พันธะโคเวเลนต์ปกติ</h5>
          <ul>
            <li>เกิดจากอโลหะกับอโลหะแชร์เวเลนซ์ e⁻ ร่วมกันเพื่อให้ครบออกเตต (H ครบ 2)</li>
            <li><strong>ชนิดพันธะ:</strong> เดี่ยว (1σ), คู่ (1σ+1π), สาม (1σ+2π)</li>
            <li><strong>ความยาวพันธะ:</strong> เดี่ยว &gt; คู่ &gt; สาม &nbsp;|&nbsp; <strong>พลังงานพันธะ:</strong> สาม &gt; คู่ &gt; เดี่ยว</li>
          </ul>
        </div>
        <div class="mini-card">
          <h5>พันธะโคออร์ดิเนตโคเวเลนต์ (A → B)</h5>
          <ul>
            <li>คู่อิเล็กตรอนร่วมพันธะ <strong>ทั้ง 2 ตัวมาจากอะตอมเดียว</strong> (ผู้ให้มี Lone Pair → ผู้รับมีออร์บิทัลว่าง)</li>
            <li>เมื่อสร้างแล้ว สมบัติและความยาวพันธะเหมือนพันธะโคเวเลนต์ปกติทุกประการ</li>
            <li><strong>ตัวอย่าง A-Level:</strong> <strong>NH₄⁺, H₃O⁺, CO, O₃, SO₂, SO₃, HNO₃, H₂SO₄, NH₃·BF₃</strong></li>
          </ul>
        </div>
      </div>

      <h4>ข้อยกเว้นกฎออกเตต (Octet Exceptions)</h4>
      <div class="ch3-compare-grid">
        <div class="ch3-topic-card amber">
          <h5>1) ไม่ครบออกเตต (Incomplete)</h5>
          <ul>
            <li><strong>Be (หมู่ 2A):</strong> BeH₂, BeCl₂ (4 e⁻)</li>
            <li><strong>B, Al (หมู่ 3A):</strong> BF₃, BCl₃, AlCl₃ (6 e⁻) → รับ Lone Pair เกิดโคออร์ดิเนตต่อได้</li>
          </ul>
        </div>
        <div class="ch3-topic-card purple">
          <h5>2) เกินออกเตต (Expanded)</h5>
          <ul>
            <li>เกิดได้เฉพาะอะตอมกลาง <strong>คาบที่ 3 ขึ้นไป</strong> (มี d-orbital ว่าง) <strong>ห้ามเกิดใน C, N, O, F!</strong></li>
            <li>ตัวอย่าง: PCl₅ (10e⁻), SF₄ (10e⁻), SF₆ (12e⁻), XeF₄ (12e⁻), I₃⁻ (10e⁻)</li>
          </ul>
        </div>
        <div class="ch3-topic-card rose">
          <h5>3) อิเล็กตรอนเดี่ยว (Odd-Electron)</h5>
          <ul>
            <li>ผลรวมเวเลนซ์ e⁻ เป็น <strong>เลขคี่</strong> เป็นอนุมูลอิสระและเป็นพาราแมกเนติก</li>
            <li>จำให้แม่น: <strong>NO</strong> (11e⁻), <strong>NO₂</strong> (17e⁻), <strong>ClO₂</strong> (19e⁻)</li>
          </ul>
        </div>
      </div>

      <h4>เรโซแนนซ์ (Resonance), ประจุฟอร์มัล และอันดับพันธะเฉลี่ย</h4>
      <p>เมื่อเขียนโครงสร้างลิวอิสที่ถูกต้องได้หลายแบบโดยตำแหน่งอะตอมเดิมคงที่ โครงสร้างจริงจะเป็น <strong>ลูกผสมเรโซแนนซ์ (Resonance Hybrid)</strong> ที่ทุกพันธะในกลุ่มเรโซแนนซ์ <strong>ยาวเท่ากันและแข็งแรงเท่ากัน</strong></p>

      <div class="svg-stage" id="ch3ResonanceSvg"></div>

      <div class="ch3-eq-box">
        • <strong>ประจุฟอร์มัล (Formal Charge):</strong> FC = (เวเลนซ์ e⁻ เดิม) − (e⁻ โดดเดี่ยว) − (จำนวนเส้นพันธะ)<br>
        &nbsp;&nbsp;โครงสร้างเสถียรสุดคือ |FC| เข้าใกล้ 0 มากที่สุด และให้ FC ที่เป็นลบอยู่บนธาตุที่ EN สูงกว่า<br>
        • <strong>อันดับพันธะเฉลี่ย (Bond Order):</strong> BO = (จำนวนเส้นพันธะรวม) / (จำนวนตำแหน่งพันธะ)<br>
        &nbsp;&nbsp;ตัวอย่าง: <strong>O₃</strong> = 1.5 &nbsp;|&nbsp; <strong>CO₃²⁻, NO₃⁻</strong> = 1.33 &nbsp;|&nbsp; <strong>SO₄²⁻</strong> (ขยายออกเตต) = 1.5
      </div>
    </div>

    <!-- COVALENT TAB 2: NAMING & BOND ENERGY -->
    <div class="ch3-tab-pane" data-tab-group="covalent" data-pane="energy">
      <div class="ch3-quiz-toolbar" style="margin-top:0;">
        <h4 style="margin:0; border:none; padding:0;">สูตรเคมีและการอ่านชื่อสารประกอบโคเวเลนต์</h4>
        <button type="button" class="ch3-quiz-switch" id="ch3GreekQuizBtn" onclick="ch3ToggleQuizMode('ch3GreekTable', 'ch3GreekQuizBtn')">🧠 โหมดปิดคำนำหน้าเพื่อทบทวน</button>
      </div>
      <p>เขียนธาตุ <strong>EN ต่ำไว้หน้า</strong> และ <strong>EN สูงไว้หลัง</strong> • อ่านชื่อโดย <strong>ระบุจำนวนด้วยคำนำหน้าภาษากรีก</strong> และลงท้ายธาตุหลังด้วย <strong>-ไอด์</strong> โดย <strong>ละคำว่า โมโน- หน้าธาตุตัวแรก</strong> (แต่ต้องใส่หน้าธาตุตัวหลัง เช่น CO = คาร์บอนมอนอกไซด์):</p>

      <div class="table-wrap" id="ch3GreekTable">
        <table>
          <thead>
            <tr>
              <th>จำนวน</th>
              <th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>คำนำหน้า</strong></td>
              <td><span class="ch3-mask" onclick="ch3RevealMask(this)">mono-</span></td>
              <td><span class="ch3-mask" onclick="ch3RevealMask(this)">di-</span></td>
              <td><span class="ch3-mask" onclick="ch3RevealMask(this)">tri-</span></td>
              <td><span class="ch3-mask" onclick="ch3RevealMask(this)">tetra-</span></td>
              <td><span class="ch3-mask" onclick="ch3RevealMask(this)">penta-</span></td>
              <td><span class="ch3-mask" onclick="ch3RevealMask(this)">hexa-</span></td>
              <td><span class="ch3-mask" onclick="ch3RevealMask(this)">hepta-</span></td>
              <td><span class="ch3-mask" onclick="ch3RevealMask(this)">octa-</span></td>
              <td><span class="ch3-mask" onclick="ch3RevealMask(this)">nona-</span></td>
              <td><span class="ch3-mask" onclick="ch3RevealMask(this)">deca-</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style="font-size:0.87rem; color:#334155;"><strong>ตัวอย่าง:</strong> N₂O₄ = ไดไนโตรเจนเตตรอกไซด์, SF₆ = ซัลเฟอร์เฮกซะฟลูออไรด์, P₄O₁₀ = เตตระฟอสฟอรัสเดคอกไซด์ | <strong>ชื่อสามัญ:</strong> H₂O (น้ำ), NH₃ (แอมโมเนีย), CH₄ (มีเทน), PH₃ (ฟอสฟีน)</p>

      <h4>พลังงานพันธะ (Bond Energy) และ พลังงานในการเกิดปฏิกิริยา (ΔH)</h4>
      <p><strong>พลังงานพันธะ</strong> คือพลังงานที่ใช้สลายพันธะโคเวเลนต์ 1 โมลใน <strong>สถานะแก๊ส</strong> ให้เป็นอะตอมแก๊ส (ค่าเป็น + เสมอ) การเกิดปฏิกิริยาคือการสลายพันธะสารตั้งต้น (<strong style="color:#dc2626;">ดูด</strong>) และสร้างพันธะผลิตภัณฑ์ (<strong style="color:#0f5e4b;">คาย</strong>):</p>

      <div class="ch3-eq-box">
        <strong>ΔH<sub>ปฏิกิริยา</sub> = Σ E<sub>พันธะที่สลาย (สารตั้งต้น)</sub> − Σ E<sub>พันธะที่สร้าง (ผลิตภัณฑ์)</sub></strong><br>
        • <strong style="color:#0f5e4b;">ΔH &lt; 0</strong> ⇒ ปฏิกิริยาคายความร้อน (Exothermic) &nbsp;|&nbsp; • <strong style="color:#dc2626;">ΔH &gt; 0</strong> ⇒ ปฏิกิริยาดูดความร้อน (Endothermic)
      </div>

      <div class="ch3-work-box">
        <div class="ch3-work-header">
          <div class="ch3-work-title">🧮 ตัวอย่างคำนวณ A-Level: พลังงานการเผาไหม้แก๊สมีเทน</div>
          <button type="button" class="ch3-toggle-btn" onclick="ch3ToggleSolution(this, 'ch3SolBondE')">👁️ แสดงวิธีทำทีละขั้น</button>
        </div>
        <p style="margin:0 0 8px; font-size:0.9rem;">จงหา ΔH ของปฏิกิริยา: <strong>CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)</strong></p>
        <div class="ch3-eq-box" style="margin-bottom:0;">
          พลังงานพันธะเฉลี่ย (kJ/mol): C–H = 413 &nbsp;|&nbsp; O=O = 498 &nbsp;|&nbsp; C=O (ใน CO₂) = 799 &nbsp;|&nbsp; O–H = 463
        </div>
        <div class="ch3-solution-body" id="ch3SolBondE">
          <ol class="ch3-step-list">
            <li><strong>นับจำนวนพันธะจากสูตรโครงสร้าง (คูณเลขดุลสมการให้ครบ):</strong><br>
            • สลาย (สารตั้งต้น): CH₄ มี <strong>4(C–H)</strong> และ 2O₂ (O=O) มี <strong>2(O=O)</strong><br>
            • สร้าง (ผลิตภัณฑ์): CO₂ (O=C=O) มี <strong>2(C=O)</strong> และ 2H₂O มี 2 × 2 = <strong>4(O–H)</strong></li>
            <li><strong>ΣE<sub>สลาย</sub>:</strong> 4(413) + 2(498) = 1,652 + 996 = <strong>2,648 kJ</strong></li>
            <li><strong>ΣE<sub>สร้าง</sub>:</strong> 2(799) + 4(463) = 1,598 + 1,852 = <strong>3,450 kJ</strong></li>
            <li><strong>ΔH ปฏิกิริยา:</strong> 2,648 − 3,450 = <strong style="color:#0f5e4b;">−802 kJ/mol (คายความร้อน 802 kJ/mol)</strong></li>
          </ol>
          <div class="callout warn" style="margin:10px 0 0;">
            <strong>⚠️ จุดหลอก A-Level:</strong> สูตรนี้ใช้ได้เฉพาะเมื่อ <strong>สารทุกชนิดเป็นแก๊ส (g)</strong> หากผลิตภัณฑ์เป็น <strong>H₂O(l)</strong> ต้องบวกพลังงานการควบแน่น (−44 kJ/mol ต่อน้ำ 1 โมล) เพิ่มด้วย และถ้าพันธะใดไม่ได้เปลี่ยนสภาพทั้งสองฝั่ง สามารถตัดออกก่อนคิดเลขได้
          </div>
        </div>
      </div>
    </div>

    <!-- COVALENT TAB 3: VSEPR, POLARITY, IMF, PROPERTIES -->
    <div class="ch3-tab-pane" data-tab-group="covalent" data-pane="vsepr">
      <h4>1. ทฤษฎี VSEPR และเครื่องมือจำลอง 13 รูปทรง + เช็กสภาพขั้ว &amp; แรงระหว่างโมเลกุล</h4>
      <div class="ch3-eq-box" style="text-align:center; font-weight:700; color:#0f5e4b;">
        ลำดับแรงผลัก: &nbsp; คู่โดดเดี่ยว–คู่โดดเดี่ยว (LP–LP) &nbsp;&gt;&nbsp; คู่โดดเดี่ยว–คู่พันธะ (LP–BP) &nbsp;&gt;&nbsp; คู่พันธะ–คู่พันธะ (BP–BP)
      </div>

      <div class="sim-panel" id="ch3VseprSimPanel">
        <div class="tool-title">🧬 เครื่องมือจำลองรูปร่างโมเลกุล (VSEPR 13 รูปทรง) + เช็กสภาพขั้วและ IMF</div>
        <p style="font-size:0.86rem; color:#475569; margin:0 0 10px;">เลือกโมเลกุลตัวอย่าง ปรับค่าเอง หรือ <strong>คลิกแถวใดก็ได้ในตารางด้านล่าง</strong> เพื่อดูรูปทรง 3 มิติ ไฮบริไดเซชัน สภาพขั้ว และแรงระหว่างโมเลกุล:</p>

        <div class="ch3-preset-bar" id="ch3VseprPresets"></div>

        <div class="ch3-vsepr-layout">
          <div class="ch3-vsepr-stage">
            <div id="ch3VseprSvgWrap"></div>
          </div>

          <div class="ch3-vsepr-controls">
            <div class="ch3-ctrl-row">
              <label>1. จำนวนกลุ่มพันธะรอบอะตอมกลาง (m ใน AX<sub>m</sub>E<sub>n</sub>)</label>
              <div class="ch3-seg-group" id="ch3CtrlM"></div>
            </div>

            <div class="ch3-ctrl-row">
              <label>2. จำนวนคู่อิเล็กตรอนโดดเดี่ยว (n ใน AX<sub>m</sub>E<sub>n</sub>)</label>
              <div class="ch3-seg-group" id="ch3CtrlN"></div>
            </div>

            <div class="ch3-ctrl-row">
              <label>3. ความสมมาตรของอะตอมล้อมรอบ (X)</label>
              <div class="ch3-seg-group" id="ch3CtrlSym">
                <button type="button" class="ch3-seg-btn active" onclick="ch3SetVseprOpt('sameX', true)">เหมือนกันทุกตัว (สมมาตร)</button>
                <button type="button" class="ch3-seg-btn" onclick="ch3SetVseprOpt('sameX', false)">ต่างชนิดกัน (ไม่สมมาตร)</button>
              </div>
            </div>

            <div class="ch3-ctrl-row">
              <label>4. สภาพขั้วของแต่ละพันธะ (ΔEN)</label>
              <div class="ch3-seg-group" id="ch3CtrlPolarBond">
                <button type="button" class="ch3-seg-btn active" onclick="ch3SetVseprOpt('polarBond', true)">พันธะมีขั้ว (ΔEN &gt; 0.4)</button>
                <button type="button" class="ch3-seg-btn" onclick="ch3SetVseprOpt('polarBond', false)">พันธะไม่มีขั้ว (ΔEN ≤ 0.4)</button>
              </div>
            </div>

            <div class="ch3-ctrl-row">
              <label>5. เงื่อนไขพันธะไฮโดรเจน (H ต่อตรงกับ F, O หรือ N)</label>
              <div class="ch3-seg-group" id="ch3CtrlHBond">
                <button type="button" class="ch3-seg-btn active" onclick="ch3SetVseprOpt('hasHBond', false)">ไม่มีพันธะ H–F / H–O / H–N</button>
                <button type="button" class="ch3-seg-btn" onclick="ch3SetVseprOpt('hasHBond', true)">มี H ต่อตรงกับ F, O หรือ N</button>
              </div>
            </div>
          </div>
        </div>

        <div class="ch3-vsepr-readout" id="ch3VseprReadout"></div>
      </div>

      <h4>2. ตารางสรุป VSEPR ครบ 13 รูปทรง (กรองตาม SN และคลิกเพื่อแสดงในตัวจำลองด้านบน)</h4>
      <div class="ch3-sn-filter-bar" id="ch3SnFilterBar">
        <button type="button" class="ch3-sn-chip active" data-sn="all" onclick="ch3FilterVseprTable('all')">ทั้งหมด (13 รูปทรง)</button>
        <button type="button" class="ch3-sn-chip" data-sn="23" onclick="ch3FilterVseprTable('23')">SN 2–3 (sp, sp²)</button>
        <button type="button" class="ch3-sn-chip" data-sn="4" onclick="ch3FilterVseprTable('4')">SN 4 (sp³)</button>
        <button type="button" class="ch3-sn-chip" data-sn="5" onclick="ch3FilterVseprTable('5')">SN 5 (sp³d)</button>
        <button type="button" class="ch3-sn-chip" data-sn="6" onclick="ch3FilterVseprTable('6')">SN 6 (sp³d²)</button>
      </div>

      <div class="table-wrap">
        <table id="ch3VseprTable">
          <thead>
            <tr>
              <th>SN (ไฮบริไดเซชัน)</th>
              <th>สูตร AX<sub>m</sub>E<sub>n</sub></th>
              <th>รูปร่างโมเลกุล</th>
              <th>มุมพันธะ</th>
              <th>สภาพขั้ว (X เหมือนกัน)</th>
              <th>ตัวอย่าง</th>
            </tr>
          </thead>
          <tbody id="ch3VseprTbody"></tbody>
        </table>
      </div>
      <p style="font-size:0.83rem; color:#475569; margin-top:-4px;">*คลิกที่แถวใดก็ได้เพื่อจำลองรูปทรงนั้นทันที • หากอะตอมล้อมรอบ X ต่างชนิดกัน (เช่น HCN, CHCl₃) โมเลกุลจะกลายเป็น <strong>มีขั้ว</strong></p>

      <h4>3. แรงยึดเหนี่ยวระหว่างโมเลกุล และ พันธะไฮโดรเจน (H-Bond)</h4>
      <div class="ch3-compare-grid">
        <div class="ch3-topic-card">
          <h5>1) แรงลอนดอน (London Dispersion)</h5>
          <ul>
            <li>มีใน <strong>โมเลกุลโคเวเลนต์ทุกชนิด</strong> (เป็นแรงหลักในโมเลกุลไม่มีขั้ว เช่น I₂, CH₄, CO₂)</li>
            <li><strong>ปัจจัย:</strong> มวลโมเลกุล (MW) มาก และพื้นที่ผิวมาก (โซ่ตรง &gt; โซ่กิ่ง) → จุดเดือดสูง</li>
          </ul>
        </div>
        <div class="ch3-topic-card blue">
          <h5>2) แรงดึงดูดระหว่างขั้ว (Dipole–Dipole)</h5>
          <ul>
            <li>พบใน <strong>โมเลกุลมีขั้ว</strong> (μ ≠ 0) ที่ไม่เกิด H-bond เช่น HCl, H₂S, SO₂, CHCl₃</li>
            <li>ที่ MW ใกล้เคียงกัน โมเลกุลมีขั้วจะมีจุดเดือดสูงกว่าโมเลกุลไม่มีขั้ว</li>
          </ul>
        </div>
        <div class="ch3-topic-card rose">
          <h5>3) พันธะไฮโดรเจน (Hydrogen Bond)</h5>
          <ul>
            <li>เกิดเมื่อ <strong>H ต่อตรงกับ F, O หรือ N</strong> (H–F, H–O, H–N) แล้วดึงดูด Lone Pair ของอีกโมเลกุล</li>
            <li><strong>จุดออกสอบคลาสสิก:</strong> จุดเดือด <strong>H₂O (100°C) &gt; HF (19.5°C) &gt; NH₃ (−33°C)</strong> เพราะ 1 โมเลกุลน้ำสร้าง H-bond เฉลี่ยได้สูงสุดถึง <strong>4 พันธะ</strong>!</li>
          </ul>
        </div>
      </div>

      <h4>4. สมบัติของสารประกอบโคเวเลนต์ (โมเลกุลเดี่ยว vs โครงผลึกร่างตาข่าย)</h4>
      <div class="ch3-vs-wrap">
        <div class="ch3-vs-card inter">
          <h5>🫧 โคเวเลนต์โมเลกุลเดี่ยว (Molecular)</h5>
          <ul>
            <li><strong>ตัวอย่าง:</strong> CO₂, H₂O, I₂, CH₄, น้ำตาล, เอทานอล</li>
            <li><strong>BP / MP:</strong> ต่ำถึงปานกลาง (ทำลายแค่ IMF)</li>
            <li><strong>นำไฟฟ้า:</strong> ไม่นำไฟฟ้า (ยกเว้นกรดบางชนิดที่แตกตัวในน้ำ เช่น HCl)</li>
            <li><strong>ละลายน้ำ:</strong> ตามหลัก <strong>Like dissolves like</strong></li>
          </ul>
        </div>

        <div class="ch3-vs-badge">VS</div>

        <div class="ch3-vs-card intra">
          <h5>💎 โครงผลึกร่างตาข่าย (Network Covalent)</h5>
          <ul>
            <li><strong>ตัวอย่าง:</strong> เพชร (C), แกรไฟต์ (C), ควอตซ์ (SiO₂), SiC</li>
            <li><strong>BP / MP:</strong> สูงมากเป็นพิเศษ (&gt; 1,700–3,500 °C) ต้องทำลายพันธะโคเวเลนต์ทั้งผลึก</li>
            <li><strong>นำไฟฟ้า:</strong> ไม่นำไฟฟ้า <strong>ยกเว้นแกรไฟต์</strong> (มี e⁻ อิสระในชั้น sp²)</li>
            <li><strong>ละลายน้ำ:</strong> แข็งมากและไม่ละลายในตัวทำละลายใดๆ</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== 3.3 METALLIC BOND ==================== -->
  <section class="card" id="sec-ch3-metallic">
    <div class="section-title">
      <div class="section-num">3.3</div>
      <h3>พันธะโลหะ (Metallic Bond)</h3>
    </div>

    <div class="ch3-takeaway">
      <div class="ch3-takeaway-title">⚡ สรุป 10 วินาที — พันธะโลหะ</div>
      ไอออนบวกของโลหะเรียงตัวใน <strong>ทะเลอิเล็กตรอนอิสระ (Electron Sea)</strong> • นำไฟฟ้า/ความร้อนดี ผิวมันวาว ตีเป็นแผ่นได้ไม่แตก • แข็งแรงขึ้นเมื่อ <strong>เวเลนซ์ e⁻ มาก</strong> และ <strong>รัศมีอะตอมเล็ก</strong> (Al &gt; Mg &gt; Na | Li &gt; Na &gt; K)
    </div>

    <div class="svg-stage" id="ch3MetallicSvg"></div>

    <h4>สมบัติเด่นของโลหะและปัจจัยความแข็งแรง</h4>
    <div class="ch3-compare-grid">
      <div class="ch3-topic-card">
        <h5>🔨 ตีเป็นแผ่น / ดึงเป็นเส้นได้</h5>
        <p>เมื่อถูกแรงทุบ ชั้นไอออนบวกเลื่อนไถลไปบนทะเลอิเล็กตรอนได้โดยไม่เกิดแรงผลักประจุเหมือนกันแบบสารไอออนิก จึงไม่แตกหัก</p>
      </div>
      <div class="ch3-topic-card blue">
        <h5>⚡ นำไฟฟ้าและความร้อนได้ดีมาก</h5>
        <p>อิเล็กตรอนอิสระในทะเลอิเล็กตรอนเคลื่อนที่รับ–ส่งประจุไฟฟ้าและพลังงานจลน์ได้รวดเร็วทั้งในสถานะของแข็งและของเหลว</p>
      </div>
      <div class="ch3-topic-card amber">
        <h5>✨ ผิวมันวาว (Metallic Luster)</h5>
        <p>อิเล็กตรอนอิสระดูดกลืนและคายแสงได้หลายความยาวคลื่น ทำให้ผิวโลหะสะท้อนแสงเป็นประกายมันวาว</p>
      </div>
      <div class="ch3-topic-card purple">
        <h5>📈 ปัจจัยความแข็งแรง (A-Level)</h5>
        <p>จุดหลอมเหลวสูงขึ้นเมื่อ <strong>เวเลนซ์ e⁻ มาก</strong> และ <strong>อะตอมเล็ก</strong> เช่น คาบ 3: <strong>Al &gt; Mg &gt; Na</strong> | หมู่ 1A: <strong>Li &gt; Na &gt; K &gt; Cs</strong></p>
      </div>
    </div>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== UX INTERACTION HELPERS (TABS, COLLAPSIBLE, QUIZ MODE) ====================
function ch3SwitchTab(group, tabKey) {
  document.querySelectorAll(`.ch3-tab-btn[data-tab-group="${group}"]`).forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabKey);
  });
  document.querySelectorAll(`.ch3-tab-pane[data-tab-group="${group}"]`).forEach(pane => {
    pane.classList.toggle('active', pane.dataset.pane === tabKey);
  });
}

function ch3ToggleSolution(btn, bodyId) {
  const body = document.getElementById(bodyId);
  if (!body) return;
  const isOpen = body.classList.toggle('open');
  btn.textContent = isOpen ? '🙈 ซ่อนวิธีทำ' : '👁️ แสดงวิธีทำทีละขั้น';
}

function ch3ToggleQuizMode(tableId, btnId) {
  const tableWrap = document.getElementById(tableId);
  const btn = document.getElementById(btnId);
  if (!tableWrap || !btn) return;
  const active = tableWrap.classList.toggle('ch3-quiz-active');
  btn.classList.toggle('active', active);
  if (active) {
    tableWrap.querySelectorAll('.ch3-mask').forEach(el => el.classList.remove('revealed'));
    btn.textContent = '👀 แสดงเฉลยทั้งหมด (คลิกคำที่เบลอเพื่อเปิดทีละอัน)';
  } else {
    btn.textContent = tableId === 'ch3IonTable' ? '🧠 โหมดปิดชื่อเพื่อทบทวน' : '🧠 โหมดปิดคำนำหน้าเพื่อทบทวน';
  }
}

function ch3RevealMask(el) {
  const wrap = el.closest('.ch3-quiz-active');
  if (!wrap) return;
  el.classList.toggle('revealed');
}

// ==================== STATIC SVG DIAGRAMS (BORN-HABER, RESONANCE, METALLIC) ====================
function buildCh3BornHaberSvg() {
  const stage = document.getElementById('ch3BornHaberSvg');
  if (!stage) return;
  stage.innerHTML = `
    <svg viewBox="0 0 740 310" width="100%" height="auto" style="min-width:560px; font-family:'IBM Plex Sans Thai',sans-serif;">
      <defs>
        <marker id="bhUp" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#dc2626"/></marker>
        <marker id="bhDown" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#188C6F"/></marker>
        <marker id="bhBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#2563eb"/></marker>
      </defs>
      <rect x="4" y="4" width="732" height="302" rx="12" fill="#ffffff" stroke="#dce7e3"/>
      <text x="370" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f5e4b">แผนภาพวัฏจักรบอร์น–ฮาเบอร์ (Born–Haber Cycle) ของ NaCl(s)</text>

      <line x1="34" y1="286" x2="34" y2="42" stroke="#64748b" stroke-width="1.8" marker-end="url(#bhUp)"/>
      <text x="20" y="165" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569" transform="rotate(-90 20 165)">ระดับพลังงาน (Energy)</text>

      <line x1="65" y1="204" x2="290" y2="204" stroke="#0f172a" stroke-width="2.4"/>
      <text x="177" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Na(s) + ½Cl₂(g)  [E = 0]</text>

      <line x1="95" y1="202" x2="95" y2="168" stroke="#dc2626" stroke-width="2.4" marker-end="url(#bhUp)"/>
      <text x="103" y="185" font-size="10.5" font-weight="700" fill="#dc2626">① ระเหิด (+108)</text>
      <line x1="75" y1="164" x2="290" y2="164" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,3"/>
      <text x="285" y="158" text-anchor="end" font-size="11" font-weight="600" fill="#334155">Na(g) + ½Cl₂(g)</text>

      <line x1="95" y1="162" x2="95" y2="128" stroke="#dc2626" stroke-width="2.4" marker-end="url(#bhUp)"/>
      <text x="103" y="145" font-size="10.5" font-weight="700" fill="#dc2626">② สลายพันธะ ½D (+121)</text>
      <line x1="75" y1="124" x2="290" y2="124" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,3"/>
      <text x="285" y="118" text-anchor="end" font-size="11" font-weight="600" fill="#334155">Na(g) + Cl(g)</text>

      <line x1="95" y1="122" x2="95" y2="62" stroke="#dc2626" stroke-width="2.6" marker-end="url(#bhUp)"/>
      <text x="103" y="92" font-size="10.5" font-weight="700" fill="#dc2626">③ IE₁ ของ Na (+496)</text>

      <line x1="75" y1="56" x2="495" y2="56" stroke="#b91c1c" stroke-width="2.4"/>
      <text x="295" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">Na⁺(g) + e⁻ + Cl(g)  [จุดพลังงานสูงสุด +725 kJ]</text>

      <line x1="468" y1="58" x2="468" y2="132" stroke="#188C6F" stroke-width="2.6" marker-end="url(#bhDown)"/>
      <text x="480" y="96" font-size="11" font-weight="700" fill="#0f5e4b">④ EA ของ Cl (−349)</text>

      <line x1="425" y1="138" x2="670" y2="138" stroke="#0f5e4b" stroke-width="2.2"/>
      <text x="565" y="131" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f5e4b">Na⁺(g) + Cl⁻(g) [+376 kJ]</text>

      <line x1="560" y1="140" x2="560" y2="266" stroke="#188C6F" stroke-width="3" marker-end="url(#bhDown)"/>
      <text x="572" y="204" font-size="11.5" font-weight="700" fill="#0f5e4b">⑤ พลังงานแลตทิซ</text>
      <text x="572" y="220" font-size="11" font-weight="700" fill="#0f5e4b">(ก่อผลึก −787 kJ)</text>

      <line x1="255" y1="206" x2="255" y2="266" stroke="#2563eb" stroke-width="3" marker-end="url(#bhBlue)"/>
      <text x="266" y="238" font-size="11.5" font-weight="700" fill="#1d4ed8">ΔH°f = −411 kJ/mol</text>
      <text x="266" y="253" font-size="10.2" fill="#1e40af">(ผลรวมสุทธิทั้งวัฏจักร)</text>

      <line x1="220" y1="274" x2="670" y2="274" stroke="#1e3a8a" stroke-width="2.8"/>
      <text x="445" y="294" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e3a8a">NaCl(s) — ผลึกไอออนิกเสถียร [−411 kJ/mol]</text>
    </svg>
  `;
}

function buildCh3ResonanceSvg() {
  const stage = document.getElementById('ch3ResonanceSvg');
  if (!stage) return;
  stage.innerHTML = `
    <svg viewBox="0 0 740 165" width="100%" height="auto" style="min-width:540px; font-family:'IBM Plex Sans Thai',sans-serif;">
      <rect x="4" y="4" width="732" height="157" rx="10" fill="#ffffff" stroke="#dce7e3"/>
      <text x="370" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f5e4b">ตัวอย่างเรโซแนนซ์ของไอออนคาร์บอเนต (CO₃²⁻) — 3 โครงสร้างสมมูลกัน → ลูกผสมเรโซแนนซ์</text>

      <g transform="translate(88, 86)">
        <line x1="-4" y1="-12" x2="-4" y2="-36" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="4" y1="-12" x2="4" y2="-36" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="-10" y1="8" x2="-32" y2="22" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="10" y1="8" x2="32" y2="22" stroke="#0f172a" stroke-width="2.2"/>
        <text x="0" y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">C</text>
        <text x="0" y="-42" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0284c7">O</text>
        <text x="-40" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#dc2626">O⁻</text>
        <text x="40" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#dc2626">O⁻</text>
      </g>

      <text x="172" y="92" text-anchor="middle" font-size="20" font-weight="700" fill="#188C6F">↔</text>

      <g transform="translate(256, 86)">
        <line x1="0" y1="-12" x2="0" y2="-36" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="-12" y1="4" x2="-34" y2="18" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="-8" y1="11" x2="-30" y2="25" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="10" y1="8" x2="32" y2="22" stroke="#0f172a" stroke-width="2.2"/>
        <text x="0" y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">C</text>
        <text x="0" y="-42" text-anchor="middle" font-size="13.5" font-weight="700" fill="#dc2626">O⁻</text>
        <text x="-40" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0284c7">O</text>
        <text x="40" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#dc2626">O⁻</text>
      </g>

      <text x="340" y="92" text-anchor="middle" font-size="20" font-weight="700" fill="#188C6F">↔</text>

      <g transform="translate(424, 86)">
        <line x1="0" y1="-12" x2="0" y2="-36" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="-10" y1="8" x2="-32" y2="22" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="12" y1="4" x2="34" y2="18" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="8" y1="11" x2="30" y2="25" stroke="#0f172a" stroke-width="2.2"/>
        <text x="0" y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">C</text>
        <text x="0" y="-42" text-anchor="middle" font-size="13.5" font-weight="700" fill="#dc2626">O⁻</text>
        <text x="-40" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#dc2626">O⁻</text>
        <text x="40" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0284c7">O</text>
      </g>

      <text x="515" y="92" text-anchor="middle" font-size="15" font-weight="700" fill="#0f5e4b">≡ ลูกผสม</text>

      <g transform="translate(625, 86)">
        <rect x="-74" y="-56" width="148" height="110" rx="10" fill="#ecfdf5" stroke="#188C6F" stroke-width="1.6"/>
        <line x1="0" y1="-12" x2="0" y2="-34" stroke="#0f5e4b" stroke-width="2.2"/>
        <line x1="5" y1="-12" x2="5" y2="-34" stroke="#188C6F" stroke-width="1.8" stroke-dasharray="3,2"/>
        <line x1="-10" y1="8" x2="-30" y2="20" stroke="#0f5e4b" stroke-width="2.2"/>
        <line x1="-7" y1="13" x2="-27" y2="25" stroke="#188C6F" stroke-width="1.8" stroke-dasharray="3,2"/>
        <line x1="10" y1="8" x2="30" y2="20" stroke="#0f5e4b" stroke-width="2.2"/>
        <line x1="7" y1="13" x2="27" y2="25" stroke="#188C6F" stroke-width="1.8" stroke-dasharray="3,2"/>
        <text x="0" y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">C</text>
        <text x="0" y="-39" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f5e4b">O^(−⅔)</text>
        <text x="-41" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="#0f5e4b">O^(−⅔)</text>
        <text x="41" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="#0f5e4b">O^(−⅔)</text>
      </g>
      <text x="625" y="153" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0f5e4b">ทุกพันธะยาวเท่ากัน (BO = 1.33)</text>
    </svg>
  `;
}

function buildCh3MetallicSvg() {
  const stage = document.getElementById('ch3MetallicSvg');
  if (!stage) return;

  let cations = '';
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 6; c++) {
      const cx = 64 + c * 52;
      const cy = 54 + r * 44;
      cations += `
        <circle cx="${cx}" cy="${cy}" r="15" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
        <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">M⁺</text>
      `;
    }
  }
  const ePts = [
    [90,40],[142,74],[194,38],[246,78],[298,42],[346,72],
    [88,118],[144,126],[196,112],[250,124],[302,116],[115,92],[220,96],[275,92]
  ];
  const electrons = ePts.map(([x, y]) => `
    <circle cx="${x}" cy="${y}" r="6.5" fill="#fbbf24" stroke="#b45309" stroke-width="1.2"/>
    <text x="${x}" y="${y + 3}" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">e⁻</text>
  `).join('');

  stage.innerHTML = `
    <svg viewBox="0 0 700 185" width="100%" height="auto" style="min-width:520px; font-family:'IBM Plex Sans Thai',sans-serif;">
      <rect x="4" y="4" width="692" height="177" rx="10" fill="#ffffff" stroke="#dce7e3"/>
      <rect x="24" y="24" width="350" height="142" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
      ${cations}
      ${electrons}
      <text x="199" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">แบบจำลองทะเลอิเล็กตรอน (Electron Sea Model)</text>

      <rect x="394" y="24" width="282" height="142" rx="10" fill="#f7fbf9" stroke="#dce7e3"/>
      <text x="410" y="48" font-size="12.5" font-weight="700" fill="#0f5e4b">ทำไมโลหะตีเป็นแผ่นได้ แต่ไอออนิกแตก?</text>
      <text x="410" y="72" font-size="11.2" fill="#1e293b">• <tspan font-weight="700" fill="#1d4ed8">โลหะ:</tspan> ทะเลอิเล็กตรอนคั่นไอออนบวกไว้</text>
      <text x="410" y="89" font-size="11.2" fill="#1e293b">  เมื่อชั้นไอออนเลื่อนจึงยังคงแรงดึงดูดไว้ได้</text>
      <text x="410" y="114" font-size="11.2" fill="#1e293b">• <tspan font-weight="700" fill="#b91c1c">ไอออนิก:</tspan> ไม่มีทะเล e⁻ เมื่อเลื่อนชั้นแล้ว</text>
      <text x="410" y="131" font-size="11.2" fill="#1e293b">  (+ เจอ +) และ (− เจอ −) ผลักกันจนแตกหัก</text>
      <text x="410" y="154" font-size="11" font-weight="700" fill="#0f5e4b">• เปรียบเทียบ: โลหะยืดหยุ่น vs ไอออนิกเปราะ</text>
    </svg>
  `;
}

// ==================== VSEPR SIMULATOR + LINKED FILTERABLE TABLE ====================
const CH3_VSEPR_LIST = [
  { key: '2_0', m: 2, n: 0, sn: 2, snGrp: '23', hyb: 'sp',    formula: 'AX₂',   eGeom: 'เส้นตรง (Linear)', mGeom: 'เส้นตรง (Linear)', angle: '180°', symmetric: true,  trap: false, examples: 'CO₂, BeCl₂, CS₂, HCN', angleNote: '2 กลุ่มพันธะผลักกันอยู่ตรงข้ามกันพอดีที่ 180°', preset: 'co2' },
  { key: '3_0', m: 3, n: 0, sn: 3, snGrp: '23', hyb: 'sp²',   formula: 'AX₃',   eGeom: 'สามเหลี่ยมแบนราบ', mGeom: 'สามเหลี่ยมแบนราบ (Trigonal Planar)', angle: '120°', symmetric: true,  trap: false, examples: 'BF₃, BCl₃, SO₃, CO₃²⁻', angleNote: '3 กลุ่มพันธะแผ่อยู่ในระนาบเดียวกันทำมุมเท่ากัน 120°', preset: 'bf3' },
  { key: '2_1', m: 2, n: 1, sn: 3, snGrp: '23', hyb: 'sp²',   formula: 'AX₂E',  eGeom: 'สามเหลี่ยมแบนราบ', mGeom: 'มุมงอ (Bent)', angle: '< 120° (~119°)', symmetric: false, trap: false, examples: 'SO₂, O₃, SnCl₂, NO₂⁻', angleNote: 'คู่โดดเดี่ยว 1 คู่ผลักแขนพันธะให้แคบลงกว่า 120° เล็กน้อย', preset: 'so2' },
  { key: '4_0', m: 4, n: 0, sn: 4, snGrp: '4',  hyb: 'sp³',   formula: 'AX₄',   eGeom: 'ทรงสี่หน้า', mGeom: 'ทรงสี่หน้า (Tetrahedral)', angle: '109.5°', symmetric: true,  trap: false, examples: 'CH₄, CCl₄, NH₄⁺, SO₄²⁻', angleNote: '4 กลุ่มพันธะจัดตัวใน 3 มิติสมมาตรทุกทิศทางทำมุม 109.5°', preset: 'ch4' },
  { key: '3_1', m: 3, n: 1, sn: 4, snGrp: '4',  hyb: 'sp³',   formula: 'AX₃E',  eGeom: 'ทรงสี่หน้า', mGeom: 'พีระมิดฐานสามเหลี่ยม (Trigonal Pyramidal)', angle: '~107°', symmetric: false, trap: false, examples: 'NH₃, PCl₃, NF₃, H₃O⁺', angleNote: 'คู่โดดเดี่ยว 1 คู่กดขาพันธะทั้ง 3 ลง ทำให้มุมแคบเหลือ ~107°', preset: 'nh3' },
  { key: '2_2', m: 2, n: 2, sn: 4, snGrp: '4',  hyb: 'sp³',   formula: 'AX₂E₂', eGeom: 'ทรงสี่หน้า', mGeom: 'มุมงอ (Bent)', angle: '~104.5°', symmetric: false, trap: false, examples: 'H₂O, H₂S, OF₂, SCl₂', angleNote: 'แรงผลัก LP–LP จากคู่โดดเดี่ยว 2 คู่บีบมุมพันธะลงเหลือ ~104.5°', preset: 'h2o' },
  { key: '5_0', m: 5, n: 0, sn: 5, snGrp: '5',  hyb: 'sp³d',  formula: 'AX₅',   eGeom: 'พีระมิดคู่ฐานสามเหลี่ยม', mGeom: 'พีระมิดคู่ฐานสามเหลี่ยม (Trigonal Bipyramidal)', angle: '90°, 120°', symmetric: true,  trap: false, examples: 'PCl₅, PF₅, AsF₅', angleNote: 'มีตำแหน่งแนวแกน 2 ตำแหน่ง (90°) และแนวระนาบ 3 ตำแหน่ง (120°)', preset: 'pcl5' },
  { key: '4_1', m: 4, n: 1, sn: 5, snGrp: '5',  hyb: 'sp³d',  formula: 'AX₄E',  eGeom: 'พีระมิดคู่ฐานสามเหลี่ยม', mGeom: 'กระดานหก (Seesaw)', angle: '< 90°, < 120°', symmetric: false, trap: false, examples: 'SF₄, SeF₄, TeCl₄', angleNote: 'คู่โดดเดี่ยวเลือกอยู่ตำแหน่งแนวระนาบเพื่อลดแรงผลักมุม 90°', preset: 'sf4' },
  { key: '3_2', m: 3, n: 2, sn: 5, snGrp: '5',  hyb: 'sp³d',  formula: 'AX₃E₂', eGeom: 'พีระมิดคู่ฐานสามเหลี่ยม', mGeom: 'รูปตัวที (T-shaped)', angle: '< 90° (~87.5°)', symmetric: false, trap: false, examples: 'ClF₃, BrF₃, ICl₃', angleNote: 'คู่โดดเดี่ยว 2 คู่อยู่ในแนวระนาบทั้งคู่ ทำให้แขนพันธะเรียงเป็นตัว T', preset: 'clf3' },
  { key: '2_3', m: 2, n: 3, sn: 5, snGrp: '5',  hyb: 'sp³d',  formula: 'AX₂E₃', eGeom: 'พีระมิดคู่ฐานสามเหลี่ยม', mGeom: 'เส้นตรง (Linear)', angle: '180°', symmetric: true,  trap: true,  examples: 'XeF₂, I₃⁻, ICl₂⁻', angleNote: 'คู่โดดเดี่ยว 3 คู่เรียงสมมาตรในแนวระนาบ 120° หักล้างกันเอง เหลือเส้นตรง 180°!', preset: 'xef2' },
  { key: '6_0', m: 6, n: 0, sn: 6, snGrp: '6',  hyb: 'sp³d²', formula: 'AX₆',   eGeom: 'ทรงแปดหน้า', mGeom: 'ทรงแปดหน้า (Octahedral)', angle: '90°', symmetric: true,  trap: false, examples: 'SF₆, SeF₆, PF₆⁻', angleNote: 'ทุกตำแหน่งสมมูลกันและตั้งฉากกัน 90° ทั้งหมด สมมาตรสมบูรณ์', preset: 'sf6' },
  { key: '5_1', m: 5, n: 1, sn: 6, snGrp: '6',  hyb: 'sp³d²', formula: 'AX₅E',  eGeom: 'ทรงแปดหน้า', mGeom: 'พีระมิดฐานสี่เหลี่ยม (Square Pyramidal)', angle: '< 90° (~84.8°)', symmetric: false, trap: false, examples: 'BrF₅, IF₅, XeOF₄', angleNote: 'คู่โดดเดี่ยว 1 คู่อยู่ฐานล่าง ดันแขนพันธะ 4 แขนในระนาบให้กระดกขึ้น (< 90°)', preset: 'brf5' },
  { key: '4_2', m: 4, n: 2, sn: 6, snGrp: '6',  hyb: 'sp³d²', formula: 'AX₄E₂', eGeom: 'ทรงแปดหน้า', mGeom: 'สี่เหลี่ยมแบนราบ (Square Planar)', angle: '90°', symmetric: true,  trap: true,  examples: 'XeF₄, ICl₄⁻', angleNote: 'คู่โดดเดี่ยว 2 คู่อยู่ตรงข้ามกันบน–ล่าง 180° หักล้างกันเอง เหลือ 4 พันธะสมมาตร!', preset: 'xef4' }
];

const CH3_VSEPR_DB = Object.fromEntries(CH3_VSEPR_LIST.map(item => [item.key, item]));

const CH3_PRESETS = [
  { id: 'co2',   label: 'CO₂ (AX₂)',       name: 'คาร์บอนไดออกไซด์ (CO₂)',     m: 2, n: 0, sameX: true,  polarBond: true,  hasHBond: false, cSym: 'C',  xSym: 'O',  x2Sym: 'O' },
  { id: 'bf3',   label: 'BF₃ (AX₃)',       name: 'โบรอนไตรฟลูออไรด์ (BF₃)',    m: 3, n: 0, sameX: true,  polarBond: true,  hasHBond: false, cSym: 'B',  xSym: 'F',  x2Sym: 'F' },
  { id: 'so2',   label: 'SO₂ (AX₂E)',      name: 'ซัลเฟอร์ไดออกไซด์ (SO₂)',     m: 2, n: 1, sameX: true,  polarBond: true,  hasHBond: false, cSym: 'S',  xSym: 'O',  x2Sym: 'O' },
  { id: 'ch4',   label: 'CH₄ (AX₄)',       name: 'มีเทน (CH₄)',                m: 4, n: 0, sameX: true,  polarBond: false, hasHBond: false, cSym: 'C',  xSym: 'H',  x2Sym: 'H' },
  { id: 'chcl3', label: 'CHCl₃ (ไม่สมมาตร)', name: 'คลอโรฟอร์ม (CHCl₃)',       m: 4, n: 0, sameX: false, polarBond: true,  hasHBond: false, cSym: 'C',  xSym: 'Cl', x2Sym: 'H' },
  { id: 'nh3',   label: 'NH₃ (AX₃E)',      name: 'แอมโมเนีย (NH₃)',            m: 3, n: 1, sameX: true,  polarBond: true,  hasHBond: true,  cSym: 'N',  xSym: 'H',  x2Sym: 'H' },
  { id: 'h2o',   label: 'H₂O (AX₂E₂)',     name: 'น้ำ (H₂O)',                  m: 2, n: 2, sameX: true,  polarBond: true,  hasHBond: true,  cSym: 'O',  xSym: 'H',  x2Sym: 'H' },
  { id: 'pcl5',  label: 'PCl₅ (AX₅)',      name: 'ฟอสฟอรัสเพนตะคลอไรด์ (PCl₅)', m: 5, n: 0, sameX: true,  polarBond: true,  hasHBond: false, cSym: 'P',  xSym: 'Cl', x2Sym: 'Cl' },
  { id: 'sf4',   label: 'SF₄ (AX₄E)',      name: 'ซัลเฟอร์เตตระฟลูออไรด์ (SF₄)', m: 4, n: 1, sameX: true,  polarBond: true,  hasHBond: false, cSym: 'S',  xSym: 'F',  x2Sym: 'F' },
  { id: 'clf3',  label: 'ClF₃ (AX₃E₂)',    name: 'คลอรีนไตรฟลูออไรด์ (ClF₃)',   m: 3, n: 2, sameX: true,  polarBond: true,  hasHBond: false, cSym: 'Cl', xSym: 'F',  x2Sym: 'F' },
  { id: 'xef2',  label: 'XeF₂ (AX₂E₃)',    name: 'ซีนอนไดฟลูออไรด์ (XeF₂)',     m: 2, n: 3, sameX: true,  polarBond: true,  hasHBond: false, cSym: 'Xe', xSym: 'F',  x2Sym: 'F' },
  { id: 'sf6',   label: 'SF₆ (AX₆)',       name: 'ซัลเฟอร์เฮกซะฟลูออไรด์ (SF₆)', m: 6, n: 0, sameX: true,  polarBond: true,  hasHBond: false, cSym: 'S',  xSym: 'F',  x2Sym: 'F' },
  { id: 'brf5',  label: 'BrF₅ (AX₅E)',     name: 'โบรมีนเพนตะฟลูออไรด์ (BrF₅)', m: 5, n: 1, sameX: true,  polarBond: true,  hasHBond: false, cSym: 'Br', xSym: 'F',  x2Sym: 'F' },
  { id: 'xef4',  label: 'XeF₄ (AX₄E₂)',    name: 'ซีนอนเตตระฟลูออไรด์ (XeF₄)',  m: 4, n: 2, sameX: true,  polarBond: true,  hasHBond: false, cSym: 'Xe', xSym: 'F',  x2Sym: 'F' }
];

const ch3VseprState = {
  presetId: 'h2o',
  name: 'น้ำ (H₂O)',
  m: 2,
  n: 2,
  sameX: true,
  polarBond: true,
  hasHBond: true,
  cSym: 'O',
  xSym: 'H',
  x2Sym: 'H',
  snFilter: 'all'
};

function ch3ValidNForM(m) {
  const valid = [];
  for (let n = 0; n <= 3; n++) {
    if (CH3_VSEPR_DB[`${m}_${n}`]) valid.push(n);
  }
  return valid;
}

function ch3ApplyPreset(id) {
  const p = CH3_PRESETS.find(item => item.id === id);
  if (!p) return;
  Object.assign(ch3VseprState, {
    presetId: p.id, name: p.name, m: p.m, n: p.n,
    sameX: p.sameX, polarBond: p.polarBond, hasHBond: p.hasHBond,
    cSym: p.cSym, xSym: p.xSym, x2Sym: p.x2Sym
  });
  ch3RenderVseprUI();
}

function ch3PickFromVseprTable(presetId) {
  ch3ApplyPreset(presetId);
  const sim = document.getElementById('ch3VseprSimPanel');
  if (sim) sim.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function ch3FilterVseprTable(snGrp) {
  ch3VseprState.snFilter = snGrp;
  document.querySelectorAll('#ch3SnFilterBar .ch3-sn-chip').forEach(chip => {
    chip.classList.toggle('active', chip.dataset.sn === snGrp);
  });
  ch3RenderVseprTable();
}

function ch3RenderVseprTable() {
  const tbody = document.getElementById('ch3VseprTbody');
  if (!tbody) return;
  const activeKey = `${ch3VseprState.m}_${ch3VseprState.n}`;
  const filtered = CH3_VSEPR_LIST.filter(item =>
    ch3VseprState.snFilter === 'all' || item.snGrp === ch3VseprState.snFilter
  );

  tbody.innerHTML = filtered.map(item => {
    const isAct = item.key === activeKey;
    const polPill = item.symmetric
      ? `<span class="pill green">ไม่มีขั้ว${item.trap ? ' (จุดหลอก!)' : ''}</span>`
      : `<span class="pill red">มีขั้ว</span>`;
    return `
      <tr class="ch3-vsepr-row ${isAct ? 'active-row' : ''}" onclick="ch3PickFromVseprTable('${item.preset}')">
        <td><strong>${item.sn}</strong> (${item.hyb})</td>
        <td><strong>${item.formula}</strong></td>
        <td>${item.mGeom}</td>
        <td>${item.angle}</td>
        <td>${polPill}</td>
        <td>${item.examples}</td>
      </tr>
    `;
  }).join('');
}

function ch3SetVseprMN(key, val) {
  ch3VseprState.presetId = null;
  ch3VseprState.name = 'โมเลกุลกำหนดเอง';
  ch3VseprState.cSym = 'A';
  ch3VseprState.xSym = 'X';
  ch3VseprState.x2Sym = 'Y';

  if (key === 'm') {
    ch3VseprState.m = val;
    const validN = ch3ValidNForM(val);
    if (!validN.includes(ch3VseprState.n)) ch3VseprState.n = validN[0];
  } else {
    ch3VseprState.n = val;
  }
  ch3RenderVseprUI();
}

function ch3SetVseprOpt(key, val) {
  ch3VseprState.presetId = null;
  ch3VseprState.name = 'โมเลกุลกำหนดเอง';
  if (ch3VseprState.cSym !== 'A') {
    ch3VseprState.cSym = 'A';
    ch3VseprState.xSym = 'X';
    ch3VseprState.x2Sym = 'Y';
  }
  ch3VseprState[key] = val;
  ch3RenderVseprUI();
}

function ch3DrawVseprSvg(info, isPolar) {
  const cx = 190, cy = 148;
  const { m, n, sameX, cSym, xSym, x2Sym } = ch3VseprState;
  const key = `${m}_${n}`;

  const LAYOUTS = {
    '2_0': { atoms: [[-105, 0, 'plain'], [105, 0, 'plain']], lps: [], angleText: '180°', ax: 0, ay: -28 },
    '3_0': { atoms: [[0, -96, 'plain'], [-86, 52, 'plain'], [86, 52, 'plain']], lps: [], angleText: '120°', ax: 52, ay: -24 },
    '2_1': { atoms: [[-82, 54, 'plain'], [82, 54, 'plain']], lps: [[0, -76]], angleText: '< 120°', ax: 0, ay: 60 },
    '4_0': { atoms: [[0, -96, 'plain'], [-86, 46, 'plain'], [78, 52, 'wedge'], [58, 12, 'dash']], lps: [], angleText: '109.5°', ax: -48, ay: -28 },
    '3_1': { atoms: [[-84, 48, 'plain'], [80, 52, 'wedge'], [56, 12, 'dash']], lps: [[0, -78]], angleText: '~107°', ax: -10, ay: 68 },
    '2_2': { atoms: [[-74, 62, 'plain'], [74, 62, 'plain']], lps: [[-56, -58], [56, -58]], angleText: '~104.5°', ax: 0, ay: 68 },
    '5_0': { atoms: [[0, -98, 'plain'], [0, 98, 'plain'], [-92, 0, 'plain'], [66, 26, 'wedge'], [58, -24, 'dash']], lps: [], angleText: '90° / 120°', ax: -54, ay: -50 },
    '4_1': { atoms: [[0, -96, 'plain'], [0, 96, 'plain'], [76, 30, 'wedge'], [66, -24, 'dash']], lps: [[-80, 0]], angleText: '< 90°, < 120°', ax: 52, ay: -56 },
    '3_2': { atoms: [[0, -96, 'plain'], [0, 96, 'plain'], [92, 0, 'plain']], lps: [[-66, -42], [-66, 42]], angleText: '< 90°', ax: 54, ay: -48 },
    '2_3': { atoms: [[0, -98, 'plain'], [0, 98, 'plain']], lps: [[-78, 0], [58, 28], [54, -26]], angleText: '180°', ax: 48, ay: -68 },
    '6_0': { atoms: [[0, -98, 'plain'], [0, 98, 'plain'], [-78, 24, 'wedge'], [78, 24, 'wedge'], [-64, -24, 'dash'], [64, -24, 'dash']], lps: [], angleText: '90°', ax: 48, ay: -62 },
    '5_1': { atoms: [[0, -98, 'plain'], [-78, 16, 'wedge'], [78, 16, 'wedge'], [-64, -26, 'dash'], [64, -26, 'dash']], lps: [[0, 82]], angleText: '< 90°', ax: 52, ay: -60 },
    '4_2': { atoms: [[-80, 26, 'wedge'], [80, 26, 'wedge'], [-64, -26, 'dash'], [64, -26, 'dash']], lps: [[0, -82], [0, 82]], angleText: '90°', ax: 64, ay: 4 }
  };

  const lay = LAYOUTS[key] || LAYOUTS['2_0'];

  let lpSvg = '';
  lay.lps.forEach(([dx, dy]) => {
    const ang = Math.atan2(dy, dx) * 180 / Math.PI;
    const dist = Math.hypot(dx, dy);
    lpSvg += `
      <g transform="translate(${cx},${cy}) rotate(${ang})">
        <path d="M 10,0 C 26,-24 ${dist + 8},-24 ${dist + 8},0 C ${dist + 8},24 26,24 10,0 Z"
              fill="rgba(251, 191, 36, 0.22)" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4,3"/>
        <circle cx="${dist - 12}" cy="-6" r="4" fill="#fde047"/>
        <circle cx="${dist - 12}" cy="6" r="4" fill="#fde047"/>
      </g>
    `;
  });

  let bondsSvg = '';
  lay.atoms.forEach(([dx, dy, style]) => {
    const x2 = cx + dx, y2 = cy + dy;
    if (style === 'dash') {
      bondsSvg += `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-width="3.6" stroke-dasharray="5,4"/>`;
    } else if (style === 'wedge') {
      const len = Math.hypot(dx, dy);
      const nx = -dy / len, ny = dx / len;
      const sx = cx + (dx * 0.16), sy = cy + (dy * 0.16);
      const ex = cx + (dx * 0.80), ey = cy + (dy * 0.80);
      bondsSvg += `<polygon points="${sx},${sy} ${ex + nx * 7},${ey + ny * 7} ${ex - nx * 7},${ey - ny * 7}" fill="#cbd5e1"/>`;
    } else {
      bondsSvg += `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#e2e8f0" stroke-width="4.5" stroke-linecap="round"/>`;
    }
  });

  let atomsSvg = '';
  lay.atoms.forEach(([dx, dy], idx) => {
    const isDiffAtom = (!sameX && idx === 0);
    const fillUrl = isDiffAtom ? 'url(#ch3AtomDiff)' : 'url(#ch3AtomX)';
    const lbl = isDiffAtom ? x2Sym : xSym;
    atomsSvg += `
      <circle cx="${cx + dx}" cy="${cy + dy}" r="20" fill="${fillUrl}" stroke="#ffffff" stroke-width="1.8"/>
      <text x="${cx + dx}" y="${cy + dy + 5}" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">${lbl}</text>
    `;
  });

  const dipoleText = isPolar ? 'มีขั้ว (μ ≠ 0)' : 'ไม่มีขั้ว (μ = 0)';
  const dipoleFill = isPolar ? '#ef4444' : '#10b981';

  return `
    <svg viewBox="0 0 380 290" width="100%" height="auto" style="display:block; font-family:'IBM Plex Sans Thai',sans-serif;">
      <defs>
        <radialGradient id="ch3AtomA" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#0f5e4b"/>
        </radialGradient>
        <radialGradient id="ch3AtomX" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#1d4ed8"/>
        </radialGradient>
        <radialGradient id="ch3AtomDiff" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#fb923c"/><stop offset="100%" stop-color="#c2410c"/>
        </radialGradient>
      </defs>

      <rect x="12" y="10" width="112" height="26" rx="13" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)"/>
      <text x="68" y="27" text-anchor="middle" font-size="12" font-weight="700" fill="#f8fafc">${info.formula} • ${info.hyb}</text>

      <rect x="256" y="10" width="112" height="26" rx="13" fill="${dipoleFill}"/>
      <text x="312" y="27" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">${dipoleText}</text>

      ${lpSvg}
      ${bondsSvg}
      ${atomsSvg}

      <circle cx="${cx}" cy="${cy}" r="24" fill="url(#ch3AtomA)" stroke="#ffffff" stroke-width="2.2"/>
      <text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="15.5" font-weight="700" fill="#ffffff">${cSym}</text>

      <rect x="${cx + lay.ax - 38}" y="${cy + lay.ay - 12}" width="76" height="22" rx="11" fill="rgba(15,23,42,0.85)" stroke="#38bdf8" stroke-width="1.2"/>
      <text x="${cx + lay.ax}" y="${cy + lay.ay + 3}" text-anchor="middle" font-size="11" font-weight="700" fill="#38bdf8">${lay.angleText}</text>

      <text x="190" y="276" text-anchor="middle" font-size="12.5" font-weight="700" fill="#e2e8f0">${info.mGeom}</text>
    </svg>
  `;
}

function ch3RenderVseprUI() {
  const { presetId, name, m, n, sameX, polarBond, hasHBond } = ch3VseprState;
  const info = CH3_VSEPR_DB[`${m}_${n}`];
  if (!info) return;

  const presetBar = document.getElementById('ch3VseprPresets');
  if (presetBar) {
    presetBar.innerHTML = CH3_PRESETS.map(p => `
      <button type="button" class="ch3-preset-btn ${p.id === presetId ? 'active' : ''}"
        onclick="ch3ApplyPreset('${p.id}')">${p.label}</button>
    `).join('');
  }

  const ctrlM = document.getElementById('ch3CtrlM');
  if (ctrlM) {
    ctrlM.innerHTML = [2, 3, 4, 5, 6].map(val => `
      <button type="button" class="ch3-seg-btn ${m === val ? 'active' : ''}"
        onclick="ch3SetVseprMN('m', ${val})">${val}</button>
    `).join('');
  }
  const ctrlN = document.getElementById('ch3CtrlN');
  const validN = ch3ValidNForM(m);
  if (ctrlN) {
    ctrlN.innerHTML = [0, 1, 2, 3].map(val => {
      const ok = validN.includes(val);
      return `<button type="button" class="ch3-seg-btn ${n === val ? 'active' : ''}" ${ok ? '' : 'disabled'}
        onclick="ch3SetVseprMN('n', ${val})">${val}</button>`;
    }).join('');
  }

  const syncToggle = (id, isFirst) => {
    const wrap = document.getElementById(id);
    if (!wrap) return;
    const btns = wrap.querySelectorAll('.ch3-seg-btn');
    if (btns[0]) btns[0].classList.toggle('active', isFirst);
    if (btns[1]) btns[1].classList.toggle('active', !isFirst);
  };
  syncToggle('ch3CtrlSym', sameX);
  syncToggle('ch3CtrlPolarBond', polarBond);
  syncToggle('ch3CtrlHBond', !hasHBond);

  let isPolar = false;
  let polarReason = '';
  if (!polarBond && sameX) {
    isPolar = false;
    polarReason = 'พันธะไม่มีขั้ว (ΔEN ต่ำมาก) และอะตอมล้อมรอบเหมือนกัน → <strong>โมเลกุลไม่มีขั้ว (μ = 0)</strong>';
  } else if (info.symmetric && sameX) {
    isPolar = false;
    polarReason = n > 0
      ? `รูปทรง <strong>${info.mGeom}</strong> มีคู่อิเล็กตรอนโดดเดี่ยวเรียงสมมาตรหักล้างกันพอดี และอะตอม X เหมือนกันทุกตัว → <strong>ไม่มีขั้ว (μ = 0)</strong>`
      : `รูปทรง <strong>${info.mGeom}</strong> สมมาตรสมบูรณ์และอะตอม X เหมือนกันทุกตัว → เวกเตอร์ไดโพลหักล้างกันหมด <strong>ไม่มีขั้ว (μ = 0)</strong>`;
  } else if (!sameX) {
    isPolar = true;
    polarReason = 'อะตอมล้อมรอบต่างชนิดกัน ขนาดเวกเตอร์ไดโพลไม่เท่ากันจึงหักล้างกันไม่หมด → <strong>โมเลกุลมีขั้ว (μ ≠ 0)</strong>';
  } else {
    isPolar = true;
    polarReason = `มีคู่อิเล็กตรอนโดดเดี่ยว ${n} คู่ทำให้รูปทรง <strong>${info.mGeom}</strong> ไม่สมมาตร เวกเตอร์ไดโพลไม่หักล้างกัน → <strong>โมเลกุลมีขั้ว (μ ≠ 0)</strong>`;
  }

  let imfMain = '';
  let imfDetail = '';
  if (hasHBond && isPolar) {
    imfMain = 'พันธะไฮโดรเจน (H-Bond) — แรงที่สุด!';
    imfDetail = 'มีแรงลอนดอน + แรงระหว่างขั้ว + <strong>พันธะไฮโดรเจน</strong> (จุดเดือดสูงผิดปกติและละลายน้ำได้ดีมาก)';
  } else if (isPolar) {
    imfMain = 'แรงดึงดูดระหว่างขั้ว (Dipole–Dipole)';
    imfDetail = 'มีแรงลอนดอน + <strong>แรงดึงดูดระหว่างขั้ว</strong> เป็นแรงหลัก (จุดเดือดสูงกว่าสารไม่มีขั้วที่ MW ใกล้เคียงกัน)';
  } else {
    imfMain = 'แรงแผ่กระจายลอนดอน (London Dispersion)';
    imfDetail = 'มีเฉพาะ <strong>แรงลอนดอน</strong> จุดเดือดขึ้นกับมวลโมเลกุล (MW) และพื้นที่ผิว ละลายดีในตัวทำละลายไม่มีขั้ว';
  }

  const svgWrap = document.getElementById('ch3VseprSvgWrap');
  if (svgWrap) svgWrap.innerHTML = ch3DrawVseprSvg(info, isPolar);

  const readout = document.getElementById('ch3VseprReadout');
  if (readout) {
    readout.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
        <div style="font-size:1.03rem; font-weight:700; color:#0f5e4b;">${name} — สูตรทั่วไป ${info.formula} (SN = ${info.sn})</div>
        <span class="${isPolar ? 'ch3-badge-polar' : 'ch3-badge-nonpolar'}">${isPolar ? '⚡ โมเลกุลมีขั้ว (Polar)' : '⚖️ โมเลกุลไม่มีขั้ว (Nonpolar)'}</span>
      </div>
      <div class="ch3-readout-grid">
        <div class="ch3-metric">
          <div class="ch3-metric-lbl">รูปร่างโมเลกุล (Molecular)</div>
          <div class="ch3-metric-val">${info.mGeom}</div>
        </div>
        <div class="ch3-metric">
          <div class="ch3-metric-lbl">การจัดเรียง e⁻ / ไฮบริไดเซชัน</div>
          <div class="ch3-metric-val">${info.eGeom} • <strong>${info.hyb}</strong></div>
        </div>
        <div class="ch3-metric">
          <div class="ch3-metric-lbl">มุมพันธะโดยประมาณ</div>
          <div class="ch3-metric-val">${info.angle}</div>
        </div>
        <div class="ch3-metric">
          <div class="ch3-metric-lbl">แรงยึดเหนี่ยวระหว่างโมเลกุลหลัก</div>
          <div class="ch3-metric-val" style="color:${hasHBond && isPolar ? '#be123c' : isPolar ? '#1d4ed8' : '#0f5e4b'};">${imfMain}</div>
        </div>
      </div>
      <div style="margin-top:10px; font-size:0.87rem; color:#334155;">
        <div><strong>• เหตุผลมุมพันธะ:</strong> ${info.angleNote}</div>
        <div><strong>• การวิเคราะห์สภาพขั้ว:</strong> ${polarReason}</div>
        <div><strong>• สมบัติจากแรงระหว่างโมเลกุล:</strong> ${imfDetail}</div>
        <div><strong>• ตัวอย่างที่พบบ่อยในข้อสอบ:</strong> <span class="code-num">${info.examples}</span></div>
      </div>
    `;
  }

  ch3RenderVseprTable();
}

// ==================== REGISTER CHAPTER 3 ====================
registerChapter({
  id: 'ch3',
  subNavHtml: CH3_SUBNAV_HTML,
  contentHtml: CH3_HTML,
  init() {
    injectChapter3Styles();
    buildCh3BornHaberSvg();
    buildCh3ResonanceSvg();
    buildCh3MetallicSvg();
    ch3RenderVseprUI();
  }
});