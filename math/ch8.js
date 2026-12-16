window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch8 = `
<style>
  /* สไตล์เฉพาะสำหรับบทที่ 8: เศษส่วนแนวตั้ง สัญลักษณ์เมทริกซ์ และจัดตัดคำภาษาไทย */
  #ch8-view {
    word-break: normal;
    overflow-wrap: break-word;
    line-break: strict;
  }
  #ch8-view .nw {
    white-space: nowrap;
  }
  #ch8-view .formula-box .eq-line {
    display: block;
    line-height: 2.25;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-bottom: 6px;
  }
  #ch8-view .formula-box .eq-line:last-child {
    margin-bottom: 0;
  }
  #ch8-view .decomp-eq .eq-line {
    line-height: 2.05;
  }
  #ch8-view td,
  #ch8-view th {
    line-height: 1.9;
    vertical-align: middle;
  }
  #ch8-view .callout {
    line-height: 2.05;
  }
  #ch8-view .callout .callout-item {
    display: block;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-top: 6px;
  }

  /* เศษส่วนแนวตั้ง */
  #ch8-view .m-frac {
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
  #ch8-view .m-frac > .m-num {
    display: block;
    padding: 0 0.28em 0.14em;
    border-bottom: 1.35px solid currentColor;
    text-align: center;
    text-indent: 0;
  }
  #ch8-view .m-frac > .m-den {
    display: block;
    padding: 0.14em 0.28em 0;
    text-align: center;
    text-indent: 0;
  }

  /* สัญลักษณ์เมทริกซ์แบบวงเล็บเหลี่ยม */
  #ch8-view .m-mat {
    display: inline-grid;
    align-items: center;
    justify-items: center;
    vertical-align: middle;
    position: relative;
    padding: 0.16em 0.44em;
    margin: 0.14em 0.16em;
    gap: 0.1em 0.56em;
    line-height: 1.25;
    font-size: 0.88em;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch8-view .m-mat > span {
    text-indent: 0;
    display: block;
    text-align: center;
  }
  #ch8-view .m-mat.cols-2 {
    grid-template-columns: repeat(2, auto);
  }
  #ch8-view .m-mat.cols-3 {
    grid-template-columns: repeat(3, auto);
  }
  #ch8-view .m-mat::before,
  #ch8-view .m-mat::after {
    content: "";
    position: absolute;
    top: 0.04em;
    bottom: 0.04em;
    width: 0.28em;
    border-top: 1.45px solid currentColor;
    border-bottom: 1.45px solid currentColor;
    pointer-events: none;
  }
  #ch8-view .m-mat::before {
    left: 0;
    border-left: 1.45px solid currentColor;
  }
  #ch8-view .m-mat::after {
    right: 0;
    border-right: 1.45px solid currentColor;
  }
</style>

<div class="chapter-view active" id="ch8-view">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.5 เพิ่มเติม สสวท. (หลักสูตร 2560) • บทที่ 8</span>
    <h2>เมทริกซ์ — สรุปทบทวนสอบ</h2>
    <p>ตรงตามกรอบเนื้อหาหลักสูตร สสวท. ปรับปรุง 2560: การดำเนินการและเมทริกซ์เอกลักษณ์ ทรานสโพส ดีเทอร์มิแนนต์ เมทริกซ์เอกฐาน เมทริกซ์ผกผัน การดำเนินการตามแถวขั้นมูลฐาน และระบบสมการเชิงเส้น</p>
  </section>

  <!-- SECTION 8.1 -->
  <section class="card" id="sec-ch8-formulas">
    <div class="section-title">
      <div class="section-num">8.1</div>
      <h3>รวมสูตร การดำเนินการ เอกลักษณ์ ทรานสโพส ดีเทอร์มิแนนต์ เอกฐาน อินเวอร์ส และระบบสมการ</h3>
    </div>

    <div class="grid-2">
      <!-- Box 1 -->
      <div class="mini-card">
        <h5>1. การดำเนินการ เมทริกซ์เอกลักษณ์ และเมทริกซ์สลับเปลี่ยน</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;มิติและการเท่ากัน: <span class="nw"><var>A</var> = [<var>a</var><sub><var>ij</var></sub>]<sub><var>m</var>×<var>n</var></sub></span> (<var>m</var> แถว, <var>n</var> หลัก) | <span class="nw"><var>A</var> = <var>B</var></span> เมื่อมิติเท่ากันและ <span class="nw"><var>a</var><sub><var>ij</var></sub> = <var>b</var><sub><var>ij</var></sub></span> ทุกตำแหน่ง</span>
          <span class="eq-line">•&nbsp;การบวก–ลบและคูณค่าคงตัว: ทำได้เมื่อมิติเท่ากัน โดยบวก/ลบสมาชิกตำแหน่งเดียวกัน และคูณ <var>c</var> กระจายทุกตัวในเมทริกซ์</span>
          <span class="eq-line">•&nbsp;การคูณเมทริกซ์: <span class="nw"><var>A</var><sub><var>m</var>×<var>p</var></sub> · <var>B</var><sub><var>p</var>×<var>n</var></sub> = <var>C</var><sub><var>m</var>×<var>n</var></sub></span> (หลักตัวหน้า <span class="nw">=</span> แถวตัวหลัง) โดย <var>c</var><sub><var>ij</var></sub> เกิดจากแถว <var>i</var> ของ <var>A</var> คูณหลัก <var>j</var> ของ <var>B</var> แล้วบวกกัน</span>
          <span class="eq-line">•&nbsp;<strong>เมทริกซ์เอกลักษณ์ (<var>I</var><sub><var>n</var></sub>):</strong> เมทริกซ์จัตุรัสที่แนวทแยงมุมหลักเป็น 1 และตำแหน่งอื่นเป็น 0 ทั้งหมด เช่น <span class="nw"><var>I</var><sub>2</sub> = <span class="m-mat cols-2"><span>1</span><span>0</span><span>0</span><span>1</span></span></span> มีสมบัติ <span class="nw"><var>AI</var> = <var>IA</var> = <var>A</var></span> และ <span class="nw"><var>I</var><sup><var>k</var></sup> = <var>I</var></span></span>
          <span class="eq-line">•&nbsp;สมบัติการคูณ: เปลี่ยนหมู่ได้ <span class="nw">(<var>AB</var>)<var>C</var> = <var>A</var>(<var>BC</var>)</span>, แจกแจงได้ <span class="nw"><var>A</var>(<var>B</var>+<var>C</var>) = <var>AB</var> + <var>AC</var></span> แต่ <strong>ไม่มีสมบัติสลับที่</strong> (<span class="nw"><var>AB</var> ≠ <var>BA</var></span> โดยทั่วไป)</span>
          <span class="eq-line">•&nbsp;เมทริกซ์สลับเปลี่ยน (<span class="nw"><var>A</var><sup><var>t</var></sup></span>): สลับแถวเป็นหลัก | <span class="nw">(<var>A</var><sup><var>t</var></sup>)<sup><var>t</var></sup> = <var>A</var></span>, <span class="nw">(<var>A</var> ± <var>B</var>)<sup><var>t</var></sup> = <var>A</var><sup><var>t</var></sup> ± <var>B</var><sup><var>t</var></sup></span>, <span class="nw">(<var>cA</var>)<sup><var>t</var></sup> = <var>cA</var><sup><var>t</var></sup></span>, และ <strong><span class="nw">(<var>AB</var>)<sup><var>t</var></sup> = <var>B</var><sup><var>t</var></sup><var>A</var><sup><var>t</var></sup></span></strong></span>
        </div>
      </div>

      <!-- Box 2 -->
      <div class="mini-card">
        <h5>2. ดีเทอร์มิแนนต์ (Determinant) โคแฟกเตอร์ และสมบัติสำคัญ</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;ขนาด <span class="nw">1×1</span> และ <span class="nw">2×2</span>: <span class="nw">det([<var>a</var>]) = <var>a</var></span> และ <span class="nw">det<span class="m-mat cols-2"><span><var>a</var></span><span><var>b</var></span><span><var>c</var></span><span><var>d</var></span></span> = <var>ad</var> − <var>bc</var></span></span>
          <span class="eq-line">•&nbsp;ขนาด <span class="nw">3×3</span> (ไมเนอร์–โคแฟกเตอร์): <var>M</var><sub><var>ij</var></sub> คือ det เมื่อตัดแถว <var>i</var> หลัก <var>j</var> และ <span class="nw"><var>C</var><sub><var>ij</var></sub> = (−1)<sup><var>i</var>+<var>j</var></sup><var>M</var><sub><var>ij</var></sub></span> กระจายตามแถว <var>i</var> ใดๆ ได้ <span class="nw">det(<var>A</var>) = <var>a</var><sub><var>i</var>1</sub><var>C</var><sub><var>i</var>1</sub> + <var>a</var><sub><var>i</var>2</sub><var>C</var><sub><var>i</var>2</sub> + <var>a</var><sub><var>i</var>3</sub><var>C</var><sub><var>i</var>3</sub></span></span>
          <span class="eq-line">•&nbsp;สมบัติสำคัญ (เมทริกซ์จัตุรัส <span class="nw"><var>n</var>×<var>n</var></span>): <span class="nw">det(<var>AB</var>) = det(<var>A</var>)det(<var>B</var>)</span> | <span class="nw">det(<var>A</var><sup><var>k</var></sup>) = (det <var>A</var>)<sup><var>k</var></sup></span> | <span class="nw">det(<var>A</var><sup><var>t</var></sup>) = det(<var>A</var>)</span> | <span class="nw">det(<var>I</var><sub><var>n</var></sub>) = 1</span></span>
          <span class="eq-line">•&nbsp;ค่าคงตัวและอินเวอร์ส: <strong><span class="nw">det(<var>cA</var>) = <var>c</var><sup><var>n</var></sup> det(<var>A</var>)</span></strong> และ <span class="nw">det(<var>A</var><sup>−1</sup>) = <span class="m-frac"><span class="m-num">1</span><span class="m-den">det(<var>A</var>)</span></span></span> (เมื่อ <span class="nw">det(<var>A</var>) ≠ 0</span>)</span>
          <span class="eq-line">•&nbsp;สังเกตเร็ว: แถว/หลักใดเป็น 0 ล้วน หรือมี 2 แถว/หลักซ้ำกัน (เป็นพหุคูณกัน) ⇒ <span class="nw">det(<var>A</var>) = 0</span> | เมทริกซ์สามเหลี่ยมบน/ล่าง ⇒ <span class="nw">det(<var>A</var>) =</span> ผลคูณแนวทแยงหลัก</span>
        </div>
      </div>

      <!-- Box 3 -->
      <div class="mini-card">
        <h5>3. เมทริกซ์เอกฐาน เมทริกซ์ผกผัน (Inverse) และสมบัติ</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<strong>เมทริกซ์เอกฐาน (Singular Matrix):</strong> เมทริกซ์จัตุรัสที่มี <strong><span class="nw">det(<var>A</var>) = 0</span></strong> ⇒ <strong>ไม่มีเมทริกซ์ผกผัน</strong> (<var>A</var><sup>−1</sup> หาค่าไม่ได้)</span>
          <span class="eq-line">•&nbsp;<strong>เมทริกซ์ไม่เอกฐาน (Non-singular Matrix):</strong> เมทริกซ์จัตุรัสที่มี <strong><span class="nw">det(<var>A</var>) ≠ 0</span></strong> ⇒ <strong>มีเมทริกซ์ผกผัน <var>A</var><sup>−1</sup></strong> ที่ทำให้ <span class="nw"><var>AA</var><sup>−1</sup> = <var>A</var><sup>−1</sup><var>A</var> = <var>I</var><sub><var>n</var></sub></span></span>
          <span class="eq-line">•&nbsp;สูตรอินเวอร์ส <span class="nw">2×2</span>: เมื่อ <span class="nw"><var>A</var> = <span class="m-mat cols-2"><span><var>a</var></span><span><var>b</var></span><span><var>c</var></span><span><var>d</var></span></span></span> และ <span class="nw"><var>ad</var> − <var>bc</var> ≠ 0</span> จะได้ <span class="nw"><var>A</var><sup>−1</sup> = <span class="m-frac"><span class="m-num">1</span><span class="m-den"><var>ad</var> − <var>bc</var></span></span><span class="m-mat cols-2"><span><var>d</var></span><span>−<var>b</var></span><span>−<var>c</var></span><span><var>a</var></span></span></span></span>
          <span class="eq-line">•&nbsp;การหาอินเวอร์ส <span class="nw">3×3</span> (ตาม สสวท. 2560): ใช้การดำเนินการตามแถวขั้นมูลฐานแปลง <span class="nw">[<var>A</var> | <var>I</var>] ~ [<var>I</var> | <var>A</var><sup>−1</sup>]</span></span>
          <span class="eq-line">•&nbsp;สมบัติอินเวอร์ส: <span class="nw">(<var>A</var><sup>−1</sup>)<sup>−1</sup> = <var>A</var></span>, <strong><span class="nw">(<var>AB</var>)<sup>−1</sup> = <var>B</var><sup>−1</sup><var>A</var><sup>−1</sup></span></strong>, <span class="nw">(<var>A</var><sup><var>t</var></sup>)<sup>−1</sup> = (<var>A</var><sup>−1</sup>)<sup><var>t</var></sup></span>, <span class="nw">(<var>cA</var>)<sup>−1</sup> = <span class="m-frac"><span class="m-num">1</span><span class="m-den"><var>c</var></span></span><var>A</var><sup>−1</sup></span> (<span class="nw"><var>c</var> ≠ 0</span>), <span class="nw">(<var>A</var><sup><var>k</var></sup>)<sup>−1</sup> = (<var>A</var><sup>−1</sup>)<sup><var>k</var></sup></span></span>
        </div>
      </div>

      <!-- Box 4 -->
      <div class="mini-card">
        <h5>4. การแก้ระบบสมการเชิงเส้น <var>AX</var> = <var>B</var> (3 วิธีตามหลักสูตร)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;รูปเมทริกซ์ของระบบสมการ: <span class="nw"><var>AX</var> = <var>B</var></span> โดย <var>A</var> คือเมทริกซ์สัมประสิทธิ์, <var>X</var> คือเมทริกซ์ตัวแปร, <var>B</var> คือเมทริกซ์ค่าคงตัว</span>
          <span class="eq-line">•&nbsp;<strong>วิธีที่ 1 เมทริกซ์ผกผัน:</strong> เมื่อ <var>A</var> ไม่เอกฐาน (<span class="nw">det(<var>A</var>) ≠ 0</span>) คูณ <var>A</var><sup>−1</sup> ทางซ้ายทั้งสองข้างได้ <strong><span class="nw"><var>X</var> = <var>A</var><sup>−1</sup><var>B</var></span></strong></span>
          <span class="eq-line">•&nbsp;<strong>วิธีที่ 2 กฎของคราเมอร์ (Cramer's Rule):</strong> เมื่อ <span class="nw">det(<var>A</var>) ≠ 0</span> จะได้ <span class="nw"><var>x</var><sub><var>i</var></sub> = <span class="m-frac"><span class="m-num">det(<var>A</var><sub><var>i</var></sub>)</span><span class="m-den">det(<var>A</var>)</span></span></span> โดย <var>A</var><sub><var>i</var></sub> เกิดจากแทนหลักที่ <var>i</var> ของ <var>A</var> ด้วย <var>B</var></span>
          <span class="eq-line">•&nbsp;<strong>วิธีที่ 3 การดำเนินการตามแถวขั้นมูลฐาน:</strong> ตั้งเมทริกซ์แต่งเติม <span class="nw">[<var>A</var> | <var>B</var>]</span> แล้วลดรูปเป็นขั้นบันไดแบบแถว (Row Echelon Form) ใช้ได้ครบทั้งกรณีมีคำตอบเดียว คำตอบอนันต์ และไม่มีคำตอบ</span>
        </div>
      </div>
    </div>

    <div class="callout warn">
      <strong>3 จุดหลอกที่ออกสอบบ่อยที่สุดในบทเมทริกซ์ (สสวท. 2560):</strong>
      <span class="callout-item">•&nbsp;<strong>ดึงค่าคงตัวออกจาก <span class="mono">det</span> ลืมยกกำลังมิติ <var>n</var>:</strong> <span class="mono nw">det(2<var>A</var>) ≠ 2 det(<var>A</var>)</span> แต่ต้องเป็น <span class="mono nw">det(2<var>A</var>) = 2<sup><var>n</var></sup> det(<var>A</var>)</span> (เช่น <span class="nw">3×3</span> ได้ <span class="mono nw">8 det(<var>A</var>)</span> และ <span class="mono nw">det(−<var>A</var>) = (−1)<sup><var>n</var></sup> det(<var>A</var>)</span>)</span>
      <span class="callout-item">•&nbsp;<strong>กระจายกำลังสองหรือตัดตัวร่วมแบบจำนวนจริง:</strong> <span class="mono nw">(<var>A</var> + <var>B</var>)<sup>2</sup> = <var>A</var><sup>2</sup> + <var>AB</var> + <var>BA</var> + <var>B</var><sup>2</sup></span> (ห้ามยุบเป็น <span class="mono nw">2<var>AB</var></span> เพราะ <span class="mono nw"><var>AB</var> ≠ <var>BA</var></span>) และ <span class="mono nw"><var>AB</var> = 0</span> ไม่ได้แปลว่า <span class="mono nw"><var>A</var> = 0</span> หรือ <span class="mono nw"><var>B</var> = 0</span></span>
      <span class="callout-item">•&nbsp;<strong>ลืมกลับลำดับเมื่อกระจายทรานสโพส/อินเวอร์ส และกระจาย <span class="mono">det</span> เข้าผลบวก:</strong> <span class="mono nw">(<var>AB</var>)<sup>−1</sup> = <var>B</var><sup>−1</sup><var>A</var><sup>−1</sup></span>, <span class="mono nw">(<var>AB</var>)<sup><var>t</var></sup> = <var>B</var><sup><var>t</var></sup><var>A</var><sup><var>t</var></sup></span> และห้ามกระจายดีเทอร์มิแนนต์เข้าผลบวก (<span class="mono nw">det(<var>A</var> + <var>B</var>) ≠ det(<var>A</var>) + det(<var>B</var>)</span>)</span>
    </div>
  </section>

  <!-- SECTION 8.2 -->
  <section class="card" id="sec-ch8-table">
    <div class="section-title">
      <div class="section-num">8.2</div>
      <h3>ตารางผลของการดำเนินการตามแถวต่อ det และตารางวิเคราะห์คำตอบระบบสมการเชิงเส้น</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>การดำเนินการตามแถวขั้นมูลฐาน</th>
            <th>สัญลักษณ์</th>
            <th>ความหมาย</th>
            <th>ผลกระทบต่อค่า det(<var>A</var>)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. สลับแถวสองแถว</strong></td>
            <td class="mono"><span class="nw"><var>R</var><sub><var>i</var></sub> ↔ <var>R</var><sub><var>j</var></sub></span></td>
            <td>สลับสมาชิกทั้งหมดระหว่างแถวที่ <var>i</var> กับแถวที่ <var>j</var></td>
            <td><span class="pill red">เครื่องหมายตรงข้าม</span> <span class="mono nw">det(ใหม่) = −det(<var>A</var>)</span></td>
          </tr>
          <tr>
            <td><strong>2. คูณแถวด้วยค่าคงตัวไม่เป็นศูนย์</strong></td>
            <td class="mono"><span class="nw"><var>cR</var><sub><var>i</var></sub></span> (<span class="nw"><var>c</var> ≠ 0</span>)</td>
            <td>นำค่าคงตัว <var>c</var> คูณทุกตัวในแถวที่ <var>i</var></td>
            <td><span class="pill amber">คูณด้วย <var>c</var></span> <span class="mono nw">det(ใหม่) = <var>c</var> · det(<var>A</var>)</span></td>
          </tr>
          <tr>
            <td><strong>3. นำพหุคูณแถวหนึ่งไปบวกอีกแถว</strong></td>
            <td class="mono"><span class="nw"><var>R</var><sub><var>i</var></sub> + <var>cR</var><sub><var>j</var></sub></span></td>
            <td>นำ <var>c</var> คูณแถวที่ <var>j</var> ไปบวกใส่แถวที่ <var>i</var> (<span class="nw"><var>i</var> ≠ <var>j</var></span>)</td>
            <td><span class="pill green">ค่าคงเดิม</span> <span class="mono nw">det(ใหม่) = det(<var>A</var>)</span></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead>
          <tr>
            <th>ลักษณะเมทริกซ์ <var>A</var> / ขั้นบันได [<var>A</var> | <var>B</var>]</th>
            <th>เงื่อนไขค่า det(<var>A</var>)</th>
            <th>จำนวนคำตอบของระบบสมการ</th>
            <th>วิธีแก้ที่เหมาะสม</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>เมทริกซ์ไม่เอกฐาน • ขั้นบันไดครบทุกตัวแปรนำ</td>
            <td><span class="pill blue">det(<var>A</var>) ≠ 0</span></td>
            <td><strong>มีคำตอบเดียว</strong></td>
            <td>ใช้ได้ทุกวิธี: <span class="mono nw"><var>X</var> = <var>A</var><sup>−1</sup><var>B</var></span>, คราเมอร์, หรือแถวขั้นมูลฐาน</td>
          </tr>
          <tr>
            <td>เมทริกซ์เอกฐาน • มีแถวสุดท้ายเป็น <span class="mono nw">[0 0 0 | 0]</span></td>
            <td><span class="pill amber">det(<var>A</var>) = 0</span></td>
            <td><strong>มีคำตอบอนันต์</strong> (ติดพารามิเตอร์ <var>t</var>)</td>
            <td>ใช้การดำเนินการตามแถวขั้นมูลฐานเท่านั้น</td>
          </tr>
          <tr>
            <td>เมทริกซ์เอกฐาน • มีแถวเป็น <span class="mono nw">[0 0 0 | <var>k</var>]</span> (<span class="nw"><var>k</var> ≠ 0</span>)</td>
            <td><span class="pill red">det(<var>A</var>) = 0</span></td>
            <td><strong>ไม่มีคำตอบ</strong> (สมการขัดแย้ง <span class="nw">0 = <var>k</var></span>)</td>
            <td>ใช้การดำเนินการตามแถวขั้นมูลฐาน (หรือเช็กคราเมอร์ <span class="nw">det(<var>A</var><sub><var>i</var></sub>) ≠ 0</span>)</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 8.3 -->
  <section class="card" id="sec-ch8-cases">
    <div class="section-title">
      <div class="section-num">8.3</div>
      <h3>แผนภาพเทคนิคทำโจทย์ 4 กรณีออกสอบบ่อย</h3>
    </div>
    <p>รวมภาพหลักเช็กมิติการคูณเมทริกซ์ ผังเครื่องหมายโคแฟกเตอร์และการหา det 3×3 สูตรลัดอินเวอร์ส 2×2 คู่ผังแถวขั้นมูลฐาน และแผนภาพแทนหลักในกฎของคราเมอร์</p>

    <div class="decomp-grid">
      <!-- Case 1: Matrix Multiplication Dimensions & Row-by-Column -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">เทคนิคที่ 1</span> เช็กมิติและจับคู่คูณเมทริกซ์ <var>A</var><sub><var>m</var>×<var>p</var></sub> · <var>B</var><sub><var>p</var>×<var>n</var></sub></h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพตรวจสอบมิติและวิธีคูณแถวของเมทริกซ์ A กับหลักของเมทริกซ์ B">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Top half: Dimension match -->
              <rect x="16" y="14" width="308" height="72" rx="6" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.2"/>
              <text x="56" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#1e3a8a">A</text>
              <text x="72" y="48" font-size="11.5" font-weight="700" fill="#1d4ed8">m</text>
              <text x="85" y="48" font-size="10.5" font-weight="700" fill="#64748b">×</text>
              <text x="97" y="48" font-size="11.5" font-weight="700" fill="#0f766e">p</text>

              <text x="120" y="44" text-anchor="middle" font-size="14" font-weight="700" fill="#475569">·</text>

              <text x="142" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#0f766e">B</text>
              <text x="155" y="48" font-size="11.5" font-weight="700" fill="#0f766e">p</text>
              <text x="166" y="48" font-size="10.5" font-weight="700" fill="#64748b">×</text>
              <text x="177" y="48" font-size="11.5" font-weight="700" fill="#1d4ed8">n</text>

              <text x="206" y="44" text-anchor="middle" font-size="14" font-weight="700" fill="#475569">=</text>

              <text x="242" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">C</text>
              <text x="256" y="48" font-size="11.5" font-weight="700" fill="#1d4ed8">m × n</text>

              <!-- Inner match bracket (p = p) -->
              <path d="M 100 54 L 100 63 L 158 63 L 158 54" fill="none" stroke="#0f766e" stroke-width="1.7"/>
              <text x="129" y="77" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">ตัวในเท่ากัน (คูณได้)</text>

              <!-- Outer result arc (m x n) -->
              <path d="M 76 34 Q 127 14 180 34" fill="none" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="3,2"/>
              <text x="128" y="25" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1d4ed8">ตัวนอก = มิติผลลัพธ์</text>

              <!-- Bottom half: Row i * Col j -->
              <!-- Matrix A -->
              <path d="M 32 102 L 26 102 L 26 168 L 32 168" fill="none" stroke="#1e293b" stroke-width="1.6"/>
              <path d="M 102 102 L 108 102 L 108 168 L 102 168" fill="none" stroke="#1e293b" stroke-width="1.6"/>
              <!-- Row i highlight -->
              <rect x="30" y="108" width="74" height="22" rx="4" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.2"/>
              <text x="67" y="123" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e3a8a">a₁₁   a₁₂</text>
              <text x="67" y="152" text-anchor="middle" font-size="10.2" font-weight="600" fill="#94a3b8">a₂₁   a₂₂</text>
              <text x="67" y="179" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1d4ed8">เลือกแถวที่ i</text>

              <text x="124" y="139" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">×</text>

              <!-- Matrix B -->
              <path d="M 146 102 L 140 102 L 140 168 L 146 168" fill="none" stroke="#1e293b" stroke-width="1.6"/>
              <path d="M 212 102 L 218 102 L 218 168 L 212 168" fill="none" stroke="#1e293b" stroke-width="1.6"/>
              <!-- Col j highlight -->
              <rect x="178" y="106" width="32" height="58" rx="4" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.2"/>
              <text x="159" y="123" text-anchor="middle" font-size="10.2" font-weight="600" fill="#94a3b8">b₁₁</text>
              <text x="159" y="152" text-anchor="middle" font-size="10.2" font-weight="600" fill="#94a3b8">b₂₁</text>
              <text x="194" y="123" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0f766e">b₁₂</text>
              <text x="194" y="152" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0f766e">b₂₂</text>
              <text x="179" y="179" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0f766e">เลือกหลักที่ j</text>

              <text x="234" y="139" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">=</text>

              <!-- Result box c12 -->
              <rect x="248" y="106" width="76" height="58" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/>
              <text x="286" y="123" text-anchor="middle" font-size="10.2" font-weight="700" fill="#92400e">ตำแหน่ง c₁₂</text>
              <text x="286" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">a₁₁b₁₂</text>
              <text x="286" y="155" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">+ a₁₂b₂₂</text>
              <text x="286" y="179" text-anchor="middle" font-size="9.2" font-weight="700" fill="#b45309">คูณจับคู่แล้วบวก</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">จำหลัก <strong>“แนวนอน × แนวตั้ง”</strong> (แถวตัวหน้าคูณหลักตัวหลัง) และถ้าตัวในไม่เท่ากันจะหาผลคูณไม่ได้</span>
          <span class="eq-line">หากโจทย์ถามเฉพาะสมาชิกตำแหน่งเดียว เช่น <var>c</var><sub>23</sub> ไม่ต้องคูณทั้งเมทริกซ์ ให้คูณแค่แถว 2 ของ <var>A</var> กับหลัก 3 ของ <var>B</var></span>
        </div>
      </div>

      <!-- Case 2: Cofactor Sign Pattern & 3x3 Determinant -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill green">เทคนิคที่ 2</span> ผังเครื่องหมายโคแฟกเตอร์ และวิธีหา det ขนาด 3×3</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพเครื่องหมายโคแฟกเตอร์และวิธีต่อสองหลักแรกเพื่อหาดีเทอร์มิแนนต์ขนาด 3 คูณ 3">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Left Panel: Cofactor Sign Grid -->
              <rect x="14" y="14" width="112" height="162" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="70" y="31" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">เครื่องหมาย (−1)ⁱ⁺ʲ</text>

              <!-- 3x3 Sign tiles -->
              <rect x="25" y="42" width="28" height="28" rx="4" fill="#dbeafe"/><text x="39" y="61" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">+</text>
              <rect x="56" y="42" width="28" height="28" rx="4" fill="#fee2e2"/><text x="70" y="61" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">−</text>
              <rect x="87" y="42" width="28" height="28" rx="4" fill="#dbeafe"/><text x="101" y="61" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">+</text>

              <rect x="25" y="74" width="28" height="28" rx="4" fill="#fee2e2"/><text x="39" y="93" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">−</text>
              <rect x="56" y="74" width="28" height="28" rx="4" fill="#dbeafe"/><text x="70" y="93" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">+</text>
              <rect x="87" y="74" width="28" height="28" rx="4" fill="#fee2e2"/><text x="101" y="93" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">−</text>

              <rect x="25" y="106" width="28" height="28" rx="4" fill="#dbeafe"/><text x="39" y="125" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">+</text>
              <rect x="56" y="106" width="28" height="28" rx="4" fill="#fee2e2"/><text x="70" y="125" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">−</text>
              <rect x="87" y="106" width="28" height="28" rx="4" fill="#dbeafe"/><text x="101" y="125" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">+</text>

              <text x="70" y="151" text-anchor="middle" font-size="9.4" font-weight="700" fill="#334155">กระจายแถว/หลักที่มี</text>
              <text x="70" y="165" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0f766e">เลข 0 เยอะจะเร็วมาก</text>

              <!-- Right Panel: Extend 2 columns (3x3 det) -->
              <rect x="134" y="14" width="192" height="162" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="230" y="31" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">ต่อ 2 หลักแรก (คูณลง − คูณขึ้น)</text>

              <!-- Diagonal lines (drawn behind labels) -->
              <!-- Downward (+) blue -->
              <line x1="156" y1="54" x2="226" y2="128" stroke="#60a5fa" stroke-width="2"/>
              <line x1="191" y1="54" x2="261" y2="128" stroke="#60a5fa" stroke-width="2"/>
              <line x1="226" y1="54" x2="296" y2="128" stroke="#60a5fa" stroke-width="2"/>
              <!-- Upward (-) red dashed -->
              <line x1="156" y1="128" x2="226" y2="54" stroke="#f87171" stroke-width="1.8" stroke-dasharray="4,2"/>
              <line x1="191" y1="128" x2="261" y2="54" stroke="#f87171" stroke-width="1.8" stroke-dasharray="4,2"/>
              <line x1="226" y1="128" x2="296" y2="54" stroke="#f87171" stroke-width="1.8" stroke-dasharray="4,2"/>

              <!-- Determinant vertical bars -->
              <line x1="143" y1="45" x2="143" y2="136" stroke="#1e293b" stroke-width="1.6"/>
              <line x1="242" y1="45" x2="242" y2="136" stroke="#1e293b" stroke-width="1.6"/>

              <!-- Entries with white halo -->
              <g font-size="10" font-weight="700" text-anchor="middle" paint-order="stroke" stroke="#f8fafc" stroke-width="3">
                <text x="158" y="61" fill="#1e293b">a₁₁</text><text x="192" y="61" fill="#1e293b">a₁₂</text><text x="226" y="61" fill="#1e293b">a₁₃</text>
                <text x="261" y="61" fill="#64748b">a₁₁</text><text x="295" y="61" fill="#64748b">a₁₂</text>

                <text x="158" y="94" fill="#1e293b">a₂₁</text><text x="192" y="94" fill="#1e293b">a₂₂</text><text x="226" y="94" fill="#1e293b">a₂₃</text>
                <text x="261" y="94" fill="#64748b">a₂₁</text><text x="295" y="94" fill="#64748b">a₂₂</text>

                <text x="158" y="127" fill="#1e293b">a₃₁</text><text x="192" y="127" fill="#1e293b">a₃₂</text><text x="226" y="127" fill="#1e293b">a₃₃</text>
                <text x="261" y="127" fill="#64748b">a₃₁</text><text x="295" y="127" fill="#64748b">a₃₂</text>
              </g>

              <!-- Summary badges -->
              <text x="184" y="152" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1d4ed8">↘ คูณลง (บวก)</text>
              <text x="278" y="152" text-anchor="middle" font-size="9.6" font-weight="700" fill="#dc2626">↗ คูณขึ้น (ลบ)</text>
              <text x="230" y="168" text-anchor="middle" font-size="9.2" font-weight="700" fill="#475569">ใช้ได้เฉพาะขนาด 3×3 เท่านั้น</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">วิธีต่อ 2 หลักแรกใช้ได้กับเมทริกซ์ <strong><span class="nw">3×3</span> เท่านั้น</strong> (ขนาด <span class="nw">4×4</span> ขึ้นไปต้องใช้โคแฟกเตอร์หรือแถวขั้นมูลฐาน)</span>
          <span class="eq-line">ถ้าค่าดีเทอร์มิแนนต์ที่ได้เท่ากับ 0 ทันที แสดงว่าเป็น <strong>เมทริกซ์เอกฐาน</strong> (ไม่มีอินเวอร์ส)</span>
        </div>
      </div>

      <!-- Case 3: 2x2 Inverse Shortcut & 3x3 Row Operations -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill red">เทคนิคที่ 3</span> สูตรลัดอินเวอร์ส 2×2 และผังแปลง [<var>A</var> | <var>I</var>] → [<var>I</var> | <var>A</var><sup>−1</sup>]</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพสูตรลัดหาเมทริกซ์ผกผัน 2 คูณ 2 และผังแปลงเมทริกซ์แต่งเติม 3 คูณ 3">
              <defs>
                <marker id="ch8-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
                </marker>
                <marker id="ch8-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
                </marker>
              </defs>
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Top Box: 2x2 shortcut -->
              <rect x="14" y="14" width="312" height="90" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="170" y="30" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e3a8a">สูตรลัด 2×2 (เช็กก่อนว่า ad − bc ≠ 0 จึงไม่เอกฐาน)</text>

              <!-- Matrix A 2x2 -->
              <text x="28" y="69" font-size="12" font-weight="700" fill="#1e293b">A =</text>
              <path d="M 59 42 L 54 42 L 54 90 L 59 90" fill="none" stroke="#1e293b" stroke-width="1.6"/>
              <path d="M 103 42 L 108 42 L 108 90 L 103 90" fill="none" stroke="#1e293b" stroke-width="1.6"/>
              <text x="68" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">a</text>
              <text x="94" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">b</text>
              <text x="68" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">c</text>
              <text x="94" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">d</text>
              <!-- Swap arrow a <-> d -->
              <line x1="74" y1="62" x2="88" y2="74" stroke="#1d4ed8" stroke-width="1.4" marker-start="url(#ch8-arr-b)" marker-end="url(#ch8-arr-b)"/>

              <!-- Arrow -->
              <line x1="118" y1="66" x2="146" y2="66" stroke="#0f766e" stroke-width="2" marker-end="url(#ch8-arr-g)"/>

              <!-- A^-1 = 1/(ad-bc) [d -b / -c a] -->
              <text x="154" y="69" font-size="12" font-weight="700" fill="#0f766e">A⁻¹ =</text>
              <!-- Vertical fraction 1 / (ad - bc) -->
              <text x="212" y="59" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">1</text>
              <line x1="192" y1="65" x2="232" y2="65" stroke="#1e293b" stroke-width="1.2"/>
              <text x="212" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">ad − bc</text>

              <!-- Result matrix -->
              <path d="M 244 42 L 239 42 L 239 90 L 244 90" fill="none" stroke="#1e293b" stroke-width="1.6"/>
              <path d="M 304 42 L 309 42 L 309 90 L 304 90" fill="none" stroke="#1e293b" stroke-width="1.6"/>
              <text x="256" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">d</text>
              <text x="288" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">−b</text>
              <text x="256" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">−c</text>
              <text x="288" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">a</text>

              <text x="170" y="99" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">สีน้ำเงิน: สลับที่ (a ↔ d) • สีแดง: กลับเครื่องหมาย (−b, −c)</text>

              <!-- Bottom Box: 3x3 Row Operations -->
              <rect x="14" y="112" width="312" height="64" rx="7" fill="#f0fdf4" stroke="#86efac" stroke-width="1.3"/>
              <text x="170" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">ขนาด 3×3 ใช้การดำเนินการตามแถวขั้นมูลฐาน</text>

              <rect x="30" y="137" width="82" height="29" rx="5" fill="#ffffff" stroke="#16a34a" stroke-width="1.4"/>
              <text x="54" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">A</text>
              <line x1="71" y1="141" x2="71" y2="162" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="3,2"/>
              <text x="90" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">I₃</text>

              <line x1="120" y1="152" x2="214" y2="152" stroke="#0f766e" stroke-width="2" marker-end="url(#ch8-arr-g)"/>
              <text x="167" y="146" text-anchor="middle" font-size="8.8" font-weight="700" fill="#166534">ลดรูปฝั่งซ้ายเป็น I₃</text>

              <rect x="224" y="137" width="86" height="29" rx="5" fill="#ffffff" stroke="#16a34a" stroke-width="1.4"/>
              <text x="247" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">I₃</text>
              <line x1="264" y1="141" x2="264" y2="162" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="3,2"/>
              <text x="287" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">A⁻¹</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ถ้าแปลง <span class="nw">[<var>A</var> | <var>I</var>]</span> แล้วฝั่งซ้ายเกิดแถว 0 ล้วน แสดงว่า <var>A</var> เป็น <strong>เมทริกซ์เอกฐาน</strong> (หยุดทำได้เลย ไม่มี <var>A</var><sup>−1</sup>)</span>
          <span class="eq-line">ตรวจคำตอบไวๆ ได้เสมอโดยเช็กว่า <span class="nw"><var>A</var> · <var>A</var><sup>−1</sup> = <var>I</var></span> (เมทริกซ์เอกลักษณ์)</span>
        </div>
      </div>

      <!-- Case 4: Cramer's Rule Column Replacement -->
      <div class="decomp-card">
        <div>
          <h5><span class="pill amber">เทคนิคที่ 4</span> แผนภาพแทนหลักในกฎของคราเมอร์ (Cramer's Rule)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="190" viewBox="0 0 340 190" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพการแทนหลักค่าคงตัว B ลงในเมทริกซ์ A เพื่อแก้ระบบสมการด้วยกฎของคราเมอร์">
              <rect x="6" y="6" width="328" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>

              <!-- Top: A and B -->
              <text x="170" y="23" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e293b">ระบบสมการ AX = B (เมื่อ det(A) ≠ 0)</text>

              <!-- Matrix A columns -->
              <text x="48" y="54" font-size="11" font-weight="700" fill="#1e3a8a">A =</text>
              <rect x="74" y="34" width="84" height="32" rx="5" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
              <text x="88" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">c₁</text>
              <text x="116" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">c₂</text>
              <text x="144" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">c₃</text>

              <text x="196" y="54" font-size="11" font-weight="700" fill="#b45309">หลักค่าคงตัว B =</text>
              <rect x="275" y="34" width="26" height="32" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
              <text x="288" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">b</text>

              <!-- 3 Replacement Cards: A1, A2, A3 -->
              <!-- Card A1 -->
              <rect x="14" y="76" width="98" height="100" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="63" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">A₁ (แทนหลัก 1)</text>
              <rect x="24" y="98" width="24" height="28" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.3"/>
              <text x="36" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">b</text>
              <text x="64" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">c₂</text>
              <text x="89" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">c₃</text>
              <!-- Formula x = det(A1)/det(A) -->
              <text x="36" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">x =</text>
              <text x="74" y="147" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">det(A₁)</text>
              <line x1="54" y1="152" x2="94" y2="152" stroke="#1d4ed8" stroke-width="1.1"/>
              <text x="74" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">det(A)</text>

              <!-- Card A2 -->
              <rect x="121" y="76" width="98" height="100" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="170" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">A₂ (แทนหลัก 2)</text>
              <text x="142" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">c₁</text>
              <rect x="158" y="98" width="24" height="28" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.3"/>
              <text x="170" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">b</text>
              <text x="196" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">c₃</text>
              <!-- Formula y = det(A2)/det(A) -->
              <text x="143" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">y =</text>
              <text x="181" y="147" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">det(A₂)</text>
              <line x1="161" y1="152" x2="201" y2="152" stroke="#0f766e" stroke-width="1.1"/>
              <text x="181" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">det(A)</text>

              <!-- Card A3 -->
              <rect x="228" y="76" width="98" height="100" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
              <text x="277" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">A₃ (แทนหลัก 3)</text>
              <text x="249" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">c₁</text>
              <text x="274" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">c₂</text>
              <rect x="291" y="98" width="24" height="28" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.3"/>
              <text x="303" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">b</text>
              <!-- Formula z = det(A3)/det(A) -->
              <text x="250" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">z =</text>
              <text x="288" y="147" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">det(A₃)</text>
              <line x1="268" y1="152" x2="308" y2="152" stroke="#b45309" stroke-width="1.1"/>
              <text x="288" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">det(A)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">กฎของคราเมอร์เหมาะมากเมื่อข้อสอบถามหา <strong>ค่าตัวแปรเพียงตัวเดียว</strong> (เช่น ถามเฉพาะค่า <var>y</var> ไม่ต้องเสียเวลาแก้ครบทั้งระบบ)</span>
          <span class="eq-line">ต้องจัดระบบสมการให้ตัวแปรเรียงหลักตรงกัน (<var>x, y, z</var>) และย้ายค่าคงตัวไปไว้ฝั่งขวาก่อนตั้งเมทริกซ์เสมอ</span>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;