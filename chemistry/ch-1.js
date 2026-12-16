// ==================== CHAPTER 1: PLUG-AND-PLAY MODULE ====================
const CH1_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch1">
  <a href="#sec-ch1-safety" onclick="closeSidebarMobile()">1.1 ความปลอดภัยในห้องปฏิบัติการ</a>
  <a href="#sec-ch1-ghs" onclick="closeSidebarMobile()">1.2 สัญลักษณ์ความเป็นอันตราย GHS</a>
  <a href="#sec-ch1-nfpa" onclick="closeSidebarMobile()">1.3 ระบบเพชรอันตราย NFPA 704</a>
  <a href="#sec-ch1-glassware" onclick="closeSidebarMobile()">1.4 เครื่องแก้วและการอ่านท้องน้ำ</a>
  <a href="#sec-ch1-accprec" onclick="closeSidebarMobile()">1.5 ความแม่น (Accuracy) และความเที่ยง (Precision)</a>
</nav>
`;

const CH1_HTML = `
<!-- ==================== CHAPTER 1: LAB SAFETY & SKILLS ==================== -->
<div id="view-ch1" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">เคมี ม.4 • บทที่ 1</span>
    <h2>ความปลอดภัยและทักษะในปฏิบัติการเคมี</h2>
    <p>สรุปหลักความปลอดภัยในการทำงานกับสารเคมี ฉลากมาตรฐานสากล GHS และ NFPA 704 การเลือกใช้เครื่องแก้วและฝึกอ่านท้องน้ำโค้งเว้า รวมถึงการวิเคราะห์ความแม่นและความเที่ยงของผลการวัด</p>
  </section>

  <!-- SECTION 1.1: LAB SAFETY -->
  <section class="card" id="sec-ch1-safety">
    <div class="section-title">
      <div class="section-num">1.1</div>
      <h3>ความปลอดภัยในการทำงานกับสารเคมีและปฏิบัติการเคมี</h3>
    </div>

    <div class="grid-2">
      <div class="mini-card">
        <h5>ก่อนและระหว่างการทดลอง (Lab Safety Rules)</h5>
        <ul>
          <li>ศึกษาวิธีทดลองและ <strong>เอกสารข้อมูลความปลอดภัย (SDS)</strong> ของสารเคมีทุกชนิดก่อนลงมือทำ</li>
          <li>สวมอุปกรณ์ป้องกันส่วนบุคคล (<strong>PPE</strong>) ได้แก่ แว่นตานิรภัย เสื้อกาวน์ ถุงมือ และรองเท้าหุ้มส้น</li>
          <li><strong>การเจือจางกรดเข้มข้น:</strong> ต้องค่อยๆ <strong>เทกรดลงในน้ำ (Acid into Water)</strong> พร้อมคนตลอดเวลา ห้ามเทน้ำลงกรดเพราะความร้อนจะทำให้น้ำเดือดกระเด็น</li>
          <li><strong>การดมกลิ่นสาร:</strong> ใช้มือโบกไอสารเบาๆ เข้าหาจมูก ห้ามก้มดมที่ปากภาชนะโดยตรง และห้ามรับประทานอาหารหรือดื่มน้ำในห้องปฏิบัติการ</li>
          <li>สารระเหยง่าย สารพิษ หรือสารที่มีควันฉุน ต้องปฏิบัติงานภายใน <strong>ตู้ดูดควัน (Fume Hood)</strong> เท่านั้น</li>
        </ul>
      </div>

      <div class="mini-card">
        <h5>การปฐมพยาบาลและการกำจัดของเสียเคมี</h5>
        <ul>
          <li><strong>สารเคมีเข้าตาหรือโดนผิวหนัง:</strong> ล้างด้วยน้ำสะอาดไหลผ่านทันทีอย่างน้อย <strong>15 นาที</strong> ห้ามนำกรดหรือเบสมาสะเทินกันบนผิวหนัง</li>
          <li><strong>สารไวไฟติดไฟ:</strong> ใช้ผ้าเปียกคลุมหรือถังดับเพลิงชนิด CO₂ / ผงเคมีแห้ง (ห้ามใช้น้ำกับไฟจากโลหะหมู่ 1A หรือตัวทำละลายอินทรีย์ที่เบากว่าน้ำ)</li>
          <li><strong>การทิ้งของเสียเคมี:</strong> แยกทิ้งตามภาชนะที่กำหนด (สารละลายกรด–เบส, โลหะหนัก, ตัวทำละลายอินทรีย์) ห้ามเทสารพิษหรือสารที่ไม่ละลายน้ำลงอ่างล้างมือ</li>
          <li><strong>สารเคมีเหลือใช้:</strong> ห้ามเทกลับเข้าขวดสารเดิมโดยเด็ดขาดเพื่อป้องกันการปนเปื้อน</li>
        </ul>
      </div>
    </div>
  </section>

  <!-- SECTION 1.2: GHS 9 PICTOGRAMS -->
  <section class="card" id="sec-ch1-ghs">
    <div class="section-title">
      <div class="section-num">1.2</div>
      <h3>สัญลักษณ์ความเป็นอันตรายระบบ GHS (Globally Harmonized System)</h3>
    </div>

    <p>ระบบ <strong>GHS</strong> ใช้รูปสัญลักษณ์ข้าวหลามตัดกรอบสีแดงพื้นขาวทั้งหมด <strong>9 รูปแบบ</strong> แบ่งเป็นอันตรายทางกายภาพ อันตรายต่อสุขภาพ และอันตรายต่อสิ่งแวดล้อม — <strong>คลิกที่แต่ละรูป</strong> เพื่อดูความหมาย ตัวอย่างสาร และแนวทางป้องกัน:</p>

    <div class="sim-panel">
      <div class="tool-title">⚠️ สำรวจสัญลักษณ์ความเป็นอันตราย GHS ทั้ง 9 แบบ</div>
      <div class="ghs-grid" id="ghsGrid"></div>
      <div class="reading-box" id="ghsDetailBox" style="margin-top:14px;"></div>
    </div>
  </section>

  <!-- SECTION 1.3: NFPA 704 DIAMOND -->
  <section class="card" id="sec-ch1-nfpa">
    <div class="section-title">
      <div class="section-num">1.3</div>
      <h3>ระบบเพชรอันตราย NFPA 704 (National Fire Protection Association)</h3>
    </div>

    <p>ป้าย <strong>NFPA 704</strong> แสดงระดับความอันตรายด้วยสี 4 ช่อง โดยตัวเลข <strong>0 = ไม่อันตราย</strong> ไปจนถึง <strong>4 = อันตรายรุนแรงที่สุด</strong> เพื่อช่วยประเมินสถานการณ์ฉุกเฉินได้อย่างรวดเร็ว:</p>

    <div class="sim-panel">
      <div class="tool-title">💎 เครื่องมือทดลองสร้างและอ่านป้าย NFPA 704</div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
        <button class="btn-sm outline" type="button" onclick="setNfpaPreset(3, 0, 2, 'W', 'กรดซัลฟิวริกเข้มข้น (H₂SO₄)')">H₂SO₄ เข้มข้น</button>
        <button class="btn-sm outline" type="button" onclick="setNfpaPreset(2, 3, 0, 'NONE', 'เอทานอล (C₂H₅OH)')">เอทานอล</button>
        <button class="btn-sm outline" type="button" onclick="setNfpaPreset(3, 3, 2, 'W', 'โลหะโซเดียม (Na)')">โลหะโซเดียม</button>
        <button class="btn-sm outline" type="button" onclick="setNfpaPreset(2, 0, 1, 'OX', 'โพแทสเซียมเปอร์แมงกาเนต (KMnO₄)')">KMnO₄</button>
        <button class="btn-sm outline" type="button" onclick="setNfpaPreset(0, 0, 0, 'NONE', 'น้ำกลั่น (H₂O)')">น้ำกลั่น</button>
      </div>

      <div class="nfpa-layout">
        <div class="svg-stage" id="nfpaSvgStage" style="display:flex; align-items:center; justify-content:center; margin-bottom:0;"></div>

        <div class="controls-stack" style="margin-bottom:0;">
          <div class="control-group">
            <div class="control-header">
              <span>🔵 อันตรายต่อสุขภาพ (Health)</span>
              <span class="val-badge" id="lblNfpaH">3</span>
            </div>
            <div class="slider-row">
              <button class="step-btn" type="button" onclick="stepSlider('nfpaHealth', -1)">−</button>
              <input type="range" id="nfpaHealth" min="0" max="4" step="1" value="3" oninput="renderNfpaDiamond(false)" />
              <button class="step-btn" type="button" onclick="stepSlider('nfpaHealth', 1)">+</button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-header">
              <span>🔴 ความไวไฟ (Flammability)</span>
              <span class="val-badge" id="lblNfpaF">0</span>
            </div>
            <div class="slider-row">
              <button class="step-btn" type="button" onclick="stepSlider('nfpaFlam', -1)">−</button>
              <input type="range" id="nfpaFlam" min="0" max="4" step="1" value="0" oninput="renderNfpaDiamond(false)" />
              <button class="step-btn" type="button" onclick="stepSlider('nfpaFlam', 1)">+</button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-header">
              <span>🟡 ความว่องไวต่อปฏิกิริยา (Instability)</span>
              <span class="val-badge" id="lblNfpaI">2</span>
            </div>
            <div class="slider-row">
              <button class="step-btn" type="button" onclick="stepSlider('nfpaInstab', -1)">−</button>
              <input type="range" id="nfpaInstab" min="0" max="4" step="1" value="2" oninput="renderNfpaDiamond(false)" />
              <button class="step-btn" type="button" onclick="stepSlider('nfpaInstab', 1)">+</button>
            </div>
          </div>

          <div class="control-group">
            <div class="field" style="margin:0;">
              <label for="nfpaSpec">⚪ ข้อมูลอันตรายเฉพาะ (Special Hazard)</label>
              <select id="nfpaSpec" onchange="renderNfpaDiamond(false)">
                <option value="NONE">ไม่มีสัญลักษณ์พิเศษ</option>
                <option value="W" selected>₩ — ทำปฏิกิริยารุนแรงกับน้ำ (ห้ามโดนน้ำ)</option>
                <option value="OX">OX — สารออกซิไดซ์</option>
                <option value="SA">SA — แก๊สแทนที่ออกซิเจน</option>
                <option value="COR">COR — สารกัดกร่อน</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div class="reading-box" id="nfpaReading" style="margin-top:14px;"></div>
    </div>
  </section>

  <!-- SECTION 1.4: GLASSWARE & MENISCUS -->
  <section class="card" id="sec-ch1-glassware">
    <div class="section-title">
      <div class="section-num">1.4</div>
      <h3>อุปกรณ์วัดปริมาตรและการอ่านค่าส่วนโค้งของของเหลว (Meniscus)</h3>
    </div>

    <div class="svg-stage" id="glasswareAnatomyStage"></div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>อุปกรณ์เครื่องแก้ว</th>
            <th>ระดับความแม่นยำ</th>
            <th>การใช้งานที่เหมาะสม</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>บีกเกอร์ / ขวดรูปกรวย</strong></td>
            <td><span class="pill amber">หยาบ (±5%)</span></td>
            <td>ใส่สาร ผสมสาร อุ่นสาร หรือใช้รองรับสารในการไทเทรต (ไม่ใช้ตวงปริมาตรที่ต้องการความแม่นยำ)</td>
          </tr>
          <tr>
            <td><strong>กระบอกตวง (Graduated Cylinder)</strong></td>
            <td><span class="pill blue">ปานกลาง</span></td>
            <td>ตวงของเหลวทั่วไปได้หลายปริมาตร ขีดสเกลเพิ่มจากด้านล่างขึ้นด้านบน</td>
          </tr>
          <tr>
            <td><strong>ปิเปตต์ (Pipette)</strong></td>
            <td><span class="pill green">สูงมาก</span></td>
            <td>ดูดและถ่ายเทสารละลายในปริมาตรที่แน่นอน (แบบปริมาตรได้ค่าเดียวแม่นที่สุด)</td>
          </tr>
          <tr>
            <td><strong>บิวเรตต์ (Burette)</strong></td>
            <td><span class="pill green">สูงมาก (0.01 mL)</span></td>
            <td>ไขสารละลายทีละหยดในงานไทเทรต สเกล 0.00 อยู่ด้านบนและเพิ่มขึ้นลงด้านล่าง</td>
          </tr>
          <tr>
            <td><strong>ขวดกำหนดปริมาตร (Volumetric Flask)</strong></td>
            <td><span class="pill green">สูงที่สุด</span></td>
            <td>เตรียมสารละลายให้มีความเข้มข้นแน่นอนตามปริมาตรที่ขีดกำหนดเพียงขีดเดียว</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="sim-panel">
      <div class="tool-title">🧪 เครื่องมือจำลองการอ่านส่วนโค้งของของเหลว (Meniscus) และ Parallax Error</div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
        <button class="btn-sm outline" type="button" onclick="setEyeAngle(0)">ระดับสายตาพอดี (0°)</button>
        <button class="btn-sm outline" type="button" onclick="setEyeAngle(18)">มองจากมุมสูง (+18°)</button>
        <button class="btn-sm outline" type="button" onclick="setEyeAngle(-18)">มองจากมุมต่ำ (−18°)</button>
      </div>

      <div class="controls-grid-spacious">
        <div class="control-group">
          <div class="field" style="margin:0;">
            <label for="meniscusLiquid">ชนิดของเหลวในกระบอกตวง</label>
            <select id="meniscusLiquid" onchange="renderMeniscusSim()">
              <option value="water" selected>น้ำ / สารละลายใส (ส่วนโค้งเว้า — อ่านท้องน้ำ)</option>
              <option value="kmno4">สารละลายสีเข้มทึบแสง เช่น KMnO₄ (อ่านขอบบน)</option>
              <option value="mercury">ปรอท Hg (ส่วนโค้งนูน — อ่านยอดโค้งนูน)</option>
            </select>
          </div>
        </div>

        <div class="control-group">
          <div class="control-header">
            <span>ปริมาตรจริงของของเหลว</span>
            <span class="val-badge" id="lblMeniscusVol">32.5 mL</span>
          </div>
          <div class="slider-row">
            <button class="step-btn" type="button" onclick="stepSlider('meniscusVol', -0.5)">−</button>
            <input type="range" id="meniscusVol" min="15" max="45" step="0.5" value="32.5" oninput="renderMeniscusSim()" />
            <button class="step-btn" type="button" onclick="stepSlider('meniscusVol', 0.5)">+</button>
          </div>
        </div>

        <div class="control-group">
          <div class="control-header">
            <span>มุมระดับสายตาผู้สังเกต</span>
            <span class="val-badge" id="lblMeniscusEye">ระดับสายตา (0°)</span>
          </div>
          <div class="slider-row">
            <button class="step-btn" type="button" onclick="stepSlider('meniscusEye', -5)">−</button>
            <input type="range" id="meniscusEye" min="-25" max="25" step="1" value="0" oninput="renderMeniscusSim()" />
            <button class="step-btn" type="button" onclick="stepSlider('meniscusEye', 5)">+</button>
          </div>
        </div>
      </div>

      <div class="svg-stage" id="meniscusStage"></div>
      <div class="reading-box" id="meniscusReading"></div>
    </div>
  </section>

  <!-- SECTION 1.5: ACCURACY & PRECISION -->
  <section class="card" id="sec-ch1-accprec">
    <div class="section-title">
      <div class="section-num">1.5</div>
      <h3>ความแม่น (Accuracy) และความเที่ยง (Precision)</h3>
    </div>

    <div class="grid-2">
      <div class="mini-card">
        <h5>ความแม่น (Accuracy)</h5>
        <p style="margin-bottom:6px;">ความใกล้เคียงของ <strong>ค่าที่วัดได้ (หรือค่าเฉลี่ย)</strong> เทียบกับ <strong>ค่าจริง (True Value)</strong> หากคลาดเคลื่อนมากมักเกิดจาก <em>ความคลาดเคลื่อนเชิงระบบ (Systematic Error)</em> เช่น เครื่องชั่งไม่ได้ตั้งศูนย์</p>
      </div>
      <div class="mini-card">
        <h5>ความเที่ยง (Precision)</h5>
        <p style="margin-bottom:6px;">ความใกล้เคียงกันเองของ <strong>ข้อมูลที่วัดซ้ำหลายครั้ง</strong> (เกาะกลุ่มชิดกัน) หากกระจายตัวมากมักเกิดจาก <em>ความคลาดเคลื่อนเชิงสุ่ม (Random Error)</em> เช่น ความไม่สม่ำเสมอของผู้วัด</p>
      </div>
    </div>

    <div class="formula-box">
      <div class="eq-line">
        <span class="eq-seg">ร้อยละความคลาดเคลื่อน (%Error) = <span class="frac"><span class="num">|<var>x̄</var> − <var>x</var><sub>true</sub>|</span><span class="den"><var>x</var><sub>true</sub></span></span> × 100%</span>
        <span class="eq-sep">|</span>
        <span class="eq-seg">พิสัย (Range) = <var>x</var><sub>max</sub> − <var>x</var><sub>min</sub></span>
      </div>
    </div>

    <h4>เปรียบเทียบ 4 กรณีของความแม่นและความเที่ยง</h4>
    <div class="decomp-grid" id="accPrec4Cases"></div>

    <!-- Interactive Target Simulator -->
    <div class="sim-panel">
      <div class="tool-title">🎯 เครื่องมือจำลองเป้ายิงความแม่น (Accuracy) และความเที่ยง (Precision)</div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
        <button class="btn-sm outline" type="button" onclick="setTargetPreset(6, 10)">แม่นสูง • เที่ยงสูง</button>
        <button class="btn-sm outline" type="button" onclick="setTargetPreset(58, 10)">แม่นต่ำ • เที่ยงสูง</button>
        <button class="btn-sm outline" type="button" onclick="setTargetPreset(8, 46)">แม่นสูง • เที่ยงต่ำ</button>
        <button class="btn-sm outline" type="button" onclick="setTargetPreset(55, 48)">แม่นต่ำ • เที่ยงต่ำ</button>
        <button class="btn-sm" type="button" onclick="rerollTargetShots()">🎲 สุ่มทดลองยิงใหม่</button>
      </div>

      <div class="controls-grid-spacious">
        <div class="control-group">
          <div class="control-header">
            <span>ความเบี่ยงเบนจากค่าจริง (Systematic Bias)</span>
            <span class="val-badge" id="lblSimBias">10 px</span>
          </div>
          <div class="slider-row">
            <button class="step-btn" type="button" onclick="stepSlider('simBias', -5)">−</button>
            <input type="range" id="simBias" min="0" max="80" step="2" value="10" oninput="rerollTargetShots()" />
            <button class="step-btn" type="button" onclick="stepSlider('simBias', 5)">+</button>
          </div>
        </div>

        <div class="control-group">
          <div class="control-header">
            <span>การกระจายตัวของข้อมูล (Random Spread)</span>
            <span class="val-badge" id="lblSimSpread">14 px</span>
          </div>
          <div class="slider-row">
            <button class="step-btn" type="button" onclick="stepSlider('simSpread', -4)">−</button>
            <input type="range" id="simSpread" min="5" max="60" step="2" value="14" oninput="rerollTargetShots()" />
            <button class="step-btn" type="button" onclick="stepSlider('simSpread', 4)">+</button>
          </div>
        </div>

        <div class="control-group">
          <div class="control-header">
            <span>จำนวนครั้งที่วัดซ้ำ (n)</span>
            <span class="val-badge" id="lblSimN">8 ครั้ง</span>
          </div>
          <div class="slider-row">
            <button class="step-btn" type="button" onclick="stepSlider('simN', -1)">−</button>
            <input type="range" id="simN" min="3" max="20" step="1" value="8" oninput="rerollTargetShots()" />
            <button class="step-btn" type="button" onclick="stepSlider('simN', 1)">+</button>
          </div>
        </div>
      </div>

      <div class="svg-stage" style="padding:8px;">
        <canvas id="targetCanvas" style="width:100%; aspect-ratio: 720 / 320; height:auto; display:block; border-radius:8px; background:#0f172a;"></canvas>
      </div>
      <div class="reading-box" id="targetReading"></div>
    </div>

    <!-- Experimental Data Evaluator -->
    <div class="tool-box">
      <div class="tool-title">📊 เครื่องมือประเมินชุดข้อมูลการทดลอง (คำนวณ x̄, %Error, Range และ SD)</div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
        <button class="btn-sm outline" type="button" onclick="loadExpPreset(10.00, '9.98, 10.01, 10.02, 9.99, 10.00')">ชุดข้อมูล: แม่นสูง + เที่ยงสูง</button>
        <button class="btn-sm outline" type="button" onclick="loadExpPreset(10.00, '9.21, 9.23, 9.20, 9.22, 9.24')">ชุดข้อมูล: แม่นต่ำ + เที่ยงสูง</button>
        <button class="btn-sm outline" type="button" onclick="loadExpPreset(10.00, '9.40, 10.55, 9.75, 10.35, 9.95')">ชุดข้อมูล: แม่นสูง + เที่ยงต่ำ</button>
      </div>

      <div class="kin-grid">
        <div class="field">
          <label for="expTrueVal">ค่าจริง / ค่ามาตรฐาน (True Value)</label>
          <input type="number" id="expTrueVal" step="any" value="10.00" oninput="evaluateExpData()" />
        </div>
        <div class="field" style="grid-column: span 2;">
          <label for="expDataInput">ค่าที่วัดได้จากการทดลอง (คั่นด้วยจุลภาคหรือเว้นวรรค)</label>
          <input type="text" id="expDataInput" value="9.98, 10.01, 10.02, 9.99, 10.00" oninput="evaluateExpData()" />
        </div>
      </div>

      <div class="conv-result" id="expDataOutput"></div>
    </div>

    <div class="chapter-footer-nav">
      <a class="btn-sm secondary" href="../index.html" style="text-decoration:none;">← กลับหน้าเลือกวิชาทั้งหมด</a>
      <span style="font-size:0.88rem; font-weight:600; color:var(--primary-dark);">✓ จบบทที่ 1: ความปลอดภัยและทักษะฯ</span>
    </div>
  </section>
