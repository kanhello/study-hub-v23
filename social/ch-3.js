// ==================== CHAPTER 3: เศรษฐศาสตร์ (A-LEVEL) ====================
const CH3_SUBNAV_HTML = `
<nav class="sub-nav" id="sub-ch3">
  <a href="#sec-ch3-1" onclick="closeSidebarMobile()">3.1 เศรษฐศาสตร์เบื้องต้น</a>
  <a href="#sec-ch3-2" onclick="closeSidebarMobile()">3.2 ระบบเศรษฐกิจในโลกปัจจุบัน</a>
  <a href="#sec-ch3-3" onclick="closeSidebarMobile()">3.3 เศรษฐกิจพอเพียงกับการพัฒนาเศรษฐกิจไทย</a>
  <a href="#sec-ch3-4" onclick="closeSidebarMobile()">3.4 สหกรณ์และการรวมกลุ่มพัฒนาชุมชน</a>
  <a href="#sec-ch3-5" onclick="closeSidebarMobile()">3.5 นโยบายการเงินและการคลัง</a>
  <a href="#sec-ch3-6" onclick="closeSidebarMobile()">3.6 เศรษฐกิจระหว่างประเทศ</a>
</nav>
`;

const CH3_HTML = `
<div id="view-ch3" class="chapter-view">
  <section class="hero">
    <span class="hero-tag">สาระที่ 3 • สังคมศึกษา ม.ปลาย (A-Level)</span>
    <h2>บทที่ 3: เศรษฐศาสตร์</h2>
    <p>สรุปเนื้อหาอย่างละเอียดครบทั้ง 6 หัวข้อใหญ่ ตั้งแต่พื้นฐานทางเศรษฐศาสตร์ กลไกราคา เส้นอุปสงค์–อุปทานและการเลื่อนเส้น (พร้อมเครื่องมือจำลองกราฟโต้ตอบ) กฎหมายแรงงาน เศรษฐกิจพอเพียง สหกรณ์ นโยบายการเงินและการคลัง ไปจนถึงเศรษฐกิจระหว่างประเทศ</p>
    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:14px;">
      <button class="btn-sm" type="button" style="background:#0f172a; color:#6ee7b7;" onclick="toggleAllFolds('view-ch3', true)">📂 เปิดกล่องเนื้อหาทั้งหมด</button>
      <button class="btn-sm" type="button" style="background:rgba(255,255,255,0.2); color:#fff;" onclick="toggleAllFolds('view-ch3', false)">📁 พับเก็บกล่องเนื้อหาทั้งหมด</button>
    </div>
  </section>

  <!-- ==================== 3.1 เศรษฐศาสตร์เบื้องต้น ==================== -->
  <section class="card" id="sec-ch3-1">
    <div class="section-title">
      <div class="section-num">3.1</div>
      <h3>เศรษฐศาสตร์เบื้องต้น</h3>
    </div>
    <p><strong>เศรษฐศาสตร์ (Economics)</strong> คือ สังคมศาสตร์แขนงหนึ่งที่ศึกษาเกี่ยวกับการจัดสรรทรัพยากรที่มีอยู่อย่างจำกัด เพื่อนำไปผลิตสินค้าและบริการตอบสนองความต้องการของมนุษย์ที่มีอยู่อย่างไม่จำกัดให้เกิดประสิทธิภาพและประโยชน์สูงสุด (บิดาแห่งวิชาเศรษฐศาสตร์คือ <strong>อดัม สมิธ (Adam Smith)</strong> ผู้แต่งหนังสือ <em>The Wealth of Nations</em>)</p>

    <details class="fold-box" open>
      <summary>3.1.1 ความหมาย แขนงวิชา และความสำคัญของวิชาเศรษฐศาสตร์</summary>
      <div class="fold-body">
        <details class="fold-sub" open>
          <summary>1) แขนงของวิชาเศรษฐศาสตร์ (จุลภาค vs มหภาค)</summary>
          <div class="fold-body">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>เกณฑ์เปรียบเทียบ</th>
                    <th>เศรษฐศาสตร์จุลภาค (Microeconomics)</th>
                    <th>เศรษฐศาสตร์มหภาค (Macroeconomics)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>ขอบเขตการศึกษา</strong></td>
                    <td>ศึกษาพฤติกรรมทางเศรษฐกิจของหน่วยย่อย ๆ เช่น ผู้บริโภคแต่ละคน ครัวเรือน หน่วยธุรกิจ/ผู้ผลิตแต่ละราย</td>
                    <td>ศึกษาภาพรวมเศรษฐกิจของทั้งประเทศหรือระดับโลก เป็นผลรวมของกิจกรรมทางเศรษฐกิจทั้งหมด</td>
                  </tr>
                  <tr>
                    <td><strong>หัวข้อสำคัญ</strong></td>
                    <td>อุปสงค์–อุปทาน กลไกราคา โครงสร้างตลาด ทฤษฎีผู้บริโภค ต้นทุนการผลิต การกำหนดค่าจ้างและราคาปัจจัยการผลิต</td>
                    <td>รายได้ประชาชาติ (GDP/GNP) เงินเฟ้อ–เงินฝืด การว่างงาน นโยบายการเงิน นโยบายการคลัง การค้าระหว่างประเทศ</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>

        <details class="fold-sub">
          <summary>2) เศรษฐศาสตร์ตามความเป็นจริง vs เศรษฐศาสตร์ตามควรจะเป็น</summary>
          <div class="fold-body">
            <ul>
              <li><strong>เศรษฐศาสตร์ตามความเป็นจริง (Positive Economics):</strong> อธิบายข้อเท็จจริงและเหตุ–ผลทางเศรษฐกิจอย่างเป็นกลาง พิสูจน์ได้ด้วยข้อมูล ไม่ใส่ค่านิยมส่วนตัว เช่น <em>"หากขึ้นภาษีน้ำมัน ราคาน้ำมันขายปลีกจะสูงขึ้น"</em></li>
              <li><strong>เศรษฐศาสตร์ตามควรจะเป็น (Normative Economics):</strong> การเสนอแนะหรือตัดสินใจเชิงนโยบายโดยอาศัยค่านิยมและจริยธรรมว่าอะไรดีหรือควรทำ เช่น <em>"รัฐบาลควรเก็บภาษีคนรวยเพิ่มเพื่อนำไปช่วยเหลือผู้มีรายได้น้อย"</em></li>
            </ul>
          </div>
        </details>
      </div>
    </details>

    <details class="fold-box">
      <summary>3.1.2 ความขาดแคลน การเลือก ต้นทุนค่าเสียโอกาส และปัญหาพื้นฐานทางเศรษฐกิจ</summary>
      <div class="fold-body">
        <ul>
          <li><strong>ความขาดแคลน (Scarcity):</strong> หัวใจสำคัญที่ทำให้เกิดวิชาเศรษฐศาสตร์ เกิดจาก <em>ทรัพยากรมีจำกัด</em> แต่ <em>ความต้องการของมนุษย์มีไม่จำกัด</em> (แม้แต่มหาเศรษฐีก็ยังเผชิญความขาดแคลนด้านเวลา)</li>
          <li><strong>การเลือก (Choice) และ ต้นทุนค่าเสียโอกาส (Opportunity Cost):</strong> เมื่อเกิดความขาดแคลน มนุษย์จึงต้องตัดสินใจเลือกทางเลือกที่ดีที่สุด ทำให้ต้องสละทางเลือกอื่นไป มูลค่าของ <strong>ทางเลือกที่ดีที่สุดลำดับถัดไปที่ต้องสละไป</strong> เรียกว่า <strong>ต้นทุนค่าเสียโอกาส</strong> เช่น เลือกเอาเงิน 10,000 บาทไปซื้อโทรศัพท์แทนการฝากธนาคารที่ได้ดอกเบี้ย 200 บาท ต้นทุนค่าเสียโอกาสคือดอกเบี้ย 200 บาทนั้น</li>
          <li><strong>ปัญหาพื้นฐานทางเศรษฐกิจ 3 ประการ (3 Basic Economic Problems):</strong>
            <ol>
              <li><strong>ผลิตอะไร (What):</strong> จะนำทรัพยากรที่มีจำกัดไปผลิตสินค้าและบริการชนิดใด และจำนวนเท่าใดจึงจะตรงความต้องการของสังคม</li>
              <li><strong>ผลิตอย่างไร (How):</strong> จะเลือกใช้เทคนิคการผลิตและสัดส่วนปัจจัยการผลิตแบบใด (เน้นแรงงานมาก หรือเน้นเครื่องจักรเทคโนโลยีมาก) เพื่อให้ต้นทุนต่ำและคุ้มค่าที่สุด</li>
              <li><strong>ผลิตเพื่อใคร (For Whom):</strong> จะกระจายสินค้าและบริการที่ผลิตได้ไปยังประชากรกลุ่มใดบ้างตามกำลังซื้อและสวัสดิการสังคม</li>
            </ol>
          </li>
        </ul>
      </div>
    </details>

    <details class="fold-box">
      <summary>3.1.3 ปัจจัยการผลิต และ เศรษฐศาสตร์กับการใช้ชีวิตประจำวัน</summary>
      <div class="fold-body">
        <details class="fold-sub" open>
          <summary>1) ปัจจัยการผลิต 4 ประการ (Factors of Production) และผลตอบแทน</summary>
          <div class="fold-body">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ปัจจัยการผลิต</th>
                    <th>ความหมายและขอบเขต</th>
                    <th>ผลตอบแทน</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1. ที่ดิน (Land)</strong></td>
                    <td>พื้นดินและทรัพยากรธรรมชาติทั้งหมดทั้งบนดิน ใต้ดิน ในน้ำ และในอากาศ เช่น ป่าไม้ แร่ธาตุ น้ำมัน แหล่งน้ำ</td>
                    <td><strong>ค่าเช่า (Rent)</strong></td>
                  </tr>
                  <tr>
                    <td><strong>2. แรงงาน (Labor)</strong></td>
                    <td>กำลังกาย กำลังความคิด ความรู้ และทักษะของมนุษย์ที่ทุ่มเทในการผลิตสินค้าและบริการ</td>
                    <td><strong>ค่าจ้าง / เงินเดือน (Wage)</strong></td>
                  </tr>
                  <tr>
                    <td><strong>3. ทุน (Capital)</strong></td>
                    <td>สิ่งที่มนุษย์สร้างขึ้นเพื่อใช้ทุ่นแรงและเพิ่มประสิทธิภาพในการผลิต เช่น เครื่องจักร โรงงาน อาคาร เครื่องมือ (<em>ไม่รวมเงินสด</em> เพราะเงินเป็นเพียงสื่อกลางแลกเปลี่ยน)</td>
                    <td><strong>ดอกเบี้ย (Interest)</strong></td>
                  </tr>
                  <tr>
                    <td><strong>4. ผู้ประกอบการ (Entrepreneur)</strong></td>
                    <td>ผู้รวบรวมที่ดิน แรงงาน และทุนมาดำเนินธุรกิจ ตัดสินใจบริหารจัดการ และกล้ารับความเสี่ยงทางธุรกิจ</td>
                    <td><strong>กำไร (Profit)</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>

        <details class="fold-sub">
          <summary>2) เศรษฐศาสตร์กับการใช้ชีวิตประจำวัน (ผู้บริโภค ผู้ผลิต รัฐบาล และวงจรเศรษฐกิจ)</summary>
          <div class="fold-body">
            <ul>
              <li><strong>บทบาทของผู้บริโภค (ครัวเรือน):</strong> เป็นเจ้าของปัจจัยการผลิต (ขายแรงงาน/ให้เช่าที่ดิน) เพื่อรับรายได้ แล้วนำรายได้ไปจับจ่ายซื้อสินค้าเพื่อสร้าง <strong>อรรถประโยชน์ (Utility)</strong> หรือความพอใจสูงสุดภายใต้งบประมาณที่จำกัด รวมถึงแบ่งเงินไป <strong>ออม (Saving)</strong></li>
              <li><strong>บทบาทของผู้ผลิต (หน่วยธุรกิจ):</strong> ซื้อปัจจัยการผลิตมาแปรรูปเป็นสินค้าและบริการ โดยมีเป้าหมายเพื่อ <strong>กำไรสูงสุด (Maximum Profit = รายรับรวม − ต้นทุนรวม)</strong> ควบคู่ความรับผิดชอบต่อสังคมและสิ่งแวดล้อม</li>
              <li><strong>บทบาทของรัฐบาล:</strong> จัดหาสินค้าสาธารณะ (ถนน ไฟฟ้า ประปา ความมั่นคง) เก็บภาษี กระจายรายได้ และรักษาเสถียรภาพทางเศรษฐกิจ</li>
              <li><strong>ความแตกต่างระหว่าง "สินค้าเสรี" กับ "เศรษฐทรัพย์":</strong> <em>สินค้าเสรี (Free Goods)</em> มีไม่จำกัด ไม่มีต้นทุน ไม่ต้องจ่ายเงินซื้อ เช่น อากาศ แสงแดด น้ำฝนตามธรรมชาติ • <em>เศรษฐทรัพย์ (Economic Goods)</em> มีจำกัด มีต้นทุนการผลิต และมีราคา เช่น อาหาร เสื้อผ้า โทรศัพท์</li>
            </ul>
          </div>
        </details>
      </div>
    </details>
  </section>

  <!-- ==================== 3.2 ระบบเศรษฐกิจในโลกปัจจุบัน ==================== -->
  <section class="card" id="sec-ch3-2">
    <div class="section-title">
      <div class="section-num">3.2</div>
      <h3>ระบบเศรษฐกิจในโลกปัจจุบัน</h3>
    </div>

    <details class="fold-box" open>
      <summary>3.2.1 ระบบเศรษฐกิจหลักของโลก 3 ระบบ</summary>
      <div class="fold-body">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ระบบเศรษฐกิจ</th>
                <th>ลักษณะสำคัญและกลไกตัดสินใจ</th>
                <th>ข้อดี</th>
                <th>ข้อเสีย</th>
                <th>ตัวอย่างประเทศ</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. ระบบทุนนิยม / เสรีนิยม<br>(Capitalism)</strong></td>
                <td>เอกชนมีกรรมสิทธิ์ในทรัพย์สินและปัจจัยการผลิต มีเสรีภาพในการแข่งขัน ใช้ <strong>กลไกราคา</strong> ตัดสินปัญหาพื้นฐาน รัฐแทรกแซงน้อยที่สุด</td>
                <td>เกิดแรงจูงใจในการทำงาน พัฒนานวัตกรรมและประสิทธิภาพการผลิตสูง ผู้บริโภคมีทางเลือกมาก</td>
                <td>เกิดความเหลื่อมล้ำทางรายได้สูง เกิดการผูกขาดได้ง่าย ทรัพยากรถูกใช้สิ้นเปลือง</td>
                <td>สหรัฐอเมริกา ญี่ปุ่น สหราชอาณาจักร สิงคโปร์ (ในเชิงแนวคิดต้นแบบ)</td>
              </tr>
              <tr>
                <td><strong>2. ระบบสังคมนิยม<br>(Socialism / Command)</strong></td>
                <td>รัฐเป็นเจ้าของปัจจัยการผลิตหลัก ใช้ <strong>การวางแผนจากส่วนกลาง</strong> กำหนดการผลิตและการปันส่วน เน้นสวัสดิการและความเท่าเทียม</td>
                <td>ลดช่องว่างความเหลื่อมล้ำ ประชาชนได้รับสวัสดิการพื้นฐานทั่วถึง ไม่เกิดการผูกขาดโดยเอกชน</td>
                <td>ขาดแรงจูงใจในการทำงานและสร้างนวัตกรรม สินค้าขาดความหลากหลายและอาจขาดแคลน</td>
                <td>เกาหลีเหนือ คิวบา (อดีตสหภาพโซเวียต)</td>
              </tr>
              <tr>
                <td><strong>3. ระบบเศรษฐกิจแบบผสม<br>(Mixed Economy)</strong></td>
                <td>ผสมผสานข้อดีของทุนนิยมและสังคมนิยม เอกชนมีเสรีภาพและใช้กลไกราคาเป็นหลัก แต่รัฐเข้าแทรกแซงและดูแลกิจการสาธารณูปโภคสำคัญ</td>
                <td>มีประสิทธิภาพทางเศรษฐกิจควบคู่ความเป็นธรรมทางสังคม รัฐช่วยพยุงเศรษฐกิจยามวิกฤต</td>
                <td>หากรัฐแทรกแซงมากเกินไปอาจบิดเบือนกลไกตลาดหรือเกิดการทุจริตในรัฐวิสาหกิจ</td>
                <td><strong>ไทย</strong> เยอรมนี ฝรั่งเศส สวีเดน มาเลเซีย</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </details>

    <details class="fold-box">
      <summary>3.2.2 ตลาดในระบบเศรษฐกิจ (Market Structures)</summary>
      <div class="fold-body">
        <p><strong>ตลาด (Market)</strong> ในทางเศรษฐศาสตร์ หมายถึง กิจกรรมหรือกลไกการติดต่อซื้อขายแลกเปลี่ยนสินค้าและบริการระหว่างผู้ซื้อกับผู้ขาย โดยไม่จำเป็นต้องมีสถานที่ตั้งทางกายภาพ (เช่น ตลาดออนไลน์ ตลาดหุ้น) แบ่งตามระดับการแข่งขันได้ 4 ประเภทหลัก:</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ประเภทตลาด</th>
                <th>จำนวนผู้ขาย</th>
                <th>ลักษณะสินค้า</th>
                <th>การเข้า–ออกตลาด &amp; การกำหนดราคา</th>
                <th>ตัวอย่าง</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. ตลาดแข่งขันสมบูรณ์<br>(Perfect Competition)</strong></td>
                <td>มากรายที่สุด</td>
                <td>เหมือนกันทุกประการ (Homogeneous) ใช้แทนกันได้สมบูรณ์</td>
                <td>เข้า–ออกเสรี • ผู้ขายเป็น <strong>ผู้รับราคา (Price Taker)</strong> กำหนดราคาเองไม่ได้</td>
                <td>ตลาดสินค้าเกษตรพื้นฐาน (ข้าวเปลือก ข้าวโพด ยางพาราแผ่นดิบ)</td>
              </tr>
              <tr>
                <td><strong>2. ตลาดกึ่งแข่งขันกึ่งผูกขาด<br>(Monopolistic Competition)</strong></td>
                <td>มากราย</td>
                <td>คล้ายกันแต่สร้าง <strong>ความแตกต่าง</strong> (ยี่ห้อ บรรจุภัณฑ์ รสชาติ)</td>
                <td>เข้า–ออกค่อนข้างเสรี • ผู้ขายกำหนดราคาได้บ้างตามความภักดีในตราสินค้า</td>
                <td>ร้านอาหาร เสื้อผ้าแฟชั่น เครื่องสำอาง สบู่ ยาสีฟัน</td>
              </tr>
              <tr>
                <td><strong>3. ตลาดผู้ขายน้อยราย<br>(Oligopoly)</strong></td>
                <td>น้อยราย (ประมาณ 2–10 รายครองตลาด)</td>
                <td>เหมือนกันหรือแตกต่างกันก็ได้</td>
                <td>เข้าสู่ตลาดยาก (ใช้ทุน/เทคโนโลยีสูง) • ราคาผันแปรตามคู่แข่ง มีการแข่งขันด้านโฆษณาสูง</td>
                <td>เครือข่ายโทรศัพท์มือถือ น้ำอัดลม ปูนซีเมนต์ สถานีบริการน้ำมัน</td>
              </tr>
              <tr>
                <td><strong>4. ตลาดผูกขาดแท้จริง<br>(Pure Monopoly)</strong></td>
                <td><strong>รายเดียว</strong></td>
                <td>ไม่มีสินค้าอื่นทดแทนได้ใกล้เคียง</td>
                <td>ปิดกั้นคู่แข่งสมบูรณ์ • ผู้ขายเป็น <strong>ผู้กำหนดราคา (Price Maker)</strong></td>
                <td>การไฟฟ้า (กฟน./กฟภ.) การประปา สลากกินแบ่งรัฐบาล</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </details>

    <details class="fold-box" open>
      <summary>3.2.3 กลไกราคา เส้นอุปสงค์–เส้นอุปทาน การเลื่อนเส้น ดุลยภาพ และการแทรกแซงราคา</summary>
      <div class="fold-body">
        <details class="fold-sub" open>
          <summary>1) ความหมาย กฎ และลักษณะของ "เส้นอุปสงค์ (D)" และ "เส้นอุปทาน (S)"</summary>
          <div class="fold-body">
            <p>ในกราฟทางเศรษฐศาสตร์ แกนตั้ง (แกน Y) คือ <strong>ระดับราคา (Price: P)</strong> และแกนนอน (แกน X) คือ <strong>ปริมาณสินค้า (Quantity: Q)</strong></p>

            <div class="grid-2">
              <div class="mini-card">
                <h5>เส้นอุปสงค์ (Demand Curve: D) — ฝั่งผู้ซื้อ</h5>
                <svg viewBox="0 0 320 205" style="width:100%; max-width:320px; display:block; margin:6px auto 10px; background:#fff; border:1px solid #e2e8f0; border-radius:10px;">
                  <line x1="45" y1="20" x2="45" y2="170" stroke="#334155" stroke-width="2"/>
                  <line x1="45" y1="170" x2="295" y2="170" stroke="#334155" stroke-width="2"/>
                  <text x="16" y="25" font-size="12" font-weight="700" fill="#0f172a">ราคา (P)</text>
                  <text x="240" y="192" font-size="12" font-weight="700" fill="#0f172a">ปริมาณ (Q)</text>
                  <line x1="75" y1="38" x2="260" y2="150" stroke="#e11d48" stroke-width="3.2" stroke-linecap="round"/>
                  <text x="264" y="154" font-size="14" font-weight="700" fill="#e11d48">D</text>
                  <line x1="45" y1="62" x2="115" y2="62" stroke="#94a3b8" stroke-dasharray="4,3"/>
                  <line x1="115" y1="62" x2="115" y2="170" stroke="#94a3b8" stroke-dasharray="4,3"/>
                  <circle cx="115" cy="62" r="4.5" fill="#be123c"/>
                  <text x="122" y="58" font-size="11" font-weight="700" fill="#be123c">A (P สูง, Qd น้อย)</text>
                  <text x="22" y="66" font-size="11" fill="#334155">P₁</text>
                  <text x="108" y="185" font-size="11" fill="#334155">Q₁</text>

                  <line x1="45" y1="122" x2="214" y2="122" stroke="#94a3b8" stroke-dasharray="4,3"/>
                  <line x1="214" y1="122" x2="214" y2="170" stroke="#94a3b8" stroke-dasharray="4,3"/>
                  <circle cx="214" cy="122" r="4.5" fill="#be123c"/>
                  <text x="172" y="110" font-size="11" font-weight="700" fill="#be123c">B (P ต่ำ, Qd มาก)</text>
                  <text x="22" y="126" font-size="11" fill="#334155">P₂</text>
                  <text x="207" y="185" font-size="11" fill="#334155">Q₂</text>
                </svg>
                <ul>
                  <li><strong>ลักษณะเส้น:</strong> <strong>ลาดลงจากซ้ายไปขวา (Downward Sloping)</strong> มีความชันเป็นลบ</li>
                  <li><strong>กฎของอุปสงค์:</strong> ราคา (P) กับปริมาณเสนอซื้อ (Q<sub>d</sub>) <strong>แปรผกผันกัน</strong> (เมื่อปัจจัยอื่นคงที่ <em>ราคาสูงขึ้น &rarr; ซื้อน้อยลง / ราคาลดลง &rarr; ซื้อมากขึ้น</em>)</li>
                  <li><strong>ข้อยกเว้นกฎอุปสงค์ (เส้น D ลาดขึ้น):</strong> 1) <em>สินค้ากิฟเฟน (Giffen Goods)</em> สินค้าด้อยคุณภาพจำเป็นในคนรายได้น้อยมาก 2) <em>สินค้าอวดฐานะ (Veblen Goods)</em> ยิ่งแพงคนยิ่งซื้อเพื่อแสดงฐานะ เช่น เพชร กระเป๋าแบรนด์เนมหรู 3) การคาดการณ์ว่าราคาจะพุ่งสูงขึ้นอีก</li>
                </ul>
              </div>

              <div class="mini-card">
                <h5>เส้นอุปทาน (Supply Curve: S) — ฝั่งผู้ขาย</h5>
                <svg viewBox="0 0 320 205" style="width:100%; max-width:320px; display:block; margin:6px auto 10px; background:#fff; border:1px solid #e2e8f0; border-radius:10px;">
                  <line x1="45" y1="20" x2="45" y2="170" stroke="#334155" stroke-width="2"/>
                  <line x1="45" y1="170" x2="295" y2="170" stroke="#334155" stroke-width="2"/>
                  <text x="16" y="25" font-size="12" font-weight="700" fill="#0f172a">ราคา (P)</text>
                  <text x="240" y="192" font-size="12" font-weight="700" fill="#0f172a">ปริมาณ (Q)</text>
                  <line x1="75" y1="150" x2="260" y2="38" stroke="#0d9488" stroke-width="3.2" stroke-linecap="round"/>
                  <text x="264" y="42" font-size="14" font-weight="700" fill="#0d9488">S</text>
                  <line x1="45" y1="122" x2="121" y2="122" stroke="#94a3b8" stroke-dasharray="4,3"/>
                  <line x1="121" y1="122" x2="121" y2="170" stroke="#94a3b8" stroke-dasharray="4,3"/>
                  <circle cx="121" cy="122" r="4.5" fill="#0f766e"/>
                  <text x="128" y="134" font-size="11" font-weight="700" fill="#0f766e">C (P ต่ำ, Qs น้อย)</text>
                  <text x="22" y="126" font-size="11" fill="#334155">P₁</text>
                  <text x="114" y="185" font-size="11" fill="#334155">Q₁</text>

                  <line x1="45" y1="62" x2="220" y2="62" stroke="#94a3b8" stroke-dasharray="4,3"/>
                  <line x1="220" y1="62" x2="220" y2="170" stroke="#94a3b8" stroke-dasharray="4,3"/>
                  <circle cx="220" cy="62" r="4.5" fill="#0f766e"/>
                  <text x="148" y="52" font-size="11" font-weight="700" fill="#0f766e">D (P สูง, Qs มาก)</text>
                  <text x="22" y="66" font-size="11" fill="#334155">P₂</text>
                  <text x="213" y="185" font-size="11" fill="#334155">Q₂</text>
                </svg>
                <ul>
                  <li><strong>ลักษณะเส้น:</strong> <strong>ลาดขึ้นจากซ้ายไปขวา (Upward Sloping)</strong> มีความชันเป็นบวก</li>
                  <li><strong>กฎของอุปทาน:</strong> ราคา (P) กับปริมาณเสนอขาย (Q<sub>s</sub>) <strong>แปรผันตามกัน</strong> (เมื่อปัจจัยอื่นคงที่ <em>ราคาสูงขึ้น &rarr; เต็มใจขายมากขึ้น / ราคาลดลง &rarr; ขายน้อยลง</em> เพราะแรงจูงใจด้านกำไร)</li>
                  <li><strong>ความชันกับความยืดหยุ่น:</strong> เส้นที่ <em>ตั้งชันมาก</em> แสดงว่าความยืดหยุ่นต่ำ (ปรับปริมาณยาก เช่น สินค้าเกษตรสด/ของจำเป็น) ส่วนเส้นที่ <em>แบนราบ</em> แสดงว่าความยืดหยุ่นสูง (ปรับปริมาณได้ง่าย)</li>
                </ul>
              </div>
            </div>
          </div>
        </details>

        <details class="fold-sub" open>
          <summary>2) จุดเน้นออกสอบ: "การเคลื่อนที่บนเส้นเดิม" vs "การเลื่อนทั้งเส้น (Shift)"</summary>
          <div class="fold-body">
            <div class="callout warn">
              <strong>กฎเหล็กแยกให้ออกในข้อสอบ A-Level:</strong><br>
              • ถ้า <strong>"ราคาของสินค้าชนิดนั้นเอง (P)"</strong> เปลี่ยน &rarr; เกิด <strong>การเปลี่ยนแปลงปริมาณเสนอซื้อ/เสนอขาย (Change in Quantity Demanded / Supplied)</strong> = <strong>จุดเลื่อนไปตามเส้นเดิม (Movement along the Curve)</strong> <em>(เส้น D และเส้น S ไม่ขยับ!)</em><br>
              • ถ้า <strong>"ปัจจัยอื่นที่ไม่ใช่ราคาสินค้าชนิดนั้น"</strong> เปลี่ยน &rarr; เกิด <strong>การเปลี่ยนแปลงระดับอุปสงค์/อุปทาน (Change in Demand / Supply)</strong> = <strong>เส้นทั้งเส้นเลื่อนไปทางขวาหรือซ้าย (Shift of the Curve)</strong>
            </div>

            <div class="grid-2">
              <div class="mini-card">
                <h5>การเลื่อนของเส้นอุปสงค์ (Shift of Demand: D)</h5>
                <svg viewBox="0 0 320 205" style="width:100%; max-width:320px; display:block; margin:6px auto 10px; background:#fff; border:1px solid #e2e8f0; border-radius:10px;">
                  <line x1="40" y1="20" x2="40" y2="175" stroke="#334155" stroke-width="2"/>
                  <line x1="40" y1="175" x2="300" y2="175" stroke="#334155" stroke-width="2"/>
                  <text x="16" y="25" font-size="12" font-weight="700" fill="#0f172a">P</text>
                  <text x="285" y="192" font-size="12" font-weight="700" fill="#0f172a">Q</text>
                  <line x1="62" y1="55" x2="172" y2="155" stroke="#fb7185" stroke-width="2.5" stroke-dasharray="5,3"/>
                  <text x="164" y="169" font-size="12" font-weight="700" fill="#e11d48">D₃ (ลด)</text>
                  <line x1="110" y1="45" x2="225" y2="150" stroke="#be123c" stroke-width="3.2"/>
                  <text x="218" y="166" font-size="12" font-weight="700" fill="#be123c">D₁ (เดิม)</text>
                  <line x1="162" y1="35" x2="278" y2="142" stroke="#9f1239" stroke-width="2.5" stroke-dasharray="5,3"/>
                  <text x="262" y="156" font-size="12" font-weight="700" fill="#9f1239">D₂ (เพิ่ม)</text>
                  <path d="M 142 82 L 182 82" stroke="#0f172a" stroke-width="2"/>
                  <polygon points="182,78 190,82 182,86" fill="#0f172a"/>
                  <path d="M 125 106 L 88 106" stroke="#0f172a" stroke-width="2"/>
                  <polygon points="88,102 80,106 88,110" fill="#0f172a"/>
                </svg>
                <ul>
                  <li><strong>เส้น D เลื่อนไปทางขวา (D<sub>1</sub> &rarr; D<sub>2</sub>: อุปสงค์เพิ่ม):</strong>
                    <ul>
                      <li>รายได้ผู้บริโภคเพิ่มขึ้น (กรณี <em>สินค้าปกติ</em>; หากเป็น <em>สินค้าด้อยคุณภาพ</em> รายได้เพิ่มจะซื้อลดลงทำให้ D เลื่อนซ้าย)</li>
                      <li>ราคา <strong>สินค้าใช้ทดแทนกัน</strong> แพงขึ้น (เช่น เนื้อหมูแพง &rarr; คนหันมาซื้อเนื้อไก่เพิ่ม เส้น D ไก่เลื่อนขวา)</li>
                      <li>ราคา <strong>สินค้าใช้ประกอบกัน</strong> ถูกลง (เช่น น้ำมันถูกลง &rarr; คนซื้อรถยนต์เพิ่ม เส้น D รถยนต์เลื่อนขวา)</li>
                      <li>รสนิยม/กระแสนิยมเพิ่มขึ้น, จำนวนประชากรเพิ่ม, คาดว่าราคาอนาคตจะสูงขึ้น</li>
                    </ul>
                  </li>
                  <li><strong>เส้น D เลื่อนไปทางซ้าย (D<sub>1</sub> &rarr; D<sub>3</sub>: อุปสงค์ลด):</strong> เกิดจากปัจจัยตรงกันข้ามข้างต้น (รายได้ลด, เลิกนิยม, สินค้าทดแทนถูกลง, สินค้าประกอบกันแพงขึ้น)</li>
                </ul>
              </div>

              <div class="mini-card">
                <h5>การเลื่อนของเส้นอุปทาน (Shift of Supply: S)</h5>
                <svg viewBox="0 0 320 205" style="width:100%; max-width:320px; display:block; margin:6px auto 10px; background:#fff; border:1px solid #e2e8f0; border-radius:10px;">
                  <line x1="40" y1="20" x2="40" y2="175" stroke="#334155" stroke-width="2"/>
                  <line x1="40" y1="175" x2="300" y2="175" stroke="#334155" stroke-width="2"/>
                  <text x="16" y="25" font-size="12" font-weight="700" fill="#0f172a">P</text>
                  <text x="285" y="192" font-size="12" font-weight="700" fill="#0f172a">Q</text>
                  <line x1="62" y1="142" x2="175" y2="35" stroke="#2dd4bf" stroke-width="2.5" stroke-dasharray="5,3"/>
                  <text x="155" y="29" font-size="12" font-weight="700" fill="#0f766e">S₃ (ลด)</text>
                  <line x1="112" y1="152" x2="228" y2="42" stroke="#0d9488" stroke-width="3.2"/>
                  <text x="215" y="36" font-size="12" font-weight="700" fill="#0d9488">S₁ (เดิม)</text>
                  <line x1="164" y1="160" x2="280" y2="52" stroke="#115e59" stroke-width="2.5" stroke-dasharray="5,3"/>
                  <text x="255" y="47" font-size="12" font-weight="700" fill="#115e59">S₂ (เพิ่ม)</text>
                  <path d="M 168 102 L 206 102" stroke="#0f172a" stroke-width="2"/>
                  <polygon points="206,98 214,102 206,106" fill="#0f172a"/>
                  <path d="M 148 80 L 112 80" stroke="#0f172a" stroke-width="2"/>
                  <polygon points="112,76 104,80 112,84" fill="#0f172a"/>
                </svg>
                <ul>
                  <li><strong>เส้น S เลื่อนไปทางขวา (S<sub>1</sub> &rarr; S<sub>2</sub>: อุปทานเพิ่ม):</strong>
                    <ul>
                      <li><strong>ต้นทุนการผลิตลดลง</strong> (ค่าจ้าง วัตถุดิบ ค่าน้ำมัน ค่าไฟฟ้าถูกลง)</li>
                      <li><strong>เทคโนโลยีการผลิตทันสมัยขึ้น</strong> ผลิตได้มากและเร็วขึ้นต่อหน่วยต้นทุน</li>
                      <li><strong>สภาพดินฟ้าอากาศเอื้ออำนวย</strong> ทำให้ผลผลิตทางการเกษตรออกสู่ตลาดมาก</li>
                      <li>รัฐบาล <strong>ลดภาษีการผลิต</strong> หรือ <strong>ให้เงินอุดหนุน (Subsidy)</strong> แก่ผู้ผลิต, มีผู้ผลิตรายใหม่เข้าสู่ตลาดมากขึ้น</li>
                    </ul>
                  </li>
                  <li><strong>เส้น S เลื่อนไปทางซ้าย (S<sub>1</sub> &rarr; S<sub>3</sub>: อุปทานลด):</strong> ต้นทุนการผลิตสูงขึ้น, เกิดภัยแล้ง/น้ำท่วม/โรคระบาดทำลายผลผลิต, รัฐขึ้นภาษีผู้ผลิต, ผู้ผลิตออกจากตลาด</li>
                </ul>
              </div>
            </div>

            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>เหตุการณ์ที่เกิดขึ้น (เมื่อเส้นอีกเส้นคงที่)</th>
                    <th>ทิศทางการเลื่อนเส้น</th>
                    <th>ผลต่อราคาดุลยภาพใหม่ (P*)</th>
                    <th>ผลต่อปริมาณดุลยภาพใหม่ (Q*)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>อุปสงค์เพิ่มขึ้น</strong> (เช่น รายได้เพิ่ม, สินค้าทดแทนแพงขึ้น)</td>
                    <td>เส้น <strong>D เลื่อนไปทางขวา</strong></td>
                    <td><span class="pill red">สูงขึ้น (P* &uarr;)</span></td>
                    <td><span class="pill green">เพิ่มขึ้น (Q* &uarr;)</span></td>
                  </tr>
                  <tr>
                    <td><strong>อุปสงค์ลดลง</strong> (เช่น เลิกนิยม, สินค้าประกอบกันแพงขึ้น)</td>
                    <td>เส้น <strong>D เลื่อนไปทางซ้าย</strong></td>
                    <td><span class="pill blue">ลดลง (P* &darr;)</span></td>
                    <td><span class="pill amber">ลดลง (Q* &darr;)</span></td>
                  </tr>
                  <tr>
                    <td><strong>อุปทานเพิ่มขึ้น</strong> (เช่น ต้นทุนลด, เทคโนโลยีดีขึ้น, ผลผลิตล้น)</td>
                    <td>เส้น <strong>S เลื่อนไปทางขวา</strong></td>
                    <td><span class="pill blue">ลดลง (P* &darr;)</span></td>
                    <td><span class="pill green">เพิ่มขึ้น (Q* &uarr;)</span></td>
                  </tr>
                  <tr>
                    <td><strong>อุปทานลดลง</strong> (เช่น ต้นทุนพุ่ง, ภัยแล้ง/น้ำท่วม, ขึ้นภาษีผลิต)</td>
                    <td>เส้น <strong>S เลื่อนไปทางซ้าย</strong></td>
                    <td><span class="pill red">สูงขึ้น (P* &uarr;)</span></td>
                    <td><span class="pill amber">ลดลง (Q* &darr;)</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style="font-size:0.9rem; color:#475569;"><em>เคล็ดลับกรณีเลื่อนพร้อมกัน 2 เส้น:</em> ให้แยกคิดทีละเส้นแล้วนำผลมารวมกัน ตัวแปรใดเปลี่ยนทิศทางเดียวกันจะสรุปได้แน่นอน ส่วนตัวแปรที่สวนทางกันจะ <strong>"ไม่แน่นอน (ขึ้นอยู่กับขนาดการเลื่อนของแต่ละเส้น)"</strong> เช่น D เลื่อนขวา (P&uarr;, Q&uarr;) พร้อมกับ S เลื่อนขวา (P&darr;, Q&uarr;) &rarr; <strong>ปริมาณดุลยภาพเพิ่มขึ้นแน่นอน (Q* &uarr;)</strong> แต่ <strong>ราคาดุลยภาพ (P*) ไม่แน่นอน</strong></p>
          </div>
        </details>

        <details class="fold-sub">
          <summary>3) ดุลยภาพของตลาด (Market Equilibrium) และการแทรกแซงราคาของรัฐ</summary>
          <div class="fold-body">
            <ul>
              <li><strong>จุดดุลยภาพ (Equilibrium — E):</strong> จุดที่เส้นอุปสงค์ตัดกับเส้นอุปทาน (<strong>Q<sub>d</sub> = Q<sub>s</sub></strong>) เกิด <em>ราคาดุลยภาพ (P*)</em> และ <em>ปริมาณดุลยภาพ (Q*)</em> ซึ่งตลาดไม่มีแรงกดดันให้ราคาเปลี่ยนแปลง</li>
              <li><strong>ภาวะไม่สมดุล:</strong>
                <ul>
                  <li><em>ราคาสูงกว่าดุลยภาพ (P &gt; P*) &rarr;</em> Q<sub>s</sub> &gt; Q<sub>d</sub> เกิด <strong>อุปทานส่วนเกิน (สินค้าล้นตลาด / Excess Supply)</strong> กดดันให้ราคาลดลงสู่ดุลยภาพ</li>
                  <li><em>ราคาต่ำกว่าดุลยภาพ (P &lt; P*) &rarr;</em> Q<sub>d</sub> &gt; Q<sub>s</sub> เกิด <strong>อุปสงค์ส่วนเกิน (สินค้าขาดตลาด / Excess Demand)</strong> ผลักดันให้ราคาสูงขึ้นสู่ดุลยภาพ</li>
                </ul>
              </li>
              <li><strong>การแทรกแซงราคาของรัฐบาล (ออกสอบบ่อยมาก!):</strong>
                <ol>
                  <li><strong>การกำหนดราคาขั้นต่ำ / ประกันราคา (Price Floor):</strong> ตั้งราคา <strong>สูงกว่าราคาดุลยภาพ</strong> เพื่อช่วยเหลือ <em>ผู้ผลิต/เกษตรกร</em> (เช่น ประกันราคาข้าวเปลือก) &rarr; ผลที่ตามมาคือเกิด <strong>สินค้าล้นตลาด (Q<sub>s</sub> &gt; Q<sub>d</sub>)</strong> รัฐต้องรับซื้อส่วนเกินไว้</li>
                  <li><strong>การกำหนดราคาขั้นสูง / ควบคุมราคา (Price Ceiling):</strong> ตั้งราคา <strong>ต่ำกว่าราคาดุลยภาพ</strong> เพื่อช่วยเหลือ <em>ผู้บริโภค</em> ไม่ให้ซื้อของแพงเกินไป (เช่น ควบคุมราคาน้ำตาลทราย หน้ากากอนามัย) &rarr; ผลที่ตามมาคือเกิด <strong>สินค้าขาดตลาด (Q<sub>d</sub> &gt; Q<sub>s</sub>)</strong> และอาจเกิดตลาดมืด</li>
                </ol>
              </li>
            </ul>
          </div>
        </details>

        <!-- เครื่องมือจำลองกราฟอุปสงค์-อุปทานและการเลื่อนเส้น -->
        <div class="sim-panel" id="econSimPanel">
          <div class="tool-title">📊 ห้องทดลองกราฟอุปสงค์–อุปทาน และการเลื่อนเส้น (Interactive Simulator)</div>
          <p style="font-size:0.88rem; color:#475569; margin-bottom:10px;">เลือกกดปุ่มสถานการณ์ตัวอย่างด้านล่าง หรือเลื่อนแถบปรับการเลื่อนเส้นอุปสงค์ (D), เส้นอุปทาน (S) และราคาตลาด (P) เพื่อดูการเปลี่ยนแปลงจุดดุลยภาพ (P*, Q*) แบบทันที</p>

          <div style="display:flex; gap:7px; flex-wrap:wrap; margin-bottom:12px;">
            <button type="button" class="btn-sm outline" onclick="setEconPreset(0, 0, 50)">⚖️ ดุลยภาพเริ่มต้น</button>
            <button type="button" class="btn-sm outline" onclick="setEconPreset(20, 0, 0)">📈 D เลื่อนขวา (รายได้เพิ่ม/สินค้าทดแทนแพง)</button>
            <button type="button" class="btn-sm outline" onclick="setEconPreset(-20, 0, 0)">📉 D เลื่อนซ้าย (ความนิยมลดลง)</button>
            <button type="button" class="btn-sm outline" onclick="setEconPreset(0, 20, 0)">🏭 S เลื่อนขวา (เทคโนโลยีดี/ต้นทุนลด)</button>
            <button type="button" class="btn-sm outline" onclick="setEconPreset(0, -20, 0)">🌾 S เลื่อนซ้าย (ภัยแล้ง/ต้นทุนน้ำมันพุ่ง)</button>
            <button type="button" class="btn-sm outline" onclick="setEconPreset(0, 0, 72)">🏛️ ประกันราคาขั้นต่ำ (Price Floor)</button>
            <button type="button" class="btn-sm outline" onclick="setEconPreset(0, 0, 28)">🏷️ ควบคุมราคาขั้นสูง (Price Ceiling)</button>
          </div>

          <div class="svg-stage">
            <svg id="econSvg" viewBox="0 0 640 350" style="width:100%; max-width:640px; height:auto; display:block; margin:0 auto;"></svg>
          </div>

          <div class="controls-grid-spacious">
            <div class="control-group">
              <div class="control-header">
                <span>1. การเลื่อนเส้นอุปสงค์ (&Delta;D)</span>
                <span class="val-badge" id="valShiftD">0 (คงที่)</span>
              </div>
              <div class="slider-row">
                <button type="button" class="step-btn" onclick="stepSlider('sliderShiftD', -5)">−</button>
                <input type="range" id="sliderShiftD" min="-30" max="30" step="5" value="0" oninput="updateEconSim()">
                <button type="button" class="step-btn" onclick="stepSlider('sliderShiftD', 5)">+</button>
              </div>
            </div>

            <div class="control-group">
              <div class="control-header">
                <span>2. การเลื่อนเส้นอุปทาน (&Delta;S)</span>
                <span class="val-badge" id="valShiftS">0 (คงที่)</span>
              </div>
              <div class="slider-row">
                <button type="button" class="step-btn" onclick="stepSlider('sliderShiftS', -5)">−</button>
                <input type="range" id="sliderShiftS" min="-30" max="30" step="5" value="0" oninput="updateEconSim()">
                <button type="button" class="step-btn" onclick="stepSlider('sliderShiftS', 5)">+</button>
              </div>
            </div>

            <div class="control-group">
              <div class="control-header">
                <span>3. ระดับราคาตลาด / แทรกแซง (P)</span>
                <span class="val-badge" id="valMarketP">50 บาท (ตามดุลยภาพ)</span>
              </div>
              <div class="slider-row">
                <button type="button" class="step-btn" onclick="stepSlider('sliderMarketP', -2)">−</button>
                <input type="range" id="sliderMarketP" min="15" max="85" step="1" value="50" oninput="updateEconSim()">
                <button type="button" class="step-btn" onclick="stepSlider('sliderMarketP', 2)">+</button>
              </div>
            </div>
          </div>

          <div class="reading-box" id="econReadingBox">กำลังโหลดการวิเคราะห์กราฟ...</div>
        </div>
      </div>
    </details>

    <details class="fold-box">
      <summary>3.2.4 การกำหนดค่าจ้าง และ กฎหมายคุ้มครองแรงงานที่สำคัญ</summary>
      <div class="fold-body">
        <ul>
          <li><strong>การกำหนดค่าจ้างในตลาดแรงงาน:</strong> ค่าจ้างคือราคาของปัจจัยแรงงาน ถูกกำหนดจาก <em>อุปสงค์แรงงาน</em> (ความต้องการจ้างงานของผู้ประกอบการ ซึ่งขึ้นกับผลิตภาพของแรงงานและราคาสินค้า) ตัดกับ <em>อุปทานแรงงาน</em> (จำนวนคนที่พร้อมทำงาน) • หากรัฐกำหนด <strong>ค่าจ้างขั้นต่ำสูงกว่าค่าจ้างดุลยภาพ</strong> อาจส่งผลให้เกิด <strong>การว่างงาน</strong> ในกลุ่มแรงงานไร้ฝีมือมากขึ้น</li>
          <li><strong>สาระสำคัญของกฎหมายคุ้มครองแรงงาน (พ.ร.บ.คุ้มครองแรงงาน) และประกันสังคม:</strong>
            <ul>
              <li><strong>เวลาทำงานปกติ:</strong> ไม่เกิน <strong>8 ชั่วโมง/วัน</strong> และไม่เกิน <strong>48 ชั่วโมง/สัปดาห์</strong> (งานอันตรายต่อสุขภาพและความปลอดภัย ไม่เกิน <strong>7 ชั่วโมง/วัน</strong> และไม่เกิน <strong>42 ชั่วโมง/สัปดาห์</strong>)</li>
              <li><strong>เวลาพักและวันหยุด:</strong> ทำงานติดต่อกัน 5 ชั่วโมง ต้องมีเวลาพักไม่น้อยกว่า 1 ชั่วโมง • วันหยุดประจำสัปดาห์ไม่น้อยกว่า 1 วัน/สัปดาห์ • วันหยุดตามประเพณีไม่น้อยกว่า 13 วัน/ปี (รวมวันแรงงานแห่งชาติ 1 พ.ค.) • วันหยุดพักผ่อนประจำปีไม่น้อยกว่า 6 วันทำงานเมื่อทำงานครบ 1 ปี</li>
              <li><strong>สิทธิการลา:</strong> ลาป่วยได้เท่าที่ป่วยจริง (ได้รับค่าจ้างไม่เกิน 30 วันทำงาน/ปี) • ลูกจ้างหญิงมีครรภ์ลาคลอดบุตรได้ครรภ์หนึ่งไม่เกิน <strong>98 วัน</strong> (นายจ้างจ่ายค่าจ้างให้ไม่เกิน 45 วัน และประกันสังคมจ่ายสมทบอีก 45 วัน)</li>
              <li><strong>แรงงานเด็ก:</strong> ห้ามจ้างเด็กอายุต่ำกว่า <strong>15 ปี</strong> เป็นลูกจ้าง (หากจ้างเด็กอายุ 15–18 ปี ต้องแจ้งพนักงานตรวจแรงงาน ห้ามทำงานล่วงเวลาและห้ามทำงานอันตราย)</li>
              <li><strong>ค่าชดเชยการเลิกจ้าง:</strong> หากลูกจ้างทำงานติดต่อกันครบ 120 วันขึ้นไปและถูกเลิกจ้างโดยไม่มีความผิด นายจ้างต้องจ่ายค่าชดเชยตามอายุงาน (ตั้งแต่ 30 วัน สูงสุด 400 วันสำหรับอายุงาน 20 ปีขึ้นไป)</li>
              <li><strong>กองทุนประกันสังคม (มาตรา 33):</strong> คุ้มครองลูกจ้าง 7 กรณี คือ เจ็บป่วย คลอดบุตร ทุพพลภาพ ตาย สงเคราะห์บุตร ชราภาพ และว่างงาน</li>
            </ul>
          </li>
        </ul>
      </div>
    </details>
  </section>

  <!-- ==================== 3.3 เศรษฐกิจพอเพียงกับการพัฒนาเศรษฐกิจไทย ==================== -->
  <section class="card" id="sec-ch3-3">
    <div class="section-title">
      <div class="section-num">3.3</div>
      <h3>เศรษฐกิจพอเพียงกับการพัฒนาเศรษฐกิจของไทย</h3>
    </div>

    <details class="fold-box" open>
      <summary>3.3.1 ปรัชญาของเศรษฐกิจพอเพียง (3 ห่วง 2 เงื่อนไข 4 มิติ)</summary>
      <div class="fold-body">
        <p><strong>ปรัชญาของเศรษฐกิจพอเพียง</strong> เป็นแนวพระราชดำริของพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร (รัชกาลที่ 9) ที่ชี้แนะแนวทางการดำเนินชีวิตและการพัฒนาประเทศบนพื้นฐานของ <strong>ทางสายกลาง (มัชฌิมาปฏิปทา)</strong> เพื่อรับมือกับการเปลี่ยนแปลงในยุคโลกาภิวัตน์อย่างมั่นคงและยั่งยืน</p>
        <div class="grid-2">
          <div class="mini-card">
            <h5>3 ห่วง (คุณลักษณะของความพอเพียง)</h5>
            <ol>
              <li><strong>ความพอประมาณ:</strong> ความพอดีที่ไม่น้อยเกินไปและไม่มากเกินไป ไม่เบียดเบียนตนเองและผู้อื่น เช่น ผลิตและบริโภคตามกำลังฐานะ</li>
              <li><strong>ความมีเหตุผล:</strong> การตัดสินใจอย่างรอบคอบโดยพิจารณาจากเหตุปัจจัยที่เกี่ยวข้องและผลลัพธ์ที่คาดว่าจะเกิดขึ้นอย่างรอบด้าน</li>
              <li><strong>การมีภูมิคุ้มกันในตัวที่ดี:</strong> การเตรียมตัวให้พร้อมรับผลกระทบและการเปลี่ยนแปลงด้านต่าง ๆ ที่จะเกิดขึ้นในอนาคต เช่น การออมเงิน การกระจายความเสี่ยงในอาชีพ</li>
            </ol>
          </div>
          <div class="mini-card">
            <h5>2 เงื่อนไข (พื้นฐานสำคัญ) &amp; เป้าหมาย 4 มิติ</h5>
            <ul>
              <li><strong>เงื่อนไขความรู้:</strong> มีความรอบรู้ รอบคอบ และระมัดระวังในการนำวิชาการต่าง ๆ มาวางแผนและปฏิบัติ</li>
              <li><strong>เงื่อนไขคุณธรรม:</strong> มีความซื่อสัตย์สุจริต ขยันอดทน สติปัญญา แบ่งปัน และไม่เอารัดเอาเปรียบ</li>
              <li><strong>เป้าหมายความสมดุลและยั่งยืน 4 มิติ:</strong> มุ่งสู่ความสมดุลพร้อมรับการเปลี่ยนแปลงทั้งด้าน <strong>เศรษฐกิจ สังคม สิ่งแวดล้อม และวัฒนธรรม</strong></li>
            </ul>
          </div>
        </div>
        <div class="callout info">
          <strong>การประยุกต์ใช้เศรษฐกิจพอเพียง 3 ขั้น:</strong> <strong>ขั้นที่ 1 (ขั้นพื้นฐาน)</strong> พึ่งพาตนเองระดับครอบครัว เช่น เกษตรทฤษฎีใหม่ แบ่งพื้นที่ 30:30:30:10 &rarr; <strong>ขั้นที่ 2 (ขั้นก้าวหน้า)</strong> รวมพลังกลุ่มในชุมชน เช่น สหกรณ์ วิสาหกิจชุมชน &rarr; <strong>ขั้นที่ 3 (ขั้นเชื่อมโยงเครือข่าย)</strong> ร่วมมือกับภายนอก ธนาคาร เอกชน และตลาดสากลอย่างยั่งยืน
        </div>
      </div>
    </details>

    <details class="fold-box">
      <summary>3.3.2 โครงสร้างเศรษฐกิจไทย และ ปัญหาเชิงโครงสร้างของเศรษฐกิจไทย</summary>
      <div class="fold-body">
        <ul>
          <li><strong>โครงสร้างการผลิตของไทยแบ่งเป็น 3 สาขาหลัก:</strong>
            <ol>
              <li><strong>ภาคเกษตรกรรม:</strong> จ้างแรงงานสัดส่วนสูงของประเทศ (ประมาณ 30%) แต่สร้างสัดส่วนมูลค่า GDP น้อย (ประมาณ 8–9%) เพราะพึ่งพาธรรมชาติและราคาสินค้าเกษตรผันผวน</li>
              <li><strong>ภาคอุตสาหกรรม:</strong> ขับเคลื่อนการส่งออกหลัก (ยานยนต์ อิเล็กทรอนิกส์ อาหารแปรรูป ปิโตรเคมี) สร้างมูลค่าประมาณ 30–33% ของ GDP</li>
              <li><strong>ภาคบริการและการท่องเที่ยว:</strong> มีสัดส่วนมูลค่าทางเศรษฐกิจสูงที่สุด (เกือบ 60% ของ GDP) ทั้งการท่องเที่ยว โรงแรม ขนส่ง ค้าปลีก การเงิน และบริการสุขภาพ</li>
            </ol>
          </li>
          <li><strong>ปัญหาสำคัญของเศรษฐกิจไทย:</strong> ความเหลื่อมล้ำในการกระจายรายได้และทรัพย์สิน • การติดอยู่ใน <strong>กับดักประเทศรายได้ปานกลาง (Middle-Income Trap)</strong> เนื่องจากพึ่งพาการรับจ้างผลิตมากกว่านวัตกรรมของตนเอง • ปัญหาหนี้ครัวเรือนสูง • การเข้าสู่ <strong>สังคมผู้สูงอายุอย่างสมบูรณ์ (Aged Society)</strong> ทำให้วัยแรงงานลดลง</li>
        </ul>
      </div>
    </details>

    <details class="fold-box">
      <summary>3.3.3 การพัฒนาเศรษฐกิจของไทย และ แผนพัฒนาเศรษฐกิจและสังคมแห่งชาติ</summary>
      <div class="fold-body">
        <ul>
          <li><strong>ความเจริญเติบโตทางเศรษฐกิจ (Economic Growth) vs การพัฒนาเศรษฐกิจ (Economic Development):</strong>
            <ul>
              <li><em>ความเจริญเติบโตทางเศรษฐกิจ:</em> เน้นการเพิ่มขึ้นของผลผลิตและรายได้ประชาชาติ (ตัวเลข GDP เพิ่มขึ้น)</li>
              <li><em>การพัฒนาเศรษฐกิจ:</em> ครอบคลุมทั้งการเติบโตทางเศรษฐกิจ <strong>ควบคู่กับการยกระดับคุณภาพชีวิต</strong> การกระจายรายได้ที่เป็นธรรม การศึกษา สาธารณสุข และความยั่งยืนของสิ่งแวดล้อม</li>
            </ul>
          </li>
          <li><strong>หมุดหมายสำคัญของแผนพัฒนาเศรษฐกิจและสังคมแห่งชาติ (จัดทำโดยสภาพัฒน์ฯ — สศช.):</strong>
            <ul>
              <li><strong>แผนฯ ฉบับที่ 1 (พ.ศ. 2504–2509):</strong> แผนพัฒนาเศรษฐกิจฉบับแรกของไทย เน้นสร้างโครงสร้างพื้นฐาน (ถนน เขื่อน ไฟฟ้า)</li>
              <li><strong>แผนฯ ฉบับที่ 3 (พ.ศ. 2515–2519):</strong> เพิ่มคำว่า <strong>"และสังคม"</strong> เป็นครั้งแรก เพื่อแก้ปัญหาความเหลื่อมล้ำ</li>
              <li><strong>แผนฯ ฉบับที่ 8 (พ.ศ. 2540–2544):</strong> ปรับกระบวนทัศน์ใหม่ยึด <strong>"คนเป็นศูนย์กลางของการพัฒนา"</strong> (เกิดวิกฤตต้มยำกุ้ง พ.ศ. 2540)</li>
              <li><strong>แผนฯ ฉบับที่ 9 (พ.ศ. 2545–2549) ถึงปัจจุบัน:</strong> อัญเชิญ <strong>"ปรัชญาของเศรษฐกิจพอเพียง"</strong> มาเป็นปรัชญานำทางในการพัฒนาประเทศ</li>
              <li><strong>แผนฯ ฉบับที่ 13 (พ.ศ. 2566–2570):</strong> มุ่งพลิกโฉมประเทศไทยสู่ <em>"สังคมก้าวหน้า เศรษฐกิจสร้างมูลค่าอย่างยั่งยืน"</em> ผ่าน 13 หมุดหมายสำคัญ เช่น เศรษฐกิจชีวภาพ–หมุนเวียน–สีเขียว (BCG), ยานยนต์ไฟฟ้า (EV), การท่องเที่ยวคุณภาพสูง และลดความยากจนข้ามรุ่น</li>
            </ul>
          </li>
        </ul>
      </div>
    </details>
  </section>

  <!-- ==================== 3.4 สหกรณ์และการรวมกลุ่มเพื่อการพัฒนาชุมชนของไทย ==================== -->
  <section class="card" id="sec-ch3-4">
    <div class="section-title">
      <div class="section-num">3.4</div>
      <h3>สหกรณ์และการรวมกลุ่มเพื่อการพัฒนาชุมชนของไทย</h3>
    </div>

    <details class="fold-box" open>
      <summary>3.4.1 ความหมาย ประวัติสหกรณ์โลก–ไทย และหลักการสหกรณ์สากล 7 ประการ</summary>
      <div class="fold-body">
        <ul>
          <li><strong>ความหมายของสหกรณ์:</strong> คณะบุคคลซึ่งร่วมกันดำเนินกิจการเพื่อประโยชน์ทางเศรษฐกิจและสังคม โดยช่วยตนเองและช่วยเหลือซึ่งกันและกันตามหลักประชาธิปไตย (ไม่ได้มุ่งแสวงหากำไรสูงสุดเป็นเป้าหมายหลัก แต่เน้นสวัสดิการและประโยชน์ของสมาชิก)</li>
          <li><strong>ประวัติสหกรณ์โลกและสหกรณ์ไทย:</strong>
            <ul>
              <li><em>สหกรณ์แห่งแรกของโลก:</em> <strong>สหกรณ์ร้านค้ารอชเดล (Rochdale Society of Equitable Pioneers)</strong> ก่อตั้งปี ค.ศ. 1844 ที่เมืองรอชเดล ประเทศอังกฤษ (ผู้บุกเบิกแนวคิดคือ โรเบิร์ต โอเวน)</li>
              <li><em>สหกรณ์แห่งแรกของไทย:</em> <strong>สหกรณ์วัดจันทร์ ไม่จำกัดสินใช้</strong> จดทะเบียนเมื่อวันที่ <strong>26 กุมภาพันธ์ พ.ศ. 2459</strong> ที่จังหวัดพิษณุโลก (จึงถือเอา 26 กุมภาพันธ์ เป็นวันสหกรณ์แห่งชาติ) ก่อตั้งโดย <strong>พระราชวงศ์เธอ กรมหมื่นพิทยาลงกรณ์</strong> ซึ่งได้รับพระสมัญญานามว่า <strong>"พระบิดาแห่งการสหกรณ์ไทย"</strong></li>
            </ul>
          </li>
          <li><strong>หลักการสหกรณ์สากล 7 ประการ:</strong>
            <ol>
              <li>การเปิดรับสมาชิกโดยสมัครใจและเปิดกว้าง (ไม่กีดกันเพศ เชื้อชาติ ศาสนา)</li>
              <li>การควบคุมโดยสมาชิกตามหลักประชาธิปไตย (<strong>1 คน ต่อ 1 เสียง</strong> ไม่ว่าถือหุ้นมากหรือน้อย)</li>
              <li>การมีส่วนร่วมทางเศรษฐกิจของสมาชิก (จำกัดดอกเบี้ยเงินปันผลตามหุ้น และคืนกำไรเป็น <strong>เงินเฉลี่ยคืน</strong> ตามส่วนธุรกิจที่สมาชิกทำกับสหกรณ์)</li>
              <li>การปกครองตนเองและความเป็นอิสระ</li>
              <li>การศึกษา ฝึกอบรม และสารสนเทศ</li>
              <li>การร่วมมือระหว่างสหกรณ์</li>
              <li>ความเอื้ออาทรต่อชุมชน</li>
            </ol>
          </li>
        </ul>
      </div>
    </details>

    <details class="fold-box">
      <summary>3.4.2 ประเภทของสหกรณ์ในประเทศไทย (7 ประเภท) และการรวมกลุ่มพัฒนาชุมชน</summary>
      <div class="fold-body">
        <details class="fold-sub" open>
          <summary>1) สหกรณ์ในประเทศไทยตามกฎกระทรวงแบ่งออกเป็น 7 ประเภท</summary>
          <div class="fold-body">
            <ol>
              <li><strong>สหกรณ์การเกษตร:</strong> รวมกลุ่มเกษตรกรเพื่อจัดหาทุน สินเชื่อ ปัจจัยการผลิต และรวบรวมผลผลิตขายร่วมกัน</li>
              <li><strong>สหกรณ์ประมง:</strong> รวมกลุ่มชาวประมงและผู้เพาะเลี้ยงสัตว์น้ำเพื่อแก้ปัญหาการผลิตและจำหน่ายสัตว์น้ำ</li>
              <li><strong>สหกรณ์นิคม:</strong> จัดสรรที่ดินทำกินให้แก่ราษฎรที่ไม่มีที่ดินพร้อมจัดหาสาธารณูปโภคและสินเชื่อ (เช่น นิคมสหกรณ์)</li>
              <li><strong>สหกรณ์ร้านค้า:</strong> ผู้บริโภครวมตัวกันเปิดร้านค้าเพื่อซื้อสินค้าอุปโภคบริโภคราคาเป็นธรรมและได้เงินเฉลี่ยคืน</li>
              <li><strong>สหกรณ์บริการ:</strong> ผู้ประกอบอาชีพเดียวกันรวมกลุ่มเพื่อแก้ปัญหาและพัฒนาอาชีพ เช่น สหกรณ์แท็กซี่ สหกรณ์เดินรถ สหกรณ์เคหสถาน</li>
              <li><strong>สหกรณ์ออมทรัพย์:</strong> รวมกลุ่มผู้มีรายได้ประจำในหน่วยงานเดียวกันเพื่อส่งเสริมการออมและให้กู้ยืมอัตราดอกเบี้ยต่ำ เช่น สหกรณ์ออมทรัพย์ครู</li>
              <li><strong>สหกรณ์เครดิตยูเนี่ยน:</strong> รวมกลุ่มคนในชุมชนหรือตำบลเดียวกันที่มีความสัมพันธ์ใกล้ชิด เพื่อออมเงินและช่วยเหลือด้านสินเชื่อแก่สมาชิก</li>
            </ol>
          </div>
        </details>

        <details class="fold-sub">
          <summary>2) การรวมกลุ่มทางเศรษฐกิจเพื่อพัฒนาชุมชนของไทยรูปแบบอื่น ๆ</summary>
          <div class="fold-body">
            <ul>
              <li><strong>วิสาหกิจชุมชน (Community Enterprise):</strong> กิจการของชุมชนเกี่ยวกับการผลิตสินค้า บริการ หรือการอื่น ๆ ที่ดำเนินการโดยคณะบุคคลที่มีความผูกพันและวิถีชีวิตร่วมกัน เพื่อสร้างรายได้และการพึ่งพาตนเองของชุมชน</li>
              <li><strong>โครงการหนึ่งตำบล หนึ่งผลิตภัณฑ์ (OTOP):</strong> ส่งเสริมให้แต่ละชุมชนนำภูมิปัญญาและทรัพยากรท้องถิ่นมาพัฒนาเป็นผลิตภัณฑ์ที่มีเอกลักษณ์และมาตรฐานออกสู่ตลาดในและต่างประเทศ</li>
              <li><strong>กลุ่มออมทรัพย์เพื่อการผลิต &amp; กองทุนหมู่บ้านและชุมชนเมือง:</strong> แหล่งเงินทุนหมุนเวียนระดับฐานราก ลดการพึ่งพาหนี้นอกระบบ</li>
              <li><strong>วิสาหกิจเพื่อสังคม (Social Enterprise — SE):</strong> ธุรกิจที่ตั้งขึ้นโดยมีเป้าหมายหลักเพื่อแก้ไขปัญหาสังคม ชุมชน หรือสิ่งแวดล้อม และนำผลกำไรส่วนใหญ่กลับไปพัฒนาสังคม</li>
            </ul>
          </div>
        </details>
      </div>
    </details>
  </section>

  <!-- ==================== 3.5 นโยบายการเงินและการคลัง ==================== -->
  <section class="card" id="sec-ch3-5">
    <div class="section-title">
      <div class="section-num">3.5</div>
      <h3>นโยบายการเงินและการคลัง (เศรษฐศาสตร์มหภาค)</h3>
    </div>

    <details class="fold-box" open>
      <summary>3.5.1 ดัชนีชี้วัดทางเศรษฐกิจมหภาค และ ภาวะเงินเฟ้อ – เงินฝืด</summary>
      <div class="fold-body">
        <details class="fold-sub" open>
          <summary>1) รายได้ประชาชาติ (GDP vs GNP)</summary>
          <div class="fold-body">
            <ul>
              <li><strong>ผลิตภัณฑ์มวลรวมในประเทศ (GDP — Gross Domestic Product):</strong> มูลค่ารวมของสินค้าและบริการขั้นสุดท้ายที่ผลิตขึ้น <strong>ภายในอาณาเขตของประเทศ</strong> ในรอบ 1 ปี (ไม่ว่าผู้ผลิตจะเป็นคนไทยหรือชาวต่างชาติที่มาลงทุนในไทย)</li>
              <li><strong>ผลิตภัณฑ์มวลรวมประชาชาติ (GNP — Gross National Product):</strong> มูลค่ารวมของสินค้าและบริการขั้นสุดท้ายที่ผลิตโดย <strong>พลเมือง/ทรัพยากรของประเทศนั้น</strong> ในรอบ 1 ปี ไม่ว่าจะผลิตในประเทศหรือต่างประเทศ (<strong>GNP = GDP + รายได้สุทธิจากต่างประเทศ</strong>)</li>
            </ul>
          </div>
        </details>

        <details class="fold-sub">
          <summary>2) ภาวะเงินเฟ้อ (Inflation) vs ภาวะเงินฝืด (Deflation)</summary>
          <div class="fold-body">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ประเด็น</th>
                    <th>ภาวะเงินเฟ้อ (Inflation)</th>
                    <th>ภาวะเงินฝืด (Deflation)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>ความหมาย</strong></td>
                    <td>ระดับราคาสินค้าและบริการโดยทั่วไป <strong>สูงขึ้นอย่างต่อเนื่อง</strong> ทำให้อำนาจซื้อของเงินลดลง (เงินเสื่อมค่า)</td>
                    <td>ระดับราคาสินค้าและบริการโดยทั่วไป <strong>ลดลงอย่างต่อเนื่อง</strong> เศรษฐกิจซบเซา กำลังซื้อหดตัว คนไม่กล้าใช้จ่าย</td>
                  </tr>
                  <tr>
                    <td><strong>สาเหตุหลัก</strong></td>
                    <td>1) <em>อุปสงค์ดึง (Demand-Pull):</em> ปริมาณเงินในระบบมากเกินไป คนแย่งกันซื้อ<br>2) <em>ต้นทุนผลัก (Cost-Push):</em> ราคาน้ำมัน ค่าจ้าง วัตถุดิบสูงขึ้น</td>
                    <td>ปริมาณเงินหมุนเวียนในระบบน้อยเกินไป ประชาชนขาดรายได้หรือเก็บเงินสดไว้ไม่ยอมใช้จ่าย ธุรกิจขายของไม่ได้</td>
                  </tr>
                  <tr>
                    <td><strong>ผู้ได้เปรียบ vs เสียเปรียบ</strong></td>
                    <td>• <strong>ได้เปรียบ:</strong> ลูกหนี้ (คืนเงินที่มูลค่าลดลง), พ่อค้า/ผู้ประกอบการ, ผู้ถือครองทรัพย์สิน/ทองคำ/ที่ดิน<br>• <strong>เสียเปรียบ:</strong> เจ้าหนี้, ผู้มีรายได้ประจำ (มนุษย์เงินเดือน), ผู้สูงอายุ/ผู้รับบำนาญ</td>
                    <td>• <strong>ได้เปรียบ:</strong> เจ้าหนี้, ผู้มีรายได้ประจำ (ถ้ายังไม่ถูกเลิกจ้าง), ผู้ถือเงินสด<br>• <strong>เสียเปรียบ:</strong> ลูกหนี้, ผู้ประกอบการ/เกษตรกร (ขายของราคาตก), แรงงานเสี่ยงตกงาน</td>
                  </tr>
                  <tr>
                    <td><strong>แนวทางแก้ไขของภาครัฐ</strong></td>
                    <td><strong>ลดปริมาณเงินในระบบ:</strong> ใช้นโยบายการเงินแบบเข้มงวด (ขึ้นดอกเบี้ย) + นโยบายการคลังแบบหดตัว (งบประมาณเกินดุล/ขึ้นภาษี)</td>
                    <td><strong>เพิ่มปริมาณเงินในระบบ:</strong> ใช้นโยบายการเงินแบบผ่อนคลาย (ลดดอกเบี้ย) + นโยบายการคลังแบบขยายตัว (งบประมาณขาดดุล/ลดภาษี)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>
      </div>
    </details>

    <details class="fold-box">
      <summary>3.5.2 นโยบายการเงิน (Monetary Policy) โดยธนาคารแห่งประเทศไทย (ธปท.)</summary>
      <div class="fold-body">
        <p><strong>นโยบายการเงิน</strong> คือ การควบคุมปริมาณเงินและสินเชื่อในระบบเศรษฐกิจ ดำเนินการโดยธนาคารกลางของประเทศ คือ <strong>ธนาคารแห่งประเทศไทย (ธปท. / แบงก์ชาติ)</strong> ผ่านคณะกรรมการนโยบายการเงิน (กนง.)</p>
        <ul>
          <li><strong>หน้าที่สำคัญของ ธปท.:</strong> ออกธนบัตร • เป็นนายธนาคารของรัฐบาล • เป็นนายธนาคารของธนาคารพาณิชย์ (กำกับดูแลสถาบันการเงิน) • รักษาเสถียรภาพทางการเงินและทุนสำรองระหว่างประเทศ</li>
          <li><strong>เครื่องมือนโยบายการเงิน 4 ประการ (ออกสอบบ่อย!):</strong>
            <ol>
              <li><strong>อัตราดอกเบี้ยนโยบาย (Policy Interest Rate):</strong>
                <ul>
                  <li><em>แก้เงินเฟ้อ (นโยบายการเงินแบบเข้มงวด/หดตัว):</em> <strong>ขึ้นดอกเบี้ย</strong> &rarr; จูงใจให้คนออมเงินและชะลอการกู้ยืม &rarr; ปริมาณเงินในระบบลดลง</li>
                  <li><em>แก้เงินฝืด (นโยบายการเงินแบบผ่อนคลาย/ขยายตัว):</em> <strong>ลดดอกเบี้ย</strong> &rarr; กระตุ้นการกู้ยืมเพื่อบริโภคและลงทุน &rarr; ปริมาณเงินในระบบเพิ่มขึ้น</li>
                </ul>
              </li>
              <li><strong>การซื้อขายหลักทรัพย์ในตลาดเปิด (Open Market Operations — OMO):</strong> แก้เงินเฟ้อให้ <em>ธปท. ขายพันธบัตร</em> (ดึงเงินสดออกจากระบบ) • แก้เงินฝืดให้ <em>ธปท. ซื้อพันธบัตรคืน</em> (อัดฉีดเงินสดเข้าสู่ระบบ)</li>
              <li><strong>อัตราเงินสำรองตามกฎหมาย (Required Reserve Ratio — RRR):</strong> แก้เงินเฟ้อให้ <em>เพิ่มอัตราสำรอง</em> (ธนาคารพาณิชย์ปล่อยกู้ได้น้อยลง) • แก้เงินฝืดให้ <em>ลดอัตราสำรอง</em> (ปล่อยกู้ได้มากขึ้น)</li>
              <li><strong>การควบคุมสินเชื่อเชิงคุณภาพ:</strong> กำหนดเงื่อนไขการปล่อยสินเชื่อเฉพาะภาคส่วน เช่น เกณฑ์ LTV สินเชื่อบ้าน หรือวงเงินบัตรเครดิต</li>
            </ol>
          </li>
        </ul>
      </div>
    </details>

    <details class="fold-box">
      <summary>3.5.3 นโยบายการคลัง (Fiscal Policy) โดยรัฐบาล (กระทรวงการคลัง)</summary>
      <div class="fold-body">
        <p><strong>นโยบายการคลัง</strong> คือ การใช้ <strong>รายรับ (ภาษีอากร)</strong> และ <strong>รายจ่าย (งบประมาณแผ่นดิน)</strong> รวมถึงการก่อหนี้สาธารณะของรัฐบาล เพื่อบริหารจัดการและรักษาเสถียรภาพทางเศรษฐกิจของประเทศ</p>
        <details class="fold-sub" open>
          <summary>1) รายรับของรัฐบาล (ภาษีทางตรง vs ภาษีทางอ้อม)</summary>
          <div class="fold-body">
            <ul>
              <li><strong>ภาษีทางตรง (Direct Tax):</strong> ภาษีที่ผู้เสียภาษีรับภาระเอง <strong>ผลักภาระให้ผู้อื่นไม่ได้</strong> เช่น ภาษีเงินได้บุคคลธรรมดา (อัตราก้าวหน้า), ภาษีเงินได้นิติบุคคล, ภาษีที่ดินและสิ่งปลูกสร้าง, ภาษีมรดก</li>
              <li><strong>ภาษีทางอ้อม (Indirect Tax):</strong> ภาษีที่ผู้เสียภาษีสามารถ <strong>ผลักภาระไปให้ผู้บริโภคได้</strong> เช่น ภาษีมูลค่าเพิ่ม (VAT 7%), ภาษีสรรพสามิต (สุรา บุหรี่ น้ำมัน รถยนต์), อากรศุลกากร (นำเข้า–ส่งออก)</li>
            </ul>
          </div>
        </details>

        <details class="fold-sub">
          <summary>2) ลักษณะงบประมาณแผ่นดิน 3 ประเภท และการใช้แก้ปัญหาเศรษฐกิจ</summary>
          <div class="fold-body">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ประเภทงบประมาณ</th>
                    <th>ความสัมพันธ์ (รายรับ vs รายจ่าย)</th>
                    <th>ช่วงเวลาที่เลือกใช้</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1. งบประมาณขาดดุล<br>(Deficit Budget)</strong></td>
                    <td><strong>รายจ่าย &gt; รายรับ</strong><br>(รัฐต้องกู้เงินมาชดเชยส่วนที่ขาดดุล)</td>
                    <td>ใช้ในยาม <strong>เศรษฐกิจซบเซา / เงินฝืด</strong> เพื่ออัดฉีดเม็ดเงินเข้าระบบ กระตุ้นการจ้างงานและการบริโภค (นโยบายการคลังแบบขยายตัว)</td>
                  </tr>
                  <tr>
                    <td><strong>2. งบประมาณเกินดุล<br>(Surplus Budget)</strong></td>
                    <td><strong>รายรับ &gt; รายจ่าย</strong><br>(เก็บภาษีได้มากกว่าที่ใช้จ่าย)</td>
                    <td>ใช้ในยาม <strong>เศรษฐกิจร้อนแรง / เงินเฟ้อ</strong> เพื่อดูดซับกำลังซื้อส่วนเกินออกจากระบบ และนำเงินไปชำระหนี้สาธารณะ (นโยบายการคลังแบบหดตัว)</td>
                  </tr>
                  <tr>
                    <td><strong>3. งบประมาณสมดุล<br>(Balanced Budget)</strong></td>
                    <td><strong>รายรับ = รายจ่าย</strong></td>
                    <td>ใช้ในยามที่เศรษฐกิจมีเสถียรภาพปกติ ไม่เฟ้อและไม่ฝืด</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>
      </div>
    </details>
  </section>

  <!-- ==================== 3.6 เศรษฐกิจระหว่างประเทศ ==================== -->
  <section class="card" id="sec-ch3-6">
    <div class="section-title">
      <div class="section-num">3.6</div>
      <h3>เศรษฐกิจระหว่างประเทศ</h3>
    </div>

    <details class="fold-box" open>
      <summary>3.6.1 การค้าระหว่างประเทศ นโยบายการค้า และดุลการชำระเงิน</summary>
      <div class="fold-body">
        <ul>
          <li><strong>สาเหตุและทฤษฎีการค้าระหว่างประเทศ:</strong> ความแตกต่างของทรัพยากร ภูมิอากาศ เทคโนโลยี และต้นทุนการผลิต นำไปสู่ความชำนาญเฉพาะอย่างตาม <em>ทฤษฎีความได้เปรียบโดยสัมบูรณ์ (Adam Smith)</em> และ <em>ทฤษฎีความได้เปรียบโดยเปรียบเทียบ (David Ricardo)</em></li>
          <li><strong>นโยบายการค้าระหว่างประเทศ 2 แนวทาง:</strong>
            <ul>
              <li><strong>นโยบายการค้าเสรี (Free Trade):</strong> ลดอุปสรรคทางการค้า ไม่เก็บภาษีศุลกากรสูง ไม่กำหนดโควตา เพื่อให้เกิดการแข่งขันและผู้บริโภคได้สินค้าราคาถูกคุณภาพดี</li>
              <li><strong>นโยบายการค้าคุ้มกัน (Protectionism):</strong> ปกป้องอุตสาหกรรมในประเทศจากการแข่งขันของสินค้าต่างชาติ เช่น ตั้งกำแพงภาษีศุลกากร (Tariff), กำหนดโควตาจำกัดปริมาณนำเข้า (Quota), การให้เงินอุดหนุนผู้ส่งออก (Subsidy), มาตรการสุขอนามัยและสิ่งแวดล้อม (มาตรการกีดกันที่ไม่ใช่ภาษี: NTBs)</li>
            </ul>
          </li>
          <li><strong>ดุลการค้า (Balance of Trade) vs ดุลการชำระเงิน (Balance of Payments):</strong>
            <ul>
              <li><em>ดุลการค้า:</em> เปรียบเทียบมูลค่า <strong>สินค้าส่งออก</strong> กับ <strong>สินค้านำเข้า</strong> (ส่งออก &gt; นำเข้า = เกินดุลการค้า; ส่งออก &lt; นำเข้า = ขาดดุลการค้า)</li>
              <li><em>ดุลการชำระเงิน:</em> บันทึกรายรับและรายจ่ายระหว่างประเทศ <strong>ทั้งหมด</strong> ทั้งดุลบัญชีเดินสะพัด (สินค้า บริการ ท่องเที่ยว รายได้ เงินโอน) และดุลบัญชีเงินทุนเคลื่อนย้าย</li>
            </ul>
          </li>
        </ul>
      </div>
    </details>

    <details class="fold-box">
      <summary>3.6.2 การลงทุนระหว่างประเทศ และ การเงินระหว่างประเทศ (อัตราแลกเปลี่ยน)</summary>
      <div class="fold-body">
        <ul>
          <li><strong>การลงทุนระหว่างประเทศ 2 รูปแบบ:</strong>
            <ol>
              <li><strong>การลงทุนโดยตรงจากต่างประเทศ (FDI):</strong> ต่างชาติเข้ามาตั้งโรงงาน ถือหุ้นบริหารจัดการโดยตรงในระยะยาว (เช่น ตั้งโรงงานผลิตรถยนต์ EV ในไทย) เกิดการจ้างงานและถ่ายทอดเทคโนโลยี</li>
              <li><strong>การลงทุนในหลักทรัพย์ต่างประเทศ (FPI / Portfolio Investment):</strong> ต่างชาติเข้ามาซื้อหุ้น พันธบัตร หรือตราสารการเงินระยะสั้น–กลาง โดยไม่เข้าไปบริหารกิจการ เงินทุนเคลื่อนย้ายเข้าออกรวดเร็ว</li>
            </ol>
          </li>
          <li><strong>ระบบอัตราแลกเปลี่ยนของไทย:</strong> ปัจจุบันประเทศไทยใช้ระบบ <strong>อัตราแลกเปลี่ยนลอยตัวภายใต้การจัดการ (Managed Float)</strong> (เริ่มใช้หลังวิกฤตต้มยำกุ้ง 2 กรกฎาคม พ.ศ. 2540) ปล่อยให้ค่าเงินบาทเคลื่อนไหวตามอุปสงค์–อุปทานในตลาด แต่ ธปท. สามารถเข้าดูแลหากผันผวนรุนแรงเกินไป</li>
          <li><strong>ผลกระทบจากการเปลี่ยนแปลงค่าเงินบาท (ออกสอบบ่อยมาก!):</strong>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>สถานการณ์ค่าเงินบาท</th>
                    <th>ผู้ที่ได้ประโยชน์</th>
                    <th>ผู้ที่เสียประโยชน์</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>เงินบาทแข็งค่า<br>(เช่น 35 &rarr; 32 บาท/ดอลลาร์)</strong></td>
                    <td>• <strong>ผู้นำเข้าสินค้า/เครื่องจักร/น้ำมัน</strong> (จ่ายเงินบาทน้อยลง)<br>• <strong>ลูกหนี้ต่างประเทศ</strong> (ใช้เงินบาทซื้อดอลลาร์คืนหนี้ถูกลง)<br>• คนไทยไปเที่ยว/เรียนต่อต่างประเทศ</td>
                    <td>• <strong>ผู้ส่งออก</strong> (แลกเงินดอลลาร์กลับเป็นบาทได้น้อยลง)<br>• <strong>ภาคการท่องเที่ยวไทย</strong> (ต่างชาติรู้สึกว่าเที่ยวไทยแพงขึ้น)<br>• เกษตรกรผู้ผลิตสินค้าส่งออก</td>
                  </tr>
                  <tr>
                    <td><strong>เงินบาทอ่อนค่า<br>(เช่น 32 &rarr; 35 บาท/ดอลลาร์)</strong></td>
                    <td>• <strong>ผู้ส่งออก</strong> (ขายได้ดอลลาร์เท่าเดิมแต่แลกเป็นเงินบาทได้มากขึ้น)<br>• <strong>ภาคการท่องเที่ยวไทย</strong> (ต่างชาติรู้สึกว่าเที่ยวไทยถูกลง)<br>• ผู้รับเงินโอนจากต่างประเทศ</td>
                    <td>• <strong>ผู้นำเข้าสินค้า/พลังงาน</strong> (ต้นทุนสินค้านำเข้าแพงขึ้น เสี่ยงเงินเฟ้อ)<br>• <strong>ลูกหนี้ต่างประเทศ</strong> (ภาระหนี้คิดเป็นเงินบาทเพิ่มขึ้น)<br>• คนไทยไปเที่ยวต่างประเทศ</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </li>
        </ul>
      </div>
    </details>

    <details class="fold-box" open>
      <summary>3.6.3 ระดับการรวมกลุ่มทางเศรษฐกิจ กลุ่มความร่วมมือระดับโลก และองค์การระหว่างประเทศ</summary>
      <div class="fold-body">
        <details class="fold-sub" open>
          <summary>1) ระดับการรวมกลุ่มทางเศรษฐกิจระหว่างประเทศ 5 ขั้น (จากหลวมไปแน่นแฟ้น)</summary>
          <div class="fold-body">
            <ol>
              <li><strong>เขตการค้าเสรี (Free Trade Area — FTA):</strong> ยกเลิกภาษีศุลกากรและโควตาระหว่างสมาชิก แต่แต่ละประเทศยังตั้งอัตราภาษีกับประเทศนอกกลุ่มเป็นอิสระ เช่น <strong>AFTA, RCEP</strong></li>
              <li><strong>สหภาพศุลกากร (Customs Union):</strong> ยกเลิกภาษีระหว่างสมาชิก <strong>+ ใช้อัตราภาษีศุลกากรร่วมกัน</strong> กับประเทศนอกกลุ่ม</li>
              <li><strong>ตลาดร่วม (Common Market):</strong> เหมือนสหภาพศุลกากร <strong>+ เคลื่อนย้ายปัจจัยการผลิต (แรงงานและเงินทุน) ได้อย่างเสรี</strong></li>
              <li><strong>สหภาพเศรษฐกิจ (Economic Union):</strong> เหมือนตลาดร่วม <strong>+ ประสานนโยบายการเงิน การคลัง และใช้สกุลเงินเดียวกัน</strong> เช่น <strong>สหภาพยุโรป (EU — ยูโรโซน)</strong></li>
              <li><strong>การรวมกลุ่มทางเศรษฐกิจโดยสมบูรณ์ (Complete Economic Integration):</strong> รวมนโยบายเศรษฐกิจและสถาบันการเมืองเข้าด้วยกันอย่างสมบูรณ์</li>
            </ol>
          </div>
        </details>

        <details class="fold-sub" open>
          <summary>2) กลุ่มความร่วมมือระดับภูมิภาค (Regional Integration): อาเซียน (ASEAN) และ สหภาพยุโรป (EU)</summary>
          <div class="fold-body">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>กลุ่มภูมิภาค</th>
                    <th>ประเทศสมาชิกและที่ตั้งสำคัญ</th>
                    <th>บทบาทและสาระสำคัญ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>อาเซียน (ASEAN)<br>และประชาคมเศรษฐกิจอาเซียน (AEC)</strong></td>
                    <td>• <strong>สมาชิก 10+1 ประเทศในเอเชียตะวันออกเฉียงใต้:</strong> ไทย อินโดนีเซีย มาเลเซีย ฟิลิปปินส์ สิงคโปร์ บรูไน เวียดนาม ลาว เมียนมา กัมพูชา (และรับ <strong>ติมอร์-เลสเต</strong> เป็นสมาชิกลำดับที่ 11)<br>• ก่อตั้ง 8 ส.ค. 2510 (ปฏิญญากรุงเทพฯ) • สำนักเลขาธิการ ณ กรุงจาการ์ตา อินโดนีเซีย</td>
                    <td>• ขับเคลื่อนผ่าน <strong>3 เสาหลัก:</strong> ประชาคมการเมืองและความมั่นคง (APSC), ประชาคมเศรษฐกิจ (AEC) และประชาคมสังคมและวัฒนธรรม (ASCC)<br>• <strong>ด้านเศรษฐกิจ (AEC):</strong> มุ่งสู่การเป็น <strong>ตลาดและฐานการผลิตเดียว</strong> ลดภาษีผ่านเขตการค้าเสรีอาเซียน (AFTA) และเคลื่อนย้ายสินค้า บริการ การลงทุน เงินทุน และแรงงานมีฝีมือ (8 สาขาอาชีพ) อย่างเสรีมากขึ้น</td>
                  </tr>
                  <tr>
                    <td><strong>สหภาพยุโรป (EU)<br>European Union</strong></td>
                    <td>• <strong>สมาชิก 27 ประเทศในทวีปยุโรป:</strong> เช่น เยอรมนี ฝรั่งเศส อิตาลี สเปน เนเธอร์แลนด์ โปแลนด์ สวีเดน ฯลฯ (<em>สหราชอาณาจักร ถอนตัวออกแล้วเรียกว่า Brexit ปี 2020</em>)<br>• สำนักงานใหญ่ ณ กรุงบรัสเซลส์ เบลเยียม</td>
                    <td>• เป็นการรวมกลุ่มที่ก้าวหน้าและแน่นแฟ้นที่สุดในโลกถึงขั้น <strong>สหภาพเศรษฐกิจ (Economic Union)</strong> มีตลาดเดียว (Single Market) เคลื่อนย้ายสินค้า บริการ เงินทุน และประชากรอย่างเสรี<br>• สมาชิก <strong>20 ประเทศ (กลุ่มยูโรโซน: Eurozone)</strong> ใช้สกุลเงิน <strong>ยูโร (Euro: &euro;)</strong> ร่วมกัน ภายใต้การกำกับนโยบายการเงินของธนาคารกลางยุโรป (ECB)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>

        <details class="fold-sub" open>
          <summary>3) กลุ่มข้ามทวีปและเฉพาะด้านเศรษฐกิจ: APEC, BRICS, OPEC และ RCEP</summary>
          <div class="fold-body">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>กลุ่มความร่วมมือ</th>
                    <th>สมาชิกสำคัญ</th>
                    <th>บทบาทและสาระสำคัญ (จุดเน้นออกสอบ)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>APEC</strong><br>(ความร่วมมือทางเศรษฐกิจเอเชีย–แปซิฟิก)</td>
                    <td><strong>21 เขตเศรษฐกิจ</strong> รอบมหาสมุทรแปซิฟิก เช่น ไทย สหรัฐอเมริกา จีน ญี่ปุ่น เกาหลีใต้ รัสเซีย ออสเตรเลีย แคนาดา ชิลี สิงคโปร์ รวมถึง <strong>ฮ่องกง</strong> และ <strong>ไต้หวัน</strong></td>
                    <td>• เวทีหารือแบบเปิดกว้างและสมัครใจ (ไม่มีข้อผูกมัดทางกฎหมาย) เพื่อส่งเสริมการค้าและการลงทุนเสรี ลดอุปสรรคทางธุรกิจ และความร่วมมือทางวิชาการ<br>• <em>จุดเน้นออกสอบ:</em> เรียกสมาชิกแต่ละแห่งว่า <strong>"เขตเศรษฐกิจ" (Economies)</strong> ไม่เรียกว่า "ประเทศ" เนื่องจากมีฮ่องกงและไต้หวันร่วมอยู่ด้วย</td>
                  </tr>
                  <tr>
                    <td><strong>BRICS</strong><br>(กลุ่มประเทศเศรษฐกิจเกิดใหม่ขนาดใหญ่)</td>
                    <td>• <strong>5 ผู้ก่อตั้งหลัก:</strong> บราซิล (Brazil), รัสเซีย (Russia), อินเดีย (India), จีน (China), แอฟริกาใต้ (South Africa)<br>• <strong>สมาชิกใหม่ (BRICS+):</strong> อียิปต์, เอธิโอเปีย, อิหร่าน, สหรัฐอาหรับเอมิเรตส์ (UAE) และอินโดนีเซีย (รวม 10 ประเทศ)</td>
                    <td>• รวมตัวของกลุ่มประเทศกำลังพัฒนาและเศรษฐกิจเกิดใหม่รายใหญ่เพื่อถ่วงดุลอำนาจทางเศรษฐกิจและการเงินกับชาติตะวันตก<br>• จัดตั้ง <strong>ธนาคารเพื่อการพัฒนาใหม่ (New Development Bank — NDB)</strong> ณ นครเซี่ยงไฮ้ และส่งเสริมการใช้สกุลเงินท้องถิ่นค้าขายระหว่างกันเพื่อลดการพึ่งพาเงินดอลลาร์สหรัฐ</td>
                  </tr>
                  <tr>
                    <td><strong>OPEC</strong><br>(องค์การกลุ่มประเทศผู้ส่งน้ำมันออก)</td>
                    <td>• <strong>12 ประเทศผู้ส่งออกน้ำมันรายใหญ่:</strong> เช่น ซาอุดีอาระเบีย (แกนนำหลัก), อิรัก, อิหร่าน, คูเวต, UAE, เวเนซุเอลา, ไนจีเรีย, ลิเบีย, แอลจีเรีย ฯลฯ (สำนักงานใหญ่ ณ กรุงเวียนนา ออสเตรีย)<br>• มีกลุ่มพันธมิตร <strong>OPEC+</strong> ที่ร่วมมือกับผู้ผลิตนอกกลุ่ม เช่น รัสเซีย</td>
                    <td>• ประสานนโยบายด้านปิโตรเลียมและ <strong>กำหนดโควตาปริมาณการผลิตน้ำมันดิบ</strong> ของประเทศสมาชิก เพื่อควบคุมอุปทานและรักษาเสถียรภาพราคาน้ำมันในตลาดโลก (มีลักษณะคล้ายการรวมกลุ่มผูกขาด/คาร์เทลในตลาดผู้ขายน้อยราย)</td>
                  </tr>
                  <tr>
                    <td><strong>RCEP</strong><br>(ความตกลงหุ้นส่วนทางเศรษฐกิจระดับภูมิภาค)</td>
                    <td><strong>15 ประเทศในเอเชีย–แปซิฟิก:</strong> 10 ประเทศอาเซียน + 5 ประเทศคู่เจรจา FTA คือ <strong>จีน, ญี่ปุ่น, เกาหลีใต้, ออสเตรเลีย และนิวซีแลนด์</strong> (<em>อินเดียถอนตัวจากการเจรจา</em>)</td>
                    <td>• เป็น <strong>เขตการค้าเสรี (FTA) ที่ใหญ่ที่สุดในโลก</strong> ทั้งด้านจำนวนประชากรและมูลค่า GDP รวมกัน (เกือบ 30% ของโลก) ช่วยลดภาษีศุลกากรและใช้กฎว่าด้วยถิ่นกำเนิดสินค้าชุดเดียวกัน เชื่อมโยงห่วงโซ่อุปทานในภูมิภาค</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>

        <details class="fold-sub" open>
          <summary>4) กลุ่มหารือนโยบายระดับโลก: G7 และ G20 (มีประเทศไหนบ้าง ทำอะไร)</summary>
          <div class="fold-body">
            <div class="grid-2">
              <div class="mini-card">
                <h5>กลุ่ม G7 (Group of Seven) — 7 ประเทศอุตสาหกรรมชั้นนำ</h5>
                <ul>
                  <li><strong>มีประเทศไหนบ้าง (7 ประเทศ + 1 ผู้แทน):</strong>
                    <ol>
                      <li><strong>สหรัฐอเมริกา</strong> (อเมริกาเหนือ)</li>
                      <li><strong>แคนาดา</strong> (อเมริกาเหนือ)</li>
                      <li><strong>สหราชอาณาจักร</strong> (ยุโรป)</li>
                      <li><strong>ฝรั่งเศส</strong> (ยุโรป)</li>
                      <li><strong>เยอรมนี</strong> (ยุโรป)</li>
                      <li><strong>อิตาลี</strong> (ยุโรป)</li>
                      <li><strong>ญี่ปุ่น</strong> (เอเชีย — ประเทศเดียวในเอเชีย)</li>
                    </ol>
                    <em>(หมายเหตุ: มีผู้แทนจาก <strong>สหภาพยุโรป: EU</strong> เข้าร่วมประชุมด้วย • อดีตเคยเป็น <strong>G8</strong> เมื่อรวมรัสเซียในปี 1998 แต่รัสเซียถูกระงับสมาชิกภาพในปี 2014 กรณีผนวกไครเมีย)</em>
                  </li>
                  <li><strong>ทำอะไร (บทบาทและหน้าที่):</strong>
                    <ul>
                      <li>เป็นเวทีหารือสุดยอดประจำปีของชาติอุตสาหกรรมประชาธิปไตยเสรีนิยมชั้นนำของโลก</li>
                      <li><strong>ประสานนโยบายเศรษฐกิจมหภาค การเงิน อัตราดอกเบี้ย และค่าเงิน</strong> ของกลุ่มประเทศพัฒนาแล้ว</li>
                      <li><strong>กำหนดท่าทีด้านภูมิรัฐศาสตร์และความมั่นคงโลก</strong> เช่น การคว่ำบาตรทางเศรษฐกิจ (Sanctions), การรับมือโลกร้อน, พลังงานสะอาด, AI และการปล่อยกู้/ช่วยเหลือประเทศกำลังพัฒนา</li>
                    </ul>
                  </li>
                </ul>
              </div>

              <div class="mini-card">
                <h5>กลุ่ม G20 (Group of Twenty) — 20 เศรษฐกิจขนาดใหญ่ของโลก</h5>
                <ul>
                  <li><strong>มีประเทศไหนบ้าง (19 ประเทศ + 2 องค์กรภูมิภาค):</strong>
                    <ul>
                      <li><strong>กลุ่ม G7 (7 ประเทศ):</strong> สหรัฐอเมริกา, แคนาดา, สหราชอาณาจักร, ฝรั่งเศส, เยอรมนี, อิตาลี, ญี่ปุ่น</li>
                      <li><strong>กลุ่มเศรษฐกิจเกิดใหม่และกำลังพัฒนา (12 ประเทศ):</strong> จีน, อินเดีย, รัสเซีย, บราซิล, ออสเตรเลีย, เกาหลีใต้, <strong>อินโดนีเซีย</strong> (<em>ประเทศเดียวจากอาเซียน</em>), ซาอุดีอาระเบีย, ตุรกี, อาร์เจนตินา, เม็กซิโก, แอฟริกาใต้</li>
                      <li><strong>องค์กรระดับภูมิภาค (2 องค์กร):</strong> <strong>สหภาพยุโรป (EU)</strong> และ <strong>สหภาพแอฟริกา (African Union — AU)</strong></li>
                    </ul>
                  </li>
                  <li><strong>ทำอะไร (บทบาทและหน้าที่):</strong>
                    <ul>
                      <li>เป็นเวทีความร่วมมือทางเศรษฐกิจที่เชื่อม <strong>ชาติพัฒนาแล้วกับชาติเศรษฐกิจเกิดใหม่</strong> เข้าด้วยกัน (ครองสัดส่วน GDP กว่า 80% ของโลก)</li>
                      <li><strong>รักษาเสถียรภาพการเงินโลกและแก้ปัญหาวิกฤตเศรษฐกิจ</strong> ระหว่างประเทศ (มีบทบาทหลักตั้งแต่ช่วงวิกฤตการเงินโลกปี 2008)</li>
                      <li><strong>ปฏิรูประบบภาษีระหว่างประเทศ</strong> (เช่น ข้อตกลงภาษีนิติบุคคลขั้นต่ำ 15% ทั่วโลก), แก้ปัญหาหนี้สินของประเทศยากจน, ความมั่นคงทางอาหาร–พลังงาน และการเปลี่ยนผ่านสู่เศรษฐกิจสีเขียว</li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </details>

        <details class="fold-sub" open>
          <summary>5) องค์การระหว่างประเทศหลัก (UN, WTO, IMF, ธนาคารโลก) และพันธมิตรด้านความมั่นคง/ค่ายการเมือง</summary>
          <div class="fold-body">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>องค์การระหว่างประเทศ</th>
                    <th>ข้อมูลพื้นฐาน / สำนักงานใหญ่</th>
                    <th>บทบาทและหน้าที่สำคัญ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>UN (องค์การสหประชาชาติ)</strong><br>United Nations</td>
                    <td>• สมาชิก 193 ประเทศ (ก่อตั้งปี 1945 หลังสงครามโลกครั้งที่ 2)<br>• สำนักงานใหญ่ ณ นครนิวยอร์ก สหรัฐอเมริกา</td>
                    <td>• <strong>ด้านความมั่นคง:</strong> รักษาสันติภาพโลกผ่าน <strong>คณะมนตรีความมั่นคง (UNSC)</strong> ที่มีสมาชิกถาวร 5 ชาติผู้มีสิทธิยับยั้ง (Veto) คือ สหรัฐฯ อังกฤษ ฝรั่งเศส รัสเซีย จีน<br>• <strong>ด้านเศรษฐกิจและสังคม:</strong> ขับเคลื่อน <strong>เป้าหมายการพัฒนาที่ยั่งยืน (SDGs 17 ข้อ)</strong> ผ่านหน่วยงานเฉพาะทาง เช่น UNDP (พัฒนา), UNCTAD (การค้าและการพัฒนา), ILO (แรงงาน), FAO (อาหารและเกษตร)</td>
                  </tr>
                  <tr>
                    <td><strong>WTO (องค์การการค้าโลก)</strong><br>World Trade Organization</td>
                    <td>• สมาชิกกว่า 166 แห่ง (พัฒนามาจาก GATT ปี 1995)<br>• สำนักงานใหญ่ ณ นครเจนีวา สวิตเซอร์แลนด์</td>
                    <td>• กำกับดูแลกติกาการค้าระหว่างประเทศให้เสรีและเป็นธรรม เจรจาลดภาษีศุลกากรและมาตรการกีดกันทางการค้า<br>• ทำหน้าที่เป็นศาล/กลไก <strong>ระงับข้อพิพาททางการค้า</strong> ระหว่างประเทศสมาชิก</td>
                  </tr>
                  <tr>
                    <td><strong>IMF (กองทุนการเงินระหว่างประเทศ)</strong><br>International Monetary Fund</td>
                    <td>• สมาชิก 191 ประเทศ (ก่อตั้งปี 1944)<br>• สำนักงานใหญ่ ณ กรุงวอชิงตัน ดี.ซี. สหรัฐอเมริกา</td>
                    <td>• รักษาเสถียรภาพทางการเงินและอัตราแลกเปลี่ยนระหว่างประเทศ<br>• <strong>ให้กู้ยืมเงินระยะสั้น</strong> พร้อมเงื่อนไขปรับโครงสร้างเศรษฐกิจแก่ประเทศสมาชิกที่ประสบ <strong>วิกฤตดุลการชำระเงิน / ขาดแคลนทุนสำรองระหว่างประเทศ</strong> (เช่น ช่วยเหลือไทยช่วงวิกฤตต้มยำกุ้ง ปี 2540)</td>
                  </tr>
                  <tr>
                    <td><strong>World Bank (ธนาคารโลก)</strong></td>
                    <td>• สมาชิก 189 ประเทศ (ก่อตั้งปี 1944)<br>• สำนักงานใหญ่ ณ กรุงวอชิงตัน ดี.ซี. สหรัฐอเมริกา</td>
                    <td>• <strong>ให้กู้ยืมเงินระยะยาวอัตราดอกเบี้ยต่ำ</strong> เงินให้เปล่า และความช่วยเหลือทางวิชาการแก่ประเทศกำลังพัฒนา เพื่อลงทุนโครงสร้างพื้นฐาน (ถนน เขื่อน พลังงาน การศึกษา) และ <strong>ขจัดความยากจนในระยะยาว</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="mini-card" style="margin-top:12px;">
              <h5>พันธมิตรด้านความมั่นคงและค่ายการเมืองต่าง ๆ (ภูมิรัฐศาสตร์ที่มีผลต่อเศรษฐกิจโลก)</h5>
              <ul>
                <li><strong>NATO (องค์การสนธิสัญญาแอตแลนติกเหนือ):</strong> พันธมิตรทางทหารและความมั่นคงของชาติตะวันตก นำโดย <strong>สหรัฐอเมริกา แคนาดา และประเทศในยุโรป</strong> (32 ประเทศ เช่น สวีเดนและฟินแลนด์เข้าร่วมล่าสุด) ยึดหลักป้องกันร่วมกัน (Article 5) มีบทบาทสำคัญในความมั่นคงยุโรปและการใช้มาตรการคว่ำบาตรทางเศรษฐกิจ</li>
                <li><strong>QUAD (กรอบความร่วมมือจตุภาคีด้านความมั่นคง):</strong> พันธมิตร 4 ประเทศในอินโด–แปซิฟิก ได้แก่ <strong>สหรัฐอเมริกา ญี่ปุ่น อินเดีย และออสเตรเลีย</strong> ร่วมมือด้านเสรีภาพการเดินเรือ ความมั่นคงห่วงโซ่อุปทานเซมิคอนดักเตอร์ และถ่วงดุลอิทธิพลของจีน</li>
                <li><strong>AUKUS (ความร่วมมือไตรภาคีด้านความมั่นคง):</strong> พันธมิตรความมั่นคงและเทคโนโลยีทางทหารขั้นสูงระหว่าง <strong>ออสเตรเลีย สหราชอาณาจักร และสหรัฐอเมริกา</strong> (เช่น โครงการเรือดำน้ำพลังงานนิวเคลียร์ เทคโนโลยี AI และควอนตัม)</li>
                <li><strong>SCO (องค์การความร่วมมือเซี่ยงไฮ้ — Shanghai Cooperation Organisation):</strong> กลุ่มความร่วมมือด้านความมั่นคง การเมือง และเศรษฐกิจในยูเรเชีย นำโดย <strong>จีนและรัสเซีย</strong> ร่วมกับ <strong>อินเดีย ปากีสถาน อิหร่าน เบลารุส และกลุ่มประเทศเอเชียกลาง</strong> เพื่อรักษาเสถียรภาพภูมิภาคและถ่วงดุลอำนาจชาติตะวันตก</li>
                <li><strong>ขบวนการไม่ฝักใฝ่ฝ่ายใด (NAM — Non-Aligned Movement) และกลุ่มโลกใต้ (Global South):</strong> การรวมตัวของประเทศกำลังพัฒนาในเอเชีย แอฟริกา และลาตินอเมริกา (รวมถึงไทย) ที่ไม่ผูกมัดเข้ากับค่ายมหาอำนาจใดค่ายหนึ่ง เพื่อรักษาความเป็นอิสระทางนโยบายและเรียกร้องความเป็นธรรมทางเศรษฐกิจแก่ประเทศกำลังพัฒนา</li>
              </ul>
              <div class="callout info" style="margin-top:10px; margin-bottom:0;">
                <strong>เชื่อมโยงเข้าสู่ข้อสอบเศรษฐศาสตร์:</strong> ความขัดแย้งระหว่างค่ายการเมืองและพันธมิตรความมั่นคง (Geopolitics) ส่งผลกระทบโดยตรงต่อเศรษฐกิจโลก เช่น การเกิด <strong>สงครามการค้าและเทคโนโลยี (Trade &amp; Tech War)</strong>, การคว่ำบาตรทางเศรษฐกิจ (Sanctions), การย้ายฐานการผลิตไปยังประเทศพันธมิตรที่ไว้ใจได้ (<strong>Friend-shoring</strong>) และการแยกขั้วห่วงโซ่อุปทานโลก
              </div>
            </div>
          </div>
        </details>
      </div>
    </details>

    <div class="chapter-footer-nav" data-auto-nav="true"></div>
  </section>
</div>
`;

