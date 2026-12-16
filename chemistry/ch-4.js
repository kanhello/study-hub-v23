// ==================== CHAPTER 4: MOLE AND CHEMICAL FORMULA (IPST STANDARD) ====================
const CH4_EXTRA_CSS = `
  /* Typography & Chemical Formula Polish */
  #view-ch4 p, #view-ch4 li {
    line-height: 1.72;
  }
  #view-ch4 sup, #view-ch4 sub {
    line-height: 0;
    font-size: 0.74em;
  }
  #view-ch4 h4 {
    margin: 22px 0 10px;
    padding-bottom: 6px;
    border-bottom: 1.5px solid #e2e8f0;
    color: #0f5e4b;
    font-size: 1.04rem;
  }
  #view-ch4 h4:first-child {
    margin-top: 6px;
  }

  /* Pure HTML/CSS Inline Fraction (No MathJax/KaTeX required) */
  .ch4-frac {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: middle;
    margin: 0 4px;
    line-height: 1.25;
    font-size: 0.92em;
  }
  .ch4-frac .ch4-num {
    padding: 0 5px 2px;
    border-bottom: 1.5px solid currentColor;
    text-align: center;
  }
  .ch4-frac .ch4-den {
    padding: 2px 5px 0;
    text-align: center;
  }
  .ch4-eq-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    margin: 6px 0;
  }

  /* Key Takeaway Banner */
  .ch4-takeaway {
    background: linear-gradient(135deg, #ecfdf5 0%, #f0f9ff 100%);
    border: 1.5px solid #a7f3d0;
    border-left: 5px solid #188C6F;
    border-radius: 10px;
    padding: 12px 16px;
    margin: 0 0 16px;
    font-size: 0.9rem;
    color: #0f172a;
    line-height: 1.8;
  }
  .ch4-takeaway-title {
    font-size: 0.82rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: #0f5e4b;
    margin-bottom: 4px;
  }

  /* Sub-Tabs System */
  .ch4-tab-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0 0 18px;
    padding: 6px;
    background: #f1f5f9;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
  }
  .ch4-tab-btn {
    flex: 1 1 200px;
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
  .ch4-tab-btn:hover {
    color: #0f5e4b;
    background: rgba(255, 255, 255, 0.75);
  }
  .ch4-tab-btn.active {
    background: #ffffff;
    color: #0f5e4b;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);
  }
  .ch4-tab-pane {
    display: none;
    animation: ch4FadeIn 0.2s ease;
  }
  .ch4-tab-pane.active {
    display: block;
  }
  @keyframes ch4FadeIn {
    from { opacity: 0; transform: translateY(4px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Equation & Collapsible Worked Examples */
  .ch4-eq-box {
    background: #f8fafc;
    border: 1.5px solid #cbd5e1;
    border-left: 4px solid #188C6F;
    border-radius: 8px;
    padding: 12px 16px;
    margin: 10px 0 14px;
    font-family: 'JetBrains Mono', 'IBM Plex Sans Thai', monospace;
    font-size: 0.9rem;
    color: #0f172a;
    line-height: 1.9;
    overflow-x: auto;
  }
  .ch4-work-box {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 12px;
    padding: 16px 18px;
    margin: 14px 0;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
  }
  .ch4-work-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 8px;
  }
  .ch4-work-title {
    font-size: 0.96rem;
    font-weight: 700;
    color: #0f5e4b;
  }
  .ch4-toggle-btn {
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
  .ch4-toggle-btn:hover {
    background: #188C6F;
    color: #ffffff;
  }
  .ch4-solution-body {
    display: none;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1.5px dashed #cbd5e1;
  }
  .ch4-solution-body.open {
    display: block;
    animation: ch4FadeIn 0.2s ease;
  }
  .ch4-step-list {
    margin: 6px 0 0;
    padding-left: 20px;
    font-size: 0.9rem;
    color: #1e293b;
  }
  .ch4-step-list li {
    margin-bottom: 10px;
  }

  /* Topic Cards Grid */
  .ch4-compare-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 14px;
    margin: 12px 0 16px;
  }
  .ch4-topic-card {
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-top: 4px solid #188C6F;
    border-radius: 10px;
    padding: 14px 16px;
  }
  .ch4-topic-card.blue   { border-top-color: #2563eb; }
  .ch4-topic-card.amber  { border-top-color: #d97706; }
  .ch4-topic-card.purple { border-top-color: #7c3aed; }
  .ch4-topic-card h5 {
    margin: 0 0 8px;
    font-size: 0.95rem;
    color: #0f172a;
  }
  .ch4-topic-card p, .ch4-topic-card li {
    font-size: 0.87rem;
    color: #334155;
  }
  .ch4-topic-card ul {
    margin: 0;
    padding-left: 18px;
  }

  /* Interactive Tool Presets & Inputs */
  .ch4-preset-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 14px;
  }
  .ch4-preset-btn {
    padding: 5px 11px;
    border-radius: 7px;
    border: 1.5px solid #cbd5e1;
    background: #ffffff;
    color: #1e293b;
    font-family: inherit;
    font-size: 0.81rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.14s ease;
  }
  .ch4-preset-btn:hover {
    border-color: #188C6F;
    color: #0f5e4b;
    background: #ecfdf5;
  }
  .ch4-preset-btn.active {
    background: #188C6F;
    border-color: #188C6F;
    color: #ffffff;
  }

  /* Isotope & Formula Dynamic Rows */
  .ch4-dyn-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 10px;
  }
  .ch4-dyn-table th {
    text-align: left;
    font-size: 0.8rem;
    color: #475569;
    padding: 6px 8px;
    border-bottom: 1.5px solid #cbd5e1;
    background: #f8fafc;
  }
  .ch4-dyn-table td {
    padding: 6px 8px;
    border-bottom: 1px solid #e2e8f0;
    vertical-align: middle;
  }
  .ch4-inp {
    width: 100%;
    box-sizing: border-box;
    padding: 7px 10px;
    border: 1.5px solid #cbd5e1;
    border-radius: 7px;
    font-family: 'JetBrains Mono', 'IBM Plex Sans Thai', monospace;
    font-size: 0.88rem;
    color: #0f172a;
    background: #ffffff;
    transition: border-color 0.14s ease;
  }
  .ch4-inp:focus {
    outline: none;
    border-color: #188C6F;
    box-shadow: 0 0 0 3px rgba(24, 140, 111, 0.12);
  }
  .ch4-del-btn {
    padding: 5px 9px;
    border-radius: 6px;
    border: 1px solid #fecaca;
    background: #fef2f2;
    color: #dc2626;
    font-weight: 700;
    font-size: 0.8rem;
    cursor: pointer;
  }
  .ch4-del-btn:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }

  /* Isotope Contribution Bar */
  .ch4-iso-bar-wrap {
    height: 16px;
    border-radius: 999px;
    overflow: hidden;
    display: flex;
    background: #e2e8f0;
    margin: 10px 0 6px;
  }
  .ch4-iso-bar-seg {
    height: 100%;
    transition: width 0.25s ease;
  }

  /* 4-Way Mole Converter Cards */
  .ch4-mole-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 12px;
    margin: 12px 0;
  }
  .ch4-mole-box {
    background: #ffffff;
    border: 1.5px solid #cbd5e1;
    border-top: 4px solid #188C6F;
    border-radius: 10px;
    padding: 12px 14px;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
  }
  .ch4-mole-box.active-source {
    border-color: #188C6F;
    box-shadow: 0 0 0 3px rgba(24, 140, 111, 0.14);
  }
  .ch4-mole-box.mass  { border-top-color: #2563eb; }
  .ch4-mole-box.part  { border-top-color: #d97706; }
  .ch4-mole-box.vol   { border-top-color: #7c3aed; }
  .ch4-mole-box label {
    display: block;
    font-size: 0.83rem;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 6px;
  }
  .ch4-mole-sub {
    font-size: 0.78rem;
    color: #64748b;
    margin-top: 5px;
    line-height: 1.45;
  }
  .ch4-quick-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-top: 6px;
  }
  .ch4-mini-chip {
    padding: 2px 7px;
    border-radius: 5px;
    border: 1px solid #cbd5e1;
    background: #f8fafc;
    font-size: 0.74rem;
    font-weight: 600;
    color: #334155;
    cursor: pointer;
  }
  .ch4-mini-chip:hover {
    background: #ecfdf5;
    border-color: #188C6F;
    color: #0f5e4b;
  }

  /* Result Banner */
  .ch4-result-panel {
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-radius: 12px;
    padding: 14px 16px;
    margin-top: 12px;
  }
`;

function injectChapter4Styles() {
  if (document.getElementById('ch4-extra-styles')) return;
  const style = document.createElement('style');
  style.id = 'ch4-extra-styles';
  style.textContent = CH4_EXTRA_CSS;
  document.head.appendChild(style);
}

const CH4_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch4">
  <a href="#sec-ch4-atomic-mass" onclick="closeSidebarMobile()">4.1 มวลอะตอม</a>
  <a href="#sec-ch4-mole" onclick="closeSidebarMobile()">4.2 โมล (Mole)</a>
  <a href="#sec-ch4-formula" onclick="closeSidebarMobile()">4.3 สูตรเคมี</a>
