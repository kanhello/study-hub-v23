// ==================== CH 4: 6 EQUILIBRIUM CASES & BEAM SIMULATOR ====================
function buildCh4Diagrams() {
  const markers = `
    <defs>
      <marker id="eRed" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="eBlue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="eGreen" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="eSlate" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#475569"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'blue',
      title: 'คานสมดุลบนจุดหมุน (∑M_ทวน = ∑M_ตาม)',
      svg: `
        <line x1="40" y1="88" x2="320" y2="88" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
        <polygon points="180,91 164,124 196,124" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="180" y1="88" x2="180" y2="36" stroke="#0f766e" stroke-width="2.4" marker-end="url(#eGreen)"/>
        <text x="188" y="42" font-size="12" font-weight="700" fill="#0f766e">N</text>
        <line x1="85" y1="88" x2="85" y2="152" stroke="#dc2626" stroke-width="2.4" marker-end="url(#eRed)"/>
        <text x="76" y="150" text-anchor="end" font-size="12" font-weight="700" fill="#dc2626">F₁</text>
        <text x="132" y="79" text-anchor="middle" font-size="11.5" font-weight="700">d₁</text>
        <line x1="275" y1="88" x2="275" y2="152" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#eBlue)"/>
        <text x="284" y="150" font-size="12" font-weight="700" fill="#1d4ed8">F₂</text>
        <text x="228" y="79" text-anchor="middle" font-size="11.5" font-weight="700">d₂</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;"><var>F</var>₁<var>d</var>₁ = <var>F</var>₂<var>d</var>₂</span> &nbsp;(โมเมนต์ทวน = โมเมนต์ตาม)</span><span class="eq-line">แรงปฏิกิริยาที่จุดหมุน: &nbsp;<span style="color:#fbbf24;"><var>N</var> = <var>F</var>₁ + <var>F</var>₂ + <var>W</var><sub>คาน</sub></span></span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'blue',
      title: 'ทฤษฎีของลามี (3 แรงสมดุลร่วมจุด)',
      svg: `
        <circle cx="180" cy="96" r="5" fill="#0f172a"/>
        <line x1="180" y1="96" x2="90" y2="42" stroke="#dc2626" stroke-width="2.5" marker-end="url(#eRed)"/>
        <text x="76" y="42" font-size="12" font-weight="700" fill="#dc2626">F₁</text>
        <line x1="180" y1="96" x2="275" y2="46" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#eBlue)"/>
        <text x="282" y="46" font-size="12" font-weight="700" fill="#1d4ed8">F₂</text>
        <line x1="180" y1="96" x2="180" y2="176" stroke="#0f766e" stroke-width="2.5" marker-end="url(#eGreen)"/>
        <text x="190" y="174" font-size="12" font-weight="700" fill="#0f766e">F₃</text>
        <text x="180" y="64" text-anchor="middle" font-size="11" font-weight="700">θ₃</text>
        <text x="216" y="116" font-size="11" font-weight="700">θ₁</text>
        <text x="134" y="116" font-size="11" font-weight="700">θ₂</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;">${fracHTML('<var>F</var>₁', 'sinθ₁')} = ${fracHTML('<var>F</var>₂', 'sinθ₂')} = ${fracHTML('<var>F</var>₃', 'sinθ₃')}</span></span><span class="eq-line">(มุม θ คือมุมตรงข้ามกับแรงนั้นๆ)</span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'green',
      title: 'บันไดพิงกำแพงลื่น — พื้นฝืด (วางทำมุม θ กับพื้น)',
      svg: `
        <line x1="90" y1="22" x2="90" y2="165" stroke="#334155" stroke-width="3.5"/>
        <line x1="90" y1="165" x2="300" y2="165" stroke="#334155" stroke-width="3.5"/>
        <line x1="90" y1="45" x2="245" y2="165" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>
        <line x1="90" y1="45" x2="148" y2="45" stroke="#1d4ed8" stroke-width="2.3" marker-end="url(#eBlue)"/>
        <text x="155" y="49" font-size="11.5" font-weight="700" fill="#1d4ed8">N₁</text>
        <line x1="245" y1="165" x2="245" y2="112" stroke="#0f766e" stroke-width="2.3" marker-end="url(#eGreen)"/>
        <text x="252" y="118" font-size="11.5" font-weight="700" fill="#0f766e">N₂</text>
        <line x1="245" y1="165" x2="188" y2="165" stroke="#dc2626" stroke-width="2.3" marker-end="url(#eRed)"/>
        <text x="195" y="182" font-size="11.5" font-weight="700" fill="#dc2626">fₛ</text>
        <line x1="167" y1="105" x2="167" y2="152" stroke="#475569" stroke-width="2.2" marker-end="url(#eSlate)"/>
        <text x="158" y="148" text-anchor="end" font-size="11.5" font-weight="700">mg</text>
        <text x="212" y="159" font-size="11" font-weight="700">θ</text>
      `,
      eq: `<span class="eq-line"><var>N</var>₂ = <var>mg</var> &nbsp;|&nbsp; <var>N</var>₁ = <var>f</var><sub>s</sub></span><span class="eq-line">จุดหมุนที่พื้น: &nbsp;<span style="color:#38bdf8;"><var>N</var>₁<var>L</var> sinθ = <var>mg</var>(${fracHTML('<var>L</var>', '2')}) cosθ</span></span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'green',
      title: 'การล้ม vs การไถล (วัตถุฐานกว้าง w ผลักสูง y)',
      svg: `
        <line x1="45" y1="165" x2="315" y2="165" stroke="#475569" stroke-width="2.5"/>
        <rect x="135" y="42" width="76" height="123" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <line x1="65" y1="68" x2="132" y2="68" stroke="#dc2626" stroke-width="2.5" marker-end="url(#eRed)"/>
        <text x="58" y="72" text-anchor="end" font-size="12" font-weight="700" fill="#dc2626">F</text>
        <line x1="173" y1="103" x2="173" y2="156" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#eBlue)"/>
        <text x="180" y="148" font-size="11.5" font-weight="700" fill="#1d4ed8">mg</text>
        <circle cx="211" cy="165" r="4.5" fill="#dc2626"/>
        <text x="220" y="158" font-size="10.5" font-weight="700" fill="#dc2626">จุดหมุนล้ม</text>
        <text x="173" y="182" text-anchor="middle" font-size="11" font-weight="700">w</text>
        <text x="115" y="122" font-size="11" font-weight="700">y</text>
      `,
      eq: `<span class="eq-line"><var>F</var><sub>ไถล</sub> = μ<sub>s</sub><var>mg</var> &nbsp;|&nbsp; <var>F</var><sub>ล้ม</sub> = ${fracHTML('<var>mg</var> · <var>w</var>', '2<var>y</var>')}</span><span class="eq-line">เทียบค่า <span style="color:#fbbf24;">μ<sub>s</sub></span> กับ <span style="color:#38bdf8;">${fracHTML('<var>w</var>', '2<var>y</var>')}</span> (ค่าน้อยกว่าเกิดก่อน)</span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: '',
      title: 'คานติดบานพับที่กำแพง ยึดด้วยเชือกเฉียงทำมุม θ',
      svg: `
        <line x1="80" y1="22" x2="80" y2="175" stroke="#334155" stroke-width="4"/>
        <line x1="80" y1="125" x2="275" y2="125" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
        <circle cx="80" cy="125" r="5" fill="#dc2626"/>
        <line x1="80" y1="42" x2="275" y2="125" stroke="#1d4ed8" stroke-width="2.3"/>
        <text x="195" y="75" font-size="12" font-weight="700" fill="#1d4ed8">T</text>
        <text x="234" y="119" font-size="11" font-weight="700">θ</text>
        <line x1="275" y1="125" x2="275" y2="176" stroke="#dc2626" stroke-width="2.3" marker-end="url(#eRed)"/>
        <text x="284" y="172" font-size="12" font-weight="700" fill="#dc2626">W</text>
      `,
      eq: `<span class="eq-line">จุดหมุนที่บานพับ: &nbsp;<span style="color:#38bdf8;"><var>T</var> sinθ · <var>L</var> = <var>W</var> · <var>L</var> + <var>W</var><sub>คาน</sub>(${fracHTML('<var>L</var>', '2')})</span></span><span class="eq-line">แรงที่บานพับ: <var>R</var><sub>x</sub> = <var>T</var> cosθ , <var>R</var><sub>y</sub> = <var>W</var><sub>รวม</sub> − <var>T</var> sinθ</span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: '',
      title: 'ออกแรงดึงล้อรัศมี R ข้ามขั้นบันไดสูง h',
      svg: `
        <line x1="35" y1="165" x2="185" y2="165" stroke="#334155" stroke-width="3"/>
        <line x1="185" y1="165" x2="185" y2="122" stroke="#334155" stroke-width="3"/>
        <line x1="185" y1="122" x2="320" y2="122" stroke="#334155" stroke-width="3"/>
        <circle cx="132" cy="110" r="55" fill="#dbeafe" fill-opacity="0.65" stroke="#1d4ed8" stroke-width="2.2"/>
        <circle cx="185" cy="122" r="4.5" fill="#dc2626"/>
        <line x1="132" y1="110" x2="225" y2="110" stroke="#dc2626" stroke-width="2.4" marker-end="url(#eRed)"/>
        <text x="232" y="114" font-size="12" font-weight="700" fill="#dc2626">F</text>
        <line x1="132" y1="110" x2="132" y2="156" stroke="#0f766e" stroke-width="2.2" marker-end="url(#eGreen)"/>
        <text x="118" y="152" text-anchor="end" font-size="11.5" font-weight="700" fill="#0f766e">mg</text>
        <text x="200" y="148" font-size="11" font-weight="700">h</text>
      `,
      eq: `<span class="eq-line">จุดหมุนที่มุมขั้นบันได: &nbsp;<span style="color:#38bdf8;"><var>F</var>(<var>R</var> − <var>h</var>) = <var>mg</var>${sqrtHTML('2<var>Rh</var> − <var>h</var>²')}</span></span><span class="eq-line">แรงดึงแนวระดับต่ำสุด: &nbsp;<span style="color:#fbbf24;"><var>F</var> = <var>mg</var> · ${fracHTML(sqrtHTML('2<var>Rh</var> − <var>h</var>²'), '<var>R</var> − <var>h</var>')}</span></span>`
    }
  ];

  document.getElementById('ch4CasesGrid').innerHTML = cases.map(c => `
    <div class="decomp-card">
      <h5><span class="pill ${c.badgeClass}">${c.badge}</span> ${c.title}</h5>
      <div class="decomp-svg-wrap">
        <svg viewBox="0 0 360 198" width="100%" height="auto">${markers}${c.svg}</svg>
      </div>
      <div class="decomp-eq">${c.eq}</div>
    </div>
  `).join('');
}

