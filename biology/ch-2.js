// ==================== CHAPTER 2: CHEMISTRY OF LIFE (PLUG-AND-PLAY MODULE) ====================
const CH2_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch2">
  <a href="#sec-ch2-water" onclick="closeSidebarMobile()">2.1 ธาตุ พันธะเคมี และสมบัติของน้ำ</a>
  <a href="#sec-ch2-carb-lipid" onclick="closeSidebarMobile()">2.2 คาร์โบไฮเดรตและลิพิด</a>
  <a href="#sec-ch2-prot-nuc" onclick="closeSidebarMobile()">2.3 โปรตีนและกรดนิวคลีอิก</a>
  <a href="#sec-ch2-enzyme" onclick="closeSidebarMobile()">2.4 ปฏิกิริยาเคมีและเอนไซม์</a>
  <a href="#sec-ch2-lab" onclick="closeSidebarMobile()">2.5 แล็บจำลอง: ปัจจัยต่อเอนไซม์และตัวยับยั้ง</a>
</nav>
`;

const CH2_HTML = `
<!-- ==================== CHAPTER 2: เคมีที่เป็นพื้นฐานของสิ่งมีชีวิต ==================== -->
<div id="view-ch2" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">ชีววิทยา ม.4 เล่ม 1 • บทที่ 2</span>
    <h2>เคมีที่เป็นพื้นฐานของสิ่งมีชีวิต (Chemistry of Life)</h2>
    <p>สรุปธาตุองค์ประกอบ พันธะเคมี สมบัติสำคัญของน้ำ หมู่ฟังก์ชัน ชีวโมเลกุล 4 กลุ่มหลัก (คาร์โบไฮเดรต ลิพิด โปรตีน กรดนิวคลีอิก) ปฏิกิริยาเคมีในเซลล์ และกลไกการทำงานของเอนไซม์ ตามหลักสูตร สสวท. พร้อมจุดเน้นข้อสอบ A-Level</p>
  </section>

  <!-- SECTION 2.1: ELEMENTS, BONDS & WATER -->
  <section class="card" id="sec-ch2-water">
    <div class="section-title">
      <div class="section-num">2.1</div>
      <h3>ธาตุองค์ประกอบ พันธะเคมี และสมบัติสำคัญของน้ำ</h3>
    </div>

    <p>ร่างกายมนุษย์ประกอบด้วยธาตุหลัก 4 ชนิดคิดเป็นประมาณ <strong>96.3%</strong> ของมวลร่างกาย ได้แก่ <strong>ออกซิเจน (O 65.0%) คาร์บอน (C 18.5%) ไฮโดรเจน (H 9.5%) และไนโตรเจน (N 3.3%)</strong> รองลงมาคือ Ca (1.5%), P (1.0%), K (0.4%), S (0.3%), Na (0.2%), Cl (0.2%), Mg (0.1%) และ<strong>ธาตุปริมาณน้อยมาก (Trace elements &lt; 0.01%)</strong> เช่น Fe (องค์ประกอบฮีโมโกลบิน) และ I (องค์ประกอบไทรอกซิน)</p>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:22%;">ชนิดพันธะเคมี</th>
            <th style="width:44%;">ลักษณะการเกิดพันธะและความแข็งแรง</th>
            <th style="width:34%;">บทบาทและตัวอย่างในสิ่งมีชีวิต</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>พันธะโคเวเลนต์</strong><br><span class="pill green">Covalent bond</span></td>
            <td>อะตอมใช้เวเลนซ์อิเล็กตรอนร่วมกัน <strong>แข็งแรงมากที่สุดในสิ่งมีชีวิต</strong> แบ่งเป็นไม่มีขั้ว (เช่น C–H) และมีขั้ว (เช่น O–H ในน้ำ)</td>
            <td>โครงสร้างแกนหลักของสารอินทรีย์, พันธะไกลโคซิดิก, พันธะเพปไทด์, พันธะเอสเทอร์, พันธะฟอสโฟไดเอสเทอร์, พันธะไดซัลไฟด์</td>
          </tr>
          <tr>
            <td><strong>พันธะไอออนิก</strong><br><span class="pill amber">Ionic bond</span></td>
            <td>แรงดึงดูดทางไฟฟ้าสถิตระหว่างไอออนบวก (Cation) และไอออนลบ (Anion) ละลายแตกตัวได้ง่ายในน้ำ</td>
            <td>Na<sup>+</sup>, K<sup>+</sup>, Cl<sup>−</sup>, Ca<sup>2+</sup> ในการส่งกระแสประสาท, แรงยึดเหนี่ยวระหว่างหมู่ R ที่มีประจุตรงข้ามในโปรตีน</td>
          </tr>
          <tr>
            <td><strong>พันธะไฮโดรเจน</strong><br><span class="pill blue">Hydrogen bond</span></td>
            <td>แรงดึงดูดอ่อนๆ ระหว่างอะตอม H ที่มีประจุบวกบางส่วน (δ<sup>+</sup>) กับอะตอม O หรือ N ที่มีประจุลบบางส่วน (δ<sup>−</sup>)</td>
            <td>ยึดระหว่างโมเลกุลน้ำ, ยึดเกลียวคู่ DNA (A=T, G≡C), ยึดโครงสร้างทุติยภูมิของโปรตีน (α-helix, β-pleated sheet)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Real Image from Textbook: Water Molecule & Hydrogen Bond -->
    <figure class="bio-figure compact">
      <div class="bio-img-wrap">
        <img src="images/ch2/water-hydrogen-bond.png" alt="โครงสร้างโมเลกุลของน้ำสภาพขั้วบวกลบและพันธะไฮโดรเจนระหว่างโมเลกุลของน้ำ" loading="lazy" onerror="handleBioImgError(this)" />
      </div>
      <figcaption><strong>ภาพที่ 2.1 (รูป 2.9 ในหนังสือ):</strong> ก. โมเลกุลของน้ำ (H<sub>2</sub>O) เป็นโมเลกุลมีขั้ว โดยฝั่งออกซิเจนแสดงสภาพขั้วลบ (δ<sup>−</sup>) และฝั่งไฮโดรเจนแสดงสภาพขั้วบวก (δ<sup>+</sup>) ข. การเกิดพันธะไฮโดรเจนยึดเหนี่ยวระหว่างโมเลกุลของน้ำ</figcaption>
    </figure>

    <div class="grid-2">
      <div class="mini-card">
        <h5>💧 สมบัติสำคัญ 5 ประการของน้ำ (H<sub>2</sub>O)</h5>
        <ul>
          <li><strong>1. ตัวทำละลายที่ดี (Universal solvent):</strong> ละลายสารมีขั้วและสารประกอบไอออนิกได้ดี จึงเป็นตัวกลางหลักของปฏิกิริยาเมแทบอลิซึมและการลำเลียงสาร</li>
          <li><strong>2. แรงโคฮีชันและแอดฮีชัน (Cohesion &amp; Adhesion):</strong> โคฮีชันคือแรงดึงดูดระหว่างโมเลกุลน้ำด้วยกัน (ทำให้เกิด<strong>แรงตึงผิว</strong>สูง จิงโจ้น้ำเดินบนน้ำได้) ส่วนแอดฮีชันคือแรงดึงดูดระหว่างน้ำกับผนังท่อไซเล็ม ช่วยลำเลียงน้ำสู่ยอดไม้</li>
          <li><strong>3. ความจุความร้อนจำเพาะสูง:</strong> น้ำดูดซับหรือคายความร้อนได้มากโดยอุณหภูมิเปลี่ยนเพียงเล็กน้อย ช่วยรักษาเสถียรภาพอุณหภูมิในเซลล์และแหล่งน้ำ</li>
          <li><strong>4. ความร้อนแฝงของการกลายเป็นไอสูง:</strong> การระเหยของเหงื่อและการคายน้ำของพืชดึงพลังงานความร้อนออกไปได้มาก ช่วยลดอุณหภูมิร่างกาย</li>
          <li><strong>5. ความหนาแน่นของน้ำแข็งน้อยกว่าน้ำเหลว:</strong> ที่ 0 °C โมเลกุลน้ำเรียงตัวเป็นผลึกโปร่ง ทำให้น้ำแข็งลอยเป็นฉนวนกันความเย็นให้สิ่งมีชีวิตใต้น้ำ</li>
        </ul>
      </div>

      <div class="mini-card">
        <h5>🧪 หมู่ฟังก์ชันสำคัญ 7 หมู่ (ตาราง 2.1 ในหนังสือ)</h5>
        <ul>
          <li><strong>ไฮดรอกซิล (–OH):</strong> มีขั้ว ละลายน้ำได้ดี พบในแอลกอฮอล์ กลีเซอรอล และน้ำตาล</li>
          <li><strong>คาร์บอกซิล (–COOH):</strong> มีสมบัติเป็นกรด แตกตัวให้ H<sup>+</sup> พบในกรดไขมันและกรดแอมิโน</li>
          <li><strong>คาร์บอนิลกลุ่มคีโตน (–CO–):</strong> หมู่ C=O อยู่ภายในสายคาร์บอน พบในน้ำตาลฟรักโทส ไรบูโลส</li>
          <li><strong>คาร์บอนิลกลุ่มอัลดีไฮด์ (–CHO):</strong> หมู่ C=O อยู่ปลายสาย พบในน้ำตาลกลูโคส ไรโบส กาแล็กโทส</li>
          <li><strong>แอมิโน (–NH<sub>2</sub>):</strong> มีสมบัติเป็นเบส รับ H<sup>+</sup> ได้ พบในกรดแอมิโน</li>
          <li><strong>ซัลฟ์ไฮดริล (–SH):</strong> สร้าง<strong>พันธะไดซัลไฟด์ (–S–S–)</strong> รักษาโครงสร้าง 3 มิติของโปรตีน พบในซิสเทอีน</li>
          <li><strong>ฟอสเฟต (–OPO<sub>3</sub><sup>2−</sup>):</strong> แสดงประจุลบ ถ่ายทอดพลังงาน พบใน ATP, ฟอสโฟลิพิด, DNA, RNA</li>
        </ul>
      </div>
    </div>

    <!-- SVG Diagram: Dehydration vs Hydrolysis -->
    <div class="svg-stage">
      <svg viewBox="0 0 760 175" width="100%" height="auto" style="min-width:600px; font-family:'IBM Plex Sans Thai',sans-serif;" role="img" aria-label="แผนผังเปรียบเทียบปฏิกิริยาดีไฮเดรชันและไฮโดรไลซิส">
        <rect x="4" y="4" width="752" height="167" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="380" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">กลไกการสังเคราะห์และสลายพอลิเมอร์ในสิ่งมีชีวิต</text>

        <!-- Top: Dehydration -->
        <rect x="24" y="40" width="712" height="54" rx="9" fill="#dff4df" stroke="#288028" stroke-width="1.5"/>
        <text x="42" y="63" font-size="12" font-weight="700" fill="#1b5b1b">1. ดีไฮเดรชัน (Dehydration)</text>
        <text x="42" y="81" font-size="10.5" fill="#334155">สังเคราะห์พอลิเมอร์ (ใช้พลังงาน)</text>

        <rect x="255" y="51" width="115" height="32" rx="6" fill="#ffffff" stroke="#288028"/>
        <text x="312" y="71" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">มอนอเมอร์ + มอนอเมอร์</text>

        <path d="M376 67 L465 67" stroke="#288028" stroke-width="2.2"/><polygon points="468,67 459,62 459,72" fill="#288028"/>
        <path d="M418 67 L434 84" stroke="#0284c7" stroke-width="1.8"/><polygon points="436,86 428,83 434,78" fill="#0284c7"/>
        <text x="458" y="88" font-size="10.5" font-weight="700" fill="#0369a1">+ H₂O (ปล่อยน้ำ)</text>

        <rect x="474" y="51" width="242" height="32" rx="6" fill="#288028"/>
        <text x="595" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">พอลิเมอร์สายยาวขึ้น (สร้าง 1 พันธะ)</text>

        <!-- Bottom: Hydrolysis -->
        <rect x="24" y="104" width="712" height="54" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <text x="42" y="127" font-size="12" font-weight="700" fill="#92400e">2. ไฮโดรไลซิส (Hydrolysis)</text>
        <text x="42" y="145" font-size="10.5" fill="#78350f">ย่อยสลายพอลิเมอร์ (เช่น การย่อยอาหาร)</text>

        <rect x="255" y="115" width="135" height="32" rx="6" fill="#ffffff" stroke="#d97706"/>
        <text x="322" y="135" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">พอลิเมอร์ + H₂O (เติมน้ำ)</text>

        <path d="M396 131 L475 131" stroke="#b45309" stroke-width="2.2"/><polygon points="478,131 469,126 469,136" fill="#b45309"/>
        <text x="437" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">สลายพันธะ</text>

        <rect x="484" y="115" width="232" height="32" rx="6" fill="#b45309"/>
        <text x="600" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">มอนอเมอร์อิสระ (เช่น กลูโคส, กรดแอมิโน)</text>
      </svg>
    </div>
  </section>

  <!-- SECTION 2.2: CARBOHYDRATES & LIPIDS -->
  <section class="card" id="sec-ch2-carb-lipid">
    <div class="section-title">
      <div class="section-num">2.2</div>
      <h3>คาร์โบไฮเดรต (Carbohydrate) และลิพิด (Lipid)</h3>
    </div>

    <p><strong>คาร์โบไฮเดรต</strong> ประกอบด้วยธาตุ C, H, O อัตราส่วน H:O = 2:1 มีสูตรทั่วไป (CH<sub>2</sub>O)<sub>n</sub> เชื่อมต่อกันด้วย<strong>พันธะไกลโคซิดิก (Glycosidic bond)</strong> แบ่งออกเป็น 3 กลุ่มตามขนาดโมเลกุล:</p>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:22%;">ประเภทคาร์โบไฮเดรต</th>
            <th style="width:44%;">องค์ประกอบและพันธะเคมี</th>
            <th style="width:34%;">แหล่งที่พบ บทบาท และการทดสอบ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>มอนอแซ็กคาไรด์</strong><br><span class="pill green">Monosaccharide</span></td>
            <td>น้ำตาลโมเลกุลเดี่ยว (C 3–7 อะตอม) เช่น ไตรโอส (C3: กลีเซอรัลดีไฮด์), เพนโทส (C5: ไรโบส, ดีออกซีไรโบส), เฮกโซส (C6: กลูโคส, ฟรักโทส, กาแล็กโทส)</td>
            <td><strong>กลูโคส:</strong> แหล่งพลังงานหลักของเซลล์<br><strong>ฟรักโทส:</strong> น้ำตาลผลไม้/น้ำผึ้ง (หวานที่สุด)<br><strong>ทดสอบ:</strong> ต้มกับสารละลาย<strong>เบเนดิกต์</strong> → ตะกอนสีส้มแดง</td>
          </tr>
          <tr>
            <td><strong>ไดแซ็กคาไรด์</strong><br><span class="pill blue">Disaccharide</span></td>
            <td>• <strong>มอลโทส:</strong> กลูโคส + กลูโคส (α-1,4)<br>• <strong>ซูโครส:</strong> กลูโคส + ฟรักโทส (α-1,2)<br>• <strong>แล็กโทส:</strong> กลูโคส + กาแล็กโทส (β-1,4)</td>
            <td><strong>มอลโทส:</strong> ข้าวบาร์เลย์งอก • <strong>แล็กโทส:</strong> น้ำนม<br><strong>ซูโครส:</strong> น้ำตาลทราย ลำเลียงในโฟลเอ็มพืช (ไม่เกิดตะกอนกับเบเนดิกต์โดยตรง ต้องต้มกับกรด HCl ก่อน)</td>
          </tr>
          <tr>
            <td><strong>พอลิแซ็กคาไรด์</strong><br><span class="pill purple">Polysaccharide</span></td>
            <td>• <strong>แป้ง (Starch):</strong> α-glucose → <em>อะไมโลส</em> (สายตรง α-1,4) + <em>อะไมโลเพกทิน</em> (แตกกิ่ง α-1,4 และ α-1,6)<br>• <strong>ไกลโคเจน:</strong> α-glucose แตกกิ่งถี่กว่าอะไมโลเพกทิน<br>• <strong>เซลลูโลส:</strong> β-glucose สายตรงเรียงขนาน (β-1,4)<br>• <strong>ไคทิน:</strong> อนุพันธ์กลูโคสที่มีธาตุ N</td>
            <td><strong>แป้ง:</strong> สะสมในพืช (ทดสอบด้วย<strong>ไอโอดีน</strong> → สีน้ำเงินเข้ม)<br><strong>ไกลโคเจน:</strong> สะสมในตับและกล้ามเนื้อสัตว์<br><strong>เซลลูโลส:</strong> ผนังเซลล์พืช (คนย่อยไม่ได้ เป็นกากใย)<br><strong>ไคทิน:</strong> เปลือกกุ้ง/ปู/แมลง และผนังเซลล์เห็ดรา</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Real Image from Textbook: Polysaccharides -->
    <figure class="bio-figure compact">
      <div class="bio-img-wrap">
        <img src="images/ch2/polysaccharides-structure.png" alt="โครงสร้างพอลิแซ็กคาไรด์ อะไมโลส อะไมโลเพกทิน ไกลโคเจน และเซลลูโลส" loading="lazy" onerror="handleBioImgError(this)" />
      </div>
      <figcaption><strong>ภาพที่ 2.2 (รูป 2.19 ในหนังสือ):</strong> เปรียบเทียบโครงสร้างของพอลิแซ็กคาไรด์ 4 ชนิด ได้แก่ อะไมโลส (พันธะ α-1,4), อะไมโลเพกทินและไกลโคเจน (พันธะ α-1,4 และจุดแตกกิ่ง α-1,6) และเซลลูโลส (พันธะ β-1,4 ที่เรียงสายขนานยึดด้วยพันธะไฮโดรเจน)</figcaption>
    </figure>

    <div class="callout alevel">
      <span class="alevel-badge">จุดเน้น A-Level</span>
      <strong>สูตรคำนวณจำนวนพันธะและน้ำในปฏิกิริยาพอลิเมอไรเซชัน:</strong>
      <ul style="margin-bottom:0;">
        <li>เมื่อนำมอนอเมอร์สายเดี่ยวจำนวน $n$ หน่วย มาต่อเป็นสายตรง 1 สาย จะเกิดพันธะโคเวเลนต์ (ไกลโคซิดิก / เพปไทด์ / ฟอสโฟไดเอสเทอร์) เท่ากับ <strong>$n - 1$ พันธะ</strong> และได้น้ำออกมา <strong>$n - 1$ โมเลกุล</strong></li>
        <li>หากรวมพอลิเมอร์เดิมที่มีอยู่แล้ว $k$ สาย ให้กลายเป็นพอลิเมอร์สายเดี่ยว 1 สาย จะสร้างพันธะเพิ่ม <strong>$k - 1$ พันธะ</strong> (เช่น นำกลูโคส 100 โมเลกุล สร้างมอลโทส 50 โมเลกุล เกิดพันธะไกลโคซิดิก 50 พันธะ)</li>
      </ul>
    </div>

    <!-- LIPIDS TABLE -->
    <h4 style="margin-top:18px; color:var(--primary-dark);">กลุ่มลิพิด (Lipid) — สารชีวโมเลกุลที่ไม่ละลายน้ำ (Hydrophobic)</h4>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:22%;">ประเภทลิพิด</th>
            <th style="width:44%;">โครงสร้างทางเคมีและพันธะ</th>
            <th style="width:34%;">สมบัติและหน้าที่ทางชีวภาพ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ไตรกลีเซอไรด์</strong><br><span class="pill amber">Triglyceride</span></td>
            <td><strong>กลีเซอรอล (Glycerol)</strong> 1 โมเลกุล + <strong>กรดไขมัน (Fatty acid)</strong> 3 โมเลกุล เชื่อมด้วย<strong>พันธะเอสเทอร์ (Ester bond)</strong> 3 พันธะ (ปล่อยน้ำ 3 โมเลกุล)</td>
            <td>ให้พลังงานสูง (~9 kcal/g), สะสมใต้ผิวหนังเป็นฉนวนกันความร้อนและป้องกันการกระแทก, ละลายวิตามิน A, D, E, K</td>
          </tr>
          <tr>
            <td><strong>ฟอสโฟลิพิด</strong><br><span class="pill blue">Phospholipid</span></td>
            <td>กลีเซอรอล 1 โมเลกุล + กรดไขมัน 2 โมเลกุล + <strong>หมู่ฟอสเฟต</strong> (ต่อกับหมู่มีขั้ว R) มีสมบัติ <strong>Amphipathic</strong> (หัวชอบน้ำ–หางไม่ชอบน้ำ)</td>
            <td>เรียงตัว 2 ชั้น (<strong>Phospholipid bilayer</strong>) เป็นโครงสร้างหลักของเยื่อหุ้มเซลล์และเยื่อหุ้มออร์แกเนลล์</td>
          </tr>
          <tr>
            <td><strong>สเตอรอยด์</strong><br><span class="pill purple">Steroid</span></td>
            <td>โครงสร้าง<strong>วงแหวนคาร์บอน 4 วงเชื่อมกัน</strong> (ไม่มีกรดไขมันเป็นองค์ประกอบ) แตกต่างกันที่หมู่ฟังก์ชันที่เกาะบนวงแหวน</td>
            <td><strong>คอเลสเตอรอล</strong> (แทรกในเยื่อหุ้มเซลล์สัตว์, สารตั้งต้นวิตามิน D น้ำดี และฮอร์โมนเพศ เช่น เทสโทสเทอโรน อีสโทรเจน)</td>
          </tr>
          <tr>
            <td><strong>ไข (Wax)</strong></td>
            <td>กรดไขมันสายยาว + แอลกอฮอล์สายยาว เชื่อมด้วยพันธะเอสเทอร์</td>
            <td>เคลือบผิวใบไม้ ผลไม้ เปลือกแมลง และขนนก เพื่อป้องกันการสูญเสียน้ำ</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="grid-2">
      <div class="mini-card">
        <h5>🧈 กรดไขมันอิ่มตัว vs กรดไขมันไม่อิ่มตัว</h5>
        <ul>
          <li><strong>กรดไขมันอิ่มตัว (Saturated):</strong> คาร์บอนในสายไฮโดรคาร์บอนต่อกันด้วย<strong>พันธะเดี่ยวทั้งหมด</strong> สายเหยียดตรง เรียงตัวชิดกันแน่น จุดหลอมเหลวสูง เป็น<strong>ของแข็ง</strong>ที่อุณหภูมิห้อง เช่น ไขมันสัตว์ เนย น้ำมันมะพร้าว น้ำมันปาล์ม</li>
          <li><strong>กรดไขมันไม่อิ่มตัว (Unsaturated):</strong> มี<strong>พันธะคู่ (C=C)</strong> อย่างน้อย 1 แห่ง ทำให้สายหักงอ เรียงชิดกันได้ยาก จุดหลอมเหลวต่ำ เป็น<strong>ของเหลว</strong>ที่อุณหภูมิห้อง เช่น น้ำมันถั่วเหลือง น้ำมันมะกอก น้ำมันปลา</li>
          <li><strong>ไขมันทรานส์ (Trans fat):</strong> เกิดจากการเติม H ในน้ำมันพืช (Hydrogenation) ทำให้พันธะคู่จัดเรียงตัวแบบทรานส์ สายเหยียดตรงคล้ายไขมันอิ่มตัว เพิ่มความเสี่ยงโรคหลอดเลือดหัวใจ</li>
        </ul>
      </div>

      <figure class="bio-figure compact" style="margin:0;">
        <div class="bio-img-wrap">
          <img src="images/ch2/phospholipid-bilayer.png" alt="โครงสร้างฟอสโฟลิพิดและฟอสโฟลิพิดไบเลเยอร์ของเยื่อหุ้มเซลล์" loading="lazy" onerror="handleBioImgError(this)" />
        </div>
        <figcaption><strong>ภาพที่ 2.3 (รูป 2.27 ในหนังสือ):</strong> ก. ส่วนประกอบของฟอสโฟลิพิด (ส่วนหัวไฮโดรฟิลิก + หางกรดไขมันไฮโดรโฟบิก) และ ข. การเรียงตัวเป็นฟอสโฟลิพิด 2 ชั้น (Bilayer) ที่เยื่อหุ้มเซลล์</figcaption>
      </figure>
    </div>
  </section>

  <!-- SECTION 2.3: PROTEINS & NUCLEIC ACIDS -->
  <section class="card" id="sec-ch2-prot-nuc">
    <div class="section-title">
      <div class="section-num">2.3</div>
      <h3>โปรตีน (Protein) และกรดนิวคลีอิก (Nucleic Acid)</h3>
    </div>

    <p><strong>โปรตีน</strong> ประกอบด้วยธาตุหลัก C, H, O, N (และมักมี S) มีมอนอเมอร์คือ<strong>กรดแอมิโน (Amino acid)</strong> 20 ชนิดพื้นฐาน (แบ่งเป็น<em>กรดแอมิโนจำเป็น</em>ที่ร่างกายสังเคราะห์เองไม่ได้ต้องได้รับจากอาหาร และ<em>กรดแอมิโนไม่จำเป็น</em>) เชื่อมกันด้วย<strong>พันธะเพปไทด์ (Peptide bond)</strong> และทดสอบได้ด้วย<strong>สารละลายไบยูเร็ต (Biuret test)</strong> (เปลี่ยนจากสีฟ้าเป็นสีม่วง)</p>

    <!-- Real Image from Textbook: Peptide Bond Formation -->
    <figure class="bio-figure compact">
      <div class="bio-img-wrap">
        <img src="images/ch2/peptide-bond-formation.png" alt="การสร้างพันธะเพปไทด์ระหว่างกรดแอมิโนเกิดเป็นไดเพปไทด์ ไตรเพปไทด์ และพอลิเพปไทด์" loading="lazy" onerror="handleBioImgError(this)" />
      </div>
      <figcaption><strong>ภาพที่ 2.4 (รูป 2.22 ในหนังสือ):</strong> การเชื่อมต่อกันของกรดแอมิโนระหว่างหมู่คาร์บอกซิล (–COOH) กับหมู่แอมิโน (–NH<sub>2</sub>) ด้วยปฏิกิริยาดีไฮเดรชัน เกิดเป็นพันธะเพปไทด์ ได้สายพอลิเพปไทด์ที่มีปลาย N-terminus และปลาย C-terminus</figcaption>
    </figure>

    <!-- SVG Diagram: 4 Levels of Protein Structure -->
    <div class="svg-stage">
      <svg viewBox="0 0 760 182" width="100%" height="auto" style="min-width:600px; font-family:'IBM Plex Sans Thai',sans-serif;" role="img" aria-label="แผนผังโครงสร้างของโปรตีน 4 ระดับ">
        <rect x="4" y="4" width="752" height="174" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="380" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">ระดับโครงสร้างของโปรตีน 4 ระดับ (Levels of Protein Structure)</text>

        <g transform="translate(18,42)">
          <rect x="0" y="0" width="166" height="122" rx="10" fill="#dff4df" stroke="#288028" stroke-width="1.8"/>
          <text x="83" y="23" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1b5b1b">1. ปฐมภูมิ (Primary)</text>
          <circle cx="32" cy="48" r="7" fill="#16a34a"/><circle cx="54" cy="48" r="7" fill="#0284c7"/><circle cx="76" cy="48" r="7" fill="#d97706"/><circle cx="98" cy="48" r="7" fill="#dc2626"/><circle cx="120" cy="48" r="7" fill="#7c3aed"/><circle cx="142" cy="48" r="7" fill="#16a34a"/>
          <text x="83" y="75" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">ลำดับการเรียงกรดแอมิโน</text>
          <text x="83" y="91" text-anchor="middle" font-size="9.5" fill="#334155">ยึดด้วยพันธะเพปไทด์</text>
          <text x="83" y="107" text-anchor="middle" font-size="9.5" fill="#1b5b1b">(ไม่ถูกทำลายเมื่อ Denature)</text>
        </g>

        <path d="M187 103 L201 103" stroke="#288028" stroke-width="2"/><polygon points="203,103 196,99 196,107" fill="#288028"/>

        <g transform="translate(205,42)">
          <rect x="0" y="0" width="166" height="122" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
          <text x="83" y="23" text-anchor="middle" font-size="11.5" font-weight="700" fill="#075985">2. ทุติยภูมิ (Secondary)</text>
          <path d="M28 52 Q42 34, 56 52 T84 52 T112 52 T140 52" fill="none" stroke="#0284c7" stroke-width="3"/>
          <text x="83" y="75" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">α-helix หรือ β-pleated sheet</text>
          <text x="83" y="91" text-anchor="middle" font-size="9.5" fill="#334155">เกิดจากพันธะไฮโดรเจน</text>
          <text x="83" y="107" text-anchor="middle" font-size="9.5" fill="#075985">ระหว่างแกนหลักพอลิเพปไทด์</text>
        </g>

        <path d="M374 103 L388 103" stroke="#288028" stroke-width="2"/><polygon points="390,103 383,99 383,107" fill="#288028"/>

        <g transform="translate(392,42)">
          <rect x="0" y="0" width="166" height="122" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
          <text x="83" y="23" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">3. ตติยภูมิ (Tertiary)</text>
          <path d="M45 55 C35 32, 95 28, 85 52 C75 72, 128 64, 118 44" fill="none" stroke="#d97706" stroke-width="3.5"/>
          <text x="83" y="75" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">พับม้วนเป็นก้อน 3 มิติ (1 สาย)</text>
          <text x="83" y="91" text-anchor="middle" font-size="9.5" fill="#334155">แรงยึดระหว่างหมู่ R (H-bond,</text>
          <text x="83" y="107" text-anchor="middle" font-size="9.5" fill="#92400e">Ionic, พันธะไดซัลไฟด์ –S–S–)</text>
        </g>

        <path d="M561 103 L575 103" stroke="#288028" stroke-width="2"/><polygon points="577,103 570,99 570,107" fill="#288028"/>

        <g transform="translate(579,42)">
          <rect x="0" y="0" width="163" height="122" rx="10" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.8"/>
          <text x="81" y="23" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">4. จตุรภูมิ (Quaternary)</text>
          <circle cx="68" cy="44" r="11" fill="#7c3aed" fill-opacity="0.75"/><circle cx="92" cy="44" r="11" fill="#0284c7" fill-opacity="0.75"/>
          <circle cx="68" cy="59" r="11" fill="#0284c7" fill-opacity="0.75"/><circle cx="92" cy="59" r="11" fill="#7c3aed" fill-opacity="0.75"/>
          <text x="81" y="81" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">รวมตัว ≥ 2 สายพอลิเพปไทด์</text>
          <text x="81" y="97" text-anchor="middle" font-size="9.5" fill="#334155">เช่น ฮีโมโกลบิน (4 สาย)</text>
          <text x="81" y="111" text-anchor="middle" font-size="9.5" fill="#5b21b6">และคอลลาเจน (3 สาย)</text>
        </g>
      </svg>
    </div>

    <!-- Protein Functions Table (Table 2.3) -->
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:28%;">ประเภทโปรตีนตามหน้าที่ (ตาราง 2.3)</th>
            <th style="width:72%;">ตัวอย่างและหน้าที่สำคัญในสิ่งมีชีวิต</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. โปรตีนลำเลียง (Transport)</strong></td>
            <td>โปรตีนช่อง (Channel protein) และโปรตีนตัวพาที่เยื่อหุ้มเซลล์, ฮีโมโกลบินลำเลียง O<sub>2</sub> ในเลือด</td>
          </tr>
          <tr>
            <td><strong>2. เอนไซม์ (Enzyme)</strong></td>
            <td>เร่งปฏิกิริยาเคมี เช่น แลกเทสย่อยแล็กโทส, ดีเอ็นเอพอลิเมอเรสสังเคราะห์สาย DNA</td>
          </tr>
          <tr>
            <td><strong>3. โปรตีนโครงสร้าง (Structural)</strong></td>
            <td>ไฟโบรอิน (เส้นไหม/ใยแมงมุม), อีลาสติน (เอ็นยึดกระดูก), คอลลาเจน (เนื้อเยื่อเกี่ยวพัน), แอกทิน (กล้ามเนื้อ), เคราติน (ผม ขน เล็บ เกล็ดปลา เขาสัตว์)</td>
          </tr>
          <tr>
            <td><strong>4. โปรตีนสะสม (Storage)</strong></td>
            <td>เคซีน (Casein) ในน้ำนมมารดา, ไวเทลลิน (Vitelline) ในไข่แดง, อัลบูมินในไข่ขาว</td>
          </tr>
          <tr>
            <td><strong>5. โปรตีนภูมิคุ้มกัน (Defense)</strong></td>
            <td>แอนติบอดี (Antibody / Immunoglobulin) จับเชื้อโรค, ไลโซไซม์ (Lysozyme) ในน้ำตาย่อยผนังเซลล์แบคทีเรีย</td>
          </tr>
          <tr>
            <td><strong>6. โปรตีนตัวรับ (Receptor)</strong></td>
            <td>โปรตีนตัวรับบนเยื่อหุ้มเซลล์ประสาทรับสารสื่อประสาท (Neurotransmitter)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- NUCLEIC ACIDS: DNA vs RNA -->
    <h4 style="margin-top:18px; color:var(--primary-dark);">กรดนิวคลีอิก (Nucleic Acid) — DNA vs RNA</h4>
    <p>มอนอเมอร์คือ<strong>นิวคลีโอไทด์ (Nucleotide)</strong> ประกอบด้วย (1) น้ำตาลเพนโทส (2) ไนโตรจีนัสเบส และ (3) หมู่ฟอสเฟต เชื่อมต่อกันด้วย<strong>พันธะฟอสโฟไดเอสเทอร์ (Phosphodiester bond)</strong> ระหว่างหมู่ฟอสเฟตที่ C-5′ กับหมู่ –OH ที่ C-3′ (ทิศทาง 5′ → 3′)</p>

    <div class="grid-2">
      <div class="table-wrap" style="margin:0;">
        <table>
          <thead>
            <tr>
              <th style="width:28%;">ข้อเปรียบเทียบ</th>
              <th style="width:36%;">DNA</th>
              <th style="width:36%;">RNA</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>น้ำตาลเพนโทส</strong></td>
              <td><strong>ดีออกซีไรโบส</strong> (C-2′ เป็น –H)</td>
              <td><strong>ไรโบส</strong> (C-2′ เป็น –OH)</td>
            </tr>
            <tr>
              <td><strong>ไนโตรจีนัสเบส</strong></td>
              <td>Purine: <strong>A, G</strong><br>Pyrimidine: <strong>C, T (ไทมีน)</strong></td>
              <td>Purine: <strong>A, G</strong><br>Pyrimidine: <strong>C, U (ยูราซิล)</strong></td>
            </tr>
            <tr>
              <td><strong>โครงสร้างสาย</strong></td>
              <td>พอลินิวคลีโอไทด์ <strong>2 สายพันเป็นเกลียวคู่ (Double helix)</strong> สวนทางกัน (Antiparallel)</td>
              <td>พอลินิวคลีโอไทด์ <strong>1 สาย (Single strand)</strong> (mRNA, tRNA, rRNA)</td>
            </tr>
            <tr>
              <td><strong>การจับคู่เบส</strong></td>
              <td><strong>A = T</strong> (2 พันธะ H)<br><strong>G ≡ C</strong> (3 พันธะ H)</td>
              <td>ไม่จับคู่เป็นเกลียวคู่ถาวร (จับคู่ชั่วคราวกับ DNA/tRNA ด้วย A=U, G≡C)</td>
            </tr>
            <tr>
              <td><strong>หน้าที่หลัก</strong></td>
              <td>เก็บและถ่ายทอดข้อมูลทางพันธุกรรม</td>
              <td>ควบคุมการสังเคราะห์โปรตีน (Translation)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <figure class="bio-figure compact" style="margin:0;">
        <div class="bio-img-wrap">
          <img src="images/ch2/dna-double-helix.png" alt="โครงสร้างเกลียวคู่ของ DNA แสดงทิศทาง 5 ไพรม์ 3 ไพรม์ และการเข้าคู่เบส A-T และ G-C" loading="lazy" onerror="handleBioImgError(this)" />
        </div>
        <figcaption><strong>ภาพที่ 2.5 (รูป 2.33 ในหนังสือ):</strong> โครงสร้างเกลียวคู่ (Double helix) ของ DNA ประกอบด้วยแกนหลักน้ำตาลดีออกซีไรโบสสลับหมู่ฟอสเฟต 2 สายสวนทางกัน (5′→3′ และ 3′→5′) และขั้นบันไดคู่เบสสมภาค A–T และ G–C</figcaption>
      </figure>
    </div>
  </section>

  <!-- SECTION 2.4: CHEMICAL REACTIONS & ENZYMES -->
  <section class="card" id="sec-ch2-enzyme">
    <div class="section-title">
      <div class="section-num">2.4</div>
      <h3>ปฏิกิริยาเคมีในเซลล์และกลไกการทำงานของเอนไซม์</h3>
    </div>

    <div class="grid-2">
      <div class="mini-card">
        <h5>⚡ เมแทบอลิซึมและพลังงานของปฏิกิริยา</h5>
        <ul>
          <li><strong>แคแทบอลิซึม (Catabolism):</strong> สลายสารโมเลกุลใหญ่เป็นโมเลกุลเล็ก เป็น<strong>ปฏิกิริยาคายพลังงาน (Exergonic)</strong> (พลังงานผลิตภัณฑ์ &lt; สารตั้งต้น) เช่น การหายใจระดับเซลล์</li>
          <li><strong>แอแนบอลิซึม (Anabolism):</strong> สังเคราะห์สารโมเลกุลใหญ่จากโมเลกุลเล็ก เป็น<strong>ปฏิกิริยาดูดพลังงาน (Endergonic)</strong> (พลังงานผลิตภัณฑ์ &gt; สารตั้งต้น) เช่น การสังเคราะห์ด้วยแสง</li>
          <li><strong>พลังงานก่อกัมมันต์ (Activation Energy, E<sub>a</sub>):</strong> พลังงานขั้นต่ำที่สารตั้งต้นต้องใช้เพื่อเริ่มต้นปฏิกิริยา</li>
        </ul>
      </div>

      <div class="mini-card">
        <h5>🧬 สมบัติและองค์ประกอบของเอนไซม์ (Enzyme)</h5>
        <ul>
          <li><strong>ตัวเร่งปฏิกิริยาชีวภาพ:</strong> ส่วนใหญ่เป็นโปรตีน (ยกเว้น <strong>Ribozyme</strong> ที่เป็น RNA) ทำหน้าที่<strong>ลดพลังงานก่อกัมมันต์ (E<sub>a</sub>)</strong> โดยไม่ทำให้พลังงานสารตั้งต้น/ผลิตภัณฑ์ (ΔG) เปลี่ยนแปลง และไม่ถูกใช้หมดไป</li>
          <li><strong>ความจำเพาะเจาะจง:</strong> สารตั้งต้น (Substrate) เข้าจับกับ<strong>บริเวณเร่ง (Active site)</strong> แบบ <em>Induced-fit model</em> เกิดเป็น <strong>ES complex</strong> แล้วเปลี่ยนเป็นผลิตภัณฑ์</li>
          <li><strong>โคแฟกเตอร์ (Cofactor):</strong> สารที่ไม่ใช่โปรตีนที่ช่วยให้เอนไซม์ทำงานได้ แบ่งเป็นไอออนอนินทรีย์ (เช่น Fe<sup>2+</sup>, Mg<sup>2+</sup>, Zn<sup>2+</sup>) และสารอินทรีย์ที่เรียกว่า <strong>โคเอนไซม์ (Coenzyme)</strong> (เช่น วิตามินบี, NAD<sup>+</sup>, FAD)</li>
        </ul>
      </div>
    </div>

    <!-- SVG Diagram: Activation Energy & Enzyme Mechanism -->
    <div class="svg-stage">
      <svg viewBox="0 0 760 220" width="100%" height="auto" style="min-width:600px; font-family:'IBM Plex Sans Thai',sans-serif;" role="img" aria-label="กราฟพลังงานก่อกัมมันต์เมื่อมีและไม่มีเอนไซม์เทียบกับรูป 2.39">
        <rect x="4" y="4" width="752" height="212" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="220" y="25" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b5b1b">กราฟพลังงานก่อกัมมันต์ (Eₐ) (เทียบเคียงรูป 2.39)</text>

        <!-- Axes -->
        <line x1="55" y1="38" x2="55" y2="185" stroke="#64748b" stroke-width="1.6"/>
        <line x1="55" y1="185" x2="395" y2="185" stroke="#64748b" stroke-width="1.6"/>
        <text x="24" y="115" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155" transform="rotate(-90 24 115)">พลังงาน (Energy)</text>
        <text x="225" y="204" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">การดำเนินไปของปฏิกิริยา</text>

        <!-- Reactant & Product level lines -->
        <line x1="55" y1="112" x2="245" y2="112" stroke="#94a3b8" stroke-dasharray="3,3"/>
        <line x1="255" y1="164" x2="385" y2="164" stroke="#94a3b8" stroke-dasharray="3,3"/>
        <text x="92" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">สารตั้งต้น</text>
        <text x="345" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">สารผลิตภัณฑ์</text>

        <!-- Curve without enzyme (Red) -->
        <path d="M65 112 L115 112 C145 112, 165 44, 195 44 C225 44, 245 164, 285 164 L375 164" fill="none" stroke="#dc2626" stroke-width="2.5"/>
        <!-- Curve with enzyme (Blue) -->
        <path d="M65 112 L115 112 C145 112, 165 82, 195 82 C225 82, 245 164, 285 164 L375 164" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>

        <!-- Ea arrows -->
        <line x1="195" y1="46" x2="195" y2="110" stroke="#dc2626" stroke-width="1.8"/>
        <text x="275" y="54" font-size="10" font-weight="700" fill="#dc2626">• Eₐ เมื่อไม่มีเอนไซม์ (สูง)</text>
        <text x="275" y="72" font-size="10" font-weight="700" fill="#1d4ed8">• Eₐ เมื่อมีเอนไซม์ (ลดต่ำลง)</text>

        <!-- ΔG arrow -->
        <line x1="315" y1="114" x2="315" y2="162" stroke="#d97706" stroke-width="2"/>
        <text x="322" y="142" font-size="9.8" font-weight="700" fill="#b45309">ΔG คงเดิม</text>

        <!-- Right side: Enzyme Catalytic Cycle -->
        <line x1="415" y1="20" x2="415" y2="196" stroke="#e2e8f0" stroke-width="1.5"/>
        <text x="585" y="25" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b5b1b">วัฏจักรการทำงานของเอนไซม์</text>

        <rect x="435" y="42" width="135" height="44" rx="8" fill="#dff4df" stroke="#288028" stroke-width="1.6"/>
        <text x="502" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1b5b1b">1. E + S</text>
        <text x="502" y="77" text-anchor="middle" font-size="9.5" fill="#334155">จับจำเพาะที่ Active site</text>

        <path d="M574 64 L594 64" stroke="#288028" stroke-width="2"/><polygon points="597,64 590,60 590,68" fill="#288028"/>

        <rect x="600" y="42" width="138" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
        <text x="669" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">2. ES Complex</text>
        <text x="669" y="77" text-anchor="middle" font-size="9.5" fill="#78350f">Induced-fit ลดค่า Eₐ</text>

        <path d="M669 90 L669 114" stroke="#288028" stroke-width="2"/><polygon points="669,117 665,110 673,110" fill="#288028"/>

        <rect x="520" y="120" width="218" height="52" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
        <text x="629" y="141" text-anchor="middle" font-size="10.5" font-weight="700" fill="#075985">3. E + P (ปล่อยผลิตภัณฑ์)</text>
        <text x="629" y="158" text-anchor="middle" font-size="9.5" fill="#0c4a6e">เอนไซม์กลับคืนรูปเดิมและใช้ซ้ำได้อีก</text>

        <path d="M516 146 L485 146 L485 91" fill="none" stroke="#288028" stroke-width="1.8" stroke-dasharray="4,2"/>
        <polygon points="485,88 481,95 489,95" fill="#288028"/>
      </svg>
    </div>

    <div class="callout alevel">
      <span class="alevel-badge">จุดเน้น A-Level</span>
      <strong>แยกความต่างให้ขาด — ตัวยับยั้งเอนไซม์ (Enzyme Inhibitors) (รูป 2.44 ในหนังสือ):</strong>
      <ul style="margin-bottom:0;">
        <li><strong>ตัวยับยั้งแบบแข่งขัน (Competitive inhibitor):</strong> โครงสร้างคล้ายสารตั้งต้น แย่งจับที่ <strong>Active site</strong> โดยตรง → <strong>แก้ได้โดยเพิ่มความเข้มข้นสารตั้งต้น [S]</strong> ให้มากพอจนเอาชนะตัวยับยั้ง (อัตราสูงสุด $V_{\max}$ ยังคงเท่าเดิม)</li>
        <li><strong>ตัวยับยั้งแบบไม่แข่งขัน (Non-competitive inhibitor):</strong> จับที่บริเวณอื่นที่ไม่ใช่ Active site (<strong>Allosteric site</strong>) ทำให้รูปทรงของ Active site บิดเบี้ยว → <strong>เพิ่มความเข้มข้นสารตั้งต้น [S] ก็ไม่ช่วยให้กลับมาทำงานได้เต็มที่</strong> (ค่า $V_{\max}$ ลดลงถาวร)</li>
      </ul>
    </div>
  </section>

  <!-- SECTION 2.5: INTERACTIVE LAB 2 -->
  <section class="card" id="sec-ch2-lab">
    <div class="section-title">
      <div class="section-num">2.5</div>
      <h3>แล็บจำลอง: ปัจจัยที่มีผลต่อการทำงานของเอนไซม์และตัวยับยั้ง</h3>
    </div>

    <p>เลือกโหมดการทดลองด้านล่างและปรับค่าตัวแปรเพื่อสังเกตกราฟอัตราการเกิดปฏิกิริยาและภาวะการเสียสภาพธรรมชาติ (Denaturation) ของเอนไซม์:</p>

    <div class="sim-panel">
      <div class="tool-title">🧪 Interactive Lab 2: ห้องปฏิบัติการจลนพลศาสตร์เอนไซม์ (Enzyme Kinetics Simulator)</div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;" id="ch2LabTabs">
        <button class="btn-sm outline active" type="button" data-mode="ph" onclick="selectCh2LabMode('ph')">1. ผลของค่า pH (เพปซิน vs อะไมเลส vs ทริปซิน)</button>
        <button class="btn-sm outline" type="button" data-mode="temp" onclick="selectCh2LabMode('temp')">2. ผลของอุณหภูมิ (°C) &amp; Denaturation</button>
        <button class="btn-sm outline" type="button" data-mode="inhibitor" onclick="selectCh2LabMode('inhibitor')">3. ความเข้มข้นสารตั้งต้น [S] &amp; ตัวยับยั้ง</button>
      </div>

      <div class="svg-stage" id="ch2LabStage"></div>

      <div class="controls-grid-spacious" style="margin-bottom:12px;" id="ch2LabControls"></div>

      <div class="reading-box" id="ch2LabReading"></div>
    </div>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== INTERACTIVE LAB 2 ENGINE ====================