</nav>
`;

const CH4_HTML = `
<!-- ==================== CHAPTER 4: MOLE AND CHEMICAL FORMULA ==================== -->
<div id="view-ch4" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">เคมี ม.4 • บทที่ 4 (ตามมาตรฐาน สสวท.)</span>
    <h2>โมลและสูตรเคมี (Mole and Chemical Formula)</h2>
    <p>สรุปครบทั้ง 3 หัวข้อหลัก: <strong>มวลอะตอม</strong>, <strong>การคำนวณโมล 4 ทิศทาง</strong> และ <strong>การหาสูตรเอมพิริคัล–สูตรโมเลกุล</strong> พร้อมเครื่องมือคำนวณโต้ตอบและตัวอย่างแสดงวิธีทำทีละขั้น</p>
  </section>

  <!-- ==================== 4.1 ATOMIC MASS ==================== -->
  <section class="card" id="sec-ch4-atomic-mass">
    <div class="section-title">
      <div class="section-num">4.1</div>
      <h3>มวลอะตอม (Atomic Mass)</h3>
    </div>

    <div class="ch4-takeaway">
      <div class="ch4-takeaway-title">⚡ สรุป 10 วินาที — มวลอะตอม</div>
      <strong>มวลอะตอมสัมพัทธ์</strong> คือค่าเปรียบเทียบกับ
      <span class="ch4-frac"><span class="ch4-num">1</span><span class="ch4-den">12</span></span>
      ของมวล <sup>12</sup>C 1 อะตอม (<strong>1.66 × 10<sup>−24</sup> g</strong>) จึง <strong>ไม่มีหน่วย</strong> • ส่วน <strong>มวลอะตอมเฉลี่ย</strong> คิดจากค่าเฉลี่ยถ่วงน้ำหนักของทุกไอโซโทปในธรรมชาติ จึงมักเป็นเลขทศนิยม
    </div>

    <div class="ch4-tab-bar" role="tablist">
      <button type="button" class="ch4-tab-btn active" data-tab-group="amass" data-tab="relative" onclick="ch4SwitchTab('amass', 'relative')">① มวลอะตอมสัมพัทธ์ &amp; มวล 1 อะตอมจริง</button>
      <button type="button" class="ch4-tab-btn" data-tab-group="amass" data-tab="average" onclick="ch4SwitchTab('amass', 'average')">② มวลอะตอมเฉลี่ย &amp; เครื่องมือคำนวณไอโซโทป</button>
    </div>

    <!-- TAB 1: RELATIVE ATOMIC MASS -->
    <div class="ch4-tab-pane active" data-tab-group="amass" data-pane="relative">
      <h4>ความหมายและสูตรคำนวณมวลอะตอมสัมพัทธ์</h4>
      <p>เนื่องจากอะตอมมีขนาดเล็กมากไม่สามารถชั่งด้วยเครื่องชั่งทั่วไปได้ นักเคมีจึงกำหนดมาตรฐานเปรียบเทียบโดยใช้ <strong><span class="ch4-frac"><span class="ch4-num">1</span><span class="ch4-den">12</span></span> ของมวลคาร์บอน-12 (<sup>12</sup>C) 1 อะตอม</strong> ซึ่งมีค่าเท่ากับ <strong>1.66 × 10<sup>−24</sup> g</strong> (หรือ 1 u / 1 Da) เป็นเกณฑ์กลาง:</p>

      <div class="ch4-eq-box">
        <div class="ch4-eq-row">
          <span>• <strong>มวลอะตอมสัมพัทธ์</strong> =</span>
          <span class="ch4-frac">
            <span class="ch4-num">มวลของธาตุ 1 อะตอม (g)</span>
            <span class="ch4-den">1.66 × 10<sup>−24</sup> g</span>
          </span>
          <span class="pill green">ไม่มีหน่วย (เป็นค่าเปรียบเทียบ)</span>
        </div>
        <div class="ch4-eq-row">
          <span>• <strong>มวลของธาตุ 1 อะตอมจริง (g)</strong> = มวลอะตอมสัมพัทธ์ × 1.66 × 10<sup>−24</sup> g</span>
        </div>
      </div>

      <div class="callout warn">
        <strong>⚠️ จุดระวังในข้อสอบ:</strong> ห้ามสับสนระหว่าง <strong>"มวลของธาตุ 1 อะตอม"</strong> (มีหน่วยเป็นกรัม เช่น C 1 อะตอม หนัก 12 × 1.66 × 10<sup>−24</sup> g) กับ <strong>"มวลอะตอมสัมพัทธ์"</strong> (ไม่มีหน่วย เช่น มวลอะตอมของ C = 12)
      </div>

      <h4>มวลอะตอมของธาตุสำคัญที่ควรจำ</h4>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ธาตุ</th>
              <th>H</th><th>C</th><th>N</th><th>O</th><th>Na</th><th>Mg</th><th>Al</th><th>S</th><th>Cl</th><th>K</th><th>Ca</th><th>Fe</th><th>Cu</th><th>Ag</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>มวลอะตอม</strong></td>
              <td>1</td><td>12</td><td>14</td><td>16</td><td>23</td><td>24</td><td>27</td><td>32</td><td><strong>35.5</strong></td><td>39</td><td>40</td><td>56</td><td><strong>63.5</strong></td><td>108</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="ch4-work-box">
        <div class="ch4-work-header">
          <div class="ch4-work-title">🧮 ตัวอย่างคำนวณ 4.1: หามวลอะตอมสัมพัทธ์และมวลจริงของอะตอม</div>
          <button type="button" class="ch4-toggle-btn" onclick="ch4ToggleSolution(this, 'ch4SolRelMass')">👁️ แสดงวิธีทำทีละขั้น</button>
        </div>
        <p style="margin:0; font-size:0.9rem;">ธาตุ X จำนวน 5 อะตอม มีมวลรวม 3.32 × 10<sup>−22</sup> g จงหามวลอะตอมสัมพัทธ์ของธาตุ X</p>
        <div class="ch4-solution-body" id="ch4SolRelMass">
          <ol class="ch4-step-list">
            <li>หามวลของธาตุ X จำนวน 1 อะตอม:
              <span class="ch4-frac"><span class="ch4-num">3.32 × 10<sup>−22</sup> g</span><span class="ch4-den">5</span></span>
              = <strong>6.64 × 10<sup>−23</sup> g</strong>
            </li>
            <li>แทนค่าในสูตรมวลอะตอมสัมพัทธ์:
              <span class="ch4-frac"><span class="ch4-num">6.64 × 10<sup>−23</sup> g</span><span class="ch4-den">1.66 × 10<sup>−24</sup> g</span></span>
              = <span class="ch4-frac"><span class="ch4-num">66.4</span><span class="ch4-den">1.66</span></span>
              = <strong>40</strong> (ไม่มีหน่วย — ตรงกับธาตุแคลเซียม Ca)
            </li>
          </ol>
        </div>
      </div>
    </div>

    <!-- TAB 2: AVERAGE ATOMIC MASS & INTERACTIVE TOOL -->
    <div class="ch4-tab-pane" data-tab-group="amass" data-pane="average">
      <h4>มวลอะตอมเฉลี่ย (Average Atomic Mass)</h4>
      <p>ธาตุส่วนใหญ่ในธรรมชาติไม่ได้มีเพียงไอโซโทปเดียว ค่ามวลอะตอมที่ปรากฏในตารางธาตุจึงเป็น <strong>ค่าเฉลี่ยถ่วงน้ำหนักตามปริมาณร้อยละในธรรมชาติ</strong> ของทุกไอโซโทป:</p>

      <div class="ch4-eq-box">
        <div class="ch4-eq-row">
          <span><strong>มวลอะตอมเฉลี่ย</strong> =</span>
          <span class="ch4-frac">
            <span class="ch4-num">∑ (% ปริมาณในธรรมชาติ<sub>i</sub> × มวลอะตอมของไอโซโทป<sub>i</sub>)</span>
            <span class="ch4-den">100</span>
          </span>
        </div>
      </div>

      <!-- INTERACTIVE TOOL 1: AVERAGE ATOMIC MASS CALCULATOR -->
      <div class="sim-panel">
        <div class="tool-title">⚖️ เครื่องมือคำนวณมวลอะตอมเฉลี่ยจากไอโซโทป (รองรับ 2–4 ไอโซโทป)</div>
        <p style="font-size:0.86rem; color:#475569; margin:0 0 10px;">เลือกตัวอย่างธาตุในธรรมชาติ หรือกรอกมวลอะตอมและร้อยละในธรรมชาติของแต่ละไอโซโทปด้วยตนเอง:</p>

        <div class="ch4-preset-bar" id="ch4IsoPresets"></div>

        <div class="table-wrap" style="margin-bottom:8px;">
          <table class="ch4-dyn-table">
            <thead>
              <tr>
                <th style="width:90px;">ไอโซโทป</th>
                <th>มวลอะตอมของไอโซโทป (u)</th>
                <th>ปริมาณในธรรมชาติ (%)</th>
                <th style="width:64px; text-align:center;">ลบ</th>
              </tr>
            </thead>
            <tbody id="ch4IsoTbody"></tbody>
          </table>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; justify-content:space-between;">
          <button type="button" class="btn-sm outline" id="ch4AddIsoBtn" onclick="ch4AddIsoRow()">+ เพิ่มไอโซโทป (สูงสุด 4)</button>
          <span id="ch4IsoPctStatus" style="font-size:0.83rem; font-weight:700;"></span>
        </div>

        <div class="ch4-result-panel" id="ch4IsoResult"></div>
      </div>

      <div class="ch4-work-box">
        <div class="ch4-work-header">
          <div class="ch4-work-title">🧮 ตัวอย่างคำนวณ 4.2 (โจทย์ย้อนกลับ): หาร้อยละของแต่ละไอโซโทป</div>
          <button type="button" class="ch4-toggle-btn" onclick="ch4ToggleSolution(this, 'ch4SolAvgBack')">👁️ แสดงวิธีทำทีละขั้น</button>
        </div>
        <p style="margin:0; font-size:0.9rem;">ธาตุโบรอน (B) มีมวลอะตอมเฉลี่ยเท่ากับ 10.81 ประกอบด้วยไอโซโทป <sup>10</sup>B (มวล 10.01) และ <sup>11</sup>B (มวล 11.01) จงหาร้อยละในธรรมชาติของ <sup>10</sup>B และ <sup>11</sup>B</p>
        <div class="ch4-solution-body" id="ch4SolAvgBack">
          <ol class="ch4-step-list">
            <li>กำหนดให้ <sup>10</sup>B มีปริมาณในธรรมชาติ = <em>x</em>% ดังนั้น <sup>11</sup>B จะมีปริมาณ = (100 − <em>x</em>)%</li>
            <li>ตั้งสมการ: 10.81 =
              <span class="ch4-frac"><span class="ch4-num">10.01(<em>x</em>) + 11.01(100 − <em>x</em>)</span><span class="ch4-den">100</span></span>
            </li>
            <li>คูณ 100 ทั้งสองฝั่ง: 1,081 = 10.01<em>x</em> + 1,101 − 11.01<em>x</em> ⇒ 1.00<em>x</em> = 20 ⇒ <strong><em>x</em> = 20%</strong></li>
            <li>สรุปคำตอบ: มี <sup>10</sup>B = <strong>20%</strong> และ <sup>11</sup>B = 100 − 20 = <strong>80%</strong></li>
          </ol>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== 4.2 MOLE ==================== -->
  <section class="card" id="sec-ch4-mole">
    <div class="section-title">
      <div class="section-num">4.2</div>
      <h3>โมล (Mole) และความสัมพันธ์ระหว่างปริมาณสาร</h3>
    </div>

    <div class="ch4-takeaway">
      <div class="ch4-takeaway-title">⚡ สรุป 10 วินาที — โมล (Mole)</div>
      <strong>1 โมล</strong> คือปริมาณสารที่มีจำนวนอนุภาคเท่ากับเลขอาโวกาโดร <strong>6.02 × 10<sup>23</sup> อนุภาค</strong> • สูตรหัวใจของบท:
      <strong><em>n</em> =
        <span class="ch4-frac"><span class="ch4-num"><em>g</em></span><span class="ch4-den">MW</span></span> =
        <span class="ch4-frac"><span class="ch4-num"><em>N</em></span><span class="ch4-den">6.02 × 10<sup>23</sup></span></span> =
        <span class="ch4-frac"><span class="ch4-num"><em>V</em><sub>STP</sub></span><span class="ch4-den">22.4 dm<sup>3</sup></span></span>
      </strong>
      (ใช้ 22.4 dm<sup>3</sup> ได้เฉพาะ <strong>แก๊สที่ STP</strong> เท่านั้น!)
    </div>

    <div class="ch4-tab-bar" role="tablist">
      <button type="button" class="ch4-tab-btn active" data-tab-group="mole" data-tab="concept" onclick="ch4SwitchTab('mole', 'concept')">① แผนภาพสะพานโมล &amp; จุดหลอกข้อสอบ</button>
      <button type="button" class="ch4-tab-btn" data-tab-group="mole" data-tab="converter" onclick="ch4SwitchTab('mole', 'converter')">② เครื่องมือแปลงหน่วยโมล 4 ทิศทาง &amp; โจทย์</button>
    </div>

    <!-- TAB 1: MOLE BRIDGE & CONCEPTS -->
    <div class="ch4-tab-pane active" data-tab-group="mole" data-pane="concept">
      <h4>แผนภาพสะพานเชื่อมความสัมพันธ์ของโมล 4 ทิศทาง</h4>
      <p>ทุกปริมาณทางเคมีสามารถเปลี่ยนไปมาหากันได้โดยผ่าน <strong>"โมล (<em>n</em>)"</strong> เป็นจุดศูนย์กลางเสมอ:</p>

      <div class="svg-stage" id="ch4MoleBridgeSvg"></div>

      <div class="ch4-compare-grid">
        <div class="ch4-topic-card">
          <h5>🔢 เลขอาโวกาโดร (N<sub>A</sub>)</h5>
          <p>สารใดๆ 1 mol มีจำนวนอนุภาคพื้นฐานเท่ากับ <strong>6.02 × 10<sup>23</sup> อนุภาค</strong> (อาจเป็นอะตอม โมเลกุล หรือไอออน ขึ้นกับชนิดสาร)</p>
        </div>
        <div class="ch4-topic-card blue">
          <h5>⚖️ มวลต่อโมล (Molar Mass, M)</h5>
          <p>มวลของสาร 1 mol มีหน่วย <strong>g/mol</strong> ตัวเลขเท่ากับมวลอะตอมหรือมวลโมเลกุล เช่น H<sub>2</sub>O มีมวลโมเลกุล 18 และมี M = 18 g/mol</p>
        </div>
        <div class="ch4-topic-card purple">
          <h5>🎈 ปริมาตรแก๊สที่ STP</h5>
          <p>ที่ภาวะมาตรฐาน <strong>STP (0°C, 1 atm)</strong> แก๊สทุกชนิด 1 mol มีปริมาตรเท่ากันคือ <strong>22.4 dm<sup>3</sup></strong> (หรือ 22,400 cm<sup>3</sup>)</p>
        </div>
      </div>

      <div class="callout warn">
        <strong>⚠️ จุดหลอก 2 ข้อที่ออกสอบบ่อยที่สุดเรื่องโมล:</strong><br>
        1. <strong>ห้ามใช้ 22.4 dm<sup>3</sup> กับของแข็งหรือของเหลว!</strong> เช่น น้ำ H<sub>2</sub>O(<em>l</em>) 1 mol หนัก 18 g มีปริมาตรเพียง ≈ 18 cm<sup>3</sup> ไม่ใช่ 22.4 dm<sup>3</sup><br>
        2. <strong>แยก "จำนวนโมเลกุล" กับ "จำนวนอะตอมรวม" ให้ออก:</strong> เช่น NH<sub>3</sub> 1 mol มี 6.02 × 10<sup>23</sup> โมเลกุล แต่ 1 โมเลกุลมี 4 อะตอม (1 N + 3 H) จึงมีอะตอมรวม 4 × 6.02 × 10<sup>23</sup> อะตอม
      </div>
    </div>

    <!-- TAB 2: 4-WAY MOLE CONVERTER & WORKED EXAMPLE -->
    <div class="ch4-tab-pane" data-tab-group="mole" data-pane="converter">
      <div class="sim-panel">
        <div class="tool-title">🔄 เครื่องมือแปลงหน่วยโมล 4 ทิศทาง (กรัม ↔ โมล ↔ อนุภาค/อะตอม ↔ ปริมาตร STP)</div>
        <p style="font-size:0.86rem; color:#475569; margin:0 0 10px;">เลือกสารตัวอย่าง หรือกำหนดมวลต่อโมล (MW) เอง แล้วพิมพ์ตัวเลขใน <strong>ช่องใดก็ได้ 1 ช่อง</strong> อีก 3 ช่องจะคำนวณพร้อมแสดงวิธีทำให้ทันที:</p>

        <div class="ch4-preset-bar" id="ch4MolePresets"></div>

        <div class="grid-2" style="margin-bottom:10px;">
          <div class="mini-card" style="padding:10px 12px;">
            <label for="ch4MoleMw" style="font-size:0.82rem; font-weight:700; color:#0f5e4b; display:block; margin-bottom:4px;">มวลต่อโมลของสาร (MW, g/mol)</label>
            <input type="number" step="any" min="0.1" id="ch4MoleMw" class="ch4-inp" value="18" oninput="ch4RecomputeFromLast()" />
          </div>
          <div class="mini-card" style="padding:10px 12px;">
            <label for="ch4MoleAtomsPerUnit" style="font-size:0.82rem; font-weight:700; color:#0f5e4b; display:block; margin-bottom:4px;">จำนวนอะตอมใน 1 โมเลกุล / 1 หน่วยสูตร</label>
            <input type="number" step="1" min="1" id="ch4MoleAtomsPerUnit" class="ch4-inp" value="3" oninput="ch4RecomputeFromLast()" />
          </div>
        </div>

        <div class="ch4-mole-grid">
          <div class="ch4-mole-box active-source" id="ch4BoxMol">
            <label for="ch4InpMol">① จำนวนโมล (<em>n</em>, mol)</label>
            <input type="number" step="any" min="0" id="ch4InpMol" class="ch4-inp" value="1" oninput="ch4ConvertMole('mol')" />
            <div class="ch4-quick-chips">
              <button type="button" class="ch4-mini-chip" onclick="ch4SetMolQuick(0.25)">0.25 mol</button>
              <button type="button" class="ch4-mini-chip" onclick="ch4SetMolQuick(0.5)">0.5 mol</button>
              <button type="button" class="ch4-mini-chip" onclick="ch4SetMolQuick(1)">1 mol</button>
              <button type="button" class="ch4-mini-chip" onclick="ch4SetMolQuick(2.5)">2.5 mol</button>
            </div>
          </div>

          <div class="ch4-mole-box mass" id="ch4BoxMass">
            <label for="ch4InpMass">② มวลของสาร (<em>g</em>, กรัม)</label>
            <input type="number" step="any" min="0" id="ch4InpMass" class="ch4-inp" value="18" oninput="ch4ConvertMole('mass')" />
            <div class="ch4-mole-sub">สูตร: <em>g</em> = <em>n</em> × MW</div>
          </div>

          <div class="ch4-mole-box part" id="ch4BoxPart">
            <label for="ch4InpPart">③ จำนวนอนุภาค/โมเลกุล (<em>N</em>)</label>
            <input type="text" id="ch4InpPart" class="ch4-inp" value="6.02e23" oninput="ch4ConvertMole('part')" />
            <div class="ch4-quick-chips">
              <button type="button" class="ch4-mini-chip" onclick="ch4SetPartQuick('3.01e23')">3.01×10²³</button>
              <button type="button" class="ch4-mini-chip" onclick="ch4SetPartQuick('6.02e23')">6.02×10²³</button>
              <button type="button" class="ch4-mini-chip" onclick="ch4SetPartQuick('1.204e24')">1.204×10²⁴</button>
            </div>
          </div>

          <div class="ch4-mole-box vol" id="ch4BoxVol">
            <label for="ch4InpVol">④ ปริมาตรแก๊สที่ STP (dm<sup>3</sup>)</label>
            <input type="number" step="any" min="0" id="ch4InpVol" class="ch4-inp" value="22.4" oninput="ch4ConvertMole('vol')" />
            <div class="ch4-mole-sub">*ใช้เฉพาะสถานะ <strong>แก๊ส</strong> ที่ 0°C, 1 atm (<em>V</em> = <em>n</em> × 22.4)</div>
          </div>
        </div>

        <div class="ch4-result-panel" id="ch4MoleReadout"></div>
      </div>

      <div class="ch4-work-box">
        <div class="ch4-work-header">
          <div class="ch4-work-title">🧮 ตัวอย่างคำนวณ 4.3: แปลงปริมาตรแก๊ส STP → มวล จำนวนโมเลกุล และจำนวนอะตอม</div>
          <button type="button" class="ch4-toggle-btn" onclick="ch4ToggleSolution(this, 'ch4SolMoleMix')">👁️ แสดงวิธีทำทีละขั้น</button>
        </div>
        <p style="margin:0; font-size:0.9rem;">แก๊สแอมโมเนีย (NH<sub>3</sub>) ปริมาตร 5.6 dm<sup>3</sup> ที่ STP มีกี่โมล หนักกี่กรัม มีกี่โมเลกุล และมีอะตอมไฮโดรเจนทั้งหมดกี่อะตอม? (N = 14, H = 1)</p>
        <div class="ch4-solution-body" id="ch4SolMoleMix">
          <ol class="ch4-step-list">
            <li><strong>หาจำนวนโมล (<em>n</em>):</strong> <em>n</em> =
              <span class="ch4-frac"><span class="ch4-num"><em>V</em><sub>STP</sub></span><span class="ch4-den">22.4</span></span> =
              <span class="ch4-frac"><span class="ch4-num">5.6</span><span class="ch4-den">22.4</span></span> =
              <strong>0.25 mol</strong>
            </li>
            <li><strong>หามวล (<em>g</em>):</strong> MW(NH<sub>3</sub>) = 14 + 3(1) = 17 g/mol ⇒ <em>g</em> = 0.25 × 17 = <strong>4.25 g</strong></li>
            <li><strong>หาจำนวนโมเลกุล:</strong> <em>N</em> = 0.25 × (6.02 × 10<sup>23</sup>) = <strong>1.505 × 10<sup>23</sup> โมเลกุล</strong></li>
            <li><strong>หาจำนวนอะตอม H:</strong> ใน NH<sub>3</sub> 1 โมเลกุล มี H อยู่ 3 อะตอม ⇒ 3 × (1.505 × 10<sup>23</sup>) = <strong>4.515 × 10<sup>23</sup> อะตอม</strong></li>
          </ol>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== 4.3 CHEMICAL FORMULA ==================== -->
  <section class="card" id="sec-ch4-formula">
    <div class="section-title">
      <div class="section-num">4.3</div>
      <h3>สูตรเคมี (ร้อยละโดยมวล, สูตรเอมพิริคัล และสูตรโมเลกุล)</h3>
    </div>

    <div class="ch4-takeaway">
      <div class="ch4-takeaway-title">⚡ สรุป 10 วินาที — สูตรเคมี</div>
      <strong>ร้อยละโดยมวล</strong> =
      <span class="ch4-frac"><span class="ch4-num">มวลธาตุใน 1 mol สาร</span><span class="ch4-den">MW</span></span> × 100
      • <strong>สูตรเอมพิริคัล</strong> คืออัตราส่วนจำนวนอะตอมอย่างต่ำ
      • <strong>สูตรโมเลกุล</strong> = (สูตรเอมพิริคัล)<sub><em>n</em></sub> โดยหาตัวคูณ
      <em>n</em> = <span class="ch4-frac"><span class="ch4-num">MW<sub>โมเลกุล</sub></span><span class="ch4-den">MW<sub>เอมพิริคัล</sub></span></span>
    </div>

    <div class="ch4-tab-bar" role="tablist">
      <button type="button" class="ch4-tab-btn active" data-tab-group="formula" data-tab="rules" onclick="ch4SwitchTab('formula', 'rules')">① ร้อยละโดยมวล &amp; หลักการหาสูตรเคมี</button>
      <button type="button" class="ch4-tab-btn" data-tab-group="formula" data-tab="finder" onclick="ch4SwitchTab('formula', 'finder')">② เครื่องมือหาสูตรเอมพิริคัล–โมเลกุล &amp; โจทย์</button>
    </div>

    <!-- TAB 1: MASS PERCENT & EMPIRICAL/MOLECULAR RULES -->
    <div class="ch4-tab-pane active" data-tab-group="formula" data-pane="rules">
      <h4>1. ร้อยละโดยมวลของธาตุในสารประกอบ (Percent Composition)</h4>
      <div class="ch4-eq-box">
        <div class="ch4-eq-row">
          <span><strong>ร้อยละโดยมวลของธาตุ X</strong> =</span>
          <span class="ch4-frac">
            <span class="ch4-num">จำนวนอะตอม X ในสูตร × มวลอะตอมของ X</span>
            <span class="ch4-den">มวลต่อโมลของสารประกอบ (MW)</span>
          </span>
          <span>× 100</span>
        </div>
      </div>
      <p style="font-size:0.89rem; color:#334155;"><strong>ตัวอย่าง:</strong> ใน CaCO<sub>3</sub> (MW = 40 + 12 + 3(16) = 100 g/mol) มีร้อยละโดยมวลของ Ca = (40 ÷ 100) × 100 = <strong>40%</strong>, C = <strong>12%</strong>, O = <strong>48%</strong></p>

      <h4>2. ประเภทของสูตรเคมีที่ต้องรู้จัก</h4>
      <div class="ch4-compare-grid">
        <div class="ch4-topic-card">
          <h5>สูตรเอมพิริคัล (Empirical Formula)</h5>
          <p>หรือ <strong>สูตรอย่างง่าย</strong> แสดงอัตราส่วนจำนวนอะตอมของธาตุองค์ประกอบเป็น <strong>จำนวนเต็มอย่างต่ำ</strong> เช่น CH<sub>2</sub>O, CH<sub>2</sub>, NaCl</p>
        </div>
        <div class="ch4-topic-card blue">
          <h5>สูตรโมเลกุล (Molecular Formula)</h5>
          <p>แสดงจำนวนอะตอม <strong>จริง</strong> ของแต่ละธาตุใน 1 โมเลกุล เช่น กลูโคสมีสูตรโมเลกุล <strong>C<sub>6</sub>H<sub>12</sub>O<sub>6</sub></strong> (เป็น 6 เท่าของสูตรเอมพิริคัล CH<sub>2</sub>O)</p>
        </div>
        <div class="ch4-topic-card amber">
          <h5>สูตรโครงสร้าง (Structural Formula)</h5>
          <p>แสดงการจัดเรียงตัวและการยึดเหนี่ยวด้วยพันธะเคมีระหว่างอะตอมภายในโมเลกุล ทำให้แยกไอโซเมอร์ที่สูตรโมเลกุลเหมือนกันได้</p>
        </div>
      </div>

      <h4>3. ขั้นตอนการคำนวณหาสูตรเอมพิริคัลและสูตรโมเลกุล</h4>
      <div class="grid-2">
        <div class="mini-card">
          <h5>4 ขั้นหาสูตรเอมพิริคัล</h5>
          <ul>
            <li><strong>ขั้นที่ 1:</strong> เขียนมวล (g) หรือร้อยละโดยมวลของแต่ละธาตุ</li>
            <li><strong>ขั้นที่ 2:</strong> หารด้วย <strong>มวลอะตอม</strong> ของแต่ละธาตุ → ได้อัตราส่วนโดยโมล</li>
            <li><strong>ขั้นที่ 3:</strong> นำ <strong>ค่าโมลที่น้อยที่สุด</strong> หารทุกตัว</li>
            <li><strong>ขั้นที่ 4:</strong> ทำเป็นจำนวนเต็มอย่างต่ำ (ลงท้าย .5 → × 2, .33/.67 → × 3, .25/.75 → × 4)</li>
          </ul>
        </div>
        <div class="mini-card">
          <h5>หาสูตรโมเลกุลจากสูตรเอมพิริคัล</h5>
          <ul>
            <li><strong>สูตรโมเลกุล</strong> = (สูตรเอมพิริคัล)<sub><em>n</em></sub></li>
            <li>หาตัวคูณจำนวนเต็ม <em>n</em> = <span class="ch4-frac"><span class="ch4-num">มวลโมเลกุลจริง (MW)</span><span class="ch4-den">มวลสูตรเอมพิริคัล</span></span></li>
            <li><strong>ทริคข้อสอบ:</strong> หากโจทย์บอกความหนาแน่นแก๊สที่ STP (<em>d</em>) มาแทนมวลโมเลกุล ให้หาจาก MW = <em>d</em><sub>STP</sub> × 22.4</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- TAB 2: FORMULA FINDER TOOL & WORKED EXAMPLE -->
    <div class="ch4-tab-pane" data-tab-group="formula" data-pane="finder">
      <div class="sim-panel">
        <div class="tool-title">🧪 เครื่องมือหาสูตรเอมพิริคัล &amp; สูตรโมเลกุลทีละขั้น (รองรับ 2–4 ธาตุ)</div>
        <p style="font-size:0.86rem; color:#475569; margin:0 0 10px;">เลือกสารตัวอย่าง หรือกรอกมวล (g) / ร้อยละโดยมวลของธาตุแต่ละชนิด (และมวลโมเลกุลถ้ามี) เพื่อดูตารางคำนวณทั้ง 4 ขั้น:</p>

        <div class="ch4-preset-bar" id="ch4FormulaPresets"></div>

        <div class="table-wrap" style="margin-bottom:8px;">
          <table class="ch4-dyn-table">
            <thead>
              <tr>
                <th style="width:130px;">ธาตุองค์ประกอบ</th>
                <th style="width:130px;">มวลอะตอม (A<sub>r</sub>)</th>
                <th>มวล (g) หรือ ร้อยละ (%)</th>
                <th style="width:64px; text-align:center;">ลบ</th>
              </tr>
            </thead>
            <tbody id="ch4FormulaTbody"></tbody>
          </table>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; justify-content:space-between; margin-bottom:10px;">
          <button type="button" class="btn-sm outline" id="ch4AddElemBtn" onclick="ch4AddElemRow()">+ เพิ่มธาตุ (สูงสุด 4)</button>
          <div style="display:flex; align-items:center; gap:8px;">
            <label for="ch4FormulaMw" style="font-size:0.83rem; font-weight:700; color:#0f5e4b; white-space:nowrap;">มวลโมเลกุลจริง MW (เว้นว่างได้):</label>
            <input type="number" step="any" min="0" id="ch4FormulaMw" class="ch4-inp" style="width:120px;" value="180" placeholder="เช่น 180" oninput="ch4CalcFormula()" />
          </div>
        </div>

        <div class="ch4-result-panel" id="ch4FormulaResult"></div>
      </div>

      <div class="ch4-work-box">
        <div class="ch4-work-header">
          <div class="ch4-work-title">🧮 ตัวอย่างคำนวณ 4.4: หาสูตรเอมพิริคัล (กรณีติดทศนิยม .5) และสูตรโมเลกุล</div>
          <button type="button" class="ch4-toggle-btn" onclick="ch4ToggleSolution(this, 'ch4SolFormula')">👁️ แสดงวิธีทำทีละขั้น</button>
        </div>
        <p style="margin:0; font-size:0.9rem;">สารประกอบไฮโดรคาร์บอนชนิดหนึ่งประกอบด้วย C 82.76% และ H 17.24% โดยมวล และแก๊สนี้ 1 dm<sup>3</sup> ที่ STP มีมวล 2.59 g จงหาสูตรเอมพิริคัลและสูตรโมเลกุล (C = 12, H = 1)</p>
        <div class="ch4-solution-body" id="ch4SolFormula">
          <ol class="ch4-step-list">
            <li><strong>หาอัตราส่วนโดยโมล (C : H):</strong>
              <span class="ch4-frac"><span class="ch4-num">82.76</span><span class="ch4-den">12</span></span> :
              <span class="ch4-frac"><span class="ch4-num">17.24</span><span class="ch4-den">1</span></span>
              = 6.897 : 17.24
            </li>
            <li><strong>หารด้วยค่าที่น้อยที่สุด (6.897):</strong>
              <span class="ch4-frac"><span class="ch4-num">6.897</span><span class="ch4-den">6.897</span></span> :
              <span class="ch4-frac"><span class="ch4-num">17.24</span><span class="ch4-den">6.897</span></span>
              = 1 : 2.50
            </li>
            <li><strong>ทำเป็นจำนวนเต็มอย่างต่ำ:</strong> เนื่องจากลงท้ายด้วย .50 ให้คูณ 2 ทั้งคู่ ⇒ 2 : 5 ดังนั้น <strong>สูตรเอมพิริคัล คือ C<sub>2</sub>H<sub>5</sub></strong> (มวลสูตร = 2(12) + 5(1) = 29)</li>
            <li><strong>หามวลโมเลกุลและสูตรโมเลกุล:</strong> แก๊ส 22.4 dm<sup>3</sup> ที่ STP หนัก 2.59 × 22.4 = 58.0 g/mol<br>
            หาตัวคูณ <em>n</em> = <span class="ch4-frac"><span class="ch4-num">58.0</span><span class="ch4-den">29</span></span> = 2 ⇒ (C<sub>2</sub>H<sub>5</sub>)<sub>2</sub> = <strong>C<sub>4</sub>H<sub>10</sub> (บิวเทน)</strong></li>
          </ol>
        </div>
      </div>

      <div class="chapter-footer-nav" data-auto-nav="true"></div>
    </div>
  </section>
