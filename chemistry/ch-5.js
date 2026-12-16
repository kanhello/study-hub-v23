// ==================== CHAPTER 5: SOLUTIONS (A-LEVEL EDITION — CLEAN TYPOGRAPHY) ====================
const CH5_EXTRA_CSS = `
  /* Typography & Chemical Formula Polish */
  #view-ch5 p, #view-ch5 li {
    line-height: 1.7;
  }
  #view-ch5 em {
    font-style: normal;
  }
  #view-ch5 sup, #view-ch5 sub {
    line-height: 0;
    font-size: 0.74em;
  }
  #view-ch5 h4 {
    margin: 22px 0 10px;
    padding-bottom: 5px;
    border-bottom: 1.5px solid #e2e8f0;
    color: #0f5e4b;
    font-size: 1.02rem;
  }
  #view-ch5 h4:first-of-type {
    margin-top: 8px;
  }

  /* Pure HTML/CSS Inline Fraction (Clean Sans-Serif) */
  .ch5-frac {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: middle;
    margin: 2px 5px;
    line-height: 1.32;
    font-size: 0.94em;
    font-weight: 600;
  }
  .ch5-frac .ch5-num {
    padding: 0 7px 3px;
    border-bottom: 1.5px solid currentColor;
    text-align: center;
  }
  .ch5-frac .ch5-den {
    padding: 3px 7px 0;
    text-align: center;
  }

  /* Formula Box: Clean Font, No Italics, Generous Spacing */
  .ch5-eq-box {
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
  .ch5-eq-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    line-height: 1.9;
    padding-bottom: 14px;
    border-bottom: 1px dashed #dde5ed;
  }
  .ch5-eq-row:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }
  .ch5-eq-row.highlight {
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    border-radius: 8px;
    padding: 12px 14px;
  }

  /* Formula Cards */
  .ch5-formula-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 14px;
    margin: 12px 0 16px;
  }
  .ch5-fcard {
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-top: 4px solid #188C6F;
    border-radius: 10px;
    padding: 14px 16px;
  }
  .ch5-fcard.blue   { border-top-color: #2563eb; }
  .ch5-fcard.amber  { border-top-color: #d97706; }
  .ch5-fcard.purple { border-top-color: #7c3aed; }
  .ch5-fcard h5 {
    margin: 0 0 8px;
    font-size: 0.95rem;
    color: #0f172a;
  }
  .ch5-fcard .ch5-fmain {
    font-family: 'IBM Plex Sans Thai', 'Sarabun', 'Noto Sans Thai', system-ui, -apple-system, sans-serif;
    font-variant-numeric: tabular-nums;
    font-size: 0.96rem;
    font-weight: 700;
    color: #0f5e4b;
    margin: 10px 0 12px;
    line-height: 1.9;
  }
  .ch5-fcard p {
    margin: 6px 0 0;
    font-size: 0.85rem;
    color: #475569;
  }

  /* Collapsible Short Example */
  .ch5-work-box {
    background: #ffffff;
    border: 1.5px solid #dce7e3;
    border-radius: 10px;
    padding: 14px 18px;
    margin: 14px 0;
  }
  .ch5-work-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ch5-work-title {
    font-size: 0.94rem;
    font-weight: 700;
    color: #0f5e4b;
  }
  .ch5-toggle-btn {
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
  .ch5-toggle-btn:hover {
    background: #188C6F;
    color: #ffffff;
  }
  .ch5-solution-body {
    display: none;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1.5px dashed #cbd5e1;
    font-size: 0.91rem;
    color: #1e293b;
  }
  .ch5-solution-body.open {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  /* Interactive Controls */
  .ch5-preset-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 12px;
  }
  .ch5-preset-btn {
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
  .ch5-preset-btn:hover {
    border-color: #188C6F;
    color: #0f5e4b;
    background: #ecfdf5;
  }
  .ch5-preset-btn.active {
    background: #188C6F;
    border-color: #188C6F;
    color: #ffffff;
  }
  .ch5-inp {
    width: 100%;
    box-sizing: border-box;
    padding: 7px 10px;
    border: 1.5px solid #cbd5e1;
    border-radius: 7px;
    font-family: inherit;
    font-variant-numeric: tabular-nums;
    font-size: 0.9rem;
    color: #0f172a;
    background: #ffffff;
  }
  .ch5-inp:focus {
    outline: none;
    border-color: #188C6F;
    box-shadow: 0 0 0 3px rgba(24, 140, 111, 0.12);
  }
  .ch5-conv-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 10px;
    margin: 10px 0;
  }
  .ch5-conv-card {
    background: #ffffff;
    border: 1.5px solid #cbd5e1;
    border-top: 4px solid #188C6F;
    border-radius: 10px;
    padding: 10px 12px;
  }
  .ch5-conv-card.active-src {
    border-color: #188C6F;
    box-shadow: 0 0 0 3px rgba(24, 140, 111, 0.14);
  }
  .ch5-conv-card.c2 { border-top-color: #2563eb; }
  .ch5-conv-card.c3 { border-top-color: #d97706; }
  .ch5-conv-card.c4 { border-top-color: #7c3aed; }
  .ch5-conv-card label {
    display: block;
    font-size: 0.82rem;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 5px;
  }
  .ch5-result-panel {
    background: #f8fbfa;
    border: 1.5px solid #dce7e3;
    border-radius: 10px;
    padding: 14px 16px;
    margin-top: 12px;
    font-size: 0.88rem;
    color: #1e293b;
    line-height: 1.8;
  }
  .ch5-mode-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 12px;
  }
  .ch5-mode-btn {
    flex: 1 1 160px;
    padding: 7px 12px;
    border-radius: 8px;
    border: 1.5px solid #cbd5e1;
    background: #f8fafc;
    color: #334155;
    font-family: inherit;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    text-align: center;
  }
  .ch5-mode-btn.active {
    background: #0f5e4b;
    border-color: #0f5e4b;
    color: #ffffff;
  }
  .ch5-mini-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-top: 6px;
  }
  .ch5-chip {
    padding: 2px 7px;
    border-radius: 5px;
    border: 1px solid #cbd5e1;
    background: #f8fafc;
    font-size: 0.74rem;
    font-weight: 600;
    color: #334155;
    cursor: pointer;
  }
  .ch5-chip:hover {
    background: #ecfdf5;
    border-color: #188C6F;
    color: #0f5e4b;
  }
`;

function injectChapter5Styles() {
  if (document.getElementById('ch5-extra-styles')) return;
  const style = document.createElement('style');
  style.id = 'ch5-extra-styles';
  style.textContent = CH5_EXTRA_CSS;
  document.head.appendChild(style);
}

const CH5_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch5">
  <a href="#sec-ch5-conc" onclick="closeSidebarMobile()">5.1 ความเข้มข้นของสารละลาย</a>
  <a href="#sec-ch5-prep" onclick="closeSidebarMobile()">5.2 การเตรียมสารละลาย</a>
  <a href="#sec-ch5-colligative" onclick="closeSidebarMobile()">5.3 สมบัติบางประการของสารละลาย</a>