</div>
`;

// ==================== AUTO-MOUNT HTML & SIDEBAR ====================
function mountChapter1() {
  // 1. ปลดล็อกปุ่มบทที่ 1 ใน Sidebar และแทรกเมนูย่อย
  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    let ch1Btn = document.getElementById('btn-ch1');
    if (!ch1Btn) {
      const buttons = Array.from(sidebar.querySelectorAll('.chapter-btn'));
      ch1Btn = buttons.find(b => b.textContent.includes('บทที่ 1'));
    }
    if (ch1Btn) {
      ch1Btn.id = 'btn-ch1';
      ch1Btn.classList.remove('locked');
      ch1Btn.removeAttribute('disabled');
      ch1Btn.setAttribute('onclick', "switchChapter('ch1')");
      const soonBadge = ch1Btn.querySelector('.badge-soon');
      if (soonBadge) soonBadge.remove();

      if (!document.getElementById('sub-ch1')) {
        ch1Btn.insertAdjacentHTML('afterend', CH1_SUBNAV_HTML);
      }
    }
  }

  // 2. แทรกเนื้อหาบทที่ 1 เข้า <main> (ไว้ด้านบนสุดเสมอ)
  const mainEl = document.querySelector('main.main');
  if (mainEl && !document.getElementById('view-ch1')) {
    mainEl.insertAdjacentHTML('afterbegin', CH1_HTML);
  }

  // 3. สังเกตการกลับมาเปิดบทที่ 1 เพื่อรีวาด targetCanvas ให้ชัดพอดีจอ
  const viewCh1 = document.getElementById('view-ch1');
  if (viewCh1 && !viewCh1.dataset.ch1Observed) {
    const observer = new MutationObserver(() => {
      if (viewCh1.classList.contains('active')) {
        setTimeout(drawTargetCanvas, 30);
      }
    });
    observer.observe(viewCh1, { attributes: true, attributeFilter: ['class'] });
    viewCh1.dataset.ch1Observed = '1';
  }
}

// ==================== 1.2 GHS 9 PICTOGRAMS EXPLORER ====================
const GHS_DATA = [
  {
    code: 'GHS01',
    th: 'วัตถุระเบิด',
    en: 'Exploding Bomb',
    group: 'อันตรายทางกายภาพ (Physical Hazard)',
    signal: 'อันตราย (Danger)',
    desc: 'สารระเบิดได้ สารที่ทำปฏิกิริยาได้เอง (Self-reactive) และเปอร์ออกไซด์อินทรีย์ที่อาจระเบิดเมื่อได้รับแรงกระแทก แรงเสียดสี หรือความร้อน',
    examples: 'แอมโมเนียมไนเตรต (NH₄NO₃), กรดพิคริกแห้ง, ไนโตรกลีเซอรีน',
    precaution: 'เก็บให้ห่างจากแหล่งความร้อน เปลวไฟ ประกายไฟ และหลีกเลี่ยงการกระแทกหรือขัดสี',
    icon: `<circle cx="42" cy="54" r="10" fill="#111"/>
           <path d="M49 46 L56 38 M52 50 L64 46 M46 42 L48 30 M56 54 L66 58 M35 45 L28 37 M57 38 L63 32" stroke="#111" stroke-width="2.8" stroke-linecap="round"/>
           <polygon points="56,36 60,40 53,41" fill="#111"/>
           <circle cx="62" cy="39" r="2.2" fill="#111"/><circle cx="66" cy="50" r="2" fill="#111"/>`
  },
  {
    code: 'GHS02',
    th: 'สารไวไฟ',
    en: 'Flame',
    group: 'อันตรายทางกายภาพ (Physical Hazard)',
    signal: 'อันตราย / ระวัง',
    desc: 'แก๊ส ของเหลว หรือของแข็งไวไฟ รวมถึงสารที่ลุกติดไฟได้เองในอากาศหรือทำปฏิกิริยากับน้ำแล้วให้แก๊สไวไฟ',
    examples: 'เอทานอล (C₂H₅OH), อะซิโตน, เฮกเซน, โลหะโซเดียม, แก๊สไฮโดรเจน',
    precaution: 'ปิดฝาให้สนิท เก็บในตู้สารไวไฟ ห่างจากเปลวไฟ ตะเกียงแอลกอฮอล์ และประกายไฟฟ้า',
    icon: `<path d="M50 24 C56 34, 65 42, 62 56 C60 64, 54 68, 49 68 C40 68, 35 61, 36 51 C37 44, 41 40, 42 35 C45 40, 44 45, 47 45 C47 38, 47 30, 50 24 Z" fill="#111"/>
           <path d="M50 47 C54 52, 55 59, 49 63 C45 62, 44 56, 47 52 C48 50, 49 49, 50 47 Z" fill="#fff"/>
           <line x1="34" y1="71" x2="66" y2="71" stroke="#111" stroke-width="3" stroke-linecap="round"/>`
  },
  {
    code: 'GHS03',
    th: 'สารออกซิไดซ์',
    en: 'Flame over Circle',
    group: 'อันตรายทางกายภาพ (Physical Hazard)',
    signal: 'อันตราย / ระวัง',
    desc: 'สารที่ให้ออกซิเจนหรือช่วยสนับสนุนการเผาไหม้ ทำให้สารอื่นลุกติดไฟหรือระเบิดได้รุนแรงยิ่งขึ้น แม้ตัวมันเองอาจไม่ติดไฟ',
    examples: 'โพแทสเซียมเปอร์แมงกาเนต (KMnO₄), H₂O₂ เข้มข้น, กรดไนตริกเข้มข้น (HNO₃)',
    precaution: 'แยกเก็บออกจากสารไวไฟ สารรีดิวซ์ และสารอินทรีย์อย่างเด็ดขาด',
    icon: `<circle cx="50" cy="59" r="10.5" fill="none" stroke="#111" stroke-width="3.2"/>
           <path d="M50 24 C56 31, 60 39, 56 47 C54 49, 51 49, 50 48 C46 48, 42 44, 44 37 C45 33, 47 29, 50 24 Z" fill="#111"/>
           <line x1="34" y1="72" x2="66" y2="72" stroke="#111" stroke-width="2.8" stroke-linecap="round"/>`
  },
  {
    code: 'GHS04',
    th: 'แก๊สภายใต้ความดัน',
    en: 'Gas Cylinder',
    group: 'อันตรายทางกายภาพ (Physical Hazard)',
    signal: 'ระวัง (Warning)',
    desc: 'แก๊สอัดความดัน แก๊สเหลว หรือแก๊สเหลวแช่เย็นจัด ซึ่งอาจระเบิดหากได้รับความร้อน หรือทำให้ผิวหนังไหม้จากความเย็นจัด',
    examples: 'ถังแก๊สออกซิเจน (O₂), ไนโตรเจน (N₂), คาร์บอนไดออกไซด์ (CO₂), แก๊สหุงต้ม',
    precaution: 'ยึดถังแก๊สให้มั่นคงไม่ให้ล้ม วางในที่อากาศถ่ายเทสะดวก ห่างจากแสงแดดและความร้อน',
    icon: `<g transform="rotate(-38 50 50)">
             <rect x="25" y="42" width="44" height="16" rx="8" fill="#111"/>
             <rect x="68" y="46.5" width="7" height="7" rx="1.5" fill="#111"/>
             <line x1="75" y1="45" x2="75" y2="55" stroke="#111" stroke-width="2.8" stroke-linecap="round"/>
           </g>`
  },
  {
    code: 'GHS05',
    th: 'สารกัดกร่อน',
    en: 'Corrosion',
    group: 'อันตรายทางกายภาพและสุขภาพ',
    signal: 'อันตราย (Danger)',
    desc: 'สารที่กัดกร่อนโลหะ ทำลายเนื้อเยื่อผิวหนังอย่างรุนแรง และทำลายดวงตาอย่างถาวร',
    examples: 'กรดไฮโดรคลอริก (HCl), กรดซัลฟิวริก (H₂SO₄), โซเดียมไฮดรอกไซด์ (NaOH)',
    precaution: 'สวมแว่นตานิรภัย ถุงมือทนสารเคมี และเสื้อกาวน์ทุกครั้ง ทำงานในตู้ดูดควันเมื่อใช้สารเข้มข้น',
    icon: `<rect x="29" y="34" width="15" height="6" rx="2" transform="rotate(-30 36 37)" fill="#111"/>
           <rect x="56" y="34" width="15" height="6" rx="2" transform="rotate(30 64 37)" fill="#111"/>
           <circle cx="38" cy="48" r="2.2" fill="#111"/><circle cx="62" cy="48" r="2.2" fill="#111"/>
           <path d="M27 57 L46 57 L46 62 L27 62 Z" fill="#111"/>
           <path d="M53 60 C56 56, 67 56, 72 60 L72 65 L53 65 Z" fill="#111"/>
           <path d="M36 55 L38 52 L40 55 M60 56 L62 53 L64 56" stroke="#111" stroke-width="1.8" fill="none"/>`
  },
  {
    code: 'GHS06',
    th: 'พิษเฉียบพลัน',
    en: 'Skull and Crossbones',
    group: 'อันตรายต่อสุขภาพ (Health Hazard)',
    signal: 'อันตราย (Danger)',
    desc: 'สารพิษรุนแรงที่สามารถทำให้เสียชีวิตหรือเกิดพิษเฉียบพลันได้ทันทีเมื่อกลืนกิน สูดดม หรือซึมผ่านผิวหนังแม้ปริมาณน้อย',
    examples: 'โพแทสเซียมไซยาไนด์ (KCN), ปรอท(II)คลอไรด์ (HgCl₂), โบรมีน (Br₂)',
    precaution: 'เก็บในตู้ล็อกเฉพาะ ทำงานภายใต้ตู้ดูดควัน ห้ามสัมผัสโดยตรง ล้างมือทันทีหลังใช้งาน',
    icon: `<circle cx="50" cy="43" r="12" fill="#111"/>
           <rect x="44" y="51" width="12" height="7" rx="2" fill="#111"/>
           <circle cx="45.5" cy="43" r="2.6" fill="#fff"/><circle cx="54.5" cy="43" r="2.6" fill="#fff"/>
           <polygon points="50,46.5 48.2,50 51.8,50" fill="#fff"/>
           <line x1="33" y1="68" x2="67" y2="57" stroke="#111" stroke-width="3.6" stroke-linecap="round"/>
           <line x1="33" y1="57" x2="67" y2="68" stroke="#111" stroke-width="3.6" stroke-linecap="round"/>`
  },
  {
    code: 'GHS07',
    th: 'ระคายเคือง / อันตรายน้อย',
    en: 'Exclamation Mark',
    group: 'อันตรายต่อสุขภาพ (Health Hazard)',
    signal: 'ระวัง (Warning)',
    desc: 'สารที่ก่อให้เกิดการระคายเคืองต่อผิวหนัง ดวงตา หรือทางเดินหายใจ อาการแพ้ที่ผิวหนัง ง่วงซึม หรือพิษเฉียบพลันระดับรอง',
    examples: 'โซเดียมคาร์บอเนต (Na₂CO₃), กรดแอซีติกเจือจาง, แอมโมเนียเจือจาง',
    precaution: 'หลีกเลี่ยงการสูดดมไอสารและการสัมผัสผิวหนัง สวมถุงมือและแว่นตานิรภัย',
    icon: `<rect x="46.5" y="29" width="7" height="27" rx="3.5" fill="#111"/>
           <circle cx="50" cy="65" r="4.2" fill="#111"/>`
  },
  {
    code: 'GHS08',
    th: 'อันตรายต่อสุขภาพร้ายแรง',
    en: 'Health Hazard',
    group: 'อันตรายต่อสุขภาพ (Health Hazard)',
    signal: 'อันตราย / ระวัง',
    desc: 'สารก่อมะเร็ง สารก่อการกลายพันธุ์ เป็นพิษต่อระบบสืบพันธุ์ ระบบทางเดินหายใจ หรือทำลายอวัยวะเป้าหมายเมื่อรับสัมผัสระยะยาว',
    examples: 'เบนซีน, ฟอร์มาลดีไฮด์, คลอโรฟอร์ม, เมทานอล (CH₃OH)',
    precaution: 'ใช้ในตู้ดูดควันทุกครั้ง ป้องกันการสูดดมและซึมผ่านผิวหนังอย่างเคร่งครัด',
    icon: `<circle cx="50" cy="34" r="6.5" fill="#111"/>
           <path d="M35 67 C35 50, 41 44, 50 44 C59 44, 65 50, 65 67 Z" fill="#111"/>
           <polygon points="50,47 52,53 58,52 53,56 56,62 50,58 44,62 47,56 42,52 48,53" fill="#fff"/>`
  },
  {
    code: 'GHS09',
    th: 'อันตรายต่อสิ่งแวดล้อม',
    en: 'Environment',
    group: 'อันตรายต่อสิ่งแวดล้อม (Environmental Hazard)',
    signal: 'ระวัง (หรือไม่มีคำสัญญาณ)',
    desc: 'สารที่เป็นพิษเฉียบพลันหรือเรื้อรังต่อสิ่งมีชีวิตในน้ำ และส่งผลกระทบระยะยาวต่อระบบนิเวศทางน้ำ',
    examples: 'คอปเปอร์(II)ซัลเฟต (CuSO₄), ซิลเวอร์ไนเตรต (AgNO₃), สารประกอบโลหะหนัก',
    precaution: 'ห้ามเททิ้งลงท่อระบายน้ำหรือแหล่งน้ำธรรมชาติ ให้รวบรวมใส่ภาชนะของเสียเคมีเพื่อบำบัด',
    icon: `<path d="M40 60 L40 36 M40 46 L31 39 M40 42 L48 35 M40 50 L47 45" stroke="#111" stroke-width="2.6" stroke-linecap="round"/>
           <path d="M27 63 Q45 58 69 65" fill="none" stroke="#111" stroke-width="2.4"/>
           <path d="M49 58 C54 53, 62 53, 66 57 C62 61, 54 61, 49 58 Z" fill="#111"/>
           <polygon points="65,57 71,53 71,61" fill="#111"/>`
  }
];

function ghsDiamondSVG(iconContent, size) {
  const s = size || 64;
  return `<svg viewBox="0 0 100 100" width="${s}" height="${s}" aria-hidden="true">
    <polygon points="50,5 95,50 50,95 5,50" fill="#ffffff" stroke="#dc2626" stroke-width="7" stroke-linejoin="miter"/>
    ${iconContent}
  </svg>`;
}

function buildGhsExplorer() {
  const grid = document.getElementById('ghsGrid');
  if (!grid) return;
  grid.innerHTML = GHS_DATA.map((item, idx) => `
    <button type="button" class="ghs-tile ${idx === 0 ? 'active' : ''}" id="ghs-tile-${idx}" onclick="selectGhs(${idx})">
      ${ghsDiamondSVG(item.icon, 62)}
      <span>${item.code}<br>${item.th}</span>
    </button>
  `).join('');
  selectGhs(0);
}

function selectGhs(idx) {
  const item = GHS_DATA[idx];
  const box = document.getElementById('ghsDetailBox');
  if (!item || !box) return;
  document.querySelectorAll('.ghs-tile').forEach((el, i) => {
    el.classList.toggle('active', i === idx);
  });
  box.innerHTML = `
    <div style="display:flex; gap:16px; align-items:center; flex-wrap:wrap;">
      <div style="background:#fff; padding:6px; border-radius:10px; flex-shrink:0;">
        ${ghsDiamondSVG(item.icon, 74)}
      </div>
      <div style="flex:1; min-width:220px;">
        <div class="highlight">${item.code}: ${item.th} (${item.en})</div>
        <div><strong>กลุ่มอันตราย:</strong> ${item.group} &nbsp;|&nbsp; <strong>คำสัญญาณ:</strong> <span class="warn-txt">${item.signal}</span></div>
        <div><strong>ความหมาย:</strong> ${item.desc}</div>
        <div><strong>ตัวอย่างสาร:</strong> ${item.examples}</div>
        <div class="sub">🛡️ แนวทางป้องกัน: ${item.precaution}</div>
      </div>
    </div>
  `;
}

// ==================== 1.3 NFPA 704 DIAMOND BUILDER ====================
const NFPA_TEXT = {
  H: [
    '0 — ไม่อันตรายต่อสุขภาพในภาวะปกติ',
    '1 — ระคายเคืองเล็กน้อย บาดเจ็บเล็กน้อย',
    '2 — อันตรายปานกลาง อาจบาดเจ็บชั่วคราว',
    '3 — อันตรายสูง สัมผัสสั้นๆ อาจบาดเจ็บรุนแรง',
    '4 — อันตรายถึงชีวิตแม้สัมผัสเพียงเล็กน้อย'
  ],
  F: [
    '0 — ไม่ติดไฟ',
    '1 — ต้องได้รับความร้อนสูงก่อนจึงติดไฟ (> 93 °C)',
    '2 — ติดไฟเมื่อได้รับความร้อนปานกลาง (38–93 °C)',
    '3 — ติดไฟได้ง่ายเกือบทุกอุณหภูมิปกติ (< 38 °C)',
    '4 — ไวไฟสูงมาก ติดไฟได้ทันทีที่อุณหภูมิห้อง (< 23 °C)'
  ],
  I: [
    '0 — เสถียร ไม่ทำปฏิกิริยาแม้โดนไฟหรือน้ำ',
    '1 — ปกติเสถียร แต่อาจไม่เสถียรเมื่อร้อนหรือความดันสูง',
    '2 — เกิดปฏิกิริยาเคมีรุนแรงหรือทำปฏิกิริยากับน้ำได้',
    '3 — อาจระเบิดจากการกระแทก ความร้อน หรือทำปฏิกิริยารุนแรงกับน้ำ',
    '4 — ระเบิดได้ทันทีที่อุณหภูมิและความดันปกติ'
  ],
  S: {
    NONE: 'ไม่มีสัญลักษณ์อันตรายเฉพาะเพิ่มเติม',
    W: '₩ (W ขีดฆ่า) — ทำปฏิกิริยารุนแรงกับน้ำ ห้ามใช้น้ำดับเพลิงเด็ดขาด!',
    OX: 'OX — สารออกซิไดซ์ เร่งการลุกไหม้ให้รุนแรงขึ้นแม้ไม่มีอากาศเพิ่ม',
    SA: 'SA — แก๊สแทนที่ออกซิเจน (Simple Asphyxiant) เสี่ยงขาดอากาศในที่อับ',
    COR: 'COR — สารกัดกร่อนรุนแรง (สัญลักษณ์เสริมที่พบบ่อยในห้องปฏิบัติการ)'
  }
};

let currentNfpaLabel = 'กรดซัลฟิวริกเข้มข้น (H₂SO₄)';

function setNfpaPreset(h, f, i, sp, name) {
  currentNfpaLabel = name;
  document.getElementById('nfpaHealth').value = h;
  document.getElementById('nfpaFlam').value = f;
  document.getElementById('nfpaInstab').value = i;
  document.getElementById('nfpaSpec').value = sp;
  renderNfpaDiamond(true);
}

function renderNfpaDiamond(keepName) {
  const hEl = document.getElementById('nfpaHealth');
  const fEl = document.getElementById('nfpaFlam');
  const iEl = document.getElementById('nfpaInstab');
  const sEl = document.getElementById('nfpaSpec');
  const stage = document.getElementById('nfpaSvgStage');
  const reading = document.getElementById('nfpaReading');
  if (!hEl || !fEl || !iEl || !sEl || !stage || !reading) return;

  if (!keepName) currentNfpaLabel = 'กำหนดค่าเอง (Custom Chemical)';

  const h = parseInt(hEl.value, 10);
  const f = parseInt(fEl.value, 10);
  const i = parseInt(iEl.value, 10);
  const sp = sEl.value;

  document.getElementById('lblNfpaH').textContent = h;
  document.getElementById('lblNfpaF').textContent = f;
  document.getElementById('lblNfpaI').textContent = i;

  let specSvg = '';
  if (sp === 'W') {
    specSvg = `
      <text x="140" y="196" text-anchor="middle" font-size="30" font-weight="800" fill="#0f172a">W</text>
      <line x1="120" y1="186" x2="160" y2="186" stroke="#0f172a" stroke-width="3.2"/>
    `;
  } else if (sp !== 'NONE') {
    specSvg = `<text x="140" y="196" text-anchor="middle" font-size="25" font-weight="800" fill="#0f172a">${sp}</text>`;
  }

  stage.innerHTML = `
    <svg viewBox="0 0 280 265" width="265" height="250" style="max-width:100%; height:auto; font-family:'JetBrains Mono','IBM Plex Sans Thai',sans-serif;">
      <polygon points="140,22 194,76 140,130 86,76" fill="#ef4444" stroke="#0f172a" stroke-width="2.5"/>
      <polygon points="86,76 140,130 86,184 32,130" fill="#2563eb" stroke="#0f172a" stroke-width="2.5"/>
      <polygon points="194,76 248,130 194,184 140,130" fill="#facc15" stroke="#0f172a" stroke-width="2.5"/>
      <polygon points="140,130 194,184 140,238 86,184" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>

      <text x="140" y="89" text-anchor="middle" font-size="38" font-weight="800" fill="#ffffff">${f}</text>
      <text x="86" y="143" text-anchor="middle" font-size="38" font-weight="800" fill="#ffffff">${h}</text>
      <text x="194" y="143" text-anchor="middle" font-size="38" font-weight="800" fill="#0f172a">${i}</text>
      ${specSvg}

      <text x="140" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">ไวไฟ (Red)</text>
      <text x="36" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">สุขภาพ</text>
      <text x="244" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#a16207">ว่องไว</text>
      <text x="140" y="256" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">ข้อมูลพิเศษ (White)</text>
    </svg>
  `;

  const maxRisk = Math.max(h, f, i);
  const riskTag = maxRisk >= 3
    ? '<span class="danger-txt">ระดับความเสี่ยงสูงมาก — ต้องใช้ PPE เต็มรูปแบบและตู้ดูดควัน</span>'
    : maxRisk === 2
      ? '<span class="warn-txt">ระดับความเสี่ยงปานกลาง — ต้องระมัดระวังเป็นพิเศษ</span>'
      : '<span class="highlight">ระดับความเสี่ยงต่ำ — ปฏิบัติตามกฎความปลอดภัยมาตรฐาน</span>';

  reading.innerHTML = `
    <div class="highlight">สารตัวอย่าง: ${currentNfpaLabel} &nbsp;[H=${h}, F=${f}, I=${i}${sp !== 'NONE' ? ', ' + (sp === 'W' ? '₩' : sp) : ''}]</div>
    <div>🔵 <strong>สุขภาพ:</strong> ${NFPA_TEXT.H[h]}</div>
    <div>🔴 <strong>ความไวไฟ:</strong> ${NFPA_TEXT.F[f]}</div>
    <div>🟡 <strong>ความว่องไว:</strong> ${NFPA_TEXT.I[i]}</div>
    <div>⚪ <strong>พิเศษ:</strong> ${NFPA_TEXT.S[sp]}</div>
    <div class="sub">สรุปประเมินความปลอดภัย: ${riskTag}</div>
  `;
}

// ==================== 1.4 GLASSWARE & MENISCUS SIMULATOR ====================
function buildGlasswareDiagrams() {
  const stage = document.getElementById('glasswareAnatomyStage');
  if (!stage) return;
  stage.innerHTML = `
    <svg viewBox="0 0 760 190" width="100%" height="auto" style="min-width:620px; font-family:'IBM Plex Sans Thai',sans-serif;">
      <rect x="6" y="6" width="748" height="178" rx="10" fill="#ffffff" stroke="#dce7e3"/>
      <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f5e4b">ลำดับความแม่นยำของเครื่องแก้ววัดปริมาตร (จากหยาบทางซ้าย → ละเอียดสูงทางขวา)</text>
      <line x1="60" y1="36" x2="700" y2="36" stroke="#188C6F" stroke-width="2" stroke-dasharray="4,3"/>
      <polygon points="700,36 691,31 691,41" fill="#188C6F"/>

      <g transform="translate(55,55)">
        <path d="M6,10 L10,10 L10,84 Q10,90 16,90 L64,90 Q70,90 70,84 L70,10" fill="#e6f7f2" stroke="#0f5e4b" stroke-width="2"/>
        <rect x="12" y="46" width="56" height="42" fill="#99f6e4" opacity="0.55"/>
        <line x1="28" y1="35" x2="52" y2="35" stroke="#0f5e4b" stroke-width="1.3"/>
        <line x1="28" y1="53" x2="52" y2="53" stroke="#0f5e4b" stroke-width="1.3"/>
        <line x1="28" y1="71" x2="52" y2="71" stroke="#0f5e4b" stroke-width="1.3"/>
        <text x="40" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">บีกเกอร์</text>
        <text x="40" y="122" text-anchor="middle" font-size="10" fill="#b45309">วัดคร่าวๆ (±5%)</text>
      </g>

      <g transform="translate(175,55)">
        <path d="M30,8 L30,34 L8,84 Q6,90 14,90 L66,90 Q74,90 72,84 L50,34 L50,8" fill="#e6f7f2" stroke="#0f5e4b" stroke-width="2"/>
        <polygon points="18,62 62,62 70,88 10,88" fill="#99f6e4" opacity="0.55"/>
        <text x="40" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">ขวดรูปกรวย</text>
        <text x="40" y="122" text-anchor="middle" font-size="10" fill="#b45309">ผสม/รับไทเทรต</text>
      </g>

      <g transform="translate(300,50)">
        <rect x="27" y="8" width="26" height="82" fill="#e6f7f2" stroke="#0f5e4b" stroke-width="2"/>
        <rect x="29" y="42" width="22" height="46" fill="#5eead4" opacity="0.55"/>
        <rect x="16" y="90" width="48" height="6" rx="2" fill="#0f5e4b"/>
        <line x1="29" y1="24" x2="42" y2="24" stroke="#0f5e4b" stroke-width="1.2"/>
        <line x1="29" y1="38" x2="45" y2="38" stroke="#0f5e4b" stroke-width="1.2"/>
        <line x1="29" y1="52" x2="42" y2="52" stroke="#0f5e4b" stroke-width="1.2"/>
        <line x1="29" y1="66" x2="45" y2="66" stroke="#0f5e4b" stroke-width="1.2"/>
        <text x="40" y="113" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">กระบอกตวง</text>
        <text x="40" y="127" text-anchor="middle" font-size="10" fill="#1d4ed8">ความละเอียดปานกลาง</text>
      </g>

      <g transform="translate(420,48)">
        <path d="M36,6 L36,36 C28,42 28,60 36,66 L36,92 L40,98 L44,92 L44,66 C52,60 52,42 44,36 L44,6 Z" fill="#e6f7f2" stroke="#0f5e4b" stroke-width="2"/>
        <line x1="33" y1="20" x2="47" y2="20" stroke="#dc2626" stroke-width="2"/>
        <text x="40" y="115" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">ปิเปตต์</text>
        <text x="40" y="129" text-anchor="middle" font-size="10" fill="#0f5e4b">แม่นยำสูง (ถ่ายเท)</text>
      </g>

      <g transform="translate(532,48)">
        <rect x="33" y="6" width="14" height="72" fill="#e6f7f2" stroke="#0f5e4b" stroke-width="2"/>
        <rect x="35" y="28" width="10" height="48" fill="#5eead4" opacity="0.6"/>
        <line x1="34" y1="18" x2="43" y2="18" stroke="#0f5e4b" stroke-width="1.1"/>
        <line x1="34" y1="32" x2="43" y2="32" stroke="#0f5e4b" stroke-width="1.1"/>
        <line x1="34" y1="46" x2="43" y2="46" stroke="#0f5e4b" stroke-width="1.1"/>
        <line x1="34" y1="60" x2="43" y2="60" stroke="#0f5e4b" stroke-width="1.1"/>
        <rect x="25" y="78" width="30" height="6" rx="2" fill="#188C6F"/>
        <polygon points="37,84 43,84 40,98" fill="#0f5e4b"/>
        <text x="40" y="115" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">บิวเรตต์</text>
        <text x="40" y="129" text-anchor="middle" font-size="10" fill="#0f5e4b">ไทเทรต (0.01 mL)</text>
      </g>

      <g transform="translate(642,48)">
        <path d="M34,8 L34,48 C14,54 12,88 26,94 L54,94 C68,88 66,54 46,48 L46,8 Z" fill="#e6f7f2" stroke="#0f5e4b" stroke-width="2"/>
        <path d="M18,74 C16,86 22,92 26,92 L54,92 C58,92 64,86 62,74 Z" fill="#5eead4" opacity="0.55"/>
        <line x1="31" y1="28" x2="49" y2="28" stroke="#dc2626" stroke-width="2"/>
        <text x="40" y="115" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">ขวดกำหนดปริมาตร</text>
        <text x="40" y="129" text-anchor="middle" font-size="10" fill="#0f5e4b">เตรียมสารละลายแม่นสุด</text>
      </g>
    </svg>
  `;
}

function setEyeAngle(deg) {
  const el = document.getElementById('meniscusEye');
  if (!el) return;
  el.value = deg;
  renderMeniscusSim();
}

function renderMeniscusSim() {
  const volEl = document.getElementById('meniscusVol');
  const eyeEl = document.getElementById('meniscusEye');
  const liqEl = document.getElementById('meniscusLiquid');
  const stage = document.getElementById('meniscusStage');
  const reading = document.getElementById('meniscusReading');
  if (!volEl || !eyeEl || !liqEl || !stage || !reading) return;

  const trueVol = parseFloat(volEl.value);
  const eyeDeg = parseFloat(eyeEl.value);
  const liq = liqEl.value;

  document.getElementById('lblMeniscusVol').textContent = trueVol.toFixed(1) + ' mL';
  const eyeTxt = eyeDeg === 0
    ? 'ระดับสายตา (0°)'
    : eyeDeg > 0
      ? `มองมุมสูง (+${eyeDeg}°)`
      : `มองมุมต่ำ (${eyeDeg}°)`;
  document.getElementById('lblMeniscusEye').textContent = eyeTxt;

  const volToY = v => 245 - (v - 10) * 5;
  const trueY = volToY(trueVol);

  const parallaxVolShift = -eyeDeg * 0.085;
  const apparentVol = Math.max(10, Math.min(50, trueVol + parallaxVolShift));
  const apparentY = volToY(apparentVol);

  const eyeX = 560;
  const cylCenterX = 250;
  const scaleRearX = 195;
  const eyeY = Math.max(25, Math.min(255, trueY - eyeDeg * 3.8));

  let liqFill = 'rgba(20, 184, 166, 0.35)';
  let liqStroke = '#0f766e';
  let meniscusPath = '';
  let targetY = trueY;
  let ruleText = 'อ่านที่ <strong>จุดต่ำสุดของส่วนโค้งเว้า (ท้องน้ำ)</strong>';

  if (liq === 'water') {
    meniscusPath = `M195,${trueY - 10} Q250,${trueY + 10} 305,${trueY - 10} L305,255 L195,255 Z`;
  } else if (liq === 'kmno4') {
    liqFill = 'rgba(109, 40, 217, 0.78)';
    liqStroke = '#4c1d95';
    meniscusPath = `M195,${trueY} Q250,${trueY + 14} 305,${trueY} L305,255 L195,255 Z`;
    ruleText = 'สารทึบแสงมองไม่เห็นท้องน้ำ ให้อ่านที่ <strong>ขอบบนของส่วนโค้งเว้า</strong>';
  } else {
    liqFill = 'rgba(100, 116, 139, 0.78)';
    liqStroke = '#334155';
    meniscusPath = `M195,${trueY + 10} Q250,${trueY - 10} 305,${trueY + 10} L305,255 L195,255 Z`;
    ruleText = 'ปรอทเกิดส่วนโค้งนูน ให้อ่านที่ <strong>จุดสูงสุดของส่วนโค้งนูน</strong>';
  }

  let ticks = '';
  for (let v = 12; v <= 48; v += 1) {
    const y = volToY(v);
    const isMajor = v % 5 === 0;
    const len = isMajor ? 28 : 14;
    ticks += `<line x1="195" y1="${y}" x2="${195 + len}" y2="${y}" stroke="#334155" stroke-width="${isMajor ? 1.8 : 1}"/>`;
    if (isMajor) {
      ticks += `<text x="184" y="${y + 4}" text-anchor="end" font-size="12" font-weight="700" fill="#0f172a">${v}</text>`;
    }
  }

  const isAccurateEye = Math.abs(eyeDeg) <= 1;
  const sightColor = isAccurateEye ? '#188C6F' : '#dc2626';

  stage.innerHTML = `
    <svg viewBox="0 0 700 275" width="100%" height="auto" style="min-width:520px; font-family:'IBM Plex Sans Thai',sans-serif;">
      <rect x="4" y="4" width="692" height="267" rx="10" fill="#ffffff" stroke="#dce7e3"/>
      <rect x="195" y="25" width="110" height="230" fill="#f8fafc" stroke="#475569" stroke-width="2.5"/>
      <path d="${meniscusPath}" fill="${liqFill}" stroke="${liqStroke}" stroke-width="2.2"/>
      ${ticks}
      <text x="160" y="34" text-anchor="end" font-size="11" font-weight="600" fill="#475569">mL</text>

      <line x1="120" y1="${targetY}" x2="365" y2="${targetY}" stroke="#188C6F" stroke-width="1.5" stroke-dasharray="5,4"/>
      <text x="115" y="${targetY + 4}" text-anchor="end" font-size="11" font-weight="700" fill="#0f5e4b">ค่าจริง ${trueVol.toFixed(1)}</text>

      <line x1="${eyeX}" y1="${eyeY}" x2="${scaleRearX}" y2="${apparentY}" stroke="${sightColor}" stroke-width="2.4" stroke-dasharray="6,4"/>
      <circle cx="${cylCenterX}" cy="${targetY}" r="4.5" fill="${sightColor}"/>
      <circle cx="${scaleRearX}" cy="${apparentY}" r="4.5" fill="${sightColor}"/>

      <g transform="translate(${eyeX}, ${eyeY})">
        <path d="M-18,0 Q0,-13 18,0 Q0,13 -18,0 Z" fill="#ffffff" stroke="${sightColor}" stroke-width="2.2"/>
        <circle cx="-3" cy="0" r="5" fill="${sightColor}"/>
        <circle cx="-4" cy="-1.5" r="1.6" fill="#ffffff"/>
        <text x="26" y="4" font-size="12" font-weight="700" fill="${sightColor}">${eyeTxt}</text>
      </g>

      <rect x="445" y="205" width="232" height="52" rx="8" fill="${isAccurateEye ? '#ecfdf5' : '#fef2f2'}" stroke="${sightColor}"/>
      <text x="561" y="226" text-anchor="middle" font-size="12" font-weight="700" fill="${sightColor}">
        ${isAccurateEye ? '✓ อ่านค่าถูกต้อง ไม่มี Parallax Error' : '⚠ เกิด Parallax Error!'}
      </text>
      <text x="561" y="246" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a">
        ค่าที่สายตาอ่านได้: ${apparentVol.toFixed(1)} mL (คลาดเคลื่อน ${(apparentVol - trueVol >= 0 ? '+' : '') + (apparentVol - trueVol).toFixed(1)} mL)
      </text>
    </svg>
  `;

  const errDiff = apparentVol - trueVol;
  const errDesc = isAccurateEye
    ? '<span class="highlight">ถูกต้อง! สายตาอยู่ในแนวระนาบเดียวกับส่วนโค้งของของเหลว</span>'
    : eyeDeg > 0
      ? `<span class="danger-txt">มองจากมุมสูงเกินไป</span> → บนกระบอกตวง (สเกลเพิ่มจากล่างขึ้นบน) จะอ่านค่าได้ <strong>ต่ำกว่าความจริง</strong> (${errDiff.toFixed(1)} mL)`
      : `<span class="danger-txt">มองจากมุมต่ำเกินไป</span> → บนกระบอกตวง (สเกลเพิ่มจากล่างขึ้นบน) จะอ่านค่าได้ <strong>สูงกว่าความจริง</strong> (+${Math.abs(errDiff).toFixed(1)} mL)`;

  reading.innerHTML = `
    <div><strong>หลักการอ่าน:</strong> ${ruleText}</div>
    <div><strong>ปริมาตรจริง:</strong> <span class="highlight">${trueVol.toFixed(1)} mL</span> &nbsp;|&nbsp; <strong>ค่าที่อ่านได้จากมุมสายตาปัจจุบัน:</strong> <span class="${isAccurateEye ? 'highlight' : 'warn-txt'}">${apparentVol.toFixed(1)} mL</span></div>
    <div class="sub">${errDesc}</div>
  `;
}

// ==================== 1.5 ACCURACY & PRECISION SIMULATOR ====================
function buildAccPrecCases() {
  const wrap = document.getElementById('accPrec4Cases');
  if (!wrap) return;

  const cases = [
    {
      title: '1. แม่นสูง • เที่ยงสูง',
      sub: 'เกาะกลุ่มชิดกันตรงกลางเป้า (อุดมคติ)',
      badge: '<span class="pill green">แม่นสูง + เที่ยงสูง</span>',
      pts: [[80,80],[76,77],[84,78],[79,84],[83,82],[78,81]]
    },
    {
      title: '2. แม่นต่ำ • เที่ยงสูง',
      sub: 'เกาะกลุ่มแน่นแต่เบี้ยวจากเป้า (Systematic Error)',
      badge: '<span class="pill amber">แม่นต่ำ + เที่ยงสูง</span>',
      pts: [[112,50],[116,47],[108,52],[114,54],[110,48],[115,51]]
    },
    {
      title: '3. แม่นสูง (เฉลี่ย) • เที่ยงต่ำ',
      sub: 'กระจายห่างกันแต่เฉลี่ยใกล้เป้า (Random Error)',
      badge: '<span class="pill blue">แม่นสูง + เที่ยงต่ำ</span>',
      pts: [[56,64],[106,68],[68,104],[98,96],[80,48],[74,98]]
    },
    {
      title: '4. แม่นต่ำ • เที่ยงต่ำ',
      sub: 'กระจายสะเปะสะปะและห่างจากศูนย์กลาง',
      badge: '<span class="pill red">แม่นต่ำ + เที่ยงต่ำ</span>',
      pts: [[44,46],[122,42],[118,92],[92,38],[132,68],[74,40]]
    }
  ];

  wrap.innerHTML = cases.map(c => {
    const dots = c.pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#188C6F" stroke="#ffffff" stroke-width="1.5"/>`).join('');
    return `
      <div class="decomp-card">
        <h5>${c.title}</h5>
        <div class="decomp-svg-wrap" style="display:flex; justify-content:center;">
          <svg viewBox="0 0 160 160" width="150" height="150">
            <circle cx="80" cy="80" r="68" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
            <circle cx="80" cy="80" r="46" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
            <circle cx="80" cy="80" r="24" fill="#d7f3ea" stroke="#188C6F" stroke-width="1.4"/>
            <circle cx="80" cy="80" r="6" fill="#ef4444"/>
            <line x1="80" y1="8" x2="80" y2="152" stroke="#cbd5e1" stroke-dasharray="3,3"/>
            <line x1="8" y1="80" x2="152" y2="80" stroke="#cbd5e1" stroke-dasharray="3,3"/>
            ${dots}
          </svg>
        </div>
        <div style="text-align:center;">
          ${c.badge}
          <p style="font-size:0.82rem; color:#475569; margin:6px 0 0;">${c.sub}</p>
        </div>
      </div>
    `;
  }).join('');
}