</div>
`;

// ==================== TAB & COLLAPSIBLE HELPERS ====================
function ch4SwitchTab(group, tabKey) {
  document.querySelectorAll(`.ch4-tab-btn[data-tab-group="${group}"]`).forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabKey);
  });
  document.querySelectorAll(`.ch4-tab-pane[data-tab-group="${group}"]`).forEach(pane => {
    pane.classList.toggle('active', pane.dataset.pane === tabKey);
  });
}

function ch4ToggleSolution(btn, bodyId) {
  const body = document.getElementById(bodyId);
  if (!body) return;
  const isOpen = body.classList.toggle('open');
  btn.textContent = isOpen ? '🙈 ซ่อนวิธีทำ' : '👁️ แสดงวิธีทำทีละขั้น';
}

function ch4FormatSciHtml(num) {
  if (!Number.isFinite(num) || num === 0) return '0';
  const abs = Math.abs(num);
  if (abs >= 0.001 && abs < 1e6) {
    return Number(num.toPrecision(4)).toString();
  }
  const expStr = num.toExponential(3);
  const [mantissa, expPart] = expStr.split('e');
  const expInt = parseInt(expPart, 10);
  return `${parseFloat(mantissa)} × 10<sup>${expInt}</sup>`;
}

// ==================== 4.1 INTERACTIVE AVERAGE ATOMIC MASS CALCULATOR ====================
const CH4_ISO_PRESETS = [
  {
    id: 'cl', label: 'คลอรีน (Cl)',
    rows: [
      { label: '³⁵Cl', mass: 34.969, pct: 75.76 },
      { label: '³⁷Cl', mass: 36.966, pct: 24.24 }
    ]
  },
  {
    id: 'br', label: 'โบรมีน (Br)',
    rows: [
      { label: '⁷⁹Br', mass: 78.918, pct: 50.69 },
      { label: '⁸¹Br', mass: 80.916, pct: 49.31 }
    ]
  },
  {
    id: 'mg', label: 'แมกนีเซียม (Mg • 3 ไอโซโทป)',
    rows: [
      { label: '²⁴Mg', mass: 23.985, pct: 78.99 },
      { label: '²⁵Mg', mass: 24.986, pct: 10.00 },
      { label: '²⁶Mg', mass: 25.983, pct: 11.01 }
    ]
  },
  {
    id: 'b', label: 'โบรอน (B)',
    rows: [
      { label: '¹⁰B', mass: 10.013, pct: 19.90 },
      { label: '¹¹B', mass: 11.009, pct: 80.10 }
    ]
  },
  {
    id: 'cu', label: 'ทองแดง (Cu)',
    rows: [
      { label: '⁶³Cu', mass: 62.930, pct: 69.17 },
      { label: '⁶⁵Cu', mass: 64.928, pct: 30.83 }
    ]
  }
];

let ch4IsoActivePreset = 'cl';
let ch4IsoRows = JSON.parse(JSON.stringify(CH4_ISO_PRESETS[0].rows));

function ch4RenderIsoPresets() {
  const bar = document.getElementById('ch4IsoPresets');
  if (!bar) return;
  bar.innerHTML = CH4_ISO_PRESETS.map(p => `
    <button type="button" class="ch4-preset-btn ${p.id === ch4IsoActivePreset ? 'active' : ''}"
      onclick="ch4ApplyIsoPreset('${p.id}')">${p.label}</button>
  `).join('');
}

function ch4ApplyIsoPreset(id) {
  const found = CH4_ISO_PRESETS.find(p => p.id === id);
  if (!found) return;
  ch4IsoActivePreset = id;
  ch4IsoRows = JSON.parse(JSON.stringify(found.rows));
  ch4RenderIsoPresets();
  ch4RenderIsoTable();
}

function ch4AddIsoRow() {
  if (ch4IsoRows.length >= 4) return;
  ch4IsoActivePreset = null;
  ch4RenderIsoPresets();
  const nextNum = ch4IsoRows.length + 1;
  const lastMass = ch4IsoRows[ch4IsoRows.length - 1]?.mass || 20;
  ch4IsoRows.push({ label: `ไอโซโทป ${nextNum}`, mass: Math.round(lastMass) + 1, pct: 0 });
  ch4RenderIsoTable();
}

function ch4RemoveIsoRow(idx) {
  if (ch4IsoRows.length <= 2) return;
  ch4IsoActivePreset = null;
  ch4RenderIsoPresets();
  ch4IsoRows.splice(idx, 1);
  ch4RenderIsoTable();
}

function ch4OnIsoInput(idx, field, value) {
  ch4IsoActivePreset = null;
  ch4RenderIsoPresets();
  ch4IsoRows[idx][field] = parseFloat(value) || 0;
  ch4CalcAvgMass();
}

function ch4RenderIsoTable() {
  const tbody = document.getElementById('ch4IsoTbody');
  const addBtn = document.getElementById('ch4AddIsoBtn');
  if (!tbody) return;

  tbody.innerHTML = ch4IsoRows.map((row, idx) => `
    <tr>
      <td><strong>${row.label || `ไอโซโทป ${idx + 1}`}</strong></td>
      <td><input type="number" step="any" min="0" class="ch4-inp" value="${row.mass}" oninput="ch4OnIsoInput(${idx}, 'mass', this.value)" /></td>
      <td><input type="number" step="any" min="0" max="100" class="ch4-inp" value="${row.pct}" oninput="ch4OnIsoInput(${idx}, 'pct', this.value)" /></td>
      <td style="text-align:center;">
        <button type="button" class="ch4-del-btn" ${ch4IsoRows.length <= 2 ? 'disabled' : ''} onclick="ch4RemoveIsoRow(${idx})">✕</button>
      </td>
    </tr>
  `).join('');

  if (addBtn) addBtn.disabled = ch4IsoRows.length >= 4;
  ch4CalcAvgMass();
}

function ch4CalcAvgMass() {
  const statusEl = document.getElementById('ch4IsoPctStatus');
  const resEl = document.getElementById('ch4IsoResult');
  if (!statusEl || !resEl) return;

  const totalPct = ch4IsoRows.reduce((acc, r) => acc + (Number(r.pct) || 0), 0);
  const isHundred = Math.abs(totalPct - 100) <= 0.15;

  statusEl.innerHTML = isHundred
    ? `<span style="color:#0f5e4b;">✓ ผลรวมร้อยละ = ${totalPct.toFixed(2)}%</span>`
    : `<span style="color:#d97706;">⚠️ ผลรวมร้อยละ = ${totalPct.toFixed(2)}% (ควรรวมได้ 100%)</span>`;

  if (totalPct <= 0) {
    resEl.innerHTML = '<span style="color:#be123c; font-weight:600;">กรุณากรอกปริมาณร้อยละในธรรมชาติมากกว่า 0%</span>';
    return;
  }

  const denom = isHundred ? 100 : totalPct;
  const weightedSum = ch4IsoRows.reduce((acc, r) => acc + ((Number(r.mass) || 0) * (Number(r.pct) || 0)), 0);
  const avgMass = weightedSum / denom;

  const barColors = ['#188C6F', '#2563eb', '#d97706', '#7c3aed'];
  const barHtml = ch4IsoRows.map((r, i) => {
    const w = Math.max(0, ((Number(r.pct) || 0) / totalPct) * 100);
    return `<div class="ch4-iso-bar-seg" style="width:${w}%; background:${barColors[i % barColors.length]};" title="${r.label}: ${r.pct}%"></div>`;
  }).join('');

  const terms = ch4IsoRows.map(r => `(${r.mass} × ${r.pct})`).join(' + ');

  resEl.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
      <div style="font-size:1.12rem; font-weight:700; color:#0f5e4b;">มวลอะตอมเฉลี่ย = <span class="code-num" style="font-size:1.2rem;">${avgMass.toFixed(3)}</span></div>
      <span class="pill green">ไม่มีหน่วย (u)</span>
    </div>
    <div class="ch4-iso-bar-wrap">${barHtml}</div>
    <div style="font-size:0.84rem; color:#334155; margin-top:6px; font-family:'JetBrains Mono','IBM Plex Sans Thai',monospace;">
      <strong>วิธีคิด:</strong> [${terms}] ÷ ${isHundred ? '100' : totalPct.toFixed(2)} = <strong>${avgMass.toFixed(3)}</strong>
    </div>
  `;
}

