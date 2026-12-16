window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch10 = `
<style>
  /* สไตล์เฉพาะสำหรับบทที่ 10: สังยุค (ขีดบน) เศษส่วนแนวตั้ง รูทครอบครบ (รองรับเศษส่วนในรูท) และจัดตัดคำภาษาไทย */
  #ch10-view {
    word-break: normal;
    overflow-wrap: break-word;
    line-break: strict;
  }
  #ch10-view .nw {
    white-space: nowrap;
  }
  #ch10-view .formula-box .eq-line {
    display: block;
    line-height: 2.35;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-bottom: 6px;
  }
  #ch10-view .formula-box .eq-line:last-child {
    margin-bottom: 0;
  }
  #ch10-view .decomp-eq .eq-line {
    line-height: 2.15;
  }
  #ch10-view td,
  #ch10-view th {
    line-height: 1.95;
    vertical-align: middle;
  }
  #ch10-view .callout {
    line-height: 2.1;
  }
  #ch10-view .callout .callout-item {
    display: block;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-top: 6px;
  }

  /* สัญลักษณ์สังยุค (ขีดบนตัวอักษรหรือนิพจน์) */
  #ch10-view .m-bar {
    display: inline-block;
    border-top: 1.35px solid currentColor;
    padding-top: 0.08em;
    margin: 0 0.04em;
    line-height: 1.08;
    text-indent: 0;
    vertical-align: baseline;
  }
  #ch10-view .m-bar-frac {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    border-top: 1.35px solid currentColor;
    padding-top: 0.14em;
    margin: 0 0.08em;
    vertical-align: middle;
    text-indent: 0;
  }
  #ch10-view .m-bar-double {
    display: inline-block;
    border-top: 1.25px solid currentColor;
    padding-top: 0.1em;
    margin: 0 0.04em;
    line-height: 1.08;
    text-indent: 0;
    vertical-align: baseline;
  }
  #ch10-view .m-bar-double > .m-bar {
    margin: 0;
    padding-top: 0.06em;
  }

  /* เศษส่วนแนวตั้ง */
  #ch10-view .m-frac {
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
  #ch10-view .m-frac > .m-num {
    display: block;
    padding: 0.06em 0.28em 0.14em;
    border-bottom: 1.35px solid currentColor;
    text-align: center;
    text-indent: 0;
  }
  #ch10-view .m-frac > .m-den {
    display: block;
    padding: 0.14em 0.28em 0;
    text-align: center;
    text-indent: 0;
  }
  #ch10-view .m-frac.compact {
    font-size: 0.86em;
    margin: 0 0.1em;
  }

  /* เครื่องหมายรากที่สองแบบครอบครบส่วน */
  #ch10-view .m-sqrt {
    display: inline-flex;
    align-items: stretch;
    position: relative;
    padding-left: 0.66em;
    vertical-align: middle;
    white-space: nowrap;
    text-indent: 0;
    margin: 0.08em 0.06em;
  }
  #ch10-view .m-sqrt-hook {
    position: absolute;
    left: 0;
    top: 0;
    width: 0.68em;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  #ch10-view .m-sqrt-body {
    display: inline-block;
    border-top: 1.4px solid currentColor;
    padding: 0.1em 0.22em 0.04em 0.1em;
    line-height: 1.24;
    text-indent: 0;
  }
  #ch10-view .m-sqrt.tall {
    padding-left: 0.78em;
  }
  #ch10-view .m-sqrt.tall > .m-sqrt-hook {
    width: 0.8em;
  }
  #ch10-view .m-sqrt.tall > .m-sqrt-body {
    padding: 0.14em 0.22em 0.06em 0.12em;
  }
</style>

<div class="chapter-view active" id="ch10-view">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.5 เพิ่มเติม สสวท. (หลักสูตร 2560) • บทที่ 10</span>
    <h2>จำนวนเชิงซ้อน — สรุปทบทวนสอบ</h2>
    <p>ตรงตามกรอบเนื้อหาหลักสูตร สสวท. ปรับปรุง 2560: หน่วยจินตภาพและการดำเนินการ สังยุค ค่าสัมบูรณ์และกราฟในระนาบเชิงซ้อน รากที่สอง รูปเชิงขั้ว ทฤษฎีบทเดอมัวฟ์ การหารากที่ <var>n</var> และสมการพหุนามตัวแปรเดียว</p>
  </section>

  <!-- SECTION 10.1 -->
  <section class="card" id="sec-ch10-formulas">
    <div class="section-title">
      <div class="section-num">10.1</div>
      <h3>รวมสูตร พีชคณิต สังยุค ค่าสัมบูรณ์ รากที่สอง รูปเชิงขั้ว เดอมัวฟ์ รากที่ <var>n</var> และสมการพหุนาม</h3>
    </div>

    <div class="grid-2">
      <!-- Box 1 -->
      <div class="mini-card">
        <h5>1. นิยาม หน่วยจินตภาพ (<var>i</var><sup><var>n</var></sup>) การดำเนินการ และสังยุค (Conjugate)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;รูปมาตรฐาน: <span class="nw"><var>z</var> = <var>a</var> + <var>bi</var></span> โดย <span class="nw"><var>a</var> = Re(<var>z</var>)</span> (ส่วนจริง), <span class="nw"><var>b</var> = Im(<var>z</var>)</span> (ส่วนจินตภาพ) และ <strong><span class="nw"><var>i</var><sup>2</sup> = −1</span></strong></span>
          <span class="eq-line">•&nbsp;วัฏจักรของ <span class="nw"><var>i</var><sup><var>n</var></sup></span>: นำ <var>n</var> หารด้วย 4 ดูเศษ — เศษ <span class="nw">1 ⇒ <var>i</var></span>, เศษ <span class="nw">2 ⇒ −1</span>, เศษ <span class="nw">3 ⇒ −<var>i</var></span>, เศษ <span class="nw">0 ⇒ 1</span> | ผลบวก 4 พจน์เรียงกัน <span class="nw">= 0</span> (<span class="nw"><var>i</var><sup><var>k</var></sup> + <var>i</var><sup><var>k</var>+1</sup> + <var>i</var><sup><var>k</var>+2</sup> + <var>i</var><sup><var>k</var>+3</sup> = 0</span>)</span>
          <span class="eq-line">•&nbsp;การเท่ากันและตัวผกผันการคูณ: <span class="nw"><var>a</var> + <var>bi</var> = <var>c</var> + <var>di</var> ⇔ <var>a</var> = <var>c</var></span> และ <span class="nw"><var>b</var> = <var>d</var></span> | <span class="nw"><var>z</var><sup>−1</sup> = <span class="m-frac"><span class="m-num"><span class="m-bar"><var>z</var></span></span><span class="m-den">|<var>z</var>|<sup>2</sup></span></span> = <span class="m-frac"><span class="m-num"><var>a</var> − <var>bi</var></span><span class="m-den"><var>a</var><sup>2</sup> + <var>b</var><sup>2</sup></span></span></span> (<span class="nw"><var>z</var> ≠ 0</span>)</span>
          <span class="eq-line">•&nbsp;สังยุค (<span class="nw"><span class="m-bar"><var>z</var></span> = <var>a</var> − <var>bi</var></span>): <span class="nw"><span class="m-bar-double"><span class="m-bar"><var>z</var></span></span> = <var>z</var></span>, <span class="nw"><span class="m-bar"><var>z</var><sub>1</sub> ± <var>z</var><sub>2</sub></span> = <span class="m-bar"><var>z</var><sub>1</sub></span> ± <span class="m-bar"><var>z</var><sub>2</sub></span></span>, <span class="nw"><span class="m-bar"><var>z</var><sub>1</sub><var>z</var><sub>2</sub></span> = <span class="m-bar"><var>z</var><sub>1</sub></span><span class="m-bar"><var>z</var><sub>2</sub></span></span>, <span class="nw"><span class="m-bar-frac"><span class="m-frac compact"><span class="m-num"><var>z</var><sub>1</sub></span><span class="m-den"><var>z</var><sub>2</sub></span></span></span> = <span class="m-frac"><span class="m-num"><span class="m-bar"><var>z</var><sub>1</sub></span></span><span class="m-den"><span class="m-bar"><var>z</var><sub>2</sub></span></span></span></span>, <span class="nw"><span class="m-bar"><var>z</var><sup><var>n</var></sup></span> = (<span class="m-bar"><var>z</var></span>)<sup><var>n</var></sup></span></span>
          <span class="eq-line">•&nbsp;เอกลักษณ์สังยุค: <strong><span class="nw"><var>z</var><span class="m-bar"><var>z</var></span> = <var>a</var><sup>2</sup> + <var>b</var><sup>2</sup> = |<var>z</var>|<sup>2</sup></span></strong> | <span class="nw"><var>z</var> + <span class="m-bar"><var>z</var></span> = 2<var>a</var></span> | <span class="nw"><var>z</var> − <span class="m-bar"><var>z</var></span> = 2<var>bi</var></span></span>
        </div>
      </div>

      <!-- Box 2 -->
      <div class="mini-card">
        <h5>2. ค่าสัมบูรณ์ (Modulus) กราฟในระนาบเชิงซ้อน และรากที่สอง</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;ค่าสัมบูรณ์: <strong><span class="nw">|<var>z</var>| = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>a</var><sup>2</sup> + <var>b</var><sup>2</sup></span></span></span></strong> (ระยะห่างจากจุดกำเนิด <span class="nw">(0, 0)</span> ถึงจุด <span class="nw">(<var>a</var>, <var>b</var>)</span>)</span>
          <span class="eq-line">•&nbsp;สมบัติค่าสัมบูรณ์: <span class="nw">|<var>z</var>| = |<span class="m-bar"><var>z</var></span>| = |−<var>z</var>|</span> | <span class="nw">|<var>z</var><sub>1</sub><var>z</var><sub>2</sub>| = |<var>z</var><sub>1</sub>||<var>z</var><sub>2</sub>|</span> | <span class="nw">|<span class="m-frac compact"><span class="m-num"><var>z</var><sub>1</sub></span><span class="m-den"><var>z</var><sub>2</sub></span></span>| = <span class="m-frac"><span class="m-num">|<var>z</var><sub>1</sub>|</span><span class="m-den">|<var>z</var><sub>2</sub>|</span></span></span> | <span class="nw">|<var>z</var><sup><var>n</var></sup>| = |<var>z</var>|<sup><var>n</var></sup></span> | <span class="nw">|<var>z</var><sub>1</sub> + <var>z</var><sub>2</sub>| ≤ |<var>z</var><sub>1</sub>| + |<var>z</var><sub>2</sub>|</span></span>
          <span class="eq-line">•&nbsp;กราฟสำคัญ: <span class="nw">|<var>z</var> − <var>z</var><sub>0</sub>| = <var>r</var></span> คือ <strong>วงกลม</strong> ศูนย์กลาง <var>z</var><sub>0</sub> รัศมี <var>r</var> | <span class="nw">|<var>z</var> − <var>z</var><sub>1</sub>| = |<var>z</var> − <var>z</var><sub>2</sub>|</span> คือ <strong>เส้นแบ่งครึ่งตั้งฉาก</strong> ระหว่าง <var>z</var><sub>1</sub> กับ <var>z</var><sub>2</sub></span>
          <span class="eq-line">•&nbsp;รากที่สองของ <span class="nw"><var>z</var> = <var>a</var> + <var>bi</var></span> (เมื่อ <span class="nw"><var>r</var> = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>a</var><sup>2</sup> + <var>b</var><sup>2</sup></span></span></span>):</span>
          <span class="eq-line">&nbsp;&nbsp;–&nbsp;ถ้า <span class="nw"><var>b</var> ≥ 0</span>: <span class="nw">±(<span class="m-sqrt tall"><svg class="m-sqrt-hook" viewBox="0 0 12 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 15.5 L3.4 13.8 L6.0 24.4 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><span class="m-frac compact"><span class="m-num"><var>r</var> + <var>a</var></span><span class="m-den">2</span></span></span></span> + <span class="m-sqrt tall"><svg class="m-sqrt-hook" viewBox="0 0 12 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 15.5 L3.4 13.8 L6.0 24.4 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><span class="m-frac compact"><span class="m-num"><var>r</var> − <var>a</var></span><span class="m-den">2</span></span></span></span><var>i</var>)</span></span>
          <span class="eq-line">&nbsp;&nbsp;–&nbsp;ถ้า <span class="nw"><var>b</var> &lt; 0</span>: <span class="nw">±(<span class="m-sqrt tall"><svg class="m-sqrt-hook" viewBox="0 0 12 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 15.5 L3.4 13.8 L6.0 24.4 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><span class="m-frac compact"><span class="m-num"><var>r</var> + <var>a</var></span><span class="m-den">2</span></span></span></span> − <span class="m-sqrt tall"><svg class="m-sqrt-hook" viewBox="0 0 12 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 15.5 L3.4 13.8 L6.0 24.4 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><span class="m-frac compact"><span class="m-num"><var>r</var> − <var>a</var></span><span class="m-den">2</span></span></span></span><var>i</var>)</span></span>
        </div>
      </div>

      <!-- Box 3 -->
      <div class="mini-card">
        <h5>3. รูปเชิงขั้ว ทฤษฎีบทเดอมัวฟ์ และการหารากที่ <var>n</var></h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;รูปเชิงขั้ว: <span class="nw"><var>z</var> = <var>r</var>(cos <var>θ</var> + <var>i</var> sin <var>θ</var>)</span> โดย <span class="nw"><var>r</var> = |<var>z</var>|</span> และ <span class="nw">tan <var>θ</var> = <span class="m-frac"><span class="m-num"><var>b</var></span><span class="m-den"><var>a</var></span></span></span> (เลือกมุม <var>θ</var> ตามจตุภาคของ <span class="nw">(<var>a</var>, <var>b</var>)</span>)</span>
          <span class="eq-line">•&nbsp;คูณ–หารรูปเชิงขั้ว: <span class="nw"><var>z</var><sub>1</sub><var>z</var><sub>2</sub> = <var>r</var><sub>1</sub><var>r</var><sub>2</sub>[cos(<var>θ</var><sub>1</sub> + <var>θ</var><sub>2</sub>) + <var>i</var> sin(<var>θ</var><sub>1</sub> + <var>θ</var><sub>2</sub>)]</span> | <span class="nw"><span class="m-frac"><span class="m-num"><var>z</var><sub>1</sub></span><span class="m-den"><var>z</var><sub>2</sub></span></span> = <span class="m-frac"><span class="m-num"><var>r</var><sub>1</sub></span><span class="m-den"><var>r</var><sub>2</sub></span></span>[cos(<var>θ</var><sub>1</sub> − <var>θ</var><sub>2</sub>) + <var>i</var> sin(<var>θ</var><sub>1</sub> − <var>θ</var><sub>2</sub>)]</span></span>
          <span class="eq-line">•&nbsp;ทฤษฎีบทเดอมัวฟ์: <strong><span class="nw"><var>z</var><sup><var>n</var></sup> = <var>r</var><sup><var>n</var></sup>(cos <var>nθ</var> + <var>i</var> sin <var>nθ</var>)</span></strong> และ <span class="nw"><var>z</var><sup>−<var>n</var></sup> = <var>r</var><sup>−<var>n</var></sup>[cos(−<var>nθ</var>) + <var>i</var> sin(−<var>nθ</var>)]</span></span>
          <span class="eq-line">•&nbsp;รากที่ <var>n</var> ของ <var>z</var> (มีครบ <var>n</var> ราก): <span class="nw"><var>z</var><sub><var>k</var></sub> = <var>r</var><sup><span style="font-size:0.85em">1/<var>n</var></span></sup>[cos(<span class="m-frac compact"><span class="m-num"><var>θ</var> + 2<var>k</var><var>π</var></span><span class="m-den"><var>n</var></span></span>) + <var>i</var> sin(<span class="m-frac compact"><span class="m-num"><var>θ</var> + 2<var>k</var><var>π</var></span><span class="m-den"><var>n</var></span></span>)]</span> (<span class="nw"><var>k</var> = 0, 1, …, <var>n</var>−1</span>)</span>
          <span class="eq-line">•&nbsp;<strong>วิธีบวกมุมไว:</strong> แตกมุมเป็น <strong><span class="nw"><span class="m-frac compact"><span class="m-num"><var>θ</var></span><span class="m-den"><var>n</var></span></span> + <var>k</var>(<span class="m-frac compact"><span class="m-num">2<var>π</var></span><span class="m-den"><var>n</var></span></span>)</span></strong> — หารากแรกที่มุม <span class="nw"><var>θ</var><sub>0</sub> = <span class="m-frac compact"><span class="m-num"><var>θ</var></span><span class="m-den"><var>n</var></span></span></span> แล้ว <strong>บวกมุมเพิ่มทีละ <span class="nw"><span class="m-frac compact"><span class="m-num">2<var>π</var></span><span class="m-den"><var>n</var></span></span></span></strong> (หรือ <span class="nw"><span class="m-frac compact"><span class="m-num">360°</span><span class="m-den"><var>n</var></span></span></span>) จนครบ <var>n</var> ตัว (ผลบวกรากทั้งหมด <span class="nw">= 0</span> เมื่อ <span class="nw"><var>n</var> ≥ 2</span>)</span>
        </div>
      </div>

      <!-- Box 4 -->
      <div class="mini-card">
        <h5>4. สมการพหุนามตัวแปรเดียวในระบบจำนวนเชิงซ้อน</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;ทฤษฎีบทหลักมูลของพีชคณิต: พหุนามดีกรี <span class="nw"><var>n</var> ≥ 1</span> จะมีคำตอบในระบบจำนวนเชิงซ้อนครบ <var>n</var> คำตอบเสมอ (นับรากซ้ำ)</span>
          <span class="eq-line">•&nbsp;<strong>ทฤษฎีบทคำตอบสังยุค:</strong> ถ้าสมการ <span class="nw"><var>P</var>(<var>x</var>) = 0</span> มี <strong>สัมประสิทธิ์เป็นจำนวนจริงทั้งหมด</strong> และ <span class="nw"><var>a</var> + <var>bi</var></span> (<span class="nw"><var>b</var> ≠ 0</span>) เป็นคำตอบ แล้ว <strong><span class="nw"><var>a</var> − <var>bi</var></span></strong> ต้องเป็นคำตอบด้วยเสมอ</span>
          <span class="eq-line">•&nbsp;ผลบวกและผลคูณรากของ <span class="nw"><var>a</var><sub><var>n</var></sub><var>x</var><sup><var>n</var></sup> + <var>a</var><sub><var>n</var>−1</sub><var>x</var><sup><var>n</var>−1</sup> + … + <var>a</var><sub>0</sub> = 0</span>:</span>
          <span class="eq-line">&nbsp;&nbsp;–&nbsp;ผลบวกรากทั้งหมด <span class="nw">= −<span class="m-frac"><span class="m-num"><var>a</var><sub><var>n</var>−1</sub></span><span class="m-den"><var>a</var><sub><var>n</var></sub></span></span></span> | ผลคูณรากทั้งหมด <span class="nw">= (−1)<sup><var>n</var></sup><span class="m-frac"><span class="m-num"><var>a</var><sub>0</sub></span><span class="m-den"><var>a</var><sub><var>n</var></sub></span></span></span></span>
          <span class="eq-line">•&nbsp;สมการกำลังสอง <span class="nw"><var>ax</var><sup>2</sup> + <var>bx</var> + <var>c</var> = 0</span> (เมื่อ <span class="nw"><var>b</var><sup>2</sup> − 4<var>ac</var> &lt; 0</span>): <span class="nw"><var>x</var> = <span class="m-frac"><span class="m-num">−<var>b</var> ± <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body">4<var>ac</var> − <var>b</var><sup>2</sup></span></span><var>i</var></span><span class="m-den">2<var>a</var></span></span></span></span>
        </div>
      </div>
    </div>

    <div class="callout warn">
      <strong>3 จุดหลอกที่ออกสอบบ่อยที่สุดในบทจำนวนเชิงซ้อน (สสวท. 2560):</strong>
      <span class="callout-item">•&nbsp;<strong>กระจายค่าสัมบูรณ์เข้าผลบวก หรือใช้ <span class="mono nw">√(−<var>a</var>)√(−<var>b</var>) = √(<var>ab</var>)</span>:</strong> ห้ามทำ <span class="mono nw">|<var>z</var><sub>1</sub> + <var>z</var><sub>2</sub>| = |<var>z</var><sub>1</sub>| + |<var>z</var><sub>2</sub>|</span> (กระจายได้เฉพาะคูณ–หาร–ยกกำลัง) และ <span class="mono nw">√(−4)·√(−9) = (2<var>i</var>)(3<var>i</var>) = −6</span> (ไม่ใช่ <span class="mono nw">√36 = 6</span>)</span>
      <span class="callout-item">•&nbsp;<strong>แปลงรูปเชิงขั้วผิดจตุภาค หรือลืมจัดรูป <span class="mono nw">cos <var>θ</var> + <var>i</var> sin <var>θ</var></span> ก่อนใช้เดอมัวฟ์:</strong> เช่น <span class="mono nw"><var>z</var> = −1 − <var>i</var></span> อยู่ใน <strong>Q3</strong> (<span class="mono nw"><var>θ</var> = 225°</span> ไม่ใช่ <span class="mono nw">45°</span>) และรูป <span class="mono nw"><var>r</var>(sin <var>θ</var> + <var>i</var> cos <var>θ</var>)</span> หรือ <span class="mono nw"><var>r</var>(cos <var>θ</var> − <var>i</var> sin <var>θ</var>)</span> ห้ามคูณ <var>n</var> เข้ามุมทันที ต้องปรับเป็นรูปมาตรฐาน <span class="mono nw">cos + <var>i</var> sin</span> ก่อนเสมอ</span>
      <span class="callout-item">•&nbsp;<strong>ใช้ทฤษฎีบทคำตอบสังยุคทั้งที่สัมประสิทธิ์ไม่เป็นจำนวนจริง:</strong> หากสมการพหุนามมีสัมประสิทธิ์ติด <var>i</var> (เช่น <span class="mono nw"><var>x</var><sup>2</sup> − <var>ix</var> + 2 = 0</span>) คำตอบจะ <strong>ไม่จำเป็นต้องมาเป็นคู่สังยุคกัน</strong></span>
    </div>
  </section>

  <!-- SECTION 10.2 -->
  <section class="card" id="sec-ch10-table">
    <div class="section-title">
      <div class="section-num">10.2</div>
      <h3>ตารางวัฏจักร <var>i</var><sup><var>n</var></sup> กับมุมมาตรฐานบนแกน และตารางกราฟค่าสัมบูรณ์ในระนาบเชิงซ้อน</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>เศษเมื่อหาร <var>n</var> ด้วย 4</th>
            <th>ค่าของ <var>i</var><sup><var>n</var></sup></th>
            <th>พิกัดในระนาบเชิงซ้อน</th>
            <th>รูปเชิงขั้วมาตรฐาน (<var>r</var> = 1)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="pill blue">เศษ 0</span> (หารลงตัว)</td>
            <td class="mono"><strong>1</strong></td>
            <td>แกนจริงบวก <span class="mono nw">(1, 0)</span></td>
            <td class="mono"><span class="nw">cos 0° + <var>i</var> sin 0°</span> (หรือ <span class="nw">0 rad</span>)</td>
          </tr>
          <tr>
            <td><span class="pill green">เศษ 1</span></td>
            <td class="mono"><strong><var>i</var></strong></td>
            <td>แกนจินตภาพบวก <span class="mono nw">(0, 1)</span></td>
            <td class="mono"><span class="nw">cos 90° + <var>i</var> sin 90°</span> (หรือ <span class="nw"><span class="m-frac compact"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span></span>)</td>
          </tr>
          <tr>
            <td><span class="pill red">เศษ 2</span></td>
            <td class="mono"><strong>−1</strong></td>
            <td>แกนจริงลบ <span class="mono nw">(−1, 0)</span></td>
            <td class="mono"><span class="nw">cos 180° + <var>i</var> sin 180°</span> (หรือ <span class="nw"><var>π</var></span>)</td>
          </tr>
          <tr>
            <td><span class="pill amber">เศษ 3</span></td>
            <td class="mono"><strong>−<var>i</var></strong></td>
            <td>แกนจินตภาพลบ <span class="mono nw">(0, −1)</span></td>
            <td class="mono"><span class="nw">cos 270° + <var>i</var> sin 270°</span> (หรือ <span class="nw"><span class="m-frac compact"><span class="m-num">3<var>π</var></span><span class="m-den">2</span></span></span>)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead>
          <tr>
            <th>สมการ / อสมการค่าสัมบูรณ์</th>
            <th>ลักษณะกราฟในระนาบเชิงซ้อน</th>
            <th>จุดสำคัญ / เคล็ดลับออกสอบ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="mono"><span class="nw">|<var>z</var> − <var>z</var><sub>0</sub>| = <var>r</var></span></td>
            <td><strong>เส้นรอบวงกลม</strong> ศูนย์กลาง <var>z</var><sub>0</sub> รัศมี <var>r</var></td>
            <td>ค่า <span class="mono nw">|<var>z</var>|<sub>max</sub> = |<var>z</var><sub>0</sub>| + <var>r</var></span> และ <span class="mono nw">|<var>z</var>|<sub>min</sub> = ||<var>z</var><sub>0</sub>| − <var>r</var>|</span></td>
          </tr>
          <tr>
            <td class="mono"><span class="nw">|<var>z</var> − <var>z</var><sub>0</sub>| ≤ <var>r</var></span></td>
            <td><strong>บริเวณภายในวงกลมรวมเส้นขอบ</strong></td>
            <td>ถ้าเป็นเครื่องหมาย <span class="mono nw">&lt;</span> ให้วาดเส้นขอบเป็น <strong>เส้นประ</strong></td>
          </tr>
          <tr>
            <td class="mono"><span class="nw"><var>r</var><sub>1</sub> ≤ |<var>z</var> − <var>z</var><sub>0</sub>| ≤ <var>r</var><sub>2</sub></span></td>
            <td><strong>บริเวณวงแหวน</strong> ศูนย์กลางร่วมที่ <var>z</var><sub>0</sub></td>
            <td>พื้นที่วงแหวน <span class="mono nw">= <var>π</var>(<var>r</var><sub>2</sub><sup>2</sup> − <var>r</var><sub>1</sub><sup>2</sup>)</span></td>
          </tr>
          <tr>
            <td class="mono"><span class="nw">|<var>z</var> − <var>z</var><sub>1</sub>| = |<var>z</var> − <var>z</var><sub>2</sub>|</span></td>
            <td><strong>เส้นตรงแบ่งครึ่งและตั้งฉาก</strong> ส่วนของเส้นตรง <var>z</var><sub>1</sub><var>z</var><sub>2</sub></td>
            <td>แทน <span class="mono nw"><var>z</var> = <var>x</var> + <var>yi</var></span> แล้วยกกำลังสองจะยุบพจน์กำลังสองเหลือเส้นตรงทันที</td>
          </tr>
          <tr>
            <td class="mono"><span class="nw">|<var>z</var> − <var>z</var><sub>1</sub>| + |<var>z</var> − <var>z</var><sub>2</sub>| = 2<var>a</var></span></td>
            <td><strong>วงรี</strong> โฟกัสที่ <var>z</var><sub>1</sub>, <var>z</var><sub>2</sub> (เมื่อ <span class="nw">2<var>a</var> &gt; |<var>z</var><sub>1</sub> − <var>z</var><sub>2</sub>|</span>)</td>
            <td>ถ้า <span class="mono nw">2<var>a</var> = |<var>z</var><sub>1</sub> − <var>z</var><sub>2</sub>|</span> กราฟจะเป็นแค่ <strong>ส่วนของเส้นตรง</strong> เชื่อม <var>z</var><sub>1</sub> กับ <var>z</var><sub>2</sub></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 10.3 -->
  <section class="card" id="sec-ch10-cases">
    <div class="section-title">
      <div class="section-num">10.3</div>
      <h3>แผนภาพเทคนิคทำโจทย์ 4 กรณีออกสอบบ่อย</h3>
    </div>
    <p>รวมภาพระนาบเชิงซ้อนกับภาพสะท้อนสังยุค กราฟค่าสัมบูรณ์วงกลม–เส้นแบ่งครึ่งตั้งฉาก การหมุนมุมเมื่อคูณรูปเชิงขั้ว และวิธีหารากที่ <var>n</var> แบบบวกมุมทีละ 2<var>π</var>/<var>n</var></p>

    <div class="decomp-grid">
      <!-- Case 1: Argand Plane, Polar Form, and Conjugate/Negative Reflections -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">เทคนิคที่ 1</span> ระนาบเชิงซ้อน รูปเชิงขั้ว (<var>r</var>, <var>θ</var>) และภาพสะท้อน <span class="m-bar"><var>z</var></span>, −<var>z</var></h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพระนาบเชิงซ้อน แสดงตำแหน่งของ z รูปเชิงขั้ว และภาพสะท้อนของสังยุคและนิเสธ">
              <defs>
                <marker id="ch10-arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                </marker>
                <marker id="ch10-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
                </marker>
                <marker id="ch10-arr-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
                </marker>
                <marker id="ch10-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
                </marker>
              </defs>
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Argand Plane: Origin (104, 98) -->
              <line x1="20" y1="98" x2="192" y2="98" stroke="#64748b" stroke-width="1.4" marker-end="url(#ch10-arr-d)"/>
              <line x1="104" y1="172" x2="104" y2="20" stroke="#64748b" stroke-width="1.4" marker-end="url(#ch10-arr-d)"/>
              <text x="191" y="92" text-anchor="end" font-size="9.5" font-weight="700" fill="#334155">Re (X)</text>
              <text x="108" y="24" font-size="9.5" font-weight="700" fill="#334155">Im (Y)</text>

              <!-- Dashed projections for z(162, 50) & z_bar(162, 146) -->
              <line x1="162" y1="50" x2="162" y2="146" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2.5"/>
              <line x1="104" y1="50" x2="162" y2="50" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2.5"/>
              <line x1="104" y1="146" x2="162" y2="146" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2.5"/>
              <text x="167" y="108" font-size="9.2" font-weight="700" fill="#475569">a</text>
              <text x="98" y="53" text-anchor="end" font-size="9.2" font-weight="700" fill="#475569">b</text>
              <text x="98" y="150" text-anchor="end" font-size="9.2" font-weight="700" fill="#475569">−b</text>

              <!-- Angle arcs theta and -theta -->
              <path d="M 130 98 A 26 26 0 0 0 124 81" fill="none" stroke="#1d4ed8" stroke-width="1.4"/>
              <text x="134" y="88" font-size="9.5" font-weight="700" fill="#1d4ed8">θ</text>
              <path d="M 130 98 A 26 26 0 0 1 124 115" fill="none" stroke="#0f766e" stroke-width="1.3" stroke-dasharray="2,2"/>
              <text x="134" y="114" font-size="9" font-weight="700" fill="#0f766e">−θ</text>

              <!-- Vectors z, z_bar, -z -->
              <line x1="104" y1="98" x2="159" y2="52" stroke="#1d4ed8" stroke-width="2.3" marker-end="url(#ch10-arr-b)"/>
              <line x1="104" y1="98" x2="159" y2="144" stroke="#0f766e" stroke-width="2" marker-end="url(#ch10-arr-t)"/>
              <line x1="104" y1="98" x2="49" y2="144" stroke="#dc2626" stroke-width="1.9" stroke-dasharray="4,2" marker-end="url(#ch10-arr-r)"/>

              <!-- Point labels -->
              <text x="164" y="42" text-anchor="middle" font-size="9.8" font-weight="700" fill="#1d4ed8">z = a + bi</text>
              <text x="125" y="66" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e3a8a">r = |z|</text>
              <text x="164" y="160" text-anchor="middle" font-size="9.6" font-weight="700" fill="#0f766e">z̄ = a − bi</text>
              <text x="48" y="160" text-anchor="middle" font-size="9.6" font-weight="700" fill="#dc2626">−z = −a−bi</text>

              <!-- Right Summary Panel -->
              <rect x="200" y="16" width="124" height="158" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
              <text x="262" y="33" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">สรุปความสมมาตร</text>
              <line x1="210" y1="40" x2="314" y2="40" stroke="#bfdbfe" stroke-width="1.1"/>

              <text x="262" y="57" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0f766e">สังยุค (z̄)</text>
              <text x="262" y="70" text-anchor="middle" font-size="8.9" font-weight="600" fill="#334155">สะท้อนข้ามแกนจริง</text>
              <text x="262" y="82" text-anchor="middle" font-size="8.9" font-weight="700" fill="#0f766e">มุมเป็น −θ</text>

              <line x1="212" y1="90" x2="312" y2="90" stroke="#bfdbfe" stroke-width="1.1"/>

              <text x="262" y="106" text-anchor="middle" font-size="9.4" font-weight="700" fill="#dc2626">นิเสธ (−z)</text>
              <text x="262" y="119" text-anchor="middle" font-size="8.9" font-weight="600" fill="#334155">สะท้อนข้ามจุดกำเนิด</text>
              <text x="262" y="131" text-anchor="middle" font-size="8.9" font-weight="700" fill="#dc2626">มุมเป็น θ + 180°</text>

              <line x1="212" y1="140" x2="312" y2="140" stroke="#bfdbfe" stroke-width="1.1"/>
              <text x="262" y="156" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1d4ed8">|z| = |z̄| = |−z| = r</text>
              <text x="262" y="169" text-anchor="middle" font-size="8.7" font-weight="600" fill="#475569">(ระยะถึง (0,0) เท่ากัน)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">เมื่อแปลง <span class="nw"><var>a</var> + <var>bi</var></span> เป็นรูปเชิงขั้ว ให้ลงจุดคร่าวๆ ดูก่อนเสมอว่าอยู่จตุภาคใด เพื่อไม่ให้เลือกมุม <var>θ</var> ผิดฝั่ง</span>
          <span class="eq-line">สังยุคของรูปเชิงขั้ว: ถ้า <span class="nw"><var>z</var> = <var>r</var>(cos <var>θ</var> + <var>i</var> sin <var>θ</var>)</span> จะได้ <span class="nw"><span class="m-bar"><var>z</var></span> = <var>r</var>[cos(−<var>θ</var>) + <var>i</var> sin(−<var>θ</var>)]</span></span>
        </div>
      </div>

      <!-- Case 2: Modulus Graphs (Circle Max/Min & Perpendicular Bisector) -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill green">เทคนิคที่ 2</span> กราฟวงกลม (หาค่ามากสุด–น้อยสุดของ |<var>z</var>|) และเส้นแบ่งครึ่งตั้งฉาก</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพกราฟค่าสัมบูรณ์แบบวงกลมพร้อมระยะมากสุดน้อยสุด และกราฟเส้นตรงแบ่งครึ่งตั้งฉาก">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Panel: Circle |z - z0| = r with max/min |z| -->
              <rect x="14" y="14" width="152" height="162" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="90" y="29" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1e3a8a">วงกลม |z − z₀| = r</text>

              <!-- Axes in left panel: Origin (34, 134) -->
              <line x1="22" y1="134" x2="156" y2="134" stroke="#94a3b8" stroke-width="1.1"/>
              <line x1="34" y1="146" x2="34" y2="38" stroke="#94a3b8" stroke-width="1.1"/>
              <circle cx="34" cy="134" r="2.5" fill="#334155"/>
              <text x="27" y="145" font-size="8.6" font-weight="700" fill="#334155">O</text>

              <!-- Circle center z0(98, 86), radius = 32; dist O to z0 = sqrt(64^2+48^2)=80; unit=(0.8,-0.6) -->
              <!-- Pmin = (98-25.6, 86+19.2) = (72.4, 105.2); Pmax = (123.6, 66.8) -->
              <circle cx="98" cy="86" r="32" fill="#dbeafe" fill-opacity="0.45" stroke="#1d4ed8" stroke-width="1.8"/>
              <line x1="34" y1="134" x2="124" y2="67" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>

              <!-- Center z0, Pmin, Pmax -->
              <circle cx="98" cy="86" r="2.8" fill="#1d4ed8"/>
              <text x="103" y="96" font-size="9" font-weight="700" fill="#1e3a8a">z₀</text>

              <circle cx="72.4" cy="105.2" r="3" fill="#0f766e"/>
              <text x="64" y="102" text-anchor="end" font-size="8.6" font-weight="700" fill="#0f766e">min</text>

              <circle cx="123.6" cy="66.8" r="3" fill="#dc2626"/>
              <text x="128" y="64" font-size="8.6" font-weight="700" fill="#dc2626">max</text>

              <!-- Radius label -->
              <line x1="98" y1="86" x2="98" y2="54" stroke="#1d4ed8" stroke-width="1.2"/>
              <text x="103" y="72" font-size="8.8" font-weight="700" fill="#1d4ed8">r</text>

              <text x="90" y="156" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">|z|max = |z₀| + r</text>
              <text x="90" y="169" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f766e">|z|min = ||z₀| − r|</text>

              <!-- Right Panel: Perpendicular Bisector |z - z1| = |z - z2| -->
              <rect x="174" y="14" width="152" height="162" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="250" y="29" text-anchor="middle" font-size="9.6" font-weight="700" fill="#0f766e">|z − z₁| = |z − z₂|</text>

              <!-- z1(204, 118), z2(296, 68), Midpoint(250, 93), vector=(92,-50), perp=(50,92) -->
              <!-- Line segment z1-z2 -->
              <line x1="204" y1="118" x2="296" y2="68" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,2.5"/>

              <!-- Perpendicular bisector through (250,93) with direction (0.48, 0.88): (224,45) to (276,141) -->
              <line x1="224" y1="45" x2="276" y2="141" stroke="#0f766e" stroke-width="2.2"/>

              <!-- Right angle mark at midpoint -->
              <polyline points="258,88.6 262.4,96.6 254.4,101" fill="none" stroke="#0f766e" stroke-width="1.2"/>

              <!-- Sample point z on bisector at (233, 62) with equal distance lines -->
              <line x1="233" y1="62" x2="204" y2="118" stroke="#3b82f6" stroke-width="1.2" stroke-dasharray="2.5,2"/>
              <line x1="233" y1="62" x2="296" y2="68" stroke="#3b82f6" stroke-width="1.2" stroke-dasharray="2.5,2"/>
              <circle cx="233" cy="62" r="2.8" fill="#1d4ed8"/>
              <text x="226" y="59" text-anchor="end" font-size="9.2" font-weight="700" fill="#1d4ed8">z</text>

              <!-- Points z1, z2 -->
              <circle cx="204" cy="118" r="3.2" fill="#dc2626"/>
              <text x="196" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">z₁</text>
              <circle cx="296" cy="68" r="3.2" fill="#dc2626"/>
              <text x="304" y="81" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">z₂</text>

              <text x="250" y="156" text-anchor="middle" font-size="8.9" font-weight="700" fill="#0f766e">เส้นแบ่งครึ่งและตั้งฉาก</text>
              <text x="250" y="169" text-anchor="middle" font-size="8.6" font-weight="600" fill="#475569">ทุกจุดห่าง z₁, z₂ เท่ากัน</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">โจทย์ยอดฮิต A-Level: ให้วงกลม <span class="nw">|<var>z</var> − <var>z</var><sub>0</sub>| = <var>r</var></span> แล้วถามค่าสูงสุด/ต่ำสุดของ <span class="nw">|<var>z</var>|</span> ใช้สูตร <span class="nw">|<var>z</var><sub>0</sub>| ± <var>r</var></span> จบในบรรทัดเดียว</span>
          <span class="eq-line">สังเกตเครื่องหมายลบในวงเล็บเสมอ: เช่น <span class="nw">|<var>z</var> + 3 − 4<var>i</var>| = 2</span> มีจุดศูนย์กลางที่ <span class="nw"><var>z</var><sub>0</sub> = −3 + 4<var>i</var></span></span>
        </div>
      </div>

      <!-- Case 3: Polar Multiplication & De Moivre Rotation/Scaling -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill red">เทคนิคที่ 3</span> การคูณและยกกำลังรูปเชิงขั้ว (ยืดขนาด + หมุนมุม)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพการคูณจำนวนเชิงซ้อนในรูปเชิงขั้วซึ่งเป็นการคูณขนาดและบวกมุม">
              <defs>
                <marker id="ch10-p-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                </marker>
                <marker id="ch10-p-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
                </marker>
                <marker id="ch10-p-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
                </marker>
                <marker id="ch10-p-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
                </marker>
                <marker id="ch10-p-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
                </marker>
              </defs>
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Plane: Origin (42, 152) -->
              <line x1="22" y1="152" x2="188" y2="152" stroke="#64748b" stroke-width="1.4" marker-end="url(#ch10-p-d)"/>
              <line x1="42" y1="168" x2="42" y2="20" stroke="#64748b" stroke-width="1.4" marker-end="url(#ch10-p-d)"/>
              <text x="186" y="165" text-anchor="end" font-size="9.2" font-weight="700" fill="#334155">Re</text>
              <text x="48" y="25" font-size="9.2" font-weight="700" fill="#334155">Im</text>

              <!-- z1: angle 22 deg, len 78 -> (42+72.3, 152-29.2) = (114.3, 122.8) -->
              <line x1="42" y1="152" x2="112" y2="124" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#ch10-p-b)"/>
              <text x="120" y="126" font-size="9.8" font-weight="700" fill="#1d4ed8">z₁ (r₁, θ₁)</text>

              <!-- z2: angle 48 deg, len 72 -> (42+48.2, 152-53.5) = (90.2, 98.5) -->
              <line x1="42" y1="152" x2="88" y2="100" stroke="#0f766e" stroke-width="1.9" stroke-dasharray="4,2" marker-end="url(#ch10-p-t)"/>
              <text x="95" y="96" font-size="9.4" font-weight="700" fill="#0f766e">z₂ (r₂, θ₂)</text>

              <!-- z1*z2: angle 70 deg, len 122 -> (42+41.7, 152-114.6) = (83.7, 37.4) -->
              <line x1="42" y1="152" x2="82" y2="41" stroke="#dc2626" stroke-width="2.5" marker-end="url(#ch10-p-r)"/>
              <text x="88" y="39" font-size="10" font-weight="700" fill="#dc2626">z₁z₂ (r₁r₂, θ₁+θ₂)</text>

              <!-- Angle arc theta1 -->
              <path d="M 78 152 A 36 36 0 0 0 75 138" fill="none" stroke="#1d4ed8" stroke-width="1.4"/>
              <text x="82" y="148" font-size="9" font-weight="700" fill="#1d4ed8">θ₁</text>

              <!-- Rotation arrow from z1 to z1z2 (+theta2) -->
              <path d="M 96 130 A 58 58 0 0 0 64 98" fill="none" stroke="#d97706" stroke-width="1.8" marker-end="url(#ch10-p-amb)"/>
              <text x="92" y="114" font-size="9.2" font-weight="700" fill="#b45309">หมุน +θ₂</text>

              <!-- Right Summary Panel -->
              <rect x="196" y="16" width="128" height="158" rx="7" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.3"/>
              <text x="260" y="33" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">สูตรจำไว (รูปเชิงขั้ว)</text>
              <line x1="206" y1="40" x2="314" y2="40" stroke="#fecaca" stroke-width="1.1"/>

              <text x="260" y="57" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1e3a8a">คูณ (z₁ · z₂)</text>
              <text x="260" y="70" text-anchor="middle" font-size="8.9" font-weight="600" fill="#334155">ขนาดคูณ • มุมบวก</text>

              <line x1="208" y1="79" x2="312" y2="79" stroke="#fecaca" stroke-width="1.1"/>

              <text x="260" y="95" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0f766e">หาร (z₁ / z₂)</text>
              <text x="260" y="108" text-anchor="middle" font-size="8.9" font-weight="600" fill="#334155">ขนาดหาร • มุมลบ</text>

              <line x1="208" y1="117" x2="312" y2="117" stroke="#fecaca" stroke-width="1.1"/>

              <text x="260" y="133" text-anchor="middle" font-size="9.4" font-weight="700" fill="#dc2626">ยกกำลัง (zⁿ)</text>
              <text x="260" y="146" text-anchor="middle" font-size="8.9" font-weight="600" fill="#334155">ขนาดยกกำลัง n</text>
              <text x="260" y="160" text-anchor="middle" font-size="8.9" font-weight="700" fill="#dc2626">มุมคูณ n (เดอมัวฟ์)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">การคูณด้วย <var>i</var> คือการ <strong>หมุนทวนเข็มนาฬิกา 90°</strong> โดยขนาดเท่าเดิม เพราะ <span class="nw"><var>i</var> = 1(cos 90° + <var>i</var> sin 90°)</span></span>
          <span class="eq-line">ถ้าเจอ <span class="nw"><var>z</var><sup><var>n</var></sup></span> เลขชี้กำลังเยอะ (เช่น <span class="nw">(1 + <var>i</var>)<sup>12</sup></span>) ให้แปลงเป็นรูปเชิงขั้วแล้วใช้เดอมัวฟ์จะเร็วกว่ากระจายทวินามมาก</span>
        </div>
      </div>

      <!-- Case 4: nth Roots Geometry & +2pi/n Fast Method -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill amber">เทคนิคที่ 4</span> หารากที่ <var>n</var> แบบไว: หารมุมตั้งต้นแล้วบวกเพิ่มทีละ <span class="nw">2<var>π</var>/<var>n</var></span></h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพเรขาคณิตรากที่ n บนวงกลมรัศมี r ยกกำลัง 1 ส่วน n และการบวกมุมเพิ่มทีละ 2 พาย ส่วน n">
              <defs>
                <marker id="ch10-n-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.8" markerHeight="4.8" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
                </marker>
              </defs>
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Panel: Circle of 4th roots (n=4, theta0=20deg, step=90deg) -->
              <!-- Center (94, 96), R = 54 -->
              <line x1="22" y1="96" x2="168" y2="96" stroke="#cbd5e1" stroke-width="1.1"/>
              <line x1="94" y1="168" x2="94" y2="24" stroke="#cbd5e1" stroke-width="1.1"/>
              <circle cx="94" cy="96" r="54" fill="#fffbeb" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,2.5"/>

              <!-- 4 root coordinates on R=54:
                   z0(20°):  (94+50.7, 96-18.5) = (144.7, 77.5)
                   z1(110°): (94-18.5, 96-50.7) = (75.5, 45.3)
                   z2(200°): (94-50.7, 96+18.5) = (43.3, 114.5)
                   z3(290°): (94+18.5, 96+50.7) = (112.5, 146.7) -->
              <!-- Symmetric polygon (square) -->
              <polygon points="144.7,77.5 75.5,45.3 43.3,114.5 112.5,146.7" fill="#fef3c7" fill-opacity="0.45" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3,2"/>

              <!-- Spokes from center -->
              <line x1="94" y1="96" x2="144.7" y2="77.5" stroke="#1d4ed8" stroke-width="2"/>
              <line x1="94" y1="96" x2="75.5" y2="45.3" stroke="#0f766e" stroke-width="1.8"/>
              <line x1="94" y1="96" x2="43.3" y2="114.5" stroke="#d97706" stroke-width="1.8"/>
              <line x1="94" y1="96" x2="112.5" y2="146.7" stroke="#dc2626" stroke-width="1.8"/>

              <!-- Step arc +2pi/n from z0 to z1 at radius 30 -->
              <path d="M 122 86 A 30 30 0 0 0 84 68" fill="none" stroke="#d97706" stroke-width="1.7" marker-end="url(#ch10-n-amb)"/>
              <text x="118" y="61" text-anchor="middle" font-size="8.8" font-weight="700" fill="#b45309">+2π/n</text>

              <!-- Root dots & labels -->
              <circle cx="144.7" cy="77.5" r="3.6" fill="#1d4ed8"/>
              <text x="159" y="76" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1d4ed8">z₀</text>
              <text x="159" y="87" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1e3a8a">(θ/n)</text>

              <circle cx="75.5" cy="45.3" r="3.6" fill="#0f766e"/>
              <text x="72" y="36" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0f766e">z₁</text>

              <circle cx="43.3" cy="114.5" r="3.6" fill="#d97706"/>
              <text x="30" y="118" text-anchor="middle" font-size="9.4" font-weight="700" fill="#b45309">z₂</text>

              <circle cx="112.5" cy="146.7" r="3.6" fill="#dc2626"/>
              <text x="118" y="162" text-anchor="middle" font-size="9.4" font-weight="700" fill="#dc2626">z₃</text>

              <text x="94" y="176" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">วงกลมรัศมี r¹/ⁿ • สมมาตร n มุม</text>

              <!-- Right Panel: 2-Step Fast Method -->
              <rect x="180" y="16" width="144" height="158" rx="7" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
              <text x="252" y="33" text-anchor="middle" font-size="9.8" font-weight="700" fill="#92400e">สูตรไว 2 ขั้น (บวก 2π/n)</text>
              <line x1="190" y1="40" x2="314" y2="40" stroke="#fde68a" stroke-width="1.1"/>

              <text x="252" y="55" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1d4ed8">ขั้น 1: หารากแรก (z₀)</text>
              <text x="252" y="68" text-anchor="middle" font-size="8.8" font-weight="600" fill="#334155">ขนาด = r¹/ⁿ • มุม θ₀ = θ/n</text>

              <line x1="192" y1="76" x2="312" y2="76" stroke="#fde68a" stroke-width="1.1"/>

              <text x="252" y="91" text-anchor="middle" font-size="9.2" font-weight="700" fill="#b45309">ขั้น 2: บวกมุมทีละเท่าๆ กัน</text>
              <text x="252" y="105" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">+ 2π/n (หรือ + 360°/n)</text>
              <text x="252" y="118" text-anchor="middle" font-size="8.6" font-weight="600" fill="#334155">ขนาดเท่าเดิมจนครบ n ราก</text>

              <line x1="192" y1="126" x2="312" y2="126" stroke="#fde68a" stroke-width="1.1"/>
              <text x="252" y="140" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0f766e">ตัวอย่าง (n=4, θ=80°):</text>
              <text x="252" y="153" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1e293b">θ₀ = 20° (+ทีละ 90°)</text>
              <text x="252" y="166" text-anchor="middle" font-size="8.4" font-weight="700" fill="#dc2626">→ 20°, 110°, 200°, 290°</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">หากโจทย์บอกรากที่ <var>n</var> มาให้ 1 ตัวแล้วถามรากที่เหลือ ให้บวกมุมเพิ่มทีละ <span class="nw"><span class="m-frac compact"><span class="m-num">2<var>π</var></span><span class="m-den"><var>n</var></span></span></span> (หรือคูณด้วย <span class="nw">cos <span class="m-frac compact"><span class="m-num">2<var>π</var></span><span class="m-den"><var>n</var></span></span> + <var>i</var> sin <span class="m-frac compact"><span class="m-num">2<var>π</var></span><span class="m-den"><var>n</var></span></span></span>)</span>
          <span class="eq-line">รากทั้ง <var>n</var> ตัวเรียงเป็นจุดยอดของรูป <var>n</var> เหลี่ยมด้านเท่ามุมเท่าบนวงกลมรัศมี <span class="nw"><var>r</var><sup>1/<var>n</var></sup></span> และผลบวกของรากทั้งหมด <span class="nw">= 0</span> เสมอ</span>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;
