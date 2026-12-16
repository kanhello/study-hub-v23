// ==================== CHAPTER 5: ภูมิศาสตร์ (A-LEVEL) ====================
const CH5_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch5">
  <a href="#sec-ch5-1" onclick="closeSidebarMobile()">5.1 เครื่องมือทางภูมิศาสตร์ &amp; เทคโนโลยีภูมิสารสนเทศ</a>
  <a href="#sec-ch5-2" onclick="closeSidebarMobile()">5.2 การเปลี่ยนแปลงทางกายภาพของโลก (4 ภาค)</a>
  <a href="#sec-ch5-3" onclick="closeSidebarMobile()">5.3 สิ่งแวดล้อมทางกายภาพกับประชากร</a>
  <a href="#sec-ch5-4" onclick="closeSidebarMobile()">5.4 สิ่งแวดล้อมทางกายภาพกับกิจกรรมทางเศรษฐกิจ</a>
  <a href="#sec-ch5-5" onclick="closeSidebarMobile()">5.5 ภัยพิบัติทางธรรมชาติและการรับมือ</a>
  <a href="#sec-ch5-6" onclick="closeSidebarMobile()">5.6 ทรัพยากรธรรมชาติ สิ่งแวดล้อม และความยั่งยืน</a>
</nav>
`;

const CH5_HTML = `
<div id="view-ch5" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">สาระที่ 5 • สังคมศึกษา ม.ปลาย (A-Level) • โลกและสิ่งแวดล้อม</span>
    <h2>5. ภูมิศาสตร์ (โลก กายภาพ ประชากร เศรษฐกิจ ภัยพิบัติ และสิ่งแวดล้อม)</h2>
    <p>สรุปเนื้อหาสาระภูมิศาสตร์ครบทุกตัวชี้วัด A-Level ตั้งแต่เครื่องมือทางภูมิศาสตร์และเทคโนโลยีภูมิสารสนเทศ (แผนที่ • RS • GIS • GNSS) การเปลี่ยนแปลงทางกายภาพทั้ง 4 ภาคของโลก ความสัมพันธ์กับประชากรและกิจกรรมทางเศรษฐกิจ (เกษตรกรรม • อุตสาหกรรม • ท่องเที่ยว) การรับมือภัยพิบัติทางธรรมชาติ ไปจนถึงการจัดการทรัพยากรและสิ่งแวดล้อมอย่างยั่งยืนของไทยและโลก</p>
    <div class="fold-hero-actions">
      <button class="fold-hero-btn open-all" type="button" onclick="toggleAllFolds('view-ch5', true)">📂 เปิดกล่องเนื้อหาทั้งหมด</button>
      <button class="fold-hero-btn close-all" type="button" onclick="toggleAllFolds('view-ch5', false)">📁 พับเก็บกล่องเนื้อหาทั้งหมด</button>
    </div>
  </section>

  <!-- ==================== 5.1 เครื่องมือทางภูมิศาสตร์และเทคโนโลยีภูมิสารสนเทศ ==================== -->
  <section class="card" id="sec-ch5-1">
    <div class="section-title">
      <div class="section-num">5.1</div>
      <h3>เครื่องมือทางภูมิศาสตร์และเทคโนโลยีภูมิสารสนเทศ</h3>
    </div>
    <p><strong>เครื่องมือทางภูมิศาสตร์ (Geographic Tools)</strong> คือ อุปกรณ์ สื่อ และเทคโนโลยีที่ใช้สำรวจ รวบรวม บันทึก แสดงผล และวิเคราะห์ข้อมูลเชิงพื้นที่ของโลก เพื่อให้เข้าใจตำแหน่ง การกระจายตัว และความสัมพันธ์ของปรากฏการณ์ทางกายภาพกับมนุษย์</p>

    <details class="fold-box">
      <summary>5.1.1 แผนที่ (Map): องค์ประกอบ มาตราส่วน เส้นโครงแผนที่ พิกัดเวลา และเส้นชั้นความสูง</summary>
      <div class="fold-body">
        <p><strong>แผนที่ (Map)</strong> คือ การย่อส่วนรายละเอียดของสิ่งต่าง ๆ บนผิวโลก (ทรงกลม 3 มิติ) ลงบนพื้นระนาบ (2 มิติ) โดยใช้มาตราส่วน เส้นโครงแผนที่ และสัญลักษณ์สากล</p>

        <!-- กรอบใส่รูปภาพ: องค์ประกอบแผนที่ / เส้นโครงแผนที่ / เส้นชั้นความสูง -->
        <figure class="ch5-img-slot">
          <img src="images/ch5/map-elements.jpg" alt="องค์ประกอบของแผนที่ เส้นโครงแผนที่ และเส้นชั้นความสูง"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="ch5-img-placeholder" style="display:none;">
            <span class="ch5-img-icon">🗺️</span>
            <strong>พื้นที่ใส่รูปภาพประกอบ: องค์ประกอบแผนที่ เส้นโครงแผนที่ (Projection) และเส้นชั้นความสูง (Contour Lines)</strong>
            <span>วิธีใส่รูป: นำไฟล์ภาพชื่อ <code>images/ch5/map-elements.jpg</code> มาวาง หรือแก้แท็ก <code>&lt;img src="..."&gt;</code> ในโค้ด</span>
          </div>
          <figcaption>แผนที่ภูมิประเทศ องค์ประกอบแผนที่ มาตราส่วน และลักษณะเส้นชั้นความสูง (Contour Lines)</figcaption>
        </figure>

        <!-- แผนภาพ SVG ประกอบ 5.1.1: เส้นโครงแผนที่ 3 แบบ & เทคนิคอ่านเส้นชั้นความสูง -->
        <figure class="ch5-svg-card">
          <svg viewBox="0 0 740 225" width="100%" role="img" aria-label="เส้นโครงแผนที่ 3 แบบหลัก" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="740" height="225" rx="12" fill="#f8fafc"/>

            <!-- 1. Cylindrical -->
            <rect x="12" y="12" width="232" height="201" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="128" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0369a1">1. แบบทรงกระบอก (Cylindrical)</text>
            <rect x="78" y="48" width="100" height="96" fill="#e0f2fe" fill-opacity="0.55" stroke="#0284c7" stroke-width="1.8"/>
            <ellipse cx="128" cy="48" rx="50" ry="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
            <ellipse cx="128" cy="144" rx="50" ry="10" fill="none" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="4,3"/>
            <circle cx="128" cy="96" r="46" fill="#38bdf8" fill-opacity="0.28" stroke="#0369a1" stroke-width="1.6"/>
            <ellipse cx="128" cy="96" rx="46" ry="10" fill="none" stroke="#dc2626" stroke-width="2.2"/>
            <text x="128" y="171" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">แม่นยำ: บริเวณเส้นศูนย์สูตร</text>
            <text x="128" y="187" text-anchor="middle" font-size="10" fill="#475569">เช่น Mercator (ใช้เดินเรือ)</text>
            <text x="128" y="201" text-anchor="middle" font-size="9.5" fill="#64748b">ขั้วโลกขยายใหญ่เกินจริง</text>

            <!-- 2. Conic -->
            <rect x="254" y="12" width="232" height="201" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="370" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b45309">2. แบบกรวย (Conic)</text>
            <polygon points="370,42 308,136 432,136" fill="#fef3c7" fill-opacity="0.6" stroke="#d97706" stroke-width="1.8"/>
            <ellipse cx="370" cy="136" rx="62" ry="11" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4,3"/>
            <circle cx="370" cy="108" r="40" fill="#38bdf8" fill-opacity="0.28" stroke="#0369a1" stroke-width="1.6"/>
            <path d="M 335 90 Q 370 100 405 90" fill="none" stroke="#dc2626" stroke-width="2.4"/>
            <text x="370" y="171" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">แม่นยำ: เขตละติจูดกลาง</text>
            <text x="370" y="187" text-anchor="middle" font-size="10" fill="#475569">เขตอบอุ่น (วางตัวแนว E–W)</text>
            <text x="370" y="201" text-anchor="middle" font-size="9.5" fill="#64748b">เช่น สหรัฐฯ จีน ยุโรป</text>

            <!-- 3. Azimuthal / Planar -->
            <rect x="496" y="12" width="232" height="201" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="612" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e">3. แบบระนาบ/ขั้วโลก (Azimuthal)</text>
            <polygon points="552,66 672,66 654,48 570,48" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
            <circle cx="612" cy="106" r="42" fill="#38bdf8" fill-opacity="0.28" stroke="#0369a1" stroke-width="1.6"/>
            <circle cx="612" cy="64" r="4.5" fill="#dc2626"/>
            <ellipse cx="612" cy="106" rx="42" ry="9" fill="none" stroke="#0369a1" stroke-width="1" stroke-dasharray="3,3"/>
            <text x="612" y="171" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">แม่นยำ: บริเวณขั้วโลก</text>
            <text x="612" y="187" text-anchor="middle" font-size="10" fill="#475569">จุดสัมผัสอยู่ที่ขั้วโลก N/S</text>
            <text x="612" y="201" text-anchor="middle" font-size="9.5" fill="#64748b">เหมาะกับเส้นทางบินข้ามขั้วโลก</text>
          </svg>
          <figcaption>แผนภาพ SVG: เปรียบเทียบเส้นโครงแผนที่ 3 แบบหลัก (เส้นสีแดงคือบริเวณที่สัมผัสลูกโลกและมีความแม่นยำสูงสุด)</figcaption>
        </figure>

        <figure class="ch5-svg-card">
          <svg viewBox="0 0 740 270" width="100%" role="img" aria-label="การอ่านเส้นชั้นความสูง Contour Lines" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="ch5-cnt-hill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#86efac"/>
                <stop offset="100%" stop-color="#15803d"/>
              </linearGradient>
              <marker id="ch5-cnt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L10,5 L0,9 Z" fill="#0284c7"/>
              </marker>
            </defs>
            <rect x="0" y="0" width="740" height="270" rx="12" fill="#f8fafc"/>

            <!-- Panel 1: ลาดชัน vs ลาดน้อย -->
            <rect x="12" y="12" width="232" height="246" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="128" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">1. ความลาดชัน (ภาพบน &amp; ตัดขวาง)</text>
            <ellipse cx="105" cy="96" rx="82" ry="42" fill="none" stroke="#b45309" stroke-width="1.6"/>
            <ellipse cx="90" cy="96" rx="60" ry="32" fill="none" stroke="#b45309" stroke-width="1.6"/>
            <ellipse cx="78" cy="96" rx="40" ry="22" fill="none" stroke="#b45309" stroke-width="1.6"/>
            <ellipse cx="68" cy="96" rx="20" ry="12" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
            <text x="68" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">400</text>
            <text x="166" y="88" font-size="9" fill="#92400e">100</text>
            <text x="36" y="149" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">เส้นชิด = ชันมาก</text>
            <text x="176" y="149" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">เส้นห่าง = ลาดน้อย</text>
            <line x1="26" y1="234" x2="230" y2="234" stroke="#94a3b8" stroke-width="1.2"/>
            <path d="M 32 234 L 54 176 Q 68 164 86 176 L 152 212 L 216 234 Z" fill="url(#ch5-cnt-hill)" opacity="0.88"/>
            <line x1="36" y1="162" x2="36" y2="234" stroke="#cbd5e1" stroke-dasharray="3,3"/>
            <line x1="68" y1="162" x2="68" y2="234" stroke="#cbd5e1" stroke-dasharray="3,3"/>
            <text x="128" y="250" text-anchor="middle" font-size="10" fill="#475569">ภาพตัดขวางภูมิประเทศ</text>

            <!-- Panel 2: ยอดเขา vs แอ่งยุบ -->
            <rect x="254" y="12" width="232" height="246" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="370" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">2. ยอดเขา vs แอ่งยุบ/ปล่อง</text>
            <ellipse cx="370" cy="86" rx="64" ry="30" fill="none" stroke="#15803d" stroke-width="1.6"/>
            <ellipse cx="370" cy="86" rx="42" ry="20" fill="none" stroke="#15803d" stroke-width="1.6"/>
            <ellipse cx="370" cy="86" rx="20" ry="10" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
            <text x="370" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">300</text>
            <text x="414" y="90" font-size="9" fill="#166534">200</text>
            <text x="438" y="90" font-size="9" fill="#166534">100</text>
            <text x="370" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">ยอดเขา: เลขเพิ่มขึ้นเข้าด้านใน</text>
            <ellipse cx="370" cy="190" rx="64" ry="30" fill="none" stroke="#7c3aed" stroke-width="1.6"/>
            <ellipse cx="370" cy="190" rx="40" ry="19" fill="none" stroke="#7c3aed" stroke-width="1.6"/>
            <ellipse cx="370" cy="190" rx="18" ry="9" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.8"/>
            <g stroke="#7c3aed" stroke-width="1.5">
              <line x1="370" y1="160" x2="370" y2="167"/><line x1="370" y1="220" x2="370" y2="213"/>
              <line x1="306" y1="190" x2="314" y2="190"/><line x1="434" y1="190" x2="426" y2="190"/>
              <line x1="330" y1="167" x2="335" y2="173"/><line x1="410" y1="167" x2="405" y2="173"/>
              <line x1="330" y1="213" x2="335" y2="207"/><line x1="410" y1="213" x2="405" y2="207"/>
              <line x1="370" y1="171" x2="370" y2="176"/><line x1="370" y1="209" x2="370" y2="204"/>
              <line x1="330" y1="190" x2="336" y2="190"/><line x1="410" y1="190" x2="404" y2="190"/>
            </g>
            <text x="370" y="193" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6d28d9">100</text>
            <text x="370" y="238" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6d28d9">แอ่งยุบ: มีขีดซี่ฟันชี้เข้าด้านใน</text>

            <!-- Panel 3: V-shape valley -->
            <rect x="496" y="12" width="232" height="246" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="612" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">3. หุบเขาและทิศทางน้ำไหล</text>
            <text x="612" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">ต้นน้ำ (พื้นที่สูง)</text>
            <path d="M 520 110 Q 590 100 612 64 Q 634 100 704 110" fill="none" stroke="#b45309" stroke-width="1.8"/>
            <path d="M 520 144 Q 588 134 612 96 Q 636 134 704 144" fill="none" stroke="#b45309" stroke-width="1.8"/>
            <path d="M 520 178 Q 586 168 612 128 Q 638 168 704 178" fill="none" stroke="#b45309" stroke-width="1.8"/>
            <path d="M 520 212 Q 584 202 612 162 Q 640 202 704 212" fill="none" stroke="#b45309" stroke-width="1.8"/>
            <text x="534" y="102" font-size="9.5" fill="#92400e">400</text>
            <text x="534" y="136" font-size="9.5" fill="#92400e">300</text>
            <text x="534" y="170" font-size="9.5" fill="#92400e">200</text>
            <text x="534" y="204" font-size="9.5" fill="#92400e">100</text>
            <path d="M 612 68 Q 608 118 614 160 Q 617 188 612 216" fill="none" stroke="#0284c7" stroke-width="3.2" marker-end="url(#ch5-cnt-arr)"/>
            <text x="612" y="236" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0284c7">ปลายแหลมตัว V ชี้ไปต้นน้ำ (สูง)</text>
            <text x="612" y="250" text-anchor="middle" font-size="10" fill="#475569">ลำธารไหลลงสู่ด้านฐานกว้าง</text>
          </svg>
          <figcaption>แผนภาพ SVG: เทคนิคการอ่านเส้นชั้นความสูง (Contour Lines) — ความลาดชัน ยอดเขา/แอ่งยุบ และทิศทางน้ำไหล</figcaption>
        </figure>


        <div class="grid-2">
          <div class="mini-card">
            <span class="pill blue">องค์ประกอบสำคัญของแผนที่ &amp; มาตราส่วน</span>
            <ul style="margin-top:6px;">
              <li><strong>ชื่อแผนที่ (Title):</strong> บอกขอบเขตพื้นที่และเรื่องที่แสดง</li>
              <li><strong>ทิศทาง (Direction):</strong> แสดงด้วยเข็มทิศหรือลูกศรชี้ทิศเหนือ (N) หากไม่ระบุให้ถือว่าด้านบนคือทิศเหนือ</li>
              <li><strong>มาตราส่วน (Scale):</strong> อัตราส่วนระหว่างระยะบนแผนที่กับระยะจริงบนพื้นโลก มี 3 รูปแบบ:
                <br>1) <em>มาตราส่วนคำพูด</em> (เช่น 1 ซม. เท่ากับ 1 กม.)
                <br>2) <em>มาตราส่วนเศษส่วน/สัดส่วน</em> (เช่น 1:50,000)
                <br>3) <em>มาตราส่วนเส้น/กราฟิก</em> (แถบขีดวัดระยะ — <strong>ยังคงความถูกต้องแม้ย่อหรือขยายภาพแผนที่!</strong>)
              </li>
              <li><strong>มาตราส่วนขนาดใหญ่ vs ขนาดเล็ก (ออกสอบบ่อย!):</strong>
                <br>• <em>มาตราส่วนใหญ่ (ตัวส่วนน้อย เช่น 1:10,000 – 1:50,000):</em> ครอบคลุมพื้นที่แคบ แต่ <strong>แสดงรายละเอียดได้มากและชัด</strong> (เช่น แผนที่ผังเมือง แผนที่ภูมิประเทศ L7018)
                <br>• <em>มาตราส่วนเล็ก (ตัวส่วนมาก เช่น 1:1,000,000 ขึ้นไป):</em> ครอบคลุมพื้นที่กว้าง (ทั้งประเทศ/ทวีป/โลก) แต่ <strong>รายละเอียดน้อย</strong>
              </li>
              <li><strong>คำอธิบายสัญลักษณ์ (Legend):</strong> อธิบายจุด เส้น พื้นที่ และสีมาตรฐาน (สีฟ้า=แหล่งน้ำ, สีเขียว=ที่ราบต่ำ, สีเหลือง–น้ำตาล=ที่สูง/ภูเขา, สีแดง–ดำ=สิ่งก่อสร้าง/ถนน)</li>
              <li><strong>พิกัดภูมิศาสตร์ &amp; เวลาโลก:</strong>
                <br>• <strong>ละติจูด (เส้นขนาน):</strong> วัดเหนือ–ใต้ (0&deg;–90&deg; N/S) กำหนด <em>เขตภูมิอากาศและฤดูกาล</em> (เส้นสำคัญ: ศูนย์สูตร 0&deg;, ทรอปิกออฟแคนเซอร์ 23.5&deg;N, ทรอปิกออฟแคปริคอร์น 23.5&deg;S, อาร์กติก/แอนตาร์กติกเซอร์เคิล 66.5&deg;N/S)
                <br>• <strong>ลองจิจูด (เส้นเมริเดียน):</strong> วัดตะวันออก–ตก (0&deg;–180&deg; E/W) กำหนด <em>เวลาโลก</em> (ต่างกัน 15&deg; = 1 ชม. หรือ 1&deg; = 4 นาที; ฝั่งตะวันออกเวลาเร็วกว่าฝั่งตะวันตก; ไทยใช้เวลามาตรฐานที่ 105&deg;E = UTC+7)
                <br>• <strong>เส้นแบ่งเขตวันสากล (IDL ~ 180&deg;):</strong> ข้ามจากตะวันตกไปตะวันออก (เอเชีย &rarr; อเมริกา) <em>ลดวันลง 1 วัน</em>; ข้ามจากตะวันออกไปตะวันตก (อเมริกา &rarr; เอเชีย) <em>เพิ่มวันขึ้น 1 วัน</em>
              </li>
            </ul>
          </div>

          <div class="mini-card">
            <span class="pill amber">เส้นโครงแผนที่ (Map Projection) &amp; ประเภทแผนที่</span>
            <ul style="margin-top:6px;">
              <li><strong>1. เส้นโครงแผนที่แบบทรงกระบอก (Cylindrical — เช่น Mercator):</strong> แม่นยำบริเวณ <strong>เส้นศูนย์สูตร</strong> (นิยมใช้เดินเรือเพราะคงรูปและทิศทางตรง) แต่พื้นที่ใกล้ขั้วโลกจะขยายใหญ่เกินจริง (เช่น กรีนแลนด์ดูใหญ่พอ ๆ กับทวีปแอฟริกา)</li>
              <li><strong>2. เส้นโครงแผนที่แบบกรวย (Conic):</strong> แม่นยำบริเวณ <strong>ละติจูดกลาง (เขตอบอุ่น)</strong> เหมาะทำแผนที่ประเทศที่วางตัวแนวกว้างตะวันออก–ตะวันตก (เช่น สหรัฐฯ จีน ยุโรป)</li>
              <li><strong>3. เส้นโครงแผนที่แบบระนาบ/ขั้วโลก (Azimuthal / Planar):</strong> แม่นยำบริเวณ <strong>ขั้วโลกเหนือ–ใต้</strong> และเส้นทางการบินข้ามขั้วโลก</li>
              <li><strong>ประเภทแผนที่ตามการใช้งาน:</strong>
                <br>• <em>แผนที่อ้างอิง / แผนที่ภูมิประเทศ (Topographic Map):</em> แสดงลักษณะผิวโลกทั้งธรรมชาติและสิ่งที่มนุษย์สร้างขึ้น (มาตรฐานไทยชุด <strong>L7018 มาตราส่วน 1:50,000</strong>)
                <br>• <em>แผนที่เฉพาะเรื่อง (Thematic Map):</em> เน้นข้อมูลเฉพาะด้าน เช่น แผนที่ธรณีวิทยา แผนที่อากาศ (เส้นความกดอากาศเท่า Isobar) แผนที่การใช้ที่ดิน แผนที่ความหนาแน่นประชากร
              </li>
            </ul>
          </div>
        </div>

        <div class="callout info" style="margin-top:12px;">
          <strong>เทคนิคอ่านเส้นชั้นความสูง (Contour Lines) ในข้อสอบ A-Level:</strong>
          <ul style="margin-top:4px; margin-bottom:0;">
            <li><strong>เส้นชิดกันมาก</strong> = พื้นที่ลาดชันมาก (หน้าผา/ภูเขาชัน) &nbsp;|&nbsp; <strong>เส้นห่างกันมาก</strong> = พื้นที่ลาดน้อย (ที่ราบ)</li>
            <li><strong>เส้นวงกลมซ้อนกันตัวเลขเพิ่มขึ้นเข้าด้านใน</strong> = ยอดเขา/เนินเขา &nbsp;|&nbsp; <strong>มีขีดซี่ฟันชี้เข้าด้านใน</strong> = แอ่งยุบ/ปากปล่องภูเขาไฟ</li>
            <li><strong>เส้นโค้งเป็นรูปตัว V ชี้ไปทางต้นน้ำ (เลขสูงขึ้น)</strong> = หุบเขาและทางน้ำไหล (ลำธารไหลจากปลายแหลมของตัว V ลงสู่ฐานกว้าง)</li>
          </ul>
        </div>

        <!-- เครื่องมือโต้ตอบที่ 1: คำนวณมาตราส่วนแผนที่ & เทียบเวลาลองจิจูด -->
        <div class="sim-panel" id="geoToolPanel">
          <div class="tool-title">🧭 เครื่องคำนวณมาตราส่วนแผนที่ &amp; เวลาตามลองจิจูด (Interactive Geo Calculator)</div>
          <p style="font-size:0.88rem; color:#475569; margin-bottom:10px;">ฝึกคำนวณโจทย์ยอดฮิตในข้อสอบ A-Level ทั้งการหาระยะทางจริงจากมาตราส่วน และการหาเวลาท้องถิ่นตามเส้นแวง (ลองจิจูด)</p>

          <div class="grid-2">
            <!-- กล่องคำนวณมาตราส่วน -->
            <div class="mini-card" style="background:#ffffff;">
              <span class="pill blue">1. คำนวณระยะทางจริงจากมาตราส่วน</span>
              <div style="margin-top:8px;">
                <label style="font-size:0.84rem; font-weight:600; color:#334155;">เลือกหรือกรอกมาตราส่วน (1 : X)</label>
                <div style="display:flex; gap:6px; margin-top:4px; flex-wrap:wrap;">
                  <button type="button" class="btn-sm outline" onclick="setMapScalePreset(50000)">1:50,000</button>
                  <button type="button" class="btn-sm outline" onclick="setMapScalePreset(250000)">1:250,000</button>
                  <button type="button" class="btn-sm outline" onclick="setMapScalePreset(1000000)">1:1,000,000</button>
                </div>
                <input type="number" id="mapScaleDenom" value="50000" min="1" oninput="updateMapScaleCalc()" style="width:100%; margin-top:6px; padding:7px 10px; border-radius:8px; border:1px solid #cbd5e1; font-family:'JetBrains Mono',monospace;">
              </div>
              <div style="margin-top:8px;">
                <label style="font-size:0.84rem; font-weight:600; color:#334155;">ระยะทางที่วัดได้บนแผนที่ (เซนติเมตร)</label>
                <input type="number" id="mapDistCm" value="6.4" min="0" step="0.1" oninput="updateMapScaleCalc()" style="width:100%; margin-top:4px; padding:7px 10px; border-radius:8px; border:1px solid #cbd5e1; font-family:'JetBrains Mono',monospace;">
              </div>
              <div class="reading-box" id="mapScaleResult" style="margin-top:10px; font-size:0.88rem;"></div>
            </div>

            <!-- กล่องคำนวณเวลาตามลองจิจูด -->
            <div class="mini-card" style="background:#ffffff;">
              <span class="pill green">2. เทียบเวลาท้องถิ่นตามลองจิจูด (15&deg; = 1 ชม.)</span>
              <div style="margin-top:8px; display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                <div>
                  <label style="font-size:0.82rem; font-weight:600; color:#334155;">จุด A (องศา E+/W−)</label>
                  <input type="number" id="lonAInput" value="105" min="-180" max="180" step="1" oninput="updateLonTimeCalc()" style="width:100%; margin-top:3px; padding:6px 8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'JetBrains Mono',monospace;">
                  <small style="color:#64748b; font-size:0.75rem;">เช่น +105 (ไทย), 0 (ลอนดอน)</small>
                </div>
                <div>
                  <label style="font-size:0.82rem; font-weight:600; color:#334155;">จุด B (องศา E+/W−)</label>
                  <input type="number" id="lonBInput" value="135" min="-180" max="180" step="1" oninput="updateLonTimeCalc()" style="width:100%; margin-top:3px; padding:6px 8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'JetBrains Mono',monospace;">
                  <small style="color:#64748b; font-size:0.75rem;">เช่น +135 (ญี่ปุ่น), -75 (นิวยอร์ก)</small>
                </div>
              </div>
              <div style="margin-top:8px;">
                <label style="font-size:0.82rem; font-weight:600; color:#334155;">เวลาที่จุด A (รูปแบบ HH:MM)</label>
                <input type="time" id="timeAInput" value="12:00" oninput="updateLonTimeCalc()" style="width:100%; margin-top:3px; padding:6px 8px; border-radius:8px; border:1px solid #cbd5e1; font-family:'JetBrains Mono',monospace;">
              </div>
              <div class="reading-box" id="lonTimeResult" style="margin-top:10px; font-size:0.88rem;"></div>
            </div>
          </div>
        </div>
      </div>
    </details>

    <details class="fold-box">
      <summary>5.1.2 เทคโนโลยีภูมิสารสนเทศ (RS • GIS • GNSS/GPS) รูปถ่ายทางอากาศ และเครื่องมือภาคสนาม</summary>
      <div class="fold-body">
        <p><strong>เทคโนโลยีภูมิสารสนเทศ (Geo-Informatics)</strong> เป็นการบูรณาการเทคโนโลยีสมัยใหม่ 3 ระบบหลักเข้าด้วยกัน ได้แก่ <strong>RS + GIS + GNSS</strong> เพื่อจัดเก็บ วิเคราะห์ และแสดงผลข้อมูลเชิงพื้นที่ได้อย่างแม่นยำ</p>

        <!-- แผนภาพ SVG ประกอบ 5.1.2: เทคโนโลยีภูมิสารสนเทศ RS + GNSS + GIS -->
        <figure class="ch5-svg-card">
          <svg viewBox="0 0 740 275" width="100%" role="img" aria-label="การซ้อนทับชั้นข้อมูล GIS และเทคโนโลยีภูมิสารสนเทศ" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="740" height="275" rx="12" fill="#f8fafc"/>

            <rect x="16" y="18" width="218" height="106" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
            <text x="125" y="40" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">🛰️ ดาวเทียม RS (รับรู้ระยะไกล)</text>
            <text x="125" y="60" text-anchor="middle" font-size="10.5" fill="#334155">ตรวจจับคลื่นแม่เหล็กไฟฟ้า</text>
            <text x="125" y="76" text-anchor="middle" font-size="10" fill="#475569">• THEOS-2 / Landsat (ทรัพยากร)</text>
            <text x="125" y="92" text-anchor="middle" font-size="10" fill="#475569">• Himawari (อุตุนิยมวิทยา)</text>
            <text x="125" y="110" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0369a1">ได้ข้อมูลภาพแบบ Raster</text>

            <rect x="16" y="146" width="218" height="108" rx="10" fill="#f0fdf4" stroke="#86efac"/>
            <text x="125" y="168" text-anchor="middle" font-size="12.5" font-weight="700" fill="#15803d">📍 GNSS / GPS (พิกัดโลก)</text>
            <text x="125" y="188" text-anchor="middle" font-size="10.5" fill="#334155">ใช้สัญญาณดาวเทียม &ge; 4 ดวง</text>
            <text x="125" y="204" text-anchor="middle" font-size="10" fill="#475569">คำนวณพิกัด (Lat, Lon, สูง)</text>
            <text x="125" y="220" text-anchor="middle" font-size="10" fill="#475569">GPS • GLONASS • Galileo • BeiDou</text>
            <text x="125" y="238" text-anchor="middle" font-size="9.5" font-weight="600" fill="#15803d">ได้พิกัดจุด/เส้นแบบ Vector</text>

            <path d="M 234 72 L 282 104" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="4,3"/>
            <path d="M 234 200 L 282 164" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="4,3"/>

            <text x="415" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">การซ้อนทับชั้นข้อมูลใน GIS (Overlay)</text>

            <polygon points="315,222 415,190 515,222 415,254" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
            <path d="M 355 224 Q 405 208 465 226" fill="none" stroke="#0284c7" stroke-width="2.2"/>
            <circle cx="408" cy="222" r="14" fill="#dc2626" fill-opacity="0.35" stroke="#dc2626" stroke-width="1.5"/>
            <text x="530" y="226" font-size="10.5" font-weight="700" fill="#c2410c">ผลลัพธ์: พื้นที่เสี่ยงภัย/ตัดสินใจ</text>

            <polygon points="315,172 415,140 515,172 415,204" fill="#dcfce7" fill-opacity="0.88" stroke="#16a34a" stroke-width="1.6"/>
            <line x1="350" y1="176" x2="470" y2="164" stroke="#dc2626" stroke-width="1.8"/>
            <circle cx="395" cy="172" r="3.5" fill="#15803d"/>
            <circle cx="432" cy="168" r="3.5" fill="#15803d"/>
            <text x="530" y="176" font-size="10.5" font-weight="600" fill="#15803d">ชั้น 3: การใช้ที่ดิน/ถนน (Vector)</text>

            <polygon points="315,122 415,90 515,122 415,154" fill="#e0f2fe" fill-opacity="0.88" stroke="#0284c7" stroke-width="1.6"/>
            <path d="M 352 126 Q 405 110 472 124" fill="none" stroke="#0284c7" stroke-width="2.5"/>
            <text x="530" y="126" font-size="10.5" font-weight="600" fill="#0369a1">ชั้น 2: แหล่งน้ำ/ปริมาณฝน</text>

            <polygon points="315,72 415,40 515,72 415,104" fill="#fef9c3" fill-opacity="0.9" stroke="#ca8a04" stroke-width="1.6"/>
            <ellipse cx="415" cy="72" rx="34" ry="12" fill="none" stroke="#b45309" stroke-width="1.3"/>
            <ellipse cx="415" cy="72" rx="18" ry="6" fill="none" stroke="#b45309" stroke-width="1.3"/>
            <text x="530" y="76" font-size="10.5" font-weight="600" fill="#a16207">ชั้น 1: ความสูง/ลาดชัน (Raster)</text>

            <line x1="415" y1="72" x2="415" y2="222" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,3"/>
          </svg>
          <figcaption>แผนภาพ SVG: การบูรณาการ RS + GNSS เข้าสู่ระบบ GIS เพื่อซ้อนทับชั้นข้อมูล (Overlay Analysis)</figcaption>
        </figure>


        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th style="width:24%;">เครื่องมือ / เทคโนโลยี</th>
                <th style="width:38%;">หลักการทำงานและลักษณะสำคัญ</th>
                <th style="width:38%;">ตัวอย่างการใช้งานและดาวเทียมสำคัญ</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>รูปถ่ายทางอากาศ</strong><br>(Aerial Photograph)</td>
                <td>ถ่ายภาพจากเครื่องบินหรือโดรน (UAV) แบ่งเป็น <strong>ภาพแนวดิ่ง</strong> (แกนกล้องตั้งฉาก ใช้ทำแผนที่ได้แม่นยำ) และ <strong>ภาพแนวเฉียง</strong> (เห็นด้านข้างวัตถุชัดเจน) แปลความหมายด้วย <strong>8 องค์ประกอบ:</strong> ขนาด รูปร่าง เงา โทนสี เนื้อภาพ รูปแบบ ที่ตั้ง และความสัมพันธ์</td>
                <td>สำรวจผังเมือง แนวเขตที่ดิน เส้นทางคมนาคม ความเสียหายหลังน้ำท่วมหรือแผ่นดินถล่มเฉพาะจุด</td>
              </tr>
              <tr>
                <td><strong>การรับรู้จากระยะไกล (RS)</strong><br>(Remote Sensing)</td>
                <td>ใช้เซนเซอร์บนดาวเทียมตรวจจับ <strong>คลื่นแม่เหล็กไฟฟ้า</strong> ที่สะท้อนหรือแผ่รังสีจากวัตถุบนผิวโลก (เช่น พืชพรรณสมบูรณ์สะท้อนอินฟราเรดใกล้ได้ดีมาก) แบ่งระบบรับสัญญาณเป็น <em>Passive</em> (อาศัยแสงอาทิตย์) และ <em>Active</em> (ส่งคลื่นเรดาร์ไปเอง ทะลุเมฆได้)</td>
                <td>
                  • <strong>ดาวเทียมสำรวจทรัพยากร (วงโคจรผ่านขั้วโลก / ระดับต่ำ):</strong> <em>THEOS-1, THEOS-2 (ของไทย/GISTDA)</em>, Landsat (สหรัฐฯ), Sentinel (ยุโรป) — ติดตามพื้นที่ป่า พื้นที่เกษตร ไฟป่า น้ำท่วม<br>
                  • <strong>ดาวเทียมอุตุนิยมวิทยา (วงโคจรค้างฟ้า / ระดับสูง):</strong> <em>Himawari (ญี่ปุ่น)</em>, NOAA, GOES — ติดตามเมฆ พายุหมุนเขตร้อนแบบเรียลไทม์
                </td>
              </tr>
              <tr>
                <td><strong>ระบบสารสนเทศภูมิศาสตร์ (GIS)</strong><br>(Geographic Information System)</td>
                <td>ระบบคอมพิวเตอร์สำหรับนำเข้า จัดเก็บ วิเคราะห์ <strong>ซ้อนทับข้อมูล (Overlay)</strong> และแสดงผลข้อมูลเชิงพื้นที่ ประกอบด้วย <strong>5 ส่วน:</strong> ฮาร์ดแวร์ ซอฟต์แวร์ ข้อมูล บุคลากร และกระบวนการทำงาน • ข้อมูลเชิงพื้นที่มี 2 แบบ: <strong>Vector</strong> (จุด เส้น รูปปิด) และ <strong>Raster</strong> (ตารางกริด/พิกเซล)</td>
                <td>วิเคราะห์พื้นที่เสี่ยงภัยน้ำท่วม–ดินถล่ม (ซ้อนชั้นความสูง + ปริมาณฝน + การใช้ที่ดิน), วางแผนเลือกทำเลตั้งโรงงาน/โรงพยาบาล, บริหารจัดการทรัพยากรและผังเมือง</td>
              </tr>
              <tr>
                <td><strong>ระบบกำหนดตำแหน่งบนพื้นโลก (GNSS / GPS)</strong></td>
                <td>ใช้สัญญาณคลื่นวิทยุจากดาวเทียมอย่างน้อย <strong>4 ดวง</strong> คำนวณพิกัด (ละติจูด ลองจิจูด ระดับความสูง) และเวลาด้วยหลักการ <strong>Trilateration</strong></td>
                <td><strong>GPS</strong> (สหรัฐฯ), <strong>GLONASS</strong> (รัสเซีย), <strong>Galileo</strong> (สหภาพยุโรป), <strong>BeiDou</strong> (จีน) — ใช้ในการนำทาง การรังวัดที่ดิน การติดตามยานพาหนะ และเกษตรแม่นยำ</td>
              </tr>
              <tr>
                <td><strong>เครื่องมือวัดภาคสนามและอุตุนิยมวิทยา</strong></td>
                <td>เครื่องมือตรวจวัดสภาพอากาศและภูมิประเทศจริง ณ จุดสำรวจ</td>
                <td><strong>บารอมิเตอร์</strong> (ความกดอากาศ), <strong>ไฮโกรมิเตอร์</strong> (ความชื้นสัมพัทธ์), <strong>แอนิโมมิเตอร์</strong> (ความเร็วลม), <strong>ศรลม</strong> (ทิศทางลม), <strong>ไซสโมกราฟ</strong> (คลื่นแผ่นดินไหว), <strong>กล้องระดับ/กล้องธีโอโดไลต์</strong> (รังวัดความสูงและมุม)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </details>
  </section>

  <!-- ==================== 5.2 การเปลี่ยนแปลงทางกายภาพของโลก (4 ภาค) ==================== -->
  <section class="card" id="sec-ch5-2">
    <div class="section-title">
      <div class="section-num">5.2</div>
      <h3>การเปลี่ยนแปลงทางกายภาพของโลก (ธรณีภาค • บรรยากาศภาค • อุทกภาค • ชีวภาค)</h3>
    </div>
    <p>โลกของเราเป็นระบบพลวัตที่ประกอบด้วย <strong>4 ภาคส่วนหลัก (Earth's Spheres)</strong> ซึ่งทำงานเชื่อมโยงและส่งผลกระทบซึ่งกันและกันตลอดเวลา</p>

    <!-- กรอบใส่รูปภาพ: 4 ภาคของโลก / การแปรสัณฐานแผ่นธรณีภาค -->
    <figure class="ch5-img-slot">
      <img src="images/ch5/earth-spheres.jpg" alt="4 ภาคของโลกและการแปรสัณฐานแผ่นธรณีภาค"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="ch5-img-placeholder" style="display:none;">
        <span class="ch5-img-icon">🌍</span>
        <strong>พื้นที่ใส่รูปภาพประกอบ: โครงสร้างโลก แผ่นธรณีภาค (Plate Tectonics) และเขตภูมิอากาศโลก</strong>
        <span>วิธีใส่รูป: นำไฟล์ภาพชื่อ <code>images/ch5/earth-spheres.jpg</code> มาวาง หรือแก้แท็ก <code>&lt;img src="..."&gt;</code> ในโค้ด</span>
      </div>
      <figcaption>ความสัมพันธ์ของระบบโลกทั้ง 4 ภาค: ธรณีภาค บรรยากาศภาค อุทกภาค และชีวภาค</figcaption>
    </figure>

        <!-- แผนภาพ SVG ประกอบ 5.2.1: โครงสร้างภายในของโลก & การเคลื่อนที่ของแผ่นธรณีภาค -->
        <figure class="ch5-svg-card">
          <svg viewBox="0 0 740 250" width="100%" role="img" aria-label="โครงสร้างภายในของโลก" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="ch5-earth-core" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#fef08a"/>
                <stop offset="100%" stop-color="#facc15"/>
              </radialGradient>
            </defs>
            <rect x="0" y="0" width="740" height="250" rx="12" fill="#f8fafc"/>
            <text x="370" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">โครงสร้างภายในของโลก (แบ่งตามองค์ประกอบทางเคมี)</text>

            <circle cx="175" cy="140" r="96" fill="#0284c7" stroke="#0f172a" stroke-width="2"/>
            <circle cx="175" cy="140" r="91" fill="#ea580c"/>
            <circle cx="175" cy="140" r="85" fill="#f97316" stroke="#fed7aa" stroke-width="3" stroke-dasharray="6,3"/>
            <circle cx="175" cy="140" r="50" fill="#f59e0b"/>
            <circle cx="175" cy="140" r="24" fill="url(#ch5-earth-core)" stroke="#ffffff" stroke-width="1.5"/>
            <path d="M 175 44 A 96 96 0 0 0 175 236 Z" fill="#0284c7"/>
            <path d="M 122 72 Q 150 64 164 84 Q 152 108 170 120 Q 145 144 128 128 Q 108 112 118 88 Z" fill="#22c55e"/>
            <path d="M 136 164 Q 158 156 168 182 Q 154 210 132 204 Q 116 188 136 164 Z" fill="#22c55e"/>
            <line x1="175" y1="44" x2="175" y2="236" stroke="#0f172a" stroke-width="1.6"/>

            <line x1="234" y1="64" x2="320" y2="54" stroke="#0f172a" stroke-width="1.4"/>
            <circle cx="234" cy="64" r="3.5" fill="#0f172a"/>
            <rect x="320" y="38" width="402" height="40" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
            <text x="332" y="55" font-size="11.5" font-weight="700" fill="#0369a1">1. เปลือกโลก (Crust) — หนา 5–70 กม.</text>
            <text x="332" y="71" font-size="10" fill="#475569">ทวีป: หินแกรนิต (SIAL) หนา 35–70 กม. | มหาสมุทร: หินบะซอลต์ (SIMA) หนา 5–10 กม.</text>

            <line x1="252" y1="108" x2="320" y2="108" stroke="#ea580c" stroke-width="1.4"/>
            <circle cx="252" cy="108" r="3.5" fill="#ea580c"/>
            <rect x="320" y="88" width="402" height="44" rx="8" fill="#ffffff" stroke="#fdba74"/>
            <text x="332" y="106" font-size="11.5" font-weight="700" fill="#c2410c">2. เนื้อโลก (Mantle) — ลึกถึง ~2,900 กม. (หนาที่สุด)</text>
            <text x="332" y="122" font-size="10" fill="#475569">ตอนบนมีฐานธรณีภาค (Asthenosphere) หลอมหนืด พาความร้อนขับเคลื่อนแผ่นเปลือกโลก</text>

            <line x1="214" y1="158" x2="320" y2="160" stroke="#d97706" stroke-width="1.4"/>
            <circle cx="214" cy="158" r="3.5" fill="#d97706"/>
            <rect x="320" y="142" width="402" height="40" rx="8" fill="#ffffff" stroke="#fcd34d"/>
            <text x="332" y="159" font-size="11.5" font-weight="700" fill="#b45309">3. แก่นโลกชั้นนอก (Outer Core) — ลึก ~2,900–5,150 กม.</text>
            <text x="332" y="175" font-size="10" fill="#475569">เหล็ก–นิกเกิลสถานะ “ของเหลว” การหมุนเวียนก่อให้เกิดสนามแม่เหล็กโลก</text>

            <line x1="184" y1="154" x2="320" y2="212" stroke="#ca8a04" stroke-width="1.4"/>
            <circle cx="184" cy="154" r="3.5" fill="#ca8a04"/>
            <rect x="320" y="192" width="402" height="40" rx="8" fill="#ffffff" stroke="#fde047"/>
            <text x="332" y="209" font-size="11.5" font-weight="700" fill="#854d0e">4. แก่นโลกชั้นใน (Inner Core) — ลึก ~5,150–6,371 กม.</text>
            <text x="332" y="225" font-size="10" fill="#475569">เหล็ก–นิกเกิลสถานะ “ของแข็ง” แม้ร้อนจัด (~5,500&deg;C) เพราะความดันมหาศาล</text>
          </svg>
          <figcaption>แผนภาพ SVG: โครงสร้างภายในของโลกทั้ง 4 ชั้น และคุณสมบัติเด่นที่ออกสอบบ่อย</figcaption>
        </figure>

        <figure class="ch5-svg-card">
          <svg viewBox="0 0 740 235" width="100%" role="img" aria-label="การเคลื่อนที่ของแผ่นธรณีภาค 3 แบบ" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="ch5-plt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L10,5 L0,9 Z" fill="#0f172a"/>
              </marker>
            </defs>
            <rect x="0" y="0" width="740" height="235" rx="12" fill="#f8fafc"/>

            <rect x="12" y="12" width="232" height="211" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="128" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#c2410c">1. แยกออกจากกัน (Divergent)</text>
            <rect x="26" y="122" width="204" height="42" rx="4" fill="#fb923c"/>
            <polygon points="26,90 112,90 118,124 26,124" fill="#94a3b8" stroke="#475569" stroke-width="1.4"/>
            <polygon points="144,90 230,90 230,124 138,124" fill="#94a3b8" stroke="#475569" stroke-width="1.4"/>
            <polygon points="118,128 128,84 138,128" fill="#ef4444"/>
            <path d="M 102 74 L 58 74" stroke="#0f172a" stroke-width="2.4" marker-end="url(#ch5-plt-arr)"/>
            <path d="M 154 74 L 198 74" stroke="#0f172a" stroke-width="2.4" marker-end="url(#ch5-plt-arr)"/>
            <text x="128" y="147" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">แมกมาแทรกตัวสร้างเปลือกโลกใหม่</text>
            <text x="128" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">เทือกเขากลางสมุทร / หุบเขาทรุด</text>
            <text x="128" y="200" text-anchor="middle" font-size="9.5" fill="#475569">เช่น กลางแอตแลนติก, แอฟริกาตะวันออก</text>

            <rect x="254" y="12" width="232" height="211" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="370" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">2. เคลื่อนเข้าหากัน (Convergent)</text>
            <rect x="268" y="122" width="204" height="42" rx="4" fill="#fb923c"/>
            <polygon points="268,96 346,96 392,152 372,162 332,118 268,118" fill="#64748b" stroke="#334155" stroke-width="1.4"/>
            <polygon points="348,94 402,94 416,66 430,94 472,94 472,126 356,126" fill="#d97706" stroke="#78350f" stroke-width="1.4"/>
            <path d="M 416 64 Q 412 50 426 48 Q 436 46 442 54" fill="none" stroke="#ef4444" stroke-width="2.2"/>
            <text x="346" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">ร่องลึก</text>
            <path d="M 278 74 L 322 74" stroke="#0f172a" stroke-width="2.4" marker-end="url(#ch5-plt-arr)"/>
            <path d="M 462 74 L 434 74" stroke="#0f172a" stroke-width="2.4" marker-end="url(#ch5-plt-arr)"/>
            <text x="370" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">เขตมุดตัว (ภูเขาไฟ) / ชนโก่งตัว</text>
            <text x="370" y="200" text-anchor="middle" font-size="9.5" fill="#475569">เช่น วงแหวนแห่งไฟ, เทือกเขาหิมาลัย</text>

            <rect x="496" y="12" width="232" height="211" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="612" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">3. เคลื่อนผ่านกัน (Transform)</text>
            <polygon points="522,68 608,68 592,148 508,148" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
            <polygon points="616,68 702,68 686,148 600,148" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
            <line x1="612" y1="62" x2="596" y2="154" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="5,3"/>
            <path d="M 564 134 L 574 84" stroke="#0f172a" stroke-width="2.6" marker-end="url(#ch5-plt-arr)"/>
            <path d="M 650 84 L 640 134" stroke="#0f172a" stroke-width="2.6" marker-end="url(#ch5-plt-arr)"/>
            <text x="612" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">รอยเลื่อนขนาดใหญ่ &amp; แผ่นดินไหวตื้น</text>
            <text x="612" y="200" text-anchor="middle" font-size="9.5" fill="#475569">เช่น รอยเลื่อนแซนแอนเดรียส (สหรัฐฯ)</text>
          </svg>
          <figcaption>แผนภาพ SVG: รูปแบบการเคลื่อนที่ของแผ่นธรณีภาค 3 แบบ และภูมิประเทศที่เกิดขึ้น</figcaption>
        </figure>


    <details class="fold-box">
      <summary>5.2.1 ธรณีภาค (Lithosphere): โครงสร้างโลก วัฏจักรหิน แผ่นธรณีภาค และกระบวนการสร้างภูมิประเทศ</summary>
      <div class="fold-body">
        <ul>
          <li><strong>โครงสร้างภายในของโลก (แบ่งตามองค์ประกอบทางเคมี):</strong>
            <br>1) <strong>เปลือกโลก (Crust):</strong> ชั้นนอกสุดบางที่สุด แบ่งเป็น <em>เปลือกโลกภาคทวีป</em> (หินแกรนิต หนา ~35–70 กม. อุดมด้วยซิลิกา+อะลูมิเนียม = SIAL) และ <em>เปลือกโลกใต้มหาสมุทร</em> (หินบะซอลต์ หนา ~5–10 กม. หนาแน่นกว่า อุดมด้วยซิลิกา+แมกนีเซียม = SIMA)
            <br>2) <strong>เนื้อโลก (Mantle):</strong> ชั้นหนาที่สุด มีส่วนบนสุดที่หลอมละลายหนืดเรียกว่า <em>ฐานธรณีภาค (Asthenosphere)</em> ซึ่งเป็นแหล่งกำเนิดวงจรพาความร้อนที่ขับเคลื่อนแผ่นเปลือกโลก
            <br>3) <strong>แก่นโลก (Core):</strong> โลหะผสมเหล็กและนิกเกิล แบ่งเป็น <em>แก่นโลกชั้นนอก</em> (ของเหลว ก่อให้เกิดสนามแม่เหล็กโลก) และ <em>แก่นโลกชั้นใน</em> (ของแข็งเพราะความดันมหาศาล)
          </li>
          <li><strong>หิน 3 ประเภทหลักในเปลือกโลก (Rock Cycle):</strong>
            <br>• <strong>หินอัคนี (Igneous):</strong> เกิดจากแมกมา/ลาวาเย็นตัว เช่น หินแกรนิต (แทรกซอน ผลึกใหญ่), หินบะซอลต์ หินพัมมิซ หินออบซิเดียน (พุ ผลึกละเอียด)
            <br>• <strong>หินตะกอน/หินชั้น (Sedimentary):</strong> เกิดจากการทับถมและอัดตัวของตะกอน (พบซากดึกดำบรรพ์/ฟอสซิลและแหล่งปิโตรเลียม) เช่น หินทราย หินปูน หินดินดาน ถ่านหิน
            <br>• <strong>หินแปร (Metamorphic):</strong> แปรสภาพจากความร้อนและความดันสูง เช่น หินอ่อน (จากหินปูน), หินชนวน (จากหินดินดาน), หินไนส์ (จากหินแกรนิต), หินควอร์ตไซต์ (จากหินทราย)
          </li>
        </ul>

        <div class="table-wrap" style="margin-top:10px;">
          <table>
            <thead>
              <tr>
                <th>รูปแบบการเคลื่อนที่ของแผ่นธรณีภาค</th>
                <th>กลไกทางธรณีวิทยา</th>
                <th>ภูมิประเทศและปรากฏการณ์ที่เกิดขึ้น</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. แผ่นธรณีภาคแยกออกจากกัน</strong><br>(Divergent Boundary)</td>
                <td>แมกมาดันตัวแทรกขึ้นตามรอยแยกและแข็งตัวเป็นเปลือกโลกใหม่</td>
                <td><strong>เทือกเขากลางมหาสมุทร (Mid-Ocean Ridge)</strong> เช่น เทือกเขากลางมหาสมุทรแอตแลนติก, เกาะไอซ์แลนด์, และ <strong>หุบเขาทรุด (Rift Valley)</strong> เช่น หุบเขาทรุดแอฟริกาตะวันออก</td>
              </tr>
              <tr>
                <td><strong>2. แผ่นธรณีภาคเคลื่อนที่เข้าหากัน</strong><br>(Convergent Boundary)</td>
                <td>
                  • <em>มหาสมุทรชนทวีป / มหาสมุทร:</em> แผ่นที่หนาแน่นกว่ามุดตัวลง (Subduction Zone) เกิดการหลอมละลายเป็นแมกมา<br>
                  • <em>ทวีปชนทวีป:</em> ดันตัวโก่งงอขึ้นเป็นเทือกเขาสูง (ไม่มุดตัวลึก)
                </td>
                <td>
                  • <strong>ร่องลึกก้นสมุทร (Trench)</strong> เช่น ร่องลึกบาดาลมาเรียนา, แนวภูเขาไฟรูปโค้ง (เทือกเขาแอนดีส หมู่เกาะญี่ปุ่น อินโดนีเซีย ฟิลิปปินส์ — <strong>วงแหวนแห่งไฟ Ring of Fire</strong>)<br>
                  • <strong>เทือกเขาสูงขนาดใหญ่:</strong> เทือกเขาหิมาลัย (แผ่นอินเดียชนแผ่นยูเรเชีย), เทือกเขาแอลป์
                </td>
              </tr>
              <tr>
                <td><strong>3. แผ่นธรณีภาคเคลื่อนที่ผ่านกันในแนวราบ</strong><br>(Transform Boundary)</td>
                <td>แผ่นเปลือกโลกเสียดสีและเลื่อนไถลสวนทางกัน</td>
                <td>เกิด <strong>รอยเลื่อนขนาดใหญ่</strong> และแผ่นดินไหวรุนแรงระดับตื้น เช่น <strong>รอยเลื่อนแซนแอนเดรียส (San Andreas Fault)</strong> ในรัฐแคลิฟอร์เนีย สหรัฐฯ</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2" style="margin-top:12px;">
          <div class="mini-card">
            <span class="pill amber">กระบวนการแปรสัณฐานภายใน (Endogenic)</span>
            <ul style="margin-top:6px;">
              <li><strong>การคดโค้งโก่งงอ (Folding):</strong> แรงบีบอัดทำให้ชั้นหินโก่งตัวเป็นรูปประทุนคว่ำ (Anticline) และประทุนหงาย (Syncline) เกิด <em>ภูเขาโก่งตัว (Fold Mountains)</em></li>
              <li><strong>การเกิดรอยเลื่อน (Faulting):</strong> แรงดึงหรือแรงบีบทำให้ชั้นหินแตกและเลื่อนระดับ เกิด <em>ผาชัน</em>, <em>ภูเขาบล็อก (Block Mountain / Horst)</em> และ <em>หุบเขาทรุด (Graben)</em> เช่น แอ่งที่ราบภาคกลางและอ่าวไทย</li>
              <li><strong>ภูเขาไฟปะทุ (Volcanism):</strong> สร้างภูเขาไฟรูปกรวยสลับชั้น (ฟูจิ), รูปโล่ (ฮาวาย), ที่ราบสูงบะซอลต์ และดินภูเขาไฟที่อุดมสมบูรณ์</li>
            </ul>
          </div>
          <div class="mini-card">
            <span class="pill green">กระบวนการปรับระดับภายนอก (Exogenic)</span>
            <ul style="margin-top:6px;">
              <li><strong>4 ขั้นตอนหลัก:</strong> การผุพังอยู่กับที่ (Weathering) &rarr; การกร่อน (Erosion) &rarr; การพัดพา (Transportation) &rarr; การทับถม (Deposition)</li>
              <li><strong>ตัวการน้ำไหล:</strong> ต้นน้ำเกิดหุบเขารูปตัว V และน้ำตก; กลางน้ำ–ปลายน้ำเกิด <em>ทางน้ำตวัด (Meander)</em>, <em>ทะเลสาบรูปแอก (Oxbow Lake)</em>, ที่ราบน้ำท่วมถึง และ <em>ดินดอนสามเหลี่ยมปากแม่น้ำ (Delta)</em></li>
              <li><strong>ตัวการอื่น ๆ:</strong> <em>ธารน้ำแข็ง</em> (หุบเขารูปตัวยู, ฟยอร์ด), <em>ลม</em> (เนินทรายรูปพระจันทร์เสี้ยว Barchan, หินรูปเห็ด), <em>คลื่นทะเล</em> (หน้าผาชัน, สะพานหินธรรมชาติ, สันดอนจะงอย), และ <em>น้ำใต้ดินในหินปูน</em> (<strong>ภูมิประเทศคาสต์ Karst</strong>: ถ้ำ หินงอกหินย้อย หลุมยุบ ภูเขาหินปูนยอดแหลม เช่น อ่าวพังงา กระบี่)</li>
            </ul>
          </div>
        </div>

        <div class="callout info" style="margin-top:14px;">
          <strong>เจาะลึกกระบวนการกัดเซาะ (Erosion) และการทับถม (Deposition) พร้อมชื่อภูมิประเทศแบบต่าง ๆ ครบทุกตัวการ:</strong>
          <p style="margin:6px 0 0;">กระบวนการปรับระดับพื้นผิวโลกจากตัวการภายนอก (Exogenic Agents) ดำเนินต่อเนื่องเป็น 4 ขั้นตอน ได้แก่ <strong>1) การผุพังอยู่กับที่ (Weathering)</strong> &rarr; <strong>2) การกร่อน/กัดเซาะ (Erosion)</strong> &rarr; <strong>3) การพัดพา (Transportation)</strong> &rarr; <strong>4) การทับถม (Deposition)</strong> โดยตัวการแต่ละชนิดจะสร้างชื่อภูมิประเทศเฉพาะตัวทั้งฝั่งกัดเซาะและฝั่งทับถมดังนี้:</p>
        </div>

        <!-- แผนภาพ SVG: ภูมิประเทศจากน้ำไหล (Fluvial) & ชายฝั่งทะเล (Coastal) -->
        <figure class="ch5-svg-card">
          <svg viewBox="0 0 740 275" width="100%" role="img" aria-label="กระบวนการกัดเซาะและทับถมของแม่น้ำและการเกิดทะเลสาบรูปแอก" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="ch5-riv-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L10,5 L0,9 Z" fill="#0369a1"/>
              </marker>
            </defs>
            <rect x="0" y="0" width="740" height="275" rx="12" fill="#f8fafc"/>

            <text x="370" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">วงจรแม่น้ำ 3 ช่วง (กัดเซาะต้นน้ำ &rarr; ตวัดกลางน้ำ &rarr; ทับถมปลายน้ำ)</text>
            <rect x="14" y="34" width="224" height="106" rx="8" fill="#fef3c7" stroke="#fcd34d"/>
            <text x="126" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">1. ช่วงต้นน้ำ (Upper Course)</text>
            <polyline points="54,64 126,104 198,64" fill="none" stroke="#92400e" stroke-width="2.5"/>
            <polygon points="108,94 126,104 144,94" fill="#0284c7"/>
            <text x="126" y="121" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">กัดเซาะแนวดิ่ง (Vertical Erosion)</text>
            <text x="126" y="134" text-anchor="middle" font-size="9.5" fill="#475569">หุบเขาตัว V • น้ำตก • แก่ง • โบก</text>

            <rect x="256" y="34" width="228" height="106" rx="8" fill="#ecfdf5" stroke="#86efac"/>
            <text x="370" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">2. ช่วงกลางน้ำ (Middle Course)</text>
            <path d="M 278 86 Q 318 62 346 86 T 414 86 T 462 86" fill="none" stroke="#0284c7" stroke-width="8" stroke-linecap="round"/>
            <text x="370" y="121" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">กัดเซาะด้านข้าง + เริ่มทับถม</text>
            <text x="370" y="134" text-anchor="middle" font-size="9.5" fill="#475569">ทางน้ำตวัด (Meander) • ทะเลสาบรูปแอก</text>

            <rect x="502" y="34" width="224" height="106" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
            <text x="614" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">3. ช่วงปลายน้ำ (Lower Course)</text>
            <polygon points="558,72 676,62 676,104 558,92" fill="#fde68a"/>
            <path d="M 526 82 L 570 82 L 668 68 M 570 82 L 668 83 M 570 82 L 668 97" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
            <text x="614" y="121" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">ทับถมเป็นหลัก (Deposition)</text>
            <text x="614" y="134" text-anchor="middle" font-size="9.5" fill="#475569">ที่ราบน้ำท่วมถึง • คันดิน • ดินดอนสามเหลี่ยม</text>

            <rect x="14" y="150" width="712" height="114" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="370" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">กลไกการเกิดทางน้ำตวัด (Meander) &rarr; ทะเลสาบรูปแอก (Oxbow Lake / กุด)</text>

            <path d="M 40 226 C 72 226 70 182 114 182 C 158 182 156 226 196 226" fill="none" stroke="#38bdf8" stroke-width="14" stroke-linecap="round"/>
            <circle cx="114" cy="182" r="4" fill="#dc2626"/>
            <text x="114" y="177" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">โค้งนอก: น้ำเร็ว (กัดเซาะ)</text>
            <text x="114" y="213" text-anchor="middle" font-size="8.5" font-weight="700" fill="#15803d">โค้งใน: น้ำช้า (ทับถม)</text>
            <text x="118" y="252" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">ขั้น 1: คอคอดแคบลงเรื่อย ๆ</text>

            <path d="M 220 212 L 252 212" stroke="#0369a1" stroke-width="2.2" marker-end="url(#ch5-riv-arr)"/>

            <path d="M 276 226 C 324 226 300 180 356 180 C 412 180 388 226 436 226" fill="none" stroke="#38bdf8" stroke-width="13" stroke-linecap="round"/>
            <line x1="322" y1="224" x2="390" y2="224" stroke="#0284c7" stroke-width="5" stroke-dasharray="4,3"/>
            <text x="356" y="252" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">ขั้น 2: น้ำหลากกัดเซาะตัดตรงคอคอด</text>

            <path d="M 458 212 L 490 212" stroke="#0369a1" stroke-width="2.2" marker-end="url(#ch5-riv-arr)"/>

            <path d="M 556 206 C 548 178 632 178 624 206" fill="none" stroke="#7dd3fc" stroke-width="12" stroke-linecap="round"/>
            <ellipse cx="556" cy="212" rx="7" ry="4" fill="#d97706"/>
            <ellipse cx="624" cy="212" rx="7" ry="4" fill="#d97706"/>
            <path d="M 512 226 L 672 226" fill="none" stroke="#0284c7" stroke-width="13" stroke-linecap="round"/>
            <text x="590" y="196" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">ทะเลสาบรูปแอก</text>
            <text x="590" y="252" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">ขั้น 3: ตะกอนปิดปากทางเดิมกลายเป็น “กุด”</text>
          </svg>
          <figcaption>แผนภาพ SVG: การเปลี่ยนแปลงภูมิประเทศจากน้ำไหล (ต้นน้ำ–กลางน้ำ–ปลายน้ำ) และขั้นตอนการเกิดทะเลสาบรูปแอก</figcaption>
        </figure>

        <figure class="ch5-svg-card">
          <svg viewBox="0 0 740 245" width="100%" role="img" aria-label="ภูมิประเทศชายฝั่งจากการกัดเซาะและทับถมของคลื่น" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="740" height="245" rx="12" fill="#f8fafc"/>

            <rect x="12" y="12" width="352" height="221" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="188" y="33" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b91c1c">ฝั่งกัดเซาะ (Coastal Erosion)</text>
            <rect x="24" y="138" width="328" height="54" rx="6" fill="#bae6fd"/>
            <path d="M 24 156 Q 60 148 96 156 T 168 156 T 240 156 T 312 156 T 352 156" fill="none" stroke="#0284c7" stroke-width="1.6"/>
            <polygon points="24,78 134,78 144,158 24,158" fill="#a8a29e" stroke="#57534e" stroke-width="1.5"/>
            <polygon points="24,78 134,78 134,88 24,88" fill="#4ade80"/>
            <path d="M 102 158 Q 112 126 126 158 Z" fill="#1e293b"/>
            <path d="M 164 158 L 164 96 L 244 96 L 244 158 L 224 158 L 224 128 Q 204 106 184 128 L 184 158 Z" fill="#a8a29e" stroke="#57534e" stroke-width="1.5"/>
            <rect x="164" y="96" width="80" height="8" fill="#4ade80"/>
            <polygon points="274,158 280,100 302,100 308,158" fill="#a8a29e" stroke="#57534e" stroke-width="1.5"/>
            <polygon points="322,158 326,138 340,138 344,158" fill="#78716c"/>
            <text x="66" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">หน้าผาชายฝั่ง</text>
            <text x="114" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">โพรง/ถ้ำทะเล</text>
            <text x="204" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">ซุ้มหินโค้ง</text>
            <text x="204" y="176" text-anchor="middle" font-size="9" fill="#475569">(Sea Arch)</text>
            <text x="291" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">เกาะหินโด่ง</text>
            <text x="291" y="176" text-anchor="middle" font-size="9" fill="#475569">(Sea Stack)</text>
            <text x="188" y="216" text-anchor="middle" font-size="10" font-weight="600" fill="#b91c1c">หน้าผา &rarr; ถ้ำทะเล &rarr; ซุ้มหินโค้ง &rarr; เพดานถล่มเป็นเกาะหินโด่ง</text>

            <rect x="376" y="12" width="352" height="221" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="552" y="33" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e">ฝั่งทับถม (Coastal Deposition — มุมมองด้านบน)</text>
            <rect x="388" y="44" width="328" height="148" rx="6" fill="#bae6fd"/>
            <path d="M 388 44 L 716 44 L 716 90 Q 660 88 620 96 Q 554 114 480 86 Q 430 70 388 94 Z" fill="#86efac" stroke="#15803d" stroke-width="1.4"/>
            <ellipse cx="456" cy="96" rx="44" ry="15" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.2"/>
            <path d="M 406 106 Q 456 122 504 104" fill="none" stroke="#fde047" stroke-width="8" stroke-linecap="round"/>
            <path d="M 526 98 Q 558 134 584 128 Q 594 124 590 116" fill="none" stroke="#fde047" stroke-width="9" stroke-linecap="round"/>
            <path d="M 656 90 L 656 144" fill="none" stroke="#fde047" stroke-width="9" stroke-linecap="round"/>
            <ellipse cx="656" cy="156" rx="28" ry="16" fill="#4ade80" stroke="#15803d" stroke-width="1.5"/>
            <text x="456" y="99" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">ลากูน (Lagoon)</text>
            <text x="456" y="132" text-anchor="middle" font-size="9" font-weight="700" fill="#854d0e">สันทรายปิดอ่าว</text>
            <text x="572" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">สันดอนจะงอย</text>
            <text x="572" y="164" text-anchor="middle" font-size="8.5" fill="#475569">(Spit เช่น แหลมตะลุมพุก)</text>
            <text x="656" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">เกาะ</text>
            <text x="688" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">สันดอน</text>
            <text x="688" y="134" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">เชื่อมเกาะ</text>
            <text x="552" y="216" text-anchor="middle" font-size="10" font-weight="600" fill="#0f766e">กระแสน้ำเลียบฝั่งพัดพาตะกอนทรายมาสะสมเกิด Spit • Tombolo • Lagoon</text>
          </svg>
          <figcaption>แผนภาพ SVG: เปรียบเทียบภูมิประเทศชายฝั่งจากการกัดเซาะ (ซ้าย) และการทับถม (ขวา)</figcaption>
        </figure>

        <div class="table-wrap" style="margin-top:12px;">
          <table>
            <thead>
              <tr>
                <th style="width:18%;">ตัวการภายนอก<br>(Exogenic Agent)</th>
                <th style="width:41%;">ภูมิประเทศจากการกัดเซาะ<br>(Erosional Landforms)</th>
                <th style="width:41%;">ภูมิประเทศจากการทับถม<br>(Depositional Landforms)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. น้ำไหล (แม่น้ำ/ลำธาร)</strong><br>(Fluvial)</td>
                <td>
                  • <strong>หุบเขารูปตัว V (V-shaped Valley) &amp; โกรกธาร (Gorge / Canyon):</strong> น้ำไหลเชี่ยวกัดเซาะแนวดิ่งในเขตต้นน้ำ (เช่น แกรนด์แคนยอน, ออบหลวง)<br>
                  • <strong>น้ำตก (Waterfall) &amp; แก่ง (Rapid):</strong> กัดเซาะชั้นหินแข็ง–อ่อนสลับกัน (เช่น น้ำตกทีลอซู, แก่งคุดคู้)<br>
                  • <strong>กุมภลักษณ์ / โบก (Pothole):</strong> กรวดทรายวนกัดเซาะท้องน้ำหินเป็นหลุมกลม (เช่น สามพันโบก จ.อุบลราชธานี)<br>
                  • <strong>ฝั่งเว้า / หน้าผาริมน้ำ (Cut Bank):</strong> การกัดเซาะด้านข้างบริเวณโค้งน้ำด้านนอก
                </td>
                <td>
                  • <strong>หาดทรายโค้งด้านใน (Point Bar):</strong> ตะกอนทับถมบริเวณโค้งน้ำด้านในที่น้ำไหลช้า<br>
                  • <strong>ทางน้ำตวัด (Meander) &amp; ทะเลสาบรูปแอก (Oxbow Lake / กุด):</strong> โค้งน้ำถูกตัดตรงจนกลายเป็นบึงรูปพระจันทร์เสี้ยว<br>
                  • <strong>ที่ราบน้ำท่วมถึง (Floodplain) &amp; คันดินธรรมชาติ (Natural Levee):</strong> ตะกอนล้นตลิ่งสะสมสองฝั่งแม่น้ำ<br>
                  • <strong>เนินตะกอนรูปพัด (Alluvial Fan):</strong> ลำธารไหลลงจากหุบเขาชันสู่ที่ราบเชิงเขาแล้วแผ่ตะกอนออก<br>
                  • <strong>ดินดอนสามเหลี่ยมปากแม่น้ำ (Delta):</strong> ตะกอนสะสมบริเวณปากแม่น้ำก่อนออกทะเล (เช่น สามเหลี่ยมปากแม่น้ำเจ้าพระยา โขง ไนล์)
                </td>
              </tr>
              <tr>
                <td><strong>2. คลื่นและกระแสน้ำชายฝั่ง</strong><br>(Coastal / Marine)</td>
                <td>
                  • <strong>หน้าผาชายฝั่ง (Sea Cliff) &amp; ลานตะพักคลื่นกัดเซาะ (Wave-cut Platform):</strong> คลื่นซัดฐานผาหินจนพังทลายถอยร่น<br>
                  • <strong>โพรง/ถ้ำทะเล (Sea Cave) &rarr; ซุ้มหินโค้ง (Sea Arch):</strong> คลื่นกัดเซาะรอยแตกของแหลมหินจนทะลุเป็นช่องโค้ง (เช่น เกาะไข่ จ.สตูล)<br>
                  • <strong>เกาะหินโด่ง (Sea Stack) &rarr; ตอหิน (Sea Stump):</strong> เพดานซุ้มหินโค้งถล่มเหลือเสาหินกลางทะเล (เช่น เขาตาปู จ.พังงา)
                </td>
                <td>
                  • <strong>ชายหาด (Beach):</strong> ตะกอนทราย กรวด หรือเปลือกหอยสะสมตามแนวชายฝั่ง<br>
                  • <strong>สันดอนจะงอย (Spit):</strong> สันทรายยื่นยาวจากฝั่งออกไปในทะเลตามทิศกระแสน้ำเลียบฝั่ง (เช่น แหลมตะลุมพุก จ.นครศรีธรรมราช)<br>
                  • <strong>สันดอนเชื่อมเกาะ (Tombolo):</strong> สันทรายเชื่อมแผ่นดินใหญ่กับเกาะ (เช่น ทะเลแหวก จ.กระบี่)<br>
                  • <strong>สันทรายปิดอ่าว (Baymouth Bar) &amp; ลากูน / ทะเลสาบน้ำเค็ม (Lagoon):</strong> สันทรายขวางปากอ่าวจนเกิดแอ่งน้ำปิดด้านใน (เช่น ทะเลสาบสงขลา)
                </td>
              </tr>
              <tr>
                <td><strong>3. ลม (ในเขตแห้งแล้ง)</strong><br>(Aeolian)</td>
                <td>
                  • <strong>หินรูปเห็ด (Mushroom Rock / Yardang):</strong> ลมหอบเม็ดทรายขัดสีส่วนฐานของโขดหินใกล้พื้นดินมากกว่าส่วนยอดจนคอดกิ่ว<br>
                  • <strong>แอ่งลมหอบ (Deflation Hollow) &amp; พื้นกรวดทะเลทราย (Desert Pavement):</strong> ลมพัดเม็ดทรายละเอียดออกไปหมดเหลือแต่หินกรวดหยาบ
                </td>
                <td>
                  • <strong>เนินทราย (Sand Dune):</strong> เช่น <em>เนินทรายรูปพระจันทร์เสี้ยว (Barchan)</em> ปลายแหลมหันตามทิศลม และ <em>เนินทรายรูปดาว (Star Dune)</em><br>
                  • <strong>ที่ราบดินลมหอบ (Loess Plain):</strong> ตะกอนฝุ่นดินละเอียดสีเหลืองที่ลมพัดมาทับถมไกลจากทะเลทราย มีความอุดมสมบูรณ์สูง (เช่น ที่ราบสูงดินเหลืองลุ่มน้ำฮวงโห ประเทศจีน)
                </td>
              </tr>
              <tr>
                <td><strong>4. ธารน้ำแข็ง</strong><br>(Glacial)</td>
                <td>
                  • <strong>หุบเขารูปตัวยู (U-shaped Valley / Glacial Trough):</strong> ธารน้ำแข็งขนาดใหญ่ครูดพื้นและผนังหุบเขาจนก้นกว้างชัน<br>
                  • <strong>ฟยอร์ด (Fjord):</strong> หุบเขาธารน้ำแข็งรูปตัวยูที่น้ำทะเลไหลท่วมเข้ามาเมื่อน้ำแข็งละลาย (เด่นมากในนอร์เวย์ นิวซีแลนด์)<br>
                  • <strong>แอ่งวงกลมบนไหล่เขา (Cirque), สันคมมีด (Arête), ยอดเขาพีระมิด (Horn) และ หุบเขาแขวน (Hanging Valley)</strong>
                </td>
                <td>
                  • <strong>เนินตะกอนธารน้ำแข็ง (Moraine):</strong> กองหินกรวดทรายที่ธารน้ำแข็งพามาทับถมตามขอบหรือปลายธารน้ำแข็ง (Terminal / Lateral Moraine)<br>
                  • <strong>ดรัมลิน (Drumlin):</strong> เนินตะกอนรูปหลังเต่าหรือช้อนคว่ำเรียงตัวตามทิศทางธารน้ำแข็งเคลื่อนที่<br>
                  • <strong>เอสเกอร์ (Esker):</strong> สันกรวดทรายคดเคี้ยวที่เกิดจากลำธารละลายใต้แผ่นน้ำแข็ง
                </td>
              </tr>
              <tr>
                <td><strong>5. น้ำใต้ดินในหินปูน</strong><br>(Karst Topography)</td>
                <td>
                  • <strong>ถ้ำหินปูน (Limestone Cave) &amp; โพรงใต้ดิน:</strong> น้ำฝนผสม CO<sub>2</sub> เป็นกรดคาร์บอนิกอ่อนละลายหินปูน (CaCO<sub>3</sub>)<br>
                  • <strong>หลุมยุบ (Sinkhole / Doline):</strong> เพดานโพรงถ้ำใต้ดินยุบพังทลายเป็นแอ่งลึก<br>
                  • <strong>ภูเขาหินปูนยอดแหลม / ทาวเวอร์คาสต์ (Tower Karst):</strong> หินปูนถูกกัดกร่อนเหลือเป็นภูเขาสูงชันยอดตะปุ่มตะป่ำ (เช่น อ่าวพังงา, กุ้ยหลิน จีน)
                </td>
                <td>
                  • <strong>หินย้อย (Stalactite):</strong> แคลเซียมคาร์บอเนตตกผลึกห้อยลงมาจากเพดานถ้ำ<br>
                  • <strong>หินงอก (Stalagmite):</strong> แคลเซียมคาร์บอเนตสะสมงอกขึ้นจากพื้นถ้ำ<br>
                  • <strong>เสาหิน (Column / Pillar):</strong> หินย้อยและหินงอกมาบรรจบเชื่อมต่อกัน<br>
                  • <strong>ทำนบหินปูน / หินปูนน้ำไหล (Travertine / Flowstone):</strong> ชั้นหินปูนขั้นบันไดตามน้ำตกหินปูน (เช่น น้ำตกเอราวัณ)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- กรอบใส่รูปภาพจริง: ภูมิประเทศจากการกัดเซาะและการทับถม -->
        <figure class="ch5-img-slot">
          <img src="images/ch5/erosion-deposition-landforms.jpg" alt="ภาพถ่ายภูมิประเทศจากการกัดเซาะและการทับถมแบบต่าง ๆ"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="ch5-img-placeholder" style="display:none;">
            <span class="ch5-img-icon">🏞️</span>
            <strong>พื้นที่ใส่รูปภาพถ่ายจริง: ภูมิประเทศจากการกัดเซาะและการทับถม (น้ำไหล • ชายฝั่ง • ลม • ธารน้ำแข็ง • คาสต์)</strong>
            <span>วิธีใส่รูป: นำไฟล์ภาพชื่อ <code>images/ch5/erosion-deposition-landforms.jpg</code> มาวาง หรือเพิ่มแท็ก <code>&lt;img src="..."&gt;</code> แยกตามแต่ละภูมิประเทศได้เลย</span>
          </div>
          <figcaption>ตัวอย่างภาพถ่ายจริงของภูมิประเทศจากการกัดเซาะและการทับถม (เช่น สามพันโบก แหลมตะลุมพุก ทะเลแหวก ฟยอร์ด หินรูปเห็ด ถ้ำหินปูน)</figcaption>
        </figure>

      </div>
    </details>

    <details class="fold-box">
      <summary>5.2.2 บรรยากาศภาค (Atmosphere): ชั้นบรรยากาศ ระบบลมโลก มรสุมไทย และเขตภูมิอากาศเคิปเปน (Köppen)</summary>
      <div class="fold-body">
        <ul>
          <li><strong>โครงสร้างชั้นบรรยากาศ 5 ชั้น (เรียงจากล่างขึ้นบน):</strong>
            <br>1) <strong>โทรโพสเฟียร์ (Troposphere, 0–12 กม.):</strong> มีไอน้ำและแก๊สหนาแน่นที่สุด เกิด <strong>ปรากฏการณ์ลมฟ้าอากาศทั้งหมด</strong> (เมฆ ฝน พายุ) และอุณหภูมิลดลงตามความสูง (ประมาณ 6.5&deg;C ต่อ 1,000 ม.)
            <br>2) <strong>สตราโตสเฟียร์ (Stratosphere, 12–50 กม.):</strong> อากาศนิ่ง เหมาะกับการบินระดับสูง มี <strong>ชั้นแก๊สโอโซน (O<sub>3</sub>)</strong> ดูดกลืนรังสีอัลตราไวโอเลต (UV) ทำให้ชั้นนี้อุณหภูมิสูงขึ้นตามความสูง
            <br>3) <strong>มีโซสเฟียร์ (Mesosphere, 50–80 กม.):</strong> ชั้นที่หนาวที่สุด (-90&deg;C) ช่วยเผาไหม้ <strong>อุกกาบาต (ดาวตก)</strong> ก่อนตกถึงพื้นโลก
            <br>4) <strong>เทอร์โมสเฟียร์ / ไอโอโนสเฟียร์ (Thermosphere, 80–500 กม.):</strong> มีอนุภาคประจุไฟฟ้า (ไอออน) สะท้อนคลื่นวิทยุและเกิด <strong>แสงเหนือ–แสงใต้ (Aurora)</strong>
            <br>5) <strong>เอกโซสเฟียร์ (Exosphere, &gt;500 กม.):</strong> ชั้นนอกสุดเชื่อมต่ออวกาศ เป็นวงโคจรดาวเทียมระดับต่ำ
          </li>
          <li><strong>ระบบลมประจำปีของโลกและลมมรสุมไทย:</strong>
            <br>• <strong>ลมประจำปี:</strong> บริเวณศูนย์สูตรเกิด <em>หย่อมความกดอากาศต่ำศูนย์สูตร (Doldrums)</em> ลมจากละติจูด 30&deg; N/S พัดเข้าหาเรียกว่า <strong>ลมค้า (Trade Winds)</strong>; ละติจูด 30&deg;–60&deg; มี <strong>ลมฝ่ายตะวันตก (Westerlies)</strong>; ละติจูด 60&deg;–90&deg; มี <strong>ลมขั้วโลก (Polar Easterlies)</strong> (ทุกทิศทางเบี่ยงเบนตาม <em>แรงคอริออลิส</em>: ซีกโลกเหนือเบี่ยงขวา ซีกโลกใต้เบี่ยงซ้าย)
            <br>• <strong>ลมมรสุมในไทย:</strong> <em>มรสุมตะวันตกเฉียงใต้</em> (พ.ค.–ต.ค.) พัดจากมหาสมุทรอินเดียพาความชื้นก่อให้เกิด <strong>ฤดูฝนทั่วประเทศ</strong>; <em>มรสุมตะวันออกเฉียงเหนือ</em> (พ.ย.–ก.พ.) พัดจากจีนพาความหนาวเย็นและแห้งสู่ไทยตอนบน แต่เมื่อพัดผ่านอ่าวไทยจะหอบความชื้นไปตกหนักที่ <strong>ภาคใต้ฝั่งตะวันออก</strong>
          </li>
        </ul>

        <!-- แผนภาพ SVG ประกอบ 5.2.2: ชั้นบรรยากาศ 5 ชั้น & ระบบลมประจำปีของโลก -->
        <figure class="ch5-svg-card">
          <svg viewBox="0 0 740 270" width="100%" role="img" aria-label="ชั้นบรรยากาศ 5 ชั้นของโลก" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="740" height="270" rx="12" fill="#0f172a"/>
            <rect x="86" y="12" width="640" height="44" rx="6" fill="#1e1b4b"/>
            <rect x="86" y="60" width="640" height="46" rx="6" fill="#312e81"/>
            <rect x="86" y="110" width="640" height="44" rx="6" fill="#1d4ed8"/>
            <rect x="86" y="158" width="640" height="48" rx="6" fill="#0284c7"/>
            <rect x="86" y="210" width="640" height="48" rx="6" fill="#38bdf8"/>

            <text x="44" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#cbd5e1">&gt; 500 กม.</text>
            <text x="44" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#cbd5e1">80–500 กม.</text>
            <text x="44" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#cbd5e1">50–80 กม.</text>
            <text x="44" y="185" text-anchor="middle" font-size="10" font-weight="700" fill="#cbd5e1">12–50 กม.</text>
            <text x="44" y="238" text-anchor="middle" font-size="10" font-weight="700" fill="#cbd5e1">0–12 กม.</text>

            <text x="104" y="32" font-size="12" font-weight="700" fill="#e0e7ff">5. เอกโซสเฟียร์ (Exosphere)</text>
            <text x="104" y="48" font-size="10" fill="#c7d2fe">ชั้นนอกสุดเชื่อมต่ออวกาศ • วงโคจรดาวเทียมสำรวจทรัพยากร</text>
            <text x="690" y="39" text-anchor="middle" font-size="18">🛰️</text>

            <text x="104" y="80" font-size="12" font-weight="700" fill="#e0e7ff">4. เทอร์โมสเฟียร์ / ไอโอโนสเฟียร์ (Thermosphere)</text>
            <text x="104" y="96" font-size="10" fill="#c7d2fe">มีอนุภาคไอออนสะท้อนคลื่นวิทยุ และเกิดแสงเหนือ–แสงใต้ (Aurora)</text>
            <path d="M 652 72 Q 672 64 692 78 T 718 72" fill="none" stroke="#4ade80" stroke-width="3" opacity="0.85"/>
            <path d="M 656 86 Q 678 78 698 92" fill="none" stroke="#a855f7" stroke-width="2.5" opacity="0.85"/>

            <text x="104" y="130" font-size="12" font-weight="700" fill="#ffffff">3. มีโซสเฟียร์ (Mesosphere) — หนาวที่สุด (-90&deg;C)</text>
            <text x="104" y="146" font-size="10" fill="#dbeafe">ช่วยเสียดสีเผาไหม้อุกกาบาต (ดาวตก) ก่อนตกถึงพื้นโลก</text>
            <line x1="658" y1="120" x2="706" y2="144" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
            <circle cx="706" cy="144" r="4" fill="#ffffff"/>

            <rect x="86" y="176" width="640" height="10" fill="#facc15" fill-opacity="0.28"/>
            <text x="104" y="176" font-size="12" font-weight="700" fill="#ffffff">2. สตราโตสเฟียร์ (Stratosphere) — อากาศนิ่ง (เครื่องบินไอพ่น)</text>
            <text x="104" y="196" font-size="10.5" font-weight="700" fill="#fef08a">★ มีชั้นแก๊สโอโซน (O₃) ดูดกลืนรังสี UV ทำให้ชั้นนี้อุณหภูมิสูงขึ้นตามความสูง</text>
            <text x="690" y="186" text-anchor="middle" font-size="17">✈️</text>

            <text x="104" y="230" font-size="12" font-weight="700" fill="#0f172a">1. โทรโพสเฟียร์ (Troposphere) — สูงขึ้น 1 กม. อุณหภูมิลดลง ~6.5&deg;C</text>
            <text x="104" y="248" font-size="10.5" fill="#0f172a">มีไอน้ำและแก๊สหนาแน่นที่สุด เกิดลมฟ้าอากาศ เมฆ ฝน และพายุทั้งหมด</text>
            <text x="688" y="240" text-anchor="middle" font-size="18">⛈️</text>
          </svg>
          <figcaption>แผนภาพ SVG: โครงสร้างชั้นบรรยากาศ 5 ชั้น ระดับความสูง และปรากฏการณ์สำคัญที่ออกสอบบ่อย</figcaption>
        </figure>

        <figure class="ch5-svg-card">
          <svg viewBox="0 0 740 245" width="100%" role="img" aria-label="ระบบลมประจำปีของโลกและแรงคอริออลิส" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="ch5-wnd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L10,5 L0,9 Z" fill="#dc2626"/>
              </marker>
              <marker id="ch5-wnd-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L10,5 L0,9 Z" fill="#0284c7"/>
              </marker>
            </defs>
            <rect x="0" y="0" width="740" height="245" rx="12" fill="#f8fafc"/>
            <text x="370" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ระบบลมประจำปีของโลก &amp; แรงคอริออลิส (ซีกโลกเหนือเบี่ยงขวา • ซีกโลกใต้เบี่ยงซ้าย)</text>

            <circle cx="190" cy="134" r="94" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
            <line x1="96" y1="134" x2="284" y2="134" stroke="#dc2626" stroke-width="1.8"/>
            <line x1="108" y1="92" x2="272" y2="92" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="108" y1="176" x2="272" y2="176" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="136" y1="58" x2="244" y2="58" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="136" y1="210" x2="244" y2="210" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>

            <text x="86" y="138" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">0&deg; (L)</text>
            <text x="98" y="96" text-anchor="end" font-size="10" font-weight="700" fill="#0369a1">30&deg;N (H)</text>
            <text x="98" y="180" text-anchor="end" font-size="10" font-weight="700" fill="#0369a1">30&deg;S (H)</text>
            <text x="126" y="62" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">60&deg;N (L)</text>
            <text x="126" y="214" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">60&deg;S (L)</text>

            <path d="M 164 100 Q 152 114 136 126" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#ch5-wnd-arr)"/>
            <path d="M 224 100 Q 212 114 196 126" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#ch5-wnd-arr)"/>
            <path d="M 164 168 Q 152 154 136 142" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#ch5-wnd-arr)"/>
            <path d="M 224 168 Q 212 154 196 142" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#ch5-wnd-arr)"/>
            <path d="M 146 86 Q 162 74 178 65" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#ch5-wnd-arr2)"/>
            <path d="M 204 86 Q 220 74 236 65" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#ch5-wnd-arr2)"/>
            <path d="M 146 182 Q 162 194 178 203" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#ch5-wnd-arr2)"/>
            <path d="M 204 182 Q 220 194 236 203" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#ch5-wnd-arr2)"/>
            <path d="M 206 46 Q 190 50 174 54" fill="none" stroke="#0284c7" stroke-width="2" marker-end="url(#ch5-wnd-arr2)"/>
            <path d="M 206 222 Q 190 218 174 214" fill="none" stroke="#0284c7" stroke-width="2" marker-end="url(#ch5-wnd-arr2)"/>

            <rect x="320" y="42" width="402" height="186" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="336" y="66" font-size="11.5" font-weight="700" fill="#dc2626">● ลมค้า (Trade Winds: 30&deg; &rarr; 0&deg;)</text>
            <text x="348" y="83" font-size="10.2" fill="#475569">พัดจากความกดอากาศสูง (H) 30&deg; เข้าสู่ร่องมรสุมศูนย์สูตร (Doldrums / L)</text>

            <text x="336" y="110" font-size="11.5" font-weight="700" fill="#0284c7">● ลมฝ่ายตะวันตก (Westerlies: 30&deg; &rarr; 60&deg;)</text>
            <text x="348" y="127" font-size="10.2" fill="#475569">พัดความชื้นจากมหาสมุทรเข้าชายฝั่งตะวันตกของยุโรปและอเมริกาเหนือ (Cfb)</text>

            <text x="336" y="154" font-size="11.5" font-weight="700" fill="#475569">● ลมขั้วโลก (Polar Easterlies: 90&deg; &rarr; 60&deg;)</text>
            <text x="348" y="171" font-size="10.2" fill="#475569">ลมหนาวเย็นพัดจากขั้วโลกมาปะทะลมฝ่ายตะวันตกเกิดแนวปะทะอากาศ (Front)</text>

            <rect x="334" y="186" width="374" height="30" rx="6" fill="#fef3c7"/>
            <text x="521" y="205" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">หลักจำง่าย: ลมพัดจากความกดอากาศสูง (H) &rarr; ความกดอากาศต่ำ (L) เสมอ!</text>
          </svg>
          <figcaption>แผนภาพ SVG: แถบความกดอากาศและระบบลมประจำปีของโลกภายใต้แรงคอริออลิส</figcaption>
        </figure>


        <div class="table-wrap" style="margin-top:10px;">
          <table>
            <thead>
              <tr>
                <th>กลุ่มภูมิอากาศ (Köppen)</th>
                <th>รหัสย่อยสำคัญ</th>
                <th>ลักษณะภูมิอากาศ พืชพรรณ และพื้นที่เด่น</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>A: ภูมิอากาศร้อนชื้น</strong><br>(Tropical)</td>
                <td>
                  • <strong>Af:</strong> ป่าดิบชื้น (ฝนตกชุกตลอดปี)<br>
                  • <strong>Am:</strong> มรสุมเขตร้อน<br>
                  • <strong>Aw:</strong> ทุ่งหญ้าสะวันนา (ร้อนชื้นสลับแล้ง)
                </td>
                <td>อุณหภูมิเฉลี่ยทุกเดือน &gt;18&deg;C • <strong>Af:</strong> ป่าแอมะซอน, คองโก, อินโดนีเซีย • <strong>Am:</strong> ภาคใต้และภาคตะวันออกของไทย • <strong>Aw:</strong> <strong>พื้นที่ส่วนใหญ่ของประเทศไทย</strong>, แอฟริกาตะวันออก, บราซิลตอนกลาง</td>
              </tr>
              <tr>
                <td><strong>B: ภูมิอากาศแห้งแล้ง</strong><br>(Dry / Arid)</td>
                <td>
                  • <strong>BW:</strong> ทะเลทราย (BWh ร้อน, BWk หนาว)<br>
                  • <strong>BS:</strong> กึ่งแห้งแล้ง / ทุ่งหญ้าสเตปป์
                </td>
                <td>ปริมาณการระเหยมากกว่าหยาดน้ำฟ้า • ทะเลทรายสะฮารา, อาหรับ, อะตากามา, โกบี; ทุ่งหญ้าสเตปป์ในเอเชียกลางและแพรรีตะวันตกของสหรัฐฯ</td>
              </tr>
              <tr>
                <td><strong>C: ภูมิอากาศอบอุ่นชื้น</strong><br>(Temperate)</td>
                <td>
                  • <strong>Cfa:</strong> อบอุ่นชื้นภาคพื้นทวีป<br>
                  • <strong>Cfb:</strong> ภาคพื้นสมุทรชายฝั่งตะวันตก<br>
                  • <strong>Cs (Csa):</strong> แบบเมดิเตอร์เรเนียน
                </td>
                <td><strong>Cfa:</strong> จีนตอนใต้ ญี่ปุ่น ภาคใต้สหรัฐฯ • <strong>Cfb:</strong> ยุโรปตะวันตก (อังกฤษ ฝรั่งเศส เยอรมนี ฝนตกตลอดปี) • <strong>Cs:</strong> <strong>ฤดูร้อนแห้งแล้ง ฤดูหนาวฝนตก</strong> (รอบทะเลเมดิเตอร์เรเนียน แคลิฟอร์เนีย ชิลีตอนกลาง — ปลูกองุ่น มะกอก ส้ม)</td>
              </tr>
              <tr>
                <td><strong>D: ภูมิอากาศหนาวชื้นภาคพื้นทวีป</strong><br>(Continental)</td>
                <td>
                  • <strong>Dfa/Dfb:</strong> อบอุ่นกึ่งหนาว<br>
                  • <strong>Dfc:</strong> กึ่งขั้วโลก / ป่าไทกา
                </td>
                <td>พบเฉพาะใน <strong>ซีกโลกเหนือ</strong> เพราะมีแผ่นดินกว้างใหญ่ (แคนาดา รัสเซีย สแกนดิเนเวีย) ฤดูหนาวหนาวจัด มีป่าสน <strong>ไทกา (Taiga)</strong></td>
              </tr>
              <tr>
                <td><strong>E: ภูมิอากาศขั้วโลก</strong><br>(Polar)</td>
                <td>
                  • <strong>ET:</strong> ทุนดรา (Tundra)<br>
                  • <strong>EF:</strong> พืดน้ำแข็งถาวร (Ice Cap)
                </td>
                <td>อุณหภูมิเฉลี่ยเดือนอบอุ่นสุด &lt;10&deg;C • <strong>ET:</strong> มีชั้นดินเยือกแข็งคงตัว (Permafrost) พืชจำพวกมอสส์ ไลเคน • <strong>EF:</strong> แอนตาร์กติกา และตอนในเกาะกรีนแลนด์</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </details>

    <details class="fold-box">
      <summary>5.2.3 อุทกภาค (Hydrosphere) และชีวภาค (Biosphere): กระแสน้ำมหาสมุทร เอลนีโญ–ลานีญา และชีวนิเวศโลก–ป่าไม้ไทย</summary>
      <div class="fold-body">
        <ul>
          <li><strong>สัดส่วนน้ำบนโลก:</strong> น้ำเค็มในมหาสมุทร <strong>97.5%</strong> และน้ำจืดเพียง <strong>2.5%</strong> (ส่วนใหญ่อยู่ในรูปธารน้ำแข็งและพืดน้ำแข็งขั้วโลก ~68.7% และน้ำบาดาล ~30.1% ส่วนน้ำจืดผิวดินในแม่น้ำ–ทะเลสาบมีไม่ถึง 1% ของน้ำจืดทั้งหมด)</li>
          <li><strong>อิทธิพลของกระแสน้ำในมหาสมุทร:</strong>
            <br>• <strong>กระแสน้ำอุ่น</strong> (ไหลจากศูนย์สูตรไปขั้วโลก เช่น <em>กัลฟ์สตรีม Gulf Stream</em>, <em>คุโรชิโอะ Kuroshio</em>): พาความอบอุ่นและความชื้นไปชายฝั่ง ทำให้ท่าเรือยุโรปตะวันตกเฉียงเหนือไม่เป็นน้ำแข็งในฤดูหนาวและมีฝนชุก
            <br>• <strong>กระแสน้ำเย็น</strong> (ไหลจากขั้วโลกมาศูนย์สูตร เช่น <em>เปรู/ฮัมโบลต์</em>, <em>แคลิฟอร์เนีย</em>, <em>เบงเกลา</em>, <em>โอยาชิโอะ</em>): ทำให้อากาศชายฝั่งแห้งแล้ง (เกิด <strong>ทะเลทรายชายฝั่ง</strong> เช่น อะตากามา นามิบ) แต่เกิดปรากฏการณ์ <strong>น้ำผุด (Upwelling)</strong> พาแร่ธาตุขึ้นสู่ผิวน้ำ จึงเป็นแหล่งแพลงก์ตอนและฝูงปลาชุกชุมมาก
          </li>
        </ul>

        <!-- เครื่องมือโต้ตอบที่ 2: จำลองปรากฏการณ์เอลนีโญ - ลานีญา (ENSO) -->
        <div class="sim-panel" id="ensoSimPanel">
          <div class="tool-title">🌊 เครื่องมือเปรียบเทียบปรากฏการณ์เอลนีโญ – ลานีญา (ENSO Interactive Explorer)</div>
          <p style="font-size:0.88rem; color:#475569; margin-bottom:10px;">คลิกเลือกสภาวะของมหาสมุทรแปซิฟิกเขตร้อน เพื่อดูกลไกลมค้า อุณหภูมิน้ำทะเล แหล่งประมงเปรู และผลกระทบต่อประเทศไทย</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
            <button type="button" class="btn-sm outline" id="ensoBtn-normal" onclick="setEnsoState('normal')">⚖️ สภาวะปกติ (Normal)</button>
            <button type="button" class="btn-sm outline" id="ensoBtn-elnino" onclick="setEnsoState('elnino')">🔥 เอลนีโญ (El Niño)</button>
            <button type="button" class="btn-sm outline" id="ensoBtn-lanina" onclick="setEnsoState('lanina')">🌧️ ลานีญา (La Niña)</button>
          </div>
          <div class="reading-box" id="ensoReadingBox"></div>
        </div>

        <details class="fold-sub" style="margin-top:14px;">
          <summary>🌿 ชีวนิเวศบนบกสำคัญของโลก (7 Biomes) และประเภทป่าไม้ของประเทศไทย</summary>
          <div class="fold-body">
            <div class="grid-2">
              <div class="mini-card">
                <span class="pill green">ชีวนิเวศบนบกหลักของโลก</span>
                <ul style="margin-top:6px;">
                  <li><strong>ป่าดิบชื้น (Tropical Rainforest):</strong> ความหลากหลายทางชีวภาพสูงที่สุดในโลก ไม้ยืนต้นเรือนยอดหลายชั้น</li>
                  <li><strong>สะวันนา (Savanna):</strong> ทุ่งหญ้าเขตร้อนมีไม้ยืนต้นขึ้นห่าง ๆ มีฤดูฝนสลับฤดูแล้งชัด (สัตว์กินพืชและนักล่าในแอฟริกา)</li>
                  <li><strong>ทะเลทราย (Desert):</strong> พืชอวบน้ำลดรูปใบเป็นหนาม (กระบองเพชร) สัตว์หากินกลางคืน</li>
                  <li><strong>ทุ่งหญ้าเขตอบอุ่น (Temperate Grassland):</strong> ดินดำเชอร์โนเซม (Chernozem) อุดมสมบูรณ์มาก เรียกต่างกันตามถิ่น (<em>แพรรี</em> อเมริกาเหนือ, <em>สเตปป์</em> ยูเรเชีย, <em>ปัมปัส</em> อเมริกาใต้, <em>เวลด์</em> แอฟริกาใต้)</li>
                  <li><strong>ป่าผลัดใบเขตอบอุ่น (Temperate Deciduous):</strong> ใบเปลี่ยนสีและผลัดใบก่อนฤดูหนาว (โอ๊ก เมเปิล บีช)</li>
                  <li><strong>ป่าไทกา / ป่าสน (Taiga / Boreal):</strong> ป่าสนใบเข็มทนหนาว พบมากในแคนาดาและไซบีเรีย</li>
                  <li><strong>ทุนดรา (Tundra):</strong> หนาวจัด ดินเยือกแข็ง (Permafrost) มีเฉพาะมอสส์ ไลเคน และไม้พุ่มเตี้ย</li>
                </ul>
              </div>
              <div class="mini-card">
                <span class="pill amber">ประเภทป่าไม้ในประเทศไทย (2 กลุ่มใหญ่)</span>
                <ul style="margin-top:6px;">
                  <li><strong>1. ป่าไม่ผลัดใบ (Evergreen Forest):</strong> เขียวชอุ่มตลอดปี ได้แก่
                    <br>• <em>ป่าดิบชื้น</em> (ภาคใต้–ตะวันออก: ยาง ตะเคียน หวาย เฟิร์น)
                    <br>• <em>ป่าดิบแล้ง &amp; ป่าดิบเขา</em> (บนยอดเขาสูง &gt;1,000 ม.)
                    <br>• <em>ป่าสนเขา</em> (สนสองใบ สนสามใบ)
                    <br>• <em>ป่าชายเลน</em> (โกงกาง แสม ลำพู — แหล่งอนุบาลสัตว์น้ำและกันคลื่นกัดเซาะ)
                    <br>• <em>ป่าพรุ</em> (เช่น ป่าพรุโต๊ะแดง จ.นราธิวาส)
                  </li>
                  <li><strong>2. ป่าผลัดใบ (Deciduous Forest):</strong> ทิ้งใบในฤดูแล้งเพื่อลดการคายน้ำ ได้แก่
                    <br>• <em>ป่าเบญจพรรณ</em> (ไม้เด่น: <strong>สัก</strong> ประดู่ แดง มะค่า ไผ่ — พบมากภาคเหนือ/ตะวันตก)
                    <br>• <em>ป่าเต็งรัง / ป่าแดง / ป่าแพะ</em> (ดินลูกรังตื้นแห้งแล้ง ไม้เด่น: เต็ง รัง เหียง พลวง — พบมากในภาคอีสานและภาคเหนือ)
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </details>
      </div>
    </details>
  </section>

  <!-- ==================== 5.3 สิ่งแวดล้อมทางกายภาพกับประชากร ==================== -->
  <section class="card" id="sec-ch5-3">
    <div class="section-title">
      <div class="section-num">5.3</div>
      <h3>สิ่งแวดล้อมทางกายภาพกับการตั้งถิ่นฐานและการเปลี่ยนแปลงของประชากร</h3>
    </div>
    <p>มนุษย์ไม่ได้กระจายตัวอยู่บนโลกอย่างสม่ำเสมอ แต่เลือกตั้งถิ่นฐานในพื้นที่ที่เอื้อต่อการดำรงชีวิตและประกอบอาชีพ ส่งผลให้เกิดรูปแบบการกระจายตัว โครงสร้างอายุ และการย้ายถิ่นฐานที่แตกต่างกัน</p>

    <!-- กรอบใส่รูปภาพ: การตั้งถิ่นฐานและพีระมิดประชากร -->
    <figure class="ch5-img-slot">
      <img src="images/ch5/population-settlement.jpg" alt="การกระจายตัวของประชากรโลกและพีระมิดประชากร"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="ch5-img-placeholder" style="display:none;">
        <span class="ch5-img-icon">🏙️</span>
        <strong>พื้นที่ใส่รูปภาพประกอบ: การกระจายตัวของประชากรโลก 4 แหล่งหนาแน่น และพีระมิดประชากร 3 รูปแบบ</strong>
        <span>วิธีใส่รูป: นำไฟล์ภาพชื่อ <code>images/ch5/population-settlement.jpg</code> มาวาง หรือแก้แท็ก <code>&lt;img src="..."&gt;</code> ในโค้ด</span>
      </div>
      <figcaption>ความสัมพันธ์ระหว่างลักษณะภูมิประเทศ–ภูมิอากาศกับการตั้งถิ่นฐานหนาแน่นของประชากรโลก</figcaption>
    </figure>

        <!-- แผนภาพ SVG ประกอบ 5.3: พีระมิดประชากร 3 รูปแบบ, ทฤษฎี DTM 5 ระยะ และรูปแบบการตั้งถิ่นฐานชนบท -->
        <figure class="ch5-svg-card">
          <svg viewBox="0 0 740 265" width="100%" role="img" aria-label="พีระมิดประชากร 3 รูปแบบ" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="740" height="265" rx="12" fill="#f8fafc"/>
            <text x="370" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">พีระมิดประชากร 3 รูปแบบหลัก (ซ้าย: ชาย 🟦 | ขวา: หญิง 🟥)</text>

            <rect x="12" y="36" width="232" height="218" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="128" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">1. ฐานกว้าง (Expansive)</text>
            <g transform="translate(128, 66)">
              <rect x="-10" y="4" width="10" height="14" fill="#3b82f6"/><rect x="0" y="4" width="11" height="14" fill="#f43f5e"/>
              <rect x="-22" y="21" width="22" height="14" fill="#3b82f6"/><rect x="0" y="21" width="23" height="14" fill="#f43f5e"/>
              <rect x="-38" y="38" width="38" height="14" fill="#3b82f6"/><rect x="0" y="38" width="38" height="14" fill="#f43f5e"/>
              <rect x="-56" y="55" width="56" height="14" fill="#3b82f6"/><rect x="0" y="55" width="56" height="14" fill="#f43f5e"/>
              <rect x="-74" y="72" width="74" height="14" fill="#3b82f6"/><rect x="0" y="72" width="74" height="14" fill="#f43f5e"/>
              <rect x="-92" y="89" width="92" height="14" fill="#3b82f6"/><rect x="0" y="89" width="92" height="14" fill="#f43f5e"/>
              <line x1="0" y1="0" x2="0" y2="108" stroke="#0f172a" stroke-width="1.4"/>
            </g>
            <text x="128" y="194" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">เกิดสูง • วัยเด็กมาก • อายุขัยสั้น</text>
            <text x="128" y="210" text-anchor="middle" font-size="10" fill="#475569">ประชากรเพิ่มรวดเร็ว</text>
            <text x="128" y="226" text-anchor="middle" font-size="9.5" fill="#15803d">เช่น ไนจีเรีย และหลายประเทศในแอฟริกา</text>

            <rect x="254" y="36" width="232" height="218" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="370" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">2. รูประฆัง / คงที่ (Stationary)</text>
            <g transform="translate(370, 66)">
              <rect x="-24" y="4" width="24" height="14" fill="#3b82f6"/><rect x="0" y="4" width="28" height="14" fill="#f43f5e"/>
              <rect x="-44" y="21" width="44" height="14" fill="#3b82f6"/><rect x="0" y="21" width="46" height="14" fill="#f43f5e"/>
              <rect x="-58" y="38" width="58" height="14" fill="#3b82f6"/><rect x="0" y="38" width="58" height="14" fill="#f43f5e"/>
              <rect x="-64" y="55" width="64" height="14" fill="#3b82f6"/><rect x="0" y="55" width="64" height="14" fill="#f43f5e"/>
              <rect x="-62" y="72" width="62" height="14" fill="#3b82f6"/><rect x="0" y="72" width="62" height="14" fill="#f43f5e"/>
              <rect x="-60" y="89" width="60" height="14" fill="#3b82f6"/><rect x="0" y="89" width="60" height="14" fill="#f43f5e"/>
              <line x1="0" y1="0" x2="0" y2="108" stroke="#0f172a" stroke-width="1.4"/>
            </g>
            <text x="370" y="194" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">เกิด–ตายต่ำใกล้เคียงกัน</text>
            <text x="370" y="210" text-anchor="middle" font-size="10" fill="#475569">วัยทำงานสัดส่วนสมดุล ประชากรคงที่</text>
            <text x="370" y="226" text-anchor="middle" font-size="9.5" fill="#0369a1">เช่น สหรัฐอเมริกา ฝรั่งเศส ออสเตรเลีย</text>

            <rect x="496" y="36" width="232" height="218" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="612" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#c2410c">3. ฐานแคบ / หดตัว (Constrictive)</text>
            <g transform="translate(612, 66)">
              <rect x="-42" y="4" width="42" height="14" fill="#3b82f6"/><rect x="0" y="4" width="48" height="14" fill="#f43f5e"/>
              <rect x="-64" y="21" width="64" height="14" fill="#3b82f6"/><rect x="0" y="21" width="68" height="14" fill="#f43f5e"/>
              <rect x="-74" y="38" width="74" height="14" fill="#3b82f6"/><rect x="0" y="38" width="76" height="14" fill="#f43f5e"/>
              <rect x="-62" y="55" width="62" height="14" fill="#3b82f6"/><rect x="0" y="55" width="62" height="14" fill="#f43f5e"/>
              <rect x="-46" y="72" width="46" height="14" fill="#3b82f6"/><rect x="0" y="72" width="46" height="14" fill="#f43f5e"/>
              <rect x="-32" y="89" width="32" height="14" fill="#3b82f6"/><rect x="0" y="89" width="32" height="14" fill="#f43f5e"/>
              <line x1="0" y1="0" x2="0" y2="108" stroke="#0f172a" stroke-width="1.4"/>
            </g>
            <text x="612" y="194" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">เกิดต่ำมาก • ผู้สูงอายุ &ge; 20%</text>
            <text x="612" y="210" text-anchor="middle" font-size="10" fill="#475569">สังคมผู้สูงอายุ (Aging Society)</text>
            <text x="612" y="226" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c2410c">เช่น ญี่ปุ่น เกาหลีใต้ เยอรมนี และไทย</text>

            <text x="370" y="248" text-anchor="middle" font-size="9.5" fill="#64748b">แกนตั้งแสดงช่วงอายุ: ด้านล่าง = วัยเด็ก (0–14 ปี) | ตรงกลาง = วัยทำงาน (15–59 ปี) | ด้านบน = ผู้สูงอายุ (60 ปีขึ้นไป)</text>
          </svg>
          <figcaption>แผนภาพ SVG: เปรียบเทียบพีระมิดประชากร 3 รูปแบบ (Expansive • Stationary • Constrictive)</figcaption>
        </figure>

        <div class="ch5-svg-grid">
          <figure class="ch5-svg-card">
            <svg viewBox="0 0 420 235" width="100%" role="img" aria-label="ทฤษฎีการเปลี่ยนผ่านทางประชากร 5 ระยะ" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="420" height="235" rx="10" fill="#ffffff"/>
              <text x="210" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">ทฤษฎีการเปลี่ยนผ่านทางประชากร (DTM 5 ระยะ)</text>
              <rect x="34" y="34" width="74" height="148" fill="#fef2f2"/>
              <rect x="108" y="34" width="74" height="148" fill="#fff7ed"/>
              <rect x="182" y="34" width="74" height="148" fill="#fefce8"/>
              <rect x="256" y="34" width="74" height="148" fill="#f0fdf4"/>
              <rect x="330" y="34" width="74" height="148" fill="#eff6ff"/>
              <line x1="108" y1="34" x2="108" y2="182" stroke="#cbd5e1" stroke-dasharray="3,3"/>
              <line x1="182" y1="34" x2="182" y2="182" stroke="#cbd5e1" stroke-dasharray="3,3"/>
              <line x1="256" y1="34" x2="256" y2="182" stroke="#cbd5e1" stroke-dasharray="3,3"/>
              <line x1="330" y1="34" x2="330" y2="182" stroke="#cbd5e1" stroke-dasharray="3,3"/>
              <line x1="34" y1="182" x2="404" y2="182" stroke="#475569" stroke-width="1.5"/>
              <line x1="34" y1="34" x2="34" y2="182" stroke="#475569" stroke-width="1.5"/>
              <path d="M 38 170 Q 108 168 145 142 T 256 76 Q 310 62 346 64 Q 382 68 400 84" fill="none" stroke="#15803d" stroke-width="2.6" stroke-dasharray="5,3"/>
              <path d="M 38 56 L 170 60 Q 214 96 258 148 L 328 152 Q 368 158 400 166" fill="none" stroke="#2563eb" stroke-width="2.6"/>
              <path d="M 38 62 L 106 64 Q 146 122 192 148 L 330 152 Q 368 148 400 144" fill="none" stroke="#dc2626" stroke-width="2.6"/>
              <text x="71" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">ระยะ 1</text>
              <text x="145" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c2410c">ระยะ 2</text>
              <text x="219" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#a16207">ระยะ 3</text>
              <text x="293" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">ระยะ 4</text>
              <text x="367" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">ระยะ 5</text>
              <line x1="40" y1="218" x2="62" y2="218" stroke="#2563eb" stroke-width="2.6"/><text x="67" y="222" font-size="9.5" fill="#1e3a8a">อัตราเกิด</text>
              <line x1="132" y1="218" x2="154" y2="218" stroke="#dc2626" stroke-width="2.6"/><text x="159" y="222" font-size="9.5" fill="#991b1b">อัตราตาย</text>
              <line x1="224" y1="218" x2="246" y2="218" stroke="#15803d" stroke-width="2.6" stroke-dasharray="4,2"/><text x="251" y="222" font-size="9.5" fill="#14532d">จำนวนประชากรรวม</text>
            </svg>
            <figcaption>แผนภาพ SVG: การเปลี่ยนผ่านทางประชากร 5 ระยะ (ระยะ 2 ประชากรพุ่งเร็ว • ระยะ 5 ประชากรหดตัว)</figcaption>
          </figure>

          <figure class="ch5-svg-card">
            <svg viewBox="0 0 420 235" width="100%" role="img" aria-label="รูปแบบการตั้งถิ่นฐานชนบท 3 แบบ" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="420" height="235" rx="10" fill="#ffffff"/>
              <text x="210" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">รูปแบบการตั้งถิ่นฐานชนบท 3 แบบหลัก</text>

              <rect x="12" y="36" width="124" height="148" rx="8" fill="#f0fdf4" stroke="#bbf7d0"/>
              <circle cx="74" cy="108" r="14" fill="#38bdf8" opacity="0.65"/>
              <g fill="#ea580c">
                <rect x="52" y="84" width="10" height="10" rx="2"/><rect x="68" y="76" width="10" height="10" rx="2"/>
                <rect x="86" y="84" width="10" height="10" rx="2"/><rect x="94" y="102" width="10" height="10" rx="2"/>
                <rect x="86" y="122" width="10" height="10" rx="2"/><rect x="68" y="128" width="10" height="10" rx="2"/>
                <rect x="50" y="120" width="10" height="10" rx="2"/><rect x="44" y="102" width="10" height="10" rx="2"/>
              </g>
              <text x="74" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">1. แบบรวมกลุ่ม</text>
              <text x="74" y="202" text-anchor="middle" font-size="9.5" fill="#475569">กระจุกรอบแหล่งน้ำ/วัด</text>
              <text x="74" y="217" text-anchor="middle" font-size="9" fill="#64748b">(ภาคอีสาน–ภาคเหนือ)</text>

              <rect x="148" y="36" width="124" height="148" rx="8" fill="#eff6ff" stroke="#bfdbfe"/>
              <path d="M 164 166 Q 204 114 256 54" fill="none" stroke="#0284c7" stroke-width="10" stroke-linecap="round"/>
              <g fill="#ea580c">
                <rect x="158" y="138" width="9" height="9" rx="2"/><rect x="174" y="120" width="9" height="9" rx="2"/>
                <rect x="190" y="100" width="9" height="9" rx="2"/><rect x="208" y="80" width="9" height="9" rx="2"/>
                <rect x="226" y="60" width="9" height="9" rx="2"/>
                <rect x="184" y="148" width="9" height="9" rx="2"/><rect x="202" y="128" width="9" height="9" rx="2"/>
                <rect x="220" y="108" width="9" height="9" rx="2"/><rect x="238" y="88" width="9" height="9" rx="2"/>
              </g>
              <text x="210" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">2. แบบแนวยาว</text>
              <text x="210" y="202" text-anchor="middle" font-size="9.5" fill="#475569">เรียงเลียบแม่น้ำ/คลอง/ถนน</text>
              <text x="210" y="217" text-anchor="middle" font-size="9" fill="#64748b">(ภาคกลางของไทย)</text>

              <rect x="284" y="36" width="124" height="148" rx="8" fill="#fefce8" stroke="#fde68a"/>
              <g fill="#ea580c">
                <rect x="302" y="54" width="10" height="10" rx="2"/><rect x="366" y="60" width="10" height="10" rx="2"/>
                <rect x="334" y="94" width="10" height="10" rx="2"/><rect x="384" y="114" width="10" height="10" rx="2"/>
                <rect x="304" y="132" width="10" height="10" rx="2"/><rect x="352" y="144" width="10" height="10" rx="2"/>
              </g>
              <text x="346" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">3. แบบกระจาย</text>
              <text x="346" y="202" text-anchor="middle" font-size="9.5" fill="#475569">แยกห่างในฟาร์มขนาดใหญ่</text>
              <text x="346" y="217" text-anchor="middle" font-size="9" fill="#64748b">(อเมริกาเหนือ ออสเตรเลีย)</text>
            </svg>
            <figcaption>แผนภาพ SVG: รูปแบบการตั้งถิ่นฐานชนบท 3 แบบ (Clustered • Linear • Dispersed)</figcaption>
          </figure>
        </div>


    <details class="fold-box">
      <summary>5.3.1 การกระจายตัวของประชากรโลก รูปแบบการตั้งถิ่นฐาน พีระมิดประชากร และการย้ายถิ่น</summary>
      <div class="fold-body">
        <div class="grid-2">
          <div class="mini-card">
            <span class="pill green">ปัจจัยทางกายภาพต่อการตั้งถิ่นฐาน</span>
            <ul style="margin-top:6px;">
              <li><strong>พื้นที่ประชากรหนาแน่น (4 แหล่งใหญ่ของโลก):</strong>
                <br>1) <strong>เอเชียตะวันออก</strong> (ลุ่มน้ำฮวงโห–แยงซี ญี่ปุ่น เกาหลี)
                <br>2) <strong>เอเชียใต้</strong> (ลุ่มน้ำคงคา–สินธุ–พรหมบุตร)
                <br>3) <strong>ยุโรปตะวันตกและยุโรปกลาง</strong> (ที่ราบใหญ่ยุโรปและเขตอุตสาหกรรม)
                <br>4) <strong>อเมริกาเหนือตะวันออกเฉียงเหนือ</strong> (รอบทะเลสาบเกรตเลกส์–ชายฝั่งแอตแลนติก)
                <br><em>ปัจจัยร่วม:</em> ที่ราบลุ่มแม่น้ำ ดินตะกอนอุดมสมบูรณ์ แหล่งน้ำจืด ภูมิอากาศอบอุ่น/มรสุมไม่สุดขั้ว และใกล้ชายฝั่งคมนาคมสะดวก
              </li>
              <li><strong>พื้นที่ประชากรเบาบาง (Ecumene vs Non-Ecumene):</strong> ทะเลทรายแห้งแล้ง (สะฮารา), เขตหนาวจัดขั้วโลก (ทุนดรา/แอนตาร์กติกา), เทือกเขาสูงชัน (หิมาลัย/ทิเบต), ป่าดิบชื้นทึบ (แอมะซอน)</li>
              <li><strong>รูปแบบการตั้งถิ่นฐานชนบท:</strong>
                <br>• <em>แบบรวมกลุ่ม (Clustered/Nucleated):</em> บ้านเรือนกระจุกรอบแหล่งน้ำ ศาสนสถาน หรือกลางทุ่งนา (พบบ่อยในภาคอีสาน–เหนือ)
                <br>• <em>แบบแนวยาว (Linear):</em> เรียงตัวเลียบแม่น้ำ คลอง ถนน หรือชายฝั่ง (พบบ่อยในภาคกลางของไทย)
                <br>• <em>แบบกระจาย (Dispersed):</em> บ้านเรือนแยกห่างตามพื้นที่ฟาร์มขนาดใหญ่ (อเมริกาเหนือ ออสเตรเลีย)
              </li>
            </ul>
          </div>

          <div class="mini-card">
            <span class="pill blue">พีระมิดประชากร 3 รูปแบบ &amp; การเปลี่ยนผ่านประชากร</span>
            <ul style="margin-top:6px;">
              <li><strong>1. พีระมิดฐานกว้าง (Expansive):</strong> อัตราเกิดสูง วัยเด็กมาก อายุขัยสั้น (ประเทศกำลังพัฒนาในแอฟริกาบางส่วน)</li>
              <li><strong>2. พีระมิดรูประฆัง / คงที่ (Stationary):</strong> อัตราเกิดและอัตราตายต่ำใกล้เคียงกัน ประชากรวัยทำงานสูง</li>
              <li><strong>3. พีระมิดฐานแคบ / หดตัว (Constrictive):</strong> อัตราเกิดต่ำมาก ผู้สูงอายุสัดส่วนสูง (ญี่ปุ่น เยอรมนี เกาหลีใต้ และ <strong>ประเทศไทย</strong> ที่เข้าสู่ <strong>สังคมผู้สูงอายุโดยสมบูรณ์</strong> แล้ว คือมีผู้สูงอายุ &ge;60 ปี เกิน 20%)</li>
              <li><strong>ทฤษฎีการเปลี่ยนผ่านทางประชากร (DTM):</strong> <em>ระยะที่ 1</em> เกิดสูง–ตายสูง (เพิ่มช้า) &rarr; <em>ระยะที่ 2</em> เกิดสูง–ตายลดเร็ว (ประชากรพุ่งพรวด) &rarr; <em>ระยะที่ 3</em> อัตราเกิดเริ่มลดลง &rarr; <em>ระยะที่ 4</em> เกิดต่ำ–ตายต่ำ (ประชากรคงที่) &rarr; <em>ระยะที่ 5</em> อัตราเกิดต่ำกว่าอัตราตาย (ประชากรเริ่มลดลง)</li>
              <li><strong>การย้ายถิ่นฐาน (Migration):</strong> เกิดจาก <strong>ปัจจัยผลัก (Push Factors)</strong> เช่น ภัยแล้ง น้ำท่วม สงคราม ขาดแคลนที่ทำกิน และ <strong>ปัจจัยดึง (Pull Factors)</strong> เช่น งานรายได้สูง ความปลอดภัย สาธารณูปโภคดี นำไปสู่ <strong>การขยายตัวของเมือง (Urbanization)</strong> และ <strong>เมืองโตเดี่ยว (Primate City</strong> เช่น กรุงเทพมหานคร)</li>
            </ul>
          </div>
        </div>
      </div>
    </details>
  </section>

  <!-- ==================== 5.4 สิ่งแวดล้อมทางกายภาพกับกิจกรรมทางเศรษฐกิจ ==================== -->
  <section class="card" id="sec-ch5-4">
    <div class="section-title">
      <div class="section-num">5.4</div>
      <h3>สิ่งแวดล้อมทางกายภาพกับกิจกรรมทางเศรษฐกิจ (เกษตรกรรม • อุตสาหกรรม • ท่องเที่ยว)</h3>
    </div>
    <p>ลักษณะภูมิประเทศ ภูมิอากาศ ทรัพยากรดิน น้ำ และแร่ธาตุ เป็นตัวกำหนดรูปแบบการผลิต การเลือกทำเลที่ตั้ง และความได้เปรียบเชิงเปรียบเทียบทางเศรษฐกิจของแต่ละภูมิภาค</p>

    <!-- กรอบใส่รูปภาพ: กิจกรรมทางเศรษฐกิจ -->
    <figure class="ch5-img-slot">
      <img src="images/ch5/economic-geo.jpg" alt="ภูมิศาสตร์เกษตรกรรม อุตสาหกรรม และการท่องเที่ยว"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="ch5-img-placeholder" style="display:none;">
        <span class="ch5-img-icon">🌾</span>
        <strong>พื้นที่ใส่รูปภาพประกอบ: เขตเกษตรกรรมโลก/ไทย ทำเลอุตสาหกรรม และแหล่งท่องเที่ยวทางกายภาพ</strong>
        <span>วิธีใส่รูป: นำไฟล์ภาพชื่อ <code>images/ch5/economic-geo.jpg</code> มาวาง หรือแก้แท็ก <code>&lt;img src="..."&gt;</code> ในโค้ด</span>
      </div>
      <figcaption>การปรับใช้สิ่งแวดล้อมทางกายภาพสู่กิจกรรมทางเศรษฐกิจ: เกษตรกรรม อุตสาหกรรม และการท่องเที่ยว</figcaption>
    </figure>

        <!-- แผนภาพ SVG ประกอบ 5.4: หลักทำเลที่ตั้งอุตสาหกรรม (Weber) & แหล่งประมงสำคัญของโลก -->
        <div class="ch5-svg-grid">
          <figure class="ch5-svg-card">
            <svg viewBox="0 0 420 225" width="100%" role="img" aria-label="ทฤษฎีทำเลที่ตั้งอุตสาหกรรมของ Alfred Weber" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="420" height="225" rx="10" fill="#ffffff"/>
              <text x="210" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">ทำเลที่ตั้งอุตสาหกรรม (Alfred Weber: ลดค่าขนส่งต่ำสุด)</text>
              <!-- Triangle connecting Raw Material 1, Raw Material 2, and Market -->
              <polygon points="84,64 336,64 210,174" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3"/>
              <!-- Factory near raw material (weight-losing) -->
              <line x1="84" y1="64" x2="146" y2="86" stroke="#ea580c" stroke-width="2.4"/>
              <line x1="336" y1="64" x2="146" y2="86" stroke="#94a3b8" stroke-width="1.4"/>
              <line x1="210" y1="174" x2="146" y2="86" stroke="#94a3b8" stroke-width="1.4"/>
              <circle cx="84" cy="64" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
              <text x="84" y="61" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">วัตถุดิบ 1</text>
              <text x="84" y="73" text-anchor="middle" font-size="8" fill="#b45309">(น้ำหนักมาก)</text>

              <circle cx="336" cy="64" r="22" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
              <text x="336" y="61" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">วัตถุดิบ 2</text>
              <text x="336" y="73" text-anchor="middle" font-size="8" fill="#0284c7">(พลังงาน)</text>

              <circle cx="210" cy="174" r="22" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
              <text x="210" y="172" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">ตลาด</text>
              <text x="210" y="183" text-anchor="middle" font-size="8" fill="#166534">(ผู้บริโภค)</text>

              <rect x="122" y="72" width="48" height="28" rx="6" fill="#ea580c"/>
              <text x="146" y="85" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">🏭 โรงงาน</text>
              <text x="146" y="96" text-anchor="middle" font-size="7.5" fill="#ffedd5">จุดต้นทุนต่ำสุด</text>

              <text x="210" y="212" text-anchor="middle" font-size="9.5" fill="#475569">แปรรูปน้ำหนักลดมาก &rarr; ใกล้วัตถุดิบ | สินค้าแตกง่าย/น้ำหนักเพิ่ม &rarr; ใกล้ตลาด</text>
            </svg>
            <figcaption>แผนภาพ SVG: สามเหลี่ยมทำเลที่ตั้งอุตสาหกรรมของ Weber (เลือกจุดที่ค่าขนส่งรวมต่ำที่สุด)</figcaption>
          </figure>

          <figure class="ch5-svg-card">
            <svg viewBox="0 0 420 225" width="100%" role="img" aria-label="กลไกแหล่งประมงอุดมสมบูรณ์ของโลก" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="ch5-fsh-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0,1 L10,5 L0,9 Z" fill="#dc2626"/>
                </marker>
                <marker id="ch5-fsh-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0,1 L10,5 L0,9 Z" fill="#0284c7"/>
                </marker>
              </defs>
              <rect x="0" y="0" width="420" height="225" rx="10" fill="#ffffff"/>
              <text x="210" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">ทำไมแหล่งประมงใหญ่จึงเกิดที่ไหล่ทวีปตื้น?</text>
              <!-- Ocean & Continental Shelf -->
              <rect x="14" y="34" width="392" height="148" rx="8" fill="#e0f2fe"/>
              <polygon points="14,68 92,68 232,102 318,162 406,162 406,182 14,182" fill="#d6d3d1" stroke="#78716c" stroke-width="1.4"/>
              <polygon points="14,68 92,68 92,76 14,76" fill="#22c55e"/>
              <!-- Sun rays penetrating shallow shelf -->
              <line x1="150" y1="38" x2="176" y2="88" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3,2"/>
              <line x1="195" y1="38" x2="215" y2="94" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3,2"/>
              <!-- Warm & Cold currents colliding -->
              <path d="M 110 62 L 166 62" stroke="#dc2626" stroke-width="3" marker-end="url(#ch5-fsh-w)"/>
              <path d="M 278 62 L 222 62" stroke="#0284c7" stroke-width="3" marker-end="url(#ch5-fsh-c)"/>
              <!-- Upwelling arrows -->
              <path d="M 248 124 L 222 86" stroke="#0f766e" stroke-width="2" stroke-dasharray="3,2"/>
              <text x="132" y="50" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">กระแสน้ำอุ่น</text>
              <text x="264" y="50" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">กระแสน้ำเย็น</text>
              <text x="194" y="80" text-anchor="middle" font-size="14">🐟🐠🐟</text>
              <text x="150" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="#44403c">ไหล่ทวีปตื้น (&lt; 200 ม.)</text>
              <text x="150" y="152" text-anchor="middle" font-size="8.5" fill="#57534e">แสงแดดส่องถึง + แร่ธาตุสูง</text>
              <text x="210" y="202" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">แพลงก์ตอนอุดมสมบูรณ์ &rarr; ฝูงปลาชุกชุม (แกรนด์แบงก์ • ทะเลเหนือ • ญี่ปุ่น)</text>
            </svg>
            <figcaption>แผนภาพ SVG: ปัจจัยทางกายภาพของแหล่งประมงสำคัญของโลก (ไหล่ทวีปตื้น + กระแสน้ำอุ่น–เย็นบรรจบ)</figcaption>
          </figure>
        </div>


    <details class="fold-box">
      <summary>5.4.1 ภูมิศาสตร์เกษตรกรรม อุตสาหกรรม และการท่องเที่ยวของโลกและไทย</summary>
      <div class="fold-body">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th style="width:20%;">กิจกรรมทางเศรษฐกิจ</th>
                <th style="width:42%;">อิทธิพลของสิ่งแวดล้อมทางกายภาพ (ระดับโลก)</th>
                <th style="width:38%;">ความเชื่อมโยงในประเทศไทย</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. เกษตรกรรม ปศุสัตว์ และประมง</strong><br>(ขั้นปฐมภูมิ)</td>
                <td>
                  • <strong>เพาะปลูก:</strong> ข้าวเจ้าต้องการที่ราบลุ่มน้ำฝนชุก (เอเชียตะวันออก–ตะวันออกเฉียงใต้); ข้าวสาลี/ข้าวโพดต้องการทุ่งหญ้าเขตอบอุ่น (แพรรี สเตปป์ ปัมปัส); องุ่น–มะกอกต้องการภูมิอากาศเมดิเตอร์เรเนียน (Cs); ยางพารา–ปาล์ม–กาแฟต้องการเขตร้อนชื้น (Af/Am)<br>
                  • <strong>ประมง:</strong> แหล่งประมงใหญ่ที่สุดของโลกเกิดบริเวณ <strong>ไหล่ทวีปตื้นและจุดที่กระแสน้ำอุ่นมาบรรจบกับกระแสน้ำเย็น</strong> (เช่น <em>แกรนด์แบงก์</em> แคนาดา, <em>ด็อกเกอร์แบงก์</em> ทะเลเหนือ, <em>คุโรชิโอะ–โอยาชิโอะ</em> ญี่ปุ่น) เพราะอุดมด้วยแพลงก์ตอน
                </td>
                <td>
                  • <strong>ภาคกลาง (ที่ราบลุ่มเจ้าพระยา):</strong> อู่ข้าวอู่น้ำสำคัญ ดินเหนียวอุ้มน้ำดี ปลูกข้าวและผลไม้<br>
                  • <strong>ภาคเหนือ:</strong> ปลูกพืชเมืองหนาว/โครงการหลวงบนที่สูง ชา กาแฟ และทำนาขั้นบันได<br>
                  • <strong>ภาคอีสาน:</strong> ดินร่วนปนทราย–กึ่งแห้งแล้ง ปลูกข้าวหอมมะลิ มันสำปะหลัง อ้อย และเลี้ยงโคเนื้อ<br>
                  • <strong>ภาคใต้ &amp; ตะวันออก:</strong> ฝนชุก (Am) ปลูกยางพารา ปาล์มน้ำมัน ผลไม้เมืองร้อน และประมงชายฝั่ง–น้ำลึก
                </td>
              </tr>
              <tr>
                <td><strong>2. อุตสาหกรรม</strong><br>(ขั้นทุติยภูมิ)</td>
                <td>
                  • <strong>หลักการเลือกทำเลที่ตั้ง (Alfred Weber):</strong> ลดต้นทุนขนส่งให้ต่ำสุด<br>
                  • <em>อุตสาหกรรมหนัก (เหล็กกล้า/ถลุงแร่):</em> มักตั้งใกล้ <strong>แหล่งวัตถุดิบและพลังงานถ่านหิน</strong> เช่น เขตรูห์ (Ruhr) เยอรมนี, รอบทะเลสาบเกรตเลกส์ สหรัฐฯ<br>
                  • <em>อุตสาหกรรมแปรรูปอาหาร/น้ำหนักลดลงมาก:</em> ตั้งใกล้แหล่งวัตถุดิบ (เช่น โรงงานน้ำตาล ปลากระป๋อง)<br>
                  • <em>อุตสาหกรรมประกอบชิ้นส่วน/เทคโนโลยีสูง:</em> ตั้งใกล้ <strong>ตลาด แรงงานทักษะ และท่าเรือน้ำลึก</strong> (เช่น ชายฝั่งตะวันออกจีน ญี่ปุ่น สิงคโปร์)
                </td>
                <td>
                  • <strong>เขตพัฒนาพิเศษภาคตะวันออก (EEC — ชลบุรี ระยอง ฉะเชิงเทรา):</strong> มีท่าเรือน้ำลึกแหลมฉบัง–มาบตาพุด ใกล้ก๊าซธรรมชาติในอ่าวไทย และใกล้กรุงเทพฯ เป็นฐานอุตสาหกรรมปิโตรเคมี ยานยนต์ และอิเล็กทรอนิกส์<br>
                  • นิคมอุตสาหกรรมในภาคกลาง (อยุธยา ปทุมธานี สมุทรปราการ) เน้นการคมนาคมและตลาดแรงงาน
                </td>
              </tr>
              <tr>
                <td><strong>3. การท่องเที่ยวและบริการ</strong><br>(ขั้นตติยภูมิ)</td>
                <td>
                  • <strong>ภูมิประเทศโดดเด่น:</strong> ฟยอร์ดและธารน้ำแข็ง (นอร์เวย์ นิวซีแลนด์), ภูเขาไฟและน้ำพุร้อน (ไอซ์แลนด์ ญี่ปุ่น), แกรนด์แคนยอน (สหรัฐฯ), แนวปะการังเกรตแบร์ริเออร์รีฟ (ออสเตรเลีย)<br>
                  • แนวโน้มปัจจุบันเน้น <strong>การท่องเที่ยวเชิงนิเวศ (Ecotourism)</strong> และ <strong>การท่องเที่ยวอย่างยั่งยืน (Sustainable Tourism)</strong> เพื่อไม่ทำลายขีดความสามารถในการรองรับของพื้นที่ (Carrying Capacity)
                </td>
                <td>
                  • <strong>ทะเลอันดามันและอ่าวไทย:</strong> ภูมิประเทศแบบคาสต์ (เกาะพีพี อ่าวพังงา) หาดทรายขาวและแนวปะการัง<br>
                  • <strong>ภูเขาและอุทยานแห่งชาติ:</strong> ดอยอินทนนท์ ภูกระดึง มรดกโลกทางธรรมชาติ (เขตรักษาพันธุ์สัตว์ป่าทุ่งใหญ่–ห้วยขาแข้ง, กลุ่มป่าดงพญาเย็น–เขาใหญ่, กลุ่มป่าแก่งกระจาน)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- เครื่องมือโต้ตอบที่ 3: สำรวจภูมิศาสตร์ประเทศไทย 6 ภาค -->
        <div class="sim-panel" id="thaiRegionPanel" style="margin-top:14px;">
          <div class="tool-title">🇹🇭 สำรวจความเชื่อมโยงภูมิศาสตร์ประเทศไทย 6 ภาค (Thailand 6 Regions Explorer)</div>
          <p style="font-size:0.88rem; color:#475569; margin-bottom:10px;">คลิกเลือกภูมิภาคเพื่อดูความสัมพันธ์ระหว่างภูมิประเทศ–ภูมิอากาศ อาชีพเศรษฐกิจหลัก แหล่งท่องเที่ยว และภัยพิบัติประจำภาค</p>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px;">
            <button type="button" class="btn-sm outline" id="regBtn-north" onclick="setThaiRegion('north')">⛰️ ภาคเหนือ</button>
            <button type="button" class="btn-sm outline" id="regBtn-ne" onclick="setThaiRegion('ne')">🌾 ภาคอีสาน</button>
            <button type="button" class="btn-sm outline" id="regBtn-central" onclick="setThaiRegion('central')">🏙️ ภาคกลาง</button>
            <button type="button" class="btn-sm outline" id="regBtn-east" onclick="setThaiRegion('east')">🏭 ภาคตะวันออก</button>
            <button type="button" class="btn-sm outline" id="regBtn-west" onclick="setThaiRegion('west')">🏞️ ภาคตะวันตก</button>
            <button type="button" class="btn-sm outline" id="regBtn-south" onclick="setThaiRegion('south')">🏝️ ภาคใต้</button>
          </div>
          <div class="reading-box" id="thaiRegionBox"></div>
        </div>
      </div>
    </details>
  </section>

  <!-- ==================== 5.5 ภัยพิบัติทางธรรมชาติและการรับมือ ==================== -->
  <section class="card" id="sec-ch5-5">
    <div class="section-title">
      <div class="section-num">5.5</div>
      <h3>ภัยพิบัติทางธรรมชาติ: สาเหตุ พื้นที่เสี่ยง การป้องกัน และวิธีปฏิบัติตนให้ปลอดภัย</h3>
    </div>
    <p><strong>ภัยพิบัติทางธรรมชาติ (Natural Disasters)</strong> เกิดจากปรากฏการณ์ทางธรรมชาติที่มีความรุนแรงและส่งผลกระทบต่อชีวิต ทรัพย์สิน และสิ่งแวดล้อมของมนุษย์ แบ่งตามแหล่งกำเนิดออกเป็น <strong>ภัยทางธรณีภาค</strong> และ <strong>ภัยทางบรรยากาศ–อุทกภาค</strong></p>

    <!-- กรอบใส่รูปภาพ: ภัยพิบัติทางธรรมชาติ -->
    <figure class="ch5-img-slot">
      <img src="images/ch5/natural-disasters.jpg" alt="ภัยพิบัติทางธรรมชาติ แผ่นดินไหว สึนามิ พายุหมุนเขตร้อน"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="ch5-img-placeholder" style="display:none;">
        <span class="ch5-img-icon">🌋</span>
        <strong>พื้นที่ใส่รูปภาพประกอบ: กลไกแผ่นดินไหว–สึนามิ พายุหมุนเขตร้อน และพื้นที่เสี่ยงภัยในประเทศไทย</strong>
        <span>วิธีใส่รูป: นำไฟล์ภาพชื่อ <code>images/ch5/natural-disasters.jpg</code> มาวาง หรือแก้แท็ก <code>&lt;img src="..."&gt;</code> ในโค้ด</span>
      </div>
      <figcaption>กลไกการเกิดภัยพิบัติทางธรรมชาติและการเฝ้าระวังพื้นที่เสี่ยงภัย</figcaption>
    </figure>

        <!-- แผนภาพ SVG ประกอบ 5.5: กลไกสึนามิ & วงจรการจัดการภัยพิบัติ 4 ระยะ -->
        <div class="ch5-svg-grid">
          <figure class="ch5-svg-card">
            <svg viewBox="0 0 420 225" width="100%" role="img" aria-label="กลไกการเกิดสึนามิ" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="420" height="225" rx="10" fill="#ffffff"/>
              <text x="210" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">กลไกการเกิดสึนามิ (Tsunami Shoaling)</text>
              <rect x="12" y="32" width="396" height="148" rx="8" fill="#f0f9ff"/>
              <path d="M 12 96 Q 60 88 108 96 T 204 96 Q 248 94 276 70 Q 294 52 314 78 L 328 110 L 408 110 L 408 180 L 12 180 Z" fill="#38bdf8" fill-opacity="0.72"/>
              <path d="M 12 158 L 190 158 Q 260 154 328 110 L 408 96 L 408 180 L 12 180 Z" fill="#b45309"/>
              <path d="M 328 110 L 408 96 L 408 106 L 328 118 Z" fill="#4ade80"/>
              <circle cx="72" cy="158" r="14" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="3,2"/>
              <circle cx="72" cy="158" r="24" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/>
              <path d="M 72 154 L 72 114" stroke="#dc2626" stroke-width="2.5"/>
              <text x="76" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">ทะเลลึก: เร็ว 700–800 กม./ชม.</text>
              <text x="76" y="88" text-anchor="middle" font-size="8.8" fill="#475569">คลื่นเตี้ย (~0.5–1 ม.) แต่ยาวมาก</text>
              <text x="278" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">ชายฝั่งน้ำตื้น: ช้าลงแต่ยกตัวสูง!</text>
              <text x="372" y="88" text-anchor="middle" font-size="14">🏠🏃</text>
              <text x="210" y="200" text-anchor="middle" font-size="9.8" font-weight="700" fill="#dc2626">แผ่นดินไหวแนวดิ่งใต้ทะเล &rarr; ยกมวลน้ำทั้งชั้น &rarr; กำแพงน้ำซัดฝั่ง</text>
              <text x="210" y="216" text-anchor="middle" font-size="9" fill="#475569">สัญญาณเตือน: น้ำทะเลลดระดับอย่างรวดเร็วผิดปกติ ให้รีบหนีขึ้นที่สูงทันที</text>
            </svg>
            <figcaption>แผนภาพ SVG: กลไกการเกิดและการยกตัวของคลื่นสึนามิเมื่อเข้าใกล้ชายฝั่ง</figcaption>
          </figure>

          <figure class="ch5-svg-card">
            <svg viewBox="0 0 420 225" width="100%" role="img" aria-label="วงจรการจัดการภัยพิบัติ 4 ระยะ" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="420" height="225" rx="10" fill="#ffffff"/>
              <text x="210" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">วงจรการจัดการภัยพิบัติ 4 ระยะ (Disaster Cycle)</text>

              <circle cx="210" cy="124" r="34" fill="#0f172a"/>
              <text x="210" y="121" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">จัดการ</text>
              <text x="210" y="135" text-anchor="middle" font-size="10" font-weight="700" fill="#fdba74">ภัยพิบัติ</text>

              <rect x="20" y="40" width="166" height="66" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>
              <text x="103" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">1. ป้องกัน/ลดผลกระทบ</text>
              <text x="103" y="75" text-anchor="middle" font-size="9.5" font-weight="600" fill="#047857">(Mitigation)</text>
              <text x="103" y="92" text-anchor="middle" font-size="9" fill="#475569">ผังเมือง เขื่อน กฎหมายอาคาร</text>

              <rect x="234" y="40" width="166" height="66" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>
              <text x="317" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">2. เตรียมพร้อมรับมือ</text>
              <text x="317" y="75" text-anchor="middle" font-size="9.5" font-weight="600" fill="#2563eb">(Preparedness)</text>
              <text x="317" y="92" text-anchor="middle" font-size="9" fill="#475569">ระบบเตือนภัย ซ้อมอพยพ</text>

              <rect x="234" y="142" width="166" height="66" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>
              <text x="317" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">3. ตอบโต้ภาวะฉุกเฉิน</text>
              <text x="317" y="177" text-anchor="middle" font-size="9.5" font-weight="600" fill="#dc2626">(Response)</text>
              <text x="317" y="194" text-anchor="middle" font-size="9" fill="#475569">กู้ภัย อพยพ ศูนย์พักพิง</text>

              <rect x="20" y="142" width="166" height="66" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6"/>
              <text x="103" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">4. ฟื้นฟูบูรณะ</text>
              <text x="103" y="177" text-anchor="middle" font-size="9.5" font-weight="600" fill="#d97706">(Recovery)</text>
              <text x="103" y="194" text-anchor="middle" font-size="9" fill="#475569">เยียวยา Build Back Better</text>

              <text x="210" y="78" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">&rarr;</text>
              <text x="317" y="130" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">&darr;</text>
              <text x="210" y="180" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">&larr;</text>
              <text x="103" y="130" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">&uarr;</text>
            </svg>
            <figcaption>แผนภาพ SVG: วงจรการจัดการภัยพิบัติ 4 ระยะ (ก่อนเกิด–ขณะเกิด–หลังเกิดภัย)</figcaption>
          </figure>
        </div>


    <details class="fold-box">
      <summary>5.5.1 ภัยพิบัติทางธรณีภาค (แผ่นดินไหว • ภูเขาไฟปะทุ • สึนามิ • แผ่นดินถล่มและหลุมยุบ)</summary>
      <div class="fold-body">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th style="width:18%;">ประเภทภัย</th>
                <th style="width:30%;">สาเหตุและพื้นที่เสี่ยงภัย</th>
                <th style="width:24%;">การวัดและระบบป้องกัน</th>
                <th style="width:28%;">วิธีปฏิบัติตนให้ปลอดภัย</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. แผ่นดินไหว</strong><br>(Earthquake)</td>
                <td>การปลดปล่อยพลังงานจากการเคลื่อนที่ของแผ่นธรณีภาคและ <strong>รอยเลื่อนมีพลัง</strong> • <strong>โลก:</strong> แนววงแหวนแห่งไฟรอบแปซิฟิก • <strong>ไทย (16 กลุ่มรอยเลื่อนมีพลัง):</strong> ภาคเหนือและภาคตะวันตก (เช่น รอยเลื่อนแม่จัน แม่ทา พะเยา ศรีสวัสดิ์ เจดีย์สามองค์)</td>
                <td>วัดขนาดพลังงานด้วย <strong>มาตราริกเตอร์ / โมเมนต์แมกนิจูด (Mw)</strong> และวัดความรุนแรงผลกระทบด้วย <strong>มาตราเมอร์คัลลี</strong> • ออกแบบอาคารต้านแผ่นดินไหวตามกฎกระทรวง</td>
                <td><strong>ขณะเกิด:</strong> ยึดหลัก <strong>“หมอบ–ป้อง–เกาะ (Drop, Cover, Hold on)”</strong> หลบใต้โต๊ะแข็งแรง ห่างกระจก/เสาไฟฟ้า ห้ามใช้ลิฟต์; หากอยู่กลางแจ้งให้อยู่ในที่โล่ง</td>
              </tr>
              <tr>
                <td><strong>2. ภูเขาไฟปะทุ</strong><br>(Volcanic Eruption)</td>
                <td>แมกมา แก๊สร้อน และเถ้าถ่านถูกดันขึ้นตามแนวแผ่นเปลือกโลกแยกตัว/มุดตัว และจุดร้อน (Hotspot) • พบบ่อยในญี่ปุ่น อินโดนีเซีย ฟิลิปปินส์ ไอซ์แลนด์ อิตาลี (ไทยมีซากภูเขาไฟดับสนิท เช่น พนมรุ้ง กระโดง จ.บุรีรัมย์)</td>
                <td>ตรวจวัดการสั่นสะเทือน การพองตัวของเปลือกภูเขาไฟ และปริมาณแก๊สซัลเฟอร์ไดออกไซด์ ประกาศเขตอพยพ</td>
                <td>สวมหน้ากากป้องกันฝุ่นเถ้าภูเขาไฟ (N95) และแว่นตา หลบในอาคารปิดประตูหน้าต่าง ป้องกันหลังคาถล่มจากเถ้าทับถม และอพยพตามเส้นทางปลอดภัย</td>
              </tr>
              <tr>
                <td><strong>3. สึนามิ</strong><br>(Tsunami)</td>
                <td>แผ่นดินไหวรุนแรงใต้ทะเลในแนวดิ่ง (มุดตัว), ภูเขาไฟใต้ทะเลระเบิด หรือดินถล่มใต้น้ำ • ในทะเลลึกคลื่นมีความยาวคลื่นมากและเร็ว (~700–800 กม./ชม.) แต่ความสูงต่ำ พอเข้าชายฝั่งน้ำตื้นจะชะลอตัวและยกสูงขึ้นเป็นกำแพงน้ำยักษ์ (ไทยเคยเกิดใหญ่ <strong>26 ธ.ค. 2547</strong> ฝั่งอันดามัน)</td>
                <td>ติดตั้ง <strong>ทุ่นตรวจวัดสึนามิ (DART)</strong> ในมหาสมุทร เชื่อมต่อหอเตือนภัยชายฝั่ง จัดทำป้ายและเส้นทางอพยพขึ้นที่สูง</td>
                <td><strong>สัญญาณเตือน:</strong> รู้สึกแผ่นดินไหวรุนแรงชายฝั่ง หรือ <strong>น้ำทะเลลดระดับลงอย่างรวดเร็วผิดปกติ</strong> ให้รีบวิ่งหนีขึ้นที่สูง/อาคารสูงแข็งแรงทันที ห้ามลงไปดูชายหาด และรอประกาศยกเลิกเตือนภัยเพราะคลื่นมีหลายระลอก</td>
              </tr>
              <tr>
                <td><strong>4. แผ่นดินถล่ม &amp; หลุมยุบ</strong><br>(Landslide &amp; Sinkhole)</td>
                <td>• <strong>ดินถล่ม:</strong> ฝนตกหนักต่อเนื่องบนพื้นที่ลาดชันที่มีการตัดไม้ทำลายป่าหรือหินผุพัง (ภาคเหนือ ภาคใต้ ภาคตะวันออกของไทย)<br>• <strong>หลุมยุบ:</strong> น้ำใต้ดินละลายชั้นหินปูนใต้ดินจนเกิดโพรงแล้วเพดานถล่มยุบตัว</td>
                <td>ติดตั้งเครื่องวัดปริมาณน้ำฝน (Rain Gauge) เครือข่ายเตือนภัยหมู่บ้าน ปลูกหญ้าแฝกยึดหน้าดิน รักษาป่าต้นน้ำ</td>
                <td>สังเกตสัญญาณเตือน: <strong>น้ำในลำห้วยเปลี่ยนเป็นสีขุ่นข้น/สีแดง</strong> มีเสียงดังครืนจากภูเขา ให้รีบอพยพออกจากแนวร่องน้ำและเชิงเขาขึ้นที่สูงทันที</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </details>

    <details class="fold-box">
      <summary>5.5.2 ภัยพิบัติทางบรรยากาศ–อุทกภาค และวงจรการจัดการภัยพิบัติ 4 ระยะ</summary>
      <div class="fold-body">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th style="width:18%;">ประเภทภัย</th>
                <th style="width:34%;">สาเหตุและชื่อเรียกตามแหล่งกำเนิด</th>
                <th style="width:22%;">การป้องกันและจัดการ</th>
                <th style="width:26%;">วิธีปฏิบัติตนให้ปลอดภัย</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. พายุหมุนเขตร้อน</strong><br>(Tropical Cyclone)</td>
                <td>ก่อตัวเหนือทะเลเขตร้อนอุณหภูมิ &gt;26–27&deg;C (ละติจูด 5&deg;–20&deg; N/S ไม่เกิดตรงเส้นศูนย์สูตร 0&deg; เพราะไม่มีแรงคอริออลิส) แบ่งตามความเร็วลม: <em>ดีเปรสชัน (&le;62 กม./ชม.) &rarr; พายุโซนร้อน (63–117 กม./ชม.) &rarr; พายุไต้ฝุ่น/เฮอร์ริเคน/ไซโคลน (&ge;118 กม./ชม.)</em><br>• <strong>ชื่อเรียก:</strong> แปซิฟิกตะวันตก/ทะเลจีนใต้ = <strong>ไต้ฝุ่น</strong>; แอตแลนติก/แปซิฟิกตะวันออก = <strong>เฮอร์ริเคน</strong>; มหาสมุทรอินเดีย/อ่าวเบงกอล = <strong>ไซโคลน</strong>; ออสเตรเลีย = <strong>วิลลี-วิลลี</strong></td>
                <td>ติดตามพยากรณ์อากาศจากดาวเทียมและเรดาร์ตรวจอากาศ เสริมความแข็งแรงบ้านเรือน ตัดแต่งกิ่งไม้ ระบายน้ำเตรียมพร้อม</td>
                <td>ติดตามประกาศกรมอุตุนิยมวิทยา สำรองน้ำ–อาหาร–ไฟฉาย อยู่ภายในอาคารแข็งแรงห่างหน้าต่าง <strong>ระวังช่วง "ตาพายุ" สงบชั่วคราว</strong> (ห้ามออกนอกบ้านเพราะลมจะพัดกลับทิศรุนแรงอีกครั้ง) งดเดินเรือ</td>
              </tr>
              <tr>
                <td><strong>2. อุทกภัยและน้ำป่าไหลหลาก</strong><br>(Floods)</td>
                <td>ฝนตกหนักต่อเนื่อง พายุเข้า พื้นที่รับน้ำถูกบุกรุก สิ่งก่อสร้างขวางทางน้ำไหล และน้ำทะเลหนุนสูง (ภาคกลาง ภาคเหนือ ภาคอีสาน ภาคใต้ของไทย)</td>
                <td>จัดทำผังเมืองและพื้นที่แก้มลิง ขุดลอกคูคลอง สร้างเขื่อน/ประตูระบายน้ำ อนุรักษ์ป่าต้นน้ำ</td>
                <td><strong>ตัดสะพานไฟ/สับคัตเอาต์ทันที</strong> เมื่อน้ำเริ่มท่วมถึงพื้นบ้าน ยกของขึ้นที่สูง ไม่เดินลุยน้ำเชี่ยวหรือเข้าใกล้เสาไฟฟ้า ระวังสัตว์มีพิษและโรคมากับน้ำ (ฉี่หนู น้ำกัดเท้า)</td>
              </tr>
              <tr>
                <td><strong>3. ภัยแล้ง</strong><br>(Drought)</td>
                <td>ฝนทิ้งช่วงยาวนาน ปริมาณฝนต่ำกว่าเกณฑ์ ปรากฏการณ์เอลนีโญ และการตัดไม้ทำลายป่า (พบบ่อยในภาคอีสานและภาคเหนือของไทย)</td>
                <td>สร้างแหล่งกักเก็บน้ำ/ฝายชะลอน้ำ ขุดสระน้ำในไร่นา ปฏิบัติการฝนหลวง ปลูกพืชใช้น้ำน้อย</td>
                <td>ใช้น้ำอย่างประหยัด วางแผนสำรองน้ำอุปโภคบริโภค และปรับเปลี่ยนปฏิทินการเพาะปลูกตามประกาศกรมชลประทาน</td>
              </tr>
              <tr>
                <td><strong>4. ไฟป่าและหมอกควัน (PM 2.5)</strong></td>
                <td>อากาศแห้งแล้ง สภาพความกดอากาศสูงกดทับเกิดสภาวะอากาศปิด (Temperature Inversion) ร่วมกับการเผาป่า หาของป่า และเผาวัสดุทางการเกษตร</td>
                <td>ทำแนวกันไฟ ใช้ดาวเทียมตรวจจับจุดความร้อน (Hotspot) บังคับใช้กฎหมายห้ามเผาในที่โล่ง</td>
                <td>ติดตามค่าดัชนีคุณภาพอากาศ (AQI) สวมหน้ากากป้องกันฝุ่น PM 2.5 (เช่น N95) งดกิจกรรมกลางแจ้ง และปิดประตูหน้าต่างใช้เครื่องฟอกอากาศ</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="callout info" style="margin-top:12px;">
          <strong>วงจรการจัดการภัยพิบัติ 4 ระยะ (Disaster Management Cycle):</strong>
          <strong>1) การป้องกันและลดผลกระทบ (Mitigation)</strong> เช่น สร้างเขื่อน ออกกฎหมายผังเมือง &rarr;
          <strong>2) การเตรียมพร้อมรับมือ (Preparedness)</strong> เช่น ซ้อมอพยพ จัดทำระบบเตือนภัย &rarr;
          <strong>3) การตอบโต้ภาวะฉุกเฉิน (Response)</strong> เช่น กู้ภัย อพยพผู้ประสบภัย &rarr;
          <strong>4) การฟื้นฟูบูรณะ (Recovery)</strong> เช่น ซ่อมแซมโครงสร้างพื้นฐานและเยียวยาให้ดีกว่าเดิม (Build Back Better)
        </div>
      </div>
    </details>
  </section>

  <!-- ==================== 5.6 ทรัพยากรธรรมชาติและสิ่งแวดล้อม และการจัดการอย่างยั่งยืน ==================== -->
  <section class="card" id="sec-ch5-6">
    <div class="section-title">
      <div class="section-num">5.6</div>
      <h3>ทรัพยากรธรรมชาติและสิ่งแวดล้อม: วิกฤตและการจัดการอย่างยั่งยืนของไทยและโลก</h3>
    </div>
    <p>การเพิ่มขึ้นของประชากรและการขยายตัวทางเศรษฐกิจทำให้เกิดการใช้ทรัพยากรเกินขีดจำกัด การจัดการสิ่งแวดล้อมยุคใหม่จึงมุ่งสู่ <strong>การพัฒนาที่ยั่งยืน (Sustainable Development)</strong> ที่สร้างสมดุลทั้ง 3 มิติ คือ <em>เศรษฐกิจ สังคม และสิ่งแวดล้อม</em></p>

    <!-- กรอบใส่รูปภาพ: ทรัพยากรธรรมชาติและสิ่งแวดล้อม -->
    <figure class="ch5-img-slot">
      <img src="images/ch5/environment-sdgs.jpg" alt="การจัดการทรัพยากรธรรมชาติและเป้าหมายการพัฒนาที่ยั่งยืน SDGs"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="ch5-img-placeholder" style="display:none;">
        <span class="ch5-img-icon">🌱</span>
        <strong>พื้นที่ใส่รูปภาพประกอบ: ปัญหาสิ่งแวดล้อมโลก (ภาวะโลกร้อน โอโซน ขยะทะเล) และเป้าหมาย SDGs / โครงการพระราชดำริ</strong>
        <span>วิธีใส่รูป: นำไฟล์ภาพชื่อ <code>images/ch5/environment-sdgs.jpg</code> มาวาง หรือแก้แท็ก <code>&lt;img src="..."&gt;</code> ในโค้ด</span>
      </div>
      <figcaption>การอนุรักษ์ทรัพยากรธรรมชาติและแนวทางการพัฒนาสิ่งแวดล้อมอย่างยั่งยืนของไทยและโลก</figcaption>
    </figure>

        <!-- แผนภาพ SVG ประกอบ 5.6: กลไกเรือนกระจก & 3 เสาหลักการพัฒนาที่ยั่งยืน -->
        <div class="ch5-svg-grid">
          <figure class="ch5-svg-card">
            <svg viewBox="0 0 420 225" width="100%" role="img" aria-label="กลไกปรากฏการณ์เรือนกระจก" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="ch5-ghg-sun" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0,1 L10,5 L0,9 Z" fill="#f59e0b"/>
                </marker>
                <marker id="ch5-ghg-ir" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0,1 L10,5 L0,9 Z" fill="#dc2626"/>
                </marker>
              </defs>
              <rect x="0" y="0" width="420" height="225" rx="10" fill="#ffffff"/>
              <text x="210" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">กลไกปรากฏการณ์เรือนกระจก (Greenhouse Effect)</text>
              <rect x="12" y="32" width="396" height="156" rx="8" fill="#e0f2fe"/>
              <path d="M 12 96 Q 210 66 408 96 L 408 118 Q 210 88 12 118 Z" fill="#94a3b8" fill-opacity="0.45"/>
              <text x="210" y="99" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">ชั้นแก๊สเรือนกระจก (CO₂ • CH₄ • N₂O • CFCs)</text>
              <path d="M 12 166 Q 210 144 408 166 L 408 188 L 12 188 Z" fill="#22c55e"/>
              <circle cx="52" cy="58" r="18" fill="#facc15" stroke="#f59e0b" stroke-width="2"/>
              <path d="M 70 68 L 154 152" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#ch5-ghg-sun)"/>
              <text x="90" y="130" font-size="9" font-weight="700" fill="#b45309">1. แสงอาทิตย์ส่องลงมา</text>
              <path d="M 210 154 L 246 46" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#ch5-ghg-ir)"/>
              <text x="278" y="54" font-size="8.8" fill="#991b1b">บางส่วนระบายออกอวกาศ</text>
              <path d="M 244 156 L 288 102 L 336 154" fill="none" stroke="#dc2626" stroke-width="2.8" marker-end="url(#ch5-ghg-ir)"/>
              <text x="348" y="136" text-anchor="middle" font-size="9" font-weight="700" fill="#b91c1c">2. ถูกกักเก็บสะท้อนกลับ</text>
              <text x="210" y="208" text-anchor="middle" font-size="9.8" font-weight="700" fill="#dc2626">แก๊สเรือนกระจกสะสมมากเกินไป &rarr; โลกร้อนขึ้น (Global Warming)</text>
            </svg>
            <figcaption>แผนภาพ SVG: กลไกการกักเก็บความร้อนของแก๊สเรือนกระจกในชั้นบรรยากาศ</figcaption>
          </figure>

          <figure class="ch5-svg-card">
            <svg viewBox="0 0 420 225" width="100%" role="img" aria-label="3 เสาหลักการพัฒนาที่ยั่งยืน" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="420" height="225" rx="10" fill="#ffffff"/>
              <text x="210" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">3 เสาหลักการพัฒนาที่ยั่งยืน (Sustainable Development)</text>
              <circle cx="210" cy="86" r="54" fill="#22c55e" fill-opacity="0.34" stroke="#15803d" stroke-width="2"/>
              <circle cx="164" cy="148" r="54" fill="#3b82f6" fill-opacity="0.32" stroke="#1d4ed8" stroke-width="2"/>
              <circle cx="256" cy="148" r="54" fill="#f59e0b" fill-opacity="0.34" stroke="#b45309" stroke-width="2"/>
              <text x="210" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">🌿 สิ่งแวดล้อม</text>
              <text x="210" y="76" text-anchor="middle" font-size="9" fill="#166534">(Environment)</text>

              <text x="144" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">👥 สังคม</text>
              <text x="144" y="170" text-anchor="middle" font-size="9" fill="#1d4ed8">(Social)</text>

              <text x="276" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">💼 เศรษฐกิจ</text>
              <text x="276" y="170" text-anchor="middle" font-size="9" fill="#b45309">(Economy)</text>

              <circle cx="210" cy="126" r="24" fill="#ffffff" fill-opacity="0.92" stroke="#0f766e" stroke-width="1.8"/>
              <text x="210" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">ความ</text>
              <text x="210" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">ยั่งยืน</text>

              <text x="210" y="216" text-anchor="middle" font-size="9.5" fill="#475569">สมดุลทั้ง 3 มิติ (เชื่อมโยง SDGs 17 ข้อ และโมเดลเศรษฐกิจ BCG ของไทย)</text>
            </svg>
            <figcaption>แผนภาพ SVG: สมดุล 3 เสาหลักของการพัฒนาที่ยั่งยืน (สิ่งแวดล้อม • สังคม • เศรษฐกิจ)</figcaption>
          </figure>
        </div>


    <details class="fold-box">
      <summary>5.6.1 ประเภททรัพยากรธรรมชาติ วิกฤตสิ่งแวดล้อมโลก–ไทย และแนวทางการจัดการ</summary>
      <div class="fold-body">
        <ul>
          <li><strong>ประเภทของทรัพยากรธรรมชาติ (3 ประเภท):</strong>
            <br>1) <strong>ใช้ไม่หมดสิ้น (Inexhaustible):</strong> แสงอาทิตย์ ลม คลื่น น้ำในวัฏจักร
            <br>2) <strong>ทดแทนได้ / รักษาไว้ได้ (Renewable):</strong> ดิน น้ำ ป่าไม้ สัตว์ป่า (หากใช้เกินอัตราฟื้นตัวก็เสื่อมโทรมหรือสูญพันธุ์ได้)
            <br>3) <strong>ใช้แล้วหมดไป (Non-renewable):</strong> แร่ธาตุ เชื้อเพลิงฟอสซิล (ถ่านหิน น้ำมันดิบ ก๊าซธรรมชาติ)
          </li>
        </ul>

        <div class="grid-2" style="margin-top:10px;">
          <div class="mini-card">
            <span class="pill red">วิกฤตสิ่งแวดล้อมสำคัญของโลกและไทย</span>
            <ul style="margin-top:6px;">
              <li><strong>ภาวะโลกร้อน (Global Warming):</strong> เกิดจากแก๊สเรือนกระจก (CO<sub>2</sub>, CH<sub>4</sub>, N<sub>2</sub>O, CFCs/HFCs) สะสมในชั้นบรรยากาศมากเกินไป กักเก็บความร้อนทำให้อุณหภูมิเฉลี่ยโลกสูงขึ้น น้ำแข็งขั้วโลกละลาย ระดับน้ำทะเลสูงขึ้น ปะการังฟอกขาว</li>
              <li><strong>การสูญเสียชั้นโอโซน (Ozone Depletion):</strong> สารกลุ่ม <strong>CFCs (คลอโรฟลูออโรคาร์บอน)</strong> จากเครื่องทำความเย็นและสเปรย์ทำลายชั้นโอโซนในชั้นสตราโตสเฟียร์ ทำให้รังสี UV ส่องถึงผิวโลกมากขึ้น</li>
              <li><strong>ฝนกรด (Acid Rain):</strong> แก๊สซัลเฟอร์ไดออกไซด์ (SO<sub>2</sub>) และไนโตรเจนออกไซด์ (NO<sub>x</sub>) จากโรงงานและรถยนต์ทำปฏิกิริยากับไอน้ำในอากาศ กัดกร่อนสิ่งก่อสร้างและทำลายระบบนิเวศ</li>
              <li><strong>การแปรสภาพเป็นทะเลทราย (Desertification) &amp; ดินเสื่อมโทรม:</strong> การตัดไม้ทำลายป่า การทำเกษตรเชิงเดี่ยวและการใช้สารเคมีเกินขนาด ทำให้หน้าดินพังทลายและขาดความอุดมสมบูรณ์</li>
              <li><strong>วิกฤตขยะพลาสติกและไมโครพลาสติก:</strong> ปนเปื้อนในห่วงโซ่อาหารทางทะเลและแหล่งน้ำ</li>
            </ul>
          </div>

          <div class="mini-card">
            <span class="pill green">แนวทางการจัดการทรัพยากรและสิ่งแวดล้อมของไทย</span>
            <ul style="margin-top:6px;">
              <li><strong>แนวพระราชดำริในหลวง รัชกาลที่ 9:</strong>
                <br>• <em>ป่า 3 อย่าง ประโยชน์ 4 อย่าง</em> (ไม้ใช้สอย ไม้กินได้ ไม้เศรษฐกิจ &rarr; ประโยชน์ที่ 4 คืออนุรักษ์ดินและน้ำ)
                <br>• <em>ฝายชะลอน้ำ (Check Dam)</em> สร้างความชุ่มชื้นให้ป่าต้นน้ำ
                <br>• <em>การปลูกหญ้าแฝก</em> รากหยั่งลึกยึดหน้าดินป้องกันการชะล้างพังทลาย
                <br>• <em>โครงการแกล้งดิน</em> แก้ปัญหาดินเปรี้ยวจัดในภาคใต้
                <br>• <em>กังหันน้ำชัยพัฒนา</em> บำบัดน้ำเสียด้วยวิธีเติมอากาศ
                <br>• <em>โครงการแก้มลิง</em> กักเก็บน้ำหลากช่วงฤดูฝนและระบายเมื่อน้ำทะเลลด
              </li>
              <li><strong>มาตรการเชิงนโยบายและกฎหมายไทย:</strong> การประเมินผลกระทบสิ่งแวดล้อม <strong>(EIA / EHIA)</strong> ก่อนดำเนินโครงการขนาดใหญ่, โมเดลเศรษฐกิจ <strong>BCG (Bio-Circular-Green Economy)</strong>, เป้าหมาย <strong>ความเป็นกลางทางคาร์บอน (Carbon Neutrality) &amp; Net Zero</strong>, และการจัดการขยะตามหลัก <strong>3R (Reduce, Reuse, Recycle)</strong></li>
            </ul>
          </div>
        </div>
      </div>
    </details>

    <details class="fold-box">
      <summary>5.6.2 ข้อตกลงและอนุสัญญาด้านสิ่งแวดล้อมระหว่างประเทศที่ออกสอบ A-Level บ่อย</summary>
      <div class="fold-body">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th style="width:28%;">ชื่อข้อตกลง / อนุสัญญา</th>
                <th style="width:14%;">ปี ค.ศ.</th>
                <th style="width:58%;">เป้าหมายและสาระสำคัญที่ออกสอบบ่อย</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>อนุสัญญาแรมซาร์</strong><br>(Ramsar Convention)</td>
                <td>1971</td>
                <td>อนุรักษ์และใช้ประโยชน์ <strong>พื้นที่ชุ่มน้ำ (Wetlands)</strong> ที่มีความสำคัญระหว่างประเทศอย่างยั่งยืน (เช่น ป่าพรุโต๊ะแดง บึงบอระเพ็ด อ่าวพังงา ของไทย)</td>
              </tr>
              <tr>
                <td><strong>อนุสัญญาไซเตส</strong><br>(CITES)</td>
                <td>1973</td>
                <td>ควบคุมการค้าระหว่างประเทศซึ่ง <strong>ชนิดพันธุ์สัตว์ป่าและพืชป่าที่ใกล้สูญพันธุ์</strong> (ห้ามค้าสัตว์ป่าหายากข้ามชาติ)</td>
              </tr>
              <tr>
                <td><strong>พิธีสารมอนทรีออล</strong><br>(Montreal Protocol)</td>
                <td>1987</td>
                <td>ลดและเลิกใช้สารทำลาย <strong>ชั้นโอโซนในบรรยากาศ</strong> (เช่น สาร CFCs) — ถือเป็นข้อตกลงสิ่งแวดล้อมที่ประสบความสำเร็จมากที่สุดฉบับหนึ่งของโลก</td>
              </tr>
              <tr>
                <td><strong>อนุสัญญาบาเซิล</strong><br>(Basel Convention)</td>
                <td>1989</td>
                <td>ควบคุมการเคลื่อนย้ายข้ามแดนและการกำจัด <strong>ของเสียอันตรายและขยะพิษ</strong> (ป้องกันประเทศร่ำรวยนำขยะพิษมาทิ้งในประเทศกำลังพัฒนา)</td>
              </tr>
              <tr>
                <td><strong>ปฏิญญาริโอ &amp; กรอบอนุสัญญา UNFCCC</strong></td>
                <td>1992</td>
                <td>การประชุมสุดยอดด้านสิ่งแวดล้อมโลก (Earth Summit) ณ กรุงริโอเดจาเนโร วางรากฐาน <strong>การพัฒนาที่ยั่งยืน</strong> อนุสัญญาว่าด้วยความหลากหลายทางชีวภาพ (CBD) และการเปลี่ยนแปลงสภาพภูมิอากาศ</td>
              </tr>
              <tr>
                <td><strong>พิธีสารเกียวโต</strong><br>(Kyoto Protocol)</td>
                <td>1997</td>
                <td>กำหนดพันธกรณีทางกฎหมายให้ <strong>ประเทศพัฒนาแล้ว</strong> ลดการปล่อยแก๊สเรือนกระจก (เริ่มเกิดกลไกซื้อขายคาร์บอนเครดิต)</td>
              </tr>
              <tr>
                <td><strong>ความตกลงปารีส</strong><br>(Paris Agreement)</td>
                <td>2015</td>
                <td>ให้ <strong>ทุกประเทศทั่วโลก</strong> (ทั้งพัฒนาแล้วและกำลังพัฒนา) ร่วมมือกันจำกัดการเพิ่มขึ้นของอุณหภูมิเฉลี่ยโลก <strong>ไม่ให้เกิน 2&deg;C และพยายามคุมไม่ให้เกิน 1.5&deg;C</strong> เทียบกับยุคก่อนอุตสาหกรรม และมุ่งสู่ <strong>Net Zero</strong></td>
              </tr>
              <tr>
                <td><strong>เป้าหมายการพัฒนาที่ยั่งยืน (SDGs)</strong></td>
                <td>2015–2030</td>
                <td>เป้าหมายระดับโลก <strong>17 ข้อ</strong> ของสหประชาชาติ (UN) เพื่อขจัดความยากจน ลดความเหลื่อมล้ำ รับมือการเปลี่ยนแปลงสภาพภูมิอากาศ และปกป้องระบบนิเวศบนบก–ในทะเลอย่างยั่งยืน</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </details>

    <!-- เครื่องมือโต้ตอบที่ 4: มินิควิซทบทวนภูมิศาสตร์ A-Level -->
    <details class="fold-box">
      <summary>🎯 แบบฝึกหัดทบทวนภูมิศาสตร์ A-Level (8 ข้อ ครบทุกหัวข้อ พร้อมตรวจคำตอบทันที)</summary>
      <div class="fold-body">
        <div id="ch5QuizContainer"></div>
        <div style="margin-top:12px; display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn-sm" onclick="gradeCh5Quiz()">✓ ตรวจคำตอบทั้งหมด</button>
          <button type="button" class="btn-sm secondary" onclick="resetCh5Quiz()">↺ ทำใหม่อีกครั้ง</button>
          <span id="ch5QuizScore" style="font-weight:700; color:#0f766e;"></span>
        </div>
      </div>
    </details>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== INTERACTIVE TOOL 1: MAP SCALE & LONGITUDE TIME ====================
