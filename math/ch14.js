window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch14 = `
<style>
  /* สไตล์เฉพาะสำหรับบทที่ 14: เศษส่วนแนวตั้ง รูทครอบครบ ซิกมา สัมประสิทธิ์ทวินาม และจัดตัดคำภาษาไทย */
  #ch14-view {
    word-break: normal;
    overflow-wrap: break-word;
    line-break: strict;
  }
  #ch14-view .nw {
    white-space: nowrap;
  }
  #ch14-view .formula-box .eq-line {
    display: block;
    line-height: 2.38;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-bottom: 6px;
  }
  #ch14-view .formula-box .eq-line:last-child {
    margin-bottom: 0;
  }
  #ch14-view .decomp-eq .eq-line {
    line-height: 2.15;
  }
  #ch14-view td,
  #ch14-view th {
    line-height: 1.95;
    vertical-align: middle;
  }
  #ch14-view .callout {
    line-height: 2.1;
  }
  #ch14-view .callout .callout-item {
    display: block;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-top: 6px;
  }

  /* เศษส่วนแนวตั้ง */
  #ch14-view .m-frac {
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
  #ch14-view .m-frac > .m-num {
    display: block;
    padding: 0.06em 0.28em 0.14em;
    border-bottom: 1.35px solid currentColor;
    text-align: center;
    text-indent: 0;
  }
  #ch14-view .m-frac > .m-den {
    display: block;
    padding: 0.14em 0.28em 0;
    text-align: center;
    text-indent: 0;
  }
  #ch14-view .m-frac.compact {
    font-size: 0.86em;
    margin: 0 0.1em;
  }

  /* เครื่องหมายรากที่สองแบบครอบครบส่วน */
  #ch14-view .m-sqrt {
    display: inline-flex;
    align-items: stretch;
    position: relative;
    padding-left: 0.66em;
    vertical-align: middle;
    white-space: nowrap;
    text-indent: 0;
    margin: 0.08em 0.06em;
  }
  #ch14-view .m-sqrt-hook {
    position: absolute;
    left: 0;
    top: 0;
    width: 0.68em;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  #ch14-view .m-sqrt-body {
    display: inline-block;
    border-top: 1.4px solid currentColor;
    padding: 0.1em 0.22em 0.04em 0.1em;
    line-height: 1.24;
    text-indent: 0;
  }

  /* สัญลักษณ์สัมประสิทธิ์ทวินาม (n เลือก x) */
  #ch14-view .m-binom {
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
    margin: 0 0.12em;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch14-view .m-binom-par {
    font-size: 1.55em;
    font-weight: 400;
    line-height: 0.85;
    transform: scaleY(1.12);
    text-indent: 0;
  }
  #ch14-view .m-binom-mid {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    font-size: 0.78em;
    line-height: 1.05;
    padding: 0 0.12em;
    text-indent: 0;
  }
</style>

<div class="chapter-view active" id="ch14-view">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.6 เพิ่มเติม สสวท. (หลักสูตร 2560) • บทที่ 14</span>
    <h2>ตัวแปรสุ่มและการแจกแจงความน่าจะเป็น — สรุปทบทวนสอบ</h2>
    <p>ตรงตามกรอบเนื้อหาหลักสูตร สสวท. ปรับปรุง 2560: ตัวแปรสุ่มไม่ต่อเนื่องและต่อเนื่อง ค่าคาดหมาย ความแปรปรวน สมบัติเชิงเส้น การแจกแจงเอกรูปไม่ต่อเนื่อง การแจกแจงทวินาม การแจกแจงปกติ และการใช้ตารางค่ามาตรฐาน <var>Z</var></p>
  </section>

  <!-- SECTION 14.1 -->
  <section class="card" id="sec-ch14-formulas">
    <div class="section-title">
      <div class="section-num">14.1</div>
      <h3>รวมสูตร ตัวแปรสุ่ม การแจกแจงไม่ต่อเนื่อง ทวินาม และการแจกแจงปกติ</h3>
    </div>

    <div class="grid-2">
      <!-- Box 1 -->
      <div class="mini-card">
        <h5>1. ตัวแปรสุ่ม ค่าคาดหมาย ความแปรปรวน และสมบัติเชิงเส้น</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>ชนิดตัวแปรสุ่ม:</strong> <strong>ไม่ต่อเนื่อง</strong> (นับค่าได้, <span class="nw">∑<var>P</var>(<var>X</var> = <var>x<sub>i</sub></var>) = 1</span>) | <strong>ต่อเนื่อง</strong> (อยู่ในช่วงจำนวนจริง, หาจากพื้นที่ใต้โค้ง และ <strong><span class="nw"><var>P</var>(<var>X</var> = <var>c</var>) = 0</span></strong> เสมอ)</span>
          <span class="eq-line">•&nbsp;<strong>ค่าคาดหมาย (ค่าเฉลี่ย):</strong> <strong><span class="nw"><var>μ<sub>X</sub></var> = <var>E</var>(<var>X</var>) = ∑<var>x<sub>i</sub></var><var>P</var>(<var>X</var> = <var>x<sub>i</sub></var>)</span></strong></span>
          <span class="eq-line">•&nbsp;<strong>ความแปรปรวน:</strong> <span class="nw"><var>σ<sub>X</sub></var><sup>2</sup> = Var(<var>X</var>) = ∑(<var>x<sub>i</sub></var> − <var>μ<sub>X</sub></var>)<sup>2</sup><var>P</var>(<var>X</var> = <var>x<sub>i</sub></var>)</span> หรือสูตรคิดเร็ว <strong><span class="nw">Var(<var>X</var>) = <var>E</var>(<var>X</var><sup>2</sup>) − [<var>E</var>(<var>X</var>)]<sup>2</sup></span></strong></span>
          <span class="eq-line">•&nbsp;<strong>ส่วนเบี่ยงเบนมาตรฐาน:</strong> <span class="nw"><var>σ<sub>X</sub></var> = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>σ<sub>X</sub></var><sup>2</sup></span></span></span></span>
          <span class="eq-line">•&nbsp;<strong>สมบัติเชิงเส้น (<span class="nw"><var>Y</var> = <var>aX</var> + <var>b</var></span>):</strong> <strong><span class="nw"><var>E</var>(<var>aX</var>+<var>b</var>) = <var>aE</var>(<var>X</var>) + <var>b</var></span></strong> | <strong><span class="nw">Var(<var>aX</var>+<var>b</var>) = <var>a</var><sup>2</sup>Var(<var>X</var>)</span></strong> | <strong><span class="nw"><var>σ</var><sub><var>aX</var>+<var>b</var></sub> = |<var>a</var>|<var>σ<sub>X</sub></var></span></strong> (ค่าคงตัว <span class="nw">+<var>b</var></span> ไม่กระทบความแปรปรวน)</span>
        </div>
      </div>

      <!-- Box 2 -->
      <div class="mini-card">
        <h5>2. การแจกแจงเอกรูปไม่ต่อเนื่อง และการแจกแจงทวินาม (Binomial)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>การแจกแจงเอกรูปไม่ต่อเนื่อง (Discrete Uniform):</strong> มีค่าที่เป็นไปได้ <var>n</var> ค่า และทุกค่าเกิดเท่ากันหมด <strong><span class="nw"><var>P</var>(<var>X</var> = <var>x<sub>i</sub></var>) = <span class="m-frac"><span class="m-num">1</span><span class="m-den"><var>n</var></span></span></span></strong></span>
          <span class="eq-line">•&nbsp;<strong>การแจกแจงทวินาม <span class="nw"><var>X</var> ~ <var>B</var>(<var>n</var>, <var>p</var>)</span> — เงื่อนไขครบ 4 ข้อ:</strong> ทำซ้ำ <var>n</var> ครั้งคงที่ | แต่ละครั้ง <strong>อิสระกัน</strong> | ผลมีแค่ 2 แบบ (สำเร็จ/ไม่สำเร็จ) | โอกาสสำเร็จ <var>p</var> <strong>คงที่ทุกครั้ง</strong></span>
          <span class="eq-line">•&nbsp;<strong>สูตรความน่าจะเป็นทวินาม:</strong> <strong><span class="nw"><var>P</var>(<var>X</var> = <var>x</var>) = <span class="m-binom"><span class="m-binom-par">(</span><span class="m-binom-mid"><span><var>n</var></span><span><var>x</var></span></span><span class="m-binom-par">)</span></span><var>p</var><sup><var>x</var></sup>(1 − <var>p</var>)<sup><var>n</var>−<var>x</var></sup></span></strong> เมื่อ <span class="nw"><var>x</var> = 0, 1, 2, …, <var>n</var></span></span>
          <span class="eq-line">•&nbsp;<strong>ค่าพารามิเตอร์ทวินาม:</strong> ค่าคาดหมาย <strong><span class="nw"><var>μ<sub>X</sub></var> = <var>np</var></span></strong> | ความแปรปรวน <strong><span class="nw"><var>σ<sub>X</sub></var><sup>2</sup> = <var>np</var>(1 − <var>p</var>)</span></strong> | ส่วนเบี่ยงเบนมาตรฐาน <strong><span class="nw"><var>σ<sub>X</sub></var> = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>np</var>(1 − <var>p</var>)</span></span></span></strong></span>
        </div>
      </div>

      <!-- Box 3 -->
      <div class="mini-card">
        <h5>3. การแจกแจงปกติ (Normal) และการแปลงเป็นค่ามาตรฐาน (<var>Z</var>)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>เส้นโค้งปกติ <span class="nw"><var>X</var> ~ <var>N</var>(<var>μ</var>, <var>σ</var><sup>2</sup>)</span>:</strong> รูประฆังคว่ำ สมมาตรรอบ <span class="nw"><var>x</var> = <var>μ</var></span> | พื้นที่ใต้โค้งรวม = 1 (ซ้ายและขวาของ <var>μ</var> ข้างละ 0.5) | ปลายโค้งไม่ตัดแกน <var>X</var></span>
          <span class="eq-line">•&nbsp;<strong>ตำแหน่งและรูปทรง:</strong> ค่าเฉลี่ย = มัธยฐาน = ฐานนิยม = <var>μ</var> | <var>σ</var> น้อย ⇒ โค้งสูง–แคบ | <var>σ</var> มาก ⇒ โค้งเตี้ย–กว้าง</span>
          <span class="eq-line">•&nbsp;<strong>แปลงเป็นตัวแปรสุ่มปกติมาตรฐาน <span class="nw"><var>Z</var> ~ <var>N</var>(0, 1)</span>:</strong> <strong><span class="nw"><var>Z</var> = <span class="m-frac"><span class="m-num"><var>X</var> − <var>μ</var></span><span class="m-den"><var>σ</var></span></span></span></strong> | ย้อนหาค่าดิบ: <strong><span class="nw"><var>X</var> = <var>μ</var> + <var>Zσ</var></span></strong></span>
          <span class="eq-line">•&nbsp;<strong>เปอร์เซ็นไทล์กับพื้นที่ใต้โค้ง:</strong> <var>P<sub>r</sub></var> คือค่า <var>x</var> ที่มีพื้นที่ด้านซ้ายเท่ากับ <span class="nw"><span class="m-frac compact"><span class="m-num"><var>r</var></span><span class="m-den">100</span></span></span> เช่น <span class="nw"><var>P</var><sub>90</sub></span> ตรงกับ <span class="nw"><var>P</var>(<var>Z</var> &lt; <var>z</var>) = 0.90</span></span>
          <span class="eq-line">•&nbsp;<strong>กฎประมาณค่าเร็ว (68–95–99.7):</strong> ช่วง <span class="nw"><var>μ</var> ± 1<var>σ</var> ≈ 68%</span> | <span class="nw"><var>μ</var> ± 2<var>σ</var> ≈ 95%</span> | <span class="nw"><var>μ</var> ± 3<var>σ</var> ≈ 99.7%</span></span>
        </div>
      </div>

      <!-- Box 4 -->
      <div class="mini-card">
        <h5>4. สูตรอ่านตารางพื้นที่ใต้โค้งปกติมาตรฐาน <var>Z</var> (สสวท. 2560)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>รูปแบบตาราง สสวท. 2560:</strong> ให้ค่าพื้นที่สะสมจากซ้ายสุดถึง <var>a</var> นั่นคือ <strong><span class="nw"><var>P</var>(<var>Z</var> &lt; <var>a</var>) = <var>P</var>(<var>Z</var> ≤ <var>a</var>)</span></strong> (ที่ <span class="nw"><var>z</var> = 0</span> ได้ 0.5000)</span>
          <span class="eq-line">•&nbsp;<strong>หางขวา (มากกว่า <var>a</var>):</strong> <strong><span class="nw"><var>P</var>(<var>Z</var> &gt; <var>a</var>) = 1 − <var>P</var>(<var>Z</var> &lt; <var>a</var>)</span></strong></span>
          <span class="eq-line">•&nbsp;<strong>ระหว่าง 2 ค่า (<var>a</var> ถึง <var>b</var>):</strong> <strong><span class="nw"><var>P</var>(<var>a</var> &lt; <var>Z</var> &lt; <var>b</var>) = <var>P</var>(<var>Z</var> &lt; <var>b</var>) − <var>P</var>(<var>Z</var> &lt; <var>a</var>)</span></strong></span>
          <span class="eq-line">•&nbsp;<strong>สมมาตรค่าติดลบ (ถ้าตารางให้เฉพาะ <span class="nw"><var>z</var> ≥ 0</span>):</strong> <strong><span class="nw"><var>P</var>(<var>Z</var> &lt; −<var>a</var>) = <var>P</var>(<var>Z</var> &gt; <var>a</var>) = 1 − <var>P</var>(<var>Z</var> &lt; <var>a</var>)</span></strong></span>
          <span class="eq-line">•&nbsp;<strong>ช่วงสมมาตรรอบ 0:</strong> <strong><span class="nw"><var>P</var>(−<var>a</var> &lt; <var>Z</var> &lt; <var>a</var>) = 2<var>P</var>(<var>Z</var> &lt; <var>a</var>) − 1</span></strong></span>
        </div>
      </div>
    </div>

    <div class="callout warn">
      <strong>3 จุดหลอกที่ออกสอบบ่อยที่สุดในบทตัวแปรสุ่มและการแจกแจงความน่าจะเป็น (สสวท. 2560):</strong>
      <span class="callout-item">•&nbsp;<strong>ลืมเช็กหัวตาราง <var>Z</var> ว่าเป็นแบบ “สะสมจากซ้าย <span class="mono nw"><var>P</var>(<var>Z</var> &lt; <var>z</var>)</span>” หรือ “จากตรงกลาง <span class="mono nw"><var>P</var>(0 &lt; <var>Z</var> &lt; <var>z</var>)</span>”:</strong> สสวท. 2560 ใช้สะสมจากซ้าย (เริ่ม 0.5000 เมื่อ <span class="mono nw"><var>z</var> = 0</span>) แต่ข้อสอบบางฉบับให้จาก 0 ถึง <var>z</var> (เริ่ม 0.0000) ต้องตรวจภาพหัวตารางทุกครั้งก่อนบวก–ลบพื้นที่</span>
      <span class="callout-item">•&nbsp;<strong>ใช้สูตรทวินามกับโจทย์ “หยิบโดยไม่ใส่คืน” และลืมแยก <span class="mono">&lt;</span> กับ <span class="mono">≤</span> ในตัวแปรสุ่มไม่ต่อเนื่อง:</strong> การหยิบไม่ใส่คืนทำให้ค่า <var>p</var> เปลี่ยนในแต่ละครั้งจึง <strong>ไม่ใช่ทวินาม</strong> และสำหรับทวินาม <span class="mono nw"><var>P</var>(<var>X</var> &lt; 3) = <var>P</var>(<var>X</var> ≤ 2)</span> ไม่เท่ากับ <span class="mono nw"><var>P</var>(<var>X</var> ≤ 3)</span> (ต่างจากปกติที่ <span class="mono">&lt;</span> กับ <span class="mono">≤</span> เท่ากัน)</span>
      <span class="callout-item">•&nbsp;<strong>แทน <span class="mono nw"><var>σ</var><sup>2</sup></span> ลงสูตร <span class="mono nw"><var>Z</var> = (<var>X</var>−<var>μ</var>)/<var>σ</var></span> โดยลืมถอดราก และลืมหักต้นทุนในโจทย์เกมพนัน:</strong> ถ้าโจทย์ให้ <span class="mono nw"><var>X</var> ~ <var>N</var>(50, 16)</span> ค่า <var>σ</var> คือ <span class="mono nw">√16 = 4</span> (ไม่ใช่ 16) และโจทย์ค่าคาดหมายกำไรสุทธิต้องหักค่าซื้อตั๋ว/เดิมพันออกก่อนคำนวณ <span class="mono nw"><var>E</var>(<var>X</var>)</span></span>
    </div>
  </section>

  <!-- SECTION 14.2 -->
  <section class="card" id="sec-ch14-table">
    <div class="section-title">
      <div class="section-num">14.2</div>
      <h3>ตารางเปรียบเทียบการแจกแจง 3 ชนิดหลัก และสูตรแปลงพื้นที่ใต้โค้งปกติมาตรฐาน</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>การแจกแจงความน่าจะเป็น</th>
            <th>ชนิด / พารามิเตอร์</th>
            <th>สูตรความน่าจะเป็น</th>
            <th>ค่าคาดหมาย (<var>μ<sub>X</sub></var>) &amp; ความแปรปรวน (<var>σ<sub>X</sub></var><sup>2</sup>)</th>
            <th>ตัวอย่างสถานการณ์จริง</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>เอกรูปไม่ต่อเนื่อง</strong><br><span class="pill blue">Discrete Uniform</span></td>
            <td>ไม่ต่อเนื่อง<br>(มี <var>n</var> ค่า)</td>
            <td class="mono"><span class="nw"><var>P</var>(<var>X</var>=<var>x<sub>i</sub></var>) = <span class="m-frac compact"><span class="m-num">1</span><span class="m-den"><var>n</var></span></span></span></td>
            <td>คำนวณจากนิยาม <span class="mono nw">∑<var>x<sub>i</sub></var>/<var>n</var></span> และ <span class="mono nw"><var>E</var>(<var>X</var><sup>2</sup>)−<var>μ</var><sup>2</sup></span></td>
            <td>แต้มลูกเต๋าเที่ยงตรง 1 ลูก, สุ่มหยิบบัตรหมายเลข 1–10</td>
          </tr>
          <tr>
            <td><strong>การแจกแจงทวินาม</strong><br><span class="pill green">Binomial: B(n, p)</span></td>
            <td>ไม่ต่อเนื่อง<br>(<var>n</var> ครั้ง, โอกาส <var>p</var>)</td>
            <td class="mono"><span class="nw"><span class="m-binom"><span class="m-binom-par">(</span><span class="m-binom-mid"><span><var>n</var></span><span><var>x</var></span></span><span class="m-binom-par">)</span></span><var>p</var><sup><var>x</var></sup>(1−<var>p</var>)<sup><var>n</var>−<var>x</var></sup></span></td>
            <td class="mono"><span class="nw"><var>μ</var> = <var>np</var></span><br><span class="nw"><var>σ</var><sup>2</sup> = <var>np</var>(1−<var>p</var>)</span></td>
            <td>โยนเหรียญ 10 ครั้ง, เดาข้อสอบปรนัย, สุ่มเช็กสินค้าแบบใส่คืน</td>
          </tr>
          <tr>
            <td><strong>การแจกแจงปกติ</strong><br><span class="pill amber">Normal: N(μ, σ²)</span></td>
            <td>ต่อเนื่อง<br>(<var>μ</var>, <var>σ</var><sup>2</sup>)</td>
            <td>แปลง <span class="mono nw"><var>Z</var> = <span class="m-frac compact"><span class="m-num"><var>X</var>−<var>μ</var></span><span class="m-den"><var>σ</var></span></span></span> แล้วเปิดตารางพื้นที่</td>
            <td class="mono"><span class="nw">ค่าเฉลี่ย = <var>μ</var></span><br><span class="nw">ความแปรปรวน = <var>σ</var><sup>2</sup></span></td>
            <td>คะแนนสอบ, ส่วนสูง, น้ำหนัก, อายุการใช้งานหลอดไฟ</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead>
          <tr>
            <th>รูปแบบคำโจทย์การแจกแจงปกติ</th>
            <th>สัญลักษณ์ <var>Z</var></th>
            <th>สูตรคำนวณจากตารางสะสมซ้าย สสวท. <span class="nw"><var>P</var>(<var>Z</var> &lt; <var>z</var>)</span></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1) น้อยกว่า / ไม่เกินค่า <var>x</var></strong></td>
            <td class="mono"><span class="nw"><var>P</var>(<var>Z</var> &lt; <var>a</var>)</span></td>
            <td class="mono">อ่านค่าจากตาราง <span class="nw"><var>P</var>(<var>Z</var> &lt; <var>a</var>)</span> ได้โดยตรงทันที</td>
          </tr>
          <tr>
            <td><strong>2) มากกว่า / อย่างน้อยค่า <var>x</var></strong></td>
            <td class="mono"><span class="nw"><var>P</var>(<var>Z</var> &gt; <var>a</var>)</span></td>
            <td class="mono"><span class="nw">1 − <var>P</var>(<var>Z</var> &lt; <var>a</var>)</span></td>
          </tr>
          <tr>
            <td><strong>3) อยู่ระหว่าง <var>x</var><sub>1</sub> ถึง <var>x</var><sub>2</sub></strong></td>
            <td class="mono"><span class="nw"><var>P</var>(<var>a</var> &lt; <var>Z</var> &lt; <var>b</var>)</span></td>
            <td class="mono"><span class="nw"><var>P</var>(<var>Z</var> &lt; <var>b</var>) − <var>P</var>(<var>Z</var> &lt; <var>a</var>)</span> (พื้นที่ขวาลบพื้นที่ซ้าย)</td>
          </tr>
          <tr>
            <td><strong>4) น้อยกว่าค่าติดลบ (ตารางให้เฉพาะ <span class="mono nw"><var>z</var> ≥ 0</span>)</strong></td>
            <td class="mono"><span class="nw"><var>P</var>(<var>Z</var> &lt; −<var>a</var>)</span></td>
            <td class="mono"><span class="nw"><var>P</var>(<var>Z</var> &gt; <var>a</var>) = 1 − <var>P</var>(<var>Z</var> &lt; <var>a</var>)</span> (ใช้ความสมมาตรรอบ 0)</td>
          </tr>
          <tr>
            <td><strong>5) หาคะแนนตัดเกรด / กลุ่มท็อป <var>k</var>%</strong></td>
            <td class="mono"><span class="nw"><var>P</var>(<var>Z</var> &gt; <var>z</var>) = <var>k</var>/100</span></td>
            <td>เปิดตารางย้อนกลับจากพื้นที่ซ้าย <span class="mono nw">1 − <var>k</var>/100</span> หา <var>z</var> แล้วแทน <span class="mono nw"><var>X</var> = <var>μ</var> + <var>zσ</var></span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 14.3 -->
  <section class="card" id="sec-ch14-cases">
    <div class="section-title">
      <div class="section-num">14.3</div>
      <h3>แผนภาพเทคนิคทำโจทย์ 4 กรณีออกสอบบ่อย</h3>
    </div>
    <p>รวมภาพเปรียบเทียบตัวแปรสุ่มไม่ต่อเนื่องกับต่อเนื่อง เช็กลิสต์และรูปทรงกราฟทวินาม ผลของค่า <var>μ</var> และ <var>σ</var> พร้อมกฎ 68–95–99.7 และคู่มือแรเงาพื้นที่ใต้โค้งมาตรฐาน <var>Z</var></p>

    <div class="decomp-grid">
      <!-- Case 1: Discrete vs Continuous -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">เทคนิคที่ 1</span> กราฟตัวแปรสุ่มไม่ต่อเนื่อง (แท่ง) vs ต่อเนื่อง (พื้นที่ใต้โค้ง)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพเปรียบเทียบกราฟแท่งตัวแปรสุ่มไม่ต่อเนื่องและเส้นโค้งตัวแปรสุ่มต่อเนื่อง">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Panel: Discrete -->
              <rect x="14" y="14" width="152" height="162" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
              <text x="90" y="29" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1e3a8a">ไม่ต่อเนื่อง (Discrete)</text>

              <!-- Axes -->
              <line x1="26" y1="126" x2="156" y2="126" stroke="#475569" stroke-width="1.2"/>
              <line x1="30" y1="130" x2="30" y2="42" stroke="#475569" stroke-width="1.2"/>

              <!-- Vertical bars (Binomial-like) -->
              <rect x="42" y="106" width="14" height="20" rx="2" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1"/>
              <rect x="66" y="74" width="14" height="52" rx="2" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1"/>
              <rect x="90" y="54" width="14" height="72" rx="2" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1"/>
              <rect x="114" y="84" width="14" height="42" rx="2" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1"/>
              <rect x="138" y="110" width="14" height="16" rx="2" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1"/>

              <g font-size="8.2" font-weight="700" fill="#334155" text-anchor="middle">
                <text x="49" y="137">0</text>
                <text x="73" y="137">1</text>
                <text x="97" y="137">2</text>
                <text x="121" y="137">3</text>
                <text x="145" y="137">4</text>
              </g>
              <text x="90" y="153" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1d4ed8">ผลรวมความสูงทุกแท่ง = 1</text>
              <text x="90" y="166" text-anchor="middle" font-size="8" font-weight="600" fill="#dc2626">P(X &lt; 2) ≠ P(X ≤ 2)</text>

              <!-- Right Panel: Continuous -->
              <rect x="174" y="14" width="152" height="162" rx="7" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2"/>
              <text x="250" y="29" text-anchor="middle" font-size="9.4" font-weight="700" fill="#166534">ต่อเนื่อง (Continuous)</text>

              <!-- Axes -->
              <line x1="184" y1="126" x2="318" y2="126" stroke="#475569" stroke-width="1.2"/>

              <!-- Shaded region between a (x=228) and b (x=276) under bell curve -->
              <path d="M 228 126 L 228 70 C 238 52, 245 46, 251 46 C 258 46, 266 56, 276 76 L 276 126 Z" fill="#86efac" fill-opacity="0.72"/>

              <!-- Bell Curve -->
              <path d="M 188 124 C 204 123, 216 96, 228 70 C 238 52, 245 46, 251 46 C 258 46, 266 56, 276 76 C 288 100, 298 123, 314 124" fill="none" stroke="#15803d" stroke-width="2"/>

              <!-- a and b vertical lines -->
              <line x1="228" y1="70" x2="228" y2="128" stroke="#166534" stroke-width="1.2" stroke-dasharray="2.5,2"/>
              <line x1="276" y1="76" x2="276" y2="128" stroke="#166534" stroke-width="1.2" stroke-dasharray="2.5,2"/>
              <text x="228" y="138" text-anchor="middle" font-size="8.6" font-weight="700" fill="#166534">a</text>
              <text x="276" y="138" text-anchor="middle" font-size="8.6" font-weight="700" fill="#166534">b</text>
              <text x="252" y="96" text-anchor="middle" font-size="8.8" font-weight="700" fill="#14532d">P(a&lt;X&lt;b)</text>

              <text x="250" y="153" text-anchor="middle" font-size="8.4" font-weight="700" fill="#166534">ความน่าจะเป็น = พื้นที่ใต้โค้ง</text>
              <text x="250" y="166" text-anchor="middle" font-size="8" font-weight="600" fill="#0f766e">P(X = c) = 0  (จึงใช้ &lt; หรือ ≤ เท่ากัน)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line"><strong>ไม่ต่อเนื่อง:</strong> หาความน่าจะเป็นโดย <strong>บวกความสูงแท่ง</strong> ทีละค่าที่ต้องการ จึงต้องดูเครื่องหมาย <span class="nw">&lt;</span> กับ <span class="nw">≤</span> อย่างเคร่งครัด</span>
          <span class="eq-line"><strong>ต่อเนื่อง:</strong> เส้นตรง 1 เส้นมีความกว้างเป็น 0 ทำให้ <span class="nw"><var>P</var>(<var>X</var> = <var>c</var>) = 0</span> เสมอ พื้นที่ช่วงเปิดจึงเท่ากับช่วงปิด</span>
        </div>
      </div>

      <!-- Case 2: Binomial Checklist & Skewness -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill green">เทคนิคที่ 2</span> เช็กลิสต์การแจกแจงทวินาม <span class="nw"><var>B</var>(<var>n</var>, <var>p</var>)</span> และรูปทรงตามค่า <var>p</var></h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพเช็กลิสต์ 4 เงื่อนไขทวินามและรูปทรงกราฟตามค่า p">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Top Panel: 4 Checklist Pills -->
              <rect x="14" y="14" width="312" height="58" rx="7" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2"/>
              <text x="24" y="28" font-size="9" font-weight="700" fill="#166534">เช็ก 4 ข้อก่อนใช้สูตรทวินาม P(X=x) = C(n,x)·pˣ(1−p)ⁿ⁻ˣ:</text>
              <text x="24" y="45" font-size="8.3" font-weight="700" fill="#1e293b">✓ 1. จำนวนครั้ง n คงที่</text>
              <text x="166" y="45" font-size="8.3" font-weight="700" fill="#1e293b">✓ 2. แต่ละครั้งอิสระ (ใส่คืน)</text>
              <text x="24" y="61" font-size="8.3" font-weight="700" fill="#1e293b">✓ 3. ผลมี 2 แบบ (สำเร็จ/พลาด)</text>
              <text x="166" y="61" font-size="8.3" font-weight="700" fill="#1e293b">✓ 4. โอกาสสำเร็จ p คงที่ทุกครั้ง</text>

              <!-- Bottom 3 Mini Histograms for p < 0.5, p = 0.5, p > 0.5 -->
              <!-- Left: p < 0.5 (Right-skewed) -->
              <rect x="14" y="80" width="98" height="96" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
              <text x="63" y="94" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1d4ed8">p &lt; 0.5 (เบ้ขวา)</text>
              <line x1="22" y1="150" x2="104" y2="150" stroke="#64748b" stroke-width="1.1"/>
              <rect x="26" y="112" width="12" height="38" fill="#3b82f6"/>
              <rect x="42" y="102" width="12" height="48" fill="#1d4ed8"/>
              <rect x="58" y="122" width="12" height="28" fill="#60a5fa"/>
              <rect x="74" y="136" width="12" height="14" fill="#93c5fd"/>
              <rect x="90" y="144" width="10" height="6" fill="#bfdbfe"/>
              <text x="63" y="167" text-anchor="middle" font-size="7.8" font-weight="600" fill="#475569">ยอดกองด้านซ้าย (x น้อย)</text>

              <!-- Middle: p = 0.5 (Symmetric) -->
              <rect x="121" y="80" width="98" height="96" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
              <text x="170" y="94" text-anchor="middle" font-size="8.6" font-weight="700" fill="#166534">p = 0.5 (สมมาตร)</text>
              <line x1="129" y1="150" x2="211" y2="150" stroke="#64748b" stroke-width="1.1"/>
              <rect x="134" y="138" width="12" height="12" fill="#86efac"/>
              <rect x="149" y="118" width="12" height="32" fill="#4ade80"/>
              <rect x="164" y="102" width="12" height="48" fill="#16a34a"/>
              <rect x="179" y="118" width="12" height="32" fill="#4ade80"/>
              <rect x="194" y="138" width="12" height="12" fill="#86efac"/>
              <text x="170" y="167" text-anchor="middle" font-size="7.8" font-weight="600" fill="#475569">ยอดอยู่ตรงกลาง (μ = n/2)</text>

              <!-- Right: p > 0.5 (Left-skewed) -->
              <rect x="228" y="80" width="98" height="96" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
              <text x="277" y="94" text-anchor="middle" font-size="8.6" font-weight="700" fill="#b45309">p &gt; 0.5 (เบ้ซ้าย)</text>
              <line x1="236" y1="150" x2="318" y2="150" stroke="#64748b" stroke-width="1.1"/>
              <rect x="240" y="144" width="10" height="6" fill="#fde68a"/>
              <rect x="254" y="136" width="12" height="14" fill="#fcd34d"/>
              <rect x="270" y="122" width="12" height="28" fill="#fbbf24"/>
              <rect x="286" y="102" width="12" height="48" fill="#d97706"/>
              <rect x="302" y="112" width="12" height="38" fill="#f59e0b"/>
              <text x="277" y="167" text-anchor="middle" font-size="7.8" font-weight="600" fill="#475569">ยอดกองด้านขวา (x มาก)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ถ้าโจทย์ถาม <strong>“อย่างน้อย 1 ครั้ง”</strong> (<span class="nw"><var>X</var> ≥ 1</span>) ให้ใช้เหตุการณ์ตรงข้าม <strong><span class="nw">1 − <var>P</var>(<var>X</var> = 0) = 1 − (1 − <var>p</var>)<sup><var>n</var></sup></span></strong> จะเร็วกว่าบวกทุกกรณีมาก</span>
          <span class="eq-line">ทริกจำความเบ้: หางลากไปทางไหนเรียกว่าเบ้ทางนั้น (<var>p</var> น้อย หางลากขวา = เบ้ขวา)</span>
        </div>
      </div>

      <!-- Case 3: Normal Curve Shape & 68-95-99.7 Rule -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill red">เทคนิคที่ 3</span> ผลของ <var>μ</var>, <var>σ</var> ต่อเส้นโค้งปกติ และกฎ 68–95–99.7</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพแสดงกฎ 68-95-99.7 ของเส้นโค้งปกติและผลของค่าส่วนเบี่ยงเบนมาตรฐานต่อความสูงแคบของโค้ง">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <rect x="14" y="14" width="312" height="162" rx="7" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
              <text x="170" y="29" text-anchor="middle" font-size="9.4" font-weight="700" fill="#991b1b">พื้นที่มาตรฐานรอบค่าเฉลี่ย μ (กฎ 68 – 95 – 99.7)</text>

              <!-- Shaded bands centered at x = 170, sigma = 38px -->
              <!-- ±3σ: 56..284 -->
              <path d="M 56 122 L 56 118 C 72 115, 86 105, 94 94 L 94 122 Z" fill="#fecaca" fill-opacity="0.7"/>
              <path d="M 246 122 L 246 94 C 254 105, 268 115, 284 118 L 284 122 Z" fill="#fecaca" fill-opacity="0.7"/>
              <!-- ±2σ: 94..246 -->
              <path d="M 94 122 L 94 94 C 106 78, 118 62, 132 54 L 132 122 Z" fill="#fca5a5" fill-opacity="0.65"/>
              <path d="M 208 122 L 208 54 C 222 62, 234 78, 246 94 L 246 122 Z" fill="#fca5a5" fill-opacity="0.65"/>
              <!-- ±1σ: 132..208 -->
              <path d="M 132 122 L 132 54 C 145 43, 158 38, 170 38 C 182 38, 195 43, 208 54 L 208 122 Z" fill="#ef4444" fill-opacity="0.32"/>

              <!-- Main Normal Curve -->
              <path d="M 32 121 C 58 121, 78 114, 94 94 C 110 74, 122 59, 132 54 C 145 43, 158 38, 170 38 C 182 38, 195 43, 208 54 C 218 59, 230 74, 246 94 C 262 114, 282 121, 308 121" fill="none" stroke="#b91c1c" stroke-width="2"/>

              <!-- Comparison narrow curve (smaller sigma, blue dashed) -->
              <path d="M 104 121 C 126 120, 140 94, 150 62 C 157 42, 164 31, 170 31 C 176 31, 183 42, 190 62 C 200 94, 214 120, 236 121" fill="none" stroke="#1d4ed8" stroke-width="1.3" stroke-dasharray="3.5,2.5"/>
              <text x="236" y="45" font-size="7.8" font-weight="700" fill="#1d4ed8">σ น้อย → สูง–แคบ</text>

              <!-- Axis & vertical guides -->
              <line x1="26" y1="122" x2="314" y2="122" stroke="#334155" stroke-width="1.3"/>
              <line x1="170" y1="38" x2="170" y2="125" stroke="#991b1b" stroke-width="1.2" stroke-dasharray="3,2"/>
              <line x1="132" y1="54" x2="132" y2="125" stroke="#64748b" stroke-width="1"/>
              <line x1="208" y1="54" x2="208" y2="125" stroke="#64748b" stroke-width="1"/>
              <line x1="94" y1="94" x2="94" y2="125" stroke="#64748b" stroke-width="1"/>
              <line x1="246" y1="94" x2="246" y2="125" stroke="#64748b" stroke-width="1"/>

              <!-- Tick labels -->
              <g font-size="8" font-weight="700" fill="#334155" text-anchor="middle">
                <text x="56" y="134">μ−3σ</text>
                <text x="94" y="134">μ−2σ</text>
                <text x="132" y="134">μ−1σ</text>
                <text x="170" y="134" fill="#b91c1c">μ</text>
                <text x="208" y="134">μ+1σ</text>
                <text x="246" y="134">μ+2σ</text>
                <text x="284" y="134">μ+3σ</text>
              </g>

              <!-- Percentage brackets -->
              <text x="151" y="92" text-anchor="middle" font-size="8.4" font-weight="700" fill="#7f1d1d">34%</text>
              <text x="189" y="92" text-anchor="middle" font-size="8.4" font-weight="700" fill="#7f1d1d">34%</text>
              <text x="113" y="114" text-anchor="middle" font-size="7.8" font-weight="700" fill="#991b1b">13.5%</text>
              <text x="227" y="114" text-anchor="middle" font-size="7.8" font-weight="700" fill="#991b1b">13.5%</text>

              <!-- Bottom summary strip -->
              <rect x="24" y="143" width="292" height="26" rx="5" fill="#ffffff" stroke="#fca5a5" stroke-width="1"/>
              <text x="170" y="159" text-anchor="middle" font-size="8.5" font-weight="700" fill="#991b1b">±1σ ≈ 68%   |   ±2σ ≈ 95%   |   ±3σ ≈ 99.7%   (เปลี่ยน μ แค่เลื่อนซ้าย–ขวา)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ค่า <strong><var>μ</var></strong> กำหนด <strong>ตำแหน่งแกนสมมาตร</strong> ส่วนค่า <strong><var>σ</var></strong> กำหนด <strong>ความกว้าง–ความสูง</strong> (พื้นที่รวมต้องเท่ากับ 1 เสมอ)</span>
          <span class="eq-line">ข้อสอบมักใช้กฎ 68–95–99.7 เพื่อเช็กคำตอบคร่าวๆ หรือออกโจทย์โดยไม่ให้ตาราง <var>Z</var> เมื่อค่า <var>Z</var> ลงตัวที่ <span class="nw">±1, ±2, ±3</span></span>
        </div>
      </div>

      <!-- Case 4: 4 Visual Z-Table Area Cases -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill amber">เทคนิคที่ 4</span> คู่มือภาพแรเงาพื้นที่ใต้โค้งมาตรฐาน <var>Z</var> ทั้ง 4 รูปแบบหลัก</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="คู่มือภาพแรเงาพื้นที่ใต้โค้งปกติมาตรฐาน Z ทั้ง 4 กรณี">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Box TL: P(Z < a) -->
              <rect x="14" y="14" width="152" height="78" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.1"/>
              <text x="90" y="27" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1e3a8a">1) P(Z &lt; a) : อ่านตารางตรงๆ</text>
              <path d="M 32 72 C 50 71, 62 56, 74 44 C 82 37, 94 37, 102 44 L 106 49 L 106 72 Z" fill="#93c5fd" fill-opacity="0.72"/>
              <path d="M 32 72 C 50 71, 62 56, 74 44 C 82 37, 94 37, 102 44 C 114 56, 126 71, 144 72" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
              <line x1="26" y1="72" x2="152" y2="72" stroke="#475569" stroke-width="1.1"/>
              <line x1="88" y1="38" x2="88" y2="74" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="2,2"/>
              <line x1="106" y1="49" x2="106" y2="74" stroke="#1d4ed8" stroke-width="1.2"/>
              <text x="88" y="84" text-anchor="middle" font-size="7.8" font-weight="700" fill="#64748b">0</text>
              <text x="106" y="84" text-anchor="middle" font-size="8" font-weight="700" fill="#1d4ed8">a</text>

              <!-- Box TR: P(Z > a) -->
              <rect x="174" y="14" width="152" height="78" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.1"/>
              <text x="250" y="27" text-anchor="middle" font-size="8.6" font-weight="700" fill="#991b1b">2) P(Z &gt; a) = 1 − P(Z &lt; a)</text>
              <path d="M 266 72 L 266 49 C 276 58, 288 71, 304 72 Z" fill="#fca5a5" fill-opacity="0.8"/>
              <path d="M 192 72 C 210 71, 222 56, 234 44 C 242 37, 254 37, 262 44 C 274 56, 286 71, 304 72" fill="none" stroke="#dc2626" stroke-width="1.6"/>
              <line x1="186" y1="72" x2="312" y2="72" stroke="#475569" stroke-width="1.1"/>
              <line x1="248" y1="38" x2="248" y2="74" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="2,2"/>
              <line x1="266" y1="49" x2="266" y2="74" stroke="#dc2626" stroke-width="1.2"/>
              <text x="248" y="84" text-anchor="middle" font-size="7.8" font-weight="700" fill="#64748b">0</text>
              <text x="266" y="84" text-anchor="middle" font-size="8" font-weight="700" fill="#dc2626">a</text>

              <!-- Box BL: P(a < Z < b) -->
              <rect x="14" y="98" width="152" height="78" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1.1"/>
              <text x="90" y="111" text-anchor="middle" font-size="8.4" font-weight="700" fill="#166534">3) P(a&lt;Z&lt;b) = P(&lt;b) − P(&lt;a)</text>
              <path d="M 70 156 L 70 133 C 79 122, 95 121, 104 130 L 110 137 L 110 156 Z" fill="#86efac" fill-opacity="0.78"/>
              <path d="M 32 156 C 50 155, 62 140, 74 128 C 82 121, 94 121, 102 128 C 114 140, 126 155, 144 156" fill="none" stroke="#16a34a" stroke-width="1.6"/>
              <line x1="26" y1="156" x2="152" y2="156" stroke="#475569" stroke-width="1.1"/>
              <line x1="70" y1="133" x2="70" y2="158" stroke="#16a34a" stroke-width="1.2"/>
              <line x1="110" y1="137" x2="110" y2="158" stroke="#16a34a" stroke-width="1.2"/>
              <text x="70" y="168" text-anchor="middle" font-size="8" font-weight="700" fill="#166534">a</text>
              <text x="110" y="168" text-anchor="middle" font-size="8" font-weight="700" fill="#166534">b</text>

              <!-- Box BR: Symmetry P(Z < -a) = P(Z > a) -->
              <rect x="174" y="98" width="152" height="78" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.1"/>
              <text x="250" y="111" text-anchor="middle" font-size="8.4" font-weight="700" fill="#92400e">4) สมมาตร: P(Z&lt;−a) = P(Z&gt;a)</text>
              <path d="M 192 156 C 208 155, 220 142, 230 133 L 230 156 Z" fill="#fcd34d" fill-opacity="0.8"/>
              <path d="M 266 156 L 266 133 C 276 142, 288 155, 304 156 Z" fill="#fcd34d" fill-opacity="0.45"/>
              <path d="M 192 156 C 210 155, 222 140, 234 128 C 242 121, 254 121, 262 128 C 274 140, 286 155, 304 156" fill="none" stroke="#d97706" stroke-width="1.6"/>
              <line x1="186" y1="156" x2="312" y2="156" stroke="#475569" stroke-width="1.1"/>
              <line x1="248" y1="122" x2="248" y2="158" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="2,2"/>
              <line x1="230" y1="133" x2="230" y2="158" stroke="#d97706" stroke-width="1.2"/>
              <line x1="266" y1="133" x2="266" y2="158" stroke="#d97706" stroke-width="1.2" stroke-dasharray="2.5,2"/>
              <text x="230" y="168" text-anchor="middle" font-size="8" font-weight="700" fill="#b45309">−a</text>
              <text x="248" y="168" text-anchor="middle" font-size="7.8" font-weight="700" fill="#64748b">0</text>
              <text x="266" y="168" text-anchor="middle" font-size="8" font-weight="700" fill="#b45309">+a</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line"><strong>ขั้นตอนทำโจทย์ปกติไม่ให้พลาด:</strong> (1) แปลงค่า <var>X</var> เป็น <var>Z</var> → (2) วาดโค้งแรเงาพื้นที่ที่โจทย์ถาม → (3) เทียบตาราง</span>
          <span class="eq-line">หากโจทย์ถาม <strong>จำนวนคน</strong> ให้เอาความน่าจะเป็น (พื้นที่ใต้โค้ง) คูณกับจำนวนคนทั้งหมด <var>N</var> ในขั้นตอนสุดท้ายเสมอ</span>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;