function renderBeamSim() {
  const m1 = parseFloat(document.getElementById('sliderBeamM1').value);
  const d1 = parseFloat(document.getElementById('sliderBeamD1').value);
  const m2 = parseFloat(document.getElementById('sliderBeamM2').value);
  const d2 = parseFloat(document.getElementById('sliderBeamD2').value);
  const mb = parseFloat(document.getElementById('sliderBeamMb').value);
  const g = 10;

  document.getElementById('lblBeamM1').textContent = m1;
  document.getElementById('lblBeamD1').textContent = d1.toFixed(1);
  document.getElementById('lblBeamM2').textContent = m2;
  document.getElementById('lblBeamD2').textContent = d2.toFixed(1);
  document.getElementById('lblBeamMb').textContent = mb;

  const mCCW = m1 * g * d1;
  const mCW = m2 * g * d2;
  const diffM = mCW - mCCW;
  const tiltDeg = Math.max(-18, Math.min(18, diffM / 25));
  const nFulcrum = (m1 + m2 + mb) * g;

  const cx = 360, cy = 148;
  const pxPerM = 56;
  const x1 = -d1 * pxPerM;
  const x2 = d2 * pxPerM;

  let ticks = '';
  for (let i = -5; i <= 5; i++) {
    const tx = i * pxPerM;
    ticks += `<line x1="${tx}" y1="-6" x2="${tx}" y2="6" stroke="#94a3b8" stroke-width="1.5"/>`;
    if (i !== 0) {
      ticks += `<text x="${tx}" y="20" text-anchor="middle" font-size="10" fill="#475569">${Math.abs(i)}m</text>`;
    }
  }

  document.getElementById('beamSimSvg').innerHTML = `
    <line x1="60" y1="236" x2="660" y2="236" stroke="#475569" stroke-width="3"/>
    <polygon points="${cx},${cy + 8} ${cx - 26},236 ${cx + 26},236" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>
    <text x="${cx}" y="255" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">จุดหมุน (N = ${nFulcrum} N)</text>

    <g transform="translate(${cx}, ${cy}) rotate(${tiltDeg})">
      <rect x="-295" y="-6" width="590" height="12" rx="6" fill="#334155"/>
      ${ticks}

      <rect x="${x1 - 24}" y="-44" width="48" height="38" rx="6" fill="#1d4ed8"/>
      <text x="${x1}" y="-21" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${m1}kg</text>
      <text x="${x1}" y="-52" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">${m1 * g} N</text>

      <rect x="${x2 - 24}" y="-44" width="48" height="38" rx="6" fill="#0f766e"/>
      <text x="${x2}" y="-21" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${m2}kg</text>
      <text x="${x2}" y="-52" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">${m2 * g} N</text>
    </g>
  `;

  const isBalanced = Math.abs(diffM) < 1e-6;
  document.getElementById('beamReading').innerHTML = `
    <div>• โมเมนต์ทวนเข็มฝั่งซ้าย (<strong>M<sub>ทวน</sub> = m₁gd₁</strong>) = <span class="highlight">${mCCW.toFixed(1)} N·m</span> &nbsp;|&nbsp;
         โมเมนต์ตามเข็มฝั่งขวา (<strong>M<sub>ตาม</sub> = m₂gd₂</strong>) = <span class="highlight">${mCW.toFixed(1)} N·m</span></div>
    <div>• แรงปฏิกิริยาที่จุดหมุน (<strong>N = (m₁ + m₂ + m<sub>คาน</sub>)g</strong>) = <strong>${nFulcrum.toFixed(0)} N</strong></div>
    <div style="margin-top:4px;">• ผลลัพธ์: ${isBalanced
      ? '<span style="color:#4ade80; font-weight:700;">⚖️ คานอยู่ในสภาวะสมดุลสมบูรณ์ (∑M = 0)</span>'
      : (diffM > 0
        ? `<span style="color:#fbbf24; font-weight:700;">คานเอียงขวา (โมเมนต์ตามเข็มมากกว่าอยู่ ${diffM.toFixed(1)} N·m)</span>`
        : `<span style="color:#38bdf8; font-weight:700;">คานเอียงซ้าย (โมเมนต์ทวนเข็มมากกว่าอยู่ ${Math.abs(diffM).toFixed(1)} N·m)</span>`)}
    </div>
  `;
}