function setMapScalePreset(denom) {
  const inp = document.getElementById('mapScaleDenom');
  if (!inp) return;
  inp.value = denom;
  updateMapScaleCalc();
}

function updateMapScaleCalc() {
  const denomEl = document.getElementById('mapScaleDenom');
  const distEl = document.getElementById('mapDistCm');
  const outEl = document.getElementById('mapScaleResult');
  if (!denomEl || !distEl || !outEl) return;

  const denom = parseFloat(denomEl.value);
  const cm = parseFloat(distEl.value);

  if (!Number.isFinite(denom) || denom <= 0 || !Number.isFinite(cm) || cm < 0) {
    outEl.innerHTML = '<span class="warn-txt">กรุณากรอกค่ามาตราส่วนและระยะทางให้ถูกต้อง</span>';
    return;
  }

  const realCm = cm * denom;
  const realMeters = realCm / 100;
  const realKm = realMeters / 1000;

  outEl.innerHTML = `
    <div><strong>ระยะทางจริงบนภูมิประเทศ:</strong> <span class="highlight">${realKm.toLocaleString('th-TH', { maximumFractionDigits: 3 })} กิโลเมตร</span> (${realMeters.toLocaleString('th-TH', { maximumFractionDigits: 2 })} เมตร)</div>
    <div class="sub">วิธีคิด: ${cm} ซม. &times; ${denom.toLocaleString('th-TH')} = ${realCm.toLocaleString('th-TH')} ซม. &divide; 100,000 = <strong>${realKm.toLocaleString('th-TH', { maximumFractionDigits: 3 })} กม.</strong></div>
  `;
}

