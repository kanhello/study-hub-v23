window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch15 = `
<style>
  /* สไตล์เฉพาะสำหรับบทที่ 15: เศษส่วนแนวตั้ง รูทครอบครบ ขีดบนค่าเฉลี่ย (x-bar) และจัดตัดคำภาษาไทย */
  #ch15-view {
    word-break: normal;
    overflow-wrap: break-word;
    line-break: strict;
  }
  #ch15-view .nw {
    white-space: nowrap;
  }
  #ch15-view .formula-box .eq-line {
    display: block;
    line-height: 2.38;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-bottom: 6px;
  }
  #ch15-view .formula-box .eq-line:last-child {
    margin-bottom: 0;
  }
  #ch15-view .decomp-eq .eq-line {
    line-height: 2.28;
  }
  #ch15-view td,
  #ch15-view th {
    line-height: 2.1;
    vertical-align: middle;
  }
  #ch15-view .callout {
    line-height: 2.28;
  }
  #ch15-view .callout .callout-item {
    display: block;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-top: 6px;
  }

  /* กล่องปูพื้นฐานเต็มความกว้างด้านบนส่วน 15.1 */
  #ch15-view .concept-banner {
    margin-bottom: 14px;
  }
  #ch15-view .concept-grid-3 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 12px;
    margin-top: 8px;
  }
  #ch15-view .concept-col {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 10px 12px;
    font-size: 0.94em;
    line-height: 1.85;
  }
  #ch15-view .concept-col-title {
    font-weight: 700;
    color: #1e3a8a;
    margin-bottom: 6px;
    padding-bottom: 4px;
    border-bottom: 1px dashed #cbd5e1;
  }
  #ch15-view .concept-col .c-item {
    display: block;
    padding-left: 0.95em;
    text-indent: -0.95em;
    margin-bottom: 4px;
  }
  #ch15-view .concept-col .c-item:last-child {
    margin-bottom: 0;
  }

  /* ขีดบนสำหรับค่าเฉลี่ยตัวอย่าง (x-bar, y-bar, z-bar) */
  #ch15-view .m-bar {
    display: inline-block;
    border-top: 1.35px solid currentColor;
    line-height: 0.98;
    padding-top: 0.08em;
    margin-top: 0.14em;
    font-style: italic;
    text-indent: 0;
  }

  /* เศษส่วนแนวตั้ง */
  #ch15-view .m-frac {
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
  #ch15-view .m-frac > .m-num {
    display: block;
    padding: 0.06em 0.28em 0.14em;
    border-bottom: 1.35px solid currentColor;
    text-align: center;
    text-indent: 0;
  }
  #ch15-view .m-frac > .m-den {
    display: block;
    padding: 0.14em 0.28em 0;
    text-align: center;
    text-indent: 0;
  }
  #ch15-view .m-frac.compact {
    font-size: 0.86em;
    margin: 0 0.1em;
  }

  /* เครื่องหมายรากที่สองแบบครอบครบส่วน */
  #ch15-view .m-sqrt {
    display: inline-flex;
    align-items: stretch;
    position: relative;
    padding-left: 0.66em;
    vertical-align: middle;
    white-space: nowrap;
    text-indent: 0;
    margin: 0.08em 0.06em;
  }
  #ch15-view .m-sqrt-hook {
    position: absolute;
    left: 0;
    top: 0;
    width: 0.68em;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  #ch15-view .m-sqrt-body {
    display: inline-block;
    border-top: 1.4px solid currentColor;
    padding: 0.1em 0.22em 0.04em 0.1em;
    line-height: 1.24;
    text-indent: 0;
  }
</style>

<div class="chapter-view active" id="ch15-view">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.6 พื้นฐาน สสวท. (หลักสูตร 2560) • บทที่ 15</span>
    <h2>สถิติ — สรุปทบทวนสอบ</h2>
    <p>ตรงตามกรอบเนื้อหาหลักสูตร สสวท. ปรับปรุง 2560 และแนวข้อสอบ A-Level คณิตศาสตร์ประยุกต์ 1: คำสำคัญทางสถิติ ประเภทข้อมูลและประเภทการวิเคราะห์ ค่าวัดค่ากลาง ค่าวัดตำแหน่งที่ แผนภาพกล่อง ค่านอกเกณฑ์ ค่าวัดการกระจาย สัมประสิทธิ์การแปรผัน และสมบัติเชิงเส้น</p>
  </section>

  <!-- SECTION 15.1 -->
  <section class="card" id="sec-ch15-formulas">
    <div class="section-title">
      <div class="section-num">15.1</div>
      <h3>พื้นฐานสถิติ รวมสูตรค่ากลาง ตำแหน่งที่ การกระจาย และสมบัติเชิงเส้น</h3>
    </div>

    <!-- Full-width Conceptual Box -->
    <div class="mini-card concept-banner">
      <h5>0. ปูพื้นฐานสถิติ: คำสำคัญ ประเภทของข้อมูล และประเภทของการวิเคราะห์ข้อมูล</h5>
      <div class="concept-grid-3">
        <div class="concept-col">
          <div class="concept-col-title">คำสำคัญทางสถิติ (Key Terms)</div>
          <span class="c-item">•&nbsp;<strong>ประชากร (Population):</strong> สมาชิกทั้งหมดที่สนใจศึกษา (จำนวน <var>N</var>)</span>
          <span class="c-item">•&nbsp;<strong>ตัวอย่าง (Sample):</strong> กลุ่มย่อยที่สุ่มมาจากประชากรเพื่อใช้เป็นตัวแทน (จำนวน <var>n</var>)</span>
          <span class="c-item">•&nbsp;<strong>ตัวแปร &amp; ข้อมูล:</strong> ตัวแปรคือลักษณะที่ศึกษา (เช่น ส่วนสูง) | ข้อมูลคือค่าที่เก็บได้จริง</span>
          <span class="c-item">•&nbsp;<strong>พารามิเตอร์ vs ค่าสถิติ:</strong> พารามิเตอร์คิดจาก <strong>ประชากร</strong> (<span class="nw"><var>μ</var>, <var>σ</var><sup>2</sup>, <var>σ</var></span>) | ค่าสถิติคิดจาก <strong>ตัวอย่าง</strong> (<span class="nw"><span class="m-bar">x</span>, <var>s</var><sup>2</sup>, <var>s</var></span>)</span>
        </div>

        <div class="concept-col">
          <div class="concept-col-title">ประเภทของข้อมูล (3 เกณฑ์ สสวท.)</div>
          <span class="c-item">•&nbsp;<strong>ตามแหล่งที่มา:</strong> <strong>ปฐมภูมิ</strong> (เก็บเองโดยตรง เช่น สัมภาษณ์/วัดเอง) | <strong>ทุติยภูมิ</strong> (นำข้อมูลที่ผู้อื่นรวบรวมไว้แล้วมาใช้ต่อ)</span>
          <span class="c-item">•&nbsp;<strong>ตามระยะเวลา:</strong> <strong>อนุกรมเวลา</strong> (เก็บต่อเนื่องหลายช่วงเวลา เช่น ยอดขายรายเดือน) | <strong>ตัดขวาง</strong> (เก็บ ณ ช่วงเวลาเดียว)</span>
          <span class="c-item">•&nbsp;<strong>ตามลักษณะ:</strong> <strong>เชิงปริมาณ</strong> (ตัวเลขที่วัด/นับและคำนวณได้จริง) | <strong>เชิงคุณภาพ</strong> (บอกลักษณะ/กลุ่ม คำนวณไม่ได้ แม้เป็นตัวเลข เช่น รหัสไปรษณีย์, เบอร์เสื้อ, เบอร์โทร)</span>
        </div>

        <div class="concept-col">
          <div class="concept-col-title">ประเภทของการวิเคราะห์ข้อมูล</div>
          <span class="c-item">•&nbsp;<strong>สถิติศาสตร์เชิงพรรณนา (Descriptive):</strong> สรุปและอธิบายลักษณะเบื้องต้นของข้อมูลชุดที่เก็บมาได้เท่านั้น เช่น ตารางความถี่, แผนภาพกล่อง, ค่าเฉลี่ย, มัธยฐาน, <var>SD</var> (ไม่อ้างอิงเกินกลุ่มที่เก็บ)</span>
          <span class="c-item">•&nbsp;<strong>สถิติศาสตร์เชิงอนุมาน (Inferential):</strong> นำค่าสถิติจาก <strong>กลุ่มตัวอย่าง</strong> มาวิเคราะห์ร่วมกับความน่าจะเป็น เพื่อ <strong>คาดการณ์หรือสรุปอ้างอิงกลับไปยังประชากรทั้งหมด</strong> เช่น โพลเลือกตั้ง, การประมาณค่า, การทดสอบสมมติฐาน</span>
        </div>
      </div>
    </div>

    <div class="grid-2">
      <!-- Box 1 -->
      <div class="mini-card">
        <h5>1. ค่าวัดค่ากลางของข้อมูล (Measures of Central Tendency)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>ค่าเฉลี่ยเลขคณิต:</strong> ประชากร <strong><span class="nw"><var>μ</var> = <span class="m-frac"><span class="m-num">∑<var>x<sub>i</sub></var></span><span class="m-den"><var>N</var></span></span></span></strong> | ตัวอย่าง <strong><span class="nw"><span class="m-bar">x</span> = <span class="m-frac"><span class="m-num">∑<var>x<sub>i</sub></var></span><span class="m-den"><var>n</var></span></span></span></strong> (ตารางความถี่ใช้จุดกึ่งกลางชั้น: <span class="nw"><span class="m-frac compact"><span class="m-num">∑<var>f<sub>i</sub>x<sub>i</sub></var></span><span class="m-den">∑<var>f<sub>i</sub></var></span></span></span>)</span>
          <span class="eq-line">•&nbsp;<strong>ค่าเฉลี่ยถ่วงน้ำหนัก:</strong> <strong><span class="nw"><span class="m-bar">x</span><sub><var>w</var></sub> = <span class="m-frac"><span class="m-num">∑<var>w<sub>i</sub>x<sub>i</sub></var></span><span class="m-den">∑<var>w<sub>i</sub></var></span></span></span></strong> (เช่น คิดเกรดเฉลี่ย GPA โดย <var>w<sub>i</sub></var> คือหน่วยกิต)</span>
          <span class="eq-line">•&nbsp;<strong>ค่าเฉลี่ยรวม:</strong> <strong><span class="nw"><span class="m-bar">x</span><sub>รวม</sub> = <span class="m-frac"><span class="m-num"><var>n</var><sub>1</sub><span class="m-bar">x</span><sub>1</sub> + <var>n</var><sub>2</sub><span class="m-bar">x</span><sub>2</sub> + … + <var>n<sub>k</sub></var><span class="m-bar">x</span><sub><var>k</var></sub></span><span class="m-den"><var>n</var><sub>1</sub> + <var>n</var><sub>2</sub> + … + <var>n<sub>k</sub></var></span></span></span></strong></span>
          <span class="eq-line">•&nbsp;<strong>มัธยฐาน (Median):</strong> เรียงข้อมูลจากน้อยไปมาก ตำแหน่งคือ <strong><span class="nw"><span class="m-frac compact"><span class="m-num"><var>n</var> + 1</span><span class="m-den">2</span></span></span></strong> (ถ้า <var>n</var> คู่ เอา 2 ตัวกลางเฉลี่ยกัน)</span>
          <span class="eq-line">•&nbsp;<strong>ฐานนิยม (Mode):</strong> ค่าที่มีความถี่สูงสุด (มีได้ 1 ค่า, 2 ค่า หรือ <strong>ไม่มีฐานนิยม</strong> หากทุกค่าซ้ำเท่ากันหมด)</span>
        </div>
      </div>

      <!-- Box 2 -->
      <div class="mini-card">
        <h5>2. ค่าวัดตำแหน่งที่ แผนภาพกล่อง และค่านอกเกณฑ์ (Position &amp; Box Plot)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>ควอร์ไทล์ (<var>Q<sub>r</sub></var>) และเปอร์เซ็นไทล์ (<var>P<sub>r</sub></var>) — เรียงข้อมูลน้อยไปมากก่อนเสมอ:</strong></span>
          <span class="eq-line">&nbsp;&nbsp;ตำแหน่ง <var>Q<sub>r</sub></var> = <strong><span class="nw"><span class="m-frac"><span class="m-num"><var>r</var>(<var>n</var> + 1)</span><span class="m-den">4</span></span></span></strong> (<span class="nw"><var>r</var>=1,2,3</span>) | ตำแหน่ง <var>P<sub>r</sub></var> = <strong><span class="nw"><span class="m-frac"><span class="m-num"><var>r</var>(<var>n</var> + 1)</span><span class="m-den">100</span></span></span></strong> (<span class="nw"><var>r</var>=1,…,99</span>)</span>
          <span class="eq-line">•&nbsp;<strong>กรณีตำแหน่งเป็นทศนิยม (<span class="nw"><var>m</var> + <var>d</var></span>):</strong> เทียบบัญญัติไตรยางศ์ <strong><span class="nw">ค่า = <var>x<sub>m</sub></var> + <var>d</var>(<var>x</var><sub><var>m</var>+1</sub> − <var>x<sub>m</sub></var>)</span></strong></span>
          <span class="eq-line">•&nbsp;<strong>ความสัมพันธ์เทียบเท่า:</strong> <span class="nw"><var>Q</var><sub>1</sub> = <var>P</var><sub>25</sub></span> | <span class="nw"><var>Q</var><sub>2</sub> = <var>P</var><sub>50</sub> = Med</span> | <span class="nw"><var>Q</var><sub>3</sub> = <var>P</var><sub>75</sub></span> (แผนภาพกล่องแบ่งข้อมูลเป็น 4 ช่วง ช่วงละ 25%)</span>
          <span class="eq-line">•&nbsp;<strong>ค่านอกเกณฑ์ (Outliers):</strong> ค่าที่น้อยกว่า <strong><span class="nw"><var>Q</var><sub>1</sub> − 1.5(<var>IQR</var>)</span></strong> หรือมากกว่า <strong><span class="nw"><var>Q</var><sub>3</sub> + 1.5(<var>IQR</var>)</span></strong> เมื่อ <span class="nw"><var>IQR</var> = <var>Q</var><sub>3</sub> − <var>Q</var><sub>1</sub></span></span>
        </div>
      </div>

      <!-- Box 3 -->
      <div class="mini-card">
        <h5>3. ค่าวัดการกระจายสัมบูรณ์และสัมพัทธ์ (Measures of Dispersion)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>พิสัย &amp; พิสัยระหว่างควอร์ไทล์:</strong> <span class="nw"><var>R</var> = <var>x</var><sub>max</sub> − <var>x</var><sub>min</sub></span> | <strong><span class="nw"><var>IQR</var> = <var>Q</var><sub>3</sub> − <var>Q</var><sub>1</sub></span></strong> (ทนค่านอกเกณฑ์ได้ดี)</span>
          <span class="eq-line">•&nbsp;<strong>ความแปรปรวนประชากร (<var>σ</var><sup>2</sup>):</strong> <strong><span class="nw"><var>σ</var><sup>2</sup> = <span class="m-frac"><span class="m-num">∑(<var>x<sub>i</sub></var> − <var>μ</var>)<sup>2</sup></span><span class="m-den"><var>N</var></span></span> = <span class="m-frac"><span class="m-num">∑<var>x<sub>i</sub></var><sup>2</sup></span><span class="m-den"><var>N</var></span></span> − <var>μ</var><sup>2</sup></span></strong></span>
          <span class="eq-line">•&nbsp;<strong>ความแปรปรวนตัวอย่าง (<var>s</var><sup>2</sup>):</strong> <strong><span class="nw"><var>s</var><sup>2</sup> = <span class="m-frac"><span class="m-num">∑(<var>x<sub>i</sub></var> − <span class="m-bar">x</span>)<sup>2</sup></span><span class="m-den"><var>n</var> − 1</span></span> = <span class="m-frac"><span class="m-num">∑<var>x<sub>i</sub></var><sup>2</sup> − <var>n</var><span class="m-bar">x</span><sup>2</sup></span><span class="m-den"><var>n</var> − 1</span></span></span></strong> (ตัวหารคือ <span class="nw"><var>n</var> − 1</span>)</span>
          <span class="eq-line">•&nbsp;<strong>ส่วนเบี่ยงเบนมาตรฐาน (SD):</strong> ประชากร <span class="nw"><var>σ</var> = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>σ</var><sup>2</sup></span></span></span> | ตัวอย่าง <span class="nw"><var>s</var> = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>s</var><sup>2</sup></span></span></span></span>
          <span class="eq-line">•&nbsp;<strong>สัมประสิทธิ์การแปรผัน (CV):</strong> <strong><span class="nw">CV = <span class="m-frac"><span class="m-num"><var>σ</var></span><span class="m-den">|<var>μ</var>|</span></span></span></strong> หรือ <strong><span class="nw"><span class="m-frac"><span class="m-num"><var>s</var></span><span class="m-den">|<span class="m-bar">x</span>|</span></span></span></strong> (หรือ ×100%) ใช้เทียบข้อมูลต่างหน่วย/ค่าเฉลี่ยต่างกันมาก (CV น้อย ⇒ สม่ำเสมอกว่า)</span>
        </div>
      </div>

      <!-- Box 4 -->
      <div class="mini-card">
        <h5>4. สมบัติเชิงเส้น ค่ามาตรฐาน และความสัมพันธ์ค่ากลางกับความเบ้</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>แปลงเชิงเส้น (<span class="nw"><var>y<sub>i</sub></var> = <var>ax<sub>i</sub></var> + <var>b</var></span>) — ค่ากลาง &amp; ตำแหน่งเปลี่ยนหมด:</strong> <strong><span class="nw"><span class="m-bar">y</span> = <var>a</var><span class="m-bar">x</span> + <var>b</var></span></strong> | <span class="nw">Med<sub><var>y</var></sub> = <var>a</var>Med<sub><var>x</var></sub> + <var>b</var></span> (ระวังถ้า <span class="nw"><var>a</var> &lt; 0</span> ลำดับ <var>Q</var><sub>1</sub>, <var>Q</var><sub>3</sub> สลับฝั่ง)</span>
          <span class="eq-line">•&nbsp;<strong>แปลงเชิงเส้น — ค่าวัดการกระจาย (ค่า <span class="nw">+<var>b</var></span> หายไป):</strong> <strong><span class="nw"><var>s<sub>y</sub></var> = |<var>a</var>|<var>s<sub>x</sub></var></span></strong> | <strong><span class="nw"><var>s<sub>y</sub></var><sup>2</sup> = <var>a</var><sup>2</sup><var>s<sub>x</sub></var><sup>2</sup></span></strong> | <span class="nw"><var>R<sub>y</sub></var> = |<var>a</var>|<var>R<sub>x</sub></var></span> | <span class="nw"><var>IQR<sub>y</sub></var> = |<var>a</var>|<var>IQR<sub>x</sub></var></span></span>
          <span class="eq-line">•&nbsp;<strong>ค่ามาตรฐาน (<var>z</var>-score):</strong> <strong><span class="nw"><var>z<sub>i</sub></var> = <span class="m-frac"><span class="m-num"><var>x<sub>i</sub></var> − <var>μ</var></span><span class="m-den"><var>σ</var></span></span></span></strong> หรือ <span class="nw"><span class="m-frac compact"><span class="m-num"><var>x<sub>i</sub></var> − <span class="m-bar">x</span></span><span class="m-den"><var>s</var></span></span></span> โดยมีสมบัติสำคัญคือ <strong><span class="nw">∑<var>z<sub>i</sub></var> = 0</span></strong> และ <strong><span class="nw"><span class="m-bar">z</span> = 0</span></strong> เสมอ</span>
          <span class="eq-line">•&nbsp;<strong>ความเบ้กับค่ากลาง:</strong> สมมาตร (<span class="nw"><span class="m-bar">x</span> = Med = Mode</span>) | เบ้ขวา (<span class="nw"><span class="m-bar">x</span> &gt; Med &gt; Mode</span>) | เบ้ซ้าย (<span class="nw"><span class="m-bar">x</span> &lt; Med &lt; Mode</span>)</span>
        </div>
      </div>
    </div>

    <div class="callout warn">
      <strong>4 จุดหลอกที่ออกสอบบ่อยที่สุดในบทสถิติ (สสวท. 2560 &amp; A-Level):</strong>
      <span class="callout-item">•&nbsp;<strong>เห็นตัวเลขแล้วเผลอตอบ “ข้อมูลเชิงปริมาณ” และสับสนพารามิเตอร์กับค่าสถิติ:</strong> รหัสไปรษณีย์, เบอร์เสื้อนักกีฬา, เลขบัตรประชาชน, เบอร์โทรศัพท์ เป็น <strong>ข้อมูลเชิงคุณภาพ</strong> (ใช้ระบุกลุ่มเท่านั้น บวก–หาค่าเฉลี่ยไม่มีความหมาย) ส่วนพารามิเตอร์คิดจาก <strong>ประชากร</strong> และค่าสถิติคิดจาก <strong>ตัวอย่าง</strong></span>
      <span class="callout-item">•&nbsp;<strong>หาร <span class="mono">N</span> กับหาร <span class="mono nw">n − 1</span> สลับกัน และเขียนสูตรลัด <span class="mono nw">s²</span> ผิด:</strong> โจทย์กลุ่มตัวอย่างต้องหาร <span class="mono nw">n − 1</span> และสูตรลัดต้องเป็น <span class="mono nw"><span class="m-frac compact"><span class="m-num">∑<var>x<sub>i</sub></var><sup>2</sup> − <var>n</var><span class="m-bar">x</span><sup>2</sup></span><span class="m-den"><var>n</var> − 1</span></span></span> (ห้ามแยกตัวส่วนเป็น <span class="mono nw"><span class="m-frac compact"><span class="m-num">∑<var>x<sub>i</sub></var><sup>2</sup></span><span class="m-den"><var>n</var> − 1</span></span> − <span class="m-bar">x</span><sup>2</sup></span>)</span>
      <span class="callout-item">•&nbsp;<strong>ลืมเรียงข้อมูลก่อนหา <span class="mono nw">Med, Q<sub>r</sub>, P<sub>r</sub></span> และใช้สูตรเก่า <span class="mono nw"><span class="m-frac compact"><span class="m-num"><var>rn</var></span><span class="m-den">100</span></span></span>:</strong> ข้อมูลไม่แจกแจงความถี่ สสวท. 2560 ใช้ <span class="mono nw">n + 1</span> เสมอ คือ <span class="mono nw"><span class="m-frac compact"><span class="m-num"><var>r</var>(<var>n</var> + 1)</span><span class="m-den">4</span></span></span> และ <span class="mono nw"><span class="m-frac compact"><span class="m-num"><var>r</var>(<var>n</var> + 1)</span><span class="m-den">100</span></span></span> แล้วเทียบบัญญัติไตรยางศ์ส่วนทศนิยม</span>
      <span class="callout-item">•&nbsp;<strong>บวกค่าคงตัว <span class="mono nw">+b</span> ใส่ <span class="mono nw">SD/พิสัย</span> และใช้ <span class="mono">σ</span> เทียบข้อมูลคนละหน่วย:</strong> การบวกคะแนนให้ทุกคนเท่ากัน (+5 คะแนน) ไม่ทำให้ <span class="mono nw">σ, s, R, IQR</span> เปลี่ยนเลย และหากเทียบความสม่ำเสมอของข้อมูลต่างหน่วย (เช่น น้ำหนัก vs ส่วนสูง) ต้องใช้ <strong>สัมประสิทธิ์การแปรผัน (CV)</strong></span>
    </div>
  </section>

  <!-- SECTION 15.2 -->
  <section class="card" id="sec-ch15-table">
    <div class="section-title">
      <div class="section-num">15.2</div>
      <h3>ตารางเทียบประชากร vs ตัวอย่าง เกณฑ์เลือกค่าสถิติ และผลของการแปลงเชิงเส้น</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>รายการเปรียบเทียบ</th>
            <th>ประชากร (Population — พารามิเตอร์)</th>
            <th>ตัวอย่าง (Sample — ค่าสถิติ)</th>
            <th>เกณฑ์เลือกใช้ค่ากลาง &amp; การกระจายในโจทย์จริง</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>จำนวนข้อมูล / ค่าเฉลี่ย</strong></td>
            <td class="mono"><span class="nw"><var>N</var></span> | <span class="nw"><var>μ</var> = <span class="m-frac compact"><span class="m-num">∑<var>x<sub>i</sub></var></span><span class="m-den"><var>N</var></span></span></span></td>
            <td class="mono"><span class="nw"><var>n</var></span> | <span class="nw"><span class="m-bar">x</span> = <span class="m-frac compact"><span class="m-num">∑<var>x<sub>i</sub></var></span><span class="m-den"><var>n</var></span></span></span></td>
            <td><strong>ข้อมูลสมมาตร ไม่มีค่านอกเกณฑ์:</strong> ใช้ <strong>ค่าเฉลี่ย</strong> คู่กับ <strong>SD</strong> (ดีที่สุดเพราะใช้ข้อมูลทุกตัว)</td>
          </tr>
          <tr>
            <td><strong>ความแปรปรวน</strong></td>
            <td class="mono"><span class="nw"><var>σ</var><sup>2</sup> = <span class="m-frac compact"><span class="m-num">∑(<var>x<sub>i</sub></var>−<var>μ</var>)<sup>2</sup></span><span class="m-den"><var>N</var></span></span></span></td>
            <td class="mono"><span class="nw"><var>s</var><sup>2</sup> = <span class="m-frac compact"><span class="m-num">∑(<var>x<sub>i</sub></var>−<span class="m-bar">x</span>)<sup>2</sup></span><span class="m-den"><var>n</var>−1</span></span></span></td>
            <td><strong>ข้อมูลเบ้มาก หรือมีค่านอกเกณฑ์:</strong> ใช้ <strong>มัธยฐาน</strong> คู่กับ <strong>IQR</strong> (ไม่ถูกค่าสุดโต่งดึง)</td>
          </tr>
          <tr>
            <td><strong>ส่วนเบี่ยงเบนมาตรฐาน</strong></td>
            <td class="mono"><span class="nw"><var>σ</var> = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>σ</var><sup>2</sup></span></span></span></td>
            <td class="mono"><span class="nw"><var>s</var> = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>s</var><sup>2</sup></span></span></span></td>
            <td><strong>ข้อมูลเชิงคุณภาพ (เช่น สี, ยี่ห้อ):</strong> ใช้ <strong>ฐานนิยม</strong> เท่านั้น (หาค่าเฉลี่ยและมัธยฐานไม่ได้)</td>
          </tr>
          <tr>
            <td><strong>สัมประสิทธิ์การแปรผัน</strong></td>
            <td class="mono"><span class="nw">CV = <span class="m-frac compact"><span class="m-num"><var>σ</var></span><span class="m-den">|<var>μ</var>|</span></span></span></td>
            <td class="mono"><span class="nw">CV = <span class="m-frac compact"><span class="m-num"><var>s</var></span><span class="m-den">|<span class="m-bar">x</span>|</span></span></span></td>
            <td><strong>เทียบข้อมูลต่างหน่วย หรือค่าเฉลี่ยต่างกันมาก:</strong> ใช้ <strong>CV</strong> (ค่าน้อยกว่า = เกาะกลุ่มกว่า)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead>
          <tr>
            <th>ค่าสถิติของข้อมูลเดิม (<var>x<sub>i</sub></var>)</th>
            <th>กรณีบวกคงตัวเท่านั้น (<span class="nw"><var>y<sub>i</sub></var> = <var>x<sub>i</sub></var> + <var>b</var></span>)</th>
            <th>กรณีแปลงเชิงเส้น (<span class="nw"><var>y<sub>i</sub></var> = <var>ax<sub>i</sub></var> + <var>b</var></span>, <span class="nw"><var>a</var> ≠ 0</span>)</th>
            <th>ข้อควรระวังในการทำโจทย์</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ค่าเฉลี่ย (<span class="m-bar">x</span>) / มัธยฐาน / ฐานนิยม</strong></td>
            <td class="mono"><span class="nw">เดิม + <var>b</var></span></td>
            <td class="mono"><span class="nw"><var>a</var>(เดิม) + <var>b</var></span></td>
            <td>เปลี่ยนตามสูตรตรงๆ ทั้งคูณ <var>a</var> และบวก <var>b</var></td>
          </tr>
          <tr>
            <td><strong>ควอร์ไทล์ (<var>Q</var><sub>1</sub>, <var>Q</var><sub>3</sub>) &amp; เปอร์เซ็นไทล์</strong></td>
            <td class="mono"><span class="nw"><var>Q<sub>r</sub></var> + <var>b</var></span></td>
            <td class="mono"><span class="nw"><var>aQ<sub>r</sub></var> + <var>b</var></span> (เมื่อ <span class="nw"><var>a</var> &gt; 0</span>)</td>
            <td>ถ้า <span class="mono nw"><var>a</var> &lt; 0</span> ข้อมูลจะเรียงกลับหัว (<span class="mono nw"><var>Q</var><sub>1</sub></span> ใหม่ได้จาก <span class="mono nw"><var>aQ</var><sub>3</sub>+<var>b</var></span>)</td>
          </tr>
          <tr>
            <td><strong>พิสัย (<var>R</var>), <var>IQR</var>, ส่วนเบี่ยงเบน (<var>σ</var>, <var>s</var>)</strong></td>
            <td><span class="pill green">เท่าเดิมเป๊ะ</span></td>
            <td class="mono"><span class="nw">|<var>a</var>| × (เดิม)</span></td>
            <td>ใส่ค่าสัมบูรณ์ <span class="mono nw">|<var>a</var>|</span> เสมอ เพราะการกระจายติดลบไม่ได้</td>
          </tr>
          <tr>
            <td><strong>ความแปรปรวน (<var>σ</var><sup>2</sup>, <var>s</var><sup>2</sup>)</strong></td>
            <td><span class="pill green">เท่าเดิมเป๊ะ</span></td>
            <td class="mono"><span class="nw"><var>a</var><sup>2</sup> × (เดิม)</span></td>
            <td>ยกกำลังสองที่ตัวคูณ <var>a</var> ด้วยทุกครั้ง (ลืมยกกำลังสองผิดบ่อยมาก)</td>
          </tr>
          <tr>
            <td><strong>สัมประสิทธิ์การแปรผัน (CV)</strong></td>
            <td class="mono"><span class="nw"><span class="m-frac compact"><span class="m-num"><var>s<sub>x</sub></var></span><span class="m-den">|<span class="m-bar">x</span> + <var>b</var>|</span></span></span> (เปลี่ยน!)</td>
            <td class="mono"><span class="nw"><span class="m-frac compact"><span class="m-num">|<var>a</var>|<var>s<sub>x</sub></var></span><span class="m-den">|<var>a</var><span class="m-bar">x</span> + <var>b</var>|</span></span></span></td>
            <td><strong>คงเดิมเฉพาะเมื่อ <span class="mono nw"><var>b</var> = 0</span></strong> (คูณสเกลอย่างเดียวเช่นแปลงหน่วย)</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 15.3 -->
  <section class="card" id="sec-ch15-cases">
    <div class="section-title">
      <div class="section-num">15.3</div>
      <h3>แผนภาพเทคนิคทำโจทย์ 4 กรณีออกสอบบ่อย</h3>
    </div>
    <p>รวมภาพอ่านแผนภาพกล่องและรั้วค่านอกเกณฑ์ เทียบความเบ้กับรูปทรง Box Plot หลักการเทียบข้อมูลด้วย SD กับ CV และภาพจำการแปลงเชิงเส้น</p>

    <div class="decomp-grid">
      <!-- Case 1: Box Plot & Outlier Fences -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">เทคนิคที่ 1</span> แผนภาพกล่อง (Box Plot) และรั้วตรวจสอบค่านอกเกณฑ์</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพกล่องแสดงสัดส่วน 25 เปอร์เซ็นต์ทั้ง 4 ช่วง พิสัยระหว่างควอร์ไทล์ และรั้วตรวจสอบค่านอกเกณฑ์">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <rect x="14" y="14" width="312" height="162" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
              <text x="170" y="29" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1e3a8a">องค์ประกอบแผนภาพกล่อง (Box Plot) &amp; รั้วค่านอกเกณฑ์</text>

              <!-- Outlier Fence Lines -->
              <line x1="42" y1="42" x2="42" y2="128" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3.5,2.5"/>
              <line x1="278" y1="42" x2="278" y2="128" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3.5,2.5"/>
              <text x="42" y="139" text-anchor="middle" font-size="7.4" font-weight="700" fill="#dc2626">Q₁−1.5IQR</text>
              <text x="278" y="139" text-anchor="middle" font-size="7.4" font-weight="700" fill="#dc2626">Q₃+1.5IQR</text>

              <!-- Whisker Left (xmin = 68 to Q1 = 114) -->
              <line x1="68" y1="84" x2="114" y2="84" stroke="#1d4ed8" stroke-width="2"/>
              <line x1="68" y1="72" x2="68" y2="96" stroke="#1d4ed8" stroke-width="2"/>

              <!-- Box (Q1 = 114 to Q3 = 204, Med Q2 = 152) -->
              <rect x="114" y="64" width="90" height="40" rx="3" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>
              <line x1="152" y1="64" x2="152" y2="104" stroke="#1e3a8a" stroke-width="2.4"/>

              <!-- Whisker Right (Q3 = 204 to max_in = 256) -->
              <line x1="204" y1="84" x2="256" y2="84" stroke="#1d4ed8" stroke-width="2"/>
              <line x1="256" y1="72" x2="256" y2="96" stroke="#1d4ed8" stroke-width="2"/>

              <!-- Outlier Dot at x = 304 -->
              <circle cx="304" cy="84" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/>
              <text x="304" y="72" text-anchor="middle" font-size="7.8" font-weight="700" fill="#dc2626">ค่านอกเกณฑ์</text>
              <text x="304" y="100" text-anchor="middle" font-size="7.4" font-weight="700" fill="#dc2626">(Outlier)</text>

              <!-- 25% labels -->
              <g font-size="8" font-weight="700" fill="#1e40af" text-anchor="middle">
                <text x="91" y="78">25%</text>
                <text x="133" y="88">25%</text>
                <text x="178" y="88">25%</text>
                <text x="230" y="78">25%</text>
              </g>

              <!-- IQR Bracket above box -->
              <path d="M 114 58 L 114 51 L 204 51 L 204 58" fill="none" stroke="#0f766e" stroke-width="1.3"/>
              <text x="159" y="47" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0f766e">IQR = Q₃ − Q₁ (ข้อมูลกลาง 50%)</text>

              <!-- 5-number labels below -->
              <g font-size="8.2" font-weight="700" fill="#1e293b" text-anchor="middle">
                <text x="68" y="114">x_min</text>
                <text x="114" y="116" fill="#1d4ed8">Q₁</text>
                <text x="152" y="116" fill="#1e3a8a">Q₂ (Med)</text>
                <text x="204" y="116" fill="#1d4ed8">Q₃</text>
                <text x="256" y="114">x_max*</text>
              </g>

              <!-- Bottom Note Strip -->
              <rect x="24" y="146" width="292" height="23" rx="5" fill="#ffffff" stroke="#93c5fd" stroke-width="1"/>
              <text x="170" y="161" text-anchor="middle" font-size="8.1" font-weight="700" fill="#1e3a8a">ช่วงที่สั้นกว่า = ข้อมูลกระจุกแน่นกว่า (จำนวนคนทุกช่วงเท่ากันคือ 25%)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line"><strong>จุดหลอกแผนภาพกล่อง:</strong> ช่วงที่ลากเส้นยาวกว่า <strong>ไม่ได้มีข้อมูลเยอะกว่า</strong> ทุกช่วงมีสัดส่วน 25% เท่ากัน แต่ช่วงยาวแปลว่า <strong>กระจายห่างกว่า</strong></span>
          <span class="eq-line">หากมีค่านอกเกณฑ์ ปลายหนวดจะหยุดที่ค่าสูงสุด/ต่ำสุดที่ยังอยู่ในรั้ว แล้วจุดค่านอกเกณฑ์แยกไว้ด้านนอก</span>
        </div>
      </div>

      <!-- Case 2: 3 Skewness Curves + Matching Box Plots -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill green">เทคนิคที่ 2</span> ลักษณะความเบ้ 3 รูปแบบ เทียบตรงกับรูปทรง Box Plot</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพเปรียบเทียบความเบ้ 3 รูปแบบ คือ สมมาตร เบ้ขวา และเบ้ซ้าย คู่กับรูปทรงแผนภาพกล่อง">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Panel 1: Symmetric -->
              <rect x="14" y="14" width="98" height="162" rx="7" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2"/>
              <text x="63" y="28" text-anchor="middle" font-size="8.8" font-weight="700" fill="#166534">สมมาตร</text>
              <path d="M 22 88 C 34 87, 46 46, 63 46 C 80 46, 92 87, 104 88" fill="#bbf7d0" fill-opacity="0.7" stroke="#16a34a" stroke-width="1.6"/>
              <line x1="20" y1="88" x2="106" y2="88" stroke="#475569" stroke-width="1.1"/>
              <line x1="63" y1="46" x2="63" y2="92" stroke="#15803d" stroke-width="1.3" stroke-dasharray="2.5,2"/>
              <text x="63" y="102" text-anchor="middle" font-size="7.6" font-weight="700" fill="#166534">x̄ = Med = Mode</text>
              <!-- Mini Boxplot Symmetric -->
              <line x1="25" y1="130" x2="101" y2="130" stroke="#15803d" stroke-width="1.5"/>
              <line x1="25" y1="124" x2="25" y2="136" stroke="#15803d" stroke-width="1.5"/>
              <line x1="101" y1="124" x2="101" y2="136" stroke="#15803d" stroke-width="1.5"/>
              <rect x="44" y="120" width="38" height="20" rx="2" fill="#86efac" stroke="#15803d" stroke-width="1.4"/>
              <line x1="63" y1="120" x2="63" y2="140" stroke="#14532d" stroke-width="2"/>
              <text x="63" y="156" text-anchor="middle" font-size="7.6" font-weight="600" fill="#334155">Q₂ อยู่กลางกล่อง</text>
              <text x="63" y="168" text-anchor="middle" font-size="7.6" font-weight="600" fill="#334155">หนวดซ้าย–ขวาเท่ากัน</text>

              <!-- Panel 2: Right-Skewed -->
              <rect x="121" y="14" width="98" height="162" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
              <text x="170" y="28" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">เบ้ขวา (หางขวา)</text>
              <path d="M 129 88 C 134 86, 139 46, 148 46 C 158 46, 174 83, 211 88" fill="#bfdbfe" fill-opacity="0.72" stroke="#1d4ed8" stroke-width="1.6"/>
              <line x1="127" y1="88" x2="213" y2="88" stroke="#475569" stroke-width="1.1"/>
              <line x1="148" y1="46" x2="148" y2="91" stroke="#475569" stroke-width="1" stroke-dasharray="2,2"/>
              <line x1="158" y1="58" x2="158" y2="91" stroke="#1d4ed8" stroke-width="1.2"/>
              <line x1="170" y1="71" x2="170" y2="91" stroke="#dc2626" stroke-width="1.2"/>
              <text x="170" y="102" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1d4ed8">Mode &lt; Med &lt; x̄</text>
              <!-- Mini Boxplot Right-Skewed -->
              <line x1="132" y1="130" x2="208" y2="130" stroke="#1d4ed8" stroke-width="1.5"/>
              <line x1="132" y1="124" x2="132" y2="136" stroke="#1d4ed8" stroke-width="1.5"/>
              <line x1="208" y1="124" x2="208" y2="136" stroke="#1d4ed8" stroke-width="1.5"/>
              <rect x="142" y="120" width="38" height="20" rx="2" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.4"/>
              <line x1="154" y1="120" x2="154" y2="140" stroke="#1e3a8a" stroke-width="2"/>
              <text x="170" y="156" text-anchor="middle" font-size="7.6" font-weight="600" fill="#334155">ฝั่งขวายาวกว่าฝั่งซ้าย</text>
              <text x="170" y="168" text-anchor="middle" font-size="7.6" font-weight="600" fill="#dc2626">ค่ามากดึง x̄ ไปขวา</text>

              <!-- Panel 3: Left-Skewed -->
              <rect x="228" y="14" width="98" height="162" rx="7" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.2"/>
              <text x="277" y="28" text-anchor="middle" font-size="8.8" font-weight="700" fill="#b45309">เบ้ซ้าย (หางซ้าย)</text>
              <path d="M 236 88 C 273 83, 289 46, 299 46 C 308 46, 313 86, 318 88" fill="#fde68a" fill-opacity="0.72" stroke="#d97706" stroke-width="1.6"/>
              <line x1="234" y1="88" x2="320" y2="88" stroke="#475569" stroke-width="1.1"/>
              <line x1="277" y1="71" x2="277" y2="91" stroke="#dc2626" stroke-width="1.2"/>
              <line x1="289" y1="58" x2="289" y2="91" stroke="#b45309" stroke-width="1.2"/>
              <line x1="299" y1="46" x2="299" y2="91" stroke="#475569" stroke-width="1" stroke-dasharray="2,2"/>
              <text x="277" y="102" text-anchor="middle" font-size="7.5" font-weight="700" fill="#b45309">x̄ &lt; Med &lt; Mode</text>
              <!-- Mini Boxplot Left-Skewed -->
              <line x1="239" y1="130" x2="315" y2="130" stroke="#b45309" stroke-width="1.5"/>
              <line x1="239" y1="124" x2="239" y2="136" stroke="#b45309" stroke-width="1.5"/>
              <line x1="315" y1="124" x2="315" y2="136" stroke="#b45309" stroke-width="1.5"/>
              <rect x="267" y="120" width="38" height="20" rx="2" fill="#fcd34d" stroke="#b45309" stroke-width="1.4"/>
              <line x1="293" y1="120" x2="293" y2="140" stroke="#78350f" stroke-width="2"/>
              <text x="277" y="156" text-anchor="middle" font-size="7.6" font-weight="600" fill="#334155">ฝั่งซ้ายยาวกว่าฝั่งขวา</text>
              <text x="277" y="168" text-anchor="middle" font-size="7.6" font-weight="600" fill="#dc2626">ค่าน้อยดึง x̄ ไปซ้าย</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line"><strong>ทริกจำลำดับค่ากลาง:</strong> <strong>มัธยฐาน (Med)</strong> อยู่ตรงกลางเสมอ ส่วน <strong>ค่าเฉลี่ย (<span class="m-bar">x</span>)</strong> จะถูกดึงไปฝั่งเดียวกับหางที่ยาว</span>
          <span class="eq-line">ดูจาก Box Plot: ถ้ากล่อง/หนวดฝั่งขวายาวกว่าชัดเจน = <strong>เบ้ขวา</strong> | ถ้าฝั่งซ้ายยาวกว่า = <strong>เบ้ซ้าย</strong></span>
        </div>
      </div>

      <!-- Case 3: SD vs Coefficient of Variation (CV) -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill red">เทคนิคที่ 3</span> เมื่อไรเทียบด้วย SD และเมื่อไรต้องใช้สัมประสิทธิ์การแปรผัน (CV)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพเปรียบเทียบสองชุดข้อมูลที่มีส่วนเบี่ยงเบนมาตรฐานเท่ากันแต่ค่าเฉลี่ยต่างกันมาก จึงต้องใช้สัมประสิทธิ์การแปรผัน CV">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <rect x="14" y="14" width="312" height="162" rx="7" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
              <text x="170" y="29" text-anchor="middle" font-size="9.2" font-weight="700" fill="#991b1b">ตัวอย่าง: SD เท่ากันเป๊ะ (s = 5) แต่ความผันผวนจริงต่างกันลิบลับ!</text>

              <!-- Row A: Small mean -->
              <rect x="24" y="39" width="292" height="48" rx="6" fill="#ffffff" stroke="#fca5a5" stroke-width="1.1"/>
              <text x="34" y="54" font-size="8.6" font-weight="700" fill="#dc2626">ชุด A (ราคาขนม): x̄ = 20 บาท, s = 5 บาท</text>
              <!-- Visual spread bar relative to mean -->
              <rect x="34" y="62" width="160" height="14" rx="4" fill="#fee2e2" stroke="#ef4444" stroke-width="1"/>
              <rect x="74" y="62" width="80" height="14" rx="3" fill="#ef4444" fill-opacity="0.72"/>
              <text x="114" y="72.5" text-anchor="middle" font-size="7.8" font-weight="700" fill="#ffffff">แกว่งถึง ±25%</text>
              <g font-weight="700" fill="#b91c1c">
                <text x="202" y="73" font-size="8.6">CV =</text>
                <text x="240" y="66.5" text-anchor="middle" font-size="8.1">5</text>
                <line x1="229" y1="69.5" x2="251" y2="69.5" stroke="#b91c1c" stroke-width="1.2"/>
                <text x="240" y="79" text-anchor="middle" font-size="8.1">20</text>
                <text x="255" y="73" font-size="8.6">= 25%</text>
              </g>

              <!-- Row B: Large mean -->
              <rect x="24" y="94" width="292" height="48" rx="6" fill="#ffffff" stroke="#86efac" stroke-width="1.1"/>
              <text x="34" y="109" font-size="8.6" font-weight="700" fill="#15803d">ชุด B (ราคาตั๋ว): x̄ = 1,000 บาท, s = 5 บาท</text>
              <!-- Visual narrow spread bar relative to mean -->
              <rect x="34" y="117" width="160" height="14" rx="4" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
              <rect x="109" y="117" width="10" height="14" rx="2" fill="#16a34a"/>
              <g font-weight="700" fill="#166534">
                <text x="202" y="128" font-size="8.6">CV =</text>
                <text x="243" y="121.5" text-anchor="middle" font-size="8.1">5</text>
                <line x1="229" y1="124.5" x2="257" y2="124.5" stroke="#166534" stroke-width="1.2"/>
                <text x="243" y="134" text-anchor="middle" font-size="8.1">1000</text>
                <text x="261" y="128" font-size="8.6">= 0.5%</text>
              </g>
              <text x="148" y="127.5" font-size="7.5" font-weight="700" fill="#166534">นิ่งมาก!</text>

              <!-- Verdict bar -->
              <rect x="24" y="148" width="292" height="22" rx="5" fill="#991b1b"/>
              <text x="170" y="162.5" text-anchor="middle" font-size="8.4" font-weight="700" fill="#ffffff">สรุป: ชุด B เกาะกลุ่ม/สม่ำเสมอกว่ามาก เพราะ CV น้อยกว่า (0.5% &lt; 25%)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ใช้ <strong>SD (<var>σ</var>, <var>s</var>)</strong> เมื่อข้อมูลมี <strong>หน่วยเดียวกันและค่าเฉลี่ยใกล้เคียงกัน</strong> เท่านั้น</span>
          <span class="eq-line">ใช้ <strong>CV (<span class="nw"><span class="m-frac compact"><span class="m-num"><var>s</var></span><span class="m-den">|<span class="m-bar">x</span>|</span></span></span>)</strong> เมื่อข้อมูล <strong>ต่างหน่วย</strong> (เช่น กก. vs ซม.) หรือ <strong>ค่าเฉลี่ยต่างกันมาก</strong> (CV ไม่มีหน่วย จึงเทียบข้ามชุดได้ทันที)</span>
        </div>
      </div>

      <!-- Case 4: Linear Transformation Visual (Shift vs Scale) -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill amber">เทคนิคที่ 4</span> ภาพจำการแปลงเชิงเส้น <span class="nw"><var>y<sub>i</sub></var> = <var>ax<sub>i</sub></var> + <var>b</var></span> (เลื่อนแกน vs ยืด–หดแกน)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพแสดงผลของการบวกค่าคงตัวซึ่งเลื่อนข้อมูลทั้งกลุ่มโดยความกระจายคงเดิม เทียบกับการคูณค่าคงตัวซึ่งยืดความกระจายออกเป็นค่าสัมบูรณ์ของ a เท่า">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Top Panel: Shift (+b) -->
              <rect x="14" y="14" width="312" height="76" rx="7" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.2"/>
              <text x="24" y="29" font-size="8.8" font-weight="700" fill="#92400e">1) บวกค่าคงตัว (+b): แค่ “เลื่อนทั้งกลุ่ม” → ค่าเฉลี่ยขยับ, ความกระจายเท่าเดิม!</text>

              <line x1="26" y1="62" x2="314" y2="62" stroke="#64748b" stroke-width="1.2"/>
              <!-- Original dots (x = 55, 75, 95, 115) width = 60 -->
              <rect x="55" y="54" width="60" height="16" rx="8" fill="#93c5fd" fill-opacity="0.5" stroke="#2563eb" stroke-width="1"/>
              <circle cx="55" cy="62" r="3.5" fill="#1d4ed8"/>
              <circle cx="75" cy="62" r="3.5" fill="#1d4ed8"/>
              <circle cx="95" cy="62" r="3.5" fill="#1d4ed8"/>
              <circle cx="115" cy="62" r="3.5" fill="#1d4ed8"/>
              <text x="85" y="81" text-anchor="middle" font-size="7.8" font-weight="700" fill="#1d4ed8">เดิม (กว้าง sₓ)</text>

              <!-- Shift arrow -->
              <line x1="122" y1="47" x2="184" y2="47" stroke="#d97706" stroke-width="1.6"/>
              <polygon points="184,43.5 192,47 184,50.5" fill="#d97706"/>
              <text x="155" y="43" text-anchor="middle" font-size="8.2" font-weight="700" fill="#b45309">เลื่อน +b</text>

              <!-- Shifted dots (x = 198, 218, 238, 258) width = 60 -->
              <rect x="198" y="54" width="60" height="16" rx="8" fill="#fde68a" fill-opacity="0.7" stroke="#d97706" stroke-width="1.2"/>
              <circle cx="198" cy="62" r="3.5" fill="#b45309"/>
              <circle cx="218" cy="62" r="3.5" fill="#b45309"/>
              <circle cx="238" cy="62" r="3.5" fill="#b45309"/>
              <circle cx="258" cy="62" r="3.5" fill="#b45309"/>
              <text x="228" y="81" text-anchor="middle" font-size="7.8" font-weight="700" fill="#b45309">ใหม่ (กว้างเท่าเดิม sᵧ = sₓ)</text>

              <!-- Bottom Panel: Scale (×a) -->
              <rect x="14" y="96" width="312" height="80" rx="7" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2"/>
              <text x="24" y="111" font-size="8.8" font-weight="700" fill="#166534">2) คูณค่าคงตัว (×a): “ยืด–หดระยะห่าง” → SD ขยาย |a| เท่า, Var ขยาย a² เท่า</text>

              <line x1="26" y1="146" x2="314" y2="146" stroke="#64748b" stroke-width="1.2"/>
              <!-- Original compact cluster (x = 40..88, width = 48) -->
              <rect x="40" y="138" width="48" height="16" rx="8" fill="#93c5fd" fill-opacity="0.5" stroke="#2563eb" stroke-width="1"/>
              <circle cx="40" cy="146" r="3.2" fill="#1d4ed8"/>
              <circle cx="56" cy="146" r="3.2" fill="#1d4ed8"/>
              <circle cx="72" cy="146" r="3.2" fill="#1d4ed8"/>
              <circle cx="88" cy="146" r="3.2" fill="#1d4ed8"/>
              <text x="64" y="166" text-anchor="middle" font-size="7.8" font-weight="700" fill="#1d4ed8">เดิม (sₓ)</text>

              <!-- Scale arrow -->
              <line x1="96" y1="131" x2="148" y2="131" stroke="#15803d" stroke-width="1.6"/>
              <polygon points="148,127.5 156,131 148,134.5" fill="#15803d"/>
              <text x="124" y="126" text-anchor="middle" font-size="8.2" font-weight="700" fill="#166534">คูณ ×2</text>

              <!-- Stretched cluster (x = 166..298, width = 132) -->
              <rect x="166" y="138" width="132" height="16" rx="8" fill="#86efac" fill-opacity="0.55" stroke="#15803d" stroke-width="1.2"/>
              <circle cx="166" cy="146" r="3.5" fill="#15803d"/>
              <circle cx="210" cy="146" r="3.5" fill="#15803d"/>
              <circle cx="254" cy="146" r="3.5" fill="#15803d"/>
              <circle cx="298" cy="146" r="3.5" fill="#15803d"/>
              <text x="232" y="166" text-anchor="middle" font-size="7.8" font-weight="700" fill="#166534">ใหม่ยืดออก (sᵧ = |a|sₓ , sᵧ² = a²sₓ²)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line"><strong>ตัวอย่าง A-Level:</strong> ถ้าครูหักคะแนนทุกคนลง 2 เท่าแล้วบวกเพิ่ม 10 คะแนน (<span class="nw"><var>y<sub>i</sub></var> = −2<var>x<sub>i</sub></var> + 10</span>) จะได้ <span class="nw"><var>s<sub>y</sub></var> = |−2|<var>s<sub>x</sub></var> = 2<var>s<sub>x</sub></var></span> และ <span class="nw"><var>s<sub>y</sub></var><sup>2</sup> = 4<var>s<sub>x</sub></var><sup>2</sup></span></span>
          <span class="eq-line">จำง่ายๆ: <strong>การกระจายสนแค่ “ระยะห่างระหว่างจุด”</strong> บวกคงตัวไม่เปลี่ยนระยะห่าง มีแต่การคูณเท่านั้นที่ยืด–หดระยะห่าง</span>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;