let targetShots = [];
let targetBiasAngle = -Math.PI / 5;

function setTargetPreset(bias, spread) {
  document.getElementById('simBias').value = bias;
  document.getElementById('simSpread').value = spread;
  rerollTargetShots();
}

function randnBoxMuller() {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

function rerollTargetShots() {
  const biasEl = document.getElementById('simBias');
  const spreadEl = document.getElementById('simSpread');
  const nEl = document.getElementById('simN');
  if (!biasEl || !spreadEl || !nEl) return;

  const bias = parseFloat(biasEl.value);
  const spread = parseFloat(spreadEl.value);
  const n = parseInt(nEl.value, 10);

  document.getElementById('lblSimBias').textContent = `${bias} px`;
  document.getElementById('lblSimSpread').textContent = `${spread} px`;
  document.getElementById('lblSimN').textContent = `${n} ครั้ง`;

  targetBiasAngle = -Math.PI / 4 + (Math.random() - 0.5) * 0.6;
  const bx = Math.cos(targetBiasAngle) * bias;
  const by = Math.sin(targetBiasAngle) * bias;

  targetShots = [];
  for (let i = 0; i < n; i++) {
    const dx = bx + randnBoxMuller() * (spread * 0.55);
    const dy = by + randnBoxMuller() * (spread * 0.55);
    targetShots.push({ dx, dy });
  }
  drawTargetCanvas();
}

function drawTargetCanvas() {
  const canvas = document.getElementById('targetCanvas');
  const reading = document.getElementById('targetReading');
  if (!canvas || !reading) return;

  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(320, Math.round(rect.width || 720));
  const h = Math.round(w * (320 / 720));
  canvas.width = w * dpr;
  canvas.height = h * dpr;

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.30;
  const cy = h * 0.52;
  const maxR = Math.min(w * 0.24, h * 0.42);

  const ringRadii = [maxR, maxR * 0.72, maxR * 0.44, maxR * 0.18];
  const ringColors = ['#1e293b', '#273549', '#134e4a', '#188C6F'];
  ringRadii.forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = ringColors[idx];
    ctx.fill();
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.25)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  });

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(cx - maxR - 10, cy); ctx.lineTo(cx + maxR + 10, cy);
  ctx.moveTo(cx, cy - maxR - 10); ctx.lineTo(cx, cy + maxR + 10);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fillStyle = '#ef4444';
  ctx.fill();

  const scaleFactor = maxR / 115;
  let sumX = 0, sumY = 0;

  targetShots.forEach(s => {
    sumX += s.dx;
    sumY += s.dy;
    const px = cx + s.dx * scaleFactor;
    const py = cy + s.dy * scaleFactor;
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#34d399';
    ctx.fill();
    ctx.strokeStyle = '#064e3b';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });

  const n = targetShots.length || 1;
  const meanX = sumX / n;
  const meanY = sumY / n;
  const accuracyDist = Math.hypot(meanX, meanY);

  let sumSq = 0;
  targetShots.forEach(s => {
    const d = Math.hypot(s.dx - meanX, s.dy - meanY);
    sumSq += d * d;
  });
  const precisionSD = Math.sqrt(sumSq / Math.max(1, n - 1));

  const mx = cx + meanX * scaleFactor;
  const my = cy + meanY * scaleFactor;

  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(mx, my);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(mx - 6, my - 6); ctx.lineTo(mx + 6, my + 6);
  ctx.moveTo(mx + 6, my - 6); ctx.lineTo(mx - 6, my + 6);
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  const panelX = w * 0.56;
  const panelW = w * 0.39;

  ctx.fillStyle = '#e2e8f0';
  ctx.font = `700 ${Math.max(12, Math.round(w * 0.019))}px "IBM Plex Sans Thai", sans-serif`;
  ctx.fillText('การแปลผลเชิงปริมาณจากจุดทดลอง', panelX, 44);

  const accScore = Math.max(0, Math.min(100, Math.round(100 - accuracyDist * 1.25)));
  const precScore = Math.max(0, Math.min(100, Math.round(100 - precisionSD * 1.9)));

  const drawMeter = (label, score, yPos, color) => {
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `600 ${Math.max(11, Math.round(w * 0.017))}px "IBM Plex Sans Thai", sans-serif`;
    ctx.fillText(`${label}: ${score}%`, panelX, yPos);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(panelX, yPos + 10, panelW, 14);
    ctx.fillStyle = color;
    ctx.fillRect(panelX, yPos + 10, panelW * (score / 100), 14);
  };

  drawMeter('ความแม่น (Accuracy — ค่าเฉลี่ยใกล้ศูนย์กลาง)', accScore, 88, accScore >= 70 ? '#34d399' : '#f87171');
  drawMeter('ความเที่ยง (Precision — จุดเกาะกลุ่มชิดกัน)', precScore, 152, precScore >= 70 ? '#38bdf8' : '#fbbf24');

  ctx.font = `500 ${Math.max(10, Math.round(w * 0.015))}px "IBM Plex Sans Thai", sans-serif`;
  ctx.fillStyle = '#ef4444'; ctx.fillText('● จุดแดง = ค่าจริง (True Value)', panelX, 218);
  ctx.fillStyle = '#34d399'; ctx.fillText('● จุดเขียว = ค่าที่วัดได้แต่ละครั้ง', panelX, 240);
  ctx.fillStyle = '#fbbf24'; ctx.fillText('✕ กากบาทเหลือง = ค่าเฉลี่ย (x̄)', panelX, 262);

  const accHigh = accuracyDist <= 22;
  const precHigh = precisionSD <= 18;
  const verdict = (accHigh && precHigh)
    ? '<span class="highlight">แม่นสูง + เที่ยงสูง</span> (ผลการวัดเชื่อถือได้มาก)'
    : (!accHigh && precHigh)
      ? '<span class="warn-txt">แม่นต่ำ + เที่ยงสูง</span> (ควรตรวจสอบความคลาดเคลื่อนเชิงระบบ เช่น การสอบเทียบเครื่องมือ)'
      : (accHigh && !precHigh)
        ? '<span class="warn-txt">แม่นสูง (เชิงค่าเฉลี่ย) + เที่ยงต่ำ</span> (ข้อมูลกระจัดกระจายจากความคลาดเคลื่อนเชิงสุ่ม)'
        : '<span class="danger-txt">แม่นต่ำ + เที่ยงต่ำ</span> (ควรทบทวนทั้งวิธีวัดและเครื่องมือวัดใหม่)';

  reading.innerHTML = `
    <div><strong>ผลการประเมิน:</strong> ${verdict}</div>
    <div>ระยะห่างค่าเฉลี่ยจากค่าจริง (ชี้วัดความแม่น): <span class="highlight">${accuracyDist.toFixed(1)} หน่วย</span> &nbsp;|&nbsp; ส่วนเบี่ยงเบนการกระจายตัว SD (ชี้วัดความเที่ยง): <span class="highlight">${precisionSD.toFixed(1)} หน่วย</span></div>
  `;
}

