// ==================== CHAPTER 7: GASES (A-LEVEL EDITION — CONCISE & FORMULA-FOCUSED) ====================
const CH7_EXTRA_CSS = `
  /* Typography & Chemical Formula Polish */
  #view-ch7 p, #view-ch7 li {
    line-height: 1.72;
  }
  #view-ch7 em {
    font-style: normal;
  }
  #view-ch7 sup, #view-ch7 sub {
    line-height: 0;
    font-size: 0.74em;
  }
  #view-ch7 h4 {
    margin: 22px 0 10px;
    padding-bottom: 5px;
    border-bottom: 1.5px solid #e2e8f0;
    color: #0f5e4b;
    font-size: 1.02rem;
  }
  #view-ch7 h4:first-of-type {
    margin-top: 8px;
  }

  /* Pure HTML/CSS Inline Fraction (Clean Sans-Serif) */
  .ch7-frac {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: middle;
    margin: 2px 5px;
    line-height: 1.32;
    font-size: 0.94em;
    font-weight: 600;
  }
  .ch7-frac .ch7-num {
    padding: 0 7px 3px;
    border-bottom: 1.5px solid currentColor;
    text-align: center;
  }
  .ch7-frac .ch7-den {
    padding: 3px 7px 0;
    text-align: center;
  }

  /* Clean Inline Square Root (Single-line & Tall Fraction) */
  .ch7-sqrt-inline {
    display: inline-flex;
    align-items: baseline;
    font-weight: 600;
    margin: 0 2px;
  }
  .ch7-sqrt-inline .ch7-rad-bar {
    border-top: 1.5px solid currentColor;
    padding: 0 3px;
    margin-left: -1px;
  }
  .ch7-sqrt-tall {
    display: inline-flex;
    align-items: stretch;
    vertical-align: middle;
    margin: 2px 5px;
  }
  .ch7-sqrt-svg {
    width: 13px;
    height: auto;
    flex-shrink: 0;
    display: block;
    color: inherit;
  }
  .ch7-sqrt-body {
    border-top: 1.6px solid currentColor;
    padding: 3px 5px 0 2px;
    display: inline-flex;
    align-items: center;
  }

  /* Formula Box: Clean Font, No Italics, Generous Spacing */
  .ch7-eq-box {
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
  .ch7-eq-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    line-height: 1.9;
    padding-bottom: 14px;
    border-bottom: 1px dashed #dde5ed;
  }
  .ch7-eq-row:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }
  .ch7-eq-row.highlight {
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    border-radius: 8px;
    padding: 12px 14px;
  }

  /* Formula Cards */
  .ch7-formula-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(235px, 1fr));
    gap: 14px;
    margin: 12px 0 16px;
  }
  .ch7-fcard {
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-top: 4px solid #188C6F;
    border-radius: 10px;
    padding: 14px 16px;
  }
  .ch7-fcard.blue   { border-top-color: #2563eb; }
  .ch7-fcard.amber  { border-top-color: #d97706; }
  .ch7-fcard.purple { border-top-color: #7c3aed; }
  .ch7-fcard h5 {
    margin: 0 0 8px;
    font-size: 0.95rem;
    color: #0f172a;
  }
  .ch7-fcard .ch7-fmain {
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, -apple-system, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 0.97rem;
    font-weight: 700;
    color: #0f5e4b;
    margin: 10px 0 12px;
    line-height: 1.9;
  }
  .ch7-fcard p, .ch7-fcard li {
    margin: 4px 0 0;
    font-size: 0.86rem;
    color: #334155;
  }
  .ch7-fcard ul {
    margin: 6px 0 0;
    padding-left: 18px;
  }

  /* Collapsible Worked Example */
  .ch7-work-box {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 10px;
    padding: 14px 18px;
    margin: 14px 0;
  }
  .ch7-work-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ch7-work-title {
    font-size: 0.94rem;
    font-weight: 700;
    color: #0f5e4b;
  }
  .ch7-toggle-btn {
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
  .ch7-toggle-btn:hover {
    background: #188C6F;
    color: #ffffff;
  }
  .ch7-solution-body {
    display: none;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1.5px dashed #cbd5e1;
    font-size: 0.91rem;
    color: #1e293b;
  }
  .ch7-solution-body.open {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ch7-sol-step {
    line-height: 1.9;
  }
`;

