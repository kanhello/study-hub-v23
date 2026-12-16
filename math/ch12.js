window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch12 = `
<style>
  /* สไตล์เฉพาะสำหรับบทที่ 12: เศษส่วนแนวตั้ง รูทครอบครบ ซิกมา ลิมิต จุดทศนิยมซ้ำ และจัดตัดคำภาษาไทย */
  #ch12-view {
    word-break: normal;
    overflow-wrap: break-word;
    line-break: strict;
  }
  #ch12-view .nw {
    white-space: nowrap;
  }
  #ch12-view .formula-box .eq-line {
    display: block;
    line-height: 2.38;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-bottom: 6px;
  }
  #ch12-view .formula-box .eq-line:last-child {
    margin-bottom: 0;
  }
  #ch12-view .decomp-eq .eq-line {
    line-height: 2.15;
  }
  #ch12-view td,
  #ch12-view th {
    line-height: 1.95;
    vertical-align: middle;
  }
  #ch12-view .callout {
    line-height: 2.1;
  }
  #ch12-view .callout .callout-item {
    display: block;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-top: 6px;
  }

  /* เศษส่วนแนวตั้ง */
  #ch12-view .m-frac {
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
  #ch12-view .m-frac > .m-num {
    display: block;
    padding: 0.06em 0.28em 0.14em;
    border-bottom: 1.35px solid currentColor;
    text-align: center;
    text-indent: 0;
  }
  #ch12-view .m-frac > .m-den {
    display: block;
    padding: 0.14em 0.28em 0;
    text-align: center;
    text-indent: 0;
  }
  #ch12-view .m-frac.compact {
    font-size: 0.86em;
    margin: 0 0.1em;
  }

  /* เครื่องหมายรากที่สองแบบครอบครบส่วน */
  #ch12-view .m-sqrt {
    display: inline-flex;
    align-items: stretch;
    position: relative;
    padding-left: 0.66em;
    vertical-align: middle;
    white-space: nowrap;
    text-indent: 0;
    margin: 0.08em 0.06em;
  }
  #ch12-view .m-sqrt-hook {
    position: absolute;
    left: 0;
    top: 0;
    width: 0.68em;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  #ch12-view .m-sqrt-body {
    display: inline-block;
    border-top: 1.4px solid currentColor;
    padding: 0.1em 0.22em 0.04em 0.1em;
    line-height: 1.24;
    text-indent: 0;
  }

  /* สัญลักษณ์ผลรวมซิกมาแบบซ้อนขอบเขตบน-ล่าง */
  #ch12-view .m-sum {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    vertical-align: middle;
    margin: 0 0.14em;
    line-height: 0.95;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch12-view .m-sum > .m-sum-top,
  #ch12-view .m-sum > .m-sum-bot {
    font-size: 0.68em;
    line-height: 1.05;
    text-indent: 0;
  }
  #ch12-view .m-sum > .m-sum-sym {
    font-size: 1.38em;
    line-height: 0.92;
    text-indent: 0;
  }

  /* สัญลักษณ์ลิมิต (lim ซ้อน n -> infinity) */
  #ch12-view .m-lim {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    vertical-align: middle;
    margin: 0 0.16em;
    line-height: 0.98;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch12-view .m-lim > .m-lim-word {
    font-size: 0.95em;
    line-height: 1;
    text-indent: 0;
  }
  #ch12-view .m-lim > .m-lim-sub {
    font-size: 0.68em;
    line-height: 1.05;
    text-indent: 0;
  }

  /* จุดบนตัวเลขสำหรับทศนิยมซ้ำ (ตามสัญลักษณ์ สสวท.) */
  #ch12-view .m-dot {
    position: relative;
    display: inline-block;
    text-indent: 0;
  }
  #ch12-view .m-dot::after {
    content: "";
    position: absolute;
    top: -0.18em;
    left: 50%;
    width: 2.8px;
    height: 2.8px;
    border-radius: 50%;
    background-color: currentColor;
    transform: translateX(-50%);
  }
</style>

<div class="chapter-view active" id="ch12-view">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.6 เพิ่มเติม สสวท. (หลักสูตร 2560) • บทที่ 12</span>
    <h2>ลำดับและอนุกรม — สรุปทบทวนสอบ</h2>
    <p>ตรงตามกรอบเนื้อหาหลักสูตร สสวท. ปรับปรุง 2560: ลำดับเลขคณิต เรขาคณิต และฮาร์มอนิก ลิมิตของลำดับอนันต์ อนุกรมจำกัด สัญลักษณ์ซิกมา อนุกรมอนันต์ การแปลงทศนิยมซ้ำเป็นเศษส่วน และดอกเบี้ยทบต้น–ค่างวด</p>
  </section>

  <!-- SECTION 12.1 -->
  <section class="card" id="sec-ch12-formulas">
    <div class="section-title">
      <div class="section-num">12.1</div>
      <h3>รวมสูตร ลำดับ ลิมิตของลำดับ อนุกรม ซิกมา ทศนิยมซ้ำ และดอกเบี้ย–ค่างวด</h3>
    </div>

    <div class="grid-2">
      <!-- Box 1 -->
      <div class="mini-card">
        <h5>1. ลำดับเลขคณิต ลำดับเรขาคณิต และลำดับฮาร์มอนิก</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>ลำดับเลขคณิต (A.P.):</strong> ผลต่างร่วม <span class="nw"><var>d</var> = <var>a</var><sub><var>n</var>+1</sub> − <var>a</var><sub><var>n</var></sub></span> คงตัว | พจน์ทั่วไป: <strong><span class="nw"><var>a</var><sub><var>n</var></sub> = <var>a</var><sub>1</sub> + (<var>n</var> − 1)<var>d</var></span></strong> หรือ <span class="nw"><var>a</var><sub><var>n</var></sub> = <var>a</var><sub><var>k</var></sub> + (<var>n</var> − <var>k</var>)<var>d</var></span></span>
          <span class="eq-line">•&nbsp;ตัวกลางเลขคณิตของ 3 พจน์เรียงกัน <span class="nw"><var>a</var>, <var>b</var>, <var>c</var></span>: <strong><span class="nw"><var>b</var> = <span class="m-frac"><span class="m-num"><var>a</var> + <var>c</var></span><span class="m-den">2</span></span></span></strong> (หรือ <span class="nw">2<var>b</var> = <var>a</var> + <var>c</var></span>)</span>
          <span class="eq-line">•&nbsp;<strong>ลำดับเรขาคณิต (G.P.):</strong> อัตราส่วนร่วม <span class="nw"><var>r</var> = <span class="m-frac"><span class="m-num"><var>a</var><sub><var>n</var>+1</sub></span><span class="m-den"><var>a</var><sub><var>n</var></sub></span></span></span> คงตัว (<span class="nw"><var>r</var> ≠ 0</span>) | พจน์ทั่วไป: <strong><span class="nw"><var>a</var><sub><var>n</var></sub> = <var>a</var><sub>1</sub><var>r</var><sup><var>n</var>−1</sup></span></strong> หรือ <span class="nw"><var>a</var><sub><var>n</var></sub> = <var>a</var><sub><var>k</var></sub><var>r</var><sup><var>n</var>−<var>k</var></sup></span></span>
          <span class="eq-line">•&nbsp;ตัวกลางเรขาคณิตของ 3 พจน์เรียงกัน <span class="nw"><var>a</var>, <var>b</var>, <var>c</var></span>: <strong><span class="nw"><var>b</var><sup>2</sup> = <var>ac</var></span></strong></span>
          <span class="eq-line">•&nbsp;<strong>ลำดับฮาร์มอนิก (H.P.):</strong> ลำดับ <var>a</var><sub><var>n</var></sub> ที่ส่วนกลับ <span class="nw"><span class="m-frac compact"><span class="m-num">1</span><span class="m-den"><var>a</var><sub>1</sub></span></span>, <span class="m-frac compact"><span class="m-num">1</span><span class="m-den"><var>a</var><sub>2</sub></span></span>, <span class="m-frac compact"><span class="m-num">1</span><span class="m-den"><var>a</var><sub>3</sub></span></span>, …</span> เป็น <strong>ลำดับเลขคณิต</strong> (กลับเศษส่วนคิดเลขคณิตก่อน แล้วค่อยกลับคืนตอนตอบ)</span>
          <span class="eq-line">•&nbsp;ความสัมพันธ์กับผลบวกย่อย: <strong><span class="nw"><var>a</var><sub>1</sub> = <var>S</var><sub>1</sub></span></strong> และ <strong><span class="nw"><var>a</var><sub><var>n</var></sub> = <var>S</var><sub><var>n</var></sub> − <var>S</var><sub><var>n</var>−1</sub></span></strong> (เมื่อ <span class="nw"><var>n</var> ≥ 2</span>)</span>
        </div>
      </div>

      <!-- Box 2 -->
      <div class="mini-card">
        <h5>2. ลิมิตของลำดับอนันต์ (<span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>n</var>→∞</span></span><var>a</var><sub><var>n</var></sub>)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>การลู่เข้า–ลู่ออก:</strong> ถ้า <span class="nw"><span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>n</var>→∞</span></span><var>a</var><sub><var>n</var></sub> = <var>L</var></span> (เป็นจำนวนจริงได้) เรียกว่า <strong>ลำดับลู่เข้า</strong> | ถ้าหาค่าไม่ได้หรือเป็น <span class="nw">±∞</span> เรียกว่า <strong>ลำดับลู่ออก</strong></span>
          <span class="eq-line">•&nbsp;ลิมิตพื้นฐาน: <span class="nw"><span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>n</var>→∞</span></span><var>c</var> = <var>c</var></span> | <span class="nw"><span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>n</var>→∞</span></span><span class="m-frac"><span class="m-num">1</span><span class="m-den"><var>n</var><sup><var>p</var></sup></span></span> = 0</span> (<span class="nw"><var>p</var> &gt; 0</span>) | ลิมิตของ <span class="nw"><var>r</var><sup><var>n</var></sup></span>: ถ้า <span class="nw">|<var>r</var>| &lt; 1 ⇒ 0</span>, ถ้า <span class="nw"><var>r</var> = 1 ⇒ 1</span>, นอกนั้น <strong>ลู่ออก</strong></span>
          <span class="eq-line">•&nbsp;เศษส่วนพหุนาม <span class="nw"><span class="m-frac"><span class="m-num"><var>P</var>(<var>n</var>)</span><span class="m-den"><var>Q</var>(<var>n</var>)</span></span></span>: ดูดีกรีสูงสุด — บน &lt; ล่าง <span class="nw">⇒ 0</span> | บน = ล่าง <span class="nw">⇒ <span class="m-frac compact"><span class="m-num">สปส.บน</span><span class="m-den">สปส.ล่าง</span></span></span> | บน &gt; ล่าง ⇒ <strong>ลู่ออก</strong></span>
          <span class="eq-line">•&nbsp;เศษส่วนเอกซ์โพเนนเชียล <span class="nw"><span class="m-frac"><span class="m-num"><var>a</var><sup><var>n</var></sup> + <var>b</var><sup><var>n</var></sup></span><span class="m-den"><var>c</var><sup><var>n</var></sup> + <var>d</var><sup><var>n</var></sup></span></span></span>: หารทั้งเศษและส่วนด้วย <strong>พจน์ที่มีฐานมากที่สุด</strong></span>
          <span class="eq-line">•&nbsp;รูป <span class="nw">∞ − ∞</span> ติดราก: คูณด้วย <strong>สังยุค</strong> หรือใช้สูตรลัด <strong><span class="nw"><span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>n</var>→∞</span></span>(<span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>an</var><sup>2</sup> + <var>bn</var> + <var>c</var></span></span> − <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>a</var></span></span><var>n</var>) = <span class="m-frac"><span class="m-num"><var>b</var></span><span class="m-den">2<span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>a</var></span></span></span></span></span></strong> (<span class="nw"><var>a</var> &gt; 0</span>)</span>
        </div>
      </div>

      <!-- Box 3 -->
      <div class="mini-card">
        <h5>3. อนุกรมจำกัด สัญลักษณ์ซิกมา (<var>Σ</var>) อนุกรมอนันต์ และทศนิยมซ้ำ</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;อนุกรมเลขคณิต: <span class="nw"><var>S</var><sub><var>n</var></sub> = <span class="m-frac"><span class="m-num"><var>n</var></span><span class="m-den">2</span></span>(<var>a</var><sub>1</sub> + <var>a</var><sub><var>n</var></sub>) = <span class="m-frac"><span class="m-num"><var>n</var></span><span class="m-den">2</span></span>[2<var>a</var><sub>1</sub> + (<var>n</var> − 1)<var>d</var>]</span> | เรขาคณิต (<span class="nw"><var>r</var> ≠ 1</span>): <span class="nw"><var>S</var><sub><var>n</var></sub> = <span class="m-frac"><span class="m-num"><var>a</var><sub>1</sub>(1 − <var>r</var><sup><var>n</var></sup>)</span><span class="m-den">1 − <var>r</var></span></span></span></span>
          <span class="eq-line">•&nbsp;สูตรซิกมา (ต้องเริ่มที่ <span class="nw"><var>i</var> = 1</span>): <span class="nw"><span class="m-sum"><span class="m-sum-top"><var>n</var></span><span class="m-sum-sym">∑</span><span class="m-sum-bot"><var>i</var>=1</span></span><var>c</var> = <var>nc</var></span> | <span class="nw"><span class="m-sum"><span class="m-sum-top"><var>n</var></span><span class="m-sum-sym">∑</span><span class="m-sum-bot"><var>i</var>=1</span></span><var>i</var> = <span class="m-frac compact"><span class="m-num"><var>n</var>(<var>n</var>+1)</span><span class="m-den">2</span></span></span> | <span class="nw"><span class="m-sum"><span class="m-sum-top"><var>n</var></span><span class="m-sum-sym">∑</span><span class="m-sum-bot"><var>i</var>=1</span></span><var>i</var><sup>2</sup> = <span class="m-frac compact"><span class="m-num"><var>n</var>(<var>n</var>+1)(2<var>n</var>+1)</span><span class="m-den">6</span></span></span> | <span class="nw"><span class="m-sum"><span class="m-sum-top"><var>n</var></span><span class="m-sum-sym">∑</span><span class="m-sum-bot"><var>i</var>=1</span></span><var>i</var><sup>3</sup> = [<span class="m-frac compact"><span class="m-num"><var>n</var>(<var>n</var>+1)</span><span class="m-den">2</span></span>]<sup>2</sup></span></span>
          <span class="eq-line">•&nbsp;<strong>อนุกรมเรขาคณิตอนันต์:</strong> ลู่เข้าเมื่อ <strong><span class="nw">|<var>r</var>| &lt; 1</span></strong> เท่านั้น โดยได้ <strong><span class="nw"><var>S</var><sub>∞</sub> = <span class="m-frac"><span class="m-num"><var>a</var><sub>1</sub></span><span class="m-den">1 − <var>r</var></span></span></span></strong> (ถ้า <span class="nw">|<var>r</var>| ≥ 1</span> ลู่ออก)</span>
          <span class="eq-line">•&nbsp;<strong>ทศนิยมซ้ำเป็นเศษส่วน:</strong> ใช้ <span class="nw"><var>S</var><sub>∞</sub> = <span class="m-frac compact"><span class="m-num"><var>a</var><sub>1</sub></span><span class="m-den">1 − <var>r</var></span></span></span> หรือ <strong>สูตรลัด:</strong> <span class="nw"><span class="m-frac"><span class="m-num">เลขทั้งหมดหลังจุด − เลขส่วนที่ไม่ซ้ำ</span><span class="m-den">เลข 9 (เท่าจำนวนตัวซ้ำ) ต่อด้วยเลข 0 (เท่าตัวไม่ซ้ำหลังจุด)</span></span></span> เช่น <span class="nw">0.2<span class="m-dot">3</span><span class="m-dot">5</span> = <span class="m-frac compact"><span class="m-num">235 − 2</span><span class="m-den">990</span></span> = <span class="m-frac compact"><span class="m-num">233</span><span class="m-den">990</span></span></span></span>
          <span class="eq-line">•&nbsp;เทเลสโคปิก: <span class="nw"><span class="m-frac compact"><span class="m-num">1</span><span class="m-den"><var>k</var>(<var>k</var> + <var>d</var>)</span></span> = <span class="m-frac compact"><span class="m-num">1</span><span class="m-den"><var>d</var></span></span>(<span class="m-frac compact"><span class="m-num">1</span><span class="m-den"><var>k</var></span></span> − <span class="m-frac compact"><span class="m-num">1</span><span class="m-den"><var>k</var> + <var>d</var></span></span>)</span> (ตัดพจน์กลาง) | อนุกรมผสม (A.G.P.): ตั้งลบ <span class="nw"><var>S</var> − <var>rS</var></span></span>
        </div>
      </div>

      <!-- Box 4 -->
      <div class="mini-card">
        <h5>4. การประยุกต์ — ดอกเบี้ยทบต้นและค่างวด (มูลค่าของเงิน)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;อัตราดอกเบี้ยต่อปี <var>r</var>, ทบต้นปีละ <var>k</var> ครั้ง ⇒ อัตราดอกเบี้ยต่องวด <strong><span class="nw"><var>i</var> = <span class="m-frac"><span class="m-num"><var>r</var></span><span class="m-den"><var>k</var></span></span></span></strong> และจำนวนงวดทั้งหมด <strong><span class="nw"><var>N</var> = <var>kn</var></span></strong> (<var>n</var> ปี)</span>
          <span class="eq-line">•&nbsp;<strong>เงินก้อนเดียว (ดอกเบี้ยทบต้น):</strong> เงินรวมอนาคต <strong><span class="nw"><var>S</var> = <var>P</var>(1 + <var>i</var>)<sup><var>N</var></sup></span></strong> | มูลค่าปัจจุบัน <strong><span class="nw"><var>P</var> = <var>S</var>(1 + <var>i</var>)<sup>−<var>N</var></sup></span></strong></span>
          <span class="eq-line">•&nbsp;<strong>ค่างวด — เงินรวมเมื่อฝากเท่ากันทุกงวด (<var>R</var> บาท, <var>N</var> งวด):</strong></span>
          <span class="eq-line">&nbsp;&nbsp;–&nbsp;ฝาก <strong>ต้นงวด</strong> (งวดสุดท้ายได้ดอกเบี้ย 1 งวด): <strong><span class="nw"><var>FV</var> = <var>R</var>(1 + <var>i</var>)<span class="m-frac"><span class="m-num">(1 + <var>i</var>)<sup><var>N</var></sup> − 1</span><span class="m-den"><var>i</var></span></span></span></strong></span>
          <span class="eq-line">&nbsp;&nbsp;–&nbsp;ฝาก <strong>สิ้นงวด</strong> (งวดสุดท้ายไม่ได้ดอกเบี้ย): <strong><span class="nw"><var>FV</var> = <var>R</var><span class="m-frac"><span class="m-num">(1 + <var>i</var>)<sup><var>N</var></sup> − 1</span><span class="m-den"><var>i</var></span></span></span></strong></span>
          <span class="eq-line">•&nbsp;<strong>ค่างวด — ผ่อนชำระ / มูลค่าปัจจุบัน (จ่ายสิ้นงวด <var>R</var> บาท, <var>N</var> งวด):</strong> <strong><span class="nw"><var>PV</var> = <var>R</var><span class="m-frac"><span class="m-num">1 − (1 + <var>i</var>)<sup>−<var>N</var></sup></span><span class="m-den"><var>i</var></span></span></span></strong></span>
        </div>
      </div>
    </div>

    <div class="callout warn">
      <strong>3 จุดหลอกที่ออกสอบบ่อยที่สุดในบทลำดับและอนุกรม (สสวท. 2560):</strong>
      <span class="callout-item">•&nbsp;<strong>ใช้ <span class="mono nw"><var>S</var><sub>∞</sub> = <span class="m-frac compact"><span class="m-num"><var>a</var><sub>1</sub></span><span class="m-den">1 − <var>r</var></span></span></span> โดยไม่เช็ก <span class="mono nw">|<var>r</var>| &lt; 1</span> และคิดว่า <span class="mono nw">lim <var>a</var><sub><var>n</var></sub> = 0</span> แล้วอนุกรมต้องลู่เข้า:</strong> ถ้า <span class="mono nw">|<var>r</var>| ≥ 1</span> อนุกรมลู่ออกทันที ห้ามแทนสูตร และ <span class="mono nw">lim <var>a</var><sub><var>n</var></sub> = 0</span> ไม่ได้แปลว่าอนุกรมลู่เข้าเสมอ (เช่น <span class="mono nw">∑(1/<var>n</var>)</span> ลู่ออก)</span>
      <span class="callout-item">•&nbsp;<strong>ลืมแปลงอัตราดอกเบี้ยต่องวด (<span class="mono nw"><var>i</var> = <var>r</var>/<var>k</var></span>) และสับสนฝากต้นงวดกับสิ้นงวด:</strong> เช่น ดอกเบี้ย 6% ต่อปี ทบต้นทุก 3 เดือน (<span class="mono nw"><var>k</var> = 4</span>) ต้องใช้ <span class="mono nw"><var>i</var> = 0.015</span> และนับจำนวนงวดเป็น <span class="mono nw">4 × ปี</span> พร้อมวาดเส้นเวลาเช็กเสมอว่าเงินงวดสุดท้ายถูกทบดอกเบี้ยอีกกี่งวด</span>
      <span class="callout-item">•&nbsp;<strong>ใช้ <span class="mono nw"><var>a</var><sub><var>n</var></sub> = <var>S</var><sub><var>n</var></sub> − <var>S</var><sub><var>n</var>−1</sub></span> หา <var>a</var><sub>1</sub> และใช้สูตรซิกมาทั้งที่ไม่ได้เริ่มจาก <span class="mono nw"><var>i</var> = 1</span>:</strong> ต้องหา <span class="mono nw"><var>a</var><sub>1</sub> = <var>S</var><sub>1</sub></span> แยกเสมอ และหากซิกมาเริ่มที่ <span class="mono nw"><var>i</var> = <var>k</var> &gt; 1</span> ต้องคิดแบบ <span class="mono nw">∑<sub><var>i</var>=1..n</sub> − ∑<sub><var>i</var>=1..k−1</sub></span> (รวมถึงทศนิยมซ้ำที่มีจำนวนเต็มหน้าจุด ต้องแยกจำนวนเต็มบวกทีหลัง เช่น <span class="mono nw">2.1<span class="m-dot">4</span> = 2 + <span class="m-frac compact"><span class="m-num">14−1</span><span class="m-den">90</span></span></span>)</span>
    </div>
  </section>

  <!-- SECTION 12.2 -->
  <section class="card" id="sec-ch12-table">
    <div class="section-title">
      <div class="section-num">12.2</div>
      <h3>ตารางเปรียบเทียบลำดับ–อนุกรม 3 ชนิด และเกณฑ์ลิมิตลำดับอนันต์กับสูตรลัดทศนิยมซ้ำ</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>หัวข้อเปรียบเทียบ</th>
            <th>ลำดับเลขคณิต (A.P.)</th>
            <th>ลำดับเรขาคณิต (G.P.)</th>
            <th>ลำดับฮาร์มอนิก (H.P.)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ค่าคงตัวประจำลำดับ</strong></td>
            <td class="mono"><span class="nw"><var>d</var> = <var>a</var><sub><var>n</var>+1</sub> − <var>a</var><sub><var>n</var></sub></span></td>
            <td class="mono"><span class="nw"><var>r</var> = <span class="m-frac compact"><span class="m-num"><var>a</var><sub><var>n</var>+1</sub></span><span class="m-den"><var>a</var><sub><var>n</var></sub></span></span></span> (<span class="nw"><var>r</var> ≠ 0</span>)</td>
            <td>ส่วนกลับ <span class="mono nw">1/<var>a</var><sub><var>n</var></sub></span> มีผลต่างร่วม <var>d</var> คงตัว</td>
          </tr>
          <tr>
            <td><strong>พจน์ทั่วไป (<var>a</var><sub><var>n</var></sub>)</strong></td>
            <td class="mono"><span class="nw"><var>a</var><sub>1</sub> + (<var>n</var> − 1)<var>d</var></span></td>
            <td class="mono"><span class="nw"><var>a</var><sub>1</sub><var>r</var><sup><var>n</var>−1</sup></span></td>
            <td class="mono"><span class="nw"><span class="m-frac compact"><span class="m-num">1</span><span class="m-den"><span class="m-frac compact"><span class="m-num">1</span><span class="m-den"><var>a</var><sub>1</sub></span></span> + (<var>n</var> − 1)<var>d</var></span></span></span></td>
          </tr>
          <tr>
            <td><strong>3 พจน์เรียงกัน (<var>a, b, c</var>)</strong></td>
            <td class="mono"><span class="nw"><var>b</var> = <span class="m-frac compact"><span class="m-num"><var>a</var> + <var>c</var></span><span class="m-den">2</span></span></span></td>
            <td class="mono"><span class="nw"><var>b</var><sup>2</sup> = <var>ac</var></span></td>
            <td class="mono"><span class="nw"><var>b</var> = <span class="m-frac compact"><span class="m-num">2<var>ac</var></span><span class="m-den"><var>a</var> + <var>c</var></span></span></span></td>
          </tr>
          <tr>
            <td><strong>ผลบวก <var>n</var> พจน์ (<var>S</var><sub><var>n</var></sub>)</strong></td>
            <td class="mono"><span class="nw"><span class="m-frac compact"><span class="m-num"><var>n</var></span><span class="m-den">2</span></span>(<var>a</var><sub>1</sub> + <var>a</var><sub><var>n</var></sub>)</span></td>
            <td class="mono"><span class="nw"><span class="m-frac compact"><span class="m-num"><var>a</var><sub>1</sub>(1 − <var>r</var><sup><var>n</var></sup>)</span><span class="m-den">1 − <var>r</var></span></span></span> (<span class="nw"><var>r</var> ≠ 1</span>)</td>
            <td>ไม่มีสูตรปิดรูปทั่วไป (บวกทีละพจน์)</td>
          </tr>
          <tr>
            <td><strong>ผลบวกอนันต์ (<var>S</var><sub>∞</sub>)</strong></td>
            <td><span class="pill red">ลู่ออกเสมอ</span> (ยกเว้นทุกพจน์เป็น 0)</td>
            <td><span class="pill green">ลู่เข้าเมื่อ |<var>r</var>| &lt; 1</span> ได้ <span class="mono nw"><span class="m-frac compact"><span class="m-num"><var>a</var><sub>1</sub></span><span class="m-den">1 − <var>r</var></span></span></span></td>
            <td><span class="pill red">ลู่ออกเสมอ</span> (เช่น <span class="mono nw">∑ 1/<var>n</var> = ∞</span>)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead>
          <tr>
            <th>รูปแบบโจทย์ (ลิมิตลำดับอนันต์ &amp; ทศนิยมซ้ำ)</th>
            <th>เงื่อนไข / วิธีคิดเร็ว</th>
            <th>ผลลัพธ์ / ตัวอย่างใช้งานจริง</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>เศษส่วนพหุนาม <span class="mono nw"><span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>n</var>→∞</span></span><span class="m-frac compact"><span class="m-num"><var>P</var>(<var>n</var>)</span><span class="m-den"><var>Q</var>(<var>n</var>)</span></span></span></strong></td>
            <td>เทียบดีกรีสูงสุดของเศษกับส่วน</td>
            <td>บน &lt; ล่าง <span class="mono nw">⇒ 0</span> | บน = ล่าง <span class="mono nw">⇒ <span class="m-frac compact"><span class="m-num">สปส.บน</span><span class="m-den">สปส.ล่าง</span></span></span> | บน &gt; ล่าง ⇒ ลู่ออก</td>
          </tr>
          <tr>
            <td><strong>ลำดับเรขาคณิต <span class="mono nw"><span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>n</var>→∞</span></span><var>r</var><sup><var>n</var></sup></span></strong></td>
            <td>ดูค่าสัมบูรณ์ของฐาน <var>r</var></td>
            <td><span class="mono nw">|<var>r</var>| &lt; 1 ⇒ 0</span> | <span class="mono nw"><var>r</var> = 1 ⇒ 1</span> | <span class="mono nw"><var>r</var> ≤ −1</span> หรือ <span class="mono nw"><var>r</var> &gt; 1</span> ⇒ ลู่ออก</td>
          </tr>
          <tr>
            <td><strong>ทศนิยมซ้ำทุกตัวหลังจุด (<span class="mono nw">0.<span class="m-dot">a</span><span class="m-dot">b</span></span>)</strong></td>
            <td>ตัวส่วนเป็นเลข 9 เท่าจำนวนตัวซ้ำ</td>
            <td class="mono"><span class="nw">0.<span class="m-dot">7</span> = <span class="m-frac compact"><span class="m-num">7</span><span class="m-den">9</span></span></span> | <span class="nw">0.<span class="m-dot">3</span><span class="m-dot">6</span> = <span class="m-frac compact"><span class="m-num">36</span><span class="m-den">99</span></span> = <span class="m-frac compact"><span class="m-num">4</span><span class="m-den">11</span></span></span> | <span class="nw">0.<span class="m-dot">1</span>2<span class="m-dot">3</span> = <span class="m-frac compact"><span class="m-num">123</span><span class="m-den">999</span></span> = <span class="m-frac compact"><span class="m-num">41</span><span class="m-den">333</span></span></span></td>
          </tr>
          <tr>
            <td><strong>ทศนิยมซ้ำบางตัวหลังจุด (<span class="mono nw">0.a<span class="m-dot">b</span><span class="m-dot">c</span></span>)</strong></td>
            <td><span class="nw">(ทั้งหมดหลังจุด − ไม่ซ้ำ) / (9…0…)</span></td>
            <td class="mono"><span class="nw">0.4<span class="m-dot">6</span> = <span class="m-frac compact"><span class="m-num">46 − 4</span><span class="m-den">90</span></span> = <span class="m-frac compact"><span class="m-num">42</span><span class="m-den">90</span></span> = <span class="m-frac compact"><span class="m-num">7</span><span class="m-den">15</span></span></span> | <span class="nw">1.2<span class="m-dot">3</span><span class="m-dot">4</span> = 1 + <span class="m-frac compact"><span class="m-num">234 − 2</span><span class="m-den">990</span></span> = 1<span class="m-frac compact"><span class="m-num">116</span><span class="m-den">495</span></span></span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 12.3 -->
  <section class="card" id="sec-ch12-cases">
    <div class="section-title">
      <div class="section-num">12.3</div>
      <h3>แผนภาพเทคนิคทำโจทย์ 4 กรณีออกสอบบ่อย</h3>
    </div>
    <p>รวมภาพกราฟพฤติกรรมลิมิตลำดับอนันต์ เทคนิคตัดพจน์อนุกรมเทเลสโคปิก วิธีตั้งลบอนุกรมผสม (A.G.P.) และแผนภาพเส้นเวลาดอกเบี้ยทบต้น–ค่างวด</p>

    <div class="decomp-grid">
      <!-- Case 1: Limit Behavior of Sequences -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">เทคนิคที่ 1</span> พฤติกรรมกราฟลิมิตของลำดับอนันต์ (ลู่เข้า vs ลู่ออก)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพเปรียบเทียบกราฟลำดับลู่เข้าและลำดับลู่ออก">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Panel: Convergent Sequences -->
              <rect x="14" y="14" width="152" height="162" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
              <text x="90" y="29" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1e3a8a">ลำดับลู่เข้า (Convergent)</text>

              <!-- Axes: origin (30, 128) -->
              <line x1="24" y1="128" x2="156" y2="128" stroke="#64748b" stroke-width="1.2"/>
              <line x1="30" y1="138" x2="30" y2="38" stroke="#64748b" stroke-width="1.2"/>
              <text x="155" y="139" text-anchor="end" font-size="8.6" font-weight="700" fill="#475569">n</text>

              <!-- Limit line y = L at y = 78 -->
              <line x1="30" y1="78" x2="154" y2="78" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,2.5"/>
              <text x="26" y="81" text-anchor="end" font-size="9" font-weight="700" fill="#dc2626">L</text>

              <!-- Alternating convergent dots: n=1..6 approaching y=78 -->
              <polyline points="44,44 64,108 84,58 104,92 124,70 144,82" fill="none" stroke="#3b82f6" stroke-width="1.1" stroke-dasharray="2,2"/>
              <circle cx="44" cy="44" r="3" fill="#1d4ed8"/>
              <circle cx="64" cy="108" r="3" fill="#1d4ed8"/>
              <circle cx="84" cy="58" r="3" fill="#1d4ed8"/>
              <circle cx="104" cy="92" r="3" fill="#1d4ed8"/>
              <circle cx="124" cy="70" r="3" fill="#1d4ed8"/>
              <circle cx="144" cy="82" r="3" fill="#1d4ed8"/>

              <text x="90" y="154" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1d4ed8">จุดลู่เข้าใกล้ค่าคงตัว L</text>
              <text x="90" y="167" text-anchor="middle" font-size="8.2" font-weight="600" fill="#475569">เช่น aₙ = 1 + (−1)ⁿ/n → 1</text>

              <!-- Right Panel: Divergent Sequences -->
              <rect x="174" y="14" width="152" height="162" rx="7" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
              <text x="250" y="29" text-anchor="middle" font-size="9.6" font-weight="700" fill="#991b1b">ลำดับลู่ออก (Divergent)</text>

              <!-- Axes: origin (190, 86) -->
              <line x1="184" y1="86" x2="316" y2="86" stroke="#64748b" stroke-width="1.2"/>
              <line x1="190" y1="136" x2="190" y2="38" stroke="#64748b" stroke-width="1.2"/>
              <text x="315" y="97" text-anchor="end" font-size="8.6" font-weight="700" fill="#475569">n</text>

              <!-- Divergent oscillating dots: (-1)^n -->
              <polyline points="204,116 224,56 244,116 264,56 284,116 304,56" fill="none" stroke="#ef4444" stroke-width="1.1" stroke-dasharray="2,2"/>
              <circle cx="204" cy="116" r="3" fill="#dc2626"/>
              <circle cx="224" cy="56" r="3" fill="#dc2626"/>
              <circle cx="244" cy="116" r="3" fill="#dc2626"/>
              <circle cx="264" cy="56" r="3" fill="#dc2626"/>
              <circle cx="284" cy="116" r="3" fill="#dc2626"/>
              <circle cx="304" cy="56" r="3" fill="#dc2626"/>
              <text x="187" y="59" text-anchor="end" font-size="8.4" font-weight="700" fill="#dc2626">+1</text>
              <text x="187" y="119" text-anchor="end" font-size="8.4" font-weight="700" fill="#dc2626">−1</text>

              <text x="250" y="154" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">แกว่งไม่เข้าใกล้ค่าเดียว หรือ → ±∞</text>
              <text x="250" y="167" text-anchor="middle" font-size="8.2" font-weight="600" fill="#475569">เช่น aₙ = (−1)ⁿ หรือ aₙ = 2ⁿ</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ลิมิตของลำดับจะมีได้ <strong>เพียงค่าเดียวเท่านั้น</strong> หากพจน์คู่กับพจน์คี่ลู่เข้าคนละค่า ถือว่าลำดับ <strong>ลู่ออก</strong> ทันที</span>
          <span class="eq-line">ทฤษฎีบีบ (Squeeze): ถ้า <span class="nw"><var>b</var><sub><var>n</var></sub> ≤ <var>a</var><sub><var>n</var></sub> ≤ <var>c</var><sub><var>n</var></sub></span> และ <span class="nw"><span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>n</var>→∞</span></span><var>b</var><sub><var>n</var></sub> = <span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>n</var>→∞</span></span><var>c</var><sub><var>n</var></sub> = <var>L</var></span> จะได้ <span class="nw"><span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>n</var>→∞</span></span><var>a</var><sub><var>n</var></sub> = <var>L</var></span></span>
        </div>
      </div>

      <!-- Case 2: Telescoping Series & Repeating Decimals -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill green">เทคนิคที่ 2</span> อนุกรมเทเลสโคปิก (ตัดพจน์กลาง) และการแปลงทศนิยมซ้ำ</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพการตัดพจน์กลางของอนุกรมเทเลสโคปิกและการแปลงทศนิยมซ้ำเป็นอนุกรมเรขาคณิตอนันต์">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Top Panel: Telescoping Cancellation -->
              <rect x="14" y="14" width="312" height="82" rx="7" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2"/>
              <text x="24" y="29" font-size="9.5" font-weight="700" fill="#166534">1) เทเลสโคปิก: 1/[k(k+1)] = 1/k − 1/(k+1) ตัดหัว–ท้าย</text>

              <!-- Terms row -->
              <rect x="24" y="38" width="32" height="24" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
              <text x="40" y="54" text-anchor="middle" font-size="9.8" font-weight="700" fill="#166534">1/1</text>

              <text x="66" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#94a3b8">− 1/2 + 1/2</text>
              <line x1="59" y1="57" x2="80" y2="44" stroke="#dc2626" stroke-width="1.4"/>
              <line x1="87" y1="57" x2="108" y2="44" stroke="#dc2626" stroke-width="1.4"/>

              <text x="128" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#94a3b8">− 1/3 + 1/3</text>
              <line x1="115" y1="57" x2="136" y2="44" stroke="#dc2626" stroke-width="1.4"/>
              <line x1="143" y1="57" x2="164" y2="44" stroke="#dc2626" stroke-width="1.4"/>

              <text x="184" y="54" text-anchor="middle" font-size="9.8" font-weight="700" fill="#64748b">− ⋯ + 1/n</text>
              <line x1="192" y1="57" x2="213" y2="44" stroke="#dc2626" stroke-width="1.4"/>

              <rect x="220" y="38" width="52" height="24" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
              <text x="246" y="54" text-anchor="middle" font-size="9.4" font-weight="700" fill="#991b1b">− 1/(n+1)</text>

              <text x="170" y="83" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0f766e">ผลบวก n พจน์ = 1 − 1/(n+1)  ⇒  ผลบวกอนันต์ (n→∞) = 1</text>

              <!-- Bottom Panel: Repeating Decimal -->
              <rect x="14" y="104" width="312" height="72" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
              <text x="24" y="119" font-size="9.5" font-weight="700" fill="#1e3a8a">2) ทศนิยมซ้ำ 0.2353535… แยกส่วนไม่ซ้ำ + อนุกรมเรขาคณิตอนันต์</text>
              <text x="170" y="138" text-anchor="middle" font-size="9.3" font-weight="700" fill="#1e293b">= 0.2 + (0.035 + 0.00035 + 0.0000035 + ⋯)</text>
              <text x="170" y="155" text-anchor="middle" font-size="9.1" font-weight="700" fill="#1d4ed8">a₁ = 0.035, r = 0.01  ⇒  2/10 + 0.035/(1 − 0.01) = 233/990</text>
              <text x="170" y="169" text-anchor="middle" font-size="8.2" font-weight="600" fill="#475569">(ตรงกับสูตรลัด: (235 − 2) / 990 = 233/990 ทันที)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ถ้าตัวส่วนห่างกัน <var>d</var> หน่วย เช่น <span class="nw"><span class="m-frac compact"><span class="m-num">1</span><span class="m-den"><var>k</var>(<var>k</var>+2)</span></span></span> อย่าลืมคูณ <span class="nw"><span class="m-frac compact"><span class="m-num">1</span><span class="m-den">2</span></span></span> ข้างหน้า และพจน์หัว–ท้ายจะเหลืออย่างละ <strong>2 ตัว</strong></span>
          <span class="eq-line">ทศนิยมซ้ำเป็นจำนวนตรรกยะเสมอ สามารถเขียนเป็นเศษส่วน <span class="nw"><span class="m-frac compact"><span class="m-num"><var>p</var></span><span class="m-den"><var>q</var></span></span></span> ได้ทั้งวิธีอนุกรมอนันต์และสูตรลัด 9–0</span>
        </div>
      </div>

      <!-- Case 3: Arithmetico-Geometric Series (S - rS) -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill red">เทคนิคที่ 3</span> อนุกรมผสมเลขคณิต–เรขาคณิต (A.G.P.): วิธีตั้งลบ <span class="nw"><var>S</var> − <var>rS</var></span></h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพวิธีตั้งสมการ S ลบ rS เพื่อแก้อนุกรมผสมเลขคณิตเรขาคณิต">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <rect x="14" y="14" width="312" height="162" rx="7" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
              <text x="170" y="30" text-anchor="middle" font-size="9.6" font-weight="700" fill="#991b1b">ตัวอย่าง: หา S = 1·(1/2) + 2·(1/2)² + 3·(1/2)³ + ⋯</text>
              <line x1="24" y1="37" x2="316" y2="37" stroke="#fecaca" stroke-width="1.1"/>

              <!-- Line 1: S -->
              <text x="26" y="56" font-size="9.6" font-weight="700" fill="#1d4ed8">S</text>
              <text x="48" y="56" font-size="9.6" font-weight="700" fill="#1e293b">=  1(1/2)  +  2(1/2)²  +  3(1/2)³  +  4(1/2)⁴  +  ⋯</text>

              <!-- Line 2: (1/2)S shifted right -->
              <text x="22" y="79" font-size="9.6" font-weight="700" fill="#0f766e">(1/2)S</text>
              <text x="58" y="79" font-size="9.6" font-weight="700" fill="#0f766e">=               1(1/2)²  +  2(1/2)³  +  3(1/2)⁴  +  ⋯</text>

              <!-- Subtraction bar -->
              <line x1="22" y1="90" x2="316" y2="90" stroke="#dc2626" stroke-width="1.5"/>
              <text x="314" y="85" text-anchor="end" font-size="8.4" font-weight="700" fill="#dc2626">นำ 2 บรรทัดลบกัน</text>

              <!-- Line 3: S - (1/2)S -->
              <text x="22" y="109" font-size="9.6" font-weight="700" fill="#dc2626">(1/2)S</text>
              <text x="58" y="109" font-size="9.6" font-weight="700" fill="#1e293b">=  1(1/2)  +  1(1/2)²  +  1(1/2)³  +  1(1/2)⁴  +  ⋯</text>

              <!-- Highlight box showing pure geometric series -->
              <rect x="68" y="117" width="244" height="24" rx="5" fill="#ffffff" stroke="#fca5a5" stroke-width="1.2"/>
              <text x="190" y="133" text-anchor="middle" font-size="9.1" font-weight="700" fill="#0f766e">กลายเป็นอนุกรมเรขาคณิตแท้: a₁ = 1/2, r = 1/2</text>

              <text x="170" y="161" text-anchor="middle" font-size="9.8" font-weight="700" fill="#1d4ed8">(1/2)S = (1/2) / (1 − 1/2) = 1   ⇒   S = 2</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">สังเกตหน้าตาโจทย์: พจน์หน้าเพิ่มแบบเลขคณิต (<span class="nw">1, 2, 3, …</span>) คูณกับพจน์หลังที่ยกกำลังแบบเรขาคณิต (<span class="nw"><var>r</var>, <var>r</var><sup>2</sup>, <var>r</var><sup>3</sup>, …</span>)</span>
          <span class="eq-line">เทคนิคคือ <strong>คูณตลอดด้วย <var>r</var> แล้วเขียนเยื้องไปทางขวา 1 ช่อง</strong> จากนั้นจับลบกันจะได้อนุกรมเรขาคณิตทันที</span>
        </div>
      </div>

      <!-- Case 4: Financial Timeline (FV & PV) -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill amber">เทคนิคที่ 4</span> เส้นเวลาการเงิน (Timeline): ฝากต้นงวด vs ฝากสิ้นงวด vs ผ่อนชำระ</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพเส้นเวลาการเงินเปรียบเทียบการฝากต้นงวด การฝากสิ้นงวด และการผ่อนชำระ">
              <defs>
                <marker id="ch12-f-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
                </marker>
                <marker id="ch12-f-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
                </marker>
              </defs>
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Top Panel: Future Value (Start vs End of period) -->
              <rect x="14" y="14" width="312" height="80" rx="7" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.2"/>
              <text x="24" y="28" font-size="9.4" font-weight="700" fill="#92400e">1) เงินรวมอนาคต (FV) เมื่อฝากงวดละ R บาท เป็นเวลา N งวด</text>

              <!-- Timeline axis -->
              <line x1="34" y1="62" x2="306" y2="62" stroke="#64748b" stroke-width="1.5"/>
              <!-- Ticks 0, 1, 2, ..., N-1, N -->
              <g font-size="8.6" font-weight="700" fill="#334155" text-anchor="middle">
                <line x1="42" y1="57" x2="42" y2="67" stroke="#334155" stroke-width="1.3"/><text x="42" y="77">0</text>
                <line x1="94" y1="57" x2="94" y2="67" stroke="#334155" stroke-width="1.3"/><text x="94" y="77">1</text>
                <line x1="146" y1="57" x2="146" y2="67" stroke="#334155" stroke-width="1.3"/><text x="146" y="77">2</text>
                <text x="194" y="56" font-size="9.5" fill="#64748b">⋯</text>
                <line x1="242" y1="57" x2="242" y2="67" stroke="#334155" stroke-width="1.3"/><text x="242" y="77">N−1</text>
                <line x1="296" y1="57" x2="296" y2="67" stroke="#dc2626" stroke-width="1.6"/><text x="296" y="77" fill="#dc2626">N (รับเงิน)</text>
              </g>

              <!-- Start of period dots (blue) at 0, 1, ..., N-1 -->
              <circle cx="42" cy="52" r="3.2" fill="#1d4ed8"/>
              <circle cx="94" cy="52" r="3.2" fill="#1d4ed8"/>
              <circle cx="242" cy="52" r="3.2" fill="#1d4ed8"/>
              <path d="M 244 49 Q 269 36 293 49" fill="none" stroke="#1d4ed8" stroke-width="1.3" marker-end="url(#ch12-f-b)"/>
              <text x="269" y="38" text-anchor="middle" font-size="7.8" font-weight="700" fill="#1d4ed8">ต้นงวด +1 งวด</text>

              <text x="170" y="89" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1e3a8a">ต้นงวด (เริ่มจุด 0): คูณ (1+i) เพิ่ม | สิ้นงวด (เริ่มจุด 1): จุด N ได้เงินพอดี (ไม่ทบเพิ่ม)</text>

              <!-- Bottom Panel: Present Value / Installment Loan -->
              <rect x="14" y="102" width="312" height="74" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="24" y="116" font-size="9.4" font-weight="700" fill="#0f766e">2) ผ่อนชำระ / มูลค่าปัจจุบัน (PV): คิดลดทุกงวดกลับมาที่จุด 0</text>

              <line x1="34" y1="146" x2="306" y2="146" stroke="#64748b" stroke-width="1.5"/>
              <g font-size="8.6" font-weight="700" fill="#334155" text-anchor="middle">
                <line x1="42" y1="141" x2="42" y2="151" stroke="#dc2626" stroke-width="1.6"/><text x="42" y="162" fill="#dc2626">0 (PV)</text>
                <line x1="106" y1="141" x2="106" y2="151" stroke="#334155" stroke-width="1.3"/><text x="106" y="162">1 (จ่าย R)</text>
                <line x1="172" y1="141" x2="172" y2="151" stroke="#334155" stroke-width="1.3"/><text x="172" y="162">2 (จ่าย R)</text>
                <text x="226" y="140" font-size="9.5" fill="#64748b">⋯</text>
                <line x1="286" y1="141" x2="286" y2="151" stroke="#334155" stroke-width="1.3"/><text x="286" y="162">N (จ่าย R)</text>
              </g>

              <!-- Discounting arrows back to 0 -->
              <path d="M 104 139 Q 74 126 46 139" fill="none" stroke="#dc2626" stroke-width="1.2" marker-end="url(#ch12-f-r)"/>
              <text x="74" y="128" text-anchor="middle" font-size="7.8" font-weight="700" fill="#dc2626">×(1+i)⁻¹</text>

              <path d="M 170 139 Q 108 119 48 139" fill="none" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,2" marker-end="url(#ch12-f-r)"/>
              <text x="136" y="125" text-anchor="middle" font-size="7.8" font-weight="700" fill="#dc2626">×(1+i)⁻²</text>

              <text x="170" y="172" text-anchor="middle" font-size="8.3" font-weight="700" fill="#0f766e">ราคาสินค้าเงินสด (หรือยอดกู้) ณ จุด 0 = ผลรวมมูลค่าปัจจุบันของค่างวดทุกงวด</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ถ้าโจทย์มี <strong>เงินดาวน์</strong> ในการผ่อนสินค้า ให้หักเงินดาวน์ออกจากราคาเงินสดก่อน แล้วค่อยตั้งสมการ <span class="nw"><var>PV</var> = ราคาสด − เงินดาวน์</span></span>
          <span class="eq-line">เคล็ดลับจำสูตรค่างวด: <strong>เงินรวมอนาคต (<var>FV</var>)</strong> ใช้ <span class="nw">(1 + <var>i</var>)<sup><var>N</var></sup> − 1</span> ส่วน <strong>มูลค่าปัจจุบัน (<var>PV</var>)</strong> ใช้ <span class="nw">1 − (1 + <var>i</var>)<sup>−<var>N</var></sup></span></span>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;