function updateLonTimeCalc() {
  const lonAEl = document.getElementById('lonAInput');
  const lonBEl = document.getElementById('lonBInput');
  const timeAEl = document.getElementById('timeAInput');
  const outEl = document.getElementById('lonTimeResult');
  if (!lonAEl || !lonBEl || !timeAEl || !outEl) return;

  const lonA = parseFloat(lonAEl.value);
  const lonB = parseFloat(lonBEl.value);
  const timeStr = timeAEl.value || '12:00';

  if (!Number.isFinite(lonA) || !Number.isFinite(lonB) || lonA < -180 || lonA > 180 || lonB < -180 || lonB > 180) {
    outEl.innerHTML = '<span class="warn-txt">กรุณากรอกลองจิจูดระหว่าง -180&deg; ถึง +180&deg;</span>';
    return;
  }

  const parts = timeStr.split(':');
  const hA = parseInt(parts[0], 10) || 0;
  const mA = parseInt(parts[1], 10) || 0;
  const totalMinA = hA * 60 + mA;

  // ต่างกัน 1 องศา = 4 นาที (ตะวันออกเวลาเร็วกว่าตะวันตก)
  const diffDeg = lonB - lonA;
  const diffMinutes = Math.round(diffDeg * 4);
  const rawMinB = totalMinA + diffMinutes;

  let dayShift = 'วันเดียวกัน';
  let normMinB = rawMinB % 1440;
  if (normMinB < 0) normMinB += 1440;

  if (rawMinB >= 1440) dayShift = 'วันถัดไป (+1 วัน)';
  else if (rawMinB < 0) dayShift = 'วันก่อนหน้า (-1 วัน)';

  const hB = Math.floor(normMinB / 60);
  const mB = normMinB % 60;
  const timeBStr = `${String(hB).padStart(2, '0')}:${String(mB).padStart(2, '0')} น.`;

  const absDeg = Math.abs(diffDeg);
  const absHr = Math.floor(Math.abs(diffMinutes) / 60);
  const absMin = Math.abs(diffMinutes) % 60;
  const dirNote = diffDeg > 0 ? 'B อยู่ทางตะวันออกของ A (เวลาเร็วกว่า)' : diffDeg < 0 ? 'B อยู่ทางตะวันตกของ A (เวลาช้ากว่า)' : 'อยู่ลองจิจูดเดียวกัน';

  outEl.innerHTML = `
    <div><strong>เวลาที่จุด B:</strong> <span class="highlight">${timeBStr}</span> (${dayShift})</div>
    <div class="sub">ต่างกัน ${absDeg}&deg; (${absHr} ชม. ${absMin} นาที) • ${dirNote}</div>
  `;
}

