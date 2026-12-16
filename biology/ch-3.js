// ==================== CHAPTER 3: CELL AND CELL FUNCTION (PLUG-AND-PLAY MODULE) ====================
const CH3_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch3">
  <a href="#sec-ch3-microscope" onclick="closeSidebarMobile()">3.1 กล้องจุลทรรศน์และการศึกษาเซลล์</a>
  <a href="#sec-ch3-structure" onclick="closeSidebarMobile()">3.2 โครงสร้างเซลล์และออร์แกเนลล์</a>
  <a href="#sec-ch3-transport" onclick="closeSidebarMobile()">3.3 การลำเลียงสารเข้าและออกจากเซลล์</a>
  <a href="#sec-ch3-respiration" onclick="closeSidebarMobile()">3.4 การหายใจระดับเซลล์</a>
  <a href="#sec-ch3-division" onclick="closeSidebarMobile()">3.5 การแบ่งเซลล์ (ไมโทซิสและไมโอซิส)</a>
  <a href="#sec-ch3-lab" onclick="closeSidebarMobile()">3.6 แล็บจำลอง: ห้องปฏิบัติการเซลล์ครบวงจร</a>
</nav>
`;

const CH3_HTML = `
<!-- ==================== CHAPTER 3: เซลล์และการทำงานของเซลล์ ==================== -->
<div id="view-ch3" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">ชีววิทยา ม.4 เล่ม 1 • บทที่ 3</span>
    <h2>เซลล์และการทำงานของเซลล์ (Cell and Cell Function)</h2>
    <p>สรุปกล้องจุลทรรศน์ โครงสร้างเซลล์โพรแคริโอต–ยูแคริโอต ออร์แกเนลล์และระบบเยื่อหุ้มภายใน การลำเลียงสารผ่านเยื่อหุ้มเซลล์ การหายใจระดับเซลล์ และการแบ่งเซลล์แบบไมโทซิส–ไมโอซิส ตามหลักสูตร สสวท. พร้อมจุดเน้นข้อสอบ A-Level</p>
  </section>

  <!-- SECTION 3.1: MICROSCOPE -->
  <section class="card" id="sec-ch3-microscope">
    <div class="section-title">
      <div class="section-num">3.1</div>
      <h3>กล้องจุลทรรศน์ (Microscope) และทฤษฎีเซลล์</h3>
    </div>

    <p>การศึกษาเซลล์เริ่มต้นตั้งแต่โรเบิร์ต ฮุก (Robert Hooke) ส่องไม้คอร์กและตั้งชื่อว่า <strong>เซลล์ (Cell)</strong> จนนำไปสู่<strong>ทฤษฎีเซลล์ (Cell Theory)</strong> ที่พัฒนาโดยชไลเดน (Schleiden), ชวันน์ (Schwann) และเวอร์โชว์ (Virchow) ซึ่งมีใจความสำคัญ 3 ข้อคือ (1) สิ่งมีชีวิตทุกชนิดประกอบด้วยเซลล์ (2) เซลล์เป็นหน่วยพื้นฐานที่เล็กที่สุดของโครงสร้างและการทำงานของสิ่งมีชีวิต และ (3) เซลล์ใหม่เกิดจากการแบ่งตัวของเซลล์ที่มีอยู่เดิม</p>

    <!-- Real Image from Textbook: Compound Light Microscope -->
    <figure class="bio-figure compact">
      <div class="bio-img-wrap">
        <img src="images/ch3/compound-microscope.png" alt="ส่วนประกอบและหน้าที่ของกล้องจุลทรรศน์ใช้แสงเชิงประกอบ" loading="lazy" onerror="handleBioImgError(this)" />
      </div>
      <figcaption><strong>ภาพที่ 3.1:</strong> ส่วนประกอบของกล้องจุลทรรศน์ใช้แสงเชิงประกอบ (Compound light microscope) แสดงตำแหน่งเลนส์ใกล้ตา (Ocular lens), เลนส์ใกล้วัตถุ (Objective lens), แท่นวางวัตถุ, ไดอะแฟรม/คอนเดนเซอร์ และปุ่มปรับภาพหยาบ–ละเอียด</figcaption>
    </figure>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:24%;">ชนิดกล้องจุลทรรศน์</th>
            <th style="width:26%;">แหล่งกำเนิดแสง / ลำอนุภาค</th>
            <th style="width:24%;">ลักษณะภาพและตัวอย่าง</th>
            <th style="width:26%;">กำลังขยายและความละเอียด</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>แบบใช้แสงเชิงประกอบ</strong><br><span class="pill green">Compound LM</span></td>
            <td>แสงสว่างส่องผ่านวัตถุบางๆ (ผ่านเลนส์แก้ว 2 ชุด)</td>
            <td><strong>ภาพเสมือนหัวกลับ 2 มิติ</strong> ซ้ายเป็นขวา ศึกษาได้ทั้งเซลล์ที่มีชีวิตและไม่มีชีวิต</td>
            <td>กำลังขยายสูงสุด ~1,000–2,000 เท่า<br>ความละเอียด ~200 nm</td>
          </tr>
          <tr>
            <td><strong>แบบใช้แสงสเตอริโอ</strong><br><span class="pill blue">Stereo Microscope</span></td>
            <td>แสงสว่างสะท้อนจากผิววัตถุ (หรือส่องผ่าน)</td>
            <td><strong>ภาพเสมือนหัวตั้ง 3 มิติ</strong> ศึกษาวัตถุทึบแสงขนาดใหญ่ เช่น แมลง เกสรดอกไม้ การผ่าตัดเล็ก</td>
            <td>กำลังขยายต่ำ (~10–40 เท่า)<br>ระยะทำงานสูง สะดวกต่อการเขี่ย/ผ่า</td>
          </tr>
          <tr>
            <td><strong>อิเล็กตรอนแบบส่องผ่าน</strong><br><span class="pill purple">TEM</span></td>
            <td>ลำอิเล็กตรอนส่องผ่านชิ้นเนื้อเยื่อบางมาก (สุญญากาศ)</td>
            <td><strong>ภาพ 2 มิติ ขาว–ดำ</strong> แสดงรายละเอียด<strong>โครงสร้างภายใน</strong>เซลล์และออร์แกเนลล์ (ต้องเป็นเซลล์ตาย)</td>
            <td>กำลังขยายสูงสุด ~1,000,000 เท่า<br>ความละเอียดสูงมาก (~0.2 nm)</td>
          </tr>
          <tr>
            <td><strong>อิเล็กตรอนแบบส่องกราด</strong><br><span class="pill amber">SEM</span></td>
            <td>ลำอิเล็กตรอนกราดบนผิววัตถุที่เคลือบโลหะหนัก (เช่น ทองคำ)</td>
            <td><strong>ภาพ 3 มิติ ขาว–ดำ</strong> แสดงลักษณะ<strong>พื้นผิวภายนอก</strong>ของเซลล์ ละอองเรณู หรือจุลินทรีย์ (เซลล์ตาย)</td>
            <td>กำลังขยาย ~100,000–200,000 เท่า<br>ความละเอียด ~1–10 nm</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="callout alevel">
      <span class="alevel-badge">จุดเน้น A-Level</span>
      <strong>สูตรคำนวณและการปรับกล้องจุลทรรศน์ใช้แสงเชิงประกอบ:</strong>
      <ul style="margin-bottom:0;">
        <li><strong>กำลังขยายรวม:</strong> M<sub>รวม</sub> = กำลังขยายเลนส์ใกล้ตา × กำลังขยายเลนส์ใกล้วัตถุ และ <strong>ขนาดภาพ (I) = ขนาดวัตถุจริง (A) × M<sub>รวม</sub></strong> (จำหน่วย: 1 mm = 1,000 µm, 1 µm = 1,000 nm)</li>
        <li><strong>ขอบเขตภาพ (Field of View):</strong> เมื่อเปลี่ยนไปใช้เลนส์ใกล้วัตถุกำลังขยายสูงขึ้น → ภาพใหญ่ขึ้น แต่<strong>ขอบเขตภาพแคบลง</strong> (แปรผกผันกับกำลังขยาย) และ<strong>แสงสว่างลดลง</strong> จึงต้องเปิดไดอะแฟรมเพิ่ม และใช้เฉพาะ<strong>ปุ่มปรับภาพละเอียด</strong>เท่านั้นเพื่อกันเลนส์กระแทกสไลด์</li>
        <li><strong>ทิศทางภาพ:</strong> ภาพที่ได้เป็น<strong>ภาพหัวกลับและกลับซ้าย–ขวา</strong> (เช่น อักษร <code>p</code> จะเห็นเป็น <code>d</code>) หากต้องการเลื่อนวัตถุที่อยู่ด้านซ้ายบนให้มาอยู่กลางภาพ ต้องเลื่อนสไลด์ไปทาง<strong>ซ้ายบน</strong></li>
      </ul>
    </div>
  </section>

  <!-- SECTION 3.2: CELL STRUCTURE & ORGANELLES -->
  <section class="card" id="sec-ch3-structure">
    <div class="section-title">
      <div class="section-num">3.2</div>
      <h3>โครงสร้างของเซลล์: โพรแคริโอต ยูแคริโอต เยื่อหุ้มเซลล์ และออร์แกเนลล์</h3>
    </div>

    <p>สิ่งมีชีวิตทุกชนิดมีองค์ประกอบพื้นฐานร่วมกัน 4 ประการ ได้แก่ <strong>เยื่อหุ้มเซลล์ (Cell membrane), ไซโทซอล (Cytosol), สารพันธุกรรม (DNA) และไรโบโซม (Ribosome)</strong> โดยจำแนกเซลล์ตามการมีเยื่อหุ้มนิวเคลียสได้เป็นเซลล์โพรแคริโอตและเซลล์ยูแคริโอต</p>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:24%;">ข้อเปรียบเทียบ</th>
            <th style="width:26%;">เซลล์โพรแคริโอต (Prokaryote)</th>
            <th style="width:25%;">เซลล์พืช (Eukaryote)</th>
            <th style="width:25%;">เซลล์สัตว์ (Eukaryote)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>เยื่อหุ้มนิวเคลียส &amp; DNA</strong></td>
            <td><strong>ไม่มีเยื่อหุ้มนิวเคลียส</strong> DNA รูปวงแหวนอยู่ในบริเวณนิวคลีออยด์ (Nucleoid)</td>
            <td>มีเยื่อหุ้มนิวเคลียส 2 ชั้น DNA สายยาวพันรอบโปรตีนฮิสโทน</td>
            <td>มีเยื่อหุ้มนิวเคลียส 2 ชั้น DNA สายยาวพันรอบโปรตีนฮิสโทน</td>
          </tr>
          <tr>
            <td><strong>ผนังเซลล์ (Cell wall)</strong></td>
            <td>มี — ส่วนใหญ่เป็น<strong>เพปทิโดไกลแคน</strong> (แบคทีเรีย)</td>
            <td>มี — เป็น<strong>เซลลูโลส</strong> (มีช่อง<strong>พลาสโมเดสมาตา</strong>เชื่อมเซลล์)</td>
            <td><strong>ไม่มีผนังเซลล์</strong> (มีสารนอกเซลล์ ECM)</td>
          </tr>
          <tr>
            <td><strong>ออร์แกเนลล์ที่มีเยื่อหุ้ม</strong></td>
            <td><strong>ไม่มี</strong> (มีเฉพาะไรโบโซมขนาด 70S)</td>
            <td>มีครบ + <strong>คลอโรพลาสต์</strong> และ <strong>Central vacuole</strong> ขนาดใหญ่</td>
            <td>มีครบ + <strong>ไลโซโซม</strong> และ <strong>เซนทริโอล</strong> (พบในสัตว์และพืชชั้นต่ำ)</td>
          </tr>
          <tr>
            <td><strong>ตัวอย่างสิ่งมีชีวิต</strong></td>
            <td>แบคทีเรีย, ไซยาโนแบคทีเรีย, อาร์เคีย</td>
            <td>มอส เฟิร์น สน พืชดอกทุกชนิด</td>
            <td>สัตว์ทุกชนิด (โพรทิสต์และเห็ดราเป็นยูแคริโอตเช่นกัน)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Real Image from Textbook: Plant Cell vs Animal Cell -->
    <figure class="bio-figure compact">
      <div class="bio-img-wrap">
        <img src="images/ch3/plant-vs-animal-cell.png" alt="เปรียบเทียบโครงสร้างภายในของเซลล์พืชและเซลล์สัตว์แบบ 3 มิติ" loading="lazy" onerror="handleBioImgError(this)" />
      </div>
      <figcaption><strong>ภาพที่ 3.2:</strong> เปรียบเทียบโครงสร้างของเซลล์พืชและเซลล์สัตว์ แสดงตำแหน่งนิวเคลียส ร่างแหเอนโดพลาซึม กอลจิคอมเพล็กซ์ ไมโทคอนเดรีย คลอโรพลาสต์ แวคิวโอล ผนังเซลล์ และเซนโทรโซม</figcaption>
    </figure>

    <div class="grid-2">
      <div class="mini-card">
        <h5>🧱 ผนังเซลล์ (Cell Wall) และรอยต่อระหว่างเซลล์</h5>
        <ul>
          <li><strong>ผนังเซลล์พืช:</strong> ประกอบด้วยเส้นใย<strong>เซลลูโลส</strong> (Cellulose) ผนังปฐมภูมิยืดหยุ่นได้ ผนังทุติยภูมิอาจมี<strong>ลิกนิน</strong>เสริมความแข็งแรง โดยมีชั้น<strong>มิดเดิลลาเมลลา</strong> (เพกทิน) เชื่อมเซลล์ข้างเคียง และมีช่อง<strong>พลาสโมเดสมาตา (Plasmodesmata)</strong> ลำเลียงสารข้ามเซลล์</li>
          <li><strong>สิ่งมีชีวิตอื่น:</strong> เห็ดรา = <strong>ไคทิน</strong>, แบคทีเรีย = <strong>เพปทิโดไกลแคน</strong></li>
          <li><strong>รอยต่อเซลล์สัตว์:</strong> <em>Tight junction</em> (กันของเหลวรั่ว), <em>Desmosome</em> (หมุดยึดต้านแรงดึง), <em>Gap junction</em> (ช่องเชื่อมต่อไซโทพลาซึมส่งสัญญาณเร็ว)</li>
        </ul>
      </div>

      <div class="mini-card">
        <h5>🫧 เยื่อหุ้มเซลล์ (Fluid Mosaic Model)</h5>
        <ul>
          <li><strong>ฟอสโฟลิพิดไบเลเยอร์:</strong> เรียงตัว 2 ชั้นแบบไหลลื่น (Fluid) หัวชอบน้ำหันออกด้านนอกและไซโทซอล หางไม่ชอบน้ำหันเข้าหากัน</li>
          <li><strong>โปรตีนเยื่อหุ้ม:</strong> โปรตีนแทรก (Integral) ทำหน้าที่เป็นช่อง/ตัวพาลำเลียง เอนไซม์ หรือตัวรับ (Receptor) และโปรตีนผิว (Peripheral)</li>
          <li><strong>คอเลสเตอรอล:</strong> แทรกในเยื่อหุ้มเซลล์สัตว์ ช่วย<strong>ควบคุมความลื่นไหล (Fluidity)</strong> ไม่ให้แข็งหรือเหลวเกินไปตามอุณหภูมิ</li>
          <li><strong>ไกลโคโปรตีน &amp; ไกลโคลิพิด:</strong> ทำหน้าที่<strong>จดจำเซลล์ (Cell recognition)</strong> เช่น แอนติเจนหมู่เลือด</li>
        </ul>
      </div>
    </div>

    <!-- Real Image from Textbook: Fluid Mosaic Model -->
    <figure class="bio-figure compact">
      <div class="bio-img-wrap">
        <img src="images/ch3/fluid-mosaic-membrane.png" alt="โครงสร้างเยื่อหุ้มเซลล์ตามแบบจำลองฟลูอิดโมเซอิก" loading="lazy" onerror="handleBioImgError(this)" />
      </div>
      <figcaption><strong>ภาพที่ 3.3:</strong> โครงสร้างเยื่อหุ้มเซลล์แบบฟลูอิดโมเซอิก (Fluid Mosaic Model) แสดงชั้นฟอสโฟลิพิด 2 ชั้น โปรตีนลำเลียง คอเลสเตอรอล และสายคาร์โบไฮเดรตของไกลโคโปรตีน/ไกลโคลิพิด</figcaption>
    </figure>

    <!-- SVG Diagram: Organelle Classification by Membrane Count -->
    <div class="svg-stage">
      <svg viewBox="0 0 760 198" width="100%" height="auto" style="min-width:600px; font-family:'IBM Plex Sans Thai',sans-serif;" role="img" aria-label="แผนผังจำแนกออร์แกเนลล์ตามจำนวนเยื่อหุ้ม 0 ชั้น 1 ชั้น และ 2 ชั้น">
        <rect x="4" y="4" width="752" height="190" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">สรุปการจำแนกออร์แกเนลล์ตามจำนวนชั้นของเยื่อหุ้ม (จุดออกสอบ A-Level ทุกปี)</text>

        <rect x="20" y="42" width="228" height="138" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
        <rect x="20" y="42" width="228" height="30" rx="10" fill="#d97706"/>
        <text x="134" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">ไม่มีเยื่อหุ้ม (0 ชั้น)</text>
        <text x="34" y="92" font-size="11" font-weight="700" fill="#78350f">• ไรโบโซม (Ribosome)</text>
        <text x="44" y="107" font-size="9.8" fill="#475569">สังเคราะห์โปรตีน (70S / 80S)</text>
        <text x="34" y="126" font-size="11" font-weight="700" fill="#78350f">• เซนทริโอล (Centriole)</text>
        <text x="44" y="141" font-size="9.8" fill="#475569">ไมโครทิวบูล 9+0 สร้างเส้นใยสปินเดิล</text>
        <text x="34" y="160" font-size="11" font-weight="700" fill="#78350f">• ไซโทสเกเลตอน (Cytoskeleton)</text>
        <text x="44" y="173" font-size="9.5" fill="#475569">Microfilament / Intermediate / Microtubule</text>

        <rect x="266" y="42" width="228" height="138" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
        <rect x="266" y="42" width="228" height="30" rx="10" fill="#0284c7"/>
        <text x="380" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">เยื่อหุ้ม 1 ชั้น (Single)</text>
        <text x="280" y="92" font-size="11" font-weight="700" fill="#075985">• ร่างแหเอนโดพลาซึม (RER &amp; SER)</text>
        <text x="280" y="112" font-size="11" font-weight="700" fill="#075985">• กอลจิคอมเพล็กซ์ (Golgi)</text>
        <text x="280" y="132" font-size="11" font-weight="700" fill="#075985">• ไลโซโซม (Lysosome)</text>
        <text x="280" y="152" font-size="11" font-weight="700" fill="#075985">• แวคิวโอล (Vacuole — Tonoplast)</text>
        <text x="280" y="171" font-size="11" font-weight="700" fill="#075985">• เพอร์ออกซิโซม (Peroxisome)</text>

        <rect x="512" y="42" width="228" height="138" rx="10" fill="#dff4df" stroke="#288028" stroke-width="1.8"/>
        <rect x="512" y="42" width="228" height="30" rx="10" fill="#288028"/>
        <text x="626" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">เยื่อหุ้ม 2 ชั้น (Double)</text>
        <text x="526" y="92" font-size="11" font-weight="700" fill="#1b5b1b">• ไมโทคอนเดรีย (Mitochondria)</text>
        <text x="536" y="107" font-size="9.8" fill="#334155">หายใจระดับเซลล์สร้าง ATP</text>
        <text x="526" y="128" font-size="11" font-weight="700" fill="#1b5b1b">• พลาสติด / คลอโรพลาสต์</text>
        <text x="536" y="143" font-size="9.8" fill="#334155">สังเคราะห์ด้วยแสง (พืช/สาหร่าย)</text>
        <text x="526" y="164" font-size="10" font-weight="700" fill="#15803d">★ ทั้งคู่มี DNA วงแหวน + ไรโบโซม 70S</text>
        <text x="536" y="176" font-size="9.3" fill="#475569">(และนิวเคลียสก็มีเยื่อหุ้ม 2 ชั้นเช่นกัน)</text>
      </svg>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:24%;">ออร์แกเนลล์ / โครงสร้าง</th>
            <th style="width:42%;">ลักษณะโครงสร้างสำคัญ</th>
            <th style="width:34%;">หน้าที่หลักและเซลล์ที่พบมาก</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>นิวเคลียส (Nucleus)</strong><br><span class="pill green">2 ชั้น</span></td>
            <td>เยื่อหุ้ม 2 ชั้นมีรู (Nuclear pore) ภายในมีโครมาทิน (DNA + ฮิสโทน) และ<strong>นิวคลีโอลัส</strong></td>
            <td>ศูนย์ควบคุมการทำงานของเซลล์และพันธุกรรม นิวคลีโอลัสสร้าง rRNA และหน่วยย่อยไรโบโซม</td>
          </tr>
          <tr>
            <td><strong>ไรโบโซม (Ribosome)</strong><br><span class="pill amber">0 ชั้น</span></td>
            <td>rRNA + โปรตีน (2 หน่วยย่อยใหญ่–เล็ก) มีแบบอิสระในไซโทซอลและแบบเกาะบน RER</td>
            <td><strong>สังเคราะห์โปรตีน</strong> (อิสระ → ใช้ในเซลล์; เกาะ RER → ส่งออกนอกเซลล์/เยื่อหุ้ม)</td>
          </tr>
          <tr>
            <td><strong>RER &amp; SER</strong><br><span class="pill blue">1 ชั้น</span></td>
            <td><strong>RER:</strong> ถุงแบนมีไรโบโซมเกาะ<br><strong>SER:</strong> ท่อร่างแหไม่มีไรโบโซมเกาะ</td>
            <td><strong>RER:</strong> สังเคราะห์โปรตีนส่งออก (ตับอ่อน, เซลล์พลาสมา)<br><strong>SER:</strong> สังเคราะห์ลิพิด/สเตอรอยด์, <strong>กำจัดสารพิษ</strong> (ตับ), เก็บ Ca<sup>2+</sup> (กล้ามเนื้อ)</td>
          </tr>
          <tr>
            <td><strong>กอลจิคอมเพล็กซ์</strong><br><span class="pill blue">1 ชั้น</span></td>
            <td>ถุงแบนซ้อนกันเป็นชั้น (Cisternae) มีด้านรับ (Cis) และด้านส่งออก (Trans)</td>
            <td><strong>ดัดแปลง คัดแยก บรรจุสาร</strong>ใส่เวสิเคิล, สร้าง<strong>ไลโซโซม</strong>, สร้าง<strong>อะโครโซม</strong>ในอสุจิ, สร้าง<strong>แผ่นกั้นเซลล์</strong>ในพืช</td>
          </tr>
          <tr>
            <td><strong>ไลโซโซม &amp; เพอร์ออกซิโซม</strong><br><span class="pill blue">1 ชั้น</span></td>
            <td><strong>ไลโซโซม:</strong> เอนไซม์ย่อยในสภาวะกรด (pH ~5)<br><strong>เพอร์ออกซิโซม:</strong> มีเอนไซม์คาทาเลส (Catalase)</td>
            <td><strong>ไลโซโซม:</strong> ย่อยเชื้อโรค/ออร์แกเนลล์เก่า (Autophagy)/หางลูกอ๊อด (Autolysis)<br><strong>เพอร์ออกซิโซม:</strong> สลายกรดไขมันและเปลี่ยน H<sub>2</sub>O<sub>2</sub> เป็นน้ำ + O<sub>2</sub></td>
          </tr>
          <tr>
            <td><strong>แวคิวโอล (Vacuole)</strong><br><span class="pill blue">1 ชั้น</span></td>
            <td>ถุงขนาดแตกต่างกัน เยื่อหุ้มในพืชเรียกว่า <strong>Tonoplast</strong></td>
            <td>• <strong>Central:</strong> เก็บน้ำ/รักษาแรงดันเต่งในพืช<br>• <strong>Contractile:</strong> ขับน้ำส่วนเกินในโพรทิสต์น้ำจืด<br>• <strong>Food:</strong> เก็บอาหารแบบฟาโกไซโทซิส</td>
          </tr>
          <tr>
            <td><strong>ไมโทคอนเดรีย</strong><br><span class="pill green">2 ชั้น</span></td>
            <td>เยื่อชั้นในพับทบเป็น <strong>คริสตี (Cristae)</strong> ภายในมี <strong>เมทริกซ์ (Matrix)</strong> + DNA วงแหวน + 70S</td>
            <td><strong>ผลิตพลังงาน ATP หลักของเซลล์</strong> (หายใจระดับเซลล์) พบมากในกล้ามเนื้อหัวใจ อสุจิ เซลล์ตับ</td>
          </tr>
          <tr>
            <td><strong>คลอโรพลาสต์ (Plastid)</strong><br><span class="pill green">2 ชั้น</span></td>
            <td>มีถุงแบน <strong>ไทลาคอยด์</strong>ซ้อนเป็น <strong>กรานัม</strong> ในของเหลว <strong>สโตรมา</strong> + DNA วงแหวน + 70S</td>
            <td><strong>สังเคราะห์ด้วยแสง</strong> (พลาสติดอื่น: Chromoplast ให้สีส้มแดง, Leucoplast สะสมแป้ง)</td>
          </tr>
          <tr>
            <td><strong>ไซโทสเกเลตอน</strong><br><span class="pill amber">0 ชั้น</span></td>
            <td>Microfilament (แอกทิน 7 nm), Intermediate (เคราติน 8–12 nm), Microtubule (ทูบูลิน 25 nm)</td>
            <td>แอกทินช่วยกล้ามเนื้อหดตัว/เท้าเทียม/คอดกิ่ว; ทูบูลินสร้างเซนทริโอล (9+0), ซิเลีย/แฟลเจลลัม (9+2), สปินเดิล</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Real Image from Textbook: Mitochondria & Chloroplast -->
    <figure class="bio-figure compact">
      <div class="bio-img-wrap">
        <img src="images/ch3/mitochondria-chloroplast.png" alt="โครงสร้างภายในของไมโทคอนเดรียและคลอโรพลาสต์ที่มีเยื่อหุ้ม 2 ชั้น" loading="lazy" onerror="handleBioImgError(this)" />
      </div>
      <figcaption><strong>ภาพที่ 3.4:</strong> โครงสร้างตัดขวางของออร์แกเนลล์เยื่อหุ้ม 2 ชั้น ก. ไมโทคอนเดรีย (แสดงเยื่อชั้นนอก เยื่อชั้นใน/Cristae และ Matrix) ข. คลอโรพลาสต์ (แสดง Grana/Thylakoid และ Stroma)</figcaption>
    </figure>

    <!-- SVG Diagram: Endomembrane System -->
    <div class="svg-stage">
      <svg viewBox="0 0 760 148" width="100%" height="auto" style="min-width:600px; font-family:'IBM Plex Sans Thai',sans-serif;" role="img" aria-label="แผนผังเส้นทางการสร้างและส่งออกโปรตีนในระบบเยื่อหุ้มภายใน Endomembrane System">
        <rect x="4" y="4" width="752" height="140" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">เส้นทางการสังเคราะห์และหลั่งโปรตีนในระบบเยื่อหุ้มภายใน (Endomembrane System)</text>

        <g transform="translate(20,42)">
          <rect x="0" y="0" width="112" height="60" rx="9" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.6"/>
          <text x="56" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">1. นิวเคลียส</text>
          <text x="56" y="43" text-anchor="middle" font-size="9.5" fill="#475569">ถอดรหัส mRNA</text>
        </g>
        <path d="M135 72 L154 72" stroke="#288028" stroke-width="2"/><polygon points="157,72 150,68 150,76" fill="#288028"/>

        <g transform="translate(160,42)">
          <rect x="0" y="0" width="128" height="60" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          <text x="64" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">2. ไรโบโซมบน RER</text>
          <text x="64" y="43" text-anchor="middle" font-size="9.5" fill="#475569">สังเคราะห์และพับโปรตีน</text>
        </g>
        <path d="M291 72 L310 72" stroke="#288028" stroke-width="2"/><polygon points="313,72 306,68 306,76" fill="#288028"/>

        <g transform="translate(316,42)">
          <rect x="0" y="0" width="116" height="60" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
          <text x="58" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">3. เวสิเคิลลำเลียง</text>
          <text x="58" y="43" text-anchor="middle" font-size="9.5" fill="#475569">หลุดจาก RER → Golgi</text>
        </g>
        <path d="M435 72 L454 72" stroke="#288028" stroke-width="2"/><polygon points="457,72 450,68 450,76" fill="#288028"/>

        <g transform="translate(460,42)">
          <rect x="0" y="0" width="126" height="60" rx="9" fill="#dff4df" stroke="#288028" stroke-width="1.6"/>
          <text x="63" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#1b5b1b">4. กอลจิคอมเพล็กซ์</text>
          <text x="63" y="43" text-anchor="middle" font-size="9.5" fill="#475569">ดัดแปลง คัดแยก บรรจุถุง</text>
        </g>
        <path d="M589 72 L608 72" stroke="#288028" stroke-width="2"/><polygon points="611,72 604,68 604,76" fill="#288028"/>

        <g transform="translate(614,42)">
          <rect x="0" y="0" width="126" height="60" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
          <text x="63" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">5. เยื่อหุ้มเซลล์</text>
          <text x="63" y="43" text-anchor="middle" font-size="9.5" fill="#475569">หลั่งออก (Exocytosis)</text>
        </g>

        <text x="380" y="128" text-anchor="middle" font-size="10.2" font-weight="600" fill="#334155">💡 ถุงเวสิเคิลจากกอลจิยังสามารถกลายเป็น ไลโซโซม (Lysosome) หรือรวมกับเยื่อหุ้มเซลล์เพื่อซ่อมแซมเยื่อหุ้มได้ด้วย</text>
      </svg>
    </div>
  </section>

  <!-- SECTION 3.3: MEMBRANE TRANSPORT -->
  <section class="card" id="sec-ch3-transport">
    <div class="section-title">
      <div class="section-num">3.3</div>
      <h3>การลำเลียงสารเข้าและออกจากเซลล์ (Membrane Transport)</h3>
    </div>

    <p>เยื่อหุ้มเซลล์มีสมบัติเป็น<strong>เยื่อเลือกผ่าน (Selectively permeable membrane)</strong> แบ่งกลไกการลำเลียงสารออกเป็น 2 กลุ่มใหญ่คือ <strong>การลำเลียงผ่านเยื่อหุ้มเซลล์โดยตรง</strong> (สารโมเลกุลเล็กและไอออน) และ <strong>การลำเลียงโดยสร้างถุงเวสิเคิล</strong> (สารโมเลกุลใหญ่)</p>

    <!-- SVG Diagram: Passive vs Active Transport Overview -->
    <div class="svg-stage">
      <svg viewBox="0 0 760 206" width="100%" height="auto" style="min-width:600px; font-family:'IBM Plex Sans Thai',sans-serif;" role="img" aria-label="แผนผังเปรียบเทียบการลำเลียงแบบไม่ใช้พลังงาน Passive transport และแบบใช้พลังงาน Active transport">
        <rect x="4" y="4" width="752" height="198" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="380" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">เปรียบเทียบกลไกการลำเลียงสารผ่านเยื่อหุ้มเซลล์ (Passive vs Active Transport)</text>

        <rect x="30" y="88" width="700" height="44" rx="6" fill="#fef9c3" stroke="#eab308" stroke-width="1.5"/>
        <text x="380" y="114" text-anchor="middle" font-size="10.5" font-weight="600" fill="#854d0e">ชั้นฟอสโฟลิพิดไบเลเยอร์ (เยื่อหุ้มเซลล์)</text>

        <g transform="translate(55,42)">
          <rect x="0" y="0" width="142" height="34" rx="7" fill="#dff4df" stroke="#288028"/>
          <text x="71" y="15" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1b5b1b">1. แพร่แบบธรรมดา</text>
          <text x="71" y="28" text-anchor="middle" font-size="9" fill="#334155">O₂, CO₂, สารละลายลิพิด</text>
          <line x1="71" y1="38" x2="71" y2="108" stroke="#16a34a" stroke-width="2.6"/><polygon points="71,112 66,103 76,103" fill="#16a34a"/>
          <text x="71" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">สูง → ต่ำ (ไม่ใช้ ATP)</text>
          <text x="71" y="142" text-anchor="middle" font-size="9" fill="#475569">ผ่านฟอสโฟลิพิดโดยตรง</text>
        </g>

        <g transform="translate(225,42)">
          <rect x="0" y="0" width="150" height="34" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
          <text x="75" y="15" text-anchor="middle" font-size="10.5" font-weight="700" fill="#075985">2. แพร่แบบฟาซิลิเทต</text>
          <text x="75" y="28" text-anchor="middle" font-size="9" fill="#334155">กลูโคส, ไอออน, H₂O (Aquaporin)</text>
          <rect x="57" y="42" width="36" height="52" rx="8" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>
          <line x1="75" y1="38" x2="75" y2="108" stroke="#0369a1" stroke-width="2.6"/><polygon points="75,112 70,103 80,103" fill="#0369a1"/>
          <text x="75" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">สูง → ต่ำ (ไม่ใช้ ATP)</text>
          <text x="75" y="142" text-anchor="middle" font-size="9" fill="#475569">อาศัยโปรตีนช่อง/ตัวพา</text>
        </g>

        <g transform="translate(405,42)">
          <rect x="0" y="0" width="150" height="34" rx="7" fill="#fee2e2" stroke="#dc2626"/>
          <text x="75" y="15" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">3. แอกทีฟทรานสปอร์ต</text>
          <text x="75" y="28" text-anchor="middle" font-size="9" fill="#334155">ปั๊ม Na⁺/K⁺, ดูดแร่ธาตุรากพืช</text>
          <rect x="55" y="42" width="40" height="52" rx="8" fill="#f87171" stroke="#b91c1c" stroke-width="1.5"/>
          <line x1="75" y1="110" x2="75" y2="40" stroke="#b91c1c" stroke-width="2.6"/><polygon points="75,36 70,45 80,45" fill="#b91c1c"/>
          <text x="75" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">ต่ำ → สูง (ใช้ ATP + ตัวพา)</text>
          <text x="75" y="142" text-anchor="middle" font-size="9" fill="#475569">ต้านความชันความเข้มข้น</text>
        </g>

        <g transform="translate(580,42)">
          <rect x="0" y="0" width="146" height="34" rx="7" fill="#f3e8ff" stroke="#7c3aed"/>
          <text x="73" y="15" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">4. การสร้างเวสิเคิล</text>
          <text x="73" y="28" text-anchor="middle" font-size="9" fill="#334155">Endocytosis / Exocytosis</text>
          <circle cx="73" cy="68" r="18" fill="#e9d5ff" stroke="#7c3aed" stroke-width="2" stroke-dasharray="3,2"/>
          <text x="73" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="#5b21b6">Vesicle</text>
          <text x="73" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">สารขนาดใหญ่ (ใช้ ATP)</text>
          <text x="73" y="142" text-anchor="middle" font-size="9" fill="#475569">เยื่อหุ้มเว้าเข้า/เชื่อมออก</text>
        </g>
      </svg>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:24%;">รูปแบบการลำเลียง</th>
            <th style="width:20%;">พลังงาน (ATP) &amp; โปรตีน</th>
            <th style="width:26%;">ทิศทางความเข้มข้น</th>
            <th style="width:30%;">ตัวอย่างสำคัญในสิ่งมีชีวิต</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>การแพร่แบบธรรมดา</strong><br><span class="pill green">Simple Diffusion</span></td>
            <td>ไม่ใช้ ATP • ไม่ใช้โปรตีน</td>
            <td>ความเข้มข้นสูง → ต่ำ</td>
            <td>แลกเปลี่ยนแก๊ส O<sub>2</sub>, CO<sub>2</sub> ที่ถุงลมปอด, สารไม่มีขั้ว/วิตามิน A, D, E, K</td>
          </tr>
          <tr>
            <td><strong>ออสโมซิส (Osmosis)</strong><br><span class="pill green">Passive</span></td>
            <td>ไม่ใช้ ATP • ผ่านเยื่อหรือ <strong>Aquaporin</strong></td>
            <td><strong>น้ำมาก</strong> (เจือจาง) → <strong>น้ำน้อย</strong> (เข้มข้นกว่า)</td>
            <td>การดูดน้ำของขนรากพืช, การเต่งของเซลล์คุม, สมดุลน้ำของเม็ดเลือดแดง</td>
          </tr>
          <tr>
            <td><strong>การแพร่แบบฟาซิลิเทต</strong><br><span class="pill blue">Facilitated</span></td>
            <td>ไม่ใช้ ATP • ใช้<strong>โปรตีนช่อง/ตัวพา</strong></td>
            <td>ความเข้มข้นสูง → ต่ำ (มีจุดอิ่มตัวที่ V<sub>max</sub>)</td>
            <td>ลำเลียงกลูโคสเข้าเซลล์เม็ดเลือดแดง/ตับ, ไอออนผ่านช่องไอออน</td>
          </tr>
          <tr>
            <td><strong>แอกทีฟทรานสปอร์ต</strong><br><span class="pill red">Active Transport</span></td>
            <td><strong>ใช้ ATP</strong> • ใช้โปรตีนตัวพาจำเพาะ</td>
            <td>ความเข้มข้น<strong>ต่ำ → สูง</strong> (ต้านความชัน)</td>
            <td><strong>Na<sup>+</sup>/K<sup>+</sup> pump</strong> (3Na<sup>+</sup> ออก / 2K<sup>+</sup> เข้า), รากพืชดูดแร่ธาตุ, ดูดกลับกลูโคสที่ท่อหน่วยไต</td>
          </tr>
          <tr>
            <td><strong>เอกโซไซโทซิส</strong><br><span class="pill purple">Exocytosis</span></td>
            <td><strong>ใช้ ATP</strong> • สร้างถุงเวสิเคิล</td>
            <td>ออกจากเซลล์ (ไม่ขึ้นกับความชัน)</td>
            <td>หลั่งเอนไซม์ย่อยอาหาร, หลั่งอินซูลิน, หลั่งสารสื่อประสาทที่ปลายแอกซอน</td>
          </tr>
          <tr>
            <td><strong>เอนโดไซโทซิส</strong><br><span class="pill purple">Endocytosis</span></td>
            <td><strong>ใช้ ATP</strong> • เยื่อหุ้มเว้าเป็นถุง</td>
            <td>เข้าสู่เซลล์ (ไม่ขึ้นกับความชัน)</td>
            <td>• <strong>ฟาโกไซโทซิส:</strong> เม็ดเลือดขาวกินเชื้อโรค<br>• <strong>พิโนไซโทซิส:</strong> นำเข้าของเหลว<br>• <strong>อาศัยตัวรับ:</strong> นำเข้าคอเลสเตอรอล (LDL)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Real Image from Textbook: Endocytosis & Exocytosis -->
    <figure class="bio-figure compact">
      <div class="bio-img-wrap">
        <img src="images/ch3/endocytosis-exocytosis.png" alt="กลไกการลำเลียงสารขนาดใหญ่แบบเอนโดไซโทซิสและเอกโซไซโทซิส" loading="lazy" onerror="handleBioImgError(this)" />
      </div>
      <figcaption><strong>ภาพที่ 3.5:</strong> การลำเลียงสารขนาดใหญ่โดยการสร้างถุงเวสิเคิล แสดงฟาโกไซโทซิส (Phagocytosis), พิโนไซโทซิส (Pinocytosis), การนำเข้าแบบอาศัยตัวรับ (Receptor-mediated endocytosis) และเอกโซไซโทซิส (Exocytosis)</figcaption>
    </figure>

    <div class="callout alevel">
      <span class="alevel-badge">จุดเน้น A-Level</span>
      <strong>ออสโมซิสและสภาพความเข้มข้นของสารละลาย (Tonicity):</strong>
      <ul style="margin-bottom:0;">
        <li><strong>Hypotonic solution</strong> (นอกเซลล์<em>เจือจางกว่า</em> → น้ำ<strong>เข้าเซลล์</strong>): เซลล์สัตว์<strong>เต่งและแตก (Lysis / Hemolysis)</strong> ส่วนเซลล์พืช<strong>เต่ง (Turgid) แต่ไม่แตก</strong>เพราะผนังเซลล์ต้านแรงดันเต่ง</li>
        <li><strong>Isotonic solution</strong> (ความเข้มข้นเท่ากัน เช่น น้ำเกลือ 0.85–0.9% NaCl): น้ำเข้า–ออกเท่ากัน ปริมาตรเซลล์คงที่ (เซลล์สัตว์ปกติ, เซลล์พืช Flaccid)</li>
        <li><strong>Hypertonic solution</strong> (นอกเซลล์<em>เข้มข้นกว่า</em> → น้ำ<strong>ออกจากเซลล์</strong>): เซลล์สัตว์<strong>เหี่ยว (Crenation)</strong> ส่วนเซลล์พืชเกิด<strong>พลาสโมไลซิส (Plasmolysis)</strong> เยื่อหุ้มหดหลุดจากผนังเซลล์</li>
      </ul>
    </div>
  </section>

  <!-- SECTION 3.4: CELLULAR RESPIRATION -->
  <section class="card" id="sec-ch3-respiration">
    <div class="section-title">
      <div class="section-num">3.4</div>
      <h3>การหายใจระดับเซลล์ (Cellular Respiration)</h3>
    </div>

    <p><strong>การหายใจระดับเซลล์</strong> คือกระบวนการสลายสารอาหารโมเลกุลใหญ่ (เช่น กลูโคส กรดไขมัน กรดแอมิโน) เพื่อปลดปล่อยพลังงานเคมีมาเก็บสะสมในรูป <strong>ATP (Adenosine Triphosphate)</strong> สำหรับใช้ในกิจกรรมของเซลล์ โดยสมการรวมของการหายใจระดับเซลล์แบบใช้ออกซิเจนสำหรับกลูโคส 1 โมเลกุลคือ:</p>

    <div class="formula-box">
      C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub> + 6 H<sub>2</sub>O &nbsp;→&nbsp; 6 CO<sub>2</sub> + 12 H<sub>2</sub>O + พลังงาน (30–32 ATP)
    </div>

    <!-- SVG Diagram: 4 Stages of Aerobic Respiration -->
    <div class="svg-stage">
      <svg viewBox="0 0 760 226" width="100%" height="auto" style="min-width:600px; font-family:'IBM Plex Sans Thai',sans-serif;" role="img" aria-label="แผนผัง 4 ขั้นตอนของการหายใจระดับเซลล์แบบใช้ออกซิเจน">
        <rect x="4" y="4" width="752" height="218" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">ภาพรวม 4 ขั้นตอนของการหายใจระดับเซลล์แบบใช้ออกซิเจน (ต่อกลูโคส 1 โมเลกุล)</text>

        <rect x="18" y="38" width="166" height="170" rx="10" fill="#fefce8" stroke="#ca8a04" stroke-dasharray="4,3"/>
        <text x="101" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">ไซโทซอล (Cytosol)</text>

        <rect x="196" y="38" width="546" height="170" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
        <text x="469" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">ไมโทคอนเดรีย (Mitochondria)</text>

        <rect x="28" y="66" width="146" height="128" rx="8" fill="#ffffff" stroke="#eab308" stroke-width="1.6"/>
        <text x="101" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#a16207">1. ไกลโคไลซิส</text>
        <text x="101" y="100" text-anchor="middle" font-size="9.5" fill="#334155">กลูโคส (6C)</text>
        <text x="101" y="114" text-anchor="middle" font-size="10" fill="#a16207">↓</text>
        <text x="101" y="128" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f172a">2 ไพรูเวต (3C)</text>
        <text x="101" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">สุทธิ: 2 ATP</text>
        <text x="101" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284c7">+ 2 NADH</text>
        <text x="101" y="182" text-anchor="middle" font-size="8.8" fill="#64748b">(ไม่ใช้ O₂ / ไม่ปล่อย CO₂)</text>

        <path d="M177 125 L206 125" stroke="#288028" stroke-width="2"/><polygon points="209,125 202,121 202,129" fill="#288028"/>

        <rect x="212" y="66" width="152" height="128" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
        <text x="288" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">2. สร้าง Acetyl CoA</text>
        <text x="288" y="99" text-anchor="middle" font-size="9" fill="#64748b">(ที่เมทริกซ์)</text>
        <text x="288" y="115" text-anchor="middle" font-size="9.5" fill="#334155">2 ไพรูเวต (3C)</text>
        <text x="288" y="129" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f172a">→ 2 Acetyl CoA (2C)</text>
        <text x="288" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">ปล่อย 2 CO₂</text>
        <text x="288" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284c7">+ 2 NADH</text>
        <text x="288" y="182" text-anchor="middle" font-size="8.8" fill="#64748b">(0 ATP)</text>

        <path d="M367 125 L386 125" stroke="#288028" stroke-width="2"/><polygon points="389,125 382,121 382,129" fill="#288028"/>

        <rect x="392" y="66" width="158" height="128" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.6"/>
        <text x="471" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">3. วัฏจักรเครบส์ (2 รอบ)</text>
        <text x="471" y="99" text-anchor="middle" font-size="9" fill="#64748b">(ที่เมทริกซ์)</text>
        <text x="471" y="116" text-anchor="middle" font-size="9.4" fill="#334155">2C + OAA (4C) → Citrate (6C)</text>
        <text x="471" y="135" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">ปล่อย 4 CO₂</text>
        <text x="471" y="151" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">ได้ 2 ATP</text>
        <text x="471" y="167" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284c7">+ 6 NADH, 2 FADH₂</text>
        <text x="471" y="183" text-anchor="middle" font-size="8.8" fill="#64748b">(Substrate-level)</text>

        <path d="M553 125 L572 125" stroke="#288028" stroke-width="2"/><polygon points="575,125 568,121 568,129" fill="#288028"/>

        <rect x="578" y="66" width="152" height="128" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
        <text x="654" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">4. ถ่ายทอดอิเล็กตรอน</text>
        <text x="654" y="99" text-anchor="middle" font-size="9" fill="#166534">(ที่เยื่อหุ้มชั้นใน / Cristae)</text>
        <text x="654" y="117" text-anchor="middle" font-size="9.4" fill="#0f172a">รับ e⁻ จาก 10 NADH</text>
        <text x="654" y="131" text-anchor="middle" font-size="9.4" fill="#0f172a">และ 2 FADH₂</text>
        <text x="654" y="149" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">O₂ รับ e⁻ สุดท้าย → H₂O</text>
        <text x="654" y="167" text-anchor="middle" font-size="10.2" font-weight="700" fill="#14532d">ได้ 26 หรือ 28 ATP</text>
        <text x="654" y="183" text-anchor="middle" font-size="8.8" fill="#166534">(Oxidative phosphorylation)</text>
      </svg>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:22%;">ขั้นตอน (ต่อ 1 กลูโคส)</th>
            <th style="width:18%;">ตำแหน่งที่เกิด</th>
            <th style="width:22%;">สารตั้งต้น → ผลิตภัณฑ์หลัก</th>
            <th style="width:18%;">CO<sub>2</sub> &amp; ตัวพา e<sup>−</sup></th>
            <th style="width:20%;">ATP ที่ได้ (สสวท. ใหม่)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. ไกลโคไลซิส</strong><br><span class="pill amber">Glycolysis</span></td>
            <td>ไซโทซอล</td>
            <td>1 กลูโคส (6C) → 2 ไพรูเวต (3C)</td>
            <td>0 CO<sub>2</sub><br><strong>2 NADH</strong></td>
            <td><strong>2 ATP</strong> (สร้าง 4 − ใช้ 2)<br><em>(Substrate-level)</em></td>
          </tr>
          <tr>
            <td><strong>2. สร้าง Acetyl CoA</strong><br><span class="pill blue">Pyruvate oxidation</span></td>
            <td>เมทริกซ์ของไมโทคอนเดรีย</td>
            <td>2 ไพรูเวต (3C) → 2 Acetyl CoA (2C)</td>
            <td><strong>2 CO<sub>2</sub></strong><br><strong>2 NADH</strong></td>
            <td>0 ATP</td>
          </tr>
          <tr>
            <td><strong>3. วัฏจักรเครบส์</strong><br><span class="pill green">Krebs cycle (2 รอบ)</span></td>
            <td>เมทริกซ์ของไมโทคอนเดรีย</td>
            <td>2 Acetyl CoA (2C) + OAA (4C) → วนกลับเป็น OAA</td>
            <td><strong>4 CO<sub>2</sub></strong><br><strong>6 NADH, 2 FADH<sub>2</sub></strong></td>
            <td><strong>2 ATP</strong><br><em>(Substrate-level)</em></td>
          </tr>
          <tr>
            <td><strong>4. ถ่ายทอดอิเล็กตรอน (ETC &amp; Chemiosmosis)</strong></td>
            <td>เยื่อหุ้มชั้นในไมโทคอนเดรีย (Cristae)</td>
            <td>10 NADH + 2 FADH<sub>2</sub> + 6 O<sub>2</sub> → 12 H<sub>2</sub>O</td>
            <td>ใช้ออกซิเจนเป็น<strong>ตัวรับ e<sup>−</sup> สุดท้าย</strong></td>
            <td><strong>26 หรือ 28 ATP</strong><br><em>(Oxidative phosphorylation)</em></td>
          </tr>
          <tr style="background:#f0fdf4; font-weight:700;">
            <td><strong>รวมสุทธิทั้งหมด</strong></td>
            <td>ไซโทซอล + ไมโทคอนเดรีย</td>
            <td>สลายกลูโคสสมบูรณ์</td>
            <td><strong>6 CO<sub>2</sub></strong> (รวม 10 NADH + 2 FADH<sub>2</sub>)</td>
            <td><strong>30 หรือ 32 ATP</strong><br><span style="font-weight:500; font-size:0.85em;">(เกณฑ์เดิม = 36 หรือ 38 ATP)</span></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Real Image from Textbook: Electron Transport Chain & Chemiosmosis -->
    <figure class="bio-figure compact">
      <div class="bio-img-wrap">
        <img src="images/ch3/cellular-respiration-etc.png" alt="กระบวนการถ่ายทอดอิเล็กตรอนและเคมิออสโมซิสสร้าง ATP ที่เยื่อหุ้มชั้นในของไมโทคอนเดรีย" loading="lazy" onerror="handleBioImgError(this)" />
      </div>
      <figcaption><strong>ภาพที่ 3.6:</strong> ระบบถ่ายทอดอิเล็กตรอน (Electron Transport Chain) และเคมิออสโมซิส (Chemiosmosis) ที่เยื่อหุ้มชั้นในของไมโทคอนเดรีย แสดงการปั๊ม H<sup>+</sup> สู่ช่องว่างระหว่างเยื่อหุ้ม การไหลกลับผ่าน ATP synthase และ O<sub>2</sub> รับอิเล็กตรอนตัวสุดท้ายกลายเป็น H<sub>2</sub>O</figcaption>
    </figure>

    <!-- SVG Diagram: Fermentation (Alcohol vs Lactic Acid) -->
    <div class="svg-stage">
      <svg viewBox="0 0 760 176" width="100%" height="auto" style="min-width:600px; font-family:'IBM Plex Sans Thai',sans-serif;" role="img" aria-label="แผนผังเปรียบเทียบการหมักแอลกอฮอล์และการหมักกรดแลกติกในสภาวะขาดออกซิเจน">
        <rect x="4" y="4" width="752" height="168" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="380" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">การสลายสารอาหารแบบไม่ใช้ออกซิเจน (การหมัก / Fermentation) — เกิดที่ไซโทซอล ได้สุทธิ 2 ATP</text>

        <rect x="20" y="40" width="720" height="56" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <text x="36" y="63" font-size="11.5" font-weight="700" fill="#92400e">1. การหมักแอลกอฮอล์ (Alcohol)</text>
        <text x="36" y="81" font-size="9.8" fill="#78350f">พบใน ยีสต์, เซลล์พืชเมื่อน้ำท่วมขัง</text>

        <rect x="250" y="51" width="100" height="32" rx="6" fill="#ffffff" stroke="#d97706"/>
        <text x="300" y="71" text-anchor="middle" font-size="10.2" font-weight="600" fill="#0f172a">2 ไพรูเวต (3C)</text>
        <path d="M353 67 L410 67" stroke="#b45309" stroke-width="2"/><polygon points="413,67 406,63 406,71" fill="#b45309"/>
        <text x="382" y="60" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">− 2 CO₂</text>

        <rect x="416" y="51" width="124" height="32" rx="6" fill="#ffffff" stroke="#d97706"/>
        <text x="478" y="71" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">2 แอซีทัลดีไฮด์ (2C)</text>
        <path d="M543 67 L595 67" stroke="#b45309" stroke-width="2"/><polygon points="598,67 591,63 591,71" fill="#b45309"/>
        <text x="569" y="60" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0284c7">NADH→NAD⁺</text>

        <rect x="601" y="51" width="126" height="32" rx="6" fill="#b45309"/>
        <text x="664" y="71" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">2 เอทานอล (2C)</text>

        <rect x="20" y="106" width="720" height="54" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
        <text x="36" y="129" font-size="11.5" font-weight="700" fill="#075985">2. การหมักกรดแลกติก (Lactic)</text>
        <text x="36" y="146" font-size="9.8" fill="#0c4a6e">พบใน กล้ามเนื้อลาย (ออกกำลังหนัก), แบคทีเรียนมเปรี้ยว</text>

        <rect x="330" y="117" width="110" height="32" rx="6" fill="#ffffff" stroke="#0284c7"/>
        <text x="385" y="137" text-anchor="middle" font-size="10.2" font-weight="600" fill="#0f172a">2 ไพรูเวต (3C)</text>
        <path d="M444 133 L560 133" stroke="#0369a1" stroke-width="2"/><polygon points="563,133 556,129 556,137" fill="#0369a1"/>
        <text x="502" y="125" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">2 NADH → 2 NAD⁺ (ไม่ปล่อย CO₂)</text>

        <rect x="566" y="117" width="161" height="32" rx="6" fill="#0369a1"/>
        <text x="646" y="137" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">2 กรดแลกติก (3C)</text>
      </svg>
    </div>

    <div class="grid-2">
      <div class="mini-card">
        <h5>⚙️ ทำไมเซลล์จึงต้องเกิดการหมักเมื่อขาด O<sub>2</sub>?</h5>
        <ul>
          <li>เมื่อไม่มี O<sub>2</sub> ระบบ ETC หยุดทำงาน ทำให้ NADH สะสมและขาด <strong>NAD<sup>+</sup> อิสระ</strong> ส่งผลให้ไกลโคไลซิสหยุดชะงัก</li>
          <li>การหมักไม่ได้สร้าง ATP เพิ่มเติมจาก 2 ATP ของไกลโคไลซิส แต่มีเป้าหมายสำคัญคือ <strong>รีไซเคิล NADH กลับเป็น NAD<sup>+</sup></strong> เพื่อให้ไกลโคไลซิสสร้าง 2 ATP ต่อไปได้</li>
          <li><strong>จุดต่างสำคัญ:</strong> หมักแอลกอฮอล์<strong>ปล่อย CO<sub>2</sub></strong> (ทำให้ขนมปังฟู) ส่วนหมักกรดแลกติก<strong>ไม่ปล่อย CO<sub>2</sub></strong> และจำนวนคาร์บอนยังเป็น 3C เท่าเดิม</li>
        </ul>
      </div>

      <div class="mini-card">
        <h5>🍖 การสลายสารอาหารอื่น (ลิพิด &amp; โปรตีน)</h5>
        <ul>
          <li><strong>ไขมัน (ไตรกลีเซอไรด์):</strong> แยกเป็น<strong>กลีเซอรอล</strong> (เข้าสู่ไกลโคไลซิสที่สารตัวกลาง PGAL/G3P) และ<strong>กรดไขมัน</strong> (ผ่าน β-oxidation ตัดทีละ 2C เข้าเป็น <strong>Acetyl CoA</strong> จำนวนมาก จึงให้พลังงานต่อกรัมสูงกว่าคาร์โบไฮเดรตกว่า 2 เท่า)</li>
          <li><strong>โปรตีน (กรดแอมิโน):</strong> ต้องดึงหมู่แอมิโนออกก่อน (<strong>Deamination</strong> เกิดของเสียไนโตรเจนเช่นแอมโมเนีย/ยูเรีย) ส่วนโครงคาร์บอนที่เหลือเข้าสู่ไพรูเวต, Acetyl CoA หรือสารตัวกลางในวัฏจักรเครบส์</li>
        </ul>
      </div>
    </div>

    <div class="callout alevel">
      <span class="alevel-badge">จุดเน้น A-Level</span>
      <strong>ทำไมผลรวม ATP จึงเป็น 30 หรือ 32 ATP (ตามหนังสือ สสวท. ปรับปรุงใหม่)?</strong>
      <ul style="margin-bottom:0;">
        <li>ตามค่าทางชีวเคมีปัจจุบัน: <strong>1 NADH ในไมโทคอนเดรีย ≈ 2.5 ATP</strong> และ <strong>1 FADH<sub>2</sub> ≈ 1.5 ATP</strong> (เพราะ FADH<sub>2</sub> ส่งอิเล็กตรอนเข้า Complex II จึงปั๊ม H<sup>+</sup> น้อยกว่า NADH ที่เข้า Complex I)</li>
        <li><strong>2 NADH จากไกลโคไลซิสในไซโทซอล</strong> ต้องอาศัยระบบขนส่ง (Shuttle) ข้ามเยื่อหุ้มไมโทคอนเดรีย:
          <br>– <em>Malate-aspartate shuttle</em> (เซลล์ตับ, หัวใจ, ไต) ส่งต่อให้ NAD<sup>+</sup> → ได้ 2.5 × 2 = 5 ATP → รวมสุทธิ <strong>32 ATP</strong> (เกณฑ์เก่า = 38 ATP)
          <br>– <em>Glycerol-3-phosphate shuttle</em> (เซลล์กล้ามเนื้อลาย, สมอง) ส่งต่อให้ FAD → ได้ 1.5 × 2 = 3 ATP → รวมสุทธิ <strong>30 ATP</strong> (เกณฑ์เก่า = 36 ATP)
        </li>
      </ul>
    </div>
  </section>

  <!-- SECTION 3.5: CELL DIVISION (MITOSIS & MEIOSIS) -->
  <section class="card" id="sec-ch3-division">
    <div class="section-title">
      <div class="section-num">3.5</div>
      <h3>การแบ่งเซลล์ (Cell Division): โครโมโซม วัฏจักรเซลล์ ไมโทซิส และไมโอซิส</h3>
    </div>

    <p>การแบ่งเซลล์ของยูแคริโอตประกอบด้วย 2 ขั้นตอนหลักคือ <strong>การแบ่งนิวเคลียส (Karyokinesis)</strong> ซึ่งแบ่งได้เป็น 2 แบบคือ <strong>ไมโทซิส (Mitosis)</strong> และ <strong>ไมโอซิส (Meiosis)</strong> แล้วตามด้วย <strong>การแบ่งไซโทพลาซึม (Cytokinesis)</strong> เพื่อการเติบโต ทดแทนเซลล์ที่เสียหาย และสร้างเซลล์สืบพันธุ์</p>

    <!-- Real Image from Textbook: Chromosome Structure -->
    <figure class="bio-figure compact">
      <div class="bio-img-wrap">
        <img src="images/ch3/chromosome-structure.png" alt="โครงสร้างของโครโมโซม ซิสเตอร์โครมาทิด เซนโทรเมียร์ ไคนีโทคอร์ และฮอมอโลกัสโครโมโซม" loading="lazy" onerror="handleBioImgError(this)" />
      </div>
      <figcaption><strong>ภาพที่ 3.7:</strong> โครงสร้างของโครโมโซม (Chromosome) แสดงการขดตัวของโครมาทิน ซิสเตอร์โครมาทิด (Sister chromatid) ตำแหน่งเซนโทรเมียร์ (Centromere) ไคนีโทคอร์ (Kinetochore) และคู่ฮอมอโลกัสโครโมโซม (2n vs n)</figcaption>
    </figure>

    <!-- SVG Diagram: Cell Cycle & DNA Content Graph -->
    <div class="svg-stage">
      <svg viewBox="0 0 760 218" width="100%" height="auto" style="min-width:600px; font-family:'IBM Plex Sans Thai',sans-serif;" role="img" aria-label="แผนผังวัฏจักรเซลล์ G1 S G2 M และกราฟปริมาณ DNA ในแต่ละระยะ">
        <rect x="4" y="4" width="752" height="210" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">วัฏจักรเซลล์ (Cell Cycle) และการเปลี่ยนแปลงปริมาณ DNA ในการแบ่งแบบไมโทซิส</text>

        <!-- Left: Cell Cycle Phases -->
        <rect x="20" y="40" width="335" height="160" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
        <text x="187" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">ระยะอินเตอร์เฟส (Interphase — นานที่สุด)</text>

        <rect x="34" y="70" width="96" height="62" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
        <text x="82" y="89" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">ระยะ G₁</text>
        <text x="82" y="105" text-anchor="middle" font-size="9" fill="#334155">เซลล์โต สังเคราะห์</text>
        <text x="82" y="118" text-anchor="middle" font-size="9" fill="#334155">โปรตีน/ออร์แกเนลล์</text>

        <path d="M132 101 L141 101" stroke="#475569" stroke-width="1.6"/>

        <rect x="142" y="70" width="96" height="62" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <text x="190" y="89" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">ระยะ S</text>
        <text x="190" y="105" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">จำลอง DNA (2เท่า)</text>
        <text x="190" y="118" text-anchor="middle" font-size="9" fill="#334155">ได้ 2 โครมาทิด</text>

        <path d="M240 101 L249 101" stroke="#475569" stroke-width="1.6"/>

        <rect x="250" y="70" width="92" height="62" rx="7" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="296" y="89" text-anchor="middle" font-size="11.5" font-weight="700" fill="#6d28d9">ระยะ G₂</text>
        <text x="296" y="105" text-anchor="middle" font-size="9" fill="#334155">เตรียมแบ่งเซลล์</text>
        <text x="296" y="118" text-anchor="middle" font-size="9" fill="#334155">2 เซนโทรโซม</text>

        <rect x="34" y="142" width="146" height="46" rx="7" fill="#f1f5f9" stroke="#64748b"/>
        <text x="107" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">ระยะ G₀ (พักตัว)</text>
        <text x="107" y="176" text-anchor="middle" font-size="8.8" fill="#475569">เซลล์ประสาท/กล้ามเนื้อลาย</text>

        <rect x="192" y="142" width="150" height="46" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
        <text x="267" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">ระยะ M Phase (แบ่งตัว)</text>
        <text x="267" y="176" text-anchor="middle" font-size="8.8" fill="#166534">P → M → A → T + Cytokinesis</text>

        <!-- Right: DNA Amount Graph -->
        <rect x="372" y="40" width="368" height="160" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
        <text x="556" y="59" text-anchor="middle" font-size="11.2" font-weight="700" fill="#1b5b1b">กราฟปริมาณ DNA ต่อเซลล์ (ออกสอบ A-Level บ่อย!)</text>

        <!-- Axes -->
        <line x1="418" y1="72" x2="418" y2="174" stroke="#475569" stroke-width="1.5"/>
        <line x1="418" y1="174" x2="722" y2="174" stroke="#475569" stroke-width="1.5"/>
        <text x="410" y="96" text-anchor="end" font-size="9.5" font-weight="700" fill="#dc2626">4C</text>
        <text x="410" y="135" text-anchor="end" font-size="9.5" font-weight="700" fill="#0284c7">2C</text>
        <line x1="418" y1="92" x2="720" y2="92" stroke="#e2e8f0" stroke-dasharray="3,3"/>
        <line x1="418" y1="131" x2="720" y2="131" stroke="#e2e8f0" stroke-dasharray="3,3"/>

        <!-- DNA Line: G1 (2C) -> S (2C to 4C) -> G2/P/M/A (4C) -> Cytokinesis drop to 2C -->
        <polyline points="424,131 482,131 542,92 652,92 666,131 716,131" fill="none" stroke="#16a34a" stroke-width="2.8"/>
        <text x="453" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">G₁</text>
        <text x="512" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">S</text>
        <text x="568" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6d28d9">G₂</text>
        <text x="625" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">P-M-A-T</text>
        <text x="692" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">เซลล์ลูก</text>
        <text x="598" y="83" text-anchor="middle" font-size="8.6" font-weight="600" fill="#dc2626">Anaphase ยังเป็น 4C จนกว่าจะแบ่งไซโทพลาซึม!</text>
      </svg>
    </div>

    <div class="grid-2">
      <div class="mini-card">
        <h5>🔄 ขั้นตอนการแบ่งเซลล์แบบไมโทซิส (Mitosis)</h5>
        <ul>
          <li><strong>1. โพรเฟส (Prophase):</strong> โครมาทินขดสั้นหนาเห็นเป็นแท่งโครโมโซม (2 โครมาทิด), เยื่อหุ้มนิวเคลียสและนิวคลีโอลัสสลายตัว, เซนโทรโซมเคลื่อนไปขั้วเซลล์และสร้าง<strong>เส้นใยสปินเดิล</strong> (พืชไม่มีเซนทริโอลแต่สร้างสปินเดิลได้)</li>
          <li><strong>2. เมทาเฟส (Metaphase):</strong> เส้นใยสปินเดิลจับไคนีโทคอร์ ดึงโครโมโซมมาเรียงตัวแนวระนาบกึ่งกลางเซลล์ (<strong>Metaphase plate</strong>) โครโมโซมหดสั้นที่สุด เหมาะสำหรับนับจำนวนและศึกษารูปร่างโครโมโซม</li>
          <li><strong>3. แอนาเฟส (Anaphase):</strong> เส้นใยสปินเดิลหดสั้น ดึง<strong>ซิสเตอร์โครมาทิดแยกออกจากกัน</strong>ไปขั้วตรงข้าม ทำให้แต่ละโครโมโซมมี 1 โครมาทิด (จำนวนโครโมโซมในเซลล์เพิ่มชั่วคราวเป็น 2 เท่า)</li>
          <li><strong>4. เทโลเฟส (Telophase) &amp; Cytokinesis:</strong> สร้างเยื่อหุ้มนิวเคลียสและนิวคลีโอลัสใหม่ โครโมโซมคลายตัวเป็นโครมาทิน แล้วแบ่งไซโทพลาซึมได้<strong>เซลล์ลูก 2 เซลล์ (2n เท่าเดิม)</strong></li>
        </ul>
      </div>

      <div class="mini-card">
        <h5>🧬 การแบ่งไซโทพลาซึม &amp; จุดตรวจสอบวัฏจักรเซลล์</h5>
        <ul>
          <li><strong>เซลล์สัตว์ (Cleavage furrow):</strong> เยื่อหุ้มเซลล์คอดกิ่วเข้าหากันตรงกลางโดยการทำงานของวงแหวนโปรตีน<strong>ไมโครฟิลาเมนต์ (Actin)</strong> จนขาดออกเป็น 2 เซลล์</li>
          <li><strong>เซลล์พืช (Cell plate):</strong> ถุงเวสิเคิลจาก<strong>กอลจิคอมเพล็กซ์</strong>มารวมตัวตรงกลางสร้าง<strong>แผ่นกั้นเซลล์</strong> ขยายออกไปเชื่อมผนังเซลล์เดิมและสะสมเซลลูโลส</li>
          <li><strong>จุดตรวจสอบ (Checkpoints):</strong> ควบคุมวัฏจักรเซลล์ที่ <em>G₁ checkpoint</em> (ตรวจขนาดเซลล์/สารอาหาร/DNA), <em>G₂ checkpoint</em> (ตรวจความสมบูรณ์การจำลอง DNA) และ <em>M checkpoint</em> (ตรวจสปินเดิลจับไคนีโทคอร์ครบก่อนเข้า Anaphase) หากควบคุมไม่ได้จะเกิด<strong>เซลล์มะเร็ง</strong></li>
        </ul>
      </div>
    </div>

    <!-- Real Image from Textbook: Mitosis Stages -->
    <figure class="bio-figure compact">
      <div class="bio-img-wrap">
        <img src="images/ch3/mitosis-stages.png" alt="ระยะต่างๆ ของการแบ่งเซลล์แบบไมโทซิสและการแบ่งไซโทพลาซึมในเซลล์พืชและเซลล์สัตว์" loading="lazy" onerror="handleBioImgError(this)" />
      </div>
      <figcaption><strong>ภาพที่ 3.8:</strong> การแบ่งเซลล์แบบไมโทซิส (อินเตอร์เฟส โพรเฟส เมทาเฟส แอนาเฟส เทโลเฟส) และการแบ่งไซโทพลาซึมของเซลล์สัตว์ (คอดกิ่ว) กับเซลล์พืช (แผ่นกั้นเซลล์)</figcaption>
    </figure>

    <!-- SVG Diagram: Meiosis I & Meiosis II Key Events -->
    <div class="svg-stage">
      <svg viewBox="0 0 760 210" width="100%" height="auto" style="min-width:600px; font-family:'IBM Plex Sans Thai',sans-serif;" role="img" aria-label="แผนผังสรุปไมโอซิส I และไมโอซิส II พร้อมการเปลี่ยนแปลงจำนวนโครโมโซมและโครมาทิด">
        <rect x="4" y="4" width="752" height="202" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">สรุปกลไกการแบ่งเซลล์แบบไมโอซิส (Meiosis) — ตัวอย่างเซลล์แม่ 2n = 4 (4 โครมาทิดใน G₁ → 8 โครมาทิดใน G₂)</text>

        <!-- Start Cell -->
        <rect x="18" y="44" width="112" height="146" rx="9" fill="#fefce8" stroke="#ca8a04" stroke-width="1.6"/>
        <text x="74" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">เซลล์แม่ (G₂)</text>
        <text x="74" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">2n = 4</text>
        <text x="74" y="106" text-anchor="middle" font-size="9.5" fill="#475569">(8 โครมาทิด)</text>
        <text x="74" y="132" text-anchor="middle" font-size="9" fill="#334155">มีฮอมอโลกัส</text>
        <text x="74" y="146" text-anchor="middle" font-size="9" fill="#334155">โครโมโซม 2 คู่</text>

        <path d="M133 117 L152 117" stroke="#288028" stroke-width="2"/><polygon points="155,117 148,113 148,121" fill="#288028"/>

        <!-- Meiosis I Box -->
        <rect x="158" y="44" width="256" height="146" rx="9" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
        <rect x="158" y="44" width="256" height="26" rx="9" fill="#0284c7"/>
        <text x="286" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">ไมโอซิส I (ลดจำนวนโครโมโซม 2n → n)</text>
        <text x="170" y="88" font-size="10" font-weight="700" fill="#075985">• Prophase I: เกิด Crossing over ที่ Chiasma</text>
        <text x="170" y="106" font-size="10" fill="#1e3a8a">• Metaphase I: ฮอมอโลกัสเรียงคู่กลางเซลล์</text>
        <text x="170" y="124" font-size="10" font-weight="700" fill="#dc2626">• Anaphase I: แยกฮอมอโลกัสโครโมโซม</text>
        <text x="180" y="139" font-size="9.2" fill="#475569">(แต่ละแท่งยังมี 2 โครมาทิดครบ!)</text>
        <text x="170" y="159" font-size="10" font-weight="700" fill="#0369a1">→ ได้ 2 เซลล์: n = 2 (เซลล์ละ 4 โครมาทิด)</text>
        <text x="170" y="177" font-size="9.2" fill="#64748b">พักสั้นๆ ที่ Interkinesis (ไม่มีการจำลอง DNA)</text>

        <path d="M417 117 L436 117" stroke="#288028" stroke-width="2"/><polygon points="439,117 432,113 432,121" fill="#288028"/>

        <!-- Meiosis II Box -->
        <rect x="442" y="44" width="184" height="146" rx="9" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.8"/>
        <rect x="442" y="44" width="184" height="26" rx="9" fill="#7c3aed"/>
        <text x="534" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">ไมโอซิส II (คล้ายไมโทซิส)</text>
        <text x="454" y="88" font-size="10" fill="#5b21b6">• Prophase II: สร้างสปินเดิลใหม่</text>
        <text x="454" y="107" font-size="10" fill="#5b21b6">• Metaphase II: เรียงเดี่ยวกลางเซลล์</text>
        <text x="454" y="126" font-size="10" font-weight="700" fill="#dc2626">• Anaphase II: แยกซิสเตอร์</text>
        <text x="464" y="141" font-size="10" font-weight="700" fill="#dc2626">โครมาทิดออกจากกัน</text>
        <text x="454" y="162" font-size="10" fill="#5b21b6">• Telophase II + Cytokinesis</text>

        <path d="M629 117 L646 117" stroke="#288028" stroke-width="2"/><polygon points="649,117 642,113 642,121" fill="#288028"/>

        <!-- End 4 Cells -->
        <rect x="652" y="44" width="90" height="146" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
        <text x="697" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">เซลล์ลูกสุทธิ</text>
        <text x="697" y="92" text-anchor="middle" font-size="12.5" font-weight="700" fill="#15803d">4 เซลล์</text>
        <text x="697" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">n = 2</text>
        <text x="697" y="132" text-anchor="middle" font-size="9.2" fill="#334155">(2 โครมาทิด)</text>
        <text x="697" y="156" text-anchor="middle" font-size="9" font-weight="600" fill="#166534">พันธุกรรม</text>
        <text x="697" y="170" text-anchor="middle" font-size="9" font-weight="600" fill="#166534">ต่างจากแม่</text>
      </svg>
    </div>

    <!-- Real Image from Textbook: Meiosis I & Meiosis II -->
    <figure class="bio-figure compact">
      <div class="bio-img-wrap">
        <img src="images/ch3/meiosis-stages.png" alt="การเกิดครอสซิงโอเวอร์ในโพรเฟส I และขั้นตอนการแบ่งเซลล์แบบไมโอซิส I และไมโอซิส II" loading="lazy" onerror="handleBioImgError(this)" />
      </div>
      <figcaption><strong>ภาพที่ 3.9:</strong> การเกิดครอสซิงโอเวอร์ (Crossing over) ของนอนซิสเตอร์โครมาทิดในระยะโพรเฟส I และลำดับขั้นตอนของไมโอซิส I (Meiosis I) และไมโอซิส II (Meiosis II)</figcaption>
    </figure>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:24%;">ประเด็นเปรียบเทียบ</th>
            <th style="width:38%;">การแบ่งเซลล์แบบไมโทซิส (Mitosis)</th>
            <th style="width:38%;">การแบ่งเซลล์แบบไมโอซิส (Meiosis)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ชนิดเซลล์ที่เกิดและหน้าที่</strong></td>
            <td>เซลล์ร่างกาย (Somatic cell) — เพื่อการเติบโต ซ่อมแซม และสืบพันธุ์แบบไม่อาศัยเพศ</td>
            <td>เซลล์ต้นกำเนิดเซลล์สืบพันธุ์ — สร้างอสุจิ ไข่ (ในสัตว์) หรือสปอร์ (ในพืช)</td>
          </tr>
          <tr>
            <td><strong>จำนวนครั้งที่แบ่งนิวเคลียส</strong></td>
            <td>แบ่ง 1 ครั้ง (ได้เซลล์ลูก <strong>2 เซลล์</strong>)</td>
            <td>แบ่งต่อเนื่อง 2 ครั้ง: Meiosis I และ II (ได้เซลล์ลูก <strong>4 เซลล์</strong>)</td>
          </tr>
          <tr>
            <td><strong>การเข้าคู่ฮอมอโลกัส &amp; Crossing over</strong></td>
            <td><strong>ไม่มี</strong>การเข้าคู่ฮอมอโลกัสโครโมโซม และไม่เกิด Crossing over</td>
            <td><strong>เกิดใน Prophase I</strong> (Synapsis + แลกเปลี่ยนชิ้นส่วนนอนซิสเตอร์โครมาทิดที่ Chiasma)</td>
          </tr>
          <tr>
            <td><strong>การเรียงตัวในระยะเมทาเฟส</strong></td>
            <td>โครโมโซมเรียงตัว<strong>แถวเดี่ยว</strong>กลางเซลล์ (Metaphase plate)</td>
            <td><strong>Metaphase I:</strong> เรียงตัว<strong>เป็นคู่ๆ</strong> (Tetrad / Bivalent)<br><strong>Metaphase II:</strong> เรียงตัวแถวเดี่ยว</td>
          </tr>
          <tr>
            <td><strong>สิ่งที่แยกในระยะแอนาเฟส</strong></td>
            <td><strong>ซิสเตอร์โครมาทิด</strong>แยกออกจากกัน</td>
            <td><strong>Anaphase I:</strong> <strong>ฮอมอโลกัสโครโมโซม</strong>แยกจากกัน<br><strong>Anaphase II:</strong> <strong>ซิสเตอร์โครมาทิด</strong>แยกจากกัน</td>
          </tr>
          <tr>
            <td><strong>จำนวนโครโมโซมและพันธุกรรมเซลล์ลูก</strong></td>
            <td><strong>เท่าเดิม (2n → 2n)</strong> และมีข้อมูลพันธุกรรม<strong>เหมือนกัน</strong>ทุกประการ</td>
            <td><strong>ลดลงครึ่งหนึ่ง (2n → n)</strong> และมีข้อมูลพันธุกรรม<strong>แตกต่างกัน</strong> (เกิดความแปรผันทางพันธุกรรม)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="callout alevel">
      <span class="alevel-badge">จุดเน้น A-Level</span>
      <strong>สูตรลัดนับจำนวนโครโมโซมและโครมาทิด (ออกสอบคำนวณทุกปี):</strong>
      <ul style="margin-bottom:0;">
        <li><strong>หลักการนับ:</strong> <strong>จำนวนโครโมโซม = จำนวนเซนโทรเมียร์</strong> (1 เซนโทรเมียร์ = 1 โครโมโซม เสมอ ไม่ว่าแท่งนั้นจะมี 1 หรือ 2 โครมาทิด)</li>
        <li><strong>ตัวอย่างเซลล์ร่างกายมนุษย์ (2n = 46):</strong>
          <br>– ระยะ <strong>G<sub>1</sub></strong>: 46 โครโมโซม, 46 โครมาทิด (DNA = 2C)
          <br>– ระยะ <strong>G<sub>2</sub> / Prophase / Metaphase</strong>: 46 โครโมโซม, <strong>92 โครมาทิด</strong> (DNA = 4C)
          <br>– ระยะ <strong>Anaphase (ไมโทซิส)</strong>: เซนโทรเมียร์แยกออกชั่วคราวก่อนแบ่งไซโทพลาซึม → <strong>92 โครโมโซม, 92 โครมาทิด</strong> (DNA = 4C) → พอแบ่งไซโทพลาซึมเสร็จจะได้เซลล์ละ 46 โครโมโซม, 46 โครมาทิด
          <br>– ระยะ <strong>สิ้นสุด Meiosis I (ได้ 2 เซลล์)</strong>: เซลล์ละ <strong>23 โครโมโซม (n), 46 โครมาทิด</strong> → <strong>สิ้นสุด Meiosis II (ได้ 4 เซลล์)</strong>: เซลล์ละ <strong>23 โครโมโซม (n), 23 โครมาทิด</strong>
        </li>
      </ul>
    </div>
  </section>

  <!-- SECTION 3.6: INTERACTIVE LAB 3 -->
  <section class="card" id="sec-ch3-lab">
    <div class="section-title">
      <div class="section-num">3.6</div>
      <h3>แล็บจำลอง: ห้องปฏิบัติการเซลล์ครบวงจร (การแบ่งเซลล์ ATP ออสโมซิส กล้อง และการลำเลียงสาร)</h3>
    </div>

    <p>เลือกโหมดการทดลองด้านล่างทั้ง 5 โหมด เพื่อฝึกนับจำนวนโครโมโซม–โครมาทิดในไมโทซิสและไมโอซิส คำนวณบัญชี ATP การหายใจระดับเซลล์ ทดลองออสโมซิส และคำนวณกำลังขยายกล้องจุลทรรศน์:</p>

    <div class="sim-panel">
      <div class="tool-title">🔬 Interactive Lab 3: ห้องปฏิบัติการเซลล์และการทำงานของเซลล์ (Complete Cell Lab)</div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;" id="ch3LabTabs">
        <button class="btn-sm outline active" type="button" data-mode="division" onclick="selectCh3LabMode('division')">1. การแบ่งเซลล์ (Mitosis &amp; Meiosis)</button>
        <button class="btn-sm outline" type="button" data-mode="respiration" onclick="selectCh3LabMode('respiration')">2. การหายใจระดับเซลล์ &amp; ATP</button>
        <button class="btn-sm outline" type="button" data-mode="osmosis" onclick="selectCh3LabMode('osmosis')">3. ออสโมซิส (สัตว์ vs พืช)</button>
        <button class="btn-sm outline" type="button" data-mode="microscope" onclick="selectCh3LabMode('microscope')">4. กล้องจุลทรรศน์ (กำลังขยาย &amp; FOV)</button>
        <button class="btn-sm outline" type="button" data-mode="transport" onclick="selectCh3LabMode('transport')">5. จำแนกการลำเลียงสาร</button>
      </div>

      <div class="svg-stage" id="ch3LabStage"></div>

      <div class="controls-grid-spacious" style="margin-bottom:12px;" id="ch3LabControls"></div>

      <div class="reading-box" id="ch3LabReading"></div>
    </div>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== INTERACTIVE LAB 3 ENGINE ====================