</nav>
`;

const CH5_HTML = `
<!-- ==================== CHAPTER 5: SOLUTIONS ==================== -->
<div id="view-ch5" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">เคมี ม.4 • บทที่ 5 (เข้มข้นระดับ A-Level)</span>
    <h2>สารละลาย (Solutions)</h2>
    <p>รวมสูตรและหลักการสำคัญเรื่อง <strong>ความเข้มข้นของสารละลาย</strong>, <strong>การเตรียมและผสมสารละลาย</strong> และ <strong>สมบัติคอลลิเกทีฟ (ΔT<sub>b</sub>, ΔT<sub>f</sub>)</strong> พร้อมเครื่องมือคำนวณครบทั้ง 3 หัวข้อ</p>
  </section>

  <!-- ==================== 5.1 CONCENTRATION ==================== -->
  <section class="card" id="sec-ch5-conc">
    <div class="section-title">
      <div class="section-num">5.1</div>
      <h3>ความเข้มข้นของสารละลาย (Concentration)</h3>
    </div>

    <p><strong>สารละลาย (Solution)</strong> = ตัวถูกละลาย (Solute) + ตัวทำละลาย (Solvent) โดยสารที่มีสถานะเดียวกับสารละลาย (หรือมีปริมาณมากกว่าเมื่อสถานะเดียวกัน) คือ <strong>ตัวทำละลาย</strong></p>

    <h4>1. หน่วยร้อยละ และ หน่วยปริมาณน้อยมาก (ppm / ppb)</h4>
    <div class="ch5-formula-grid">
      <div class="ch5-fcard">
        <h5>ร้อยละโดยมวล (% w/w)</h5>
        <div class="ch5-fmain">% w/w = <span class="ch5-frac"><span class="ch5-num">มวลตัวถูกละลาย (g)</span><span class="ch5-den">มวลสารละลาย (g)</span></span> × 100</div>
        <p>สารละลาย 100 g มีตัวถูกละลายอยู่กี่กรัม</p>
      </div>
      <div class="ch5-fcard blue">
        <h5>ร้อยละโดยปริมาตร (% v/v)</h5>
        <div class="ch5-fmain">% v/v = <span class="ch5-frac"><span class="ch5-num">ปริมาตรตัวถูกละลาย</span><span class="ch5-den">ปริมาตรสารละลาย</span></span> × 100</div>
        <p>นิยมใช้กับสารละลายแก๊สหรือของเหลวผสมของเหลว (หน่วยเดียวกัน)</p>
      </div>
      <div class="ch5-fcard amber">
        <h5>ร้อยละโดยมวลต่อปริมาตร (% w/v)</h5>
        <div class="ch5-fmain">% w/v = <span class="ch5-frac"><span class="ch5-num">มวลตัวถูกละลาย (g)</span><span class="ch5-den">ปริมาตรสารละลาย (cm<sup>3</sup>)</span></span> × 100</div>
        <p>สารละลาย 100 cm<sup>3</sup> มีตัวถูกละลายกี่กรัม</p>
      </div>
      <div class="ch5-fcard purple">
        <h5>ส่วนในล้านส่วน (ppm) &amp; พันล้านส่วน (ppb)</h5>
        <div class="ch5-fmain">ppm = <span class="ch5-frac"><span class="ch5-num">ปริมาณตัวถูกฯ</span><span class="ch5-den">ปริมาณสารละลาย</span></span> × 10<sup>6</sup></div>
        <p>ส่วน <strong>ppb</strong> คูณด้วย <strong>10<sup>9</sup></strong> (ในน้ำเจือจาง 1 ppm ≈ 1 mg/dm<sup>3</sup>)</p>
      </div>
    </div>

    <h4>2. หน่วยโมลาริตี (M) โมแลลิตี (m) เศษส่วนโมล (X) และสูตรลัด A-Level</h4>
    <div class="ch5-eq-box">
      <div class="ch5-eq-row">
        <span>• <strong>โมลาริตี (Molarity, M):</strong></span>
        <span><strong>M</strong> =</span>
        <span class="ch5-frac"><span class="ch5-num">n<sub>ตัวถูกฯ</sub> (mol)</span><span class="ch5-den">V<sub>สารละลาย</sub> (dm<sup>3</sup>)</span></span>
        <span>=</span>
        <span class="ch5-frac"><span class="ch5-num">1,000 × g</span><span class="ch5-den">MW × V (cm<sup>3</sup>)</span></span>
        <span class="pill green">เปลี่ยนตามอุณหภูมิ</span>
      </div>
      <div class="ch5-eq-row">
        <span>• <strong>โมแลลิตี (Molality, m):</strong></span>
        <span><strong>m</strong> =</span>
        <span class="ch5-frac"><span class="ch5-num">n<sub>ตัวถูกฯ</sub> (mol)</span><span class="ch5-den">มวลตัวทำละลาย (kg)</span></span>
        <span>=</span>
        <span class="ch5-frac"><span class="ch5-num">1,000 × g<sub>ตัวถูกฯ</sub></span><span class="ch5-den">MW × g<sub>ตัวทำละลาย</sub> (g)</span></span>
        <span class="pill blue">คงที่ทุกอุณหภูมิ</span>
      </div>
      <div class="ch5-eq-row">
        <span>• <strong>เศษส่วนโมล (Mole Fraction, X):</strong></span>
        <span><strong>X<sub>A</sub></strong> =</span>
        <span class="ch5-frac"><span class="ch5-num">n<sub>A</sub></span><span class="ch5-den">n<sub>รวม</sub></span></span>
        <span>โดยผลรวม X<sub>ทุกองค์ประกอบ</sub> = <strong>1</strong> (ร้อยละโดยโมล = X<sub>A</sub> × 100)</span>
      </div>
      <div class="ch5-eq-row highlight">
        <span>⚡ <strong>สูตรลัดแปลง % เป็น M (A-Level):</strong></span>
        <span><strong>M</strong> =</span>
        <span class="ch5-frac"><span class="ch5-num">10 × (% w/w) × d</span><span class="ch5-den">MW</span></span>
        <span>&nbsp;|&nbsp; ถ้าเป็น <strong>% w/v</strong> ใช้</span>
        <span><strong>M</strong> =</span>
        <span class="ch5-frac"><span class="ch5-num">10 × (% w/v)</span><span class="ch5-den">MW</span></span>
      </div>
    </div>

    <!-- TOOL 1: CONCENTRATION CONVERTER -->
    <div class="sim-panel">
      <div class="tool-title">🔄 เครื่องมือคำนวณ &amp; แปลงหน่วยความเข้มข้น (%w/w ↔ M ↔ m ↔ เศษส่วนโมล)</div>
      <p style="font-size:0.85rem; color:#475569; margin:0 0 10px;">เลือกสารละลายตัวอย่าง หรือกำหนด MW และความหนาแน่น (d) แล้วกรอกตัวเลขใน <strong>ช่องความเข้มข้นใดก็ได้ 1 ช่อง</strong>:</p>

      <div class="ch5-preset-bar" id="ch5ConcPresets"></div>

      <div class="grid-2" style="margin-bottom:8px;">
        <div class="mini-card" style="padding:9px 12px;">
          <label for="ch5ConcMw1" style="font-size:0.8rem; font-weight:700; color:#0f5e4b; display:block; margin-bottom:4px;">MW ตัวถูกละลาย (g/mol)</label>
          <input type="number" step="any" min="0.1" id="ch5ConcMw1" class="ch5-inp" value="98" oninput="ch5RecomputeConc()" />
        </div>
        <div class="mini-card" style="padding:9px 12px;">
          <label for="ch5ConcDens" style="font-size:0.8rem; font-weight:700; color:#0f5e4b; display:block; margin-bottom:4px;">ความหนาแน่นสารละลาย d (g/cm<sup>3</sup>) &nbsp;<span style="color:#64748b; font-weight:500;">(ตัวทำละลาย: น้ำ MW=18)</span></label>
          <input type="number" step="any" min="0.1" id="ch5ConcDens" class="ch5-inp" value="1.84" oninput="ch5RecomputeConc()" />
        </div>
      </div>

      <div class="ch5-conv-grid">
        <div class="ch5-conv-card active-src" id="ch5CardPct">
          <label for="ch5InpPct">① ร้อยละโดยมวล (% w/w)</label>
          <input type="number" step="any" min="0.0001" max="99.99" id="ch5InpPct" class="ch5-inp" value="98" oninput="ch5ConvertConc('pct')" />
        </div>
        <div class="ch5-conv-card c2" id="ch5CardMol">
          <label for="ch5InpMolar">② โมลาริตี (M, mol/dm<sup>3</sup>)</label>
          <input type="number" step="any" min="0" id="ch5InpMolar" class="ch5-inp" value="18.4" oninput="ch5ConvertConc('molar')" />
        </div>
        <div class="ch5-conv-card c3" id="ch5CardMola">
          <label for="ch5InpMolal">③ โมแลลิตี (m, mol/kg)</label>
          <input type="number" step="any" min="0" id="ch5InpMolal" class="ch5-inp" value="500" oninput="ch5ConvertConc('molal')" />
        </div>
        <div class="ch5-conv-card c4" id="ch5CardX">
          <label for="ch5InpX">④ เศษส่วนโมลตัวถูกฯ (X<sub>ตัวถูกฯ</sub>)</label>
          <input type="number" step="any" min="0" max="0.9999" id="ch5InpX" class="ch5-inp" value="0.9" oninput="ch5ConvertConc('x')" />
        </div>
      </div>

      <div class="ch5-result-panel" id="ch5ConcReadout"></div>
    </div>
  </section>

  <!-- ==================== 5.2 PREPARATION ==================== -->
  <section class="card" id="sec-ch5-prep">
    <div class="section-title">
      <div class="section-num">5.2</div>
      <h3>การเตรียมสารละลาย (Preparation of Solutions)</h3>
    </div>

    <div class="ch5-formula-grid">
      <div class="ch5-fcard">
        <h5>1) เตรียมจากสารบริสุทธิ์</h5>
        <div class="ch5-fmain">g = <span class="ch5-frac"><span class="ch5-num">C × MW × V (cm<sup>3</sup>)</span><span class="ch5-den">1,000</span></span></div>
        <p>ชั่งสาร g กรัม ละลายน้ำเล็กน้อย แล้วเทใส่ <strong>ขวดวัดปริมาตร</strong> ปรับน้ำกลั่นจนถึงขีดบอกปริมาตร</p>
      </div>
      <div class="ch5-fcard blue">
        <h5>2) เตรียมจากการเจือจาง (Dilution)</h5>
        <div class="ch5-fmain">C<sub>1</sub>V<sub>1</sub> = C<sub>2</sub>V<sub>2</sub></div>
        <p>จำนวนโมลตัวถูกละลายคงเดิม (n<sub>ก่อน</sub> = n<sub>หลัง</sub>) ใช้ <strong>ปิเปตต์</strong> ดูด V<sub>1</sub> แล้วเติมน้ำจนครบ V<sub>2</sub></p>
      </div>
      <div class="ch5-fcard amber">
        <h5>3) ผสมสารละลายหลายขวด (A-Level)</h5>
        <div class="ch5-fmain">C<sub>1</sub>V<sub>1</sub> + C<sub>2</sub>V<sub>2</sub> + ... = C<sub>รวม</sub>V<sub>รวม</sub></div>
        <p>ใช้เมื่อสารตัวถูกละลายเป็นชนิดเดียวกัน โดย V<sub>รวม</sub> = V<sub>1</sub> + V<sub>2</sub> + V<sub>น้ำเติมเพิ่ม</sub></p>
      </div>
    </div>

    <div class="callout warn">
      <strong>⚠️ ข้อควรระวังในการเจือจางกรดเข้มข้น:</strong> ต้อง <strong>เทกรดลงในน้ำช้าๆ พร้อมคนตลอดเวลา</strong> ห้ามเทน้ำลงในกรดเข้มข้นเด็ดขาด เพราะคายความร้อนสูงจนอาจกระเด็น
    </div>

    <!-- TOOL 2: SOLUTION PREPARATION SIMULATOR -->
    <div class="sim-panel">
      <div class="tool-title">🧪 เครื่องมือจำลองการเตรียมสารละลาย (พร้อมภาพจำลองขวดวัดปริมาตร)</div>

      <div class="ch5-mode-bar" id="ch5PrepModes">
        <button type="button" class="ch5-mode-btn active" data-mode="solid" onclick="ch5SetPrepMode('solid')">① ชั่งสารบริสุทธิ์</button>
        <button type="button" class="ch5-mode-btn" data-mode="dilute" onclick="ch5SetPrepMode('dilute')">② เจือจาง (C₁V₁ = C₂V₂)</button>
        <button type="button" class="ch5-mode-btn" data-mode="mix" onclick="ch5SetPrepMode('mix')">③ ผสมสารละลาย 2 ขวด</button>
      </div>

      <div id="ch5PrepInputs"></div>
      <div class="ch5-result-panel" id="ch5PrepReadout"></div>
    </div>

    <div class="ch5-work-box">
      <div class="ch5-work-header">
        <div class="ch5-work-title">🧮 ตัวอย่าง A-Level: เตรียมสารละลายจากกรดเข้มข้น (เชื่อม 5.1 + 5.2)</div>
        <button type="button" class="ch5-toggle-btn" onclick="ch5ToggleSolution(this, 'ch5SolPrep')">👁️ แสดงวิธีทำ</button>
      </div>
      <p style="margin:8px 0 0; font-size:0.9rem;">ต้องการเตรียม HCl เข้มข้น 0.50 mol/dm<sup>3</sup> ปริมาตร 250 cm<sup>3</sup> จากกรด HCl เข้มข้น 36.5% w/w (ความหนาแน่น 1.20 g/cm<sup>3</sup>, MW = 36.5) ต้องปิเปตต์กรดเข้มข้นมากี่ cm<sup>3</sup>?</p>
      <div class="ch5-solution-body" id="ch5SolPrep">
        <div>1. หาความเข้มข้นเริ่มต้น C<sub>1</sub>: &nbsp; C<sub>1</sub> = <span class="ch5-frac"><span class="ch5-num">10 × 36.5 × 1.20</span><span class="ch5-den">36.5</span></span> = <strong>12.0 mol/dm<sup>3</sup></strong></div>
        <div>2. แทนใน C<sub>1</sub>V<sub>1</sub> = C<sub>2</sub>V<sub>2</sub>: &nbsp; (12.0)(V<sub>1</sub>) = (0.50)(250) ⇒ V<sub>1</sub> = <span class="ch5-frac"><span class="ch5-num">125</span><span class="ch5-den">12.0</span></span> = <strong>10.42 cm<sup>3</sup></strong></div>
      </div>
    </div>
  </section>

  <!-- ==================== 5.3 COLLIGATIVE PROPERTIES ==================== -->
  <section class="card" id="sec-ch5-colligative">
    <div class="section-title">
      <div class="section-num">5.3</div>
      <h3>สมบัติบางประการของสารละลาย (Colligative Properties)</h3>
    </div>

    <p>เมื่อเติมตัวถูกละลายที่ไม่ระเหยลงในตัวทำละลายบริสุทธิ์ สารละลายจะมี <strong>ความดันไอลดลง</strong> ส่งผลให้ <strong>จุดเดือดสูงขึ้น (ΔT<sub>b</sub>)</strong> และ <strong>จุดเยือกแข็งต่ำลง (ΔT<sub>f</sub>)</strong> โดยขึ้นอยู่กับ <strong>จำนวนอนุภาค (โมแลลิตีรวม)</strong> ไม่ขึ้นกับชนิดตัวถูกละลาย:</p>

    <div class="ch5-eq-box">
      <div class="ch5-eq-row">
        <span>• <strong>จุดเดือดที่เพิ่มขึ้น:</strong></span>
        <span>ΔT<sub>b</sub> = T<sub>b(สารละลาย)</sub> − T<sub>b(บริสุทธิ์)</sub> = <strong>i · K<sub>b</sub> · m</strong></span>
      </div>
      <div class="ch5-eq-row">
        <span>• <strong>จุดเยือกแข็งที่ลดลง:</strong></span>
        <span>ΔT<sub>f</sub> = T<sub>f(บริสุทธิ์)</sub> − T<sub>f(สารละลาย)</sub> = <strong>i · K<sub>f</sub> · m</strong></span>
      </div>
      <div class="ch5-eq-row highlight">
        <span>⚡ <strong>แฟกเตอร์แวนท์ฮอฟฟ์ (i) — ระดับ A-Level:</strong> สารโคเวเลนต์ไม่แตกตัว (กลูโคส, ยูเรีย) ใช้ <strong>i = 1</strong> • สารอิเล็กโทรไลต์แก่ใช้จำนวนไอออนที่แตกตัว เช่น NaCl → Na<sup>+</sup> + Cl<sup>−</sup> (<strong>i = 2</strong>), CaCl<sub>2</sub> (<strong>i = 3</strong>)</span>
      </div>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ตัวทำละลาย</th>
            <th>จุดเดือดบริสุทธิ์ (T<sub>b</sub>°)</th>
            <th>K<sub>b</sub> (°C/m)</th>
            <th>จุดเยือกแข็งบริสุทธิ์ (T<sub>f</sub>°)</th>
            <th>K<sub>f</sub> (°C/m)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>น้ำ (H<sub>2</sub>O)</strong></td><td>100.00 °C</td><td><strong>0.51</strong></td><td>0.00 °C</td><td><strong>1.86</strong></td></tr>
          <tr><td><strong>เบนซีน (C<sub>6</sub>H<sub>6</sub>)</strong></td><td>80.10 °C</td><td>2.53</td><td>5.50 °C</td><td>5.12</td></tr>
          <tr><td><strong>กรดแอซีติก (CH<sub>3</sub>COOH)</strong></td><td>117.90 °C</td><td>3.07</td><td>16.60 °C</td><td>3.90</td></tr>
          <tr><td><strong>เอทานอล (C<sub>2</sub>H<sub>5</sub>OH)</strong></td><td>78.40 °C</td><td>1.22</td><td>−114.60 °C</td><td>1.99</td></tr>
        </tbody>
      </table>
    </div>

    <!-- TOOL 3: COLLIGATIVE CALCULATOR -->
    <div class="sim-panel">
      <div class="tool-title">🌡️ เครื่องมือคำนวณจุดเดือด–จุดเยือกแข็ง (ΔT<sub>b</sub>, ΔT<sub>f</sub>) และหามวลโมเลกุลย้อนกลับ</div>

      <div class="ch5-preset-bar" id="ch5SolvPresets"></div>

      <div class="ch5-mode-bar" id="ch5ColModes">
        <button type="button" class="ch5-mode-btn active" data-mode="findT" onclick="ch5SetColMode('findT')">① หาจุดเดือด (T<sub>b</sub>) และจุดเยือกแข็ง (T<sub>f</sub>)</button>
        <button type="button" class="ch5-mode-btn" data-mode="findMw" onclick="ch5SetColMode('findMw')">② หามวลต่อโมล (MW) จาก ΔT<sub>b</sub> / ΔT<sub>f</sub></button>
      </div>

      <div id="ch5ColInputs"></div>
      <div class="ch5-result-panel" id="ch5ColReadout"></div>
    </div>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== HELPER ====================
