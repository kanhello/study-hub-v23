window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch9 = `
<style>
  /* สไตล์เฉพาะสำหรับบทที่ 9: ลูกศรเวกเตอร์ เศษส่วนแนวตั้ง รูทครอบครบ เมทริกซ์คอลัมน์–det และจัดตัดคำภาษาไทย */
  #ch9-view {
    word-break: normal;
    overflow-wrap: break-word;
    line-break: strict;
  }
  #ch9-view .nw {
    white-space: nowrap;
  }
  #ch9-view .formula-box .eq-line {
    display: block;
    line-height: 2.3;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-bottom: 6px;
  }
  #ch9-view .formula-box .eq-line:last-child {
    margin-bottom: 0;
  }
  #ch9-view .decomp-eq .eq-line {
    line-height: 2.1;
  }
  #ch9-view td,
  #ch9-view th {
    line-height: 1.95;
    vertical-align: middle;
  }
  #ch9-view .callout {
    line-height: 2.08;
  }
  #ch9-view .callout .callout-item {
    display: block;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-top: 6px;
  }

  /* สัญลักษณ์ลูกศรเวกเตอร์ด้านบนตัวอักษร */
  #ch9-view .m-vec {
    display: inline-block;
    position: relative;
    font-style: italic;
    font-weight: 600;
    padding-top: 0.2em;
    margin: 0 0.06em;
    line-height: 1.08;
    text-indent: 0;
    vertical-align: baseline;
  }
  #ch9-view .m-vec.upright {
    font-style: normal;
  }
  #ch9-view .m-vec::after {
    content: "";
    position: absolute;
    left: 0.02em;
    right: 0.05em;
    top: 0.13em;
    height: 1.25px;
    background: currentColor;
    transform: translateY(-50%);
    pointer-events: none;
  }
  #ch9-view .m-vec::before {
    content: "";
    position: absolute;
    right: 0.04em;
    top: 0.02em;
    width: 0.22em;
    height: 0.22em;
    box-sizing: border-box;
    border-top: 1.25px solid currentColor;
    border-right: 1.25px solid currentColor;
    transform: rotate(45deg);
    pointer-events: none;
  }

  /* เศษส่วนแนวตั้ง */
  #ch9-view .m-frac {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    vertical-align: middle;
    margin: 0 0.16em;
    line-height: 1.18;
    font-size: 0.92em;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch9-view .m-frac > .m-num {
    display: block;
    padding: 0.06em 0.28em 0.14em;
    border-bottom: 1.35px solid currentColor;
    text-align: center;
    text-indent: 0;
  }
  #ch9-view .m-frac > .m-den {
    display: block;
    padding: 0.14em 0.28em 0;
    text-align: center;
    text-indent: 0;
  }

  /* เครื่องหมายรากที่สองแบบครอบครบส่วน */
  #ch9-view .m-sqrt {
    display: inline-block;
    position: relative;
    padding-left: 0.66em;
    vertical-align: baseline;
    white-space: nowrap;
    text-indent: 0;
    margin: 0 0.06em;
  }
  #ch9-view .m-sqrt-hook {
    position: absolute;
    left: 0;
    top: 0;
    width: 0.68em;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  #ch9-view .m-sqrt-body {
    display: block;
    border-top: 1.4px solid currentColor;
    padding: 0.08em 0.22em 0.02em 0.1em;
    line-height: 1.24;
    text-indent: 0;
  }

  /* สัญลักษณ์เมทริกซ์คอลัมน์ / เมทริกซ์ 3x3 */
  #ch9-view .m-mat {
    display: inline-grid;
    align-items: center;
    justify-items: center;
    vertical-align: middle;
    position: relative;
    padding: 0.16em 0.42em;
    margin: 0.14em 0.16em;
    gap: 0.08em 0.52em;
    line-height: 1.25;
    font-size: 0.86em;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch9-view .m-mat > span {
    text-indent: 0;
    display: block;
    text-align: center;
  }
  #ch9-view .m-mat.cols-1 {
    grid-template-columns: auto;
    padding: 0.14em 0.36em;
  }
  #ch9-view .m-mat.cols-3 {
    grid-template-columns: repeat(3, auto);
  }
  #ch9-view .m-mat::before,
  #ch9-view .m-mat::after {
    content: "";
    position: absolute;
    top: 0.04em;
    bottom: 0.04em;
    width: 0.26em;
    border-top: 1.4px solid currentColor;
    border-bottom: 1.4px solid currentColor;
    pointer-events: none;
  }
  #ch9-view .m-mat::before {
    left: 0;
    border-left: 1.4px solid currentColor;
  }
  #ch9-view .m-mat::after {
    right: 0;
    border-right: 1.4px solid currentColor;
  }
  /* ดีเทอร์มิแนนต์แบบขีดตั้งตรง */
  #ch9-view .m-mat.det-bars::before,
  #ch9-view .m-mat.det-bars::after {
    width: 0;
    border-top: none;
    border-bottom: none;
  }
</style>

<div class="chapter-view active" id="ch9-view">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.5 เพิ่มเติม สสวท. (หลักสูตร 2560) • บทที่ 9</span>
    <h2>เวกเตอร์ในสามมิติ — สรุปทบทวนสอบ</h2>
    <p>ตรงตามกรอบเนื้อหาหลักสูตร สสวท. ปรับปรุง 2560: ระบบพิกัดฉาก 3 มิติ การดำเนินการและเวกเตอร์หนึ่งหน่วย โคไซน์แสดงทิศทาง ผลคูณเชิงสเกลาร์ (Dot Product) ผลคูณเชิงเวกเตอร์ (Cross Product) และการประยุกต์หาพื้นที่–ปริมาตร</p>
  </section>

  <!-- SECTION 9.1 -->
  <section class="card" id="sec-ch9-formulas">
    <div class="section-title">
      <div class="section-num">9.1</div>
      <h3>รวมสูตร พิกัด 3 มิติ การดำเนินการ โคไซน์แสดงทิศทาง Dot Product และ Cross Product</h3>
    </div>

    <div class="grid-2">
      <!-- Box 1 -->
      <div class="mini-card">
        <h5>1. ระบบพิกัดฉาก 3 มิติ การบวก–ลบ และความขนานกัน</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;ระยะห่างระหว่างจุด <span class="nw"><var>P</var><sub>1</sub>(<var>x</var><sub>1</sub>, <var>y</var><sub>1</sub>, <var>z</var><sub>1</sub>)</span> กับ <span class="nw"><var>P</var><sub>2</sub>(<var>x</var><sub>2</sub>, <var>y</var><sub>2</sub>, <var>z</var><sub>2</sub>)</span>: <span class="nw"><var>d</var> = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body">(<var>x</var><sub>2</sub> − <var>x</var><sub>1</sub>)<sup>2</sup> + (<var>y</var><sub>2</sub> − <var>y</var><sub>1</sub>)<sup>2</sup> + (<var>z</var><sub>2</sub> − <var>z</var><sub>1</sub>)<sup>2</sup></span></span></span></span>
          <span class="eq-line">•&nbsp;เวกเตอร์จากจุด <var>A</var> ไปจุด <var>B</var> (ปลายลบต้น): <span class="nw"><span class="m-vec">AB</span> = <span class="m-mat cols-1"><span><var>x</var><sub>2</sub> − <var>x</var><sub>1</sub></span><span><var>y</var><sub>2</sub> − <var>y</var><sub>1</sub></span><span><var>z</var><sub>2</sub> − <var>z</var><sub>1</sub></span></span></span></span>
          <span class="eq-line">•&nbsp;การเท่ากัน นิเสธ และเวกเตอร์ศูนย์: <span class="nw"><span class="m-vec">u</span> = <span class="m-vec">v</span></span> เมื่อขนาดและทิศเดียวกัน | <span class="nw">−<span class="m-vec">u</span></span> ขนาดเท่าแต่ทิศตรงข้าม | เวกเตอร์ศูนย์ <span class="nw"><span class="m-vec upright">0</span></span> มีขนาด 0</span>
          <span class="eq-line">•&nbsp;เงื่อนไขการขนานกัน: <strong><span class="nw"><span class="m-vec">u</span> ∥ <span class="m-vec">v</span> ⇔ <span class="m-vec">u</span> = <var>k</var><span class="m-vec">v</span></span></strong> (<span class="nw"><var>k</var> ≠ 0</span> โดย <span class="nw"><var>k</var> &gt; 0</span> ทิศเดียวกัน และ <span class="nw"><var>k</var> &lt; 0</span> ทิศตรงข้าม)</span>
          <span class="eq-line">•&nbsp;ทฤษฎีบทการเท่ากันเชิงเส้น: ถ้า <span class="nw"><span class="m-vec">u</span>, <span class="m-vec">v</span> ≠ <span class="m-vec upright">0</span></span> และไม่ขนานกัน แล้ว <span class="nw"><var>a</var><span class="m-vec">u</span> + <var>b</var><span class="m-vec">v</span> = <span class="m-vec upright">0</span> ⇒ <var>a</var> = 0</span> และ <span class="nw"><var>b</var> = 0</span></span>
        </div>
      </div>

      <!-- Box 2 -->
      <div class="mini-card">
        <h5>2. ขนาด เวกเตอร์หนึ่งหน่วย และโคไซน์แสดงทิศทาง (Direction Cosines)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;รูปมาตรฐาน: <span class="nw"><span class="m-vec">u</span> = <span class="m-mat cols-1"><span><var>a</var></span><span><var>b</var></span><span><var>c</var></span></span> = <var>a</var><span class="m-vec">i</span> + <var>b</var><span class="m-vec">j</span> + <var>c</var><span class="m-vec">k</span></span></span>
          <span class="eq-line">•&nbsp;ขนาดของเวกเตอร์: <span class="nw">|<span class="m-vec">u</span>| = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>a</var><sup>2</sup> + <var>b</var><sup>2</sup> + <var>c</var><sup>2</sup></span></span></span> และ <span class="nw">|<var>k</var><span class="m-vec">u</span>| = |<var>k</var>||<span class="m-vec">u</span>|</span></span>
          <span class="eq-line">•&nbsp;เวกเตอร์หนึ่งหน่วยทิศเดียวกับ <span class="m-vec">u</span>: <span class="nw"><span class="m-frac"><span class="m-num"><span class="m-vec">u</span></span><span class="m-den">|<span class="m-vec">u</span>|</span></span></span> | เวกเตอร์ยาว <var>k</var> หน่วยที่ <strong>ขนานกับ</strong> <span class="m-vec">u</span>: <span class="nw">±<var>k</var><span class="m-frac"><span class="m-num"><span class="m-vec">u</span></span><span class="m-den">|<span class="m-vec">u</span>|</span></span></span> (มี 2 ทิศ)</span>
          <span class="eq-line">•&nbsp;โคไซน์แสดงทิศทาง (<span class="nw"><span class="m-vec">u</span> ≠ <span class="m-vec upright">0</span></span>): <span class="nw">cos <var>α</var> = <span class="m-frac"><span class="m-num"><var>a</var></span><span class="m-den">|<span class="m-vec">u</span>|</span></span></span>, <span class="nw">cos <var>β</var> = <span class="m-frac"><span class="m-num"><var>b</var></span><span class="m-den">|<span class="m-vec">u</span>|</span></span></span>, <span class="nw">cos <var>γ</var> = <span class="m-frac"><span class="m-num"><var>c</var></span><span class="m-den">|<span class="m-vec">u</span>|</span></span></span> (มุมเทียบแกน <span class="nw">+<var>X</var>, +<var>Y</var>, +<var>Z</var></span>)</span>
          <span class="eq-line">•&nbsp;เอกลักษณ์สำคัญ: <strong><span class="nw">cos<sup>2</sup><var>α</var> + cos<sup>2</sup><var>β</var> + cos<sup>2</sup><var>γ</var> = 1</span></strong> (เวกเตอร์ 2 ตัวมีทิศเดียวกัน ⇔ โคไซน์แสดงทิศทางเท่ากันทุกแกน)</span>
        </div>
      </div>

      <!-- Box 3 -->
      <div class="mini-card">
        <h5>3. ผลคูณเชิงสเกลาร์ (Dot Product) และมุมระหว่างเวกเตอร์</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;นิยามแบบพิกัด: <span class="nw"><span class="m-vec">u</span> · <span class="m-vec">v</span> = <var>a</var><sub>1</sub><var>a</var><sub>2</sub> + <var>b</var><sub>1</sub><var>b</var><sub>2</sub> + <var>c</var><sub>1</sub><var>c</var><sub>2</sub></span> (ผลลัพธ์เป็น <strong>จำนวนจริง / สเกลาร์</strong>)</span>
          <span class="eq-line">•&nbsp;นิยามแบบมุม: <strong><span class="nw"><span class="m-vec">u</span> · <span class="m-vec">v</span> = |<span class="m-vec">u</span>||<span class="m-vec">v</span>| cos <var>θ</var></span></strong> (เมื่อ <span class="nw">0° ≤ <var>θ</var> ≤ 180°</span> วัดมุมแบบ <strong>หางชนหาง</strong>)</span>
          <span class="eq-line">•&nbsp;เงื่อนไขตั้งฉาก: <strong><span class="nw"><span class="m-vec">u</span> ⊥ <span class="m-vec">v</span> ⇔ <span class="m-vec">u</span> · <span class="m-vec">v</span> = 0</span></strong> (สำหรับเวกเตอร์ที่ไม่ใช่ <span class="m-vec upright">0</span>)</span>
          <span class="eq-line">•&nbsp;สมบัติสำคัญ: สลับที่ได้ <span class="nw"><span class="m-vec">u</span> · <span class="m-vec">v</span> = <span class="m-vec">v</span> · <span class="m-vec">u</span></span>, แจกแจงได้, และ <span class="nw"><span class="m-vec">u</span> · <span class="m-vec">u</span> = |<span class="m-vec">u</span>|<sup>2</sup></span></span>
          <span class="eq-line">•&nbsp;สูตรกำลังสองของขนาด: <span class="nw">|<span class="m-vec">u</span> ± <span class="m-vec">v</span>|<sup>2</sup> = |<span class="m-vec">u</span>|<sup>2</sup> ± 2(<span class="m-vec">u</span> · <span class="m-vec">v</span>) + |<span class="m-vec">v</span>|<sup>2</sup></span> และ <span class="nw">(<span class="m-vec">u</span> + <span class="m-vec">v</span>) · (<span class="m-vec">u</span> − <span class="m-vec">v</span>) = |<span class="m-vec">u</span>|<sup>2</sup> − |<span class="m-vec">v</span>|<sup>2</sup></span></span>
        </div>
      </div>

      <!-- Box 4 -->
      <div class="mini-card">
        <h5>4. ผลคูณเชิงเวกเตอร์ (Cross Product) พื้นที่ และปริมาตร</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;นิยาม (เฉพาะ 3 มิติ): <span class="nw"><span class="m-vec">u</span> × <span class="m-vec">v</span> = <span class="m-mat cols-3 det-bars"><span><span class="m-vec">i</span></span><span><span class="m-vec">j</span></span><span><span class="m-vec">k</span></span><span><var>a</var><sub>1</sub></span><span><var>b</var><sub>1</sub></span><span><var>c</var><sub>1</sub></span><span><var>a</var><sub>2</sub></span><span><var>b</var><sub>2</sub></span><span><var>c</var><sub>2</sub></span></span></span> (ได้ <strong>เวกเตอร์</strong> ที่ตั้งฉากกับทั้ง <span class="m-vec">u</span> และ <span class="m-vec">v</span>)</span>
          <span class="eq-line">•&nbsp;ขนาดของผลคูณเชิงเวกเตอร์: <strong><span class="nw">|<span class="m-vec">u</span> × <span class="m-vec">v</span>| = |<span class="m-vec">u</span>||<span class="m-vec">v</span>| sin <var>θ</var></span></strong></span>
          <span class="eq-line">•&nbsp;สมบัติสำคัญ: <strong><span class="nw"><span class="m-vec">u</span> × <span class="m-vec">v</span> = −(<span class="m-vec">v</span> × <span class="m-vec">u</span>)</span></strong> (สลับที่ติดลบ), <span class="nw"><span class="m-vec">u</span> × <span class="m-vec">u</span> = <span class="m-vec upright">0</span></span>, และ <span class="nw"><span class="m-vec">u</span> ∥ <span class="m-vec">v</span> ⇔ <span class="m-vec">u</span> × <span class="m-vec">v</span> = <span class="m-vec upright">0</span></span></span>
          <span class="eq-line">•&nbsp;พื้นที่รูปเรขาคณิต (ด้านประกอบ <span class="nw"><span class="m-vec">u</span>, <span class="m-vec">v</span></span>): สี่เหลี่ยมด้านขนาน <span class="nw">= |<span class="m-vec">u</span> × <span class="m-vec">v</span>|</span> | สามเหลี่ยม <span class="nw">= <span class="m-frac"><span class="m-num">1</span><span class="m-den">2</span></span>|<span class="m-vec">u</span> × <span class="m-vec">v</span>|</span></span>
          <span class="eq-line">•&nbsp;ปริมาตรทรงสี่เหลี่ยมด้านขนาน (ด้านประกอบ <span class="nw"><span class="m-vec">u</span>, <span class="m-vec">v</span>, <span class="m-vec">w</span></span>): <strong><span class="nw">ปริมาตร = |<span class="m-vec">u</span> · (<span class="m-vec">v</span> × <span class="m-vec">w</span>)|</span></strong></span>
        </div>
      </div>
    </div>

    <div class="callout warn">
      <strong>3 จุดหลอกที่ออกสอบบ่อยที่สุดในบทเวกเตอร์ในสามมิติ (สสวท. 2560):</strong>
      <span class="callout-item">•&nbsp;<strong>วัดมุมระหว่างเวกเตอร์ผิดแบบ (หัวชนหาง):</strong> มุม <var>θ</var> ในสูตร <span class="mono nw"><span class="m-vec">u</span> · <span class="m-vec">v</span> = |<span class="m-vec">u</span>||<span class="m-vec">v</span>| cos <var>θ</var></span> ต้องวัดแบบ <strong>หางชนหาง</strong> เท่านั้น หากเวกเตอร์ต่อกันแบบหัวชนหาง (เช่น <span class="mono nw"><span class="m-vec">AB</span></span> กับ <span class="mono nw"><span class="m-vec">BC</span></span> ในรูปสามเหลี่ยม) ต้องใช้มุม <span class="mono nw">180° − <var>θ</var></span></span>
      <span class="callout-item">•&nbsp;<strong>สลับที่ Cross Product ลืมติดลบ และสับสนตั้งฉากกับขนาน:</strong> <span class="mono nw"><span class="m-vec">u</span> × <span class="m-vec">v</span> = −(<span class="m-vec">v</span> × <span class="m-vec">u</span>)</span> ห้ามสลับที่ตรงๆ และจำแยกให้ขาดว่า <span class="mono nw"><span class="m-vec">u</span> · <span class="m-vec">v</span> = 0</span> คือ <strong>ตั้งฉาก</strong> ส่วน <span class="mono nw"><span class="m-vec">u</span> × <span class="m-vec">v</span> = <span class="m-vec upright">0</span></span> คือ <strong>ขนาน</strong></span>
      <span class="callout-item">•&nbsp;<strong>หาเวกเตอร์ที่ขนานหรือตั้งฉากยาว <var>k</var> หน่วยแล้วลืมเครื่องหมาย ±:</strong> โจทย์ที่ถามหาเวกเตอร์ซึ่ง “ขนานกับ <span class="m-vec">u</span>” หรือ “ตั้งฉากกับทั้ง <span class="m-vec">u</span> และ <span class="m-vec">v</span>” โดยไม่เจาะจงทิศทาง จะมีคำตอบ <strong>2 เวกเตอร์</strong> (ทิศตรงข้ามกันคือ <span class="mono nw">+<var>k</var></span> และ <span class="mono nw">−<var>k</var></span>)</span>
    </div>
  </section>

  <!-- SECTION 9.2 -->
  <section class="card" id="sec-ch9-table">
    <div class="section-title">
      <div class="section-num">9.2</div>
      <h3>ตารางเปรียบเทียบ Dot Product กับ Cross Product และตารางการประยุกต์เรขาคณิต</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ประเด็นเปรียบเทียบ</th>
            <th>ผลคูณเชิงสเกลาร์ (<span class="nw"><span class="m-vec">u</span> · <span class="m-vec">v</span></span>)</th>
            <th>ผลคูณเชิงเวกเตอร์ (<span class="nw"><span class="m-vec">u</span> × <span class="m-vec">v</span></span>)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ชนิดของผลลัพธ์</strong></td>
            <td><span class="pill blue">จำนวนจริง (สเกลาร์)</span></td>
            <td><span class="pill green">เวกเตอร์</span> (ตั้งฉากกับทั้ง <span class="m-vec">u</span> และ <span class="m-vec">v</span>)</td>
          </tr>
          <tr>
            <td><strong>สูตรคำนวณจากพิกัด</strong></td>
            <td class="mono"><span class="nw"><var>a</var><sub>1</sub><var>a</var><sub>2</sub> + <var>b</var><sub>1</sub><var>b</var><sub>2</sub> + <var>c</var><sub>1</sub><var>c</var><sub>2</sub></span></td>
            <td class="mono">หา det 3×3 แถวแรกเป็น <span class="nw"><span class="m-vec">i</span>, <span class="m-vec">j</span>, <span class="m-vec">k</span></span></td>
          </tr>
          <tr>
            <td><strong>สูตรขนาดและมุม (<var>θ</var>)</strong></td>
            <td class="mono"><span class="nw"><span class="m-vec">u</span> · <span class="m-vec">v</span> = |<span class="m-vec">u</span>||<span class="m-vec">v</span>| cos <var>θ</var></span></td>
            <td class="mono"><span class="nw">|<span class="m-vec">u</span> × <span class="m-vec">v</span>| = |<span class="m-vec">u</span>||<span class="m-vec">v</span>| sin <var>θ</var></span></td>
          </tr>
          <tr>
            <td><strong>สมบัติการสลับที่</strong></td>
            <td>สลับที่ได้ (<span class="mono nw"><span class="m-vec">u</span> · <span class="m-vec">v</span> = <span class="m-vec">v</span> · <span class="m-vec">u</span></span>)</td>
            <td><span class="pill red">สลับที่ติดลบ</span> (<span class="mono nw"><span class="m-vec">u</span> × <span class="m-vec">v</span> = −(<span class="m-vec">v</span> × <span class="m-vec">u</span>)</span>)</td>
          </tr>
          <tr>
            <td><strong>ความหมายเมื่อได้ศูนย์ (<span class="nw"><span class="m-vec">u</span>, <span class="m-vec">v</span> ≠ <span class="m-vec upright">0</span></span>)</strong></td>
            <td><span class="mono nw"><span class="m-vec">u</span> · <span class="m-vec">v</span> = 0</span> ⇒ <strong>ตั้งฉากกัน (<span class="nw"><var>θ</var> = 90°</span>)</strong></td>
            <td><span class="mono nw"><span class="m-vec">u</span> × <span class="m-vec">v</span> = <span class="m-vec upright">0</span></span> ⇒ <strong>ขนานกัน (<span class="nw"><var>θ</var> = 0°, 180°</span>)</strong></td>
          </tr>
          <tr>
            <td><strong>ขอบเขตมิติที่ใช้งานได้</strong></td>
            <td>ใช้ได้ทั้ง 2 มิติ และ 3 มิติ</td>
            <td>ใช้ได้เฉพาะ <strong>3 มิติเท่านั้น</strong></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead>
          <tr>
            <th>เป้าหมายโจทย์เรขาคณิต</th>
            <th>สูตร / เงื่อนไขที่ใช้</th>
            <th>ข้อควรระวังตอนตั้งเวกเตอร์</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>เช็กตั้งฉาก / หามุม <var>θ</var></strong></td>
            <td class="mono"><span class="nw">cos <var>θ</var> = <span class="m-frac"><span class="m-num"><span class="m-vec">u</span> · <span class="m-vec">v</span></span><span class="m-den">|<span class="m-vec">u</span>||<span class="m-vec">v</span>|</span></span></span> (ตั้งฉากเมื่อ <span class="nw"><span class="m-vec">u</span> · <span class="m-vec">v</span> = 0</span>)</td>
            <td>ถ้า <span class="mono nw"><span class="m-vec">u</span> · <span class="m-vec">v</span> &gt; 0</span> มุมแหลม • ถ้า <span class="mono nw">&lt; 0</span> มุมป้าน</td>
          </tr>
          <tr>
            <td><strong>เช็กขนาน / จุด 3 จุดอยู่แนวเดียวกัน</strong></td>
            <td class="mono"><span class="nw"><span class="m-vec">AB</span> = <var>k</var><span class="m-vec">AC</span></span> หรือ <span class="nw"><span class="m-vec">AB</span> × <span class="m-vec">AC</span> = <span class="m-vec upright">0</span></span></td>
            <td>เช็กอัตราส่วนพิกัด <span class="mono nw"><span class="m-frac"><span class="m-num"><var>a</var><sub>1</sub></span><span class="m-den"><var>a</var><sub>2</sub></span></span> = <span class="m-frac"><span class="m-num"><var>b</var><sub>1</sub></span><span class="m-den"><var>b</var><sub>2</sub></span></span> = <span class="m-frac"><span class="m-num"><var>c</var><sub>1</sub></span><span class="m-den"><var>c</var><sub>2</sub></span></span></span> จะเร็วสุด</td>
          </tr>
          <tr>
            <td><strong>พื้นที่สี่เหลี่ยมด้านขนาน / สามเหลี่ยม</strong></td>
            <td class="mono">สี่เหลี่ยม <span class="nw">= |<span class="m-vec">u</span> × <span class="m-vec">v</span>|</span> • สามเหลี่ยม <span class="nw">= <span class="m-frac"><span class="m-num">1</span><span class="m-den">2</span></span>|<span class="m-vec">u</span> × <span class="m-vec">v</span>|</span></td>
            <td>ถ้าโจทย์ให้พิกัดจุด <var>A, B, C</var> ต้องตั้งด้านร่วมจุดยอด เช่น <span class="mono nw"><span class="m-vec">AB</span></span> กับ <span class="mono nw"><span class="m-vec">AC</span></span></td>
          </tr>
          <tr>
            <td><strong>ปริมาตรทรงสี่เหลี่ยมด้านขนาน</strong></td>
            <td class="mono"><span class="nw">|<span class="m-vec">u</span> · (<span class="m-vec">v</span> × <span class="m-vec">w</span>)| = <span class="nw">|det</span><span class="m-mat cols-3"><span><var>u</var><sub>1</sub></span><span><var>u</var><sub>2</sub></span><span><var>u</var><sub>3</sub></span><span><var>v</var><sub>1</sub></span><span><var>v</var><sub>2</sub></span><span><var>v</var><sub>3</sub></span><span><var>w</var><sub>1</sub></span><span><var>w</var><sub>2</sub></span><span><var>w</var><sub>3</sub></span></span>|</span></span></td>
            <td>นำพิกัด 3 เวกเตอร์ร่วมมุมเรียงเป็น det 3×3 แล้วใส่ค่าสัมบูรณ์จบในขั้นเดียว</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 9.3 -->
  <section class="card" id="sec-ch9-cases">
    <div class="section-title">
      <div class="section-num">9.3</div>
      <h3>แผนภาพเทคนิคทำโจทย์ 4 กรณีออกสอบบ่อย</h3>
    </div>
    <p>รวมภาพระบบพิกัด 3 มิติกับโคไซน์แสดงทิศทาง การบวก–ลบและกับดักมุมหางชนหาง วงล้อคูณเวกเตอร์หนึ่งหน่วยและทิศตั้งฉากของ Cross Product และรูปพื้นที่–ปริมาตร</p>

    <div class="decomp-grid">
      <!-- Case 1: 3D Coordinate System & Direction Cosines -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">เทคนิคที่ 1</span> ระบบพิกัดฉาก 3 มิติ และโคไซน์แสดงทิศทาง (<var>α</var>, <var>β</var>, <var>γ</var>)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพระบบพิกัดฉากสามมิติและมุมโคไซน์แสดงทิศทางแอลฟา เบตา แกมมา">
              <defs>
                <marker id="ch9-arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                </marker>
                <marker id="ch9-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
                </marker>
              </defs>
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- 3D Coordinate Axes: Origin (82, 112) -->
              <line x1="82" y1="112" x2="82" y2="24" stroke="#64748b" stroke-width="1.5" marker-end="url(#ch9-arr-d)"/>
              <line x1="82" y1="112" x2="180" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#ch9-arr-d)"/>
              <line x1="82" y1="112" x2="34" y2="164" stroke="#64748b" stroke-width="1.5" marker-end="url(#ch9-arr-d)"/>

              <text x="82" y="18" text-anchor="middle" font-size="10.2" font-weight="700" fill="#334155">+Z</text>
              <text x="184" y="116" font-size="10.2" font-weight="700" fill="#334155">+Y</text>
              <text x="24" y="175" text-anchor="middle" font-size="10.2" font-weight="700" fill="#334155">+X</text>

              <!-- 3D Dashed Box for P(a,b,c) = (118, 78): dx=(-24,26), dy=(60,0), dz=(0,-60) -->
              <!-- a=(58,138), b=(142,112), c=(82,52), ab=(118,138), ac=(58,78), bc=(142,52), P=(118,78) -->
              <g stroke="#94a3b8" stroke-width="1.15" stroke-dasharray="3,2.5" fill="none">
                <polyline points="58,138 118,138 142,112"/>
                <polyline points="82,52 142,52 142,112"/>
                <polyline points="82,52 58,78 58,138"/>
                <line x1="58" y1="78" x2="118" y2="78"/>
                <line x1="142" y1="52" x2="118" y2="78"/>
                <line x1="118" y1="138" x2="118" y2="78"/>
              </g>

              <!-- Axis coordinates a, b, c -->
              <text x="48" y="141" text-anchor="end" font-size="9.5" font-weight="700" fill="#475569">a</text>
              <text x="142" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">b</text>
              <text x="75" y="55" text-anchor="end" font-size="9.5" font-weight="700" fill="#475569">c</text>

              <!-- Angle arcs alpha, beta, gamma -->
              <!-- gamma (Z to u) -->
              <path d="M 82 88 Q 92 88 99 96" fill="none" stroke="#dc2626" stroke-width="1.4"/>
              <text x="93" y="83" text-anchor="middle" font-size="9.8" font-weight="700" fill="#dc2626">γ</text>

              <!-- beta (u to Y) -->
              <path d="M 103 92 Q 112 100 112 112" fill="none" stroke="#0f766e" stroke-width="1.4"/>
              <text x="118" y="104" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f766e">β</text>

              <!-- alpha (u to X, curving across front) -->
              <path d="M 96 99 Q 94 122 69 126" fill="none" stroke="#b45309" stroke-width="1.4"/>
              <text x="86" y="129" text-anchor="middle" font-size="9.8" font-weight="700" fill="#b45309">α</text>

              <!-- Vector u from O(82,112) to P(118,78) -->
              <line x1="82" y1="112" x2="116" y2="80" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#ch9-arr-b)"/>
              <circle cx="118" cy="78" r="2.8" fill="#1d4ed8"/>
              <text x="144" y="75" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1e3a8a">P(a, b, c)</text>

              <!-- Right Summary Panel -->
              <rect x="200" y="16" width="124" height="158" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
              <text x="262" y="33" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e3a8a">โคไซน์แสดงทิศทาง</text>
              <line x1="210" y1="40" x2="314" y2="40" stroke="#bfdbfe" stroke-width="1.1"/>

              <!-- cos alpha = a / |u| -->
              <text x="237" y="61" text-anchor="middle" font-size="9.8" font-weight="700" fill="#b45309">cos α =</text>
              <text x="285" y="53" text-anchor="middle" font-size="9.6" font-weight="700" fill="#b45309">a</text>
              <line x1="271" y1="57" x2="299" y2="57" stroke="#b45309" stroke-width="1.1"/>
              <text x="285" y="68" text-anchor="middle" font-size="9.6" font-weight="700" fill="#b45309">|u⃗|</text>

              <!-- cos beta = b / |u| -->
              <text x="237" y="92" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f766e">cos β =</text>
              <text x="285" y="84" text-anchor="middle" font-size="9.6" font-weight="700" fill="#0f766e">b</text>
              <line x1="271" y1="88" x2="299" y2="88" stroke="#0f766e" stroke-width="1.1"/>
              <text x="285" y="99" text-anchor="middle" font-size="9.6" font-weight="700" fill="#0f766e">|u⃗|</text>

              <!-- cos gamma = c / |u| -->
              <text x="237" y="123" text-anchor="middle" font-size="9.8" font-weight="700" fill="#dc2626">cos γ =</text>
              <text x="285" y="115" text-anchor="middle" font-size="9.6" font-weight="700" fill="#dc2626">c</text>
              <line x1="271" y1="119" x2="299" y2="119" stroke="#dc2626" stroke-width="1.1"/>
              <text x="285" y="130" text-anchor="middle" font-size="9.6" font-weight="700" fill="#dc2626">|u⃗|</text>

              <line x1="210" y1="139" x2="314" y2="139" stroke="#bfdbfe" stroke-width="1.1"/>
              <text x="262" y="154" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e3a8a">cos²α+cos²β+cos²γ</text>
              <text x="262" y="167" text-anchor="middle" font-size="9.8" font-weight="700" fill="#1d4ed8">= 1</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ค่า <span class="nw">(cos <var>α</var>, cos <var>β</var>, cos <var>γ</var>)</span> คือพิกัดของ <strong>เวกเตอร์หนึ่งหน่วย</strong> ในทิศเดียวกับ <span class="m-vec">u</span> นั่นเอง</span>
          <span class="eq-line">ถ้าโจทย์ให้มุม 2 แกนแล้วถามมุมแกนที่ 3 ให้แทนลงใน <span class="nw">cos<sup>2</sup><var>α</var> + cos<sup>2</sup><var>β</var> + cos<sup>2</sup><var>γ</var> = 1</span> ได้ทันที</span>
        </div>
      </div>

      <!-- Case 2: Vector Addition/Subtraction & Tail-to-Tail Angle Trap -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill green">เทคนิคที่ 2</span> กฎบวก–ลบเวกเตอร์ และกับดักมุมหางชนหาง vs หัวชนหาง</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพกฎสี่เหลี่ยมด้านขนานของการบวกลบเวกเตอร์ และความต่างของมุมหางชนหางกับหัวชนหาง">
              <defs>
                <marker id="ch9-a-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
                </marker>
                <marker id="ch9-a-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
                </marker>
                <marker id="ch9-a-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
                </marker>
                <marker id="ch9-a-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
                </marker>
              </defs>
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Panel: Parallelogram u+v and u-v -->
              <rect x="14" y="14" width="152" height="162" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="90" y="30" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">สี่เหลี่ยมด้านขนาน (บวก–ลบ)</text>

              <!-- Parallelogram O(28,136), A(112,136), B(60,68), C(144,68) -->
              <line x1="112" y1="136" x2="144" y2="68" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>
              <line x1="60" y1="68" x2="144" y2="68" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>

              <!-- u and v -->
              <line x1="28" y1="136" x2="109" y2="136" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#ch9-a-blue)"/>
              <line x1="28" y1="136" x2="58" y2="71" stroke="#0f766e" stroke-width="2.2" marker-end="url(#ch9-a-teal)"/>

              <!-- u + v (O to C) -->
              <line x1="28" y1="136" x2="141" y2="70" stroke="#dc2626" stroke-width="2.1" marker-end="url(#ch9-a-red)"/>

              <!-- u - v (B to A: head of v to head of u) -->
              <line x1="60" y1="68" x2="110" y2="133" stroke="#b45309" stroke-width="2" stroke-dasharray="4,2" marker-end="url(#ch9-a-amb)"/>

              <!-- Labels -->
              <text x="70" y="150" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1d4ed8">u⃗</text>
              <text x="34" y="99" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0f766e">v⃗</text>
              <text x="122" y="61" text-anchor="middle" font-size="9.6" font-weight="700" fill="#dc2626">u⃗ + v⃗</text>
              <text x="110" y="114" font-size="9.4" font-weight="700" fill="#b45309">u⃗ − v⃗</text>
              <text x="90" y="168" text-anchor="middle" font-size="8.9" font-weight="700" fill="#475569">ลบ: พุ่งจากหัวตัวลบ → หัวตัวตั้ง</text>

              <!-- Right Top: Tail-to-Tail (Correct) -->
              <rect x="174" y="14" width="152" height="76" rx="7" fill="#f0fdf4" stroke="#86efac" stroke-width="1.3"/>
              <text x="250" y="30" text-anchor="middle" font-size="9.8" font-weight="700" fill="#166534">✓ หางชนหาง (มุมจริง θ)</text>
              <line x1="204" y1="76" x2="294" y2="76" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#ch9-a-blue)"/>
              <line x1="204" y1="76" x2="256" y2="44" stroke="#0f766e" stroke-width="2.2" marker-end="url(#ch9-a-teal)"/>
              <path d="M 228 76 A 24 24 0 0 0 224 64" fill="none" stroke="#16a34a" stroke-width="1.6"/>
              <text x="237" y="71" font-size="10.2" font-weight="700" fill="#166534">θ</text>
              <text x="285" y="70" font-size="9.5" font-weight="700" fill="#1d4ed8">u⃗</text>
              <text x="242" y="47" font-size="9.5" font-weight="700" fill="#0f766e">v⃗</text>

              <!-- Right Bottom: Head-to-Tail (Trap) -->
              <rect x="174" y="98" width="152" height="78" rx="7" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.3"/>
              <text x="250" y="114" text-anchor="middle" font-size="9.8" font-weight="700" fill="#991b1b">✗ หัวชนหาง (ต้องต่อหาง!)</text>
              <!-- u goes into B(246,158), v goes out to (278,128) -->
              <line x1="192" y1="158" x2="243" y2="158" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#ch9-a-blue)"/>
              <!-- dashed extension of u -->
              <line x1="246" y1="158" x2="306" y2="158" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3,2"/>
              <line x1="246" y1="158" x2="282" y2="128" stroke="#0f766e" stroke-width="2.2" marker-end="url(#ch9-a-teal)"/>
              <!-- Interior angle (trap) -->
              <path d="M 228 158 A 18 18 0 0 1 259 147" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="2,2"/>
              <text x="232" y="143" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">α</text>
              <!-- True angle 180-alpha -->
              <path d="M 268 158 A 22 22 0 0 0 262 144" fill="none" stroke="#16a34a" stroke-width="1.6"/>
              <text x="294" y="151" text-anchor="middle" font-size="8.8" font-weight="700" fill="#166534">180°−α</text>
              <text x="214" y="170" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1d4ed8">u⃗</text>
              <text x="288" y="131" font-size="9.2" font-weight="700" fill="#0f766e">v⃗</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">กฎสามเหลี่ยมเวกเตอร์ปิด: <span class="nw"><span class="m-vec">AB</span> + <span class="m-vec">BC</span> = <span class="m-vec">AC</span></span> และถ้าวนกลับมาจุดเดิม <span class="nw"><span class="m-vec">AB</span> + <span class="m-vec">BC</span> + <span class="m-vec">CA</span> = <span class="m-vec upright">0</span></span></span>
          <span class="eq-line">จำง่ายก่อนแทน <span class="nw">cos <var>θ</var></span>: ถ้าเวกเตอร์ต่อกันแบบหัวชนหาง (มุมในรูปเป็น <var>α</var>) ให้ใช้ <span class="nw">cos(180° − <var>α</var>) = −cos <var>α</var></span></span>
        </div>
      </div>

      <!-- Case 3: i-j-k Cycle & Right-Hand Rule -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill red">เทคนิคที่ 3</span> วงล้อคูณ <span class="m-vec">i</span>, <span class="m-vec">j</span>, <span class="m-vec">k</span> และทิศตั้งฉากของ <span class="m-vec">u</span> × <span class="m-vec">v</span></h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพวงล้อคูณเวกเตอร์หนึ่งหน่วย i j k และทิศตั้งฉากของผลคูณเชิงเวกเตอร์">
              <defs>
                <marker id="ch9-c-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
                </marker>
                <marker id="ch9-c-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
                </marker>
                <marker id="ch9-c-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
                </marker>
                <marker id="ch9-c-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                </marker>
              </defs>
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Panel: i-j-k wheel -->
              <rect x="14" y="14" width="136" height="162" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="82" y="30" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">วงล้อคูณ (Cross)</text>

              <!-- Clockwise arcs between i(82,58), j(114,114), k(50,114) -->
              <path d="M 96 63 A 34 34 0 0 1 115 98" fill="none" stroke="#0f766e" stroke-width="2" marker-end="url(#ch9-c-green)"/>
              <path d="M 101 124 A 34 34 0 0 1 65 124" fill="none" stroke="#0f766e" stroke-width="2" marker-end="url(#ch9-c-green)"/>
              <path d="M 49 98 A 34 34 0 0 1 67 64" fill="none" stroke="#0f766e" stroke-width="2" marker-end="url(#ch9-c-green)"/>

              <!-- Nodes -->
              <circle cx="82" cy="58" r="12.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>
              <text x="82" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">i⃗</text>

              <circle cx="114" cy="114" r="12.5" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.5"/>
              <text x="114" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">j⃗</text>

              <circle cx="50" cy="114" r="12.5" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
              <text x="50" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">k⃗</text>

              <text x="82" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">+</text>

              <text x="82" y="148" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0f766e">ตามเข็ม (+): i⃗×j⃗ = k⃗</text>
              <text x="82" y="164" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">ทวนเข็ม (−): j⃗×i⃗ = −k⃗</text>

              <!-- Right Panel: Perpendicular direction of u x v -->
              <rect x="158" y="14" width="168" height="162" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="242" y="30" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">ทิศตั้งฉากระนาบ (กฎมือขวา)</text>

              <!-- Tilted Plane -->
              <polygon points="174,116 250,92 314,108 238,132" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>

              <!-- Origin on plane: (224, 114) -->
              <!-- v × u downwards (dashed) -->
              <line x1="224" y1="114" x2="224" y2="156" stroke="#64748b" stroke-width="1.9" stroke-dasharray="4,2" marker-end="url(#ch9-c-slate)"/>
              <text x="234" y="156" font-size="9.5" font-weight="700" fill="#475569">v⃗ × u⃗ = −(u⃗ × v⃗)</text>

              <!-- u and v on plane -->
              <line x1="224" y1="114" x2="282" y2="122" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#ch9-c-blue)"/>
              <line x1="224" y1="114" x2="274" y2="98" stroke="#0f766e" stroke-width="2.2" marker-end="url(#ch9-c-green)"/>
              <text x="292" y="126" font-size="10.2" font-weight="700" fill="#1d4ed8">u⃗</text>
              <text x="284" y="99" font-size="10.2" font-weight="700" fill="#0f766e">v⃗</text>

              <!-- u × v upwards -->
              <line x1="224" y1="114" x2="224" y2="48" stroke="#dc2626" stroke-width="2.5" marker-end="url(#ch9-c-red)"/>
              <text x="234" y="54" font-size="10.4" font-weight="700" fill="#dc2626">u⃗ × v⃗</text>
              <text x="234" y="67" font-size="8.8" font-weight="700" fill="#991b1b">(ตั้งฉากทั้ง u⃗ และ v⃗)</text>

              <!-- Right angle markers -->
              <polyline points="224,104 234,105.5 234,115.5" fill="none" stroke="#dc2626" stroke-width="1.2"/>
              <polyline points="224,104 233,101 233,111" fill="none" stroke="#0f766e" stroke-width="1.2"/>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ถ้าโจทย์สั่งหาเวกเตอร์ที่ <strong>ตั้งฉากกับทั้ง <span class="m-vec">u</span> และ <span class="m-vec">v</span></strong> ยาว <var>k</var> หน่วย ให้ใช้สูตร <span class="nw">±<var>k</var><span class="m-frac"><span class="m-num"><span class="m-vec">u</span> × <span class="m-vec">v</span></span><span class="m-den">|<span class="m-vec">u</span> × <span class="m-vec">v</span>|</span></span></span></span>
          <span class="eq-line">คูณตัวเองได้ศูนย์เสมอ: <span class="nw"><span class="m-vec">i</span> × <span class="m-vec">i</span> = <span class="m-vec">j</span> × <span class="m-vec">j</span> = <span class="m-vec">k</span> × <span class="m-vec">k</span> = <span class="m-vec upright">0</span></span> (ต่างจาก Dot ที่ได้ 1)</span>
        </div>
      </div>

      <!-- Case 4: Area & Volume Geometric Applications -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill amber">เทคนิคที่ 4</span> พื้นที่สี่เหลี่ยมด้านขนาน–สามเหลี่ยม และปริมาตรทรงสี่เหลี่ยมด้านขนาน</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพการหาพื้นที่รูปสี่เหลี่ยมด้านขนาน สามเหลี่ยม และปริมาตรทรงสี่เหลี่ยมด้านขนานด้วยเวกเตอร์">
              <defs>
                <marker id="ch9-v-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
                </marker>
                <marker id="ch9-v-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
                </marker>
                <marker id="ch9-v-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
                </marker>
              </defs>
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Panel: Parallelogram & Triangle Area -->
              <rect x="14" y="14" width="152" height="162" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="90" y="30" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">พื้นที่สี่เหลี่ยม &amp; สามเหลี่ยม</text>

              <!-- Parallelogram: O(26,118), A(114,118), B(58,56), C(146,56) -->
              <polygon points="26,118 114,118 146,56 58,56" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
              <!-- Shaded half triangle O-A-B -->
              <polygon points="26,118 114,118 58,56" fill="#dbeafe" fill-opacity="0.85"/>
              <line x1="58" y1="56" x2="114" y2="118" stroke="#3b82f6" stroke-width="1.2" stroke-dasharray="3,2"/>

              <!-- Height dashed line from B(58,56) to (58,118) -->
              <line x1="58" y1="56" x2="58" y2="118" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
              <polyline points="58,111 65,111 65,118" fill="none" stroke="#dc2626" stroke-width="1.1"/>
              <text x="61" y="92" font-size="8.6" font-weight="700" fill="#dc2626">h = |v⃗|sinθ</text>

              <!-- Vectors u and v -->
              <line x1="26" y1="118" x2="111" y2="118" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#ch9-v-blue)"/>
              <line x1="26" y1="118" x2="56" y2="59" stroke="#0f766e" stroke-width="2.2" marker-end="url(#ch9-v-teal)"/>
              <text x="72" y="131" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">u⃗</text>
              <text x="35" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">v⃗</text>

              <text x="90" y="149" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1e3a8a">□ ด้านขนาน = |u⃗ × v⃗|</text>
              <text x="90" y="166" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0f766e">△ สามเหลี่ยม = ½|u⃗ × v⃗|</text>

              <!-- Right Panel: Parallelepiped Volume -->
              <rect x="174" y="14" width="152" height="162" rx="7" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
              <text x="250" y="30" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">ปริมาตรทรงสี่เหลี่ยมด้านขนาน</text>

              <!-- 3D Parallelepiped:
                   Base: O(190,126), V(270,126), W(218,100), VW(298,100)
                   Shift u=(18,-52): U(208,74), UV(288,74), UW(236,48), UVW(316,48) -->
              <!-- Base fill -->
              <polygon points="190,126 270,126 298,100 218,100" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.1"/>
              <!-- Back hidden edges -->
              <line x1="218" y1="100" x2="236" y2="48" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/>
              <line x1="218" y1="100" x2="298" y2="100" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/>
              <!-- Visible box edges -->
              <polygon points="208,74 288,74 316,48 236,48" fill="#fde68a" fill-opacity="0.35" stroke="#b45309" stroke-width="1.3"/>
              <line x1="270" y1="126" x2="288" y2="74" stroke="#b45309" stroke-width="1.3"/>
              <line x1="298" y1="100" x2="316" y2="48" stroke="#b45309" stroke-width="1.3"/>
              <line x1="270" y1="126" x2="298" y2="100" stroke="#b45309" stroke-width="1.3"/>

              <!-- 3 Defining edge vectors u, v, w from O(190,126) -->
              <line x1="190" y1="126" x2="267" y2="126" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#ch9-v-blue)"/>
              <line x1="190" y1="126" x2="216" y2="102" stroke="#0f766e" stroke-width="2" stroke-dasharray="3,1.5" marker-end="url(#ch9-v-teal)"/>
              <line x1="190" y1="126" x2="207" y2="77" stroke="#b45309" stroke-width="2.3" marker-end="url(#ch9-v-amb)"/>

              <text x="230" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">v⃗</text>
              <text x="219" y="116" text-anchor="middle" font-size="9.6" font-weight="700" fill="#0f766e">w⃗</text>
              <text x="191" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">u⃗</text>

              <text x="250" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">ปริมาตร = |u⃗ · (v⃗ × w⃗)|</text>
              <text x="250" y="167" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">พื้นที่ฐาน |v⃗×w⃗| × ส่วนสูง</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ถ้าหา <span class="nw"><span class="m-vec">u</span> · (<span class="m-vec">v</span> × <span class="m-vec">w</span>) = 0</span> แสดงว่าปริมาตรเป็น 0 นั่นคือเวกเตอร์ทั้ง 3 ตัว <strong>อยู่บนระนาบเดียวกัน (Coplanar)</strong></span>
          <span class="eq-line">หาปริมาตรจากพิกัด 3 มิติ ใช้การนำพิกัดของ <span class="nw"><span class="m-vec">u</span>, <span class="m-vec">v</span>, <span class="m-vec">w</span></span> เรียงเป็นแถวใน det 3×3 แล้วใส่ค่าสัมบูรณ์ได้ทันที</span>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;