let activeCh3Mode = 'division';
let ch3State = {
  divType: 'mitosis',   // mitosis | meiosis
  divStageIdx: 0,       // index into stages array
  diploid2n: 4,         // 4, 6, 8, 46
  glucoseMol: 1,
  respMode: 'aerobic32',
  extConc: 0.9,
  ocular: 10,
  objective: 40,
  realSizeUm: 50,
  sampleKey: 'o2'
};

const CH3_MITOSIS_STAGES = [
  { key: 'g1', name: 'ระยะอินเตอร์เฟส (G₁)', chrMult: 1, tidMult: 1, dna: '2C', ploidy: '2n', desc: 'โครโมโซมยังไม่จำลองตัว มีลักษณะเป็นเส้นใยโครมาทิน (1 โครโมโซม = 1 โครมาทิด)' },
  { key: 'g2', name: 'ระยะ G₂ / โพรเฟส / เมทาเฟส', chrMult: 1, tidMult: 2, dna: '4C', ploidy: '2n', desc: 'ผ่านระยะ S มาแล้ว โครโมโซมแต่ละแท่งประกอบด้วย 2 ซิสเตอร์โครมาทิดยึดกันที่เซนโทรเมียร์ (ในเมทาเฟสเรียงตัวแถวเดี่ยวกลางเซลล์)' },
  { key: 'ana', name: 'ระยะแอนาเฟส (Anaphase — ก่อนแบ่งไซโทพลาซึม)', chrMult: 2, tidMult: 2, dna: '4C', ploidy: '2n (ชั่วคราว 4n)', desc: 'ซิสเตอร์โครมาทิดแยกออกจากกันไปขั้วเซลล์ เซนโทรเมียร์แยกเป็น 2 เท่า จำนวนโครโมโซมในเซลล์จึงเพิ่มเป็น 2 เท่าชั่วคราว' },
  { key: 'end', name: 'สิ้นสุดไมโทซิส + แบ่งไซโทพลาซึม (ได้ 2 เซลล์ลูก)', chrMult: 1, tidMult: 1, dna: '2C / เซลล์', ploidy: '2n / เซลล์', desc: 'ได้เซลล์ลูก 2 เซลล์ แต่ละเซลล์มีจำนวนโครโมโซมและพันธุกรรมเหมือนเซลล์แม่ทุกประการ' }
];

