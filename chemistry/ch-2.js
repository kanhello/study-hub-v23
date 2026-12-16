// ==================== CHAPTER 2: PLUG-AND-PLAY MODULE ====================
const CH2_EXTRA_CSS = `
  /* Orbital Box Diagram */
  .ch2-orb-panel {
    background: #ffffff;
    border: 1px solid #dce7e3;
    border-radius: 10px;
    padding: 14px 16px;
  }
  .ch2-orb-title {
    font-size: 0.88rem;
    font-weight: 700;
    color: var(--primary-dark, #0f5e4b);
    margin-bottom: 12px;
  }
  .ch2-orb-wrap {
    display: flex;
    flex-wrap: wrap;
    gap: 18px 22px;
    align-items: flex-end;
  }
  .ch2-orb-group {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }
  .ch2-orb-boxes {
    display: inline-flex;
    gap: 4px;
  }
  .ch2-orb-box {
    width: 40px;
    height: 40px;
    border: 2px solid #cbd5e1;
    border-radius: 6px;
    background: #f8fafc;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.12s ease;
  }
  .ch2-orb-box.paired {
    border-color: #188C6F;
    background: #ecfdf5;
  }
  .ch2-orb-box.single {
    border-color: #d97706;
    background: #fffbeb;
  }
  .ch2-orb-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.84rem;
    font-weight: 700;
    color: #1e293b;
  }
  .ch2-orb-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 12px;
    padding-top: 10px;
    border-top: 1px dashed #dce7e3;
    font-size: 0.8rem;
    color: #475569;
  }
  .ch2-orb-legend-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .ch2-orb-dot {
    width: 12px;
    height: 12px;
    border-radius: 3px;
    border: 2px solid #cbd5e1;
    background: #f8fafc;
    display: inline-block;
  }
  .ch2-orb-dot.paired { border-color: #188C6F; background: #ecfdf5; }
  .ch2-orb-dot.single { border-color: #d97706; background: #fffbeb; }

  /* Real Interactive Periodic Table */
  .pt-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 12px;
  }
  .pt-mode-btns {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  .pt-mode-btn {
    padding: 6px 12px;
    border-radius: 8px;
    border: 1.5px solid #cbd5e1;
    background: #ffffff;
    color: #334155;
    font-family: inherit;
    font-size: 0.84rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s ease;
  }
  .pt-mode-btn.active {
    background: #188C6F;
    border-color: #188C6F;
    color: #ffffff;
  }
  .pt-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 12px;
    margin-bottom: 12px;
    font-size: 0.78rem;
    color: #334155;
  }
  .pt-legend-item {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-weight: 600;
  }
  .pt-swatch {
    width: 13px;
    height: 13px;
    border-radius: 3px;
    border: 1.5px solid rgba(15, 23, 42, 0.2);
    display: inline-block;
  }
  .pt-scroll-wrap {
    overflow-x: auto;
    padding-bottom: 6px;
  }
  .pt-grid {
    display: grid;
    grid-template-columns: 28px repeat(18, minmax(38px, 1fr));
    gap: 3px;
    min-width: 760px;
    user-select: none;
  }
  .pt-col-head {
    text-align: center;
    font-size: 0.7rem;
    font-weight: 700;
    color: #475569;
    line-height: 1.15;
    padding-bottom: 4px;
  }
  .pt-col-head small {
    display: block;
    font-weight: 600;
    color: #0f5e4b;
    font-size: 0.66rem;
  }
  .pt-row-head {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.74rem;
    font-weight: 700;
    color: #64748b;
  }
  .pt-cell {
    position: relative;
    border: 1.5px solid rgba(15, 23, 42, 0.15);
    border-radius: 5px;
    padding: 3px 2px;
    min-height: 44px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: transform 0.12s ease, box-shadow 0.12s ease, border-color 0.12s ease;
    font-family: inherit;
    color: #0f172a;
  }
  .pt-cell:hover {
    transform: translateY(-2px) scale(1.05);
    z-index: 4;
    box-shadow: 0 4px 10px rgba(15, 23, 42, 0.18);
    border-color: #0f172a;
  }
  .pt-cell.selected {
    border: 2.5px solid #0f172a;
    box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #188C6F;
    z-index: 5;
  }
  .pt-cell .pt-z {
    position: absolute;
    top: 2px;
    left: 3px;
    font-size: 0.58rem;
    font-weight: 700;
    font-family: 'JetBrains Mono', monospace;
    opacity: 0.78;
  }
  .pt-cell .pt-sym {
    font-size: 0.92rem;
    font-weight: 700;
    margin-top: 6px;
    line-height: 1;
  }
  .pt-placeholder {
    border: 1.5px dashed #94a3b8;
    border-radius: 5px;
    background: #f8fafc;
    color: #475569;
    font-size: 0.65rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 2px;
  }
  .pt-series-label {
    grid-column: 1 / span 4;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-right: 8px;
    font-size: 0.76rem;
    font-weight: 700;
    color: #475569;
  }
  .pt-gap-row {
    grid-column: 1 / -1;
    height: 8px;
  }

  /* Group color palette */
  .pt-cat-alkali     { background: #fee2e2; border-color: #f87171; }
  .pt-cat-alkaline   { background: #ffedd5; border-color: #fb923c; }
  .pt-cat-transition { background: #dbeafe; border-color: #60a5fa; }
  .pt-cat-postmetal  { background: #e0f2fe; border-color: #38bdf8; }
  .pt-cat-metalloid  { background: #ccfbf1; border-color: #14b8a6; }
  .pt-cat-nonmetal   { background: #fef9c3; border-color: #facc15; }
  .pt-cat-halogen    { background: #dcfce7; border-color: #4ade80; }
  .pt-cat-noble      { background: #e0e7ff; border-color: #818cf8; }
  .pt-cat-lanthanide { background: #f3e8ff; border-color: #c084fc; }
  .pt-cat-actinide   { background: #fce7f3; border-color: #f472b6; }

  /* Block color palette */
  .pt-blk-s { background: #d1fae5; border-color: #10b981; }
  .pt-blk-p { background: #fef3c7; border-color: #f59e0b; }
  .pt-blk-d { background: #dbeafe; border-color: #3b82f6; }
  .pt-blk-f { background: #f3e8ff; border-color: #8b5cf6; }

  /* IE / EA / EN Concept Cards */
  .ch2-concept-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 14px;
    margin: 14px 0 20px;
  }
  .ch2-concept-card {
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-top: 4px solid #188C6F;
    border-radius: 10px;
    padding: 14px 16px;
  }
  .ch2-concept-card.ea { border-top-color: #0284c7; }
  .ch2-concept-card.en { border-top-color: #dc2626; }
  .ch2-concept-card h5 {
    margin: 0 0 6px;
    font-size: 0.98rem;
    color: #0f172a;
  }
  .ch2-concept-card p {
    margin: 0 0 8px;
    font-size: 0.87rem;
    line-height: 1.55;
    color: #334155;
  }
  .ch2-eq-chip {
    display: inline-block;
    font-family: 'JetBrains Mono', 'IBM Plex Sans Thai', monospace;
    font-size: 0.8rem;
    font-weight: 600;
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    padding: 4px 8px;
    color: #0f172a;
  }

  /* Enlarged Periodic Trends Grid */
  .ch2-trends-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(460px, 1fr));
    gap: 20px;
    margin-top: 14px;
  }
  @media (max-width: 560px) {
    .ch2-trends-grid {
      grid-template-columns: 1fr;
    }
  }
  .ch2-trend-card {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 14px;
    padding: 16px 18px;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .ch2-trend-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ch2-trend-head h5 {
    margin: 0;
    font-size: 1.04rem;
    color: #0f172a;
  }
  .ch2-trend-svg-box {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 8px;
  }
  .ch2-factor-box {
    background: #f7fbf9;
    border-left: 4px solid #188C6F;
    border-radius: 6px;
    padding: 10px 12px;
    font-size: 0.88rem;
    line-height: 1.6;
    color: #1e293b;
  }
  .ch2-factor-box strong.factor-title {
    color: #0f5e4b;
    display: block;
    margin-bottom: 4px;
  }
  .ch2-factor-box ul {
    margin: 0;
    padding-left: 18px;
  }
  .ch2-factor-box li {
    margin-bottom: 3px;
  }
`;

function injectChapter2Styles() {
  if (document.getElementById('ch2-extra-styles')) return;
  const style = document.createElement('style');
  style.id = 'ch2-extra-styles';
  style.textContent = CH2_EXTRA_CSS;
  document.head.appendChild(style);
}

const CH2_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch2">
  <a href="#sec-ch2-bohr" onclick="closeSidebarMobile()">2.1 แบบจำลองอะตอมและสเปกตรัม</a>
  <a href="#sec-ch2-econfig" onclick="closeSidebarMobile()">2.2 การจัดเรียงอิเล็กตรอนในอะตอม</a>
  <a href="#sec-ch2-ptable" onclick="closeSidebarMobile()">2.3 ตารางธาตุและการจำแนกธาตุ</a>
  <a href="#sec-ch2-trends" onclick="closeSidebarMobile()">2.4 แนวโน้มสมบัติตามตารางธาตุ</a>