// ==================== 4.2 SVG MOLE BRIDGE & 4-WAY CONVERTER ====================
function buildCh4MoleBridgeSvg() {
  const stage = document.getElementById('ch4MoleBridgeSvg');
  if (!stage) return;
  stage.innerHTML = `
    <svg viewBox="0 0 740 245" width="100%" height="auto" style="min-width:540px; font-family:'IBM Plex Sans Thai',sans-serif;">
      <defs>
        <marker id="mArrG" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#188C6F"/></marker>
        <marker id="mArrB" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#2563eb"/></marker>
        <marker id="mArrA" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#d97706"/></marker>
        <marker id="mArrP" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#7c3aed"/></marker>
      </defs>
      <rect x="4" y="4" width="732" height="237" rx="12" fill="#ffffff" stroke="#dce7e3"/>

      <!-- Center Hub: MOLE -->
      <rect x="295" y="88" width="150" height="68" rx="14" fill="#0f5e4b" stroke="#064e3b" stroke-width="2"/>
      <text x="370" y="118" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">จำนวนโมล (n)</text>
      <text x="370" y="139" text-anchor="middle" font-size="11.5" fill="#a7f3d0">หน่วย: mol (ศูนย์กลาง)</text>

      <!-- Left Node: MASS -->
      <rect x="24" y="88" width="145" height="68" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="96" y="118" text-anchor="middle" font-size="14" font-weight="700" fill="#1e3a8a">มวลของสาร (g)</text>
      <text x="96" y="138" text-anchor="middle" font-size="11" fill="#3b82f6">หน่วย: กรัม (g)</text>

      <!-- Mass <-> Mole Arrows -->
      <line x1="173" y1="108" x2="289" y2="108" stroke="#2563eb" stroke-width="2.2" marker-end="url(#mArrB)"/>
      <text x="231" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">÷ MW</text>
      <line x1="291" y1="136" x2="175" y2="136" stroke="#188C6F" stroke-width="2.2" marker-end="url(#mArrG)"/>
      <text x="231" y="153" text-anchor="middle" font-size="11" font-weight="700" fill="#0f5e4b">× MW</text>

      <!-- Right Node: PARTICLES -->
      <rect x="571" y="88" width="145" height="68" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
      <text x="643" y="118" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e">จำนวนอนุภาค (N)</text>
      <text x="643" y="138" text-anchor="middle" font-size="10.8" fill="#b45309">อะตอม / โมเลกุล / ไอออน</text>

      <!-- Mole <-> Particles Arrows -->
      <line x1="449" y1="108" x2="565" y2="108" stroke="#d97706" stroke-width="2.2" marker-end="url(#mArrA)"/>
      <text x="508" y="100" text-anchor="middle" font-size="10.8" font-weight="700" fill="#b45309">× 6.02×10²³</text>
      <line x1="567" y1="136" x2="451" y2="136" stroke="#188C6F" stroke-width="2.2" marker-end="url(#mArrG)"/>
      <text x="508" y="153" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0f5e4b">÷ 6.02×10²³</text>

      <!-- Bottom Node: STP VOLUME -->
      <rect x="260" y="186" width="220" height="44" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="370" y="206" text-anchor="middle" font-size="13" font-weight="700" fill="#5b21b6">ปริมาตรแก๊สที่ STP (dm³)</text>
      <text x="370" y="222" text-anchor="middle" font-size="10.2" fill="#6d28d9">*เฉพาะแก๊สที่ 0°C, 1 atm เท่านั้น</text>

      <!-- Mole <-> Volume Arrows -->
      <line x1="342" y1="158" x2="342" y2="181" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#mArrP)"/>
      <text x="304" y="174" text-anchor="middle" font-size="10.8" font-weight="700" fill="#6d28d9">× 22.4</text>
      <line x1="398" y1="183" x2="398" y2="160" stroke="#188C6F" stroke-width="2.2" marker-end="url(#mArrG)"/>
      <text x="436" y="174" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0f5e4b">÷ 22.4</text>

      <!-- Top Summary Formula -->
      <rect x="135" y="16" width="470" height="36" rx="8" fill="#f7fbf9" stroke="#dce7e3"/>
      <text x="370" y="39" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">n  =  g / MW  =  N / (6.02 × 10²³)  =  V(STP) / 22.4 dm³</text>
    </svg>
  `;
}