const CH3_MEIOSIS_STAGES = [
  { key: 'g1', name: 'ระยะอินเตอร์เฟส (G₁ ก่อนเริ่มไมโอซิส)', chrMult: 1, tidMult: 1, dna: '2C', ploidy: '2n', desc: 'เซลล์ต้นกำเนิดเซลล์สืบพันธุ์ในระยะ G₁ โครโมโซมแต่ละแท่งยังเป็นสายเดี่ยว (1 โครมาทิด)' },
  { key: 'p1', name: 'โพรเฟส I / เมทาเฟส I (Meiosis I)', chrMult: 1, tidMult: 2, dna: '4C', ploidy: '2n', desc: 'ฮอมอโลกัสโครโมโซมเข้าคู่กัน เกิด Crossing over ที่ Chiasma และเรียงตัวเป็นคู่ๆ กลางเซลล์ในเมทาเฟส I' },
  { key: 'end1', name: 'สิ้นสุดไมโอซิส I + แบ่งไซโทพลาซึม (ได้ 2 เซลล์)', chrMult: 0.5, tidMult: 1, dna: '2C / เซลล์', ploidy: 'n (แฮพลอยด์)', desc: 'ฮอมอโลกัสโครโมโซมแยกจากกันแล้ว จำนวนโครโมโซมต่อเซลล์ลดลงครึ่งหนึ่งเหลือ n แต่แต่ละแท่งยังมี 2 โครมาทิด' },
  { key: 'a2', name: 'แอนาเฟส II (Meiosis II — ก่อนแบ่งไซโทพลาซึม)', chrMult: 1, tidMult: 1, dna: '2C / เซลล์', ploidy: 'n (แยกโครมาทิด)', desc: 'ซิสเตอร์โครมาทิดแยกออกจากกันไปคนละขั้วของแต่ละเซลล์ (คล้ายแอนาเฟสของไมโทซิส)' },
  { key: 'end2', name: 'สิ้นสุดไมโอซิส II + แบ่งไซโทพลาซึม (ได้ 4 เซลล์ลูก)', chrMult: 0.5, tidMult: 0.5, dna: '1C / เซลล์', ploidy: 'n (แฮพลอยด์)', desc: 'ได้เซลล์ลูกสุทธิ 4 เซลล์ แต่ละเซลล์มีโครโมโซม n (แท่งละ 1 โครมาทิด) และมีความหลากหลายทางพันธุกรรม' }
];