</nav>
`;

const CH2_HTML = `
<!-- ==================== CHAPTER 2: ATOM & PERIODIC TABLE ==================== -->
<div id="view-ch2" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">เคมี ม.4 • บทที่ 2</span>
    <h2>อะตอมและสมบัติของธาตุ</h2>
    <p>สรุปวิวัฒนาการแบบจำลองอะตอม สัญลักษณ์นิวเคลียร์และสเปกตรัมอะตอม การจัดเรียงอิเล็กตรอนในระดับพลังงานหลัก–ย่อย–ออร์บิทัล ตารางธาตุจริง 118 ธาตุ และแนวโน้มสมบัติของธาตุตามตารางธาตุ</p>
  </section>

  <!-- SECTION 2.1: ATOMIC MODELS & BOHR SPECTRUM -->
  <section class="card" id="sec-ch2-bohr">
    <div class="section-title">
      <div class="section-num">2.1</div>
      <h3>วิวัฒนาการแบบจำลองอะตอม สัญลักษณ์นิวเคลียร์ และสเปกตรัม</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>นักวิทยาศาสตร์</th>
            <th>แนวคิดสำคัญของแบบจำลองอะตอม</th>
            <th>การทดลอง / สิ่งที่ค้นพบ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ดอลตัน (Dalton)</strong></td>
            <td>อะตอมเป็นทรงกลมตันขนาดเล็กที่สุด แบ่งแยกไม่ได้</td>
            <td>อธิบายกฎทรงมวลและกฎสัดส่วนคงที่</td>
          </tr>
          <tr>
            <td><strong>ทอมสัน (Thomson)</strong></td>
            <td>ทรงกลมประจุบวกที่มีอิเล็กตรอนกระจายอยู่ทั่วไปอย่างสม่ำเสมอ</td>
            <td>หลอดรังสีแคโทด (พบอิเล็กตรอน e⁻ และค่า q/m)</td>
          </tr>
          <tr>
            <td><strong>รัทเทอร์ฟอร์ด (Rutherford)</strong></td>
            <td>นิวเคลียสประจุบวกขนาดเล็กมากและหนาแน่นอยู่ตรงกลาง มี e⁻ เคลื่อนที่รอบๆ</td>
            <td>ยิงอนุภาคแอลฟาผ่านแผ่นทองคำบาง</td>
          </tr>
          <tr>
            <td><strong>โบร์ (Bohr)</strong></td>
            <td>อิเล็กตรอนโคจรเป็นวงรอบนิวเคลียสในระดับพลังงานเฉพาะ (n = 1, 2, 3, …)</td>
            <td>เส้นสเปกตรัมอะตอมไฮโดรเจน</td>
          </tr>
          <tr>
            <td><strong>แบบจำลองกลุ่มหมอก</strong></td>
            <td>บอกตำแหน่ง e⁻ แน่นอนไม่ได้ แต่ระบุ <strong>โอกาสในการพบ e⁻ (ออร์บิทัล)</strong></td>
            <td>กลศาสตร์ควอนตัม (ชเรอดิงเงอร์ / ไฮเซนแบร์ก)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="grid-2">
      <div class="mini-card">
        <h5>สัญลักษณ์นิวเคลียร์ (<sup>A</sup><sub>Z</sub>X<sup>q</sup>)</h5>
        <ul>
          <li><strong>เลขอะตอม (Z):</strong> จำนวนโปรตอน (p⁺) ใช้ระบุชนิดของธาตุ</li>
          <li><strong>เลขมวล (A):</strong> ผลรวมโปรตอน + นิวตรอน (p⁺ + n⁰) ดังนั้น n⁰ = A − Z</li>
          <li><strong>ไอโซโทป (Isotope):</strong> p⁺ เท่ากัน (ธาตุเดียวกัน) แต่นิวตรอนต่างกัน</li>
          <li><strong>ไอโซโทน (Isotone):</strong> n⁰ เท่ากัน &nbsp;|&nbsp; <strong>ไอโซบาร์ (Isobar):</strong> เลขมวล A เท่ากัน</li>
        </ul>
      </div>
      <div class="mini-card">
        <h5>สเปกตรัมและพลังงานโฟตอน</h5>
        <ul>
          <li>อิเล็กตรอนเปลี่ยนจากชั้น <strong>ต่ำ → สูง</strong> จะ <strong>ดูดพลังงาน</strong> เท่ากับผลต่างระดับพลังงาน (ΔE)</li>
          <li>อิเล็กตรอนคายพลังงานจากชั้น <strong>สูง → ต่ำ</strong> จะปลดปล่อยแสงที่มีความยาวคลื่นเฉพาะตัว</li>
          <li>ความสัมพันธ์พลังงานคลื่นแม่เหล็กไฟฟ้า: <strong>E = hf = hc / λ</strong> (ΔE มาก → λ สั้น → สีค่อนไปทางม่วง/UV)</li>
        </ul>
      </div>
    </div>

    <div class="sim-panel">
      <div class="tool-title">🌈 เครื่องมือจำลองการเปลี่ยนระดับพลังงานและเส้นสเปกตรัมอะตอมไฮโดรเจน (Bohr Model)</div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
        <button class="btn-sm outline" type="button" onclick="setBohrTransition(3, 2)">n=3→2 (แดง 656 nm)</button>
        <button class="btn-sm outline" type="button" onclick="setBohrTransition(4, 2)">n=4→2 (เขียวฟ้า 486 nm)</button>
        <button class="btn-sm outline" type="button" onclick="setBohrTransition(5, 2)">n=5→2 (น้ำเงิน 434 nm)</button>
        <button class="btn-sm outline" type="button" onclick="setBohrTransition(6, 2)">n=6→2 (ม่วง 410 nm)</button>
        <button class="btn-sm outline" type="button" onclick="setBohrTransition(2, 1)">n=2→1 (ไลแมน UV)</button>
        <button class="btn-sm outline" type="button" onclick="setBohrTransition(1, 3)">n=1→3 (ดูดพลังงาน)</button>
      </div>

      <div class="controls-grid-spacious">
        <div class="control-group">
          <div class="control-header">
            <span>ระดับพลังงานเริ่มต้น (n<sub>i</sub>)</span>
            <span class="val-badge" id="lblBohrNi">n = 3</span>
          </div>
          <div class="slider-row">
            <button class="step-btn" type="button" onclick="stepSlider('bohrNi', -1)">−</button>
            <input type="range" id="bohrNi" min="1" max="6" step="1" value="3" oninput="drawBohrCanvas()" />
            <button class="step-btn" type="button" onclick="stepSlider('bohrNi', 1)">+</button>
          </div>
        </div>

        <div class="control-group">
          <div class="control-header">
            <span>ระดับพลังงานปลายทาง (n<sub>f</sub>)</span>
            <span class="val-badge" id="lblBohrNf">n = 2</span>
          </div>
          <div class="slider-row">
            <button class="step-btn" type="button" onclick="stepSlider('bohrNf', -1)">−</button>
            <input type="range" id="bohrNf" min="1" max="6" step="1" value="2" oninput="drawBohrCanvas()" />
            <button class="step-btn" type="button" onclick="stepSlider('bohrNf', 1)">+</button>
          </div>
        </div>
      </div>

      <div class="svg-stage" style="padding:8px;">
        <canvas id="bohrCanvas" style="width:100%; aspect-ratio: 720 / 340; height:auto; display:block; border-radius:8px; background:#0f172a;"></canvas>
      </div>
      <div class="reading-box" id="bohrReading"></div>
    </div>
  </section>

  <!-- SECTION 2.2: ELECTRON CONFIGURATION -->
  <section class="card" id="sec-ch2-econfig">
    <div class="section-title">
      <div class="section-num">2.2</div>
      <h3>การจัดเรียงอิเล็กตรอนในระดับพลังงานหลัก ระดับย่อย และออร์บิทัล</h3>
    </div>

    <div class="grid-2">
      <div class="mini-card">
        <h5>หลักการเติมอิเล็กตรอน 3 ข้อ</h5>
        <ul>
          <li><strong>หลักเอาฟ์บาว (Aufbau):</strong> เติม e⁻ จากระดับพลังงานย่อยที่ต่ำที่สุดขึ้นไปหาสูง (1s → 2s → 2p → 3s → 3p → 4s → 3d …)</li>
          <li><strong>หลักการกีดกันของเพาลี (Pauli):</strong> 1 ออร์บิทัลบรรจุได้สูงสุด <strong>2 อิเล็กตรอน</strong> และต้องมีสปินตรงข้ามกัน (↑↓)</li>
          <li><strong>กฎของฮุนด์ (Hund):</strong> ในระดับพลังงานย่อยเดียวกัน ต้องบรรจุ e⁻ เดี่ยวสปินขนานกันให้ครบทุกออร์บิทัลก่อนจึงค่อยจับคู่</li>
        </ul>
      </div>
      <div class="mini-card">
        <h5>จุดที่ออกสอบบ่อย (ข้อยกเว้น &amp; ไอออน)</h5>
        <ul>
          <li><strong>บรรจุครึ่ง / บรรจุเต็ม (d⁵, d¹⁰) เสถียรกว่า:</strong> เช่น <strong><sub>24</sub>Cr</strong> เป็น [Ar] 4s¹ 3d⁵ และ <strong><sub>29</sub>Cu</strong> เป็น [Ar] 4s¹ 3d¹⁰</li>
          <li><strong>การเกิดไอออนบวกของทรานซิชัน:</strong> ต้องดึง e⁻ ออกจากชั้น <strong>ns (ชั้นนอกสุด)</strong> ก่อนเสมอ เช่น Fe²⁺ คือ [Ar] 3d⁶</li>
          <li><strong>ระดับพลังงานหลัก (Shell):</strong> จำนวน e⁻ สูงสุดในชั้น n เท่ากับ <strong>2n²</strong> (2, 8, 18, 32)</li>
        </ul>
      </div>
    </div>

    <div class="svg-stage" id="aufbauStage"></div>

    <div class="tool-box" id="ecToolBox">
      <div class="tool-title">⚛️ เครื่องมือจัดเรียงอิเล็กตรอน 118 ธาตุ &amp; ไอออน + แผนภาพออร์บิทัล</div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
        <button class="btn-sm outline" type="button" onclick="setElemPreset(24, 0)">Cr (ข้อยกเว้น d⁵)</button>
        <button class="btn-sm outline" type="button" onclick="setElemPreset(29, 0)">Cu (ข้อยกเว้น d¹⁰)</button>
        <button class="btn-sm outline" type="button" onclick="setElemPreset(26, 2)">Fe²⁺ (ดึง 4s ก่อน)</button>
        <button class="btn-sm outline" type="button" onclick="setElemPreset(26, 3)">Fe³⁺ (3d⁵ เสถียร)</button>
        <button class="btn-sm outline" type="button" onclick="setElemPreset(17, -1)">Cl⁻ (ไอออนลบ)</button>
        <button class="btn-sm outline" type="button" onclick="setElemPreset(11, 1)">Na⁺ (ไอออนบวก)</button>
      </div>

      <div class="kin-grid">
        <div class="field">
          <label for="ecSelect">เลือกธาตุจากรายชื่อ (1–118)</label>
          <select id="ecSelect" onchange="syncElemFromSelect()"></select>
        </div>
        <div class="field">
          <label for="ecZ">เลขอะตอม (Z)</label>
          <input type="number" id="ecZ" min="1" max="118" value="24" oninput="renderElectronConfig()" />
        </div>
        <div class="field">
          <label for="ecCharge">ประจุของไอออน (0 = อะตอมกลาง)</label>
          <input type="number" id="ecCharge" min="-4" max="7" value="0" oninput="renderElectronConfig()" />
        </div>
      </div>

      <div class="conv-result" id="ecResult"></div>
      <div id="ecOrbitalStage" style="margin-top:12px;"></div>
    </div>
  </section>

  <!-- SECTION 2.3: REAL PERIODIC TABLE & CLASSIFICATION -->
  <section class="card" id="sec-ch2-ptable">
    <div class="section-title">
      <div class="section-num">2.3</div>
      <h3>ตารางธาตุและการจำแนกกลุ่มธาตุ (118 ธาตุ)</h3>
    </div>

    <p>คลิกที่ธาตุใดก็ได้ในตารางธาตุเพื่อดูรายละเอียดหมู่ คาบ บล็อก และประเภทของธาตุ หรือสลับมุมมองระหว่าง <strong>แยกตามกลุ่มธาตุ</strong> กับ <strong>แยกตามบล็อก (s, p, d, f)</strong>:</p>

    <div class="sim-panel">
      <div class="pt-toolbar">
        <div class="tool-title" style="margin:0;">🧪 ตารางธาตุสมัยใหม่ (คลิกธาตุเพื่อสำรวจ)</div>
        <div class="pt-mode-btns">
          <button type="button" class="pt-mode-btn active" id="ptBtnGroup" onclick="setPtColorMode('group')">สีตามกลุ่มธาตุ</button>
          <button type="button" class="pt-mode-btn" id="ptBtnBlock" onclick="setPtColorMode('block')">สีตามบล็อก (s, p, d, f)</button>
        </div>
      </div>

      <div class="pt-legend" id="ptLegend"></div>
      <div class="pt-scroll-wrap">
        <div class="pt-grid" id="ptRealGrid"></div>
      </div>
      <div class="reading-box" id="ptDetailBox" style="margin-top:12px;"></div>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>กลุ่มธาตุ</th>
            <th>ตำแหน่งในตารางธาตุ</th>
            <th>สมบัติเด่นที่ควรจำ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>โลหะแอลคาไล (Alkali Metals)</strong></td>
            <td>หมู่ 1A (ยกเว้น H)</td>
            <td>โลหะอ่อน ว่องไวต่อปฏิกิริยากับน้ำสูง ให้ไอออน +1 (เวเลนซ์ e⁻ = 1)</td>
          </tr>
          <tr>
            <td><strong>โลหะแอลคาไลน์เอิร์ท (Alkaline Earth)</strong></td>
            <td>หมู่ 2A</td>
            <td>แข็งและจุดหลอมเหลวสูงกว่า 1A ให้ไอออน +2</td>
          </tr>
          <tr>
            <td><strong>ธาตุทรานซิชัน (Transition)</strong></td>
            <td>d-block (หมู่ 3B–2B)</td>
            <td>เป็นโลหะทั้งหมด มีเลขออกซิเดชันได้หลายค่า สารประกอบมักมีสีและเป็นตัวเร่งปฏิกิริยา</td>
          </tr>
          <tr>
            <td><strong>ธาตุกึ่งโลหะ (Metalloids)</strong></td>
            <td>แนวขั้นบันได (B, Si, Ge, As, Sb, Te)</td>
            <td>มีสมบัติก้ำกึ่งระหว่างโลหะและอโลหะ นิยมใช้เป็นสารกึ่งตัวนำในอุปกรณ์อิเล็กทรอนิกส์</td>
          </tr>
          <tr>
            <td><strong>แฮโลเจน (Halogens)</strong></td>
            <td>หมู่ 7A</td>
            <td>อโลหะว่องไวสูง เกิดโมเลกุลอะตอมคู่ (F₂, Cl₂, Br₂, I₂) รับ e⁻ ง่ายเกิดไอออน −1</td>
          </tr>
          <tr>
            <td><strong>แก๊สมีสกุล (Noble Gases)</strong></td>
            <td>หมู่ 8A</td>
            <td>เวเลนซ์ e⁻ ครบ 8 (He ครบ 2) เสถียรสูงมากและเฉื่อยต่อปฏิกิริยาเคมี</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 2.4: PERIODIC TRENDS -->
  <section class="card" id="sec-ch2-trends">
    <div class="section-title">
      <div class="section-num">2.4</div>
      <h3>แนวโน้มสมบัติของธาตุตามตารางธาตุ (Periodic Trends)</h3>
    </div>

    <h4>ทำความเข้าใจ 3 สมบัติสำคัญ: IE, EA และ EN คืออะไร?</h4>
    <div class="ch2-concept-grid">
      <div class="ch2-concept-card">
        <h5>⚡ IE — พลังงานไอออไนเซชัน (Ionization Energy)</h5>
        <p>พลังงานน้อยที่สุดที่ต้องใส่เข้าไปเพื่อ <strong>ดึงอิเล็กตรอน 1 ตัวออกจากอะตอมในสถานะแก๊ส</strong> ให้กลายเป็นไอออนบวก (กระบวนการดูดพลังงาน ยิ่งดึงออกยาก ค่า IE ยิ่งสูง)</p>
        <div class="ch2-eq-chip">X(g) + IE₁ → X⁺(g) + e⁻</div>
      </div>

      <div class="ch2-concept-card ea">
        <h5>🧲 EA — สัมพรรคภาพอิเล็กตรอน (Electron Affinity)</h5>
        <p>พลังงานที่เปลี่ยนแปลง (ส่วนใหญ่มัก <strong>คายพลังงาน</strong>) เมื่อ <strong>อะตอมอิสระในสถานะแก๊สรับอิเล็กตรอนเพิ่ม 1 ตัว</strong> กลายเป็นไอออนลบ (ยิ่งรับ e⁻ ง่าย ยิ่งคายพลังงานมาก ค่า EA ยิ่งสูง)</p>
        <div class="ch2-eq-chip">X(g) + e⁻ → X⁻(g) + EA</div>
      </div>

      <div class="ch2-concept-card en">
        <h5>🤝 EN — อิเล็กโทรเนกาติวิตี (Electronegativity)</h5>
        <p>ค่าสัมพัทธ์ที่บอก <strong>ความสามารถของอะตอมในการดึงดูดอิเล็กตรอนคู่ร่วมพันธะ</strong> เข้าหาตัวเองเมื่อเกิดพันธะเคมี ไม่มีหน่วย (สเกลพอลิง สูงสุดคือ F = 4.0)</p>
        <div class="ch2-eq-chip">ต่างจาก EA: EN วัดขณะสร้างพันธะ</div>
      </div>
    </div>

    <h4>แผนภาพสรุปแนวโน้มทั้ง 6 สมบัติและปัจจัยที่มีผล</h4>
    <div class="ch2-trends-grid" id="ptTrendsGrid"></div>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== 2.1 BOHR ATOM & SPECTRUM SIMULATOR ====================