function balanceBeamAuto() {
  const m1 = parseFloat(document.getElementById('sliderBeamM1').value);
  const d1 = parseFloat(document.getElementById('sliderBeamD1').value);
  const m2 = parseFloat(document.getElementById('sliderBeamM2').value);
  let targetD2 = (m1 * d1) / m2;
  targetD2 = Math.max(0.5, Math.min(5, Math.round(targetD2 * 2) / 2));
  document.getElementById('sliderBeamD2').value = targetD2;
  renderBeamSim();
}

function randomizeBeam() {
  document.getElementById('sliderBeamM1').value = Math.floor(Math.random() * 14) + 2;
  document.getElementById('sliderBeamD1').value = (Math.floor(Math.random() * 8) + 2) * 0.5;
  document.getElementById('sliderBeamM2').value = Math.floor(Math.random() * 14) + 2;
  document.getElementById('sliderBeamD2').value = (Math.floor(Math.random() * 8) + 2) * 0.5;
  renderBeamSim();
}

// ==================== CH 5: 6 WORK & ENERGY CASES & ROLLER COASTER SIM ====================
function buildCh5Diagrams() {
  const markers = `
    <defs>
      <marker id="wRed" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="wBlue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="wGreen" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'blue',
      title: 'งานของแรงคงตัวทำมุม θ กับแนวการเคลื่อนที่',
      svg: `
        <line x1="35" y1="150" x2="325" y2="150" stroke="#475569" stroke-width="2.2"/>
        <rect x="65" y="106" width="54" height="44" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="92" y="133" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">m</text>
        <line x1="119" y1="128" x2="215" y2="66" stroke="#dc2626" stroke-width="2.5" marker-end="url(#wRed)"/>
        <text x="222" y="65" font-size="12" font-weight="700" fill="#dc2626">F</text>
        <line x1="119" y1="128" x2="215" y2="128" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
        <text x="155" y="121" font-size="11" font-weight="700">θ</text>
        <line x1="92" y1="168" x2="255" y2="168" stroke="#0f766e" stroke-width="2.2" marker-end="url(#wGreen)"/>
        <text x="174" y="183" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">s</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;"><var>W</var> = <var>Fs</var> cosθ</span></span><span class="eq-line">θ &lt; 90° งานบวก | θ = 90° งานเป็น 0 | θ &gt; 90° งานลบ</span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'blue',
      title: 'กราฟแรงกับตำแหน่ง (F–s) — พื้นที่ใต้กราฟคืองาน',
      svg: `
        <line x1="48" y1="155" x2="320" y2="155" stroke="#475569" stroke-width="2"/>
        <line x1="48" y1="26" x2="48" y2="160" stroke="#475569" stroke-width="2"/>
        <polygon points="68,155 135,52 225,52 285,155" fill="#ccfbf1" stroke="#0f766e" stroke-width="2.4"/>
        <text x="180" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">พื้นที่ใต้กราฟ = งาน (W)</text>
        <text x="35" y="34" font-size="11.5" font-weight="700">F (N)</text>
        <text x="325" y="160" font-size="11.5" font-weight="700">s (m)</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;"><var>W</var> = พื้นที่ใต้กราฟ <var>F</var>–<var>s</var></span></span><span class="eq-line">พื้นที่เหนือแกน (+) , พื้นที่ใต้แกน (−)</span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'green',
      title: 'วัตถุไถลตามรางโค้งลื่น (อนุรักษ์พลังงานกล)',
      svg: `
        <path d="M 60 36 Q 115 156 290 156" fill="none" stroke="#475569" stroke-width="3.5"/>
        <line x1="55" y1="156" x2="310" y2="156" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
        <circle cx="72" cy="54" r="13" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="94" y="54" font-size="11" font-weight="700" fill="#1d4ed8">u = 0</text>
        <line x1="72" y1="67" x2="72" y2="156" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2"/>
        <text x="64" y="114" text-anchor="end" font-size="11.5" font-weight="700" fill="#dc2626">h</text>
        <circle cx="245" cy="142" r="13" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
        <line x1="258" y1="142" x2="305" y2="142" stroke="#0f766e" stroke-width="2.2" marker-end="url(#wGreen)"/>
        <text x="284" y="133" font-size="11.5" font-weight="700" fill="#0f766e">v</text>
      `,
      eq: `<span class="eq-line"><var>mgh</var> = ${fracHTML('1', '2')}<var>mv</var>² &nbsp;⇒&nbsp; <span style="color:#38bdf8;"><var>v</var> = ${sqrtHTML('2<var>gh</var>')}</span></span><span class="eq-line">(ความเร็วปลายไม่ขึ้นกับมวลและรูปร่างของราง)</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'green',
      title: 'ลูกตุ้มอย่างง่าย (Pendulum) แกว่งทำมุม θ กับแนวดิ่ง',
      svg: `
        <line x1="115" y1="20" x2="255" y2="20" stroke="#334155" stroke-width="3.5"/>
        <line x1="185" y1="20" x2="185" y2="155" stroke="#475569" stroke-width="2"/>
        <line x1="185" y1="20" x2="262" y2="118" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="197" y="58" font-size="11" font-weight="700">θ</text>
        <circle cx="262" cy="118" r="13" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <circle cx="185" cy="155" r="13" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="185" y1="118" x2="262" y2="118" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3 2"/>
        <text x="176" y="138" text-anchor="end" font-size="11.5" font-weight="700" fill="#dc2626">h</text>
      `,
      eq: `<span class="eq-line">ความสูงยกตัว: &nbsp;<span style="color:#fbbf24;"><var>h</var> = <var>L</var>(1 − cosθ)</span></span><span class="eq-line">ความเร็วต่ำสุด: &nbsp;<span style="color:#38bdf8;"><var>v</var> = ${sqrtHTML('2<var>gL</var>(1 − cosθ)')}</span></span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: '',
      title: 'มวลวิ่งชนสปริงบนพื้นราบลื่น (พลังงานจลน์ → ศักย์ยืดหยุ่น)',
      svg: `
        <rect x="285" y="55" width="16" height="105" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <line x1="40" y1="160" x2="305" y2="160" stroke="#475569" stroke-width="2.2"/>
        <polyline points="185,135 196,120 212,150 228,120 244,150 260,120 274,135 285,135" fill="none" stroke="#0f766e" stroke-width="2.5"/>
        <rect x="65" y="114" width="48" height="46" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="89" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">m</text>
        <line x1="115" y1="137" x2="165" y2="137" stroke="#dc2626" stroke-width="2.4" marker-end="url(#wRed)"/>
        <text x="140" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">v</text>
      `,
      eq: `<span class="eq-line">${fracHTML('1', '2')}<var>mv</var>² = ${fracHTML('1', '2')}<var>kx</var><sub>max</sub>² &nbsp;⇒&nbsp; <span style="color:#38bdf8;"><var>x</var><sub>max</sub> = <var>v</var>${sqrtHTML(fracHTML('<var>m</var>', '<var>k</var>'))}</span></span><span class="eq-line">(ระยะหดสูงสุดเมื่อมวลหยุดชั่วขณะ)</span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: '',
      title: 'ไถลลงพื้นเอียงมีแรงเสียดทาน (สูญเสียพลังงานความร้อน)',
      svg: `
        <polygon points="50,165 305,165 305,52" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
        <text x="108" y="159" font-size="11" font-weight="700">θ</text>
        <line x1="305" y1="52" x2="332" y2="52" stroke="#94a3b8" stroke-width="1.3"/>
        <line x1="322" y1="52" x2="322" y2="165" stroke="#dc2626" stroke-width="1.6"/>
        <text x="330" y="114" font-size="11.5" font-weight="700" fill="#dc2626">h</text>
        <g transform="translate(235,83) rotate(-23.9)">
          <rect x="-20" y="-28" width="40" height="28" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        </g>
        <text x="172" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">ระยะ s</text>
      `,
      eq: `<span class="eq-line"><var>mgh</var> − <var>W</var><sub>f</sub> = ${fracHTML('1', '2')}<var>mv</var>²</span><span class="eq-line"><span style="color:#fbbf24;"><var>mgh</var> − μ<sub>k</sub><var>mg</var> cosθ · <var>s</var> = ${fracHTML('1', '2')}<var>mv</var>²</span></span>`
    }
  ];

  document.getElementById('ch5CasesGrid').innerHTML = cases.map(c => `
    <div class="decomp-card">
      <h5><span class="pill ${c.badgeClass}">${c.badge}</span> ${c.title}</h5>
      <div class="decomp-svg-wrap">
        <svg viewBox="0 0 360 198" width="100%" height="auto">${markers}${c.svg}</svg>
      </div>
      <div class="decomp-eq">${c.eq}</div>
    </div>
  `).join('');
}

