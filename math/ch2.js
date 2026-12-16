window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch2 = `
<div class="chapter-view active">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.4 เพิ่มเติม สสวท. (หลักสูตร 2560) • บทที่ 2</span>
    <h2>ตรรกศาสตร์ (Logic) — สรุปทบทวนสอบ</h2>
    <p>ตรงตามกรอบเนื้อหาหลักสูตร สสวท. ปรับปรุง 2560: ประพจน์และตัวเชื่อม กฎสมมูลและนิเสธ สัจนิรันดร์ การอ้างเหตุผล ประโยคเปิดและตัวบ่งปริมาณ (1 ตัวและ 2 ตัว) พร้อมจุดหลอกและแผนภาพวิธีทำโจทย์</p>
  </section>

  <!-- SECTION 2.1 -->
  <section class="card" id="sec-ch2-formulas">
    <div class="section-title">
      <div class="section-num">2.1</div>
      <h3>รวมสูตรสมมูล นิเสธ สัจนิรันดร์ การอ้างเหตุผล และตัวบ่งปริมาณ</h3>
    </div>

    <div class="grid-2">
      <div class="mini-card">
        <h5>1. รูปแบบประพจน์ที่สมมูลกัน (ออกสอบทุกปี)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;เปลี่ยนถ้า...แล้ว... (หัวใจบทนี้): &nbsp;<span class="nowrap-eq"><var>p</var> → <var>q</var> ≡ ~<var>p</var> ∨ <var>q</var> ≡ ~<var>q</var> → ~<var>p</var></span></span>
          <span class="eq-line">•&nbsp;ก็ต่อเมื่อ: &nbsp;<span class="nowrap-eq"><var>p</var> ↔ <var>q</var> ≡ (<var>p</var> → <var>q</var>) ∧ (<var>q</var> → <var>p</var>)</span></span>
          <span class="eq-line">•&nbsp;แจกแจง: &nbsp;<span class="nowrap-eq"><var>p</var> ∧ (<var>q</var> ∨ <var>r</var>) ≡ (<var>p</var> ∧ <var>q</var>) ∨ (<var>p</var> ∧ <var>r</var>)</span> (สลับ ∧, ∨ ได้)</span>
          <span class="eq-line">•&nbsp;ยุบรูปกับ T, F: &nbsp;<span class="nowrap-eq"><var>p</var> ∧ T ≡ <var>p</var></span>, <span class="nowrap-eq"><var>p</var> ∨ F ≡ <var>p</var></span> | <span class="nowrap-eq"><var>p</var> ∧ F ≡ F</span>, <span class="nowrap-eq"><var>p</var> ∨ T ≡ T</span></span>
        </div>
      </div>

      <div class="mini-card">
        <h5>2. การหานิเสธของประพจน์ (เดอมอร์แกน &amp; ตัวเชื่อม)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;เดอมอร์แกน: &nbsp;<span class="nowrap-eq">~(<var>p</var> ∧ <var>q</var>) ≡ ~<var>p</var> ∨ ~<var>q</var></span> &nbsp;|&nbsp; <span class="nowrap-eq">~(<var>p</var> ∨ <var>q</var>) ≡ ~<var>p</var> ∧ ~<var>q</var></span></span>
          <span class="eq-line">•&nbsp;นิเสธถ้า...แล้ว... (ห้ามลืม!): &nbsp;<span class="nowrap-eq">~(<var>p</var> → <var>q</var>) ≡ <var>p</var> ∧ ~<var>q</var></span></span>
          <span class="eq-line">•&nbsp;นิเสธก็ต่อเมื่อ: &nbsp;<span class="nowrap-eq">~(<var>p</var> ↔ <var>q</var>) ≡ ~<var>p</var> ↔ <var>q</var> ≡ <var>p</var> ↔ ~<var>q</var></span></span>
          <span class="eq-line">•&nbsp;นิเสธซ้อน &amp; ขัดแย้ง: &nbsp;<span class="nowrap-eq">~(~<var>p</var>) ≡ <var>p</var></span> | <span class="nowrap-eq"><var>p</var> ∧ ~<var>p</var> ≡ F</span>, <span class="nowrap-eq"><var>p</var> ∨ ~<var>p</var> ≡ T</span></span>
        </div>
      </div>

      <div class="mini-card">
        <h5>3. สัจนิรันดร์ (Tautology) &amp; การอ้างเหตุผล (Validity)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;สัจนิรันดร์: มีค่าความจริงเป็น <strong>T ทุกกรณี</strong> (ตรวจเร็วโดย <strong>สมมติเป็น F</strong>)</span>
          <span class="eq-line">•&nbsp;ถ้าสมมติเป็น F แล้ว <strong>เกิดข้อขัดแย้ง</strong> ⇒ เป็นสัจนิรันดร์ (ไม่ขัดแย้ง ⇒ ไม่เป็น)</span>
          <span class="eq-line">•&nbsp;อ้างเหตุผลสมเหตุสมผล ⇔ <span class="nowrap-eq">(<var>P</var><sub>1</sub> ∧ <var>P</var><sub>2</sub> ∧ … ∧ <var>P</var><sub><var>n</var></sub>) → <var>C</var></span> เป็นสัจนิรันดร์</span>
          <span class="eq-line">•&nbsp;วิธีลัดอ้างเหตุผล: สมมติ <strong>เหตุทุกข้อ = T</strong> และ <strong>ผล C = F</strong> → ขัดแย้ง = สมเหตุสมผล</span>
        </div>
      </div>

      <div class="mini-card">
        <h5>4. ประโยคเปิด &amp; ตัวบ่งปริมาณ (∀, ∃ บนเอกภพสัมพัทธ์ U)</h5>
        <div class="formula-box">
          <span class="eq-line">•&nbsp;<span class="nowrap-eq">∀<var>x</var>[<var>P</var>(<var>x</var>)]</span> เป็น <strong>T</strong> เมื่อแทน <var>x</var> ทุกตัวใน <var>U</var> แล้วจริงหมด (ค้านตัวเดียว = <strong>F</strong>)</span>
          <span class="eq-line">•&nbsp;<span class="nowrap-eq">∃<var>x</var>[<var>P</var>(<var>x</var>)]</span> เป็น <strong>T</strong> เมื่อเจอ <var>x</var> อย่างน้อย 1 ตัวที่จริง (ไม่เจอเลย = <strong>F</strong>)</span>
          <span class="eq-line">•&nbsp;นิเสธ 1 ตัว: &nbsp;<span class="nowrap-eq">~∀<var>x</var>[<var>P</var>(<var>x</var>)] ≡ ∃<var>x</var>[~<var>P</var>(<var>x</var>)]</span> | <span class="nowrap-eq">~∃<var>x</var>[<var>P</var>(<var>x</var>)] ≡ ∀<var>x</var>[~<var>P</var>(<var>x</var>)]</span></span>
          <span class="eq-line">•&nbsp;นิเสธ 2 ตัว: &nbsp;<span class="nowrap-eq">~∀<var>x</var>∃<var>y</var>[<var>P</var>(<var>x</var>,<var>y</var>)] ≡ ∃<var>x</var>∀<var>y</var>[~<var>P</var>(<var>x</var>,<var>y</var>)]</span> (สลับ ∀↔∃ ทุกตัว)</span>
        </div>
      </div>
    </div>

    <div class="callout warn">
      <strong>3 จุดหลอกที่คนทำข้อสอบพลาดบ่อยที่สุดในบทตรรกศาสตร์:</strong><br>
      • <strong>ประโยคที่ไม่ใช่ประพจน์:</strong> ประโยคคำถาม, คำสั่ง, ขอร้อง, อุทาน และ <strong>ประโยคเปิดที่มีตัวแปร</strong> เช่น <span class="mono"><var>x</var> + 2 = 5</span> (ยังบอกไม่ได้ว่าจริงหรือเท็จจนกว่าจะแทนค่าหรือใส่ ∀, ∃)<br>
      • <strong>นิเสธของ <span class="mono"><var>p</var> → <var>q</var></span> ไม่ใช่ <span class="mono"><var>p</var> → ~<var>q</var></span>:</strong> ต้องเปลี่ยนเป็น <span class="mono"><var>p</var> ∧ ~<var>q</var></span> (ตัวหน้าจริง <u>และ</u> ตัวหลังเท็จ) ส่วน <span class="mono">~<var>q</var> → ~<var>p</var></span> คือรูป <strong>สมมูล</strong> ไม่ใช่นิเสธ<br>
      • <strong>สมเหตุสมผล ≠ ผลสรุปต้องจริงเสมอ:</strong> การอ้างเหตุผลดูแค่ <u>โครงสร้างความเชื่อมโยง</u> ว่าถ้าเหตุเป็นจริงทั้งหมด ผลต้องจริงตามหรือไม่ แม้ข้อความจริงในโลกจะดูแปลกก็อาจสมเหตุสมผลได้
    </div>
  </section>

  <!-- SECTION 2.2 -->
  <section class="card" id="sec-ch2-table">
    <div class="section-title">
      <div class="section-num">2.2</div>
      <h3>ตารางจำลัดตัวเชื่อม 5 ตัว &amp; จุดหลอกสมมูลตัวบ่งปริมาณ (สสวท.)</h3>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ตัวเชื่อม (สัญลักษณ์)</th>
            <th>อ่านว่า</th>
            <th>จุดจำลัดสำหรับห้องสอบ (กรณีเด่น)</th>
            <th>กรณีอื่นๆ ที่เหลือ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="mono">~<var>p</var></td>
            <td>นิเสธของ <var>p</var></td>
            <td>กลับค่าความจริงตรงข้าม (T → F, F → T)</td>
            <td>—</td>
          </tr>
          <tr>
            <td class="mono"><var>p</var> ∧ <var>q</var></td>
            <td><var>p</var> และ <var>q</var></td>
            <td><span class="pill green">T กรณีเดียว</span> เมื่อ <strong>T ∧ T</strong></td>
            <td>มี F โผล่ตัวเดียว ⇒ <strong>F</strong> ทันที</td>
          </tr>
          <tr>
            <td class="mono"><var>p</var> ∨ <var>q</var></td>
            <td><var>p</var> หรือ <var>q</var></td>
            <td><span class="pill red">F กรณีเดียว</span> เมื่อ <strong>F ∨ F</strong></td>
            <td>มี T โผล่ตัวเดียว ⇒ <strong>T</strong> ทันที</td>
          </tr>
          <tr>
            <td class="mono"><var>p</var> → <var>q</var></td>
            <td>ถ้า <var>p</var> แล้ว <var>q</var></td>
            <td><span class="pill red">F กรณีเดียว</span> เมื่อ <strong>T → F</strong> (หน้าจริง หลังเท็จ)</td>
            <td>ถ้าหน้า F หรือหลัง T ⇒ <strong>T</strong> ทันที</td>
          </tr>
          <tr>
            <td class="mono"><var>p</var> ↔ <var>q</var></td>
            <td><var>p</var> ก็ต่อเมื่อ <var>q</var></td>
            <td><span class="pill blue">เหมือนกันได้ T</span> (T ↔ T, F ↔ F)</td>
            <td>ค่าความจริงต่างกัน ⇒ <strong>F</strong></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-wrap" style="margin-top:14px;">
      <table>
        <thead>
          <tr>
            <th>คู่สมมูลของตัวบ่งปริมาณที่มักออกช้อยส์ถูก–ผิด</th>
            <th>สถานะ</th>
            <th>คำอธิบาย / ตัวอย่างค้านสั้นๆ (เมื่อ <var>U</var> ≠ ∅)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="mono">∀<var>x</var>[<var>P</var>(<var>x</var>) ∧ <var>Q</var>(<var>x</var>)] ≡ ∀<var>x</var>[<var>P</var>(<var>x</var>)] ∧ ∀<var>x</var>[<var>Q</var>(<var>x</var>)]</td>
            <td><span class="pill green">สมมูลกัน</span></td>
            <td><strong>∀ แจกเข้า ∧ ได้</strong> (ทุกตัวมีทั้งสมบัติ P และ Q)</td>
          </tr>
          <tr>
            <td class="mono">∃<var>x</var>[<var>P</var>(<var>x</var>) ∨ <var>Q</var>(<var>x</var>)] ≡ ∃<var>x</var>[<var>P</var>(<var>x</var>)] ∨ ∃<var>x</var>[<var>Q</var>(<var>x</var>)]</td>
            <td><span class="pill green">สมมูลกัน</span></td>
            <td><strong>∃ แจกเข้า ∨ ได้</strong> (มีอย่างน้อย 1 ตัวที่เข้าเงื่อนไข P หรือ Q)</td>
          </tr>
          <tr>
            <td class="mono">∀<var>x</var>[<var>P</var>(<var>x</var>) ∨ <var>Q</var>(<var>x</var>)] ≡ ∀<var>x</var>[<var>P</var>(<var>x</var>)] ∨ ∀<var>x</var>[<var>Q</var>(<var>x</var>)]</td>
            <td><span class="pill red">ไม่สมมูล</span></td>
            <td><strong>∀ แจกเข้า ∨ ไม่ได้</strong> เช่น ทุกจำนวนเต็มเป็นคู่หรือคี่ (T) แต่ไม่ได้เป็นคู่ทั้งหมดหรือคี่ทั้งหมด (F)</td>
          </tr>
          <tr>
            <td class="mono">∃<var>x</var>[<var>P</var>(<var>x</var>) ∧ <var>Q</var>(<var>x</var>)] ≡ ∃<var>x</var>[<var>P</var>(<var>x</var>)] ∧ ∃<var>x</var>[<var>Q</var>(<var>x</var>)]</td>
            <td><span class="pill red">ไม่สมมูล</span></td>
            <td><strong>∃ แจกเข้า ∧ ไม่ได้</strong> เช่น มีเลขคู่ และ มีเลขคี่ (T) แต่ไม่มีเลขที่ทั้งคู่และคี่ในตัวเดียวกัน (F)</td>
          </tr>
          <tr>
            <td class="mono">∀<var>x</var>∀<var>y</var>[<var>P</var>(<var>x</var>,<var>y</var>)] ≡ ∀<var>y</var>∀<var>x</var>[<var>P</var>(<var>x</var>,<var>y</var>)]</td>
            <td><span class="pill green">สมมูลกัน</span></td>
            <td>ตัวบ่งปริมาณชนิดเดียวกัน (∀∀ หรือ ∃∃) <strong>สลับที่ได้</strong></td>
          </tr>
          <tr>
            <td class="mono">∀<var>x</var>∃<var>y</var>[<var>P</var>(<var>x</var>,<var>y</var>)] ≡ ∃<var>y</var>∀<var>x</var>[<var>P</var>(<var>x</var>,<var>y</var>)]</td>
            <td><span class="pill red">ไม่สมมูล</span></td>
            <td>ต่างชนิดกัน<strong>ห้ามสลับที่</strong>: ∀<var>x</var>∃<var>y</var>[<var>x</var>+<var>y</var>=0] เป็น T แต่ ∃<var>y</var>∀<var>x</var>[<var>x</var>+<var>y</var>=0] เป็น F (บน ℝ)</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 2.3 -->
  <section class="card" id="sec-ch2-cases">
    <div class="section-title">
      <div class="section-num">2.3</div>
      <h3>แผนภาพเทคนิคทำโจทย์ 4 กรณีออกสอบบ่อย</h3>
    </div>
    <p>รวมผังวิธีคิดลัดที่ใช้ตัดสินข้อสอบได้ทันทีโดยไม่ต้องเขียนตารางค่าความจริง 8–16 แถว</p>

    <div class="decomp-grid">
      <div class="decomp-card">
        <div>
          <h5><span class="pill blue">เทคนิคที่ 1</span> แผนผังแปลงรูป <var>p</var> → <var>q</var> (สมมูล vs นิเสธ)</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="170" viewBox="0 0 340 170" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนผังแปลงรูปสมมูลและนิเสธของถ้าแล้ว">
              <rect x="6" y="6" width="328" height="158" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <rect x="122" y="18" width="96" height="34" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
              <text x="170" y="40" text-anchor="middle" font-size="15" font-weight="700" fill="#1e3a8a">p → q</text>

              <line x1="138" y1="52" x2="88" y2="86" stroke="#0f766e" stroke-width="2"/>
              <line x1="170" y1="52" x2="170" y2="86" stroke="#0f766e" stroke-width="2"/>
              <rect x="20" y="86" width="114" height="32" rx="6" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.8"/>
              <text x="77" y="107" text-anchor="middle" font-size="13" font-weight="700" fill="#115e59">~p ∨ q</text>

              <rect x="142" y="86" width="82" height="32" rx="6" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.8"/>
              <text x="183" y="107" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115e59">~q → ~p</text>

              <text x="122" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">สมมูลกัน (ค่าความจริงเท่าเดิม)</text>

              <line x1="204" y1="52" x2="274" y2="86" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
              <rect x="234" y="86" width="88" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
              <text x="278" y="107" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">p ∧ ~q</text>
              <text x="278" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">นิเสธ (ตรงข้าม)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">จำเร็ว: เปลี่ยน → เป็น ∨ ให้เติม ~ ตัวหน้า | สลับหน้า–หลังให้เติม ~ ทั้งคู่</span>
          <span class="eq-line">นิเสธ ~(<var>p</var> → <var>q</var>) ≡ <var>p</var> ∧ ~<var>q</var> (หน้าคงเดิม ∧ นิเสธหลัง)</span>
        </div>
      </div>

      <div class="decomp-card">
        <div>
          <h5><span class="pill green">เทคนิคที่ 2</span> ตรวจสัจนิรันดร์ด้วย "วิธีหาข้อขัดแย้ง"</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="170" viewBox="0 0 340 170" style="width:100%; height:auto; display:block;" role="img" aria-label="ผังตรวจสัจนิรันดร์ด้วยวิธีหาข้อขัดแย้ง">
              <rect x="6" y="6" width="328" height="158" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
              <rect x="70" y="14" width="200" height="30" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
              <text x="170" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">[ (p → q) ∧ p ] → q</text>

              <line x1="170" y1="44" x2="170" y2="62" stroke="#dc2626" stroke-width="2"/>
              <rect x="116" y="62" width="108" height="24" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
              <text x="170" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">1. สมมติทั้งก้อน = F</text>

              <line x1="140" y1="86" x2="94" y2="108" stroke="#475569" stroke-width="1.8"/>
              <line x1="200" y1="86" x2="246" y2="108" stroke="#475569" stroke-width="1.8"/>

              <rect x="20" y="108" width="144" height="44" rx="6" fill="#f0fdf4" stroke="#15803d" stroke-width="1.5"/>
              <text x="92" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">หน้า = T ⇒ p=T, p→q=T</text>
              <text x="92" y="143" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">บังคับได้ q = T</text>

              <rect x="178" y="108" width="142" height="44" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
              <text x="249" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">หลัง = F ⇒ q = F</text>
              <text x="249" y="143" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">ขัดแย้ง! (q ทั้ง T และ F)</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">สมมติ <var>A</var>→<var>B</var> เป็น F (ได้ <var>A</var>=T, <var>B</var>=F) | หรือ <var>A</var>∨<var>B</var> เป็น F (ได้ทั้งคู่ F)</span>
          <span class="eq-line">ถ้าพบตัวแปรเดียวกันเป็นทั้ง T และ F ⇒ ขัดแย้ง ⇒ <strong>เป็นสัจนิรันดร์</strong></span>
        </div>
      </div>

      <div class="decomp-card">
        <div>
          <h5><span class="pill amber">เทคนิคที่ 3</span> 4 รูปแบบอ้างเหตุผลสมเหตุสมผลที่พบบ่อย</h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="170" viewBox="0 0 340 170" style="width:100%; height:auto; display:block;" role="img" aria-label="4 รูปแบบการอ้างเหตุผลที่สมเหตุสมผล">
              <rect x="8" y="8" width="158" height="72" rx="7" fill="#f8fafc" stroke="#1d4ed8" stroke-width="1.6"/>
              <text x="87" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">1. ยืนยันเหตุ (ได้ผล)</text>
              <text x="87" y="43" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">เหตุ: p → q ,  p</text>
              <line x1="28" y1="51" x2="146" y2="51" stroke="#94a3b8" stroke-width="1.2"/>
              <text x="87" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e">∴ ผล: q</text>

              <rect x="174" y="8" width="158" height="72" rx="7" fill="#f8fafc" stroke="#0f766e" stroke-width="1.6"/>
              <text x="253" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">2. ปฏิเสธผล (ได้ ~เหตุ)</text>
              <text x="253" y="43" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">เหตุ: p → q ,  ~q</text>
              <line x1="194" y1="51" x2="312" y2="51" stroke="#94a3b8" stroke-width="1.2"/>
              <text x="253" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e">∴ ผล: ~p</text>

              <rect x="8" y="90" width="158" height="72" rx="7" fill="#f8fafc" stroke="#b45309" stroke-width="1.6"/>
              <text x="87" y="107" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">3. เชื่อมต่อลูกโซ่</text>
              <text x="87" y="125" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">เหตุ: p → q ,  q → r</text>
              <line x1="28" y1="133" x2="146" y2="133" stroke="#94a3b8" stroke-width="1.2"/>
              <text x="87" y="150" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e">∴ ผล: p → r</text>

              <rect x="174" y="90" width="158" height="72" rx="7" fill="#f8fafc" stroke="#7c3aed" stroke-width="1.6"/>
              <text x="253" y="107" text-anchor="middle" font-size="11.5" font-weight="700" fill="#6d28d9">4. ตัดตัวเลือก (หรือ)</text>
              <text x="253" y="125" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">เหตุ: p ∨ q ,  ~p</text>
              <line x1="194" y1="133" x2="312" y2="133" stroke="#94a3b8" stroke-width="1.2"/>
              <text x="253" y="150" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e">∴ ผล: q</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">ระวังรูปหลอก (ไม่สมเหตุสมผล): เหตุ <var>p</var>→<var>q</var>, <var>q</var> ∴ <var>p</var> | หรือ <var>p</var>→<var>q</var>, ~<var>p</var> ∴ ~<var>q</var></span>
          <span class="eq-line">ถ้าไม่มั่นใจ ให้สมมติ เหตุทุกข้อ = T, ผล = F แล้วเช็กข้อขัดแย้งเสมอ</span>
        </div>
      </div>

      <div class="decomp-card">
        <div>
          <h5><span class="pill red">เทคนิคที่ 4</span> ตัวบ่งปริมาณ 2 ตัว: ∀<var>x</var>∃<var>y</var> vs ∃<var>y</var>∀<var>x</var></h5>
          <div class="decomp-svg-wrap">
            <svg width="340" height="170" viewBox="0 0 340 170" style="width:100%; height:auto; display:block;" role="img" aria-label="เปรียบเทียบลำดับตัวบ่งปริมาณ 2 ตัว">
              <rect x="8" y="8" width="156" height="154" rx="8" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.6"/>
              <text x="86" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">∀x ∃y [P(x, y)]</text>
              <text x="86" y="41" text-anchor="middle" font-size="10.5" fill="#475569">เลือก y ตาม x ได้ (คู่ใครคู่มัน)</text>
              <circle cx="44" cy="64" r="5" fill="#1d4ed8"/><text x="28" y="68" font-size="10.5" fill="#1e293b">x₁</text>
              <circle cx="44" cy="92" r="5" fill="#1d4ed8"/><text x="28" y="96" font-size="10.5" fill="#1e293b">x₂</text>
              <circle cx="44" cy="120" r="5" fill="#1d4ed8"/><text x="28" y="124" font-size="10.5" fill="#1e293b">x₃</text>

              <circle cx="128" cy="64" r="5" fill="#0f766e"/><text x="138" y="68" font-size="10.5" fill="#1e293b">y₁</text>
              <circle cx="128" cy="92" r="5" fill="#0f766e"/><text x="138" y="96" font-size="10.5" fill="#1e293b">y₂</text>
              <circle cx="128" cy="120" r="5" fill="#0f766e"/><text x="138" y="124" font-size="10.5" fill="#1e293b">y₃</text>

              <line x1="50" y1="64" x2="122" y2="64" stroke="#0f766e" stroke-width="1.8"/>
              <line x1="50" y1="92" x2="122" y2="92" stroke="#0f766e" stroke-width="1.8"/>
              <line x1="50" y1="120" x2="122" y2="120" stroke="#0f766e" stroke-width="1.8"/>
              <text x="86" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">เช่น x + y = 0 (บน ℝ) ⇒ T</text>

              <rect x="176" y="8" width="156" height="154" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.6"/>
              <text x="254" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">∃y ∀x [P(x, y)]</text>
              <text x="254" y="41" text-anchor="middle" font-size="10.5" fill="#475569">ต้องมี y ตัวเดียวใช้กับ x ทุกตัว</text>

              <circle cx="212" cy="64" r="5" fill="#1d4ed8"/><text x="196" y="68" font-size="10.5" fill="#1e293b">x₁</text>
              <circle cx="212" cy="92" r="5" fill="#1d4ed8"/><text x="196" y="96" font-size="10.5" fill="#1e293b">x₂</text>
              <circle cx="212" cy="120" r="5" fill="#1d4ed8"/><text x="196" y="124" font-size="10.5" fill="#1e293b">x₃</text>

              <circle cx="296" cy="92" r="6" fill="#dc2626"/><text x="307" y="96" font-size="10.5" font-weight="700" fill="#991b1b">y*</text>

              <line x1="218" y1="64" x2="290" y2="90" stroke="#dc2626" stroke-width="1.8"/>
              <line x1="218" y1="92" x2="290" y2="92" stroke="#dc2626" stroke-width="1.8"/>
              <line x1="218" y1="120" x2="290" y2="94" stroke="#dc2626" stroke-width="1.8"/>
              <text x="254" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">เช่น x + y = 0 (บน ℝ) ⇒ F</text>
            </svg>
          </div>
        </div>
        <div class="decomp-eq">
          <span class="eq-line">อ่านจากซ้ายไปขวาเสมอ: ตัวหน้าถูกล็อกก่อน ตัวหลังค่อยเลือกตาม</span>
          <span class="eq-line">∃<var>y</var>∀<var>x</var>[<var>P</var>] เป็นจริง ⇒ ∀<var>x</var>∃<var>y</var>[<var>P</var>] จริงด้วย (แต่ขากลับไม่จำเป็นต้องจริง)</span>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;