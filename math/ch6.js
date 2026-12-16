window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
window.MATH_CHAPTERS.ch6 = `
<style>
  /* สไตล์เฉพาะสำหรับบทที่ 6: เศษส่วนแนวตั้ง รูทครอบครบ ตัดคำภาษาไทย และโครงสร้างสูตรคู่ภาพขยาย */
  #ch6-view {
    word-break: normal;
    overflow-wrap: break-word;
    line-break: strict;
  }
  #ch6-view .nw {
    white-space: nowrap;
  }
  #ch6-view .ch6-topic {
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 16px;
    background: #ffffff;
    margin-bottom: 18px;
  }
  #ch6-view .ch6-topic:last-of-type {
    margin-bottom: 0;
  }
  #ch6-view .ch6-topic-head {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin: 0 0 12px 0;
    font-size: 1.05rem;
    font-weight: 700;
    color: #0f172a;
  }
  #ch6-view .formula-box .eq-line {
    display: block;
    line-height: 2.2;
    padding-left: 1.05em;
    text-indent: -1.05em;
    margin-bottom: 6px;
  }
  #ch6-view .formula-box .eq-line:last-child {
    margin-bottom: 0;
  }
  #ch6-view .ch6-fig-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin-top: 14px;
  }
  @media (max-width: 860px) {
    #ch6-view .ch6-fig-grid {
      grid-template-columns: 1fr;
    }
  }
  #ch6-view .ch6-fig-card {
    background: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    padding: 10px 12px 12px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  #ch6-view .ch6-fig-title {
    font-size: 0.9rem;
    font-weight: 700;
    color: #1e293b;
    margin: 0 0 8px 0;
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
  #ch6-view .ch6-svg-wrap {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    overflow: hidden;
  }
  #ch6-view .ch6-fig-note {
    margin-top: 8px;
    padding: 8px 10px;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    font-size: 0.86rem;
    line-height: 1.95;
    color: #334155;
  }
  #ch6-view .ch6-fig-note .note-row {
    display: block;
    padding-left: 0.95em;
    text-indent: -0.95em;
  }

  /* เศษส่วนแนวตั้ง */
  #ch6-view .m-frac {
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
  #ch6-view .m-frac > .m-num {
    display: block;
    padding: 0 0.28em 0.14em;
    border-bottom: 1.35px solid currentColor;
    text-align: center;
    text-indent: 0;
  }
  #ch6-view .m-frac > .m-den {
    display: block;
    padding: 0.14em 0.28em 0;
    text-align: center;
    text-indent: 0;
  }

  /* วงเล็บทรงสูงสำหรับครอบเศษส่วน */
  #ch6-view .m-paren-tall {
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
    white-space: nowrap;
    text-indent: 0;
  }
  #ch6-view .m-paren-tall > .m-p {
    font-size: 1.7em;
    font-weight: 400;
    line-height: 1;
    margin: 0 0.04em;
  }

  /* เครื่องหมายรากที่สองแบบครอบครบส่วน */
  #ch6-view .m-sqrt {
    display: inline-block;
    position: relative;
    padding-left: 0.66em;
    vertical-align: baseline;
    white-space: nowrap;
    text-indent: 0;
    margin: 0 0.06em;
  }
  #ch6-view .m-sqrt-hook {
    position: absolute;
    left: 0;
    top: 0;
    width: 0.68em;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  #ch6-view .m-sqrt-body {
    display: block;
    border-top: 1.4px solid currentColor;
    padding: 0.08em 0.22em 0.02em 0.1em;
    line-height: 1.24;
    text-indent: 0;
  }
</style>

<div class="chapter-view active" id="ch6-view">
  <section class="hero">
    <span class="hero-tag">คณิตศาสตร์ ม.4 เพิ่มเติม สสวท. (หลักสูตร 2560) • บทที่ 6</span>
    <h2>เรขาคณิตวิเคราะห์และภาคตัดกรวย — สรุปทบทวนสอบ</h2>
    <p>ตรงตามกรอบเนื้อหาหลักสูตร สสวท. ปรับปรุง 2560: เรขาคณิตวิเคราะห์ (จุด เส้นตรง ความชัน ระยะห่าง) และภาคตัดกรวยทั้ง 4 ชนิด (วงกลม พาราโบลา วงรี ไฮเพอร์โบลา) พร้อมแผนภาพขยายสูตรและส่วนประกอบครบทุกกรณี</p>
  </section>

  <!-- SECTION 6.1 (หัวข้อเดียวรวมสูตรพร้อมแผนภาพขยายสูตรครบทุกกรณี) -->
  <section class="card" id="sec-ch6-formulas">
    <div class="section-title">
      <div class="section-num">6.1</div>
      <h3>รวมสูตรและแผนภาพประกอบเรขาคณิตวิเคราะห์และภาคตัดกรวย</h3>
    </div>

    <!-- ==================== 1. เรขาคณิตวิเคราะห์ ==================== -->
    <div class="ch6-topic">
      <h4 class="ch6-topic-head"><span class="pill blue">1</span> เรขาคณิตวิเคราะห์ (จุด เส้นตรง ความชัน และระยะห่าง)</h4>
      <div class="formula-box">
        <span class="eq-line">•&nbsp;ระยะห่างระหว่างจุด <span class="nw">(<var>x</var><sub>1</sub>, <var>y</var><sub>1</sub>)</span> กับ <span class="nw">(<var>x</var><sub>2</sub>, <var>y</var><sub>2</sub>)</span>: <span class="nw"><var>d</var> = <span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body">(<var>x</var><sub>2</sub> − <var>x</var><sub>1</sub>)<sup>2</sup> + (<var>y</var><sub>2</sub> − <var>y</var><sub>1</sub>)<sup>2</sup></span></span></span></span>
        <span class="eq-line">•&nbsp;จุดกึ่งกลางส่วนของเส้นตรง: <span class="nw"><var>M</var> = <span class="m-paren-tall"><span class="m-p">(</span><span class="m-frac"><span class="m-num"><var>x</var><sub>1</sub> + <var>x</var><sub>2</sub></span><span class="m-den">2</span></span>, <span class="m-frac"><span class="m-num"><var>y</var><sub>1</sub> + <var>y</var><sub>2</sub></span><span class="m-den">2</span></span><span class="m-p">)</span></span></span></span>
        <span class="eq-line">•&nbsp;จุดแบ่งภายในตามอัตราส่วน <span class="nw"><var>P</var><sub>1</sub><var>P</var> : <var>PP</var><sub>2</sub> = <var>m</var> : <var>n</var></span>: <span class="nw"><var>P</var> = <span class="m-paren-tall"><span class="m-p">(</span><span class="m-frac"><span class="m-num"><var>mx</var><sub>2</sub> + <var>nx</var><sub>1</sub></span><span class="m-den"><var>m</var> + <var>n</var></span></span>, <span class="m-frac"><span class="m-num"><var>my</var><sub>2</sub> + <var>ny</var><sub>1</sub></span><span class="m-den"><var>m</var> + <var>n</var></span></span><span class="m-p">)</span></span></span></span>
        <span class="eq-line">•&nbsp;ความชันเส้นตรง: <span class="nw"><var>m</var> = <span class="m-frac"><span class="m-num"><var>y</var><sub>2</sub> − <var>y</var><sub>1</sub></span><span class="m-den"><var>x</var><sub>2</sub> − <var>x</var><sub>1</sub></span></span></span> (<span class="nw"><var>x</var><sub>1</sub> ≠ <var>x</var><sub>2</sub></span>) — ขนานกันเมื่อ <span class="nw"><var>m</var><sub>1</sub> = <var>m</var><sub>2</sub></span> และตั้งฉากกันเมื่อ <span class="nw"><var>m</var><sub>1</sub><var>m</var><sub>2</sub> = −1</span></span>
        <span class="eq-line">•&nbsp;สมการเส้นตรง: <span class="nw"><var>y</var> − <var>y</var><sub>1</sub> = <var>m</var>(<var>x</var> − <var>x</var><sub>1</sub>)</span>, รูปความชัน–จุดตัดแกน <span class="nw"><var>y</var> = <var>mx</var> + <var>c</var></span> และรูปทั่วไป <span class="nw"><var>Ax</var> + <var>By</var> + <var>C</var> = 0</span> (ความชัน <span class="nw"><var>m</var> = −<span class="m-frac"><span class="m-num"><var>A</var></span><span class="m-den"><var>B</var></span></span></span>)</span>
        <span class="eq-line">•&nbsp;ระยะจากจุด <span class="nw">(<var>x</var><sub>1</sub>, <var>y</var><sub>1</sub>)</span> ถึงเส้นตรง <span class="nw"><var>Ax</var> + <var>By</var> + <var>C</var> = 0</span>: <span class="nw"><var>d</var> = <span class="m-frac"><span class="m-num">|<var>Ax</var><sub>1</sub> + <var>By</var><sub>1</sub> + <var>C</var>|</span><span class="m-den"><span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>A</var><sup>2</sup> + <var>B</var><sup>2</sup></span></span></span></span></span></span>
        <span class="eq-line">•&nbsp;ระยะระหว่างเส้นคู่ขนาน <span class="nw"><var>Ax</var> + <var>By</var> + <var>C</var><sub>1</sub> = 0</span> กับ <span class="nw"><var>Ax</var> + <var>By</var> + <var>C</var><sub>2</sub> = 0</span>: <span class="nw"><var>d</var> = <span class="m-frac"><span class="m-num">|<var>C</var><sub>1</sub> − <var>C</var><sub>2</sub>|</span><span class="m-den"><span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>A</var><sup>2</sup> + <var>B</var><sup>2</sup></span></span></span></span></span> (ปรับ <span class="nw"><var>A</var>, <var>B</var></span> ให้เท่ากันก่อน)</span>
      </div>

      <div class="ch6-fig-grid">
        <!-- SVG 1A: Distance, Midpoint, Section point, Slope -->
        <div class="ch6-fig-card">
          <div class="ch6-fig-title">ภาพขยาย 1.1 ระยะห่าง จุดกึ่งกลาง จุดแบ่งอัตราส่วน <var>m</var> : <var>n</var> และความชัน</div>
          <div class="ch6-svg-wrap">
            <svg width="380" height="225" viewBox="0 0 380 225" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพระยะห่าง จุดกึ่งกลาง จุดแบ่งอัตราส่วน และความชันของเส้นตรง">
              <rect x="0" y="0" width="380" height="225" fill="#ffffff"/>
              <!-- Axes -->
              <line x1="24" y1="194" x2="358" y2="194" stroke="#94a3b8" stroke-width="1.5"/>
              <line x1="40" y1="16" x2="40" y2="210" stroke="#94a3b8" stroke-width="1.5"/>
              <text x="364" y="198" font-size="10.5" font-weight="700" fill="#64748b">X</text>
              <text x="40" y="13" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">Y</text>

              <!-- Slope right triangle -->
              <line x1="84" y1="158" x2="308" y2="158" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,3"/>
              <line x1="308" y1="158" x2="308" y2="62" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,3"/>
              <rect x="297" y="147" width="11" height="11" fill="none" stroke="#64748b" stroke-width="1.3"/>
              <text x="196" y="175" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Δx = x₂ − x₁</text>
              <text x="315" y="114" font-size="11" font-weight="700" fill="#475569">Δy = y₂ − y₁</text>

              <!-- Main segment P1-P2 -->
              <line x1="84" y1="158" x2="308" y2="62" stroke="#1d4ed8" stroke-width="2.6"/>

              <!-- Ratio brackets above segment -->
              <line x1="77" y1="142" x2="147" y2="112" stroke="#b45309" stroke-width="1.4" stroke-dasharray="3,2"/>
              <text x="107" y="119" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">m</text>
              <line x1="153" y1="109" x2="301" y2="46" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="3,2"/>
              <text x="223" y="69" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">n</text>

              <!-- Points -->
              <circle cx="84" cy="158" r="4.5" fill="#1d4ed8"/>
              <text x="82" y="177" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">P₁(x₁, y₁)</text>

              <circle cx="151" cy="129" r="4.5" fill="#b45309"/>
              <text x="160" y="145" font-size="10.5" font-weight="700" fill="#92400e">P (แบ่ง m : n)</text>

              <circle cx="196" cy="110" r="4.5" fill="#0f766e"/>
              <text x="210" y="122" font-size="10.5" font-weight="700" fill="#0f766e">M (กึ่งกลาง)</text>

              <circle cx="308" cy="62" r="4.5" fill="#1d4ed8"/>
              <text x="308" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">P₂(x₂, y₂)</text>

              <!-- Slope badge with vertical fraction -->
              <rect x="52" y="22" width="122" height="44" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
              <text x="64" y="48" font-size="11.5" font-weight="700" fill="#1e3a8a">ความชัน m =</text>
              <text x="148" y="39" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">y₂ − y₁</text>
              <line x1="128" y1="44" x2="168" y2="44" stroke="#1d4ed8" stroke-width="1.2"/>
              <text x="148" y="57" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">x₂ − x₁</text>

              <!-- Distance d label -->
              <text x="242" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8" transform="rotate(-23.2 242 102)">ระยะ d</text>
            </svg>
          </div>
          <div class="ch6-fig-note">
            <span class="note-row">•&nbsp;จำสูตรจุดแบ่ง <span class="nw"><var>m</var> : <var>n</var></span> แบบคูณไขว้: ฝั่ง <var>m</var> คูณพิกัดไกล <span class="nw">(<var>x</var><sub>2</sub>, <var>y</var><sub>2</sub>)</span> และฝั่ง <var>n</var> คูณพิกัดไกล <span class="nw">(<var>x</var><sub>1</sub>, <var>y</var><sub>1</sub>)</span></span>
          </div>
        </div>

        <!-- SVG 1B: Point-to-Line & Parallel Lines Distance -->
        <div class="ch6-fig-card">
          <div class="ch6-fig-title">ภาพขยาย 1.2 ระยะตั้งฉากจากจุดถึงเส้นตรง และระยะระหว่างเส้นคู่ขนาน</div>
          <div class="ch6-svg-wrap">
            <svg width="380" height="225" viewBox="0 0 380 225" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพระยะจุดถึงเส้นตรงและระยะระหว่างเส้นคู่ขนาน">
              <rect x="0" y="0" width="380" height="225" fill="#ffffff"/>
              <!-- Left Panel: Point to line -->
              <rect x="8" y="8" width="178" height="209" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
              <text x="97" y="26" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1e3a8a">จุด (x₁, y₁) ถึงเส้นตรง</text>

              <!-- Line L -->
              <line x1="22" y1="176" x2="174" y2="72" stroke="#1d4ed8" stroke-width="2.4"/>
              <text x="122" y="164" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1d4ed8">Ax + By + C = 0</text>

              <!-- Foot H(98, 124) & Point P(64, 74) -->
              <line x1="64" y1="74" x2="98" y2="124" stroke="#dc2626" stroke-width="2.1" stroke-dasharray="4,3"/>
              <!-- Right angle marker at (98, 124) -->
              <polyline points="92,115 101,109 107,118" fill="none" stroke="#dc2626" stroke-width="1.4"/>
              <circle cx="64" cy="74" r="4.5" fill="#dc2626"/>
              <text x="64" y="61" text-anchor="middle" font-size="10.8" font-weight="700" fill="#991b1b">P(x₁, y₁)</text>
              <text x="72" y="108" text-anchor="end" font-size="12" font-weight="700" fill="#dc2626">d</text>
              <text x="97" y="202" text-anchor="middle" font-size="9.8" font-weight="700" fill="#475569">ระยะที่สั้นที่สุดคือแนวตั้งฉาก</text>

              <!-- Right Panel: Parallel lines -->
              <rect x="194" y="8" width="178" height="209" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
              <text x="283" y="26" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0f766e">ระยะระหว่างเส้นคู่ขนาน</text>

              <!-- Line L1 and L2 -->
              <line x1="208" y1="132" x2="342" y2="46" stroke="#0f766e" stroke-width="2.3"/>
              <text x="268" y="60" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f766e">Ax + By + C₁ = 0</text>

              <line x1="230" y1="176" x2="364" y2="90" stroke="#0f766e" stroke-width="2.3"/>
              <text x="305" y="171" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f766e">Ax + By + C₂ = 0</text>

              <!-- Perpendicular d between L1 (272, 91) and L2 (298, 132) -->
              <line x1="272" y1="91" x2="298" y2="132" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4,3"/>
              <polyline points="278,100 287,94 281,85" fill="none" stroke="#dc2626" stroke-width="1.4"/>
              <polyline points="292,123 283,129 289,138" fill="none" stroke="#dc2626" stroke-width="1.4"/>
              <text x="298" y="112" font-size="12" font-weight="700" fill="#dc2626">d</text>

              <rect x="206" y="186" width="154" height="22" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.1"/>
              <text x="283" y="201" text-anchor="middle" font-size="9.8" font-weight="700" fill="#92400e">ต้องทำ A, B เท่ากันก่อนแทนสูตร</text>
            </svg>
          </div>
          <div class="ch6-fig-note">
            <span class="note-row">•&nbsp;จัดสมการเส้นตรงให้อยู่ในรูป <span class="nw"><var>Ax</var> + <var>By</var> + <var>C</var> = 0</span> (ฝั่งขวาเป็น 0) ก่อนแทนค่าทุกครั้ง</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ==================== 2. วงกลม ==================== -->
    <div class="ch6-topic">
      <h4 class="ch6-topic-head"><span class="pill green">2</span> วงกลม (Circle)</h4>
      <div class="formula-box">
        <span class="eq-line">•&nbsp;นิยาม: เซตของจุดทุกจุดบนระนาบที่อยู่ห่างจากจุดศูนย์กลาง <span class="nw"><var>C</var>(<var>h</var>, <var>k</var>)</span> เป็นระยะคงตัวเท่ากับรัศมี <var>r</var> (<span class="nw"><var>r</var> &gt; 0</span>)</span>
        <span class="eq-line">•&nbsp;สมการรูปแบบมาตรฐาน: <span class="nw">(<var>x</var> − <var>h</var>)<sup>2</sup> + (<var>y</var> − <var>k</var>)<sup>2</sup> = <var>r</var><sup>2</sup></span></span>
        <span class="eq-line">•&nbsp;สมการรูปทั่วไป: <span class="nw"><var>x</var><sup>2</sup> + <var>y</var><sup>2</sup> + <var>Dx</var> + <var>Ey</var> + <var>F</var> = 0</span> (ต้องทำสัมประสิทธิ์หน้า <span class="nw"><var>x</var><sup>2</sup></span> และ <span class="nw"><var>y</var><sup>2</sup></span> เป็น 1 ก่อน)</span>
        <span class="eq-line">•&nbsp;สูตรหาองค์ประกอบจากรูปทั่วไป: จุดศูนย์กลาง <span class="nw"><var>C</var><span class="m-paren-tall"><span class="m-p">(</span>−<span class="m-frac"><span class="m-num"><var>D</var></span><span class="m-den">2</span></span>, −<span class="m-frac"><span class="m-num"><var>E</var></span><span class="m-den">2</span></span><span class="m-p">)</span></span></span> และรัศมี <span class="nw"><var>r</var> = <span class="m-frac"><span class="m-num">1</span><span class="m-den">2</span></span><span class="m-sqrt"><svg class="m-sqrt-hook" viewBox="0 0 12 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 13 L3.4 11.4 L6.0 20.6 L11.4 0.8 L12.4 0.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="m-sqrt-body"><var>D</var><sup>2</sup> + <var>E</var><sup>2</sup> − 4<var>F</var></span></span></span></span>
      </div>

      <div class="ch6-fig-grid">
        <!-- SVG 2A: Circle standard structure -->
        <div class="ch6-fig-card">
          <div class="ch6-fig-title">ภาพขยาย 2.1 โครงสร้างวงกลมและที่มาของสมการมาตรฐาน</div>
          <div class="ch6-svg-wrap">
            <svg width="380" height="225" viewBox="0 0 380 225" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพโครงสร้างวงกลม จุดศูนย์กลาง รัศมี และสมการมาตรฐาน">
              <rect x="0" y="0" width="380" height="225" fill="#ffffff"/>
              <!-- Axes -->
              <line x1="28" y1="192" x2="356" y2="192" stroke="#94a3b8" stroke-width="1.5"/>
              <line x1="60" y1="18" x2="60" y2="210" stroke="#94a3b8" stroke-width="1.5"/>
              <text x="362" y="196" font-size="10.5" font-weight="700" fill="#64748b">X</text>
              <text x="60" y="14" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">Y</text>

              <!-- Guides to axes -->
              <line x1="196" y1="110" x2="196" y2="192" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3"/>
              <line x1="60" y1="110" x2="196" y2="110" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3"/>
              <text x="196" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">h</text>
              <text x="51" y="114" text-anchor="end" font-size="11" font-weight="700" fill="#334155">k</text>

              <!-- Circle C(196, 110), r = 68 -->
              <circle cx="196" cy="110" r="68" fill="#f0fdfa" fill-opacity="0.6" stroke="#0f766e" stroke-width="2.5"/>

              <!-- Diameter dashed -->
              <line x1="128" y1="110" x2="196" y2="110" stroke="#0f766e" stroke-width="1.5" stroke-dasharray="4,3"/>
              <text x="162" y="103" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0f766e">r</text>

              <!-- Right triangle to P(251, 70) (angle 36 deg) -->
              <line x1="196" y1="110" x2="251" y2="110" stroke="#1d4ed8" stroke-width="1.7" stroke-dasharray="4,3"/>
              <line x1="251" y1="110" x2="251" y2="70" stroke="#1d4ed8" stroke-width="1.7" stroke-dasharray="4,3"/>
              <rect x="242" y="101" width="9" height="9" fill="none" stroke="#1d4ed8" stroke-width="1.3"/>
              <line x1="196" y1="110" x2="251" y2="70" stroke="#dc2626" stroke-width="2.3"/>

              <text x="224" y="124" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e3a8a">|x − h|</text>
              <text x="275" y="95" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e3a8a">|y − k|</text>
              <text x="219" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">r</text>

              <!-- Center & P -->
              <circle cx="196" cy="110" r="4.5" fill="#dc2626"/>
              <text x="184" y="128" text-anchor="end" font-size="11" font-weight="700" fill="#991b1b">C(h, k)</text>

              <circle cx="251" cy="70" r="4.5" fill="#1d4ed8"/>
              <text x="260" y="65" font-size="11" font-weight="700" fill="#1e3a8a">P(x, y)</text>

              <text x="196" y="28" text-anchor="middle" font-size="11.2" font-weight="700" fill="#0f766e">พีทาโกรัส: (x − h)² + (y − k)² = r²</text>
            </svg>
          </div>
          <div class="ch6-fig-note">
            <span class="note-row">•&nbsp;ความยาวเส้นผ่านศูนย์กลางเท่ากับ <span class="nw">2<var>r</var></span> และจุดกึ่งกลางของเส้นผ่านศูนย์กลางคือจุดศูนย์กลาง <span class="nw"><var>C</var>(<var>h</var>, <var>k</var>)</span></span>
          </div>
        </div>

        <!-- SVG 2B: General form existence check -->
        <div class="ch6-fig-card">
          <div class="ch6-fig-title">ภาพขยาย 2.2 การตรวจสอบชนิดกราฟจากค่า <var>D</var><sup>2</sup> + <var>E</var><sup>2</sup> − 4<var>F</var></div>
          <div class="ch6-svg-wrap">
            <svg width="380" height="225" viewBox="0 0 380 225" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพตรวจสอบเงื่อนไขการเกิดวงกลมจากสมการรูปทั่วไป">
              <rect x="0" y="0" width="380" height="225" fill="#ffffff"/>
              <text x="190" y="24" text-anchor="middle" font-size="11.2" font-weight="700" fill="#1e293b">กำหนด K = D² + E² − 4F ในสมการ x² + y² + Dx + Ey + F = 0</text>

              <!-- Case 1: K > 0 -->
              <rect x="12" y="38" width="112" height="174" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
              <text x="68" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">K &gt; 0</text>
              <circle cx="68" cy="108" r="32" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/>
              <line x1="68" y1="108" x2="96" y2="92" stroke="#15803d" stroke-width="1.8"/>
              <circle cx="68" cy="108" r="3.5" fill="#15803d"/>
              <text x="84" y="112" font-size="10.5" font-weight="700" fill="#166534">r &gt; 0</text>
              <text x="68" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">เป็นวงกลมจริง</text>
              <text x="68" y="177" text-anchor="middle" font-size="9.6" font-weight="600" fill="#1e293b">จุดศูนย์กลาง (−D/2, −E/2)</text>
              <!-- Wait: no slash! Draw vertical fraction cleanly -->
              <rect x="18" y="166" width="100" height="38" rx="4" fill="#f0fdf4"/>
              <text x="34" y="189" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">r =</text>
              <text x="48" y="182" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">1</text>
              <line x1="43" y1="185" x2="53" y2="185" stroke="#166534" stroke-width="1.1"/>
              <text x="48" y="195" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">2</text>
              <path d="M58 187 L61 185.5 L64 193 L69 175 L108 175" fill="none" stroke="#166534" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="89" y="189" text-anchor="middle" font-size="10.2" font-weight="700" fill="#166534">K</text>

              <!-- Case 2: K = 0 -->
              <rect x="134" y="38" width="112" height="174" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
              <text x="190" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">K = 0</text>
              <circle cx="190" cy="108" r="28" fill="none" stroke="#fcd34d" stroke-width="1.5" stroke-dasharray="3,3"/>
              <circle cx="190" cy="108" r="5" fill="#b45309"/>
              <text x="190" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">กราฟเป็นจุดเดียว</text>
              <text x="190" y="180" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">รัศมีหดเป็น r = 0</text>
              <text x="190" y="196" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">เหลือเพียงจุดศูนย์กลาง</text>

              <!-- Case 3: K < 0 -->
              <rect x="256" y="38" width="112" height="174" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
              <text x="312" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">K &lt; 0</text>
              <circle cx="312" cy="108" r="26" fill="none" stroke="#fca5a5" stroke-width="2"/>
              <line x1="292" y1="128" x2="332" y2="88" stroke="#dc2626" stroke-width="2.5"/>
              <text x="312" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">ไม่มีกราฟ (∅)</text>
              <text x="312" y="180" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">ในรูทติดลบ หาค่า</text>
              <text x="312" y="196" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">จำนวนจริงไม่ได้</text>
            </svg>
          </div>
          <div class="ch6-fig-note">
            <span class="note-row">•&nbsp;ข้อสอบมักให้ติดพารามิเตอร์ <var>k</var> ในพจน์ <var>F</var> แล้วถามช่วงค่า <var>k</var> ที่ทำให้เป็นวงกลม ⇒ แก้อสมการ <span class="nw"><var>D</var><sup>2</sup> + <var>E</var><sup>2</sup> − 4<var>F</var> &gt; 0</span></span>
          </div>
        </div>
      </div>
    </div>

    <!-- ==================== 3. พาราโบลา (ครบ 4 ทิศทาง) ==================== -->
    <div class="ch6-topic">
      <h4 class="ch6-topic-head"><span class="pill amber">3</span> พาราโบลา (Parabola) — ครบทั้ง 4 ทิศทาง</h4>
      <div class="formula-box">
        <span class="eq-line">•&nbsp;นิยาม: เซตของจุด <var>P</var> ที่อยู่ห่างจาก <strong>จุดโฟกัส (<var>F</var>)</strong> เท่ากับระยะตั้งฉากไปยัง <strong>เส้นไดเรกตริกซ์ (<var>D</var>)</strong> เสมอ (<span class="nw"><var>PF</var> = <var>PD</var></span>)</span>
        <span class="eq-line">•&nbsp;<strong>แกนสมมาตรขนานแกน <var>Y</var></strong> (<span class="nw"><var>x</var> = <var>h</var></span>): <span class="nw">(<var>x</var> − <var>h</var>)<sup>2</sup> = 4<var>c</var>(<var>y</var> − <var>k</var>)</span> — หงายเมื่อ <span class="nw"><var>c</var> &gt; 0</span>, คว่ำเมื่อ <span class="nw"><var>c</var> &lt; 0</span> | โฟกัส <span class="nw"><var>F</var>(<var>h</var>, <var>k</var> + <var>c</var>)</span> | ไดเรกตริกซ์ <span class="nw"><var>y</var> = <var>k</var> − <var>c</var></span></span>
        <span class="eq-line">•&nbsp;<strong>แกนสมมาตรขนานแกน <var>X</var></strong> (<span class="nw"><var>y</var> = <var>k</var></span>): <span class="nw">(<var>y</var> − <var>k</var>)<sup>2</sup> = 4<var>c</var>(<var>x</var> − <var>h</var>)</span> — เปิดขวาเมื่อ <span class="nw"><var>c</var> &gt; 0</span>, เปิดซ้ายเมื่อ <span class="nw"><var>c</var> &lt; 0</span> | โฟกัส <span class="nw"><var>F</var>(<var>h</var> + <var>c</var>, <var>k</var>)</span> | ไดเรกตริกซ์ <span class="nw"><var>x</var> = <var>h</var> − <var>c</var></span></span>
        <span class="eq-line">•&nbsp;หลักจำระยะ: จุดยอด <span class="nw"><var>V</var>(<var>h</var>, <var>k</var>)</span> อยู่กึ่งกลางระหว่างโฟกัสกับเส้นไดเรกตริกซ์เสมอ (ห่างฝั่งละ <span class="nw">|<var>c</var>|</span> หน่วย และโค้งโอบล้อมโฟกัส)</span>
      </div>

      <div class="ch6-fig-grid">
        <!-- SVG 3A: Parabola Vertical Axis (Up & Down) -->
        <div class="ch6-fig-card">
          <div class="ch6-fig-title">ภาพขยาย 3.1 แกนสมมาตรขนานแกน <var>Y</var> : (<var>x</var> − <var>h</var>)<sup>2</sup> = 4<var>c</var>(<var>y</var> − <var>k</var>)</div>
          <div class="ch6-svg-wrap">
            <svg width="380" height="248" viewBox="0 0 380 248" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพพาราโบลาแกนสมมาตรขนานแกน Y ทั้งกรณีหงายและคว่ำ">
              <rect x="0" y="0" width="380" height="248" fill="#ffffff"/>

              <!-- Left: Opens UP (c > 0) -->
              <rect x="6" y="6" width="181" height="236" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
              <text x="96" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">กรณี c &gt; 0 (พาราโบลาหงาย)</text>

              <!-- Symmetry axis x = h -->
              <line x1="96" y1="36" x2="96" y2="210" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="4,3"/>
              <text x="96" y="47" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">แกนสมมาตร x = h</text>

              <!-- Directrix y = k - c -->
              <line x1="18" y1="194" x2="174" y2="194" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
              <text x="96" y="211" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">ไดเรกตริกซ์ y = k − c</text>

              <!-- Parabola curve: V(96, 166), c = 28 -> 4c = 112. w = 72 -> y_end = 166 - 46.3 = 120. Control y = 212 -->
              <path d="M 24 102 Q 96 230 168 102" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
              <!-- Check exact V: y = 0.25*102 + 0.5*230 + 0.25*102 = 166! c = 28 -> F at (96, 138), directrix at y=194!
                   Check x = 96 + 56 = 152 (t = 0.5 + 56/144? For quadratic Bezier x = 24 + 144t: x=152 -> t = 128/144 = 8/9 -> y = 166 - 64*(7/9)^2 = 127.3.
                   Actually for 4c = w^2/(yV - yEnd) = 72^2/64 = 81 -> c = 20.25!
                   Let's set exact c = 24: yV=166, F=(96, 142), Directrix y=190. With w=72: yEnd = 166 - 72^2/96 = 166 - 54 = 112. Control y = 2*166 - 112 = 220!
                   And at x = 96 + 48 = 144: y = 166 - 48^2/96 = 142 (level with F)! PF = 48, PD = 190 - 142 = 48! -->
              <rect x="14" y="54" width="166" height="145" fill="#f8fafc"/>
              <line x1="96" y1="52" x2="96" y2="200" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="4,3"/>
              <line x1="18" y1="190" x2="174" y2="190" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
              <path d="M 24 112 Q 96 220 168 112" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>

              <!-- PF = PD lines for P(144, 142) -->
              <line x1="96" y1="142" x2="144" y2="142" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="3,2"/>
              <line x1="144" y1="142" x2="144" y2="190" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="3,2"/>
              <rect x="136" y="182" width="8" height="8" fill="none" stroke="#0f766e" stroke-width="1.2"/>
              <circle cx="144" cy="142" r="3.8" fill="#0f766e"/>
              <text x="155" y="140" font-size="10.2" font-weight="700" fill="#0f766e">P</text>
              <text x="152" y="170" font-size="9" font-weight="700" fill="#0f766e">PD</text>
              <text x="122" y="137" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">PF</text>

              <!-- Focus & Vertex & |c| -->
              <circle cx="96" cy="142" r="4.2" fill="#dc2626"/>
              <text x="90" y="137" text-anchor="end" font-size="10" font-weight="700" fill="#991b1b">F(h, k+c)</text>
              <circle cx="96" cy="166" r="4.2" fill="#1d4ed8"/>
              <text x="89" y="172" text-anchor="end" font-size="10" font-weight="700" fill="#1e3a8a">V(h, k)</text>
              <text x="101" y="157" font-size="9.5" font-weight="700" fill="#b45309">|c|</text>
              <text x="101" y="181" font-size="9.5" font-weight="700" fill="#b45309">|c|</text>
              <text x="96" y="232" text-anchor="middle" font-size="9.6" font-weight="700" fill="#0f766e">นิยาม: PF = PD เสมอ</text>

              <!-- Right: Opens DOWN (c < 0) -->
              <rect x="193" y="6" width="181" height="236" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
              <text x="283" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">กรณี c &lt; 0 (พาราโบลาคว่ำ)</text>

              <!-- Symmetry axis x = h -->
              <line x1="283" y1="38" x2="283" y2="218" stroke="#2dd4bf" stroke-width="1.4" stroke-dasharray="4,3"/>
              <text x="283" y="232" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">แกนสมมาตร x = h</text>

              <!-- Directrix y = k - c (above vertex) -->
              <line x1="205" y1="68" x2="361" y2="68" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
              <text x="283" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">ไดเรกตริกซ์ y = k − c</text>

              <!-- Parabola opens down: V(283, 92), F(283, 116), |c|=24, w=72 -> yEnd = 92+54 = 146, control y = 38 -->
              <path d="M 211 146 Q 283 38 355 146" fill="none" stroke="#0f766e" stroke-width="2.5"/>

              <!-- PF = PD for P(331, 116) -->
              <line x1="283" y1="116" x2="331" y2="116" stroke="#b45309" stroke-width="1.6" stroke-dasharray="3,2"/>
              <line x1="331" y1="116" x2="331" y2="68" stroke="#b45309" stroke-width="1.6" stroke-dasharray="3,2"/>
              <rect x="323" y="68" width="8" height="8" fill="none" stroke="#b45309" stroke-width="1.2"/>
              <circle cx="331" cy="116" r="3.8" fill="#b45309"/>
              <text x="342" y="118" font-size="10.2" font-weight="700" fill="#92400e">P</text>
              <text x="338" y="96" font-size="9" font-weight="700" fill="#b45309">PD</text>
              <text x="309" y="128" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">PF</text>

              <!-- Focus & Vertex & |c| -->
              <circle cx="283" cy="92" r="4.2" fill="#0f766e"/>
              <text x="276" y="90" text-anchor="end" font-size="10" font-weight="700" fill="#115e59">V(h, k)</text>
              <circle cx="283" cy="116" r="4.2" fill="#dc2626"/>
              <text x="276" y="124" text-anchor="end" font-size="10" font-weight="700" fill="#991b1b">F(h, k+c)</text>
              <text x="288" y="83" font-size="9.5" font-weight="700" fill="#b45309">|c|</text>
              <text x="288" y="108" font-size="9.5" font-weight="700" fill="#b45309">|c|</text>

              <text x="283" y="211" text-anchor="middle" font-size="9.6" font-weight="700" fill="#475569">c ติดลบ ⇒ โฟกัสอยู่ต่ำกว่า V</text>
            </svg>
          </div>
          <div class="ch6-fig-note">
            <span class="note-row">•&nbsp;พจน์กำลังสองอยู่ที่ <var>x</var> ⇒ แกนสมมาตรแนวตั้ง (<span class="nw"><var>x</var> = <var>h</var></span>) โฟกัสกับไดเรกตริกซ์เลื่อนที่พิกัด <var>y</var></span>
          </div>
        </div>

        <!-- SVG 3B: Parabola Horizontal Axis (Right & Left) -->
        <div class="ch6-fig-card">
          <div class="ch6-fig-title">ภาพขยาย 3.2 แกนสมมาตรขนานแกน <var>X</var> : (<var>y</var> − <var>k</var>)<sup>2</sup> = 4<var>c</var>(<var>x</var> − <var>h</var>)</div>
          <div class="ch6-svg-wrap">
            <svg width="380" height="248" viewBox="0 0 380 248" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพพาราโบลาแกนสมมาตรขนานแกน X ทั้งกรณีเปิดขวาและเปิดซ้าย">
              <rect x="0" y="0" width="380" height="248" fill="#ffffff"/>

              <!-- Left: Opens RIGHT (c > 0) -->
              <rect x="6" y="6" width="181" height="236" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
              <text x="96" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">กรณี c &gt; 0 (เปิดขวา)</text>

              <!-- Symmetry axis y = k -->
              <line x1="16" y1="136" x2="176" y2="136" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="4,3"/>
              <text x="148" y="150" text-anchor="middle" font-size="9.3" font-weight="700" fill="#1d4ed8">แกน y = k</text>

              <!-- Directrix x = h - c at x=54 -->
              <line x1="54" y1="42" x2="54" y2="212" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
              <text x="54" y="228" text-anchor="middle" font-size="9.6" font-weight="700" fill="#dc2626">ไดเรกตริกซ์ x = h − c</text>

              <!-- Parabola opens right: V(76, 136), F(98, 136), c=22, 4c=88, w=66 -> xEnd=76+49.5=125.5, ctrl x=26.5 -->
              <path d="M 126 70 Q 26 136 126 202" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>

              <!-- PF = PD for P(98, 92) (since (92-136)^2/88 = 44^2/88 = 22 -> x=76+22=98!) -->
              <line x1="98" y1="136" x2="98" y2="92" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="3,2"/>
              <line x1="98" y1="92" x2="54" y2="92" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="3,2"/>
              <rect x="54" y="92" width="8" height="8" fill="none" stroke="#0f766e" stroke-width="1.2"/>
              <circle cx="98" cy="92" r="3.8" fill="#0f766e"/>
              <text x="98" y="83" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0f766e">P</text>
              <text x="76" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">PD</text>
              <text x="103" y="116" font-size="9" font-weight="700" fill="#0f766e">PF</text>

              <!-- Vertex & Focus & |c| -->
              <circle cx="76" cy="136" r="4.2" fill="#1d4ed8"/>
              <text x="74" y="156" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1e3a8a">V(h, k)</text>
              <circle cx="98" cy="136" r="4.2" fill="#dc2626"/>
              <text x="132" y="130" text-anchor="middle" font-size="9.6" font-weight="700" fill="#991b1b">F(h+c, k)</text>
              <text x="65" y="132" text-anchor="middle" font-size="9.2" font-weight="700" fill="#b45309">|c|</text>
              <text x="87" y="132" text-anchor="middle" font-size="9.2" font-weight="700" fill="#b45309">|c|</text>

              <!-- Right: Opens LEFT (c < 0) -->
              <rect x="193" y="6" width="181" height="236" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
              <text x="283" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">กรณี c &lt; 0 (เปิดซ้าย)</text>

              <!-- Symmetry axis y = k -->
              <line x1="204" y1="136" x2="364" y2="136" stroke="#2dd4bf" stroke-width="1.4" stroke-dasharray="4,3"/>
              <text x="232" y="150" text-anchor="middle" font-size="9.3" font-weight="700" fill="#0f766e">แกน y = k</text>

              <!-- Directrix x = h - c at x=326 -->
              <line x1="326" y1="42" x2="326" y2="212" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
              <text x="322" y="228" text-anchor="middle" font-size="9.6" font-weight="700" fill="#dc2626">ไดเรกตริกซ์ x = h − c</text>

              <!-- Parabola opens left: V(304, 136), F(282, 136), |c|=22, w=66 -> xEnd=254.5, ctrl x=353.5 -->
              <path d="M 254 70 Q 354 136 254 202" fill="none" stroke="#0f766e" stroke-width="2.5"/>

              <!-- PF = PD for P(282, 92) -->
              <line x1="282" y1="136" x2="282" y2="92" stroke="#b45309" stroke-width="1.6" stroke-dasharray="3,2"/>
              <line x1="282" y1="92" x2="326" y2="92" stroke="#b45309" stroke-width="1.6" stroke-dasharray="3,2"/>
              <rect x="318" y="92" width="8" height="8" fill="none" stroke="#b45309" stroke-width="1.2"/>
              <circle cx="282" cy="92" r="3.8" fill="#b45309"/>
              <text x="282" y="83" text-anchor="middle" font-size="10.2" font-weight="700" fill="#92400e">P</text>
              <text x="304" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">PD</text>
              <text x="277" y="116" text-anchor="end" font-size="9" font-weight="700" fill="#b45309">PF</text>

              <!-- Vertex & Focus & |c| -->
              <circle cx="304" cy="136" r="4.2" fill="#0f766e"/>
              <text x="306" y="156" text-anchor="middle" font-size="9.6" font-weight="700" fill="#115e59">V(h, k)</text>
              <circle cx="282" cy="136" r="4.2" fill="#dc2626"/>
              <text x="247" y="130" text-anchor="middle" font-size="9.6" font-weight="700" fill="#991b1b">F(h+c, k)</text>
              <text x="293" y="132" text-anchor="middle" font-size="9.2" font-weight="700" fill="#b45309">|c|</text>
              <text x="315" y="132" text-anchor="middle" font-size="9.2" font-weight="700" fill="#b45309">|c|</text>
            </svg>
          </div>
          <div class="ch6-fig-note">
            <span class="note-row">•&nbsp;พจน์กำลังสองอยู่ที่ <var>y</var> ⇒ แกนสมมาตรแนวนอน (<span class="nw"><var>y</var> = <var>k</var></span>) โฟกัสกับไดเรกตริกซ์เลื่อนที่พิกัด <var>x</var></span>
          </div>
        </div>
      </div>
    </div>

    <!-- ==================== 4. วงรี (ครบทั้ง 2 กรณี) ==================== -->
    <div class="ch6-topic">
      <h4 class="ch6-topic-head"><span class="pill blue">4</span> วงรี (Ellipse) — ครบทั้ง 2 กรณี (แกนเอกขนานแกน <var>X</var> และแกน <var>Y</var>)</h4>
      <div class="formula-box">
        <span class="eq-line">•&nbsp;นิยาม: เซตของจุด <var>P</var> ที่ผลบวกระยะห่างไปยังจุดโฟกัสทั้งสองคงตัวเท่ากับความยาวแกนเอก: <span class="nw"><var>PF</var><sub>1</sub> + <var>PF</var><sub>2</sub> = 2<var>a</var></span></span>
        <span class="eq-line">•&nbsp;<strong>กรณีที่ 1 แกนเอกขนานแกน <var>X</var>:</strong> <span class="nw"><span class="m-frac"><span class="m-num">(<var>x</var> − <var>h</var>)<sup>2</sup></span><span class="m-den"><var>a</var><sup>2</sup></span></span> + <span class="m-frac"><span class="m-num">(<var>y</var> − <var>k</var>)<sup>2</sup></span><span class="m-den"><var>b</var><sup>2</sup></span></span> = 1</span> (<span class="nw"><var>a</var> &gt; <var>b</var> &gt; 0</span>) | จุดยอด <span class="nw">(<var>h</var> ± <var>a</var>, <var>k</var>)</span> | ปลายแกนโท <span class="nw">(<var>h</var>, <var>k</var> ± <var>b</var>)</span> | โฟกัส <span class="nw">(<var>h</var> ± <var>c</var>, <var>k</var>)</span></span>
        <span class="eq-line">•&nbsp;<strong>กรณีที่ 2 แกนเอกขนานแกน <var>Y</var>:</strong> <span class="nw"><span class="m-frac"><span class="m-num">(<var>x</var> − <var>h</var>)<sup>2</sup></span><span class="m-den"><var>b</var><sup>2</sup></span></span> + <span class="m-frac"><span class="m-num">(<var>y</var> − <var>k</var>)<sup>2</sup></span><span class="m-den"><var>a</var><sup>2</sup></span></span> = 1</span> (<span class="nw"><var>a</var> &gt; <var>b</var> &gt; 0</span>) | จุดยอด <span class="nw">(<var>h</var>, <var>k</var> ± <var>a</var>)</span> | ปลายแกนโท <span class="nw">(<var>h</var> ± <var>b</var>, <var>k</var>)</span> | โฟกัส <span class="nw">(<var>h</var>, <var>k</var> ± <var>c</var>)</span></span>
        <span class="eq-line">•&nbsp;ความสัมพันธ์ระยะ: <span class="nw"><var>c</var><sup>2</sup> = <var>a</var><sup>2</sup> − <var>b</var><sup>2</sup></span> (<var>a</var> ยาวสุดเสมอ) — ความยาวแกนเอก <span class="nw">= 2<var>a</var></span>, ความยาวแกนโท <span class="nw">= 2<var>b</var></span>, ระยะระหว่างโฟกัส <span class="nw">= 2<var>c</var></span></span>
      </div>

      <div class="ch6-fig-grid">
        <!-- SVG 4A: Ellipse Major Axis // X -->
        <div class="ch6-fig-card">
          <div class="ch6-fig-title">ภาพขยาย 4.1 วงรีแกนเอกขนานแกน <var>X</var> (ตัวส่วนใต้ <var>x</var> มากกว่า)</div>
          <div class="ch6-svg-wrap">
            <svg width="380" height="266" viewBox="0 0 380 266" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพส่วนประกอบวงรีกรณีแกนเอกขนานแกน X">
              <rect x="0" y="0" width="380" height="266" fill="#ffffff"/>
              <text x="190" y="20" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1e3a8a">แกนเอกแนวนอน y = k (ยาว 2a) • แกนโทแนวตั้ง x = h (ยาว 2b)</text>

              <!-- Extended axis lines -->
              <line x1="20" y1="136" x2="360" y2="136" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3"/>
              <line x1="190" y1="36" x2="190" y2="236" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3"/>

              <!-- Ellipse: C(190, 136), a=105, b=63, c=84 (exact 3-4-5 * 21) -->
              <ellipse cx="190" cy="136" rx="105" ry="63" fill="#eff6ff" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2.5"/>

              <!-- Major & Minor axes inside ellipse -->
              <line x1="85" y1="136" x2="295" y2="136" stroke="#1d4ed8" stroke-width="1.8"/>
              <line x1="190" y1="73" x2="190" y2="199" stroke="#0f766e" stroke-width="1.8"/>

              <!-- Right triangle a^2 = b^2 + c^2: C(190,136) - B2(190,199) - F2(274,136) -->
              <polygon points="190,136 190,199 274,136" fill="#fef3c7" fill-opacity="0.55" stroke="none"/>
              <line x1="190" y1="199" x2="274" y2="136" stroke="#b45309" stroke-width="2" stroke-dasharray="4,3"/>
              <rect x="190" y="136" width="9" height="9" fill="none" stroke="#b45309" stroke-width="1.3"/>
              <text x="184" y="172" text-anchor="end" font-size="11" font-weight="700" fill="#0f766e">b</text>
              <text x="232" y="131" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">c</text>
              <text x="241" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">a</text>

              <!-- Definition PF1 + PF2 = 2a: P at angle 122 deg -> (134, 83) -->
              <line x1="134" y1="83" x2="106" y2="136" stroke="#0f766e" stroke-width="1.7" stroke-dasharray="3,2"/>
              <line x1="134" y1="83" x2="274" y2="136" stroke="#0f766e" stroke-width="1.7" stroke-dasharray="3,2"/>
              <circle cx="134" cy="83" r="4" fill="#0f766e"/>
              <text x="129" y="75" text-anchor="end" font-size="10.2" font-weight="700" fill="#0f766e">P</text>
              <text x="220" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">PF₁ + PF₂ = 2a</text>

              <!-- Key points -->
              <circle cx="190" cy="136" r="4" fill="#1e293b"/>
              <text x="184" y="151" text-anchor="end" font-size="10" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">C(h, k)</text>

              <!-- Vertices V1, V2 -->
              <circle cx="85" cy="136" r="4.3" fill="#1d4ed8"/>
              <text x="45" y="128" text-anchor="middle" font-size="9.8" font-weight="700" fill="#1e3a8a">จุดยอด V₁</text>
              <text x="45" y="142" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1e3a8a">(h − a, k)</text>

              <circle cx="295" cy="136" r="4.3" fill="#1d4ed8"/>
              <text x="335" y="128" text-anchor="middle" font-size="9.8" font-weight="700" fill="#1e3a8a">จุดยอด V₂</text>
              <text x="335" y="142" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1e3a8a">(h + a, k)</text>

              <!-- Co-vertices B1, B2 -->
              <circle cx="190" cy="73" r="4.2" fill="#0f766e"/>
              <text x="190" y="49" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f766e">ปลายแกนโท B₁(h, k + b)</text>
              <line x1="190" y1="53" x2="190" y2="68" stroke="#0f766e" stroke-width="1"/>

              <circle cx="190" cy="199" r="4.2" fill="#0f766e"/>
              <text x="190" y="218" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f766e">ปลายแกนโท B₂(h, k − b)</text>

              <!-- Foci F1, F2 -->
              <circle cx="106" cy="136" r="4.2" fill="#dc2626"/>
              <text x="115" y="159" text-anchor="middle" font-size="9.4" font-weight="700" fill="#991b1b">F₁(h − c, k)</text>

              <circle cx="274" cy="136" r="4.2" fill="#dc2626"/>
              <text x="286" y="159" text-anchor="middle" font-size="9.4" font-weight="700" fill="#991b1b">F₂(h + c, k)</text>

              <!-- Bottom dimension summary -->
              <rect x="18" y="232" width="344" height="24" rx="5" fill="#fffbeb" stroke="#fde68a" stroke-width="1.2"/>
              <text x="190" y="248" text-anchor="middle" font-size="10.2" font-weight="700" fill="#92400e">สามเหลี่ยมมุมฉาก (สีเหลือง): c² = a² − b² • แกนเอกยาว 2a • แกนโทยาว 2b</text>
            </svg>
          </div>
          <div class="ch6-fig-note">
            <span class="note-row">•&nbsp;สังเกตง่าย: ตัวส่วนใต้ <span class="nw">(<var>x</var> − <var>h</var>)<sup>2</sup></span> มากกว่า ⇒ วงรีแนวนอน (จุดยอดและโฟกัสเลื่อนที่พิกัด <var>x</var>)</span>
          </div>
        </div>

        <!-- SVG 4B: Ellipse Major Axis // Y -->
        <div class="ch6-fig-card">
          <div class="ch6-fig-title">ภาพขยาย 4.2 วงรีแกนเอกขนานแกน <var>Y</var> (ตัวส่วนใต้ <var>y</var> มากกว่า)</div>
          <div class="ch6-svg-wrap">
            <svg width="380" height="266" viewBox="0 0 380 266" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพส่วนประกอบวงรีกรณีแกนเอกขนานแกน Y">
              <rect x="0" y="0" width="380" height="266" fill="#ffffff"/>
              <text x="190" y="20" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1e3a8a">แกนเอกแนวตั้ง x = h (ยาว 2a) • แกนโทแนวนอน y = k (ยาว 2b)</text>

              <!-- Extended axis lines -->
              <line x1="36" y1="138" x2="344" y2="138" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3"/>
              <line x1="190" y1="34" x2="190" y2="230" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3"/>

              <!-- Ellipse: C(190, 138), vertical a=80, horizontal b=48, c=64 (exact 3-4-5 * 16) -->
              <ellipse cx="190" cy="138" rx="48" ry="80" fill="#eff6ff" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2.5"/>

              <!-- Major & Minor axes inside ellipse -->
              <line x1="190" y1="58" x2="190" y2="218" stroke="#1d4ed8" stroke-width="1.8"/>
              <line x1="142" y1="138" x2="238" y2="138" stroke="#0f766e" stroke-width="1.8"/>

              <!-- Right triangle a^2 = b^2 + c^2: C(190,138) - B2(238,138) - F2(190,202) -->
              <polygon points="190,138 238,138 190,202" fill="#fef3c7" fill-opacity="0.6" stroke="none"/>
              <line x1="238" y1="138" x2="190" y2="202" stroke="#b45309" stroke-width="2" stroke-dasharray="4,3"/>
              <rect x="190" y="138" width="9" height="9" fill="none" stroke="#b45309" stroke-width="1.3"/>
              <text x="215" y="133" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">b</text>
              <text x="184" y="174" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">c</text>
              <text x="223" y="177" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">a</text>

              <!-- Definition PF1 + PF2 = 2a: P at upper-left (150, 94) (since (40/48)^2 + (44/80)^2 = 0.694+0.3025 = 0.997!) -->
              <line x1="150" y1="94" x2="190" y2="74" stroke="#0f766e" stroke-width="1.7" stroke-dasharray="3,2"/>
              <line x1="150" y1="94" x2="190" y2="202" stroke="#0f766e" stroke-width="1.7" stroke-dasharray="3,2"/>
              <circle cx="150" cy="94" r="4" fill="#0f766e"/>
              <text x="142" y="92" text-anchor="end" font-size="10.2" font-weight="700" fill="#0f766e">P</text>
              <text x="86" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">PF₁ + PF₂ = 2a</text>

              <!-- Center -->
              <circle cx="190" cy="138" r="4" fill="#1e293b"/>
              <text x="184" y="133" text-anchor="end" font-size="9.8" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">C(h, k)</text>

              <!-- Vertices V1, V2 -->
              <circle cx="190" cy="58" r="4.3" fill="#1d4ed8"/>
              <text x="190" y="45" text-anchor="middle" font-size="9.8" font-weight="700" fill="#1e3a8a">จุดยอด V₁(h, k + a)</text>

              <circle cx="190" cy="218" r="4.3" fill="#1d4ed8"/>
              <text x="190" y="232" text-anchor="middle" font-size="9.8" font-weight="700" fill="#1e3a8a">จุดยอด V₂(h, k − a)</text>

              <!-- Co-vertices B1, B2 -->
              <circle cx="142" cy="138" r="4.2" fill="#0f766e"/>
              <text x="86" y="134" text-anchor="middle" font-size="9.6" font-weight="700" fill="#0f766e">ปลายแกนโท B₁</text>
              <text x="86" y="148" text-anchor="middle" font-size="9.6" font-weight="700" fill="#0f766e">(h − b, k)</text>

              <circle cx="238" cy="138" r="4.2" fill="#0f766e"/>
              <text x="296" y="134" text-anchor="middle" font-size="9.6" font-weight="700" fill="#0f766e">ปลายแกนโท B₂</text>
              <text x="296" y="148" text-anchor="middle" font-size="9.6" font-weight="700" fill="#0f766e">(h + b, k)</text>

              <!-- Foci F1, F2 -->
              <circle cx="190" cy="74" r="4.2" fill="#dc2626"/>
              <line x1="195" y1="74" x2="246" y2="74" stroke="#fca5a5" stroke-width="1.2"/>
              <text x="250" y="78" font-size="9.6" font-weight="700" fill="#991b1b">โฟกัส F₁(h, k + c)</text>

              <circle cx="190" cy="202" r="4.2" fill="#dc2626"/>
              <line x1="195" y1="202" x2="246" y2="202" stroke="#fca5a5" stroke-width="1.2"/>
              <text x="250" y="206" font-size="9.6" font-weight="700" fill="#991b1b">โฟกัส F₂(h, k − c)</text>

              <!-- Bottom summary -->
              <rect x="18" y="238" width="344" height="22" rx="5" fill="#fffbeb" stroke="#fde68a" stroke-width="1.2"/>
              <text x="190" y="253" text-anchor="middle" font-size="10.2" font-weight="700" fill="#92400e">c² = a² − b² • จุดยอดและโฟกัสอยู่บนแกนเอก x = h เสมอ</text>
            </svg>
          </div>
          <div class="ch6-fig-note">
            <span class="note-row">•&nbsp;สังเกตง่าย: ตัวส่วนใต้ <span class="nw">(<var>y</var> − <var>k</var>)<sup>2</sup></span> มากกว่า ⇒ วงรีแนวตั้ง (จุดยอดและโฟกัสเลื่อนที่พิกัด <var>y</var>)</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ==================== 5. ไฮเพอร์โบลา (ครบทั้ง 2 กรณี) ==================== -->
    <div class="ch6-topic">
      <h4 class="ch6-topic-head"><span class="pill red">5</span> ไฮเพอร์โบลา (Hyperbola) — ครบทั้ง 2 กรณี (แกนตามขวางขนานแกน <var>X</var> และแกน <var>Y</var>)</h4>
      <div class="formula-box">
        <span class="eq-line">•&nbsp;นิยาม: เซตของจุด <var>P</var> ที่ผลต่างของระยะห่างไปยังจุดโฟกัสทั้งสองคงตัวเท่ากับความยาวแกนตามขวาง: <span class="nw">|<var>PF</var><sub>1</sub> − <var>PF</var><sub>2</sub>| = 2<var>a</var></span></span>
        <span class="eq-line">•&nbsp;<strong>กรณีที่ 1 แกนตามขวางขนานแกน <var>X</var>:</strong> <span class="nw"><span class="m-frac"><span class="m-num">(<var>x</var> − <var>h</var>)<sup>2</sup></span><span class="m-den"><var>a</var><sup>2</sup></span></span> − <span class="m-frac"><span class="m-num">(<var>y</var> − <var>k</var>)<sup>2</sup></span><span class="m-den"><var>b</var><sup>2</sup></span></span> = 1</span> | จุดยอด <span class="nw">(<var>h</var> ± <var>a</var>, <var>k</var>)</span> | ปลายแกนสังยุค <span class="nw">(<var>h</var>, <var>k</var> ± <var>b</var>)</span> | โฟกัส <span class="nw">(<var>h</var> ± <var>c</var>, <var>k</var>)</span> | เส้นกำกับ <span class="nw"><var>y</var> − <var>k</var> = ±<span class="m-frac"><span class="m-num"><var>b</var></span><span class="m-den"><var>a</var></span></span>(<var>x</var> − <var>h</var>)</span></span>
        <span class="eq-line">•&nbsp;<strong>กรณีที่ 2 แกนตามขวางขนานแกน <var>Y</var>:</strong> <span class="nw"><span class="m-frac"><span class="m-num">(<var>y</var> − <var>k</var>)<sup>2</sup></span><span class="m-den"><var>a</var><sup>2</sup></span></span> − <span class="m-frac"><span class="m-num">(<var>x</var> − <var>h</var>)<sup>2</sup></span><span class="m-den"><var>b</var><sup>2</sup></span></span> = 1</span> | จุดยอด <span class="nw">(<var>h</var>, <var>k</var> ± <var>a</var>)</span> | ปลายแกนสังยุค <span class="nw">(<var>h</var> ± <var>b</var>, <var>k</var>)</span> | โฟกัส <span class="nw">(<var>h</var>, <var>k</var> ± <var>c</var>)</span> | เส้นกำกับ <span class="nw"><var>y</var> − <var>k</var> = ±<span class="m-frac"><span class="m-num"><var>a</var></span><span class="m-den"><var>b</var></span></span>(<var>x</var> − <var>h</var>)</span></span>
        <span class="eq-line">•&nbsp;ความสัมพันธ์ระยะ: <span class="nw"><var>c</var><sup>2</sup> = <var>a</var><sup>2</sup> + <var>b</var><sup>2</sup></span> (<var>c</var> ยาวสุดเสมอ, <span class="nw"><var>a</var><sup>2</sup></span> คือตัวส่วนของพจน์ที่เป็นบวก) — แกนตามขวางยาว <span class="nw">2<var>a</var></span>, แกนสังยุคยาว <span class="nw">2<var>b</var></span></span>
      </div>

      <div class="ch6-fig-grid">
        <!-- SVG 5A: Hyperbola Transverse Axis // X -->
        <div class="ch6-fig-card">
          <div class="ch6-fig-title">ภาพขยาย 5.1 ไฮเพอร์โบลาแกนตามขวางขนานแกน <var>X</var> (เปิดซ้าย–ขวา)</div>
          <div class="ch6-svg-wrap">
            <svg width="380" height="278" viewBox="0 0 380 278" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพส่วนประกอบไฮเพอร์โบลากรณีแกนตามขวางขนานแกน X">
              <rect x="0" y="0" width="380" height="278" fill="#ffffff"/>
              <text x="190" y="19" text-anchor="middle" font-size="10.6" font-weight="700" fill="#991b1b">แกนตามขวางแนวนอน y = k (ยาว 2a) • แกนสังยุคแนวตั้ง x = h (ยาว 2b)</text>

              <!-- Extended axes -->
              <line x1="16" y1="142" x2="364" y2="142" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3"/>
              <line x1="190" y1="30" x2="190" y2="238" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3"/>

              <!-- Parameters: C(190, 142), a=42, b=44, c=60.8 -->
              <!-- Auxiliary circle of radius c=60.8 showing c^2 = a^2 + b^2 -->
              <circle cx="190" cy="142" r="60.8" fill="none" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3,3"/>

              <!-- Auxiliary rectangle (2a x 2b): x from 148 to 232, y from 98 to 186 -->
              <rect x="148" y="98" width="84" height="88" fill="#fef3c7" fill-opacity="0.25" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3"/>

              <!-- Asymptotes: y - 142 = ±(44/42)(x - 190) -->
              <line x1="98" y1="45.6" x2="282" y2="238.4" stroke="#64748b" stroke-width="1.5" stroke-dasharray="6,3"/>
              <line x1="98" y1="238.4" x2="282" y2="45.6" stroke="#64748b" stroke-width="1.5" stroke-dasharray="6,3"/>

              <!-- Right triangle inside rectangle (lower-right): C(190,142) - V2(232,142) - Corner(232,186) -->
              <line x1="190" y1="142" x2="232" y2="186" stroke="#b45309" stroke-width="1.8"/>
              <text x="212" y="137" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">a</text>
              <text x="238" y="168" font-size="10.5" font-weight="700" fill="#0f766e">b</text>
              <text x="206" y="170" text-anchor="middle" font-size="10.8" font-weight="700" fill="#b45309">c</text>

              <!-- Transverse axis (2a) & Conjugate axis (2b) -->
              <line x1="148" y1="142" x2="232" y2="142" stroke="#1d4ed8" stroke-width="2"/>
              <line x1="190" y1="98" x2="190" y2="186" stroke="#0f766e" stroke-width="2"/>

              <!-- Hyperbola right branch: x = 190 + 42 cosh t, y = 142 ± 44 sinh t -->
              <path d="M 277.2 62 C 258 88, 232 118, 232 142 C 232 166, 258 196, 277.2 222" fill="none" stroke="#dc2626" stroke-width="2.6"/>
              <!-- Hyperbola left branch -->
              <path d="M 102.8 62 C 122 88, 148 118, 148 142 C 148 166, 122 196, 102.8 222" fill="none" stroke="#dc2626" stroke-width="2.6"/>

              <!-- Definition |PF1 - PF2| = 2a using P(264, 80) on right-upper branch -->
              <line x1="264" y1="80" x2="129" y2="142" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="3,2"/>
              <line x1="264" y1="80" x2="251" y2="142" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="3,2"/>
              <circle cx="264" cy="80" r="3.8" fill="#0f766e"/>
              <text x="272" y="79" font-size="10.2" font-weight="700" fill="#0f766e">P</text>
              <text x="328" y="96" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0f766e">|PF₁ − PF₂| = 2a</text>

              <!-- Center -->
              <circle cx="190" cy="142" r="3.8" fill="#1e293b"/>
              <text x="184" y="156" text-anchor="end" font-size="9.5" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">C(h, k)</text>

              <!-- Vertices V1, V2 -->
              <circle cx="148" cy="142" r="4" fill="#1d4ed8"/>
              <text x="148" y="129" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e3a8a" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">V₁(h−a, k)</text>

              <circle cx="232" cy="142" r="4" fill="#1d4ed8"/>
              <text x="242" y="129" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e3a8a" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">V₂(h+a, k)</text>

              <!-- Conjugate endpoints B1, B2 -->
              <circle cx="190" cy="98" r="4" fill="#0f766e"/>
              <text x="190" y="90" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">ปลายแกนสังยุค B₁(h, k+b)</text>

              <circle cx="190" cy="186" r="4" fill="#0f766e"/>
              <text x="190" y="200" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">ปลายแกนสังยุค B₂(h, k−b)</text>

              <!-- Foci F1(129, 142), F2(251, 142) -->
              <circle cx="129" cy="142" r="4.2" fill="#dc2626"/>
              <text x="72" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">โฟกัส F₁(h−c, k)</text>
              <line x1="111" y1="142" x2="124" y2="142" stroke="#fca5a5" stroke-width="1.2"/>

              <circle cx="251" cy="142" r="4.2" fill="#dc2626"/>
              <text x="315" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">โฟกัส F₂(h+c, k)</text>
              <line x1="256" y1="142" x2="274" y2="142" stroke="#fca5a5" stroke-width="1.2"/>

              <!-- Asymptote label with vertical fraction -->
              <rect x="275" y="30" width="99" height="36" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.1"/>
              <text x="324" y="42" text-anchor="middle" font-size="8.6" font-weight="700" fill="#475569">เส้นกำกับ (Asymptotes)</text>
              <text x="307" y="57" text-anchor="end" font-size="9.2" font-weight="700" fill="#334155">y−k = ±</text>
              <text x="314" y="51" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">b</text>
              <line x1="309" y1="53.5" x2="319" y2="53.5" stroke="#334155" stroke-width="1.1"/>
              <text x="314" y="62.5" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">a</text>
              <text x="346" y="57" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">(x−h)</text>

              <!-- Bottom summary -->
              <rect x="16" y="246" width="348" height="24" rx="5" fill="#fffbeb" stroke="#fde68a" stroke-width="1.2"/>
              <text x="190" y="262" text-anchor="middle" font-size="10.1" font-weight="700" fill="#92400e">วงกลมประรัศมี c ผ่านมุมกล่องและโฟกัส ⇒ c² = a² + b² (โฟกัสอยู่นอกจุดยอด)</text>
            </svg>
          </div>
          <div class="ch6-fig-note">
            <span class="note-row">•&nbsp;พจน์ <span class="nw">(<var>x</var> − <var>h</var>)<sup>2</sup></span> เป็นบวก ⇒ กราฟเปิดซ้าย–ขวา จุดยอดและโฟกัสเลื่อนที่พิกัด <var>x</var></span>
          </div>
        </div>

        <!-- SVG 5B: Hyperbola Transverse Axis // Y -->
        <div class="ch6-fig-card">
          <div class="ch6-fig-title">ภาพขยาย 5.2 ไฮเพอร์โบลาแกนตามขวางขนานแกน <var>Y</var> (เปิดบน–ล่าง)</div>
          <div class="ch6-svg-wrap">
            <svg width="380" height="278" viewBox="0 0 380 278" style="width:100%; height:auto; display:block;" role="img" aria-label="แผนภาพส่วนประกอบไฮเพอร์โบลากรณีแกนตามขวางขนานแกน Y">
              <rect x="0" y="0" width="380" height="278" fill="#ffffff"/>
              <text x="190" y="19" text-anchor="middle" font-size="10.6" font-weight="700" fill="#991b1b">แกนตามขวางแนวตั้ง x = h (ยาว 2a) • แกนสังยุคแนวนอน y = k (ยาว 2b)</text>

              <!-- Extended axes -->
              <line x1="16" y1="142" x2="364" y2="142" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3"/>
              <line x1="190" y1="30" x2="190" y2="238" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3"/>

              <!-- Parameters: C(190, 142), vertical a=38, horizontal b=46, c=59.7 -->
              <!-- Auxiliary circle of radius c=59.7 -->
              <circle cx="190" cy="142" r="59.7" fill="none" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3,3"/>

              <!-- Auxiliary rectangle (2b x 2a): x from 144 to 236, y from 104 to 180 -->
              <rect x="144" y="104" width="92" height="76" fill="#fef3c7" fill-opacity="0.25" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3"/>

              <!-- Asymptotes: y - 142 = ±(38/46)(x - 190) -->
              <line x1="75" y1="47" x2="305" y2="237" stroke="#64748b" stroke-width="1.5" stroke-dasharray="6,3"/>
              <line x1="75" y1="237" x2="305" y2="47" stroke="#64748b" stroke-width="1.5" stroke-dasharray="6,3"/>

              <!-- Right triangle inside rectangle (lower-right): C(190,142) - B2(236,142) - Corner(236,180) -->
              <line x1="190" y1="142" x2="236" y2="180" stroke="#b45309" stroke-width="1.8"/>
              <text x="214" y="137" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">b</text>
              <text x="242" y="164" font-size="10.5" font-weight="700" fill="#1d4ed8">a</text>
              <text x="208" y="167" text-anchor="middle" font-size="10.8" font-weight="700" fill="#b45309">c</text>

              <!-- Transverse axis (2a vertical) & Conjugate axis (2b horizontal) -->
              <line x1="190" y1="104" x2="190" y2="180" stroke="#1d4ed8" stroke-width="2"/>
              <line x1="144" y1="142" x2="236" y2="142" stroke="#0f766e" stroke-width="2"/>

              <!-- Hyperbola upper branch: V1(190, 104), passes through (120, 73) & (260, 73), ends (94, 54) & (286, 54) -->
              <path d="M 94 54 C 128 84, 158 104, 190 104 C 222 104, 252 84, 286 54" fill="none" stroke="#dc2626" stroke-width="2.6"/>
              <!-- Hyperbola lower branch: V2(190, 180) -->
              <path d="M 94 230 C 128 200, 158 180, 190 180 C 222 180, 252 200, 286 230" fill="none" stroke="#dc2626" stroke-width="2.6"/>

              <!-- Definition |PF1 - PF2| = 2a using P(256, 76) on upper-right branch -->
              <line x1="256" y1="76" x2="190" y2="82" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="3,2"/>
              <line x1="256" y1="76" x2="190" y2="202" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="3,2"/>
              <circle cx="256" cy="76" r="3.8" fill="#0f766e"/>
              <text x="263" y="75" font-size="10.2" font-weight="700" fill="#0f766e">P</text>
              <text x="326" y="100" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0f766e">|PF₁ − PF₂| = 2a</text>

              <!-- Center -->
              <circle cx="190" cy="142" r="3.8" fill="#1e293b"/>
              <text x="184" y="156" text-anchor="end" font-size="9.5" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">C(h, k)</text>

              <!-- Vertices V1(190, 104), V2(190, 180) -->
              <circle cx="190" cy="104" r="4" fill="#1d4ed8"/>
              <text x="183" y="117" text-anchor="end" font-size="9.2" font-weight="700" fill="#1e3a8a" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">V₁(h, k+a)</text>

              <circle cx="190" cy="180" r="4" fill="#1d4ed8"/>
              <text x="183" y="176" text-anchor="end" font-size="9.2" font-weight="700" fill="#1e3a8a" paint-order="stroke" stroke="#ffffff" stroke-width="2.5">V₂(h, k−a)</text>

              <!-- Conjugate endpoints B1(144, 142), B2(236, 142) -->
              <circle cx="144" cy="142" r="4" fill="#0f766e"/>
              <text x="72" y="138" text-anchor="middle" font-size="9.3" font-weight="700" fill="#0f766e">ปลายแกนสังยุค B₁</text>
              <text x="72" y="151" text-anchor="middle" font-size="9.3" font-weight="700" fill="#0f766e">(h − b, k)</text>

              <circle cx="236" cy="142" r="4" fill="#0f766e"/>
              <text x="312" y="138" text-anchor="middle" font-size="9.3" font-weight="700" fill="#0f766e">ปลายแกนสังยุค B₂</text>
              <text x="312" y="151" text-anchor="middle" font-size="9.3" font-weight="700" fill="#0f766e">(h + b, k)</text>

              <!-- Foci F1(190, 82), F2(190, 202) -->
              <circle cx="190" cy="82" r="4.2" fill="#dc2626"/>
              <text x="190" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b" paint-order="stroke" stroke="#ffffff" stroke-width="3">โฟกัส F₁(h, k + c)</text>

              <circle cx="190" cy="202" r="4.2" fill="#dc2626"/>
              <text x="190" y="218" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b" paint-order="stroke" stroke="#ffffff" stroke-width="3">โฟกัส F₂(h, k − c)</text>

              <!-- Asymptote label with vertical fraction -->
              <rect x="275" y="28" width="99" height="36" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.1"/>
              <text x="324" y="40" text-anchor="middle" font-size="8.6" font-weight="700" fill="#475569">เส้นกำกับ (Asymptotes)</text>
              <text x="307" y="55" text-anchor="end" font-size="9.2" font-weight="700" fill="#334155">y−k = ±</text>
              <text x="314" y="49" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">a</text>
              <line x1="309" y1="51.5" x2="319" y2="51.5" stroke="#334155" stroke-width="1.1"/>
              <text x="314" y="60.5" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">b</text>
              <text x="346" y="55" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">(x−h)</text>

              <!-- Bottom summary -->
              <rect x="16" y="246" width="348" height="24" rx="5" fill="#fffbeb" stroke="#fde68a" stroke-width="1.2"/>
              <text x="190" y="262" text-anchor="middle" font-size="10.1" font-weight="700" fill="#92400e">สังเกตความชันเส้นกำกับ: แนวนอนใช้ ±b ส่วน a • แนวตั้งใช้ ±a ส่วน b</text>
            </svg>
          </div>
          <div class="ch6-fig-note">
            <span class="note-row">•&nbsp;พจน์ <span class="nw">(<var>y</var> − <var>k</var>)<sup>2</sup></span> เป็นบวก ⇒ กราฟเปิดบน–ล่าง จุดยอดและโฟกัสเลื่อนที่พิกัด <var>y</var></span>
          </div>
        </div>
      </div>
    </div>

    <div class="chapter-footer-nav" id="chapter-footer-nav"></div>
  </section>
</div>
`;