const CH3_TRANSPORT_SAMPLES = {
  o2: {
    name: 'แก๊สออกซิเจน (O₂) จากถุงลมปอดเข้าสู่เม็ดเลือดแดง',
    type: 'การแพร่แบบธรรมดา (Simple Diffusion)',
    group: 'Passive Transport',
    gradient: 'ความเข้มข้นสูง → ต่ำ',
    protein: 'ไม่ใช้โปรตีน (ผ่านชั้นฟอสโฟลิพิดโดยตรง)',
    atp: 'ไม่ใช้ ATP',
    color: '#16a34a',
    detail: 'O₂ เป็นโมเลกุลขนาดเล็กและไม่มีขั้ว จึงแทรกผ่านส่วนหางไฮโดรโฟบิกของฟอสโฟลิพิดได้โดยตรงตามความชันความเข้มข้น'
  },
  glucose: {
    name: 'กลูโคสเข้าสู่เซลล์เม็ดเลือดแดง (GLUT transporter)',
    type: 'การแพร่แบบฟาซิลิเทต (Facilitated Diffusion)',
    group: 'Passive Transport',
    gradient: 'ความเข้มข้นสูง → ต่ำ',
    protein: 'ใช้โปรตีนตัวพาจำเพาะ (Carrier protein)',
    atp: 'ไม่ใช้ ATP',
    color: '#0284c7',
    detail: 'กลูโคสเป็นโมเลกุลมีขั้วและค่อนข้างใหญ่ ผ่านชั้นลิพิดเองไม่ได้ จึงต้องอาศัยโปรตีนตัวพาช่วยลำเลียงจากด้านเข้มข้นสูงไปต่ำ'
  },
  water: {
    name: 'น้ำเคลื่อนที่เข้าสู่เซลล์รากพืชผ่านช่อง Aquaporin',
    type: 'ออสโมซิส (Osmosis)',
    group: 'Passive Transport',
    gradient: 'ศักย์น้ำสูง (เจือจาง) → ศักย์น้ำต่ำ (เข้มข้นกว่า)',
    protein: 'ผ่านชั้นลิพิดได้เล็กน้อย และผ่านเร็วมากทางโปรตีนช่อง Aquaporin',
    atp: 'ไม่ใช้ ATP',
    color: '#0891b2',
    detail: 'น้ำในดินมักเจือจางกว่าของเหลวในแวคิวโอลของขนราก น้ำจึงออสโมซิสเข้าสู่เซลล์รากอย่างต่อเนื่องโดยไม่ใช้พลังงาน ATP'
  },
  nak: {
    name: 'ปั๊มโซเดียม–โพแทสเซียม (Na⁺/K⁺ Pump) ที่เซลล์ประสาท',
    type: 'แอกทีฟทรานสปอร์ต (Active Transport)',
    group: 'Active Transport',
    gradient: 'ความเข้มข้นต่ำ → สูง (ต้านความชัน)',
    protein: 'ใช้โปรตีนตัวพาจำเพาะ (Na⁺/K⁺ ATPase)',
    atp: 'ใช้พลังงานจาก ATP (สลายเป็น ADP + Pi)',
    color: '#dc2626',
    detail: 'ทุก 1 ATP จะปั๊ม 3Na⁺ ออกนอกเซลล์ และปั๊ม 2K⁺ เข้าสู่เซลล์ เพื่อรักษาความต่างศักย์เยื่อหุ้มเซลล์ประสาทในระยะพัก'
  },
  phago: {
    name: 'เม็ดเลือดขาวจับกินแบคทีเรียที่บุกรุกร่างกาย',
    type: 'ฟาโกไซโทซิส (Phagocytosis — เอนโดไซโทซิส)',
    group: 'Bulk / Vesicular Transport',
    gradient: 'ไม่ขึ้นกับความชันความเข้มข้น (นำเข้าสารขนาดใหญ่)',
    protein: 'ใช้การยืดหดของไมโครฟิลาเมนต์และเยื่อหุ้มเซลล์โอบล้อม',
    atp: 'ใช้พลังงาน ATP',
    color: '#7c3aed',
    detail: 'เซลล์ยื่นเท้าเทียม (Pseudopodia) โอบล้อมแบคทีเรียเกิดเป็น Phagosome แล้วรวมกับไลโซโซมเพื่อย่อยสลายเชื้อโรค'
  },
  insulin: {
    name: 'เซลล์เบตาในตับอ่อนหลั่งฮอร์โมนอินซูลินสู่กระแสเลือด',
    type: 'เอกโซไซโทซิส (Exocytosis)',
    group: 'Bulk / Vesicular Transport',
    gradient: 'ไม่ขึ้นกับความชันความเข้มข้น (ส่งออกสารขนาดใหญ่)',
    protein: 'ถุงเวสิเคิลจากกอลจิคอมเพล็กซ์เคลื่อนที่มารวมกับเยื่อหุ้มเซลล์',
    atp: 'ใช้พลังงาน ATP',
    color: '#9333ea',
    detail: 'โปรตีนอินซูลินถูกสังเคราะห์ที่ RER ดัดแปลงและบรรจุใส่เวสิเคิลที่กอลจิ แล้วเชื่อมเยื่อหุ้มเพื่อปล่อยออกนอกเซลล์'
  }
};

