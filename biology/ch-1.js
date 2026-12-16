// ==================== CHAPTER 1: BIOLOGY STUDY (PLUG-AND-PLAY MODULE) ====================
const CH1_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch1">
  <a href="#sec-ch1-life" onclick="closeSidebarMobile()">1.1 ธรรมชาติของสิ่งมีชีวิตและชีวจริยธรรม</a>
  <a href="#sec-ch1-method" onclick="closeSidebarMobile()">1.2 วิธีการทางวิทยาศาสตร์</a>
  <a href="#sec-ch1-stem" onclick="closeSidebarMobile()">1.3 สะเต็มศึกษาและออกแบบเชิงวิศวกรรม</a>
  <a href="#sec-ch1-lab" onclick="closeSidebarMobile()">1.4 แล็บจำลอง: วิเคราะห์ตัวแปรการทดลอง</a>
</nav>
`;

const CH1_HTML = `
<!-- ==================== CHAPTER 1: การศึกษาชีววิทยา ==================== -->
<div id="view-ch1" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">ชีววิทยา ม.4 เล่ม 1 • บทที่ 1</span>
    <h2>การศึกษาชีววิทยา (Biology Study)</h2>
    <p>สรุปภาพรวมลักษณะเฉพาะของสิ่งมีชีวิต แขนงวิชาทางชีววิทยา ชีวจริยธรรม วิธีการทางวิทยาศาสตร์ และกระบวนการออกแบบเชิงวิศวกรรม (STEM) ตามหลักสูตร สสวท. พร้อมจุดเน้นข้อสอบ A-Level</p>
  </section>

  <!-- SECTION 1.1: NATURE OF LIFE & BIOETHICS -->
  <section class="card" id="sec-ch1-life">
    <div class="section-title">
      <div class="section-num">1.1</div>
      <h3>ธรรมชาติของสิ่งมีชีวิต แขนงวิชา และชีวจริยธรรม</h3>
    </div>

    <p><strong>ชีววิทยา (Biology)</strong> มาจากภาษากรีก <em>bios</em> (ชีวิต) + <em>logos</em> (ความคิดและเหตุผล) เป็นการศึกษาเกี่ยวกับสิ่งมีชีวิตทั้งด้านความรู้ (Knowledge) และกระบวนการค้นหาความรู้ (Process) โดยสิ่งมีชีวิตทุกชนิดต้องมี<strong>ลักษณะเฉพาะสำคัญ 5 ประการ</strong> ดังนี้</p>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:24%;">ลักษณะเฉพาะ</th>
            <th style="width:46%;">สาระสำคัญและกลไก</th>
            <th style="width:30%;">ตัวอย่างตามหนังสือ สสวท.</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. เมแทบอลิซึม</strong><br><span class="pill green">Metabolic process</span></td>
            <td>การได้รับสารอาหาร การเปลี่ยนสารอาหารเป็นพลังงาน และการกำจัดของเสียจากการเมแทบอลิซึม (<strong>Excretion</strong> เช่น ปัสสาวะ; ส่วนกากอาหารที่ย่อยไม่ได้ไม่จัดเป็น Excretion)</td>
            <td>พืชสังเคราะห์ด้วยแสง, เห็ดราปล่อยเอนไซม์ย่อยนอกเซลล์แล้วดูดซึม, สัตว์กินอาหาร</td>
          </tr>
          <tr>
            <td><strong>2. การสืบพันธุ์และเจริญเติบโต</strong><br><span class="pill green">Generative process</span></td>
            <td><strong>สืบพันธุ์:</strong> เพิ่มจำนวนสปีชีส์เดียวกัน ถ่ายทอดยีน<br><strong>เจริญเติบโต:</strong> เพิ่มจำนวน/ขนาดเซลล์ และเปลี่ยนแปลงรูปร่างหน้าที่ (Differentiation) มีอายุขัย (Life span) และขนาดจำกัด</td>
            <td>ดาวทะเลขาด 2 ส่วนงอกเป็น 2 ตัว (สืบพันธุ์), เต่ากาลาปากอสอายุสูงสุด 152 ปี, มนุษย์ 120 ปี, หนู 3 ปี</td>
          </tr>
          <tr>
            <td><strong>3. การตอบสนองต่อสิ่งเร้า</strong><br><span class="pill blue">Responsive process</span></td>
            <td>รับ<strong>สิ่งเร้า (Stimulus)</strong> ภายนอก/ภายใน แล้วแสดง<strong>การตอบสนอง (Response)</strong> เพื่อความอยู่รอด</td>
            <td>มือเกาะ (Tendril) ของพืชเลื้อย, ดอกทานตะวันหันหาแสง, ใบพืชวงศ์ถั่วหุบตอนเย็น, ไส้เดือนหนีแสง/แอมโมเนีย</td>
          </tr>
          <tr>
            <td><strong>4. การรักษาดุลยภาพ</strong><br><span class="pill amber">Regulating / Homeostasis</span></td>
            <td>ควบคุมสภาพแวดล้อมภายในร่างกายให้คงที่ (น้ำ อุณหภูมิ pH) เพื่อให้ระบบต่างๆ ทำงานได้ปกติ</td>
            <td>พารามีเซียมใช้ <strong>Contractile vacuole</strong> บีบน้ำส่วนเกินออก, ปลาขยับแผ่นปิดเหงือกตามอุณหภูมิ, คนคุมอุณหภูมิ ~37 °C</td>
          </tr>
          <tr>
            <td><strong>5. การจัดระบบ</strong><br><span class="pill purple">Organization</span></td>
            <td>จัดระบบการทำงานอย่างเป็นลำดับขั้น ตั้งแต่ออร์แกเนลล์ภายในเซลล์เดียว ไปจนถึงร่างกายสิ่งมีชีวิตหลายเซลล์</td>
            <td>เซลล์ → เนื้อเยื่อ → อวัยวะ → ระบบอวัยวะ → ร่างกายสิ่งมีชีวิต</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- SVG Diagram: Levels of Biological Organization -->
    <div class="svg-stage">
      <svg viewBox="0 0 760 135" width="100%" height="auto" style="min-width:600px; font-family:'IBM Plex Sans Thai',sans-serif;" role="img" aria-label="แผนผังการจัดระบบภายในร่างกายสิ่งมีชีวิต">
        <rect x="4" y="4" width="752" height="127" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="380" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">ลำดับการจัดระบบภายในร่างกายสิ่งมีชีวิตหลายเซลล์ (Organization)</text>

        <g transform="translate(20,44)">
          <rect x="0" y="0" width="122" height="66" rx="10" fill="#dff4df" stroke="#288028" stroke-width="1.8"/>
          <text x="61" y="27" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b5b1b">1. เซลล์ (Cell)</text>
          <text x="61" y="46" text-anchor="middle" font-size="10.5" fill="#334155">หน่วยเล็กที่สุดของชีวิต</text>
          <text x="61" y="59" text-anchor="middle" font-size="10" fill="#475569">เช่น เซลล์กล้ามเนื้อ</text>
        </g>
        <path d="M146 77 L166 77" stroke="#288028" stroke-width="2.2"/><polygon points="168,77 160,72 160,82" fill="#288028"/>

        <g transform="translate(170,44)">
          <rect x="0" y="0" width="124" height="66" rx="10" fill="#dff4df" stroke="#288028" stroke-width="1.8"/>
          <text x="62" y="27" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b5b1b">2. เนื้อเยื่อ (Tissue)</text>
          <text x="62" y="46" text-anchor="middle" font-size="10.5" fill="#334155">กลุ่มเซลล์ทำหน้าที่ร่วมกัน</text>
          <text x="62" y="59" text-anchor="middle" font-size="10" fill="#475569">เช่น เนื้อเยื่อกล้ามเนื้อ</text>
        </g>
        <path d="M298 77 L318 77" stroke="#288028" stroke-width="2.2"/><polygon points="320,77 312,72 312,82" fill="#288028"/>

        <g transform="translate(322,44)">
          <rect x="0" y="0" width="122" height="66" rx="10" fill="#dff4df" stroke="#288028" stroke-width="1.8"/>
          <text x="61" y="27" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b5b1b">3. อวัยวะ (Organ)</text>
          <text x="61" y="46" text-anchor="middle" font-size="10.5" fill="#334155">หลายเนื้อเยื่อประสานงาน</text>
          <text x="61" y="59" text-anchor="middle" font-size="10" fill="#475569">เช่น กระเพาะอาหาร หัวใจ</text>
        </g>
        <path d="M448 77 L468 77" stroke="#288028" stroke-width="2.2"/><polygon points="470,77 462,72 462,82" fill="#288028"/>

        <g transform="translate(472,44)">
          <rect x="0" y="0" width="132" height="66" rx="10" fill="#dff4df" stroke="#288028" stroke-width="1.8"/>
          <text x="66" y="27" text-anchor="middle" font-size="12" font-weight="700" fill="#1b5b1b">4. ระบบอวัยวะ</text>
          <text x="66" y="46" text-anchor="middle" font-size="10.5" fill="#334155">(Organ System)</text>
          <text x="66" y="59" text-anchor="middle" font-size="10" fill="#475569">เช่น ระบบย่อยอาหาร</text>
        </g>
        <path d="M608 77 L628 77" stroke="#288028" stroke-width="2.2"/><polygon points="630,77 622,72 622,82" fill="#288028"/>

        <g transform="translate(632,44)">
          <rect x="0" y="0" width="108" height="66" rx="10" fill="#288028"/>
          <text x="54" y="27" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">5. สิ่งมีชีวิต</text>
          <text x="54" y="46" text-anchor="middle" font-size="10.5" fill="#dcfce7">(Organism)</text>
          <text x="54" y="59" text-anchor="middle" font-size="10" fill="#bbf7d0">ดำรงชีวิตสมบูรณ์</text>
        </g>
      </svg>
    </div>

    <!-- Real Images from Textbook (Type 2) -->
    <div class="bio-figure-grid">
      <figure class="bio-figure compact">
        <div class="bio-img-wrap">
          <img src="images/ch1/lichen-coral.webp" alt="ไลเคนและปะการัง ตัวอย่างสิ่งมีชีวิตที่สังเกตการเคลื่อนไหวได้ยาก" loading="lazy" onerror="handleBioImgError(this)" />
        </div>
        <figcaption><strong>ภาพที่ 1.1 (รูป 1.1 ในหนังสือ):</strong> ก. ไลเคน (รา + สาหร่าย/ไซยาโนแบคทีเรีย) และ ข. ปะการัง เป็นสิ่งมีชีวิตที่เกาะอยู่กับที่ จึงต้องใช้เกณฑ์ลักษณะเฉพาะ 5 ประการในการจำแนก</figcaption>
      </figure>

      <figure class="bio-figure compact">
        <div class="bio-img-wrap">
          <img src="images/ch1/paramecium-contractile-vacuole.webp" alt="คอนแทร็กไทล์แวคิวโอลของพารามีเซียม" loading="lazy" onerror="handleBioImgError(this)" />
        </div>
        <figcaption><strong>ภาพที่ 1.2 (รูป 1.3 ในหนังสือ):</strong> คอนแทร็กไทล์แวคิวโอล (Contractile vacuole) ของพารามีเซียม ทำหน้าที่รวบรวมและบีบน้ำส่วนเกินออกนอกเซลล์เพื่อรักษาดุลยภาพ (Homeostasis)</figcaption>
      </figure>
    </div>

    <div class="callout alevel">
      <span class="alevel-badge">จุดเน้น A-Level</span>
      <strong>จุดหลอกที่ออกสอบบ่อย:</strong>
      <ul style="margin-bottom:0;">
        <li><strong>ไวรัส (Virus)</strong> อยู่นอกเซลล์เจ้าบ้านไม่เกิดเมแทบอลิซึมและเพิ่มจำนวนเองไม่ได้ จึง<strong>ไม่จัดเป็นสิ่งมีชีวิตที่สมบูรณ์</strong> (เป็นเพียงอนุภาคทางชีวภาพ)</li>
        <li><strong>การงอกใหม่ (Regeneration):</strong> ถ้าขาดแล้วเพิ่มจำนวนตัวใหม่ (เช่น ดาวทะเลขาดเป็น 2 ส่วน, พลานาเรีย) = <strong>การสืบพันธุ์แบบไม่อาศัยเพศ</strong> แต่ถ้าแค่ซ่อมแซมส่วนที่ขาด (เช่น หางจิ้งจกขาด, แขนดาวทะเลขาด 1 แฉก) = <strong>การเจริญเติบโต/ซ่อมแซมเนื้อเยื่อ</strong> (ไม่เพิ่มจำนวน)</li>
        <li><strong>กลุ่มอายุพืช:</strong> Ephemeral (ช่วงอายุสั้นมาก เช่น บานชื่น แตง) • Annual (ปีเดียว เช่น ข้าว อ้อย) • Biennial (สองปี มีลำต้นใต้ดิน เช่น หอม กระเทียม) • Perennial (หลายปี เช่น มะม่วง สัก; ไผ่/ลานออกดอกครั้งเดียวแล้วตาย)</li>
      </ul>
    </div>

    <!-- 2-Column Summary Cards -->
    <div class="grid-2">
      <div class="mini-card">
        <h5>📚 แขนงวิชาสำคัญทางชีววิทยา (รูป 1.5)</h5>
        <ul>
          <li><strong>จำแนกตามกลุ่มสิ่งมีชีวิต:</strong> สัตววิทยา (Zoology), พฤกษศาสตร์ (Botany), จุลชีววิทยา (Microbiology), กีฏวิทยา (Entomology - แมลง), ปรสิตวิทยา (Parasitology)</li>
          <li><strong>จำแนกตามโครงสร้างและหน้าที่:</strong> สัณฐานวิทยา (Morphology - รูปร่างภายนอก), กายวิภาคศาสตร์ (Anatomy - โครงสร้างภายใน), สรีรวิทยา (Physiology - การทำงานของระบบอวัยวะ), วิทยาเซลล์ (Cytology), วิทยาเอ็มบริโอ (Embryology)</li>
          <li><strong>จำแนกตามระดับโมเลกุลและระบบ:</strong> ชีวเคมี (Biochemistry), พันธุศาสตร์ (Genetics), นิเวศวิทยา (Ecology), วิวัฒนาการ (Evolution), พฤติกรรมศาสตร์ (Ethology)</li>
        </ul>
      </div>

      <div class="mini-card">
        <h5>⚖️ ชีววิทยากับการดำรงชีวิต &amp; ชีวจริยธรรม (Bioethics)</h5>
        <ul>
          <li><strong>การประยุกต์ใช้:</strong> พันธุวิศวกรรมตัดต่อยีนให้แบคทีเรียสร้าง<strong>อินซูลิน</strong>และ<strong>โกรทฮอร์โมน (GH)</strong>, ยีนบำบัด, โครงการพระราชดำริปลูก<strong>หญ้าแฝก</strong>ป้องกันการพังทลายของดิน</li>
          <li><strong>ประเด็นชีวจริยธรรม:</strong> การใช้สารเร่งเนื้อแดง/ฟอร์มาลิน/บอแรกซ์ในอาหาร, การโคลนมนุษย์, อาวุธชีวภาพ, การซื้อขายอวัยวะ</li>
          <li><strong>จรรยาบรรณการใช้สัตว์ทดลอง 5 ข้อ (วช.):</strong> (1) ใช้เมื่อจำเป็นและไม่มีวิธีอื่นทดแทน (2) ใช้จำนวนน้อยที่สุดแต่แม่นยำ (3) ไม่ขัดต่อกฎหมายอนุรักษ์สัตว์ป่า (4) ปฏิบัติอย่างเมตตา ลดความเจ็บปวด/เครียด (5) บันทึกข้อมูลเปิดเผยครบถ้วน</li>
        </ul>
      </div>
    </div>
  </section>

  <!-- SECTION 1.2: SCIENTIFIC METHOD -->
  <section class="card" id="sec-ch1-method">
    <div class="section-title">
      <div class="section-num">1.2</div>
      <h3>วิธีการทางวิทยาศาสตร์และธรรมชาติของความรู้ชีววิทยา</h3>
    </div>

    <p>การศึกษาทางวิทยาศาสตร์เริ่มจากความช่างสังเกตและตั้งคำถามอย่างเป็นระบบ ผ่านกระบวนการ<strong>วิธีการทางวิทยาศาสตร์ (Scientific Method)</strong> ดังแผนผังต่อไปนี้</p>

    <!-- SVG Flowchart: Scientific Method -->
    <div class="svg-stage">
      <svg viewBox="0 0 760 225" width="100%" height="auto" style="min-width:600px; font-family:'IBM Plex Sans Thai',sans-serif;" role="img" aria-label="แผนผังขั้นตอนวิธีการทางวิทยาศาสตร์">
        <rect x="4" y="4" width="752" height="217" rx="10" fill="#ffffff" stroke="#d7e7d7"/>

        <!-- Step 1 -->
        <rect x="26" y="22" width="195" height="44" rx="9" fill="#dff4df" stroke="#288028" stroke-width="1.8"/>
        <text x="123" y="41" text-anchor="middle" font-size="12" font-weight="700" fill="#1b5b1b">1. การสังเกต (Observation)</text>
        <text x="123" y="57" text-anchor="middle" font-size="10" fill="#334155">ใช้ประสาทสัมผัส/เครื่องมือเก็บข้อเท็จจริง</text>

        <path d="M225 44 L275 44" stroke="#288028" stroke-width="2.2"/><polygon points="278,44 269,39 269,49" fill="#288028"/>

        <!-- Step 2 -->
        <rect x="282" y="22" width="210" height="44" rx="9" fill="#dff4df" stroke="#288028" stroke-width="1.8"/>
        <text x="387" y="41" text-anchor="middle" font-size="12" font-weight="700" fill="#1b5b1b">2. การตั้งปัญหา/คำถาม (Problem)</text>
        <text x="387" y="57" text-anchor="middle" font-size="10" fill="#334155">ระบุข้อสงสัยให้ชัดเจนและตรวจสอบได้</text>

        <path d="M387 68 L387 92" stroke="#288028" stroke-width="2.2"/><polygon points="387,95 382,86 392,86" fill="#288028"/>

        <!-- Step 3 -->
        <rect x="262" y="98" width="250" height="46" rx="9" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
        <text x="387" y="117" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">3. การตั้งสมมติฐาน (Hypothesis)</text>
        <text x="387" y="134" text-anchor="middle" font-size="10.5" fill="#78350f">คาดคะเนคำตอบล่วงหน้า: “ถ้า... ดังนั้น...”</text>

        <!-- Branch to Step 4 -->
        <path d="M515 121 L552 121" stroke="#288028" stroke-width="2.2"/><polygon points="555,121 546,116 546,126" fill="#288028"/>

        <!-- Step 4 -->
        <rect x="558" y="84" width="178" height="74" rx="9" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.8"/>
        <text x="647" y="104" text-anchor="middle" font-size="11.5" font-weight="700" fill="#075985">4. ตรวจสอบสมมติฐาน</text>
        <text x="647" y="121" text-anchor="middle" font-size="10" fill="#0c4a6e">• กลุ่มทดลอง (Experimental)</text>
        <text x="647" y="136" text-anchor="middle" font-size="10" fill="#0c4a6e">• กลุ่มควบคุม (Control)</text>
        <text x="647" y="150" text-anchor="middle" font-size="9.5" fill="#0369a1">ควบคุมตัวแปร &amp; ทำซ้ำ</text>

        <!-- Step 5 & 6 -->
        <path d="M558 148 L512 178" stroke="#288028" stroke-width="2.2"/><polygon points="509,180 519,179 514,171" fill="#288028"/>

        <rect x="275" y="164" width="232" height="44" rx="9" fill="#dff4df" stroke="#288028" stroke-width="1.8"/>
        <text x="391" y="183" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1b5b1b">5. รวบรวมและวิเคราะห์ข้อมูล</text>
        <text x="391" y="199" text-anchor="middle" font-size="10" fill="#334155">จัดทำตาราง กราฟ เปรียบเทียบผลเชิงปริมาณ/คุณภาพ</text>

        <path d="M271 186 L232 186" stroke="#288028" stroke-width="2.2"/><polygon points="229,186 238,181 238,191" fill="#288028"/>

        <rect x="26" y="164" width="200" height="44" rx="9" fill="#288028"/>
        <text x="126" y="183" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">6. การสรุปผล (Conclusion)</text>
        <text x="126" y="199" text-anchor="middle" font-size="10" fill="#dcfce7">ยอมรับหรือปฏิเสธสมมติฐานที่ตั้งไว้</text>
      </svg>
    </div>

    <!-- Comparison Table: Variables & Groups -->
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:24%;">องค์ประกอบการทดลอง</th>
            <th style="width:42%;">ความหมายและหลักการกำหนด</th>
            <th style="width:34%;">ตัวอย่าง: ทดสอบความเข้มข้นน้ำตาลต่อยีสต์</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ตัวแปรต้น (Independent)</strong></td>
            <td>สิ่งที่ผู้ทดลองจัดให้<strong>แตกต่างกัน</strong>เพื่อศึกษาผลที่เกิดขึ้น</td>
            <td>ความเข้มข้นของสารละลายน้ำตาล (3%, 4%, 5%, 6%, 7%, 8%)</td>
          </tr>
          <tr>
            <td><strong>ตัวแปรตาม (Dependent)</strong></td>
            <td>ผลที่เกิดขึ้นจากการเปลี่ยนแปลงของตัวแปรต้น (สิ่งที่ต้องวัดผล)</td>
            <td>ปริมาตรแก๊ส CO<sub>2</sub> (mL) ที่เกิดจากการสลายน้ำตาลของยีสต์</td>
          </tr>
          <tr>
            <td><strong>ตัวแปรควบคุม (Controlled)</strong></td>
            <td>ปัจจัยอื่นๆ ที่อาจมีผลต่อการทดลอง จึงต้องจัดให้<strong>เหมือนกันทุกชุด</strong></td>
            <td>ปริมาตรน้ำสับปะรด (40 mL), มวลยีสต์ (2.5 g), เวลา (5 นาที), อุณหภูมิ</td>
          </tr>
          <tr>
            <td><strong>กลุ่มทดลอง vs กลุ่มควบคุม</strong></td>
            <td><strong>กลุ่มทดลอง:</strong> ได้รับปัจจัยที่ต้องการศึกษา<br><strong>กลุ่มควบคุม:</strong> จัดสภาพเหมือนกลุ่มทดลองทุกอย่าง ยกเว้นไม่ได้รับปัจจัยที่ศึกษา (ใช้เป็นฐานเปรียบเทียบ)</td>
            <td>กรณีศึกษา <em>H. pylori</em> ของ Marshall: กลุ่มควบคุมได้รับยาลดกรด + <strong>ยาหลอก (Placebo)</strong> ส่วนกลุ่มทดลองได้รับยาปฏิชีวนะฆ่าเชื้อ</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Real Image: Fleming's Penicillium clear zone -->
    <figure class="bio-figure compact">
      <div class="bio-img-wrap">
        <img src="images/ch1/penicillium-clear-zone.webp" alt="เชื้อราเพนิซิลเลียมในจานเพาะเชื้อและบริเวณ clear zone" loading="lazy" onerror="handleBioImgError(this)" />
      </div>
      <figcaption><strong>ภาพที่ 1.3 (รูป 1.8 ในหนังสือ):</strong> ก. เชื้อรา <em>Penicillium</em> sp. ในจานเพาะเชื้อ และ ข. บริเวณ <strong>clear zone</strong> ที่แบคทีเรียไม่เจริญรอบเชื้อรา ซึ่งนำไปสู่การตั้งคำถามของ อเล็กซานเดอร์ เฟลมิง และการค้นพบยาปฏิชีวนะเพนิซิลลิน</figcaption>
    </figure>

    <!-- Comparison Table: Hypothesis vs Theory vs Law -->
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:22%;">ประเภทข้อความรู้</th>
            <th style="width:48%;">คำอธิบายทางวิทยาศาสตร์</th>
            <th style="width:30%;">ตัวอย่างทางชีววิทยา</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>สมมติฐาน (Hypothesis)</strong></td>
            <td>คำตอบที่คาดคะเนไว้ล่วงหน้าก่อนการทดลอง ยังไม่ได้รับการพิสูจน์อย่างกว้างขวาง อาจถูกหรือผิดก็ได้</td>
            <td>“ถ้าความเข้มข้นน้ำตาลมีผลต่อยีสต์ ดังนั้นอัตราการเกิด CO<sub>2</sub> จะต่างกัน”</td>
          </tr>
          <tr>
            <td><strong>ทฤษฎี (Theory)</strong></td>
            <td>สมมติฐานที่ผ่านการทดสอบซ้ำหลายครั้งจากนักวิทยาศาสตร์หลายคนจนได้ผลสอดคล้องกัน สามารถอธิบายและทำนายปรากฏการณ์ได้กว้างขวาง (เปลี่ยนแปลงได้หากมีหลักฐานใหม่)</td>
            <td>ทฤษฎีเซลล์ (Cell Theory), ทฤษฎีการคัดเลือกโดยธรรมชาติของดาร์วิน</td>
          </tr>
          <tr>
            <td><strong>กฎ (Law)</strong></td>
            <td>ความจริงพื้นฐานที่เกิดขึ้นตามธรรมชาติเสมอเมื่ออยู่ในเงื่อนไขเดียวกัน มักบอกความสัมพันธ์เชิงรูปแบบที่แน่นอน</td>
            <td>กฎการแยกและกฎการรวมกลุ่มอย่างอิสระของเมนเดล (Mendel's Laws)</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 1.3: STEM & ENGINEERING DESIGN PROCESS -->
  <section class="card" id="sec-ch1-stem">
    <div class="section-title">
      <div class="section-num">1.3</div>
      <h3>สะเต็มศึกษา (STEM) และกระบวนการออกแบบเชิงวิศวกรรม</h3>
    </div>

    <div class="grid-2">
      <div class="mini-card">
        <h5>🧩 สะเต็มศึกษา (STEM Education)</h5>
        <p>แนวทางการเรียนรู้ที่บูรณาการ 4 ศาสตร์เพื่อสร้างนวัตกรรมหรือแก้ปัญหาในชีวิตจริง:</p>
        <ul>
          <li><strong>S (Science):</strong> วิทยาศาสตร์ (เช่น การถ่ายโอนความร้อน, ปัจจัยการงอกของเมล็ด)</li>
          <li><strong>T (Technology):</strong> เทคโนโลยีและเครื่องมือที่มนุษย์สร้างขึ้นเพื่ออำนวยความสะดวก</li>
          <li><strong>E (Engineering):</strong> กระบวนการออกแบบเชิงวิศวกรรม (เช่น ออกแบบลายสานกระติบข้าว, ออกแบบระบบรดน้ำถั่วงอกอัตโนมัติ)</li>
          <li><strong>M (Mathematics):</strong> คณิตศาสตร์ (เช่น การคำนวณพื้นที่ผิว ปริมาตร ต้นทุน และกำไร)</li>
        </ul>
      </div>

      <div class="mini-card">
        <h5>⚙️ กระบวนการออกแบบเชิงวิศวกรรม 6 ขั้นตอน (รูป 1.11)</h5>
        <ol style="margin-bottom:0;">
          <li><strong>ระบุปัญหา (Problem identification):</strong> วิเคราะห์เงื่อนไข ข้อจำกัด และขอบเขตปัญหา</li>
          <li><strong>รวบรวมข้อมูลและแนวคิด (Related information search):</strong> สืบค้นความรู้ S-T-M ที่เกี่ยวข้อง</li>
          <li><strong>ออกแบบวิธีการแก้ปัญหา (Solution design):</strong> ร่างแบบชิ้นงาน/วิธีการภายใต้ทรัพยากรที่มี</li>
          <li><strong>วางแผนและดำเนินการแก้ปัญหา (Planning &amp; development):</strong> ลงมือสร้างชิ้นงานตามลำดับขั้น</li>
          <li><strong>ทดสอบ ประเมินผล และปรับปรุงแก้ไข (Testing &amp; improvement):</strong> ทดสอบประสิทธิภาพและแก้ไขจุดบกพร่อง</li>
          <li><strong>นำเสนอวิธีการหรือชิ้นงาน (Presentation):</strong> ถ่ายทอดแนวคิดและผลลัพธ์ให้ผู้อื่นเข้าใจ</li>
        </ol>
      </div>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:22%;">ประเด็นเปรียบเทียบ</th>
            <th style="width:39%;">วิธีการทางวิทยาศาสตร์ (Scientific Method)</th>
            <th style="width:39%;">กระบวนการออกแบบเชิงวิศวกรรม (Engineering Design)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>จุดเริ่มต้นและเป้าหมาย</strong></td>
            <td>เริ่มจาก<strong>ความสงสัยในปรากฏการณ์ธรรมชาติ</strong> เพื่อค้นหาคำตอบ/ความจริงทางวิทยาศาสตร์</td>
            <td>เริ่มจาก<strong>ปัญหาหรือความต้องการในชีวิตประจำวัน</strong> เพื่อสร้างชิ้นงานหรือวิธีการแก้ปัญหา</td>
          </tr>
          <tr>
            <td><strong>หัวใจของกระบวนการ</strong></td>
            <td>ตั้งสมมติฐานและออกแบบ<strong>การทดลองที่มีการควบคุมตัวแปร</strong>เพื่อพิสูจน์สมมติฐาน</td>
            <td>ออกแบบ<strong>ต้นแบบ (Prototype)</strong> ทดสอบประสิทธิภาพ และปรับปรุงแก้ไขภายใต้ข้อจำกัด</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- SECTION 1.4: INTERACTIVE LAB 1 -->
  <section class="card" id="sec-ch1-lab">
    <div class="section-title">
      <div class="section-num">1.4</div>
      <h3>แล็บจำลอง: วิเคราะห์ตัวแปรและผลข้อมูลการทดลองชีววิทยา</h3>
    </div>

    <p>เลือกสถานการณ์การทดลองจากหนังสือเรียน สสวท. บทที่ 1 เพื่อสำรวจกราฟผลการทดลอง และทดสอบความเข้าใจเรื่อง<strong>ตัวแปรต้น ตัวแปรตาม และกลุ่มควบคุม</strong>:</p>

    <div class="sim-panel">
      <div class="tool-title">🔬 Interactive Lab 1: ห้องปฏิบัติการวิเคราะห์การออกแบบการทดลอง (A-Level)</div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;" id="ch1LabTabs">
        <button class="btn-sm outline active" type="button" data-exp="yeast" onclick="selectCh1Experiment('yeast')">1. การสลายน้ำตาลของยีสต์ (ตาราง 1.2)</button>
        <button class="btn-sm outline" type="button" data-exp="hpylori" onclick="selectCh1Experiment('hpylori')">2. แบคทีเรีย H. pylori กับแผลกระเพาะ (กิจกรรม 1.8)</button>
        <button class="btn-sm outline" type="button" data-exp="fish" onclick="selectCh1Experiment('fish')">3. อุณหภูมิกับดุลยภาพของปลา (หน้า 13)</button>
      </div>

      <div class="svg-stage" id="ch1LabStage"></div>

      <div class="controls-grid-spacious" style="margin-bottom:12px;">
        <div class="control-group">
          <div class="field" style="margin:0;">
            <label for="ch1QuizChoice">ลองระบุ “ตัวแปรต้น (Independent Variable)” ของการทดลองนี้:</label>
            <select id="ch1QuizChoice" onchange="checkCh1LabQuiz()">
              <option value="">-- เลือกคำตอบเพื่อตรวจเช็ก --</option>
            </select>
          </div>
        </div>
      </div>

      <div class="reading-box" id="ch1LabReading"></div>
    </div>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== INTERACTIVE LAB 1 ENGINE ====================
const CH1_EXPERIMENTS = {
  yeast: {
    title: 'การสลายน้ำตาลในน้ำสับปะรดของยีสต์ (ตาราง 1.2 หน้า 31)',
    hypothesis: 'ถ้าความเข้มข้นของน้ำตาลในน้ำสับปะรดมีผลต่อการสลายน้ำตาลของยีสต์ ดังนั้นปริมาตรแก๊ส CO₂ ที่เกิดขึ้นจะแตกต่างกัน',
    indepVar: 'ความเข้มข้นของสารละลายน้ำตาลที่เติม (3% – 8%)',
    depVar: 'ปริมาตรแก๊สคาร์บอนไดออกไซด์ (CO₂) เฉลี่ยที่เกิดขึ้นในเวลา 5 นาที (mL)',
    ctrlVar: 'ปริมาตรน้ำสับปะรด (40 mL), ปริมาณยีสต์ (2.5 g), ขนาดขวด และระยะเวลาจับแก๊ส (5 นาที)',
    summary: 'เมื่อเพิ่มความเข้มข้นน้ำตาลจาก 3% เป็น 7% ปริมาตรแก๊ส CO₂ เฉลี่ยเพิ่มขึ้นจาก 3.17 mL เป็น 4.30 mL และเริ่มคงที่ที่ 7%–8% (4.30 mL) แสดงว่าความเข้มข้นน้ำตาลมีผลต่ออัตราการสลายน้ำตาลของยีสต์จนถึงจุดอิ่มตัว',
    quizOptions: [
      { value: 'sugar', text: 'ความเข้มข้นของสารละลายน้ำตาล (3% – 8%)', correct: true },
      { value: 'co2', text: 'ปริมาตรแก๊ส CO₂ (mL) ที่เกิดขึ้นในหลอดทดลอง', correct: false },
      { value: 'yeast_mass', text: 'มวลของยีสต์ 2.5 กรัม และปริมาตรน้ำสับปะรด 40 mL', correct: false }
    ],
    renderSvg: () => {
      const data = [
        { conc: '3%', val: 3.17 },
        { conc: '4%', val: 3.43 },
        { conc: '5%', val: 3.83 },
        { conc: '6%', val: 4.03 },
        { conc: '7%', val: 4.30 },
        { conc: '8%', val: 4.30 }
      ];
      const maxVal = 5.0;
      const baseLineY = 185;
      const chartH = 135;
      const bars = data.map((d, i) => {
        const x = 115 + i * 95;
        const barH = (d.val / maxVal) * chartH;
        const y = baseLineY - barH;
        const fill = d.val >= 4.3 ? '#1b5b1b' : '#288028';
        return `
          <rect x="${x}" y="${y.toFixed(1)}" width="48" height="${barH.toFixed(1)}" rx="6" fill="${fill}"/>
          <text x="${x + 24}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">${d.val.toFixed(2)}</text>
          <text x="${x + 24}" y="${baseLineY + 18}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">${d.conc}</text>
        `;
      }).join('');

      return `
        <svg viewBox="0 0 740 225" width="100%" height="auto" style="min-width:560px; font-family:'IBM Plex Sans Thai',sans-serif;">
          <rect x="4" y="4" width="732" height="217" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
          <text x="370" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">กราฟปริมาตรแก๊ส CO₂ เฉลี่ย (mL) ที่ความเข้มข้นน้ำตาลต่างๆ (ข้อมูลจริงจากตาราง 1.2)</text>
          <line x1="85" y1="45" x2="85" y2="${baseLineY}" stroke="#64748b" stroke-width="1.6"/>
          <line x1="85" y1="${baseLineY}" x2="695" y2="${baseLineY}" stroke="#64748b" stroke-width="1.6"/>
          <text x="76" y="${baseLineY + 4}" text-anchor="end" font-size="10.5" fill="#64748b">0</text>
          <text x="76" y="${baseLineY - (2.5 / maxVal) * chartH + 4}" text-anchor="end" font-size="10.5" fill="#64748b">2.5</text>
          <text x="76" y="${baseLineY - chartH + 4}" text-anchor="end" font-size="10.5" fill="#64748b">5.0</text>
          <line x1="85" y1="${baseLineY - (2.5 / maxVal) * chartH}" x2="695" y2="${baseLineY - (2.5 / maxVal) * chartH}" stroke="#e2e8f0" stroke-dasharray="4,3"/>
          <text x="26" y="120" text-anchor="middle" font-size="11" font-weight="600" fill="#334155" transform="rotate(-90 26 120)">ปริมาตร CO₂ (mL)</text>
          ${bars}
          <text x="390" y="216" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">ความเข้มข้นของน้ำตาลที่เติมในน้ำสับปะรด (%)</text>
        </svg>
      `;
    }
  },
  hpylori: {
    title: 'การทดสอบการรักษาแผลในลำไส้เล็กตอนต้นของ Barry Marshall (กิจกรรม 1.8 หน้า 35)',
    hypothesis: 'ถ้ารักษาผู้ป่วยโรคกระเพาะอาหารด้วยยาปฏิชีวนะซึ่งออกฤทธิ์ทำลายเชื้อแบคทีเรีย H. pylori ดังนั้นผู้ป่วยจะหายขาดจากโรค',
    indepVar: 'ชนิดของยาที่ผู้ป่วยได้รับ (ยาลดกรด/ยาเคลือบกระเพาะ/ยาปฏิชีวนะไทนิดาโซล)',
    depVar: 'การหายขาดและการไม่กลับมาเป็นซ้ำของแผลในทางเดินอาหาร (ตรวจซ้ำที่ 3, 6, 12 เดือน)',
    ctrlVar: 'กลุ่มผู้ป่วยที่มีแผลในลำไส้เล็กตอนต้นและมีเชื้อ H. pylori, ระยะเวลาให้ยา 8 สัปดาห์ และหยุดยา 2 สัปดาห์',
    summary: 'กลุ่มควบคุม (ยาลดกรด + ยาหลอก Placebo) ช่วยลดอาการชั่วคราวแต่โรคกลับมาเป็นซ้ำ ขณะที่กลุ่มทดลองที่ได้รับยาปฏิชีวนะกำจัด H. pylori หายขาดและไม่กลับมาเป็นโรคอีก พิสูจน์ว่า H. pylori เป็นสาเหตุสำคัญของโรค',
    quizOptions: [
      { value: 'drug', text: 'ชนิดของยาที่ให้ผู้ป่วยแต่ละกลุ่ม (ยาปฏิชีวนะ vs ยาหลอก/ยาลดกรด)', correct: true },
      { value: 'relapse', text: 'อัตราการหายขาดและการไม่กลับมาเป็นแผลซ้ำหลังหยุดยา', correct: false },
      { value: 'weeks', text: 'ระยะเวลาการรักษา 8 สัปดาห์เท่ากันทุกกลุ่ม', correct: false }
    ],
    renderSvg: () => {
      const groups = [
        { name: 'กลุ่มควบคุม', drugs: 'Cimetidine + ยาหลอก', outcome: 'เชื้อยังอยู่ → กลับมาเป็นซ้ำ', bg: '#fef2f2', border: '#dc2626', tag: '#b91c1c' },
        { name: 'กลุ่มทดลอง 1', drugs: 'Cimetidine + ยาปฏิชีวนะ', outcome: 'กำจัดเชื้อได้ → หายขาด', bg: '#dff4df', border: '#288028', tag: '#1b5b1b' },
        { name: 'กลุ่มทดลอง 2', drugs: 'ยาเคลือบ Bismuth + ยาหลอก', outcome: 'ยับยั้งบางส่วน → ยังเสี่ยงซ้ำ', bg: '#fef3c7', border: '#b45309', tag: '#92400e' },
        { name: 'กลุ่มทดลอง 3', drugs: 'Bismuth + ยาปฏิชีวนะ', outcome: 'ประสิทธิภาพดีที่สุด → หายขาด', bg: '#dcfce7', border: '#15803d', tag: '#14532d' }
      ];
      const boxes = groups.map((g, idx) => {
        const x = 18 + idx * 178;
        return `
          <g transform="translate(${x}, 46)">
            <rect x="0" y="0" width="166" height="148" rx="10" fill="${g.bg}" stroke="${g.border}" stroke-width="1.8"/>
            <text x="83" y="25" text-anchor="middle" font-size="12" font-weight="700" fill="${g.tag}">${g.name}</text>
            <line x1="14" y1="35" x2="152" y2="35" stroke="${g.border}" stroke-opacity="0.35"/>
            <text x="83" y="58" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">${g.drugs}</text>
            <rect x="12" y="80" width="142" height="52" rx="7" fill="#ffffff" stroke="${g.border}" stroke-opacity="0.45"/>
            <text x="83" y="103" text-anchor="middle" font-size="10" font-weight="700" fill="${g.tag}">ผลติดตาม 3–12 เดือน:</text>
            <text x="83" y="120" text-anchor="middle" font-size="9.8" fill="#1e293b">${g.outcome}</text>
          </g>
        `;
      }).join('');

      return `
        <svg viewBox="0 0 740 212" width="100%" height="auto" style="min-width:580px; font-family:'IBM Plex Sans Thai',sans-serif;">
          <rect x="4" y="4" width="732" height="204" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
          <text x="370" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">แผนผังเปรียบเทียบกลุ่มควบคุมและกลุ่มทดลองของ Barry Marshall (ผู้ป่วย 100 คน)</text>
          ${boxes}
        </svg>
      `;
    }
  },
  fish: {
    title: 'อุณหภูมิน้ำกับการรักษาดุลยภาพของปลาน้ำจืด (กิจกรรมเสนอแนะ หน้า 13)',
    hypothesis: 'ถ้าอุณหภูมิของน้ำเปลี่ยนแปลงไป อัตราการขยับแผ่นปิดเหงือก (Operculum) ของปลาต่อนาทีจะเปลี่ยนแปลงตามไปด้วย',
    indepVar: 'อุณหภูมิของน้ำในบีกเกอร์ (15 °C, 25 °C และ 40 °C)',
    depVar: 'อัตราการขยับแผ่นปิดเหงือก (Operculum) ของปลา (ครั้ง/นาที)',
    ctrlVar: 'ชนิดและขนาดของปลาน้ำจืด ปริมาตรน้ำ และเวลาพักปรับตัว 2 นาทีก่อนนับ',
    summary: 'ปลาเป็นสัตว์เลือดเย็น เมื่ออุณหภูมิน้ำสูงขึ้น เมแทบอลิซึมของปลาเพิ่มขึ้นและปริมาณแก๊ส O₂ ที่ละลายในน้ำลดลง ปลาจึงขยับแผ่นปิดเหงือกถี่ขึ้นเพื่อเพิ่มการแลกเปลี่ยนแก๊สและรักษาดุลยภาพ',
    quizOptions: [
      { value: 'temp', text: 'อุณหภูมิของน้ำที่ปรับเปลี่ยน (15 °C, 25 °C และ 40 °C)', correct: true },
      { value: 'operculum', text: 'จำนวนครั้งของการขยับแผ่นปิดเหงือกต่อนาที', correct: false },
      { value: 'species', text: 'ชนิดของปลาน้ำจืดมีเกล็ดที่ใช้ในการทดลอง', correct: false }
    ],
    renderSvg: () => {
      const stages = [
        { temp: '15 °C (น้ำเย็น)', rate: 'ขยับเหงือกช้าลง', note: 'เมแทบอลิซึมลดลง & O₂ ละลายน้ำสูง', x: 35, fill: '#e0f2fe', stroke: '#0284c7', txt: '#0369a1' },
        { temp: '25 °C (อุณหภูมิปกติ)', rate: 'ขยับเหงือกปกติ (ชุดฐาน)', note: 'สภาวะสมดุลมาตรฐานของปลา', x: 268, fill: '#dff4df', stroke: '#288028', txt: '#1b5b1b' },
        { temp: '40 °C (น้ำอุ่น)', rate: 'ขยับเหงือกถี่ขึ้นมาก', note: 'เมแทบอลิซึมสูง & O₂ ละลายน้ำลดลง', x: 501, fill: '#fef3c7', stroke: '#d97706', txt: '#b45309' }
      ];
      const cards = stages.map(s => `
        <g transform="translate(${s.x}, 48)">
          <rect x="0" y="0" width="204" height="138" rx="10" fill="${s.fill}" stroke="${s.stroke}" stroke-width="1.8"/>
          <text x="102" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="${s.txt}">${s.temp}</text>
          <rect x="14" y="42" width="176" height="44" rx="8" fill="#ffffff"/>
          <text x="102" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">${s.rate}</text>
          <text x="102" y="112" text-anchor="middle" font-size="10.2" fill="#334155">${s.note}</text>
        </g>
      `).join('');

      return `
        <svg viewBox="0 0 740 206" width="100%" height="auto" style="min-width:560px; font-family:'IBM Plex Sans Thai',sans-serif;">
          <rect x="4" y="4" width="732" height="198" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
          <text x="370" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">แนวโน้มการตอบสนองเพื่อรักษาดุลยภาพของปลาน้ำจืดเมื่ออุณหภูมิน้ำเปลี่ยน</text>
          ${cards}
        </svg>
      `;
    }
  }
};

let activeCh1ExpKey = 'yeast';

function selectCh1Experiment(key) {
  const exp = CH1_EXPERIMENTS[key];
  if (!exp) return;
  activeCh1ExpKey = key;

  document.querySelectorAll('#ch1LabTabs .btn-sm').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.exp === key);
  });

  const stage = document.getElementById('ch1LabStage');
  if (stage) stage.innerHTML = exp.renderSvg();

  const selectEl = document.getElementById('ch1QuizChoice');
  if (selectEl) {
    selectEl.innerHTML = `<option value="">-- เลือกคำตอบเพื่อตรวจเช็ก --</option>` +
      exp.quizOptions.map(opt => `<option value="${opt.value}">${opt.text}</option>`).join('');
  }

  renderCh1LabReading('');
}