// ==================== INTERACTIVE TOOL 2: ENSO EXPLORER ====================
const CH5_ENSO_DATA = {
  normal: {
    title: '⚖️ สภาวะปกติ (Normal / Neutral Conditions)',
    svg: `
      <svg viewBox="0 0 700 175" width="100%" role="img" aria-label="แผนภาพสภาวะปกติมหาสมุทรแปซิฟิก" xmlns="http://www.w3.org/2000/svg" style="margin:8px 0; border-radius:10px; border:1px solid #cbd5e1; background:#f0f9ff;">
        <rect x="0" y="0" width="700" height="175" fill="#f0f9ff"/>
        <!-- West (SE Asia / Thailand) & East (Peru) land -->
        <polygon points="0,36 92,36 108,145 0,145" fill="#22c55e"/>
        <polygon points="602,36 700,36 700,145 588,145" fill="#d97706"/>
        <text x="48" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">ไทย / เอเชีย</text>
        <text x="48" y="104" text-anchor="middle" font-size="10" fill="#dcfce7">ฝนตามฤดูกาล</text>
        <text x="650" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">เปรู (อเมริกาใต้)</text>
        <text x="650" y="104" text-anchor="middle" font-size="10" fill="#fef3c7">ชายฝั่งแห้งแล้ง</text>
        <!-- Ocean body -->
        <rect x="92" y="76" width="510" height="69" fill="#0284c7"/>
        <!-- Warm pool on West -->
        <path d="M 92 76 L 340 76 Q 270 112 92 114 Z" fill="#f97316" opacity="0.88"/>
        <text x="172" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">กองน้ำอุ่นสะสมตะวันตก</text>
        <!-- Cold upwelling on East (Peru) -->
        <path d="M 555 138 L 584 86" stroke="#bae6fd" stroke-width="3" stroke-dasharray="4,2"/>
        <text x="515" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#bae6fd">น้ำเย็นผุด (Upwelling) 🐟🐟</text>
        <!-- Trade winds blowing East -> West -->
        <line x1="540" y1="52" x2="180" y2="52" stroke="#0369a1" stroke-width="3.5"/>
        <polygon points="180,46 164,52 180,58" fill="#0369a1"/>
        <text x="355" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">ลมค้าตะวันออกเฉียงใต้พัดกำลังปานกลาง (East &rarr; West)</text>
        <!-- Rain cloud over West -->
        <text x="95" y="28" text-anchor="middle" font-size="18">⛅🌧️</text>
        <text x="350" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">มหาสมุทรแปซิฟิกเขตร้อน — สมดุลปกติ</text>
      </svg>
    `,
    windAndSea: 'ลมค้าตะวันออกเฉียงใต้พัดกำลังปานกลางจากชายฝั่งอเมริกาใต้ (เปรู) ไปยังแปซิฟิกตะวันตก (อินโดนีเซีย–ออสเตรเลีย) พัดพาน้ำอุ่นไปสะสมทางตะวันตก ส่วนชายฝั่งเปรูเกิดน้ำเย็นผุด (Upwelling)',
    peruEffect: 'ชายฝั่งเปรูและเอกวาดอร์มีน้ำเย็นอุดมด้วยแพลงก์ตอนและฝูงปลาแอนโชวี ชาวประมงจับปลาได้อุดมสมบูรณ์ อากาศชายฝั่งแห้งแล้ง',
    thaiEffect: 'ประเทศไทยได้รับอิทธิพลจากมรสุมตะวันตกเฉียงใต้และมรสุมตะวันออกเฉียงเหนือตามฤดูกาลปกติ ปริมาณฝนใกล้เคียงค่าเฉลี่ย'
  },
  elnino: {
    title: '🔥 ปรากฏการณ์เอลนีโญ (El Niño — น้ำอุ่นผิดปกติทางแปซิฟิกตะวันออก)',
    svg: `
      <svg viewBox="0 0 700 175" width="100%" role="img" aria-label="แผนภาพปรากฏการณ์เอลนีโญ" xmlns="http://www.w3.org/2000/svg" style="margin:8px 0; border-radius:10px; border:1px solid #fdba74; background:#fff7ed;">
        <rect x="0" y="0" width="700" height="175" fill="#fff7ed"/>
        <polygon points="0,36 92,36 108,145 0,145" fill="#d97706"/>
        <polygon points="602,36 700,36 700,145 588,145" fill="#15803d"/>
        <text x="48" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">ไทย / เอเชีย</text>
        <text x="48" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#fef08a">ร้อน • ภัยแล้ง!</text>
        <text x="650" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">เปรู (อเมริกาใต้)</text>
        <text x="650" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#bae6fd">ฝนหนัก • น้ำท่วม!</text>
        <!-- Ocean body -->
        <rect x="92" y="76" width="510" height="69" fill="#0284c7"/>
        <!-- Warm pool sloshing East to Peru -->
        <path d="M 92 76 L 602 76 L 594 116 Q 360 118 92 96 Z" fill="#ef4444" opacity="0.9"/>
        <text x="380" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">น้ำอุ่นไหลย้อนไปสะสมชายฝั่งเปรู (กดทับน้ำเย็นผุด ปลาลด!)</text>
        <!-- Weak / reversed wind -->
        <line x1="230" y1="52" x2="490" y2="52" stroke="#dc2626" stroke-width="3" stroke-dasharray="6,4"/>
        <polygon points="490,46 506,52 490,58" fill="#dc2626"/>
        <text x="355" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">ลมค้าอ่อนกำลังลงมาก หรือพัดย้อนกลับ (West &rarr; East)</text>
        <!-- Sun over Thailand, Heavy storm over Peru -->
        <text x="48" y="28" text-anchor="middle" font-size="18">☀️🔥</text>
        <text x="615" y="28" text-anchor="middle" font-size="18">⛈️⛈️</text>
        <text x="350" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#9a3412">สภาวะเอลนีโญ (El Niño) — แปซิฟิกตะวันออกอุ่นผิดปกติ</text>
      </svg>
    `,
    windAndSea: 'ลมค้าอ่อนกำลังลง (หรือพัดย้อนกลับ) ทำให้น้ำอุ่นที่เคยสะสมทางแปซิฟิกตะวันตกไหลย้อนกลับมาสะสมบริเวณชายฝั่งอเมริกาใต้ (เปรู–เอกวาดอร์) กดทับไม่ให้เกิดน้ำเย็นผุด',
    peruEffect: 'ชายฝั่งเปรูน้ำทะเลอุ่นขึ้น ปลาแอนโชวีอพยพหนีหรือตายจำนวนมาก ประมงซบเซา และเกิดฝนตกหนัก–น้ำท่วมรุนแรงในเปรูและเอกวาดอร์',
    thaiEffect: 'ประเทศไทยและเอเชียตะวันออกเฉียงใต้มีอากาศร้อนขึ้น ปริมาณฝนลดลง เกิดภาวะ <strong>ฝนทิ้งช่วงและภัยแล้งรุนแรง</strong> เสี่ยงไฟป่ามากขึ้น'
  },
  lanina: {
    title: '🌧️ ปรากฏการณ์ลานีญา (La Niña — น้ำเย็นผิดปกติทางแปซิฟิกตะวันออก)',
    svg: `
      <svg viewBox="0 0 700 175" width="100%" role="img" aria-label="แผนภาพปรากฏการณ์ลานีญา" xmlns="http://www.w3.org/2000/svg" style="margin:8px 0; border-radius:10px; border:1px solid #93c5fd; background:#eff6ff;">
        <rect x="0" y="0" width="700" height="175" fill="#eff6ff"/>
        <polygon points="0,36 92,36 108,145 0,145" fill="#0f766e"/>
        <polygon points="602,36 700,36 700,145 588,145" fill="#b45309"/>
        <text x="48" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">ไทย / เอเชีย</text>
        <text x="48" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#bae6fd">ฝนชุก • น้ำท่วม!</text>
        <text x="650" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">เปรู (อเมริกาใต้)</text>
        <text x="650" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#fef08a">แล้งจัด • ปลาชุก!</text>
        <!-- Ocean body (colder) -->
        <rect x="92" y="76" width="510" height="69" fill="#0369a1"/>
        <!-- Deep warm pool piled up in Far West -->
        <path d="M 92 76 L 265 76 Q 220 128 92 132 Z" fill="#f97316" opacity="0.92"/>
        <text x="165" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">น้ำอุ่นอัดแน่นตะวันตก</text>
        <!-- Strong upwelling in East -->
        <path d="M 520 140 L 552 84 M 552 140 L 584 84" stroke="#e0f2fe" stroke-width="3.2"/>
        <text x="470" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#e0f2fe">น้ำเย็นผุดรุนแรง 🐟🐠🐟</text>
        <!-- Very strong trade winds -->
        <line x1="560" y1="50" x2="155" y2="50" stroke="#1d4ed8" stroke-width="5"/>
        <polygon points="155,42 134,50 155,58" fill="#1d4ed8"/>
        <text x="355" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">ลมค้าพัดแรงกว่าปกติมาก! (Strong East &rarr; West)</text>
        <!-- Heavy rain over Thailand -->
        <text x="88" y="28" text-anchor="middle" font-size="18">⛈️🌊🌧️</text>
        <text x="645" y="28" text-anchor="middle" font-size="18">☀️</text>
        <text x="350" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">สภาวะลานีญา (La Niña) — แปซิฟิกตะวันออกเย็นผิดปกติ</text>
      </svg>
    `,
    windAndSea: 'ลมค้าพัดแรงกว่าปกติมาก พัดพาน้ำอุ่นไปอัดแน่นทางแปซิฟิกตะวันตก (เอเชียตะวันออกเฉียงใต้–ออสเตรเลีย) ส่วนชายฝั่งเปรูน้ำเย็นผุดรุนแรงขึ้น',
    peruEffect: 'ชายฝั่งเปรูน้ำทะเลเย็นจัด แหล่งประมงอุดมสมบูรณ์มาก แต่บนบกแห้งแล้งจัดกว่าปกติ',
    thaiEffect: 'ประเทศไทยและเอเชียตะวันออกเฉียงใต้มีเมฆมาก <strong>ฝนตกชุกกว่าปกติ พายุเข้าบ่อยขึ้น และเสี่ยงเกิดอุทกภัย–น้ำป่าไหลหลาก</strong>'
  }
};

