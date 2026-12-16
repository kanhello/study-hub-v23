window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch4 = `
<style>
  /* สไตล์เฉพาะสำหรับเศษส่วน รูทครอบครบ และการจัดตัดคำภาษาไทย (มาตรฐานเดียวกับบทที่ 3) */
  #ch4-view {
    word-break: normal;
    overflow-wrap: break-word;
    line-break: strict;
  }
  #ch4-view .nw {
    white-space: nowrap;
  }
  #ch4-view .formula-box .eq-line {
    display: block;
    line-height: 2.05;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-bottom: 6px;
  }
  #ch4-view .formula-box .eq-line:last-child {
    margin-bottom: 0;
  }
  #ch4-view .decomp-eq .eq-line {
    line-height: 2;
  }
  #ch4-view td,
  #ch4-view th {
    line-height: 1.8;
    vertical-align: middle;
  }
  #ch4-view .callout {
    line-height: 1.95;
  }
  #ch4-view .callout .callout-item {
    display: block;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-top: 6px;
  }

  /* เศษส่วนแนวตั้ง */
  #ch4-view .m-frac {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    vertical-align: middle;
    margin: 0 0.16em;
    line-height: 1.15;
    font-size: 0.92em;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch4-view .m-frac > .m-num {
    display: block;
    padding: 0 0.28em 0.14em;
    border-bottom: 1.35px solid currentColor;
    text-align: center;
    text-indent: 0;
  }
  #ch4-view .m-frac > .m-den {
    display: block;
    padding: 0.14em 0.28em 0;
    text-align: center;
    text-indent: 0;
  }

  /* วงเล็บทรงสูงสำหรับครอบเศษส่วน */
  #ch4-view .m-paren-tall {
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch4-view .m-paren-tall > .m-p {
    font-size: 1.55em;
    font-weight: 400;
    line-height: 1;
    margin: 0 0.04em;
  }

  /* เครื่องหมายรากที่สองแบบครอบครบส่วน */
  #ch4-view .m-sqrt {
    display: inline-block;
    position: relative;
    padding-left: 0.66em;
    vertical-align: baseline;
    white-space: nowrap;
    text-indent: 0;
    margin: 0 0.06em;
  }
  #ch4-view .m-sqrt-hook {
    position: absolute;
    left: 0;
    top: 0;
    width: 0.68em;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  #ch4-view .m-sqrt-body {
    display: block;
    border-top: 1.4px solid currentColor;
    padding: 0.08em 0.22em 0.02em 0.1em;
    line-height: 1.22;
    text-indent: 0;
  }
</style>

<div class="chapter-view active" id="ch4-view">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.4 เพิ่มเติม สสวท. (หลักสูตร 2560) • บทที่ 4</span>
    <h2>ความสัมพันธ์และฟังก์ชัน (Relations &amp; Functions) — สรุปทบทวนสอบ</h2>
    <p>ตรงตามกรอบเนื้อหาหลักสูตร สสวท. ปรับปรุง 2560: ผลคูณคาร์ทีเซียน ความสัมพันธ์ โดเมนและเรนจ์ ประเภทและกราฟของฟังก์ชัน พีชคณิตของฟังก์ชัน ฟังก์ชันประกอบ และฟังก์ชันผกผัน พร้อมจุดหลอกและแผนภาพเทคนิคทำโจทย์</p>
  </section>

  <!-- SECTION 4.1 -->
  <section class="card" id="sec-ch4-formulas">
    <div class="section-title">
      <div class="section-num">4.1</div>
      <h3>รวมสูตร นิยาม โดเมน–เรนจ์ กราฟฟังก์ชัน ฟังก์ชันประกอบ และฟังก์ชันผกผัน</h3>
    </div>

    <div class="grid-2">
      <div class="mini-card">
        <h5>1. ผลคูณคาร์ทีเซียน ความสัมพันธ์ และตัวผกผัน (<var>r</var><sup>−1</sup>)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;ผลคูณคาร์ทีเซียน: <span class="nw"><var>n</var>(<var>A</var> × <var>B</var>) = <var>n</var>(<var>A</var>)<var>n</var>(<var>B</var>)</span> | คู่อันดับ <span class="nw">(<var>a</var>, <var>b</var>) = (<var>c</var>, <var>d</var>) ⇔ <var>a</var> = <var>c</var></span> และ <span class="nw"><var>b</var> = <var>d</var></span></span>
          <span class="eq-line">•&nbsp;ความสัมพันธ์จาก <var>A</var> ไป <var>B</var>: สับเซตของ <span class="nw"><var>A</var> × <var>B</var></span> มีทั้งหมด <span class="nw">2<sup><var>n</var>(<var>A</var>)<var>n</var>(<var>B</var>)</sup></span> ความสัมพันธ์</span>
          <span class="eq-line">•&nbsp;หา <span class="nw"><var>D</var><sub><var>r</var></sub></span> (โดเมน): จัด <var>y</var> ในเทอม <var>x</var> แล้วพิจารณาค่า <var>x</var> ที่ทำให้หาค่า <var>y</var> ได้</span>
          <span class="eq-line">•&nbsp;หา <span class="nw"><var>R</var><sub><var>r</var></sub></span> (เรนจ์): จัด <var>x</var> ในเทอม <var>y</var> แล้วพิจารณาค่า <var>y</var> ที่ทำให้หาค่า <var>x</var> ได้</span>
          <span class="eq-line">•&nbsp;ตัวผกผัน: <span class="nw"><var>r</var><sup>−1</sup> = {(<var>y</var>, <var>x</var>) ∣ (<var>x</var>, <var>y</var>) ∈ <var>r</var>}</span> ทำให้ <span class="nw"><var>D</var><sub><var>r</var><sup>−1</sup></sub> = <var>R</var><sub><var>r</var></sub></span> และ <span class="nw"><var>R</var><sub><var>r</var><sup>−1</sup></sub> = <var>D</var><sub><var>r</var></sub></span></span>
        </div>
      </div>

      <div class="mini-card">
        <h5>2. บทนิยามฟังก์ชัน และประเภทของฟังก์ชัน</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;นิยามฟังก์ชัน: สมาชิก <var>x</var> แต่ละตัวในโดเมนจับคู่กับ <var>y</var> ได้ <strong>เพียง 1 ตัวเท่านั้น</strong> (ตัวหน้าห้ามซ้ำแล้วตัวหลังต่างกัน)</span>
          <span class="eq-line">•&nbsp;ฟังก์ชันหนึ่งต่อหนึ่ง (<span class="nw">1–1</span>): <span class="nw"><var>f</var>(<var>x</var><sub>1</sub>) = <var>f</var>(<var>x</var><sub>2</sub>) ⇒ <var>x</var><sub>1</sub> = <var>x</var><sub>2</sub></span> (ตัวหลังไม่ซ้ำกัน)</span>
          <span class="eq-line">•&nbsp;ฟังก์ชันทั่วถึง (Onto): <var>f</var> เป็นฟังก์ชันจาก <var>A</var> ไปทั่วถึง <var>B</var> ก็ต่อเมื่อ <span class="nw"><var>R</var><sub><var>f</var></sub> = <var>B</var></span></span>
          <span class="eq-line">•&nbsp;ฟังก์ชันเพิ่มบนช่วง <var>I</var>: เมื่อ <span class="nw"><var>x</var><sub>1</sub> &lt; <var>x</var><sub>2</sub></span> แล้ว <span class="nw"><var>f</var>(<var>x</var><sub>1</sub>) &lt; <var>f</var>(<var>x</var><sub>2</sub>)</span> (กราฟพุ่งขึ้นจากซ้ายไปขวา)</span>
          <span class="eq-line">•&nbsp;ฟังก์ชันลดบนช่วง <var>I</var>: เมื่อ <span class="nw"><var>x</var><sub>1</sub> &lt; <var>x</var><sub>2</sub></span> แล้ว <span class="nw"><var>f</var>(<var>x</var><sub>1</sub>) &gt; <var>f</var>(<var>x</var><sub>2</sub>)</span> (กราฟดิ่งลงจากซ้ายไปขวา)</span>
        </div>
      </div>

      <div class="mini-card">
        <h5>3. ฟังก์ชันพื้นฐานที่ต้องจำแม่น (ตาม สสวท.)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;ฟังก์ชันเชิงเส้น: <span class="nw"><var>f</var>(<var>x</var>) = <var>mx</var> + <var>c</var></span> (กราฟเส้นตรง ความชัน <var>m</var> และตัดแกน <var>Y</var> ที่ <span class="nw">(0, <var>c</var>)</span>)</span>
          <span class="eq-line">•&nbsp;ฟังก์ชันกำลังสอง: <span class="nw"><var>f</var>(<var>x</var>) = <var>ax</var><sup>2</sup> + <var>bx</var> + <var>c</var> = <var>a</var>(<var>x</var> − <var>h</var>)<sup>2</sup> + <var>k</var></span> มีจุดยอด <span class="nw">(<var>h</var>, <var>k</var>)</span></span>
          <span class="eq-line">•&nbsp;สูตรลัดจุดยอดพาราโบลา: <span class="nw"><var>h</var> = −<span class="m-frac"><span class="m-num"><var>b</var></span><span class="m-den">2<var>a</var></span></span></span> และ <span class="nw"><var>k</var> = <span class="m-frac"><span class="m-num">4<var>ac</var> − <var>b</var><sup>2</sup></span><span class="m-den">4<var>a</var></span></span></span> (หรือแทน <span class="nw"><var>k</var> = <var>f</var>(<var>h</var>)</span>)</span>
          <span class="eq-line">•&nbsp;ฟังก์ชันค่าสัมบูรณ์: <span class="nw"><var>f</var>(<var>x</var>) = <var>a</var>|<var>x</var> − <var>h</var>| + <var>k</var></span> (กราฟรูปตัว V จุดหักมุมที่ <span class="nw">(<var>h</var>, <var>k</var>)</span>)</span>
          <span class="eq-line">•&nbsp;ฟังก์ชันขั้นบันได: มีค่าคงที่เป็นช่วงๆ (เช่น ค่าจอดรถ ค่าส่งพัสดุ) ต้องเช็กจุดทึบกับจุดโปร่งที่ขอบช่วงเสมอ</span>
        </div>
      </div>

      <div class="mini-card">
        <h5>4. การดำเนินการของฟังก์ชัน ฟังก์ชันประกอบ (<var>g</var> ∘ <var>f</var>) และฟังก์ชันผกผัน (<var>f</var><sup>−1</sup>)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;บวก ลบ คูณ: <span class="nw">(<var>f</var> ± <var>g</var>)(<var>x</var>) = <var>f</var>(<var>x</var>) ± <var>g</var>(<var>x</var>)</span>, <span class="nw">(<var>fg</var>)(<var>x</var>) = <var>f</var>(<var>x</var>)<var>g</var>(<var>x</var>)</span> มีโดเมน <span class="nw"><var>D</var><sub><var>f</var></sub> ∩ <var>D</var><sub><var>g</var></sub></span></span>
          <span class="eq-line">•&nbsp;การหารฟังก์ชัน: <span class="nw"><span class="m-paren-tall"><span class="m-p">(</span><span class="m-frac"><span class="m-num"><var>f</var></span><span class="m-den"><var>g</var></span></span><span class="m-p">)</span></span>(<var>x</var>) = <span class="m-frac"><span class="m-num"><var>f</var>(<var>x</var>)</span><span class="m-den"><var>g</var>(<var>x</var>)</span></span></span> มีโดเมน <span class="nw">{<var>x</var> ∈ <var>D</var><sub><var>f</var></sub> ∩ <var>D</var><sub><var>g</var></sub> ∣ <var>g</var>(<var>x</var>) ≠ 0}</span></span>
          <span class="eq-line">•&nbsp;ฟังก์ชันประกอบ: <span class="nw">(<var>g</var> ∘ <var>f</var>)(<var>x</var>) = <var>g</var>(<var>f</var>(<var>x</var>))</span> เกิดขึ้นเมื่อ <span class="nw"><var>R</var><sub><var>f</var></sub> ∩ <var>D</var><sub><var>g</var></sub> ≠ ∅</span> และ <span class="nw"><var>D</var><sub><var>g</var>∘<var>f</var></sub> = {<var>x</var> ∈ <var>D</var><sub><var>f</var></sub> ∣ <var>f</var>(<var>x</var>) ∈ <var>D</var><sub><var>g</var></sub>}</span></span>
          <span class="eq-line">•&nbsp;ฟังก์ชันผกผัน: <span class="nw"><var>f</var><sup>−1</sup></span> เป็นฟังก์ชันได้ก็ต่อเมื่อ <strong><var>f</var> เป็นฟังก์ชัน <span class="nw">1–1</span></strong> (สลับ <var>x</var> กับ <var>y</var> แล้วจัดรูป <var>y</var> ใหม่)</span>
          <span class="eq-line">•&nbsp;สมบัติสำคัญ: <span class="nw">(<var>g</var> ∘ <var>f</var>)<sup>−1</sup> = <var>f</var><sup>−1</sup> ∘ <var>g</var><sup>−1</sup></span> | <span class="nw"><var>f</var>(<var>a</var>) = <var>b</var> ⇔ <var>f</var><sup>−1</sup>(<var>b</var>) = <var>a</var></span></span>
        </div>
      </div>
    </div>

    <div class="callout warn">
      <strong>3 จุดหลอกที่ออกสอบบ่อยที่สุดในบทความสัมพันธ์และฟังก์ชัน (สสวท. 2560):</strong>
      <span class="callout-item">•&nbsp;<strong>ลืมเช็ก <span class="mono nw"><var>D</var><sub><var>f</var></sub></span> ตอนหาโดเมนของ <span class="mono nw"><var>g</var> ∘ <var>f</var></span>:</strong> ห้ามดูแค่สมการหลังจัดรูป เช่น <span class="mono nw"><var>f</var>(<var>x</var>) = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>x</var></span></span></span> และ <span class="mono nw"><var>g</var>(<var>x</var>) = <var>x</var><sup>2</sup></span> จะได้ <span class="mono nw">(<var>g</var> ∘ <var>f</var>)(<var>x</var>) = <var>x</var></span> แต่โดเมนยังต้องจำกัดอยู่ที่ <span class="mono nw"><var>x</var> ≥ 0</span> (ไม่ใช่ ℝ) และต้องตรวจว่า <span class="mono nw"><var>R</var><sub><var>f</var></sub> ∩ <var>D</var><sub><var>g</var></sub> ≠ ∅</span> ก่อนเสมอ</span>
      <span class="callout-item">•&nbsp;<strong>หา <span class="mono nw"><var>f</var><sup>−1</sup></span> โดยไม่เช็กความเป็นฟังก์ชัน <span class="mono nw">1–1</span>:</strong> เช่น <span class="mono nw"><var>f</var>(<var>x</var>) = <var>x</var><sup>2</sup></span> บน ℝ <strong>ไม่มีฟังก์ชันผกผัน</strong> เพราะไม่ใช่ <span class="nw">1–1</span> แต่หากโจทย์จำกัดโดเมนเป็น <span class="mono nw"><var>x</var> ≥ 0</span> จะมีฟังก์ชันผกผันคือ <span class="mono nw"><var>f</var><sup>−1</sup>(<var>x</var>) = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>x</var></span></span></span></span>
      <span class="callout-item">•&nbsp;<strong>ลืมกำหนดเงื่อนไขฝั่ง <var>y</var> ตอนหาเรนจ์ของรูทหรือกำลังสอง:</strong> เช่น <span class="mono nw"><var>y</var> = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>x</var> − 1</span></span></span> ต้องล็อกเงื่อนไข <span class="mono nw"><var>y</var> ≥ 0</span> ไว้ก่อนยกกำลังสองเสมอ หรือ <span class="mono nw"><var>y</var> = <var>x</var><sup>2</sup> + 2</span> ต้องได้เรนจ์ <span class="mono nw"><var>y</var> ≥ 2</span> เท่านั้น</span>
    </div>
  </section>

  <!-- SECTION 4.2 -->
  <section class="card" id="sec-ch4-table">
    <div class="section-title">
      <div class="section-num">4.2</div>
      <h3>ตารางหาโดเมน–เรนจ์ 5 รูปแบบยอดฮิต และตารางการเลื่อนกับสะท้อนกราฟ</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>รูปแบบสมการที่ออกสอบบ่อย</th>
            <th>วิธีหาโดเมน (<var>D</var><sub><var>r</var></sub>)</th>
            <th>วิธีหาเรนจ์ (<var>R</var><sub><var>r</var></sub>)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="mono"><strong>พหุนามเชิงเส้น</strong><br><span class="nw"><var>y</var> = <var>ax</var> + <var>b</var></span> (<span class="nw"><var>a</var> ≠ 0</span>)</td>
            <td><span class="pill green nw"><var>D</var><sub><var>r</var></sub> = ℝ</span> (แทน <var>x</var> ได้ทุกจำนวนจริง)</td>
            <td><span class="pill green nw"><var>R</var><sub><var>r</var></sub> = ℝ</span> (ไม่มีข้อจำกัดค่า <var>y</var>)</td>
          </tr>
          <tr>
            <td class="mono"><strong>เศษส่วนเชิงเส้น</strong><br><span class="nw"><var>y</var> = <span class="m-frac"><span class="m-num"><var>ax</var> + <var>b</var></span><span class="m-den"><var>cx</var> + <var>d</var></span></span></span> (<span class="nw"><var>ad</var> ≠ <var>bc</var></span>)</td>
            <td>ตัวส่วน <span class="nw">≠ 0</span> ⇒ <strong class="nw">ℝ − <span class="nw">{−<span class="m-frac"><span class="m-num"><var>d</var></span><span class="m-den"><var>c</var></span></span>}</span></strong></td>
            <td>จัด <var>x</var> ในเทอม <var>y</var> ⇒ สูตรลัด <strong class="nw">ℝ − <span class="nw">{<span class="m-frac"><span class="m-num"><var>a</var></span><span class="m-den"><var>c</var></span></span>}</span></strong></td>
          </tr>
          <tr>
            <td class="mono"><strong>รากที่สอง</strong><br><span class="nw"><var>y</var> = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>P</var>(<var>x</var>)</span></span></span></td>
            <td>ในรูทต้องไม่ติดลบ: แก้อสมการ <strong class="nw"><var>P</var>(<var>x</var>) ≥ 0</strong></td>
            <td>ตั้งเงื่อนไข <strong class="nw"><var>y</var> ≥ 0</strong> เสมอ แล้วอินเตอร์เซกต์กับค่า <var>y</var> หลังจัด <var>x</var></td>
          </tr>
          <tr>
            <td class="mono"><strong>กำลังสอง (พาราโบลา)</strong><br><span class="nw"><var>y</var> = <var>a</var>(<var>x</var> − <var>h</var>)<sup>2</sup> + <var>k</var></span></td>
            <td><span class="pill green nw"><var>D</var><sub><var>r</var></sub> = ℝ</span></td>
            <td><span class="nw"><var>a</var> &gt; 0</span> ได้ <strong class="nw">[<var>k</var>, ∞)</strong> | <span class="nw"><var>a</var> &lt; 0</span> ได้ <strong class="nw">(−∞, <var>k</var>]</strong></td>
          </tr>
          <tr>
            <td class="mono"><strong>ค่าสัมบูรณ์</strong><br><span class="nw"><var>y</var> = <var>a</var>|<var>x</var> − <var>h</var>| + <var>k</var></span></td>
            <td><span class="pill green nw"><var>D</var><sub><var>r</var></sub> = ℝ</span></td>
            <td><span class="nw"><var>a</var> &gt; 0</span> ได้ <strong class="nw">[<var>k</var>, ∞)</strong> | <span class="nw"><var>a</var> &lt; 0</span> ได้ <strong class="nw">(−∞, <var>k</var>]</strong></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead>
          <tr>
            <th>สมการกราฟใหม่ (เทียบกับ <var>y</var> = <var>f</var>(<var>x</var>))</th>
            <th>การเปลี่ยนแปลงของกราฟ (เมื่อ <var>h</var> &gt; 0, <var>k</var> &gt; 0)</th>
            <th>จุดพิกัดใหม่ของ (<var>x</var>, <var>y</var>)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="mono"><span class="nw"><var>y</var> = <var>f</var>(<var>x</var>) + <var>k</var></span> และ <span class="nw"><var>y</var> = <var>f</var>(<var>x</var>) − <var>k</var></span></td>
            <td>เลื่อนตามแกน <var>Y</var>: <strong>บวกเลื่อนขึ้น <var>k</var> หน่วย</strong>, <strong>ลบเลื่อนลง <var>k</var> หน่วย</strong></td>
            <td class="mono nw">(<var>x</var>, <var>y</var> ± <var>k</var>)</td>
          </tr>
          <tr>
            <td class="mono"><span class="nw"><var>y</var> = <var>f</var>(<var>x</var> − <var>h</var>)</span> และ <span class="nw"><var>y</var> = <var>f</var>(<var>x</var> + <var>h</var>)</span></td>
            <td>เลื่อนตามแกน <var>X</var> (ทิศตรงข้ามเครื่องหมาย): <strong>−<var>h</var> เลื่อนขวา</strong>, <strong>+<var>h</var> เลื่อนซ้าย</strong></td>
            <td class="mono nw">(<var>x</var> ± <var>h</var>, <var>y</var>)</td>
          </tr>
          <tr>
            <td class="mono"><span class="nw"><var>y</var> = −<var>f</var>(<var>x</var>)</span></td>
            <td>สะท้อนข้ามแกน <var>X</var> (พลิกกราฟกลับบนลงล่าง)</td>
            <td class="mono nw">(<var>x</var>, −<var>y</var>)</td>
          </tr>
          <tr>
            <td class="mono"><span class="nw"><var>y</var> = <var>f</var>(−<var>x</var>)</span></td>
            <td>สะท้อนข้ามแกน <var>Y</var> (พลิกกราฟกลับซ้ายไปขวา)</td>
            <td class="mono nw">(−<var>x</var>, <var>y</var>)</td>
          </tr>
          <tr>
            <td class="mono"><span class="nw"><var>y</var> = |<var>f</var>(<var>x</var>)|</span></td>
            <td>พับส่วนกราฟที่อยู่ <strong>ใต้แกน <var>X</var></strong> สะท้อนขึ้นเหนือแกน <var>X</var> ทั้งหมด (ส่วนบนคงเดิม)</td>
            <td class="mono nw">(<var>x</var>, |<var>y</var>|)</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 4.3 -->
  <section class="card" id="sec-ch4-cases">
    <div class="section-title">
      <div class="section-num">4.3</div>
      <h3>แผนภาพเทคนิคทำโจทย์ 4 กรณีออกสอบบ่อย</h3>
    </div>
    <p>รวมภาพทดสอบเส้นตรง กราฟพาราโบลากับค่าสัมบูรณ์ แผนภาพเงื่อนไขฟังก์ชันประกอบ และความสมมาตรของกราฟฟังก์ชันผกผัน</p>

    <div class="decomp-grid">
      <!-- Case 1: Vertical & Horizontal Line Test -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">เทคนิคที่ 1</span> การทดสอบเส้นตรง (เช็กฟังก์ชัน vs เช็กฟังก์ชัน 1–1)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="176" viewBox="0 0 340 176" style="width:100%; height:auto; display:block;" role="img" aria-label="การทดสอบด้วยเส้นตรงขนานแกน Y และแกน X">
              <!-- Left panel: Vertical Line Test -->
              <rect x="6" y="6" width="160" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <text x="86" y="24" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1e3a8a">เส้นขนานแกน Y (เช็กฟังก์ชัน)</text>
              <!-- Axes -->
              <line x1="20" y1="95" x2="152" y2="95" stroke="#94a3b8" stroke-width="1.4"/>
              <line x1="75" y1="36" x2="75" y2="144" stroke="#94a3b8" stroke-width="1.4"/>
              <text x="155" y="99" font-size="9.5" font-weight="700" fill="#64748b">X</text>
              <text x="75" y="33" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">Y</text>
              <!-- Sideways parabola x = y^2 -->
              <path d="M134 55 Q16 95 134 135" fill="none" stroke="#1d4ed8" stroke-width="2.3"/>
              <!-- Vertical test line -->
              <line x1="104" y1="42" x2="104" y2="142" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/>
              <circle cx="104" cy="67" r="4.2" fill="#dc2626"/>
              <circle cx="104" cy="123" r="4.2" fill="#dc2626"/>
              <text x="86" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">ตัดเกิน 1 จุด ⇒ ไม่เป็นฟังก์ชัน</text>

              <!-- Right panel: Horizontal Line Test -->
              <rect x="174" y="6" width="160" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <text x="254" y="24" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0f766e">เส้นขนานแกน X (เช็ก 1–1)</text>
              <!-- Axes -->
              <line x1="188" y1="126" x2="320" y2="126" stroke="#94a3b8" stroke-width="1.4"/>
              <line x1="256" y1="36" x2="256" y2="144" stroke="#94a3b8" stroke-width="1.4"/>
              <text x="323" y="130" font-size="9.5" font-weight="700" fill="#64748b">X</text>
              <text x="256" y="33" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">Y</text>
              <!-- Upward parabola y = x^2 -->
              <path d="M214 52 Q256 196 298 52" fill="none" stroke="#0f766e" stroke-width="2.3"/>
              <!-- Horizontal test line -->
              <line x1="196" y1="74" x2="316" y2="74" stroke="#b45309" stroke-width="1.8" stroke-dasharray="4,3"/>
              <circle cx="221" cy="74" r="4.2" fill="#b45309"/>
              <circle cx="291" cy="74" r="4.2" fill="#b45309"/>
              <text x="254" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">ตัดเกิน 1 จุด ⇒ ไม่เป็น 1–1</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ลากขนานแกน <var>Y</var> ตัดไม่เกิน 1 จุด ⇒ <strong>เป็นฟังก์ชัน</strong> | ลากขนานแกน <var>X</var> ตัดไม่เกิน 1 จุด ⇒ <strong>เป็น <span class="nw">1–1</span></strong></span>
          <span class="eq-line">กราฟที่ผ่านทั้ง 2 การทดสอบ ⇒ <strong>มีฟังก์ชันผกผัน <span class="nw"><var>f</var><sup>−1</sup></span></strong></span>
        </div>
      </div>

      <!-- Case 2: Parabola & Absolute Value Graph -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill green">เทคนิคที่ 2</span> กราฟพาราโบลา และกราฟค่าสัมบูรณ์รูปตัว V</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="176" viewBox="0 0 340 176" style="width:100%; height:auto; display:block;" role="img" aria-label="กราฟฟังก์ชันกำลังสองและฟังก์ชันค่าสัมบูรณ์">
              <!-- Left: Parabola -->
              <rect x="6" y="6" width="160" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <text x="86" y="23" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1e3a8a">y = a(x − h)² + k (a &gt; 0)</text>
              <!-- Axes -->
              <line x1="20" y1="130" x2="152" y2="130" stroke="#94a3b8" stroke-width="1.4"/>
              <line x1="42" y1="34" x2="42" y2="144" stroke="#94a3b8" stroke-width="1.4"/>
              <text x="155" y="134" font-size="9.5" font-weight="700" fill="#64748b">X</text>
              <text x="42" y="31" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">Y</text>
              <!-- Symmetry axis & guides -->
              <line x1="96" y1="40" x2="96" y2="130" stroke="#60a5fa" stroke-width="1.3" stroke-dasharray="3,2"/>
              <line x1="42" y1="106" x2="96" y2="106" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>
              <text x="115" y="47" font-size="9.5" font-weight="700" fill="#1d4ed8">x = h</text>
              <!-- Curve -->
              <path d="M58 46 Q96 166 134 46" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
              <circle cx="96" cy="106" r="4.2" fill="#dc2626"/>
              <text x="34" y="110" text-anchor="end" font-size="10" font-weight="700" fill="#334155">k</text>
              <text x="96" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">h</text>
              <text x="122" y="115" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">(h, k)</text>
              <text x="86" y="160" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e3a8a">ค่าต่ำสุด = k ที่ x = h</text>

              <!-- Right: Absolute Value -->
              <rect x="174" y="6" width="160" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <text x="254" y="23" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0f766e">y = |x − h| + k (รูปตัว V)</text>
              <!-- Axes -->
              <line x1="188" y1="130" x2="320" y2="130" stroke="#94a3b8" stroke-width="1.4"/>
              <line x1="210" y1="34" x2="210" y2="144" stroke="#94a3b8" stroke-width="1.4"/>
              <text x="323" y="134" font-size="9.5" font-weight="700" fill="#64748b">X</text>
              <text x="210" y="31" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">Y</text>
              <!-- Symmetry axis & guides -->
              <line x1="264" y1="40" x2="264" y2="130" stroke="#2dd4bf" stroke-width="1.3" stroke-dasharray="3,2"/>
              <line x1="210" y1="106" x2="264" y2="106" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>
              <text x="283" y="47" font-size="9.5" font-weight="700" fill="#0f766e">x = h</text>
              <!-- V polyline -->
              <polyline points="220,52 264,106 308,52" fill="none" stroke="#0f766e" stroke-width="2.4" stroke-linejoin="round"/>
              <circle cx="264" cy="106" r="4.2" fill="#dc2626"/>
              <text x="202" y="110" text-anchor="end" font-size="10" font-weight="700" fill="#334155">k</text>
              <text x="264" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">h</text>
              <text x="290" y="115" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">(h, k)</text>
              <text x="254" y="160" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0f766e">จุดหักมุม (h, k) • เรนจ์ [k, ∞)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ถ้าสัมประสิทธิ์หน้ากำลังสองหรือค่าสัมบูรณ์ติดลบ (<span class="nw"><var>a</var> &lt; 0</span>) ⇒ กราฟคว่ำ มี<strong>ค่าสูงสุด <var>k</var></strong></span>
          <span class="eq-line">แกนสมมาตร <span class="nw"><var>x</var> = <var>h</var></span> แบ่งครึ่งกราฟซ้าย–ขวาเท่ากันเสมอ</span>
        </div>
      </div>

      <!-- Case 3: Composite Function -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill amber">เทคนิคที่ 3</span> แผนภาพฟังก์ชันประกอบ (<var>g</var> ∘ <var>f</var>) และจุดตัด <var>R</var><sub><var>f</var></sub> ∩ <var>D</var><sub><var>g</var></sub></h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="176" viewBox="0 0 340 176" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพฟังก์ชันประกอบ g o f">
              <defs>
                <clipPath id="ch4-clip-rf">
                  <ellipse cx="170" cy="68" rx="36" ry="26"/>
                </clipPath>
                <marker id="ch4-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
                </marker>
                <marker id="ch4-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
                </marker>
                <marker id="ch4-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
                </marker>
              </defs>
              <rect x="6" y="6" width="328" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <text x="170" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">เงื่อนไขการเกิด g ∘ f : ต้องมีบริเวณซ้อนทับ Rƒ ∩ Dg ≠ ∅</text>

              <!-- Left set: Df -->
              <ellipse cx="52" cy="84" rx="30" ry="42" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
              <text x="52" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Dƒ</text>
              <circle cx="52" cy="84" r="4" fill="#1d4ed8"/>
              <text x="52" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">x</text>

              <!-- Middle overlapping sets: Rf & Dg -->
              <ellipse cx="170" cy="68" rx="36" ry="26" fill="#dbeafe" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="1.6"/>
              <ellipse cx="170" cy="100" rx="36" ry="26" fill="#ccfbf1" fill-opacity="0.55" stroke="#0f766e" stroke-width="1.6"/>
              <ellipse cx="170" cy="100" rx="36" ry="26" fill="#fde68a" clip-path="url(#ch4-clip-rf)"/>
              <ellipse cx="170" cy="68" rx="36" ry="26" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
              <ellipse cx="170" cy="100" rx="36" ry="26" fill="none" stroke="#0f766e" stroke-width="1.6"/>
              <text x="170" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Rƒ</text>
              <text x="170" y="119" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">Dg</text>
              <circle cx="170" cy="84" r="4" fill="#b45309"/>
              <text x="170" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">f(x)</text>

              <!-- Right set: Rg -->
              <ellipse cx="288" cy="84" rx="30" ry="42" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.8"/>
              <text x="288" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">Rg</text>
              <circle cx="288" cy="84" r="4" fill="#0f766e"/>
              <text x="288" y="102" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1e293b">g(f(x))</text>

              <!-- Arrows f and g -->
              <path d="M58 80 Q112 52 162 80" fill="none" stroke="#1d4ed8" stroke-width="1.9" marker-end="url(#ch4-arr-blue)"/>
              <text x="110" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">f</text>

              <path d="M178 80 Q230 52 280 80" fill="none" stroke="#0f766e" stroke-width="1.9" marker-end="url(#ch4-arr-teal)"/>
              <text x="230" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">g</text>

              <!-- Bottom composite arrow g o f -->
              <path d="M58 130 Q170 162 280 130" fill="none" stroke="#b45309" stroke-width="2" marker-end="url(#ch4-arr-amber)"/>
              <rect x="130" y="138" width="80" height="20" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/>
              <text x="170" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">g ∘ f (ทำ f ก่อน)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">จำลำดับจากขวาไปซ้าย: <span class="nw">(<var>g</var> ∘ <var>f</var>)(<var>x</var>) = <var>g</var>(<var>f</var>(<var>x</var>))</span> ส่ง <var>x</var> เข้า <var>f</var> ก่อนแล้วค่อยเข้า <var>g</var></span>
          <span class="eq-line">โดยทั่วไป <strong>ไม่มีสมบัติสลับที่</strong>: <span class="nw"><var>g</var> ∘ <var>f</var> ≠ <var>f</var> ∘ <var>g</var></span></span>
        </div>
      </div>

      <!-- Case 4: Inverse Function Symmetry -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill red">เทคนิคที่ 4</span> กราฟฟังก์ชันผกผัน (<var>f</var><sup>−1</sup>) สมมาตรเทียบเส้นตรง <var>y</var> = <var>x</var></h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="176" viewBox="0 0 340 176" style="width:100%; height:auto; display:block;" role="img" aria-label="ความสมมาตรของกราฟฟังก์ชันและฟังก์ชันผกผันเทียบเส้นตรง y = x">
              <rect x="6" y="6" width="328" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Axes (origin at 96, 134) -->
              <line x1="48" y1="134" x2="218" y2="134" stroke="#94a3b8" stroke-width="1.5"/>
              <line x1="96" y1="20" x2="96" y2="152" stroke="#94a3b8" stroke-width="1.5"/>
              <text x="223" y="138" font-size="10" font-weight="700" fill="#64748b">X</text>
              <text x="96" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">Y</text>

              <!-- Line y = x -->
              <line x1="78" y1="152" x2="202" y2="28" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,3"/>
              <text x="206" y="27" font-size="10.5" font-weight="700" fill="#475569">y = x</text>

              <!-- Curve f (above y=x) -->
              <path d="M96 120 Q104 80 152 22" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
              <text x="142" y="25" text-anchor="end" font-size="11.5" font-weight="700" fill="#1d4ed8">f</text>

              <!-- Curve f^-1 (mirror below y=x) -->
              <path d="M110 134 Q150 126 208 78" fill="none" stroke="#dc2626" stroke-width="2.4"/>
              <text x="206" y="96" font-size="11.5" font-weight="700" fill="#dc2626">f⁻¹</text>

              <!-- Mirror pair (a,b) and (b,a) -->
              <line x1="114" y1="75.5" x2="154.5" y2="116" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="3,2"/>
              <circle cx="114" cy="75.5" r="4" fill="#1d4ed8"/>
              <text x="106" y="71" text-anchor="end" font-size="10.5" font-weight="700" fill="#1e3a8a">(a, b)</text>

              <circle cx="154.5" cy="116" r="4" fill="#dc2626"/>
              <text x="161" y="127" font-size="10.5" font-weight="700" fill="#991b1b">(b, a)</text>

              <!-- Summary box on right -->
              <rect x="228" y="42" width="96" height="96" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
              <text x="276" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">หลักการสลับพิกัด</text>
              <line x1="238" y1="68" x2="314" y2="68" stroke="#e2e8f0" stroke-width="1.2"/>
              <text x="276" y="85" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e293b">f(a) = b</text>
              <text x="276" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">⇕</text>
              <text x="276" y="115" text-anchor="middle" font-size="10.5" font-weight="600" fill="#991b1b">f⁻¹(b) = a</text>
              <text x="276" y="131" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">จุดตัดอยู่บน y = x</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">สลับ <var>x</var> กับ <var>y</var> ทุกจุด: <span class="nw">(<var>a</var>, <var>b</var>) ∈ <var>f</var> ⇔ (<var>b</var>, <var>a</var>) ∈ <var>f</var><sup>−1</sup></span> | <span class="nw"><var>D</var><sub><var>f</var><sup>−1</sup></sub> = <var>R</var><sub><var>f</var></sub></span> และ <span class="nw"><var>R</var><sub><var>f</var><sup>−1</sup></sub> = <var>D</var><sub><var>f</var></sub></span></span>
          <span class="eq-line">โจทย์ถามค่า <span class="nw"><var>f</var><sup>−1</sup>(<var>k</var>)</span> ไม่ต้องหาสมการเต็ม ให้จับ <span class="nw"><var>f</var>(<var>x</var>) = <var>k</var></span> แล้วแก้หา <var>x</var> ได้เลย</span>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;