// ==================== INTERACTIVE DEMAND & SUPPLY SIMULATOR ====================
function setEconPreset(dShift, sShift, marketP) {
  const sD = document.getElementById('sliderShiftD');
  const sS = document.getElementById('sliderShiftS');
  const sP = document.getElementById('sliderMarketP');
  if (!sD || !sS || !sP) return;

  sD.value = dShift;
  sS.value = sShift;

  // คำนวณดุลยภาพใหม่: Qd = 100 + dShift - P, Qs = sShift + P
  // ดุลยภาพ: 100 + dShift - P* = sShift + P*  =>  P* = 50 + (dShift - sShift) / 2
  const eqP = Math.round(50 + (dShift - sShift) / 2);
  sP.value = marketP === 0 ? eqP : marketP;
  updateEconSim();
}

function updateEconSim() {
  const svg = document.getElementById('econSvg');
  const box = document.getElementById('econReadingBox');
  const sD = document.getElementById('sliderShiftD');
  const sS = document.getElementById('sliderShiftS');
  const sP = document.getElementById('sliderMarketP');
  if (!svg || !box || !sD || !sS || !sP) return;

  const dShift = parseFloat(sD.value) || 0;
  const sShift = parseFloat(sS.value) || 0;
  const P = parseFloat(sP.value) || 50;

  // อัปเดตป้ายค่าบนสไลเดอร์
  const badgeD = document.getElementById('valShiftD');
  const badgeS = document.getElementById('valShiftS');
  const badgeP = document.getElementById('valMarketP');
  if (badgeD) {
    badgeD.textContent = dShift > 0 ? `+${dShift} (เลื่อนขวา)` : dShift < 0 ? `${dShift} (เลื่อนซ้าย)` : '0 (คงที่)';
  }
  if (badgeS) {
    badgeS.textContent = sShift > 0 ? `+${sShift} (เลื่อนขวา)` : sShift < 0 ? `${sShift} (เลื่อนซ้าย)` : '0 (คงที่)';
  }

  // แบบจำลองเชิงเส้นมาตรฐาน:
  // เดิม: Qd1 = 100 - P, Qs1 = P  =>  P1* = 50, Q1* = 50
  // ใหม่: Qd2 = (100 + dShift) - P, Qs2 = sShift + P
  const eqP1 = 50;
  const eqQ1 = 50;
  const eqP2 = 50 + (dShift - sShift) / 2;
  const eqQ2 = 50 + (dShift + sShift) / 2;

  const Qd = Math.max(0, Math.min(120, 100 + dShift - P));
  const Qs = Math.max(0, Math.min(120, sShift + P));

  if (badgeP) {
    const diffEq = Math.abs(P - eqP2);
    badgeP.textContent = diffEq < 0.5 ? `${P} บาท (ตรงดุลยภาพ)` : `${P} บาท`;
  }

  // แปลงพิกัด (Q: 0..115 -> x: 75..590, P: 0..100 -> y: 300..35)
  const mapX = q => 75 + (Math.max(0, Math.min(115, q)) / 115) * 515;
  const mapY = p => 300 - (Math.max(0, Math.min(100, p)) / 100) * 265;

  // จุดปลายเส้น D เดิม (P=92 -> Q=8, P=8 -> Q=92)
  const d1x1 = mapX(8), d1y1 = mapY(92);
  const d1x2 = mapX(92), d1y2 = mapY(8);

  // จุดปลายเส้น S เดิม (P=8 -> Q=8, P=92 -> Q=92)
  const s1x1 = mapX(8), s1y1 = mapY(8);
  const s1x2 = mapX(92), s1y2 = mapY(92);

  // จุดปลายเส้น D ใหม่: Qd2 = 100 + dShift - P
  const pDTop = Math.min(95, 92 + dShift);
  const qDTop = 100 + dShift - pDTop;
  const qDBot = Math.min(112, 92 + dShift);
  const pDBot = 100 + dShift - qDBot;
  const d2x1 = mapX(qDTop), d2y1 = mapY(pDTop);
  const d2x2 = mapX(qDBot), d2y2 = mapY(pDBot);

  // จุดปลายเส้น S ใหม่: Qs2 = sShift + P
  const pSBot = Math.max(5, 8 - sShift);
  const qSBot = sShift + pSBot;
  const qSTop = Math.min(112, 92 + sShift);
  const pSTop = qSTop - sShift;
  const s2x1 = mapX(qSBot), s2y1 = mapY(pSBot);
  const s2x2 = mapX(qSTop), s2y2 = mapY(pSTop);

  const e1x = mapX(eqQ1), e1y = mapY(eqP1);
  const e2x = mapX(eqQ2), e2y = mapY(eqP2);
  const py = mapY(P);
  const qdx = mapX(Qd), qsx = mapX(Qs);

  let html = `
    <rect x="0" y="0" width="640" height="350" rx="12" fill="#ffffff"/>
    <g stroke="#f1f5f9" stroke-width="1">
      <line x1="75" y1="${mapY(25)}" x2="595" y2="${mapY(25)}"/>
      <line x1="75" y1="${mapY(50)}" x2="595" y2="${mapY(50)}"/>
      <line x1="75" y1="${mapY(75)}" x2="595" y2="${mapY(75)}"/>
      <line x1="${mapX(25)}" y1="30" x2="${mapX(25)}" y2="300"/>
      <line x1="${mapX(50)}" y1="30" x2="${mapX(50)}" y2="300"/>
      <line x1="${mapX(75)}" y1="30" x2="${mapX(75)}" y2="300"/>
      <line x1="${mapX(100)}" y1="30" x2="${mapX(100)}" y2="300"/>
    </g>

    <line x1="75" y1="25" x2="75" y2="300" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="75" y1="300" x2="600" y2="300" stroke="#1e293b" stroke-width="2.2"/>
    <text x="20" y="28" font-size="13" font-weight="700" fill="#0f172a">ราคา (P)</text>
    <text x="545" y="334" font-size="13" font-weight="700" fill="#0f172a">ปริมาณ (Q)</text>
    <text x="52" y="316" font-size="11" fill="#64748b">0</text>
  `;

  if (dShift !== 0) {
    html += `
      <line x1="${d1x1}" y1="${d1y1}" x2="${d1x2}" y2="${d1y2}" stroke="#fda4af" stroke-width="2.2" stroke-dasharray="6,4"/>
      <text x="${d1x2 + 4}" y="${d1y2 + 4}" font-size="12" font-weight="600" fill="#fb7185">D₁</text>
      <line x1="${d2x1}" y1="${d2y1}" x2="${d2x2}" y2="${d2y2}" stroke="#e11d48" stroke-width="3.4" stroke-linecap="round"/>
      <text x="${d2x2 + 4}" y="${d2y2 + 4}" font-size="13" font-weight="700" fill="#be123c">D₂</text>
    `;
    const arrowY = mapY(68);
    const xStart = mapX(100 - 68);
    const xEnd = mapX(100 + dShift - 68);
    const dir = xEnd > xStart ? -5 : 5;
    html += `
      <line x1="${xStart}" y1="${arrowY}" x2="${xEnd}" y2="${arrowY}" stroke="#be123c" stroke-width="2.2"/>
      <polygon points="${xEnd},${arrowY} ${xEnd + dir},${arrowY - 4} ${xEnd + dir},${arrowY + 4}" fill="#be123c"/>
    `;
  } else {
    html += `
      <line x1="${d1x1}" y1="${d1y1}" x2="${d1x2}" y2="${d1y2}" stroke="#e11d48" stroke-width="3.4" stroke-linecap="round"/>
      <text x="${d1x2 + 5}" y="${d1y2 + 4}" font-size="13" font-weight="700" fill="#be123c">D (อุปสงค์)</text>
    `;
  }

  if (sShift !== 0) {
    html += `
      <line x1="${s1x1}" y1="${s1y1}" x2="${s1x2}" y2="${s1y2}" stroke="#5eead4" stroke-width="2.2" stroke-dasharray="6,4"/>
      <text x="${s1x2 + 4}" y="${s1y2}" font-size="12" font-weight="600" fill="#14b8a6">S₁</text>
      <line x1="${s2x1}" y1="${s2y1}" x2="${s2x2}" y2="${s2y2}" stroke="#0f766e" stroke-width="3.4" stroke-linecap="round"/>
      <text x="${s2x2 + 4}" y="${s2y2}" font-size="13" font-weight="700" fill="#0f766e">S₂</text>
    `;
    const arrowY = mapY(32);
    const xStart = mapX(32);
    const xEnd = mapX(sShift + 32);
    const dir = xEnd > xStart ? -5 : 5;
    html += `
      <line x1="${xStart}" y1="${arrowY}" x2="${xEnd}" y2="${arrowY}" stroke="#0f766e" stroke-width="2.2"/>
      <polygon points="${xEnd},${arrowY} ${xEnd + dir},${arrowY - 4} ${xEnd + dir},${arrowY + 4}" fill="#0f766e"/>
    `;
  } else {
    html += `
      <line x1="${s1x1}" y1="${s1y1}" x2="${s1x2}" y2="${s1y2}" stroke="#0f766e" stroke-width="3.4" stroke-linecap="round"/>
      <text x="${s1x2 + 5}" y="${s1y2}" font-size="13" font-weight="700" fill="#0f766e">S (อุปทาน)</text>
    `;
  }

  if (dShift !== 0 || sShift !== 0) {
    html += `
      <line x1="75" y1="${e1y}" x2="${e1x}" y2="${e1y}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/>
      <line x1="${e1x}" y1="${e1y}" x2="${e1x}" y2="300" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/>
      <circle cx="${e1x}" cy="${e1y}" r="5" fill="#94a3b8"/>
      <text x="${e1x - 18}" y="${e1y - 9}" font-size="11" font-weight="700" fill="#64748b">E₁</text>
    `;
  }

  const eqLabel = (dShift !== 0 || sShift !== 0) ? `E₂ (${eqP2}, ${eqQ2})` : `E (${eqP2}, ${eqQ2})`;
  html += `
    <line x1="75" y1="${e2y}" x2="${e2x}" y2="${e2y}" stroke="#475569" stroke-width="1.5" stroke-dasharray="4,3"/>
    <line x1="${e2x}" y1="${e2y}" x2="${e2x}" y2="300" stroke="#475569" stroke-width="1.5" stroke-dasharray="4,3"/>
    <circle cx="${e2x}" cy="${e2y}" r="6.5" fill="#f59e0b" stroke="#0f172a" stroke-width="1.8"/>
    <text x="${e2x + 9}" y="${e2y - 7}" font-size="12" font-weight="700" fill="#b45309">${eqLabel}</text>
    <text x="38" y="${e2y + 4}" font-size="11" font-weight="700" fill="#b45309">P*=${eqP2}</text>
    <text x="${e2x - 16}" y="316" font-size="11" font-weight="700" fill="#b45309">Q*=${eqQ2}</text>
  `;

  const diffP = P - eqP2;
  if (Math.abs(diffP) >= 0.5) {
    const lineColor = diffP > 0 ? '#7c3aed' : '#2563eb';
    html += `
      <line x1="75" y1="${py}" x2="590" y2="${py}" stroke="${lineColor}" stroke-width="2" stroke-dasharray="6,4"/>
      <text x="34" y="${py + 4}" font-size="11" font-weight="700" fill="${lineColor}">P=${P}</text>
      <circle cx="${qdx}" cy="${py}" r="4.5" fill="#e11d48"/>
      <circle cx="${qsx}" cy="${py}" r="4.5" fill="#0f766e"/>
      <line x1="${qdx}" y1="${py}" x2="${qdx}" y2="300" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="3,3"/>
      <line x1="${qsx}" y1="${py}" x2="${qsx}" y2="300" stroke="#0f766e" stroke-width="1.2" stroke-dasharray="3,3"/>
    `;
    const xLeft = Math.min(qdx, qsx);
    const xRight = Math.max(qdx, qsx);
    if (xRight - xLeft > 12) {
      const midX = (xLeft + xRight) / 2;
      const gapText = diffP > 0 ? `ล้นตลาด (${(Qs - Qd).toFixed(0)} หน่วย)` : `ขาดตลาด (${(Qd - Qs).toFixed(0)} หน่วย)`;
      html += `
        <line x1="${xLeft}" y1="${py}" x2="${xRight}" y2="${py}" stroke="${lineColor}" stroke-width="4.5"/>
        <text x="${midX}" y="${py - 8}" text-anchor="middle" font-size="11" font-weight="700" fill="${lineColor}">${gapText}</text>
      `;
    }
  }

  svg.innerHTML = html;

  let shiftSummary = '';
  if (dShift === 0 && sShift === 0) {
    shiftSummary = `<strong>สถานะเส้นกราฟ:</strong> เส้นอุปสงค์ (D) และเส้นอุปทาน (S) อยู่ที่ตำแหน่งเริ่มต้น • ดุลยภาพอยู่ที่ <span class="highlight">P* = ${eqP2} บาท, Q* = ${eqQ2} หน่วย</span>`;
  } else {
    const dTxt = dShift > 0 ? `เส้น D เลื่อนขวา (+${dShift})` : dShift < 0 ? `เส้น D เลื่อนซ้าย (${dShift})` : 'เส้น D คงที่';
    const sTxt = sShift > 0 ? `เส้น S เลื่อนขวา (+${sShift})` : sShift < 0 ? `เส้น S เลื่อนซ้าย (${sShift})` : 'เส้น S คงที่';
    const pCompare = eqP2 > eqP1 ? `สูงขึ้น (${eqP1} &rarr; ${eqP2} บาท)` : eqP2 < eqP1 ? `ลดลง (${eqP1} &rarr; ${eqP2} บาท)` : `คงเดิม (${eqP2} บาท)`;
    const qCompare = eqQ2 > eqQ1 ? `เพิ่มขึ้น (${eqQ1} &rarr; ${eqQ2} หน่วย)` : eqQ2 < eqQ1 ? `ลดลง (${eqQ1} &rarr; ${eqQ2} หน่วย)` : `คงเดิม (${eqQ2} หน่วย)`;
    shiftSummary = `<strong>ผลการเลื่อนเส้น:</strong> ${dTxt} และ ${sTxt} &rarr; จุดดุลยภาพเปลี่ยนจาก E₁(50, 50) เป็น <span class="highlight">E₂(P* = ${eqP2} บาท, Q* = ${eqQ2} หน่วย)</span> • ราคาดุลยภาพ <strong>${pCompare}</strong> และปริมาณดุลยภาพ <strong>${qCompare}</strong>`;
  }

  let marketStatus = '';
  if (Math.abs(diffP) < 0.5) {
    marketStatus = `<div class="sub">⚖️ <strong>ภาวะตลาด ณ ราคา ${P} บาท:</strong> ปริมาณเสนอซื้อ (Q<sub>d</sub> = ${Qd.toFixed(0)}) เท่ากับ ปริมาณเสนอขาย (Q<sub>s</sub> = ${Qs.toFixed(0)}) ตลาดอยู่ในภาวะสมดุลพอดี</div>`;
  } else if (diffP > 0) {
    const surplus = (Qs - Qd).toFixed(0);
    marketStatus = `<div class="sub"><span class="warn-txt">⚠️ ราคาสูงกว่าดุลยภาพ (เช่น นโยบายประกันราคาขั้นต่ำ Price Floor):</span> ผู้ขายอยากขาย Q<sub>s</sub> = ${Qs.toFixed(0)} หน่วย แต่ผู้ซื้อซื้อเพียง Q<sub>d</sub> = ${Qd.toFixed(0)} หน่วย &rarr; เกิด <strong>อุปทานส่วนเกิน (สินค้าล้นตลาด) ${surplus} หน่วย</strong></div>`;
  } else {
    const shortage = (Qd - Qs).toFixed(0);
    marketStatus = `<div class="sub"><span class="danger-txt">🚨 ราคาต่ำกว่าดุลยภาพ (เช่น นโยบายควบคุมราคาขั้นสูง Price Ceiling):</span> ผู้ซื้อต้องการซื้อ Q<sub>d</sub> = ${Qd.toFixed(0)} หน่วย แต่ผู้ขายนำมาขายเพียง Q<sub>s</sub> = ${Qs.toFixed(0)} หน่วย &rarr; เกิด <strong>อุปสงค์ส่วนเกิน (สินค้าขาดตลาด) ${shortage} หน่วย</strong></div>`;
  }

  box.innerHTML = shiftSummary + marketStatus;
}

