window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch11 = `
<style>
  /* สไตล์เฉพาะสำหรับบทที่ 11: เศษส่วนแนวตั้ง สัญลักษณ์จัดหมู่ (n เลือก r) ซิกมา และจัดตัดคำภาษาไทย */
  #ch11-view {
    word-break: normal;
    overflow-wrap: break-word;
    line-break: strict;
  }
  #ch11-view .nw {
    white-space: nowrap;
  }
  #ch11-view .formula-box .eq-line {
    display: block;
    line-height: 2.38;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-bottom: 6px;
  }
  #ch11-view .formula-box .eq-line:last-child {
    margin-bottom: 0;
  }
  #ch11-view .decomp-eq .eq-line {
    line-height: 2.15;
  }
  #ch11-view td,
  #ch11-view th {
    line-height: 1.95;
    vertical-align: middle;
  }
  #ch11-view .callout {
    line-height: 2.1;
  }
  #ch11-view .callout .callout-item {
    display: block;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-top: 6px;
  }

  /* เศษส่วนแนวตั้ง */
  #ch11-view .m-frac {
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
  #ch11-view .m-frac > .m-num {
    display: block;
    padding: 0.06em 0.28em 0.14em;
    border-bottom: 1.35px solid currentColor;
    text-align: center;
    text-indent: 0;
  }
  #ch11-view .m-frac > .m-den {
    display: block;
    padding: 0.14em 0.28em 0;
    text-align: center;
    text-indent: 0;
  }
  #ch11-view .m-frac.compact {
    font-size: 0.86em;
    margin: 0 0.1em;
  }

  /* สัญลักษณ์ทวินาม / การจัดหมู่ (n เลือก r) แบบวงเล็บสูงแนวตั้ง */
  #ch11-view .m-binom {
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
    margin: 0 0.12em;
    line-height: 1;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch11-view .m-binom-paren {
    font-size: 1.95em;
    font-weight: 300;
    line-height: 0.82;
    transform: scaleX(0.68);
    display: inline-block;
    text-indent: 0;
  }
  #ch11-view .m-binom-vals {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 0.82em;
    line-height: 1.15;
    padding: 0 0.06em;
    text-indent: 0;
  }
  #ch11-view .m-binom-vals > span {
    display: block;
    text-align: center;
    text-indent: 0;
  }

  /* สัญลักษณ์ผลรวมซิกมาแบบซ้อนขอบเขตบน-ล่าง */
  #ch11-view .m-sum {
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
  #ch11-view .m-sum > .m-sum-top,
  #ch11-view .m-sum > .m-sum-bot {
    font-size: 0.68em;
    line-height: 1.05;
    text-indent: 0;
  }
  #ch11-view .m-sum > .m-sum-sym {
    font-size: 1.38em;
    line-height: 0.92;
    text-indent: 0;
  }
</style>

<div class="chapter-view active" id="ch11-view">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.5 เพิ่มเติม สสวท. (หลักสูตร 2560) • บทที่ 11</span>
    <h2>หลักการนับเบื้องต้นและความน่าจะเป็น — สรุปทบทวนสอบ</h2>
    <p>รวมเนื้อหา 2 บทสำคัญ ม.5 เล่ม 2 สสวท. ปรับปรุง 2560 ไว้ในหน้าเดียว: หลักการบวก–คูณ แฟกทอเรียล การเรียงสับเปลี่ยน (เชิงเส้น ของซ้ำ วงกลม) การจัดหมู่ ทฤษฎีบททวินาม และความน่าจะเป็นของเหตุการณ์</p>
  </section>

  <!-- SECTION 11.1 -->
  <section class="card" id="sec-ch11-formulas">
    <div class="section-title">
      <div class="section-num">11.1</div>
      <h3>รวมสูตร หลักการนับ การเรียงสับเปลี่ยน การจัดหมู่ ทวินาม และความน่าจะเป็น</h3>
    </div>

    <div class="grid-2">
      <!-- Box 1 -->
      <div class="mini-card">
        <h5>1. หลักการบวก–คูณ แฟกทอเรียล (<var>n</var>!) และการเรียงสับเปลี่ยน</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>หลักการบวก:</strong> งานเสร็จแยกกรณี (ไม่ซ้ำซ้อน) ⇒ นำจำนวนวิธี <strong>บวกกัน</strong> | <strong>หลักการคูณ:</strong> งานทำต่อเนื่องทีละขั้นจนเสร็จ ⇒ นำจำนวนวิธี <strong>คูณกัน</strong></span>
          <span class="eq-line">•&nbsp;แฟกทอเรียล: <span class="nw"><var>n</var>! = <var>n</var>(<var>n</var> − 1)(<var>n</var> − 2)⋯1</span> โดยกำหนด <strong><span class="nw">0! = 1</span></strong> และ <span class="nw"><var>n</var>! = <var>n</var>(<var>n</var> − 1)!</span></span>
          <span class="eq-line">•&nbsp;เรียงสับเปลี่ยนเชิงเส้นของต่างกันทั้งหมด: เรียงครบ <var>n</var> สิ่ง <span class="nw">= <var>n</var>!</span> วิธี | เลือกมาเรียง <var>r</var> สิ่ง: <strong><span class="nw"><var>P</var><sub><var>n</var>,<var>r</var></sub> = <span class="m-frac"><span class="m-num"><var>n</var>!</span><span class="m-den">(<var>n</var> − <var>r</var>)!</span></span></span></strong></span>
          <span class="eq-line">•&nbsp;เรียงสับเปลี่ยนเชิงเส้นของซ้ำ (<var>n</var> สิ่ง มีกลุ่มซ้ำ <span class="nw"><var>n</var><sub>1</sub>, <var>n</var><sub>2</sub>, …, <var>n</var><sub><var>k</var></sub></span> สิ่ง): <strong><span class="nw"><span class="m-frac"><span class="m-num"><var>n</var>!</span><span class="m-den"><var>n</var><sub>1</sub>! <var>n</var><sub>2</sub>! ⋯ <var>n</var><sub><var>k</var></sub>!</span></span></span></strong></span>
          <span class="eq-line">•&nbsp;เรียงสับเปลี่ยนเชิงวงกลม (ของต่างกัน <var>n</var> สิ่ง): <strong><span class="nw">(<var>n</var> − 1)!</span></strong> วิธี *(แบบ 3 มิติพลิกกลับด้านได้ เช่น พวงมาลัย/กำไล หาร 2 เป็น <span class="nw"><span class="m-frac compact"><span class="m-num">(<var>n</var> − 1)!</span><span class="m-den">2</span></span></span> เมื่อ <span class="nw"><var>n</var> ≥ 3</span>)*</span>
        </div>
      </div>

      <!-- Box 2 -->
      <div class="mini-card">
        <h5>2. การจัดหมู่ (<var>C</var><sub><var>n</var>,<var>r</var></sub>) สมบัติสำคัญ และเทคนิคจัดกลุ่ม</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;การจัดหมู่ (เลือก <var>r</var> สิ่งจาก <var>n</var> สิ่งต่างกัน โดย <strong>ไม่สนใจลำดับ</strong>): <strong><span class="nw"><var>C</var><sub><var>n</var>,<var>r</var></sub> = <span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span><var>r</var></span></span><span class="m-binom-paren">)</span></span> = <span class="m-frac"><span class="m-num"><var>n</var>!</span><span class="m-den">(<var>n</var> − <var>r</var>)! <var>r</var>!</span></span></span></strong></span>
          <span class="eq-line">•&nbsp;สมบัติสมมาตรและค่าพื้นฐาน: <span class="nw"><span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span>0</span></span><span class="m-binom-paren">)</span></span> = <span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span><var>n</var></span></span><span class="m-binom-paren">)</span></span> = 1</span>, <span class="nw"><span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span>1</span></span><span class="m-binom-paren">)</span></span> = <var>n</var></span>, และ <span class="nw"><span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span><var>r</var></span></span><span class="m-binom-paren">)</span></span> = <span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span><var>n</var>−<var>r</var></span></span><span class="m-binom-paren">)</span></span></span> (ถ้า <span class="nw"><span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span><var>a</var></span></span><span class="m-binom-paren">)</span></span> = <span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span><var>b</var></span></span><span class="m-binom-paren">)</span></span></span> ⇒ <span class="nw"><var>a</var> = <var>b</var></span> หรือ <span class="nw"><var>a</var> + <var>b</var> = <var>n</var></span>)</span>
          <span class="eq-line">•&nbsp;เอกลักษณ์ปาสคาล &amp; ผลรวมแถว: <span class="nw"><span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span><var>r</var></span></span><span class="m-binom-paren">)</span></span> + <span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span><var>r</var>+1</span></span><span class="m-binom-paren">)</span></span> = <span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var>+1</span><span><var>r</var>+1</span></span><span class="m-binom-paren">)</span></span></span> | <span class="nw"><span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span>0</span></span><span class="m-binom-paren">)</span></span> + <span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span>1</span></span><span class="m-binom-paren">)</span></span> + ⋯ + <span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span><var>n</var></span></span><span class="m-binom-paren">)</span></span> = 2<sup><var>n</var></sup></span></span>
          <span class="eq-line">•&nbsp;เทคนิคติดกัน–ห้ามติดกัน: <strong>ติดกัน</strong> ⇒ มัดรวมเป็น 1 ก้อน × สลับในก้อน | <strong>ห้ามติดกัน</strong> ⇒ วางกลุ่มอื่นก่อนแล้ว <strong>แทรกตามช่องว่าง</strong></span>
          <span class="eq-line">•&nbsp;แบ่งของต่างกันเป็นกลุ่ม: ขนาดกลุ่มไม่เท่ากัน <span class="nw"><span class="m-frac compact"><span class="m-num"><var>n</var>!</span><span class="m-den"><var>n</var><sub>1</sub>! <var>n</var><sub>2</sub>! ⋯ <var>n</var><sub><var>k</var></sub>!</span></span></span> (ถ้ามีกลุ่มขนาดเท่ากัน <var>m</var> กลุ่มและ <strong>ไม่ระบุชื่อกลุ่ม</strong> ให้หารด้วย <span class="nw"><var>m</var>!</span> เพิ่ม)</span>
        </div>
      </div>

      <!-- Box 3 -->
      <div class="mini-card">
        <h5>3. ทฤษฎีบททวินาม (Binomial Theorem)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;การกระจายทวินาม (<span class="nw"><var>n</var> ∈ ℤ<sup>+</sup></span>): <span class="nw">(<var>a</var> + <var>b</var>)<sup><var>n</var></sup> = <span class="m-sum"><span class="m-sum-top"><var>n</var></span><span class="m-sum-sym">∑</span><span class="m-sum-bot"><var>r</var>=0</span></span><span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span><var>r</var></span></span><span class="m-binom-paren">)</span></span><var>a</var><sup><var>n</var>−<var>r</var></sup><var>b</var><sup><var>r</var></sup></span> (กระจายแล้วมีทั้งหมด <strong><span class="nw"><var>n</var> + 1</span> พจน์</strong>)</span>
          <span class="eq-line">•&nbsp;<strong>สูตรพจน์ทั่วไป (พจน์ที่ <span class="nw"><var>r</var> + 1</span>):</strong> <strong><span class="nw"><var>T</var><sub><var>r</var>+1</sub> = <span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span><var>r</var></span></span><span class="m-binom-paren">)</span></span><var>a</var><sup><var>n</var>−<var>r</var></sup><var>b</var><sup><var>r</var></sup></span></strong> (ใช้หาพจน์เฉพาะ เช่น พจน์ที่ไม่มี <var>x</var> หรือ สปส. ของ <span class="nw"><var>x</var><sup><var>k</var></sup></span>)</span>
          <span class="eq-line">•&nbsp;<strong>พจน์กลาง:</strong> ถ้า <var>n</var> คู่ มี 1 พจน์กลางที่ <span class="nw"><var>r</var> = <span class="m-frac compact"><span class="m-num"><var>n</var></span><span class="m-den">2</span></span></span> | ถ้า <var>n</var> คี่ มี 2 พจน์กลางที่ <span class="nw"><var>r</var> = <span class="m-frac compact"><span class="m-num"><var>n</var> − 1</span><span class="m-den">2</span></span></span> และ <span class="nw"><var>r</var> = <span class="m-frac compact"><span class="m-num"><var>n</var> + 1</span><span class="m-den">2</span></span></span></span>
          <span class="eq-line">•&nbsp;<strong>ผลบวกสัมประสิทธิ์ทุกพจน์:</strong> แทนตัวแปรทุกตัวในวงเล็บด้วย 1 เช่น สปส. รวมของ <span class="nw">(2<var>x</var> − 3<var>y</var>)<sup><var>n</var></sup></span> คือ <span class="nw">(2 − 3)<sup><var>n</var></sup> = (−1)<sup><var>n</var></sup></span></span>
          <span class="eq-line">•&nbsp;ผลบวกสัมประสิทธิ์ทวินามคู่–คี่: <span class="nw"><span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span>0</span></span><span class="m-binom-paren">)</span></span> + <span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span>2</span></span><span class="m-binom-paren">)</span></span> + ⋯ = <span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span>1</span></span><span class="m-binom-paren">)</span></span> + <span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span><var>n</var></span><span>3</span></span><span class="m-binom-paren">)</span></span> + ⋯ = 2<sup><var>n</var>−1</sup></span></span>
        </div>
      </div>

      <!-- Box 4 -->
      <div class="mini-card">
        <h5>4. ความน่าจะเป็น (Probability) และกฎพื้นฐาน</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;นิยาม (เมื่อผลลัพธ์ในปริภูมิตัวอย่าง <var>S</var> เกิดได้เท่าๆ กัน): <strong><span class="nw"><var>P</var>(<var>E</var>) = <span class="m-frac"><span class="m-num"><var>n</var>(<var>E</var>)</span><span class="m-den"><var>n</var>(<var>S</var>)</span></span></span></strong></span>
          <span class="eq-line">•&nbsp;สมบัติพื้นฐาน: <strong><span class="nw">0 ≤ <var>P</var>(<var>E</var>) ≤ 1</span></strong>, <span class="nw"><var>P</var>(∅) = 0</span> (เป็นไปไม่ได้), และ <span class="nw"><var>P</var>(<var>S</var>) = 1</span> (เกิดขึ้นแน่นอน)</span>
          <span class="eq-line">•&nbsp;<strong>เหตุการณ์ตรงข้าม (คอมพลีเมนต์):</strong> <strong><span class="nw"><var>P</var>(<var>E</var>′) = 1 − <var>P</var>(<var>E</var>)</span></strong> *(ใช้กับคำว่า “อย่างน้อย 1” ได้เร็วที่สุด)*</span>
          <span class="eq-line">•&nbsp;กฎการบวก 2 เหตุการณ์: <strong><span class="nw"><var>P</var>(<var>A</var> ∪ <var>B</var>) = <var>P</var>(<var>A</var>) + <var>P</var>(<var>B</var>) − <var>P</var>(<var>A</var> ∩ <var>B</var>)</span></strong> (ถ้า <span class="nw"><var>A</var> ∩ <var>B</var> = ∅</span> จะได้ <span class="nw"><var>P</var>(<var>A</var>) + <var>P</var>(<var>B</var>)</span>)</span>
          <span class="eq-line">•&nbsp;ผลต่าง &amp; เดอมอร์แกน: <span class="nw"><var>P</var>(<var>A</var> − <var>B</var>) = <var>P</var>(<var>A</var>) − <var>P</var>(<var>A</var> ∩ <var>B</var>)</span> | <span class="nw"><var>P</var>(<var>A</var>′ ∩ <var>B</var>′) = 1 − <var>P</var>(<var>A</var> ∪ <var>B</var>)</span></span>
          <span class="eq-line">•&nbsp;กฎการบวก 3 เหตุการณ์: <span class="nw"><var>P</var>(<var>A</var> ∪ <var>B</var> ∪ <var>C</var>) = <var>P</var>(<var>A</var>) + <var>P</var>(<var>B</var>) + <var>P</var>(<var>C</var>) − <var>P</var>(<var>A</var> ∩ <var>B</var>) − <var>P</var>(<var>A</var> ∩ <var>C</var>) − <var>P</var>(<var>B</var> ∩ <var>C</var>) + <var>P</var>(<var>A</var> ∩ <var>B</var> ∩ <var>C</var>)</span></span>
        </div>
      </div>
    </div>

    <div class="callout warn">
      <strong>3 จุดหลอกที่ออกสอบบ่อยที่สุดในบทหลักการนับและความน่าจะเป็น (สสวท. 2560):</strong>
      <span class="callout-item">•&nbsp;<strong>นับ <span class="mono nw"><var>n</var>(<var>E</var>)</span> กับ <span class="mono nw"><var>n</var>(<var>S</var>)</span> คนละมาตรฐาน (ถือของเหมือนกัน vs ต่างกัน):</strong> ในโจทย์ความน่าจะเป็น เช่น หยิบลูกบอลสีแดง 2 ลูกจากกล่องที่มีแดง 3 ลูก ต้องถือว่า <strong>ลูกบอลทุกลูกแตกต่างกัน</strong> ทั้งใน <span class="mono nw"><var>n</var>(<var>S</var>)</span> และ <span class="mono nw"><var>n</var>(<var>E</var>)</span> เพื่อให้ทุกผลลัพธ์มีโอกาสเกิดเท่ากัน ห้ามคิดว่าเป็นสีเดียวกันแล้วนับเป็น 1 วิธี</span>
      <span class="callout-item">•&nbsp;<strong>สับสน <span class="mono nw"><var>P</var><sub><var>n</var>,<var>r</var></sub></span> กับ <span class="mono nw"><var>C</var><sub><var>n</var>,<var>r</var></sub></span> และใช้วิธี “ทั้งหมด − ติดกัน” กับกรณีห้ามติดกัน 3 คนขึ้นไป:</strong> ตำแหน่งต่างกัน (ประธาน–รอง, จัดแถว) ใช้ <span class="mono">P</span> ส่วนเลือกพร้อมกัน/คณะกรรมการ ใช้ <span class="mono">C</span> และหากโจทย์สั่ง “ห้ามติดกัน 3 คนขึ้นไป” ห้ามใช้ “ทั้งหมด − มัดติดกันทั้ง 3 คน” เพราะยังมีกรณีติดกัน 2 คนค้างอยู่ ต้องใช้วิธี <strong>แทรกช่องว่าง</strong> เท่านั้น</span>
      <span class="callout-item">•&nbsp;<strong>แทนเลข <var>r</var> ในทวินามผิด 1 ตำแหน่ง และลืมติดลบเข้าพจน์หลัง:</strong> พจน์ที่ <var>k</var> คือ <span class="mono nw"><var>T</var><sub><var>k</var></sub> = <var>T</var><sub>(<var>k</var>−1)+1</sub></span> ดังนั้น <span class="mono nw"><var>r</var> = <var>k</var> − 1</span> เสมอ และเมื่อกระจาย <span class="mono nw">(<var>a</var> − <var>b</var>)<sup><var>n</var></sup></span> ต้องมองเป็น <span class="mono nw">(<var>a</var> + (−<var>b</var>))<sup><var>n</var></sup></span> เพื่อไม่ให้ลืมเครื่องหมาย <span class="mono nw">(−1)<sup><var>r</var></sup></span></span>
    </div>
  </section>

  <!-- SECTION 11.2 -->
  <section class="card" id="sec-ch11-table">
    <div class="section-title">
      <div class="section-num">11.2</div>
      <h3>ตารางเลือกสูตรการนับให้ตรงโจทย์ และตารางแปลคำสำคัญโจทย์ความน่าจะเป็น</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ลักษณะโจทย์ / เงื่อนไข</th>
            <th>สนใจลำดับ?</th>
            <th>สูตรที่ใช้</th>
            <th>ตัวอย่างโจทย์ที่พบบ่อย</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ทำทีละขั้น (ใช้ซ้ำได้)</strong></td>
            <td><span class="pill blue">สนใจ</span></td>
            <td class="mono"><span class="nw"><var>n</var><sub>1</sub> × <var>n</var><sub>2</sub> × ⋯ × <var>n</var><sub><var>k</var></sub></span></td>
            <td>สร้างรหัส PIN 4 หลัก (0–9 ใช้ซ้ำได้) ได้ <span class="mono nw">10<sup>4</sup></span> วิธี</td>
          </tr>
          <tr>
            <td><strong>เรียงเส้นตรงของต่างกัน (ไม่ซ้ำ)</strong></td>
            <td><span class="pill blue">สนใจ</span></td>
            <td class="mono"><span class="nw"><var>P</var><sub><var>n</var>,<var>r</var></sub> = <span class="m-frac compact"><span class="m-num"><var>n</var>!</span><span class="m-den">(<var>n</var> − <var>r</var>)!</span></span></span></td>
            <td>เลือกประธาน รองฯ เลขาฯ จาก 8 คน / จัดแถวหน้ากระดาน</td>
          </tr>
          <tr>
            <td><strong>เรียงเส้นตรงที่มีของเหมือนกัน</strong></td>
            <td><span class="pill blue">สนใจ</span></td>
            <td class="mono"><span class="nw"><span class="m-frac compact"><span class="m-num"><var>n</var>!</span><span class="m-den"><var>n</var><sub>1</sub>!<var>n</var><sub>2</sub>!⋯<var>n</var><sub><var>k</var></sub>!</span></span></span></td>
            <td>เรียงตัวอักษรคำว่า <span class="mono">MATHEMATICS</span> / เดินตามเส้นตาราง</td>
          </tr>
          <tr>
            <td><strong>เรียงเป็นวงกลมของต่างกัน</strong></td>
            <td><span class="pill amber">สนใจ (หมุนซ้ำ)</span></td>
            <td class="mono"><span class="nw">(<var>n</var> − 1)!</span> (พลิกได้หาร 2)</td>
            <td>จัดคน 6 คนนั่งรอบโต๊ะกลม / ร้อยลูกปัดต่างสีเป็นกำไล</td>
          </tr>
          <tr>
            <td><strong>เลือกกลุ่ม / หยิบพร้อมกัน</strong></td>
            <td><span class="pill green">ไม่สนใจ</span></td>
            <td class="mono"><span class="nw"><var>C</var><sub><var>n</var>,<var>r</var></sub> = <span class="m-frac compact"><span class="m-num"><var>n</var>!</span><span class="m-den">(<var>n</var> − <var>r</var>)!<var>r</var>!</span></span></span></td>
            <td>หยิบไพ่ 3 ใบพร้อมกัน / เลือกตัวแทน 4 คน / ลากเส้นเชื่อมจุด</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead>
          <tr>
            <th>คำสำคัญภาษาไทยในโจทย์ความน่าจะเป็น</th>
            <th>สัญลักษณ์เซต</th>
            <th>สูตรคำนวณเร็ว</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>“เกิดเหตุการณ์ <var>A</var> หรือ <var>B</var>”</strong> (อย่างน้อย 1 อย่าง)</td>
            <td class="mono"><span class="nw"><var>A</var> ∪ <var>B</var></span></td>
            <td class="mono"><span class="nw"><var>P</var>(<var>A</var>) + <var>P</var>(<var>B</var>) − <var>P</var>(<var>A</var> ∩ <var>B</var>)</span></td>
          </tr>
          <tr>
            <td><strong>“เกิดทั้ง <var>A</var> และ <var>B</var> พร้อมกัน”</strong></td>
            <td class="mono"><span class="nw"><var>A</var> ∩ <var>B</var></span></td>
            <td class="mono"><span class="nw"><var>P</var>(<var>A</var>) + <var>P</var>(<var>B</var>) − <var>P</var>(<var>A</var> ∪ <var>B</var>)</span></td>
          </tr>
          <tr>
            <td><strong>“เกิด <var>A</var> แต่ไม่เกิด <var>B</var>”</strong> (เกิด <var>A</var> เท่านั้น)</td>
            <td class="mono"><span class="nw"><var>A</var> − <var>B</var> = <var>A</var> ∩ <var>B</var>′</span></td>
            <td class="mono"><span class="nw"><var>P</var>(<var>A</var>) − <var>P</var>(<var>A</var> ∩ <var>B</var>)</span></td>
          </tr>
          <tr>
            <td><strong>“ไม่เกิดทั้ง <var>A</var> และ <var>B</var>”</strong></td>
            <td class="mono"><span class="nw"><var>A</var>′ ∩ <var>B</var>′ = (<var>A</var> ∪ <var>B</var>)′</span></td>
            <td class="mono"><span class="nw">1 − <var>P</var>(<var>A</var> ∪ <var>B</var>)</span></td>
          </tr>
          <tr>
            <td><strong>“เกิดเพียงเหตุการณ์เดียวเท่านั้น”</strong></td>
            <td class="mono"><span class="nw">(<var>A</var> − <var>B</var>) ∪ (<var>B</var> − <var>A</var>)</span></td>
            <td class="mono"><span class="nw"><var>P</var>(<var>A</var> ∪ <var>B</var>) − <var>P</var>(<var>A</var> ∩ <var>B</var>)</span></td>
          </tr>
          <tr>
            <td><strong>“ได้อย่างน้อย 1 ชิ้น / อย่างน้อย 1 ครั้ง”</strong></td>
            <td class="mono"><span class="nw"><var>E</var></span> (คิดจากตรงข้าม <span class="nw"><var>E</var>′</span>)</td>
            <td class="mono"><strong><span class="nw">1 − <var>P</var>(ไม่ได้เลยแม้แต่ชิ้นเดียว)</span></strong></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 11.3 -->
  <section class="card" id="sec-ch11-cases">
    <div class="section-title">
      <div class="section-num">11.3</div>
      <h3>แผนภาพเทคนิคทำโจทย์ 4 กรณีออกสอบบ่อย</h3>
    </div>
    <p>รวมภาพเทคนิคมัดติดกัน–แทรกช่องว่าง การตรึงจุดในวงกลม สามเหลี่ยมปาสคาลกับโครงสร้างพจน์ทั่วไปทวินาม และแผนภาพเวนน์–ออยเลอร์สำหรับความน่าจะเป็น</p>

    <div class="decomp-grid">
      <!-- Case 1: Bundle (Together) vs Gap Insertion (Separated) -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">เทคนิคที่ 1</span> จัดเรียงแบบ “มัดติดกัน” vs “แทรกช่องว่าง (ห้ามติดกัน)”</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพเปรียบเทียบเทคนิคมัดติดกันเป็นก้อนเดียวกับเทคนิคแทรกช่องว่างสำหรับกรณีห้ามติดกัน">
              <defs>
                <marker id="ch11-g-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
                </marker>
                <marker id="ch11-g-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
                </marker>
              </defs>
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Top Panel: Bundle Together (e.g., 3 boys + 2 girls together) -->
              <rect x="14" y="14" width="312" height="76" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
              <text x="24" y="29" font-size="9.6" font-weight="700" fill="#1e3a8a">1) หญิง 2 คนยืนติดกัน (ชาย 3 + มัดหญิง 1 ก้อน = 4 ก้อน)</text>

              <!-- 3 Boys boxes -->
              <rect x="28" y="38" width="30" height="24" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
              <text x="43" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">ช₁</text>
              <rect x="66" y="38" width="30" height="24" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
              <text x="81" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">ช₂</text>
              <rect x="104" y="38" width="30" height="24" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
              <text x="119" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">ช₃</text>

              <!-- Bundled 2 Girls box -->
              <rect x="144" y="34" width="76" height="32" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,2"/>
              <rect x="150" y="39" width="28" height="22" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
              <text x="164" y="54" text-anchor="middle" font-size="9.2" font-weight="700" fill="#991b1b">ญ₁</text>
              <rect x="186" y="39" width="28" height="22" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
              <text x="200" y="54" text-anchor="middle" font-size="9.2" font-weight="700" fill="#991b1b">ญ₂</text>
              <text x="182" y="79" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">สลับในก้อน 2!</text>

              <!-- Formula badge on right -->
              <rect x="230" y="36" width="88" height="38" rx="6" fill="#ffffff" stroke="#93c5fd" stroke-width="1.2"/>
              <text x="274" y="52" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1d4ed8">4! × 2!</text>
              <text x="274" y="66" text-anchor="middle" font-size="8.4" font-weight="600" fill="#475569">= 48 วิธี</text>

              <!-- Bottom Panel: Gap Insertion (No 2 girls together: 3 boys create 4 gaps) -->
              <rect x="14" y="98" width="312" height="78" rx="7" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2"/>
              <text x="24" y="113" font-size="9.6" font-weight="700" fill="#166534">2) หญิง 2 คนห้ามติดกัน (วางชาย 3 คนก่อน → เกิด 4 ช่องว่าง)</text>

              <!-- 4 Gaps (circles) & 3 Boys -->
              <!-- Gap 1 (32,140), B1 (50..78), Gap 2 (92,140), B2 (110..138), Gap 3 (152,140), B3 (170..198), Gap 4 (212,140) -->
              <circle cx="32" cy="140" r="8.5" fill="#ffffff" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="2.5,2"/>
              <text x="32" y="143" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f766e">1</text>

              <rect x="48" y="128" width="30" height="24" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
              <text x="63" y="144" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">ช₁</text>

              <circle cx="92" cy="140" r="8.5" fill="#ffffff" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="2.5,2"/>
              <text x="92" y="143" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f766e">2</text>

              <rect x="108" y="128" width="30" height="24" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
              <text x="123" y="144" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">ช₂</text>

              <circle cx="152" cy="140" r="8.5" fill="#ffffff" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="2.5,2"/>
              <text x="152" y="143" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f766e">3</text>

              <rect x="168" y="128" width="30" height="24" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
              <text x="183" y="144" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">ช₃</text>

              <circle cx="212" cy="140" r="8.5" fill="#ffffff" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="2.5,2"/>
              <text x="212" y="143" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f766e">4</text>

              <text x="122" y="167" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0f766e">วางชาย 3! • เลือกแทรกหญิงลง 4 ช่อง ได้ P(4,2)</text>

              <!-- Formula badge on right -->
              <rect x="230" y="124" width="88" height="38" rx="6" fill="#ffffff" stroke="#86efac" stroke-width="1.2"/>
              <text x="274" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">3! × P(4,2)</text>
              <text x="274" y="154" text-anchor="middle" font-size="8.4" font-weight="600" fill="#475569">= 72 วิธี</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">จำแม่น: วางของกลุ่มหลัก <var>k</var> ชิ้นเป็นเส้นตรง จะเกิดช่องว่าง <strong><span class="nw"><var>k</var> + 1</span> ช่อง</strong> เสมอ (รวมหัว–ท้ายแถว)</span>
          <span class="eq-line">ถ้ามีของที่ห้ามติดกัน <strong>3 ชิ้นขึ้นไป</strong> ต้องใช้วิธีแทรกช่องว่างเท่านั้น ห้ามใช้ “ทั้งหมด − มัดติดกัน”</span>
        </div>
      </div>

      <!-- Case 2: Circular Permutation (Fix 1 Position) -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill green">เทคนิคที่ 2</span> เรียงสับเปลี่ยนเชิงวงกลม (ตรึง 1 ตำแหน่ง) และแทรกในวงกลม</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพการจัดเรียงเชิงวงกลมโดยตรึง 1 ตำแหน่งเพื่อตัดการหมุนซ้ำ และเปรียบเทียบช่องว่างรอบวงกลม">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Panel: Standard Circular (n=5 -> (5-1)! = 4!) -->
              <rect x="14" y="14" width="152" height="162" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="90" y="30" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1e3a8a">วงกลม 5 คน = (5−1)!</text>

              <!-- Table Circle at (90, 96), R=40 -->
              <circle cx="90" cy="96" r="38" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>
              <text x="90" y="99" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">โต๊ะกลม</text>

              <!-- 5 seats around R=44:
                   Top (Fix): (90, 52)
                   72°: (90+41.8, 96-13.6) = (131.8, 82.4)
                   144°: (90+25.9, 96+35.6) = (115.9, 131.6)
                   216°: (90-25.9, 96+35.6) = (64.1, 131.6)
                   288°: (90-41.8, 96-13.6) = (48.2, 82.4) -->
              <circle cx="90" cy="52" r="11" fill="#dc2626" stroke="#991b1b" stroke-width="1.4"/>
              <text x="90" y="55.5" text-anchor="middle" font-size="8.6" font-weight="700" fill="#ffffff">ตรึง</text>

              <circle cx="132" cy="82" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
              <text x="132" y="85.5" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">2</text>

              <circle cx="116" cy="132" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
              <text x="116" y="135.5" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">3</text>

              <circle cx="64" cy="132" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
              <text x="64" y="135.5" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">4</text>

              <circle cx="48" cy="82" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
              <text x="48" y="85.5" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">5</text>

              <text x="90" y="158" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">ยึด 1 คนตรึงไว้กันหมุนซ้ำ</text>
              <text x="90" y="170" text-anchor="middle" font-size="8.6" font-weight="600" fill="#475569">ที่เหลือสลับได้ (n−1)! วิธี</text>

              <!-- Right Panel: Gaps in Circle vs 3D Flip -->
              <rect x="174" y="14" width="152" height="162" rx="7" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2"/>
              <text x="250" y="30" text-anchor="middle" font-size="9.6" font-weight="700" fill="#166534">ช่องว่างวงกลม = k ช่อง</text>

              <!-- Circle at (250, 86), R=32 with 4 boys + 4 gaps -->
              <circle cx="250" cy="86" r="30" fill="#ffffff" stroke="#86efac" stroke-width="1.5"/>

              <!-- 4 Boys at 0,90,180,270 deg -->
              <circle cx="250" cy="54" r="9" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
              <text x="250" y="57.2" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1e3a8a">ช₁</text>
              <circle cx="282" cy="86" r="9" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
              <text x="282" y="89.2" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1e3a8a">ช₂</text>
              <circle cx="250" cy="118" r="9" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
              <text x="250" y="121.2" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1e3a8a">ช₃</text>
              <circle cx="218" cy="86" r="9" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
              <text x="218" y="89.2" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1e3a8a">ช₄</text>

              <!-- 4 Gaps at 45, 135, 225, 315 deg (R=32 -> dx=22.6, dy=22.6) -->
              <circle cx="272.6" cy="63.4" r="6.5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2" stroke-dasharray="2,1.5"/>
              <circle cx="272.6" cy="108.6" r="6.5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2" stroke-dasharray="2,1.5"/>
              <circle cx="227.4" cy="108.6" r="6.5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2" stroke-dasharray="2,1.5"/>
              <circle cx="227.4" cy="63.4" r="6.5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2" stroke-dasharray="2,1.5"/>

              <text x="250" y="89" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f766e">4 ช่อง</text>

              <line x1="184" y1="133" x2="316" y2="133" stroke="#bbf7d0" stroke-width="1.1"/>
              <text x="250" y="147" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0f766e">ชาย 4 คน: (4−1)! = 3!</text>
              <text x="250" y="159" text-anchor="middle" font-size="8.6" font-weight="700" fill="#b45309">แทรกหญิงลง 4 ช่อง: P(4,r)</text>
              <text x="250" y="171" text-anchor="middle" font-size="8.1" font-weight="600" fill="#475569">(ตรึงรอบแรกแล้ว รอบสองไม่ต้อง −1)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ระวังจุดพลาด: วางกลุ่มแรก <var>k</var> คนรอบวงกลมได้ <span class="nw">(<var>k</var> − 1)!</span> วิธี และเกิดช่องว่างแค่ <strong><var>k</var> ช่อง</strong> (ไม่ใช่ <span class="nw"><var>k</var> + 1</span>)</span>
          <span class="eq-line">เมื่อกลุ่มแรกวางตรึงวงกลมแล้ว กลุ่มที่สองที่เข้ามาแทรกถือว่าตำแหน่งต่างกันทั้งหมด ใช้ <span class="nw"><var>P</var><sub><var>k</var>,<var>r</var></sub></span> ได้ตรงๆ</span>
        </div>
      </div>

      <!-- Case 3: Pascal's Triangle & General Term T_{r+1} -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill red">เทคนิคที่ 3</span> สามเหลี่ยมปาสคาล และโครงสร้างพจน์ทั่วไป <var>T</var><sub><var>r</var>+1</sub></h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพสามเหลี่ยมปาสคาลแสดงเอกลักษณ์ปาสคาลและโครงสร้างพจน์ทั่วไปของทฤษฎีบททวินาม">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Panel: Pascal's Triangle n=0 to n=5 -->
              <rect x="14" y="14" width="166" height="162" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="97" y="29" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1e3a8a">สามเหลี่ยมปาสคาล</text>

              <!-- Row labels n=0..5 on left -->
              <g font-size="8.2" font-weight="700" fill="#64748b">
                <text x="20" y="48">n=0</text>
                <text x="20" y="68">n=1</text>
                <text x="20" y="88">n=2</text>
                <text x="20" y="108">n=3</text>
                <text x="20" y="128">n=4</text>
                <text x="20" y="148">n=5</text>
              </g>

              <!-- Highlight Pascal identity: 4 + 6 = 10 -->
              <rect x="74" y="116" width="44" height="16" rx="4" fill="#fee2e2" stroke="#fca5a5" stroke-width="1"/>
              <rect x="85" y="136" width="22" height="16" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.1"/>
              <line x1="85" y1="132" x2="94" y2="136" stroke="#dc2626" stroke-width="1.1"/>
              <line x1="107" y1="132" x2="98" y2="136" stroke="#dc2626" stroke-width="1.1"/>

              <!-- Numbers centered at x=107 -->
              <g text-anchor="middle" font-size="9.6" font-weight="700" fill="#1e293b">
                <!-- n=0 -->
                <text x="107" y="48">1</text>
                <!-- n=1 -->
                <text x="96" y="68">1</text><text x="118" y="68">1</text>
                <!-- n=2 -->
                <text x="85" y="88">1</text><text x="107" y="88">2</text><text x="129" y="88">1</text>
                <!-- n=3 -->
                <text x="74" y="108">1</text><text x="96" y="108">3</text><text x="118" y="108">3</text><text x="140" y="108">1</text>
                <!-- n=4 -->
                <text x="63" y="128">1</text><text x="85" y="128" fill="#dc2626">4</text><text x="107" y="128" fill="#dc2626">6</text><text x="129" y="128">4</text><text x="151" y="128">1</text>
                <!-- n=5 -->
                <text x="52" y="148">1</text><text x="74" y="148">5</text><text x="96" y="148" fill="#b45309">10</text><text x="118" y="148">10</text><text x="140" y="148">5</text><text x="162" y="148">1</text>
              </g>
              <text x="97" y="168" text-anchor="middle" font-size="8.4" font-weight="700" fill="#dc2626">C(4,1) + C(4,2) = C(5,2) = 10</text>

              <!-- Right Panel: General Term Anatomy -->
              <rect x="188" y="14" width="138" height="162" rx="7" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.3"/>
              <text x="257" y="30" text-anchor="middle" font-size="9.6" font-weight="700" fill="#991b1b">สูตรพจน์ที่ r + 1</text>
              <line x1="196" y1="37" x2="318" y2="37" stroke="#fecaca" stroke-width="1.1"/>

              <!-- Big formula display -->
              <rect x="196" y="45" width="122" height="40" rx="6" fill="#ffffff" stroke="#fca5a5" stroke-width="1.2"/>
              <text x="214" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">T</text>
              <text x="223" y="74" font-size="7.5" font-weight="700" fill="#1e293b">r+1</text>
              <text x="240" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">=</text>
              <text x="260" y="70" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1d4ed8">C(n,r)</text>
              <text x="286" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">a</text>
              <text x="295" y="61" text-anchor="middle" font-size="7.6" font-weight="700" fill="#0f766e">n−r</text>
              <text x="307" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">b</text>
              <text x="313" y="61" text-anchor="middle" font-size="7.6" font-weight="700" fill="#dc2626">r</text>

              <!-- Anatomy annotations -->
              <text x="257" y="102" text-anchor="middle" font-size="8.7" font-weight="700" fill="#1d4ed8">• เลขล่าง r = ลำดับพจน์ − 1</text>
              <text x="257" y="117" text-anchor="middle" font-size="8.7" font-weight="700" fill="#0f766e">• กำลังหน้า + หลัง = n เสมอ</text>
              <text x="257" y="132" text-anchor="middle" font-size="8.7" font-weight="700" fill="#dc2626">• กำลังพจน์หลัง (b) เท่ากับ r</text>

              <line x1="198" y1="142" x2="316" y2="142" stroke="#fecaca" stroke-width="1.1"/>
              <text x="257" y="156" text-anchor="middle" font-size="8.4" font-weight="700" fill="#991b1b">หาพจน์ไม่มี x (ค่าคงตัว):</text>
              <text x="257" y="168" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e293b">จับเลขชี้กำลังของ x = 0</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">โจทย์ยอดฮิต A-Level: หาสัมประสิทธิ์ของ <span class="nw"><var>x</var><sup><var>k</var></sup></span> ให้ตั้ง <span class="nw"><var>T</var><sub><var>r</var>+1</sub></span> แล้วรวบเลขชี้กำลังของ <var>x</var> จับเท่ากับ <var>k</var> เพื่อแก้หา <var>r</var></span>
          <span class="eq-line">ถ้าได้ <var>r</var> ไม่ใช่จำนวนเต็มตั้งแต่ <span class="nw">0</span> ถึง <var>n</var> แสดงว่า <strong>ไม่มีพจน์นั้น</strong> (สัมประสิทธิ์เท่ากับ 0)</span>
        </div>
      </div>

      <!-- Case 4: Venn Diagram for Probability & Complement -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill amber">เทคนิคที่ 4</span> แผนภาพเวนน์–ออยเลอร์สำหรับความน่าจะเป็น และเหตุการณ์ตรงข้าม</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพเวนน์ออยเลอร์แสดงความน่าจะเป็นของสองเหตุการณ์และการคิดจากเหตุการณ์ตรงข้าม">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Panel: Sample Space S Box & 2 Overlapping Circles -->
              <rect x="14" y="14" width="182" height="162" rx="7" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.3"/>
              <text x="24" y="29" font-size="9.2" font-weight="700" fill="#92400e">P(S) = 1</text>
              <text x="188" y="29" text-anchor="end" font-size="8.8" font-weight="700" fill="#b45309">ด้านนอก: A′∩B′</text>

              <!-- Circle A (80, 96, r=44) and Circle B (130, 96, r=44) -->
              <circle cx="80" cy="96" r="44" fill="#3b82f6" fill-opacity="0.22" stroke="#1d4ed8" stroke-width="1.8"/>
              <circle cx="130" cy="96" r="44" fill="#10b981" fill-opacity="0.22" stroke="#0f766e" stroke-width="1.8"/>

              <!-- Zone Labels -->
              <text x="58" y="62" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1d4ed8">A</text>
              <text x="152" y="62" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0f766e">B</text>

              <text x="58" y="99" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1e3a8a">A − B</text>
              <text x="105" y="99" text-anchor="middle" font-size="9.4" font-weight="700" fill="#dc2626">A ∩ B</text>
              <text x="152" y="99" text-anchor="middle" font-size="9.4" font-weight="700" fill="#065f46">B − A</text>

              <text x="105" y="158" text-anchor="middle" font-size="8.6" font-weight="700" fill="#92400e">A′ ∩ B′ = 1 − P(A ∪ B)</text>
              <text x="105" y="170" text-anchor="middle" font-size="8.2" font-weight="600" fill="#475569">(เติมค่าทีละโซนเริ่มจากตรงกลาง A∩B)</text>

              <!-- Right Panel: Quick Decision Rules -->
              <rect x="204" y="14" width="122" height="162" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="265" y="30" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">สูตรคิดเร็ว 3 แบบ</text>
              <line x1="212" y1="37" x2="318" y2="37" stroke="#e2e8f0" stroke-width="1.1"/>

              <text x="265" y="53" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">1) อย่างน้อย 1 อย่าง</text>
              <text x="265" y="66" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1e293b">1 − P(ไม่เกิดเลย)</text>
              <text x="265" y="78" text-anchor="middle" font-size="8.1" font-weight="600" fill="#64748b">ลดจำนวนกรณีได้เยอะมาก</text>

              <line x1="214" y1="86" x2="316" y2="86" stroke="#e2e8f0" stroke-width="1.1"/>

              <text x="265" y="101" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">2) เกิดไม่ร่วมกัน</text>
              <text x="265" y="114" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1e293b">P(A∩B) = 0</text>
              <text x="265" y="126" text-anchor="middle" font-size="8.2" font-weight="600" fill="#475569">วงกลมไม่ซ้อนกันเลย</text>

              <line x1="214" y1="134" x2="316" y2="134" stroke="#e2e8f0" stroke-width="1.1"/>

              <text x="265" y="149" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f766e">3) แจกแจงโซนเวนน์</text>
              <text x="265" y="162" text-anchor="middle" font-size="8.3" font-weight="600" fill="#475569">ผลรวมทุกโซน = 1</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">เมื่อโจทย์ให้ค่า <span class="nw"><var>P</var>(<var>A</var>), <var>P</var>(<var>B</var>), <var>P</var>(<var>A</var> ∪ <var>B</var>)</span> หรือ <span class="nw"><var>P</var>(<var>A</var>′ ∩ <var>B</var>′)</span> ให้วาดวงกลมแล้วเติมเลขจากช่องกลาง <span class="nw"><var>A</var> ∩ <var>B</var></span> จะแก้ได้ทุกคำถาม</span>
          <span class="eq-line">ในโจทย์หยิบของพร้อมกัน <span class="nw"><var>P</var>(<var>E</var>) = <span class="m-frac compact"><span class="m-num"><var>n</var>(<var>E</var>)</span><span class="m-den"><var>n</var>(<var>S</var>)</span></span></span> ให้ใช้การจัดหมู่ <span class="nw"><var>C</var><sub><var>n</var>,<var>r</var></sub></span> ทั้งเศษและส่วนให้เหมือนกันตลอดข้อ</span>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;