let activeCh2Mode = 'ph';
let ch2State = {
  ph: 7.0,
  temp: 37,
  subConc: 50,
  inhibitorType: 'none'
};

function gaussianRate(x, opt, sigma) {
  return Math.exp(-0.5 * Math.pow((x - opt) / sigma, 2)) * 100;
}

function selectCh2LabMode(mode) {
  activeCh2Mode = mode;
  document.querySelectorAll('#ch2LabTabs .btn-sm').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
  renderCh2Controls();
  updateCh2Lab();
}

function renderCh2Controls() {
  const ctrl = document.getElementById('ch2LabControls');
  if (!ctrl) return;

  if (activeCh2Mode === 'ph') {
    ctrl.innerHTML = `
      <div class="control-group">
        <div class="field" style="margin:0;">
          <label for="ch2PhSlider">ปรับค่าความเป็นกรด–เบสของสารละลาย (pH): <strong id="ch2PhVal">${ch2State.ph.toFixed(1)}</strong></label>
          <input type="range" id="ch2PhSlider" min="0" max="10" step="0.5" value="${ch2State.ph}" oninput="ch2State.ph = parseFloat(this.value); document.getElementById('ch2PhVal').textContent = ch2State.ph.toFixed(1); updateCh2Lab();" />
        </div>
      </div>
    `;
  } else if (activeCh2Mode === 'temp') {
    ctrl.innerHTML = `
      <div class="control-group">
        <div class="field" style="margin:0;">
          <label for="ch2TempSlider">ปรับอุณหภูมิของปฏิกิริยา (°C): <strong id="ch2TempVal">${ch2State.temp} °C</strong></label>
          <input type="range" id="ch2TempSlider" min="0" max="80" step="1" value="${ch2State.temp}" oninput="ch2State.temp = parseInt(this.value, 10); document.getElementById('ch2TempVal').textContent = ch2State.temp + ' °C'; updateCh2Lab();" />
        </div>
      </div>
    `;
  } else {
    ctrl.innerHTML = `
      <div class="control-group">
        <div class="field" style="margin:0;">
          <label for="ch2SubSlider">ความเข้มข้นสารตั้งต้น [S]: <strong id="ch2SubVal">${ch2State.subConc} mM</strong></label>
          <input type="range" id="ch2SubSlider" min="0" max="100" step="5" value="${ch2State.subConc}" oninput="ch2State.subConc = parseInt(this.value, 10); document.getElementById('ch2SubVal').textContent = ch2State.subConc + ' mM'; updateCh2Lab();" />
        </div>
      </div>
      <div class="control-group">
        <div class="field" style="margin:0;">
          <label for="ch2InhSelect">ชนิดของตัวยับยั้งเอนไซม์ (Inhibitor):</label>
          <select id="ch2InhSelect" onchange="ch2State.inhibitorType = this.value; updateCh2Lab();">
            <option value="none" ${ch2State.inhibitorType === 'none' ? 'selected' : ''}>ไม่มีตัวยับยั้ง (Normal Enzyme)</option>
            <option value="competitive" ${ch2State.inhibitorType === 'competitive' ? 'selected' : ''}>ตัวยับยั้งแบบแข่งขัน (Competitive Inhibitor)</option>
            <option value="noncompetitive" ${ch2State.inhibitorType === 'noncompetitive' ? 'selected' : ''}>ตัวยับยั้งแบบไม่แข่งขัน (Non-competitive Inhibitor)</option>
          </select>
        </div>
      </div>
    `;
  }
}