let energyAnimId = null;
let energyPlaying = false;

function getTrackHeightAtPct(pct) {
  // Smooth roller coaster height curve h(t) from 0 to 10 m
  const t = pct / 100;
  if (t <= 0.45) {
    const u = t / 0.45;
    return 10 * (0.5 * (1 + Math.cos(Math.PI * u)));
  } else if (t <= 0.72) {
    const u = (t - 0.45) / 0.27;
    return 5.5 * (0.5 * (1 - Math.cos(Math.PI * u)));
  } else {
    const u = (t - 0.72) / 0.28;
    return 5.5 * (0.5 * (1 + Math.cos(Math.PI * u)));
  }
}

function setEnergyPreset(m, u, fricPct) {
  stopEnergyPlay();
  document.getElementById('sliderEnergyMass').value = m;
  document.getElementById('sliderEnergyU').value = u;
  document.getElementById('sliderEnergyFric').value = fricPct;
  document.getElementById('sliderEnergyPos').value = 0;
  renderEnergySim();
}

function resetEnergySim() {
  stopEnergyPlay();
  document.getElementById('sliderEnergyPos').value = 0;
  renderEnergySim();
}

function onEnergySliderInput() {
  stopEnergyPlay();
  renderEnergySim();
}

function stopEnergyPlay() {
  energyPlaying = false;
  if (energyAnimId) cancelAnimationFrame(energyAnimId);
  energyAnimId = null;
  const btn = document.getElementById('btnEnergyPlay');
  if (btn) btn.textContent = '▶ เล่นแอนิเมชัน';
}

function toggleEnergyPlay() {
  if (energyPlaying) {
    stopEnergyPlay();
    return;
  }
  const posEl = document.getElementById('sliderEnergyPos');
  if (parseFloat(posEl.value) >= 99.5) posEl.value = 0;
  energyPlaying = true;
  document.getElementById('btnEnergyPlay').textContent = '⏸ หยุดชั่วคราว';
  stepEnergyAnim();
}

function stepEnergyAnim() {
  if (!energyPlaying) return;
  const posEl = document.getElementById('sliderEnergyPos');
  let cur = parseFloat(posEl.value) + 0.55;
  if (cur >= 100) {
    posEl.value = 100;
    renderEnergySim();
    stopEnergyPlay();
    return;
  }
  posEl.value = cur;
  const stopped = renderEnergySim();
  if (stopped) {
    stopEnergyPlay();
    return;
  }
  energyAnimId = requestAnimationFrame(stepEnergyAnim);
}