function setEnsoState(key) {
  const box = document.getElementById('ensoReadingBox');
  const data = CH5_ENSO_DATA[key];
  if (!box || !data) return;

  ['normal', 'elnino', 'lanina'].forEach(k => {
    const btn = document.getElementById('ensoBtn-' + k);
    if (btn) {
      btn.style.background = k === key ? 'var(--primary)' : '';
      btn.style.color = k === key ? '#ffffff' : '';
    }
  });

  box.innerHTML = `
    <div style="font-size:1rem; margin-bottom:6px;"><span class="highlight">${data.title}</span></div>
    ${data.svg}
    <div class="sub"><strong>💨 กลไกลมค้าและมหาสมุทร:</strong> ${data.windAndSea}</div>
    <div class="sub"><strong>🐟 ผลกระทบต่ออเมริกาใต้ (เปรู):</strong> ${data.peruEffect}</div>
    <div class="sub" style="margin-top:4px; color:#0f766e;"><strong>🇹🇭 ผลกระทบต่อประเทศไทย:</strong> ${data.thaiEffect}</div>
  `;
}

// ==================== INTERACTIVE TOOL 3: THAILAND 6 REGIONS EXPLORER ====================
const CH5_THAI_REGIONS = {
  north: {
    title: '⛰️ ภาคเหนือ (9 จังหวัด — ทิวเขาสลับหุบเขาและแอ่งที่ราบระหว่างภูเขา)',
    physical: 'ทิวเขาสูงวางตัวแนวเหนือ–ใต้ (ถนนธงชัย ผีปันน้ำ แดนลาว) มียอดเขาสูงสุดคือดอยอินทนนท์ ต้นกำเนิดแม่น้ำปิง–วัง–ยม–น่าน ภูมิอากาศ Aw อากาศหนาวจัดกว่าภาคอื่นในฤดูหนาว',
    economy: 'เกษตรกรรมบนที่สูง/พืชเมืองหนาว (สตรอว์เบอร์รี ชา กาแฟ โครงการหลวง) ไม้ผล (ลำไย ลิ้นจี่) นาข้าวในแอ่งที่ราบ และท่องเที่ยวเชิงธรรมชาติ–วัฒนธรรมล้านนา',
    hazard: 'แผ่นดินไหว (แนวรอยเลื่อนมีพลังแม่จัน–แม่ทา–พะเยา), ดินถล่มและน้ำป่าไหลหลาก, หมอกควันไฟป่าและฝุ่น PM 2.5 ในช่วงฤดูแล้ง'
  },
  ne: {
    title: '🌾 ภาคตะวันออกเฉียงเหนือ / อีสาน (20 จังหวัด — แอ่งโคราชและแอ่งสกลนคร)',
    physical: 'ที่ราบสูงเอียงลาดไปทางตะวันออกเฉียงใต้ ขอบตะวันตกและใต้เป็นทิวเขาเพชรบูรณ์–ดงพญาเย็น–พนมดงรัก ดินส่วนใหญ่เป็นดินร่วนปนทรายไม่อุ้มน้ำและมีปัญหาดินเค็ม ลุ่มน้ำชี–มูลไหลลงแม่น้ำโขง',
    economy: 'ปลูกข้าวหอมมะลิ พืชไร่ทนแล้ง (มันสำปะหลัง อ้อย ข้าวโพด ยางพารา) ปศุสัตว์ (โคเนื้อ–โคนม) แหล่งเกลือสินเธาว์–โพแทช และท่องเที่ยวเชิงธรณีวิทยา–อารยธรรมขอม/บ้านเชียง',
    hazard: 'ภัยแล้งฝนทิ้งช่วงรุนแรง (เงาฝนหลังทิวเขา) และน้ำท่วมฉับพลันเมื่อพายุจากทะเลจีนใต้เคลื่อนเข้าสู่ลุ่มน้ำชี–มูล'
  },
  central: {
    title: '🏙️ ภาคกลาง (22 จังหวัด — ที่ราบลุ่มน้ำท่วมถึงและดินดอนสามเหลี่ยมเจ้าพระยา)',
    physical: 'ที่ราบตะกอนน้ำพาขนาดใหญ่และอุดมสมบูรณ์ที่สุดในไทย เกิดจากแม่น้ำเจ้าพระยา ท่าจีน แม่กลอง บางปะกง และป่าสัก ดินเหนียวอุ้มน้ำดีเยี่ยม ภูมิอากาศ Aw',
    economy: 'อู่ข้าวอู่น้ำสำคัญของประเทศ ไม้ผล–พืชผักสวนครัว ศูนย์กลางอุตสาหกรรม การค้า การเงิน การคมนาคม และเมืองโตเดี่ยว (กรุงเทพฯ และปริมณฑล)',
    hazard: 'อุทกภัยน้ำหลากจากภาคเหนือประกอบกับน้ำทะเลหนุนสูง แผ่นดินทรุด และการรุกล้ำของน้ำเค็มในฤดูแล้ง'
  },
  east: {
    title: '🏭 ภาคตะวันออก (7 จังหวัด — ทิวเขาจันทบุรีและชายฝั่งอ่าวไทยฝั่งตะวันออก)',
    physical: 'ตอนบนเป็นที่ราบลุ่มแม่น้ำบางปะกง ตอนกลางมีทิวเขาจันทบุรี–บรรทัด ชายฝั่งมีเกาะและหาดทรายยาว ฝนตกชุกกว่าภาคกลาง (Am/Aw) เพราะรับลมมรสุมตะวันตกเฉียงใต้โดยตรง',
    economy: 'เขตพัฒนาพิเศษภาคตะวันออก (EEC: ปิโตรเคมี ยานยนต์ อิเล็กทรอนิกส์ ท่าเรือแหลมฉบัง), สวนผลไม้เศรษฐกิจ (ทุเรียน มังคุด เงาะ), ประมง และการท่องเที่ยวชายทะเล (พัทยา เกาะช้าง เกาะเสม็ด)',
    hazard: 'มลพิษอุตสาหกรรมในเขตมาบตาพุด การกัดเซาะชายฝั่ง และน้ำป่าไหลหลากบริเวณเชิงเขาจันทบุรี–ตราด'
  },
  west: {
    title: '🏞️ ภาคตะวันตก (5 จังหวัด — ทิวเขาถนนธงชัย–ตะนาวศรีและภูมิประเทศหินปูน)',
    physical: 'พื้นที่ภูเขาสูงและหุบเขาแคบตลอดแนวชายแดนเมียนมา เป็นแหล่งป่าต้นน้ำและผืนป่าตะวันตกขนาดใหญ่ (ห้วยขาแข้ง–แก่งกระจาน) มีแหล่งน้ำตก ถ้ำหินปูน และเขื่อนผลิตไฟฟ้าขนาดใหญ่ (ศรีนครินทร์ วชิราลงกรณ)',
    economy: 'ปลูกอ้อย สับปะรด ยางพารา ปศุสัตว์ พลังงานไฟฟ้าพลังน้ำ การค้าชายแดน และท่องเที่ยวเชิงนิเวศ–ประวัติศาสตร์ (กาญจนบุรี หัวหิน–ชะอำ)',
    hazard: 'พื้นที่อับฝน (เงาฝนหลังทิวเขาตะนาวศรี) ในบางอำเภอ และความเสี่ยงแผ่นดินไหวตามรอยเลื่อนศรีสวัสดิ์–เจดีย์สามองค์'
  },
  south: {
    title: '🏝️ ภาคใต้ (14 จังหวัด — คาบสมุทรขนาบสองทะเล อันดามันและอ่าวไทย)',
    physical: 'มีทิวเขาภูเก็ต–นครศรีธรรมราช–สันกาลาคีรีเป็นแกนกลาง ภูมิอากาศมรสุมเขตร้อน (Am) มีเพียง 2 ฤดู (ฤดูร้อนและฤดูฝน ฝนตกชุก 8–10 เดือน) ฝั่งอันดามันชายฝั่งยุบตัว (เกาะหินปูนคาสต์) ฝั่งอ่าวไทยชายฝั่งยกตัว (หาดทรายยาว สันทราย ทะเลสาบสงขลา)',
    economy: 'ปลูกยางพารา ปาล์มน้ำมัน ผลไม้เมืองร้อน การประมงทะเลและเพาะเลี้ยงสัตว์น้ำชายฝั่ง อุตสาหกรรมแปรรูปอาหารทะเล และการท่องเที่ยวทางทะเลระดับโลก',
    hazard: 'อุทกภัย–ดินถล่มช่วงมรสุมตะวันออกเฉียงเหนือ (พ.ย.–ม.ค.), พายุหมุนเขตร้อน, การกัดเซาะชายฝั่ง และความเสี่ยงสึนามิฝั่งทะเลอันดามัน'
  }
};