function loadExpPreset(trueVal, dataStr) {
  document.getElementById('expTrueVal').value = trueVal;
  document.getElementById('expDataInput').value = dataStr;
  evaluateExpData();
}

function evaluateExpData() {
  const trueEl = document.getElementById('expTrueVal');
  const dataEl = document.getElementById('expDataInput');
  const out = document.getElementById('expDataOutput');
  if (!trueEl || !dataEl || !out) return;

  const trueVal = parseFloat(trueEl.value);
  const nums = dataEl.value
    .split(/[,\s]+/)
    .map(s => parseFloat(s.trim()))
    .filter(v => !Number.isNaN(v));

  if (Number.isNaN(trueVal) || trueVal === 0 || nums.length < 2) {
    out.innerHTML = '<span style="color:#be123c; font-weight:600;">กรุณากรอกค่าจริง (ที่ไม่เป็น 0) และชุดข้อมูลที่วัดได้อย่างน้อย 2 ค่า</span>';
    return;
  }

  const n = nums.length;
  const mean = nums.reduce((a, b) => a + b, 0) / n;
  const absErr = Math.abs(mean - trueVal);
  const pctErr = (absErr / Math.abs(trueVal)) * 100;
  const minV = Math.min(...nums);
  const maxV = Math.max(...nums);
  const range = maxV - minV;
  const variance = nums.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (n - 1);
  const sd = Math.sqrt(variance);
  const rsd = (sd / Math.abs(mean || 1)) * 100;

  const isAccurate = pctErr <= 2.0;
  const isPrecise = rsd <= 1.5;

  const accBadge = isAccurate
    ? '<span class="pill green">ความแม่นสูง (%Error ≤ 2%)</span>'
    : '<span class="pill red">ความแม่นต่ำ (%Error &gt; 2%)</span>';
  const precBadge = isPrecise
    ? '<span class="pill green">ความเที่ยงสูง (%RSD ≤ 1.5%)</span>'
    : '<span class="pill amber">ความเที่ยงต่ำ (%RSD &gt; 1.5%)</span>';

  out.innerHTML = `
    <div style="margin-bottom:8px;">${accBadge} &nbsp; ${precBadge}</div>
    <div><strong>จำนวนข้อมูล (n):</strong> ${n} ค่า &nbsp;|&nbsp; <strong>ค่าเฉลี่ย (x̄):</strong> <span class="code-num">${mean.toFixed(3)}</span> &nbsp;|&nbsp; <strong>ค่าจริง:</strong> <span class="code-num">${trueVal.toFixed(3)}</span></div>
    <div><strong>ความคลาดเคลื่อนสัมบูรณ์ (|x̄ − x<sub>true</sub>|):</strong> <span class="code-num">${absErr.toFixed(3)}</span> &nbsp;|&nbsp; <strong>ร้อยละความคลาดเคลื่อน (%Error):</strong> <span class="code-num">${pctErr.toFixed(2)}%</span></div>
    <div><strong>พิสัย (Range):</strong> <span class="code-num">${range.toFixed(3)}</span> &nbsp;|&nbsp; <strong>ส่วนเบี่ยงเบนมาตรฐาน (SD):</strong> <span class="code-num">${sd.toFixed(4)}</span> (%RSD = ${rsd.toFixed(2)}%)</div>
  `;
}

// ==================== SELF-INITIALIZE ON LOAD ====================
function initChapter1() {
  try {
    mountChapter1();
    buildGhsExplorer();
    renderNfpaDiamond(true);
    buildGlasswareDiagrams();
    renderMeniscusSim();
    buildAccPrecCases();
    rerollTargetShots();
    evaluateExpData();
    if (typeof formatRenderedEqLines === 'function') {
      formatRenderedEqLines();
    }
  } catch (err) {
    console.error('Chapter 1 init error:', err);
  }
}

window.addEventListener('resize', () => {
  const viewCh1 = document.getElementById('view-ch1');
  if (viewCh1 && viewCh1.classList.contains('active')) {
    drawTargetCanvas();
  }
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initChapter1);
} else {
  initChapter1();
}