function renderEnergySim() {
  const pct = parseFloat(document.getElementById('sliderEnergyPos').value);
  const m = parseFloat(document.getElementById('sliderEnergyMass').value);
  const u = parseFloat(document.getElementById('sliderEnergyU').value);
  const fricPct = parseFloat(document.getElementById('sliderEnergyFric').value);
  const g = 10;

  document.getElementById('lblEnergyPos').textContent = pct.toFixed(1);
  document.getElementById('lblEnergyMass').textContent = m;
  document.getElementById('lblEnergyU').textContent = u;
  document.getElementById('lblEnergyFric').textContent = fricPct;

  const h0 = 10;
  const eInit = m * g * h0 + 0.5 * m * u * u;
  const h = getTrackHeightAtPct(pct);
  const eP = m * g * h;
  const eLossMax = (fricPct / 100) * eInit;
  const eLoss = (pct / 100) * eLossMax;

  let eK = eInit - eP - eLoss;
  let stoppedByFriction = false;
  if (eK < 0) {
    eK = 0;
    stoppedByFriction = true;
  }
  const eMech = eP + eK;
  const v = Math.sqrt((2 * eK) / m);

  // Build track SVG path
  const leftX = 48, rightX = 465, baseY = 232, topY = 42;
  const toX = p => leftX + (p / 100) * (rightX - leftX);
  const toY = heightM => baseY - (heightM / 10) * (baseY - topY);

  let trackD = '';
  for (let i = 0; i <= 100; i += 2) {
    const px = toX(i);
    const py = toY(getTrackHeightAtPct(i));
    trackD += (i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`);
  }

  const ballX = toX(pct);
  const ballY = toY(h);

  // Bar chart on right (x = 505 to 720)
  const barBaseY = 232;
  const maxBarH = 165;
  const scaleH = val => (val / Math.max(1, eInit)) * maxBarH;

  const bars = [
    { label: 'Eₚ', val: eP, col: '#1d4ed8', x: 515 },
    { label: 'Eₖ', val: eK, col: '#0f766e', x: 565 },
    { label: 'Loss', val: eLoss, col: '#b45309', x: 615 },
    { label: 'รวม', val: eInit, col: '#475569', x: 665 }
  ];

  const barsSVG = bars.map(b => {
    const bh = scaleH(b.val);
    return `
      <rect x="${b.x}" y="${barBaseY - bh}" width="34" height="${bh}" rx="4" fill="${b.col}"/>
      <text x="${b.x + 17}" y="${barBaseY - bh - 6}" text-anchor="middle" font-size="10" font-weight="700" fill="${b.col}">${b.val.toFixed(0)}J</text>
      <text x="${b.x + 17}" y="${barBaseY + 16}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${b.label}</text>
    `;
  }).join('');

  document.getElementById('energySimSvg').innerHTML = `
    <line x1="36" y1="${baseY}" x2="480" y2="${baseY}" stroke="#475569" stroke-width="2.2"/>
    <text x="36" y="${topY}" font-size="11" font-weight="700" fill="#475569">10 m</text>
    <text x="36" y="${baseY - 4}" font-size="11" font-weight="700" fill="#475569">0 m</text>
    <path d="${trackD}" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    <line x1="${ballX}" y1="${ballY}" x2="${ballX}" y2="${baseY}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3 3"/>
    <circle cx="${ballX}" cy="${ballY - 10}" r="11" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/>
    <text x="${ballX}" y="${ballY - 26}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">h = ${h.toFixed(1)}m</text>

    <line x1="495" y1="24" x2="495" y2="255" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="608" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">แผนภูมิพลังงาน (จูล)</text>
    <line x1="505" y1="${barBaseY}" x2="715" y2="${barBaseY}" stroke="#475569" stroke-width="2"/>
    ${barsSVG}
  `;

  const statusNote = stoppedByFriction
    ? '<div style="color:#f87171; font-weight:700; margin-bottom:4px;">⚠️ พลังงานกลหมดก่อนถึงจุดนี้ เนื่องจากสูญเสียให้แรงเสียดทาน (วัตถุหยุดไถล)</div>'
    : '';

  document.getElementById('energyReading').innerHTML = `
    ${statusNote}
    <div>
      • ความสูง <strong>h</strong> = <span class="highlight">${h.toFixed(2)} m</span> &nbsp;|&nbsp;
      ความเร็ว <strong>v = ${sqrtHTML(fracHTML('2Eₖ', 'm'))}</strong> = <span class="highlight">${v.toFixed(2)} m/s</span>
    </div>
    <div style="margin-top:4px;">
      • Eₚ (mgh) = <strong>${eP.toFixed(1)} J</strong> &nbsp;|&nbsp;
      Eₖ (${fracHTML('1', '2')}mv²) = <strong>${eK.toFixed(1)} J</strong> &nbsp;|&nbsp;
      E_loss = <strong style="color:#fbbf24;">${eLoss.toFixed(1)} J</strong>
    </div>
    <div style="margin-top:4px;">
      • พลังงานกลคงเหลือ (Eₚ + Eₖ) = <span class="highlight">${eMech.toFixed(1)} J</span> &nbsp;|&nbsp;
      พลังงานรวมตั้งต้น (Eₚ + Eₖ + E_loss) = <strong>${eInit.toFixed(1)} J</strong> (คงที่เสมอ!)
    </div>
  `;

  return stoppedByFriction;
}

// ==================== CH 6: 6 STANDARD MOMENTUM & COLLISION DIAGRAMS ====================
function buildCh6Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c6Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c6Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c6Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c6Slate" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#475569"/></marker>
      <marker id="c6Amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#b45309"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'blue',
      title: 'การชนกำแพงแล้วสะท้อนกลับ (กำหนดเครื่องหมาย + / −)',
      svg: `
        <rect x="275" y="25" width="16" height="148" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <line x1="25" y1="173" x2="320" y2="173" stroke="#64748b" stroke-width="2"/>
        <circle cx="115" cy="68" r="16" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="115" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">m</text>
        <line x1="133" y1="68" x2="215" y2="68" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#c6Blue)"/>
        <text x="174" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">u (+)</text>

        <circle cx="155" cy="132" r="16" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="155" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">m</text>
        <line x1="137" y1="132" x2="62" y2="132" stroke="#dc2626" stroke-width="2.5" marker-end="url(#c6Red)"/>
        <text x="98" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">v (−)</text>
        <text x="242" y="104" text-anchor="end" font-size="11" font-weight="700" fill="#b45309">แรงดล F</text>
        <line x1="275" y1="100" x2="246" y2="100" stroke="#b45309" stroke-width="2.2" marker-end="url(#c6Amber)"/>
      `,
      eq: `<span class="eq-line"><var>I</var> = Δ<var>p</var> = <var>m</var>(−<var>v</var> − <var>u</var>) = −<var>m</var>(<var>v</var> + <var>u</var>)</span><span class="eq-line">ขนาดการดล: &nbsp;<span style="color:#38bdf8;">|<var>I</var>| = <var>m</var>(|<var>u</var>| + |<var>v</var>|)</span> &nbsp;|&nbsp; <var>F</var> = ${fracHTML('|<var>I</var>|', 'Δ<var>t</var>')}</span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'blue',
      title: 'กราฟแรงดลกับเวลา (F–t) — พื้นที่ใต้กราฟคือการดล',
      svg: `
        <line x1="48" y1="158" x2="320" y2="158" stroke="#475569" stroke-width="2"/>
        <line x1="48" y1="26" x2="48" y2="162" stroke="#475569" stroke-width="2"/>
        <polygon points="75,158 145,46 215,46 285,158" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>
        <line x1="48" y1="46" x2="145" y2="46" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
        <text x="42" y="50" text-anchor="end" font-size="11" font-weight="700" fill="#1e3a8a">F_max</text>
        <text x="180" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">พื้นที่ใต้กราฟ = I = Δp</text>
        <text x="75" y="174" text-anchor="middle" font-size="11" font-weight="600">t₁</text>
        <text x="285" y="174" text-anchor="middle" font-size="11" font-weight="600">t₂</text>
        <text x="36" y="34" font-size="11.5" font-weight="700">F (N)</text>
        <text x="326" y="162" font-size="11.5" font-weight="700">t (s)</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;"><var>I</var> = Δ<var>p</var> = พื้นที่ใต้กราฟ <var>F</var>–<var>t</var></span></span><span class="eq-line">แรงดลเฉลี่ย: &nbsp;<span style="color:#fbbf24;"><var>F</var><sub>av</sub> = ${fracHTML('พื้นที่ใต้กราฟ', 'Δ<var>t</var>')} = ${fracHTML('<var>m</var>(<var>v</var> − <var>u</var>)', 'Δ<var>t</var>')}</span></span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'green',
      title: 'การชนยืดหยุ่น 1 มิติ (กรณีมวลเท่ากัน m₁ = m₂)',
      svg: `
        <text x="24" y="32" font-size="11.5" font-weight="700" fill="#475569">ก่อนชน:</text>
        <line x1="24" y1="78" x2="336" y2="78" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="95" cy="60" r="16" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="95" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">m</text>
        <line x1="113" y1="60" x2="178" y2="60" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#c6Blue)"/>
        <text x="145" y="51" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">u₁</text>
        <circle cx="235" cy="60" r="16" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
        <text x="235" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">m</text>
        <text x="235" y="38" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f766e">u₂ = 0</text>

        <text x="24" y="114" font-size="11.5" font-weight="700" fill="#475569">หลังชน (สลับความเร็ว):</text>
        <line x1="24" y1="164" x2="336" y2="164" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="185" cy="146" r="16" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="185" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">m</text>
        <text x="185" y="124" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1d4ed8">v₁ = 0</text>
        <circle cx="235" cy="146" r="16" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
        <text x="235" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">m</text>
        <line x1="253" y1="146" x2="318" y2="146" stroke="#0f766e" stroke-width="2.4" marker-end="url(#c6Green)"/>
        <text x="286" y="137" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">v₂ = u₁</text>
      `,
      eq: `<span class="eq-line"><var>m</var>₁ = <var>m</var>₂ และ <var>e</var> = 1 &nbsp;⇒&nbsp; <span style="color:#38bdf8;"><var>v</var>₁ = <var>u</var>₂ , <var>v</var>₂ = <var>u</var>₁</span></span><span class="eq-line">(ถ่ายโอนโมเมนตัมและพลังงานจลน์ให้ก้อนที่ 2 ทั้งหมด)</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'green',
      title: 'ลูกตุ้มขีปนาวุธ (Ballistic Pendulum: ยิงฝังในเนื้อไม้)',
      svg: `
        <line x1="125" y1="18" x2="295" y2="18" stroke="#334155" stroke-width="3.5"/>
        <line x1="185" y1="18" x2="185" y2="145" stroke="#475569" stroke-width="2"/>
        <line x1="185" y1="18" x2="265" y2="112" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
        <rect x="65" y="140" width="22" height="10" rx="3" fill="#dc2626"/>
        <line x1="90" y1="145" x2="142" y2="145" stroke="#dc2626" stroke-width="2.2" marker-end="url(#c6Red)"/>
        <text x="112" y="136" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">m, u</text>
        <rect x="163" y="128" width="44" height="34" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <text x="185" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">M</text>
        <rect x="245" y="96" width="44" height="34" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="267" y="117" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">M+m</text>
        <line x1="185" y1="113" x2="245" y2="113" stroke="#0f766e" stroke-width="1.3" stroke-dasharray="3 2"/>
        <line x1="224" y1="113" x2="224" y2="145" stroke="#0f766e" stroke-width="1.8"/>
        <text x="230" y="134" font-size="11.5" font-weight="700" fill="#0f766e">h</text>
      `,
      eq: `<span class="eq-line">1) ชนติดกัน: <var>mu</var> = (<var>M</var> + <var>m</var>)<var>v</var> &nbsp;|&nbsp; 2) แกว่งขึ้น: <var>v</var> = ${sqrtHTML('2<var>gh</var>')}</span><span class="eq-line">ความเร็วกระสุน: &nbsp;<span style="color:#38bdf8;"><var>u</var> = ${fracHTML('<var>M</var> + <var>m</var>', '<var>m</var>')} · ${sqrtHTML('2<var>gh</var>')}</span></span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: '',
      title: 'การดีดตัวแยกจากกัน / การยิงปืน (เริ่มจากหยุดนิ่ง)',
      svg: `
        <line x1="25" y1="145" x2="335" y2="145" stroke="#64748b" stroke-width="2"/>
        <rect x="110" y="95" width="66" height="50" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="143" y="125" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">m₁</text>
        <line x1="110" y1="120" x2="45" y2="120" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#c6Blue)"/>
        <text x="76" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">v₁ (−)</text>

        <rect x="195" y="105" width="44" height="40" rx="5" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
        <text x="217" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">m₂</text>
        <line x1="239" y1="125" x2="315" y2="125" stroke="#0f766e" stroke-width="2.5" marker-end="url(#c6Green)"/>
        <text x="278" y="115" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">v₂ (+)</text>

        <polygon points="185,95 181,108 192,103 185,118 190,118 182,135" fill="#f59e0b"/>
        <text x="185" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">∑p_ก่อน = 0</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;"><var>m</var>₁<var>v</var>₁ = <var>m</var>₂<var>v</var>₂</span> &nbsp;(ขนาดโมเมนตัมเท่ากัน ทิศตรงข้าม)</span><span class="eq-line">พลังงานจลน์แปรผกผันกับมวล: &nbsp;<span style="color:#fbbf24;">${fracHTML('<var>E</var><sub>k1</sub>', '<var>E</var><sub>k2</sub>')} = ${fracHTML('<var>m</var>₂', '<var>m</var>₁')}</span></span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: '',
      title: 'การชนใน 2 มิติ (แตกเวกเตอร์โมเมนตัมเข้าแกน X และ Y)',
      svg: `
        <line x1="30" y1="100" x2="330" y2="100" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
        <circle cx="75" cy="100" r="12" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="88" y1="100" x2="152" y2="100" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#c6Blue)"/>
        <text x="120" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">m₁u₁</text>

        <circle cx="172" cy="100" r="12" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
        <line x1="182" y1="92" x2="268" y2="38" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c6Red)"/>
        <text x="275" y="38" font-size="11.5" font-weight="700" fill="#dc2626">m₁v₁</text>
        <text x="218" y="92" font-size="11" font-weight="700">θ₁</text>

        <line x1="182" y1="108" x2="268" y2="162" stroke="#0f766e" stroke-width="2.4" marker-end="url(#c6Green)"/>
        <text x="275" y="166" font-size="11.5" font-weight="700" fill="#0f766e">m₂v₂</text>
        <text x="218" y="116" font-size="11" font-weight="700">θ₂</text>
      `,
      eq: `<span class="eq-line">แกน X: &nbsp;<span style="color:#38bdf8;"><var>m</var>₁<var>u</var>₁ = <var>m</var>₁<var>v</var>₁ cosθ₁ + <var>m</var>₂<var>v</var>₂ cosθ₂</span></span><span class="eq-line">แกน Y: &nbsp;<span style="color:#fbbf24;">0 = <var>m</var>₁<var>v</var>₁ sinθ₁ − <var>m</var>₂<var>v</var>₂ sinθ₂</span></span>`
    }
  ];

  document.getElementById('ch6CasesGrid').innerHTML = cases.map(c => `
    <div class="decomp-card">
      <h5><span class="pill ${c.badgeClass}">${c.badge}</span> ${c.title}</h5>
      <div class="decomp-svg-wrap">
        <svg viewBox="0 0 360 198" width="100%" height="auto">${markerDefs}${c.svg}</svg>
      </div>
      <div class="decomp-eq">${c.eq}</div>
    </div>
  `).join('');
}