function selectCh3LabMode(mode) {
  activeCh3Mode = mode;
  document.querySelectorAll('#ch3LabTabs .btn-sm').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
  renderCh3Controls();
  updateCh3Lab();
}

function renderCh3Controls() {
  const ctrl = document.getElementById('ch3LabControls');
  if (!ctrl) return;

  if (activeCh3Mode === 'division') {
    const stages = ch3State.divType === 'mitosis' ? CH3_MITOSIS_STAGES : CH3_MEIOSIS_STAGES;
    if (ch3State.divStageIdx >= stages.length) ch3State.divStageIdx = 0;

    ctrl.innerHTML = `
      <div class="control-group">
        <div class="field" style="margin:0;">
          <label for="ch3DivTypeSel">รูปแบบการแบ่งเซลล์:</label>
          <select id="ch3DivTypeSel" onchange="ch3State.divType = this.value; ch3State.divStageIdx = 0; renderCh3Controls(); updateCh3Lab();">
            <option value="mitosis" ${ch3State.divType === 'mitosis' ? 'selected' : ''}>ไมโทซิส (Mitosis — เซลล์ร่างกาย 2n → 2n)</option>
            <option value="meiosis" ${ch3State.divType === 'meiosis' ? 'selected' : ''}>ไมโอซิส (Meiosis — สร้างเซลล์สืบพันธุ์ 2n → n)</option>
          </select>
        </div>
      </div>
      <div class="control-group">
        <div class="field" style="margin:0;">
          <label for="ch3DiploidSel">จำนวนโครโมโซมตั้งต้นของเซลล์แม่ (2n):</label>
          <select id="ch3DiploidSel" onchange="ch3State.diploid2n = parseInt(this.value, 10); updateCh3Lab();">
            <option value="4" ${ch3State.diploid2n === 4 ? 'selected' : ''}>2n = 4 (สิ่งมีชีวิตจำลอง 2 คู่)</option>
            <option value="6" ${ch3State.diploid2n === 6 ? 'selected' : ''}>2n = 6 (3 คู่)</option>
            <option value="8" ${ch3State.diploid2n === 8 ? 'selected' : ''}>2n = 8 (แมลงหวี่ 4 คู่)</option>
            <option value="46" ${ch3State.diploid2n === 46 ? 'selected' : ''}>2n = 46 (มนุษย์ 23 คู่)</option>
          </select>
        </div>
      </div>
      <div class="control-group" style="grid-column: 1 / -1;">
        <div class="field" style="margin:0;">
          <label for="ch3DivStageSel">เลือกระยะการแบ่งเซลล์ที่ต้องการตรวจสอบ:</label>
          <select id="ch3DivStageSel" onchange="ch3State.divStageIdx = parseInt(this.value, 10); updateCh3Lab();">
            ${stages.map((s, idx) => `<option value="${idx}" ${ch3State.divStageIdx === idx ? 'selected' : ''}>${idx + 1}. ${s.name}</option>`).join('')}
          </select>
        </div>
      </div>
    `;
  } else if (activeCh3Mode === 'respiration') {
    ctrl.innerHTML = `
      <div class="control-group">
        <div class="field" style="margin:0;">
          <label for="ch3RespSel">เลือกรูปแบบการหายใจระดับเซลล์:</label>
          <select id="ch3RespSel" onchange="ch3State.respMode = this.value; updateCh3Lab();">
            <option value="aerobic32" ${ch3State.respMode === 'aerobic32' ? 'selected' : ''}>ใช้ออกซิเจน — ตับ/หัวใจ/ไต (Malate-aspartate = 32 ATP/กลูโคส)</option>
            <option value="aerobic30" ${ch3State.respMode === 'aerobic30' ? 'selected' : ''}>ใช้ออกซิเจน — กล้ามเนื้อ/สมอง (Glycerol-3-P = 30 ATP/กลูโคส)</option>
            <option value="alcohol" ${ch3State.respMode === 'alcohol' ? 'selected' : ''}>ไม่ใช้ออกซิเจน — การหมักแอลกอฮอล์ (ยีสต์/พืช = 2 ATP/กลูโคส)</option>
            <option value="lactic" ${ch3State.respMode === 'lactic' ? 'selected' : ''}>ไม่ใช้ออกซิเจน — การหมักกรดแลกติก (กล้ามเนื้อ = 2 ATP/กลูโคส)</option>
          </select>
        </div>
      </div>
      <div class="control-group">
        <div class="field" style="margin:0;">
          <label for="ch3GlucSlider">จำนวนโมเลกุลกลูโคส (C₆H₁₂O₆): <strong id="ch3GlucVal">${ch3State.glucoseMol} โมเลกุล</strong></label>
          <input type="range" id="ch3GlucSlider" min="1" max="10" step="1" value="${ch3State.glucoseMol}" oninput="ch3State.glucoseMol = parseInt(this.value, 10); document.getElementById('ch3GlucVal').textContent = ch3State.glucoseMol + ' โมเลกุล'; updateCh3Lab();" />
        </div>
      </div>
    `;
  } else if (activeCh3Mode === 'osmosis') {
    ctrl.innerHTML = `
      <div class="control-group">
        <div class="field" style="margin:0;">
          <label for="ch3ConcSlider">ความเข้มข้นสารละลายภายนอกเซลล์ (% NaCl เทียบกับในเซลล์ 0.9%): <strong id="ch3ConcVal">${ch3State.extConc.toFixed(1)}%</strong></label>
          <input type="range" id="ch3ConcSlider" min="0" max="2.0" step="0.1" value="${ch3State.extConc}" oninput="ch3State.extConc = parseFloat(this.value); document.getElementById('ch3ConcVal').textContent = ch3State.extConc.toFixed(1) + '%'; updateCh3Lab();" />
        </div>
      </div>
      <div class="control-group" style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
        <button class="btn-sm secondary" type="button" onclick="ch3State.extConc=0.2; document.getElementById('ch3ConcSlider').value=0.2; document.getElementById('ch3ConcVal').textContent='0.2%'; updateCh3Lab();">Hypotonic (0.2%)</button>
        <button class="btn-sm secondary" type="button" onclick="ch3State.extConc=0.9; document.getElementById('ch3ConcSlider').value=0.9; document.getElementById('ch3ConcVal').textContent='0.9%'; updateCh3Lab();">Isotonic (0.9%)</button>
        <button class="btn-sm secondary" type="button" onclick="ch3State.extConc=1.8; document.getElementById('ch3ConcSlider').value=1.8; document.getElementById('ch3ConcVal').textContent='1.8%'; updateCh3Lab();">Hypertonic (1.8%)</button>
      </div>
    `;
  } else if (activeCh3Mode === 'microscope') {
    ctrl.innerHTML = `
      <div class="control-group">
        <div class="field" style="margin:0;">
          <label for="ch3OcularSel">กำลังขยายเลนส์ใกล้ตา (Ocular):</label>
          <select id="ch3OcularSel" onchange="ch3State.ocular = parseInt(this.value, 10); updateCh3Lab();">
            <option value="10" ${ch3State.ocular === 10 ? 'selected' : ''}>10x (มาตรฐาน)</option>
            <option value="15" ${ch3State.ocular === 15 ? 'selected' : ''}>15x</option>
          </select>
        </div>
      </div>
      <div class="control-group">
        <div class="field" style="margin:0;">
          <label for="ch3ObjSel">กำลังขยายเลนส์ใกล้วัตถุ (Objective):</label>
          <select id="ch3ObjSel" onchange="ch3State.objective = parseInt(this.value, 10); updateCh3Lab();">
            <option value="4" ${ch3State.objective === 4 ? 'selected' : ''}>4x (หัวสแกน)</option>
            <option value="10" ${ch3State.objective === 10 ? 'selected' : ''}>10x (กำลังขยายต่ำ)</option>
            <option value="40" ${ch3State.objective === 40 ? 'selected' : ''}>40x (กำลังขยายสูง)</option>
            <option value="100" ${ch3State.objective === 100 ? 'selected' : ''}>100x (หัวแช่น้ำมัน)</option>
          </select>
        </div>
      </div>
      <div class="control-group">
        <div class="field" style="margin:0;">
          <label for="ch3SizeSlider">ขนาดวัตถุจริง (A): <strong id="ch3SizeVal">${ch3State.realSizeUm} µm</strong></label>
          <input type="range" id="ch3SizeSlider" min="10" max="200" step="10" value="${ch3State.realSizeUm}" oninput="ch3State.realSizeUm = parseInt(this.value, 10); document.getElementById('ch3SizeVal').textContent = ch3State.realSizeUm + ' µm'; updateCh3Lab();" />
        </div>
      </div>
    `;
  } else {
    ctrl.innerHTML = `
      <div class="control-group" style="grid-column: 1 / -1;">
        <div class="field" style="margin:0;">
          <label for="ch3TransSel">เลือกสถานการณ์การลำเลียงสารที่ต้องการวิเคราะห์:</label>
          <select id="ch3TransSel" onchange="ch3State.sampleKey = this.value; updateCh3Lab();">
            ${Object.entries(CH3_TRANSPORT_SAMPLES).map(([k, v]) => `<option value="${k}" ${ch3State.sampleKey === k ? 'selected' : ''}>${v.name}</option>`).join('')}
          </select>
        </div>
      </div>
    `;
  }
}

