window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch1 = `
<div class="chapter-view active">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.4 เพิ่มเติม สสวท. (หลักสูตร 2560) • บทที่ 1</span>
    <h2>เซต (Sets) — สรุปทบทวนสอบ</h2>
    <p>ตรงตามกรอบเนื้อหาหลักสูตร สสวท. ปรับปรุง 2560: สับเซตและเพาเวอร์เซต สมบัติการดำเนินการระหว่างเซต สูตรจำนวนสมาชิกของเซตจำกัด จุดหลอกที่ออกสอบบ่อย และแผนภาพเวนน์ 6 กรณีมาตรฐาน</p>
  </section>

  <!-- SECTION 1.1 -->
  <section class="card" id="sec-ch1-formulas">
    <div class="section-title">
      <div class="section-num">1.1</div>
      <h3>รวมสูตร สับเซต เพาเวอร์เซต สมบัติการดำเนินการ และจำนวนสมาชิก</h3>
    </div>

    <div class="grid-2">
      <div class="mini-card">
        <h5>1. สับเซต (Subset) &amp; เพาเวอร์เซต (Power Set)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;สมบัติสับเซต: &nbsp;<span class="nowrap-eq"><var>A</var> ⊂ <var>A</var></span>, &nbsp;<span class="nowrap-eq">∅ ⊂ <var>A</var></span> &nbsp;|&nbsp; <span class="nowrap-eq">(<var>A</var> ⊂ <var>B</var> และ <var>B</var> ⊂ <var>A</var>) ⇔ <var>A</var> = <var>B</var></span></span>
          <span class="eq-line">•&nbsp;เมื่อ <var>n</var>(<var>A</var>) = <var>k</var>: &nbsp;<span class="nowrap-eq">จำนวนสับเซตทั้งหมดของ <var>A</var> = 2<sup><var>k</var></sup></span></span>
          <span class="eq-line">•&nbsp;นิยามเพาเวอร์เซต: &nbsp;<span class="nowrap-eq"><var>X</var> ∈ <var>P</var>(<var>A</var>) ⇔ <var>X</var> ⊂ <var>A</var></span> &nbsp;|&nbsp; <span class="nowrap-eq"><var>n</var>(<var>P</var>(<var>A</var>)) = 2<sup><var>n</var>(<var>A</var>)</sup></span></span>
          <span class="eq-line">•&nbsp;จริงเสมอสำหรับทุกเซต <var>A</var>: &nbsp;<span class="nowrap-eq">∅ ∈ <var>P</var>(<var>A</var>)</span>, &nbsp;<span class="nowrap-eq">∅ ⊂ <var>P</var>(<var>A</var>)</span>, &nbsp;<span class="nowrap-eq"><var>A</var> ∈ <var>P</var>(<var>A</var>)</span></span>
        </div>
      </div>

      <div class="mini-card">
        <h5>2. สมบัติการดำเนินการระหว่างเซต (ตามหนังสือ สสวท.)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;สลับที่ &amp; เปลี่ยนหมู่: &nbsp;<span class="nowrap-eq"><var>A</var> ∪ <var>B</var> = <var>B</var> ∪ <var>A</var></span>, &nbsp;<span class="nowrap-eq">(<var>A</var> ∪ <var>B</var>) ∪ <var>C</var> = <var>A</var> ∪ (<var>B</var> ∪ <var>C</var>)</span> (∩ เช่นกัน)</span>
          <span class="eq-line">•&nbsp;แจกแจง: &nbsp;<span class="nowrap-eq"><var>A</var> ∪ (<var>B</var> ∩ <var>C</var>) = (<var>A</var> ∪ <var>B</var>) ∩ (<var>A</var> ∪ <var>C</var>)</span></span>
          <span class="eq-line">•&nbsp;เดอมอร์แกน: &nbsp;<span class="nowrap-eq">(<var>A</var> ∪ <var>B</var>)' = <var>A</var>' ∩ <var>B</var>'</span> &nbsp;|&nbsp; <span class="nowrap-eq">(<var>A</var> ∩ <var>B</var>)' = <var>A</var>' ∪ <var>B</var>'</span></span>
          <span class="eq-line">•&nbsp;ผลต่าง &amp; คอมพลีเมนต์: &nbsp;<span class="nowrap-eq"><var>A</var> − <var>B</var> = <var>A</var> ∩ <var>B</var>'</span> &nbsp;|&nbsp; <span class="nowrap-eq">(<var>A</var>')' = <var>A</var></span></span>
        </div>
      </div>

      <div class="mini-card">
        <h5>3. สูตรจำนวนสมาชิกของเซตจำกัด (2 เซต &amp; 3 เซต)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;2 เซต: &nbsp;<span class="nowrap-eq"><var>n</var>(<var>A</var> ∪ <var>B</var>) = <var>n</var>(<var>A</var>) + <var>n</var>(<var>B</var>) − <var>n</var>(<var>A</var> ∩ <var>B</var>)</span></span>
          <span class="eq-line">•&nbsp;กรณีไม่มีสมาชิกร่วม (<var>A</var> ∩ <var>B</var> = ∅): &nbsp;<span class="nowrap-eq"><var>n</var>(<var>A</var> ∪ <var>B</var>) = <var>n</var>(<var>A</var>) + <var>n</var>(<var>B</var>)</span></span>
          <span class="eq-line">•&nbsp;คอมพลีเมนต์ &amp; ผลต่าง: &nbsp;<span class="nowrap-eq"><var>n</var>(<var>A</var>') = <var>n</var>(<var>U</var>) − <var>n</var>(<var>A</var>)</span> &nbsp;|&nbsp; <span class="nowrap-eq"><var>n</var>(<var>A</var> − <var>B</var>) = <var>n</var>(<var>A</var>) − <var>n</var>(<var>A</var> ∩ <var>B</var>)</span></span>
          <span class="eq-line">•&nbsp;3 เซต: &nbsp;<span class="nowrap-eq"><var>n</var>(<var>A</var> ∪ <var>B</var> ∪ <var>C</var>) = <var>n</var>(<var>A</var>) + <var>n</var>(<var>B</var>) + <var>n</var>(<var>C</var>) − <var>n</var>(<var>A</var>∩<var>B</var>) − <var>n</var>(<var>A</var>∩<var>C</var>) − <var>n</var>(<var>B</var>∩<var>C</var>) + <var>n</var>(<var>A</var>∩<var>B</var>∩<var>C</var>)</span></span>
        </div>
      </div>

      <div class="mini-card">
        <h5>4. เอกลักษณ์พื้นฐาน &amp; เงื่อนไขสมมูลที่ใช้ออกสอบบ่อย</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;กับ ∅ และ <var>U</var>: &nbsp;<span class="nowrap-eq"><var>A</var> ∪ ∅ = <var>A</var></span>, &nbsp;<span class="nowrap-eq"><var>A</var> ∩ ∅ = ∅</span>, &nbsp;<span class="nowrap-eq"><var>A</var> ∪ <var>U</var> = <var>U</var></span>, &nbsp;<span class="nowrap-eq"><var>A</var> ∩ <var>U</var> = <var>A</var></span></span>
          <span class="eq-line">•&nbsp;กับคอมพลีเมนต์: &nbsp;<span class="nowrap-eq"><var>A</var> ∪ <var>A</var>' = <var>U</var></span>, &nbsp;<span class="nowrap-eq"><var>A</var> ∩ <var>A</var>' = ∅</span>, &nbsp;<span class="nowrap-eq">∅' = <var>U</var></span>, &nbsp;<span class="nowrap-eq"><var>U</var>' = ∅</span></span>
          <span class="eq-line">•&nbsp;สมมูลกับ <var>A</var> ⊂ <var>B</var>: &nbsp;<span class="nowrap-eq"><var>A</var> ∩ <var>B</var> = <var>A</var></span> ⇔ <span class="nowrap-eq"><var>A</var> ∪ <var>B</var> = <var>B</var></span> ⇔ <span class="nowrap-eq"><var>A</var> − <var>B</var> = ∅</span> ⇔ <span class="nowrap-eq"><var>B</var>' ⊂ <var>A</var>'</span></span>
          <span class="eq-line">•&nbsp;สมมูลกับ <var>A</var> ∩ <var>B</var> = ∅: &nbsp;<span class="nowrap-eq"><var>A</var> − <var>B</var> = <var>A</var></span> ⇔ <span class="nowrap-eq"><var>A</var> ⊂ <var>B</var>'</span></span>
        </div>
      </div>
    </div>

    <div class="callout warn">
      <strong>3 จุดหลอกที่ออกสอบบ่อยที่สุดในบทเซต (สสวท. 2560):</strong><br>
      • <strong>เช็ก ∈ vs ⊂ ด้วยกฎ "ถอดปีกกา 1 ชั้น":</strong> ถ้า <span class="mono"><var>A</var> = {1, {2}}</span> → <span class="mono">{2} ∈ <var>A</var></span> (<strong>จริง</strong> เพราะเห็นหน้าตา {2} เป็นสมาชิกใน <var>A</var>) แต่ <span class="mono">{2} ⊂ <var>A</var></span> (<strong>เท็จ</strong> เพราะถอดปีกกาแล้วได้ 2 ∉ <var>A</var>) ส่วน <span class="mono">{{2}} ⊂ <var>A</var></span> (<strong>จริง</strong>)<br>
      • <strong>เซตว่าง ∅ กับ {∅} ไม่เหมือนกัน:</strong> <span class="mono"><var>n</var>(∅) = 0</span> แต่ <span class="mono"><var>n</var>({∅}) = 1</span> และ <span class="mono"><var>P</var>(∅) = {∅}</span> มีสมาชิก 1 ตัว (<span class="mono">2<sup>0</sup> = 1</span>)<br>
      • <strong>สัญลักษณ์สับเซตของ สสวท. 2560:</strong> หนังสือเรียน สสวท. ใช้ <span class="mono">⊂</span> แทนสับเซตทั้งหมด (รวมกรณีเท่ากันด้วย เช่น <span class="mono"><var>A</var> ⊂ <var>A</var></span> เป็นจริง) และไม่ได้แยกนิยาม "สับเซตแท้"
    </div>
  </section>

  <!-- SECTION 1.2 -->
  <section class="card" id="sec-ch1-table">
    <div class="section-title">
      <div class="section-num">1.2</div>
      <h3>ตารางเช็กสมการเซตออกสอบบ่อย &amp; ตารางแปลงโจทย์ปัญหา 3 เซต</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>สมการเซตที่มักออกช้อยส์ถูก–ผิด</th>
            <th>สถานะ</th>
            <th>เหตุผล / ตัวอย่างค้านสั้นๆ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="mono"><var>A</var> − (<var>B</var> ∪ <var>C</var>) = (<var>A</var> − <var>B</var>) ∩ (<var>A</var> − <var>C</var>) = (<var>A</var> − <var>B</var>) − <var>C</var></td>
            <td><span class="pill green">จริงเสมอ</span></td>
            <td>แปลงเป็น <var>A</var> ∩ (<var>B</var> ∪ <var>C</var>)' = <var>A</var> ∩ <var>B</var>' ∩ <var>C</var>'</td>
          </tr>
          <tr>
            <td class="mono"><var>A</var> − (<var>B</var> ∩ <var>C</var>) = (<var>A</var> − <var>B</var>) ∪ (<var>A</var> − <var>C</var>)</td>
            <td><span class="pill green">จริงเสมอ</span></td>
            <td>แปลงเป็น <var>A</var> ∩ (<var>B</var>' ∪ <var>C</var>') แล้วใช้สมบัติแจกแจง</td>
          </tr>
          <tr>
            <td class="mono">(<var>A</var> ∪ <var>B</var>) − <var>C</var> = (<var>A</var> − <var>C</var>) ∪ (<var>B</var> − <var>C</var>)</td>
            <td><span class="pill green">จริงเสมอ</span></td>
            <td>แปลงเป็น (<var>A</var> ∪ <var>B</var>) ∩ <var>C</var>' แล้วแจกแจง ∩ <var>C</var>' เข้าไป</td>
          </tr>
          <tr>
            <td class="mono"><var>A</var> ∪ (<var>B</var> − <var>A</var>) = <var>A</var> ∪ <var>B</var> &nbsp;และ&nbsp; (<var>A</var> ∩ <var>B</var>) ∪ (<var>A</var> − <var>B</var>) = <var>A</var></td>
            <td><span class="pill green">จริงเสมอ</span></td>
            <td>มองจากแผนภาพเวนน์ได้ทันที ใช้ลดรูปและแยกส่วนนับสมาชิก</td>
          </tr>
          <tr>
            <td class="mono">(<var>A</var> − <var>B</var>) − <var>C</var> = <var>A</var> − (<var>B</var> − <var>C</var>)</td>
            <td><span class="pill red">ไม่จำเป็นต้องเท่า</span></td>
            <td>ผลต่างไม่มีสมบัติเปลี่ยนหมู่: ฝั่งซ้ายตัด <var>A</var>∩<var>B</var>∩<var>C</var> ออก แต่ฝั่งขวายังเก็บไว้</td>
          </tr>
          <tr>
            <td class="mono">(<var>A</var> − <var>B</var>)' = <var>A</var>' − <var>B</var>'</td>
            <td><span class="pill red">ไม่จำเป็นต้องเท่า</span></td>
            <td>ที่ถูกคือ (<var>A</var> − <var>B</var>)' = (<var>A</var> ∩ <var>B</var>')' = <var>A</var>' ∪ <var>B</var></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead>
          <tr>
            <th>คำศัพท์ในโจทย์ปัญหา (3 เซต A, B, C)</th>
            <th>สัญลักษณ์เซตที่ตรงกัน</th>
            <th>บริเวณบนแผนภาพเวนน์ (วิธีหลักของ สสวท.)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ชอบ <var>A</var> อย่างเดียว (เท่านั้น)</strong></td>
            <td class="mono"><var>A</var> − (<var>B</var> ∪ <var>C</var>) = <var>A</var> ∩ <var>B</var>' ∩ <var>C</var>'</td>
            <td>พื้นที่ในวง <var>A</var> ส่วนที่ไม่ซ้อนทับวง <var>B</var> และ <var>C</var></td>
          </tr>
          <tr>
            <td><strong>ชอบอย่างน้อย 1 อย่าง</strong></td>
            <td class="mono"><var>A</var> ∪ <var>B</var> ∪ <var>C</var></td>
            <td>รวมทุกช่องภายในทั้ง 3 วง = <var>n</var>(<var>U</var>) − นอกวง</td>
          </tr>
          <tr>
            <td><strong>ไม่ชอบทั้ง 3 อย่างเลย</strong></td>
            <td class="mono">(<var>A</var> ∪ <var>B</var> ∪ <var>C</var>)' = <var>A</var>' ∩ <var>B</var>' ∩ <var>C</var>'</td>
            <td>พื้นที่ด้านนอกทั้ง 3 วง</td>
          </tr>
          <tr>
            <td><strong>ชอบ <var>A</var> หรือ <var>B</var> แต่ไม่ชอบ <var>C</var></strong></td>
            <td class="mono">(<var>A</var> ∪ <var>B</var>) − <var>C</var></td>
            <td>รวม 3 ช่อง: (<var>A</var> เดี่ยว) + (<var>B</var> เดี่ยว) + (<var>A</var>∩<var>B</var> ที่อยู่นอก <var>C</var>)</td>
          </tr>
          <tr>
            <td><strong>ชอบทั้ง <var>A</var> และ <var>B</var> แต่ไม่ชอบ <var>C</var></strong></td>
            <td class="mono">(<var>A</var> ∩ <var>B</var>) − <var>C</var></td>
            <td>กลีบซ้อนระหว่าง <var>A</var> กับ <var>B</var> หักส่วนตรงกลาง (<var>A</var>∩<var>B</var>∩<var>C</var>) ออก</td>
          </tr>
          <tr>
            <td><strong>ชอบเพียง 2 อย่างเท่านั้น</strong></td>
            <td class="mono">((<var>A</var>∩<var>B</var>)∪(<var>A</var>∩<var>C</var>)∪(<var>B</var>∩<var>C</var>)) − (<var>A</var>∩<var>B</var>∩<var>C</var>)</td>
            <td>รวมตัวเลขใน 3 กลีบคู่ซ้อนทับ โดย <u>ไม่รวม</u> ตรงกลาง</td>
          </tr>
          <tr>
            <td><strong>ชอบอย่างน้อย 2 อย่าง</strong></td>
            <td class="mono">(<var>A</var> ∩ <var>B</var>) ∪ (<var>A</var> ∩ <var>C</var>) ∪ (<var>B</var> ∩ <var>C</var>)</td>
            <td>รวมตัวเลขใน 3 กลีบคู่ซ้อนทับ <u>รวม</u> ตรงกลาง (<var>A</var>∩<var>B</var>∩<var>C</var>) ด้วย</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 1.3 -->
  <section class="card" id="sec-ch1-cases">
    <div class="section-title">
      <div class="section-num">1.3</div>
      <h3>แผนภาพเวนน์ 6 กรณีมาตรฐานตามหลักสูตร สสวท.</h3>
    </div>
    <p>รวมภาพพื้นที่แรเงา ความสัมพันธ์ระหว่างเซต และลำดับการเติมตัวเลขบนแผนภาพเวนน์ที่ใช้แก้โจทย์ข้อสอบโดยตรง</p>

    <div class="decomp-grid">
      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">กรณีที่ 1</span> อินเตอร์เซกชัน (<var>A</var> ∩ <var>B</var>) &amp; ยูเนียน (<var>A</var> ∪ <var>B</var>)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="170" viewBox="0 0 340 170" style="width:100%; height:auto; display:block;" role="img" aria-label="อินเตอร์เซกชันและยูเนียน">
              <defs><clipPath id="v1-clip-a"><circle cx="64" cy="76" r="36"/></clipPath></defs>
              <rect x="8" y="10" width="156" height="150" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <circle cx="64" cy="76" r="36" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2"/>
              <circle cx="108" cy="76" r="36" fill="#f8fafc" fill-opacity="0.6" stroke="#0f766e" stroke-width="2"/>
              <circle cx="108" cy="76" r="36" fill="#60a5fa" clip-path="url(#v1-clip-a)"/>
              <circle cx="64" cy="76" r="36" fill="none" stroke="#1d4ed8" stroke-width="2"/>
              <circle cx="108" cy="76" r="36" fill="none" stroke="#0f766e" stroke-width="2"/>
              <text x="48" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">A</text>
              <text x="124" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">B</text>
              <text x="154" y="26" text-anchor="end" font-size="11" font-weight="700" fill="#475569">U</text>
              <text x="86" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">A ∩ B (ซ้ำกัน)</text>

              <rect x="176" y="10" width="156" height="150" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <circle cx="232" cy="76" r="36" fill="#99f6e4"/>
              <circle cx="276" cy="76" r="36" fill="#99f6e4"/>
              <circle cx="232" cy="76" r="36" fill="none" stroke="#1d4ed8" stroke-width="2"/>
              <circle cx="276" cy="76" r="36" fill="none" stroke="#0f766e" stroke-width="2"/>
              <text x="216" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">A</text>
              <text x="292" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">B</text>
              <text x="322" y="26" text-anchor="end" font-size="11" font-weight="700" fill="#475569">U</text>
              <text x="254" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">A ∪ B (รวมกัน)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line"><var>A</var> ∩ <var>B</var>: อยู่ทั้ง <var>A</var> และ <var>B</var> | <var>A</var> ∪ <var>B</var>: อยู่ <var>A</var> หรือ <var>B</var></span>
          <span class="eq-line"><var>n</var>(<var>A</var> ∪ <var>B</var>) = <var>n</var>(<var>A</var>) + <var>n</var>(<var>B</var>) − <var>n</var>(<var>A</var> ∩ <var>B</var>)</span>
        </div>
      </div>

      <div class="decomp-card">
        <div>
          <h5><span class="pill green">กรณีที่ 2</span> คอมพลีเมนต์ (<var>A</var>') &amp; ผลต่าง (<var>A</var> − <var>B</var>)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="170" viewBox="0 0 340 170" style="width:100%; height:auto; display:block;" role="img" aria-label="คอมพลีเมนต์และผลต่างระหว่างเซต">
              <rect x="8" y="10" width="156" height="150" rx="8" fill="#bfdbfe" stroke="#475569" stroke-width="1.5"/>
              <circle cx="86" cy="76" r="38" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.2"/>
              <text x="86" y="81" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">A</text>
              <text x="154" y="26" text-anchor="end" font-size="11" font-weight="700" fill="#1e3a8a">U</text>
              <text x="86" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">A' (นอกวง A)</text>

              <rect x="176" y="10" width="156" height="150" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <circle cx="232" cy="76" r="36" fill="#99f6e4"/>
              <circle cx="276" cy="76" r="36" fill="#ffffff"/>
              <circle cx="232" cy="76" r="36" fill="none" stroke="#1d4ed8" stroke-width="2"/>
              <circle cx="276" cy="76" r="36" fill="none" stroke="#0f766e" stroke-width="2"/>
              <text x="214" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">A−B</text>
              <text x="292" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">B</text>
              <text x="322" y="26" text-anchor="end" font-size="11" font-weight="700" fill="#475569">U</text>
              <text x="254" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">A − B = A ∩ B'</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line"><var>n</var>(<var>A</var>') = <var>n</var>(<var>U</var>) − <var>n</var>(<var>A</var>) | <var>A</var> − <var>B</var> = <var>A</var> ∩ <var>B</var>'</span>
          <span class="eq-line"><var>n</var>(<var>A</var> − <var>B</var>) = <var>n</var>(<var>A</var>) − <var>n</var>(<var>A</var> ∩ <var>B</var>)</span>
        </div>
      </div>

      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">กรณีที่ 3</span> กฎเดอมอร์แกน (De Morgan's Laws)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="170" viewBox="0 0 340 170" style="width:100%; height:auto; display:block;" role="img" aria-label="กฎเดอมอร์แกน">
              <defs><clipPath id="v3-clip-a"><circle cx="232" cy="76" r="34"/></clipPath></defs>
              <rect x="8" y="10" width="156" height="150" rx="8" fill="#bfdbfe" stroke="#475569" stroke-width="1.5"/>
              <circle cx="64" cy="76" r="34" fill="#ffffff"/>
              <circle cx="108" cy="76" r="34" fill="#ffffff"/>
              <circle cx="64" cy="76" r="34" fill="none" stroke="#1d4ed8" stroke-width="2"/>
              <circle cx="108" cy="76" r="34" fill="none" stroke="#0f766e" stroke-width="2"/>
              <text x="52" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">A</text>
              <text x="120" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">B</text>
              <text x="86" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">(A ∪ B)' = A' ∩ B'</text>

              <rect x="176" y="10" width="156" height="150" rx="8" fill="#ddd6fe" stroke="#475569" stroke-width="1.5"/>
              <circle cx="276" cy="76" r="34" fill="#ffffff" clip-path="url(#v3-clip-a)"/>
              <circle cx="232" cy="76" r="34" fill="none" stroke="#1d4ed8" stroke-width="2"/>
              <circle cx="276" cy="76" r="34" fill="none" stroke="#0f766e" stroke-width="2"/>
              <text x="218" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">A</text>
              <text x="290" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">B</text>
              <text x="254" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">(A ∩ B)' = A' ∪ B'</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">(<var>A</var> ∪ <var>B</var>)' = <var>A</var>' ∩ <var>B</var>' | (<var>A</var> ∩ <var>B</var>)' = <var>A</var>' ∪ <var>B</var>'</span>
          <span class="eq-line"><var>n</var>((<var>A</var> ∪ <var>B</var>)') = <var>n</var>(<var>U</var>) − <var>n</var>(<var>A</var> ∪ <var>B</var>)</span>
        </div>
      </div>

      <div class="decomp-card">
        <div>
          <h5><span class="pill amber">กรณีที่ 4</span> สับเซต (<var>A</var> ⊂ <var>B</var>) &amp; ไม่มีสมาชิกร่วม (<var>A</var> ∩ <var>B</var> = ∅)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="170" viewBox="0 0 340 170" style="width:100%; height:auto; display:block;" role="img" aria-label="สับเซตและเซตไม่มีสมาชิกร่วมกัน">
              <rect x="8" y="10" width="156" height="150" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <circle cx="86" cy="76" r="44" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
              <circle cx="76" cy="80" r="22" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>
              <text x="76" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">A</text>
              <text x="114" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">B</text>
              <text x="86" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">A ⊂ B (A อยู่ใน B)</text>

              <rect x="176" y="10" width="156" height="150" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <circle cx="222" cy="76" r="28" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
              <circle cx="286" cy="76" r="28" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
              <text x="222" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">A</text>
              <text x="286" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">B</text>
              <text x="254" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">A ∩ B = ∅ (แยกวง)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line"><var>A</var> ⊂ <var>B</var> ⇒ <var>A</var> ∩ <var>B</var> = <var>A</var> | <var>A</var> ∪ <var>B</var> = <var>B</var> | <var>A</var> − <var>B</var> = ∅</span>
          <span class="eq-line"><var>A</var> ∩ <var>B</var> = ∅ ⇒ <var>n</var>(<var>A</var> ∪ <var>B</var>) = <var>n</var>(<var>A</var>) + <var>n</var>(<var>B</var>)</span>
        </div>
      </div>

      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">กรณีที่ 5</span> ผลต่าง 3 เซต: <var>A</var> − (<var>B</var> ∪ <var>C</var>) vs (<var>A</var> ∪ <var>B</var>) − <var>C</var></h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="170" viewBox="0 0 340 170" style="width:100%; height:auto; display:block;" role="img" aria-label="ผลต่าง 3 เซต">
              <rect x="8" y="10" width="156" height="150" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <circle cx="68" cy="64" r="28" fill="#93c5fd"/>
              <circle cx="104" cy="64" r="28" fill="#ffffff"/>
              <circle cx="86" cy="96" r="28" fill="#ffffff"/>
              <circle cx="68" cy="64" r="28" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>
              <circle cx="104" cy="64" r="28" fill="none" stroke="#0f766e" stroke-width="1.8"/>
              <circle cx="86" cy="96" r="28" fill="none" stroke="#b45309" stroke-width="1.8"/>
              <text x="52" y="56" font-size="11" font-weight="700" fill="#1e3a8a">A</text>
              <text x="114" y="56" font-size="11" font-weight="700" fill="#0f766e">B</text>
              <text x="86" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">C</text>
              <text x="86" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">A − (B ∪ C)</text>

              <rect x="176" y="10" width="156" height="150" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <circle cx="236" cy="64" r="28" fill="#99f6e4"/>
              <circle cx="272" cy="64" r="28" fill="#99f6e4"/>
              <circle cx="254" cy="96" r="28" fill="#ffffff"/>
              <circle cx="236" cy="64" r="28" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>
              <circle cx="272" cy="64" r="28" fill="none" stroke="#0f766e" stroke-width="1.8"/>
              <circle cx="254" cy="96" r="28" fill="none" stroke="#b45309" stroke-width="1.8"/>
              <text x="220" y="56" font-size="11" font-weight="700" fill="#1e3a8a">A</text>
              <text x="282" y="56" font-size="11" font-weight="700" fill="#0f766e">B</text>
              <text x="254" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">C</text>
              <text x="254" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">(A ∪ B) − C</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line"><var>A</var> − (<var>B</var> ∪ <var>C</var>) = เฉพาะ <var>A</var> อย่างเดียว</span>
          <span class="eq-line">(<var>A</var> ∪ <var>B</var>) − <var>C</var> = ชอบ <var>A</var> หรือ <var>B</var> แต่ไม่ชอบ <var>C</var></span>
        </div>
      </div>

      <div class="decomp-card">
        <div>
          <h5><span class="pill red">กรณีที่ 6</span> ลำดับเติมเลขแก้โจทย์ปัญหา 3 เซต (8 บริเวณ)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="170" viewBox="0 0 340 170" style="width:100%; height:auto; display:block;" role="img" aria-label="ลำดับเติมเลข 8 บริเวณแผนภาพเวนน์ 3 เซต">
              <rect x="12" y="8" width="316" height="154" rx="8" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
              <circle cx="140" cy="64" r="42" fill="#dbeafe" fill-opacity="0.45" stroke="#1d4ed8" stroke-width="2"/>
              <circle cx="200" cy="64" r="42" fill="#ccfbf1" fill-opacity="0.45" stroke="#0f766e" stroke-width="2"/>
              <circle cx="170" cy="108" r="42" fill="#fef3c7" fill-opacity="0.45" stroke="#b45309" stroke-width="2"/>

              <text x="90" y="34" font-size="12" font-weight="700" fill="#1d4ed8">A</text>
              <text x="242" y="34" font-size="12" font-weight="700" fill="#0f766e">B</text>
              <text x="220" y="144" font-size="12" font-weight="700" fill="#b45309">C</text>
              <text x="318" y="24" text-anchor="end" font-size="12" font-weight="700" fill="#334155">U</text>

              <circle cx="170" cy="80" r="10" fill="#dc2626"/>
              <text x="170" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1</text>

              <circle cx="170" cy="52" r="9" fill="#0f766e"/>
              <text x="170" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">2</text>
              <circle cx="146" cy="92" r="9" fill="#0f766e"/>
              <text x="146" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">2</text>
              <circle cx="194" cy="92" r="9" fill="#0f766e"/>
              <text x="194" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">2</text>

              <circle cx="122" cy="58" r="9" fill="#1d4ed8"/>
              <text x="122" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">3</text>
              <circle cx="218" cy="58" r="9" fill="#1d4ed8"/>
              <text x="218" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">3</text>
              <circle cx="170" cy="128" r="9" fill="#1d4ed8"/>
              <text x="170" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">3</text>

              <circle cx="38" cy="138" r="9" fill="#475569"/>
              <text x="38" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">4</text>
              <text x="52" y="142" font-size="10.5" font-weight="600" fill="#475569">นอกวง</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">เติมจากในออกนอก: ① <var>A</var>∩<var>B</var>∩<var>C</var> → ② กลีบคู่ (ลบ ①)</span>
          <span class="eq-line">→ ③ ช่องเดี่ยวแต่ละวง → ④ นอกวง = <var>n</var>(<var>U</var>) − รวม 7 ช่องในวง</span>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;