// ==================== CH 6: INTERACTIVE 1D COLLISION CANVAS SIMULATOR ====================
let colAnimId = null;
let colPlaying = false;
let colExplosionMode = false;
let colState = {
  x1: 180,
  x2: 460,
  collided: false,
  v1Cur: 6,
  v2Cur: 0,
  v1After: 0,
  v2After: 6
};

function computeCollisionPhysics() {
  const m1 = parseFloat(document.getElementById('sliderColM1').value);
  const u1 = parseFloat(document.getElementById('sliderColU1').value);
  const m2 = parseFloat(document.getElementById('sliderColM2').value);
  const u2 = parseFloat(document.getElementById('sliderColU2').value);
  const e = parseFloat(document.getElementById('sliderColE').value);

  document.getElementById('lblColM1').textContent = m1;
  document.getElementById('lblColU1').textContent = (u1 > 0 ? '+' : '') + u1;
  document.getElementById('lblColM2').textContent = m2;
  document.getElementById('lblColU2').textContent = (u2 > 0 ? '+' : '') + u2;
  document.getElementById('lblColE').textContent = e.toFixed(2);

  let v1, v2, pBefore, pAfter, ekBefore, ekAfter;

  if (colExplosionMode) {
    const eInt = 72;
    const speed1 = Math.sqrt((2 * eInt * m2) / (m1 * (m1 + m2)));
    const speed2 = (m1 * speed1) / m2;
    v1 = -speed1;
    v2 = speed2;
    pBefore = 0;
    pAfter = m1 * v1 + m2 * v2;
    ekBefore = 0;
    ekAfter = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  } else {
    v1 = (m1 * u1 + m2 * u2 - m2 * e * (u1 - u2)) / (m1 + m2);
    v2 = (m1 * u1 + m2 * u2 + m1 * e * (u1 - u2)) / (m1 + m2);
    pBefore = m1 * u1 + m2 * u2;
    pAfter = m1 * v1 + m2 * v2;
    ekBefore = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2;
    ekAfter = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  }

  return { m1, u1, m2, u2, e, v1, v2, pBefore, pAfter, ekBefore, ekAfter };
}