const CH4_MOLE_PRESETS = [
  { id: 'h2o',   label: 'H₂O (MW=18)',    mw: 18,   atoms: 3, isGas: false },
  { id: 'co2',   label: 'CO₂ (MW=44)',    mw: 44,   atoms: 3, isGas: true  },
  { id: 'o2',    label: 'O₂ (MW=32)',     mw: 32,   atoms: 2, isGas: true  },
  { id: 'nh3',   label: 'NH₃ (MW=17)',    mw: 17,   atoms: 4, isGas: true  },
  { id: 'ch4',   label: 'CH₄ (MW=16)',    mw: 16,   atoms: 5, isGas: true  },
  { id: 'h2so4', label: 'H₂SO₄ (MW=98)',  mw: 98,   atoms: 7, isGas: false },
  { id: 'caco3', label: 'CaCO₃ (MW=100)', mw: 100,  atoms: 5, isGas: false },
  { id: 'glc',   label: 'C₆H₁₂O₆ (MW=180)', mw: 180, atoms: 24, isGas: false }
];

let ch4MolePresetId = 'h2o';
let ch4LastMoleSource = 'mol';

function ch4RenderMolePresets() {
  const bar = document.getElementById('ch4MolePresets');
  if (!bar) return;
  bar.innerHTML = CH4_MOLE_PRESETS.map(p => `
    <button type="button" class="ch4-preset-btn ${p.id === ch4MolePresetId ? 'active' : ''}"
      onclick="ch4ApplyMolePreset('${p.id}')">${p.label}</button>
  `).join('');
}