function ch5ToggleSolution(btn, bodyId) {
  const body = document.getElementById(bodyId);
  if (!body) return;
  const isOpen = body.classList.toggle('open');
  btn.textContent = isOpen ? '🙈 ซ่อนวิธีทำ' : '👁️ แสดงวิธีทำ';
}

// ==================== TOOL 1: CONCENTRATION CONVERTER ====================
const CH5_CONC_PRESETS = [
  { id: 'h2so4', label: 'H₂SO₄ 98% (d=1.84)', mw: 98.0, d: 1.84, pct: 98.0 },
  { id: 'hcl',   label: 'HCl 36.5% (d=1.20)',  mw: 36.5, d: 1.20, pct: 36.5 },
  { id: 'naoh',  label: 'NaOH 10% (d=1.11)',   mw: 40.0, d: 1.11, pct: 10.0 },
  { id: 'glc',   label: 'กลูโคส 18% (d=1.07)', mw: 180.0, d: 1.07, pct: 18.0 },
  { id: 'etoh',  label: 'เอทานอล 46% (d=0.92)', mw: 46.0, d: 0.92, pct: 46.0 }
];

let ch5ConcPresetId = 'h2so4';
let ch5LastConcSrc = 'pct';

function ch5RenderConcPresets() {
  const bar = document.getElementById('ch5ConcPresets');
  if (!bar) return;
  bar.innerHTML = CH5_CONC_PRESETS.map(p => `
    <button type="button" class="ch5-preset-btn ${p.id === ch5ConcPresetId ? 'active' : ''}"
      onclick="ch5ApplyConcPreset('${p.id}')">${p.label}</button>
  `).join('');
}

