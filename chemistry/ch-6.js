// ==================== CHAPTER 6: STOICHIOMETRY (A-LEVEL EDITION — CONCISE & FORMULA-FOCUSED) ====================
const CH6_EXTRA_CSS = `
  /* Typography & Chemical Formula Polish */
  #view-ch6 p, #view-ch6 li {
    line-height: 1.72;
  }
  #view-ch6 em {
    font-style: normal;
  }
  #view-ch6 sup, #view-ch6 sub {
    line-height: 0;
    font-size: 0.74em;
  }
  #view-ch6 h4 {
    margin: 22px 0 10px;
    padding-bottom: 5px;
    border-bottom: 1.5px solid #e2e8f0;
    color: #0f5e4b;
    font-size: 1.02rem;
  }
  #view-ch6 h4:first-of-type {
    margin-top: 8px;
  }

  /* Pure HTML/CSS Inline Fraction (Clean Sans-Serif) */
  .ch6-frac {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: middle;
    margin: 2px 5px;
    line-height: 1.32;
    font-size: 0.94em;
    font-weight: 600;
  }
  .ch6-frac .ch6-num {
    padding: 0 7px 3px;
    border-bottom: 1.5px solid currentColor;
    text-align: center;
  }
  .ch6-frac .ch6-den {
    padding: 3px 7px 0;
    text-align: center;
  }

  /* Formula Box: Clean Font, No Italics, Generous Spacing */
  .ch6-eq-box {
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
  .ch6-eq-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    line-height: 1.9;
    padding-bottom: 14px;
    border-bottom: 1px dashed #dde5ed;
  }
  .ch6-eq-row:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }
  .ch6-eq-row.highlight {
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    border-radius: 8px;
    padding: 12px 14px;
  }

  /* Formula Cards */
  .ch6-formula-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 14px;
    margin: 12px 0 16px;
  }
  .ch6-fcard {
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-top: 4px solid #188C6F;
    border-radius: 10px;
    padding: 14px 16px;
  }
  .ch6-fcard.blue   { border-top-color: #2563eb; }
  .ch6-fcard.amber  { border-top-color: #d97706; }
  .ch6-fcard.purple { border-top-color: #7c3aed; }
  .ch6-fcard h5 {
    margin: 0 0 8px;
    font-size: 0.95rem;
    color: #0f172a;
  }
  .ch6-fcard .ch6-fmain {
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, -apple-system, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 0.96rem;
    font-weight: 700;
    color: #0f5e4b;
    margin: 10px 0 12px;
    line-height: 1.9;
  }
  .ch6-fcard p, .ch6-fcard li {
    margin: 4px 0 0;
    font-size: 0.86rem;
    color: #334155;
  }
  .ch6-fcard ul {
    margin: 6px 0 0;
    padding-left: 18px;
  }

  /* Collapsible Worked Example */
  .ch6-work-box {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 10px;
    padding: 14px 18px;
    margin: 14px 0;
  }
  .ch6-work-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ch6-work-title {
    font-size: 0.94rem;
    font-weight: 700;
    color: #0f5e4b;
  }
  .ch6-toggle-btn {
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
  .ch6-toggle-btn:hover {
    background: #188C6F;
    color: #ffffff;
  }
  .ch6-solution-body {
    display: none;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1.5px dashed #cbd5e1;
    font-size: 0.91rem;
    color: #1e293b;
  }
  .ch6-solution-body.open {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ch6-sol-step {
    line-height: 1.85;
  }
`;

function injectChapter6Styles() {
  if (document.getElementById('ch6-extra-styles')) return;
  const style = document.createElement('style');
  style.id = 'ch6-extra-styles';
  style.textContent = CH6_EXTRA_CSS;
  document.head.appendChild(style);
}

const CH6_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch6">
  <a href="#sec-ch6-eq" onclick="closeSidebarMobile()">6.1 ปฏิกิริยาและสมการเคมี</a>
  <a href="#sec-ch6-calc" onclick="closeSidebarMobile()">6.2 การคำนวณปริมาณสาร</a>
  <a href="#sec-ch6-limiting" onclick="closeSidebarMobile()">6.3 สารกำหนดปริมาณ</a>
  <a href="#sec-ch6-yield" onclick="closeSidebarMobile()">6.4 ผลได้ร้อยละและความบริสุทธิ์</a>