function updateCh3Lab() {
  const stage = document.getElementById('ch3LabStage');
  const reading = document.getElementById('ch3LabReading');
  if (!stage || !reading) return;

  if (activeCh3Mode === 'division') {
    const isMit = ch3State.divType === 'mitosis';
    const list = isMit ? CH3_MITOSIS_STAGES : CH3_MEIOSIS_STAGES;
    const st = list[ch3State.divStageIdx] || list[0];
    const base2n = ch3State.diploid2n;
    const chrCount = Math.round(base2n * st.chrMult);
    const tidCount = Math.round(base2n * st.tidMult);
    const tidPerChr = tidCount / chrCount;

    // Visual diagram on left (for 2n=4 schematic)
    let cellDiagram = '';
    if (isMit && st.key === 'g1') {
      cellDiagram = `
        <circle cx="195" cy="118" r="68" fill="#fefce8" stroke="#ca8a04" stroke-width="2.5"/>
        <circle cx="195" cy="118" r="36" fill="#f3e8ff" stroke="#7c3aed" stroke-dasharray="4,2"/>
        <path d="M175 105 Q195 95, 212 110 M178 128 Q198 118, 214 132" stroke="#0284c7" stroke-width="2.5" fill="none"/>
        <path d="M182 115 Q195 135, 206 102 M174 120 Q192 104, 210 124" stroke="#dc2626" stroke-width="2.5" fill="none"/>
        <text x="195" y="200" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">เส้นใยโครมาทิน (1 โครมาทิด/แท่ง)</text>
      `;
    } else if (isMit && st.key === 'g2') {
      cellDiagram = `
        <circle cx="195" cy="118" r="68" fill="#fefce8" stroke="#ca8a04" stroke-width="2.5"/>
        <line x1="127" y1="118" x2="263" y2="118" stroke="#94a3b8" stroke-dasharray="4,3"/>
        <g stroke-width="3" stroke-linecap="round">
          <path d="M156 104 L166 132 M166 104 L156 132" stroke="#0284c7"/>
          <path d="M180 104 L190 132 M190 104 L180 132" stroke="#60a5fa"/>
          <path d="M204 106 L212 130 M212 106 L204 130" stroke="#dc2626"/>
          <path d="M226 106 L234 130 M234 106 L226 130" stroke="#f87171"/>
        </g>
        <text x="195" y="200" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">โครโมโซม X (2 โครมาทิด) เรียงเดี่ยว</text>
      `;
    } else if (isMit && st.key === 'ana') {
      cellDiagram = `
        <ellipse cx="195" cy="118" rx="76" ry="62" fill="#fefce8" stroke="#ca8a04" stroke-width="2.5"/>
        <path d="M158 92 L164 82 L170 92 M182 92 L188 82 L194 92" stroke="#0284c7" stroke-width="3" fill="none"/>
        <path d="M206 94 L211 85 L216 94 M226 94 L231 85 L236 94" stroke="#dc2626" stroke-width="3" fill="none"/>
        <path d="M158 144 L164 154 L170 144 M182 144 L188 154 L194 144" stroke="#0284c7" stroke-width="3" fill="none"/>
        <path d="M206 142 L211 151 L216 142 M226 142 L231 151 L236 142" stroke="#dc2626" stroke-width="3" fill="none"/>
        <text x="195" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">ซิสเตอร์โครมาทิดแยกไปขั้วเซลล์</text>
      `;
    } else if (isMit && st.key === 'end') {
      cellDiagram = `
        <circle cx="145" cy="118" r="46" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
        <text x="145" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">เซลล์ 1 (2n)</text>
        <circle cx="245" cy="118" r="46" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
        <text x="245" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">เซลล์ 2 (2n)</text>
        <text x="195" y="200" text-anchor="middle" font-size="10" font-weight="600" fill="#15803d">ได้เซลล์ลูก 2 เซลล์ (2n เท่าเดิม)</text>
      `;
    } else if (!isMit && st.key === 'p1') {
      cellDiagram = `
        <circle cx="195" cy="118" r="68" fill="#eff6ff" stroke="#0284c7" stroke-width="2.5"/>
        <line x1="127" y1="118" x2="263" y2="118" stroke="#94a3b8" stroke-dasharray="4,3"/>
        <g stroke-width="3" stroke-linecap="round">
          <path d="M164 90 L174 114 M174 90 L164 114" stroke="#0284c7"/>
          <path d="M164 122 L174 146 M174 122 L164 146" stroke="#60a5fa"/>
          <path d="M214 92 L222 114 M222 92 L214 114" stroke="#dc2626"/>
          <path d="M214 122 L222 144 M222 122 L214 144" stroke="#f87171"/>
        </g>
        <text x="195" y="200" text-anchor="middle" font-size="10" font-weight="600" fill="#075985">ฮอมอโลกัสเข้าคู่ &amp; Crossing over</text>
      `;
    } else if (!isMit && st.key === 'end1') {
      cellDiagram = `
        <circle cx="145" cy="118" r="46" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
        <text x="145" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">เซลล์ 1 (n)</text>
        <text x="145" y="130" text-anchor="middle" font-size="9" fill="#334155">2 โครมาทิด/แท่ง</text>
        <circle cx="245" cy="118" r="46" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
        <text x="245" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">เซลล์ 2 (n)</text>
        <text x="245" y="130" text-anchor="middle" font-size="9" fill="#334155">2 โครมาทิด/แท่ง</text>
        <text x="195" y="200" text-anchor="middle" font-size="10" font-weight="600" fill="#0369a1">ได้ 2 เซลล์ (โครโมโซมลดเหลือ n)</text>
      `;
    } else if (!isMit && st.key === 'end2') {
      cellDiagram = `
        <circle cx="152" cy="88" r="30" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="152" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">n (1C)</text>
        <circle cx="238" cy="88" r="30" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="238" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">n (1C)</text>
        <circle cx="152" cy="154" r="30" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="152" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">n (1C)</text>
        <circle cx="238" cy="154" r="30" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="238" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">n (1C)</text>
        <text x="195" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">ได้เซลล์ลูก 4 เซลล์ (n, 1 โครมาทิด)</text>
      `;
    } else {
      cellDiagram = `
        <circle cx="195" cy="118" r="68" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2.5"/>
        <text x="195" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">${st.ploidy}</text>
        <text x="195" y="132" text-anchor="middle" font-size="10" fill="#475569">${tidPerChr} โครมาทิด/โครโมโซม</text>
        <text x="195" y="200" text-anchor="middle" font-size="10" font-weight="600" fill="#5b21b6">${st.name}</text>
      `;
    }

    stage.innerHTML = `
      <svg viewBox="0 0 740 214" width="100%" height="auto" style="min-width:560px; font-family:'IBM Plex Sans Thai',sans-serif;">
        <rect x="4" y="4" width="732" height="206" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="370" y="25" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b5b1b">${isMit ? 'ไมโทซิส (Mitosis)' : 'ไมโอซิส (Meiosis)'} • เซลล์แม่ 2n = ${base2n} → ${st.name}</text>

        ${cellDiagram}

        <rect x="335" y="42" width="380" height="154" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
        <text x="355" y="67" font-size="11.5" font-weight="700" fill="#1b5b1b">ตารางนับค่าต่อ 1 เซลล์ในระยะนี้</text>
        <text x="355" y="92" font-size="11.2" fill="#0f172a">• จำนวนชุดโครโมโซม (Ploidy): <tspan font-weight="700" fill="#7c3aed">${st.ploidy}</tspan></text>
        <text x="355" y="115" font-size="11.2" fill="#0f172a">• จำนวนโครโมโซม (เซนโทรเมียร์): <tspan font-weight="700" fill="#15803d">${chrCount} แท่ง</tspan></text>
        <text x="355" y="138" font-size="11.2" fill="#0f172a">• จำนวนโครมาทิดทั้งหมด: <tspan font-weight="700" fill="#0284c7">${tidCount} โครมาทิด</tspan> (${tidPerChr} / แท่ง)</text>
        <text x="355" y="161" font-size="11.2" fill="#0f172a">• ปริมาณ DNA สัมพัทธ์: <tspan font-weight="700" fill="#dc2626">${st.dna}</tspan></text>
        <text x="355" y="182" font-size="9.5" fill="#475569">สูตรจำ: จำนวนโครโมโซม = จำนวนเซนโทรเมียร์เสมอ</text>
      </svg>
    `;

    reading.innerHTML = `
      <div class="highlight">${st.name} (2n = ${base2n}) → ${chrCount} โครโมโซม • ${tidCount} โครมาทิด • DNA = ${st.dna}</div>
      <div>• <strong>คำอธิบายระยะนี้:</strong> ${st.desc}</div>
      <div class="sub">💡 ลองเปลี่ยนเป็น <strong>2n = 46 (มนุษย์)</strong> แล้วสลับดูระยะ <em>Anaphase (ไมโทซิส = 92 โครโมโซม)</em> เทียบกับ <em>สิ้นสุดไมโอซิส I (23 โครโมโซม, 46 โครมาทิด)</em> เพื่อฝึกทำโจทย์ A-Level ได้ทันที</div>
    `;
  } else if (activeCh3Mode === 'respiration') {
    const n = ch3State.glucoseMol;
    const mode = ch3State.respMode;
    const isAerobic = mode === 'aerobic32' || mode === 'aerobic30';

    const glyAtp = 2 * n;
    const krebsAtp = isAerobic ? 2 * n : 0;
    const etcAtp = mode === 'aerobic32' ? 28 * n : mode === 'aerobic30' ? 26 * n : 0;
    const totalAtp = glyAtp + krebsAtp + etcAtp;
    const legacyAtp = mode === 'aerobic32' ? 38 * n : mode === 'aerobic30' ? 36 * n : 2 * n;

    const co2 = isAerobic ? 6 * n : mode === 'alcohol' ? 2 * n : 0;
    const o2Used = isAerobic ? 6 * n : 0;
    const endProd = isAerobic
      ? `${6 * n} CO₂ + ${12 * n} H₂O (สุทธิ +${6 * n} H₂O)`
      : mode === 'alcohol'
      ? `${2 * n} เอทานอล (C₂H₅OH) + ${2 * n} CO₂`
      : `${2 * n} กรดแลกติก (C₃H₆O₃) (ไม่มี CO₂)`;

    const maxBar = 28 * n;
    const hGly = Math.max(10, (glyAtp / maxBar) * 110);
    const hKrebs = krebsAtp > 0 ? Math.max(10, (krebsAtp / maxBar) * 110) : 2;
    const hEtc = etcAtp > 0 ? Math.max(10, (etcAtp / maxBar) * 110) : 2;
    const baseY = 175;

    stage.innerHTML = `
      <svg viewBox="0 0 740 218" width="100%" height="auto" style="min-width:560px; font-family:'IBM Plex Sans Thai',sans-serif;">
        <rect x="4" y="4" width="732" height="210" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="370" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">ผลผลิตพลังงาน ATP จากกลูโคส ${n} โมเลกุล (รวมสุทธิ ${totalAtp} ATP)</text>

        <line x1="65" y1="45" x2="65" y2="${baseY}" stroke="#64748b" stroke-width="1.6"/>
        <line x1="65" y1="${baseY}" x2="415" y2="${baseY}" stroke="#64748b" stroke-width="1.6"/>

        <rect x="95" y="${(baseY - hGly).toFixed(1)}" width="68" height="${hGly.toFixed(1)}" rx="5" fill="#f59e0b"/>
        <text x="129" y="${(baseY - hGly - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">${glyAtp} ATP</text>
        <text x="129" y="192" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">ไกลโคไลซิส</text>

        <rect x="206" y="${(baseY - hKrebs).toFixed(1)}" width="68" height="${hKrebs.toFixed(1)}" rx="5" fill="#0284c7"/>
        <text x="240" y="${(baseY - hKrebs - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">${krebsAtp} ATP</text>
        <text x="240" y="192" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">วัฏจักรเครบส์</text>

        <rect x="317" y="${(baseY - hEtc).toFixed(1)}" width="68" height="${hEtc.toFixed(1)}" rx="5" fill="#16a34a"/>
        <text x="351" y="${(baseY - hEtc - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">${etcAtp} ATP</text>
        <text x="351" y="192" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">ETC &amp; Chemiosmosis</text>

        <rect x="440" y="45" width="276" height="150" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
        <text x="458" y="70" font-size="11.5" font-weight="700" fill="#1b5b1b">สรุปสารตั้งต้นและผลิตภัณฑ์</text>
        <text x="458" y="94" font-size="10.8" fill="#0f172a">• O₂ ที่ใช้: <tspan font-weight="700" fill="${isAerobic ? '#0369a1' : '#dc2626'}">${o2Used} โมเลกุล</tspan></text>
        <text x="458" y="116" font-size="10.8" fill="#0f172a">• CO₂ ที่ปล่อยออก: <tspan font-weight="700" fill="#b45309">${co2} โมเลกุล</tspan></text>
        <text x="458" y="138" font-size="10.8" fill="#0f172a">• พลังงานสุทธิ: <tspan font-weight="700" fill="#15803d">${totalAtp} ATP</tspan> (เกณฑ์เดิม ${legacyAtp})</text>
        <text x="458" y="160" font-size="10.2" fill="#334155">• ผลิตภัณฑ์ปลายทาง:</text>
        <text x="466" y="178" font-size="10.2" font-weight="700" fill="#5b21b6">${endProd}</text>
      </svg>
    `;

    const desc = isAerobic
      ? `การหายใจแบบใช้ออกซิเจน (${mode === 'aerobic32' ? 'Malate-aspartate shuttle' : 'Glycerol-3-phosphate shuttle'}): เกิดครบทั้ง 4 ขั้นตอน ใช้ ${o2Used} O₂ และปล่อย ${co2} CO₂ โดยพลังงานเกือบ 90% มาจากขั้นถ่ายทอดอิเล็กตรอน (Oxidative phosphorylation)`
      : mode === 'alcohol'
      ? `การหมักแอลกอฮอล์ (ไม่ใช้ O₂): เกิดเฉพาะไกลโคไลซิสที่ไซโทซอล ได้สุทธิเพียง ${totalAtp} ATP แต่มีการดึงคาร์บอนออกเป็น ${co2} CO₂ จึงได้ผลิตภัณฑ์เป็นเอทานอล (2C)`
      : `การหมักกรดแลกติก (ไม่ใช้ O₂): เกิดเฉพาะไกลโคไลซิสที่ไซโทซอล ได้สุทธิเพียง ${totalAtp} ATP และไม่ปล่อย CO₂ โดยไพรูเวต (3C) รับอิเล็กตรอนจาก NADH กลายเป็นกรดแลกติก (3C)`;

    reading.innerHTML = `
      <div class="highlight">กลูโคส ${n} โมเลกุล → สุทธิ ${totalAtp} ATP • ปล่อย ${co2} CO₂ • ใช้ ${o2Used} O₂</div>
      <div>${desc}</div>
      <div class="sub">💡 เทียบอัตราส่วนพลังงาน: การหายใจแบบใช้ออกซิเจนให้ ATP มากกว่าการหมักถึง <strong>15–16 เท่า</strong> (30–32 ATP เทียบกับ 2 ATP ต่อกลูโคส 1 โมเลกุล)</div>
    `;
  } else if (activeCh3Mode === 'osmosis') {
    const c = ch3State.extConc;
    const isHypo = c < 0.75;
    const isHyper = c > 1.05;
    const isBurst = c <= 0.35;

    const envLabel = isHypo
      ? 'Hypotonic Solution (สารละลายนอกเซลล์เจือจางกว่า → น้ำเข้าเซลล์)'
      : isHyper
      ? 'Hypertonic Solution (สารละลายนอกเซลล์เข้มข้นกว่า → น้ำออกนอกเซลล์)'
      : 'Isotonic Solution (ความเข้มข้นสมดุล → น้ำเข้าและออกเท่ากัน)';

    const envColor = isHypo ? '#0284c7' : isHyper ? '#dc2626' : '#16a34a';

    let animalSvg = '';
    if (isBurst) {
      animalSvg = `
        <circle cx="195" cy="118" r="46" fill="#fecaca" stroke="#dc2626" stroke-width="3" stroke-dasharray="10,7"/>
        <path d="M168 86 L154 72 M224 88 L238 74 M228 145 L242 158 M160 144 L145 156" stroke="#dc2626" stroke-width="2.5"/>
        <text x="195" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">แตก (Hemolysis)</text>
      `;
    } else if (isHypo) {
      animalSvg = `
        <circle cx="195" cy="118" r="44" fill="#fca5a5" stroke="#dc2626" stroke-width="3"/>
        <text x="195" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">บวมเต่งใกล้แตก</text>
      `;
    } else if (isHyper) {
      animalSvg = `
        <polygon points="195,84 206,96 224,95 216,112 228,125 211,132 215,148 195,140 175,148 179,132 162,125 174,112 166,95 184,96" fill="#f87171" stroke="#991b1b" stroke-width="2.5"/>
        <text x="195" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">เหี่ยว (Crenation)</text>
      `;
    } else {
      animalSvg = `
        <ellipse cx="195" cy="118" rx="40" ry="34" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
        <ellipse cx="195" cy="118" rx="18" ry="13" fill="#fca5a5"/>
        <text x="195" y="170" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">ปกติ (Normal RBC)</text>
      `;
    }

    let plantInner = '';
    if (isHypo) {
      plantInner = `
        <rect x="478" y="64" width="154" height="108" rx="12" fill="#86efac" stroke="#15803d" stroke-width="2.2"/>
        <rect x="494" y="76" width="122" height="84" rx="18" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <text x="555" y="121" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">แวคิวโอลขยาย (เต่ง / Turgid)</text>
      `;
    } else if (isHyper) {
      plantInner = `
        <path d="M510 82 Q555 96, 600 82 Q584 118, 600 154 Q555 140, 510 154 Q526 118, 510 82 Z" fill="#86efac" stroke="#15803d" stroke-width="2.2"/>
        <ellipse cx="555" cy="118" rx="22" ry="16" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
        <text x="555" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">เยื่อหุ้มหลุดจากผนังเซลล์ (Plasmolysis)</text>
      `;
    } else {
      plantInner = `
        <rect x="484" y="70" width="142" height="96" rx="10" fill="#86efac" stroke="#15803d" stroke-width="2"/>
        <rect x="508" y="84" width="94" height="68" rx="14" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
        <text x="555" y="121" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">สมดุล (Flaccid)</text>
      `;
    }

    const waterArrow = isHypo
      ? '<text x="370" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0284c7">💧 H₂O ออสโมซิสเข้าเซลล์</text>'
      : isHyper
      ? '<text x="370" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">💧 H₂O ออสโมซิสออกนอกเซลล์</text>'
      : '<text x="370" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#16a34a">⇄ H₂O เข้า = ออก</text>';

    stage.innerHTML = `
      <svg viewBox="0 0 740 212" width="100%" height="auto" style="min-width:560px; font-family:'IBM Plex Sans Thai',sans-serif;">
        <rect x="4" y="4" width="732" height="204" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="370" y="25" text-anchor="middle" font-size="12.5" font-weight="700" fill="${envColor}">${envLabel}</text>
        <text x="195" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">เซลล์เม็ดเลือดแดง (ไม่มีผนังเซลล์)</text>
        ${animalSvg}
        ${waterArrow}
        <text x="555" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">เซลล์พืช (มีผนังเซลล์เซลลูโลส)</text>
        <rect x="470" y="56" width="170" height="124" rx="14" fill="#f0fdf4" stroke="#166534" stroke-width="6"/>
        ${plantInner}
      </svg>
    `;

    reading.innerHTML = `
      <div class="highlight">สารละลายภายนอก = ${c.toFixed(1)}% NaCl (ภายในเซลล์ ≈ 0.9% NaCl) → ${isHypo ? 'Hypotonic' : isHyper ? 'Hypertonic' : 'Isotonic'}</div>
      <div>• <strong>เซลล์สัตว์ (เม็ดเลือดแดง):</strong> ${isBurst ? '<span class="danger-txt">น้ำเข้ามามากจนเยื่อหุ้มเซลล์รับแรงดันไม่ไหวและแตกออก (Hemolysis)</span>' : isHypo ? '<span class="warn-txt">น้ำเคลื่อนเข้าเซลล์ทำให้เซลล์พองบวม</span>' : isHyper ? '<span class="danger-txt">น้ำเคลื่อนออกจากเซลล์ทำให้เซลล์เหี่ยวแฟบ (Crenation)</span>' : 'ปริมาตรคงที่ รูปร่างเว้ากลางปกติ'}</div>
      <div>• <strong>เซลล์พืช:</strong> ${isHypo ? '<span class="highlight">น้ำเข้าสู่ Central vacuole เกิดแรงดันเต่ง (Turgor pressure) เซลล์เต่งตึงแต่ไม่แตกเพราะผนังเซลล์ต้านไว้</span>' : isHyper ? '<span class="danger-txt">สูญเสียน้ำจนเยื่อหุ้มเซลล์หดแยกออกจากผนังเซลล์ เรียกว่า Plasmolysis</span>' : 'เซลล์อยู่ในภาวะสมดุล ไม่เต่งและไม่เหี่ยว (Flaccid)'}</div>
    `;
  } else if (activeCh3Mode === 'microscope') {
    const totalMag = ch3State.ocular * ch3State.objective;
    const fovUm = Math.round(4500 * (40 / totalMag));
    const imageSizeUm = ch3State.realSizeUm * totalMag;
    const imageSizeMm = (imageSizeUm / 1000).toFixed(2);
    const ratio = Math.min(1.15, ch3State.realSizeUm / fovUm);
    const drawRadius = Math.max(4, ratio * 74);

    stage.innerHTML = `
      <svg viewBox="0 0 740 212" width="100%" height="auto" style="min-width:560px; font-family:'IBM Plex Sans Thai',sans-serif;">
        <rect x="4" y="4" width="732" height="204" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="370" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">จำลองภาพผ่านเลนส์กล้องจุลทรรศน์ (กำลังขยายรวม ${totalMag}×)</text>

        <defs>
          <clipPath id="ch3FovClip"><circle cx="215" cy="116" r="76"/></clipPath>
        </defs>
        <circle cx="215" cy="116" r="78" fill="#0f172a"/>
        <circle cx="215" cy="116" r="76" fill="${totalMag >= 400 ? '#e2e8f0' : '#f8fafc'}"/>
        <line x1="139" y1="116" x2="291" y2="116" stroke="#cbd5e1" stroke-dasharray="3,3"/>
        <line x1="215" y1="40" x2="215" y2="192" stroke="#cbd5e1" stroke-dasharray="3,3"/>

        <g clip-path="url(#ch3FovClip)">
          <ellipse cx="215" cy="116" rx="${drawRadius.toFixed(1)}" ry="${(drawRadius * 0.65).toFixed(1)}" fill="#4ade80" fill-opacity="0.72" stroke="#15803d" stroke-width="2"/>
          <circle cx="${(215 + drawRadius * 0.22).toFixed(1)}" cy="116" r="${Math.max(2, drawRadius * 0.22).toFixed(1)}" fill="#166534"/>
        </g>

        <text x="215" y="203" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">เส้นผ่านศูนย์กลางขอบเขตภาพ ≈ ${fovUm.toLocaleString()} µm</text>

        <rect x="340" y="48" width="366" height="136" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
        <text x="360" y="74" font-size="11.5" font-weight="700" fill="#1b5b1b">ผลการคำนวณกำลังขยายและขนาดภาพ</text>
        <text x="360" y="98" font-size="11" fill="#0f172a">• กำลังขยายรวม (M) = ${ch3State.ocular} × ${ch3State.objective} = <tspan font-weight="700" fill="#15803d">${totalMag} เท่า</tspan></text>
        <text x="360" y="120" font-size="11" fill="#0f172a">• ขนาดวัตถุจริง (A) = ${ch3State.realSizeUm} µm</text>
        <text x="360" y="142" font-size="11" fill="#0f172a">• ขนาดภาพที่มองเห็น (I = A × M) = <tspan font-weight="700" fill="#0369a1">${imageSizeUm.toLocaleString()} µm (${imageSizeMm} mm)</tspan></text>
        <text x="360" y="164" font-size="10.5" fill="#b45309">• ระดับความสว่างขอบเขตภาพ: ${totalMag >= 400 ? 'มืดลง — ควรเปิดไดอะแฟรมเพิ่ม' : 'สว่างชัดเจน'}</text>
      </svg>
    `;

    reading.innerHTML = `
      <div class="highlight">M<sub>รวม</sub> = ${totalMag}× • ขอบเขตภาพ (FOV) = ${fovUm.toLocaleString()} µm • ขนาดภาพ = ${imageSizeMm} mm</div>
      <div>• สังเกตว่าเมื่อเพิ่มเลนส์ใกล้วัตถุจาก 4× → 10× → 40× → 100× เซลล์จะมีขนาดใหญ่ขึ้นเต็มวง แต่<strong>ขอบเขตภาพจะแคบลงเป็นสัดส่วนผกผัน</strong></div>
      <div class="sub">💡 เคล็ดลับใช้งานจริง: ที่กำลังขยาย 40× และ 100× ห้ามหมุนปุ่มปรับภาพหยาบ ให้ใช้<strong>ปุ่มปรับภาพละเอียด</strong>เท่านั้น (และที่ 100× ต้องหยดน้ำมัน Immersion oil เพื่อลดการหักเหแสง)</div>
    `;
  } else {
    const item = CH3_TRANSPORT_SAMPLES[ch3State.sampleKey];
    const usesAtp = item.atp.includes('ใช้พลังงาน');
    stage.innerHTML = `
      <svg viewBox="0 0 740 190" width="100%" height="auto" style="min-width:560px; font-family:'IBM Plex Sans Thai',sans-serif;">
        <rect x="4" y="4" width="732" height="182" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="370" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">${item.name}</text>

        <rect x="34" y="48" width="210" height="114" rx="10" fill="#f8fafc" stroke="${item.color}" stroke-width="2"/>
        <text x="139" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">กลุ่มและชนิดการลำเลียง</text>
        <text x="139" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="${item.color}">${item.group}</text>
        <text x="139" y="128" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">${item.type}</text>

        <rect x="264" y="48" width="212" height="114" rx="10" fill="${usesAtp ? '#fef2f2' : '#f0fdf4'}" stroke="${usesAtp ? '#dc2626' : '#16a34a'}" stroke-width="2"/>
        <text x="370" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">การใช้พลังงาน (ATP)</text>
        <text x="370" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="${usesAtp ? '#b91c1c' : '#15803d'}">${usesAtp ? '⚡ ใช้ ATP' : '✓ ไม่ใช้ ATP'}</text>
        <text x="370" y="134" text-anchor="middle" font-size="9.8" fill="#334155">${item.gradient}</text>

        <rect x="496" y="48" width="210" height="114" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
        <text x="601" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">กลไกที่เยื่อหุ้มเซลล์</text>
        <text x="601" y="106" text-anchor="middle" font-size="10.2" font-weight="600" fill="#075985">${item.protein.slice(0, 34)}</text>
        <text x="601" y="126" text-anchor="middle" font-size="9.8" fill="#334155">${item.protein.slice(34)}</text>
      </svg>
    `;

    reading.innerHTML = `
      <div class="highlight">${item.type} (${item.group})</div>
      <div>• <strong>ทิศทาง:</strong> ${item.gradient} • <strong>พลังงาน:</strong> ${item.atp}</div>
      <div>• <strong>โปรตีน/เยื่อหุ้ม:</strong> ${item.protein}</div>
      <div class="sub">💡 คำอธิบายเชิงลึก: ${item.detail}</div>
    `;
  }
}

function initChapter3() {
  selectCh3LabMode('division');
}

registerChapter({
  id: 'ch3',
  subNavHtml: CH3_SUBNAV_HTML,
  contentHtml: CH3_HTML,
  init: initChapter3
});