function wavelengthToRGB(nm) {
  if (nm < 380) return '#a855f7';
  if (nm > 750) return '#f97316';
  let r = 0, g = 0, b = 0;
  if (nm >= 380 && nm < 440) { r = -(nm - 440) / 60; b = 1; }
  else if (nm >= 440 && nm < 490) { g = (nm - 440) / 50; b = 1; }
  else if (nm >= 490 && nm < 510) { g = 1; b = -(nm - 510) / 20; }
  else if (nm >= 510 && nm < 580) { r = (nm - 510) / 70; g = 1; }
  else if (nm >= 580 && nm < 645) { r = 1; g = -(nm - 645) / 65; }
  else if (nm >= 645 && nm <= 750) { r = 1; }
  const toHex = v => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function setBohrTransition(ni, nf) {
  const elI = document.getElementById('bohrNi');
  const elF = document.getElementById('bohrNf');
  if (!elI || !elF) return;
  elI.value = ni;
  elF.value = nf;
  drawBohrCanvas();
}

function drawBohrCanvas() {
  const canvas = document.getElementById('bohrCanvas');
  const reading = document.getElementById('bohrReading');
  const elI = document.getElementById('bohrNi');
  const elF = document.getElementById('bohrNf');
  if (!canvas || !reading || !elI || !elF) return;

  const ni = parseInt(elI.value, 10);
  const nf = parseInt(elF.value, 10);
  document.getElementById('lblBohrNi').textContent = `n = ${ni}`;
  document.getElementById('lblBohrNf').textContent = `n = ${nf}`;

  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(340, Math.round(rect.width || 720));
  const h = Math.round(w * (340 / 720));
  canvas.width = w * dpr;
  canvas.height = h * dpr;

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, w, h);

  const Ei = -13.6 / (ni * ni);
  const Ef = -13.6 / (nf * nf);
  const dE = Math.abs(Ef - Ei);
  const isEmit = ni > nf;
  const lambdaNm = dE > 0 ? 1239.84 / dE : 0;
  const photonColor = dE > 0 ? wavelengthToRGB(lambdaNm) : '#94a3b8';

  const cx = w * 0.27;
  const cy = h * 0.50;
  const maxR = Math.min(w * 0.22, h * 0.43);
  const radii = [0, 0.22, 0.36, 0.50, 0.65, 0.81, 0.98].map(f => f * maxR);

  for (let n = 1; n <= 6; n++) {
    ctx.beginPath();
    ctx.arc(cx, cy, radii[n], 0, Math.PI * 2);
    const isHighlight = (n === ni || n === nf);
    ctx.strokeStyle = n === nf ? '#34d399' : n === ni ? '#fbbf24' : 'rgba(148,163,184,0.28)';
    ctx.lineWidth = isHighlight ? 2.1 : 1.1;
    if (n === ni && ni !== nf) ctx.setLineDash([4, 3]);
    else ctx.setLineDash([]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = isHighlight ? '#f8fafc' : '#64748b';
    ctx.font = `600 ${Math.max(9, Math.round(w * 0.014))}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(`n=${n}`, cx, cy + radii[n] + 10);
  }

  ctx.beginPath();
  ctx.arc(cx, cy, Math.max(8, maxR * 0.09), 0, Math.PI * 2);
  ctx.fillStyle = '#ef4444';
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = `700 ${Math.max(10, Math.round(w * 0.016))}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('+', cx, cy + 0.5);
  ctx.textBaseline = 'alphabetic';

  const ang = -Math.PI * 0.22;
  const xi = cx + Math.cos(ang) * radii[ni];
  const yi = cy + Math.sin(ang) * radii[ni];
  const xf = cx + Math.cos(ang) * radii[nf];
  const yf = cy + Math.sin(ang) * radii[nf];

  if (ni !== nf) {
    ctx.beginPath();
    ctx.arc(xi, yi, 5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.35)';
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(xi, yi);
    ctx.lineTo(xf, yf);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    const dir = Math.atan2(yf - yi, xf - xi);
    ctx.beginPath();
    ctx.moveTo(xf, yf);
    ctx.lineTo(xf - 9 * Math.cos(dir - 0.42), yf - 9 * Math.sin(dir - 0.42));
    ctx.lineTo(xf - 9 * Math.cos(dir + 0.42), yf - 9 * Math.sin(dir + 0.42));
    ctx.closePath();
    ctx.fillStyle = '#38bdf8';
    ctx.fill();

    const midX = (xi + xf) / 2;
    const midY = (yi + yf) / 2;
    const pStartX = isEmit ? midX + 8 : midX + 68;
    const pStartY = isEmit ? midY - 6 : midY - 46;
    const pEndX = isEmit ? midX + 68 : midX + 10;
    const pEndY = isEmit ? midY - 46 : midY - 8;

    ctx.beginPath();
    const steps = 28;
    const dx = pEndX - pStartX;
    const dy = pEndY - pStartY;
    const len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len;
    const nx = -uy, ny = ux;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const wave = Math.sin(t * Math.PI * 6) * 4.5;
      const px = pStartX + dx * t + nx * wave;
      const py = pStartY + dy * t + ny * wave;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = photonColor;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    const pAng = Math.atan2(dy, dx);
    ctx.beginPath();
    ctx.moveTo(pEndX, pEndY);
    ctx.lineTo(pEndX - 8 * Math.cos(pAng - 0.45), pEndY - 8 * Math.sin(pAng - 0.45));
    ctx.lineTo(pEndX - 8 * Math.cos(pAng + 0.45), pEndY - 8 * Math.sin(pAng + 0.45));
    ctx.closePath();
    ctx.fillStyle = photonColor;
    ctx.fill();

    ctx.fillStyle = photonColor;
    ctx.font = `700 ${Math.max(10, Math.round(w * 0.015))}px "IBM Plex Sans Thai", sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillText(isEmit ? 'คายโฟตอน (hf)' : 'ดูดโฟตอน (hf)', midX + 26, midY - 48);
  }

  ctx.beginPath();
  ctx.arc(xf, yf, 6, 0, Math.PI * 2);
  ctx.fillStyle = '#34d399';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  const ex0 = w * 0.57;
  const ex1 = w * 0.93;
  const eyTop = 34;
  const eyBot = h * 0.72;
  const eToY = eVal => eyTop + ((-eVal) / 13.6) * (eyBot - eyTop);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = `700 ${Math.max(11, Math.round(w * 0.017))}px "IBM Plex Sans Thai", sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText('แผนภาพระดับพลังงาน (H-Atom)', ex0, 20);

  for (let n = 1; n <= 6; n++) {
    const en = -13.6 / (n * n);
    const y = eToY(en);
    const activeLine = (n === ni || n === nf);
    ctx.beginPath();
    ctx.moveTo(ex0, y);
    ctx.lineTo(ex1 - 45, y);
    ctx.strokeStyle = n === nf ? '#34d399' : n === ni ? '#fbbf24' : 'rgba(148,163,184,0.45)';
    ctx.lineWidth = activeLine ? 2.4 : 1.2;
    ctx.stroke();

    if (n <= 4 || activeLine || n === 6) {
      ctx.fillStyle = activeLine ? '#ffffff' : '#94a3b8';
      ctx.font = `600 ${Math.max(9, Math.round(w * 0.013))}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'right';
      ctx.fillText(`n=${n} (${en.toFixed(2)} eV)`, ex1, y + 3);
    }
  }

  if (ni !== nf) {
    const yStart = eToY(Ei);
    const yEnd = eToY(Ef);
    const arrX = ex0 + (ex1 - ex0 - 45) * 0.5;
    ctx.beginPath();
    ctx.moveTo(arrX, yStart);
    ctx.lineTo(arrX, yEnd);
    ctx.strokeStyle = photonColor;
    ctx.lineWidth = 2.8;
    ctx.stroke();

    const dySign = yEnd > yStart ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(arrX, yEnd);
    ctx.lineTo(arrX - 5, yEnd - dySign * 9);
    ctx.lineTo(arrX + 5, yEnd - dySign * 9);
    ctx.closePath();
    ctx.fillStyle = photonColor;
    ctx.fill();
  }

  const spX = ex0;
  const spY = h * 0.81;
  const spW = ex1 - ex0;
  const spH = 26;

  ctx.fillStyle = '#94a3b8';
  ctx.font = `600 ${Math.max(10, Math.round(w * 0.014))}px "IBM Plex Sans Thai", sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText('แถบสเปกตรัมแสงที่ตามองเห็นของไฮโดรเจน (380–700 nm)', spX, spY - 6);

  ctx.fillStyle = '#020617';
  ctx.fillRect(spX, spY, spW, spH);
  ctx.strokeStyle = '#334155';
  ctx.strokeRect(spX, spY, spW, spH);

  const balmerLines = [
    { nm: 410.2, nHi: 6 },
    { nm: 434.1, nHi: 5 },
    { nm: 486.1, nHi: 4 },
    { nm: 656.3, nHi: 3 }
  ];
  balmerLines.forEach(line => {
    const lx = spX + ((line.nm - 380) / (700 - 380)) * spW;
    const isThis = Math.min(ni, nf) === 2 && Math.max(ni, nf) === line.nHi;
    ctx.beginPath();
    ctx.moveTo(lx, spY + 1);
    ctx.lineTo(lx, spY + spH - 1);
    ctx.strokeStyle = wavelengthToRGB(line.nm);
    ctx.lineWidth = isThis ? 4.5 : 1.8;
    ctx.globalAlpha = isThis ? 1 : 0.45;
    ctx.stroke();
    ctx.globalAlpha = 1;
  });

  if (ni === nf) {
    reading.innerHTML = `
      <div class="highlight">อิเล็กตรอนอยู่ในสถานะคงที่ที่ระดับพลังงาน n = ${ni} (E = ${Ei.toFixed(2)} eV)</div>
      <div class="sub">ตามแบบจำลองอะตอมของโบร์ อิเล็กตรอนในวงโคจรเดิมจะไม่ดูดและไม่คายพลังงาน — ลองเปลี่ยนชั้นปลายทาง (n<sub>f</sub>) เพื่อดูการกระโดด</div>
    `;
    return;
  }

  const lowerN = Math.min(ni, nf);
  let seriesName = 'อนุกรมแบร็กเกตต์ / พฟุนด์ (ช่วงอินฟราเรด IR)';
  if (lowerN === 1) seriesName = 'อนุกรมไลแมน (Lyman — ช่วงรังสีอัลตราไวโอเลต UV)';
  else if (lowerN === 2) seriesName = 'อนุกรมบัลเมอร์ (Balmer — ช่วงแสงที่ตามองเห็น Visible Light)';
  else if (lowerN === 3) seriesName = 'อนุกรมพาสเชน (Paschen — ช่วงรังสีอินฟราเรด IR)';

  let colorLabel = 'รังสีอัลตราไวโอเลต (มองไม่เห็น)';
  if (lambdaNm >= 380 && lambdaNm < 425) colorLabel = 'แสงสีม่วง (410 nm)';
  else if (lambdaNm >= 425 && lambdaNm < 460) colorLabel = 'แสงสีน้ำเงิน (434 nm)';
  else if (lambdaNm >= 460 && lambdaNm < 520) colorLabel = 'แสงสีเขียวอมฟ้า (486 nm)';
  else if (lambdaNm >= 520 && lambdaNm <= 700) colorLabel = 'แสงสีแดง (656 nm)';
  else if (lambdaNm > 700) colorLabel = 'รังสีอินฟราเรด (มองไม่เห็น)';

  const dEJoule = dE * 1.602e-19;
  const actionBadge = isEmit
    ? `<span class="highlight">⬇ คายพลังงาน (Emission): n = ${ni} → n = ${nf}</span>`
    : `<span class="warn-txt">⬆ ดูดพลังงาน (Absorption): n = ${ni} → n = ${nf}</span>`;

  reading.innerHTML = `
    <div>${actionBadge}</div>
    <div><strong>พลังงานโฟตอน (ΔE):</strong> <span class="highlight">${dE.toFixed(3)} eV</span> (${dEJoule.toExponential(2)} J) &nbsp;|&nbsp; <strong>ความยาวคลื่น (λ):</strong> <span class="highlight">${lambdaNm.toFixed(1)} nm</span></div>
    <div class="sub"><strong>ชนิดคลื่น/อนุกรม:</strong> ${seriesName} — <span style="color:${photonColor}; font-weight:700;">${colorLabel}</span></div>
  `;
}

// ==================== 2.2 AUFBAU DIAGRAM & ELECTRON CONFIGURATION ====================
function buildAufbauDiagram() {
  const stage = document.getElementById('aufbauStage');
  if (!stage) return;

  const rows = [
    ['1s'],
    ['2s', '2p'],
    ['3s', '3p', '3d'],
    ['4s', '4p', '4d', '4f'],
    ['5s', '5p', '5d', '5f'],
    ['6s', '6p', '6d'],
    ['7s', '7p']
  ];
  const colColors = ['#188C6F', '#0284c7', '#d97706', '#7c3aed'];
  const startX = 75, startY = 38, dx = 66, dy = 38;

  const diagonals = [
    [[0,0]],
    [[1,0]],
    [[1,1],[2,0]],
    [[2,1],[3,0]],
    [[2,2],[3,1],[4,0]],
    [[3,2],[4,1],[5,0]],
    [[3,3],[4,2],[5,1],[6,0]],
    [[4,3],[5,2],[6,1]]
  ];

  let arrowsSvg = '';
  diagonals.forEach(diag => {
    const first = diag[0];
    const last = diag[diag.length - 1];
    const x1 = startX + first[1] * dx + 22;
    const y1 = startY + first[0] * dy - 14;
    const x2 = startX + last[1] * dx - 22;
    const y2 = startY + last[0] * dy + 14;
    arrowsSvg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-width="2" marker-end="url(#aufbauArr)"/>`;
  });

  let nodesSvg = '';
  rows.forEach((r, ri) => {
    r.forEach((orb, ci) => {
      const cx = startX + ci * dx;
      const cy = startY + ri * dy;
      nodesSvg += `
        <circle cx="${cx}" cy="${cy}" r="15" fill="${colColors[ci]}" stroke="#ffffff" stroke-width="2"/>
        <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">${orb}</text>
      `;
    });
  });

  stage.innerHTML = `
    <svg viewBox="0 0 650 300" width="100%" height="auto" style="min-width:480px; font-family:'IBM Plex Sans Thai',sans-serif;">
      <defs>
        <marker id="aufbauArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
        </marker>
      </defs>
      <rect x="4" y="4" width="642" height="292" rx="10" fill="#ffffff" stroke="#dce7e3"/>
      ${arrowsSvg}
      ${nodesSvg}
      <rect x="348" y="24" width="276" height="252" rx="10" fill="#f7fbf9" stroke="#dce7e3"/>
      <text x="366" y="48" font-size="13" font-weight="700" fill="#0f5e4b">ลำดับการเติมตามหลักเอาฟ์บาว (Aufbau)</text>
      <text x="366" y="72" font-size="12" font-weight="600" fill="#0f172a">1s → 2s → 2p → 3s → 3p</text>
      <text x="366" y="94" font-size="12" font-weight="600" fill="#0f172a">→ 4s → 3d → 4p → 5s → 4d</text>
      <text x="366" y="116" font-size="12" font-weight="600" fill="#0f172a">→ 5p → 6s → 4f → 5d → 6p</text>
      <text x="366" y="138" font-size="12" font-weight="600" fill="#0f172a">→ 7s → 5f → 6d → 7p</text>

      <line x1="366" y1="154" x2="606" y2="154" stroke="#dce7e3"/>
      <text x="366" y="176" font-size="12" font-weight="700" fill="#0f5e4b">ความจุสูงสุดแต่ละระดับย่อย:</text>
      <circle cx="374" cy="196" r="6" fill="#188C6F"/><text x="387" y="200" font-size="11.5" fill="#1e293b">s : 1 ออร์บิทัล = สูงสุด 2 e⁻</text>
      <circle cx="374" cy="218" r="6" fill="#0284c7"/><text x="387" y="222" font-size="11.5" fill="#1e293b">p : 3 ออร์บิทัล = สูงสุด 6 e⁻</text>
      <circle cx="374" cy="240" r="6" fill="#d97706"/><text x="387" y="244" font-size="11.5" fill="#1e293b">d : 5 ออร์บิทัล = สูงสุด 10 e⁻</text>
      <circle cx="374" cy="262" r="6" fill="#7c3aed"/><text x="387" y="266" font-size="11.5" fill="#1e293b">f : 7 ออร์บิทัล = สูงสุด 14 e⁻</text>
    </svg>
  `;
}

const ELEMENTS_118 = [
  null,
  ['H','ไฮโดรเจน','1A',1,'s'], ['He','ฮีเลียม','8A',1,'s'],
  ['Li','ลิเทียม','1A',2,'s'], ['Be','เบริลเลียม','2A',2,'s'], ['B','โบรอน','3A',2,'p'], ['C','คาร์บอน','4A',2,'p'], ['N','ไนโตรเจน','5A',2,'p'], ['O','ออกซิเจน','6A',2,'p'], ['F','ฟลูออรีน','7A',2,'p'], ['Ne','นีออน','8A',2,'p'],
  ['Na','โซเดียม','1A',3,'s'], ['Mg','แมกนีเซียม','2A',3,'s'], ['Al','อะลูมิเนียม','3A',3,'p'], ['Si','ซิลิคอน','4A',3,'p'], ['P','ฟอสฟอรัส','5A',3,'p'], ['S','กำมะถัน','6A',3,'p'], ['Cl','คลอรีน','7A',3,'p'], ['Ar','อาร์กอน','8A',3,'p'],
  ['K','โพแทสเซียม','1A',4,'s'], ['Ca','แคลเซียม','2A',4,'s'], ['Sc','สแกนเดียม','3B (ทรานซิชัน)',4,'d'], ['Ti','ไทเทเนียม','4B (ทรานซิชัน)',4,'d'], ['V','วาเนเดียม','5B (ทรานซิชัน)',4,'d'], ['Cr','โครเมียม','6B (ทรานซิชัน)',4,'d'], ['Mn','แมงกานีส','7B (ทรานซิชัน)',4,'d'], ['Fe','เหล็ก','8B (ทรานซิชัน)',4,'d'], ['Co','โคบอลต์','8B (ทรานซิชัน)',4,'d'], ['Ni','นิกเกิล','8B (ทรานซิชัน)',4,'d'], ['Cu','ทองแดง','1B (ทรานซิชัน)',4,'d'], ['Zn','สังกะสี','2B (ทรานซิชัน)',4,'d'], ['Ga','แกลเลียม','3A',4,'p'], ['Ge','เจอร์เมเนียม','4A',4,'p'], ['As','สารหนู','5A',4,'p'], ['Se','ซีลีเนียม','6A',4,'p'], ['Br','โบรมีน','7A',4,'p'], ['Kr','คริปทอน','8A',4,'p'],
  ['Rb','รูบิเดียม','1A',5,'s'], ['Sr','สตรอนเชียม','2A',5,'s'], ['Y','อิตเทรียม','3B (ทรานซิชัน)',5,'d'], ['Zr','เซอร์โคเนียม','4B (ทรานซิชัน)',5,'d'], ['Nb','ไนโอเบียม','5B (ทรานซิชัน)',5,'d'], ['Mo','โมลิบดีนัม','6B (ทรานซิชัน)',5,'d'], ['Tc','เทคนีเชียม','7B (ทรานซิชัน)',5,'d'], ['Ru','รูทีเนียม','8B (ทรานซิชัน)',5,'d'], ['Rh','โรเดียม','8B (ทรานซิชัน)',5,'d'], ['Pd','แพลเลเดียม','8B (ทรานซิชัน)',5,'d'], ['Ag','เงิน','1B (ทรานซิชัน)',5,'d'], ['Cd','แคดเมียม','2B (ทรานซิชัน)',5,'d'], ['In','อินเดียม','3A',5,'p'], ['Sn','ดีบุก','4A',5,'p'], ['Sb','พลวง','5A',5,'p'], ['Te','เทลลูเรียม','6A',5,'p'], ['I','ไอโอดีน','7A',5,'p'], ['Xe','ซีนอน','8A',5,'p'],
  ['Cs','ซีเซียม','1A',6,'s'], ['Ba','แบเรียม','2A',6,'s'], ['La','แลนทานัม','แลนทาไนด์',6,'f'], ['Ce','ซีเรียม','แลนทาไนด์',6,'f'], ['Pr','เพรซีโอดิเมียม','แลนทาไนด์',6,'f'], ['Nd','นีโอดิเมียม','แลนทาไนด์',6,'f'], ['Pm','โพรมีเทียม','แลนทาไนด์',6,'f'], ['Sm','ซาแมเรียม','แลนทาไนด์',6,'f'], ['Eu','ยูโรเพียม','แลนทาไนด์',6,'f'], ['Gd','แกโดลิเนียม','แลนทาไนด์',6,'f'], ['Tb','เทอร์เบียม','แลนทาไนด์',6,'f'], ['Dy','ดิสโพรเซียม','แลนทาไนด์',6,'f'], ['Ho','โฮลเมียม','แลนทาไนด์',6,'f'], ['Er','เออร์เบียม','แลนทาไนด์',6,'f'], ['Tm','ทูเลียม','แลนทาไนด์',6,'f'], ['Yb','อิตเทอร์เบียม','แลนทาไนด์',6,'f'], ['Lu','ลูทีเชียม','แลนทาไนด์',6,'f'], ['Hf','แฮฟเนียม','4B (ทรานซิชัน)',6,'d'], ['Ta','แทนทาลัม','5B (ทรานซิชัน)',6,'d'], ['W','ทังสเตน','6B (ทรานซิชัน)',6,'d'], ['Re','รีเนียม','7B (ทรานซิชัน)',6,'d'], ['Os','ออสเมียม','8B (ทรานซิชัน)',6,'d'], ['Ir','อิริเดียม','8B (ทรานซิชัน)',6,'d'], ['Pt','แพลทินัม','8B (ทรานซิชัน)',6,'d'], ['Au','ทองคำ','1B (ทรานซิชัน)',6,'d'], ['Hg','ปรอท','2B (ทรานซิชัน)',6,'d'], ['Tl','แทลเลียม','3A',6,'p'], ['Pb','ตะกั่ว','4A',6,'p'], ['Bi','บิสมัท','5A',6,'p'], ['Po','พอโลเนียม','6A',6,'p'], ['At','แอสทาทีน','7A',6,'p'], ['Rn','เรดอน','8A',6,'p'],
  ['Fr','แฟรนเซียม','1A',7,'s'], ['Ra','เรเดียม','2A',7,'s'], ['Ac','แอกทิเนียม','แอกทิไนด์',7,'f'], ['Th','ทอเรียม','แอกทิไนด์',7,'f'], ['Pa','โพรแทกทิเนียม','แอกทิไนด์',7,'f'], ['U','ยูเรเนียม','แอกทิไนด์',7,'f'], ['Np','เนปทูเนียม','แอกทิไนด์',7,'f'], ['Pu','พลูโทเนียม','แอกทิไนด์',7,'f'], ['Am','อะเมริเซียม','แอกทิไนด์',7,'f'], ['Cm','คูเรียม','แอกทิไนด์',7,'f'], ['Bk','เบอร์คีเลียม','แอกทิไนด์',7,'f'], ['Cf','แคลิฟอร์เนียม','แอกทิไนด์',7,'f'], ['Es','ไอน์สไตเนียม','แอกทิไนด์',7,'f'], ['Fm','เฟอร์เมียม','แอกทิไนด์',7,'f'], ['Md','เมนเดลีเวียม','แอกทิไนด์',7,'f'], ['No','โนเบเลียม','แอกทิไนด์',7,'f'], ['Lr','ลอว์เรนเซียม','แอกทิไนด์',7,'f'], ['Rf','รัทเทอร์ฟอร์เดียม','4B (ทรานซิชัน)',7,'d'], ['Db','ดุบเนียม','5B (ทรานซิชัน)',7,'d'], ['Sg','ซีบอร์เกียม','6B (ทรานซิชัน)',7,'d'], ['Bh','โบห์เรียม','7B (ทรานซิชัน)',7,'d'], ['Hs','ฮัสเซียม','8B (ทรานซิชัน)',7,'d'], ['Mt','ไมต์เนเรียม','8B (ทรานซิชัน)',7,'d'], ['Ds','ดาร์มสตัดเทียม','8B (ทรานซิชัน)',7,'d'], ['Rg','เรินต์เกเนียม','1B (ทรานซิชัน)',7,'d'], ['Cn','โคเปอร์นิเซียม','2B (ทรานซิชัน)',7,'d'], ['Nh','นิโฮเนียม','3A',7,'p'], ['Fl','ฟลีโรเวียม','4A',7,'p'], ['Mc','มอสโกเวียม','5A',7,'p'], ['Lv','ลิเวอร์มอเรียม','6A',7,'p'], ['Ts','เทนเนสซีน','7A',7,'p'], ['Og','โอกาเนสซอน','8A',7,'p']
];

const SUBSHELL_ORDER = [
  { id: '1s', n: 1, l: 0, cap: 2 }, { id: '2s', n: 2, l: 0, cap: 2 }, { id: '2p', n: 2, l: 1, cap: 6 },
  { id: '3s', n: 3, l: 0, cap: 2 }, { id: '3p', n: 3, l: 1, cap: 6 }, { id: '4s', n: 4, l: 0, cap: 2 },
  { id: '3d', n: 3, l: 2, cap: 10 }, { id: '4p', n: 4, l: 1, cap: 6 }, { id: '5s', n: 5, l: 0, cap: 2 },
  { id: '4d', n: 4, l: 2, cap: 10 }, { id: '5p', n: 5, l: 1, cap: 6 }, { id: '6s', n: 6, l: 0, cap: 2 },
  { id: '4f', n: 4, l: 3, cap: 14 }, { id: '5d', n: 5, l: 2, cap: 10 }, { id: '6p', n: 6, l: 1, cap: 6 },
  { id: '7s', n: 7, l: 0, cap: 2 }, { id: '5f', n: 5, l: 3, cap: 14 }, { id: '6d', n: 6, l: 2, cap: 10 },
  { id: '7p', n: 7, l: 1, cap: 6 }
];

const GROUND_EXCEPTIONS = {
  24: { '4s': 1, '3d': 5 },
  29: { '4s': 1, '3d': 10 },
  41: { '5s': 1, '4d': 4 },
  42: { '5s': 1, '4d': 5 },
  44: { '5s': 1, '4d': 7 },
  45: { '5s': 1, '4d': 8 },
  46: { '5s': 0, '4d': 10 },
  47: { '5s': 1, '4d': 10 },
  57: { '4f': 0, '5d': 1 },
  58: { '4f': 1, '5d': 1 },
  64: { '4f': 7, '5d': 1 },
  78: { '6s': 1, '5d': 9 },
  79: { '6s': 1, '5d': 10 },
  89: { '5f': 0, '6d': 1 },
  90: { '5f': 0, '6d': 2 },
  91: { '5f': 2, '6d': 1 },
  92: { '5f': 3, '6d': 1 },
  93: { '5f': 4, '6d': 1 },
  96: { '5f': 7, '6d': 1 },
  103: { '6d': 0, '7p': 1 }
};

const NOBLE_CORES = [
  { z: 86, sym: 'Rn', subs: ['1s','2s','2p','3s','3p','4s','3d','4p','5s','4d','5p','6s','4f','5d','6p'] },
  { z: 54, sym: 'Xe', subs: ['1s','2s','2p','3s','3p','4s','3d','4p','5s','4d','5p'] },
  { z: 36, sym: 'Kr', subs: ['1s','2s','2p','3s','3p','4s','3d','4p'] },
  { z: 18, sym: 'Ar', subs: ['1s','2s','2p','3s','3p'] },
  { z: 10, sym: 'Ne', subs: ['1s','2s','2p'] },
  { z: 2,  sym: 'He', subs: ['1s'] }
];

function computeSubshells(z, charge) {
  const counts = {};
  SUBSHELL_ORDER.forEach(s => { counts[s.id] = 0; });

  let rem = z;
  for (const s of SUBSHELL_ORDER) {
    if (rem <= 0) break;
    const put = Math.min(rem, s.cap);
    counts[s.id] = put;
    rem -= put;
  }

  const isException = Boolean(GROUND_EXCEPTIONS[z]);
  if (isException) {
    Object.entries(GROUND_EXCEPTIONS[z]).forEach(([k, v]) => { counts[k] = v; });
  }

  if (charge > 0) {
    let toRemove = Math.min(charge, z);
    const removalOrder = [...SUBSHELL_ORDER].sort((a, b) => (b.n - a.n) || (b.l - a.l));
    for (const s of removalOrder) {
      if (toRemove <= 0) break;
      const take = Math.min(counts[s.id], toRemove);
      counts[s.id] -= take;
      toRemove -= take;
    }
  } else if (charge < 0) {
    let toAdd = -charge;
    for (const s of SUBSHELL_ORDER) {
      if (toAdd <= 0) break;
      const space = s.cap - counts[s.id];
      if (space > 0) {
        const put = Math.min(space, toAdd);
        counts[s.id] += put;
        toAdd -= put;
      }
    }
  }
  return { counts, isException };
}

function spinArrowSvg(hasUp, hasDown) {
  if (!hasUp && !hasDown) return '';
  if (hasUp && !hasDown) {
    return `<svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <line x1="14" y1="23" x2="14" y2="5" stroke="#d97706" stroke-width="2.4" stroke-linecap="round"/>
      <polyline points="14,5 19,11" fill="none" stroke="#d97706" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 28 28" width="26" height="24" aria-hidden="true">
    <line x1="10" y1="23" x2="10" y2="5" stroke="#0f5e4b" stroke-width="2.2" stroke-linecap="round"/>
    <polyline points="10,5 5,11" fill="none" stroke="#0f5e4b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="18" y1="5" x2="18" y2="23" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round"/>
    <polyline points="18,23 23,17" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function initElemSelect() {
  const sel = document.getElementById('ecSelect');
  if (!sel) return;
  sel.innerHTML = ELEMENTS_118.slice(1).map((el, i) =>
    `<option value="${i + 1}" ${i + 1 === 24 ? 'selected' : ''}>${i + 1} — ${el[0]} (${el[1]})</option>`
  ).join('');
}

function syncElemFromSelect() {
  const sel = document.getElementById('ecSelect');
  const zEl = document.getElementById('ecZ');
  if (sel && zEl) {
    zEl.value = sel.value;
    renderElectronConfig();
  }
}

function setElemPreset(z, charge) {
  const zEl = document.getElementById('ecZ');
  const cEl = document.getElementById('ecCharge');
  const sel = document.getElementById('ecSelect');
  if (zEl) zEl.value = z;
  if (cEl) cEl.value = charge;
  if (sel) sel.value = z;
  renderElectronConfig();
}

function renderElectronConfig() {
  const zEl = document.getElementById('ecZ');
  const cEl = document.getElementById('ecCharge');
  const sel = document.getElementById('ecSelect');
  const out = document.getElementById('ecResult');
  const orbStage = document.getElementById('ecOrbitalStage');
  if (!zEl || !cEl || !out || !orbStage) return;

  let z = parseInt(zEl.value, 10);
  if (Number.isNaN(z) || z < 1) z = 1;
  if (z > 118) z = 118;
  if (sel) sel.value = String(z);

  const charge = parseInt(cEl.value, 10) || 0;
  const totalE = z - charge;
  if (totalE < 0) {
    out.innerHTML = '<span style="color:#be123c; font-weight:600;">จำนวนอิเล็กตรอนไม่สามารถติดลบได้ กรุณาลดประจุบวกลง</span>';
    orbStage.innerHTML = '';
    return;
  }

  const [sym, thName, groupName, periodNum, blockName] = ELEMENTS_118[z];
  const { counts, isException } = computeSubshells(z, charge);

  const mainShells = [0, 0, 0, 0, 0, 0, 0, 0];
  SUBSHELL_ORDER.forEach(s => { mainShells[s.n] += counts[s.id]; });
  let maxN = 0;
  for (let n = 7; n >= 1; n--) {
    if (mainShells[n] > 0) { maxN = n; break; }
  }
  const mainShellStr = maxN > 0 ? mainShells.slice(1, maxN + 1).join(', ') : '0 (ไม่มีอิเล็กตรอน)';
  const valenceE = maxN > 0 ? mainShells[maxN] : 0;

  const occupied = SUBSHELL_ORDER.filter(s => counts[s.id] > 0);
  const fullSubStr = occupied.length
    ? occupied.map(s => `${s.id}<sup>${counts[s.id]}</sup>`).join(' ')
    : 'ไม่มีอิเล็กตรอน';

  let coreUsed = null;
  for (const core of NOBLE_CORES) {
    if (totalE > core.z) {
      const fullCore = core.subs.every(id => {
        const meta = SUBSHELL_ORDER.find(s => s.id === id);
        return counts[id] === meta.cap;
      });
      if (fullCore) { coreUsed = core; break; }
    }
  }
  const coreSet = new Set(coreUsed ? coreUsed.subs : []);
  const outerOccupied = occupied.filter(s => !coreSet.has(s.id));
  const shortSubStr = coreUsed
    ? `[${coreUsed.sym}] ` + outerOccupied.map(s => `${s.id}<sup>${counts[s.id]}</sup>`).join(' ')
    : fullSubStr;

  let unpaired = 0;
  occupied.forEach(s => {
    const orb = s.cap / 2;
    const c = counts[s.id];
    unpaired += c <= orb ? c : (s.cap - c);
  });
  const magText = unpaired > 0
    ? `<span class="pill amber">พาราแมกเนติก (${unpaired} e⁻ เดี่ยว)</span>`
    : `<span class="pill green">ไดอะแมกเนติก (จับคู่ครบทุกออร์บิทัล)</span>`;

  const chargeSup = charge === 0 ? '' : charge > 0 ? (charge === 1 ? '+' : `${charge}+`) : (charge === -1 ? '−' : `${Math.abs(charge)}−`);

  let noteHtml = '';
  if (isException && charge === 0) {
    noteHtml = `<div class="callout warn" style="margin:8px 0 0;"><strong>ข้อยกเว้นพิเศษ!</strong> ธาตุ <strong>${sym}</strong> จัดเรียงอิเล็กตรอนเบี่ยงเบนจากหลักเอาฟ์บาวปกติเพื่อให้ได้โครงสร้างระดับย่อยที่เสถียรกว่า (เช่น บรรจุครึ่ง d⁵ หรือบรรจุเต็ม d¹⁰)</div>`;
  } else if (charge > 0 && blockName === 'd') {
    noteHtml = `<div class="callout info" style="margin:8px 0 0;"><strong>หลักการเกิดไอออนบวกของทรานซิชัน:</strong> ต้องดึงอิเล็กตรอนออกจากระดับพลังงานหลักชั้นนอกสุด (เช่น <strong>${periodNum}s</strong>) ก่อนดึงออกจากชั้น <strong>${periodNum - 1}d</strong> เสมอ</div>`;
  }

  out.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:8px;">
      <span style="font-size:1.35rem; font-weight:700; color:var(--primary-dark);">${sym}<sup>${chargeSup}</sup> (${thName})</span>
      <span class="pill blue">Z = ${z} | p⁺ = ${z} | e⁻ = ${totalE}</span>
      <span class="pill green">หมู่ ${groupName} • คาบ ${periodNum} • บล็อก ${blockName}</span>
      ${magText}
    </div>
    <div><strong>การจัดเรียงระดับพลังงานหลัก:</strong> <span class="code-num">${mainShellStr}</span> &nbsp;(เวเลนซ์อิเล็กตรอน = <span class="code-num">${valenceE}</span>)</div>
    <div><strong>ระดับพลังงานย่อยแบบย่อ:</strong> <span class="code-num">${shortSubStr}</span></div>
    <div><strong>ระดับพลังงานย่อยแบบเต็ม:</strong> <span class="code-num" style="font-size:0.88rem;">${fullSubStr}</span></div>
    ${noteHtml}
  `;

  if (!outerOccupied.length) {
    orbStage.innerHTML = '<div class="ch2-orb-panel" style="color:#64748b; font-size:0.88rem;">ไม่มีอิเล็กตรอนในออร์บิทัล</div>';
    return;
  }

  const boxesHtml = outerOccupied.map(s => {
    const numBoxes = s.cap / 2;
    const c = counts[s.id];
    let cells = '';
    for (let b = 0; b < numBoxes; b++) {
      const hasUp = b < c;
      const hasDown = (b + numBoxes) < c;
      const cls = (hasUp && hasDown) ? 'paired' : hasUp ? 'single' : 'empty';
      cells += `<div class="ch2-orb-box ${cls}" title="${s.id} ออร์บิทัลที่ ${b + 1}">${spinArrowSvg(hasUp, hasDown)}</div>`;
    }
    return `
      <div class="ch2-orb-group">
        <div class="ch2-orb-boxes">${cells}</div>
        <div class="ch2-orb-label">${s.id}<sup>${c}</sup></div>
      </div>
    `;
  }).join('');

  orbStage.innerHTML = `
    <div class="ch2-orb-panel">
      <div class="ch2-orb-title">
        แผนภาพกล่องออร์บิทัลชั้นนอก ${coreUsed ? `(ถัดจากแกน [${coreUsed.sym}])` : ''} — ตามกฎของฮุนด์และหลักเพาลี
      </div>
      <div class="ch2-orb-wrap">${boxesHtml}</div>
      <div class="ch2-orb-legend">
        <span class="ch2-orb-legend-item"><span class="ch2-orb-dot paired"></span> <strong>↿⇂ อิเล็กตรอนคู่</strong> (สปินตรงข้ามตามหลักเพาลี)</span>
        <span class="ch2-orb-legend-item"><span class="ch2-orb-dot single"></span> <strong>↿ อิเล็กตรอนเดี่ยว</strong> (บรรจุเดี่ยวให้ครบทุกกล่องก่อนตามกฎของฮุนด์)</span>
        <span class="ch2-orb-legend-item"><span class="ch2-orb-dot"></span> ออร์บิทัลว่าง</span>
      </div>
    </div>
  `;
}

// ==================== 2.3 REAL INTERACTIVE 118-ELEMENT PERIODIC TABLE ====================
const PT_CAT_INFO = {
  alkali:     { label: 'โลหะแอลคาไล (1A)',      cls: 'pt-cat-alkali',     type: 'โลหะ' },
  alkaline:   { label: 'แอลคาไลน์เอิร์ท (2A)',   cls: 'pt-cat-alkaline',   type: 'โลหะ' },
  transition: { label: 'โลหะทรานซิชัน (B)',      cls: 'pt-cat-transition', type: 'โลหะ' },
  postmetal:  { label: 'โลหะหมู่ A',             cls: 'pt-cat-postmetal',  type: 'โลหะ' },
  metalloid:  { label: 'กึ่งโลหะ (ขั้นบันได)',    cls: 'pt-cat-metalloid',  type: 'กึ่งโลหะ' },
  nonmetal:   { label: 'อโลหะ',                  cls: 'pt-cat-nonmetal',   type: 'อโลหะ' },
  halogen:    { label: 'แฮโลเจน (7A)',           cls: 'pt-cat-halogen',    type: 'อโลหะ' },
  noble:      { label: 'แก๊สมีสกุล (8A)',        cls: 'pt-cat-noble',      type: 'อโลหะ (แก๊สเฉื่อย)' },
  lanthanide: { label: 'แลนทาไนด์ (4f)',         cls: 'pt-cat-lanthanide', type: 'โลหะแรร์เอิร์ท' },
  actinide:   { label: 'แอกทิไนด์ (5f)',         cls: 'pt-cat-actinide',   type: 'โลหะกัมมันตรังสี' }
};

const PT_BLOCK_INFO = {
  s: { label: 's-block (1A–2A, He)', cls: 'pt-blk-s' },
  p: { label: 'p-block (3A–8A)',     cls: 'pt-blk-p' },
  d: { label: 'd-block (ทรานซิชัน)', cls: 'pt-blk-d' },
  f: { label: 'f-block (แลนทาไนด์–แอกทิไนด์)', cls: 'pt-blk-f' }
};

function getElementCategory(z) {
  const alkali = [3, 11, 19, 37, 55, 87];
  const alkaline = [4, 12, 20, 38, 56, 88];
  const metalloid = [5, 14, 32, 33, 51, 52];
  const nonmetal = [1, 6, 7, 8, 15, 16, 34];
  const halogen = [9, 17, 35, 53, 85, 117];
  const noble = [2, 10, 18, 36, 54, 86, 118];
  const postmetal = [13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116];

  if (alkali.includes(z)) return 'alkali';
  if (alkaline.includes(z)) return 'alkaline';
  if (metalloid.includes(z)) return 'metalloid';
  if (nonmetal.includes(z)) return 'nonmetal';
  if (halogen.includes(z)) return 'halogen';
  if (noble.includes(z)) return 'noble';
  if (postmetal.includes(z)) return 'postmetal';
  if (z >= 57 && z <= 71) return 'lanthanide';
  if (z >= 89 && z <= 103) return 'actinide';
  return 'transition';
}

function getPeriodicPosition(z) {
  if (z === 1) return { row: 1, col: 1 };
  if (z === 2) return { row: 1, col: 18 };
  if (z >= 3 && z <= 4) return { row: 2, col: z - 2 };
  if (z >= 5 && z <= 10) return { row: 2, col: z + 8 };
  if (z >= 11 && z <= 12) return { row: 3, col: z - 10 };
  if (z >= 13 && z <= 18) return { row: 3, col: z };
  if (z >= 19 && z <= 36) return { row: 4, col: z - 18 };
  if (z >= 37 && z <= 54) return { row: 5, col: z - 36 };
  if (z >= 55 && z <= 56) return { row: 6, col: z - 54 };
  if (z >= 57 && z <= 71) return { row: 9, col: (z - 57) + 4 };
  if (z >= 72 && z <= 86) return { row: 6, col: z - 68 };
  if (z >= 87 && z <= 88) return { row: 7, col: z - 86 };
  if (z >= 89 && z <= 103) return { row: 10, col: (z - 89) + 4 };
  if (z >= 104 && z <= 118) return { row: 7, col: z - 100 };
  return { row: 1, col: 1 };
}

let ptColorMode = 'group';
let ptSelectedZ = 17; // Default highlight: Cl

function setPtColorMode(mode) {
  ptColorMode = mode;
  const bGroup = document.getElementById('ptBtnGroup');
  const bBlock = document.getElementById('ptBtnBlock');
  if (bGroup) bGroup.classList.toggle('active', mode === 'group');
  if (bBlock) bBlock.classList.toggle('active', mode === 'block');
  buildRealPeriodicTable();
}

function selectPtElement(z) {
  ptSelectedZ = z;
  document.querySelectorAll('.pt-cell').forEach(el => {
    el.classList.toggle('selected', parseInt(el.dataset.z, 10) === z);
  });
  renderPtDetail(z);
}

function jumpToElemConfig(z) {
  setElemPreset(z, 0);
  const box = document.getElementById('ecToolBox');
  if (box) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function renderPtDetail(z) {
  const box = document.getElementById('ptDetailBox');
  if (!box || !ELEMENTS_118[z]) return;
  const [sym, thName, groupName, periodNum, blockName] = ELEMENTS_118[z];
  const catKey = getElementCategory(z);
  const cat = PT_CAT_INFO[catKey];

  box.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
      <div>
        <div class="highlight" style="font-size:1.08rem;">${z} ${sym} — ${thName}</div>
        <div><strong>กลุ่มธาตุ:</strong> ${cat.label} (${cat.type}) &nbsp;|&nbsp; <strong>ตำแหน่ง:</strong> หมู่ ${groupName} • คาบ ${periodNum} • บล็อก ${blockName}</div>
      </div>
      <button type="button" class="btn-sm" onclick="jumpToElemConfig(${z})">ดูการจัดเรียงอิเล็กตรอนของ ${sym} ↑</button>
    </div>
  `;
}

function buildRealPeriodicTable() {
  const grid = document.getElementById('ptRealGrid');
  const legend = document.getElementById('ptLegend');
  if (!grid || !legend) return;

  // Render Legend
  if (ptColorMode === 'group') {
    legend.innerHTML = Object.values(PT_CAT_INFO).map(item =>
      `<span class="pt-legend-item"><span class="pt-swatch ${item.cls}"></span>${item.label}</span>`
    ).join('');
  } else {
    legend.innerHTML = Object.values(PT_BLOCK_INFO).map(item =>
      `<span class="pt-legend-item"><span class="pt-swatch ${item.cls}"></span>${item.label}</span>`
    ).join('');
  }

  const groupLabels = [
    ['1','1A'], ['2','2A'], ['3','3B'], ['4','4B'], ['5','5B'], ['6','6B'],
    ['7','7B'], ['8','8B'], ['9','8B'], ['10','8B'], ['11','1B'], ['12','2B'],
    ['13','3A'], ['14','4A'], ['15','5A'], ['16','6A'], ['17','7A'], ['18','8A']
  ];

  let html = `<div class="pt-col-head">คาบ</div>`;
  groupLabels.forEach(([iupac, ab]) => {
    html += `<div class="pt-col-head">${iupac}<small>${ab}</small></div>`;
  });

  // Period headers (rows 1..7)
  for (let p = 1; p <= 7; p++) {
    html += `<div class="pt-row-head" style="grid-row:${p + 1}; grid-column:1;">${p}</div>`;
  }

  // Placeholders in Period 6 & 7 col 3 (grid-column: 4)
  html += `<div class="pt-placeholder pt-cat-lanthanide" style="grid-row:7; grid-column:4;">57–71<br>La–Lu</div>`;
  html += `<div class="pt-placeholder pt-cat-actinide" style="grid-row:8; grid-column:4;">89–103<br>Ac–Lr</div>`;

  // Gap + Labels for f-block rows
  html += `<div class="pt-gap-row" style="grid-row:9;"></div>`;
  html += `<div class="pt-series-label" style="grid-row:10;">แลนทาไนด์ (คาบ 6) →</div>`;
  html += `<div class="pt-series-label" style="grid-row:11;">แอกทิไนด์ (คาบ 7) →</div>`;

  // All 118 Elements
  for (let z = 1; z <= 118; z++) {
    const [sym, thName, groupName, , blockName] = ELEMENTS_118[z];
    const { row, col } = getPeriodicPosition(z);
    const gridRow = row <= 7 ? row + 1 : row + 1;
    const gridCol = col + 1;
    const catKey = getElementCategory(z);
    const colorCls = ptColorMode === 'group' ? PT_CAT_INFO[catKey].cls : PT_BLOCK_INFO[blockName].cls;
    const selCls = z === ptSelectedZ ? 'selected' : '';

    html += `
      <button type="button" class="pt-cell ${colorCls} ${selCls}" data-z="${z}"
        style="grid-row:${gridRow}; grid-column:${gridCol};"
        title="${z} ${sym} (${thName}) • หมู่ ${groupName} • บล็อก ${blockName}"
        onclick="selectPtElement(${z})">
        <span class="pt-z">${z}</span>
        <span class="pt-sym">${sym}</span>
      </button>
    `;
  }

  grid.innerHTML = html;
  renderPtDetail(ptSelectedZ);
}

// ==================== 2.4 ENLARGED PERIODIC TRENDS + FACTORS ====================
function largePeriodicSilhouette() {
  // Spacious silhouette inside viewBox="0 0 540 275" (18 cols x 22px = 396px, x: 72..468, y: 56..210)
  return `
    <!-- H & He -->
    <rect x="72" y="56" width="22" height="22" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.3"/>
    <rect x="446" y="56" width="22" height="22" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.3"/>
    <!-- s-block (1A-2A) -->
    <rect x="72" y="78" width="44" height="132" rx="3" fill="#edf5f2" stroke="#94a3b8" stroke-width="1.4"/>
    <!-- d-block (Transition) -->
    <rect x="116" y="122" width="220" height="88" rx="3" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.4"/>
    <!-- p-block (3A-8A) -->
    <rect x="336" y="78" width="132" height="132" rx="3" fill="#edf5f2" stroke="#94a3b8" stroke-width="1.4"/>
    <!-- Group 8A divider -->
    <line x1="446" y1="78" x2="446" y2="210" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/>
    <!-- Block captions -->
    <text x="94" y="226" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">1A–2A</text>
    <text x="226" y="226" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">ทรานซิชัน (d-block)</text>
    <text x="391" y="226" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">3A–7A</text>
    <text x="457" y="226" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">8A</text>
  `;
}

function buildPeriodicTrendArrows() {
  const grid = document.getElementById('ptTrendsGrid');
  if (!grid) return;

  const cards = [
    {
      title: '1. ขนาดอะตอม (Atomic Radius)',
      badge: '<span class="pill green">ซ้าย→ขวา ลดลง • บน→ล่าง เพิ่มขึ้น</span>',
      svg: `
        ${largePeriodicSilhouette()}
        <!-- Top arrow pointing LEFT -->
        <line x1="464" y1="36" x2="80" y2="36" stroke="#188C6F" stroke-width="4" marker-end="url(#arrGreenL)"/>
        <text x="272" y="21" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f5e4b">ขนาดอะตอมใหญ่ขึ้น (จากขวาไปซ้าย)</text>
        <!-- Left arrow pointing DOWN -->
        <line x1="48" y1="62" x2="48" y2="206" stroke="#188C6F" stroke-width="4" marker-end="url(#arrGreenL)"/>
        <text x="26" y="136" text-anchor="middle" font-size="13" font-weight="700" fill="#0f5e4b" transform="rotate(-90 26 136)">ใหญ่ขึ้น (ชั้นเพิ่มขึ้น)</text>
        <!-- Diagonal & Peak Fr -->
        <line x1="432" y1="86" x2="98" y2="194" stroke="#188C6F" stroke-width="2.6" stroke-dasharray="6,4" marker-end="url(#arrGreenL)"/>
        <circle cx="83" cy="199" r="12" fill="#188C6F"/>
        <text x="83" y="203" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Fr</text>
        <rect x="24" y="239" width="492" height="28" rx="6" fill="#ecfdf5" stroke="#a7f3d0"/>
        <text x="270" y="257" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f5e4b">ใหญ่สุดมุมล่างซ้าย (Fr, Cs) • เล็กสุดมุมขวาบน (He, F)</text>
      `,
      factors: [
        '<strong>จำนวนระดับพลังงานหลัก (n):</strong> ในหมู่เดียวกัน ชั้นอิเล็กตรอนเพิ่มขึ้นจากบนลงล่าง ทำให้อะตอมใหญ่ขึ้นชัดเจน',
        '<strong>ประจุนิวเคลียสสุทธิ (Z<sub>eff</sub>):</strong> ในคาบเดียวกันชั้นเท่าเดิมแต่โปรตอนเพิ่มขึ้น จึงดึงอิเล็กตรอนเข้าใกล้นิวเคลียสมากขึ้น (ขนาดเล็กลง)',
        '<strong>แรงกำบัง (Shielding Effect):</strong> อิเล็กตรอนชั้นในช่วยบดบังแรงดึงดูดจากนิวเคลียส ทำให้อิเล็กตรอนชั้นนอกขยายตัวออกไป'
      ]
    },
    {
      title: '2. ขนาดไอออน (Ionic Radius)',
      badge: '<span class="pill blue">ไอออนบวก &lt; อะตอมเดิม &lt; ไอออนลบ</span>',
      svg: `
        ${largePeriodicSilhouette()}
        <!-- Cation & Anion highlight zones -->
        <rect x="72" y="78" width="44" height="132" rx="3" fill="#bfdbfe" opacity="0.72"/>
        <rect x="380" y="78" width="66" height="132" rx="3" fill="#fecaca" opacity="0.65"/>
        <!-- Left arrow DOWN -->
        <line x1="48" y1="62" x2="48" y2="206" stroke="#2563eb" stroke-width="4" marker-end="url(#arrBlueL)"/>
        <text x="26" y="136" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8" transform="rotate(-90 26 136)">ใหญ่ขึ้นตามหมู่</text>
        <!-- Cation arrow -->
        <line x1="74" y1="36" x2="212" y2="36" stroke="#2563eb" stroke-width="3.6" marker-end="url(#arrBlueL)"/>
        <text x="145" y="21" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">ไอออนบวกลดลง (Na⁺ &gt; Mg²⁺ &gt; Al³⁺)</text>
        <!-- Anion arrow -->
        <line x1="308" y1="36" x2="442" y2="36" stroke="#dc2626" stroke-width="3.6" marker-end="url(#arrRedL)"/>
        <text x="378" y="21" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b91c1c">ไอออนลบลดลง (N³⁻ &gt; O²⁻ &gt; F⁻)</text>
        <!-- Labels inside blocks -->
        <text x="94" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">บวก</text>
        <text x="413" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">ลบ</text>
        <rect x="24" y="239" width="492" height="28" rx="6" fill="#eff6ff" stroke="#bfdbfe"/>
        <text x="270" y="257" text-anchor="middle" font-size="12.2" font-weight="700" fill="#1e3a8a">ไอโซอิเล็กทรอนิก (e⁻ เท่ากัน): N³⁻ &gt; O²⁻ &gt; F⁻ &gt; Na⁺ &gt; Mg²⁺ &gt; Al³⁺</text>
      `,
      factors: [
        '<strong>การเสียหรือรับอิเล็กตรอน:</strong> เสีย e⁻ ทำให้ระดับพลังงานชั้นนอกหายไปและแรงผลักลดลง (ไอออนบวกเล็กกว่าอะตอมเดิม) ส่วนการรับ e⁻ เพิ่มแรงผลักระหว่าง e⁻ (ไอออนลบใหญ่กว่าอะตอมเดิม)',
        '<strong>อัตราส่วนโปรตอนต่ออิเล็กตรอน (p⁺ / e⁻):</strong> ในกลุ่มที่มี e⁻ เท่ากัน (Isoelectronic) ไอออนที่มีโปรตอนมากกว่าจะดึง e⁻ แน่นกว่า ทำให้มีขนาดเล็กที่สุด',
        '<strong>จำนวนระดับพลังงานหลัก (n):</strong> ไอออนในหมู่เดียวกันยิ่งอยู่ด้านล่างยิ่งมีชั้น e⁻ มาก ขนาดจึงใหญ่ขึ้น'
      ]
    },
    {
      title: '3. พลังงานไอออไนเซชัน (IE₁)',
      badge: '<span class="pill amber">ซ้าย→ขวา เพิ่มขึ้น • บน→ล่าง ลดลง</span>',
      svg: `
        ${largePeriodicSilhouette()}
        <!-- Top arrow RIGHT -->
        <line x1="80" y1="36" x2="462" y2="36" stroke="#d97706" stroke-width="4" marker-end="url(#arrAmberL)"/>
        <text x="272" y="21" text-anchor="middle" font-size="13.5" font-weight="700" fill="#b45309">IE₁ เพิ่มขึ้น (ดึงอิเล็กตรอนออกยากขึ้น)</text>
        <!-- Right arrow UP -->
        <line x1="494" y1="206" x2="494" y2="62" stroke="#d97706" stroke-width="4" marker-end="url(#arrAmberL)"/>
        <text x="518" y="136" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309" transform="rotate(-90 518 136)">IE₁ เพิ่มขึ้น</text>
        <!-- Diagonal to He -->
        <line x1="94" y1="194" x2="443" y2="73" stroke="#d97706" stroke-width="2.6" stroke-dasharray="6,4" marker-end="url(#arrAmberL)"/>
        <circle cx="457" cy="67" r="12" fill="#d97706"/>
        <text x="457" y="71" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">He</text>
        <rect x="24" y="239" width="492" height="28" rx="6" fill="#fffbeb" stroke="#fde68a"/>
        <text x="270" y="257" text-anchor="middle" font-size="12.3" font-weight="700" fill="#92400e">ข้อยกเว้นออกสอบบ่อย: หมู่ 2A &gt; 3A (ns²) และ หมู่ 5A &gt; 6A (np³)</text>
      `,
      factors: [
        '<strong>ขนาดอะตอมและระยะห่างจากนิวเคลียส:</strong> ยิ่งอะตอมเล็ก อิเล็กตรอนวงนอกอยู่ใกล้นิวเคลียสมาก ดึงออกยาก → IE สูง',
        '<strong>ประจุนิวเคลียสสุทธิ (Z<sub>eff</sub>) และแรงกำบัง:</strong> โปรตอนมากและแรงกำบังน้อย ทำให้แรงดึงดูดสูง → IE สูง',
        '<strong>ความเสถียรของการบรรจุออร์บิทัล:</strong> การบรรจุเต็ม (ns² ของหมู่ 2A) และบรรจุครึ่ง (np³ ของหมู่ 5A) เสถียรเป็นพิเศษ จึงมีค่า IE₁ สูงกว่าหมู่ 3A และ 6A ในคาบเดียวกัน'
      ]
    },
    {
      title: '4. สัมพรรคภาพอิเล็กตรอน (EA)',
      badge: '<span class="pill blue">ซ้าย→ขวา เพิ่มขึ้น (ยกเว้น 8A)</span>',
      svg: `
        ${largePeriodicSilhouette()}
        <!-- Gray out 8A -->
        <rect x="446" y="56" width="22" height="154" rx="2" fill="#cbd5e1" opacity="0.9"/>
        <text x="457" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569" transform="rotate(-90 457 138)">ไม่คิด 8A</text>
        <!-- Top arrow RIGHT to 7A -->
        <line x1="80" y1="36" x2="438" y2="36" stroke="#0284c7" stroke-width="4" marker-end="url(#arrBlueL)"/>
        <text x="260" y="21" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0369a1">EA เพิ่มขึ้น (รับ e⁻ ง่าย คายพลังงานมาก)</text>
        <!-- Right arrow UP -->
        <line x1="494" y1="206" x2="494" y2="82" stroke="#0284c7" stroke-width="4" marker-end="url(#arrBlueL)"/>
        <text x="518" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1" transform="rotate(-90 518 144)">EA เพิ่มขึ้น</text>
        <!-- Highlight Cl -->
        <circle cx="435" cy="111" r="12" fill="#0284c7"/>
        <text x="435" y="115" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Cl</text>
        <rect x="24" y="239" width="492" height="28" rx="6" fill="#f0f9ff" stroke="#bae6fd"/>
        <text x="270" y="257" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0369a1">สูงสุดคือ Cl (คลอรีน &gt; ฟลูออรีน) • หมู่ 2A, 5A และ 8A มีค่าต่ำมาก</text>
      `,
      factors: [
        '<strong>ขนาดอะตอมและประจุนิวเคลียสสุทธิ (Z<sub>eff</sub>):</strong> อะตอมเล็กและมี Z<sub>eff</sub> สูงจะดึงดูดอิเล็กตรอนที่เข้ามาใหม่ได้ดี → คายพลังงานมาก (EA สูง)',
        '<strong>แรงผลักในออร์บิทัลขนาดเล็ก:</strong> ธาตุคาบ 2 (เช่น F, O) มีขนาดเล็กมากและ e⁻ ใน 2p หนาแน่น เกิดแรงผลักสูงเมื่อรับ e⁻ เพิ่ม จึงทำให้ <strong>Cl &gt; F</strong> และ <strong>S &gt; O</strong>',
        '<strong>ความเสถียรของโครงสร้างเดิม:</strong> หมู่ 8A (ครบออกเตต), หมู่ 2A (ns²) และหมู่ 5A (np³) เสถียรอยู่แล้วจึงไม่ต้องการรับ e⁻ เพิ่ม'
      ]
    },
    {
      title: '5. อิเล็กโทรเนกาติวิตี (EN)',
      badge: '<span class="pill red">ซ้าย→ขวา เพิ่มขึ้น • บน→ล่าง ลดลง</span>',
      svg: `
        ${largePeriodicSilhouette()}
        <!-- Gray out 8A -->
        <rect x="446" y="56" width="22" height="154" rx="2" fill="#cbd5e1" opacity="0.9"/>
        <text x="457" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569" transform="rotate(-90 457 138)">ไม่คิด 8A</text>
        <!-- Top arrow RIGHT -->
        <line x1="80" y1="36" x2="438" y2="36" stroke="#dc2626" stroke-width="4" marker-end="url(#arrRedL)"/>
        <text x="260" y="21" text-anchor="middle" font-size="13.5" font-weight="700" fill="#b91c1c">EN เพิ่มขึ้น (ดึง e⁻ คู่ร่วมพันธะเก่งขึ้น)</text>
        <!-- Right arrow UP -->
        <line x1="494" y1="206" x2="494" y2="82" stroke="#dc2626" stroke-width="4" marker-end="url(#arrRedL)"/>
        <text x="518" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#b91c1c" transform="rotate(-90 518 144)">EN เพิ่มขึ้น</text>
        <!-- Diagonal to F -->
        <line x1="94" y1="194" x2="421" y2="94" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="6,4" marker-end="url(#arrRedL)"/>
        <circle cx="435" cy="89" r="12" fill="#dc2626"/>
        <text x="435" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">F</text>
        <rect x="24" y="239" width="492" height="28" rx="6" fill="#fef2f2" stroke="#fecaca"/>
        <text x="270" y="257" text-anchor="middle" font-size="12.5" font-weight="700" fill="#991b1b">ลำดับ EN สูงสุดที่ควรจำ: F (4.0) &gt; O (3.4) &gt; Cl (3.2) ≈ N (3.0)</text>
      `,
      factors: [
        '<strong>ขนาดอะตอม:</strong> อะตอมยิ่งเล็ก นิวเคลียสยิ่งอยู่ใกล้อิเล็กตรอนคู่ร่วมพันธะ ทำให้ดึงดูดได้แรงขึ้น (ค่า EN สูง)',
        '<strong>ประจุนิวเคลียสสุทธิ (Z<sub>eff</sub>):</strong> โปรตอนมากขึ้นในคาบเดียวกันช่วยเพิ่มแรงดึงดูดต่อคู่อิเล็กตรอนในพันธะเคมี',
        '<strong>แรงกำบังจากอิเล็กตรอนชั้นใน:</strong> ธาตุที่อยู่ด้านบนของหมู่มีชั้น e⁻ น้อย แรงกำบังต่ำ จึงมีค่า EN สูงกว่าธาตุด้านล่าง (หมู่ 8A ไม่ค่อยสร้างพันธะจึงไม่กำหนดค่า EN)'
      ]
    },
    {
      title: '6. จุดเดือดและจุดหลอมเหลว (BP / MP)',
      badge: '<span class="pill green">โลหะ (ขึ้นบน) vs อโลหะ (ลงล่าง)</span>',
      svg: `
        ${largePeriodicSilhouette()}
        <!-- Metal, 4A Peak, Nonmetal highlights -->
        <rect x="72" y="78" width="44" height="132" rx="2" fill="#a7f3d0" opacity="0.65"/>
        <rect x="358" y="78" width="22" height="132" rx="2" fill="#fde68a" stroke="#d97706" stroke-width="1.3"/>
        <rect x="380" y="78" width="88" height="132" rx="2" fill="#c7d2fe" opacity="0.6"/>
        <!-- Metal arrow UP -->
        <line x1="48" y1="204" x2="48" y2="80" stroke="#188C6F" stroke-width="3.8" marker-end="url(#arrGreenL)"/>
        <text x="26" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#0f5e4b" transform="rotate(-90 26 144)">โลหะ: สูงขึ้นด้านบน</text>
        <!-- Left to 4A arrow -->
        <line x1="80" y1="36" x2="364" y2="36" stroke="#188C6F" stroke-width="3.8" marker-end="url(#arrGreenL)"/>
        <text x="224" y="21" text-anchor="middle" font-size="13" font-weight="700" fill="#0f5e4b">หมู่ 1A → 4A เพิ่มขึ้น (พีคสูงสุดที่ C, Si)</text>
        <!-- Nonmetal arrow DOWN -->
        <line x1="494" y1="78" x2="494" y2="204" stroke="#4f46e5" stroke-width="3.8" marker-end="url(#arrPurpleL)"/>
        <text x="518" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#4338ca" transform="rotate(-90 518 144)">อโลหะ: สูงขึ้นด้านล่าง</text>
        <!-- C badge -->
        <circle cx="369" cy="89" r="10.5" fill="#d97706"/>
        <text x="369" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">C</text>
        <rect x="24" y="239" width="492" height="28" rx="6" fill="#f5f3ff" stroke="#ddd6fe"/>
        <text x="270" y="257" text-anchor="middle" font-size="12.3" font-weight="700" fill="#3730a3">โลหะ: Li &gt; Na &gt; K &gt; Rb &nbsp;|&nbsp; อโลหะ: I₂ &gt; Br₂ &gt; Cl₂ &gt; F₂</text>
      `,
      factors: [
        '<strong>ความแข็งแรงของพันธะโลหะ (หมู่ 1A–3A):</strong> ขึ้นกับขนาดอะตอมและจำนวนเวเลนซ์ e⁻ — อะตอมยิ่งเล็กและเวเลนซ์ e⁻ ยิ่งมาก พันธะโลหะยิ่งแข็งแรง (จุดหลอมเหลวจึงสูงขึ้นจากล่างขึ้นบนและจาก 1A ไป 3A)',
        '<strong>โครงสร้างผลึกร่างตาข่าย (หมู่ 4A):</strong> คาร์บอน (เพชร/แกรไฟต์) และซิลิคอนยึดเหนี่ยวด้วยพันธะโคเวเลนต์ต่อเนื่องทั้งผลึก ทำให้มีจุดหลอมเหลวสูงที่สุดในคาบ',
        '<strong>แรงลอนดอนและมวลโมเลกุล (อโลหะหมู่ 5A–8A):</strong> อโลหะเป็นโมเลกุลโคเวเลนต์ แรงดึงดูดระหว่างโมเลกุลแปรผันตามมวลโมเลกุล ยิ่งอยู่ด้านล่างมวลยิ่งมาก จุดเดือดจึงยิ่งสูง'
      ]
    }
  ];

  const defs = `
    <defs>
      <marker id="arrGreenL" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#188C6F"/></marker>
      <marker id="arrBlueL" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#2563eb"/></marker>
      <marker id="arrAmberL" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#d97706"/></marker>
      <marker id="arrRedL" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#dc2626"/></marker>
      <marker id="arrPurpleL" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#4f46e5"/></marker>
    </defs>
  `;

  grid.innerHTML = cards.map(c => `
    <div class="ch2-trend-card">
      <div class="ch2-trend-head">
        <h5>${c.title}</h5>
        <div>${c.badge}</div>
      </div>
      <div class="ch2-trend-svg-box">
        <svg viewBox="0 0 540 275" width="100%" height="auto" style="display:block; font-family:'IBM Plex Sans Thai',sans-serif;">
          ${defs}
          ${c.svg}
        </svg>
      </div>
      <div class="ch2-factor-box">
        <strong class="factor-title">📌 ปัจจัยที่มีผล:</strong>
        <ul>
          ${c.factors.map(f => `<li>${f}</li>`).join('')}
        </ul>
      </div>
    </div>
  `).join('');
}

// ==================== REGISTER CHAPTER 2 ====================
window.addEventListener('resize', () => {
  const viewCh2 = document.getElementById('view-ch2');
  if (viewCh2 && viewCh2.classList.contains('active')) {
    drawBohrCanvas();
  }
});

registerChapter({
  id: 'ch2',
  subNavHtml: CH2_SUBNAV_HTML,
  contentHtml: CH2_HTML,
  init() {
    injectChapter2Styles();
    drawBohrCanvas();
    buildAufbauDiagram();
    initElemSelect();
    renderElectronConfig();
    buildRealPeriodicTable();
    buildPeriodicTrendArrows();
  }
});