if (typeof window.toggleAllFolds !== 'function') {
  window.toggleAllFolds = function (viewId, shouldOpen) {
    const root = document.getElementById(viewId);
    if (!root) return;
    root.querySelectorAll('details.fold-box, details.fold-sub').forEach(el => {
      el.open = Boolean(shouldOpen);
    });
  };
}

if (typeof window.ensureFoldBoxStyles !== 'function') {
  window.ensureFoldBoxStyles = function () {
    if (document.getElementById('foldBoxFallbackStyle')) return;
    const style = document.createElement('style');
    style.id = 'foldBoxFallbackStyle';
    style.textContent = `
      details.fold-box {
        background: #fffcf8;
        border: 1px solid #f0dfd0;
        border-radius: 12px;
        margin: 14px 0;
        overflow: hidden;
        transition: border-color 0.18s, box-shadow 0.18s;
      }
      details.fold-box[open] {
        border-color: #FF9933;
        box-shadow: 0 4px 14px rgba(255, 153, 51, 0.1);
      }
      details.fold-box > summary {
        list-style: none;
        cursor: pointer;
        padding: 13px 16px;
        font-weight: 700;
        font-size: 1.01rem;
        color: #8a3f00;
        background: #fff3e6;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        user-select: none;
      }
      details.fold-box > summary::-webkit-details-marker { display: none; }
      details.fold-box > summary::after {
        content: '▸';
        font-size: 0.95rem;
        color: #c25e00;
        transition: transform 0.2s ease;
        flex-shrink: 0;
      }
      details.fold-box[open] > summary::after { transform: rotate(90deg); }
      details.fold-box > .fold-body {
        padding: 14px 18px 16px;
        background: #ffffff;
      }
      details.fold-sub {
        background: #fffaf5;
        border: 1px solid #f3e5d8;
        border-radius: 10px;
        margin: 10px 0;
        overflow: hidden;
      }
      details.fold-sub > summary {
        list-style: none;
        cursor: pointer;
        padding: 10px 14px;
        font-weight: 600;
        font-size: 0.95rem;
        color: #c25e00;
        background: #fff7ed;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        user-select: none;
      }
      details.fold-sub > summary::-webkit-details-marker { display: none; }
      details.fold-sub > summary::after {
        content: '+';
        font-weight: 700;
        font-size: 1.05rem;
        color: #c25e00;
        flex-shrink: 0;
      }
      details.fold-sub[open] > summary::after { content: '−'; }
      details.fold-sub > .fold-body {
        padding: 12px 15px 14px;
        background: #ffffff;
      }
    `;
    document.head.appendChild(style);
  };
}

registerChapter({
  id: 'ch3',
  subNavHtml: CH3_SUBNAV_HTML,
  contentHtml: CH3_HTML,
  init: function initChapter3() {
    ensureFoldBoxStyles();
    updateEconSim();
  }
});