function checkCh1LabQuiz() {
  const selectEl = document.getElementById('ch1QuizChoice');
  renderCh1LabReading(selectEl ? selectEl.value : '');
}

function renderCh1LabReading(selectedVal) {
  const exp = CH1_EXPERIMENTS[activeCh1ExpKey];
  const reading = document.getElementById('ch1LabReading');
  if (!exp || !reading) return;

  let quizBanner = '';
  if (selectedVal) {
    const picked = exp.quizOptions.find(o => o.value === selectedVal);
    if (picked && picked.correct) {
      quizBanner = `<div style="margin-bottom:8px;"><span class="highlight">✓ ถูกต้อง!</span> ตัวแปรต้น คือสิ่งที่ผู้ทดลองจงใจจัดให้แตกต่างกันเพื่อดูผล</div>`;
    } else {
      quizBanner = `<div style="margin-bottom:8px;"><span class="danger-txt">✕ ยังไม่ใช่ตัวแปรต้น</span> — ลองสังเกตปัจจัยที่ผู้ทดลอง “ตั้งใจเปลี่ยนค่า” ตั้งแต่เริ่มต้น</div>`;
    }
  }

  reading.innerHTML = `
    ${quizBanner}
    <div class="highlight">${exp.title}</div>
    <div><strong>สมมติฐาน:</strong> ${exp.hypothesis}</div>
    <div><strong>• ตัวแปรต้น:</strong> <span class="warn-txt">${exp.indepVar}</span></div>
    <div><strong>• ตัวแปรตาม:</strong> ${exp.depVar}</div>
    <div><strong>• ตัวแปรควบคุม:</strong> ${exp.ctrlVar}</div>
    <div class="sub">💡 สรุปผล: ${exp.summary}</div>
  `;
}

function initChapter1() {
  selectCh1Experiment('yeast');
}

registerChapter({
  id: 'ch1',
  subNavHtml: CH1_SUBNAV_HTML,
  contentHtml: CH1_HTML,
  init: initChapter1
});