function updateCh2Lab() {
  const stage = document.getElementById('ch2LabStage');
  const reading = document.getElementById('ch2LabReading');
  if (!stage || !reading) return;

  if (activeCh2Mode === 'ph') {
    const ph = ch2State.ph;
    const pepsin = gaussianRate(ph, 2.0, 0.85);
    const amylase = gaussianRate(ph, 7.0, 1.05);
    const trypsin = gaussianRate(ph, 8.0, 1.05);

    const x0 = 85, xW = 600, y0 = 185, yH = 135;
    const toX = v => x0 + (v / 10) * xW;
    const toY = r => y0 - (r / 100) * yH;

    const buildPath = (opt, sig) => {
      let pts = [];
      for (let v = 0; v <= 10; v += 0.2) {
        pts.push(`${toX(v).toFixed(1)},${toY(gaussianRate(v, opt, sig)).toFixed(1)}`);
      }
      return 'M ' + pts.join(' L ');
    };

    const curX = toX(ph);
    stage.innerHTML = `
      <svg viewBox="0 0 740 220" width="100%" height="auto" style="min-width:560px; font-family:'IBM Plex Sans Thai',sans-serif;">
        <rect x="4" y="4" width="732" height="212" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="370" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">ผลของค่า pH ต่อประสิทธิภาพการทำงานของเอนไซม์ (เทียบเคียงรูป 2.47 หน้า 122)</text>
        <line x1="${x0}" y1="42" x2="${x0}" y2="${y0}" stroke="#64748b" stroke-width="1.6"/>
        <line x1="${x0}" y1="${y0}" x2="${x0 + xW}" y2="${y0}" stroke="#64748b" stroke-width="1.6"/>
        <text x="26" y="115" text-anchor="middle" font-size="11" font-weight="600" fill="#334155" transform="rotate(-90 26 115)">อัตราการเกิดปฏิกิริยา (%)</text>
        ${[0,1,2,3,4,5,6,7,8,9,10].map(v => `<text x="${toX(v)}" y="${y0 + 17}" text-anchor="middle" font-size="10.5" fill="#475569">${v}</text>`).join('')}
        <text x="385" y="213" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">ความเป็นกรด–เบส (pH)</text>

        <path d="${buildPath(2.0, 0.85)}" fill="none" stroke="#2563eb" stroke-width="2.6"/>
        <path d="${buildPath(7.0, 1.05)}" fill="none" stroke="#dc2626" stroke-width="2.6"/>
        <path d="${buildPath(8.0, 1.05)}" fill="none" stroke="#16a34a" stroke-width="2.6"/>

        <text x="${toX(2.0)}" y="44" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">เพปซิน (pH ~2)</text>
        <text x="${toX(6.6)}" y="44" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">อะไมเลส (pH ~7)</text>
        <text x="${toX(8.6)}" y="44" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">ทริปซิน (pH ~8)</text>

        <line x1="${curX}" y1="45" x2="${curX}" y2="${y0}" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4,3"/>
        <circle cx="${curX}" cy="${toY(pepsin)}" r="4.5" fill="#2563eb"/>
        <circle cx="${curX}" cy="${toY(amylase)}" r="4.5" fill="#dc2626"/>
        <circle cx="${curX}" cy="${toY(trypsin)}" r="4.5" fill="#16a34a"/>
      </svg>
    `;

    reading.innerHTML = `
      <div class="highlight">ค่า pH ปัจจุบัน = ${ph.toFixed(1)}</div>
      <div>• <strong>เพปซิน (ในกระเพาะอาหาร):</strong> ประสิทธิภาพ ${pepsin.toFixed(0)}% ${pepsin > 80 ? '<span class="highlight">(ใกล้ Optimum pH ~1.5–2)</span>' : pepsin < 10 ? '<span class="danger-txt">(เสียสภาพธรรมชาติ / ไม่ทำงาน)</span>' : ''}</div>
      <div>• <strong>อะไมเลส (ในน้ำลาย):</strong> ประสิทธิภาพ ${amylase.toFixed(0)}% ${amylase > 80 ? '<span class="highlight">(ใกล้ Optimum pH ~7)</span>' : amylase < 10 ? '<span class="danger-txt">(เสียสภาพธรรมชาติ / ไม่ทำงาน)</span>' : ''}</div>
      <div>• <strong>ทริปซิน (ในลำไส้เล็ก):</strong> ประสิทธิภาพ ${trypsin.toFixed(0)}% ${trypsin > 80 ? '<span class="highlight">(ใกล้ Optimum pH ~8)</span>' : trypsin < 10 ? '<span class="danger-txt">(เสียสภาพธรรมชาติ / ไม่ทำงาน)</span>' : ''}</div>
      <div class="sub">💡 หลักการ: การเปลี่ยนค่า pH รบกวนประจุของหมู่ R ในกรดแอมิโน ทำให้แรงยึดเหนี่ยวโครงสร้าง 3 มิติและรูปร่าง Active site เปลี่ยนไป</div>
    `;
  } else if (activeCh2Mode === 'temp') {
    const t = ch2State.temp;
    const humanRate = t <= 37 ? (t / 37) * 95 + 5 : Math.max(0, 100 * Math.exp(-0.5 * Math.pow((t - 37) / 6.5, 2)));
    const x0 = 85, xW = 600, y0 = 185, yH = 135;
    const toX = v => x0 + (v / 80) * xW;
    const toY = r => y0 - (r / 100) * yH;

    let pts = [];
    for (let v = 0; v <= 80; v += 1) {
      const r = v <= 37 ? (v / 37) * 95 + 5 : Math.max(0, 100 * Math.exp(-0.5 * Math.pow((v - 37) / 6.5, 2)));
      pts.push(`${toX(v).toFixed(1)},${toY(r).toFixed(1)}`);
    }

    const curX = toX(t);
    stage.innerHTML = `
      <svg viewBox="0 0 740 220" width="100%" height="auto" style="min-width:560px; font-family:'IBM Plex Sans Thai',sans-serif;">
        <rect x="4" y="4" width="732" height="212" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="370" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">ผลของอุณหภูมิต่อการทำงานของเอนไซม์ในร่างกายมนุษย์ (Optimum ~37 °C)</text>
        <line x1="${x0}" y1="42" x2="${x0}" y2="${y0}" stroke="#64748b" stroke-width="1.6"/>
        <line x1="${x0}" y1="${y0}" x2="${x0 + xW}" y2="${y0}" stroke="#64748b" stroke-width="1.6"/>
        <text x="26" y="115" text-anchor="middle" font-size="11" font-weight="600" fill="#334155" transform="rotate(-90 26 115)">อัตราการเกิดปฏิกิริยา (%)</text>
        ${[0,10,20,30,37,50,60,70,80].map(v => `<text x="${toX(v)}" y="${y0 + 17}" text-anchor="middle" font-size="10.5" fill="#475569">${v}°</text>`).join('')}
        <text x="385" y="213" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">อุณหภูมิ (°C)</text>

        <rect x="${toX(45)}" y="45" width="${toX(80) - toX(45)}" height="${y0 - 45}" fill="#fef2f2" opacity="0.65"/>
        <text x="${toX(62)}" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">ช่วง Denaturation (เสียสภาพธรรมชาติ)</text>

        <path d="M ${pts.join(' L ')}" fill="none" stroke="#288028" stroke-width="2.8"/>
        <line x1="${curX}" y1="45" x2="${curX}" y2="${y0}" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4,3"/>
        <circle cx="${curX}" cy="${toY(humanRate)}" r="5" fill="#1b5b1b"/>
      </svg>
    `;

    let statusText = '';
    if (t < 20) statusText = '<span class="warn-txt">อุณหภูมิต่ำ:</span> โมเลกุลเคลื่อนที่ช้า ปฏิกิริยาเกิดช้า แต่เอนไซม์<strong>ยังไม่เสียสภาพธรรมชาติ</strong> (เมื่ออุ่นขึ้นจะกลับมาทำงานได้)';
    else if (t <= 40) statusText = '<span class="highlight">ช่วงอุณหภูมิเหมาะสม (Optimum):</span> อัตราการชนกันของเอนไซม์และสารตั้งต้นสูง โดยโครงสร้าง 3 มิติยังสมบูรณ์';
    else statusText = '<span class="danger-txt">อุณหภูมิสูงเกินไป (Denaturation):</span> พลังงานความร้อนทำลายพันธะไฮโดรเจนและแรงยึดเหนี่ยว 3 มิติ Active site เสียรูปอย่างถาวร';

    reading.innerHTML = `
      <div class="highlight">อุณหภูมิ = ${t} °C • ประสิทธิภาพเอนไซม์ = ${humanRate.toFixed(0)}%</div>
      <div>${statusText}</div>
      <div class="sub">💡 หมายเหตุ A-Level: แบคทีเรียในน้ำพุร้อน (เช่น <em>Thermus aquaticus</em> ที่ให้เอนไซม์ <em>Taq</em> polymerase ใน PCR) มี Optimum temperature สูงถึง ~72–75 °C</div>
    `;
  } else {
    const s = ch2State.subConc;
    const inh = ch2State.inhibitorType;
    const x0 = 85, xW = 600, y0 = 185, yH = 135;
    const toX = v => x0 + (v / 100) * xW;
    const toY = r => y0 - (r / 100) * yH;

    const rateNormal = v => (100 * v) / (15 + v);
    const rateComp = v => (100 * v) / (45 + v);
    const rateNonComp = v => (52 * v) / (15 + v);

    const buildCurve = fn => {
      let pts = [];
      for (let v = 0; v <= 100; v += 2) {
        pts.push(`${toX(v).toFixed(1)},${toY(fn(v)).toFixed(1)}`);
      }
      return 'M ' + pts.join(' L ');
    };

    const curRate = inh === 'none' ? rateNormal(s) : inh === 'competitive' ? rateComp(s) : rateNonComp(s);
    const curX = toX(s);

    stage.innerHTML = `
      <svg viewBox="0 0 740 220" width="100%" height="auto" style="min-width:560px; font-family:'IBM Plex Sans Thai',sans-serif;">
        <rect x="4" y="4" width="732" height="212" rx="10" fill="#ffffff" stroke="#d7e7d7"/>
        <text x="370" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5b1b">ผลของความเข้มข้นสารตั้งต้น [S] และตัวยับยั้งเอนไซม์ต่ออัตราการเกิดปฏิกิริยา</text>
        <line x1="${x0}" y1="42" x2="${x0}" y2="${y0}" stroke="#64748b" stroke-width="1.6"/>
        <line x1="${x0}" y1="${y0}" x2="${x0 + xW}" y2="${y0}" stroke="#64748b" stroke-width="1.6"/>
        <text x="26" y="115" text-anchor="middle" font-size="11" font-weight="600" fill="#334155" transform="rotate(-90 26 115)">อัตราการเกิดปฏิกิริยา</text>
        <text x="385" y="213" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">ความเข้มข้นของสารตั้งต้น [S] (mM)</text>

        <path d="${buildCurve(rateNormal)}" fill="none" stroke="#16a34a" stroke-width="2.6"/>
        <path d="${buildCurve(rateComp)}" fill="none" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6,3"/>
        <path d="${buildCurve(rateNonComp)}" fill="none" stroke="#dc2626" stroke-width="2.5"/>

        <text x="675" y="${toY(rateNormal(100)) - 6}" text-anchor="end" font-size="10" font-weight="700" fill="#15803d">ไม่มีตัวยับยั้ง (Vₘₐₓ ปกติ)</text>
        <text x="675" y="${toY(rateComp(100)) + 14}" text-anchor="end" font-size="10" font-weight="700" fill="#b45309">แบบแข่งขัน (เพิ่ม [S] เข้าใกล้ Vₘₐₓ เดิม)</text>
        <text x="675" y="${toY(rateNonComp(100)) - 6}" text-anchor="end" font-size="10" font-weight="700" fill="#b91c1c">แบบไม่แข่งขัน (Vₘₐₓ ลดลงถาวร)</text>

        <line x1="${curX}" y1="45" x2="${curX}" y2="${y0}" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4,3"/>
        <circle cx="${curX}" cy="${toY(curRate)}" r="5" fill="#0f172a"/>
      </svg>
    `;

    const inhDesc = inh === 'none'
      ? 'ไม่มีตัวยับยั้ง: เมื่อเพิ่ม [S] อัตราปฏิกิริยาจะเพิ่มขึ้นอย่างรวดเร็วแล้วเริ่มคงที่เมื่อถึงจุดอิ่มตัวของเอนไซม์ (Active site เต็มทุกโมเลกุล)'
      : inh === 'competitive'
      ? 'ตัวยับยั้งแบบแข่งขัน (Competitive): แย่งจับที่ Active site โดยตรง หากเพิ่มความเข้มข้น [S] ให้สูงมาก สารตั้งต้นจะแย่งจับชนะและทำให้อัตราปฏิกิริยากลับเข้าใกล้ค่าสูงสุดเดิมได้'
      : 'ตัวยับยั้งแบบไม่แข่งขัน (Non-competitive): จับที่ Allosteric site ทำให้ Active site เปลี่ยนรูปร่าง แม้จะเพิ่ม [S] จนเต็มที่ อัตราสูงสุด (Vₘₐₓ) ก็ยังคงต่ำกว่าปกติ';

    reading.innerHTML = `
      <div class="highlight">[S] = ${s} mM • อัตราการเกิดปฏิกิริยาสัมพัทธ์ = ${curRate.toFixed(1)}%</div>
      <div>${inhDesc}</div>
    `;
  }
}

function initChapter2() {
  selectCh2LabMode('ph');
}

registerChapter({
  id: 'ch2',
  subNavHtml: CH2_SUBNAV_HTML,
  contentHtml: CH2_HTML,
  init: initChapter2
});
