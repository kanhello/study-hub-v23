window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch3 = `
<style>
  /* สไตล์เฉพาะสำหรับเศษส่วน รูทครอบครบ และการจัดตัดคำภาษาไทย (ไม่ต้องแก้ style.css) */
  #ch3-view {
    word-break: normal;
    overflow-wrap: break-word;
    line-break: strict;
  }
  #ch3-view .nw {
    white-space: nowrap;
  }
  #ch3-view .formula-box .eq-line {
    display: block;
    line-height: 2.05;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-bottom: 6px;
  }
  #ch3-view .formula-box .eq-line:last-child {
    margin-bottom: 0;
  }
  #ch3-view .decomp-eq .eq-line {
    line-height: 2;
  }
  #ch3-view td,
  #ch3-view th {
    line-height: 1.8;
    vertical-align: middle;
  }
  #ch3-view .callout {
    line-height: 1.95;
  }
  #ch3-view .callout .callout-item {
    display: block;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-top: 6px;
  }

  /* เศษส่วนแนวตั้ง */
  #ch3-view .m-frac {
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
  #ch3-view .m-frac > .m-num {
    display: block;
    padding: 0 0.28em 0.14em;
    border-bottom: 1.35px solid currentColor;
    text-align: center;
    text-indent: 0;
  }
  #ch3-view .m-frac > .m-den {
    display: block;
    padding: 0.14em 0.28em 0;
    text-align: center;
    text-indent: 0;
  }

  /* ค่าสัมบูรณ์ทรงสูงสำหรับครอบเศษส่วน */
  #ch3-view .m-abs-tall {
    display: inline-flex;
    align-items: stretch;
    vertical-align: middle;
    white-space: nowrap;
    margin: 0 0.08em;
    text-indent: 0;
  }
  #ch3-view .m-abs-bar {
    display: inline-block;
    width: 1.4px;
    background: currentColor;
    margin: 0.08em 0.14em;
    border-radius: 1px;
  }

  /* เครื่องหมายรากที่สองแบบครอบครบส่วน (เส้นบนต่อเนื่องตลอดนิพจน์) */
  #ch3-view .m-sqrt {
    display: inline-block;
    position: relative;
    padding-left: 0.66em;
    vertical-align: baseline;
    white-space: nowrap;
    text-indent: 0;
    margin: 0 0.06em;
  }
  #ch3-view .m-sqrt-hook {
    position: absolute;
    left: 0;
    top: 0;
    width: 0.68em;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  #ch3-view .m-sqrt-body {
    display: block;
    border-top: 1.4px solid currentColor;
    padding: 0.08em 0.22em 0.02em 0.1em;
    line-height: 1.22;
    text-indent: 0;
  }
</style>

<div class="chapter-view active" id="ch3-view">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.4 เพิ่มเติม สสวท. (หลักสูตร 2560) • บทที่ 3</span>
    <h2>จำนวนจริง (Real Numbers) — สรุปทบทวนสอบ</h2>
    <p>ตรงตามกรอบเนื้อหาหลักสูตร สสวท. ปรับปรุง 2560: ทฤษฎีบทพหุนามและการแยกตัวประกอบ ผลบวกและผลคูณของรากดีกรี <span class="nw">2–3</span> สมการและอสมการพหุนามกับเศษส่วนพหุนาม ค่าสัมบูรณ์ พร้อมจุดพลาดยอดฮิตและแผนภาพเส้นจำนวน</p>
  </section>

  <!-- SECTION 3.1 -->
  <section class="card" id="sec-ch3-formulas">
    <div class="section-title">
      <div class="section-num">3.1</div>
      <h3>รวมสูตร ทฤษฎีบทพหุนาม ผลบวก–ผลคูณราก อสมการ และค่าสัมบูรณ์</h3>
    </div>

    <div class="grid-2">
      <div class="mini-card">
        <h5>1. ทฤษฎีบทพหุนามและการแยกตัวประกอบ</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;ขั้นตอนวิธีการหาร: <span class="nw"><var>P</var>(<var>x</var>) = <var>Q</var>(<var>x</var>)<var>D</var>(<var>x</var>) + <var>R</var>(<var>x</var>)</span> (ดีกรีเศษน้อยกว่าดีกรีตัวหาร)</span>
          <span class="eq-line">•&nbsp;ทฤษฎีบทเศษเหลือ: หาร <span class="nw"><var>P</var>(<var>x</var>)</span> ด้วย <span class="nw"><var>x</var> − <var>c</var></span> จะเหลือเศษเท่ากับ <span class="nw"><var>P</var>(<var>c</var>)</span></span>
          <span class="eq-line">•&nbsp;ทฤษฎีบทตัวประกอบ: <span class="nw">(<var>x</var> − <var>c</var>)</span> เป็นตัวประกอบของ <span class="nw"><var>P</var>(<var>x</var>)</span> ก็ต่อเมื่อ <span class="nw"><var>P</var>(<var>c</var>) = 0</span></span>
          <span class="eq-line">•&nbsp;ตัวประกอบตรรกยะ: รากที่เป็นเศษส่วน <span class="nw">±<span class="m-frac"><span class="m-num"><var>k</var></span><span class="m-den"><var>m</var></span></span></span> ต้องมี <span class="nw"><var>k</var> ∣ <var>a</var><sub>0</sub></span> และ <span class="nw"><var>m</var> ∣ <var>a</var><sub><var>n</var></sub></span></span>
        </div>
      </div>

      <div class="mini-card">
        <h5>2. สมการพหุนาม ผลบวก–ผลคูณราก (ดีกรี 2–3) และเศษส่วนพหุนาม</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;สูตรกำลังสอง: <span class="nw"><var>x</var> = <span class="m-frac"><span class="m-num">−<var>b</var> ± <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>b</var><sup>2</sup> − 4<var>ac</var></span></span></span><span class="m-den">2<var>a</var></span></span></span></span>
          <span class="eq-line">•&nbsp;เช็กจำนวนรากจริงจาก <span class="nw">Δ = <var>b</var><sup>2</sup> − 4<var>ac</var></span> (<span class="nw">Δ &gt; 0</span> สองราก, <span class="nw">Δ = 0</span> รากเดียว, <span class="nw">Δ &lt; 0</span> ไม่มีรากจริง)</span>
          <span class="eq-line">•&nbsp;ดีกรี 2 (<span class="nw"><var>ax</var><sup>2</sup> + <var>bx</var> + <var>c</var> = 0</span>): <span class="nw"><var>r</var><sub>1</sub> + <var>r</var><sub>2</sub> = −<span class="m-frac"><span class="m-num"><var>b</var></span><span class="m-den"><var>a</var></span></span></span> และ <span class="nw"><var>r</var><sub>1</sub><var>r</var><sub>2</sub> = <span class="m-frac"><span class="m-num"><var>c</var></span><span class="m-den"><var>a</var></span></span></span></span>
          <span class="eq-line">•&nbsp;ดีกรี 3 (<span class="nw"><var>ax</var><sup>3</sup> + <var>bx</var><sup>2</sup> + <var>cx</var> + <var>d</var> = 0</span>): <span class="nw">∑<var>r</var><sub><var>i</var></sub> = −<span class="m-frac"><span class="m-num"><var>b</var></span><span class="m-den"><var>a</var></span></span></span>, <span class="nw">∑<var>r</var><sub><var>i</var></sub><var>r</var><sub><var>j</var></sub> = <span class="m-frac"><span class="m-num"><var>c</var></span><span class="m-den"><var>a</var></span></span></span>, <span class="nw"><var>r</var><sub>1</sub><var>r</var><sub>2</sub><var>r</var><sub>3</sub> = −<span class="m-frac"><span class="m-num"><var>d</var></span><span class="m-den"><var>a</var></span></span></span></span>
          <span class="eq-line">•&nbsp;สมการเศษส่วนพหุนาม: ตัวส่วนต้อง <strong class="nw">≠ 0 เสมอ</strong> และต้องตรวจคำตอบตัดรากแปลกปลอมทุกครั้ง</span>
        </div>
      </div>

      <div class="mini-card">
        <h5>3. สมบัติการไม่เท่ากัน ช่วง และอสมการพหุนามกับเศษส่วน</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;คูณหรือหารด้วยจำนวนลบ: ถ้า <span class="nw"><var>c</var> &lt; 0</span> และ <span class="nw"><var>a</var> &lt; <var>b</var></span> แล้ว <span class="nw"><var>ac</var> &gt; <var>bc</var></span> (<strong>กลับเครื่องหมาย</strong>)</span>
          <span class="eq-line">•&nbsp;กลับเศษส่วน: เมื่อ <span class="nw"><var>a</var>, <var>b</var></span> เครื่องหมายเดียวกัน และ <span class="nw"><var>a</var> &lt; <var>b</var></span> แล้ว <span class="nw"><span class="m-frac"><span class="m-num">1</span><span class="m-den"><var>a</var></span></span> &gt; <span class="m-frac"><span class="m-num">1</span><span class="m-den"><var>b</var></span></span></span></span>
          <span class="eq-line">•&nbsp;สัญลักษณ์ช่วง: <span class="nw">(<var>a</var>, <var>b</var>)</span> ช่วงเปิดไม่รวมขอบ, <span class="nw">[<var>a</var>, <var>b</var>]</span> ช่วงปิดรวมขอบ, <span class="nw">[<var>a</var>, ∞)</span> ช่วงอนันต์</span>
          <span class="eq-line">•&nbsp;หลักแก้อสมการ: ย้ายข้างให้ <span class="nw">ฝั่งขวา = 0</span> → แยกตัวประกอบให้หน้า <var>x</var> เป็นบวก → ลงเส้นจำนวนใส่เครื่องหมาย <span class="nw">+, −, +</span> จากขวาไปซ้าย</span>
        </div>
      </div>

      <div class="mini-card">
        <h5>4. ค่าสัมบูรณ์ (นิยาม สมบัติ สมการ และอสมการ)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;นิยาม: <span class="nw">|<var>x</var>| = <var>x</var></span> (เมื่อ <span class="nw"><var>x</var> ≥ 0</span>) และ <span class="nw">|<var>x</var>| = −<var>x</var></span> (เมื่อ <span class="nw"><var>x</var> &lt; 0</span>)</span>
          <span class="eq-line">•&nbsp;สมบัติหลัก: <span class="nw">|<var>x</var>| ≥ 0</span>, <span class="nw">|−<var>x</var>| = |<var>x</var>|</span>, <span class="nw">|<var>xy</var>| = |<var>x</var>||<var>y</var>|</span> และ <span class="nw"><span class="m-abs-tall"><span class="m-abs-bar"></span><span class="m-frac"><span class="m-num"><var>x</var></span><span class="m-den"><var>y</var></span></span><span class="m-abs-bar"></span></span> = <span class="m-frac"><span class="m-num">|<var>x</var>|</span><span class="m-den">|<var>y</var>|</span></span></span></span>
          <span class="eq-line">•&nbsp;กำลังสองและรากที่สอง: <span class="nw">|<var>x</var>|<sup>2</sup> = <var>x</var><sup>2</sup></span> และ <span class="nw"><span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>x</var><sup>2</sup></span></span> = |<var>x</var>|</span> (ระวัง! ไม่ใช่ <var>x</var>)</span>
          <span class="eq-line">•&nbsp;เมื่อ <span class="nw"><var>a</var> &gt; 0</span>: <span class="nw">|<var>x</var>| &lt; <var>a</var> ⇔ −<var>a</var> &lt; <var>x</var> &lt; <var>a</var></span> | <span class="nw">|<var>x</var>| &gt; <var>a</var> ⇔ <var>x</var> &lt; −<var>a</var> หรือ <var>x</var> &gt; <var>a</var></span></span>
        </div>
      </div>
    </div>

    <div class="callout warn">
      <strong>3 จุดหลอกที่ออกสอบบ่อยที่สุดในบทจำนวนจริง (สสวท. 2560):</strong>
      <span class="callout-item">•&nbsp;<strong>ห้ามคูณไขว้ตัวแปรในอสมการ:</strong> เช่น <span class="mono nw"><span class="m-frac"><span class="m-num">1</span><span class="m-den"><var>x</var></span></span> &gt; 2</span> ห้ามคูณ <var>x</var> ทิ้งเพราะไม่รู้ว่า <var>x</var> เป็นบวกหรือลบ ให้ย้ายข้างมารวมส่วนเป็น <span class="mono nw"><span class="m-frac"><span class="m-num">1 − 2<var>x</var></span><span class="m-den"><var>x</var></span></span> &gt; 0</span> แล้วทำเส้นจำนวน</span>
      <span class="callout-item">•&nbsp;<strong>ห้ามหารตัดตัวแปรในสมการ:</strong> เช่น <span class="mono nw"><var>x</var><sup>2</sup> = 3<var>x</var></span> ถ้าหารด้วย <var>x</var> ทั้งสองข้างจะทำให้คำตอบ <span class="mono nw"><var>x</var> = 0</span> หายไป ต้องย้ายข้างดึงตัวร่วมเป็น <span class="mono nw"><var>x</var>(<var>x</var> − 3) = 0</span></span>
      <span class="callout-item">•&nbsp;<strong>ต้องเช็กเงื่อนไขเสมอในสมการ <span class="mono nw">|<var>P</var>(<var>x</var>)| = <var>Q</var>(<var>x</var>)</span> และเศษส่วนพหุนาม:</strong> คำตอบที่ใช้ได้ต้องทำให้ฝั่งขวา <span class="mono nw"><var>Q</var>(<var>x</var>) ≥ 0</span> และตัวส่วน <span class="mono nw">≠ 0</span> เสมอ</span>
    </div>
  </section>

  <!-- SECTION 3.2 -->
  <section class="card" id="sec-ch3-table">
    <div class="section-title">
      <div class="section-num">3.2</div>
      <h3>ตารางเช็กจุดพลาดยอดฮิต และรวมวิธีแก้ค่าสัมบูรณ์ 6 รูปแบบ</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>โจทย์หรือนิพจน์ที่มักพลาดบ่อย</th>
            <th>คำตอบที่ผิด (กับดัก)</th>
            <th>คำตอบและวิธีคิดที่ถูกต้อง</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="mono"><span class="nw"><var>x</var><sup>2</sup> &gt; 4</span></td>
            <td><span class="pill red nw"><var>x</var> &gt; 2</span> (ลืมฝั่งลบ)</td>
            <td>ย้ายเป็น <span class="nw">(<var>x</var> − 2)(<var>x</var> + 2) &gt; 0</span> ⇒ <strong class="nw"><var>x</var> &lt; −2 หรือ <var>x</var> &gt; 2</strong></td>
          </tr>
          <tr>
            <td class="mono"><span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body">(<var>x</var> − 3)<sup>2</sup></span></span></td>
            <td><span class="pill red nw"><var>x</var> − 3</span></td>
            <td>ต้องได้ <strong class="nw">|<var>x</var> − 3|</strong> เสมอ (ถ้า <span class="nw"><var>x</var> &lt; 3</span> จะถอดได้ <span class="nw">3 − <var>x</var></span>)</td>
          </tr>
          <tr>
            <td class="mono"><span class="nw">(<var>x</var> − 1)<sup>2</sup>(<var>x</var> − 3) ≥ 0</span></td>
            <td><span class="pill red nw">[3, ∞)</span> (ลืมจุดกำลังคู่)</td>
            <td>ที่ <span class="nw"><var>x</var> = 1</span> ทำให้ฝั่งซ้ายเป็น 0 (จริง!) ต้องตอบ <strong class="nw">{1} ∪ [3, ∞)</strong></td>
          </tr>
          <tr>
            <td class="mono"><span class="nw"><span class="m-frac"><span class="m-num"><var>x</var> − 1</span><span class="m-den"><var>x</var> − 2</span></span> ≥ 0</span></td>
            <td><span class="pill red nw">(−∞, 1] ∪ [2, ∞)</span></td>
            <td>จุดที่ตัวส่วนเป็น 0 (<span class="nw"><var>x</var> = 2</span>) ต้องโปร่งเสมอ ⇒ <strong class="nw">(−∞, 1] ∪ (2, ∞)</strong></td>
          </tr>
          <tr>
            <td class="mono"><span class="nw">|<var>x</var> − 1| &lt; −2</span> และ <span class="nw">|<var>x</var> − 1| &gt; −2</span></td>
            <td><span class="pill red">แทนสูตรช่วงปกติ</span></td>
            <td>เพราะ <span class="nw">|<var>x</var> − 1| ≥ 0</span> เสมอ ⇒ ก้อนซ้ายตอบ <strong>∅</strong> ส่วนก้อนขวาตอบ <strong>ℝ</strong></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead>
          <tr>
            <th>รูปแบบสมการและอสมการค่าสัมบูรณ์</th>
            <th>วิธีแก้ที่เร็วและปลอดภัยที่สุด</th>
            <th>เงื่อนไขบังคับที่ห้ามลืม</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="mono"><span class="nw">|<var>P</var>(<var>x</var>)| = <var>a</var></span></td>
            <td>แยก 2 สมการ: <span class="mono nw"><var>P</var>(<var>x</var>) = <var>a</var></span> หรือ <span class="mono nw"><var>P</var>(<var>x</var>) = −<var>a</var></span></td>
            <td>ถ้า <span class="nw"><var>a</var> &lt; 0</span> ตอบ <strong>∅</strong> ทันที (ไม่ต้องแก้)</td>
          </tr>
          <tr>
            <td class="mono"><span class="nw">|<var>P</var>(<var>x</var>)| = <var>Q</var>(<var>x</var>)</span></td>
            <td>แก้ <span class="mono nw"><var>P</var>(<var>x</var>) = <var>Q</var>(<var>x</var>)</span> หรือ <span class="mono nw"><var>P</var>(<var>x</var>) = −<var>Q</var>(<var>x</var>)</span></td>
            <td>นำคำตอบทุกตัวไปเช็กว่า <strong class="nw"><var>Q</var>(<var>x</var>) ≥ 0</strong> เสมอ</td>
          </tr>
          <tr>
            <td class="mono"><span class="nw">|<var>P</var>(<var>x</var>)| = |<var>Q</var>(<var>x</var>)|</span></td>
            <td>ยกกำลังสองแล้วย้ายข้าง: <span class="mono nw">(<var>P</var> − <var>Q</var>)(<var>P</var> + <var>Q</var>) = 0</span></td>
            <td>ใช้ได้ทันทีเพราะทั้งสองข้าง <span class="nw">≥ 0</span> อยู่แล้ว (ไม่ต้องเช็กเพิ่ม)</td>
          </tr>
          <tr>
            <td class="mono"><span class="nw">|<var>P</var>(<var>x</var>)| &lt; <var>a</var></span> (หรือ ≤)</td>
            <td>ปลดเป็นช่วงตรงกลาง: <span class="mono nw">−<var>a</var> &lt; <var>P</var>(<var>x</var>) &lt; <var>a</var></span></td>
            <td>ต้องมี <span class="nw"><var>a</var> &gt; 0</span> (ถ้า <span class="nw"><var>a</var> ≤ 0</span> สำหรับ &lt; ตอบ <strong>∅</strong>)</td>
          </tr>
          <tr>
            <td class="mono"><span class="nw">|<var>P</var>(<var>x</var>)| &gt; <var>a</var></span> (หรือ ≥)</td>
            <td>แยก 2 ข้าง: <span class="mono nw"><var>P</var>(<var>x</var>) &lt; −<var>a</var></span> หรือ <span class="mono nw"><var>P</var>(<var>x</var>) &gt; <var>a</var></span></td>
            <td>ถ้า <span class="nw"><var>a</var> &lt; 0</span> อสมการเป็นจริงเสมอ ⇒ ตอบ <strong>ℝ</strong></td>
          </tr>
          <tr>
            <td class="mono"><span class="nw">|<var>P</var>(<var>x</var>)| &lt; |<var>Q</var>(<var>x</var>)|</span></td>
            <td>ยกกำลังสองแล้วย้ายข้าง: <span class="mono nw">(<var>P</var> − <var>Q</var>)(<var>P</var> + <var>Q</var>) &lt; 0</span></td>
            <td>เร็วกว่าแยกช่วงมาก ใช้ได้กับทั้ง <span class="nw">&lt;, ≤, &gt;, ≥</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 3.3 -->
  <section class="card" id="sec-ch3-cases">
    <div class="section-title">
      <div class="section-num">3.3</div>
      <h3>แผนภาพเทคนิคทำโจทย์ 4 กรณีออกสอบบ่อย</h3>
    </div>
    <p>รวมภาพจำแนกจำนวนจริง เทคนิคเส้นจำนวนกำลังคู่และกำลังคี่ ช่วงคำตอบค่าสัมบูรณ์ และขั้นตอนตั้งหารสังเคราะห์</p>

    <div class="decomp-grid">
      <!-- Case 1 -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">เทคนิคที่ 1</span> ผังจำแนกจำนวนจริง (ตรรกยะ vs อตรรกยะ)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="184" viewBox="0 0 340 184" style="width:100%; height:auto; display:block;" role="img" aria-label="ผังจำแนกประเภทจำนวนจริง">
              <rect x="6" y="6" width="328" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <rect x="108" y="13" width="124" height="24" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
              <text x="170" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">จำนวนจริง (ℝ)</text>

              <line x1="140" y1="37" x2="88" y2="52" stroke="#475569" stroke-width="1.6"/>
              <line x1="200" y1="37" x2="252" y2="52" stroke="#475569" stroke-width="1.6"/>

              <!-- Left header: Rational -->
              <rect x="14" y="52" width="148" height="28" rx="5" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.6"/>
              <text x="66" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#115e59">ตรรกยะ (ℚ) เขียน</text>
              <text x="122" y="63" text-anchor="middle" font-size="9.5" font-weight="700" fill="#115e59">a</text>
              <line x1="117" y1="66" x2="127" y2="66" stroke="#115e59" stroke-width="1.2"/>
              <text x="122" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#115e59">b</text>
              <text x="144" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#115e59">ได้</text>

              <!-- Right header: Irrational -->
              <rect x="178" y="52" width="148" height="28" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
              <text x="252" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">อตรรกยะ (ℚ') ไม่ใช่เศษส่วน</text>

              <!-- Left content -->
              <rect x="14" y="85" width="148" height="84" rx="6" fill="#f8fafc" stroke="#99f6e4" stroke-width="1.4"/>
              <text x="22" y="103" font-size="10.3" fill="#1e293b">• จำนวนเต็ม (…, −1, 0, 2)</text>

              <text x="22" y="131" font-size="10.3" fill="#1e293b">• เศษส่วน เช่น</text>
              <!-- 22/7 -->
              <text x="103" y="125" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e293b">22</text>
              <line x1="95" y1="128" x2="111" y2="128" stroke="#1e293b" stroke-width="1.15"/>
              <text x="103" y="138" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e293b">7</text>
              <text x="115" y="131" font-size="10.3" fill="#1e293b">, −</text>
              <!-- 3/4 -->
              <text x="139" y="125" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e293b">3</text>
              <line x1="133" y1="128" x2="145" y2="128" stroke="#1e293b" stroke-width="1.15"/>
              <text x="139" y="138" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e293b">4</text>

              <text x="22" y="159" font-size="10.1" fill="#1e293b">• ทศนิยมรู้จบหรือซ้ำ (0.333…)</text>

              <!-- Right content -->
              <rect x="178" y="85" width="148" height="84" rx="6" fill="#fffbeb" stroke="#fde68a" stroke-width="1.4"/>
              <text x="186" y="103" font-size="10.3" fill="#1e293b">• ทศนิยมไม่รู้จบและไม่ซ้ำ</text>
              <text x="186" y="131" font-size="10.3" fill="#1e293b">• ค่าคงตัวสำคัญ: π, e</text>

              <text x="186" y="159" font-size="10.3" fill="#1e293b">• รากไม่ลงตัว:</text>
              <!-- sqrt(2) -->
              <path d="M256 155 L258.5 154 L261 160 L265 147.5 L276 147.5" fill="none" stroke="#1e293b" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="270.5" y="159" text-anchor="middle" font-size="10.3" font-weight="600" fill="#1e293b">2</text>
              <text x="280" y="159" font-size="10.3" fill="#1e293b">,</text>
              <!-- cbrt(5) -->
              <text x="289.5" y="151" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1e293b">3</text>
              <path d="M288 155 L290.5 154 L293 160 L297 147.5 L308 147.5" fill="none" stroke="#1e293b" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="302.5" y="159" text-anchor="middle" font-size="10.3" font-weight="600" fill="#1e293b">5</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">จุดหลอกยอดฮิต: <span class="nw"><span class="m-frac"><span class="m-num">22</span><span class="m-den">7</span></span></span> และ <span class="nw">3.14</span> เป็น <strong>ตรรกยะ</strong> | แต่ <span class="nw">π</span> เป็น <strong>อตรรกยะ</strong></span>
          <span class="eq-line"><span class="nw"><span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body">4</span></span> = 2</span> (ตรรกยะ) | <span class="nw">0.999… = 1</span> (ตรรกยะ) | <span class="nw"><span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body">2</span></span> + (−<span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body">2</span></span>) = 0</span> (ตรรกยะ)</span>
        </div>
      </div>

      <!-- Case 2 -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill red">เทคนิคที่ 2</span> เส้นจำนวนอสมการ: กำลังคู่ vs กำลังคี่ และจุดส่วนเป็น 0</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="192" viewBox="0 0 340 192" style="width:100%; height:auto; display:block;" role="img" aria-label="เส้นจำนวนแก้อสมการกำลังคู่และเศษส่วน">
              <rect x="6" y="6" width="328" height="180" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Vertical fraction example -->
              <text x="74" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">ตัวอย่าง:</text>
              <text x="170" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">(x + 2)(x − 1)²</text>
              <line x1="118" y1="30" x2="222" y2="30" stroke="#1e3a8a" stroke-width="1.4"/>
              <text x="170" y="43" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">x − 3</text>
              <text x="242" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">≥ 0</text>

              <!-- Base number line -->
              <line x1="22" y1="110" x2="318" y2="110" stroke="#94a3b8" stroke-width="2"/>
              <!-- Solution highlight segments -->
              <line x1="24" y1="110" x2="82" y2="110" stroke="#0f766e" stroke-width="5"/>
              <polygon points="18,110 28,104 28,116" fill="#0f766e"/>
              <line x1="262" y1="110" x2="316" y2="110" stroke="#0f766e" stroke-width="5"/>
              <polygon points="322,110 312,104 312,116" fill="#0f766e"/>

              <!-- Signs -->
              <text x="52" y="95" text-anchor="middle" font-size="14" font-weight="700" fill="#0f766e">+</text>
              <text x="126" y="95" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">−</text>
              <text x="214" y="95" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">−</text>
              <text x="290" y="95" text-anchor="middle" font-size="14" font-weight="700" fill="#0f766e">+</text>

              <!-- Points -->
              <circle cx="82" cy="110" r="5.5" fill="#0f766e"/>
              <text x="82" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">−2</text>

              <circle cx="170" cy="110" r="9" fill="none" stroke="#b45309" stroke-width="1.6" stroke-dasharray="3,2"/>
              <circle cx="170" cy="110" r="5.5" fill="#0f766e"/>
              <text x="170" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">1</text>
              <text x="148" y="68" text-anchor="middle" font-size="10.2" font-weight="700" fill="#b45309">กำลังคู่ (เครื่องหมายคงเดิม)</text>
              <line x1="170" y1="73" x2="170" y2="99" stroke="#b45309" stroke-width="1.3"/>

              <circle cx="258" cy="110" r="5.5" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/>
              <text x="258" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">3</text>
              <text x="266" y="68" text-anchor="middle" font-size="10.2" font-weight="700" fill="#dc2626">ส่วน = 0 (โปร่งเสมอ)</text>
              <line x1="258" y1="73" x2="258" y2="102" stroke="#dc2626" stroke-width="1.3"/>

              <rect x="44" y="148" width="252" height="25" rx="5" fill="#f0fdf4" stroke="#86efac" stroke-width="1.3"/>
              <text x="170" y="165" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">คำตอบ: (−∞, −2] ∪ {1} ∪ (3, ∞)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ข้ามจุดวิกฤตกำลังคี่ → <strong>สลับเครื่องหมาย</strong> | ข้ามกำลังคู่ → <strong>เครื่องหมายคงเดิม</strong></span>
          <span class="eq-line">เครื่องหมาย <span class="nw">≥ หรือ ≤</span> ห้ามลืมเก็บจุดทึบเดี่ยวที่ทำให้เศษ <span class="nw">= 0</span> (เช่น <span class="nw">{1}</span>)</span>
        </div>
      </div>

      <!-- Case 3 -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill green">เทคนิคที่ 3</span> เส้นจำนวนช่วงคำตอบค่าสัมบูรณ์ (<span class="nw">|<var>x</var> − <var>c</var>| &lt; <var>r</var></span> vs <span class="nw">&gt; <var>r</var></span>)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="170" viewBox="0 0 340 170" style="width:100%; height:auto; display:block;" role="img" aria-label="ช่วงคำตอบค่าสัมบูรณ์บนเส้นจำนวน">
              <rect x="6" y="6" width="328" height="75" rx="7" fill="#f8fafc" stroke="#1d4ed8" stroke-width="1.5"/>
              <text x="170" y="23" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">|x − c| &lt; r  ⇔  c − r &lt; x &lt; c + r  (ช่วงตรงกลาง)</text>
              <line x1="28" y1="50" x2="312" y2="50" stroke="#94a3b8" stroke-width="1.8"/>
              <line x1="106" y1="50" x2="234" y2="50" stroke="#1d4ed8" stroke-width="4.5"/>
              <circle cx="106" cy="50" r="4.8" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.2"/>
              <circle cx="234" cy="50" r="4.8" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.2"/>
              <line x1="170" y1="44" x2="170" y2="56" stroke="#475569" stroke-width="2"/>
              <text x="138" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">r</text>
              <text x="202" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">r</text>
              <text x="106" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">c − r</text>
              <text x="170" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">c</text>
              <text x="234" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">c + r</text>

              <rect x="6" y="89" width="328" height="75" rx="7" fill="#f8fafc" stroke="#0f766e" stroke-width="1.5"/>
              <text x="170" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">|x − c| &gt; r  ⇔  x &lt; c − r หรือ x &gt; c + r  (แยกซ้าย–ขวา)</text>
              <line x1="28" y1="133" x2="312" y2="133" stroke="#94a3b8" stroke-width="1.8"/>
              <line x1="32" y1="133" x2="102" y2="133" stroke="#0f766e" stroke-width="4.5"/>
              <polygon points="24,133 34,127 34,139" fill="#0f766e"/>
              <line x1="238" y1="133" x2="308" y2="133" stroke="#0f766e" stroke-width="4.5"/>
              <polygon points="316,133 306,127 306,139" fill="#0f766e"/>
              <circle cx="106" cy="133" r="4.8" fill="#ffffff" stroke="#0f766e" stroke-width="2.2"/>
              <circle cx="234" cy="133" r="4.8" fill="#ffffff" stroke="#0f766e" stroke-width="2.2"/>
              <line x1="170" y1="127" x2="170" y2="139" stroke="#475569" stroke-width="2"/>
              <text x="106" y="153" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">c − r</text>
              <text x="170" y="153" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">c</text>
              <text x="234" y="153" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">c + r</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">มอง <span class="nw">|<var>x</var> − <var>c</var>|</span> เป็น “ระยะห่างจากจุด <var>c</var>” ช่วยตอบช่วงได้ทันทีโดยไม่ต้องกระจาย</span>
          <span class="eq-line">ถ้าเป็นเครื่องหมาย <span class="nw">≤ หรือ ≥</span> ให้เปลี่ยนจุดโปร่ง ○ เป็นจุดทึบ ● ทั้งสองฝั่ง</span>
        </div>
      </div>

      <!-- Case 4 -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill amber">เทคนิคที่ 4</span> ผังตั้งหารสังเคราะห์ และแยกตัวประกอบพหุนามดีกรี 3</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="170" viewBox="0 0 340 170" style="width:100%; height:auto; display:block;" role="img" aria-label="ตัวอย่างการตั้งหารสังเคราะห์">
              <rect x="6" y="6" width="328" height="158" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <text x="170" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">ตัวอย่าง: หาร x³ − 2x² − 5x + 6 ด้วย (x − 1)</text>

              <!-- Divisor box -->
              <rect x="24" y="38" width="44" height="28" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
              <text x="46" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">c = 1</text>

              <!-- Division L-frame -->
              <line x1="78" y1="36" x2="78" y2="104" stroke="#475569" stroke-width="2"/>
              <line x1="78" y1="104" x2="310" y2="104" stroke="#475569" stroke-width="2"/>

              <!-- Top row coefficients -->
              <text x="112" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
              <text x="168" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">−2</text>
              <text x="224" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">−5</text>
              <text x="280" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">6</text>

              <!-- Middle row (multiplied by c=1) -->
              <text x="168" y="92" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">+1</text>
              <text x="224" y="92" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">−1</text>
              <text x="280" y="92" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">−6</text>

              <!-- Down arrow for first coeff -->
              <line x1="112" y1="64" x2="112" y2="96" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="3,2"/>
              <text x="96" y="84" text-anchor="end" font-size="9.5" font-weight="700" fill="#0f766e">ดึงลง</text>

              <!-- Bottom row results -->
              <text x="112" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">1</text>
              <text x="168" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">−1</text>
              <text x="224" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">−6</text>

              <rect x="260" y="109" width="40" height="23" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
              <text x="280" y="125" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">0</text>

              <text x="170" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">ผลหาร: (x² − x − 6) = (x − 3)(x + 2)  |  เศษ = 0</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">จำลำดับ: <strong>ดึงลง → คูณ <var>c</var> ใส่เฉียงขวา → บวกแนวตั้ง</strong> (พจน์ไหนหายให้ใส่ 0 แทน)</span>
          <span class="eq-line">สุ่มค่า <var>c</var> จาก <span class="nw">±<span class="m-frac"><span class="m-num">ตัวประกอบของ <var>a</var><sub>0</sub></span><span class="m-den">ตัวประกอบของ <var>a</var><sub><var>n</var></sub></span></span></span></span>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;