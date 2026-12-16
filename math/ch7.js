window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch7 = `
<style>
  /* สไตล์เฉพาะสำหรับบทที่ 7: เศษส่วนแนวตั้ง รูทครอบครบ (รองรับเศษส่วนในรูท) และจัดตัดคำภาษาไทย */
  #ch7-view {
    word-break: normal;
    overflow-wrap: break-word;
    line-break: strict;
  }
  #ch7-view .nw {
    white-space: nowrap;
  }
  #ch7-view .formula-box .eq-line {
    display: block;
    line-height: 2.25;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-bottom: 6px;
  }
  #ch7-view .formula-box .eq-line:last-child {
    margin-bottom: 0;
  }
  #ch7-view .decomp-eq .eq-line {
    line-height: 2.05;
  }
  #ch7-view td,
  #ch7-view th {
    line-height: 1.9;
    vertical-align: middle;
  }
  #ch7-view .callout {
    line-height: 2.05;
  }
  #ch7-view .callout .callout-item {
    display: block;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-top: 6px;
  }

  /* เศษส่วนแนวตั้ง */
  #ch7-view .m-frac {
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
  #ch7-view .m-frac > .m-num {
    display: block;
    padding: 0 0.28em 0.14em;
    border-bottom: 1.35px solid currentColor;
    text-align: center;
    text-indent: 0;
  }
  #ch7-view .m-frac > .m-den {
    display: block;
    padding: 0.14em 0.28em 0;
    text-align: center;
    text-indent: 0;
  }

  /* วงเล็บทรงสูงสำหรับครอบเศษส่วนและช่วง */
  #ch7-view .m-paren-tall {
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch7-view .m-paren-tall > .m-p {
    font-size: 1.7em;
    font-weight: 400;
    line-height: 1;
    margin: 0 0.04em;
  }

  /* เครื่องหมายรากที่สองแบบครอบครบส่วน */
  #ch7-view .m-sqrt {
    display: inline-block;
    position: relative;
    padding-left: 0.66em;
    vertical-align: baseline;
    white-space: nowrap;
    text-indent: 0;
    margin: 0 0.06em;
  }
  #ch7-view .m-sqrt.mid {
    vertical-align: middle;
  }
  #ch7-view .m-sqrt-hook {
    position: absolute;
    left: 0;
    top: 0;
    width: 0.68em;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  #ch7-view .m-sqrt-body {
    display: block;
    border-top: 1.4px solid currentColor;
    padding: 0.08em 0.22em 0.02em 0.1em;
    line-height: 1.24;
    text-indent: 0;
  }
  #ch7-view .m-sqrt.mid > .m-sqrt-body {
    padding: 0.16em 0.2em 0.08em 0.1em;
  }
</style>

<div class="chapter-view active" id="ch7-view">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.5 เพิ่มเติม สสวท. (หลักสูตร 2560) • บทที่ 7</span>
    <h2>ฟังก์ชันตรีโกณมิติ — สรุปทบทวนสอบ</h2>
    <p>ตรงตามกรอบเนื้อหาหลักสูตร สสวท. ปรับปรุง 2560: วงกลมหนึ่งหน่วย เอกลักษณ์ กลุ่มสูตรมุม กราฟ ฟังก์ชันตรีโกณมิติผกผัน สมการตรีโกณมิติ กฎของไซน์และกฎของโคไซน์ พร้อมตารางสรุปและแผนภาพช่วยจำ</p>
  </section>

  <!-- SECTION 7.1 -->
  <section class="card" id="sec-ch7-formulas">
    <div class="section-title">
      <div class="section-num">7.1</div>
      <h3>รวมสูตร วงกลมหนึ่งหน่วย เอกลักษณ์ กลุ่มสูตรมุม กราฟ ตัวผกผัน และกฎไซน์–โคไซน์</h3>
    </div>

    <div class="grid-2">
      <!-- Box 1 -->
      <div class="mini-card">
        <h5>1. วงกลมหนึ่งหน่วย เรเดียน เอกลักษณ์พื้นฐาน และโคฟังก์ชัน</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;หน่วยมุมและส่วนโค้ง: <span class="nw"><var>π</var> เรเดียน = 180°</span> และความยาวส่วนโค้ง <span class="nw"><var>s</var> = <var>rθ</var></span> (เมื่อ <var>θ</var> เป็นเรเดียน)</span>
          <span class="eq-line">•&nbsp;นิยามบนวงกลมหนึ่งหน่วย: <span class="nw"><var>P</var>(<var>θ</var>) = (cos <var>θ</var>, sin <var>θ</var>)</span>, <span class="nw">tan <var>θ</var> = <span class="m-frac"><span class="m-num">sin <var>θ</var></span><span class="m-den">cos <var>θ</var></span></span></span>, <span class="nw">cot <var>θ</var> = <span class="m-frac"><span class="m-num">cos <var>θ</var></span><span class="m-den">sin <var>θ</var></span></span></span>, <span class="nw">sec <var>θ</var> = <span class="m-frac"><span class="m-num">1</span><span class="m-den">cos <var>θ</var></span></span></span>, <span class="nw">csc <var>θ</var> = <span class="m-frac"><span class="m-num">1</span><span class="m-den">sin <var>θ</var></span></span></span></span>
          <span class="eq-line">•&nbsp;เอกลักษณ์พีทาโกรัส: <span class="nw">sin<sup>2</sup><var>θ</var> + cos<sup>2</sup><var>θ</var> = 1</span>, <span class="nw">1 + tan<sup>2</sup><var>θ</var> = sec<sup>2</sup><var>θ</var></span>, <span class="nw">1 + cot<sup>2</sup><var>θ</var> = csc<sup>2</sup><var>θ</var></span></span>
          <span class="eq-line">•&nbsp;มุมติดลบ: <span class="nw">sin(−<var>θ</var>) = −sin <var>θ</var></span>, <span class="nw">cos(−<var>θ</var>) = cos <var>θ</var></span>, <span class="nw">tan(−<var>θ</var>) = −tan <var>θ</var></span></span>
          <span class="eq-line">•&nbsp;โคฟังก์ชัน: <span class="nw">sin<span class="m-paren-tall"><span class="m-p">(</span><span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span> − <var>θ</var><span class="m-p">)</span></span> = cos <var>θ</var></span>, <span class="nw">cos<span class="m-paren-tall"><span class="m-p">(</span><span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span> − <var>θ</var><span class="m-p">)</span></span> = sin <var>θ</var></span>, <span class="nw">tan<span class="m-paren-tall"><span class="m-p">(</span><span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span> − <var>θ</var><span class="m-p">)</span></span> = cot <var>θ</var></span></span>
        </div>
      </div>

      <!-- Box 2 -->
      <div class="mini-card">
        <h5>2. ผลบวก–ผลต่าง มุมสองเท่า–สามเท่า ครึ่งมุม และแปลงผลคูณ–ผลบวก</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;ผลบวก–ผลต่าง: <span class="nw">sin(<var>A</var> ± <var>B</var>) = sin <var>A</var> cos <var>B</var> ± cos <var>A</var> sin <var>B</var></span> | <span class="nw">cos(<var>A</var> ± <var>B</var>) = cos <var>A</var> cos <var>B</var> ∓ sin <var>A</var> sin <var>B</var></span> | <span class="nw">tan(<var>A</var> ± <var>B</var>) = <span class="m-frac"><span class="m-num">tan <var>A</var> ± tan <var>B</var></span><span class="m-den">1 ∓ tan <var>A</var> tan <var>B</var></span></span></span></span>
          <span class="eq-line">•&nbsp;มุมสองเท่า (<span class="nw">2<var>A</var></span>): <span class="nw">sin 2<var>A</var> = 2 sin <var>A</var> cos <var>A</var> = <span class="m-frac"><span class="m-num">2 tan <var>A</var></span><span class="m-den">1 + tan<sup>2</sup><var>A</var></span></span></span> | <span class="nw">cos 2<var>A</var> = cos<sup>2</sup><var>A</var> − sin<sup>2</sup><var>A</var> = 2 cos<sup>2</sup><var>A</var> − 1 = 1 − 2 sin<sup>2</sup><var>A</var></span> | <span class="nw">tan 2<var>A</var> = <span class="m-frac"><span class="m-num">2 tan <var>A</var></span><span class="m-den">1 − tan<sup>2</sup><var>A</var></span></span></span></span>
          <span class="eq-line">•&nbsp;มุมสามเท่าและครึ่งมุม: <span class="nw">sin 3<var>A</var> = 3 sin <var>A</var> − 4 sin<sup>3</sup><var>A</var></span>, <span class="nw">cos 3<var>A</var> = 4 cos<sup>3</sup><var>A</var> − 3 cos <var>A</var></span> | <span class="nw">sin <span class="m-frac"><span class="m-num"><var>A</var></span><span class="m-den">2</span></span> = ±<span class="m-sqrt mid"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><span class="m-frac"><span class="m-num">1 − cos <var>A</var></span><span class="m-den">2</span></span></span></span></span>, <span class="nw">cos <span class="m-frac"><span class="m-num"><var>A</var></span><span class="m-den">2</span></span> = ±<span class="m-sqrt mid"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><span class="m-frac"><span class="m-num">1 + cos <var>A</var></span><span class="m-den">2</span></span></span></span></span></span>
          <span class="eq-line">•&nbsp;คูณเป็นบวก: <span class="nw">2 sin <var>A</var> cos <var>B</var> = sin(<var>A</var>+<var>B</var>) + sin(<var>A</var>−<var>B</var>)</span> | <span class="nw">2 cos <var>A</var> sin <var>B</var> = sin(<var>A</var>+<var>B</var>) − sin(<var>A</var>−<var>B</var>)</span> | <span class="nw">2 cos <var>A</var> cos <var>B</var> = cos(<var>A</var>+<var>B</var>) + cos(<var>A</var>−<var>B</var>)</span> | <span class="nw">−2 sin <var>A</var> sin <var>B</var> = cos(<var>A</var>+<var>B</var>) − cos(<var>A</var>−<var>B</var>)</span></span>
          <span class="eq-line">•&nbsp;บวกเป็นคูณ: <span class="nw">sin <var>X</var> + sin <var>Y</var> = 2 sin<span class="m-frac"><span class="m-num"><var>X</var>+<var>Y</var></span><span class="m-den">2</span></span> cos<span class="m-frac"><span class="m-num"><var>X</var>−<var>Y</var></span><span class="m-den">2</span></span></span> | <span class="nw">sin <var>X</var> − sin <var>Y</var> = 2 cos<span class="m-frac"><span class="m-num"><var>X</var>+<var>Y</var></span><span class="m-den">2</span></span> sin<span class="m-frac"><span class="m-num"><var>X</var>−<var>Y</var></span><span class="m-den">2</span></span></span> | <span class="nw">cos <var>X</var> + cos <var>Y</var> = 2 cos<span class="m-frac"><span class="m-num"><var>X</var>+<var>Y</var></span><span class="m-den">2</span></span> cos<span class="m-frac"><span class="m-num"><var>X</var>−<var>Y</var></span><span class="m-den">2</span></span></span> | <span class="nw">cos <var>X</var> − cos <var>Y</var> = −2 sin<span class="m-frac"><span class="m-num"><var>X</var>+<var>Y</var></span><span class="m-den">2</span></span> sin<span class="m-frac"><span class="m-num"><var>X</var>−<var>Y</var></span><span class="m-den">2</span></span></span></span>
        </div>
      </div>

      <!-- Box 3 -->
      <div class="mini-card">
        <h5>3. กราฟ ฟังก์ชันผกผัน (arcsin, arccos, arctan) และสมการตรีโกณมิติ</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;กราฟ <span class="nw"><var>y</var> = <var>a</var> sin(<var>bx</var> + <var>c</var>) + <var>d</var></span> และ <span class="nw"><var>y</var> = <var>a</var> cos(<var>bx</var> + <var>c</var>) + <var>d</var></span>: แอมพลิจูด <span class="nw">= |<var>a</var>|</span>, คาบ <span class="nw"><var>T</var> = <span class="m-frac"><span class="m-num">2<var>π</var></span><span class="m-den">|<var>b</var>|</span></span></span>, เรนจ์ <span class="nw">[<var>d</var> − |<var>a</var>|, <var>d</var> + |<var>a</var>|]</span></span>
          <span class="eq-line">•&nbsp;กราฟ <span class="nw"><var>y</var> = <var>a</var> tan(<var>bx</var>)</span>: คาบ <span class="nw"><var>T</var> = <span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">|<var>b</var>|</span></span></span> (ไม่มีแอมพลิจูด และเรนจ์คือ ℝ)</span>
          <span class="eq-line">•&nbsp;ตัวผกผัน 3 ตัวหลัก: <span class="nw"><var>y</var> = arcsin <var>x</var> ⇔ sin <var>y</var> = <var>x</var></span> (<span class="nw"><var>y</var> ∈ <span class="m-paren-tall"><span class="m-p">[</span>−<span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span>, <span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span><span class="m-p">]</span></span></span>) | <span class="nw"><var>y</var> = arccos <var>x</var> ⇔ cos <var>y</var> = <var>x</var></span> (<span class="nw"><var>y</var> ∈ [0, <var>π</var>]</span>) | <span class="nw"><var>y</var> = arctan <var>x</var> ⇔ tan <var>y</var> = <var>x</var></span> (<span class="nw"><var>y</var> ∈ <span class="m-paren-tall"><span class="m-p">(</span>−<span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span>, <span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span><span class="m-p">)</span></span></span>)</span>
          <span class="eq-line">•&nbsp;แก้สมการตรีโกณมิติ: จัดรูปให้เป็นฟังก์ชันเดียวหรือย้ายข้างดึงตัวร่วมแยกตัวประกอบ เก็บคำตอบทุกจตุภาคตามช่วงที่กำหนด และตรวจตัวส่วน <span class="nw">≠ 0</span></span>
        </div>
      </div>

      <!-- Box 4 -->
      <div class="mini-card">
        <h5>4. กฎของไซน์ กฎของโคไซน์ และการประยุกต์รูปสามเหลี่ยม</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;กฎของไซน์ (Law of Sines): <span class="nw"><span class="m-frac"><span class="m-num">sin <var>A</var></span><span class="m-den"><var>a</var></span></span> = <span class="m-frac"><span class="m-num">sin <var>B</var></span><span class="m-den"><var>b</var></span></span> = <span class="m-frac"><span class="m-num">sin <var>C</var></span><span class="m-den"><var>c</var></span></span></span></span>
          <span class="eq-line">•&nbsp;กฎของโคไซน์ (Law of Cosines): <span class="nw"><var>a</var><sup>2</sup> = <var>b</var><sup>2</sup> + <var>c</var><sup>2</sup> − 2<var>bc</var> cos <var>A</var></span> (และจัดรูปเดียวกันสำหรับด้าน <var>b</var>, <var>c</var>)</span>
          <span class="eq-line">•&nbsp;รูปหาค่ามุมเมื่อรู้ครบ 3 ด้าน: <span class="nw">cos <var>A</var> = <span class="m-frac"><span class="m-num"><var>b</var><sup>2</sup> + <var>c</var><sup>2</sup> − <var>a</var><sup>2</sup></span><span class="m-den">2<var>bc</var></span></span></span></span>
          <span class="eq-line">•&nbsp;พื้นที่สามเหลี่ยม <var>ABC</var>: <span class="nw">พื้นที่ = <span class="m-frac"><span class="m-num">1</span><span class="m-den">2</span></span><var>ab</var> sin <var>C</var> = <span class="m-frac"><span class="m-num">1</span><span class="m-den">2</span></span><var>bc</var> sin <var>A</var> = <span class="m-frac"><span class="m-num">1</span><span class="m-den">2</span></span><var>ca</var> sin <var>B</var></span></span>
        </div>
      </div>
    </div>

    <div class="callout warn">
      <strong>3 จุดหลอกที่ออกสอบบ่อยที่สุดในบทฟังก์ชันตรีโกณมิติ (สสวท. 2560):</strong>
      <span class="callout-item">•&nbsp;<strong>ลืมคุมเรนจ์ของ <span class="mono">arcsin, arccos, arctan</span>:</strong> เช่น <span class="mono nw">arcsin<span class="m-paren-tall"><span class="m-p">(</span>sin <span class="m-frac"><span class="m-num">5<var>π</var></span><span class="m-den">6</span></span><span class="m-p">)</span></span> ≠ <span class="m-frac"><span class="m-num">5<var>π</var></span><span class="m-den">6</span></span></span> แต่ต้องตอบ <span class="mono nw"><span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">6</span></span></span> เพราะเรนจ์ของ <span class="mono">arcsin</span> อยู่ในช่วง <span class="mono nw"><span class="m-paren-tall"><span class="m-p">[</span>−<span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span>, <span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span><span class="m-p">]</span></span></span> เท่านั้น</span>
      <span class="callout-item">•&nbsp;<strong>หารตัดฟังก์ชันทิ้งในสมการตรีโกณมิติ:</strong> เช่น <span class="mono nw">sin <var>x</var> cos <var>x</var> = sin <var>x</var></span> ห้ามหาร <span class="mono nw">sin <var>x</var></span> ทิ้งเพราะคำตอบจาก <span class="mono nw">sin <var>x</var> = 0</span> จะหายไป ต้องย้ายข้างดึงตัวร่วมเป็น <span class="mono nw">sin <var>x</var>(cos <var>x</var> − 1) = 0</span></span>
      <span class="callout-item">•&nbsp;<strong>จำสลับเครื่องหมายในสูตรโคไซน์:</strong> <span class="mono nw">cos(<var>A</var> + <var>B</var>)</span> ตรงกลางเป็นเครื่องหมาย <strong>ลบ</strong> และ <span class="mono nw">cos <var>X</var> − cos <var>Y</var> = −2 sin<span class="m-frac"><span class="m-num"><var>X</var>+<var>Y</var></span><span class="m-den">2</span></span> sin<span class="m-frac"><span class="m-num"><var>X</var>−<var>Y</var></span><span class="m-den">2</span></span></span> มักเผลอลืมเครื่องหมายลบด้านหน้า</span>
    </div>
  </section>

  <!-- SECTION 7.2 -->
  <section class="card" id="sec-ch7-table">
    <div class="section-title">
      <div class="section-num">7.2</div>
      <h3>ตารางค่ามุมพื้นฐาน และตารางสรุปโดเมน–เรนจ์ของฟังก์ชันผกผัน 3 ตัวหลัก</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>มุม <var>θ</var> (องศา / เรเดียน)</th>
            <th>0° (<span class="nw">0</span>)</th>
            <th>30° (<span class="nw"><span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">6</span></span></span>)</th>
            <th>45° (<span class="nw"><span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">4</span></span></span>)</th>
            <th>60° (<span class="nw"><span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">3</span></span></span>)</th>
            <th>90° (<span class="nw"><span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span></span>)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>sin <var>θ</var></strong></td>
            <td class="mono">0</td>
            <td class="mono"><span class="m-frac"><span class="m-num">1</span><span class="m-den">2</span></span></td>
            <td class="mono"><span class="m-frac"><span class="m-num"><span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body">2</span></span></span><span class="m-den">2</span></span></td>
            <td class="mono"><span class="m-frac"><span class="m-num"><span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body">3</span></span></span><span class="m-den">2</span></span></td>
            <td class="mono">1</td>
          </tr>
          <tr>
            <td><strong>cos <var>θ</var></strong></td>
            <td class="mono">1</td>
            <td class="mono"><span class="m-frac"><span class="m-num"><span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body">3</span></span></span><span class="m-den">2</span></span></td>
            <td class="mono"><span class="m-frac"><span class="m-num"><span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body">2</span></span></span><span class="m-den">2</span></span></td>
            <td class="mono"><span class="m-frac"><span class="m-num">1</span><span class="m-den">2</span></span></td>
            <td class="mono">0</td>
          </tr>
          <tr>
            <td><strong>tan <var>θ</var></strong></td>
            <td class="mono">0</td>
            <td class="mono"><span class="m-frac"><span class="m-num"><span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body">3</span></span></span><span class="m-den">3</span></span></td>
            <td class="mono">1</td>
            <td class="mono"><span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body">3</span></span></td>
            <td>ไม่นิยาม</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead>
          <tr>
            <th>ฟังก์ชันผกผัน</th>
            <th>โดเมน (<var>x</var>)</th>
            <th>เรนจ์ (<var>y</var>)</th>
            <th>จตุภาคคำตอบ (<var>x</var> &gt; 0 / <var>x</var> &lt; 0)</th>
            <th>สมบัติเมื่อค่าข้างในติดลบ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="mono"><strong>arcsin <var>x</var></strong></td>
            <td class="mono"><span class="nw">[−1, 1]</span></td>
            <td class="mono"><span class="nw"><span class="m-paren-tall"><span class="m-p">[</span>−<span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span>, <span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span><span class="m-p">]</span></span></span></td>
            <td><span class="pill blue">Q1</span> / <span class="pill red">Q4 (มุมลบ)</span></td>
            <td class="mono"><span class="nw">arcsin(−<var>x</var>) = −arcsin <var>x</var></span></td>
          </tr>
          <tr>
            <td class="mono"><strong>arccos <var>x</var></strong></td>
            <td class="mono"><span class="nw">[−1, 1]</span></td>
            <td class="mono"><span class="nw">[0, <var>π</var>]</span></td>
            <td><span class="pill blue">Q1</span> / <span class="pill green">Q2 (มุมป้าน)</span></td>
            <td class="mono"><span class="nw">arccos(−<var>x</var>) = <var>π</var> − arccos <var>x</var></span></td>
          </tr>
          <tr>
            <td class="mono"><strong>arctan <var>x</var></strong></td>
            <td class="mono">ℝ</td>
            <td class="mono"><span class="nw"><span class="m-paren-tall"><span class="m-p">(</span>−<span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span>, <span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span><span class="m-p">)</span></span></span></td>
            <td><span class="pill blue">Q1</span> / <span class="pill red">Q4 (มุมลบ)</span></td>
            <td class="mono"><span class="nw">arctan(−<var>x</var>) = −arctan <var>x</var></span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 7.3 -->
  <section class="card" id="sec-ch7-cases">
    <div class="section-title">
      <div class="section-num">7.3</div>
      <h3>แผนภาพเทคนิคทำโจทย์ 4 กรณีออกสอบบ่อย</h3>
    </div>
    <p>รวมภาพวงกลมหนึ่งหน่วยและกฎเครื่องหมาย 4 จตุภาค กราฟไซน์–โคไซน์ ช่วงจตุภาคของตัวผกผัน และผังเลือกใช้กฎไซน์กับกฎโคไซน์</p>

    <div class="decomp-grid">
      <!-- Case 1: Unit Circle & ASTC -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">เทคนิคที่ 1</span> วงกลมหนึ่งหน่วยและกฎเครื่องหมาย 4 จตุภาค (All–Sin–Tan–Cos)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="วงกลมหนึ่งหน่วยและเครื่องหมายฟังก์ชันตรีโกณมิติใน 4 จตุภาค">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Unit Circle Center (114, 98), r=54 -->
              <line x1="38" y1="98" x2="192" y2="98" stroke="#94a3b8" stroke-width="1.4"/>
              <line x1="114" y1="26" x2="114" y2="170" stroke="#94a3b8" stroke-width="1.4"/>
              <circle cx="114" cy="98" r="54" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.2"/>

              <!-- Reference angle rays -->
              <line x1="114" y1="98" x2="152" y2="60" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="3,2"/>
              <circle cx="152" cy="60" r="3.4" fill="#1d4ed8"/>

              <!-- Quadrant ASTC labels -->
              <text x="139" y="84" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1d4ed8">Q1: All+</text>
              <text x="89" y="84" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0f766e">Q2: Sin+</text>
              <text x="89" y="118" text-anchor="middle" font-size="10.2" font-weight="700" fill="#b45309">Q3: Tan+</text>
              <text x="139" y="118" text-anchor="middle" font-size="10.2" font-weight="700" fill="#dc2626">Q4: Cos+</text>

              <!-- Cardinal points -->
              <circle cx="168" cy="98" r="3.5" fill="#dc2626"/>
              <text x="174" y="94" font-size="9.2" font-weight="700" fill="#334155">(1, 0)</text>

              <circle cx="114" cy="44" r="3.5" fill="#dc2626"/>
              <text x="114" y="21" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">(0, 1)</text>

              <circle cx="60" cy="98" r="3.5" fill="#dc2626"/>
              <text x="55" y="94" text-anchor="end" font-size="9.2" font-weight="700" fill="#334155">(−1, 0)</text>

              <circle cx="114" cy="152" r="3.5" fill="#dc2626"/>
              <text x="114" y="180" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">(0, −1)</text>

              <!-- Right Summary Panel: Reference Angle Reduction -->
              <rect x="206" y="22" width="118" height="146" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
              <text x="265" y="40" text-anchor="middle" font-size="10.3" font-weight="700" fill="#1e3a8a">หลักยุบมุมแกนนอน</text>
              <line x1="216" y1="47" x2="314" y2="47" stroke="#bfdbfe" stroke-width="1.2"/>
              <text x="265" y="64" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1d4ed8">Q1 : θ</text>
              <text x="265" y="83" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0f766e">Q2 : π − θ</text>
              <text x="265" y="102" text-anchor="middle" font-size="10.2" font-weight="700" fill="#b45309">Q3 : π + θ</text>
              <text x="265" y="121" text-anchor="middle" font-size="10.2" font-weight="700" fill="#dc2626">Q4 : 2π − θ</text>
              <line x1="216" y1="130" x2="314" y2="130" stroke="#bfdbfe" stroke-width="1.2"/>
              <text x="265" y="145" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">อิง π, 2π ชื่อฟังก์ชันเดิม</text>
              <text x="265" y="159" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e3a8a">ดูเครื่องหมายตามจตุภาค</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">จำลำดับตัวที่เป็นบวกตามจตุภาค 1 → 2 → 3 → 4: <strong>All – Sin – Tan – Cos</strong> (รวมส่วนกลับของตัวนั้นด้วย)</span>
          <span class="eq-line">ยุบมุมอิงแกนตั้ง (<span class="nw"><span class="m-frac"><span class="m-num"><var>π</var></span><span class="m-den">2</span></span> ± <var>θ</var></span> หรือ <span class="nw"><span class="m-frac"><span class="m-num">3<var>π</var></span><span class="m-den">2</span></span> ± <var>θ</var></span>) ต้องเปลี่ยนเป็นโคฟังก์ชัน (<span class="nw">sin ↔ cos</span>, <span class="nw">tan ↔ cot</span>)</span>
        </div>
      </div>

      <!-- Case 2: Sine & Cosine Graphs -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill green">เทคนิคที่ 2</span> เปรียบเทียบกราฟ <var>y</var> = sin <var>x</var> และ <var>y</var> = cos <var>x</var> (คาบและแอมพลิจูด)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="กราฟเปรียบเทียบ y = sin x และ y = cos x ในช่วง 0 ถึง 2 พาย">
              <defs>
                <marker id="ch7-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
                </marker>
              </defs>
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Legend -->
              <line x1="56" y1="22" x2="76" y2="22" stroke="#1d4ed8" stroke-width="2.5"/>
              <text x="81" y="26" font-size="10.2" font-weight="700" fill="#1d4ed8">y = sin x (เริ่มที่ 0)</text>
              <line x1="184" y1="22" x2="204" y2="22" stroke="#0f766e" stroke-width="2.5" stroke-dasharray="5,3"/>
              <text x="209" y="26" font-size="10.2" font-weight="700" fill="#0f766e">y = cos x (เริ่มที่ +1)</text>

              <!-- Axes: origin (46, 94), 2pi=240 -> 0:46, pi/2:106, pi:166, 3pi/2:226, 2pi:286, A=42 -->
              <line x1="36" y1="94" x2="306" y2="94" stroke="#94a3b8" stroke-width="1.4"/>
              <line x1="46" y1="36" x2="46" y2="152" stroke="#94a3b8" stroke-width="1.4"/>
              <line x1="46" y1="52" x2="286" y2="52" stroke="#e2e8f0" stroke-width="1.1" stroke-dasharray="3,3"/>
              <line x1="46" y1="136" x2="286" y2="136" stroke="#e2e8f0" stroke-width="1.1" stroke-dasharray="3,3"/>

              <!-- Y labels -->
              <text x="39" y="56" text-anchor="end" font-size="10" font-weight="700" fill="#334155">+1</text>
              <text x="39" y="98" text-anchor="end" font-size="10" font-weight="700" fill="#334155">0</text>
              <text x="39" y="140" text-anchor="end" font-size="10" font-weight="700" fill="#334155">−1</text>

              <!-- Sine curve -->
              <path d="M 46 94 C 65.6 72.5, 84.3 52, 106 52 C 127.7 52, 146.4 72.5, 166 94 C 185.6 115.5, 204.3 136, 226 136 C 247.7 136, 266.4 115.5, 286 94" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>

              <!-- Cosine curve -->
              <path d="M 46 52 C 67.7 52, 86.4 72.5, 106 94 C 125.6 115.5, 144.3 136, 166 136 C 187.7 136, 206.4 115.5, 226 94 C 245.6 72.5, 264.3 52, 286 52" fill="none" stroke="#0f766e" stroke-width="2.3" stroke-dasharray="5,3"/>

              <!-- Key ticks & vertical fraction labels on X-axis -->
              <line x1="106" y1="90" x2="106" y2="98" stroke="#64748b" stroke-width="1.3"/>
              <text x="106" y="109" text-anchor="middle" font-size="9.4" font-weight="700" fill="#334155">π</text>
              <line x1="100" y1="112" x2="112" y2="112" stroke="#334155" stroke-width="1"/>
              <text x="106" y="122" text-anchor="middle" font-size="9.4" font-weight="700" fill="#334155">2</text>

              <line x1="166" y1="90" x2="166" y2="98" stroke="#64748b" stroke-width="1.3"/>
              <text x="166" y="111" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">π</text>

              <line x1="226" y1="90" x2="226" y2="98" stroke="#64748b" stroke-width="1.3"/>
              <text x="226" y="109" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">3π</text>
              <line x1="219" y1="112" x2="233" y2="112" stroke="#334155" stroke-width="1"/>
              <text x="226" y="122" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">2</text>

              <line x1="286" y1="90" x2="286" y2="98" stroke="#64748b" stroke-width="1.3"/>
              <text x="286" y="111" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">2π</text>

              <!-- Amplitude indicator -->
              <line x1="298" y1="54" x2="298" y2="92" stroke="#dc2626" stroke-width="1.5" marker-start="url(#ch7-arr)" marker-end="url(#ch7-arr)"/>
              <text x="316" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">|a|</text>

              <!-- Period indicator -->
              <line x1="48" y1="162" x2="284" y2="162" stroke="#475569" stroke-width="1.4" marker-start="url(#ch7-arr)" marker-end="url(#ch7-arr)"/>
              <rect x="118" y="152" width="96" height="20" rx="4" fill="#f8fafc"/>
              <text x="166" y="166" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e293b">1 คาบ (T = 2π)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ค่าสูงสุด <span class="nw">= <var>d</var> + |<var>a</var>|</span> และค่าต่ำสุด <span class="nw">= <var>d</var> − |<var>a</var>|</span> (สังเกต <var>a</var> ติดลบกราฟจะพลิกกลับหัว)</span>
          <span class="eq-line">เลขหน้าตัวแปร <var>x</var> ยิ่งมาก คาบ <span class="nw"><var>T</var> = <span class="m-frac"><span class="m-num">2<var>π</var></span><span class="m-den">|<var>b</var>|</span></span></span> ยิ่งสั้นลง (คลื่นถี่ขึ้น)</span>
        </div>
      </div>

      <!-- Case 3: Inverse Trig Quadrant Ranges -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill red">เทคนิคที่ 3</span> แผนภาพช่วงจตุภาคของ arcsin, arccos และ arctan</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพเปรียบเทียบช่วงจตุภาคของ arcsin arctan และ arccos">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Panel: arcsin & arctan -->
              <rect x="14" y="14" width="152" height="162" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="90" y="30" text-anchor="middle" font-size="10.4" font-weight="700" fill="#1e3a8a">arcsin x และ arctan x</text>

              <!-- Circle center (82, 98), r=40 -->
              <line x1="34" y1="98" x2="132" y2="98" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="82" y1="50" x2="82" y2="146" stroke="#94a3b8" stroke-width="1.2"/>
              <circle cx="82" cy="98" r="40" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="3,3"/>
              <!-- Right semicircle highlighted -->
              <path d="M 82 58 A 40 40 0 0 1 82 138" fill="none" stroke="#1d4ed8" stroke-width="3.6"/>
              <circle cx="82" cy="58" r="3.8" fill="#1d4ed8"/>
              <circle cx="82" cy="138" r="3.8" fill="#1d4ed8"/>

              <!-- Vertical fractions +pi/2 and -pi/2 -->
              <text x="64" y="47" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1e3a8a">+π</text>
              <line x1="57" y1="50" x2="71" y2="50" stroke="#1e3a8a" stroke-width="1"/>
              <text x="64" y="59" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1e3a8a">2</text>

              <text x="64" y="139" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">−π</text>
              <line x1="57" y1="142" x2="71" y2="142" stroke="#dc2626" stroke-width="1"/>
              <text x="64" y="151" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">2</text>

              <text x="143" y="79" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1d4ed8">Q1</text>
              <text x="143" y="91" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1e3a8a">(x &gt; 0)</text>
              <text x="143" y="114" text-anchor="middle" font-size="9.4" font-weight="700" fill="#dc2626">Q4</text>
              <text x="143" y="126" text-anchor="middle" font-size="8.8" font-weight="700" fill="#991b1b">(x &lt; 0)</text>

              <text x="90" y="168" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">ครึ่งขวา (arctan ไม่รวมปลาย)</text>

              <!-- Right Panel: arccos -->
              <rect x="174" y="14" width="152" height="162" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="250" y="30" text-anchor="middle" font-size="10.4" font-weight="700" fill="#0f766e">arccos x</text>

              <!-- Circle center (250, 106), r=40 -->
              <line x1="196" y1="106" x2="304" y2="106" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="250" y1="54" x2="250" y2="152" stroke="#94a3b8" stroke-width="1.2"/>
              <circle cx="250" cy="106" r="40" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="3,3"/>
              <!-- Top semicircle highlighted -->
              <path d="M 290 106 A 40 40 0 0 0 210 106" fill="none" stroke="#0f766e" stroke-width="3.6"/>
              <circle cx="290" cy="106" r="3.8" fill="#0f766e"/>
              <circle cx="210" cy="106" r="3.8" fill="#0f766e"/>

              <text x="303" y="110" font-size="10" font-weight="700" fill="#0f766e">0</text>
              <text x="197" y="110" text-anchor="end" font-size="10" font-weight="700" fill="#0f766e">π</text>

              <text x="275" y="84" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1d4ed8">Q1</text>
              <text x="275" y="96" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1e3a8a">(x &gt; 0)</text>
              <text x="225" y="84" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0f766e">Q2</text>
              <text x="225" y="96" text-anchor="middle" font-size="8.6" font-weight="700" fill="#115e59">(x &lt; 0)</text>

              <text x="250" y="168" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">ครึ่งบน [0, π] (ค่าไม่ติดลบ)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">จำง่าย: <strong>arcsin / arctan อยู่ที่ครึ่งขวา</strong> (ถ้าติดลบให้ติดลบตรงๆ) ส่วน <strong>arccos อยู่ที่ครึ่งบน</strong> (ถ้าติดลบให้เอา <var>π</var> ลบ)</span>
          <span class="eq-line">โจทย์ผสมเช่น <span class="nw">sin(arccos <var>x</var>)</span> ให้สมมติมุม <span class="nw"><var>θ</var> = arccos <var>x</var></span> แล้ววาดสามเหลี่ยมมุมฉากเช็กเครื่องหมายตามจตุภาค</span>
        </div>
      </div>

      <!-- Case 4: Law of Sines vs Law of Cosines -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill amber">เทคนิคที่ 4</span> ผังเลือกใช้กฎของไซน์กับกฎของโคไซน์บนสามเหลี่ยม <var>ABC</var></h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพรูปสามเหลี่ยม ABC และหลักเลือกใช้กฎของไซน์กับกฎของโคไซน์">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left: Triangle ABC -->
              <polygon points="86,40 28,148 144,148" fill="#eff6ff" fill-opacity="0.65" stroke="#1d4ed8" stroke-width="2.2"/>
              <!-- Angle arcs -->
              <path d="M 79 53 A 15 15 0 0 0 93 53" fill="none" stroke="#dc2626" stroke-width="1.5"/>
              <path d="M 43 148 A 15 15 0 0 0 35 135" fill="none" stroke="#0f766e" stroke-width="1.5"/>
              <path d="M 137 135 A 15 15 0 0 0 129 148" fill="none" stroke="#b45309" stroke-width="1.5"/>

              <!-- Vertices -->
              <text x="86" y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">A</text>
              <text x="20" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">B</text>
              <text x="152" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">C</text>

              <!-- Opposite sides -->
              <text x="86" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">a</text>
              <text x="125" y="94" font-size="11.5" font-weight="700" fill="#0f766e">b</text>
              <text x="46" y="94" text-anchor="end" font-size="11.5" font-weight="700" fill="#b45309">c</text>

              <text x="86" y="177" text-anchor="middle" font-size="9.2" font-weight="700" fill="#475569">ด้านตรงข้ามใช้ตัวพิมพ์เล็ก</text>

              <!-- Right Box 1: Law of Sines -->
              <rect x="166" y="18" width="158" height="74" rx="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/>
              <text x="245" y="35" text-anchor="middle" font-size="10.4" font-weight="700" fill="#1e3a8a">① ใช้กฎของไซน์ เมื่อ...</text>
              <text x="245" y="50" text-anchor="middle" font-size="9.4" font-weight="600" fill="#334155">รู้คู่ด้านกับมุมตรงข้าม (เช่น 2 มุม 1 ด้าน)</text>
              <!-- Vertical fractions sin A / a = sin B / b = sin C / c -->
              <text x="197" y="69" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1d4ed8">sin A</text>
              <line x1="184" y1="73" x2="210" y2="73" stroke="#1d4ed8" stroke-width="1.1"/>
              <text x="197" y="84" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1d4ed8">a</text>
              <text x="221" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">=</text>
              <text x="245" y="69" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1d4ed8">sin B</text>
              <line x1="232" y1="73" x2="258" y2="73" stroke="#1d4ed8" stroke-width="1.1"/>
              <text x="245" y="84" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1d4ed8">b</text>
              <text x="269" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">=</text>
              <text x="293" y="69" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1d4ed8">sin C</text>
              <line x1="280" y1="73" x2="306" y2="73" stroke="#1d4ed8" stroke-width="1.1"/>
              <text x="293" y="84" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1d4ed8">c</text>

              <!-- Right Box 2: Law of Cosines -->
              <rect x="166" y="102" width="158" height="70" rx="7" fill="#fffbeb" stroke="#b45309" stroke-width="1.4"/>
              <text x="245" y="119" text-anchor="middle" font-size="10.4" font-weight="700" fill="#92400e">② ใช้กฎของโคไซน์ เมื่อ...</text>
              <text x="245" y="135" text-anchor="middle" font-size="9.4" font-weight="600" fill="#334155">รู้ครบ 3 ด้าน หรือ 2 ด้าน + มุมคั่น</text>
              <text x="245" y="158" text-anchor="middle" font-size="10.6" font-weight="700" fill="#b45309">a² = b² + c² − 2bc cos A</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ถ้าใช้กฎของโคไซน์หามุมแล้วได้ <span class="nw">cos <var>A</var> &lt; 0</span> แสดงว่ามุม <var>A</var> เป็น <strong>มุมป้าน</strong> (<span class="nw">90° &lt; <var>A</var> &lt; 180°</span>)</span>
          <span class="eq-line">โจทย์ระยะทาง–มุมเงย–มุมก้ม ให้วาดสามเหลี่ยมแล้วเช็กมุมภายในรวม <span class="nw">180°</span> ก่อนตั้งสมการเสมอ</span>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;