function injectChapter7Styles() {
  if (document.getElementById('ch7-extra-styles')) return;
  const style = document.createElement('style');
  style.id = 'ch7-extra-styles';
  style.textContent = CH7_EXTRA_CSS;
  document.head.appendChild(style);
}

const CH7_RAD_SVG = `<svg class="ch7-sqrt-svg" viewBox="0 0 14 40" preserveAspectRatio="none" aria-hidden="true"><path d="M 1 24 L 4.5 22 L 7.5 38 L 13.5 1" fill="none" stroke="currentColor" stroke-width="1.7" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg>`;

const CH7_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch7">
  <a href="#sec-ch7-laws" onclick="closeSidebarMobile()">7.1 กฎของแก๊สและหน่วยสำคัญ</a>
  <a href="#sec-ch7-ideal" onclick="closeSidebarMobile()">7.2 กฎแก๊สอุดมคติและความดันย่อย</a>
  <a href="#sec-ch7-kinetic" onclick="closeSidebarMobile()">7.3 ทฤษฎีจลน์และการแพร่ของแก๊ส</a>
  <a href="#sec-ch7-app" onclick="closeSidebarMobile()">7.4 การประยุกต์ใช้ความรู้เรื่องแก๊ส</a>
</nav>
`;

const CH7_HTML = `
<!-- ==================== CHAPTER 7: GASES ==================== -->
<div id="view-ch7" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">เคมี ม.5 • บทที่ 7 (เข้มข้นระดับ A-Level)</span>
    <h2>แก๊สและสมบัติของแก๊ส (Gases and Properties of Gases)</h2>
    <p>สรุปกระชับเน้นสูตรและแนวคิดหลัก: <strong>กฎของแก๊สและกฎรวมแก๊ส</strong>, <strong>กฎแก๊สอุดมคติและความดันย่อยของดอลตัน</strong>, <strong>ทฤษฎีจลน์และกฎการแพร่ของเกรแฮม</strong> พร้อมการประยุกต์ใช้</p>
  </section>

  <!-- ==================== 7.1 GAS LAWS ==================== -->
  <section class="card" id="sec-ch7-laws">
    <div class="section-title">
      <div class="section-num">7.1</div>
      <h3>ความสัมพันธ์ระหว่าง P, V, T และ n (กฎของแก๊ส)</h3>
    </div>

    <h4>1. หน่วยสำคัญที่ต้องแปลงก่อนคำนวณเสมอ</h4>
    <div class="ch7-eq-box">
      <div class="ch7-eq-row">
        <span>• <strong>ความดัน (P):</strong></span>
        <span><strong>1 atm = 760 mmHg = 760 torr = 101,325 Pa ≈ 1.013 bar</strong></span>
      </div>
      <div class="ch7-eq-row">
        <span>• <strong>อุณหภูมิเคลวิน (T):</strong></span>
        <span><strong>T (K) = t (°C) + 273</strong></span>
        <span class="pill amber">ห้ามใช้หน่วย °C แทนค่าในสูตรเด็ดขาด</span>
      </div>
      <div class="ch7-eq-row">
        <span>• <strong>ปริมาตร (V):</strong></span>
        <span><strong>1 dm<sup>3</sup> = 1 L = 1,000 cm<sup>3</sup> = 1,000 mL</strong></span>
        <span>(ที่ STP: 0 °C หรือ 273 K, 1 atm แก๊ส 1 mol มีปริมาตร 22.4 dm<sup>3</sup>)</span>
      </div>
    </div>

    <h4>2. กฎของแก๊สย่อย และ กฎรวมแก๊ส</h4>
    <div class="ch7-formula-grid">
      <div class="ch7-fcard">
        <h5>กฎของบอยล์ (Boyle's Law)</h5>
        <div class="ch7-fmain">P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub></div>
        <p>เมื่อ <strong>T, n คงที่</strong> → ความดันแปรผกผันกับปริมาตร (P ∝ 1/V)</p>
      </div>
      <div class="ch7-fcard blue">
        <h5>กฎของชาร์ล (Charles's Law)</h5>
        <div class="ch7-fmain">
          <span class="ch7-frac"><span class="ch7-num">V<sub>1</sub></span><span class="ch7-den">T<sub>1</sub></span></span>
          =
          <span class="ch7-frac"><span class="ch7-num">V<sub>2</sub></span><span class="ch7-den">T<sub>2</sub></span></span>
        </div>
        <p>เมื่อ <strong>P, n คงที่</strong> → ปริมาตรแปรผันตรงกับอุณหภูมิเคลวิน (V ∝ T)</p>
      </div>
      <div class="ch7-fcard amber">
        <h5>กฎของเกย์–ลูสแซก (Gay-Lussac)</h5>
        <div class="ch7-fmain">
          <span class="ch7-frac"><span class="ch7-num">P<sub>1</sub></span><span class="ch7-den">T<sub>1</sub></span></span>
          =
          <span class="ch7-frac"><span class="ch7-num">P<sub>2</sub></span><span class="ch7-den">T<sub>2</sub></span></span>
        </div>
        <p>เมื่อ <strong>V, n คงที่</strong> → ความดันแปรผันตรงกับอุณหภูมิเคลวิน (P ∝ T)</p>
      </div>
      <div class="ch7-fcard purple">
        <h5>กฎของอาโวกาโดร (Avogadro)</h5>
        <div class="ch7-fmain">
          <span class="ch7-frac"><span class="ch7-num">V<sub>1</sub></span><span class="ch7-den">n<sub>1</sub></span></span>
          =
          <span class="ch7-frac"><span class="ch7-num">V<sub>2</sub></span><span class="ch7-den">n<sub>2</sub></span></span>
        </div>
        <p>เมื่อ <strong>P, T คงที่</strong> → ปริมาตรแปรผันตรงกับจำนวนโมลแก๊ส (V ∝ n)</p>
      </div>
    </div>

    <div class="ch7-eq-box">
      <div class="ch7-eq-row highlight">
        <span>🔑 <strong>กฎรวมแก๊ส (Combined Gas Law):</strong></span>
        <span class="ch7-frac"><span class="ch7-num">P<sub>1</sub>V<sub>1</sub></span><span class="ch7-den">T<sub>1</sub></span></span>
        <span>=</span>
        <span class="ch7-frac"><span class="ch7-num">P<sub>2</sub>V<sub>2</sub></span><span class="ch7-den">T<sub>2</sub></span></span>
        <span class="pill green">ใช้เมื่อจำนวนโมล (n) คงที่</span>
      </div>
      <div class="ch7-eq-row">
        <span>• <strong>รูปทั่วไปเมื่อเปลี่ยนครบทุกตัวแปร (รวมรั่วไหล/เติมแก๊สเพิ่ม):</strong></span>
        <span class="ch7-frac"><span class="ch7-num">P<sub>1</sub>V<sub>1</sub></span><span class="ch7-den">n<sub>1</sub>T<sub>1</sub></span></span>
        <span>=</span>
        <span class="ch7-frac"><span class="ch7-num">P<sub>2</sub>V<sub>2</sub></span><span class="ch7-den">n<sub>2</sub>T<sub>2</sub></span></span>
        <span>(ตัดตัวแปรที่คงที่ทิ้งได้เลย)</span>
      </div>
    </div>

    <div class="ch7-work-box">
      <div class="ch7-work-header">
        <div class="ch7-work-title">🧮 ตัวอย่าง A-Level 7.1: กฎรวมแก๊สและการแปลงหน่วย</div>
        <button type="button" class="ch7-toggle-btn" onclick="ch7ToggleSolution(this, 'ch7SolLaw')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">ลูกโป่งบรรจุแก๊สฮีเลียมปริมาตร 3.0 dm<sup>3</sup> ที่อุณหภูมิ 27 °C และความดัน 760 mmHg เมื่อลอยขึ้นสู่ที่สูงซึ่งมีอุณหภูมิ −33 °C และความดันลดลงเหลือ 0.40 atm ลูกโป่งจะมีปริมาตรใหม่กี่ dm<sup>3</sup>?</p>
      <div class="ch7-solution-body" id="ch7SolLaw">
        <div class="ch7-sol-step">1. แปลงหน่วยให้สอดคล้องกัน:<br>
          • สภาวะเริ่มต้น: P<sub>1</sub> = 760 mmHg = <strong>1.0 atm</strong>, V<sub>1</sub> = 3.0 dm<sup>3</sup>, T<sub>1</sub> = 27 + 273 = <strong>300 K</strong><br>
          • สภาวะใหม่: P<sub>2</sub> = <strong>0.40 atm</strong>, T<sub>2</sub> = −33 + 273 = <strong>240 K</strong>
        </div>
        <div class="ch7-sol-step">2. แทนค่าในกฎรวมแก๊ส: &nbsp;
          <span class="ch7-frac"><span class="ch7-num">1.0 × 3.0</span><span class="ch7-den">300</span></span>
          =
          <span class="ch7-frac"><span class="ch7-num">0.40 × V<sub>2</sub></span><span class="ch7-den">240</span></span>
        </div>
        <div class="ch7-sol-step">3. แก้สมการหา V<sub>2</sub>: &nbsp; V<sub>2</sub> = <span class="ch7-frac"><span class="ch7-num">1.0 × 3.0 × 240</span><span class="ch7-den">300 × 0.40</span></span> = <span class="ch7-frac"><span class="ch7-num">720</span><span class="ch7-den">120</span></span> = <strong>6.0 dm<sup>3</sup></strong></div>
      </div>
    </div>
  </section>

  <!-- ==================== 7.2 IDEAL GAS & DALTON'S LAW ==================== -->
  <section class="card" id="sec-ch7-ideal">
    <div class="section-title">
      <div class="section-num">7.2</div>
      <h3>กฎแก๊สอุดมคติและความดันย่อย (Ideal Gas &amp; Dalton's Law)</h3>
    </div>

    <h4>1. กฎแก๊สอุดมคติ มวลต่อโมล และความหนาแน่นของแก๊ส</h4>
    <div class="ch7-eq-box">
      <div class="ch7-eq-row highlight">
        <span>🔑 <strong>กฎแก๊สอุดมคติ (Ideal Gas Law):</strong></span>
        <span><strong>PV = nRT</strong></span>
        <span>โดย <strong>R = 0.0821 dm<sup>3</sup>·atm·mol<sup>−1</sup>·K<sup>−1</sup></strong> (ใช้ P เป็น atm, V เป็น dm<sup>3</sup>, T เป็น K)</span>
      </div>
      <div class="ch7-eq-row">
        <span>• <strong>เชื่อมมวลและมวลต่อโมล:</strong></span>
        <span><strong>PV</strong> =</span>
        <span class="ch7-frac"><span class="ch7-num">g</span><span class="ch7-den">MW</span></span>
        <span><strong>RT</strong></span>
        <span>&nbsp;|&nbsp; <strong>สูตรความหนาแน่นแก๊ส (A-Level):</strong></span>
        <span><strong>P · MW = dRT</strong></span>
        <span class="pill blue">d มีหน่วย g/dm<sup>3</sup></span>
      </div>
    </div>

    <h4>2. กฎความดันย่อยของดอลตัน (Dalton's Law of Partial Pressures)</h4>
    <div class="ch7-eq-box">
      <div class="ch7-eq-row">
        <span>• <strong>แก๊สผสมที่ไม่ทำปฏิกิริยากัน:</strong></span>
        <span><strong>P<sub>รวม</sub> = P<sub>1</sub> + P<sub>2</sub> + P<sub>3</sub> + ...</strong></span>
        <span>และ <strong>P<sub>i</sub> = X<sub>i</sub> · P<sub>รวม</sub></strong> (โดย X<sub>i</sub> = n<sub>i</sub> / n<sub>รวม</sub> คือเศษส่วนโมล)</span>
      </div>
      <div class="ch7-eq-row">
        <span>• <strong>การเก็บแก๊สเหนือน้ำ:</strong></span>
        <span><strong>P<sub>แก๊สแห้ง</sub> = P<sub>รวม</sub> − P<sub>ไอน้ำ</sub></strong></span>
        <span class="pill amber">ต้องลบความดันไอน้ำออกก่อนคำนวณโมลแก๊สเสมอ</span>
      </div>
      <div class="ch7-eq-row highlight">
        <span>⚡ <strong>โจทย์เปิดวาล์วเชื่อมถังแก๊ส (A-Level — T คงที่, ไม่เกิดปฏิกิริยา):</strong></span>
        <span><strong>P<sub>รวม</sub>V<sub>รวม</sub> = P<sub>1</sub>V<sub>1</sub> + P<sub>2</sub>V<sub>2</sub> + ...</strong></span>
        <span>&nbsp;|&nbsp; ความดันย่อยหลังเปิดวาล์ว: <strong>P<sub>ย่อย</sub></strong> = <span class="ch7-frac"><span class="ch7-num">P<sub>เดิม</sub>V<sub>เดิม</sub></span><span class="ch7-den">V<sub>รวม</sub></span></span></span>
      </div>
    </div>

    <div class="ch7-work-box">
      <div class="ch7-work-header">
        <div class="ch7-work-title">🧮 ตัวอย่าง A-Level 7.2: หามวลต่อโมลจากความหนาแน่นแก๊ส (P · MW = dRT)</div>
        <button type="button" class="ch7-toggle-btn" onclick="ch7ToggleSolution(this, 'ch7SolDens')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">แก๊สไม่ทราบชนิดหนึ่งมีความหนาแน่น 1.10 g/dm<sup>3</sup> ที่อุณหภูมิ 127 °C และความดัน 0.821 atm จงหามวลต่อโมล (MW) ของแก๊สชนิดนี้ (กำหนด R = 0.0821)</p>
      <div class="ch7-solution-body" id="ch7SolDens">
        <div class="ch7-sol-step">1. แปลงอุณหภูมิเป็นเคลวิน: &nbsp; T = 127 + 273 = <strong>400 K</strong></div>
        <div class="ch7-sol-step">2. แทนค่าในสูตร <strong>P · MW = dRT</strong>: &nbsp;
          MW = <span class="ch7-frac"><span class="ch7-num">dRT</span><span class="ch7-den">P</span></span>
          = <span class="ch7-frac"><span class="ch7-num">1.10 × 0.0821 × 400</span><span class="ch7-den">0.821</span></span>
          = 1.10 × 0.1 × 400 = <strong>44.0 g/mol</strong>
        </div>
      </div>
    </div>

    <div class="ch7-work-box">
      <div class="ch7-work-header">
        <div class="ch7-work-title">🧮 ตัวอย่าง A-Level 7.3: เปิดวาล์วเชื่อมถังแก๊ส 2 ใบ และความดันย่อย</div>
        <button type="button" class="ch7-toggle-btn" onclick="ch7ToggleSolution(this, 'ch7SolValve')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">ถัง A ปริมาตร 2.0 dm<sup>3</sup> บรรจุแก๊ส N<sub>2</sub> ความดัน 4.5 atm ต่อท่อปิดวาล์วไว้กับถัง B ปริมาตร 3.0 dm<sup>3</sup> บรรจุแก๊ส O<sub>2</sub> ความดัน 2.0 atm ที่อุณหภูมิคงที่ เมื่อเปิดวาล์วให้แก๊สผสมกัน (ไม่คิดปริมาตรท่อ) จงหาความดันย่อยของแต่ละแก๊ส ความดันรวม และเศษส่วนโมลของ N<sub>2</sub></p>
      <div class="ch7-solution-body" id="ch7SolValve">
        <div class="ch7-sol-step">1. หาปริมาตรรวมหลังเปิดวาล์ว: &nbsp; V<sub>รวม</sub> = 2.0 + 3.0 = <strong>5.0 dm<sup>3</sup></strong></div>
        <div class="ch7-sol-step">2. หาความดันย่อยของแต่ละแก๊สด้วยกฎบอยล์ (P<sub>ย่อย</sub> = P<sub>เดิม</sub>V<sub>เดิม</sub> ÷ V<sub>รวม</sub>):<br>
          • P(N<sub>2</sub>) = <span class="ch7-frac"><span class="ch7-num">4.5 × 2.0</span><span class="ch7-den">5.0</span></span> = <strong>1.8 atm</strong><br>
          • P(O<sub>2</sub>) = <span class="ch7-frac"><span class="ch7-num">2.0 × 3.0</span><span class="ch7-den">5.0</span></span> = <strong>1.2 atm</strong>
        </div>
        <div class="ch7-sol-step">3. หาความดันรวมและเศษส่วนโมล:<br>
          • P<sub>รวม</sub> = 1.8 + 1.2 = <strong>3.0 atm</strong><br>
          • X(N<sub>2</sub>) = <span class="ch7-frac"><span class="ch7-num">P(N<sub>2</sub>)</span><span class="ch7-den">P<sub>รวม</sub></span></span> = <span class="ch7-frac"><span class="ch7-num">1.8</span><span class="ch7-den">3.0</span></span> = <strong>0.60</strong>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== 7.3 KINETIC THEORY & DIFFUSION ==================== -->
  <section class="card" id="sec-ch7-kinetic">
    <div class="section-title">
      <div class="section-num">7.3</div>
      <h3>ทฤษฎีจลน์และการแพร่ของแก๊ส (Kinetic Theory &amp; Graham's Law)</h3>
    </div>

    <div class="ch7-formula-grid">
      <div class="ch7-fcard">
        <h5>หลักสำคัญของทฤษฎีจลน์แก๊ส</h5>
        <ul>
          <li>โมเลกุลแก๊สมีขนาดเล็กมากเมื่อเทียบกับระยะห่างระหว่างโมเลกุล และไม่มีแรงยึดเหนี่ยวระหว่างกัน (แก๊สอุดมคติ)</li>
          <li><strong>พลังงานจลน์เฉลี่ย (E<sub>k</sub>)</strong> แปรผันตรงกับ <strong>อุณหภูมิเคลวิน (T) เท่านั้น</strong> → ที่ T เดียวกัน แก๊สทุกชนิดมี E<sub>k</sub> เฉลี่ยเท่ากัน แต่แก๊สที่เบากว่าจะเคลื่อนที่เร็วกว่า</li>
        </ul>
      </div>
      <div class="ch7-fcard blue">
        <h5>แก๊สจริง (Real Gas) vs แก๊สอุดมคติ</h5>
        <ul>
          <li>แก๊สจริงมีสมบัติใกล้เคียงแก๊สอุดมคติมากที่สุดที่ <strong>อุณหภูมิสูง ความดันต่ำ</strong> (โมเลกุลอยู่ห่างกันมากและเคลื่อนที่เร็ว แรงดึงดูดจึงแทบไม่มีผล)</li>
          <li>แก๊สโมเลกุลเล็กและไม่มีขั้ว (เช่น He, H<sub>2</sub>) ใกล้เคียงแก๊สอุดมคติมากกว่าแก๊สใหญ่หรือมีขั้ว (เช่น NH<sub>3</sub>, CO<sub>2</sub>)</li>
        </ul>
      </div>
    </div>

    <h4>กฎการแพร่ผ่านของเกรแฮม (Graham's Law of Effusion / Diffusion)</h4>
    <p>ที่อุณหภูมิและความดันเดียวกัน อัตราการแพร่ (r) ของแก๊สจะ <strong>แปรผกผันกับรากที่สองของมวลต่อโมล (MW)</strong> หรือความหนาแน่น (d):</p>

    <div class="ch7-eq-box">
      <div class="ch7-eq-row highlight">
        <span>🔑 <strong>สูตรกฎของเกรแฮม (ครบทุกรูปที่ออกสอบ):</strong></span>
        <span class="ch7-frac"><span class="ch7-num">r<sub>1</sub></span><span class="ch7-den">r<sub>2</sub></span></span>
        <span>=</span>
        <span class="ch7-frac"><span class="ch7-num">s<sub>1</sub></span><span class="ch7-den">s<sub>2</sub></span></span>
        <span>=</span>
        <span class="ch7-frac"><span class="ch7-num">t<sub>2</sub></span><span class="ch7-den">t<sub>1</sub></span></span>
        <span>=</span>
        <span class="ch7-sqrt-tall">${CH7_RAD_SVG}<span class="ch7-sqrt-body"><span class="ch7-frac"><span class="ch7-num">MW<sub>2</sub></span><span class="ch7-den">MW<sub>1</sub></span></span></span></span>
        <span>=</span>
        <span class="ch7-sqrt-tall">${CH7_RAD_SVG}<span class="ch7-sqrt-body"><span class="ch7-frac"><span class="ch7-num">d<sub>2</sub></span><span class="ch7-den">d<sub>1</sub></span></span></span></span>
      </div>
      <div class="ch7-eq-row">
        <span>• <strong>จุดระวังเรื่องเวลา (t):</strong></span>
        <span>ระยะทาง (s) ใช้เวลาเท่ากันจึงอยู่ฝั่งเดียวกับ r &nbsp;|&nbsp; ส่วน <strong>เวลาที่ใช้แพร่ระยะทางเท่ากัน (t) จะกลับเศษส่วน</strong> เพราะแก๊สที่หนักกว่าแพร่ช้ากว่าและใช้เวลานานกว่า (t ∝ <span class="ch7-sqrt-inline">√<span class="ch7-rad-bar">MW</span></span>)</span>
      </div>
    </div>

    <div class="ch7-work-box">
      <div class="ch7-work-header">
        <div class="ch7-work-title">🧮 ตัวอย่าง A-Level 7.4: หาจุดที่แก๊ส 2 ชนิดแพร่มาพบกันในหลอดแก้ว</div>
        <button type="button" class="ch7-toggle-btn" onclick="ch7ToggleSolution(this, 'ch7SolGraham')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">ปล่อยแก๊ส CH<sub>4</sub> (MW = 16) และแก๊ส SO<sub>2</sub> (MW = 64) พร้อมกันจากปลายทั้งสองด้านของหลอดแก้วยาว 90 cm ที่อุณหภูมิและความดันเดียวกัน แก๊สทั้งสองจะเคลื่อนที่มาพบกันที่ระยะห่างจากปลายฝั่ง CH<sub>4</sub> กี่ cm?</p>
      <div class="ch7-solution-body" id="ch7SolGraham">
        <div class="ch7-sol-step">1. หาอัตราส่วนระยะทางที่แก๊สแต่ละชนิดแพร่ได้ในเวลาเท่ากัน:</div>
        <div class="ch7-sol-step">
          <span class="ch7-frac"><span class="ch7-num">s(CH<sub>4</sub>)</span><span class="ch7-den">s(SO<sub>2</sub>)</span></span>
          =
          <span class="ch7-sqrt-tall">${CH7_RAD_SVG}<span class="ch7-sqrt-body"><span class="ch7-frac"><span class="ch7-num">MW(SO<sub>2</sub>)</span><span class="ch7-den">MW(CH<sub>4</sub>)</span></span></span></span>
          =
          <span class="ch7-sqrt-tall">${CH7_RAD_SVG}<span class="ch7-sqrt-body"><span class="ch7-frac"><span class="ch7-num">64</span><span class="ch7-den">16</span></span></span></span>
          = <span class="ch7-sqrt-inline">√<span class="ch7-rad-bar">4</span></span> = <strong>2</strong>
        </div>
        <div class="ch7-sol-step">2. ให้ระยะทางจากฝั่ง CH<sub>4</sub> เท่ากับ x cm จะได้ระยะทางจากฝั่ง SO<sub>2</sub> เท่ากับ (90 − x) cm:</div>
        <div class="ch7-sol-step">
          <span class="ch7-frac"><span class="ch7-num">x</span><span class="ch7-den">90 − x</span></span> = 2 &nbsp;⇒&nbsp; x = 180 − 2x &nbsp;⇒&nbsp; 3x = 180 &nbsp;⇒&nbsp; x = <strong>60 cm</strong>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== 7.4 APPLICATIONS ==================== -->
  <section class="card" id="sec-ch7-app">
    <div class="section-title">
      <div class="section-num">7.4</div>
      <h3>การประยุกต์ใช้ความรู้เกี่ยวกับแก๊สและสมบัติของแก๊ส</h3>
    </div>

    <div class="ch7-formula-grid">
      <div class="ch7-fcard">
        <h5>🚗 ถุงลมนิรภัย (Airbag)</h5>
        <p>ใช้ปฏิกิริยาสลายตัวของโซเดียมเอไซด์อย่างรวดเร็ว: <strong>2NaN<sub>3</sub>(s) → 2Na(s) + 3N<sub>2</sub>(g)</strong> ได้แก๊ส N<sub>2</sub> จำนวนมากพองตัวทันทีตาม <strong>กฎอาโวกาโดร (n↑ → V↑)</strong></p>
      </div>
      <div class="ch7-fcard blue">
        <h5>🎈 บอลลูนอากาศร้อน</h5>
        <p>เผาอากาศในบอลลูนให้อุณหภูมิสูงขึ้น (T↑) อากาศขยายตัวและไหลออกบางส่วนตาม <strong>กฎของชาร์ล</strong> ทำให้ความหนาแน่นอากาศภายในต่ำกว่าภายนอก (d↓) จึงลอยขึ้น</p>
      </div>
      <div class="ch7-fcard amber">
        <h5>🤿 การหายใจและการดำน้ำ</h5>
        <p>อาศัย <strong>กฎของบอยล์ (P ∝ 1/V)</strong>: หายใจเข้าช่องอกขยาย (V↑, P↓) อากาศจึงไหลเข้าปอด ส่วนนักดำน้ำต้องค่อยๆ ขึ้นสู่ผิวน้ำและไม่กลั้นหายใจเพื่อป้องกันแก๊สในปอดขยายตัวฉับพลันเมื่อความดันน้ำลดลง</p>
      </div>
      <div class="ch7-fcard purple">
        <h5>🧊 การอัดแก๊สและน้ำแข็งแห้ง</h5>
        <p>เพิ่มความดันสูงและลดอุณหภูมิ (T↓, P↑) ทำให้แก๊สควบแน่นเป็นของเหลวเพื่อบรรจุในถัง (เช่น แก๊สหุงต้ม LPG) หรือลดความดันของเหลว CO<sub>2</sub> อย่างรวดเร็วให้กลายเป็น <strong>น้ำแข็งแห้ง CO<sub>2</sub>(s)</strong></p>
      </div>
    </div>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== HELPER ====================
function ch7ToggleSolution(btn, bodyId) {
  const body = document.getElementById(bodyId);
  if (!body) return;
  const isOpen = body.classList.toggle('open');
  btn.textContent = isOpen ? '🙈 ซ่อนวิธีทำ' : '👁️ แสดงวิธีทำ';
}

// ==================== REGISTER CHAPTER 7 ====================
registerChapter({
  id: 'ch7',
  subNavHtml: CH7_SUBNAV_HTML,
  contentHtml: CH7_HTML,
  init() {
    injectChapter7Styles();
  }
});