</nav>
`;

const CH6_HTML = `
<!-- ==================== CHAPTER 6: STOICHIOMETRY ==================== -->
<div id="view-ch6" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">เคมี ม.4 • บทที่ 6 (เข้มข้นระดับ A-Level)</span>
    <h2>ปริมาณสัมพันธ์ (Stoichiometry)</h2>
    <p>สรุปกระชับเน้นสูตรและวิธีคิดลัดระดับ A-Level: <strong>การดุลสมการเคมี</strong>, <strong>การเทียบอัตราส่วนโมลข้ามสาร</strong>, <strong>สารกำหนดปริมาณ (Limiting Reactant)</strong> และ <strong>ผลได้ร้อยละ (% Yield)</strong></p>
  </section>

  <!-- ==================== 6.1 CHEMICAL EQUATIONS ==================== -->
  <section class="card" id="sec-ch6-eq">
    <div class="section-title">
      <div class="section-num">6.1</div>
      <h3>ปฏิกิริยาเคมีและสมการเคมี (Chemical Reactions &amp; Equations)</h3>
    </div>

    <div class="ch6-eq-box">
      <div class="ch6-eq-row highlight">
        <span>⚖️ <strong>กฎทรงมวล (Law of Conservation of Mass):</strong></span>
        <span><strong>มวลรวมของสารตั้งต้นทั้งหมด = มวลรวมของผลิตภัณฑ์ทั้งหมด</strong> (ในระบบปิด จำนวนอะตอมของแต่ละธาตุก่อนและหลังปฏิกิริยาต้องเท่ากันเสมอ)</span>
      </div>
      <div class="ch6-eq-row">
        <span>• <strong>สมการเคมีทั่วไป:</strong></span>
        <span><strong>aA + bB → cC + dD</strong></span>
        <span>โดย <strong>a, b, c, d</strong> คือ <strong>เลขสัมประสิทธิ์ (เลขดุล)</strong> แสดงอัตราส่วนจำนวนโมลที่ทำปฏิกิริยาพอดีกัน</span>
      </div>
    </div>

    <div class="ch6-formula-grid">
      <div class="ch6-fcard">
        <h5>สัญลักษณ์สถานะของสาร</h5>
        <ul>
          <li><strong>(s)</strong> = ของแข็ง (Solid) หรือตะกอน</li>
          <li><strong>(l)</strong> = ของเหลวบริสุทธิ์ (Liquid) เช่น H<sub>2</sub>O(l)</li>
          <li><strong>(g)</strong> = แก๊ส (Gas)</li>
          <li><strong>(aq)</strong> = สารละลายที่มีน้ำเป็นตัวทำละลาย (Aqueous)</li>
        </ul>
      </div>
      <div class="ch6-fcard blue">
        <h5>ลำดับการดุลสมการให้เร็ว (เทคนิค A-Level)</h5>
        <ul>
          <li><strong>ขั้นที่ 1:</strong> ดุลอะตอม <strong>โลหะ</strong> ก่อน</li>
          <li><strong>ขั้นที่ 2:</strong> ดุล <strong>อโลหะ</strong> (ยกเว้น H และ O) หรือดุลกลุ่มไอออนทั้งก้อน</li>
          <li><strong>ขั้นที่ 3:</strong> ดุลอะตอม <strong>H</strong> และปิดท้ายด้วย <strong>O</strong></li>
          <li><strong>ข้อห้าม:</strong> เติมได้เฉพาะเลขสัมประสิทธิ์ <strong>ด้านหน้าสูตร</strong> ห้ามเปลี่ยนเลขห้อยในสูตรเคมี</li>
        </ul>
      </div>
    </div>
  </section>

  <!-- ==================== 6.2 STOICHIOMETRIC CALCULATIONS ==================== -->
  <section class="card" id="sec-ch6-calc">
    <div class="section-title">
      <div class="section-num">6.2</div>
      <h3>การคำนวณปริมาณสารในปฏิกิริยาเคมี</h3>
    </div>

    <p>หัวใจของการคำนวณข้ามสารในสมการที่ดุลแล้ว (<strong>aA + bB → cC + dD</strong>) คือ <strong>"อัตราส่วนจำนวนโมลต่อเลขสัมประสิทธิ์ของทุกสารย่อมเท่ากันเสมอ"</strong>:</p>

    <div class="ch6-eq-box">
      <div class="ch6-eq-row highlight">
        <span>🔑 <strong>สูตรหลักเทียบข้ามสาร:</strong></span>
        <span class="ch6-frac"><span class="ch6-num">n<sub>A</sub></span><span class="ch6-den">a</span></span>
        <span>=</span>
        <span class="ch6-frac"><span class="ch6-num">n<sub>B</sub></span><span class="ch6-den">b</span></span>
        <span>=</span>
        <span class="ch6-frac"><span class="ch6-num">n<sub>C</sub></span><span class="ch6-den">c</span></span>
        <span>=</span>
        <span class="ch6-frac"><span class="ch6-num">n<sub>D</sub></span><span class="ch6-den">d</span></span>
      </div>
      <div class="ch6-eq-row">
        <span>• <strong>สูตรขยายครบทุกหน่วย (เลือกจับคู่ 2 ฝั่งที่โจทย์ถาม–บอก):</strong></span>
      </div>
      <div class="ch6-eq-row">
        <span class="ch6-frac"><span class="ch6-num">g</span><span class="ch6-den">เลขดุล × MW</span></span>
        <span>=</span>
        <span class="ch6-frac"><span class="ch6-num">N (อนุภาค)</span><span class="ch6-den">เลขดุล × (6.02 × 10<sup>23</sup>)</span></span>
        <span>=</span>
        <span class="ch6-frac"><span class="ch6-num">V<sub>แก๊ส STP</sub> (dm<sup>3</sup>)</span><span class="ch6-den">เลขดุล × 22.4</span></span>
        <span>=</span>
        <span class="ch6-frac"><span class="ch6-num">C × V (cm<sup>3</sup>)</span><span class="ch6-den">เลขดุล × 1,000</span></span>
      </div>
      <div class="ch6-eq-row">
        <span>• <strong>กฎของเกย์–ลูสแซก &amp; อาโวกาโดร (เฉพาะแก๊สที่ T, P เดียวกัน):</strong></span>
        <span>อัตราส่วนโดยโมล = อัตราส่วนโดยปริมาตรแก๊ส</span>
        <span class="ch6-frac"><span class="ch6-num">V<sub>A</sub></span><span class="ch6-den">a</span></span>
        <span>=</span>
        <span class="ch6-frac"><span class="ch6-num">V<sub>B</sub></span><span class="ch6-den">b</span></span>
        <span class="pill blue">ใช้ได้ทุกอุณหภูมิและความดัน</span>
      </div>
    </div>

    <div class="callout warn">
      <strong>⚡ ปฏิกิริยาหลายขั้นตอน (Multi-step Reactions):</strong> หากมีสมการต่อเนื่อง 2–3 ขั้นตอน ให้ใช้ <strong>สารตัวกลาง (Intermediate)</strong> ที่เกิดจากขั้นแรกและใช้ต่อในขั้นถัดไปเป็นตัวเชื่อมอัตราส่วนโมลโดยตรง (ไม่จำเป็นต้องรวมสมการให้เสียเวลา)
    </div>

    <div class="ch6-work-box">
      <div class="ch6-work-header">
        <div class="ch6-work-title">🧮 ตัวอย่าง A-Level 6.1: เชื่อมสารละลายกับปริมาตรแก๊สที่ STP</div>
        <button type="button" class="ch6-toggle-btn" onclick="ch6ToggleSolution(this, 'ch6SolCalc')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">เมื่อใส่โลหะแมกนีเซียม (Mg) มากเกินพอลงในสารละลายกรด HCl เข้มข้น 0.50 mol/dm<sup>3</sup> ปริมาตร 200 cm<sup>3</sup> ตามสมการ: <strong>Mg(s) + 2HCl(aq) → MgCl<sub>2</sub>(aq) + H<sub>2</sub>(g)</strong> จะเกิดแก๊ส H<sub>2</sub> กี่ dm<sup>3</sup> ที่ STP?</p>
      <div class="ch6-solution-body" id="ch6SolCalc">
        <div class="ch6-sol-step">1. จับคู่สูตรระหว่าง <strong>HCl (สารละลาย)</strong> กับ <strong>H<sub>2</sub> (แก๊ส STP)</strong> จากเลขดุล (2 : 1):</div>
        <div class="ch6-sol-step">
          <span class="ch6-frac"><span class="ch6-num">C<sub>HCl</sub> × V<sub>HCl</sub></span><span class="ch6-den">2 × 1,000</span></span>
          =
          <span class="ch6-frac"><span class="ch6-num">V<sub>H<sub>2</sub></sub></span><span class="ch6-den">1 × 22.4</span></span>
          &nbsp;⇒&nbsp;
          <span class="ch6-frac"><span class="ch6-num">0.50 × 200</span><span class="ch6-den">2,000</span></span>
          =
          <span class="ch6-frac"><span class="ch6-num">V<sub>H<sub>2</sub></sub></span><span class="ch6-den">22.4</span></span>
        </div>
        <div class="ch6-sol-step">2. แก้สมการหาปริมาตรแก๊ส: 0.05 = <span class="ch6-frac"><span class="ch6-num">V<sub>H<sub>2</sub></sub></span><span class="ch6-den">22.4</span></span> ⇒ V<sub>H<sub>2</sub></sub> = 0.05 × 22.4 = <strong>1.12 dm<sup>3</sup></strong></div>
      </div>
    </div>
  </section>

  <!-- ==================== 6.3 LIMITING REACTANT ==================== -->
  <section class="card" id="sec-ch6-limiting">
    <div class="section-title">
      <div class="section-num">6.3</div>
      <h3>สารกำหนดปริมาณ (Limiting Reactant)</h3>
    </div>

    <p>เมื่อโจทย์กำหนดปริมาณของ <strong>สารตั้งต้นมาพร้อมกันตั้งแต่ 2 ชนิดขึ้นไป</strong> สารตั้งต้นอาจไม่หมดพร้อมกัน จึงต้องเช็กหาตัวที่หมดก่อนเสมอ:</p>

    <div class="ch6-eq-box">
      <div class="ch6-eq-row highlight">
        <span>🎯 <strong>วิธีลัดหาสารกำหนดปริมาณ (LR):</strong></span>
        <span>นำ <strong>โมลที่มีอยู่จริง ÷ เลขดุลในสมการ</strong> ของสารตั้งต้นแต่ละตัว → <strong>ตัวที่ได้ค่าน้อยที่สุด คือ สารกำหนดปริมาณ (หมดก่อน)</strong></span>
      </div>
      <div class="ch6-eq-row">
        <span>• <strong>การคำนวณผลิตภัณฑ์ที่เกิดขึ้น:</strong></span>
        <span>ใช้ค่า <span class="ch6-frac"><span class="ch6-num">n<sub>สารกำหนดปริมาณ</sub></span><span class="ch6-den">เลขดุล LR</span></span> ไปเทียบหาผลิตภัณฑ์ <strong>ห้ามใช้สารที่เหลือมาคิดเด็ดขาด!</strong></span>
      </div>
      <div class="ch6-eq-row">
        <span>• <strong>การหาปริมาณสารตั้งต้นที่เหลือ (Excess Reactant):</strong></span>
        <span><strong>n<sub>เหลือ</sub> = n<sub>เริ่มต้น</sub> − n<sub>ที่ใช้ไปจริง</sub></strong> &nbsp;โดยหา n<sub>ที่ใช้ไปจริง</sub> จาก <span class="ch6-frac"><span class="ch6-num">n<sub>ใช้ไป</sub></span><span class="ch6-den">เลขดุลสารเหลือ</span></span> = <span class="ch6-frac"><span class="ch6-num">n<sub>LR</sub></span><span class="ch6-den">เลขดุล LR</span></span></span>
      </div>
    </div>

    <div class="ch6-work-box">
      <div class="ch6-work-header">
        <div class="ch6-work-title">🧮 ตัวอย่าง A-Level 6.2: หาสารกำหนดปริมาณ ผลิตภัณฑ์ และสารที่เหลือ</div>
        <button type="button" class="ch6-toggle-btn" onclick="ch6ToggleSolution(this, 'ch6SolLimit')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">ผสมแก๊ส H<sub>2</sub> 8.0 g (MW = 2) กับแก๊ส O<sub>2</sub> 32.0 g (MW = 32) จุดชนวนให้เกิดไอน้ำตามสมการ: <strong>2H<sub>2</sub>(g) + O<sub>2</sub>(g) → 2H<sub>2</sub>O(g)</strong> จงหามวลไอน้ำที่เกิดขึ้น (MW = 18) และมวลสารตั้งต้นที่เหลือ</p>
      <div class="ch6-solution-body" id="ch6SolLimit">
        <div class="ch6-sol-step">1. แปลงเป็นโมลเริ่มต้น: &nbsp; n(H<sub>2</sub>) = 8.0 ÷ 2 = <strong>4.0 mol</strong> &nbsp;|&nbsp; n(O<sub>2</sub>) = 32.0 ÷ 32 = <strong>1.0 mol</strong></div>
        <div class="ch6-sol-step">2. หารด้วยเลขดุล (2 : 1) เพื่อหาตัวหมดก่อน:<br>
          • H<sub>2</sub> : 4.0 ÷ 2 = <strong>2.0</strong><br>
          • O<sub>2</sub> : 1.0 ÷ 1 = <strong>1.0</strong> (ค่าน้อยกว่า ⇒ <strong>O<sub>2</sub> เป็นสารกำหนดปริมาณ</strong>)
        </div>
        <div class="ch6-sol-step">3. หามวลไอน้ำ H<sub>2</sub>O (เทียบกับ O<sub>2</sub>): &nbsp; n(H<sub>2</sub>O) = 2 × n(O<sub>2</sub>) = 2 × 1.0 = 2.0 mol ⇒ มวล = 2.0 × 18 = <strong>36.0 g</strong></div>
        <div class="ch6-sol-step">4. หาสารที่เหลือ (H<sub>2</sub>): &nbsp; n(H<sub>2</sub> ใช้ไป) = 2 × 1.0 = 2.0 mol ⇒ เหลือ H<sub>2</sub> = 4.0 − 2.0 = 2.0 mol = <strong>4.0 g</strong></div>
      </div>
    </div>
  </section>

  <!-- ==================== 6.4 PERCENT YIELD & PURITY ==================== -->
  <section class="card" id="sec-ch6-yield">
    <div class="section-title">
      <div class="section-num">6.4</div>
      <h3>ผลได้ร้อยละ (Percent Yield) และความบริสุทธิ์ (% Purity)</h3>
    </div>

    <div class="ch6-eq-box">
      <div class="ch6-eq-row highlight">
        <span>📊 <strong>ผลได้ร้อยละ (Percent Yield):</strong></span>
        <span><strong>% ผลได้</strong> =</span>
        <span class="ch6-frac">
          <span class="ch6-num">ผลได้จริงจากการทดลอง (Actual Yield)</span>
          <span class="ch6-den">ผลได้ตามทฤษฎีจากสมการ (Theoretical Yield)</span>
        </span>
        <span>× 100</span>
        <span class="pill green">ใช้หน่วย g หรือ mol ก็ได้ (ต้องหน่วยเดียวกัน)</span>
      </div>
      <div class="ch6-eq-row">
        <span>💎 <strong>ร้อยละความบริสุทธิ์ (% Purity — แนว A-Level):</strong></span>
        <span><strong>มวลสารบริสุทธิ์</strong> = มวลสารตัวอย่าง ×</span>
        <span class="ch6-frac">
          <span class="ch6-num">% Purity</span>
          <span class="ch6-den">100</span>
        </span>
        <span class="pill amber">ต้องคูณ % ความบริสุทธิ์ก่อนคำนวณโมลเสมอ</span>
      </div>
    </div>

    <div class="ch6-formula-grid">
      <div class="ch6-fcard">
        <h5>ทิศทางคิดโจทย์ % Yield</h5>
        <p>• <strong>โจทย์ถาม % ผลได้:</strong> คำนวณผลได้ตามทฤษฎีจากสมการก่อน แล้วนำ ผลได้จริง ÷ ผลได้ทฤษฎี × 100</p>
        <p>• <strong>โจทย์บอก % ผลได้ มาแล้วถามสารตั้งต้น:</strong> แปลงผลได้จริงให้เป็นผลได้ตามทฤษฎีก่อน (ทฤษฎี = จริง × 100 ÷ %Yield) แล้วค่อยเทียบย้อนกลับ</p>
      </div>
      <div class="ch6-fcard amber">
        <h5>ข้อควรระวังเรื่อง % Purity</h5>
        <p>สารมลทินในตัวอย่าง <strong>ไม่เกิดปฏิกิริยา</strong> ดังนั้นห้ามนำมวลสารไม่บริสุทธิ์ไปหารด้วย MW โดยตรง ต้องหักส่วนที่ไม่บริสุทธิ์ออกก่อนเสมอ</p>
      </div>
    </div>

    <div class="ch6-work-box">
      <div class="ch6-work-header">
        <div class="ch6-work-title">🧮 ตัวอย่าง A-Level 6.3: โจทย์ผสม % ความบริสุทธิ์ และ % ผลได้</div>
        <button type="button" class="ch6-toggle-btn" onclick="ch6ToggleSolution(this, 'ch6SolYield')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">นำหินปูน (CaCO<sub>3</sub>, MW = 100) ที่มีความบริสุทธิ์ 80% โดยมวล จำนวน 250 g มาเผาจนสลายตัวหมด: <strong>CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g)</strong> หากปฏิกิริยานี้มีผลได้ร้อยละ 75% จะเก็บแก๊ส CO<sub>2</sub> ได้กี่ dm<sup>3</sup> ที่ STP?</p>
      <div class="ch6-solution-body" id="ch6SolYield">
        <div class="ch6-sol-step">1. หามวลและโมลของ CaCO<sub>3</sub> บริสุทธิ์: &nbsp; มวลบริสุทธิ์ = 250 × <span class="ch6-frac"><span class="ch6-num">80</span><span class="ch6-den">100</span></span> = 200 g ⇒ n(CaCO<sub>3</sub>) = 200 ÷ 100 = <strong>2.0 mol</strong></div>
        <div class="ch6-sol-step">2. หาปริมาตร CO<sub>2</sub> ตามทฤษฎี (อัตราส่วน 1 : 1): &nbsp; n(CO<sub>2</sub>) = 2.0 mol ⇒ V<sub>ทฤษฎี</sub> = 2.0 × 22.4 = <strong>44.8 dm<sup>3</sup></strong></div>
        <div class="ch6-sol-step">3. คิดผลได้จริงที่ 75% Yield: &nbsp; V<sub>จริง</sub> = 44.8 × <span class="ch6-frac"><span class="ch6-num">75</span><span class="ch6-den">100</span></span> = <strong>33.6 dm<sup>3</sup></strong></div>
      </div>
    </div>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== HELPER ====================
function ch6ToggleSolution(btn, bodyId) {
  const body = document.getElementById(bodyId);
  if (!body) return;
  const isOpen = body.classList.toggle('open');
  btn.textContent = isOpen ? '🙈 ซ่อนวิธีทำ' : '👁️ แสดงวิธีทำ';
}

// ==================== REGISTER CHAPTER 6 ====================
registerChapter({
  id: 'ch6',
  subNavHtml: CH6_SUBNAV_HTML,
  contentHtml: CH6_HTML,
  init() {
    injectChapter6Styles();
  }
});