function setCollisionPreset(m1, u1, m2, u2, e, isExplosion = false) {
  stopCollisionPlay();
  colExplosionMode = isExplosion;
  document.getElementById('sliderColM1').value = m1;
  document.getElementById('sliderColU1').value = u1;
  document.getElementById('sliderColM2').value = m2;
  document.getElementById('sliderColU2').value = u2;
  document.getElementById('sliderColE').value = e;
  resetCollisionSim();
}

function onCollisionParamChange() {
  colExplosionMode = false;
  stopCollisionPlay();
  resetCollisionSim();
}

function resetCollisionSim() {
  stopCollisionPlay();
  const phys = computeCollisionPhysics();
  const r1 = 22 + phys.m1 * 1.8;
  const r2 = 22 + phys.m2 * 1.8;

  if (colExplosionMode) {
    colState.x1 = 360 - r1;
    colState.x2 = 360 + r2;
    colState.collided = true;
    colState.v1Cur = phys.v1;
    colState.v2Cur = phys.v2;
  } else {
    colState.x1 = 190;
    colState.x2 = 510;
    colState.collided = false;
    colState.v1Cur = phys.u1;
    colState.v2Cur = phys.u2;
  }
  colState.v1After = phys.v1;
  colState.v2After = phys.v2;
  drawCollisionCanvas();
  updateCollisionReading(phys);
}

function stopCollisionPlay() {
  colPlaying = false;
  if (colAnimId) cancelAnimationFrame(colAnimId);
  colAnimId = null;
  const btn = document.getElementById('btnColPlay');
  if (btn) btn.textContent = '▶ เริ่มจำลองการชน';
}

function toggleCollisionPlay() {
  if (colPlaying) {
    stopCollisionPlay();
    return;
  }
  const phys = computeCollisionPhysics();
  const r1 = 22 + phys.m1 * 1.8;
  const r2 = 22 + phys.m2 * 1.8;
  if (colState.x1 - r1 < 15 || colState.x2 + r2 > 705) {
    resetCollisionSim();
  }
  colPlaying = true;
  document.getElementById('btnColPlay').textContent = '⏸ หยุดชั่วคราว';
  stepCollisionAnim();
}