function setThaiRegion(key) {
  const box = document.getElementById('thaiRegionBox');
  const data = CH5_THAI_REGIONS[key];
  if (!box || !data) return;

  Object.keys(CH5_THAI_REGIONS).forEach(k => {
    const btn = document.getElementById('regBtn-' + k);
    if (btn) {
      btn.style.background = k === key ? 'var(--primary)' : '';
      btn.style.color = k === key ? '#ffffff' : '';
    }
  });

  box.innerHTML = `
    <div style="font-size:1rem; margin-bottom:6px;"><span class="highlight">${data.title}</span></div>
    <div class="sub"><strong>🏔️ กายภาพและภูมิอากาศ:</strong> ${data.physical}</div>
    <div class="sub"><strong>💼 กิจกรรมทางเศรษฐกิจเด่น:</strong> ${data.economy}</div>
    <div class="sub" style="margin-top:4px; color:#b45309;"><strong>⚠️ ภัยพิบัติและปัญหาสิ่งแวดล้อมเด่น:</strong> ${data.hazard}</div>
  `;
}

// ==================== INTERACTIVE TOOL 4: A-LEVEL GEOGRAPHY MINI QUIZ ====================
const CH5_QUIZ_QUESTIONS = [
  {
    q: '1. แผนที่ภูมิประเทศมาตราส่วน 1:50,000 วัดระยะทางระหว่างโรงเรียนกับสถานีรถไฟได้ 8 ซม. ระยะทางจริงบนภูมิประเทศเท่ากับกี่กิโลเมตร?',
    options: ['0.4 กิโลเมตร', '4 กิโลเมตร', '40 กิโลเมตร', '400 กิโลเมตร'],
    answer: 1,
    explain: 'ระยะจริง = 8 × 50,000 = 400,000 ซม. หารด้วย 100,000 (1 กม. = 100,000 ซม.) จะได้ 4 กิโลเมตร'
  },
  {
    q: '2. หากต้องการวางแผนหาพื้นที่เสี่ยงภัยดินถล่มโดยนำชั้นข้อมูล "ความลาดชัน + ปริมาณน้ำฝน + การใช้ที่ดิน" มาซ้อนทับกัน (Overlay) ควรใช้เทคโนโลยีภูมิสารสนเทศใดเป็นหลัก?',
    options: ['GNSS (ระบบกำหนดตำแหน่ง)', 'GIS (ระบบสารสนเทศภูมิศาสตร์)', 'บารอมิเตอร์และไซสโมกราฟ', 'เส้นโครงแผนที่เมอร์เคเตอร์'],
    answer: 1,
    explain: 'จุดเด่นของ GIS คือการจัดเก็บและวิเคราะห์ซ้อนทับชั้นข้อมูลเชิงพื้นที่ (Spatial Overlay) เพื่อช่วยตัดสินใจเชิงพื้นที่'
  },
  {
    q: '3. ลักษณะภูมิอากาศแบบเมดิเตอร์เรเนียน (Cs) มีจุดเด่นสำคัญที่แตกต่างจากภูมิอากาศส่วนใหญ่ของโลกอย่างไร?',
    options: ['ฝนตกชุกตลอดทั้งปีและมีป่าดิบชื้น', 'ฤดูร้อนแห้งแล้ง แต่ฤดูหนาวมีฝนตก', 'อากาศหนาวจัดมีชั้นดินเยือกแข็งตลอดปี', 'อยู่เฉพาะในซีกโลกเหนือแถบป่าสนไทกา'],
    answer: 1,
    explain: 'ภูมิอากาศแบบเมดิเตอร์เรเนียน (Cs) มีเอกลักษณ์คือ ฤดูร้อนร้อนและแห้งแล้ง ส่วนฤดูหนาวอากาศอบอุ่นและมีฝนตก เหมาะปลูกองุ่น มะกอก ส้ม'
  },
  {
    q: '4. ในปีที่เกิดปรากฏการณ์ "เอลนีโญ (El Niño)" รุนแรง จะส่งผลกระทบต่อประเทศไทยและชายฝั่งประเทศเปรูอย่างไร?',
    options: ['ไทยน้ำท่วมหนัก — เปรูแห้งแล้งและปลาชุกชุม', 'ไทยฝนทิ้งช่วง/ภัยแล้ง — เปรูน้ำทะเลอุ่น ปลาลดลงและฝนตกหนัก', 'ทั้งไทยและเปรูเกิดภัยแล้งพร้อมกัน', 'ทั้งไทยและเปรูมีพายุหิมะตกหนักผิดปกติ'],
    answer: 1,
    explain: 'เอลนีโญเกิดจากลมค้าอ่อนกำลัง ทำให้น้ำอุ่นไหลย้อนไปชายฝั่งเปรู (น้ำเย็นผุดลดลง ปลาลด ฝนตกหนัก) ส่วนฝั่งตะวันตกอย่างไทยอากาศร้อนและแห้งแล้ง'
  },
  {
    q: '5. บริเวณใดของโลกที่มักเป็น "แหล่งประมงขนาดใหญ่ที่สุด" ของโลก?',
    options: ['กลางมหาสมุทรลึกห่างจากชายฝั่ง', 'บริเวณไหล่ทวีปตื้นและจุดที่กระแสน้ำอุ่นบรรจบกระแสน้ำเย็น', 'บริเวณทะเลทรายชายฝั่งที่ไม่มีกระแสน้ำเย็น', 'บริเวณเส้นศูนย์สูตรที่ไม่มีแรงคอริออลิส'],
    answer: 1,
    explain: 'จุดบรรจบของกระแสน้ำอุ่นกับกระแสน้ำเย็นบนไหล่ทวีปตื้น (เช่น แกรนด์แบงก์ ญี่ปุ่น ทะเลเหนือ) อุดมด้วยแร่ธาตุและแพลงก์ตอน จึงมีฝูงปลาชุกชุมมาก'
  },
  {
    q: '6. ข้อตกลงระหว่างประเทศฉบับใดที่มีเป้าหมายหลักในการลดและเลิกใช้สาร CFCs เพื่อฟื้นฟู "ชั้นโอโซน" ในบรรยากาศ?',
    options: ['อนุสัญญาแรมซาร์ (Ramsar)', 'อนุสัญญาไซเตส (CITES)', 'พิธีสารมอนทรีออล (Montreal Protocol)', 'อนุสัญญาบาเซิล (Basel Convention)'],
    answer: 2,
    explain: 'พิธีสารมอนทรีออล (ค.ศ. 1987) มุ่งเลิกใช้สารทำลายชั้นโอโซน (CFCs) ส่วน Ramsar=พื้นที่ชุ่มน้ำ, CITES=ค้าสัตว์ป่าหายาก, Basel=ขยะพิษข้ามแดน'
  },
  {
    q: '7. ภูมิประเทศชายฝั่งข้อใดเกิดจาก "กระบวนการทับถม (Deposition)" ของตะกอนทรายโดยกระแสน้ำเลียบชายฝั่งทั้งหมด?',
    options: [
      'หน้าผาชายฝั่ง (Sea Cliff) และเกาะหินโด่ง (Sea Stack)',
      'สันดอนจะงอย (Spit) และสันดอนเชื่อมเกาะ (Tombolo)',
      'ซุ้มหินโค้ง (Sea Arch) และถ้ำทะเล (Sea Cave)',
      'ฟยอร์ด (Fjord) และหุบเขารูปตัวยู (U-shaped Valley)'
    ],
    answer: 1,
    explain: 'สันดอนจะงอย (Spit เช่น แหลมตะลุมพุก) และสันดอนเชื่อมเกาะ (Tombolo เช่น ทะเลแหวก) เกิดจากการทับถมของตะกอนทรายชายฝั่ง ส่วนหน้าผา ถ้ำทะเล ซุ้มหินโค้ง เกาะหินโด่ง เกิดจากการกัดเซาะ'
  },
  {
    q: '8. "ทะเลสาบรูปแอก (Oxbow Lake)" หรือที่ภาคอีสานเรียกว่า "กุด" มีสาเหตุการเกิดมาจากกระบวนการใด?',
    options: [
      'ธารน้ำแข็งละลายขังอยู่ในแอ่งหุบเขาสูง',
      'ทางน้ำตวัด (Meander) ถูกน้ำหลากกัดเซาะตัดตรงคอคอด แล้วตะกอนทับถมปิดปากทางโค้งเดิม',
      'เพดานถ้ำหินปูนใต้ดินพังทลายยุบตัวลง',
      'ปากปล่องภูเขาไฟดับสนิทมีน้ำฝนขังเต็มแอ่ง'
    ],
    answer: 1,
    explain: 'ทางน้ำตวัดช่วงกลางน้ำมีการกัดเซาะโค้งนอกและทับถมโค้งในจนคอคอดแคบ เมื่อน้ำหลากตัดตรงคอคอดและตะกอนปิดทางโค้งเดิม จึงเหลือเป็นทะเลสาบรูปแอก (กุด)'
  }
];