function ch5ApplyConcPreset(id) {
  const p = CH5_CONC_PRESETS.find(item => item.id === id);
  if (!p) return;
  ch5ConcPresetId = id;
  document.getElementById('ch5ConcMw1').value = p.mw;
  document.getElementById('ch5ConcDens').value = p.d;
  document.getElementById('ch5InpPct').value = p.pct;
  ch5RenderConcPresets();
  ch5ConvertConc('pct');
}

function ch5RecomputeConc() {
  ch5ConcPresetId = null;
  ch5RenderConcPresets();
  ch5ConvertConc(ch5LastConcSrc);
}

function ch5ConvertConc(src) {
  ch5LastConcSrc = src;
  const mw1 = parseFloat(document.getElementById('ch5ConcMw1')?.value) || 0;
  const mw2 = 18.0; // Water solvent
  const d = parseFloat(document.getElementById('ch5ConcDens')?.value) || 0;

  const elPct = document.getElementById('ch5InpPct');
  const elMolar = document.getElementById('ch5InpMolar');
  const elMolal = document.getElementById('ch5InpMolal');
  const elX = document.getElementById('ch5InpX');
  const readout = document.getElementById('ch5ConcReadout');
  if (!elPct || !elMolar || !elMolal || !elX || !readout) return;

  ['ch5CardPct', 'ch5CardMol', 'ch5CardMola', 'ch5CardX'].forEach(id => {
    document.getElementById(id)?.classList.remove('active-src');
  });
  const cardMap = { pct: 'ch5CardPct', molar: 'ch5CardMol', molal: 'ch5CardMola', x: 'ch5CardX' };
  document.getElementById(cardMap[src])?.classList.add('active-src');

  if (mw1 <= 0 || d <= 0) {
    readout.innerHTML = '<span style="color:#be123c; font-weight:600;">กรุณาระบุ MW และความหนาแน่น (d) มากกว่า 0</span>';
    return;
  }

  let pct = 0, molar = 0, molal = 0, xSol = 0;

  if (src === 'pct') {
    pct = Math.min(99.99, Math.max(0.0001, parseFloat(elPct.value) || 0));
    const n1 = pct / mw1;
    const n2 = (100 - pct) / mw2;
    molar = (10 * pct * d) / mw1;
    molal = (1000 * pct) / (mw1 * (100 - pct));
    xSol = n1 / (n1 + n2);
  } else if (src === 'molar') {
    molar = Math.max(0, parseFloat(elMolar.value) || 0);
    const gSolute = molar * mw1;
    const gSoln = 1000 * d;
    if (gSolute >= gSoln) {
      readout.innerHTML = `<span style="color:#be123c; font-weight:600;">ค่า Molarity สูงเกินขีดจำกัดความหนาแน่น (มวลตัวถูกฯ ${gSolute.toFixed(1)} g ≥ มวลสารละลาย 1 L ${gSoln.toFixed(1)} g)</span>`;
      return;
    }
    const gSolvent = gSoln - gSolute;
    pct = (gSolute / gSoln) * 100;
    molal = (1000 * molar) / gSolvent;
    const n2 = gSolvent / mw2;
    xSol = molar / (molar + n2);
  } else if (src === 'molal') {
    molal = Math.max(0, parseFloat(elMolal.value) || 0);
    const gSolute = molal * mw1;
    const gSoln = 1000 + gSolute;
    pct = (gSolute / gSoln) * 100;
    molar = (1000 * molal * d) / gSoln;
    const n2 = 1000 / mw2;
    xSol = molal / (molal + n2);
  } else if (src === 'x') {
    xSol = Math.min(0.9999, Math.max(0.0001, parseFloat(elX.value) || 0));
    const g1 = xSol * mw1;
    const g2 = (1 - xSol) * mw2;
    pct = (g1 / (g1 + g2)) * 100;
    molal = (1000 * xSol) / g2;
    molar = (10 * pct * d) / mw1;
  }

  const fmt = v => (v === 0 ? '0' : Number(v.toPrecision(4)).toString());
  if (src !== 'pct') elPct.value = fmt(pct);
  if (src !== 'molar') elMolar.value = fmt(molar);
  if (src !== 'molal') elMolal.value = fmt(molal);
  if (src !== 'x') elX.value = fmt(xSol);

  const ppm = pct * 10000;
  readout.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; gap:8px; justify-content:space-between; align-items:center; margin-bottom:6px;">
      <strong>ผลลัพธ์ความเข้มข้นเทียบเท่าทุกหน่วย:</strong>
      <span class="pill green">${fmt(pct)}% w/w = ${fmt(molar)} M = ${fmt(molal)} m</span>
    </div>
    <div style="font-size:0.85rem; color:#334155; line-height:1.75;">
      • <strong>สูตรลัด M:</strong> (10 × ${fmt(pct)} × ${d}) ÷ ${mw1} = <strong>${fmt(molar)} mol/dm<sup>3</sup></strong><br>
      • <strong>เศษส่วนโมลตัวทำละลาย (X<sub>น้ำ</sub>):</strong> 1 − ${fmt(xSol)} = <strong>${fmt(1 - xSol)}</strong> &nbsp;|&nbsp; <strong>ความเข้มข้น ppm:</strong> ${Number(ppm.toPrecision(5)).toLocaleString()} ppm
    </div>
  `;
}

// ==================== TOOL 2: SOLUTION PREPARATION SIMULATOR ====================
const ch5PrepState = {
  mode: 'solid',
  mw: 40, c: 0.5, v: 250,
  c1: 12.0, c2: 0.5, v2: 250,
  mixC1: 2.0, mixV1: 100, mixC2: 0.5, mixV2: 300, mixVw: 100
};

function ch5SetPrepMode(mode) {
  ch5PrepState.mode = mode;
  document.querySelectorAll('#ch5PrepModes .ch5-mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
  ch5RenderPrepUI();
}

function ch5SetPrepVolQuick(field, val) {
  ch5PrepState[field] = val;
  ch5RenderPrepUI();
}

function ch5UpdatePrep(field, val) {
  ch5PrepState[field] = parseFloat(val) || 0;
  ch5CalcPrep();
}

function ch5RenderPrepUI() {
  const wrap = document.getElementById('ch5PrepInputs');
  if (!wrap) return;
  const s = ch5PrepState;

  if (s.mode === 'solid') {
    wrap.innerHTML = `
      <div class="ch5-conv-grid">
        <div class="ch5-conv-card">
          <label>มวลต่อโมลตัวถูกละลาย MW (g/mol)</label>
          <input type="number" step="any" min="0.1" class="ch5-inp" value="${s.mw}" oninput="ch5UpdatePrep('mw', this.value)" />
          <div class="ch5-mini-chips">
            <button type="button" class="ch5-chip" onclick="ch5SetPrepVolQuick('mw', 40)">NaOH (40)</button>
            <button type="button" class="ch5-chip" onclick="ch5SetPrepVolQuick('mw', 58.5)">NaCl (58.5)</button>
            <button type="button" class="ch5-chip" onclick="ch5SetPrepVolQuick('mw', 180)">กลูโคส (180)</button>
          </div>
        </div>
        <div class="ch5-conv-card c2">
          <label>ความเข้มข้นที่ต้องการ C (mol/dm<sup>3</sup>)</label>
          <input type="number" step="any" min="0" class="ch5-inp" value="${s.c}" oninput="ch5UpdatePrep('c', this.value)" />
        </div>
        <div class="ch5-conv-card c3">
          <label>ปริมาตรขวดวัดปริมาตร V (cm<sup>3</sup>)</label>
          <input type="number" step="any" min="1" class="ch5-inp" value="${s.v}" oninput="ch5UpdatePrep('v', this.value)" />
          <div class="ch5-mini-chips">
            <button type="button" class="ch5-chip" onclick="ch5SetPrepVolQuick('v', 100)">100</button>
            <button type="button" class="ch5-chip" onclick="ch5SetPrepVolQuick('v', 250)">250</button>
            <button type="button" class="ch5-chip" onclick="ch5SetPrepVolQuick('v', 500)">500</button>
            <button type="button" class="ch5-chip" onclick="ch5SetPrepVolQuick('v', 1000)">1000</button>
          </div>
        </div>
      </div>
    `;
  } else if (s.mode === 'dilute') {
    wrap.innerHTML = `
      <div class="ch5-conv-grid">
        <div class="ch5-conv-card">
          <label>ความเข้มข้นเริ่มต้น C<sub>1</sub> (mol/dm<sup>3</sup>)</label>
          <input type="number" step="any" min="0" class="ch5-inp" value="${s.c1}" oninput="ch5UpdatePrep('c1', this.value)" />
        </div>
        <div class="ch5-conv-card c2">
          <label>ความเข้มข้นที่ต้องการ C<sub>2</sub> (mol/dm<sup>3</sup>)</label>
          <input type="number" step="any" min="0" class="ch5-inp" value="${s.c2}" oninput="ch5UpdatePrep('c2', this.value)" />
        </div>
        <div class="ch5-conv-card c3">
          <label>ปริมาตรที่ต้องการเตรียม V<sub>2</sub> (cm<sup>3</sup>)</label>
          <input type="number" step="any" min="1" class="ch5-inp" value="${s.v2}" oninput="ch5UpdatePrep('v2', this.value)" />
          <div class="ch5-mini-chips">
            <button type="button" class="ch5-chip" onclick="ch5SetPrepVolQuick('v2', 100)">100</button>
            <button type="button" class="ch5-chip" onclick="ch5SetPrepVolQuick('v2', 250)">250</button>
            <button type="button" class="ch5-chip" onclick="ch5SetPrepVolQuick('v2', 500)">500</button>
          </div>
        </div>
      </div>
    `;
  } else {
    wrap.innerHTML = `
      <div class="ch5-conv-grid">
        <div class="ch5-conv-card">
          <label>ขวดที่ 1: C<sub>1</sub> (M) &amp; V<sub>1</sub> (cm<sup>3</sup>)</label>
          <div style="display:flex; gap:6px;">
            <input type="number" step="any" min="0" class="ch5-inp" value="${s.mixC1}" placeholder="C1" oninput="ch5UpdatePrep('mixC1', this.value)" />
            <input type="number" step="any" min="0" class="ch5-inp" value="${s.mixV1}" placeholder="V1" oninput="ch5UpdatePrep('mixV1', this.value)" />
          </div>
        </div>
        <div class="ch5-conv-card c2">
          <label>ขวดที่ 2: C<sub>2</sub> (M) &amp; V<sub>2</sub> (cm<sup>3</sup>)</label>
          <div style="display:flex; gap:6px;">
            <input type="number" step="any" min="0" class="ch5-inp" value="${s.mixC2}" placeholder="C2" oninput="ch5UpdatePrep('mixC2', this.value)" />
            <input type="number" step="any" min="0" class="ch5-inp" value="${s.mixV2}" placeholder="V2" oninput="ch5UpdatePrep('mixV2', this.value)" />
          </div>
        </div>
        <div class="ch5-conv-card c4">
          <label>เติมน้ำกลั่นเพิ่ม V<sub>น้ำ</sub> (cm<sup>3</sup>)</label>
          <input type="number" step="any" min="0" class="ch5-inp" value="${s.mixVw}" oninput="ch5UpdatePrep('mixVw', this.value)" />
        </div>
      </div>
    `;
  }
  ch5CalcPrep();
}

function ch5DrawFlaskSvg(leftTitle, leftSub, flaskVolText, flaskConcText, colorHex) {
  return `
    <svg viewBox="0 0 460 128" width="100%" height="auto" style="max-width:460px; display:block; margin-top:10px; font-family:'IBM Plex Sans Thai',sans-serif;">
      <rect x="2" y="2" width="456" height="124" rx="10" fill="#ffffff" stroke="#dce7e3"/>
      <!-- Step 1 Box -->
      <rect x="16" y="24" width="156" height="80" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="94" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">${leftTitle}</text>
      <text x="94" y="76" text-anchor="middle" font-size="11.5" font-weight="600" fill="#0f5e4b">${leftSub}</text>

      <!-- Arrow -->
      <line x1="182" y1="64" x2="232" y2="64" stroke="#188C6F" stroke-width="2.5"/>
      <polygon points="232,59 242,64 232,69" fill="#188C6F"/>
      <text x="210" y="54" text-anchor="middle" font-size="10.2" font-weight="700" fill="#475569">+ น้ำกลั่น</text>

      <!-- Volumetric Flask -->
      <g transform="translate(274, 12)">
        <rect x="15" y="4" width="14" height="36" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/>
        <line x1="13" y1="22" x2="31" y2="22" stroke="#dc2626" stroke-width="1.8"/>
        <path d="M 15,40 L 2,84 C 0,94 6,102 16,102 L 28,102 C 38,102 44,94 42,84 L 29,40 Z" fill="${colorHex}" stroke="#475569" stroke-width="1.8"/>
      </g>
      <text x="334" y="52" font-size="12.5" font-weight="700" fill="#0f172a">ขวดวัดปริมาตร ${flaskVolText}</text>
      <text x="334" y="73" font-size="12" font-weight="700" fill="#1d4ed8">${flaskConcText}</text>
      <text x="334" y="92" font-size="10.5" fill="#64748b">ปรับน้ำจนท้องน้ำแตะขีดพอดี</text>
    </svg>
  `;
}

function ch5CalcPrep() {
  const out = document.getElementById('ch5PrepReadout');
  if (!out) return;
  const s = ch5PrepState;

  if (s.mode === 'solid') {
    const moles = (s.c * s.v) / 1000;
    const grams = moles * s.mw;
    out.innerHTML = `
      <div style="font-size:1.05rem; font-weight:700; color:#0f5e4b;">ต้องชั่งสารบริสุทธิ์ = <span class="code-num" style="font-size:1.15rem;">${grams.toFixed(3)} g</span> (${moles.toFixed(4)} mol)</div>
      <div style="font-size:0.85rem; color:#334155; margin-top:4px;"><strong>วิธีคำนวณ:</strong> g = (${s.c} × ${s.mw} × ${s.v}) ÷ 1,000 = <strong>${grams.toFixed(3)} g</strong></div>
      ${ch5DrawFlaskSvg(`ชั่งสาร ${grams.toFixed(3)} g`, `MW = ${s.mw} g/mol`, `${s.v} cm³`, `ได้ความเข้มข้น ${s.c} M`, '#bbf7d0')}
    `;
  } else if (s.mode === 'dilute') {
    if (s.c1 <= 0 || s.c2 >= s.c1) {
      out.innerHTML = '<span style="color:#be123c; font-weight:600;">ความเข้มข้นเริ่มต้น C₁ ต้องมากกว่าความเข้มข้นที่ต้องการ C₂</span>';
      return;
    }
    const v1 = (s.c2 * s.v2) / s.c1;
    const vWater = Math.max(0, s.v2 - v1);
    out.innerHTML = `
      <div style="font-size:1.05rem; font-weight:700; color:#0f5e4b;">ต้องปิเปตต์สารตั้งต้น (V<sub>1</sub>) = <span class="code-num" style="font-size:1.15rem;">${v1.toFixed(2)} cm<sup>3</sup></span> (เติมน้ำอีก ≈ ${vWater.toFixed(2)} cm<sup>3</sup>)</div>
      <div style="font-size:0.85rem; color:#334155; margin-top:4px;"><strong>วิธีคำนวณ:</strong> V<sub>1</sub> = (${s.c2} × ${s.v2}) ÷ ${s.c1} = <strong>${v1.toFixed(2)} cm<sup>3</sup></strong></div>
      ${ch5DrawFlaskSvg(`ปิเปตต์ ${v1.toFixed(2)} cm³`, `จากสารตั้งต้น ${s.c1} M`, `${s.v2} cm³`, `เจือจางได้ ${s.c2} M`, '#bfdbfe')}
    `;
  } else {
    const vTot = s.mixV1 + s.mixV2 + s.mixVw;
    if (vTot <= 0) {
      out.innerHTML = '<span style="color:#be123c; font-weight:600;">กรุณาระบุปริมาตรรวมมากกว่า 0 cm³</span>';
      return;
    }
    const molTot = (s.mixC1 * s.mixV1 + s.mixC2 * s.mixV2) / 1000;
    const cFinal = (s.mixC1 * s.mixV1 + s.mixC2 * s.mixV2) / vTot;
    out.innerHTML = `
      <div style="font-size:1.05rem; font-weight:700; color:#0f5e4b;">ความเข้มข้นหลังผสม (C<sub>รวม</sub>) = <span class="code-num" style="font-size:1.15rem;">${cFinal.toFixed(4)} mol/dm<sup>3</sup></span></div>
      <div style="font-size:0.85rem; color:#334155; margin-top:4px;">
        <strong>วิธีคำนวณ:</strong> C<sub>รวม</sub> = [(${s.mixC1} × ${s.mixV1}) + (${s.mixC2} × ${s.mixV2})] ÷ (${s.mixV1} + ${s.mixV2} + ${s.mixVw}) = <strong>${cFinal.toFixed(4)} M</strong> (โมลรวม = ${molTot.toFixed(4)} mol)
      </div>
      ${ch5DrawFlaskSvg(`ขวด 1 + ขวด 2`, `รวม ${molTot.toFixed(3)} mol`, `${vTot} cm³`, `ความเข้มข้นรวม ${cFinal.toFixed(3)} M`, '#ddd6fe')}
    `;
  }
}

// ==================== TOOL 3: COLLIGATIVE PROPERTIES CALCULATOR ====================
const CH5_SOLVENTS = [
  { id: 'water',   label: 'น้ำ (H₂O)',           tb0: 100.00, kb: 0.51, tf0: 0.00,    kf: 1.86 },
  { id: 'benzene', label: 'เบนซีน (C₆H₆)',      tb0: 80.10,  kb: 2.53, tf0: 5.50,    kf: 5.12 },
  { id: 'acetic',  label: 'กรดแอซีติก',         tb0: 117.90, kb: 3.07, tf0: 16.60,   kf: 3.90 },
  { id: 'ethanol', label: 'เอทานอล (C₂H₅OH)',   tb0: 78.40,  kb: 1.22, tf0: -114.60, kf: 1.99 }
];

const ch5ColState = {
  solvId: 'water',
  mode: 'findT',
  g1: 18, mw1: 180, g2: 200, iFactor: 1,
  deltaType: 'tf', deltaT: 1.86
};

function ch5RenderSolvPresets() {
  const bar = document.getElementById('ch5SolvPresets');
  if (!bar) return;
  bar.innerHTML = CH5_SOLVENTS.map(s => `
    <button type="button" class="ch5-preset-btn ${s.id === ch5ColState.solvId ? 'active' : ''}"
      onclick="ch5SelectSolvent('${s.id}')">${s.label} (K<sub>b</sub>=${s.kb}, K<sub>f</sub>=${s.kf})</button>
  `).join('');
}

function ch5SelectSolvent(id) {
  ch5ColState.solvId = id;
  ch5RenderSolvPresets();
  ch5CalcColligative();
}

function ch5SetColMode(mode) {
  ch5ColState.mode = mode;
  document.querySelectorAll('#ch5ColModes .ch5-mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
  ch5RenderColUI();
}

function ch5SetColQuick(field, val) {
  ch5ColState[field] = val;
  ch5RenderColUI();
}

function ch5UpdateCol(field, val) {
  ch5ColState[field] = field === 'deltaType' ? val : (parseFloat(val) || 0);
  ch5CalcColligative();
}

function ch5RenderColUI() {
  const wrap = document.getElementById('ch5ColInputs');
  if (!wrap) return;
  const s = ch5ColState;

  const iChips = `
    <div class="ch5-mini-chips">
      <button type="button" class="ch5-chip" onclick="ch5SetColQuick('iFactor', 1)">i=1 (ไม่แตกตัว)</button>
      <button type="button" class="ch5-chip" onclick="ch5SetColQuick('iFactor', 2)">i=2 (NaCl)</button>
      <button type="button" class="ch5-chip" onclick="ch5SetColQuick('iFactor', 3)">i=3 (CaCl₂)</button>
    </div>
  `;

  if (s.mode === 'findT') {
    wrap.innerHTML = `
      <div class="ch5-conv-grid">
        <div class="ch5-conv-card">
          <label>มวลตัวถูกละลาย g<sub>1</sub> (g)</label>
          <input type="number" step="any" min="0" class="ch5-inp" value="${s.g1}" oninput="ch5UpdateCol('g1', this.value)" />
        </div>
        <div class="ch5-conv-card c2">
          <label>มวลต่อโมลตัวถูกฯ MW (g/mol)</label>
          <input type="number" step="any" min="0.1" class="ch5-inp" value="${s.mw1}" oninput="ch5UpdateCol('mw1', this.value)" />
        </div>
        <div class="ch5-conv-card c3">
          <label>มวลตัวทำละลาย g<sub>2</sub> (g)</label>
          <input type="number" step="any" min="0.1" class="ch5-inp" value="${s.g2}" oninput="ch5UpdateCol('g2', this.value)" />
        </div>
        <div class="ch5-conv-card c4">
          <label>แฟกเตอร์แวนท์ฮอฟฟ์ (i)</label>
          <input type="number" step="1" min="1" class="ch5-inp" value="${s.iFactor}" oninput="ch5UpdateCol('iFactor', this.value)" />
          ${iChips}
        </div>
      </div>
    `;
  } else {
    wrap.innerHTML = `
      <div class="ch5-conv-grid">
        <div class="ch5-conv-card">
          <label>ค่าที่วัดได้ (ΔT<sub>b</sub> หรือ ΔT<sub>f</sub>)</label>
          <select class="ch5-inp" onchange="ch5UpdateCol('deltaType', this.value)">
            <option value="tf" ${s.deltaType === 'tf' ? 'selected' : ''}>ΔT_f (จุดเยือกแข็งลดลง)</option>
            <option value="tb" ${s.deltaType === 'tb' ? 'selected' : ''}>ΔT_b (จุดเดือดเพิ่มขึ้น)</option>
          </select>
        </div>
        <div class="ch5-conv-card c2">
          <label>ผลต่างอุณหภูมิ ΔT (°C)</label>
          <input type="number" step="any" min="0.0001" class="ch5-inp" value="${s.deltaT}" oninput="ch5UpdateCol('deltaT', this.value)" />
        </div>
        <div class="ch5-conv-card c3">
          <label>มวลตัวถูกฯ g<sub>1</sub> (g) &amp; ตัวทำละลาย g<sub>2</sub> (g)</label>
          <div style="display:flex; gap:6px;">
            <input type="number" step="any" min="0.001" class="ch5-inp" value="${s.g1}" placeholder="g1" oninput="ch5UpdateCol('g1', this.value)" />
            <input type="number" step="any" min="0.1" class="ch5-inp" value="${s.g2}" placeholder="g2" oninput="ch5UpdateCol('g2', this.value)" />
          </div>
        </div>
        <div class="ch5-conv-card c4">
          <label>แฟกเตอร์แวนท์ฮอฟฟ์ (i)</label>
          <input type="number" step="1" min="1" class="ch5-inp" value="${s.iFactor}" oninput="ch5UpdateCol('iFactor', this.value)" />
          ${iChips}
        </div>
      </div>
    `;
  }
  ch5CalcColligative();
}

function ch5CalcColligative() {
  const out = document.getElementById('ch5ColReadout');
  if (!out) return;
  const s = ch5ColState;
  const solv = CH5_SOLVENTS.find(x => x.id === s.solvId) || CH5_SOLVENTS[0];
  const iVal = Math.max(1, s.iFactor || 1);

  if (s.mode === 'findT') {
    if (s.mw1 <= 0 || s.g2 <= 0) {
      out.innerHTML = '<span style="color:#be123c; font-weight:600;">กรุณากรอก MW และมวลตัวทำละลายมากกว่า 0</span>';
      return;
    }
    const molality = (1000 * s.g1) / (s.mw1 * s.g2);
    const dTb = iVal * solv.kb * molality;
    const dTf = iVal * solv.kf * molality;
    const tbSoln = solv.tb0 + dTb;
    const tfSoln = solv.tf0 - dTf;

    out.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; gap:8px; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <div><strong>โมแลลิตี (m) = <span class="code-num">${molality.toFixed(3)} mol/kg</span></strong> &nbsp;(โมแลลิตีอนุภาครวม i · m = ${(iVal * molality).toFixed(3)} m)</div>
        <span class="pill blue">${solv.label}</span>
      </div>
      <div class="grid-2" style="gap:10px;">
        <div class="mini-card" style="padding:10px 12px; border-left:4px solid #dc2626;">
          <div style="font-size:0.82rem; font-weight:700; color:#b91c1c;">🔥 จุดเดือดสารละลาย (T<sub>b</sub>)</div>
          <div style="font-size:1.14rem; font-weight:800; color:#0f172a; margin:4px 0;">${tbSoln.toFixed(2)} °C <span style="font-size:0.82rem; color:#dc2626;">(เพิ่ม +${dTb.toFixed(2)} °C)</span></div>
          <div style="font-size:0.8rem; color:#475569;">ΔT<sub>b</sub> = ${iVal} × ${solv.kb} × ${molality.toFixed(3)} = ${dTb.toFixed(2)} °C</div>
        </div>
        <div class="mini-card" style="padding:10px 12px; border-left:4px solid #2563eb;">
          <div style="font-size:0.82rem; font-weight:700; color:#1d4ed8;">❄️ จุดเยือกแข็งสารละลาย (T<sub>f</sub>)</div>
          <div style="font-size:1.14rem; font-weight:800; color:#0f172a; margin:4px 0;">${tfSoln.toFixed(2)} °C <span style="font-size:0.82rem; color:#2563eb;">(ลดลง −${dTf.toFixed(2)} °C)</span></div>
          <div style="font-size:0.8rem; color:#475569;">ΔT<sub>f</sub> = ${iVal} × ${solv.kf} × ${molality.toFixed(3)} = ${dTf.toFixed(2)} °C</div>
        </div>
      </div>
    `;
  } else {
    const kVal = s.deltaType === 'tb' ? solv.kb : solv.kf;
    const labelK = s.deltaType === 'tb' ? 'K<sub>b</sub>' : 'K<sub>f</sub>';
    if (s.deltaT <= 0 || s.g1 <= 0 || s.g2 <= 0) {
      out.innerHTML = '<span style="color:#be123c; font-weight:600;">กรุณากรอก ΔT, g₁ และ g₂ มากกว่า 0</span>';
      return;
    }
    const m = s.deltaT / (iVal * kVal);
    const mwCalc = (1000 * s.g1) / (m * s.g2);
    out.innerHTML = `
      <div style="font-size:1.12rem; font-weight:700; color:#0f5e4b;">มวลต่อโมลของตัวถูกละลาย (MW) = <span class="code-num" style="font-size:1.22rem;">${mwCalc.toFixed(2)} g/mol</span></div>
      <div style="font-size:0.86rem; color:#334155; margin-top:6px; line-height:1.8;">
        1. หาโมแลลิตี: m = ΔT ÷ (i · ${labelK}) = ${s.deltaT} ÷ (${iVal} × ${kVal}) = <strong>${m.toFixed(4)} mol/kg</strong><br>
        2. หามวลต่อโมล: MW = (1,000 × ${s.g1}) ÷ (${m.toFixed(4)} × ${s.g2}) = <strong>${mwCalc.toFixed(2)} g/mol</strong>
      </div>
    `;
  }
}

// ==================== REGISTER CHAPTER 5 ====================
registerChapter({
  id: 'ch5',
  subNavHtml: CH5_SUBNAV_HTML,
  contentHtml: CH5_HTML,
  init() {
    injectChapter5Styles();
    ch5RenderConcPresets();
    ch5ConvertConc('pct');
    ch5RenderPrepUI();
    ch5RenderSolvPresets();
    ch5RenderColUI();
  }
});