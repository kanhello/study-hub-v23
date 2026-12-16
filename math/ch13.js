window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch13 = `
<style>
  /* สไตล์เฉพาะสำหรับบทที่ 13: เศษส่วนแนวตั้ง ลิมิต ปริพันธ์ ขอบเขตอินทิเกรต รูทครอบครบ และจัดตัดคำภาษาไทย */
  #ch13-view {
    word-break: normal;
    overflow-wrap: break-word;
    line-break: strict;
  }
  #ch13-view .nw {
    white-space: nowrap;
  }
  #ch13-view .formula-box .eq-line {
    display: block;
    line-height: 2.38;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-bottom: 6px;
  }
  #ch13-view .formula-box .eq-line:last-child {
    margin-bottom: 0;
  }
  #ch13-view .decomp-eq .eq-line {
    line-height: 2.15;
  }
  #ch13-view td,
  #ch13-view th {
    line-height: 1.95;
    vertical-align: middle;
  }
  #ch13-view .callout {
    line-height: 2.1;
  }
  #ch13-view .callout .callout-item {
    display: block;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-top: 6px;
  }

  /* เศษส่วนแนวตั้ง */
  #ch13-view .m-frac {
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
  #ch13-view .m-frac > .m-num {
    display: block;
    padding: 0.06em 0.28em 0.14em;
    border-bottom: 1.35px solid currentColor;
    text-align: center;
    text-indent: 0;
  }
  #ch13-view .m-frac > .m-den {
    display: block;
    padding: 0.14em 0.28em 0;
    text-align: center;
    text-indent: 0;
  }
  #ch13-view .m-frac.compact {
    font-size: 0.86em;
    margin: 0 0.1em;
  }

  /* สัญลักษณ์ลิมิต (lim ซ้อนตัวแปรด้านล่าง) */
  #ch13-view .m-lim {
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
  #ch13-view .m-lim > .m-lim-word {
    font-size: 0.95em;
    line-height: 1;
    text-indent: 0;
  }
  #ch13-view .m-lim > .m-lim-sub {
    font-size: 0.68em;
    line-height: 1.05;
    text-indent: 0;
  }

  /* สัญลักษณ์ปริพันธ์แบบมีขอบเขตบน-ล่าง */
  #ch13-view .m-int {
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
    margin: 0 0.12em;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch13-view .m-int-sym {
    font-size: 1.5em;
    line-height: 0.92;
    font-style: normal;
    text-indent: 0;
  }
  #ch13-view .m-int-lim {
    display: inline-flex;
    flex-direction: column;
    justify-content: space-between;
    font-size: 0.68em;
    line-height: 1.02;
    margin-left: 0.08em;
    height: 2.05em;
    text-indent: 0;
  }

  /* วงเล็บแทนค่าขอบเขต [F(x)]_a^b */
  #ch13-view .m-eval {
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch13-view .m-eval-lim {
    display: inline-flex;
    flex-direction: column;
    justify-content: space-between;
    font-size: 0.68em;
    line-height: 1.02;
    margin-left: 0.1em;
    height: 1.9em;
    text-indent: 0;
  }
</style>

<div class="chapter-view active" id="ch13-view">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.6 เพิ่มเติม สสวท. (หลักสูตร 2560) • บทที่ 13</span>
    <h2>แคลคูลัสเบื้องต้น — สรุปทบทวนสอบ</h2>
    <p>ตรงตามกรอบเนื้อหาหลักสูตร สสวท. ปรับปรุง 2560: ลิมิตและความต่อเนื่องของฟังก์ชัน อนุพันธ์และกฎการหาอนุพันธ์ ความชันเส้นสัมผัส การเคลื่อนที่แนวตรง ค่าสุดขีดสัมพัทธ์–สัมบูรณ์ ปริพันธ์ไม่จำกัดเขต–จำกัดเขต และพื้นที่ปิดล้อมด้วยเส้นโค้ง</p>
  </section>

  <!-- SECTION 13.1 -->
  <section class="card" id="sec-ch13-formulas">
    <div class="section-title">
      <div class="section-num">13.1</div>
      <h3>รวมสูตร ลิมิต ความต่อเนื่อง อนุพันธ์ การประยุกต์ และปริพันธ์–พื้นที่ใต้โค้ง</h3>
    </div>

    <div class="grid-2">
      <!-- Box 1 -->
      <div class="mini-card">
        <h5>1. ลิมิตและความต่อเนื่องของฟังก์ชัน (Limits &amp; Continuity)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>การมีอยู่ของลิมิต:</strong> <span class="nw"><span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>x</var>→<var>a</var></span></span><var>f</var>(<var>x</var>) = <var>L</var></span> ก็ต่อเมื่อ <strong><span class="nw"><span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>x</var>→<var>a</var><sup>−</sup></span></span><var>f</var>(<var>x</var>) = <span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>x</var>→<var>a</var><sup>+</sup></span></span><var>f</var>(<var>x</var>) = <var>L</var></span></strong> (ลิมิตซ้าย = ลิมิตขวา)</span>
          <span class="eq-line">•&nbsp;<strong>แก้รูปไม่กำหนด <span class="nw"><span class="m-frac compact"><span class="m-num">0</span><span class="m-den">0</span></span></span>:</strong> แยกตัวประกอบตัดพจน์ <span class="nw">(<var>x</var> − <var>a</var>)</span> | คูณด้วยสังยุค (เมื่อติดราก) | จัดรูปเศษส่วนซ้อน</span>
          <span class="eq-line">•&nbsp;ทางลัดเช็กคำตอบรูป <span class="nw"><span class="m-frac compact"><span class="m-num">0</span><span class="m-den">0</span></span></span> (กฎโลปิตาล): <span class="nw"><span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>x</var>→<var>a</var></span></span><span class="m-frac"><span class="m-num"><var>f</var>(<var>x</var>)</span><span class="m-den"><var>g</var>(<var>x</var>)</span></span> = <span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>x</var>→<var>a</var></span></span><span class="m-frac"><span class="m-num"><var>f</var>′(<var>x</var>)</span><span class="m-den"><var>g</var>′(<var>x</var>)</span></span></span> (ดิฟเศษและส่วนแยกกัน)</span>
          <span class="eq-line">•&nbsp;<strong>ความต่อเนื่องที่ <span class="nw"><var>x</var> = <var>a</var></span> (ต้องครบ 3 ข้อ):</strong> (1) หาค่า <span class="nw"><var>f</var>(<var>a</var>)</span> ได้ | (2) หาค่า <span class="nw"><span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>x</var>→<var>a</var></span></span><var>f</var>(<var>x</var>)</span> ได้ | (3) <strong><span class="nw"><span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>x</var>→<var>a</var></span></span><var>f</var>(<var>x</var>) = <var>f</var>(<var>a</var>)</span></strong></span>
          <span class="eq-line">•&nbsp;<strong>ต่อเนื่องบนช่วงปิด <span class="nw">[<var>a</var>, <var>b</var>]</span>:</strong> ต่อเนื่องทุกจุดบน <span class="nw">(<var>a</var>, <var>b</var>)</span>, ลิมิตขวาที่ <var>a</var> เท่ากับ <span class="nw"><var>f</var>(<var>a</var>)</span> และลิมิตซ้ายที่ <var>b</var> เท่ากับ <span class="nw"><var>f</var>(<var>b</var>)</span></span>
        </div>
      </div>

      <!-- Box 2 -->
      <div class="mini-card">
        <h5>2. อนุพันธ์ของฟังก์ชัน (Derivatives) และกฎการหาอนุพันธ์</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;อัตราการเปลี่ยนแปลงเฉลี่ยบน <span class="nw">[<var>x</var>, <var>x</var>+<var>h</var>]</span>: <span class="nw"><span class="m-frac"><span class="m-num"><var>f</var>(<var>x</var>+<var>h</var>) − <var>f</var>(<var>x</var>)</span><span class="m-den"><var>h</var></span></span></span> | นิยามอนุพันธ์: <strong><span class="nw"><var>f</var>′(<var>x</var>) = <span class="m-lim"><span class="m-lim-word">lim</span><span class="m-lim-sub"><var>h</var>→0</span></span><span class="m-frac"><span class="m-num"><var>f</var>(<var>x</var>+<var>h</var>) − <var>f</var>(<var>x</var>)</span><span class="m-den"><var>h</var></span></span></span></strong></span>
          <span class="eq-line">•&nbsp;<strong>เส้นสัมผัสเส้นโค้งที่ <span class="nw">(<var>x</var><sub>0</sub>, <var>y</var><sub>0</sub>)</span>:</strong> ความชัน <strong><span class="nw"><var>m</var> = <var>f</var>′(<var>x</var><sub>0</sub>)</span></strong> | สมการเส้นสัมผัส: <span class="nw"><var>y</var> − <var>y</var><sub>0</sub> = <var>m</var>(<var>x</var> − <var>x</var><sub>0</sub>)</span> | เส้นตั้งฉาก: <span class="nw"><var>m</var><sub>⊥</sub> = −<span class="m-frac compact"><span class="m-num">1</span><span class="m-den"><var>m</var></span></span></span></span>
          <span class="eq-line">•&nbsp;สูตรพื้นฐาน: <span class="nw">(<var>c</var>)′ = 0</span> | <strong><span class="nw">(<var>x</var><sup><var>n</var></sup>)′ = <var>nx</var><sup><var>n</var>−1</sup></span></strong> | <span class="nw">(<var>cf</var> ± <var>g</var>)′ = <var>cf</var>′ ± <var>g</var>′</span></span>
          <span class="eq-line">•&nbsp;<strong>กฎผลคูณ:</strong> <span class="nw">(<var>uv</var>)′ = <var>u</var>′<var>v</var> + <var>uv</var>′</span> | <strong>กฎผลหาร:</strong> <span class="nw">(<span class="m-frac compact"><span class="m-num"><var>u</var></span><span class="m-den"><var>v</var></span></span>)′ = <span class="m-frac"><span class="m-num"><var>u</var>′<var>v</var> − <var>uv</var>′</span><span class="m-den"><var>v</var><sup>2</sup></span></span></span></span>
          <span class="eq-line">•&nbsp;<strong>กฎลูกโซ่ (ฟังก์ชันประกอบ):</strong> <strong><span class="nw"><span class="m-frac"><span class="m-num"><var>dy</var></span><span class="m-den"><var>dx</var></span></span> = <span class="m-frac"><span class="m-num"><var>dy</var></span><span class="m-den"><var>du</var></span></span> · <span class="m-frac"><span class="m-num"><var>du</var></span><span class="m-den"><var>dx</var></span></span></span></strong> หรือ <span class="nw">(<var>f</var>(<var>g</var>(<var>x</var>)))′ = <var>f</var>′(<var>g</var>(<var>x</var>)) · <var>g</var>′(<var>x</var>)</span> | อนุพันธ์อันดับสูง: <span class="nw"><var>f</var>″(<var>x</var>) = <span class="m-frac compact"><span class="m-num"><var>d</var><sup>2</sup><var>y</var></span><span class="m-den"><var>dx</var><sup>2</sup></span></span></span></span>
        </div>
      </div>

      <!-- Box 3 -->
      <div class="mini-card">
        <h5>3. การประยุกต์ของอนุพันธ์ (Applications of Derivatives)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>การเคลื่อนที่แนวตรง:</strong> ตำแหน่ง <span class="nw"><var>s</var>(<var>t</var>)</span> → ความเร็ว <strong><span class="nw"><var>v</var>(<var>t</var>) = <var>s</var>′(<var>t</var>)</span></strong> → ความเร่ง <strong><span class="nw"><var>a</var>(<var>t</var>) = <var>v</var>′(<var>t</var>) = <var>s</var>″(<var>t</var>)</span></strong></span>
          <span class="eq-line">•&nbsp;<strong>ฟังก์ชันเพิ่ม–ลด:</strong> <span class="nw"><var>f</var>′(<var>x</var>) &gt; 0 ⇒</span> ฟังก์ชันเพิ่ม (กราฟขึ้น) | <span class="nw"><var>f</var>′(<var>x</var>) &lt; 0 ⇒</span> ฟังก์ชันลด (กราฟลง)</span>
          <span class="eq-line">•&nbsp;<strong>ค่าวิกฤต (<var>c</var>):</strong> ค่า <var>c</var> ในโดเมนของ <var>f</var> ที่ทำให้ <strong><span class="nw"><var>f</var>′(<var>c</var>) = 0</span></strong> หรือ <span class="nw"><var>f</var>′(<var>c</var>)</span> หาค่าไม่ได้</span>
          <span class="eq-line">•&nbsp;<strong>ทดสอบค่าสุดขีดสัมพัทธ์:</strong></span>
          <span class="eq-line">&nbsp;&nbsp;–&nbsp;<strong>อันดับ 1:</strong> <var>f</var>′ เปลี่ยน <span class="nw">+ → −</span> ⇒ <strong>สูงสุดสัมพัทธ์</strong> | เปลี่ยน <span class="nw">− → +</span> ⇒ <strong>ต่ำสุดสัมพัทธ์</strong></span>
          <span class="eq-line">&nbsp;&nbsp;–&nbsp;<strong>อันดับ 2 (เมื่อ <span class="nw"><var>f</var>′(<var>c</var>) = 0</span>):</strong> <span class="nw"><var>f</var>″(<var>c</var>) &lt; 0 ⇒</span> <strong>สูงสุดสัมพัทธ์</strong> | <span class="nw"><var>f</var>″(<var>c</var>) &gt; 0 ⇒</span> <strong>ต่ำสุดสัมพัทธ์</strong> (<span class="nw"><var>f</var>″(<var>c</var>) = 0</span> สรุปไม่ได้)</span>
          <span class="eq-line">•&nbsp;<strong>ค่าสุดขีดสัมบูรณ์บน <span class="nw">[<var>a</var>, <var>b</var>]</span>:</strong> แทนค่าวิกฤตใน <span class="nw">(<var>a</var>, <var>b</var>)</span> และ <strong>จุดปลาย <span class="nw"><var>a</var>, <var>b</var></span></strong> ลงใน <span class="nw"><var>f</var>(<var>x</var>)</span> แล้วเทียบหาค่ามากสุด–น้อยสุด</span>
        </div>
      </div>

      <!-- Box 4 -->
      <div class="mini-card">
        <h5>4. ปริพันธ์ (Integration) และพื้นที่ปิดล้อมด้วยเส้นโค้ง</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>ปริพันธ์ไม่จำกัดเขต:</strong> <span class="nw"><span class="m-int"><span class="m-int-sym">∫</span></span><var>f</var>(<var>x</var>)&nbsp;<var>dx</var> = <var>F</var>(<var>x</var>) + <var>C</var></span> (เมื่อ <span class="nw"><var>F</var>′(<var>x</var>) = <var>f</var>(<var>x</var>)</span>)</span>
          <span class="eq-line">•&nbsp;สูตรหลัก: <span class="nw"><span class="m-int"><span class="m-int-sym">∫</span></span><var>k</var>&nbsp;<var>dx</var> = <var>kx</var> + <var>C</var></span> | <strong><span class="nw"><span class="m-int"><span class="m-int-sym">∫</span></span><var>x</var><sup><var>n</var></sup>&nbsp;<var>dx</var> = <span class="m-frac"><span class="m-num"><var>x</var><sup><var>n</var>+1</sup></span><span class="m-den"><var>n</var> + 1</span></span> + <var>C</var></span></strong> (<span class="nw"><var>n</var> ≠ −1</span>) | <span class="nw"><span class="m-int"><span class="m-int-sym">∫</span></span>(<var>ax</var>+<var>b</var>)<sup><var>n</var></sup>&nbsp;<var>dx</var> = <span class="m-frac"><span class="m-num">(<var>ax</var>+<var>b</var>)<sup><var>n</var>+1</sup></span><span class="m-den"><var>a</var>(<var>n</var>+1)</span></span> + <var>C</var></span></span>
          <span class="eq-line">•&nbsp;<strong>ปริพันธ์จำกัดเขต (ทฤษฎีบทหลักมูล):</strong> <strong><span class="nw"><span class="m-int"><span class="m-int-sym">∫</span><span class="m-int-lim"><span><var>b</var></span><span><var>a</var></span></span></span><var>f</var>(<var>x</var>)&nbsp;<var>dx</var> = <span class="m-eval">[<var>F</var>(<var>x</var>)]<span class="m-eval-lim"><span><var>b</var></span><span><var>a</var></span></span></span> = <var>F</var>(<var>b</var>) − <var>F</var>(<var>a</var>)</span></strong></span>
          <span class="eq-line">•&nbsp;สมบัติขอบเขต: <span class="nw"><span class="m-int"><span class="m-int-sym">∫</span><span class="m-int-lim"><span><var>a</var></span><span><var>a</var></span></span></span><var>f</var>(<var>x</var>)&nbsp;<var>dx</var> = 0</span> | <span class="nw"><span class="m-int"><span class="m-int-sym">∫</span><span class="m-int-lim"><span><var>a</var></span><span><var>b</var></span></span></span><var>f</var> = −<span class="m-int"><span class="m-int-sym">∫</span><span class="m-int-lim"><span><var>b</var></span><span><var>a</var></span></span></span><var>f</var></span> | <span class="nw"><span class="m-int"><span class="m-int-sym">∫</span><span class="m-int-lim"><span><var>c</var></span><span><var>a</var></span></span></span><var>f</var> + <span class="m-int"><span class="m-int-sym">∫</span><span class="m-int-lim"><span><var>b</var></span><span><var>c</var></span></span></span><var>f</var> = <span class="m-int"><span class="m-int-sym">∫</span><span class="m-int-lim"><span><var>b</var></span><span><var>a</var></span></span></span><var>f</var></span></span>
          <span class="eq-line">•&nbsp;<strong>พื้นที่ปิดล้อมบน <span class="nw">[<var>a</var>, <var>b</var>]</span>:</strong> เหนือแกน <var>X</var> ได้ <span class="nw"><var>A</var> = <span class="m-int"><span class="m-int-sym">∫</span><span class="m-int-lim"><span><var>b</var></span><span><var>a</var></span></span></span><var>f</var>(<var>x</var>)&nbsp;<var>dx</var></span> | ใต้แกน <var>X</var> ได้ <span class="nw"><var>A</var> = −<span class="m-int"><span class="m-int-sym">∫</span><span class="m-int-lim"><span><var>b</var></span><span><var>a</var></span></span></span><var>f</var>(<var>x</var>)&nbsp;<var>dx</var></span> | ระหว่าง 2 เส้นโค้ง: <strong><span class="nw"><var>A</var> = <span class="m-int"><span class="m-int-sym">∫</span><span class="m-int-lim"><span><var>b</var></span><span><var>a</var></span></span></span>[<var>f</var><sub>บน</sub>(<var>x</var>) − <var>f</var><sub>ล่าง</sub>(<var>x</var>)]&nbsp;<var>dx</var></span></strong></span>
        </div>
      </div>
    </div>

    <div class="callout warn">
      <strong>3 จุดหลอกที่ออกสอบบ่อยที่สุดในบทแคลคูลัสเบื้องต้น (สสวท. 2560):</strong>
      <span class="callout-item">•&nbsp;<strong>สับสน “มีลิมิต” กับ “ต่อเนื่อง” และลืมแยกซ้าย–ขวาเมื่อเจอค่าสัมบูรณ์หรือฟังก์ชันขั้นบันได:</strong> เช่น <span class="mono nw">|<var>x</var>−2|/(<var>x</var>−2)</span> ลิมิตซ้ายได้ <span class="mono">−1</span> ลิมิตขวาได้ <span class="mono">+1</span> จึง <strong>ไม่มีลิมิต</strong> ที่ <span class="mono nw"><var>x</var> = 2</span> และหากจุดใดมีรูโหว่ (<span class="mono nw"><var>f</var>(<var>a</var>) ≠ ลิมิต</span>) ถือว่ามีลิมิตแต่ <strong>ไม่ต่อเนื่อง</strong></span>
      <span class="callout-item">•&nbsp;<strong>หาค่าสุดขีดสัมบูรณ์บน <span class="mono nw">[<var>a</var>, <var>b</var>]</span> แต่ลืมตรวจจุดปลายช่วง และคิดว่า <span class="mono nw"><var>f</var>″(<var>c</var>) = 0</span> แปลว่าไม่มีค่าสุดขีด:</strong> ค่าสูงสุด/ต่ำสุดสัมบูรณ์อาจเกิดที่ขอบ <span class="mono nw"><var>x</var> = <var>a</var></span> หรือ <span class="mono nw"><var>x</var> = <var>b</var></span> ได้เสมอ และเมื่อ <span class="mono nw"><var>f</var>″(<var>c</var>) = 0</span> (เช่น <span class="mono nw"><var>f</var>(<var>x</var>) = <var>x</var><sup>4</sup></span> ที่ <span class="mono nw"><var>x</var> = 0</span>) ต้องกลับไปเช็กเครื่องหมาย <span class="mono nw"><var>f</var>′(<var>x</var>)</span> ซ้าย–ขวา ห้ามสรุปว่าไม่มีทันที</span>
      <span class="callout-item">•&nbsp;<strong>อินทิเกรตหาพื้นที่ข้ามจุดตัดแกน <var>X</var> รวดเดียวโดยไม่แยกช่วง (และลืม <span class="mono nw">+ <var>C</var></span> ในปริพันธ์ไม่จำกัดเขต):</strong> ถ้ากราฟมีทั้งส่วนเหนือและใต้แกน <var>X</var> การอินทิเกรตรวดเดียวจะทำให้พื้นที่บวกกับลบ <strong>หักล้างกัน</strong> ต้องแก้ <span class="mono nw"><var>f</var>(<var>x</var>) = 0</span> หาจุดตัดแกนก่อน แล้วแยกช่วงอินทิเกรตใส่ค่าสัมบูรณ์ทุกครั้ง</span>
    </div>
  </section>

  <!-- SECTION 13.2 -->
  <section class="card" id="sec-ch13-table">
    <div class="section-title">
      <div class="section-num">13.2</div>
      <h3>ตารางคู่ตรงข้าม อนุพันธ์–ปริพันธ์ และเกณฑ์เปรียบเทียบการหาค่าสุดขีด</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ฟังก์ชัน / ปริมาณ</th>
            <th>การหาอนุพันธ์ (ดิฟ <span class="nw"><var>d</var>/<var>dx</var></span>)</th>
            <th>การหาปริพันธ์ (อินทิเกรต <span class="nw">∫ … <var>dx</var></span>)</th>
            <th>จุดระวังกันจำสลับ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ค่าคงตัว <var>k</var></strong></td>
            <td class="mono"><span class="nw"><span class="m-frac compact"><span class="m-num"><var>d</var></span><span class="m-den"><var>dx</var></span></span>(<var>k</var>) = 0</span></td>
            <td class="mono"><span class="nw">∫ <var>k</var>&nbsp;<var>dx</var> = <var>kx</var> + <var>C</var></span></td>
            <td>ดิฟค่าคงตัวได้ 0 แต่อินทิเกรตได้ <span class="mono nw"><var>kx</var> + <var>C</var></span></td>
          </tr>
          <tr>
            <td><strong>พจน์กำลัง <span class="mono nw"><var>x</var><sup><var>n</var></sup></span></strong></td>
            <td class="mono"><span class="nw"><var>nx</var><sup><var>n</var>−1</sup></span> (ตบกำลังคูณ, ลบ 1)</td>
            <td class="mono"><span class="nw"><span class="m-frac compact"><span class="m-num"><var>x</var><sup><var>n</var>+1</sup></span><span class="m-den"><var>n</var> + 1</span></span> + <var>C</var></span> (<span class="nw"><var>n</var> ≠ −1</span>)</td>
            <td>ดิฟ = <strong>คูณกำลังเก่า</strong> | อินทิเกรต = <strong>หารกำลังใหม่</strong></td>
          </tr>
          <tr>
            <td><strong>เชิงเส้นยกกำลัง <span class="mono nw">(<var>ax</var>+<var>b</var>)<sup><var>n</var></sup></span></strong></td>
            <td class="mono"><span class="nw"><var>n</var>(<var>ax</var>+<var>b</var>)<sup><var>n</var>−1</sup> · <var>a</var></span></td>
            <td class="mono"><span class="nw"><span class="m-frac compact"><span class="m-num">(<var>ax</var>+<var>b</var>)<sup><var>n</var>+1</sup></span><span class="m-den"><var>a</var>(<var>n</var> + 1)</span></span> + <var>C</var></span></td>
            <td>ดิฟ <strong>คูณ <var>a</var></strong> (กฎลูกโซ่) | อินทิเกรต <strong>หาร <var>a</var></strong> เสมอ</td>
          </tr>
          <tr>
            <td><strong>การเคลื่อนที่แนวตรง</strong></td>
            <td class="mono"><span class="nw"><var>s</var>(<var>t</var>) → <var>v</var>(<var>t</var>) → <var>a</var>(<var>t</var>)</span></td>
            <td class="mono"><span class="nw"><var>a</var>(<var>t</var>) → <var>v</var>(<var>t</var>) → <var>s</var>(<var>t</var>)</span></td>
            <td>ย้อนกลับต้องหา <var>C</var> จากเงื่อนไขเริ่มต้นทุกขั้น</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead>
          <tr>
            <th>วิธีหาค่าสุดขีด</th>
            <th>ขั้นตอนและเงื่อนไขตัดสิน</th>
            <th>ข้อดี / ข้อควรระวัง</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ทดสอบอนุพันธ์อันดับ 1</strong><br><span class="pill blue">ค่าสุดขีดสัมพัทธ์</span></td>
            <td>หาค่าวิกฤต <var>c</var> แล้วเขียนเส้นจำนวนเช็กเครื่องหมาย <span class="mono nw"><var>f</var>′(<var>x</var>)</span> ซ้าย–ขวา (<span class="mono nw">+ → −</span> สูงสุด | <span class="mono nw">− → +</span> ต่ำสุด)</td>
            <td>ใช้ได้ทุกกรณี แม้จุดที่ <span class="mono nw"><var>f</var>′(<var>c</var>)</span> หาค่าไม่ได้ (มุมแหลม) หรือ <span class="mono nw"><var>f</var>″(<var>c</var>) = 0</span></td>
          </tr>
          <tr>
            <td><strong>ทดสอบอนุพันธ์อันดับ 2</strong><br><span class="pill green">ค่าสุดขีดสัมพัทธ์</span></td>
            <td>แก้ <span class="mono nw"><var>f</var>′(<var>c</var>) = 0</span> แล้วแทน <var>c</var> ใน <span class="mono nw"><var>f</var>″(<var>c</var>)</span> (<span class="mono nw"><var>f</var>″ &lt; 0</span> สูงสุด | <span class="mono nw"><var>f</var>″ &gt; 0</span> ต่ำสุด)</td>
            <td>คิดไวมากกับพหุนาม แต่ถ้า <span class="mono nw"><var>f</var>″(<var>c</var>) = 0</span> จะ <strong>สรุปไม่ได้</strong> ต้องย้อนใช้อันดับ 1</td>
          </tr>
          <tr>
            <td><strong>เทียบค่าบนช่วงปิด <span class="mono nw">[<var>a</var>, <var>b</var>]</span></strong><br><span class="pill amber">ค่าสุดขีดสัมบูรณ์</span></td>
            <td>รวบรวมค่าวิกฤตทั้งหมดที่อยู่ใน <span class="mono nw">(<var>a</var>, <var>b</var>)</span> พร้อมจุดปลาย <span class="mono nw"><var>a</var>, <var>b</var></span> แทนลงใน <span class="mono nw"><var>f</var>(<var>x</var>)</span> เทียบค่าจริงโดยตรง</td>
            <td><strong>ห้ามลืมจุดปลาย <span class="mono nw"><var>a</var>, <var>b</var></span></strong> และตัดค่าวิกฤตที่อยู่นอกช่วง <span class="mono nw">[<var>a</var>, <var>b</var>]</span> ทิ้งก่อนเสมอ</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 13.3 -->
  <section class="card" id="sec-ch13-cases">
    <div class="section-title">
      <div class="section-num">13.3</div>
      <h3>แผนภาพเทคนิคทำโจทย์ 4 กรณีออกสอบบ่อย</h3>
    </div>
    <p>รวมภาพกราฟแยกลิมิตกับความต่อเนื่อง ความหมายเรขาคณิตของอนุพันธ์พร้อมเส้นจำนวนเครื่องหมาย วงจรการเคลื่อนที่แนวตรง และพื้นที่ปิดล้อมด้วยเส้นโค้ง</p>

    <div class="decomp-grid">
      <!-- Case 1: Limits vs Continuity (3 visual cases) -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">เทคนิคที่ 1</span> แยกกราฟลิมิตกับความต่อเนื่องที่ <span class="nw"><var>x</var> = <var>a</var></span> (3 รูปแบบหลัก)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพเปรียบเทียบกราฟไม่มีลิมิต มีลิมิตแต่ไม่ต่อเนื่อง และต่อเนื่องสมบูรณ์">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Panel 1: No Limit (Jump) -->
              <rect x="14" y="14" width="98" height="162" rx="7" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
              <text x="63" y="29" text-anchor="middle" font-size="9" font-weight="700" fill="#991b1b">1) ไม่มีลิมิต</text>
              <line x1="22" y1="122" x2="104" y2="122" stroke="#64748b" stroke-width="1.1"/>
              <line x1="63" y1="42" x2="63" y2="126" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
              <text x="63" y="135" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">a</text>
              <!-- Left branch to open dot (63, 98), right branch from solid dot (63, 62) -->
              <path d="M 24 108 Q 44 102 60 98" fill="none" stroke="#dc2626" stroke-width="2"/>
              <circle cx="63" cy="98" r="3.4" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
              <path d="M 66 62 Q 84 58 102 48" fill="none" stroke="#dc2626" stroke-width="2"/>
              <circle cx="63" cy="62" r="3.4" fill="#dc2626"/>
              <text x="63" y="153" text-anchor="middle" font-size="8.2" font-weight="700" fill="#dc2626">ลิมิตซ้าย ≠ ขวา</text>
              <text x="63" y="166" text-anchor="middle" font-size="8" font-weight="600" fill="#475569">(กราฟขาดกระโดด)</text>

              <!-- Panel 2: Limit exists, Discontinuous (Hole) -->
              <rect x="121" y="14" width="98" height="162" rx="7" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.2"/>
              <text x="170" y="29" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">2) มีลิมิต ไม่ต่อเนื่อง</text>
              <line x1="129" y1="122" x2="211" y2="122" stroke="#64748b" stroke-width="1.1"/>
              <line x1="170" y1="42" x2="170" y2="126" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
              <text x="170" y="135" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">a</text>
              <!-- Smooth curve with hole at (170, 82) and displaced point at (170, 52) -->
              <path d="M 131 102 Q 150 92 167 83" fill="none" stroke="#d97706" stroke-width="2"/>
              <path d="M 173 80 Q 190 71 209 64" fill="none" stroke="#d97706" stroke-width="2"/>
              <circle cx="170" cy="82" r="3.5" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
              <circle cx="170" cy="52" r="3.4" fill="#1d4ed8"/>
              <text x="177" y="55" font-size="7.8" font-weight="700" fill="#1d4ed8">f(a)</text>
              <text x="170" y="153" text-anchor="middle" font-size="8.2" font-weight="700" fill="#b45309">lim = L แต่ ≠ f(a)</text>
              <text x="170" y="166" text-anchor="middle" font-size="8" font-weight="600" fill="#475569">(มีรูโหว่ / จุดหลุด)</text>

              <!-- Panel 3: Continuous -->
              <rect x="228" y="14" width="98" height="162" rx="7" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2"/>
              <text x="277" y="29" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">3) ต่อเนื่องสมบูรณ์</text>
              <line x1="236" y1="122" x2="318" y2="122" stroke="#64748b" stroke-width="1.1"/>
              <line x1="277" y1="42" x2="277" y2="126" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
              <text x="277" y="135" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">a</text>
              <!-- Smooth unbroken curve with solid dot at (277, 82) -->
              <path d="M 238 102 Q 257 92 277 82 Q 297 72 316 64" fill="none" stroke="#16a34a" stroke-width="2.1"/>
              <circle cx="277" cy="82" r="3.6" fill="#16a34a"/>
              <text x="284" y="92" font-size="7.8" font-weight="700" fill="#166534">f(a)=L</text>
              <text x="277" y="153" text-anchor="middle" font-size="8.2" font-weight="700" fill="#166534">lim f(x) = f(a)</text>
              <text x="277" y="166" text-anchor="middle" font-size="8" font-weight="600" fill="#475569">(เชื่อมทึบครบ 3 ข้อ)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">จำง่ายๆ: <strong>ลิมิต</strong> ดูเฉพาะ “ใกล้ๆ จุด <var>a</var>” ไม่สนว่าจุด <var>a</var> โหว่หรือไม่ แต่ <strong>ความต่อเนื่อง</strong> ต้องปิดรูโหว่ให้สนิทด้วย</span>
          <span class="eq-line">ความสัมพันธ์สำคัญ: ถ้าฟังก์ชัน <strong>หาอนุพันธ์ได้ที่ <var>a</var></strong> ⇒ จะ <strong>ต่อเนื่องที่ <var>a</var> เสมอ</strong> (แต่บทกลับไม่จำเป็นต้องจริง เช่น <span class="nw">|<var>x</var>|</span>)</span>
        </div>
      </div>

      <!-- Case 2: Tangent Slopes & Sign Chart of f'(x) -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill green">เทคนิคที่ 2</span> ความชันเส้นสัมผัส &amp; เส้นจำนวนเครื่องหมาย <span class="nw"><var>f</var>′(<var>x</var>)</span></h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพความชันเส้นสัมผัสเส้นโค้งคู่กับเส้นจำนวนเครื่องหมายของอนุพันธ์อันดับหนึ่ง">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Curve Panel -->
              <rect x="14" y="14" width="312" height="106" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
              <!-- Cubic-like curve: max at (114, 44), min at (226, 94) -->
              <path d="M 30 108 C 58 68, 86 44, 114 44 C 148 44, 192 94, 226 94 C 254 94, 282 70, 308 32" fill="none" stroke="#1e293b" stroke-width="2.2"/>

              <!-- Vertical projection lines to sign chart -->
              <line x1="114" y1="44" x2="114" y2="154" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2.5"/>
              <line x1="226" y1="94" x2="226" y2="154" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2.5"/>

              <!-- Horizontal tangent at local max (114, 44) -->
              <line x1="82" y1="44" x2="146" y2="44" stroke="#dc2626" stroke-width="1.8"/>
              <circle cx="114" cy="44" r="3.6" fill="#dc2626"/>
              <text x="114" y="34" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">f′(c₁) = 0 (สูงสุดสัมพัทธ์)</text>

              <!-- Horizontal tangent at local min (226, 94) -->
              <line x1="194" y1="94" x2="258" y2="94" stroke="#16a34a" stroke-width="1.8"/>
              <circle cx="226" cy="94" r="3.6" fill="#16a34a"/>
              <text x="226" y="110" text-anchor="middle" font-size="8.6" font-weight="700" fill="#16a34a">f′(c₂) = 0 (ต่ำสุดสัมพัทธ์)</text>

              <!-- Positive slope tangent on left -->
              <line x1="40" y1="96" x2="72" y2="56" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,2"/>
              <text x="58" y="54" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1d4ed8">m &gt; 0</text>

              <!-- Negative slope tangent in middle -->
              <line x1="150" y1="53" x2="190" y2="85" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4,2"/>
              <text x="188" y="61" text-anchor="middle" font-size="8.2" font-weight="700" fill="#b45309">m &lt; 0</text>

              <!-- Bottom Panel: Sign Chart of f'(x) -->
              <rect x="14" y="126" width="312" height="50" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
              <text x="24" y="140" font-size="8.8" font-weight="700" fill="#1e3a8a">เส้นจำนวน f′(x):</text>

              <!-- Number line -->
              <line x1="34" y1="154" x2="310" y2="154" stroke="#334155" stroke-width="1.5"/>
              <circle cx="114" cy="154" r="3.5" fill="#dc2626"/>
              <circle cx="226" cy="154" r="3.5" fill="#16a34a"/>
              <text x="114" y="169" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">c₁</text>
              <text x="226" y="169" text-anchor="middle" font-size="9" font-weight="700" fill="#16a34a">c₂</text>

              <!-- Signs and direction -->
              <text x="72" y="149" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">+  (↗ เพิ่ม)</text>
              <text x="170" y="149" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706">−  (↘ ลด)</text>
              <text x="270" y="149" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">+  (↗ เพิ่ม)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">จุดยอดและจุดก้นบึ้งของกราฟพหุนามจะมี <strong>เส้นสัมผัสขนานแกน <var>X</var></strong> เสมอ (ความชัน <span class="nw"><var>f</var>′(<var>c</var>) = 0</span>)</span>
          <span class="eq-line">ดูลูกศรบนเส้นจำนวนช่วยกันหลง: <span class="nw">↗</span> ชน <span class="nw">↘</span> เป็นยอดเขา (สูงสุด) | <span class="nw">↘</span> ชน <span class="nw">↗</span> เป็นก้นบึ้ง (ต่ำสุด)</span>
        </div>
      </div>

      <!-- Case 3: Rectilinear Motion Cycle -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill red">เทคนิคที่ 3</span> วงจรการเคลื่อนที่แนวตรง (<span class="nw"><var>s</var>(<var>t</var>) ⇄ <var>v</var>(<var>t</var>) ⇄ <var>a</var>(<var>t</var>)</span>)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนผังวงจรความสัมพันธ์ระหว่างตำแหน่ง ความเร็ว และความเร่งด้วยการหาอนุพันธ์และปริพันธ์">
              <defs>
                <marker id="ch13-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
                </marker>
                <marker id="ch13-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
                </marker>
              </defs>
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Top Cycle Panel -->
              <rect x="14" y="14" width="312" height="96" rx="7" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>

              <!-- Boxes: s(t), v(t), a(t) -->
              <rect x="24" y="44" width="76" height="38" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
              <text x="62" y="60" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e3a8a">s(t)</text>
              <text x="62" y="74" text-anchor="middle" font-size="8.2" font-weight="600" fill="#475569">ตำแหน่ง / ระยะ</text>

              <rect x="132" y="44" width="76" height="38" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
              <text x="170" y="60" text-anchor="middle" font-size="10.2" font-weight="700" fill="#166534">v(t)</text>
              <text x="170" y="74" text-anchor="middle" font-size="8.2" font-weight="600" fill="#475569">ความเร็ว = s′(t)</text>

              <rect x="240" y="44" width="76" height="38" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
              <text x="278" y="60" text-anchor="middle" font-size="10.2" font-weight="700" fill="#92400e">a(t)</text>
              <text x="278" y="74" text-anchor="middle" font-size="8.2" font-weight="600" fill="#475569">ความเร่ง = v′(t)</text>

              <!-- Forward arrows (Differentiate) -->
              <path d="M 78 41 Q 116 22 152 41" fill="none" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#ch13-arr-b)"/>
              <text x="116" y="27" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">ดิฟ (d/dt)</text>

              <path d="M 186 41 Q 224 22 260 41" fill="none" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#ch13-arr-b)"/>
              <text x="224" y="27" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">ดิฟ (d/dt)</text>

              <!-- Backward arrows (Integrate) -->
              <path d="M 260 85 Q 224 104 186 85" fill="none" stroke="#dc2626" stroke-width="1.6" marker-end="url(#ch13-arr-r)"/>
              <text x="224" y="104" text-anchor="middle" font-size="8.4" font-weight="700" fill="#dc2626">อินทิเกรต (+C₁)</text>

              <path d="M 152 85 Q 116 104 78 85" fill="none" stroke="#dc2626" stroke-width="1.6" marker-end="url(#ch13-arr-r)"/>
              <text x="116" y="104" text-anchor="middle" font-size="8.4" font-weight="700" fill="#dc2626">อินทิเกรต (+C₂)</text>

              <!-- Bottom Translation Box -->
              <rect x="14" y="116" width="312" height="60" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="24" y="131" font-size="8.8" font-weight="700" fill="#0f766e">พจนานุกรมแปลคำโจทย์ฟิสิกส์–แคลคูลัสที่ออกบ่อย:</text>
              <text x="24" y="148" font-size="8.4" font-weight="700" fill="#1e293b">• หยุดนิ่งชั่วขณะ / จุดสูงสุด  ⇔  v(t) = 0</text>
              <text x="24" y="165" font-size="8.4" font-weight="700" fill="#1e293b">• ความเร็วคงตัว / ความเร็วสูงสุด  ⇔  a(t) = 0</text>
              <text x="212" y="148" font-size="8.4" font-weight="700" fill="#1d4ed8">• จุดเริ่มต้น  ⇔  t = 0</text>
              <text x="212" y="165" font-size="8.4" font-weight="700" fill="#dc2626">• กลับทิศ  ⇔  v เปลี่ยนเครื่องหมาย</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ถ้าโจทย์ถาม <strong>ระยะทางทั้งหมด</strong> ในช่วง <span class="nw">[<var>t</var><sub>1</sub>, <var>t</var><sub>2</sub>]</span> ต้องเช็กก่อนว่าวัตถุ <strong>กลับทิศ (<span class="nw"><var>v</var>(<var>t</var>) = 0</span>)</strong> ในช่วงนั้นหรือไม่</span>
          <span class="eq-line">การกระจัด = <span class="nw"><var>s</var>(<var>t</var><sub>2</sub>) − <var>s</var>(<var>t</var><sub>1</sub>)</span> แต่ระยะทางจริงต้องแยกช่วงเดินหน้า–ถอยหลังแล้วบวกค่าสัมบูรณ์</span>
        </div>
      </div>

      <!-- Case 4: Area Under and Between Curves -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill amber">เทคนิคที่ 4</span> พื้นที่ปิดล้อมด้วยเส้นโค้ง: ตัดแกน <var>X</var> vs ระหว่าง 2 เส้นโค้ง</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพเปรียบเทียบการหาพื้นที่ปิดล้อมเมื่อกราฟตัดแกน X และพื้นที่ระหว่างสองเส้นโค้ง">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Panel: Crossing X-axis -->
              <rect x="14" y="14" width="152" height="162" rx="7" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.2"/>
              <text x="90" y="29" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">1) ตัดแกน X (แยกช่วงเสมอ)</text>

              <!-- Shaded A1 (above axis, x=34..90) -->
              <path d="M 34 86 Q 62 36 90 86 Z" fill="#86efac" fill-opacity="0.65"/>
              <!-- Shaded A2 (below axis, x=90..146) -->
              <path d="M 90 86 Q 118 134 146 86 Z" fill="#fca5a5" fill-opacity="0.65"/>

              <!-- X-axis -->
              <line x1="22" y1="86" x2="158" y2="86" stroke="#334155" stroke-width="1.3"/>
              <text x="157" y="82" text-anchor="end" font-size="8.2" font-weight="700" fill="#475569">X</text>

              <!-- Curve -->
              <path d="M 34 86 Q 62 36 90 86 Q 118 134 146 86" fill="none" stroke="#1e293b" stroke-width="1.9"/>
              <circle cx="34" cy="86" r="2.6" fill="#334155"/>
              <circle cx="90" cy="86" r="3" fill="#dc2626"/>
              <circle cx="146" cy="86" r="2.6" fill="#334155"/>

              <text x="34" y="99" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">a</text>
              <text x="90" y="99" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">c</text>
              <text x="146" y="99" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">b</text>

              <text x="62" y="74" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">A₁ (+)</text>
              <text x="118" y="106" text-anchor="middle" font-size="9.2" font-weight="700" fill="#991b1b">A₂ (−)</text>

              <text x="90" y="152" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1e293b">Aรวม = ∫ₐᶜ f(x)dx − ∫ᶜᵇ f(x)dx</text>
              <text x="90" y="166" text-anchor="middle" font-size="8" font-weight="600" fill="#b45309">(แก้ f(x)=0 หาจุดตัด c ก่อน)</text>

              <!-- Right Panel: Between 2 Curves -->
              <rect x="174" y="14" width="152" height="162" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
              <text x="250" y="29" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e3a8a">2) ระหว่าง 2 เส้นโค้ง</text>

              <!-- Shaded area between f(x) (top) and g(x) (bottom) from x=198 to x=302 -->
              <path d="M 198 84 Q 250 38 302 84 Q 250 124 198 84 Z" fill="#93c5fd" fill-opacity="0.55"/>

              <!-- Upper curve f(x) -->
              <path d="M 186 98 Q 250 32 314 98" fill="none" stroke="#1d4ed8" stroke-width="1.9"/>
              <text x="250" y="54" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1d4ed8">บน: f(x)</text>

              <!-- Lower curve g(x) -->
              <path d="M 186 72 Q 250 130 314 72" fill="none" stroke="#dc2626" stroke-width="1.9"/>
              <text x="250" y="118" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">ล่าง: g(x)</text>

              <!-- Intersection markers -->
              <line x1="198" y1="84" x2="198" y2="132" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
              <line x1="302" y1="84" x2="302" y2="132" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
              <circle cx="198" cy="84" r="3" fill="#0f766e"/>
              <circle cx="302" cy="84" r="3" fill="#0f766e"/>
              <text x="198" y="142" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0f766e">a</text>
              <text x="302" y="142" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0f766e">b</text>
              <text x="250" y="87" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">A</text>

              <text x="250" y="156" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e293b">A = ∫ₐᵇ [f(x) − g(x)] dx</text>
              <text x="250" y="168" text-anchor="middle" font-size="8" font-weight="600" fill="#1d4ed8">(แก้ f(x)=g(x) หาขอบเขต a, b)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line"><strong>พื้นที่เป็นค่าบวกเสมอ:</strong> สำหรับ 2 เส้นโค้ง ใช้ <span class="nw">บน − ล่าง</span> ได้เลยแม้กราฟทั้งคู่จะอยู่ใต้แกน <var>X</var> ก็ตาม</span>
          <span class="eq-line">สูตรลัดพาราโบลากับเส้นตรง (หรือพาราโบลา 2 รูปตัดกันที่ <span class="nw"><var>x</var> = <var>a</var>, <var>b</var></span>): พื้นที่ <span class="nw"><var>A</var> = <span class="m-frac compact"><span class="m-num">|<var>A</var><sub>สัมประสิทธิ์ x²</sub>|</span><span class="m-den">6</span></span>(<var>b</var> − <var>a</var>)<sup>3</sup></span></span>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;