function renderCh5Quiz() {
  const wrap = document.getElementById('ch5QuizContainer');
  if (!wrap) return;
  wrap.innerHTML = CH5_QUIZ_QUESTIONS.map((item, idx) => `
    <div class="mini-card" id="ch5QuizItem-${idx}" style="margin-bottom:10px; background:#ffffff;">
      <div style="font-weight:600; color:#0f172a; margin-bottom:8px;">${item.q}</div>
      <div style="display:grid; gap:6px;">
        ${item.options.map((opt, oIdx) => `
          <label style="display:flex; align-items:flex-start; gap:8px; cursor:pointer; font-size:0.92rem; padding:5px 8px; border-radius:8px; border:1px solid #e2e8f0; background:#f8fafc;">
            <input type="radio" name="ch5q_${idx}" value="${oIdx}" style="margin-top:3px;">
            <span>${opt}</span>
          </label>
        `).join('')}
      </div>
      <div id="ch5QuizFeedback-${idx}" style="margin-top:8px; font-size:0.86rem; display:none;"></div>
    </div>
  `).join('');
}

function gradeCh5Quiz() {
  let score = 0;
  CH5_QUIZ_QUESTIONS.forEach((item, idx) => {
    const selected = document.querySelector(`input[name="ch5q_${idx}"]:checked`);
    const fb = document.getElementById(`ch5QuizFeedback-${idx}`);
    if (!fb) return;
    fb.style.display = 'block';
    if (!selected) {
      fb.innerHTML = `<span style="color:#b45309; font-weight:600;">⚠️ ยังไม่ได้เลือกคำตอบ</span> — เฉลย: <strong>${item.options[item.answer]}</strong> (${item.explain})`;
    } else if (parseInt(selected.value, 10) === item.answer) {
      score++;
      fb.innerHTML = `<span style="color:#15803d; font-weight:700;">✅ ถูกต้อง!</span> ${item.explain}`;
    } else {
      fb.innerHTML = `<span style="color:#b91c1c; font-weight:700;">❌ ยังไม่ถูก</span> — เฉลย: <strong>${item.options[item.answer]}</strong> (${item.explain})`;
    }
  });
  const scoreEl = document.getElementById('ch5QuizScore');
  if (scoreEl) {
    scoreEl.textContent = `คะแนนของคุณ: ${score} / ${CH5_QUIZ_QUESTIONS.length} คะแนน`;
  }
}

