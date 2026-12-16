window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch5 = `
<style>
  /* สไตล์เฉพาะสำหรับเศษส่วน รูทครอบครบ (รวมรากที่ n และรูทซ้อน) และการจัดตัดคำภาษาไทย */
  #ch5-view {
    word-break: normal;
    overflow-wrap: break-word;
    line-break: strict;
  }
  #ch5-view .nw {
    white-space: nowrap;
  }
  #ch5-view .formula-box .eq-line {
    display: block;
    line-height: 2.15;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-bottom: 6px;
  }
  #ch5-view .formula-box .eq-line:last-child {
    margin-bottom: 0;
  }
  #ch5-view .decomp-eq .eq-line {
    line-height: 2;
  }
  #ch5-view td,
  #ch5-view th {
    line-height: 1.85;
    vertical-align: middle;
  }
  #ch5-view .callout {
    line-height: 2;
  }
  #ch5-view .callout .callout-item {
    display: block;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-top: 6px;
  }

  /* เศษส่วนแนวตั้ง */
  #ch5-view .m-frac {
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
  #ch5-view .m-frac > .m-num {
    display: block;
    padding: 0 0.28em 0.14em;
    border-bottom: 1.35px solid currentColor;
    text-align: center;
    text-indent: 0;
  }
  #ch5-view .m-frac > .m-den {
    display: block;
    padding: 0.14em 0.28em 0;
    text-align: center;
    text-indent: 0;
  }

  /* เศษส่วนขนาดย่อสำหรับเลขชี้กำลังหรือฐาน log */
  #ch5-view .m-frac-sm {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    vertical-align: middle;
    margin: 0 0.08em;
    line-height: 1.05;
    font-size: 0.78em;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch5-view .m-frac-sm > .m-num {
    display: block;
    padding: 0 0.2em 0.08em;
    border-bottom: 1.15px solid currentColor;
    text-align: center;
    text-indent: 0;
  }
  #ch5-view .m-frac-sm > .m-den {
    display: block;
    padding: 0.08em 0.2em 0;
    text-align: center;
    text-indent: 0;
  }

  /* วงเล็บทรงสูงสำหรับครอบเศษส่วน */
  #ch5-view .m-paren-tall {
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch5-view .m-paren-tall > .m-p {
    font-size: 1.65em;
    font-weight: 400;
    line-height: 1;
    margin: 0 0.04em;
  }

  /* เครื่องหมายรากที่สองและรากที่ n แบบครอบครบส่วน */
  #ch5-view .m-sqrt {
    display: inline-block;
    position: relative;
    padding-left: 0.66em;
    vertical-align: baseline;
    white-space: nowrap;
    text-indent: 0;
    margin: 0 0.06em;
  }
  #ch5-view .m-sqrt.has-idx {
    padding-left: 0.86em;
  }
  #ch5-view .m-sqrt-idx {
    position: absolute;
    left: 0.02em;
    top: -0.18em;
    font-size: 0.68em;
    font-weight: 600;
    line-height: 1;
    text-indent: 0;
  }
  #ch5-view .m-sqrt-hook {
    position: absolute;
    left: 0;
    top: 0;
    width: 0.68em;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  #ch5-view .m-sqrt.has-idx > .m-sqrt-hook {
    left: 0.2em;
  }
  #ch5-view .m-sqrt-body {
    display: block;
    border-top: 1.4px solid currentColor;
    padding: 0.08em 0.22em 0.02em 0.1em;
    line-height: 1.24;
    text-indent: 0;
  }
  #ch5-view .m-sqrt.outer > .m-sqrt-body {
    padding-top: 0.26em;
  }
</style>

<div class="chapter-view active" id="ch5-view">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.4 เพิ่มเติม สสวท. (หลักสูตร 2560) • บทที่ 5</span>
    <h2>ฟังก์ชันเอกซ์โพเนนเชียลและฟังก์ชันลอการิทึม — สรุปทบทวนสอบ</h2>
    <p>ตรงตามกรอบเนื้อหาหลักสูตร สสวท. ปรับปรุง 2560: เลขยกกำลังและค่าหลักของรากที่ <var>n</var> ฟังก์ชันเอกซ์โพเนนเชียล ฟังก์ชันลอการิทึม สมบัติของลอการิทึม การแก้สมการและอสมการ พร้อมจุดหลอกและแผนภาพกราฟ</p>
  </section>

  <!-- SECTION 5.1 -->
  <section class="card" id="sec-ch5-formulas">
    <div class="section-title">
      <div class="section-num">5.1</div>
      <h3>รวมสูตร เลขยกกำลัง รากที่ <var>n</var> เอกซ์โพเนนเชียล ลอการิทึม และสมการ–อสมการ</h3>
    </div>

    <div class="grid-2">
      <div class="mini-card">
        <h5>1. เลขยกกำลังและค่าหลักของรากที่ <var>n</var> ในระบบจำนวนจริง</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;สมบัติเลขยกกำลัง: <span class="nw"><var>a</var><sup><var>m</var></sup><var>a</var><sup><var>n</var></sup> = <var>a</var><sup><var>m</var>+<var>n</var></sup></span>, <span class="nw"><span class="m-frac"><span class="m-num"><var>a</var><sup><var>m</var></sup></span><span class="m-den"><var>a</var><sup><var>n</var></sup></span></span> = <var>a</var><sup><var>m</var>−<var>n</var></sup></span>, <span class="nw">(<var>a</var><sup><var>m</var></sup>)<sup><var>n</var></sup> = <var>a</var><sup><var>mn</var></sup></span>, <span class="nw">(<var>ab</var>)<sup><var>n</var></sup> = <var>a</var><sup><var>n</var></sup><var>b</var><sup><var>n</var></sup></span></span>
          <span class="eq-line">•&nbsp;กำลังศูนย์ ลบ และเศษส่วน: <span class="nw"><var>a</var><sup>0</sup> = 1</span> (<span class="nw"><var>a</var> ≠ 0</span>), <span class="nw"><var>a</var><sup>−<var>n</var></sup> = <span class="m-frac"><span class="m-num">1</span><span class="m-den"><var>a</var><sup><var>n</var></sup></span></span></span>, <span class="nw"><var>a</var><sup><span class="m-frac-sm"><span class="m-num"><var>m</var></span><span class="m-den"><var>n</var></span></span></sup> = (<span class="m-sqrt has-idx"><span class="m-sqrt-idx"><var>n</var></span><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>a</var></span></span>)<sup><var>m</var></sup></span></span>
          <span class="eq-line">•&nbsp;ค่าหลักของรากที่ <var>n</var>: เมื่อ <var>n</var> คู่ <span class="nw"><span class="m-sqrt has-idx"><span class="m-sqrt-idx"><var>n</var></span><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>a</var><sup><var>n</var></sup></span></span> = |<var>a</var>|</span> (ในรูท <span class="nw">≥ 0</span>) | เมื่อ <var>n</var> คี่ <span class="nw"><span class="m-sqrt has-idx"><span class="m-sqrt-idx"><var>n</var></span><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>a</var><sup><var>n</var></sup></span></span> = <var>a</var></span></span>
          <span class="eq-line">•&nbsp;สูตรลัดถอดรูทซ้อน (<span class="nw"><var>a</var> ≥ <var>b</var> &gt; 0</span>): <span class="nw"><span class="m-sqrt outer"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body">(<var>a</var> + <var>b</var>) ± 2<span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>ab</var></span></span></span></span> = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>a</var></span></span> ± <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>b</var></span></span></span></span>
        </div>
      </div>

      <div class="mini-card">
        <h5>2. ฟังก์ชันเอกซ์โพเนนเชียลและฟังก์ชันลอการิทึม</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;เอกซ์โพเนนเชียล: <span class="nw"><var>y</var> = <var>a</var><sup><var>x</var></sup></span> (<span class="nw"><var>a</var> &gt; 0, <var>a</var> ≠ 1</span>) มี <span class="nw"><var>D</var><sub><var>f</var></sub> = ℝ</span>, <span class="nw"><var>R</var><sub><var>f</var></sub> = (0, ∞)</span> และ <span class="nw"><var>a</var><sup><var>x</var></sup> &gt; 0</span> เสมอ</span>
          <span class="eq-line">•&nbsp;ลอการิทึม (ตัวผกผัน): <span class="nw"><var>y</var> = log<sub><var>a</var></sub><var>x</var> ⇔ <var>x</var> = <var>a</var><sup><var>y</var></sup></span> (<span class="nw"><var>a</var> &gt; 0, <var>a</var> ≠ 1, <var>x</var> &gt; 0</span>)</span>
          <span class="eq-line">•&nbsp;โดเมนและเรนจ์ของลอก: <span class="nw"><var>D</var><sub><var>f</var></sub> = (0, ∞)</span>, <span class="nw"><var>R</var><sub><var>f</var></sub> = ℝ</span> ผ่านจุด <span class="nw">(1, 0)</span> และมีแกน <var>Y</var> เป็นเส้นกำกับ</span>
          <span class="eq-line">•&nbsp;ฟังก์ชันเพิ่มและลด (ใช้เหมือนกันทั้งคู่): ฐาน <span class="nw"><var>a</var> &gt; 1</span> เป็น <strong>ฟังก์ชันเพิ่ม</strong> | ฐาน <span class="nw">0 &lt; <var>a</var> &lt; 1</span> เป็น <strong>ฟังก์ชันลด</strong></span>
        </div>
      </div>

      <div class="mini-card">
        <h5>3. สมบัติของลอการิทึม (10 สูตรหลักที่ต้องใช้คล่อง)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;พื้นฐาน: <span class="nw">log<sub><var>a</var></sub>1 = 0</span>, <span class="nw">log<sub><var>a</var></sub><var>a</var> = 1</span> และ <span class="nw"><var>a</var><sup>log<sub><var>a</var></sub><var>M</var></sup> = <var>M</var></span> (เมื่อ <span class="nw"><var>M</var> &gt; 0</span>)</span>
          <span class="eq-line">•&nbsp;ผลคูณและผลหาร: <span class="nw">log<sub><var>a</var></sub>(<var>MN</var>) = log<sub><var>a</var></sub><var>M</var> + log<sub><var>a</var></sub><var>N</var></span> | <span class="nw">log<sub><var>a</var></sub><span class="m-paren-tall"><span class="m-p">(</span><span class="m-frac"><span class="m-num"><var>M</var></span><span class="m-den"><var>N</var></span></span><span class="m-p">)</span></span> = log<sub><var>a</var></sub><var>M</var> − log<sub><var>a</var></sub><var>N</var></span></span>
          <span class="eq-line">•&nbsp;เลขชี้กำลัง: <span class="nw">log<sub><var>a</var></sub><var>M</var><sup><var>k</var></sup> = <var>k</var> log<sub><var>a</var></sub><var>M</var></span> และ <span class="nw">log<sub><var>a</var><sup><var>p</var></sup></sub><var>M</var><sup><var>q</var></sup> = <span class="m-frac"><span class="m-num"><var>q</var></span><span class="m-den"><var>p</var></span></span> log<sub><var>a</var></sub><var>M</var></span> (<span class="nw"><var>p</var> ≠ 0</span>)</span>
          <span class="eq-line">•&nbsp;เปลี่ยนฐาน: <span class="nw">log<sub><var>a</var></sub><var>b</var> = <span class="m-frac"><span class="m-num">log<sub><var>c</var></sub><var>b</var></span><span class="m-den">log<sub><var>c</var></sub><var>a</var></span></span> = <span class="m-frac"><span class="m-num">1</span><span class="m-den">log<sub><var>b</var></sub><var>a</var></span></span></span> และ <span class="nw">log<sub><var>a</var></sub><var>b</var> · log<sub><var>b</var></sub><var>c</var> = log<sub><var>a</var></sub><var>c</var></span></span>
          <span class="eq-line">•&nbsp;ลอกสามัญและธรรมชาติ: <span class="nw">log <var>x</var> = log<sub>10</sub><var>x</var></span> และ <span class="nw">ln <var>x</var> = log<sub><var>e</var></sub><var>x</var></span> (เมื่อ <span class="nw"><var>e</var> ≈ 2.718</span>)</span>
        </div>
      </div>

      <div class="mini-card">
        <h5>4. หลักแก้สมการและอสมการเอกซ์โพเนนเชียลกับลอการิทึม</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;สมการเอกซ์โพ: ทำฐานให้เท่ากัน <span class="nw"><var>a</var><sup><var>u</var></sup> = <var>a</var><sup><var>v</var></sup> ⇔ <var>u</var> = <var>v</var></span> หรือสมมติ <span class="nw"><var>A</var> = <var>a</var><sup><var>x</var></sup> &gt; 0</span> แก้กำลังสอง</span>
          <span class="eq-line">•&nbsp;อสมการฐาน <span class="nw"><var>a</var> &gt; 1</span>: ปลดฐานแล้ว <strong>คงเครื่องหมายเดิม</strong> (<span class="nw"><var>a</var><sup><var>u</var></sup> &lt; <var>a</var><sup><var>v</var></sup> ⇔ <var>u</var> &lt; <var>v</var></span>)</span>
          <span class="eq-line">•&nbsp;อสมการฐาน <span class="nw">0 &lt; <var>a</var> &lt; 1</span>: ปลดฐานแล้ว <strong>กลับเครื่องหมายอสมการ</strong> (<span class="nw"><var>a</var><sup><var>u</var></sup> &lt; <var>a</var><sup><var>v</var></sup> ⇔ <var>u</var> &gt; <var>v</var></span>)</span>
          <span class="eq-line">•&nbsp;เงื่อนไขบังคับของลอการิทึม: ทุกสมการและอสมการต้องตรวจ <strong class="nw">หลัง log &gt; 0</strong> และ <strong class="nw">ฐาน &gt; 0, ≠ 1</strong> แล้วอินเตอร์เซกต์กับคำตอบทุกครั้ง</span>
        </div>
      </div>
    </div>

    <div class="callout warn">
      <strong>3 จุดหลอกที่ออกสอบบ่อยที่สุดในบทเอกซ์โพเนนเชียลและลอการิทึม (สสวท. 2560):</strong>
      <span class="callout-item">•&nbsp;<strong>ปลดฐาน <span class="mono nw">0 &lt; <var>a</var> &lt; 1</span> ในอสมการแล้วลืมกลับเครื่องหมาย:</strong> เช่น <span class="mono nw"><span class="m-paren-tall"><span class="m-p">(</span><span class="m-frac"><span class="m-num">1</span><span class="m-den">2</span></span><span class="m-p">)</span></span><sup><var>x</var></sup> &lt; <span class="m-paren-tall"><span class="m-p">(</span><span class="m-frac"><span class="m-num">1</span><span class="m-den">2</span></span><span class="m-p">)</span></span><sup>3</sup></span> ต้องได้ <span class="mono nw"><var>x</var> &gt; 3</span> (ไม่ใช่ <span class="nw"><var>x</var> &lt; 3</span>)</span>
      <span class="callout-item">•&nbsp;<strong>แก้อสมการลอการิทึมแล้วลืมคุมเงื่อนไขหลัง <span class="mono nw">log &gt; 0</span>:</strong> เช่น <span class="mono nw">log<sub>2</sub>(<var>x</var> − 1) &lt; 3</span> ต้องคุมสองฝั่งเป็น <span class="mono nw">0 &lt; <var>x</var> − 1 &lt; 8</span> จะได้คำตอบ <span class="mono nw">1 &lt; <var>x</var> &lt; 9</span> (ห้ามตอบแค่ <span class="nw"><var>x</var> &lt; 9</span>)</span>
      <span class="callout-item">•&nbsp;<strong>จำสับสนสมบัติลอการิทึมที่ผิดบ่อย:</strong> <span class="mono nw">log<sub><var>a</var></sub>(<var>M</var> + <var>N</var>) ≠ log<sub><var>a</var></sub><var>M</var> + log<sub><var>a</var></sub><var>N</var></span>, <span class="mono nw"><span class="m-frac"><span class="m-num">log<sub><var>a</var></sub><var>M</var></span><span class="m-den">log<sub><var>a</var></sub><var>N</var></span></span> ≠ log<sub><var>a</var></sub><span class="m-paren-tall"><span class="m-p">(</span><span class="m-frac"><span class="m-num"><var>M</var></span><span class="m-den"><var>N</var></span></span><span class="m-p">)</span></span></span> และ <span class="mono nw">(log<sub><var>a</var></sub><var>M</var>)<sup>2</sup> ≠ 2 log<sub><var>a</var></sub><var>M</var></span></span>
    </div>
  </section>

  <!-- SECTION 5.2 -->
  <section class="card" id="sec-ch5-table">
    <div class="section-title">
      <div class="section-num">5.2</div>
      <h3>ตารางเปรียบเทียบเอกซ์โพเนนเชียลกับลอการิทึม และรวมรูปแบบสมการ–จุดพลาดยอดฮิต</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ประเด็นเปรียบเทียบ (<var>a</var> &gt; 0, <var>a</var> ≠ 1)</th>
            <th>ฟังก์ชันเอกซ์โพเนนเชียล (<var>y</var> = <var>a</var><sup><var>x</var></sup>)</th>
            <th>ฟังก์ชันลอการิทึม (<var>y</var> = log<sub><var>a</var></sub><var>x</var>)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>โดเมน (<var>D</var><sub><var>f</var></sub>) และเรนจ์ (<var>R</var><sub><var>f</var></sub>)</strong></td>
            <td><span class="nw"><var>D</var><sub><var>f</var></sub> = ℝ</span> และ <span class="nw"><var>R</var><sub><var>f</var></sub> = (0, ∞)</span></td>
            <td><span class="nw"><var>D</var><sub><var>f</var></sub> = (0, ∞)</span> และ <span class="nw"><var>R</var><sub><var>f</var></sub> = ℝ</span></td>
          </tr>
          <tr>
            <td><strong>จุดตัดแกนสำคัญ (ผ่านทุกฐาน)</strong></td>
            <td>ตัดแกน <var>Y</var> ที่ <strong class="nw">(0, 1)</strong> (ไม่ตัดแกน <var>X</var>)</td>
            <td>ตัดแกน <var>X</var> ที่ <strong class="nw">(1, 0)</strong> (ไม่ตัดแกน <var>Y</var>)</td>
          </tr>
          <tr>
            <td><strong>เส้นกำกับกราฟ (Asymptote)</strong></td>
            <td>แกน <var>X</var> (เส้นตรง <span class="nw"><var>y</var> = 0</span>)</td>
            <td>แกน <var>Y</var> (เส้นตรง <span class="nw"><var>x</var> = 0</span>)</td>
          </tr>
          <tr>
            <td><strong>ลักษณะกราฟเมื่อ <span class="nw"><var>a</var> &gt; 1</span></strong></td>
            <td><span class="pill blue">ฟังก์ชันเพิ่ม</span> พุ่งขึ้นทางขวาอย่างรวดเร็ว</td>
            <td><span class="pill blue">ฟังก์ชันเพิ่ม</span> โค้งขึ้นช้าลงทางขวา</td>
          </tr>
          <tr>
            <td><strong>ลักษณะกราฟเมื่อ <span class="nw">0 &lt; <var>a</var> &lt; 1</span></strong></td>
            <td><span class="pill green">ฟังก์ชันลด</span> ลดลงเข้าใกล้แกน <var>X</var> ทางขวา</td>
            <td><span class="pill green">ฟังก์ชันลด</span> ลดลงต่อเนื่องจากบนลงล่าง</td>
          </tr>
          <tr>
            <td><strong>ความสัมพันธ์ของกราฟทั้งสอง</strong></td>
            <td colspan="2">เป็น <strong>ฟังก์ชันผกผันซึ่งกันและกัน</strong> กราฟสมมาตรเทียบเส้นตรง <strong class="nw"><var>y</var> = <var>x</var></strong> และสลับพิกัด <span class="nw">(<var>p</var>, <var>q</var>) ↔ (<var>q</var>, <var>p</var>)</span></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead>
          <tr>
            <th>รูปแบบสมการ–อสมการ หรือจุดพลาดที่พบบ่อย</th>
            <th>วิธีแก้และข้อสรุปที่ถูกต้อง</th>
            <th>กับดักที่ต้องระวังเป็นพิเศษ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="mono"><span class="nw"><var>a</var><sup><var>P</var>(<var>x</var>)</sup> = <var>c</var></span> (เมื่อ <span class="nw"><var>c</var> ≤ 0</span>)</td>
            <td>ตอบ <strong>∅</strong> (ไม่มีคำตอบในระบบจำนวนจริง) ทันที</td>
            <td>เพราะ <span class="nw"><var>a</var><sup><var>P</var>(<var>x</var>)</sup> &gt; 0</span> เสมอ ไม่สามารถเท่ากับ 0 หรือติดลบได้</td>
          </tr>
          <tr>
            <td class="mono"><span class="nw"><var>a</var><sup>2<var>x</var></sup> + <var>b</var><var>a</var><sup><var>x</var></sup> + <var>c</var> = 0</span></td>
            <td>แทน <span class="nw"><var>A</var> = <var>a</var><sup><var>x</var></sup></span> แล้วแยกตัวประกอบแก้หาค่า <var>A</var></td>
            <td>ต้องตัดค่าราก <span class="nw"><var>A</var> ≤ 0</span> ทิ้งก่อนเสมอ เหลือเฉพาะ <span class="nw"><var>A</var> &gt; 0</span></td>
          </tr>
          <tr>
            <td class="mono"><span class="nw">log<sub><var>a</var></sub><var>P</var>(<var>x</var>) = log<sub><var>a</var></sub><var>Q</var>(<var>x</var>)</span></td>
            <td>จับ <span class="nw"><var>P</var>(<var>x</var>) = <var>Q</var>(<var>x</var>)</span> แล้วแก้สมการหาค่า <var>x</var></td>
            <td>ต้องตรวจคำตอบทุกตัวว่าทำให้ <span class="nw"><var>P</var>(<var>x</var>) &gt; 0</span> และ <span class="nw"><var>Q</var>(<var>x</var>) &gt; 0</span></td>
          </tr>
          <tr>
            <td class="mono"><span class="nw">log<sub><var>a</var></sub><var>P</var>(<var>x</var>) &lt; <var>k</var></span></td>
            <td><span class="nw"><var>a</var> &gt; 1</span> ได้ <strong class="nw">0 &lt; <var>P</var>(<var>x</var>) &lt; <var>a</var><sup><var>k</var></sup></strong> | <span class="nw">0 &lt; <var>a</var> &lt; 1</span> ได้ <strong class="nw"><var>P</var>(<var>x</var>) &gt; <var>a</var><sup><var>k</var></sup></strong></td>
            <td>กรณี <span class="nw"><var>a</var> &gt; 1</span> ห้ามลืมคุมขอบล่าง <span class="nw">&gt; 0</span> และกรณี <span class="nw">0 &lt; <var>a</var> &lt; 1</span> ต้องกลับเครื่องหมาย</td>
          </tr>
          <tr>
            <td class="mono"><span class="nw">log<sub><var>a</var></sub>(<var>x</var><sup>2</sup>)</span> เทียบกับ <span class="nw">2 log<sub><var>a</var></sub><var>x</var></span></td>
            <td>รูปที่ถูกต้องสำหรับทุก <span class="nw"><var>x</var> ≠ 0</span> คือ <strong class="nw">2 log<sub><var>a</var></sub>|<var>x</var>|</strong></td>
            <td>ถ้า <span class="nw"><var>x</var> &lt; 0</span> ค่า <span class="nw">log<sub><var>a</var></sub>(<var>x</var><sup>2</sup>)</span> หาได้ แต่ <span class="nw">log<sub><var>a</var></sub><var>x</var></span> หาค่าไม่ได้</td>
          </tr>
          <tr>
            <td class="mono"><span class="nw"><span class="m-frac"><span class="m-num">log<sub><var>a</var></sub><var>M</var></span><span class="m-den">log<sub><var>a</var></sub><var>N</var></span></span></span> เทียบกับ <span class="nw">log<sub><var>a</var></sub><span class="m-paren-tall"><span class="m-p">(</span><span class="m-frac"><span class="m-num"><var>M</var></span><span class="m-den"><var>N</var></span></span><span class="m-p">)</span></span></span></td>
            <td>ก้อนซ้ายคือสูตรเปลี่ยนฐานได้ <strong class="nw">log<sub><var>N</var></sub><var>M</var></strong> | ก้อนขวาคือ <strong class="nw">log<sub><var>a</var></sub><var>M</var> − log<sub><var>a</var></sub><var>N</var></strong></td>
            <td>ห้ามนำผลหารของลอการิทึมมาเปลี่ยนเป็นการลบกันเด็ดขาด</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 5.3 -->
  <section class="card" id="sec-ch5-cases">
    <div class="section-title">
      <div class="section-num">5.3</div>
      <h3>แผนภาพเทคนิคทำโจทย์ 4 กรณีออกสอบบ่อย</h3>
    </div>
    <p>รวมภาพกราฟเอกซ์โพเนนเชียล กราฟลอการิทึม ความสมมาตรของฟังก์ชันผกผัน และผังตัดสินใจแก้อสมการ 3 ขั้นตอน</p>

    <div class="decomp-grid">
      <!-- Case 1: Exponential Graph -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">เทคนิคที่ 1</span> กราฟเอกซ์โพเนนเชียล <var>y</var> = <var>a</var><sup><var>x</var></sup> (เพิ่ม vs ลด)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="176" viewBox="0 0 340 176" style="width:100%; height:auto; display:block;" role="img" aria-label="กราฟฟังก์ชันเอกซ์โพเนนเชียลกรณีฐานมากกว่า 1 และระหว่าง 0 ถึง 1">
              <rect x="6" y="6" width="328" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <text x="170" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">y = aˣ (ผ่านจุด (0, 1) เสมอ • แกน X เป็นเส้นกำกับ)</text>

              <!-- Axes -->
              <line x1="26" y1="134" x2="314" y2="134" stroke="#94a3b8" stroke-width="1.5"/>
              <line x1="170" y1="34" x2="170" y2="148" stroke="#94a3b8" stroke-width="1.5"/>
              <text x="319" y="138" font-size="10" font-weight="700" fill="#64748b">X</text>
              <text x="170" y="31" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">Y</text>

              <!-- Asymptote highlight -->
              <line x1="32" y1="134" x2="308" y2="134" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>

              <!-- Curve a > 1 -->
              <path d="M 38 132 C 102 130.5, 144 124, 170 106 C 190 92, 208 68, 222 40" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
              <text x="272" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">a &gt; 1</text>
              <text x="272" y="68" text-anchor="middle" font-size="10" font-weight="600" fill="#1e3a8a">(ฟังก์ชันเพิ่ม)</text>

              <!-- Curve 0 < a < 1 -->
              <path d="M 302 132 C 238 130.5, 196 124, 170 106 C 150 92, 132 68, 118 40" fill="none" stroke="#0f766e" stroke-width="2.4"/>
              <text x="68" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">0 &lt; a &lt; 1</text>
              <text x="68" y="68" text-anchor="middle" font-size="10" font-weight="600" fill="#115e59">(ฟังก์ชันลด)</text>

              <!-- Intersection (0, 1) -->
              <circle cx="170" cy="106" r="4.2" fill="#dc2626"/>
              <text x="170" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b" paint-order="stroke" stroke="#ffffff" stroke-width="3">(0, 1)</text>

              <!-- Bottom note -->
              <text x="170" y="160" text-anchor="middle" font-size="10.2" font-weight="700" fill="#b91c1c">เส้นกำกับ y = 0 : กราฟอยู่เหนือแกน X ตลอด (aˣ &gt; 0 เสมอ)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">เทียบฐานเดียวกันบนกราฟ: เมื่อ <span class="nw"><var>x</var> &gt; 0</span> ฐานยิ่งมากกราฟยิ่งชันขึ้น (เช่น <span class="nw">3<sup><var>x</var></sup> &gt; 2<sup><var>x</var></sup></span>)</span>
          <span class="eq-line">เลื่อนขึ้น–ลง <span class="nw"><var>y</var> = <var>a</var><sup><var>x</var></sup> + <var>k</var></span> ⇒ เส้นกำกับเลื่อนเป็น <span class="nw"><var>y</var> = <var>k</var></span> และเรนจ์เป็น <span class="nw">(<var>k</var>, ∞)</span></span>
        </div>
      </div>

      <!-- Case 2: Logarithmic Graph -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill green">เทคนิคที่ 2</span> กราฟลอการิทึม <var>y</var> = log<sub><var>a</var></sub><var>x</var> (เพิ่ม vs ลด)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="176" viewBox="0 0 340 176" style="width:100%; height:auto; display:block;" role="img" aria-label="กราฟฟังก์ชันลอการิทึมกรณีฐานมากกว่า 1 และระหว่าง 0 ถึง 1">
              <rect x="6" y="6" width="328" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <text x="170" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">y = logₐ x (ผ่านจุด (1, 0) เสมอ • แกน Y เป็นเส้นกำกับ)</text>

              <!-- Axes -->
              <line x1="60" y1="94" x2="314" y2="94" stroke="#94a3b8" stroke-width="1.5"/>
              <line x1="88" y1="34" x2="88" y2="150" stroke="#94a3b8" stroke-width="1.5"/>
              <text x="319" y="98" font-size="10" font-weight="700" fill="#64748b">X</text>
              <text x="88" y="31" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">Y</text>

              <!-- Asymptote highlight -->
              <line x1="88" y1="36" x2="88" y2="148" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4,3"/>
              <text x="47" y="76" text-anchor="middle" font-size="9.8" font-weight="700" fill="#b91c1c">เส้นกำกับ</text>
              <text x="47" y="90" text-anchor="middle" font-size="9.8" font-weight="700" fill="#b91c1c">x = 0</text>
              <text x="47" y="106" text-anchor="middle" font-size="9.5" font-weight="600" fill="#64748b">(D = (0, ∞))</text>

              <!-- Curve a > 1 -->
              <path d="M 94 148 C 98 124, 112 108, 136 94 C 168 75, 218 58, 300 44" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
              <text x="256" y="70" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1d4ed8">a &gt; 1 (ฟังก์ชันเพิ่ม)</text>

              <!-- Curve 0 < a < 1 -->
              <path d="M 94 40 C 98 64, 112 80, 136 94 C 168 113, 218 130, 300 144" fill="none" stroke="#0f766e" stroke-width="2.4"/>
              <text x="256" y="122" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0f766e">0 &lt; a &lt; 1 (ฟังก์ชันลด)</text>

              <!-- Intersection (1, 0) -->
              <circle cx="136" cy="94" r="4.2" fill="#dc2626"/>
              <text x="162" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b" paint-order="stroke" stroke="#ffffff" stroke-width="3">(1, 0)</text>

              <!-- Bottom note -->
              <text x="196" y="162" text-anchor="middle" font-size="10.2" font-weight="700" fill="#334155">กราฟอยู่ทางขวาของแกน Y ทั้งหมด (x &gt; 0 เสมอ)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">จำเครื่องหมายค่า <span class="nw">log<sub><var>a</var></sub><var>x</var></span>: ถ้า <span class="nw"><var>a</var></span> และ <span class="nw"><var>x</var></span> อยู่ฝั่งเดียวกับ 1 ทั้งคู่ ⇒ <strong>บวก</strong> | อยู่คนละฝั่ง ⇒ <strong>ลบ</strong></span>
          <span class="eq-line">เลื่อนซ้าย–ขวา <span class="nw"><var>y</var> = log<sub><var>a</var></sub>(<var>x</var> − <var>h</var>)</span> ⇒ เส้นกำกับเลื่อนเป็น <span class="nw"><var>x</var> = <var>h</var></span> และโดเมนเป็น <span class="nw">(<var>h</var>, ∞)</span></span>
        </div>
      </div>

      <!-- Case 3: Symmetry of a^x and log_a x -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill red">เทคนิคที่ 3</span> ความสมมาตรของ <var>y</var> = <var>a</var><sup><var>x</var></sup> และ <var>y</var> = log<sub><var>a</var></sub><var>x</var> เทียบ <var>y</var> = <var>x</var></h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="176" viewBox="0 0 340 176" style="width:100%; height:auto; display:block;" role="img" aria-label="ความสมมาตรระหว่างกราฟเอกซ์โพเนนเชียลและลอการิทึมเทียบเส้นตรง y = x">
              <rect x="6" y="6" width="328" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Axes (origin at 90, 122, scale 28px) -->
              <line x1="30" y1="122" x2="214" y2="122" stroke="#94a3b8" stroke-width="1.5"/>
              <line x1="90" y1="18" x2="90" y2="158" stroke="#94a3b8" stroke-width="1.5"/>
              <text x="218" y="126" font-size="10" font-weight="700" fill="#64748b">X</text>
              <text x="90" y="15" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">Y</text>

              <!-- Line y = x -->
              <line x1="56" y1="156" x2="192" y2="20" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,3"/>
              <text x="196" y="24" font-size="10.5" font-weight="700" fill="#475569">y = x</text>

              <!-- Curve y = a^x (a > 1) -->
              <path d="M 34 116 C 62 112, 76 105, 90 94 C 106 81, 120 62, 136 26" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
              <text x="131" y="25" text-anchor="end" font-size="11" font-weight="700" fill="#1d4ed8">y = aˣ</text>

              <!-- Curve y = log_a x (a > 1) -->
              <path d="M 98 156 C 104 140, 110 132, 118 122 C 131 106, 150 91, 206 66" fill="none" stroke="#dc2626" stroke-width="2.4"/>
              <text x="198" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">y = logₐ x</text>

              <!-- Mirror pair 1: (0,1) <-> (1,0) -->
              <line x1="90" y1="94" x2="118" y2="122" stroke="#0f766e" stroke-width="1.3" stroke-dasharray="3,2"/>
              <circle cx="90" cy="94" r="3.8" fill="#1d4ed8"/>
              <text x="83" y="92" text-anchor="end" font-size="9.8" font-weight="700" fill="#1e3a8a">(0, 1)</text>
              <circle cx="118" cy="122" r="3.8" fill="#dc2626"/>
              <text x="122" y="136" font-size="9.8" font-weight="700" fill="#991b1b">(1, 0)</text>

              <!-- Mirror pair 2: (1,a) <-> (a,1) -->
              <line x1="118" y1="66" x2="146" y2="94" stroke="#0f766e" stroke-width="1.3" stroke-dasharray="3,2"/>
              <circle cx="118" cy="66" r="3.8" fill="#1d4ed8"/>
              <text x="111" y="63" text-anchor="end" font-size="9.8" font-weight="700" fill="#1e3a8a">(1, a)</text>
              <circle cx="146" cy="94" r="3.8" fill="#dc2626"/>
              <text x="152" y="104" font-size="9.8" font-weight="700" fill="#991b1b">(a, 1)</text>

              <!-- Right summary panel -->
              <rect x="226" y="34" width="100" height="114" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
              <text x="276" y="52" text-anchor="middle" font-size="10.3" font-weight="700" fill="#1e3a8a">ผกผันกันเสมอ</text>
              <line x1="236" y1="59" x2="316" y2="59" stroke="#e2e8f0" stroke-width="1.2"/>
              <text x="276" y="76" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1d4ed8">y = aˣ</text>
              <text x="276" y="91" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">⇕</text>
              <text x="276" y="106" text-anchor="middle" font-size="10.5" font-weight="600" fill="#dc2626">x = logₐ y</text>
              <line x1="236" y1="114" x2="316" y2="114" stroke="#e2e8f0" stroke-width="1.2"/>
              <text x="276" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">(0, 1) ↔ (1, 0)</text>
              <text x="276" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">(1, a) ↔ (a, 1)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">เปลี่ยนรูปไปมาระหว่างเอกซ์โพกับลอก: <span class="nw">log<sub><var>a</var></sub><var>N</var> = <var>k</var> ⇔ <var>N</var> = <var>a</var><sup><var>k</var></sup></span> (ดันฐานขึ้นยกกำลัง)</span>
          <span class="eq-line">ช่วยหาฟังก์ชันผกผันของ <span class="nw"><var>f</var>(<var>x</var>) = <var>a</var><sup><var>x</var>−<var>h</var></sup> + <var>k</var></span> ได้ทันทีโดยสลับ <var>x</var> กับ <var>y</var> แล้วใส่ <span class="nw">log<sub><var>a</var></sub></span></span>
        </div>
      </div>

      <!-- Case 4: Decision Flowchart for Inequalities -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill amber">เทคนิคที่ 4</span> ผังตัดสินใจ 3 ขั้นตอนแก้อสมการเอกซ์โพและลอการิทึม</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="176" viewBox="0 0 340 176" style="width:100%; height:auto; display:block;" role="img" aria-label="ผังขั้นตอนการแก้อสมการเอกซ์โพเนนเชียลและลอการิทึม">
              <defs>
                <marker id="ch5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
                </marker>
              </defs>
              <rect x="6" y="6" width="328" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Step 1 -->
              <rect x="20" y="14" width="300" height="32" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
              <text x="170" y="34" text-anchor="middle" font-size="10.8" font-weight="700" fill="#92400e">① คุมโดเมนก่อนเสมอ: หลัง log &gt; 0 และฐาน a &gt; 0, a ≠ 1</text>

              <!-- Split arrows -->
              <line x1="170" y1="46" x2="170" y2="53" stroke="#475569" stroke-width="1.5"/>
              <line x1="90" y1="53" x2="250" y2="53" stroke="#475569" stroke-width="1.5"/>
              <line x1="90" y1="53" x2="90" y2="61" stroke="#475569" stroke-width="1.5" marker-end="url(#ch5-arr)"/>
              <line x1="250" y1="53" x2="250" y2="61" stroke="#475569" stroke-width="1.5" marker-end="url(#ch5-arr)"/>

              <!-- Step 2 Left: a > 1 -->
              <rect x="18" y="64" width="144" height="48" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
              <text x="90" y="80" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1e3a8a">② ฐาน a &gt; 1 (เพิ่ม)</text>
              <text x="90" y="95" text-anchor="middle" font-size="10.3" font-weight="700" fill="#1d4ed8">ปลดฐาน → คงเครื่องหมายเดิม</text>
              <text x="90" y="107" text-anchor="middle" font-size="9.8" font-weight="600" fill="#334155">aᵘ &lt; aᵛ ⇔ u &lt; v</text>

              <!-- Step 2 Right: 0 < a < 1 -->
              <rect x="178" y="64" width="144" height="48" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
              <text x="250" y="80" text-anchor="middle" font-size="10.8" font-weight="700" fill="#991b1b">② ฐาน 0 &lt; a &lt; 1 (ลด)</text>
              <text x="250" y="95" text-anchor="middle" font-size="10.3" font-weight="700" fill="#dc2626">ปลดฐาน → กลับเครื่องหมาย!</text>
              <text x="250" y="107" text-anchor="middle" font-size="9.8" font-weight="600" fill="#334155">aᵘ &lt; aᵛ ⇔ u &gt; v</text>

              <!-- Merge arrows -->
              <line x1="90" y1="112" x2="90" y2="120" stroke="#475569" stroke-width="1.5"/>
              <line x1="250" y1="112" x2="250" y2="120" stroke="#475569" stroke-width="1.5"/>
              <line x1="90" y1="120" x2="250" y2="120" stroke="#475569" stroke-width="1.5"/>
              <line x1="170" y1="120" x2="170" y2="128" stroke="#475569" stroke-width="1.5" marker-end="url(#ch5-arr)"/>

              <!-- Step 3 -->
              <rect x="20" y="131" width="300" height="30" rx="6" fill="#f0fdf4" stroke="#15803d" stroke-width="1.6"/>
              <text x="170" y="150" text-anchor="middle" font-size="10.8" font-weight="700" fill="#166534">③ นำช่วงคำตอบจากขั้น ② มาอินเตอร์เซกต์กับโดเมนในขั้น ①</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">หากฐานเป็นตัวแปร <span class="nw"><var>a</var>(<var>x</var>)</span> ต้องแยกทำ 2 กรณีเสมอ: กรณี <span class="nw"><var>a</var>(<var>x</var>) &gt; 1</span> ยูเนียนกับกรณี <span class="nw">0 &lt; <var>a</var>(<var>x</var>) &lt; 1</span></span>
          <span class="eq-line">ตรวจคำตอบช่วงสุดท้ายด้วยเลข 1 ตัวในแต่ละช่วงช่วยกันพลาดเรื่องกลับเครื่องหมายได้เกือบ 100%</span>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;