function stepCollisionAnim() {
  if (!colPlaying) return;
  const phys = computeCollisionPhysics();
  const r1 = 22 + phys.m1 * 1.8;
  const r2 = 22 + phys.m2 * 1.8;
  const speedScale = 0.42;

  colState.x1 += colState.v1Cur * speedScale;
  colState.x2 += colState.v2Cur * speedScale;

  if (!colState.collided && (colState.x2 - r2) <= (colState.x1 + r1)) {
    const mid = (colState.x1 + r1 + colState.x2 - r2) / 2;
    colState.x1 = mid - r1;
    colState.x2 = mid + r2;
    colState.collided = true;
    colState.v1Cur = phys.v1;
    colState.v2Cur = phys.v2;
    updateCollisionReading(phys);
  }

  if (colState.x1 - r1 <= 12 || colState.x2 + r2 >= 708) {
    drawCollisionCanvas();
    stopCollisionPlay();
    return;
  }

  drawCollisionCanvas();
  colAnimId = requestAnimationFrame(stepCollisionAnim);
}

function drawArrowOnCanvas(ctx, x1, y1, x2, y2, color, label) {
  if (Math.abs(x2 - x1) < 4) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  const angle = Math.atan2(y2 - y1, x2 - x1);
  const headLen = 9;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();

  if (label) {
    ctx.font = 'bold 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(label, (x1 + x2) / 2, y1 - 8);
  }
  ctx.restore();
}

function drawCollisionCanvas() {
  const canvas = document.getElementById('collisionCanvas');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const W = 720, H = 230;
  if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
    canvas.width = W * dpr;
    canvas.height = H * dpr;
  }
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, W, H);

  const phys = computeCollisionPhysics();
  const r1 = 22 + phys.m1 * 1.8;
  const r2 = 22 + phys.m2 * 1.8;
  const groundY = 178;

  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(16, groundY);
  ctx.lineTo(W - 16, groundY);
  ctx.stroke();

  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.2;
  for (let gx = 30; gx < W - 20; gx += 30) {
    ctx.beginPath();
    ctx.moveTo(gx, groundY);
    ctx.lineTo(gx - 8, groundY + 10);
    ctx.stroke();
  }

  ctx.font = 'bold 13px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = colState.collided ? '#0f766e' : '#1e3a8a';
  const bannerTxt = colExplosionMode
    ? 'สถานะ: ดีดตัวแยกออกจากกัน (∑p = 0)'
    : (colState.collided ? 'สถานะ: หลังการชน (Post-Collision)' : 'สถานะ: ก่อนการชน (Pre-Collision)');
  ctx.fillText(bannerTxt, 24, 28);

  const y1 = groundY - r1;
  ctx.fillStyle = '#dbeafe';
  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(colState.x1 - r1, y1 - r1, r1 * 2, r1 * 2, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1e3a8a';
  ctx.font = 'bold 13px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`m₁=${phys.m1}kg`, colState.x1, y1 + 4);

  const y2 = groundY - r2;
  ctx.fillStyle = '#ccfbf1';
  ctx.strokeStyle = '#0f766e';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(colState.x2 - r2, y2 - r2, r2 * 2, r2 * 2, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#0f766e';
  ctx.fillText(`m₂=${phys.m2}kg`, colState.x2, y2 + 4);

  const v1Label = `${colState.collided ? 'v₁' : 'u₁'}=${colState.v1Cur >= 0 ? '+' : ''}${colState.v1Cur.toFixed(1)}m/s`;
  const v2Label = `${colState.collided ? 'v₂' : 'u₂'}=${colState.v2Cur >= 0 ? '+' : ''}${colState.v2Cur.toFixed(1)}m/s`;
  drawArrowOnCanvas(ctx, colState.x1, y1 - r1 - 14, colState.x1 + colState.v1Cur * 9, y1 - r1 - 14, '#1d4ed8', v1Label);
  drawArrowOnCanvas(ctx, colState.x2, y2 - r2 - 14, colState.x2 + colState.v2Cur * 9, y2 - r2 - 14, '#0f766e', v2Label);

  ctx.restore();
}

function updateCollisionReading(phys) {
  const canCollide = colExplosionMode || (phys.u1 > phys.u2);
  const loss = Math.max(0, phys.ekBefore - phys.ekAfter);
  const impulse1 = phys.m1 * (phys.v1 - phys.u1);

  let typeBadge = '';
  if (colExplosionMode) {
    typeBadge = '<span style="color:#fbbf24;">การดีดตัวแยกจากกัน (Explosion จากหยุดนิ่ง)</span>';
  } else if (!canCollide) {
    typeBadge = '<span style="color:#f87171;">⚠️ วัตถุทั้งสองไม่ชนกัน (u₁ ≤ u₂ ก้อนซ้ายไล่ไม่ทันก้อนขวา)</span>';
  } else if (Math.abs(phys.e - 1) < 1e-6) {
    typeBadge = '<span style="color:#4ade80;">การชนแบบยืดหยุ่นสมบูรณ์ (e = 1, อนุรักษ์ทั้ง p และ Eₖ)</span>';
  } else if (Math.abs(phys.e) < 1e-6) {
    typeBadge = '<span style="color:#fbbf24;">การชนแบบไม่ยืดหยุ่นสมบูรณ์ (e = 0, ชนติดกันไป)</span>';
  } else {
    typeBadge = `<span style="color:#38bdf8;">การชนแบบไม่ยืดหยุ่น (e = ${phys.e.toFixed(2)})</span>`;
  }

  document.getElementById('collisionReading').innerHTML = `
    <div>รูปแบบ: ${typeBadge}</div>
    <div style="margin-top:4px;">
      • ความเร็วหลังชน: <strong>v₁</strong> = <span class="highlight">${phys.v1 >= 0 ? '+' : ''}${phys.v1.toFixed(2)} m/s</span> &nbsp;|&nbsp;
      <strong>v₂</strong> = <span class="highlight">${phys.v2 >= 0 ? '+' : ''}${phys.v2.toFixed(2)} m/s</span>
    </div>
    <div>
      • โมเมนตัมรวมก่อนชน (<strong>∑p<sub>ก่อน</sub></strong>) = <strong>${phys.pBefore.toFixed(2)} kg·m/s</strong> &nbsp;|&nbsp;
      หลังชน (<strong>∑p<sub>หลัง</sub></strong>) = <span class="highlight">${phys.pAfter.toFixed(2)} kg·m/s</span> (อนุรักษ์เสมอ!)
    </div>
    <div>
      • พลังงานจลน์รวม: ก่อน = <strong>${phys.ekBefore.toFixed(2)} J</strong> → หลัง = <strong>${phys.ekAfter.toFixed(2)} J</strong> &nbsp;|&nbsp;
      ${colExplosionMode ? `พลังงานที่ปลดปล่อย = <span class="highlight">+${phys.ekAfter.toFixed(2)} J</span>` : `พลังงานสูญเสีย (ΔE<sub>loss</sub>) = <strong style="color:#fbbf24;">${loss.toFixed(2)} J</strong>`}
      &nbsp;|&nbsp; การดลบน m₁ = <strong>${impulse1 >= 0 ? '+' : ''}${impulse1.toFixed(2)} N·s</strong>
    </div>
  `;
}