function resetCh5Quiz() {
  renderCh5Quiz();
  const scoreEl = document.getElementById('ch5QuizScore');
  if (scoreEl) scoreEl.textContent = '';
}

// ==================== FOLD BOX HELPERS (ใช้ร่วมกับบทอื่นได้ทันที) ====================
if (typeof window.toggleAllFolds !== 'function') {
  window.toggleAllFolds = function (viewId, shouldOpen) {
    const root = document.getElementById(viewId);
    if (!root) return;
    root.querySelectorAll('details.fold-box, details.fold-sub').forEach(el => {
      el.open = Boolean(shouldOpen);
    });
  };
}

// เติมปุ่มพับเก็บกล่องด้านล่างอัตโนมัติให้ทุกกล่องในหน้านั้น ๆ
if (typeof window.ensureFoldBottomButtons !== 'function') {
  window.ensureFoldBottomButtons = function (viewId) {
    const root = document.getElementById(viewId);
    if (!root) return;
    root.querySelectorAll('details.fold-box, details.fold-sub').forEach(detailsEl => {
      const body = detailsEl.querySelector(':scope > .fold-body');
      if (!body || body.querySelector(':scope > .fold-bottom-bar')) return;

      const summary = detailsEl.querySelector(':scope > summary');
      const bar = document.createElement('div');
      bar.className = 'fold-bottom-bar';

      const hint = document.createElement('span');
      hint.className = 'fold-bottom-hint';
      hint.textContent = summary ? summary.textContent.trim() : '';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-fold-close';
      btn.innerHTML = '<span class="fold-arrow">▲</span><span>พับเก็บกล่องนี้</span>';
      btn.addEventListener('click', function () {
        detailsEl.open = false;
        if (summary) {
          summary.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });

      bar.appendChild(hint);
      bar.appendChild(btn);
      body.appendChild(bar);
    });
  };
}

window.ensureFoldBoxStyles = function () {
  const existing = document.getElementById('foldBoxFallbackStyle');
  const style = existing || document.createElement('style');
  style.id = 'foldBoxFallbackStyle';
  style.textContent = `
    @keyframes foldReveal {
      from { opacity: 0; transform: translateY(-6px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    details.fold-box {
      background: #ffffff;
      border: 1px solid #f2dfd0;
      border-left: 4px solid #fb923c;
      border-radius: 14px;
      margin: 16px 0;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(154, 52, 18, 0.04);
      transition: border-color 0.2s ease, box-shadow 0.22s ease, transform 0.18s ease;
    }
    details.fold-box:hover {
      border-color: #fdba74;
      border-left-color: #ea580c;
      box-shadow: 0 6px 18px rgba(234, 88, 12, 0.09);
    }
    details.fold-box[open] {
      border-color: #fb923c;
      border-left-color: #ea580c;
      box-shadow: 0 10px 26px rgba(234, 88, 12, 0.11);
    }

    details.fold-box > summary {
      list-style: none;
      cursor: pointer;
      padding: 15px 18px;
      font-weight: 700;
      font-size: 1.02rem;
      line-height: 1.45;
      color: #7c2d12;
      background: linear-gradient(135deg, #fffaf5 0%, #fff1e2 100%);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      user-select: none;
      transition: background 0.2s ease, color 0.2s ease;
    }
    details.fold-box > summary::-webkit-details-marker { display: none; }
    details.fold-box > summary:hover {
      background: linear-gradient(135deg, #fff5eb 0%, #ffe6cc 100%);
      color: #9a3412;
    }
    details.fold-box > summary:focus-visible {
      outline: 2px solid #ea580c;
      outline-offset: -2px;
    }
    details.fold-box[open] > summary {
      background: linear-gradient(135deg, #fff3e6 0%, #fed7aa 100%);
      color: #7c2d12;
      border-bottom: 1px solid #fdba74;
    }

    details.fold-box > summary::after {
      content: '❯';
      width: 30px;
      height: 30px;
      border-radius: 999px;
      background: rgba(234, 88, 12, 0.12);
      color: #c2410c;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.85rem;
      line-height: 1;
      flex-shrink: 0;
      transition: transform 0.24s cubic-bezier(0.4, 0, 0.2, 1), background 0.2s ease, color 0.2s ease;
    }
    details.fold-box:hover > summary::after {
      background: rgba(234, 88, 12, 0.2);
    }
    details.fold-box[open] > summary::after {
      transform: rotate(90deg);
      background: #ea580c;
      color: #ffffff;
      box-shadow: 0 3px 8px rgba(234, 88, 12, 0.3);
    }

    details.fold-box > .fold-body {
      padding: 18px 20px 16px;
      background: #ffffff;
    }
    details.fold-box[open] > .fold-body {
      animation: foldReveal 0.24s ease-out;
    }

    details.fold-sub {
      background: #ffffff;
      border: 1px solid #f1e3d6;
      border-radius: 12px;
      margin: 12px 0;
      overflow: hidden;
      transition: border-color 0.18s ease, box-shadow 0.18s ease;
    }
    details.fold-sub[open] {
      border-color: #fdba74;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
    }
    details.fold-sub > summary {
      list-style: none;
      cursor: pointer;
      padding: 11px 15px;
      font-weight: 600;
      font-size: 0.95rem;
      line-height: 1.45;
      color: #9a3412;
      background: #fffaf5;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      user-select: none;
      transition: background 0.18s ease;
    }
    details.fold-sub > summary::-webkit-details-marker { display: none; }
    details.fold-sub > summary:hover {
      background: #fff1e2;
    }
    details.fold-sub[open] > summary {
      background: #fff4e8;
      border-bottom: 1px solid #fed7aa;
    }
    details.fold-sub > summary::after {
      content: '+';
      width: 24px;
      height: 24px;
      border-radius: 7px;
      background: #ffedd5;
      color: #c2410c;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 1rem;
      line-height: 1;
      flex-shrink: 0;
      transition: background 0.18s ease, color 0.18s ease;
    }
    details.fold-sub[open] > summary::after {
      content: '−';
      background: #c2410c;
      color: #ffffff;
    }
    details.fold-sub > .fold-body {
      padding: 14px 16px;
      background: #ffffff;
    }
    details.fold-sub[open] > .fold-body {
      animation: foldReveal 0.2s ease-out;
    }

    .fold-bottom-bar {
      margin-top: 20px;
      padding: 12px 14px;
      background: linear-gradient(90deg, #fffaf5 0%, #fff4e8 100%);
      border: 1px solid #f5e2cf;
      border-radius: 11px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .fold-bottom-hint {
      font-size: 0.82rem;
      color: #9a6b4c;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
    }
    .btn-fold-close {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      background: #ffffff;
      color: #9a3412;
      border: 1px solid #fdba74;
      border-radius: 999px;
      padding: 7px 15px;
      font-family: inherit;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      flex-shrink: 0;
      box-shadow: 0 2px 5px rgba(234, 88, 12, 0.08);
      transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease, transform 0.16s ease, box-shadow 0.18s ease;
    }
    .btn-fold-close .fold-arrow {
      font-size: 0.72rem;
      display: inline-block;
      transition: transform 0.18s ease;
    }
    .btn-fold-close:hover {
      background: #ea580c;
      color: #ffffff;
      border-color: #ea580c;
      transform: translateY(-1px);
      box-shadow: 0 5px 12px rgba(234, 88, 12, 0.25);
    }
    .btn-fold-close:hover .fold-arrow {
      transform: translateY(-2px);
    }
    .btn-fold-close:active {
      transform: translateY(0);
    }

    .fold-hero-actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 16px;
    }
    .fold-hero-btn {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 8px 16px;
      border-radius: 999px;
      font-family: inherit;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.16s ease, box-shadow 0.18s ease, background 0.18s ease;
    }
    .fold-hero-btn.open-all {
      background: #0f172a;
      color: #fdba74;
      border: 1px solid rgba(253, 186, 116, 0.35);
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.22);
    }
    .fold-hero-btn.open-all:hover {
      background: #1e293b;
      transform: translateY(-1px);
    }
    .fold-hero-btn.close-all {
      background: rgba(255, 255, 255, 0.16);
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.35);
      backdrop-filter: blur(6px);
    }
    .fold-hero-btn.close-all:hover {
      background: rgba(255, 255, 255, 0.26);
      transform: translateY(-1px);
    }

    @media (max-width: 640px) {
      details.fold-box > summary {
        padding: 13px 14px;
        font-size: 0.96rem;
      }
      details.fold-box > .fold-body {
        padding: 14px;
      }
      .fold-bottom-bar {
        justify-content: flex-end;
        padding: 10px 12px;
      }
      .fold-bottom-hint {
        display: none;
      }
    }
  `;
  if (!existing) document.head.appendChild(style);
};

function ensureCh5ImageStyles() {
  if (document.getElementById('ch5ImageSlotStyle')) return;
  const style = document.createElement('style');
  style.id = 'ch5ImageSlotStyle';
  style.textContent = `
    .ch5-img-slot {
      margin: 14px 0 16px;
      background: #f0fdf4;
      border: 1.5px dashed #86efac;
      border-radius: 12px;
      padding: 12px;
      text-align: center;
    }
    .ch5-img-slot img {
      max-width: 100%;
      max-height: 360px;
      width: auto;
      height: auto;
      border-radius: 8px;
      display: block;
      margin: 0 auto 8px;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
    }
    .ch5-img-placeholder {
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 20px 14px;
      background: linear-gradient(135deg, #f0fdf4 0%, #eff6ff 100%);
      border-radius: 8px;
      color: #334155;
      margin-bottom: 8px;
    }
    .ch5-img-placeholder .ch5-img-icon {
      font-size: 1.8rem;
      line-height: 1;
    }
    .ch5-img-placeholder strong {
      color: #065f46;
      font-size: 0.92rem;
    }
    .ch5-img-placeholder span {
      font-size: 0.82rem;
      color: #475569;
    }
    .ch5-img-placeholder code {
      background: #d1fae5;
      color: #065f46;
      padding: 1px 6px;
      border-radius: 4px;
      font-size: 0.8rem;
    }
    .ch5-img-slot figcaption {
      font-size: 0.84rem;
      color: #475569;
      font-style: italic;
    }

    .ch5-svg-card {
      margin: 14px 0 16px;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      padding: 10px 12px;
      text-align: center;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
    }
    .ch5-svg-card svg {
      max-width: 100%;
      height: auto;
      display: block;
      margin: 0 auto 6px;
      border-radius: 8px;
    }
    .ch5-svg-card figcaption {
      font-size: 0.83rem;
      color: #475569;
      font-style: italic;
    }
    .ch5-svg-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      margin: 14px 0 16px;
    }
    .ch5-svg-grid .ch5-svg-card {
      margin: 0;
    }
    @media (max-width: 760px) {
      .ch5-svg-grid {
        grid-template-columns: 1fr;
      }
    }

  `;
  document.head.appendChild(style);
}

registerChapter({
  id: 'ch5',
  subNavHtml: CH5_SUBNAV_HTML,
  contentHtml: CH5_HTML,
  init: function initChapter5() {
    ensureFoldBoxStyles();
    ensureCh5ImageStyles();
    // อัปเดตชื่อใน Sidebar เป็น "5. ภูมิศาสตร์" และซิงก์ปุ่มนำทางท้ายบท
    const btn5 = document.getElementById('btn-ch5');
    if (btn5) {
      const span = btn5.querySelector('span');
      if (span) span.textContent = '5. ภูมิศาสตร์';
    }
    if (typeof syncAllChapters === 'function') {
      syncAllChapters();
    }
    // พับเก็บกล่องทั้งหมดเป็นค่าเริ่มต้น และเติมปุ่มพับกล่องด้านล่างอัตโนมัติ
    toggleAllFolds('view-ch5', false);
    ensureFoldBottomButtons('view-ch5');
    updateMapScaleCalc();
    updateLonTimeCalc();
    setEnsoState('normal');
    setThaiRegion('north');
    renderCh5Quiz();
  }
});