function ch4ApplyMolePreset(id) {
  const p = CH4_MOLE_PRESETS.find(item => item.id === id);
  if (!p) return;
  ch4MolePresetId = id;
  document.getElementById('ch4MoleMw').value = p.mw;
  document.getElementById('ch4MoleAtomsPerUnit').value = p.atoms;
  ch4RenderMolePresets();
  ch4ConvertMole(ch4LastMoleSource);
}

function ch4SetMolQuick(val) {
  document.getElementById('ch4InpMol').value = val;
  ch4ConvertMole('mol');
}

function ch4SetPartQuick(valStr) {
  document.getElementById('ch4InpPart').value = valStr;
  ch4ConvertMole('part');
}

function ch4RecomputeFromLast() {
  ch4MolePresetId = null;
  ch4RenderMolePresets();
  ch4ConvertMole(ch4LastMoleSource);
}

function ch4ConvertMole(source) {
  ch4LastMoleSource = source;
  const mw = parseFloat(document.getElementById('ch4MoleMw')?.value) || 0;
  const atomsPerUnit = Math.max(1, parseInt(document.getElementById('ch4MoleAtomsPerUnit')?.value, 10) || 1);
  const elMol = document.getElementById('ch4InpMol');
  const elMass = document.getElementById('ch4InpMass');
  const elPart = document.getElementById('ch4InpPart');
  const elVol = document.getElementById('ch4InpVol');
  const readout = document.getElementById('ch4MoleReadout');
  if (!elMol || !elMass || !elPart || !elVol || !readout) return;

  ['ch4BoxMol', 'ch4BoxMass', 'ch4BoxPart', 'ch4BoxVol'].forEach(id => {
    document.getElementById(id)?.classList.remove('active-source');
  });
  const boxMap = { mol: 'ch4BoxMol', mass: 'ch4BoxMass', part: 'ch4BoxPart', vol: 'ch4BoxVol' };
  document.getElementById(boxMap[source])?.classList.add('active-source');

  if (mw <= 0) {
    readout.innerHTML = '<span style="color:#be123c; font-weight:600;">กรุณาระบุมวลต่อโมล (MW) มากกว่า 0</span>';
    return;
  }

  const NA = 6.02e23;
  const VM = 22.4;
  let n = 0;

  if (source === 'mol') {
    n = Math.max(0, parseFloat(elMol.value) || 0);
  } else if (source === 'mass') {
    const g = Math.max(0, parseFloat(elMass.value) || 0);
    n = g / mw;
  } else if (source === 'part') {
    const raw = String(elPart.value).replace(/×\s*10\^?/gi, 'e').replace(/\s+/g, '');
    const pVal = Math.max(0, parseFloat(raw) || 0);
    n = pVal / NA;
  } else if (source === 'vol') {
    const v = Math.max(0, parseFloat(elVol.value) || 0);
    n = v / VM;
  }

  const mass = n * mw;
  const particles = n * NA;
  const volStp = n * VM;
  const totalAtoms = particles * atomsPerUnit;

  const fmtPlain = num => (num === 0 ? '0' : Number(num.toPrecision(5)).toString());
  if (source !== 'mol') elMol.value = fmtPlain(n);
  if (source !== 'mass') elMass.value = fmtPlain(mass);
  if (source !== 'part') elPart.value = particles === 0 ? '0' : particles.toExponential(3).replace('+', '');
  if (source !== 'vol') elVol.value = fmtPlain(volStp);

  readout.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; justify-content:space-between; margin-bottom:8px;">
      <div style="font-size:1.05rem; font-weight:700; color:#0f5e4b;">สรุปผลลัพธ์: <span class="code-num">${fmtPlain(n)} mol</span></div>
      <span class="pill amber">จำนวนอะตอมรวม = ${ch4FormatSciHtml(totalAtoms)} อะตอม</span>
    </div>
    <div style="font-size:0.86rem; color:#334155; line-height:1.65;">
      <div>• <strong>มวลของสาร:</strong> ${fmtPlain(n)} mol × ${mw} g/mol = <strong>${fmtPlain(mass)} g</strong></div>
      <div>• <strong>จำนวนอนุภาค/โมเลกุล:</strong> ${fmtPlain(n)} mol × (6.02 × 10<sup>23</sup>) = <strong>${ch4FormatSciHtml(particles)} อนุภาค</strong></div>
      <div>• <strong>จำนวนอะตอมทั้งหมด:</strong> ${ch4FormatSciHtml(particles)} × ${atomsPerUnit} อะตอม/หน่วย = <strong>${ch4FormatSciHtml(totalAtoms)} อะตอม</strong></div>
      <div>• <strong>ปริมาตรที่ STP (กรณีเป็นแก๊ส):</strong> ${fmtPlain(n)} mol × 22.4 dm<sup>3</sup>/mol = <strong>${fmtPlain(volStp)} dm<sup>3</sup></strong></div>
    </div>
  `;
}

// ==================== 4.3 INTERACTIVE EMPIRICAL & MOLECULAR FORMULA FINDER ====================
const CH4_ATOMIC_WEIGHTS = {
  H: 1.0, C: 12.0, N: 14.0, O: 16.0, Na: 23.0, Mg: 24.3, Al: 27.0,
  P: 31.0, S: 32.1, Cl: 35.5, K: 39.1, Ca: 40.1, Fe: 55.8, Cu: 63.5, Br: 79.9, Ag: 107.9
};

const CH4_FORMULA_PRESETS = [
  {
    id: 'glucose', label: 'กลูโคส (C₆H₁₂O₆)', mw: 180,
    rows: [
      { sym: 'C', ar: 12.0, val: 40.00 },
      { sym: 'H', ar: 1.0,  val: 6.67  },
      { sym: 'O', ar: 16.0, val: 53.33 }
    ]
  },
  {
    id: 'butane', label: 'บิวเทน (C₄H₁₀ • ติด .5)', mw: 58,
    rows: [
      { sym: 'C', ar: 12.0, val: 82.76 },
      { sym: 'H', ar: 1.0,  val: 17.24 }
    ]
  },
  {
    id: 'fe2o3', label: 'สนิมเหล็ก (Fe₂O₃ • ติด .5)', mw: 159.7,
    rows: [
      { sym: 'Fe', ar: 55.8, val: 69.94 },
      { sym: 'O',  ar: 16.0, val: 30.06 }
    ]
  },
  {
    id: 'caffeine', label: 'คาเฟอีน (C₈H₁₀N₄O₂ • 4 ธาตุ)', mw: 194.2,
    rows: [
      { sym: 'C', ar: 12.0, val: 49.48 },
      { sym: 'H', ar: 1.0,  val: 5.19  },
      { sym: 'N', ar: 14.0, val: 28.85 },
      { sym: 'O', ar: 16.0, val: 16.48 }
    ]
  }
];

let ch4FormulaPresetId = 'glucose';
let ch4FormulaRows = JSON.parse(JSON.stringify(CH4_FORMULA_PRESETS[0].rows));

function ch4RenderFormulaPresets() {
  const bar = document.getElementById('ch4FormulaPresets');
  if (!bar) return;
  bar.innerHTML = CH4_FORMULA_PRESETS.map(p => `
    <button type="button" class="ch4-preset-btn ${p.id === ch4FormulaPresetId ? 'active' : ''}"
      onclick="ch4ApplyFormulaPreset('${p.id}')">${p.label}</button>
  `).join('');
}

function ch4ApplyFormulaPreset(id) {
  const found = CH4_FORMULA_PRESETS.find(p => p.id === id);
  if (!found) return;
  ch4FormulaPresetId = id;
  ch4FormulaRows = JSON.parse(JSON.stringify(found.rows));
  const mwEl = document.getElementById('ch4FormulaMw');
  if (mwEl) mwEl.value = found.mw;
  ch4RenderFormulaPresets();
  ch4RenderFormulaTable();
}

function ch4AddElemRow() {
  if (ch4FormulaRows.length >= 4) return;
  ch4FormulaPresetId = null;
  ch4RenderFormulaPresets();
  const used = new Set(ch4FormulaRows.map(r => r.sym));
  const nextSym = Object.keys(CH4_ATOMIC_WEIGHTS).find(s => !used.has(s)) || 'N';
  ch4FormulaRows.push({ sym: nextSym, ar: CH4_ATOMIC_WEIGHTS[nextSym], val: 10 });
  ch4RenderFormulaTable();
}

function ch4RemoveElemRow(idx) {
  if (ch4FormulaRows.length <= 2) return;
  ch4FormulaPresetId = null;
  ch4RenderFormulaPresets();
  ch4FormulaRows.splice(idx, 1);
  ch4RenderFormulaTable();
}

function ch4OnElemSelect(idx, sym) {
  ch4FormulaPresetId = null;
  ch4RenderFormulaPresets();
  ch4FormulaRows[idx].sym = sym;
  if (CH4_ATOMIC_WEIGHTS[sym]) {
    ch4FormulaRows[idx].ar = CH4_ATOMIC_WEIGHTS[sym];
  }
  ch4RenderFormulaTable();
}

function ch4OnFormulaVal(idx, field, val) {
  ch4FormulaPresetId = null;
  ch4RenderFormulaPresets();
  ch4FormulaRows[idx][field] = parseFloat(val) || 0;
  ch4CalcFormula();
}

function ch4RenderFormulaTable() {
  const tbody = document.getElementById('ch4FormulaTbody');
  const addBtn = document.getElementById('ch4AddElemBtn');
  if (!tbody) return;

  const symOptions = Object.keys(CH4_ATOMIC_WEIGHTS);
  tbody.innerHTML = ch4FormulaRows.map((row, idx) => {
    const optsHtml = symOptions.map(s => `<option value="${s}" ${s === row.sym ? 'selected' : ''}>${s}</option>`).join('');
    return `
      <tr>
        <td>
          <select class="ch4-inp" onchange="ch4OnElemSelect(${idx}, this.value)">${optsHtml}</select>
        </td>
        <td>
          <input type="number" step="any" min="0.1" class="ch4-inp" value="${row.ar}" oninput="ch4OnFormulaVal(${idx}, 'ar', this.value)" />
        </td>
        <td>
          <input type="number" step="any" min="0" class="ch4-inp" value="${row.val}" oninput="ch4OnFormulaVal(${idx}, 'val', this.value)" />
        </td>
        <td style="text-align:center;">
          <button type="button" class="ch4-del-btn" ${ch4FormulaRows.length <= 2 ? 'disabled' : ''} onclick="ch4RemoveElemRow(${idx})">✕</button>
        </td>
      </tr>
    `;
  }).join('');

  if (addBtn) addBtn.disabled = ch4FormulaRows.length >= 4;
  ch4CalcFormula();
}

function ch4Gcd(a, b) {
  let x = Math.abs(a), y = Math.abs(b);
  while (y) { const t = y; y = x % y; x = t; }
  return x || 1;
}

function ch4FormatFormulaHtml(items, multiplier = 1) {
  return items.map(it => {
    const count = it.intCount * multiplier;
    return `${it.sym}${count > 1 ? `<sub>${count}</sub>` : ''}`;
  }).join('');
}

function ch4CalcFormula() {
  const resEl = document.getElementById('ch4FormulaResult');
  const mwInput = parseFloat(document.getElementById('ch4FormulaMw')?.value) || 0;
  if (!resEl) return;

  const valid = ch4FormulaRows.filter(r => r.ar > 0 && r.val > 0);
  if (valid.length < 2) {
    resEl.innerHTML = '<span style="color:#be123c; font-weight:600;">กรุณากรอกข้อมูลมวลหรือร้อยละของธาตุอย่างน้อย 2 ชนิด</span>';
    return;
  }

  const withMoles = valid.map(r => ({
    sym: r.sym,
    ar: r.ar,
    val: r.val,
    moles: r.val / r.ar
  }));

  const minMoles = Math.min(...withMoles.map(x => x.moles));
  const withRatio = withMoles.map(x => ({
    ...x,
    ratio: x.moles / minMoles
  }));

  // Find smallest integer multiplier k (1..8) to turn all ratios into near-integers
  let bestK = 1;
  let foundClean = false;
  for (let k = 1; k <= 8; k++) {
    const ok = withRatio.every(x => Math.abs(x.ratio * k - Math.round(x.ratio * k)) <= 0.08);
    if (ok) {
      bestK = k;
      foundClean = true;
      break;
    }
  }
  if (!foundClean) {
    let minErr = Infinity;
    for (let k = 1; k <= 8; k++) {
      const err = Math.max(...withRatio.map(x => Math.abs(x.ratio * k - Math.round(x.ratio * k))));
      if (err < minErr) { minErr = err; bestK = k; }
    }
  }

  let ints = withRatio.map(x => Math.max(1, Math.round(x.ratio * bestK)));
  const overallGcd = ints.reduce((acc, v) => ch4Gcd(acc, v));
  ints = ints.map(v => v / overallGcd);

  const finalItems = withRatio.map((x, idx) => ({
    ...x,
    intCount: ints[idx]
  }));

  const empFormulaHtml = ch4FormatFormulaHtml(finalItems, 1);
  const empMass = finalItems.reduce((acc, x) => acc + (x.intCount * x.ar), 0);

  let molFormulaSection = '';
  if (mwInput > 0) {
    const rawN = mwInput / empMass;
    const nMult = Math.max(1, Math.round(rawN));
    const molFormulaHtml = ch4FormatFormulaHtml(finalItems, nMult);
    molFormulaSection = `
      <div style="margin-top:8px; padding-top:8px; border-top:1px dashed #cbd5e1;">
        <div><strong>ตัวคูณสูตรโมเลกุล (<em>n</em>):</strong> MW<sub>โมเลกุล</sub> ÷ MW<sub>เอมพิริคัล</sub> = ${mwInput} ÷ ${empMass.toFixed(1)} ≈ <strong>${nMult}</strong></div>
        <div style="font-size:1.12rem; font-weight:700; color:#1d4ed8; margin-top:4px;">สูตรโมเลกุล (Molecular Formula) = <span class="code-num" style="font-size:1.22rem;">${molFormulaHtml}</span></div>
      </div>
    `;
  }

  const stepTableRows = finalItems.map(it => `
    <tr>
      <td><strong>${it.sym}</strong></td>
      <td>${it.val}</td>
      <td>${it.val} ÷ ${it.ar} = <strong>${it.moles.toFixed(3)}</strong></td>
      <td>${it.moles.toFixed(3)} ÷ ${minMoles.toFixed(3)} = <strong>${it.ratio.toFixed(2)}</strong></td>
      <td><span class="pill green">${it.intCount}</span></td>
    </tr>
  `).join('');

  resEl.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
      <div style="font-size:1.12rem; font-weight:700; color:#0f5e4b;">สูตรเอมพิริคัล (Empirical Formula) = <span class="code-num" style="font-size:1.22rem;">${empFormulaHtml}</span></div>
      <span class="pill blue">มวลสูตรเอมพิริคัล = ${empMass.toFixed(1)}</span>
    </div>
    ${bestK > 1 ? `<div style="font-size:0.83rem; color:#b45309; font-weight:600; margin-top:4px;">*พบอัตราส่วนติดทศนิยม จึงคูณ <strong>${bestK}</strong> ตลอดทั้งแถวเพื่อปัดเป็นจำนวนเต็มอย่างต่ำ</div>` : ''}
    ${molFormulaSection}

    <div class="table-wrap" style="margin-top:10px; margin-bottom:0;">
      <table style="font-size:0.84rem;">
        <thead>
          <tr>
            <th>ธาตุ</th>
            <th>① มวล / %</th>
            <th>② หารมวลอะตอม (mol)</th>
            <th>③ หารด้วยค่าโมลน้อยสุด</th>
            <th>④ จำนวนเต็มอย่างต่ำ</th>
          </tr>
        </thead>
        <tbody>${stepTableRows}</tbody>
      </table>
    </div>
  `;
}

// ==================== REGISTER CHAPTER 4 ====================
registerChapter({
  id: 'ch4',
  subNavHtml: CH4_SUBNAV_HTML,
  contentHtml: CH4_HTML,
  init() {
    injectChapter4Styles();
    ch4RenderIsoPresets();
    ch4RenderIsoTable();
    buildCh4MoleBridgeSvg();
    ch4RenderMolePresets();
    ch4ConvertMole('mol');
    ch4RenderFormulaPresets();
    ch4RenderFormulaTable();
  }
});