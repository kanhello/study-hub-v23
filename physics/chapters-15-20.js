// ==================== CHAPTER 15: MAGNETISM & ELECTRICITY (6 STANDARD CASES) ====================
function buildCh15Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c15Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c15Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c15Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c15Amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#d97706"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'red',
      title: 'แรงแม่เหล็กบนประจุเคลื่อนที่ & การเคลื่อนที่เป็นวงกลม',
      svg: `
        <!-- B field (into page X) -->
        <rect x="24" y="22" width="180" height="142" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>
        <text x="114" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">สนาม B พุ่งเข้ากระดาษ (⊗)</text>
        <g stroke="#60a5fa" stroke-width="1.4">
          <line x1="46" y1="54" x2="56" y2="64"/><line x1="56" y1="54" x2="46" y2="64"/>
          <line x1="172" y1="54" x2="182" y2="64"/><line x1="182" y1="54" x2="172" y2="64"/>
          <line x1="46" y1="138" x2="56" y2="148"/><line x1="56" y1="138" x2="46" y2="148"/>
          <line x1="172" y1="138" x2="182" y2="148"/><line x1="182" y1="138" x2="172" y2="148"/>
        </g>

        <!-- Circular path -->
        <circle cx="114" cy="98" r="34" fill="none" stroke="#0f766e" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="114" y1="98" x2="148" y2="98" stroke="#0f766e" stroke-width="1.5"/>
        <text x="131" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">r</text>

        <!-- Charge +q at top -->
        <circle cx="114" cy="64" r="9" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="114" y="67.5" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">+q</text>
        <!-- v vector right -->
        <line x1="123" y1="64" x2="156" y2="64" stroke="#dc2626" stroke-width="2.2" marker-end="url(#c15Red)"/>
        <text x="150" y="56" font-size="10.5" font-weight="700" fill="#dc2626">v</text>
        <!-- F_B vector down (center) -->
        <line x1="114" y1="73" x2="114" y2="92" stroke="#0f766e" stroke-width="2.2" marker-end="url(#c15Green)"/>
        <text x="102" y="86" font-size="10.5" font-weight="700" fill="#0f766e">F_B</text>

        <!-- Right side summary -->
        <text x="278" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">กฎมือขวา (+q)</text>
        <text x="278" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">4 นิ้ว → B (เข้ากระดาษ)</text>
        <text x="278" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">นิ้วโป้ง → v (ขวา)</text>
        <text x="278" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">ฝ่ามือ → F_B (สู่ศูนย์กลาง)</text>
        <text x="278" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">แรง F_B ทำหน้าที่เป็น F_c</text>
      `,
      eq: `<span class="eq-line"><var>F</var><sub>B</sub> = <var>qvB</var> sinθ &nbsp;|&nbsp; รัศมีวงกลม: <span style="color:#38bdf8;"><var>r</var> = ${fracHTML('<var>mv</var>', '<var>qB</var>')}</span></span><span class="eq-line">คาบ: <var>T</var> = ${fracHTML('2π<var>m</var>', '<var>qB</var>')} &nbsp;|&nbsp; ลวดมีกระแส: <span style="color:#fbbf24;"><var>F</var><sub>B</sub> = <var>IlB</var> sinθ</span></span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'blue',
      title: 'สนามแม่เหล็กจากลวดตรงยาว & โซลีนอยด์',
      svg: `
        <!-- Left: Straight wire -->
        <text x="88" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">ลวดตัวนำตรงยาว</text>
        <line x1="88" y1="36" x2="88" y2="146" stroke="#1d4ed8" stroke-width="3.2"/>
        <line x1="88" y1="126" x2="88" y2="54" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c15Red)"/>
        <text x="72" y="48" font-size="11" font-weight="700" fill="#dc2626">I ↑</text>

        <!-- Field loops around wire -->
        <ellipse cx="88" cy="92" rx="34" ry="11" fill="none" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="4 3"/>
        <circle cx="122" cy="92" r="6" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.5"/>
        <circle cx="122" cy="92" r="2" fill="#0f766e"/>
        <text x="136" y="96" font-size="10" font-weight="700" fill="#0f766e">⊙ B</text>
        <text x="88" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">B = μ₀I / (2πr)</text>

        <!-- Divider -->
        <line x1="178" y1="14" x2="178" y2="170" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>

        <!-- Right: Solenoid -->
        <text x="270" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">โซลีนอยด์ (N รอบ, ยาว L)</text>
        <rect x="206" y="56" width="128" height="56" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
        <!-- Coil turns -->
        <path d="M222 52 Q232 84 222 116 M244 52 Q254 84 244 116 M266 52 Q276 84 266 116 M288 52 Q298 84 288 116 M310 52 Q320 84 310 116" fill="none" stroke="#b45309" stroke-width="2.4"/>
        <!-- Internal B arrow -->
        <line x1="214" y1="84" x2="326" y2="84" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c15Red)"/>
        <text x="270" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">B สม่ำเสมอภายใน →</text>
        <text x="270" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">N (ขั้วเหนือ) อยู่ขวา</text>
        <text x="270" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">B = μ₀nI = μ₀NI / L</text>
      `,
      eq: `<span class="eq-line">ลวดตรง: <span style="color:#38bdf8;"><var>B</var> = ${fracHTML('μ₀<var>I</var>', '2π<var>r</var>')}</span> &nbsp;|&nbsp; วงกลม: <var>B</var> = ${fracHTML('μ₀<var>NI</var>', '2<var>R</var>')}</span><span class="eq-line">โซลีนอยด์: <span style="color:#fbbf24;"><var>B</var> = μ₀<var>nI</var> = ${fracHTML('μ₀<var>NI</var>', '<var>L</var>')}</span> &nbsp;(μ₀ = 4π×10⁻⁷ T·m/A)</span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'green',
      title: 'ฟลักซ์แม่เหล็ก (Φ_B = BA cosθ) & กฎของเลนซ์',
      svg: `
        <!-- Loop plane -->
        <ellipse cx="118" cy="96" rx="28" ry="52" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
        <text x="118" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">ระนาบขดลวด (พื้นที่ A)</text>

        <!-- Normal line -->
        <line x1="118" y1="96" x2="218" y2="96" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="224" y="100" font-size="10.5" font-weight="700" fill="#0f766e">เส้นปกติ (n̂)</text>

        <!-- B vector at angle theta -->
        <line x1="118" y1="96" x2="196" y2="52" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c15Red)"/>
        <text x="202" y="50" font-size="11" font-weight="700" fill="#dc2626">สนาม B</text>

        <!-- Angle arc -->
        <path d="M158 96 A40 40 0 0 0 146 74" fill="none" stroke="#d97706" stroke-width="2"/>
        <text x="164" y="82" font-size="11" font-weight="700" fill="#b45309">θ</text>

        <!-- Right note on Lenz -->
        <text x="285" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">กฎของเลนซ์</text>
        <text x="285" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">กระแสเหนี่ยวนำ</text>
        <text x="285" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">"ต้านการเปลี่ยน Φ_B"</text>
        <text x="285" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">θ วัดระหว่าง B</text>
        <text x="285" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">กับเส้นตั้งฉากระนาบ</text>
      `,
      eq: `<span class="eq-line">ฟลักซ์แม่เหล็ก: <span style="color:#34d399;">Φ<sub>B</sub> = <var>BA</var> cosθ</span> (Wb) &nbsp;|&nbsp; ฟาราเดย์: ε = −<var>N</var>${fracHTML('ΔΦ<sub>B</sub>', 'Δ<var>t</var>')}</span><span class="eq-line">ลวดตัดสนาม: <span style="color:#fca5a5;">ε = <var>Blv</var> sinθ</span> &nbsp;(เลนซ์: ต้านการเปลี่ยนแปลง Φ<sub>B</sub>)</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'amber',
      title: 'หม้อแปลงไฟฟ้าอุดมคติ & การส่งกำลังทางไกล',
      svg: `
        <!-- Iron core -->
        <rect x="82" y="34" width="196" height="114" rx="8" fill="none" stroke="#64748b" stroke-width="18"/>
        <rect x="82" y="34" width="196" height="114" rx="8" fill="none" stroke="#cbd5e1" stroke-width="2"/>
        <text x="180" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">แกนเหล็กอ่อน</text>

        <!-- Primary coil N1 (left) -->
        <path d="M72 52 H96 M72 68 H96 M72 84 H96 M72 100 H96 M72 116 H96 M72 132 H96" stroke="#1d4ed8" stroke-width="3"/>
        <text x="42" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">N₁, V₁</text>
        <text x="42" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">I₁ →</text>

        <!-- Secondary coil N2 (right) -->
        <path d="M264 46 H288 M264 62 H288 M264 78 H288 M264 94 H288 M264 110 H288 M264 126 H288 M264 140 H288" stroke="#d97706" stroke-width="3"/>
        <text x="318" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">N₂, V₂</text>
        <text x="318" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">← I₂</text>

        <text x="180" y="172" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">ส่งไฟไกล: เพิ่ม V สูง → ลด I → ลดกำลังสูญเสีย I²R_สาย</text>
      `,
      eq: `<span class="eq-line">หม้อแปลงอุดมคติ: <span style="color:#fbbf24;">${fracHTML('<var>V</var>₁', '<var>V</var>₂')} = ${fracHTML('<var>N</var>₁', '<var>N</var>₂')} = ${fracHTML('<var>I</var>₂', '<var>I</var>₁')}</span></span><span class="eq-line">กำลังสูญเสียบนสายส่ง: <span style="color:#fca5a5;"><var>P</var><sub>สูญเสีย</sub> = <var>I</var><sub>สาย</sub>²<var>R</var><sub>สาย</sub></span> &nbsp;|&nbsp; ประสิทธิภาพ: η = ${fracHTML('<var>P</var><sub>ออก</sub>', '<var>P</var><sub>เข้า</sub>')}</span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: 'red',
      title: 'ค่า RMS และความสัมพันธ์เฟสในวงจรไฟฟ้ากระแสสลับ',
      svg: `
        <!-- Axes -->
        <line x1="36" y1="92" x2="334" y2="92" stroke="#475569" stroke-width="1.5"/>
        <line x1="36" y1="24" x2="36" y2="160" stroke="#475569" stroke-width="1.5"/>

        <!-- Sine wave V(t) -->
        <path d="M36 92 Q73 22 110 92 T184 92 T258 92 T332 92" fill="none" stroke="#dc2626" stroke-width="2.4"/>
        <!-- Current wave lagging (I) -->
        <path d="M36 122 Q58 92 94 92 T168 92 T242 92 T316 92" fill="none" stroke="#1d4ed8" stroke-width="2.2" stroke-dasharray="5 3"/>

        <!-- Peak and RMS markers -->
        <line x1="73" y1="40" x2="115" y2="40" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2"/>
        <text x="118" y="44" font-size="10" font-weight="700" fill="#dc2626">V₀ (ยอดคลื่น)</text>
        <text x="118" y="60" font-size="10" font-weight="700" fill="#0f766e">V_rms = V₀/√2</text>

        <text x="275" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">CIVIL: C นำ V • L ตาม V</text>
        <text x="275" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">เส้นประ: กระแสตามหลังแรงดัน</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;"><var>V</var><sub>rms</sub> = ${fracHTML('<var>V</var>₀', sqrtHTML('2'))}</span>, &nbsp;<span style="color:#34d399;"><var>I</var><sub>rms</sub> = ${fracHTML('<var>I</var>₀', sqrtHTML('2'))}</span> &nbsp;(V₀ ≈ 1.414 V_rms)</span><span class="eq-line">กำลังเฉลี่ย: <span style="color:#fbbf24;"><var>P</var><sub>เฉลี่ย</sub> = <var>I</var><sub>rms</sub><var>V</var><sub>rms</sub> cosφ</span> &nbsp;(ตัวประกอบกำลัง cosφ)</span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: 'blue',
      title: 'ความต้านทานเชิงซ้อน (Z) & ภาวะเรโซแนนซ์ RLC',
      svg: `
        <!-- Impedance triangle -->
        <line x1="48" y1="138" x2="178" y2="138" stroke="#1d4ed8" stroke-width="2.6"/>
        <text x="113" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">R</text>

        <line x1="178" y1="138" x2="178" y2="62" stroke="#d97706" stroke-width="2.6"/>
        <text x="192" y="104" font-size="10.5" font-weight="700" fill="#b45309">X_L − X_C</text>

        <line x1="48" y1="138" x2="178" y2="62" stroke="#0f766e" stroke-width="2.6"/>
        <text x="102" y="92" font-size="11" font-weight="700" fill="#0f766e">Z</text>

        <!-- Phase angle phi -->
        <path d="M78 138 A30 30 0 0 0 74 123" fill="none" stroke="#dc2626" stroke-width="2"/>
        <text x="85" y="132" font-size="10.5" font-weight="700" fill="#dc2626">φ</text>

        <!-- Resonance note -->
        <text x="275" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">ภาวะเรโซแนนซ์</text>
        <text x="275" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">เมื่อ X_L = X_C</text>
        <text x="275" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Z = R (น้อยที่สุด)</text>
        <text x="275" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">I_rms สูงสุด • cosφ = 1</text>
        <text x="275" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">f₀ = 1 / (2π√LC)</text>
      `,
      eq: `<span class="eq-line"><var>X</var><sub>L</sub> = 2π<var>fL</var>, &nbsp;<var>X</var><sub>C</sub> = ${fracHTML('1', '2π<var>fC</var>')} &nbsp;|&nbsp; <span style="color:#38bdf8;"><var>Z</var> = ${sqrtHTML('<var>R</var>² + (<var>X</var><sub>L</sub> − <var>X</var><sub>C</sub>)²')}</span></span><span class="eq-line">เรโซแนนซ์ (<var>X</var><sub>L</sub> = <var>X</var><sub>C</sub>): <span style="color:#34d399;"><var>f</var>₀ = ${fracHTML('1', '2π' + sqrtHTML('<var>LC</var>'))}</span> &nbsp;|&nbsp; <var>I</var><sub>rms</sub> = ${fracHTML('<var>V</var><sub>rms</sub>', '<var>Z</var>')}</span>`
    }
  ];

  const grid = document.getElementById('ch15CasesGrid');
  if (!grid) return;
  grid.innerHTML = cases.map(c => `
    <div class="decomp-card">
      <div>
        <h5><span class="pill ${c.badgeClass}">${c.badge}</span> ${c.title}</h5>
        <div class="decomp-svg-wrap">
          <svg viewBox="0 0 360 185" width="100%" height="auto">${markerDefs}${c.svg}</svg>
        </div>
      </div>
      <div class="decomp-eq">${c.eq}</div>
    </div>
  `).join('');
}

// ==================== CH 15: INTERACTIVE ELECTROMAGNETISM SIMULATOR (4 MODES) ====================
let magnetSimMode = 'force';
let forceChargeSign = 1;
let fieldSourceType = 'wire';

function setMagnetMode(mode) {
  magnetSimMode = mode;
  ['btnMagForce', 'btnMagField', 'btnMagInduct', 'btnMagAc'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const mapBtn = { force: 'btnMagForce', field: 'btnMagField', induct: 'btnMagInduct', ac: 'btnMagAc' };
  const activeBtn = document.getElementById(mapBtn[mode]);
  if (activeBtn) activeBtn.classList.add('active-tab');

  document.getElementById('magForceControls').style.display = mode === 'force' ? 'block' : 'none';
  document.getElementById('magFieldControls').style.display = mode === 'field' ? 'block' : 'none';
  document.getElementById('magInductControls').style.display = mode === 'induct' ? 'block' : 'none';
  document.getElementById('magAcControls').style.display = mode === 'ac' ? 'block' : 'none';
  drawMagnetCanvas();
}

function setChargeSign(sign) {
  forceChargeSign = sign;
  document.getElementById('btnPartPos').classList.toggle('active-tab', sign === 1);
  document.getElementById('btnPartNeg').classList.toggle('active-tab', sign === -1);
  drawMagnetCanvas();
}

function setFieldSource(src) {
  fieldSourceType = src;
  document.getElementById('btnSrcWire').classList.toggle('active-tab', src === 'wire');
  document.getElementById('btnSrcSolenoid').classList.toggle('active-tab', src === 'solenoid');

  const p2Name = document.getElementById('lblSrcParam2Name');
  const p2Unit = document.getElementById('lblSrcParam2Unit');
  const p2Sl = document.getElementById('sliderSrcParam2');

  if (src === 'wire') {
    p2Name.innerHTML = 'ระยะห่างจากลวด (<var>r</var>)';
    p2Unit.textContent = 'cm';
    p2Sl.min = 1; p2Sl.max = 20; p2Sl.step = 1; p2Sl.value = 5;
  } else {
    p2Name.innerHTML = 'จำนวนรอบขดลวด (<var>N</var>)';
    p2Unit.textContent = 'รอบ';
    p2Sl.min = 100; p2Sl.max = 1000; p2Sl.step = 100; p2Sl.value = 400;
  }
  drawMagnetCanvas();
}

function setInductPreset(n1, n2, v1) {
  document.getElementById('sliderTrN1').value = n1;
  document.getElementById('sliderTrN2').value = n2;
  document.getElementById('sliderTrV1').value = v1;
  drawMagnetCanvas();
}

function setAcFreq(f) {
  document.getElementById('sliderAcF').value = f;
  drawMagnetCanvas();
}

function setAcResonance() {
  const L_mH = parseFloat(document.getElementById('sliderAcL').value);
  const C_uF = parseFloat(document.getElementById('sliderAcC').value);
  const L = L_mH * 1e-3;
  const C = C_uF * 1e-6;
  const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
  const clamped = Math.min(150, Math.max(10, Math.round(f0 / 5) * 5));
  document.getElementById('sliderAcF').value = clamped;
  drawMagnetCanvas();
}

function drawMagnetCanvas() {
  const canvas = document.getElementById('magnetCanvas');
  const reading = document.getElementById('magnetReading');
  if (!canvas || !reading) return;

  const dpr = window.devicePixelRatio || 1;
  const W = 720, H = 325;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  if (magnetSimMode === 'force') {
    drawMagnetForce(ctx, W, H, reading);
  } else if (magnetSimMode === 'field') {
    drawMagnetField(ctx, W, H, reading);
  } else if (magnetSimMode === 'induct') {
    drawMagnetInduct(ctx, W, H, reading);
  } else {
    drawMagnetAc(ctx, W, H, reading);
  }

  ctx.restore();
}

// ---------- MODE 1: MAGNETIC FORCE & CIRCULAR MOTION ----------
function drawMagnetForce(ctx, W, H, reading) {
  const B = parseFloat(document.getElementById('sliderForceB').value);
  const vMillion = parseFloat(document.getElementById('sliderForceV').value);
  const thetaDeg = parseFloat(document.getElementById('sliderForceAng').value);

  document.getElementById('lblForceB').textContent = B.toFixed(2);
  document.getElementById('lblForceV').textContent = vMillion.toFixed(1);
  document.getElementById('lblForceAng').textContent = thetaDeg.toFixed(0);

  // Use proton-scale charge/mass for clear pedagogical numbers: q = 1.6e-19 C, m = 1.67e-27 kg
  const qAbs = 1.6e-19;
  const m = 1.67e-27;
  const v = vMillion * 1e6;
  const thetaRad = (thetaDeg * Math.PI) / 180;
  const sinT = Math.sin(thetaRad);

  const FB = qAbs * v * B * sinT;
  const vPerp = v * sinT;
  const rMeters = B > 0 && sinT > 0 ? (m * vPerp) / (qAbs * B) : 0;
  const rCm = rMeters * 100;

  // Field region on left (x: 24..424, y: 24..298)
  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(24, 24, 405, 276, 10);
  ctx.fill(); ctx.stroke();

  // Draw X (B into page) grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.lineWidth = 1.4;
  for (let gx = 54; gx <= 394; gx += 48) {
    for (let gy = 54; gy <= 274; gy += 48) {
      ctx.beginPath();
      ctx.moveTo(gx - 5, gy - 5); ctx.lineTo(gx + 5, gy + 5);
      ctx.moveTo(gx + 5, gy - 5); ctx.lineTo(gx - 5, gy + 5);
      ctx.stroke();
    }
  }

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`สนามแม่เหล็ก B = ${B.toFixed(2)} T (พุ่งเข้ากระดาษ ⊗)`, 36, 44);

  const cx = 226, cy = 172;
  if (sinT > 0.05) {
    const drawR = Math.min(92, Math.max(24, (rCm / 12) * 52));
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, drawR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Particle at top of circle
    const px = cx;
    const py = cy - drawR;
    const dir = forceChargeSign; // +q goes right (clockwise in into-page B), -q goes left

    // Velocity arrow
    ctx.strokeStyle = '#f87171'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + dir * 46, py);
    ctx.stroke();
    ctx.fillStyle = '#f87171';
    ctx.beginPath();
    ctx.moveTo(px + dir * 54, py);
    ctx.lineTo(px + dir * 44, py - 5);
    ctx.lineTo(px + dir * 44, py + 5);
    ctx.closePath(); ctx.fill();
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('v', px + dir * 58, py + 4);

    // Force arrow toward center
    ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, py + Math.min(34, drawR * 0.7));
    ctx.stroke();
    ctx.fillStyle = '#34d399';
    ctx.fillText('F_B', px + 8, py + 24);

    // Charge circle
    ctx.fillStyle = forceChargeSign > 0 ? '#ef4444' : '#3b82f6';
    ctx.beginPath(); ctx.arc(px, py, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(forceChargeSign > 0 ? '+q' : '−q', px, py + 4);
    ctx.textAlign = 'left';
  } else {
    // Parallel motion: zero force
    ctx.fillStyle = forceChargeSign > 0 ? '#ef4444' : '#3b82f6';
    ctx.beginPath(); ctx.arc(110, cy, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#f87171'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(122, cy); ctx.lineTo(320, cy); ctx.stroke();
    ctx.fillStyle = '#fde68a'; ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('เคลื่อนที่ขนานสนาม (θ = 0°) ⇒ F_B = 0 (ไม่เบี่ยงเบน)', 95, cy - 22);
  }

  // Right info panel
  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(446, 24, 250, 276, 10);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 13px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('สรุปค่าทางฟิสิกส์ (เทียบมวลโปรตอน)', 460, 50);

  ctx.fillStyle = '#fca5a5'; ctx.font = '12.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`• ขนาดแรงแม่เหล็ก F_B: ${FB.toExponential(2)} N`, 460, 84);

  ctx.fillStyle = '#34d399';
  ctx.fillText(`• รัศมีวงกลม r = mv/(qB): ${rCm.toFixed(2)} cm`, 460, 116);

  ctx.fillStyle = '#38bdf8';
  ctx.fillText(`• ชนิดประจุ: ${forceChargeSign > 0 ? 'ประจุบวก (+q)' : 'ประจุลบ (−q)'}`, 460, 148);

  ctx.fillStyle = '#fde68a';
  ctx.fillText(`• ทิศโค้ง: ${sinT <= 0.05 ? 'เส้นตรง (F_B = 0)' : (forceChargeSign > 0 ? 'ตามเข็มนาฬิกา ↻' : 'ทวนเข็มนาฬิกา ↺')}`, 460, 180);

  ctx.fillStyle = '#94a3b8'; ctx.font = '11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('• แรงแม่เหล็กตั้งฉากกับ v เสมอ', 460, 224);
  ctx.fillText('  จึงไม่เปลี่ยนอัตราเร็วและพลังงานจลน์', 460, 244);

  reading.innerHTML = `
    <div>• แรงแม่เหล็ก (<var>F</var><sub>B</sub> = <var>qvB</var> sinθ) = <span class="highlight">${FB.toExponential(2)} N</span> &nbsp;|&nbsp; รัศมีวงกลม (<var>r</var> = ${fracHTML('<var>mv</var><sub>⊥</sub>', '<var>qB</var>')}) = <span class="highlight">${rCm.toFixed(2)} cm</span></div>
    <div class="sub">เมื่อเพิ่ม B รัศมี r จะเล็กลง (โค้งแคบลง) • เมื่อเพิ่ม v รัศมี r จะกว้างขึ้น • เมื่อ θ = 0° จะได้ F_B = 0</div>
  `;
}

// ---------- MODE 2: MAGNETIC FIELD FROM CURRENT ----------
function drawMagnetField(ctx, W, H, reading) {
  const I = parseFloat(document.getElementById('sliderSrcI').value);
  const p2 = parseFloat(document.getElementById('sliderSrcParam2').value);
  const dirFlag = parseInt(document.getElementById('sliderSrcParam3').value, 10);

  document.getElementById('lblSrcI').textContent = I.toFixed(0);
  const dirLabelEl = document.getElementById('lblSrcParam3');
  const mu0 = 4 * Math.PI * 1e-7;

  if (fieldSourceType === 'wire') {
    document.getElementById('lblSrcParam2').textContent = p2.toFixed(0);
    dirLabelEl.textContent = dirFlag > 0 ? 'พุ่งขึ้น ↑' : 'พุ่งลง ↓';

    const rM = p2 / 100;
    const B_tesla = (mu0 * I) / (2 * Math.PI * rM);
    const B_microT = B_tesla * 1e6;

    ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('สนามแม่เหล็กจากลวดตัวนำตรงยาว: B = μ₀I / (2πr)', 26, 28);

    const wx = 190;
    // Draw wire
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(wx, 52); ctx.lineTo(wx, 286); ctx.stroke();

    // Current arrow
    ctx.fillStyle = '#f87171'; ctx.font = 'bold 13px "IBM Plex Sans Thai", sans-serif';
    if (dirFlag > 0) {
      ctx.beginPath(); ctx.moveTo(wx, 60); ctx.lineTo(wx - 7, 74); ctx.lineTo(wx + 7, 74); ctx.closePath(); ctx.fill();
      ctx.fillText(`I = ${I} A ↑`, wx - 36, 56);
    } else {
      ctx.beginPath(); ctx.moveTo(wx, 278); ctx.lineTo(wx - 7, 264); ctx.lineTo(wx + 7, 264); ctx.closePath(); ctx.fill();
      ctx.fillText(`I = ${I} A ↓`, wx - 36, 302);
    }

    // Distance r indicator to right
    const rx = wx + Math.min(185, p2 * 8.5);
    ctx.strokeStyle = '#fbbf24'; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(wx, 170); ctx.lineTo(rx, 170); ctx.stroke();
    ctx.setLineDash([]);

    // Field symbol at point P: for I up, right side is into page (X), left is out (dot)
    const isInto = dirFlag > 0;
    ctx.fillStyle = '#34d399';
    ctx.beginPath(); ctx.arc(rx, 170, 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
    if (isInto) {
      ctx.beginPath(); ctx.moveTo(rx - 5, 165); ctx.lineTo(rx + 5, 175); ctx.moveTo(rx + 5, 165); ctx.lineTo(rx - 5, 175); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(rx, 170, 3, 0, Math.PI * 2); ctx.fillStyle = '#0f172a'; ctx.fill();
    }
    ctx.fillStyle = '#34d399'; ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`จุด P (r = ${p2} cm): B ${isInto ? 'เข้ากระดาษ (⊗)' : 'ออกกระดาษ (⊙)'}`, rx - 45, 148);

    // Right summary card
    ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(435, 48, 255, 225, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 13px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('ผลการคำนวณสนามแม่เหล็ก', 452, 76);
    ctx.fillStyle = '#38bdf8'; ctx.font = '13px sans-serif';
    ctx.fillText(`B = ${B_microT.toFixed(2)} µT`, 452, 112);
    ctx.fillStyle = '#cbd5e1'; ctx.font = '12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`(${B_tesla.toExponential(2)} T)`, 452, 134);
    ctx.fillStyle = '#fde68a';
    ctx.fillText('• ยิ่งออกห่างลวด (r มาก) สนาม B ยิ่งลดลง', 452, 174);
    ctx.fillText('• ยิ่งเพิ่มกระแส (I มาก) สนาม B ยิ่งเข้มขึ้น', 452, 200);

    reading.innerHTML = `
      <div>• สนามแม่เหล็กที่ระยะ <var>r</var> = ${p2} cm (<var>B</var> = ${fracHTML('μ₀<var>I</var>', '2π<var>r</var>')}) = <span class="highlight">${B_microT.toFixed(2)} µT</span> <span class="sub" style="display:inline;">(${B_tesla.toExponential(2)} T)</span></div>
      <div class="sub">ใช้กฎมือขวา: กำมือขวาให้หัวแม่มือชี้ตามทิศกระแส I นิ้วที่กำรอบจะบอกทิศสนามแม่เหล็ก B</div>
    `;
  } else {
    document.getElementById('lblSrcParam2').textContent = p2.toFixed(0);
    dirLabelEl.textContent = dirFlag > 0 ? 'ขวา →' : 'ซ้าย ←';

    const L_sol = 0.20; // 20 cm solenoid
    const nTurnsPerM = p2 / L_sol;
    const B_tesla = mu0 * nTurnsPerM * I;
    const B_mT = B_tesla * 1e3;

    ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('สนามแม่เหล็กภายในโซลีนอยด์: B = μ₀nI = μ₀NI / L', 26, 28);

    // Solenoid drawing
    ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(75, 108, 290, 92, 8); ctx.fill(); ctx.stroke();

    const visualLoops = Math.min(14, Math.max(5, Math.round(p2 / 70)));
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.6;
    for (let k = 0; k < visualLoops; k++) {
      const lx = 95 + k * (250 / (visualLoops - 1 || 1));
      ctx.beginPath();
      ctx.ellipse(lx, 154, 8, 48, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // B arrow inside solenoid
    const toRight = dirFlag > 0;
    ctx.strokeStyle = '#34d399'; ctx.lineWidth = 3;
    ctx.beginPath();
    if (toRight) {
      ctx.moveTo(100, 154); ctx.lineTo(335, 154);
    } else {
      ctx.moveTo(340, 154); ctx.lineTo(105, 154);
    }
    ctx.stroke();

    ctx.fillStyle = '#34d399'; ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(toRight ? 'ทิศสนาม B → (ขั้ว N อยู่ขวา)' : '← ทิศสนาม B (ขั้ว N อยู่ซ้าย)', 135, 92);
    ctx.fillStyle = '#fde68a';
    ctx.fillText(`N = ${p2} รอบ, L = 20 cm, I = ${I} A`, 135, 226);

    // Right card
    ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(435, 48, 255, 225, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 13px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('ผลการคำนวณภายในโซลีนอยด์', 452, 76);
    ctx.fillStyle = '#34d399'; ctx.font = '13px sans-serif';
    ctx.fillText(`B = ${B_mT.toFixed(2)} mT`, 452, 112);
    ctx.fillStyle = '#cbd5e1'; ctx.font = '12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`จำนวนรอบต่อเมตร n = ${nTurnsPerM.toFixed(0)} รอบ/m`, 452, 142);
    ctx.fillStyle = '#fde68a';
    ctx.fillText('• สนามแม่เหล็กภายในมีค่าสม่ำเสมอ', 452, 180);
    ctx.fillText('• แปรผันตรงกับจำนวนรอบ N และกระแส I', 452, 204);

    reading.innerHTML = `
      <div>• สนามแม่เหล็กภายในโซลีนอยด์ (<var>B</var> = μ₀<var>nI</var>) = <span class="highlight">${B_mT.toFixed(2)} mT</span> &nbsp;|&nbsp; ความหนาแน่นรอบ <var>n</var> = <span class="highlight">${nTurnsPerM.toFixed(0)} รอบ/m</span></div>
      <div class="sub">ใช้กฎมือขวา: กำมือขวาตามทิศกระแสที่ไหลในขดลวด หัวแม่มือจะชี้ไปทางขั้วเหนือ (N) ของโซลีนอยด์</div>
    `;
  }
}

// ---------- MODE 3: ELECTROMAGNETIC INDUCTION & TRANSFORMER ----------
function drawMagnetInduct(ctx, W, H, reading) {
  const N1 = parseFloat(document.getElementById('sliderTrN1').value);
  const N2 = parseFloat(document.getElementById('sliderTrN2').value);
  const V1 = parseFloat(document.getElementById('sliderTrV1').value);

  document.getElementById('lblTrN1').textContent = N1.toFixed(0);
  document.getElementById('lblTrN2').textContent = N2.toFixed(0);
  document.getElementById('lblTrV1').textContent = V1.toFixed(0);

  const V2 = V1 * (N2 / N1);
  const kind = N2 > N1 ? 'หม้อแปลงขึ้น (Step-up)' : (N2 < N1 ? 'หม้อแปลงลง (Step-down)' : 'อัตราส่วน 1:1');

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`หม้อแปลงไฟฟ้าอุดมคติ: ${kind}`, 26, 28);

  // Core
  ctx.strokeStyle = '#64748b'; ctx.lineWidth = 22;
  ctx.beginPath(); ctx.roundRect(110, 62, 240, 176, 10); ctx.stroke();
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(110, 62, 240, 176, 10); ctx.stroke();

  // Primary windings on left leg
  const turns1 = Math.min(8, Math.max(3, Math.round(N1 / 80)));
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3.2;
  for (let i = 0; i < turns1; i++) {
    const y = 86 + i * ((128) / (turns1 - 1 || 1));
    ctx.beginPath(); ctx.moveTo(94, y); ctx.lineTo(126, y); ctx.stroke();
  }

  // Secondary windings on right leg
  const turns2 = Math.min(8, Math.max(3, Math.round(N2 / 80)));
  ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3.2;
  for (let i = 0; i < turns2; i++) {
    const y = 86 + i * ((128) / (turns2 - 1 || 1));
    ctx.beginPath(); ctx.moveTo(334, y); ctx.lineTo(366, y); ctx.stroke();
  }

  ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText(`N₁ = ${N1} รอบ`, 26, 138);
  ctx.fillText(`V₁ = ${V1} V`, 26, 158);

  ctx.fillStyle = '#fbbf24';
  ctx.fillText(`N₂ = ${N2} รอบ`, 376, 138);
  ctx.fillStyle = '#34d399';
  ctx.fillText(`V₂ = ${V2.toFixed(1)} V`, 376, 158);

  // Right summary card
  ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.roundRect(465, 52, 232, 210, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 13px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('ความสัมพันธ์หม้อแปลง', 482, 80);
  ctx.fillStyle = '#34d399'; ctx.font = '13px sans-serif';
  ctx.fillText(`V₂ = ${V2.toFixed(1)} V`, 482, 114);
  ctx.fillStyle = '#fde68a'; ctx.font = '12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`อัตราส่วน N₂/N₁ = ${(N2 / N1).toFixed(2)} เท่า`, 482, 144);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillText('• V แปรผันตรงกับจำนวนรอบ N', 482, 180);
  ctx.fillText('• กระแส I แปรผกผันกับ N (I₁N₁ = I₂N₂)', 482, 204);
  ctx.fillText('• กำลังเข้า = กำลังออก (เมื่อไม่สูญเสีย)', 482, 228);

  reading.innerHTML = `
    <div>• แรงดันด้านทุติยภูมิ (<var>V</var>₂ = <var>V</var>₁ · ${fracHTML('<var>N</var>₂', '<var>N</var>₁')}) = <span class="highlight">${V2.toFixed(1)} V</span> &nbsp;|&nbsp; สถานะ: <span class="highlight">${kind}</span></div>
    <div class="sub">เมื่อเพิ่มจำนวนรอบขดลวดทุติยภูมิ N₂ แรงดันด้านออก V₂ จะเพิ่มขึ้นตามสัดส่วน • กฎฟาราเดย์: ε = −N(ΔΦ_B/Δt)</div>
  `;
}

// ---------- MODE 4: ALTERNATING CURRENT & RLC CIRCUIT ----------
function drawMagnetAc(ctx, W, H, reading) {
  const f = parseFloat(document.getElementById('sliderAcF').value);
  const L_mH = parseFloat(document.getElementById('sliderAcL').value);
  const C_uF = parseFloat(document.getElementById('sliderAcC').value);

  document.getElementById('lblAcF').textContent = f.toFixed(0);
  document.getElementById('lblAcL').textContent = L_mH.toFixed(0);
  document.getElementById('lblAcC').textContent = C_uF.toFixed(0);

  const L = L_mH * 1e-3;
  const C = C_uF * 1e-6;
  const R = 40; // Fixed series resistance 40 Ohm for clear visualization
  const Vrms = 220;

  const omega = 2 * Math.PI * f;
  const XL = omega * L;
  const XC = 1 / (omega * C);
  const netX = XL - XC;
  const Z = Math.sqrt(R * R + netX * netX);
  const Irms = Vrms / Z;
  const Pavg = Irms * Irms * R;
  const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`วงจรอนุกรม RLC (R = ${R} Ω, V_rms = ${Vrms} V) • ความถี่เรโซแนนซ์ f₀ = ${f0.toFixed(1)} Hz`, 26, 28);

  // Left: Reactance & Impedance bars
  const bx = 42, by = 258, bw = 335, bh = 185;
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(bx, by - bh); ctx.lineTo(bx, by); ctx.lineTo(bx + bw, by); ctx.stroke();

  ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('เปรียบเทียบ X_L, X_C และ Z (หน่วย Ω)', bx + 12, by - bh - 10);

  const maxOhm = Math.max(XL, XC, Z, R, 100);
  const bars = [
    { label: 'R', val: R, col: '#94a3b8' },
    { label: 'X_L', val: XL, col: '#fbbf24' },
    { label: 'X_C', val: XC, col: '#38bdf8' },
    { label: 'Z', val: Z, col: '#34d399' }
  ];

  bars.forEach((b, idx) => {
    const h = Math.min(bh - 28, (b.val / maxOhm) * (bh - 34));
    const x = bx + 28 + idx * 76;
    ctx.fillStyle = b.col;
    ctx.fillRect(x, by - h, 44, h);
    ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 11px sans-serif';
    ctx.fillText(b.val.toFixed(0), x + 6, by - h - 6);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(b.label, x + 14, by + 18);
  });

  // Right: Current vs Frequency curve
  const gx = 425, gy = 258, gw = 265, gh = 185;
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();

  ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('กราฟกระแส I_rms กับความถี่ f', gx + 12, by - bh - 10);
  ctx.fillText('f (Hz)', gx + gw - 34, gy + 18);

  const ImaxPeak = Vrms / R;
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let i = 0; i <= 140; i++) {
    const fVal = 10 + (i / 140) * 140;
    const wVal = 2 * Math.PI * fVal;
    const zVal = Math.sqrt(R * R + Math.pow(wVal * L - 1 / (wVal * C), 2));
    const iVal = Vrms / zVal;
    const px = gx + ((fVal - 10) / 140) * gw;
    const py = gy - (iVal / ImaxPeak) * (gh - 24);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();

  const curX = gx + ((f - 10) / 140) * gw;
  const curY = gy - (Irms / ImaxPeak) * (gh - 24);
  ctx.fillStyle = '#f87171';
  ctx.beginPath(); ctx.arc(curX, curY, 6, 0, Math.PI * 2); ctx.fill();

  const isRes = Math.abs(XL - XC) < 5;
  reading.innerHTML = `
    <div>• <var>X</var><sub>L</sub> = <span class="highlight">${XL.toFixed(1)} Ω</span> &nbsp;|&nbsp; <var>X</var><sub>C</sub> = <span class="highlight">${XC.toFixed(1)} Ω</span> &nbsp;|&nbsp; ความต้านทานเชิงซ้อน <var>Z</var> = <span class="highlight">${Z.toFixed(1)} Ω</span> &nbsp;|&nbsp; <var>I</var><sub>rms</sub> = <span class="highlight">${Irms.toFixed(2)} A</span></div>
    <div class="sub">กำลังเฉลี่ย P = ${Pavg.toFixed(1)} W • ความถี่เรโซแนนซ์ f₀ = ${f0.toFixed(1)} Hz ${isRes ? '★ อยู่ในภาวะเรโซแนนซ์ (X_L ≈ X_C, กระแสสูงสุด)!' : ''}</div>
  `;
}


// ==================== CHAPTER 16: HEAT & GASES (6 STANDARD CASES) ====================
function buildCh16Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c16Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c16Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c16Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c16Amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#d97706"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'red',
      title: 'กราฟความร้อนและการเปลี่ยนสถานะของน้ำ (Heating Curve)',
      svg: `
        <!-- Axes -->
        <line x1="46" y1="154" x2="338" y2="154" stroke="#334155" stroke-width="1.8"/>
        <line x1="46" y1="154" x2="46" y2="18" stroke="#334155" stroke-width="1.8"/>
        <text x="336" y="172" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">ความร้อนที่ให้ Q (kJ)</text>
        <text x="40" y="25" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">T (°C)</text>

        <!-- Reference lines 0°C and 100°C -->
        <line x1="46" y1="124" x2="326" y2="124" stroke="#cbd5e1" stroke-dasharray="3 3" stroke-width="1.2"/>
        <text x="41" y="128" text-anchor="end" font-size="9.5" font-weight="700" fill="#1d4ed8">0°</text>
        <line x1="46" y1="64" x2="326" y2="64" stroke="#cbd5e1" stroke-dasharray="3 3" stroke-width="1.2"/>
        <text x="41" y="68" text-anchor="end" font-size="9.5" font-weight="700" fill="#dc2626">100°</text>

        <!-- 5 segments: ice -> melt -> liquid -> boil -> steam -->
        <polyline points="46,144 74,124 128,124 186,64 294,64 328,30" fill="none" stroke="#dc2626" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="74" cy="124" r="3.5" fill="#1d4ed8"/>
        <circle cx="128" cy="124" r="3.5" fill="#1d4ed8"/>
        <circle cx="186" cy="64" r="3.5" fill="#d97706"/>
        <circle cx="294" cy="64" r="3.5" fill="#d97706"/>

        <text x="64" y="148" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">น้ำแข็ง</text>
        <text x="101" y="116" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">หลอมเหลว mL_f</text>
        <text x="150" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8" transform="rotate(-44 150 92)">น้ำ mcΔT</text>
        <text x="240" y="55" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">เดือดกลายเป็นไอ mL_v (ยาวสุด!)</text>
        <text x="318" y="25" text-anchor="end" font-size="9.5" font-weight="700" fill="#dc2626">ไอน้ำ</text>
      `,
      eq: `<span class="eq-line">ช่วงเฉียง (เปลี่ยน <var>T</var>): <span style="color:#38bdf8;"><var>Q</var> = <var>mc</var>Δ<var>T</var></span> &nbsp;|&nbsp; ช่วงราบ (เปลี่ยนสถานะ): <span style="color:#fbbf24;"><var>Q</var> = <var>mL</var></span></span><span class="eq-line">สมดุลความร้อน: <span style="color:#34d399;">Σ<var>Q</var><sub>ลด</sub> = Σ<var>Q</var><sub>เพิ่ม</sub></span> &nbsp;(ช่วงเปลี่ยนสถานะ <var>T</var> คงที่)</span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'blue',
      title: 'กราฟกฎของแก๊สอุดมคติ & จุดศูนย์สัมบูรณ์ (−273.15°C)',
      svg: `
        <!-- Left: Boyle's Law P-V -->
        <text x="88" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">บอยล์ (T คงที่: PV = คงที่)</text>
        <line x1="28" y1="142" x2="156" y2="142" stroke="#334155" stroke-width="1.6"/>
        <line x1="28" y1="142" x2="28" y2="30" stroke="#334155" stroke-width="1.6"/>
        <text x="155" y="156" text-anchor="end" font-size="9.5" font-weight="700" fill="#334155">V</text>
        <text x="22" y="36" text-anchor="end" font-size="9.5" font-weight="700" fill="#334155">P</text>
        <path d="M40 42 Q58 110 144 128" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
        <path d="M58 34 Q78 88 148 104" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 3"/>
        <text x="148" y="96" text-anchor="end" font-size="9.5" font-weight="700" fill="#dc2626">T₂ &gt; T₁</text>
        <text x="144" y="122" text-anchor="end" font-size="9.5" font-weight="700" fill="#1d4ed8">T₁</text>

        <!-- Divider -->
        <line x1="176" y1="14" x2="176" y2="170" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>

        <!-- Right: Charles's Law V-t(C) -->
        <text x="268" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">ชาร์ล (P คงที่: V ∝ T)</text>
        <line x1="192" y1="142" x2="346" y2="142" stroke="#334155" stroke-width="1.6"/>
        <line x1="256" y1="142" x2="256" y2="30" stroke="#334155" stroke-width="1.6"/>
        <text x="345" y="156" text-anchor="end" font-size="9.5" font-weight="700" fill="#334155">t (°C)</text>
        <text x="251" y="36" text-anchor="end" font-size="9.5" font-weight="700" fill="#334155">V</text>
        <line x1="202" y1="142" x2="256" y2="106" stroke="#0f766e" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="256" y1="106" x2="338" y2="52" stroke="#0f766e" stroke-width="2.6"/>
        <circle cx="202" cy="142" r="4" fill="#dc2626"/>
        <text x="218" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">−273°C (0 K)</text>
        <text x="256" y="156" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">0°C</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;"><var>PV</var> = <var>nRT</var> = <var>Nk</var><sub>B</sub><var>T</var></span> &nbsp;|&nbsp; กฎรวมแก๊ส: ${fracHTML('<var>P</var>₁<var>V</var>₁', '<var>T</var>₁')} = ${fracHTML('<var>P</var>₂<var>V</var>₂', '<var>T</var>₂')}</span><span class="eq-line">เส้นไอโซเทอร์มยิ่งสูง (<var>T</var>₂ &gt; <var>T</var>₁) ยิ่งห่างจุดกำเนิด • <span style="color:#fca5a5;">0 K = −273.15°C</span></span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'green',
      title: 'การกระจายอัตราเร็วโมเลกุลแก๊ส (Maxwell–Boltzmann & v_rms)',
      svg: `
        <!-- Axes -->
        <line x1="44" y1="150" x2="338" y2="150" stroke="#334155" stroke-width="1.8"/>
        <line x1="44" y1="150" x2="44" y2="20" stroke="#334155" stroke-width="1.8"/>
        <text x="336" y="168" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">อัตราเร็วโมเลกุล v (m/s)</text>
        <text x="38" y="28" text-anchor="end" font-size="10" font-weight="700" fill="#334155">จำนวน</text>

        <!-- Low T / Heavy M curve (tall, narrow) -->
        <path d="M44 150 C70 148 82 32 112 36 C142 40 164 146 216 150" fill="rgba(29,78,216,0.12)" stroke="#1d4ed8" stroke-width="2.5"/>
        <text x="114" y="28" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">T ต่ำ หรือ M มาก</text>

        <!-- High T / Light M curve (wider, shifted right) -->
        <path d="M44 150 C92 148 140 78 196 80 C252 82 288 144 334 150" fill="rgba(220,38,38,0.12)" stroke="#dc2626" stroke-width="2.5"/>
        <text x="234" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">T สูง หรือ M น้อย</text>

        <!-- v_rms marker -->
        <line x1="214" y1="84" x2="214" y2="150" stroke="#0f766e" stroke-dasharray="4 3" stroke-width="1.8"/>
        <text x="214" y="165" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">v_rms</text>
      `,
      eq: `<span class="eq-line"><span style="text-decoration:overline;"><var>E</var><sub>k</sub></span> = <span style="color:#34d399;">${fracHTML('3', '2')}<var>k</var><sub>B</sub><var>T</var></span> (ขึ้นกับ <var>T</var> เท่านั้น) &nbsp;|&nbsp; <span style="color:#fbbf24;"><var>v</var><sub>rms</sub> = ${sqrtHTML(fracHTML('3<var>RT</var>', '<var>M</var>'))} = ${sqrtHTML(fracHTML('3<var>P</var>', 'ρ'))}</span></span><span class="eq-line">เมื่อ <var>T</var> สูงขึ้นหรือมวลโมลาร์ <var>M</var> เล็กลง ยอดกราฟจะเตี้ยลงและเลื่อนไปทางขวา</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'amber',
      title: 'กราฟ P–V ของกระบวนการอุณหพลศาสตร์ทั้ง 4 แบบ',
      svg: `
        <!-- Axes -->
        <line x1="48" y1="150" x2="334" y2="150" stroke="#334155" stroke-width="1.8"/>
        <line x1="48" y1="150" x2="48" y2="18" stroke="#334155" stroke-width="1.8"/>
        <text x="332" y="168" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">ปริมาตร V</text>
        <text x="40" y="26" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">P</text>

        <!-- Start state point -->
        <!-- 1. Isobaric (horizontal right) -->
        <line x1="94" y1="48" x2="262" y2="48" stroke="#dc2626" stroke-width="2.6" marker-end="url(#c16Red)"/>
        <text x="268" y="52" font-size="9.5" font-weight="700" fill="#dc2626">Isobaric (P คงที่)</text>

        <!-- 2. Isothermal (curve) -->
        <path d="M94 48 Q154 90 256 100" fill="none" stroke="#0f766e" stroke-width="2.5" marker-end="url(#c16Green)"/>
        <text x="260" y="103" font-size="9.5" font-weight="700" fill="#0f766e">Isothermal (T คงที่)</text>

        <!-- 3. Adiabatic (steeper curve) -->
        <path d="M94 48 Q138 112 224 134" fill="none" stroke="#d97706" stroke-width="2.5" marker-end="url(#c16Amber)"/>
        <text x="228" y="138" font-size="9.5" font-weight="700" fill="#b45309">Adiabatic (Q=0, ชันกว่า!)</text>

        <!-- 4. Isochoric (vertical down) -->
        <line x1="94" y1="48" x2="94" y2="130" stroke="#1d4ed8" stroke-width="2.6" marker-end="url(#c16Blue)"/>
        <text x="53" y="106" font-size="9.5" font-weight="700" fill="#1d4ed8">Isochoric</text>
        <text x="55" y="118" font-size="9" font-weight="700" fill="#1d4ed8">(V คงที่)</text>

        <circle cx="94" cy="48" r="4.5" fill="#0f172a"/>
      `,
      eq: `<span class="eq-line">จากจุดเดียวกันขยายตัวเท่ากัน: <span style="color:#fca5a5;"><var>W</var><sub>Isobaric</sub> &gt; <var>W</var><sub>Isothermal</sub> &gt; <var>W</var><sub>Adiabatic</sub> &gt; <var>W</var><sub>Isochoric</sub> = 0</span></span><span class="eq-line">เส้น Adiabatic (<var>PV</var><sup>γ</sup> = คงที่) <span style="color:#fbbf24;">ชันกว่า</span> เส้น Isothermal (<var>PV</var> = คงที่) เสมอ</span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: 'red',
      title: 'งานจากพื้นที่ใต้กราฟ P–V & วัฏจักรความร้อน (Cyclic Process)',
      svg: `
        <!-- Left: Work = Area under P-V -->
        <text x="90" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">งาน = พื้นที่ใต้กราฟ P–V</text>
        <line x1="28" y1="146" x2="162" y2="146" stroke="#334155" stroke-width="1.6"/>
        <line x1="28" y1="146" x2="28" y2="30" stroke="#334155" stroke-width="1.6"/>
        <polygon points="54,146 54,76 142,52 142,146" fill="rgba(29,78,216,0.16)"/>
        <line x1="54" y1="76" x2="142" y2="52" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#c16Blue)"/>
        <text x="98" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">W &gt; 0</text>
        <text x="98" y="128" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">(ขยายตัวไปขวา)</text>
        <text x="54" y="160" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">V₁</text>
        <text x="142" y="160" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">V₂</text>

        <!-- Divider -->
        <line x1="178" y1="14" x2="178" y2="170" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>

        <!-- Right: Cyclic process -->
        <text x="268" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">วัฏจักรความร้อน (ΔU = 0)</text>
        <line x1="196" y1="146" x2="342" y2="146" stroke="#334155" stroke-width="1.6"/>
        <line x1="196" y1="146" x2="196" y2="30" stroke="#334155" stroke-width="1.6"/>

        <rect x="226" y="54" width="90" height="62" fill="rgba(220,38,38,0.14)" stroke="#dc2626" stroke-width="2.2"/>
        <!-- Clockwise arrows -->
        <line x1="252" y1="54" x2="286" y2="54" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c16Red)"/>
        <line x1="292" y1="116" x2="258" y2="116" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c16Red)"/>
        <text x="271" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">W_สุทธิ = พ.ท.</text>
        <text x="271" y="99" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">วนตามเข็ม (+) ↻</text>
        <text x="271" y="163" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">ครบ 1 รอบ: Q_สุทธิ = W_สุทธิ</text>
      `,
      eq: `<span class="eq-line">ขยายตัว (<var>V</var> เพิ่ม): <span style="color:#34d399;"><var>W</var> &gt; 0</span> &nbsp;|&nbsp; อัดตัว (<var>V</var> ลด): <span style="color:#fca5a5;"><var>W</var> &lt; 0</span></span><span class="eq-line">ครบ 1 วัฏจักร: Δ<var>U</var> = 0 ⇒ <span style="color:#fbbf24;"><var>Q</var><sub>สุทธิ</sub> = <var>W</var><sub>สุทธิ</sub> = พื้นที่ในวงปิด</span> (ตามเข็ม +, ทวนเข็ม −)</span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: 'blue',
      title: 'การผสมแก๊ส 2 ถังเมื่อเปิดวาล์วเชื่อม (อนุรักษ์จำนวนโมล n)',
      svg: `
        <!-- Tank 1 -->
        <rect x="26" y="42" width="112" height="92" rx="12" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>
        <text x="82" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">ถังที่ 1</text>
        <text x="82" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">P₁, V₁, T₁</text>
        <text x="82" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">n₁ = P₁V₁ / RT₁</text>

        <!-- Pipe & Valve -->
        <rect x="138" y="80" width="84" height="16" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
        <circle cx="180" cy="88" r="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <line x1="173" y1="88" x2="187" y2="88" stroke="#b45309" stroke-width="2.5"/>
        <text x="180" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">เปิดวาล์ว</text>

        <!-- Tank 2 -->
        <rect x="222" y="42" width="112" height="92" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/>
        <text x="278" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">ถังที่ 2</text>
        <text x="278" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">P₂, V₂, T₂</text>
        <text x="278" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">n₂ = P₂V₂ / RT₂</text>

        <text x="180" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">หลังเปิดวาล์ว: n_รวม = n₁ + n₂  และ  V_รวม = V₁ + V₂</text>
      `,
      eq: `<span class="eq-line">ทั่วไป: <span style="color:#38bdf8;">${fracHTML('<var>P</var><sub>รวม</sub>(<var>V</var>₁+<var>V</var>₂)', '<var>T</var><sub>รวม</sub>')} = ${fracHTML('<var>P</var>₁<var>V</var>₁', '<var>T</var>₁')} + ${fracHTML('<var>P</var>₂<var>V</var>₂', '<var>T</var>₂')}</span></span><span class="eq-line">ถ้าหุ้มฉนวน (Δ<var>U</var> = 0): <span style="color:#34d399;"><var>P</var><sub>รวม</sub>(<var>V</var>₁+<var>V</var>₂) = <var>P</var>₁<var>V</var>₁ + <var>P</var>₂<var>V</var>₂</span></span>`
    }
  ];

  const grid = document.getElementById('ch16CasesGrid');
  if (!grid) return;
  grid.innerHTML = cases.map(c => `
    <div class="decomp-card">
      <div>
        <h5><span class="pill ${c.badgeClass}">${c.badge}</span> ${c.title}</h5>
        <div class="decomp-svg-wrap">
          <svg viewBox="0 0 360 185" width="100%" height="auto">${markerDefs}${c.svg}</svg>
        </div>
      </div>
      <div class="decomp-eq">${c.eq}</div>
    </div>
  `).join('');
}

// ==================== CH 16: INTERACTIVE HEAT & GASES SIMULATOR (4 MODES) ====================
let heatSimMode = 'phase';
let gasLawMode = 'boyle';
let kineticGasKey = 'He';
let thermoProcMode = 'isobaric';

const KINETIC_GASES = {
  He:  { name: 'ฮีเลียม (He)',          M: 4,  f: 3, color: '#38bdf8' },
  N2:  { name: 'ไนโตรเจน (N₂)',         M: 28, f: 5, color: '#34d399' },
  O2:  { name: 'ออกซิเจน (O₂)',         M: 32, f: 5, color: '#fbbf24' },
  CO2: { name: 'คาร์บอนไดออกไซด์ (CO₂)', M: 44, f: 6, color: '#f87171' }
};

function setHeatMode(mode) {
  heatSimMode = mode;
  ['btnHeatPhase', 'btnHeatGas', 'btnHeatKinetic', 'btnHeatThermo'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const mapBtn = { phase: 'btnHeatPhase', gas: 'btnHeatGas', kinetic: 'btnHeatKinetic', thermo: 'btnHeatThermo' };
  const activeBtn = document.getElementById(mapBtn[mode]);
  if (activeBtn) activeBtn.classList.add('active-tab');

  document.getElementById('heatPhaseControls').style.display = mode === 'phase' ? 'block' : 'none';
  document.getElementById('heatGasControls').style.display = mode === 'gas' ? 'block' : 'none';
  document.getElementById('heatKineticControls').style.display = mode === 'kinetic' ? 'block' : 'none';
  document.getElementById('heatThermoControls').style.display = mode === 'thermo' ? 'block' : 'none';
  drawHeatCanvas();
}

function setPhasePreset(m, t0, qkJ) {
  document.getElementById('sliderPhMass').value = m;
  document.getElementById('sliderPhT0').value = t0;
  document.getElementById('sliderPhQ').value = qkJ;
  drawHeatCanvas();
}

function setGasLaw(law) {
  gasLawMode = law;
  document.getElementById('btnGasBoyle').classList.toggle('active-tab', law === 'boyle');
  document.getElementById('btnGasCharles').classList.toggle('active-tab', law === 'charles');
  document.getElementById('btnGasGay').classList.toggle('active-tab', law === 'gay');

  const lbl3Name = document.getElementById('lblGasCtrl3Name');
  const lbl3Unit = document.getElementById('lblGasCtrl3Unit');
  const sl3 = document.getElementById('sliderGasCtrl3');
  if (law === 'charles') {
    lbl3Name.innerHTML = 'ความดันคงที่ (<var>P</var>)';
    lbl3Unit.textContent = 'kPa';
    sl3.min = 50; sl3.max = 250; sl3.step = 10; sl3.value = 100;
  } else {
    lbl3Name.innerHTML = 'ปริมาตรกระบอกสูบ (<var>V</var>)';
    lbl3Unit.textContent = 'L';
    sl3.min = 10; sl3.max = 60; sl3.step = 2; sl3.value = 24;
  }
  drawHeatCanvas();
}

function setKineticGas(key) {
  kineticGasKey = key;
  ['btnKinHe', 'btnKinN2', 'btnKinO2', 'btnKinCO2'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const map = { He: 'btnKinHe', N2: 'btnKinN2', O2: 'btnKinO2', CO2: 'btnKinCO2' };
  const b = document.getElementById(map[key]);
  if (b) b.classList.add('active-tab');
  drawHeatCanvas();
}

function setThermoProc(proc) {
  thermoProcMode = proc;
  ['btnThIsobaric', 'btnThIsochoric', 'btnThIsothermal', 'btnThAdiabatic'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const map = { isobaric: 'btnThIsobaric', isochoric: 'btnThIsochoric', isothermal: 'btnThIsothermal', adiabatic: 'btnThAdiabatic' };
  const b = document.getElementById(map[proc]);
  if (b) b.classList.add('active-tab');

  const endName = document.getElementById('lblThEndName');
  const endUnit = document.getElementById('lblThEndUnit');
  const slEnd = document.getElementById('sliderThEnd');
  if (proc === 'isochoric') {
    endName.innerHTML = 'ความดันสุดท้าย (<var>P</var>₂)';
    endUnit.textContent = 'kPa';
    slEnd.min = 60; slEnd.max = 420; slEnd.step = 20; slEnd.value = 340;
  } else {
    endName.innerHTML = 'ปริมาตรสุดท้าย (<var>V</var>₂)';
    endUnit.textContent = 'L';
    slEnd.min = 6; slEnd.max = 32; slEnd.step = 2; slEnd.value = 22;
  }
  drawHeatCanvas();
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawHeatCanvas() {
  const canvas = document.getElementById('heatCanvas');
  const reading = document.getElementById('heatReading');
  if (!canvas || !reading) return;

  const dpr = window.devicePixelRatio || 1;
  const W = 720, H = 325;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  if (heatSimMode === 'phase') {
    drawHeatPhase(ctx, W, H, reading);
  } else if (heatSimMode === 'gas') {
    drawHeatGas(ctx, W, H, reading);
  } else if (heatSimMode === 'kinetic') {
    drawHeatKinetic(ctx, W, H, reading);
  } else {
    drawHeatThermo(ctx, W, H, reading);
  }

  ctx.restore();
}

// ---------- MODE 1: HEATING CURVE & PHASE CHANGE ----------
function drawHeatPhase(ctx, W, H, reading) {
  const m = parseFloat(document.getElementById('sliderPhMass').value);
  const t0 = parseFloat(document.getElementById('sliderPhT0').value);
  const Q_kJ = parseFloat(document.getElementById('sliderPhQ').value);

  document.getElementById('lblPhMass').textContent = m.toFixed(1);
  document.getElementById('lblPhT0').textContent = t0.toFixed(0);
  document.getElementById('lblPhQ').textContent = Q_kJ.toFixed(0);

  // Constants in kJ/kg and kJ/(kg·K)
  const cIce = 2.1, cWater = 4.186, cSteam = 2.01;
  const Lf = 333, Lv = 2260;

  const Q1 = m * cIce * (0 - t0);        // ice t0 -> 0°C
  const Q2 = Q1 + m * Lf;                // melt at 0°C
  const Q3 = Q2 + m * cWater * 100;      // water 0 -> 100°C
  const Q4 = Q3 + m * Lv;                // boil at 100°C

  let curT = t0, phaseText = '', phaseCol = '#38bdf8', detailText = '';
  let iceFrac = 0, waterFrac = 0, steamFrac = 0;

  if (Q_kJ <= Q1) {
    curT = t0 + (Q1 > 0 ? (Q_kJ / (m * cIce)) : 0);
    phaseText = 'ของแข็ง (น้ำแข็ง)';
    phaseCol = '#93c5fd';
    iceFrac = 1;
    detailText = `ยังเป็นน้ำแข็งทั้งหมด กำลังเพิ่มอุณหภูมิ (Q = mc_น้ำแข็งΔT)`;
  } else if (Q_kJ <= Q2) {
    curT = 0;
    const melted = (Q_kJ - Q1) / (m * Lf);
    iceFrac = 1 - melted;
    waterFrac = melted;
    phaseText = 'กำลังหลอมเหลว (0°C)';
    phaseCol = '#38bdf8';
    detailText = `น้ำแข็ง ${(iceFrac * 100).toFixed(0)}% + น้ำเหลว ${(waterFrac * 100).toFixed(0)}% (อุณหภูมิคงที่ 0°C)`;
  } else if (Q_kJ <= Q3) {
    curT = (Q_kJ - Q2) / (m * cWater);
    waterFrac = 1;
    phaseText = 'ของเหลว (น้ำ)';
    phaseCol = '#0ea5e9';
    detailText = `น้ำเหลวทั้งหมด 100% กำลังอุ่นขึ้น (Q = mc_น้ำΔT)`;
  } else if (Q_kJ <= Q4) {
    curT = 100;
    const boiled = (Q_kJ - Q3) / (m * Lv);
    waterFrac = 1 - boiled;
    steamFrac = boiled;
    phaseText = 'กำลังเดือดกลายเป็นไอ (100°C)';
    phaseCol = '#fbbf24';
    detailText = `น้ำเหลว ${(waterFrac * 100).toFixed(0)}% + ไอน้ำ ${(steamFrac * 100).toFixed(0)}% (อุณหภูมิคงที่ 100°C)`;
  } else {
    curT = 100 + (Q_kJ - Q4) / (m * cSteam);
    steamFrac = 1;
    phaseText = 'แก๊ส (ไอน้ำร้อนยิ่งยวด)';
    phaseCol = '#f87171';
    detailText = `ไอน้ำทั้งหมด 100% อุณหภูมิสูงกว่า 100°C`;
  }

  // Left: Beaker visual
  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('สถานะของสสารในบีกเกอร์', 32, 28);

  const bx = 54, by = 78, bw = 130, bh = 165;
  // Water fill
  if (waterFrac > 0) {
    const wh = waterFrac * 105;
    ctx.fillStyle = 'rgba(14, 165, 233, 0.55)';
    ctx.fillRect(bx + 4, by + bh - 4 - wh, bw - 8, wh);
  }
  // Ice cubes
  if (iceFrac > 0) {
    const count = Math.max(1, Math.round(iceFrac * 4));
    ctx.fillStyle = 'rgba(186, 230, 253, 0.85)';
    ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.4;
    for (let k = 0; k < count; k++) {
      const ix = bx + 16 + (k % 2) * 52;
      const iy = by + bh - 38 - Math.floor(k / 2) * 34 - waterFrac * 30;
      ctx.fillRect(ix, iy, 36, 26); ctx.strokeRect(ix, iy, 36, 26);
    }
  }
  // Steam puffs
  if (steamFrac > 0) {
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.75)'; ctx.lineWidth = 2.4;
    const wisps = Math.max(2, Math.round(steamFrac * 5));
    for (let k = 0; k < wisps; k++) {
      const sx = bx + 20 + k * 22;
      ctx.beginPath();
      ctx.moveTo(sx, by + 35);
      ctx.quadraticCurveTo(sx - 8, by + 10, sx + 4, by - 12);
      ctx.stroke();
    }
  }
  // Beaker outline
  ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by);
  ctx.stroke();

  // Flame under beaker
  if (Q_kJ > 0) {
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.ellipse(bx + bw / 2, by + bh + 18, 28, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = phaseCol; ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(phaseText, bx + bw / 2, by + bh + 44);
  ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 14px sans-serif';
  ctx.fillText(`T = ${curT.toFixed(1)} °C`, bx + bw / 2, by + bh + 64);
  ctx.textAlign = 'left';

  // Right: Heating Curve T vs Q
  const gx = 258, gy = 264, gw = 430, gh = 205;
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();

  ctx.fillStyle = '#cbd5e1'; ctx.font = '600 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('กราฟอุณหภูมิ T (°C) กับความร้อน Q (kJ)', gx + 10, gy - gh - 12);
  ctx.fillText('Q (kJ)', gx + gw - 36, gy + 24);
  ctx.fillText('T(°C)', gx - 40, gy - gh + 10);

  const maxQ = Math.max(3500, Q4 + 400);
  const minT = -45, maxT = 220;
  const mapX = q => gx + Math.min(1, q / maxQ) * gw;
  const mapY = t => gy - ((Math.min(maxT, Math.max(minT, t)) - minT) / (maxT - minT)) * gh;

  // Reference 0°C and 100°C dashed lines
  [0, 100].forEach(refT => {
    const ry = mapY(refT);
    ctx.strokeStyle = 'rgba(148,163,184,0.28)'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(gx, ry); ctx.lineTo(gx + gw, ry); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#94a3b8'; ctx.font = '10.5px sans-serif';
    ctx.fillText(`${refT}°`, gx - 28, ry + 4);
  });

  // Full heating curve path
  const Q5 = maxQ;
  const T5 = 100 + Math.max(0, (Q5 - Q4) / (m * cSteam));
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(mapX(0), mapY(t0));
  ctx.lineTo(mapX(Q1), mapY(0));
  ctx.lineTo(mapX(Q2), mapY(0));
  ctx.lineTo(mapX(Q3), mapY(100));
  ctx.lineTo(mapX(Q4), mapY(100));
  ctx.lineTo(mapX(Q5), mapY(T5));
  ctx.stroke();

  // Current point
  const px = mapX(Q_kJ), py = mapY(curT);
  ctx.strokeStyle = '#fbbf24'; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(px, gy); ctx.lineTo(px, py); ctx.lineTo(gx, py); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#f87171';
  ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fde68a'; ctx.font = 'bold 11.5px sans-serif';
  ctx.fillText(`(${Q_kJ} kJ, ${curT.toFixed(1)}°C)`, Math.min(px + 8, 565), Math.max(py - 8, 72));

  reading.innerHTML = `
    <div>• อุณหภูมิสุดท้าย = <span class="highlight">${curT.toFixed(1)} °C</span> (${(curT + 273.15).toFixed(1)} K) &nbsp;|&nbsp; สถานะปัจจุบัน: <span class="highlight">${phaseText}</span></div>
    <div class="sub">${detailText} • จุดเปลี่ยนสำคัญสำหรับมวล ${m.toFixed(1)} kg: หลอมเหลวหมดที่ ${Q2.toFixed(0)} kJ | เริ่มเดือดที่ ${Q3.toFixed(0)} kJ | กลายเป็นไอหมดที่ ${Q4.toFixed(0)} kJ</div>
  `;
}

// ---------- MODE 2: IDEAL GAS LAW & PISTON ----------
function drawHeatGas(ctx, W, H, reading) {
  const n = parseFloat(document.getElementById('sliderGasN').value);
  const T = parseFloat(document.getElementById('sliderGasT').value);
  const ctrl3 = parseFloat(document.getElementById('sliderGasCtrl3').value);
  const R = 8.314;

  document.getElementById('lblGasN').textContent = n.toFixed(1);
  document.getElementById('lblGasT').textContent = T.toFixed(0);
  document.getElementById('lblGasCtrl3').textContent = ctrl3.toFixed(0);

  let P_kPa, V_L;
  if (gasLawMode === 'charles') {
    P_kPa = ctrl3;
    // PV = nRT -> V(m³) = nRT / (P*1000) -> V(L) = nRT / P_kPa
    V_L = (n * R * T) / P_kPa;
  } else {
    V_L = ctrl3;
    P_kPa = (n * R * T) / V_L;
  }
  const P_atm = P_kPa / 101.325;

  // Left: Piston cylinder
  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  const titleMap = {
    boyle: 'กฎของบอยล์ (T คงที่: P แปรผกผันกับ V)',
    charles: 'กฎของชาร์ล (P คงที่: V แปรผันตรงกับ T)',
    gay: 'กฎของเกย์-ลูสแซก (V คงที่: P แปรผันตรงกับ T)'
  };
  ctx.fillText(titleMap[gasLawMode], 26, 28);

  const cx = 66, cy = 60, cw = 152, ch = 225;
  const volNorm = Math.min(1, Math.max(0.16, V_L / 80));
  const gasH = volNorm * (ch - 26);
  const pistonY = cy + ch - gasH;

  // Gas interior color by temperature
  const tNorm = Math.min(1, Math.max(0, (T - 150) / 450));
  const rCol = Math.round(56 + tNorm * 192);
  const bCol = Math.round(248 - tNorm * 180);
  ctx.fillStyle = `rgba(${rCol}, 110, ${bCol}, 0.25)`;
  ctx.fillRect(cx + 3, pistonY, cw - 6, gasH - 3);

  // Deterministic molecule dots inside cylinder
  const molCount = Math.round(n * 14);
  ctx.fillStyle = `rgb(${rCol}, 170, ${bCol})`;
  for (let i = 0; i < molCount; i++) {
    const mx = cx + 14 + ((i * 37 + 19) % (cw - 28));
    const my = pistonY + 12 + ((i * 53 + 11) % Math.max(12, Math.floor(gasH - 22)));
    ctx.beginPath(); ctx.arc(mx, my, 3.6, 0, Math.PI * 2); ctx.fill();
  }

  // Piston head & rod
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(cx + 3, pistonY - 14, cw - 6, 14);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(cx + cw / 2 - 6, cy - 12, 12, Math.max(4, pistonY - 14 - (cy - 12)));

  // Cylinder walls
  ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(cx, cy); ctx.lineTo(cx, cy + ch); ctx.lineTo(cx + cw, cy + ch); ctx.lineTo(cx + cw, cy);
  ctx.stroke();

  ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText(`V = ${V_L.toFixed(1)} L`, cx + 44, cy + ch + 22);

  // Right: P-V Isotherm curve
  const gx = 290, gy = 264, gw = 395, gh = 200;
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();

  ctx.fillStyle = '#cbd5e1'; ctx.font = '600 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`เส้นกราฟ P–V ที่ T = ${T} K (n = ${n.toFixed(1)} mol)`, gx + 10, gy - gh - 12);
  ctx.fillText('V (ลิตร)', gx + gw - 44, gy + 24);
  ctx.fillText('P (kPa)', gx - 48, gy - gh + 10);

  const maxV = 80, maxP = 600;
  ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  let started = false;
  for (let v = 4; v <= maxV; v += 1.5) {
    const p = (n * R * T) / v;
    if (p <= maxP) {
      const px = gx + (v / maxV) * gw;
      const py = gy - (p / maxP) * gh;
      if (!started) { ctx.moveTo(px, py); started = true; } else { ctx.lineTo(px, py); }
    }
  }
  ctx.stroke();

  // Operating point
  const opX = gx + Math.min(1, V_L / maxV) * gw;
  const opY = gy - Math.min(1, P_kPa / maxP) * gh;
  ctx.strokeStyle = '#fbbf24'; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(opX, gy); ctx.lineTo(opX, opY); ctx.lineTo(gx, opY); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#f87171';
  ctx.beginPath(); ctx.arc(opX, opY, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fde68a'; ctx.font = 'bold 11.5px sans-serif';
  ctx.fillText(`(${V_L.toFixed(1)} L, ${P_kPa.toFixed(0)} kPa)`, Math.min(opX + 8, 540), Math.max(opY - 8, 74));

  reading.innerHTML = `
    <div>• ความดัน <var>P</var> = <span class="highlight">${P_kPa.toFixed(1)} kPa</span> (${P_atm.toFixed(2)} atm) &nbsp;|&nbsp; ปริมาตร <var>V</var> = <span class="highlight">${V_L.toFixed(1)} L</span> &nbsp;|&nbsp; อุณหภูมิ <var>T</var> = <span class="highlight">${T} K</span> (${(T - 273.15).toFixed(1)} °C)</div>
    <div class="sub">ตรวจสมการ PV = nRT: PV = ${(P_kPa * V_L).toFixed(0)} J  |  nRT = ${(n * R * T).toFixed(0)} J • พลังงานภายใน (อะตอมเดี่ยว) U = 1.5 nRT = ${(1.5 * n * R * T / 1000).toFixed(2)} kJ</div>
  `;
}

// ---------- MODE 3: KINETIC THEORY & MAXWELL-BOLTZMANN DISTRIBUTION ----------
function drawHeatKinetic(ctx, W, H, reading) {
  const T = parseFloat(document.getElementById('sliderKinT').value);
  const n = parseFloat(document.getElementById('sliderKinN').value);
  const gas = KINETIC_GASES[kineticGasKey];

  document.getElementById('lblKinT').textContent = T.toFixed(0);
  document.getElementById('lblKinN').textContent = n.toFixed(1);

  const R = 8.314, kB = 1.380649e-23;
  const M_kg = gas.M * 1e-3;
  const vrms = Math.sqrt((3 * R * T) / M_kg);
  const Ek_avg = 1.5 * kB * T;
  const U_kJ = (gas.f / 2) * n * R * T / 1000;

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`การกระจายอัตราเร็วโมเลกุล: ${gas.name} เทียบกับ N₂ ที่ ${T} K`, 26, 28);

  const gx = 54, gy = 266, gw = 408, gh = 198;
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();

  ctx.fillStyle = '#cbd5e1'; ctx.font = '600 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('อัตราเร็วโมเลกุล v (m/s)', gx + gw - 125, gy + 24);
  ctx.fillText('ความน่าจะเป็น', gx - 46, gy - gh - 6);

  const maxV = 3200;
  // Helper to compute normalized Maxwell-Boltzmann shape
  const drawMB = (M_g, strokeCol, fillCol, dashed) => {
    const mkg = M_g * 1e-3;
    const vp = Math.sqrt((2 * R * T) / mkg);
    const vals = [];
    let maxVal = 0;
    for (let i = 0; i <= 160; i++) {
      const v = (i / 160) * maxV;
      const u = v / vp;
      const y = (u * u) * Math.exp(-u * u) / vp;
      vals.push({ v, y });
      if (y > maxVal) maxVal = y;
    }
    const scaleY = (gh - 24) / Math.max(maxVal, 1e-9);
    ctx.save();
    if (dashed) ctx.setLineDash([5, 4]);
    ctx.strokeStyle = strokeCol; ctx.lineWidth = dashed ? 1.8 : 2.6;
    ctx.beginPath();
    vals.forEach((pt, idx) => {
      const px = gx + (pt.v / maxV) * gw;
      const py = gy - Math.min(gh - 10, pt.y * scaleY);
      if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.stroke();
    if (fillCol) {
      ctx.lineTo(gx + gw, gy); ctx.lineTo(gx, gy); ctx.closePath();
      ctx.fillStyle = fillCol; ctx.fill();
    }
    ctx.restore();
  };

  // Reference N2 dashed curve if not N2
  if (kineticGasKey !== 'N2') {
    drawMB(28, 'rgba(148,163,184,0.65)', null, true);
  }
  drawMB(gas.M, gas.color, 'rgba(56,189,248,0.14)', false);

  // Mark v_rms line
  const vrmsX = gx + Math.min(1, vrms / maxV) * gw;
  ctx.strokeStyle = '#fbbf24'; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(vrmsX, gy); ctx.lineTo(vrmsX, gy - gh + 18); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 11.5px sans-serif';
  ctx.fillText(`v_rms = ${vrms.toFixed(0)} m/s`, Math.min(vrmsX + 6, 360), gy - gh + 28);

  // Right info box
  ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.4;
  drawRoundedRect(ctx, 482, 46, 214, 224, 10);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 13px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('สมบัติจลน์ของแก๊ส', 496, 74);

  ctx.fillStyle = gas.color; ctx.font = 'bold 13px sans-serif';
  ctx.fillText(`v_rms = ${vrms.toFixed(1)} m/s`, 496, 106);

  ctx.fillStyle = '#34d399'; ctx.font = '12px sans-serif';
  ctx.fillText(`E_k เฉลี่ย = ${Ek_avg.toExponential(2)} J`, 496, 134);

  ctx.fillStyle = '#fde68a'; ctx.font = '12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`U = (${gas.f}/2)nRT = ${U_kJ.toFixed(2)} kJ`, 496, 162);

  ctx.fillStyle = '#cbd5e1'; ctx.font = '11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`มวลโมลาร์ M = ${gas.M} g/mol`, 496, 194);
  ctx.fillText(`ระดับขั้นความเสรี f = ${gas.f}`, 496, 216);
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('เส้นประสีเทา = อ้างอิง N₂', 496, 246);

  reading.innerHTML = `
    <div>• อัตราเร็วรากที่สองของกำลังสองเฉลี่ย (<var>v</var><sub>rms</sub> = ${sqrtHTML(fracHTML('3<var>RT</var>', '<var>M</var>'))}) = <span class="highlight">${vrms.toFixed(1)} m/s</span> &nbsp;|&nbsp; พลังงานจลน์เฉลี่ย <span style="text-decoration:overline;"><var>E</var><sub>k</sub></span> = <span class="highlight">${Ek_avg.toExponential(2)} J</span></div>
    <div class="sub">พลังงานภายในระบบ (n = ${n.toFixed(1)} mol, f = ${gas.f}): U = ${U_kJ.toFixed(2)} kJ • สังเกตว่าเมื่อเปลี่ยนชนิดแก๊สที่ T เท่าเดิม ค่า E_k เฉลี่ยจะเท่าเดิมเป๊ะ แต่แก๊สเบากว่า (เช่น He) จะมี v_rms สูงกว่ามาก!</div>
  `;
}

// ---------- MODE 4: FIRST LAW OF THERMODYNAMICS & P-V DIAGRAM ----------
function drawHeatThermo(ctx, W, H, reading) {
  const P1_kPa = parseFloat(document.getElementById('sliderThP1').value);
  const V1_L = parseFloat(document.getElementById('sliderThV1').value);
  const endVal = parseFloat(document.getElementById('sliderThEnd').value);

  document.getElementById('lblThP1').textContent = P1_kPa.toFixed(0);
  document.getElementById('lblThV1').textContent = V1_L.toFixed(0);
  document.getElementById('lblThEnd').textContent = endVal.toFixed(0);

  // Monatomic ideal gas: f = 3, gamma = 5/3
  const gamma = 5 / 3;
  let P2_kPa, V2_L, W_kJ, dU_kJ, Q_kJ;

  // Note: P(kPa) * V(L) = P(10^3 Pa) * V(10^-3 m³) = Joules! Divide by 1000 for kJ
  if (thermoProcMode === 'isobaric') {
    P2_kPa = P1_kPa;
    V2_L = endVal;
    W_kJ = (P1_kPa * (V2_L - V1_L)) / 1000;
    dU_kJ = 1.5 * (P2_kPa * V2_L - P1_kPa * V1_L) / 1000;
    Q_kJ = dU_kJ + W_kJ;
  } else if (thermoProcMode === 'isochoric') {
    P2_kPa = endVal;
    V2_L = V1_L;
    W_kJ = 0;
    dU_kJ = 1.5 * ((P2_kPa - P1_kPa) * V1_L) / 1000;
    Q_kJ = dU_kJ;
  } else if (thermoProcMode === 'isothermal') {
    V2_L = endVal;
    P2_kPa = P1_kPa * (V1_L / V2_L);
    W_kJ = (P1_kPa * V1_L * Math.log(V2_L / V1_L)) / 1000;
    dU_kJ = 0;
    Q_kJ = W_kJ;
  } else {
    // Adiabatic: Q = 0, P1 V1^g = P2 V2^g
    V2_L = endVal;
    P2_kPa = P1_kPa * Math.pow(V1_L / V2_L, gamma);
    Q_kJ = 0;
    dU_kJ = 1.5 * (P2_kPa * V2_L - P1_kPa * V1_L) / 1000;
    W_kJ = -dU_kJ;
  }

  const procNames = {
    isobaric: 'ความดันคงที่ (Isobaric)',
    isochoric: 'ปริมาตรคงที่ (Isochoric)',
    isothermal: 'อุณหภูมิคงที่ (Isothermal)',
    adiabatic: 'อะเดียแบติก (Adiabatic: Q = 0)'
  };
  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`กฎข้อที่ 1 อุณหพลศาสตร์ (แก๊สอะตอมเดี่ยว): ${procNames[thermoProcMode]}`, 26, 28);

  // Left: P-V Diagram with shaded Work area
  const gx = 56, gy = 266, gw = 345, gh = 198;
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();

  ctx.fillStyle = '#cbd5e1'; ctx.font = '600 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('V (L)', gx + gw - 28, gy + 24);
  ctx.fillText('P(kPa)', gx - 48, gy - gh + 10);

  const maxV = 36, maxP = Math.max(450, P1_kPa * 1.15, P2_kPa * 1.15);
  const mapX = v => gx + (v / maxV) * gw;
  const mapY = p => gy - Math.min(1, p / maxP) * gh;

  // Build curve points
  const pts = [];
  const steps = 60;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    if (thermoProcMode === 'isochoric') {
      pts.push({ v: V1_L, p: P1_kPa + t * (P2_kPa - P1_kPa) });
    } else {
      const v = V1_L + t * (V2_L - V1_L);
      let p = P1_kPa;
      if (thermoProcMode === 'isothermal') p = P1_kPa * (V1_L / v);
      else if (thermoProcMode === 'adiabatic') p = P1_kPa * Math.pow(V1_L / v, gamma);
      pts.push({ v, p });
    }
  }

  // Shaded area under curve (Work W)
  if (thermoProcMode !== 'isochoric' && Math.abs(V2_L - V1_L) > 0.1) {
    ctx.fillStyle = W_kJ >= 0 ? 'rgba(52, 211, 153, 0.22)' : 'rgba(248, 113, 113, 0.22)';
    ctx.beginPath();
    ctx.moveTo(mapX(pts[0].v), gy);
    pts.forEach(pt => ctx.lineTo(mapX(pt.v), mapY(pt.p)));
    ctx.lineTo(mapX(pts[pts.length - 1].v), gy);
    ctx.closePath();
    ctx.fill();
  }

  // Draw process path
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.8;
  ctx.beginPath();
  pts.forEach((pt, idx) => {
    const px = mapX(pt.v), py = mapY(pt.p);
    if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  });
  ctx.stroke();

  // Start & end points
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath(); ctx.arc(mapX(V1_L), mapY(P1_kPa), 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f87171';
  ctx.beginPath(); ctx.arc(mapX(V2_L), mapY(P2_kPa), 5.5, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#fde68a'; ctx.font = 'bold 11px sans-serif';
  ctx.fillText('1', mapX(V1_L) - 12, mapY(P1_kPa) - 6);
  ctx.fillStyle = '#fca5a5';
  ctx.fillText('2', mapX(V2_L) + 8, mapY(P2_kPa) - 6);

  // Right: Signed bar chart for Q, dU, W (checking Q = dU + W)
  const bx = 438, zeroY = 172, bw = 250, maxBarH = 78;
  ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('สมดุลพลังงาน: Q = ΔU + W (kJ)', bx + 16, 56);

  ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(bx, zeroY); ctx.lineTo(bx + bw, zeroY); ctx.stroke();

  const maxAbsE = Math.max(Math.abs(Q_kJ), Math.abs(dU_kJ), Math.abs(W_kJ), 1);
  const energyBars = [
    { label: 'Q',  val: Q_kJ,  col: '#f87171' },
    { label: 'ΔU', val: dU_kJ, col: '#38bdf8' },
    { label: 'W',  val: W_kJ,  col: '#34d399' }
  ];

  energyBars.forEach((b, idx) => {
    const x = bx + 26 + idx * 78;
    const h = (b.val / maxAbsE) * maxBarH;
    ctx.fillStyle = b.col;
    if (h >= 0) {
      ctx.fillRect(x, zeroY - h, 46, h);
      ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText((b.val >= 0 ? '+' : '') + b.val.toFixed(2), x + 23, zeroY - h - 7);
    } else {
      ctx.fillRect(x, zeroY, 46, -h);
      ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(b.val.toFixed(2), x + 23, zeroY - h + 14);
    }
    ctx.fillStyle = b.col; ctx.font = 'bold 12px sans-serif';
    ctx.fillText(b.label, x + 23, 280);
    ctx.textAlign = 'left';
  });

  const signStr = v => (v > 0.005 ? '+' : '') + v.toFixed(2);
  reading.innerHTML = `
    <div>• ความร้อน <var>Q</var> = <span class="highlight">${signStr(Q_kJ)} kJ</span> &nbsp;|&nbsp; พลังงานภายใน Δ<var>U</var> = <span class="highlight">${signStr(dU_kJ)} kJ</span> &nbsp;|&nbsp; งานของแก๊ส <var>W</var> = <span class="highlight">${signStr(W_kJ)} kJ</span></div>
    <div class="sub">สถานะสุดท้าย: P₂ = ${P2_kPa.toFixed(1)} kPa, V₂ = ${V2_L.toFixed(1)} L • ตรวจสมดุล ΔU + W = ${signStr(dU_kJ + W_kJ)} kJ = Q (ตรงตามกฎข้อที่ 1 อุณหพลศาสตร์)</div>
  `;
}


// ==================== CHAPTER 17: SOLIDS & FLUIDS (6 STANDARD CASES - IPST) ====================
function buildCh17Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c17Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c17Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c17Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c17Amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#d97706"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'blue',
      title: 'กราฟความเค้น–ความเครียด (σ–ε) & มอดุลัสของยัง (Y)',
      svg: `
        <!-- Axes -->
        <line x1="48" y1="152" x2="334" y2="152" stroke="#334155" stroke-width="1.8"/>
        <line x1="48" y1="152" x2="48" y2="18" stroke="#334155" stroke-width="1.8"/>
        <text x="332" y="170" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">ความเครียด ε = ΔL/L₀</text>
        <text x="42" y="25" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">σ (Pa)</text>

        <!-- Linear proportional region shading -->
        <polygon points="48,152 126,152 126,68" fill="rgba(29,78,216,0.12)"/>

        <!-- Curve: O -> a (linear) -> b (elastic limit) -> c (breaking) -->
        <line x1="48" y1="152" x2="126" y2="68" stroke="#1d4ed8" stroke-width="2.8"/>
        <path d="M126 68 Q144 50 162 48 Q224 44 298 62" fill="none" stroke="#dc2626" stroke-width="2.5"/>

        <circle cx="126" cy="68" r="4" fill="#1d4ed8"/>
        <circle cx="162" cy="48" r="4" fill="#0f766e"/>
        <circle cx="298" cy="62" r="4.5" fill="#dc2626"/>

        <text x="116" y="62" text-anchor="end" font-size="9.5" font-weight="700" fill="#1d4ed8">a (แปรผันตรง)</text>
        <text x="166" y="38" text-anchor="start" font-size="9.5" font-weight="700" fill="#0f766e">b (ขีดจำกัดยืดหยุ่น)</text>
        <text x="298" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">c (จุดแตกหัก)</text>

        <text x="96" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">ความชัน = Y</text>
        <text x="230" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">ช่วงสภาพพลาสติก (เสียรูปถาวร)</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;">σ = ${fracHTML('<var>F</var>', '<var>A</var>')}</span> &nbsp;|&nbsp; <span style="color:#34d399;">ε = ${fracHTML('Δ<var>L</var>', '<var>L</var>₀')}</span> &nbsp;|&nbsp; <span style="color:#fbbf24;"><var>Y</var> = ${fracHTML('σ', 'ε')} = ${fracHTML('<var>F</var><var>L</var>₀', '<var>A</var>Δ<var>L</var>')}</span></span><span class="eq-line">เฉพาะช่วงแปรผันตรง (0 → <var>a</var>) ที่ความชันคงที่เท่ากับมอดุลัสของยัง <var>Y</var></span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'green',
      title: 'ความตึงผิว (γ = F/l) & กฎของสโตกส์ (F_v = 6πηrv)',
      svg: `
        <!-- Left: Surface tension ring -->
        <text x="90" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">ดึงห่วงลวด (มี 2 ผิว!)</text>
        <ellipse cx="90" cy="112" rx="54" ry="18" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
        <ellipse cx="90" cy="76" rx="44" ry="13" fill="none" stroke="#334155" stroke-width="3"/>
        <line x1="90" y1="63" x2="90" y2="30" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c17Red)"/>
        <text x="102" y="42" font-size="10" font-weight="700" fill="#dc2626">F_ดึง</text>
        <line x1="46" y1="76" x2="46" y2="108" stroke="#0f766e" stroke-width="2" marker-end="url(#c17Green)"/>
        <line x1="134" y1="76" x2="134" y2="108" stroke="#0f766e" stroke-width="2" marker-end="url(#c17Green)"/>
        <text x="90" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">F_ตึงผิว = γ(4πR)</text>
        <text x="90" y="164" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">(ขอบใน + ขอบนอก)</text>

        <!-- Divider -->
        <line x1="178" y1="14" x2="178" y2="170" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>

        <!-- Right: Stokes' Law terminal velocity -->
        <text x="268" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">ตกในของไหลหนืด (v_T)</text>
        <rect x="206" y="30" width="124" height="134" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>
        <circle cx="268" cy="98" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
        <!-- Upward F_B and F_v -->
        <line x1="258" y1="82" x2="258" y2="44" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#c17Blue)"/>
        <text x="249" y="54" text-anchor="end" font-size="9.5" font-weight="700" fill="#1d4ed8">F_B</text>
        <line x1="278" y1="82" x2="278" y2="44" stroke="#0f766e" stroke-width="2.2" marker-end="url(#c17Green)"/>
        <text x="286" y="54" text-anchor="start" font-size="9.5" font-weight="700" fill="#0f766e">F_v</text>
        <!-- Downward mg -->
        <line x1="268" y1="114" x2="268" y2="152" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c17Red)"/>
        <text x="278" y="148" font-size="10" font-weight="700" fill="#dc2626">mg</text>
      `,
      eq: `<span class="eq-line">ความตึงผิว: <span style="color:#34d399;"><var>F</var> = γ<var>l</var></span> (ห่วงลวดใช้ <var>l</var> = 4π<var>R</var>) &nbsp;|&nbsp; แรงหนืด: <span style="color:#38bdf8;"><var>F</var><sub>v</sub> = 6πη<var>rv</var></span></span><span class="eq-line">อัตราเร็วสุดท้าย (<var>v</var><sub>T</sub> คงที่): <span style="color:#fca5a5;"><var>F</var><sub>B</sub> + <var>F</var><sub>v</sub> = <var>mg</var></span></span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'blue',
      title: 'หลอดรูปตัวยู (U-Tube Manometer) & บารอมิเตอร์ปรอท',
      svg: `
        <!-- Left: U-tube -->
        <text x="90" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">หลอดรูปตัวยู (P_ซ้าย = P_ขวา)</text>
        <!-- U-tube liquid -->
        <path d="M46 66 L46 136 Q46 154 64 154 L116 154 Q134 154 134 136 L134 94" fill="none" stroke="#38bdf8" stroke-width="14" stroke-linecap="butt"/>
        <!-- Upper right liquid 2 -->
        <line x1="134" y1="94" x2="134" y2="42" stroke="#fbbf24" stroke-width="14"/>
        <!-- Tube outline -->
        <path d="M39 30 L39 136 Q39 161 64 161 L116 161 Q141 161 141 136 L141 30" fill="none" stroke="#334155" stroke-width="2"/>
        <path d="M53 30 L53 134 Q53 147 66 147 L114 147 Q127 147 127 134 L127 30" fill="none" stroke="#334155" stroke-width="2"/>
        <!-- Reference level -->
        <line x1="30" y1="94" x2="152" y2="94" stroke="#dc2626" stroke-dasharray="4 3" stroke-width="1.6"/>
        <text x="27" y="84" text-anchor="end" font-size="9" font-weight="700" fill="#1d4ed8">h₁</text>
        <text x="155" y="72" text-anchor="start" font-size="9" font-weight="700" fill="#b45309">h₂</text>
        <text x="90" y="175" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">ρ₁gh₁ = ρ₂gh₂</text>

        <!-- Divider -->
        <line x1="178" y1="14" x2="178" y2="170" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>

        <!-- Right: Mercury Barometer -->
        <text x="268" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">บารอมิเตอร์ปรอท (P₀)</text>
        <rect x="212" y="114" width="112" height="44" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>
        <rect x="256" y="34" width="24" height="96" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
        <rect x="258" y="54" width="20" height="76" fill="#94a3b8"/>
        <text x="268" y="47" text-anchor="middle" font-size="8.5" font-weight="700" fill="#475569">สุญญากาศ</text>
        <line x1="292" y1="54" x2="292" y2="114" stroke="#dc2626" stroke-width="1.8"/>
        <text x="300" y="88" font-size="9.5" font-weight="700" fill="#dc2626">h = 76 cm</text>
        <text x="234" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">P₀ ↓</text>
        <text x="268" y="175" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">P₀ = ρ_ปรอท g h</text>
      `,
      eq: `<span class="eq-line">ความดันสัมบูรณ์: <span style="color:#38bdf8;"><var>P</var> = <var>P</var>₀ + ρ<var>gh</var></span> &nbsp;|&nbsp; หลอดตัวยูเปิดสองข้าง: <span style="color:#fbbf24;">ρ₁<var>h</var>₁ = ρ₂<var>h</var>₂</span></span><span class="eq-line">1 atm = 760 mmHg = 1.013 × 10⁵ Pa ≈ 10⁵ N/m²</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'amber',
      title: 'กฎของพาสคัล (Pascal’s Law) & เครื่องอัดไฮดรอลิก',
      svg: `
        <!-- Hydraulic U-chamber -->
        <path d="M56 76 L56 146 L296 146 L296 86 L216 86 L216 116 L96 116 L96 76 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <!-- Small piston A1 -->
        <rect x="56" y="64" width="40" height="12" fill="#64748b" stroke="#1e293b" stroke-width="1.5"/>
        <line x1="76" y1="28" x2="76" y2="58" stroke="#dc2626" stroke-width="2.5" marker-end="url(#c17Red)"/>
        <text x="88" y="42" font-size="10.5" font-weight="700" fill="#dc2626">F₁ (A₁)</text>

        <!-- Large piston A2 -->
        <rect x="216" y="72" width="80" height="14" fill="#64748b" stroke="#1e293b" stroke-width="1.5"/>
        <rect x="232" y="42" width="48" height="30" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="256" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">W (F₂)</text>
        <line x1="256" y1="112" x2="256" y2="88" stroke="#0f766e" stroke-width="2.4" marker-end="url(#c17Green)"/>
        <text x="256" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">A₂ ≫ A₁</text>

        <text x="180" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">ΔP เท่ากันทุกจุด: F₁ / A₁ = F₂ / A₂  และ  A₁s₁ = A₂s₂</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;">${fracHTML('<var>F</var>₁', '<var>A</var>₁')} = ${fracHTML('<var>F</var>₂', '<var>A</var>₂')}</span> ⇒ <span style="color:#fbbf24;">${fracHTML('<var>W</var>', '<var>F</var>')} = (${fracHTML('<var>R</var>', '<var>r</var>')})² = (${fracHTML('<var>D</var>', '<var>d</var>')})²</span></span><span class="eq-line">ถ้ามีคานโยกได้เปรียบเชิงกล (${fracHTML('<var>L</var>₁', '<var>L</var>₂')}): <span style="color:#34d399;">${fracHTML('<var>W</var>', '<var>F</var>')} = (${fracHTML('<var>L</var>₁', '<var>L</var>₂')})(${fracHTML('<var>A</var>₂', '<var>A</var>₁')})</span></span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: 'green',
      title: 'หลักของอาร์คิมีดีส (Archimedes’ Principle): ลอย vs จม',
      svg: `
        <!-- Left: Floating -->
        <text x="90" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">ลอยนิ่ง (ρ_วัตถุ &lt; ρ_เหลว)</text>
        <rect x="30" y="68" width="120" height="84" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
        <rect x="64" y="48" width="52" height="50" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <line x1="90" y1="48" x2="90" y2="24" stroke="#0f766e" stroke-width="2.2" marker-end="url(#c17Green)"/>
        <text x="100" y="34" font-size="9.5" font-weight="700" fill="#0f766e">F_B</text>
        <line x1="90" y1="98" x2="90" y2="128" stroke="#dc2626" stroke-width="2.2" marker-end="url(#c17Red)"/>
        <text x="100" y="124" font-size="9.5" font-weight="700" fill="#dc2626">mg</text>
        <text x="90" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">F_B = mg (ใช้ V_จม!)</text>

        <!-- Divider -->
        <line x1="178" y1="14" x2="178" y2="170" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>

        <!-- Right: Sunk at bottom -->
        <text x="268" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">จมก้น (ρ_วัตถุ &gt; ρ_เหลว)</text>
        <rect x="208" y="44" width="120" height="108" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
        <rect x="242" y="110" width="52" height="42" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <line x1="258" y1="110" x2="258" y2="74" stroke="#0f766e" stroke-width="2.2" marker-end="url(#c17Green)"/>
        <text x="250" y="84" text-anchor="end" font-size="9.5" font-weight="700" fill="#0f766e">F_B</text>
        <line x1="278" y1="110" x2="278" y2="74" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#c17Blue)"/>
        <text x="286" y="84" text-anchor="start" font-size="9.5" font-weight="700" fill="#1d4ed8">N</text>
        <text x="268" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">F_B + N = mg (จม 100%)</text>
      `,
      eq: `<span class="eq-line">แรงพยุง: <span style="color:#34d399;"><var>F</var><sub>B</sub> = ρ<sub>เหลว</sub><var>V</var><sub>จม</sub><var>g</var></span> &nbsp;|&nbsp; สัดส่วนจมเมื่อลอย: <span style="color:#fbbf24;">${fracHTML('<var>V</var><sub>จม</sub>', '<var>V</var>')} = ${fracHTML('ρ<sub>วัตถุ</sub>', 'ρ<sub>เหลว</sub>')}</span></span><span class="eq-line">ชั่งวัตถุในของเหลวด้วยตาชั่งสปริง: <span style="color:#38bdf8;"><var>T</var> + <var>F</var><sub>B</sub> = <var>mg</var></span></span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: 'red',
      title: 'สมการความต่อเนื่อง (A₁v₁ = A₂v₂) & สมการแบร์นูลลี',
      svg: `
        <!-- Venturi pipe -->
        <path d="M24 52 L116 52 L162 76 L218 76 L264 52 L336 52 L336 132 L264 132 L218 108 L162 108 L116 132 L24 132 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>

        <!-- Flow arrows -->
        <line x1="42" y1="92" x2="94" y2="92" stroke="#0f766e" stroke-width="2.5" marker-end="url(#c17Green)"/>
        <text x="68" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">v₁ (ช้า)</text>

        <line x1="164" y1="92" x2="216" y2="92" stroke="#dc2626" stroke-width="3" marker-end="url(#c17Red)"/>
        <text x="190" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">v₂ มาก (คอคอด)</text>

        <!-- Pressure comparison -->
        <text x="68" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">A₁ ใหญ่ → P₁ สูง</text>
        <text x="190" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">A₂ เล็ก → v₂ สูง → P₂ ต่ำ!</text>
        <text x="298" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">Q = A₁v₁ = A₂v₂</text>
      `,
      eq: `<span class="eq-line"><span style="color:#34d399;"><var>A</var>₁<var>v</var>₁ = <var>A</var>₂<var>v</var>₂</span> &nbsp;|&nbsp; <span style="color:#38bdf8;"><var>P</var>₁ + ${fracHTML('1', '2')}ρ<var>v</var>₁² + ρ<var>gy</var>₁ = <var>P</var>₂ + ${fracHTML('1', '2')}ρ<var>v</var>₂² + ρ<var>gy</var>₂</span></span><span class="eq-line">เมื่อท่ออยู่ระดับเดียวกัน (<var>y</var>₁ = <var>y</var>₂): บริเวณที่ของไหลเร็วกว่าจะมี <span style="color:#fca5a5;">ความดันต่ำกว่า</span></span>`
    }
  ];

  const grid = document.getElementById('ch17CasesGrid');
  if (!grid) return;
  grid.innerHTML = cases.map(c => `
    <div class="decomp-card">
      <div>
        <h5><span class="pill ${c.badgeClass}">${c.badge}</span> ${c.title}</h5>
        <div class="decomp-svg-wrap">
          <svg viewBox="0 0 360 185" width="100%" height="auto">${markerDefs}${c.svg}</svg>
        </div>
      </div>
      <div class="decomp-eq">${c.eq}</div>
    </div>
  `).join('');
}

// ==================== CH 17: INTERACTIVE SOLIDS & FLUIDS SIMULATOR (4 MODES - IPST) ====================
let fluidSimMode = 'young';
let youngMatKey = 'steel';

const YOUNG_MATERIALS = {
  steel:  { name: 'เหล็กกล้า (Steel)',     Y_GPa: 200, color: '#38bdf8' },
  copper: { name: 'ทองแดง (Copper)',       Y_GPa: 110, color: '#fbbf24' },
  alum:   { name: 'อะลูมิเนียม (Aluminum)', Y_GPa: 70,  color: '#34d399' },
  nylon:  { name: 'ไนลอน (Nylon)',         Y_GPa: 3,   color: '#f87171' }
};

function setFluidMode(mode) {
  fluidSimMode = mode;
  ['btnFlYoung', 'btnFlUtube', 'btnFlBuoy', 'btnFlBern'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const map = { young: 'btnFlYoung', utube: 'btnFlUtube', buoy: 'btnFlBuoy', bern: 'btnFlBern' };
  const b = document.getElementById(map[mode]);
  if (b) b.classList.add('active-tab');

  document.getElementById('flYoungControls').style.display = mode === 'young' ? 'block' : 'none';
  document.getElementById('flUtubeControls').style.display = mode === 'utube' ? 'block' : 'none';
  document.getElementById('flBuoyControls').style.display = mode === 'buoy' ? 'block' : 'none';
  document.getElementById('flBernControls').style.display = mode === 'bern' ? 'block' : 'none';
  drawFluidCanvas();
}

function setYoungMat(key) {
  youngMatKey = key;
  ['btnFlMatSteel', 'btnFlMatCopper', 'btnFlMatAlum', 'btnFlMatNylon'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const map = { steel: 'btnFlMatSteel', copper: 'btnFlMatCopper', alum: 'btnFlMatAlum', nylon: 'btnFlMatNylon' };
  const b = document.getElementById(map[key]);
  if (b) b.classList.add('active-tab');
  drawFluidCanvas();
}

function setUtubePreset(rho2, h1Dummy, h2) {
  document.getElementById('sliderUtRho2').value = rho2;
  document.getElementById('sliderUtH2').value = h2;
  drawFluidCanvas();
}

function setBuoyPreset(rhoObj, rhoFl, vol) {
  document.getElementById('sliderByRhoObj').value = rhoObj;
  document.getElementById('sliderByRhoFl').value = rhoFl;
  document.getElementById('sliderByVol').value = vol;
  drawFluidCanvas();
}

function drawFluidCanvas() {
  const canvas = document.getElementById('fluidCanvas');
  const reading = document.getElementById('fluidReading');
  if (!canvas || !reading) return;

  const dpr = window.devicePixelRatio || 1;
  const W = 720, H = 325;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  if (fluidSimMode === 'young') {
    drawFluidYoung(ctx, W, H, reading);
  } else if (fluidSimMode === 'utube') {
    drawFluidUtube(ctx, W, H, reading);
  } else if (fluidSimMode === 'buoy') {
    drawFluidBuoy(ctx, W, H, reading);
  } else {
    drawFluidBern(ctx, W, H, reading);
  }

  ctx.restore();
}

// ---------- MODE 1: YOUNG'S MODULUS ----------
function drawFluidYoung(ctx, W, H, reading) {
  const F_kN = parseFloat(document.getElementById('sliderYgF').value);
  const L0 = parseFloat(document.getElementById('sliderYgL0').value);
  const A_mm2 = parseFloat(document.getElementById('sliderYgA').value);
  const mat = YOUNG_MATERIALS[youngMatKey];

  document.getElementById('lblYgF').textContent = F_kN.toFixed(0);
  document.getElementById('lblYgL0').textContent = L0.toFixed(1);
  document.getElementById('lblYgA').textContent = A_mm2.toFixed(0);

  const F = F_kN * 1e3;            // N
  const A = A_mm2 * 1e-6;          // m^2
  const Y = mat.Y_GPa * 1e9;       // Pa
  const stress = F / A;            // Pa
  const strain = stress / Y;       // dimensionless
  const dL = strain * L0;          // m
  const dL_mm = dL * 1000;
  const Ep = 0.5 * F * dL;         // J

  // Left: Rod stretching visual
  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`การยืดตามยาวของแท่ง${mat.name}`, 26, 28);

  // Fixed wall
  ctx.fillStyle = '#475569';
  ctx.fillRect(36, 86, 14, 130);

  const rodH = Math.max(16, Math.min(44, 12 + A_mm2 * 0.16));
  const rodY = 151 - rodH / 2;
  const baseW = 55 + L0 * 34;
  // Visual exaggeration for small strain so student sees stretch clearly
  const stretchPx = Math.min(95, Math.max(4, Math.sqrt(dL_mm) * 9));

  // Original L0 bar
  ctx.fillStyle = mat.color;
  ctx.fillRect(50, rodY, baseW, rodH);
  // Stretched delta L segment
  ctx.fillStyle = 'rgba(248, 113, 113, 0.75)';
  ctx.fillRect(50 + baseW, rodY, stretchPx, rodH);
  ctx.strokeStyle = '#fde68a'; ctx.setLineDash([3, 2]); ctx.lineWidth = 1.4;
  ctx.strokeRect(50 + baseW, rodY, stretchPx, rodH);
  ctx.setLineDash([]);

  // Force arrow F
  const endX = 50 + baseW + stretchPx;
  ctx.strokeStyle = '#f87171'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(endX, 151); ctx.lineTo(endX + 46, 151); ctx.stroke();
  ctx.fillStyle = '#f87171';
  ctx.beginPath(); ctx.moveTo(endX + 52, 151); ctx.lineTo(endX + 42, 145); ctx.lineTo(endX + 42, 157); ctx.closePath(); ctx.fill();
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText(`F = ${F_kN} kN`, endX + 8, 136);

  // Dimension markers
  ctx.fillStyle = '#93c5fd'; ctx.font = '11.5px sans-serif';
  ctx.fillText(`L₀ = ${L0.toFixed(1)} m`, 50 + baseW / 2 - 24, rodY + rodH + 22);
  ctx.fillStyle = '#fca5a5';
  ctx.fillText(`+ΔL = ${dL_mm.toFixed(3)} mm`, 50 + baseW, rodY - 10);

  // Right: Stress-Strain linear graph
  const gx = 415, gy = 264, gw = 270, gh = 195;
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();

  ctx.fillStyle = '#cbd5e1'; ctx.font = '600 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('กราฟความเค้น (σ) – ความเครียด (ε)', gx + 12, gy - gh - 12);
  ctx.fillText('ε (×10⁻³)', gx + gw - 46, gy + 24);
  ctx.fillText('σ (MPa)', gx - 50, gy - gh + 10);

  // Draw slope line scaled to current material
  const maxStressMPa = 2000;
  const maxStrainM = 0.08;
  const endStress = Math.min(maxStressMPa, (mat.Y_GPa * 1000) * maxStrainM);
  const endStrain = endStress / (mat.Y_GPa * 1000);

  ctx.strokeStyle = mat.color; ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(gx, gy);
  ctx.lineTo(gx + (endStrain / maxStrainM) * gw, gy - (endStress / maxStressMPa) * gh);
  ctx.stroke();

  const curStressMPa = stress / 1e6;
  const px = gx + Math.min(1, strain / maxStrainM) * gw;
  const py = gy - Math.min(1, curStressMPa / maxStressMPa) * gh;
  ctx.fillStyle = '#f87171';
  ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fde68a'; ctx.font = 'bold 11px sans-serif';
  ctx.fillText(`(${(strain * 1000).toFixed(2)}×10⁻³, ${curStressMPa.toFixed(0)} MPa)`, Math.min(px + 8, 540), Math.max(py - 8, 72));

  reading.innerHTML = `
    <div>• ความเค้น σ = <span class="highlight">${curStressMPa.toFixed(1)} MPa</span> (${stress.toExponential(2)} Pa) &nbsp;|&nbsp; ความเครียด ε = <span class="highlight">${strain.toExponential(2)}</span> &nbsp;|&nbsp; ระยะยืด Δ<var>L</var> = <span class="highlight">${dL_mm.toFixed(3)} mm</span></div>
    <div class="sub">มอดุลัสของยัง Y = ${mat.Y_GPa} GPa (${mat.Y_GPa}×10⁹ Pa) • พลังงานศักย์ยืดหยุ่นสะสม E_p = ½FΔL = ${Ep.toFixed(2)} J</div>
  `;
}

// ---------- MODE 2: U-TUBE MANOMETER ----------
function drawFluidUtube(ctx, W, H, reading) {
  const rho2 = parseFloat(document.getElementById('sliderUtRho2').value);
  const h2_cm = parseFloat(document.getElementById('sliderUtH2').value);
  const rho1 = 1000; // water kg/m^3
  const g = 9.8;

  document.getElementById('lblUtRho2').textContent = rho2.toFixed(0);
  document.getElementById('lblUtH2').textContent = h2_cm.toFixed(0);

  // Equilibrium at interface: rho1 * g * h1 = rho2 * g * h2 => h1 = h2 * (rho2 / rho1)
  const h1_cm = h2_cm * (rho2 / rho1);
  const Pg_interface = rho2 * g * (h2_cm / 100); // Pa

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('สมดุลของเหลว 2 ชนิดในหลอดรูปตัวยู (ปลายเปิดทั้งสองข้าง)', 26, 28);

  // Draw U-tube on left
  const lx = 110, rx = 250, botY = 272, refY = 212;
  const pxPerCm = 4.2;
  const h1Px = Math.min(148, h1_cm * pxPerCm);
  const h2Px = Math.min(148, h2_cm * pxPerCm);

  // Water (liquid 1) in left arm & bottom
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 22; ctx.lineCap = 'butt';
  ctx.beginPath();
  ctx.moveTo(lx, refY - h1Px);
  ctx.lineTo(lx, botY - 22);
  ctx.quadraticCurveTo(lx, botY, lx + 24, botY);
  ctx.lineTo(rx - 24, botY);
  ctx.quadraticCurveTo(rx, botY, rx, botY - 22);
  ctx.lineTo(rx, refY);
  ctx.stroke();

  // Liquid 2 in right arm above refY
  ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.moveTo(rx, refY);
  ctx.lineTo(rx, refY - h2Px);
  ctx.stroke();

  // Glass walls
  ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(lx - 12, 54); ctx.lineTo(lx - 12, botY - 22);
  ctx.quadraticCurveTo(lx - 12, botY + 12, lx + 24, botY + 12);
  ctx.lineTo(rx - 24, botY + 12);
  ctx.quadraticCurveTo(rx + 12, botY + 12, rx + 12, botY - 22);
  ctx.lineTo(rx + 12, 54);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(lx + 12, 54); ctx.lineTo(lx + 12, botY - 22);
  ctx.quadraticCurveTo(lx + 12, botY - 12, lx + 24, botY - 12);
  ctx.lineTo(rx - 24, botY - 12);
  ctx.quadraticCurveTo(rx - 12, botY - 12, rx - 12, botY - 22);
  ctx.lineTo(rx - 12, 54);
  ctx.stroke();

  // Reference interface line
  ctx.strokeStyle = '#f87171'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(64, refY); ctx.lineTo(304, refY); ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('ระดับอ้างอิง (P_ซ้าย = P_ขวา)', 266, refY + 16);

  // Height annotations
  ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 11.5px sans-serif';
  ctx.fillText(`h₁ = ${h1_cm.toFixed(1)} cm`, 34, refY - h1Px / 2);
  ctx.fillStyle = '#fde68a';
  ctx.fillText(`h₂ = ${h2_cm.toFixed(0)} cm`, 270, refY - h2Px / 2);

  // Right explanation card
  ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.4;
  drawRoundedRect(ctx, 392, 52, 302, 224, 10);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 13px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('หลักการคำนวณความดันในหลอดรูปตัวยู', 410, 82);

  ctx.fillStyle = '#38bdf8'; ctx.font = '12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`ฝั่งซ้าย (น้ำ): ρ₁ = 1,000 kg/m³, h₁ = ${h1_cm.toFixed(1)} cm`, 410, 114);

  ctx.fillStyle = '#fbbf24';
  ctx.fillText(`ฝั่งขวา: ρ₂ = ${rho2} kg/m³, h₂ = ${h2_cm} cm`, 410, 142);

  ctx.fillStyle = '#34d399'; ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`P_เกจ ที่ระดับรอยต่อ = ${Pg_interface.toFixed(0)} Pa`, 410, 176);

  ctx.fillStyle = '#cbd5e1'; ctx.font = '11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`สมการ: P₀ + ρ₁gh₁ = P₀ + ρ₂gh₂`, 410, 208);
  ctx.fillText(`จะได้: h₁ = (ρ₂/ρ₁)h₂ = ${(rho2 / rho1).toFixed(2)} × ${h2_cm} = ${h1_cm.toFixed(1)} cm`, 410, 232);

  reading.innerHTML = `
    <div>• ความสูงลำน้ำฝั่งซ้าย (<var>h</var>₁) = <span class="highlight">${h1_cm.toFixed(1)} cm</span> &nbsp;|&nbsp; ความดันเกจที่ระดับรอยต่อ = <span class="highlight">${Pg_interface.toFixed(0)} Pa</span></div>
    <div class="sub">ตรวจสมดุล: ρ₁h₁ = 1000 × ${h1_cm.toFixed(1)} = ${(1000 * h1_cm).toFixed(0)}  |  ρ₂h₂ = ${rho2} × ${h2_cm} = ${(rho2 * h2_cm).toFixed(0)} (เท่ากันทุกค่า!)</div>
  `;
}

// ---------- MODE 3: BUOYANCY (ARCHIMEDES' PRINCIPLE) ----------
function drawFluidBuoy(ctx, W, H, reading) {
  const rhoObj = parseFloat(document.getElementById('sliderByRhoObj').value);
  const rhoFl = parseFloat(document.getElementById('sliderByRhoFl').value);
  const V_L = parseFloat(document.getElementById('sliderByVol').value);
  const g = 9.8;

  document.getElementById('lblByRhoObj').textContent = rhoObj.toFixed(0);
  document.getElementById('lblByRhoFl').textContent = rhoFl.toFixed(0);
  document.getElementById('lblByVol').textContent = V_L.toFixed(0);

  const V_m3 = V_L * 1e-3;
  const mass = rhoObj * V_m3;
  const weight = mass * g;

  const subRatio = Math.min(1, rhoObj / rhoFl);
  const V_sub_L = V_L * subRatio;
  const FB = rhoFl * (V_sub_L * 1e-3) * g;
  const N_force = Math.max(0, weight - FB);

  let stateText = '', stateCol = '#34d399';
  if (rhoObj < rhoFl) {
    stateText = `ลอยนิ่ง (จม ${(subRatio * 100).toFixed(1)}%)`;
    stateCol = '#34d399';
  } else if (rhoObj === rhoFl) {
    stateText = 'ลอยปริ่มน้ำ (จม 100%, N = 0)';
    stateCol = '#38bdf8';
  } else {
    stateText = 'จมถึงก้นภาชนะ (F_B + N = mg)';
    stateCol = '#f87171';
  }

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('หลักของอาร์คิมีดีส: แรงพยุง F_B = ρ_เหลว V_จม g', 26, 28);

  // Beaker
  const bx = 76, by = 66, bw = 220, bh = 216;
  const waterTop = by + 56;
  const waterH = bh - 56;

  // Water fill
  ctx.fillStyle = 'rgba(14, 165, 233, 0.35)';
  ctx.fillRect(bx + 3, waterTop, bw - 6, waterH - 3);
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(bx + 3, waterTop); ctx.lineTo(bx + bw - 3, waterTop); ctx.stroke();

  // Object block
  const objW = 76, objH = 76;
  const objX = bx + (bw - objW) / 2;
  let objY;
  if (rhoObj < rhoFl) {
    objY = waterTop - (1 - subRatio) * objH;
  } else if (rhoObj === rhoFl) {
    objY = waterTop + 14;
  } else {
    objY = by + bh - objH - 3;
  }

  ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 2;
  ctx.fillRect(objX, objY, objW, objH);

  // Force vectors on object
  const cx = objX + objW / 2, cy = objY + objH / 2;
  // mg downward
  const mgLen = Math.min(75, Math.max(24, weight * 0.32));
  ctx.strokeStyle = '#f87171'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy + mgLen); ctx.stroke();
  ctx.fillStyle = '#f87171';
  ctx.beginPath(); ctx.moveTo(cx, cy + mgLen + 6); ctx.lineTo(cx - 5, cy + mgLen - 4); ctx.lineTo(cx + 5, cy + mgLen - 4); ctx.closePath(); ctx.fill();
  ctx.font = 'bold 11.5px sans-serif';
  ctx.fillText(`mg = ${weight.toFixed(1)} N`, cx + 10, cy + mgLen);

  // F_B upward
  const fbLen = Math.min(75, Math.max(24, FB * 0.32));
  const fbX = N_force > 0 ? cx - 14 : cx;
  ctx.strokeStyle = '#34d399'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(fbX, cy); ctx.lineTo(fbX, cy - fbLen); ctx.stroke();
  ctx.fillStyle = '#34d399';
  ctx.beginPath(); ctx.moveTo(fbX, cy - fbLen - 6); ctx.lineTo(fbX - 5, cy - fbLen + 4); ctx.lineTo(fbX + 5, cy - fbLen + 4); ctx.closePath(); ctx.fill();
  ctx.fillText(`F_B = ${FB.toFixed(1)} N`, fbX - 78, cy - fbLen);

  // Normal force N if sunk
  if (N_force > 0) {
    const nLen = Math.min(60, Math.max(18, N_force * 0.32));
    const nx = cx + 14;
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(nx, objY + objH); ctx.lineTo(nx, objY + objH - nLen); ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.moveTo(nx, objY + objH - nLen - 6); ctx.lineTo(nx - 5, objY + objH - nLen + 4); ctx.lineTo(nx + 5, objY + objH - nLen + 4); ctx.closePath(); ctx.fill();
    ctx.fillText(`N = ${N_force.toFixed(1)} N`, nx + 8, objY + objH - nLen);
  }

  // Beaker wall
  ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by);
  ctx.stroke();

  // Right summary card
  ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.4;
  drawRoundedRect(ctx, 356, 52, 338, 226, 10);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = stateCol; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`สถานะ: ${stateText}`, 374, 82);

  ctx.fillStyle = '#f8fafc'; ctx.font = '12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`มวลวัตถุ m = ρ_วัตถุ V = ${mass.toFixed(2)} kg (mg = ${weight.toFixed(1)} N)`, 374, 114);
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(`ปริมาตรส่วนที่จม V_จม = ${V_sub_L.toFixed(2)} L (จากทั้งหมด ${V_L} L)`, 374, 142);
  ctx.fillStyle = '#34d399'; ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`แรงพยุง F_B = ρ_เหลว V_จม g = ${FB.toFixed(1)} N`, 374, 172);
  ctx.fillStyle = '#fde68a'; ctx.font = '12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`แรงปฏิกิริยาก้นภาชนะ N = ${N_force.toFixed(1)} N`, 374, 200);
  ctx.fillStyle = '#94a3b8'; ctx.font = '11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`ตรวจสมดุลแนวดิ่ง: F_B + N = ${(FB + N_force).toFixed(1)} N = mg`, 374, 234);

  reading.innerHTML = `
    <div>• แรงพยุง <var>F</var><sub>B</sub> = <span class="highlight">${FB.toFixed(1)} N</span> &nbsp;|&nbsp; น้ำหนักวัตถุ <var>mg</var> = <span class="highlight">${weight.toFixed(1)} N</span> &nbsp;|&nbsp; แรงที่ก้นภาชนะ <var>N</var> = <span class="highlight">${N_force.toFixed(1)} N</span></div>
    <div class="sub">ปริมาตรจม = ${V_sub_L.toFixed(2)} L (${(subRatio * 100).toFixed(1)}%) • สังเกตว่าเมื่อ ρ_วัตถุ &lt; ρ_เหลว ค่า F_B จะปรับเท่ากับ mg อัตโนมัติโดยเปลี่ยนสัดส่วนปริมาตรที่จม</div>
  `;
}

// ---------- MODE 4: CONTINUITY & BERNOULLI'S EQUATION ----------
function drawFluidBern(ctx, W, H, reading) {
  const A1_cm2 = parseFloat(document.getElementById('sliderBnA1').value);
  const A2_cm2 = parseFloat(document.getElementById('sliderBnA2').value);
  const v1 = parseFloat(document.getElementById('sliderBnV1').value);
  const P1_kPa = parseFloat(document.getElementById('sliderBnP1').value);
  const rho = 1000; // water kg/m^3

  document.getElementById('lblBnA1').textContent = A1_cm2.toFixed(0);
  document.getElementById('lblBnA2').textContent = A2_cm2.toFixed(0);
  document.getElementById('lblBnV1').textContent = v1.toFixed(1);
  document.getElementById('lblBnP1').textContent = P1_kPa.toFixed(0);

  // Continuity: A1 v1 = A2 v2
  const v2 = v1 * (A1_cm2 / A2_cm2);
  const Q_m3s = (A1_cm2 * 1e-4) * v1;
  const Q_Ls = Q_m3s * 1000;

  // Bernoulli (horizontal pipe y1 = y2): P1 + 0.5 rho v1^2 = P2 + 0.5 rho v2^2
  const P1_Pa = P1_kPa * 1000;
  const P2_Pa = P1_Pa + 0.5 * rho * (v1 * v1 - v2 * v2);
  const P2_kPa = P2_Pa / 1000;
  const dP_kPa = P1_kPa - P2_kPa;

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('สมการความต่อเนื่อง (A₁v₁ = A₂v₂) และสมการแบร์นูลลี (ท่อแนวระดับ)', 26, 28);

  // Draw Venturi pipe with two vertical pressure standpipes
  const midY = 232;
  const h1Pipe = 26 + A1_cm2 * 0.72;
  const h2Pipe = 22 + A2_cm2 * 0.72;

  // Pipe interior
  ctx.fillStyle = 'rgba(14, 165, 233, 0.32)';
  ctx.beginPath();
  ctx.moveTo(46, midY - h1Pipe / 2);
  ctx.lineTo(220, midY - h1Pipe / 2);
  ctx.lineTo(300, midY - h2Pipe / 2);
  ctx.lineTo(440, midY - h2Pipe / 2);
  ctx.lineTo(520, midY - h1Pipe / 2);
  ctx.lineTo(674, midY - h1Pipe / 2);
  ctx.lineTo(674, midY + h1Pipe / 2);
  ctx.lineTo(520, midY + h1Pipe / 2);
  ctx.lineTo(440, midY + h2Pipe / 2);
  ctx.lineTo(300, midY + h2Pipe / 2);
  ctx.lineTo(220, midY + h1Pipe / 2);
  ctx.lineTo(46, midY + h1Pipe / 2);
  ctx.closePath();
  ctx.fill();

  // Pipe walls
  ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(46, midY - h1Pipe / 2); ctx.lineTo(220, midY - h1Pipe / 2);
  ctx.lineTo(300, midY - h2Pipe / 2); ctx.lineTo(440, midY - h2Pipe / 2);
  ctx.lineTo(520, midY - h1Pipe / 2); ctx.lineTo(674, midY - h1Pipe / 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(46, midY + h1Pipe / 2); ctx.lineTo(220, midY + h1Pipe / 2);
  ctx.lineTo(300, midY + h2Pipe / 2); ctx.lineTo(440, midY + h2Pipe / 2);
  ctx.lineTo(520, midY + h1Pipe / 2); ctx.lineTo(674, midY + h1Pipe / 2);
  ctx.stroke();

  // Standpipe 1 (at x = 135) & Standpipe 2 (at x = 370) showing pressure head P/(rho g)
  const sp1X = 135, sp2X = 370;
  const topY = 56;
  const col1H = Math.max(12, Math.min(115, (P1_kPa / 42) * 110));
  const col2H = Math.max(6, Math.min(115, (Math.max(0, P2_kPa) / 42) * 110));

  // Standpipe 1 water & tube
  const sp1Base = midY - h1Pipe / 2;
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(sp1X - 8, sp1Base - col1H, 16, col1H);
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.8;
  ctx.strokeRect(sp1X - 8, topY, 16, sp1Base - topY);
  ctx.fillStyle = '#fde68a'; ctx.font = 'bold 11.5px sans-serif';
  ctx.fillText(`P₁ = ${P1_kPa.toFixed(1)} kPa`, sp1X + 14, sp1Base - col1H + 6);

  // Standpipe 2 water & tube
  const sp2Base = midY - h2Pipe / 2;
  ctx.fillStyle = P2_kPa >= 0 ? '#38bdf8' : '#f87171';
  ctx.fillRect(sp2X - 8, sp2Base - col2H, 16, col2H);
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.8;
  ctx.strokeRect(sp2X - 8, topY, 16, sp2Base - topY);
  ctx.fillStyle = P2_kPa >= 0 ? '#fde68a' : '#fca5a5'; ctx.font = 'bold 11.5px sans-serif';
  ctx.fillText(`P₂ = ${P2_kPa.toFixed(1)} kPa`, sp2X + 14, sp2Base - col2H + 6);

  // Velocity vectors inside pipe
  ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.8;
  ctx.beginPath(); ctx.moveTo(85, midY); ctx.lineTo(155, midY); ctx.stroke();
  ctx.fillStyle = '#34d399';
  ctx.beginPath(); ctx.moveTo(161, midY); ctx.lineTo(151, midY - 5); ctx.lineTo(151, midY + 5); ctx.closePath(); ctx.fill();
  ctx.font = 'bold 11.5px sans-serif';
  ctx.fillText(`v₁ = ${v1.toFixed(1)} m/s`, 92, midY + 18);

  ctx.strokeStyle = '#f87171'; ctx.lineWidth = 3.2;
  ctx.beginPath(); ctx.moveTo(320, midY); ctx.lineTo(415, midY); ctx.stroke();
  ctx.fillStyle = '#f87171';
  ctx.beginPath(); ctx.moveTo(421, midY); ctx.lineTo(411, midY - 5); ctx.lineTo(411, midY + 5); ctx.closePath(); ctx.fill();
  ctx.fillText(`v₂ = ${v2.toFixed(2)} m/s`, 332, midY + 18);

  reading.innerHTML = `
    <div>• อัตราเร็วท่อแคบ (<var>v</var>₂) = <span class="highlight">${v2.toFixed(2)} m/s</span> &nbsp;|&nbsp; ความดันเกจท่อแคบ (<var>P</var>₂) = <span class="highlight">${P2_kPa.toFixed(2)} kPa</span> &nbsp;|&nbsp; ความต่างความดัน (Δ<var>P</var>) = <span class="highlight">${dP_kPa.toFixed(2)} kPa</span></div>
    <div class="sub">อัตราการไหล Q = A₁v₁ = A₂v₂ = ${Q_Ls.toFixed(2)} L/s (${Q_m3s.toExponential(2)} m³/s) • สังเกตว่าเมื่อคอคอดเล็กลง ความเร็ว v₂ พุ่งสูงขึ้นทำให้ระดับน้ำในหลอดวัดความดัน P₂ ลดต่ำลงทันที</div>
  `;
}


// ==================== CHAPTER 18: ELECTROMAGNETIC WAVES (6 STANDARD CASES - IPST) ====================
function buildCh18Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c18Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c18Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c18Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c18Amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#d97706"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'blue',
      title: 'โครงสร้างคลื่นแม่เหล็กไฟฟ้า (E ⊥ B ⊥ c และเฟสตรงกัน)',
      svg: `
        <!-- Propagation axis c -->
        <line x1="30" y1="98" x2="328" y2="98" stroke="#0f766e" stroke-width="2" marker-end="url(#c18Green)"/>
        <text x="334" y="102" font-size="11" font-weight="700" fill="#0f766e">c</text>

        <!-- Vertical E wave (red) -->
        <path d="M40 98 Q75 26 110 98 T180 98 T250 98 T316 98" fill="none" stroke="#dc2626" stroke-width="2.5"/>
        <line x1="75" y1="98" x2="75" y2="48" stroke="#dc2626" stroke-width="1.8" marker-end="url(#c18Red)"/>
        <line x1="215" y1="98" x2="215" y2="48" stroke="#dc2626" stroke-width="1.8" marker-end="url(#c18Red)"/>
        <line x1="145" y1="98" x2="145" y2="148" stroke="#dc2626" stroke-width="1.8" marker-end="url(#c18Red)"/>
        <text x="75" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">E (แนวดิ่ง)</text>

        <!-- Horizontal skewed B wave (blue) -->
        <path d="M40 98 Q85 134 110 98 Q135 62 180 98 Q225 134 250 98 Q275 62 316 98" fill="none" stroke="#1d4ed8" stroke-width="2.2" stroke-dasharray="5 3"/>
        <line x1="75" y1="98" x2="92" y2="120" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#c18Blue)"/>
        <line x1="215" y1="98" x2="232" y2="120" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#c18Blue)"/>
        <text x="108" y="136" font-size="10.5" font-weight="700" fill="#1d4ed8">B (แนวราบ)</text>

        <!-- Wavelength bracket -->
        <line x1="75" y1="162" x2="215" y2="162" stroke="#334155" stroke-width="1.5"/>
        <line x1="75" y1="156" x2="75" y2="168" stroke="#334155" stroke-width="1.5"/>
        <line x1="215" y1="156" x2="215" y2="168" stroke="#334155" stroke-width="1.5"/>
        <text x="145" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">1 ความยาวคลื่น (λ)</text>
      `,
      eq: `<span class="eq-line"><span style="color:#fca5a5;"><strong>E</strong></span> ⊥ <span style="color:#93c5fd;"><strong>B</strong></span> ⊥ <span style="color:#34d399;"><strong>c</strong></span> &nbsp;|&nbsp; <var>c</var> = <var>f</var>λ = 3×10⁸ m/s &nbsp;|&nbsp; ${fracHTML('<var>E</var>', '<var>B</var>')} = <var>c</var></span><span class="eq-line">สนาม <strong>E</strong> และ <strong>B</strong> เปลี่ยนแปลงพร้อมกัน (เฟสตรงกัน) เคลื่อนที่โดยไม่อาศัยตัวกลาง</span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'green',
      title: 'การแผ่คลื่นจากสายอากาศไดโพล (ประจุสั่นด้วยความเร่ง)',
      svg: `
        <!-- Dipole rod -->
        <rect x="174" y="34" width="12" height="50" rx="3" fill="#dc2626"/>
        <rect x="174" y="102" width="12" height="50" rx="3" fill="#1d4ed8"/>
        <circle cx="180" cy="93" r="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="180" y="96.5" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">AC</text>

        <!-- No radiation along axis -->
        <text x="180" y="20" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">✖ ไม่แผ่คลื่นตามแนวแกนเสา</text>
        <text x="180" y="172" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">✖ ไม่แผ่คลื่นตามแนวแกนเสา</text>

        <!-- Strong radiation perpendicular -->
        <path d="M206 60 Q232 93 206 126" fill="none" stroke="#0f766e" stroke-width="2.2"/>
        <path d="M236 46 Q274 93 236 140" fill="none" stroke="#0f766e" stroke-width="2.2"/>
        <path d="M270 36 Q318 93 270 150" fill="none" stroke="#0f766e" stroke-width="2"/>
        <line x1="202" y1="93" x2="328" y2="93" stroke="#0f766e" stroke-width="2.2" marker-end="url(#c18Green)"/>
        <text x="275" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">แผ่แรงสุด (ตั้งฉาก)</text>

        <path d="M154 60 Q128 93 154 126" fill="none" stroke="#0f766e" stroke-width="2.2"/>
        <path d="M124 46 Q86 93 124 140" fill="none" stroke="#0f766e" stroke-width="2.2"/>
        <path d="M90 36 Q42 93 90 150" fill="none" stroke="#0f766e" stroke-width="2"/>
        <line x1="158" y1="93" x2="32" y2="93" stroke="#0f766e" stroke-width="2.2" marker-end="url(#c18Green)"/>
        <text x="86" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">แผ่แรงสุด (ตั้งฉาก)</text>
      `,
      eq: `<span class="eq-line">คลื่นแม่เหล็กไฟฟ้าเกิดจาก <span style="color:#fbbf24;">ประจุไฟฟ้าที่เคลื่อนที่ด้วยความเร่ง</span> (เช่น อิเล็กตรอนสั่นในเสาอากาศ)</span><span class="eq-line">ความเข้มสูงสุดในแนว <span style="color:#34d399;">ตั้งฉากกับเสาอากาศ</span> และเป็นศูนย์ตามแนวแกนเสา</span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'amber',
      title: 'แถบสเปกตรัมคลื่นแม่เหล็กไฟฟ้า 7 ช่วง (สสวท.)',
      svg: `
        <!-- Direction arrows -->
        <line x1="26" y1="24" x2="334" y2="24" stroke="#dc2626" stroke-width="2" marker-end="url(#c18Red)"/>
        <text x="180" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">ความถี่ f และพลังงานสูงขึ้น →  (ความยาวคลื่น λ สั้นลง)</text>

        <!-- 7 blocks -->
        <rect x="20" y="38" width="46" height="58" rx="4" fill="#dbeafe" stroke="#1d4ed8"/>
        <rect x="68" y="38" width="46" height="58" rx="4" fill="#cffafe" stroke="#0891b2"/>
        <rect x="116" y="38" width="46" height="58" rx="4" fill="#fee2e2" stroke="#dc2626"/>
        <rect x="164" y="38" width="32" height="58" rx="4" fill="#fef08a" stroke="#ca8a04"/>
        <rect x="198" y="38" width="46" height="58" rx="4" fill="#ede9fe" stroke="#7c3aed"/>
        <rect x="246" y="38" width="46" height="58" rx="4" fill="#e0e7ff" stroke="#4338ca"/>
        <rect x="294" y="38" width="46" height="58" rx="4" fill="#fce7f3" stroke="#be185d"/>

        <text x="43" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">วิทยุ</text>
        <text x="43" y="78" text-anchor="middle" font-size="8" fill="#1e40af">Radio</text>
        <text x="91" y="64" text-anchor="middle" font-size="8.5" font-weight="700" fill="#155e75">ไมโครเวฟ</text>
        <text x="91" y="78" text-anchor="middle" font-size="8" fill="#0e7490">Micro</text>
        <text x="139" y="64" text-anchor="middle" font-size="8.5" font-weight="700" fill="#991b1b">อินฟราเรด</text>
        <text x="139" y="78" text-anchor="middle" font-size="8" fill="#b91c1c">IR</text>
        <text x="180" y="64" text-anchor="middle" font-size="8.5" font-weight="700" fill="#854d0e">แสง</text>
        <text x="180" y="78" text-anchor="middle" font-size="7.5" fill="#a16207">Vis</text>
        <text x="221" y="64" text-anchor="middle" font-size="8.5" font-weight="700" fill="#5b21b6">UV</text>
        <text x="221" y="78" text-anchor="middle" font-size="7.5" fill="#6d28d9">เหนือม่วง</text>
        <text x="269" y="64" text-anchor="middle" font-size="8.5" font-weight="700" fill="#3730a3">เอกซ์</text>
        <text x="269" y="78" text-anchor="middle" font-size="8" fill="#4338ca">X-ray</text>
        <text x="317" y="64" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9d174d">แกมมา</text>
        <text x="317" y="78" text-anchor="middle" font-size="8" fill="#be185d">Gamma</text>

        <!-- Visible zoom bar -->
        <line x1="164" y1="96" x2="90" y2="122" stroke="#ca8a04" stroke-dasharray="3 2"/>
        <line x1="196" y1="96" x2="270" y2="122" stroke="#ca8a04" stroke-dasharray="3 2"/>
        <rect x="90" y="122" width="30" height="22" fill="#ef4444"/>
        <rect x="120" y="122" width="30" height="22" fill="#f97316"/>
        <rect x="150" y="122" width="30" height="22" fill="#eab308"/>
        <rect x="180" y="122" width="30" height="22" fill="#22c55e"/>
        <rect x="210" y="122" width="30" height="22" fill="#3b82f6"/>
        <rect x="240" y="122" width="30" height="22" fill="#8b5cf6"/>
        <text x="92" y="160" font-size="9" font-weight="700" fill="#dc2626">แดง ~700 nm</text>
        <text x="268" y="160" text-anchor="end" font-size="9" font-weight="700" fill="#7c3aed">ม่วง ~400 nm</text>
      `,
      eq: `<span class="eq-line">ทุกช่วงสเปกตรัมเดินทางในสุญญากาศด้วย <span style="color:#38bdf8;"><var>c</var> = 3×10⁸ m/s</span> เท่ากัน</span><span class="eq-line">ต่างกันที่ความถี่ <var>f</var> และความยาวคลื่น λ (แสงแดง λ ยาวกว่าแสงม่วง แต่ <var>f</var> ต่ำกว่า)</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'blue',
      title: 'แผ่นโพลารอยด์ & กฎของมาลุส (Malus’s Law)',
      svg: `
        <!-- Unpolarized ray -->
        <line x1="18" y1="92" x2="88" y2="92" stroke="#d97706" stroke-width="2.8"/>
        <circle cx="46" cy="92" r="14" fill="none" stroke="#d97706" stroke-width="1.5"/>
        <line x1="46" y1="76" x2="46" y2="108" stroke="#d97706" stroke-width="1.5"/>
        <line x1="30" y1="92" x2="62" y2="92" stroke="#d97706" stroke-width="1.5"/>
        <text x="46" y="126" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">ไม่โพลาไรส์ (I₀)</text>

        <!-- Plate 1 (Polarizer, vertical) -->
        <rect x="90" y="42" width="22" height="100" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="101" y1="52" x2="101" y2="132" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="4 2"/>
        <text x="101" y="34" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">แผ่นที่ 1</text>

        <!-- Polarized beam I1 -->
        <line x1="112" y1="92" x2="210" y2="92" stroke="#dc2626" stroke-width="2.4"/>
        <line x1="158" y1="74" x2="158" y2="110" stroke="#dc2626" stroke-width="2"/>
        <text x="158" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">I₁ = ½I₀</text>

        <!-- Plate 2 (Analyzer, angle theta) -->
        <rect x="212" y="42" width="22" height="100" rx="4" fill="#dcfce7" stroke="#0f766e" stroke-width="2"/>
        <line x1="215" y1="68" x2="231" y2="116" stroke="#0f766e" stroke-width="2"/>
        <text x="223" y="34" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">แผ่นที่ 2 (มุม θ)</text>

        <!-- Output beam I2 -->
        <line x1="234" y1="92" x2="334" y2="92" stroke="#0f766e" stroke-width="2.2" marker-end="url(#c18Green)"/>
        <text x="288" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">I₂ = I₁ cos²θ</text>
        <text x="180" y="166" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">ถ้า θ = 90° (ตั้งฉาก) → I₂ = 0 (แสงผ่านไม่ได้)</text>
      `,
      eq: `<span class="eq-line">แผ่นแรก: <span style="color:#fca5a5;"><var>I</var>₁ = ${fracHTML('1', '2')}<var>I</var>₀</span> &nbsp;|&nbsp; แผ่นวิเคราะห์ (มาลุส): <span style="color:#34d399;"><var>I</var>₂ = <var>I</var>₁ cos²θ</span></span><span class="eq-line">หากสอดแผ่นกลางมุม 45° ระหว่างแผ่นตั้งฉาก 2 แผ่น → <var>I</var>₃ = (½<var>I</var>₀)(cos²45°)² = ⅛<var>I</var>₀</span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: 'red',
      title: 'โพลาไรเซชันจากการสะท้อน & มุมบรูว์สเตอร์ (θ_p)',
      svg: `
        <!-- Medium 2 block -->
        <rect x="24" y="102" width="312" height="66" fill="#dbeafe" stroke="#93c5fd"/>
        <line x1="24" y1="102" x2="336" y2="102" stroke="#1d4ed8" stroke-width="2"/>
        <text x="40" y="94" font-size="9.5" font-weight="700" fill="#334155">อากาศ (n₁ = 1)</text>
        <text x="40" y="120" font-size="9.5" font-weight="700" fill="#1d4ed8">ตัวกลาง (n₂)</text>

        <!-- Normal line -->
        <line x1="180" y1="22" x2="180" y2="164" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.5"/>

        <!-- Incident ray (unpolarized) -->
        <line x1="78" y1="34" x2="180" y2="102" stroke="#d97706" stroke-width="2.4" marker-end="url(#c18Amber)"/>
        <text x="150" y="64" font-size="9.5" font-weight="700" fill="#b45309">θ_p</text>

        <!-- Reflected ray (100% polarized parallel to surface -> dots) -->
        <line x1="180" y1="102" x2="282" y2="34" stroke="#dc2626" stroke-width="2.5" marker-end="url(#c18Red)"/>
        <circle cx="218" cy="77" r="3.5" fill="#dc2626"/>
        <circle cx="246" cy="58" r="3.5" fill="#dc2626"/>
        <text x="280" y="26" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">โพลาไรส์สมบูรณ์ (• ขนานผิว)</text>

        <!-- Refracted ray (perpendicular to reflected!) -->
        <line x1="180" y1="102" x2="224" y2="164" stroke="#0f766e" stroke-width="2.2" marker-end="url(#c18Green)"/>
        <text x="196" y="150" font-size="9.5" font-weight="700" fill="#0f766e">θ_r</text>

        <!-- 90 degree symbol -->
        <path d="M198 90 L208 104 L194 114" fill="none" stroke="#dc2626" stroke-width="1.6"/>
        <text x="228" y="118" font-size="9.5" font-weight="700" fill="#dc2626">90°</text>
      `,
      eq: `<span class="eq-line">เงื่อนไขมุมบรูว์สเตอร์: <span style="color:#fca5a5;">θ<sub>p</sub> + θ<sub>r</sub> = 90°</span> ⇒ <span style="color:#fbbf24;">tan θ<sub>p</sub> = ${fracHTML('<var>n</var>₂', '<var>n</var>₁')}</span></span><span class="eq-line">แสงสะท้อนมีสนาม <strong>E</strong> ขนานกับผิวสะท้อน (จึงใช้แว่นกันแดดโพลารอยด์แนวดิ่งตัดแสงจ้าได้)</span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: 'green',
      title: 'การผสมคลื่น AM vs FM & ชั้นบรรยากาศไอโอโนสเฟียร์',
      svg: `
        <!-- Left: AM vs FM waveforms -->
        <text x="90" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">AM (เปลี่ยนแอมพลิจูด)</text>
        <path d="M22 52 Q30 34 38 52 T54 52 T70 52 T86 52 T102 52 T118 52 T134 52 T150 52" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>
        <path d="M22 40 Q54 28 86 44 Q118 28 150 40" fill="none" stroke="#93c5fd" stroke-dasharray="3 2" stroke-width="1.3"/>

        <text x="90" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">FM (เปลี่ยนความถี่)</text>
        <path d="M22 126 Q28 106 34 126 T46 126 T58 126 Q68 106 78 126 T98 126 Q104 106 110 126 T122 126 T134 126 Q142 106 150 126" fill="none" stroke="#0f766e" stroke-width="2"/>
        <text x="90" y="160" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">FM แอมพลิจูดคงที่ → ทนรบกวนกว่า</text>

        <!-- Divider -->
        <line x1="176" y1="14" x2="176" y2="170" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>

        <!-- Right: Ionosphere -->
        <path d="M188 46 Q268 24 348 46" fill="none" stroke="#7c3aed" stroke-width="5" opacity="0.35"/>
        <text x="268" y="32" text-anchor="middle" font-size="9" font-weight="700" fill="#6d28d9">ชั้นไอโอโนสเฟียร์</text>
        <path d="M190 154 Q268 128 346 154" fill="#dcfce7" stroke="#0f766e" stroke-width="1.8"/>

        <!-- AM bounces -->
        <polyline points="204,146 266,44 330,146" fill="none" stroke="#1d4ed8" stroke-width="2" marker-end="url(#c18Blue)"/>
        <text x="280" y="96" font-size="9" font-weight="700" fill="#1d4ed8">AM สะท้อน</text>

        <!-- FM/Microwave passes through -->
        <line x1="204" y1="146" x2="236" y2="18" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#c18Red)"/>
        <text x="216" y="72" text-anchor="end" font-size="8.5" font-weight="700" fill="#dc2626">FM/ไมโครเวฟ</text>
        <text x="216" y="83" text-anchor="end" font-size="8.5" font-weight="700" fill="#dc2626">ทะลุไปดาวเทียม</text>
      `,
      eq: `<span class="eq-line"><span style="color:#93c5fd;">AM (530–1600 kHz)</span> สะท้อนชั้นไอโอโนสเฟียร์ได้ไกล &nbsp;|&nbsp; <span style="color:#34d399;">FM (88–108 MHz)</span> ทะลุชั้นบรรยากาศ</span><span class="eq-line">การสื่อสารยุคใหม่ใช้ <span style="color:#fbbf24;">สัญญาณดิจิทัล (0/1)</span> และไมโครเวฟ/เส้นใยนำแสงเพื่อลดสัญญาณรบกวน</span>`
    }
  ];

  const grid = document.getElementById('ch18CasesGrid');
  if (!grid) return;
  grid.innerHTML = cases.map(c => `
    <div class="decomp-card">
      <div>
        <h5><span class="pill ${c.badgeClass}">${c.badge}</span> ${c.title}</h5>
        <div class="decomp-svg-wrap">
          <svg viewBox="0 0 360 185" width="100%" height="auto">${markerDefs}${c.svg}</svg>
        </div>
      </div>
      <div class="decomp-eq">${c.eq}</div>
    </div>
  `).join('');
}

// ==================== CH 18: INTERACTIVE EM WAVES SIMULATOR (4 MODES - IPST) ====================
let emSimMode = 'spec';
let polPlateCount = 2;
let commType = 'am';

function setEmMode(mode) {
  emSimMode = mode;
  ['btnEmSpec', 'btnEmPol', 'btnEmBrew', 'btnEmComm'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const map = { spec: 'btnEmSpec', pol: 'btnEmPol', brew: 'btnEmBrew', comm: 'btnEmComm' };
  const b = document.getElementById(map[mode]);
  if (b) b.classList.add('active-tab');

  document.getElementById('emSpecControls').style.display = mode === 'spec' ? 'block' : 'none';
  document.getElementById('emPolControls').style.display = mode === 'pol' ? 'block' : 'none';
  document.getElementById('emBrewControls').style.display = mode === 'brew' ? 'block' : 'none';
  document.getElementById('emCommControls').style.display = mode === 'comm' ? 'block' : 'none';
  drawEmCanvas();
}

function setEmFreqExp(expVal) {
  document.getElementById('sliderEmExp').value = expVal;
  drawEmCanvas();
}

function setPolPlateCount(n) {
  polPlateCount = n;
  document.getElementById('btnPol2').classList.toggle('active-tab', n === 2);
  document.getElementById('btnPol3').classList.toggle('active-tab', n === 3);
  document.getElementById('polTh2Group').style.display = n === 3 ? 'block' : 'none';
  drawEmCanvas();
}

function setBrewPreset(n2, ti) {
  document.getElementById('sliderBrewN2').value = n2;
  document.getElementById('sliderBrewTi').value = ti;
  drawEmCanvas();
}

function setCommType(type) {
  commType = type;
  ['btnCommAM', 'btnCommFM', 'btnCommDig'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const map = { am: 'btnCommAM', fm: 'btnCommFM', dig: 'btnCommDig' };
  const b = document.getElementById(map[type]);
  if (b) b.classList.add('active-tab');
  drawEmCanvas();
}

function drawEmCanvas() {
  const canvas = document.getElementById('emCanvas');
  const reading = document.getElementById('emReading');
  if (!canvas || !reading) return;

  const dpr = window.devicePixelRatio || 1;
  const W = 720, H = 325;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  if (emSimMode === 'spec') {
    drawEmSpec(ctx, W, H, reading);
  } else if (emSimMode === 'pol') {
    drawEmPol(ctx, W, H, reading);
  } else if (emSimMode === 'brew') {
    drawEmBrew(ctx, W, H, reading);
  } else {
    drawEmComm(ctx, W, H, reading);
  }

  ctx.restore();
}

// ---------- MODE 1: EM SPECTRUM & 3D E-B WAVE ----------
function drawEmSpec(ctx, W, H, reading) {
  const expF = parseFloat(document.getElementById('sliderEmExp').value);
  const nMed = parseFloat(document.getElementById('sliderEmN').value);
  document.getElementById('lblEmExp').textContent = expF.toFixed(1);
  document.getElementById('lblEmN').textContent = nMed.toFixed(2);

  const c = 3.0e8;
  const freq = Math.pow(10, expF);
  const vMed = c / nMed;
  const lambdaVac = c / freq;
  const lambdaMed = vMed / freq;

  // Identify spectrum band (IPST 7 bands)
  const bands = [
    { name: 'คลื่นวิทยุ (Radio)', minE: 5.0, maxE: 9.0, col: '#38bdf8', app: 'วิทยุ AM/FM, โทรทัศน์, สื่อสารทางไกล' },
    { name: 'ไมโครเวฟ (Microwave)', minE: 9.0, maxE: 11.5, col: '#22d3ee', app: 'ดาวเทียม, เรดาร์, Wi-Fi/มือถือ, เตาไมโครเวฟ' },
    { name: 'อินฟราเรด (IR)', minE: 11.5, maxE: 14.63, col: '#f87171', app: 'รีโมตคอนโทรล, กล้องความร้อน, กายภาพบำบัด' },
    { name: 'แสงที่ตามองเห็น', minE: 14.63, maxE: 14.88, col: '#facc15', app: 'การมองเห็น (400–700 nm), เลเซอร์, เส้นใยนำแสง' },
    { name: 'อัลตราไวโอเลต (UV)', minE: 14.88, maxE: 16.8, col: '#a78bfa', app: 'ฆ่าเชื้อโรค, ตรวจธนบัตร, สร้างวิตามิน D' },
    { name: 'รังสีเอกซ์ (X-ray)', minE: 16.8, maxE: 19.0, col: '#818cf8', app: 'ถ่ายภาพเอกซเรย์กระดูก, ตรวจกระเป๋าสนามบิน' },
    { name: 'รังสีแกมมา (Gamma)', minE: 19.0, maxE: 20.5, col: '#f472b6', app: 'รักษามะเร็ง, ถนอมอาหาร, ตรวจรอยร้าวโลหะ' }
  ];
  let curBand = bands[bands.length - 1];
  for (const b of bands) {
    if (expF >= b.minE && expF <= b.maxE) { curBand = b; break; }
  }

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('สเปกตรัมคลื่นแม่เหล็กไฟฟ้า (7 ช่วง สสวท.) และโครงสร้างคลื่น E ⊥ B ⊥ c', 24, 26);

  // Top spectrum bar
  const bx = 26, by = 44, bw = 668, bh = 38;
  const eMin = 5.0, eMax = 20.5;
  bands.forEach(b => {
    const x1 = bx + ((b.minE - eMin) / (eMax - eMin)) * bw;
    const x2 = bx + ((b.maxE - eMin) / (eMax - eMin)) * bw;
    ctx.fillStyle = b.col;
    ctx.globalAlpha = (b === curBand) ? 0.95 : 0.35;
    ctx.fillRect(x1, by, Math.max(4, x2 - x1 - 1.5), bh);
    ctx.globalAlpha = 1;
    if (x2 - x1 > 48) {
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 10.5px "IBM Plex Sans Thai", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.name.split(' ')[0], (x1 + x2) / 2, by + 23);
      ctx.textAlign = 'left';
    }
  });

  // Pointer triangle on spectrum bar
  const ptrX = bx + ((expF - eMin) / (eMax - eMin)) * bw;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.moveTo(ptrX, by + bh + 2); ctx.lineTo(ptrX - 7, by + bh + 13); ctx.lineTo(ptrX + 7, by + bh + 13); ctx.closePath(); ctx.fill();
  ctx.fillStyle = curBand.col; ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${curBand.name}`, Math.max(95, Math.min(W - 95, ptrX)), by + bh + 28);
  ctx.textAlign = 'left';

  // Lower section: 3D-style E & B orthogonal wave visualization
  const ox = 54, oy = 216, waveW = 610;
  // Propagation axis c
  ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + waveW, oy); ctx.stroke();
  ctx.fillStyle = '#34d399';
  ctx.beginPath(); ctx.moveTo(ox + waveW + 8, oy); ctx.lineTo(ox + waveW - 4, oy - 5); ctx.lineTo(ox + waveW - 4, oy + 5); ctx.closePath(); ctx.fill();
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('ทิศเคลื่อนที่ c', ox + waveW - 62, oy + 20);

  // Visual number of cycles scales smoothly with expF & nMed
  const cycles = Math.max(1.2, Math.min(7.5, (1.2 + ((expF - 5) / 15.5) * 4.5) * nMed));
  const ampE = 56;
  const ampB = 34;

  // Draw B-field (horizontal skewed projection, blue)
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i <= 240; i++) {
    const t = i / 240;
    const val = Math.sin(t * cycles * Math.PI * 2);
    const px = ox + t * waveW - val * ampB * 0.55;
    const py = oy + val * ampB * 0.65;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Draw E-field (vertical, red/band color) + vectors
  ctx.strokeStyle = '#f87171'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  for (let i = 0; i <= 240; i++) {
    const t = i / 240;
    const val = Math.sin(t * cycles * Math.PI * 2);
    const px = ox + t * waveW;
    const py = oy - val * ampE;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Sample orthogonal vector sticks
  for (let i = 8; i < 240; i += 14) {
    const t = i / 240;
    const val = Math.sin(t * cycles * Math.PI * 2);
    const px = ox + t * waveW;
    ctx.strokeStyle = 'rgba(248,113,113,0.65)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(px, oy); ctx.lineTo(px, oy - val * ampE); ctx.stroke();
    ctx.strokeStyle = 'rgba(56,189,248,0.65)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(px, oy); ctx.lineTo(px - val * ampB * 0.55, oy + val * ampB * 0.65); ctx.stroke();
  }

  ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('● สนามไฟฟ้า E (แนวดิ่ง)', 36, 304);
  ctx.fillStyle = '#7dd3fc';
  ctx.fillText('● สนามแม่เหล็ก B (แนวราบ ตั้งฉากกับ E)', 205, 304);
  ctx.fillStyle = '#34d399';
  ctx.fillText(`● อัตราเร็ว v = c/n = ${(vMed / 1e8).toFixed(2)}×10⁸ m/s`, 470, 304);

  function fmtLen(m) {
    if (m >= 1) return m.toFixed(2) + ' m';
    if (m >= 1e-3) return (m * 1e3).toFixed(2) + ' mm';
    if (m >= 1e-6) return (m * 1e6).toFixed(2) + ' μm';
    if (m >= 1e-9) return (m * 1e9).toFixed(1) + ' nm';
    return m.toExponential(2) + ' m';
  }

  reading.innerHTML = `
    <div>• ช่วงสเปกตรัม: <span class="highlight">${curBand.name}</span> &nbsp;|&nbsp; <var>f</var> = <span class="highlight">${freq.toExponential(2)} Hz</span> &nbsp;|&nbsp; λ ในตัวกลาง = <span class="highlight">${fmtLen(lambdaMed)}</span></div>
    <div class="sub">λ ในสุญญากาศ = ${fmtLen(lambdaVac)} • เมื่อเข้าตัวกลาง n = ${nMed.toFixed(2)} ความถี่ f คงที่ แต่อัตราเร็วและ λ ลดลงเป็น 1/${nMed.toFixed(2)} เท่า • การประยุกต์: ${curBand.app}</div>
  `;
}

// ---------- MODE 2: POLARIZATION & MALUS'S LAW ----------
function drawEmPol(ctx, W, H, reading) {
  const th1 = parseFloat(document.getElementById('sliderPolTh1').value);
  const th3Abs = parseFloat(document.getElementById('sliderPolTh2').value);
  document.getElementById('lblPolTh1').textContent = th1.toFixed(0);
  document.getElementById('lblPolTh2').textContent = th3Abs.toFixed(0);

  const I0 = 100; // %
  const I1 = 0.5 * I0; // 50%
  const I2 = I1 * Math.pow(Math.cos(th1 * Math.PI / 180), 2);
  const dTheta2 = Math.abs(th3Abs - th1);
  const I3 = I2 * Math.pow(Math.cos(dTheta2 * Math.PI / 180), 2);
  const finalI = polPlateCount === 2 ? I2 : I3;

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`โพลาไรเซชันผ่านแผ่นโพลารอยด์ ${polPlateCount} แผ่น (กฎของมาลุส: I = I₁ cos²θ)`, 24, 26);

  const cy = 148;
  const xStart = 34;
  const p1X = 118;
  const p2X = polPlateCount === 2 ? 275 : 225;
  const p3X = 330;
  const xEnd = 425;

  // Draw beams with opacity proportional to intensity
  function drawBeam(x1, x2, pct, col) {
    const h = Math.max(4, (pct / 100) * 34);
    ctx.fillStyle = col;
    ctx.globalAlpha = Math.max(0.08, pct / 100);
    ctx.fillRect(x1, cy - h / 2, x2 - x1, h);
    ctx.globalAlpha = 1;
  }

  drawBeam(xStart, p1X, I0, '#fde047');
  drawBeam(p1X, p2X, I1, '#f87171');
  if (polPlateCount === 2) {
    drawBeam(p2X, xEnd, I2, '#34d399');
  } else {
    drawBeam(p2X, p3X, I2, '#fbbf24');
    drawBeam(p3X, xEnd, I3, '#34d399');
  }

  // Helper to draw polaroid disc with transmission axis angle
  function drawDisc(x, angleDeg, title, col) {
    ctx.fillStyle = 'rgba(30,41,59,0.88)';
    ctx.strokeStyle = col; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(x, cy, 20, 56, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Axis line inside disc
    const rad = angleDeg * Math.PI / 180;
    const dx = Math.sin(rad) * 14;
    const dy = Math.cos(rad) * 44;
    ctx.strokeStyle = col; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(x - dx, cy - dy); ctx.lineTo(x + dx, cy + dy); ctx.stroke();

    ctx.fillStyle = col; ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, x, cy - 66);
    ctx.fillText(`${angleDeg.toFixed(0)}°`, x, cy + 74);
    ctx.textAlign = 'left';
  }

  drawDisc(p1X, 0, 'แผ่นที่ 1', '#38bdf8');
  drawDisc(p2X, th1, 'แผ่นที่ 2', '#fbbf24');
  if (polPlateCount === 3) {
    drawDisc(p3X, th3Abs, 'แผ่นที่ 3', '#34d399');
  }

  // Labels under beams
  ctx.fillStyle = '#fde047'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('I₀=100%', (xStart + p1X) / 2, cy + 36);
  ctx.fillStyle = '#fca5a5';
  ctx.fillText('I₁=50%', (p1X + p2X) / 2, cy + 36);
  if (polPlateCount === 2) {
    ctx.fillStyle = '#6ee7b7';
    ctx.fillText(`I₂=${I2.toFixed(1)}%`, (p2X + xEnd) / 2, cy + 36);
  } else {
    ctx.fillStyle = '#fde68a';
    ctx.fillText(`I₂=${I2.toFixed(1)}%`, (p2X + p3X) / 2, cy + 36);
    ctx.fillStyle = '#6ee7b7';
    ctx.fillText(`I₃=${I3.toFixed(1)}%`, (p3X + xEnd) / 2, cy + 36);
  }
  ctx.textAlign = 'left';

  // Right graph: Malus cos^2(theta)
  const gx = 468, gy = 264, gw = 220, gh = 175;
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();
  ctx.fillStyle = '#cbd5e1'; ctx.font = '600 11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('กราฟกฎของมาลุส (I₂ / I₁ = cos²θ₁)', gx, gy - gh - 10);
  ctx.fillText('θ₁ (°)', gx + gw - 28, gy + 22);
  ctx.fillText('0°', gx - 4, gy + 16);
  ctx.fillText('90°', gx + gw - 14, gy + 16);

  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let deg = 0; deg <= 90; deg += 2) {
    const x = gx + (deg / 90) * gw;
    const y = gy - Math.pow(Math.cos(deg * Math.PI / 180), 2) * gh;
    if (deg === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();

  const curX = gx + (th1 / 90) * gw;
  const curY = gy - Math.pow(Math.cos(th1 * Math.PI / 180), 2) * gh;
  ctx.fillStyle = '#f87171';
  ctx.beginPath(); ctx.arc(curX, curY, 6, 0, Math.PI * 2); ctx.fill();

  const extraText = polPlateCount === 3
    ? ` &nbsp;|&nbsp; แผ่นที่ 3 (Δθ = ${dTheta2.toFixed(0)}°): <var>I</var>₃ = <span class="highlight">${I3.toFixed(2)}% ของ I₀</span>`
    : '';
  reading.innerHTML = `
    <div>• หลังแผ่นที่ 1: <var>I</var>₁ = <span class="highlight">50.0%</span> &nbsp;|&nbsp; หลังแผ่นที่ 2 (θ₁=${th1}°): <var>I</var>₂ = <span class="highlight">${I2.toFixed(2)}% ของ I₀</span>${extraText}</div>
    <div class="sub">${polPlateCount === 3 && th3Abs === 90 && th1 === 45 ? 'กรณีคลาสสิก สสวท.! แผ่นที่ 1 (0°) และ 3 (90°) ตั้งฉากกัน แต่เมื่อสอดแผ่นกลางที่ 45° แสงกลับมาผ่านได้ถึง 12.5% (⅛ I₀)!' : 'ความเข้มสุดท้ายที่ผ่านออกไป = ' + finalI.toFixed(2) + '% ของความเข้มแสงไม่โพลาไรส์เริ่มต้น I₀'}</div>
  `;
}

// ---------- MODE 3: BREWSTER'S ANGLE ----------
function drawEmBrew(ctx, W, H, reading) {
  const tiDeg = parseFloat(document.getElementById('sliderBrewTi').value);
  const n2 = parseFloat(document.getElementById('sliderBrewN2').value);
  const n1 = 1.00;

  document.getElementById('lblBrewTi').textContent = tiDeg.toFixed(0);
  document.getElementById('lblBrewN2').textContent = n2.toFixed(2);

  const tiRad = tiDeg * Math.PI / 180;
  const sinTr = (n1 * Math.sin(tiRad)) / n2;
  const trRad = Math.asin(Math.min(1, sinTr));
  const trDeg = trRad * 180 / Math.PI;
  const sumAngle = tiDeg + trDeg;
  const brewDeg = Math.atan(n2 / n1) * 180 / Math.PI;
  const isBrewster = Math.abs(tiDeg - brewDeg) <= 0.8;

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('โพลาไรเซชันจากการสะท้อน และมุมบรูว์สเตอร์ (tan θ_p = n₂ / n₁)', 24, 26);

  // Interface & medium 2
  const cx = 230, cy = 178;
  ctx.fillStyle = 'rgba(14, 165, 233, 0.22)';
  ctx.fillRect(28, cy, 404, 122);
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(28, cy); ctx.lineTo(432, cy); ctx.stroke();

  // Normal line
  ctx.strokeStyle = '#64748b'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(cx, 48); ctx.lineTo(cx, 294); ctx.stroke();
  ctx.setLineDash([]);

  const rayLen = 128;
  // Incident ray (from upper-left)
  const incX = cx - Math.sin(tiRad) * rayLen;
  const incY = cy - Math.cos(tiRad) * rayLen;
  ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.8;
  ctx.beginPath(); ctx.moveTo(incX, incY); ctx.lineTo(cx, cy); ctx.stroke();

  // Reflected ray (to upper-right)
  const refX = cx + Math.sin(tiRad) * rayLen;
  const refY = cy - Math.cos(tiRad) * rayLen;
  ctx.strokeStyle = isBrewster ? '#34d399' : '#f87171';
  ctx.lineWidth = isBrewster ? 3.2 : 2.6;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(refX, refY); ctx.stroke();

  // Polarization dots on reflected ray
  for (const frac of [0.38, 0.68]) {
    const dx = cx + (refX - cx) * frac;
    const dy = cy + (refY - cy) * frac;
    ctx.fillStyle = isBrewster ? '#34d399' : '#fca5a5';
    ctx.beginPath(); ctx.arc(dx, dy, 4.2, 0, Math.PI * 2); ctx.fill();
  }

  // Refracted ray (to lower-right)
  const trX = cx + Math.sin(trRad) * 112;
  const trY = cy + Math.cos(trRad) * 112;
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(trX, trY); ctx.stroke();

  // Angle between reflected and refracted rays = 180 - (ti + tr)
  const betweenDeg = 180 - sumAngle;
  ctx.fillStyle = isBrewster ? '#34d399' : '#fde68a';
  ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`มุมระหว่างสะท้อน–หักเห = ${betweenDeg.toFixed(1)}°`, cx + 44, cy + 16);

  ctx.fillStyle = '#cbd5e1'; ctx.font = '11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('อากาศ (n₁ = 1.00)', 38, cy - 10);
  ctx.fillText(`ตัวกลางที่ 2 (n₂ = ${n2.toFixed(2)})`, 38, cy + 20);

  // Right status card
  ctx.fillStyle = '#1e293b'; ctx.strokeStyle = isBrewster ? '#34d399' : '#334155'; ctx.lineWidth = isBrewster ? 2.2 : 1.4;
  drawRoundedRect(ctx, 452, 52, 246, 240, 10);
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = isBrewster ? '#34d399' : '#fbbf24';
  ctx.font = 'bold 13px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(isBrewster ? '★ ถึงมุมบรูว์สเตอร์พอดี!' : 'ยังไม่ถึงมุมบรูว์สเตอร์', 468, 82);

  ctx.fillStyle = '#f8fafc'; ctx.font = '12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`มุมตกกระทบ θ_i = ${tiDeg.toFixed(1)}°`, 468, 114);
  ctx.fillText(`มุมหักเห θ_r = ${trDeg.toFixed(1)}°`, 468, 140);
  ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`θ_i + θ_r = ${sumAngle.toFixed(1)}°`, 468, 170);
  ctx.fillStyle = '#34d399';
  ctx.fillText(`มุมบรูว์สเตอร์ θ_p = ${brewDeg.toFixed(1)}°`, 468, 200);
  ctx.fillStyle = '#cbd5e1'; ctx.font = '11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(isBrewster ? 'แสงสะท้อนโพลาไรส์ 100%' : 'แสงสะท้อนโพลาไรส์บางส่วน', 468, 232);
  ctx.fillText('(ทิศ E ขนานผิวสะท้อน)', 468, 254);

  reading.innerHTML = `
    <div>• มุมบรูว์สเตอร์ (θ<sub>p</sub>) = <span class="highlight">${brewDeg.toFixed(1)}°</span> &nbsp;|&nbsp; θ<sub>i</sub> + θ<sub>r</sub> = <span class="highlight">${sumAngle.toFixed(1)}°</span> &nbsp;|&nbsp; มุมระหว่างรังสีสะท้อนกับหักเห = <span class="highlight">${betweenDeg.toFixed(1)}°</span></div>
    <div class="sub">${isBrewster ? 'ที่มุมบรูว์สเตอร์ รังสีสะท้อนตั้งฉากกับรังสีหักเหพอดี (90°) ทำให้แสงสะท้อนเป็นแสงโพลาไรส์เชิงเส้นสมบูรณ์ (ขนานผิว)' : 'ลองปรับมุมตกกระทบ θ_i เข้าใกล้ ' + brewDeg.toFixed(0) + '° เพื่อให้รังสีสะท้อนตั้งฉากกับรังสีหักเหพอดี'}</div>
  `;
}

// ---------- MODE 4: AM / FM / DIGITAL COMMUNICATION ----------
function drawEmComm(ctx, W, H, reading) {
  const depthPct = parseFloat(document.getElementById('sliderCommDepth').value);
  const noisePct = parseFloat(document.getElementById('sliderCommNoise').value);
  document.getElementById('lblCommDepth').textContent = depthPct.toFixed(0);
  document.getElementById('lblCommNoise').textContent = noisePct.toFixed(0);

  const depth = depthPct / 100;
  const noise = noisePct / 100;

  const titles = {
    am: 'การผสมคลื่นแบบ AM (Amplitude Modulation) — เปลี่ยนแอมพลิจูดตามสัญญาณข้อมูล',
    fm: 'การผสมคลื่นแบบ FM (Frequency Modulation) — เปลี่ยนความถี่ตามสัญญาณข้อมูล',
    dig: 'สัญญาณดิจิทัล (Digital: 0 / 1) — ทนทานต่อสัญญาณรบกวนและกู้คืนข้อมูลได้แม่นยำ'
  };

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(titles[commType], 24, 26);

  const x0 = 36, gw = 648;
  // Deterministic pseudo-noise so graph doesn't flicker wildly
  function pNoise(i) {
    return (Math.sin(i * 19.3) * 0.55 + Math.cos(i * 37.7) * 0.45) * noise;
  }

  // Panel 1 (Top): Original Message Signal
  const y1 = 92;
  ctx.strokeStyle = '#334155'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x0 + gw, y1); ctx.stroke();
  ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(commType === 'dig' ? '1. ข้อมูลต้นฉบับ (บิตดิจิทัล: 1 0 1 1 0 1 0 0)' : '1. สัญญาณข้อมูลต้นฉบับ (เช่น คลื่นเสียงความถี่ต่ำ)', x0, 52);

  const bits = [1, 0, 1, 1, 0, 1, 0, 0];
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  if (commType === 'dig') {
    const bitW = gw / bits.length;
    bits.forEach((b, idx) => {
      const bx1 = x0 + idx * bitW;
      const bx2 = bx1 + bitW;
      const by = b ? y1 - 24 : y1 + 24;
      if (idx === 0) ctx.moveTo(bx1, by); else ctx.lineTo(bx1, by);
      ctx.lineTo(bx2, by);
    });
  } else {
    for (let i = 0; i <= 320; i++) {
      const t = i / 320;
      const y = y1 - Math.sin(t * Math.PI * 4) * (26 * depth);
      if (i === 0) ctx.moveTo(x0 + t * gw, y); else ctx.lineTo(x0 + t * gw, y);
    }
  }
  ctx.stroke();

  // Panel 2 (Bottom): Modulated / Received with Noise
  const y2 = 224;
  ctx.strokeStyle = '#334155'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x0, y2); ctx.lineTo(x0 + gw, y2); ctx.stroke();
  ctx.fillStyle = commType === 'am' ? '#fbbf24' : (commType === 'fm' ? '#34d399' : '#f472b6');
  ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(
    commType === 'am' ? '2. คลื่น AM + สัญญาณรบกวน (รบกวนกระทบแอมพลิจูดโดยตรง!)' :
    commType === 'fm' ? '2. คลื่น FM + สัญญาณรบกวน (ข้อมูลซ่อนในความถี่ ตัดยอดรบกวนทิ้งได้)' :
    '2. สัญญาณดิจิทัล + สัญญาณรบกวน (ใช้เกณฑ์ตัดสิน Threshold แยก 0 / 1 คืนได้ 100%)',
    x0, 160
  );

  // Threshold dashed line for digital
  if (commType === 'dig') {
    ctx.strokeStyle = '#f87171'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(x0, y2); ctx.lineTo(x0 + gw, y2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#fca5a5'; ctx.font = '10.5px sans-serif';
    ctx.fillText('Threshold (เกณฑ์แยก 0/1)', x0 + gw - 128, y2 - 6);
  }

  ctx.strokeStyle = commType === 'am' ? '#fbbf24' : (commType === 'fm' ? '#34d399' : '#f472b6');
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  if (commType === 'am') {
    for (let i = 0; i <= 420; i++) {
      const t = i / 420;
      const env = 1 + depth * 0.72 * Math.sin(t * Math.PI * 4);
      const val = env * Math.sin(t * Math.PI * 44) * 28 + pNoise(i) * 34;
      const py = y2 - val;
      if (i === 0) ctx.moveTo(x0 + t * gw, py); else ctx.lineTo(x0 + t * gw, py);
    }
  } else if (commType === 'fm') {
    let phase = 0;
    const dt = 1 / 420;
    for (let i = 0; i <= 420; i++) {
      const t = i / 420;
      const msg = Math.sin(t * Math.PI * 4);
      const instFreq = 22 + depth * 15 * msg;
      phase += instFreq * dt * Math.PI * 2;
      const val = Math.sin(phase) * 34 + pNoise(i) * 24;
      const py = y2 - val;
      if (i === 0) ctx.moveTo(x0 + t * gw, py); else ctx.lineTo(x0 + t * gw, py);
    }
  } else {
    const bitW = gw / bits.length;
    for (let i = 0; i <= 360; i++) {
      const t = i / 360;
      const idx = Math.min(bits.length - 1, Math.floor(t * bits.length));
      const base = bits[idx] ? -30 : 30;
      const py = y2 + base + pNoise(i) * 32;
      if (i === 0) ctx.moveTo(x0 + t * gw, py); else ctx.lineTo(x0 + t * gw, py);
    }
  }
  ctx.stroke();

  // Digital bit recovery labels
  if (commType === 'dig') {
    const bitW = gw / bits.length;
    ctx.fillStyle = '#34d399'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    bits.forEach((b, idx) => {
      ctx.fillText(`กู้คืน: ${b}`, x0 + idx * bitW + bitW / 2, 294);
    });
    ctx.textAlign = 'left';
  }

  const msgMap = {
    am: `<div>• ระบบ <span class="highlight">AM (530–1600 kHz)</span>: แอมพลิจูดเปลี่ยนตามเสียง, ความถี่คลื่นพาหะคงที่ • ระดับรบกวน = <span class="highlight">${noisePct}%</span></div><div class="sub">ข้อดี: สะท้อนชั้นบรรยากาศไอโอโนสเฟียร์จึงส่งได้ไกลมาก • ข้อเสีย: สัญญาณรบกวน (เช่น ฟ้าผ่า) ปนเข้ากับแอมพลิจูดทำให้เสียงซ่าได้ง่าย</div>`,
    fm: `<div>• ระบบ <span class="highlight">FM (88–108 MHz)</span>: ความถี่เปลี่ยนตามเสียง, แอมพลิจูดคงที่ • ระดับรบกวน = <span class="highlight">${noisePct}%</span></div><div class="sub">ข้อดี: เครื่องรับตัดยอดรบกวนด้านแอมพลิจูดออกได้ เสียงคมชัดกว่า AM • ข้อเสีย: ทะลุชั้นไอโอโนสเฟียร์จึงต้องส่งแนวสายตา/สถานีทวนสัญญาณ</div>`,
    dig: `<div>• <span class="highlight">สัญญาณดิจิทัล (0 และ 1)</span>: ระดับรบกวน = <span class="highlight">${noisePct}%</span> • อัตราการกู้คืนบิตถูกต้อง = <span class="highlight">${noisePct <= 40 ? '100% (ไม่มีผิดพลาด)' : 'เริ่มใกล้เกณฑ์ตัดสิน'}</span></div><div class="sub">ตราบใดที่สัญญาณรบกวนไม่แรงจนข้ามเส้น Threshold เครื่องรับสามารถฟื้นฟูสัญญาณ 0 และ 1 กลับไปสมบูรณ์เหมือนต้นฉบับทุกประการ</div>`
  };
  reading.innerHTML = msgMap[commType];
}


// ==================== CHAPTER 19: ATOMIC PHYSICS (6 STANDARD CASES - IPST) ====================
function buildCh19Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c19Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c19Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c19Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c19Amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#d97706"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'blue',
      title: 'หลอดรังสีแคโทดของทอมสัน (หาอัตราส่วน q/m)',
      svg: `
        <!-- Cathode & Anode -->
        <rect x="22" y="72" width="12" height="44" rx="2" fill="#475569"/>
        <text x="28" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">แคโทด</text>
        <rect x="66" y="68" width="10" height="20" fill="#64748b"/>
        <rect x="66" y="100" width="10" height="20" fill="#64748b"/>
        <text x="71" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">แอโนด</text>

        <!-- Parallel plates -->
        <rect x="115" y="42" width="110" height="10" rx="2" fill="#dc2626"/>
        <text x="170" y="34" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">แผ่นบวก (+)</text>
        <rect x="115" y="136" width="110" height="10" rx="2" fill="#1d4ed8"/>
        <text x="170" y="160" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">แผ่นลบ (−)</text>

        <!-- B field crosses -->
        <text x="135" y="74" font-size="11" fill="#0284c7" font-weight="700">⊗ B</text>
        <text x="195" y="74" font-size="11" fill="#0284c7" font-weight="700">⊗</text>
        <text x="135" y="122" font-size="11" fill="#0284c7" font-weight="700">⊗</text>
        <text x="195" y="122" font-size="11" fill="#0284c7" font-weight="700">⊗</text>

        <!-- Electron beam straight vs curved -->
        <line x1="34" y1="94" x2="318" y2="94" stroke="#0f766e" stroke-width="2.4" marker-end="url(#c19Green)"/>
        <path d="M115 94 Q175 94 235 62" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>
        <path d="M115 94 Q175 94 235 126" fill="none" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="4 3"/>

        <!-- Screen -->
        <rect x="322" y="36" width="10" height="116" rx="3" fill="#cbd5e1" stroke="#475569"/>
        <circle cx="322" cy="94" r="4.5" fill="#0f766e"/>
        <text x="314" y="28" text-anchor="end" font-size="9" font-weight="700" fill="#0f766e">ไม่เบี่ยงเบน: qE = qvB</text>
      `,
      eq: `<span class="eq-line"><var>qE</var> = <var>qvB</var> ⇒ <span style="color:#34d399;"><var>v</var> = ${fracHTML('<var>E</var>', '<var>B</var>')}</span> &nbsp;|&nbsp; <var>qvB</var> = ${fracHTML('<var>mv</var>²', '<var>R</var>')} ⇒ <span style="color:#fbbf24;">${fracHTML('<var>q</var>', '<var>m</var>')} = ${fracHTML('<var>E</var>', '<var>B</var>²<var>R</var>')}</span></span><span class="eq-line">ค่า ${fracHTML('<var>q</var>', '<var>m</var>')} ≈ 1.76×10¹¹ C/kg คงที่เสมอไม่ว่าใช้ก๊าซหรือโลหะขั้วใด</span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'green',
      title: 'การทดลองหยดน้ำมันของมิลลิแกน (หาค่าประจุ e)',
      svg: `
        <!-- Top & bottom plates -->
        <rect x="65" y="34" width="230" height="12" rx="2" fill="#dc2626"/>
        <text x="180" y="26" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">แผ่นบน (+V)</text>
        <rect x="65" y="142" width="230" height="12" rx="2" fill="#1d4ed8"/>
        <text x="180" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">แผ่นล่าง (−)</text>

        <!-- E field downward -->
        <line x1="92" y1="52" x2="92" y2="132" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3" marker-end="url(#c19Blue)"/>
        <text x="102" y="96" font-size="10" font-weight="700" fill="#475569">E</text>

        <!-- Oil drop in center -->
        <circle cx="180" cy="94" r="14" fill="#fef08a" stroke="#d97706" stroke-width="2.2"/>
        <text x="180" y="97.5" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">−q</text>

        <!-- Upward electric force qE -->
        <line x1="180" y1="80" x2="180" y2="48" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c19Red)"/>
        <text x="190" y="62" font-size="10" font-weight="700" fill="#dc2626">F_E = qE = qV/d</text>

        <!-- Downward weight mg -->
        <line x1="180" y1="108" x2="180" y2="138" stroke="#0f766e" stroke-width="2.4" marker-end="url(#c19Green)"/>
        <text x="190" y="132" font-size="10" font-weight="700" fill="#0f766e">W = mg</text>
      `,
      eq: `<span class="eq-line">หยดน้ำมันลอยนิ่ง: <span style="color:#fca5a5;"><var>qE</var> = <var>mg</var></span> ⇒ <span style="color:#fbbf24;"><var>q</var> = ${fracHTML('<var>mgd</var>', '<var>V</var>')} = <var>ne</var></span></span><span class="eq-line">ประจุ <var>q</var> เป็นจำนวนเต็มเท่าของ <var>e</var> = 1.60×10⁻¹⁹ C เสมอ</span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'amber',
      title: 'ระดับพลังงานอะตอมไฮโดรเจนของโบร์ & สเปกตรัมเส้น',
      svg: `
        <!-- Energy levels -->
        <line x1="40" y1="24" x2="220" y2="24" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.5"/>
        <text x="228" y="28" font-size="9" font-weight="700" fill="#475569">n=∞ (0 eV)</text>

        <line x1="40" y1="42" x2="220" y2="42" stroke="#7c3aed" stroke-width="1.8"/>
        <text x="228" y="46" font-size="9" font-weight="700" fill="#7c3aed">n=4 (−0.85 eV)</text>

        <line x1="40" y1="64" x2="220" y2="64" stroke="#0284c7" stroke-width="1.8"/>
        <text x="228" y="68" font-size="9" font-weight="700" fill="#0284c7">n=3 (−1.51 eV)</text>

        <line x1="40" y1="98" x2="220" y2="98" stroke="#0f766e" stroke-width="2"/>
        <text x="228" y="102" font-size="9" font-weight="700" fill="#0f766e">n=2 (−3.40 eV)</text>

        <line x1="40" y1="158" x2="220" y2="158" stroke="#dc2626" stroke-width="2.4"/>
        <text x="228" y="162" font-size="9" font-weight="700" fill="#dc2626">n=1 (−13.6 eV)</text>

        <!-- Transitions -->
        <line x1="74" y1="98" x2="74" y2="154" stroke="#7c3aed" stroke-width="2" marker-end="url(#c19Blue)"/>
        <text x="68" y="132" text-anchor="end" font-size="8.5" font-weight="700" fill="#7c3aed">Lyman (UV)</text>

        <line x1="126" y1="64" x2="126" y2="94" stroke="#dc2626" stroke-width="2.2" marker-end="url(#c19Red)"/>
        <text x="132" y="82" font-size="8.5" font-weight="700" fill="#dc2626">Hα 656 nm</text>

        <line x1="186" y1="42" x2="186" y2="94" stroke="#0284c7" stroke-width="2.2" marker-end="url(#c19Blue)"/>
        <text x="192" y="82" font-size="8.5" font-weight="700" fill="#0284c7">Hβ 486 nm</text>
      `,
      eq: `<span class="eq-line"><span style="color:#fbbf24;"><var>E</var><sub>n</sub> = −${fracHTML('13.6', '<var>n</var>²')} eV</span> &nbsp;|&nbsp; คายโฟตอน: <span style="color:#34d399;">Δ<var>E</var> = <var>E</var><sub>i</sub> − <var>E</var><sub>f</sub> = ${fracHTML('<var>hc</var>', 'λ')}</span></span><span class="eq-line">ตกมา <var>n</var><sub>f</sub>=1: Lyman (UV) • <var>n</var><sub>f</sub>=2: Balmer (แสงที่ตามองเห็น) • <var>n</var><sub>f</sub>=3: Paschen (IR)</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'blue',
      title: 'ผลการทดลองของฟรังก์และเฮิรตซ์ (ยืนยันระดับพลังงานไม่ต่อเนื่อง)',
      svg: `
        <!-- Axes -->
        <line x1="44" y1="146" x2="326" y2="146" stroke="#334155" stroke-width="1.8" marker-end="url(#c19Blue)"/>
        <line x1="44" y1="146" x2="44" y2="22" stroke="#334155" stroke-width="1.8" marker-end="url(#c19Blue)"/>
        <text x="330" y="150" font-size="10" font-weight="700" fill="#334155">V (V)</text>
        <text x="36" y="18" text-anchor="end" font-size="10" font-weight="700" fill="#334155">I</text>

        <!-- Peaks at 4.9V, 9.8V, 14.7V -->
        <path d="M44 144 Q86 138 118 74 L126 128 Q166 112 200 48 L208 112 Q248 92 282 26 L290 96" fill="none" stroke="#dc2626" stroke-width="2.5"/>

        <!-- Vertical dashed lines -->
        <line x1="118" y1="74" x2="118" y2="146" stroke="#64748b" stroke-dasharray="3 3"/>
        <line x1="200" y1="48" x2="200" y2="146" stroke="#64748b" stroke-dasharray="3 3"/>
        <line x1="282" y1="26" x2="282" y2="146" stroke="#64748b" stroke-dasharray="3 3"/>

        <text x="118" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">4.9 V</text>
        <text x="200" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">9.8 V</text>
        <text x="282" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">14.7 V</text>
        <text x="160" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">ΔV = 4.9 V คงที่!</text>
      `,
      eq: `<span class="eq-line">กระแสตกทุกช่วง <span style="color:#fca5a5;">Δ<var>V</var> = 4.9 V</span> เพราะอิเล็กตรอนถ่ายโอนพลังงาน <span style="color:#fbbf24;">4.9 eV</span> ให้อะตอมปรอท</span><span class="eq-line">ยืนยันว่า <span style="color:#34d399;">ระดับพลังงานในอะตอมมีค่าไม่ต่อเนื่อง (Quantized)</span></span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: 'red',
      title: 'ปรากฏการณ์โฟโตอิเล็กทริก & กราฟ E_k,max – f',
      svg: `
        <!-- Axes -->
        <line x1="78" y1="104" x2="324" y2="104" stroke="#334155" stroke-width="1.8"/>
        <line x1="78" y1="20" x2="78" y2="164" stroke="#334155" stroke-width="1.8"/>
        <text x="328" y="108" font-size="10" font-weight="700" fill="#334155">f</text>
        <text x="72" y="18" text-anchor="end" font-size="10" font-weight="700" fill="#334155">E_k,max</text>

        <!-- Metal A line -->
        <line x1="78" y1="138" x2="236" y2="28" stroke="#dc2626" stroke-width="2.4"/>
        <!-- Metal B parallel line -->
        <line x1="78" y1="158" x2="286" y2="28" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="5 3"/>

        <circle cx="127" cy="104" r="4" fill="#dc2626"/>
        <text x="127" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">f₀</text>

        <circle cx="78" cy="138" r="4" fill="#dc2626"/>
        <text x="72" y="142" text-anchor="end" font-size="9.5" font-weight="700" fill="#dc2626">−W</text>

        <text x="234" y="64" font-size="9.5" font-weight="700" fill="#0f766e">ความชัน = h เท่ากันทุกโลหะ</text>
      `,
      eq: `<span class="eq-line"><span style="color:#fbbf24;"><var>E</var><sub>k,max</sub> = <var>hf</var> − <var>W</var> = <var>eV</var><sub>s</sub></span> &nbsp;|&nbsp; <var>W</var> = <var>hf</var>₀</span><span class="eq-line">ความชันกราฟ <var>E</var><sub>k,max</sub>–<var>f</var> คือ <span style="color:#34d399;"><var>h</var></span> • ตัดแกนนอนที่ความถี่ขีดเริ่ม <var>f</var>₀</span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: 'green',
      title: 'ปรากฏการณ์คอมป์ตัน & คลื่นสสารของเดอบรอยล์',
      svg: `
        <!-- Left: Compton Scattering -->
        <text x="90" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">คอมป์ตัน (โฟตอนชน e⁻)</text>
        <path d="M18 82 Q24 72 30 82 T42 82 T54 82 T66 82 T78 82" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#c19Red)"/>
        <text x="48" y="68" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">λ (พลังงานสูง)</text>
        <circle cx="88" cy="82" r="6" fill="#0284c7"/>
        <text x="88" y="99" text-anchor="middle" font-size="9" font-weight="700" fill="#0284c7">e⁻ นิ่ง</text>

        <!-- Scattered photon (longer lambda) -->
        <path d="M94 78 Q104 60 116 66 T138 52 T160 38" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#c19Amber)"/>
        <text x="136" y="34" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">λ' &gt; λ</text>

        <!-- Recoil electron -->
        <line x1="92" y1="86" x2="148" y2="128" stroke="#0284c7" stroke-width="2" marker-end="url(#c19Blue)"/>
        <text x="148" y="140" text-anchor="middle" font-size="9" font-weight="700" fill="#0284c7">e⁻ กระเด็น</text>

        <!-- Divider -->
        <line x1="180" y1="14" x2="180" y2="168" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>

        <!-- Right: de Broglie Standing Wave in Orbit -->
        <text x="270" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">คลื่นเดอบรอยล์ (2πr = nλ)</text>
        <circle cx="270" cy="94" r="46" fill="none" stroke="#94a3b8" stroke-dasharray="3 3" stroke-width="1.4"/>
        <circle cx="270" cy="94" r="6" fill="#dc2626"/>
        <path d="M316 94 C324 114, 304 134, 293 134 C282 134, 278 148, 270 148 C262 148, 258 134, 247 134 C236 134, 216 114, 224 94 C216 74, 236 54, 247 54 C258 54, 262 40, 270 40 C278 40, 282 54, 293 54 C304 54, 324 74, 316 94 Z" fill="none" stroke="#0f766e" stroke-width="2.2"/>
        <text x="270" y="164" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">คลื่นนิ่ง n = 4 รอบวงโคจร</text>
      `,
      eq: `<span class="eq-line">คอมป์ตัน: <span style="color:#fca5a5;"><var>p</var><sub>โฟตอน</sub> = ${fracHTML('<var>h</var>', 'λ')}</span> (λ' &gt; λ) &nbsp;|&nbsp; เดอบรอยล์: <span style="color:#34d399;">λ = ${fracHTML('<var>h</var>', '<var>mv</var>')} = ${fracHTML('<var>h</var>', sqrtHTML('2<var>mE</var><sub>k</sub>'))}</span></span><span class="eq-line">ทั้งคลื่นและอนุภาคแสดงสมบัติของกันและกันได้ (ทวิภาวะของคลื่นและอนุภาค)</span>`
    }
  ];

  const grid = document.getElementById('ch19CasesGrid');
  if (!grid) return;
  grid.innerHTML = cases.map(c => `
    <div class="decomp-card">
      <div>
        <h5><span class="pill ${c.badgeClass}">${c.badge}</span> ${c.title}</h5>
        <div class="decomp-svg-wrap">
          <svg viewBox="0 0 360 185" width="100%" height="auto">${markerDefs}${c.svg}</svg>
        </div>
      </div>
      <div class="decomp-eq">${c.eq}</div>
    </div>
  `).join('');
}

// ==================== CH 19: INTERACTIVE ATOMIC PHYSICS SIMULATOR (4 MODES - IPST) ====================
let atomSimMode = 'tm';
let tmSubMode = 'thomson';
let photoWorkFunc = 2.14;
let photoMetalName = 'ซีเซียม (Cs)';

function setAtomMode(mode) {
  atomSimMode = mode;
  ['btnAtomTm', 'btnAtomBohr', 'btnAtomPhoto', 'btnAtomDeb'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const map = { tm: 'btnAtomTm', bohr: 'btnAtomBohr', photo: 'btnAtomPhoto', deb: 'btnAtomDeb' };
  const b = document.getElementById(map[mode]);
  if (b) b.classList.add('active-tab');

  document.getElementById('atomTmControls').style.display = mode === 'tm' ? 'block' : 'none';
  document.getElementById('atomBohrControls').style.display = mode === 'bohr' ? 'block' : 'none';
  document.getElementById('atomPhotoControls').style.display = mode === 'photo' ? 'block' : 'none';
  document.getElementById('atomDebControls').style.display = mode === 'deb' ? 'block' : 'none';
  drawAtomCanvas();
}

function setTmSubMode(sub) {
  tmSubMode = sub;
  document.getElementById('btnTmSub1').classList.toggle('active-tab', sub === 'thomson');
  document.getElementById('btnTmSub2').classList.toggle('active-tab', sub === 'millikan');
  document.getElementById('thomsonSliders').style.display = sub === 'thomson' ? 'grid' : 'none';
  document.getElementById('millikanSliders').style.display = sub === 'millikan' ? 'grid' : 'none';
  drawAtomCanvas();
}

function setBohrTrans(ni, nf) {
  document.getElementById('sliderBohrNi').value = ni;
  document.getElementById('sliderBohrNf').value = nf;
  drawAtomCanvas();
}

function setPhotoMetal(w, name) {
  photoWorkFunc = w;
  photoMetalName = name;
  ['btnMetalCs', 'btnMetalK', 'btnMetalNa', 'btnMetalCu'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  if (w === 2.14) document.getElementById('btnMetalCs').classList.add('active-tab');
  else if (w === 2.30) document.getElementById('btnMetalK').classList.add('active-tab');
  else if (w === 2.75) document.getElementById('btnMetalNa').classList.add('active-tab');
  else document.getElementById('btnMetalCu').classList.add('active-tab');
  drawAtomCanvas();
}

function drawAtomCanvas() {
  const canvas = document.getElementById('atomCanvas');
  const reading = document.getElementById('atomReading');
  if (!canvas || !reading) return;

  const dpr = window.devicePixelRatio || 1;
  const W = 720, H = 335;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  if (atomSimMode === 'tm') {
    drawAtomTm(ctx, W, H, reading);
  } else if (atomSimMode === 'bohr') {
    drawAtomBohr(ctx, W, H, reading);
  } else if (atomSimMode === 'photo') {
    drawAtomPhoto(ctx, W, H, reading);
  } else {
    drawAtomDeb(ctx, W, H, reading);
  }

  ctx.restore();
}

// ---------- MODE 1: THOMSON & MILLIKAN ----------
function drawAtomTm(ctx, W, H, reading) {
  if (tmSubMode === 'thomson') {
    const EkV = parseFloat(document.getElementById('sliderTmE').value); // kV/m
    const BmT = parseFloat(document.getElementById('sliderTmB').value); // mT
    document.getElementById('lblTmE').textContent = EkV.toFixed(1);
    document.getElementById('lblTmB').textContent = BmT.toFixed(2);

    const E = EkV * 1e3; // V/m
    const B = BmT * 1e-3; // T
    const vElectron = 1.2e7; // fixed beam speed 1.2e7 m/s
    const qOverM = 1.76e11; // C/kg
    // Net upward acceleration a_y = (q/m)*(E - v*B)
    const ay = qOverM * (E - vElectron * B);
    const vBalanced = E / B;

    ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('หลอดรังสีแคโทดของทอมสัน (ความเร็วลำอิเล็กตรอน v = 1.20×10⁷ m/s)', 24, 26);

    // Cathode & Anode
    ctx.fillStyle = '#64748b';
    ctx.fillRect(36, 134, 16, 72);
    ctx.fillRect(102, 126, 12, 32);
    ctx.fillRect(102, 182, 12, 32);
    ctx.fillStyle = '#cbd5e1'; ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('แคโทด', 28, 124);
    ctx.fillText('แอโนด', 94, 118);

    // Parallel plates
    const px1 = 175, px2 = 435, topY = 76, botY = 264, midY = 170;
    ctx.fillStyle = '#ef4444'; ctx.fillRect(px1, topY - 12, px2 - px1, 12);
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(px1, botY, px2 - px1, 12);
    ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('แผ่นโลหะบน (+)', px1 + 85, topY - 18);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillText('แผ่นโลหะล่าง (−)', px1 + 85, botY + 28);

    // B field crosses inside region
    ctx.fillStyle = 'rgba(56, 189, 248, 0.55)'; ctx.font = 'bold 14px sans-serif';
    for (let x = px1 + 25; x < px2 - 15; x += 52) {
      for (let y = topY + 26; y < botY - 12; y += 44) {
        ctx.fillText('⊗', x, y);
      }
    }

    // Screen on right
    const scrX = 635;
    ctx.fillStyle = '#334155'; ctx.fillRect(scrX, 62, 14, 216);
    ctx.strokeStyle = '#475569'; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(52, midY); ctx.lineTo(scrX, midY); ctx.stroke();
    ctx.setLineDash([]);

    // Compute beam trajectory
    ctx.strokeStyle = '#34d399'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(52, midY);
    ctx.lineTo(px1, midY);

    // Scale deflection visually
    const normDiff = (E - vElectron * B) / (1.2e4); // positive = upward
    const clampedDiff = Math.max(-1.4, Math.min(1.4, normDiff));
    const exitY = midY - clampedDiff * 56;
    const slope = (exitY - midY) / (px2 - px1) * 2;
    const hitY = Math.max(68, Math.min(272, exitY + slope * (scrX - px2)));

    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const x = px1 + t * (px2 - px1);
      const y = midY - clampedDiff * 56 * (t * t);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(scrX, hitY);
    ctx.stroke();

    // Glowing spot on screen
    ctx.fillStyle = '#34d399';
    ctx.beginPath(); ctx.arc(scrX, hitY, 6.5, 0, Math.PI * 2); ctx.fill();

    // Force vectors on electron at mid-plate
    const mx = (px1 + px2) / 2, my = midY - clampedDiff * 14;
    if (EkV > 0) {
      const lenE = Math.min(48, 12 + EkV * 1.4);
      ctx.strokeStyle = '#f87171'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx, my - lenE); ctx.stroke();
      ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 11px sans-serif';
      ctx.fillText('F_E = qE', mx + 8, my - lenE + 6);
    }
    const lenB = Math.min(48, 12 + BmT * 16);
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx, my + lenB); ctx.stroke();
    ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 11px sans-serif';
    ctx.fillText('F_B = qvB', mx + 8, my + lenB);

    const balanced = Math.abs(E - vElectron * B) < 350;
    reading.innerHTML = `
      <div>• อัตราเร็วสมดุล (<var>v</var> = <var>E/B</var>) = <span class="highlight">${(vBalanced / 1e7).toFixed(2)}×10⁷ m/s</span> &nbsp;|&nbsp; อัตราเร็วลำอิเล็กตรอนจริง = <span class="highlight">1.20×10⁷ m/s</span> &nbsp;|&nbsp; สถานะ: <span class="highlight">${balanced ? 'ลำแสงตรงไม่เบี่ยงเบน (qE = qvB)!' : (ay > 0 ? 'เบนขึ้น (qE > qvB)' : 'เบนลง (qvB > qE)')}</span></div>
      <div class="sub">เมื่อปรับ E และ B จนลำแสงตกตรงจุดกึ่งกลางพอดี (E/B = 1.20×10⁷ m/s) แล้วปิดสนาม E เหลือแต่สนาม B วัดรัศมีความโค้ง R จะคำนวณ q/m = v/(BR) = 1.76×10¹¹ C/kg ได้</div>
    `;
  } else {
    // Millikan Oil Drop
    const V = parseFloat(document.getElementById('sliderMilV').value);
    const nElec = parseInt(document.getElementById('sliderMilN').value, 10);
    const e = 1.60e-19;
    const q = nElec * e;
    document.getElementById('lblMilV').textContent = V.toFixed(0);
    document.getElementById('lblMilN').textContent = nElec;
    document.getElementById('lblMilQ').textContent = (nElec * 1.6).toFixed(1);

    // Fixed oil drop mass m = 3.0e-15 kg, d = 0.01 m, g = 9.8 m/s^2
    // Balance V_bal = m*g*d / q -> for n=3: 3e-15 * 9.8 * 0.01 / 4.8e-19 = 612.5 V
    const mDrop = 3.0e-15;
    const d = 0.01;
    const g = 9.8;
    const mg = mDrop * g;
    const Fe = (q * V) / d;
    const vBal = (mg * d) / q;

    ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('การทดลองหยดน้ำมันของมิลลิแกน (มวลหยดน้ำมัน m = 3.0×10⁻¹⁵ kg, ระยะแผ่น d = 1.0 cm)', 24, 26);

    // Plates
    const px1 = 90, px2 = 430, topY = 66, botY = 276, midY = 171;
    ctx.fillStyle = '#ef4444'; ctx.fillRect(px1, topY - 12, px2 - px1, 12);
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(px1, botY, px2 - px1, 12);
    ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`แผ่นบน (+${V.toFixed(0)} V)`, px1 + 115, topY - 18);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillText('แผ่นล่าง (0 V)', px1 + 130, botY + 28);

    // Position oil drop based on Fe vs mg
    const ratio = (Fe - mg) / mg;
    const dropY = Math.max(topY + 26, Math.min(botY - 26, midY - Math.max(-1, Math.min(1, ratio)) * 68));
    const dropX = (px1 + px2) / 2;

    // Crosshair reference
    ctx.strokeStyle = '#475569'; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(px1 + 20, midY); ctx.lineTo(px2 - 20, midY); ctx.stroke();
    ctx.setLineDash([]);

    // Drop circle
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(dropX, dropY, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`−${nElec}e`, dropX, dropY + 4);
    ctx.textAlign = 'left';

    // Vectors
    const lenUp = Math.min(64, Math.max(12, (Fe / mg) * 38));
    const lenDn = 38;
    ctx.strokeStyle = '#f87171'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(dropX, dropY - 16); ctx.lineTo(dropX, dropY - 16 - lenUp); ctx.stroke();
    ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 11px sans-serif';
    ctx.fillText(`F_E = qV/d = ${(Fe * 1e14).toFixed(2)}×10⁻¹⁴ N`, dropX + 22, dropY - 18 - lenUp * 0.5);

    ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(dropX, dropY + 16); ctx.lineTo(dropX, dropY + 16 + lenDn); ctx.stroke();
    ctx.fillStyle = '#6ee7b7';
    ctx.fillText(`mg = ${(mg * 1e14).toFixed(2)}×10⁻¹⁴ N`, dropX + 22, dropY + 24 + lenDn * 0.5);

    // Right summary panel
    ctx.fillStyle = '#1e293b'; ctx.strokeStyle = Math.abs(V - vBal) <= 8 ? '#34d399' : '#334155'; ctx.lineWidth = 2;
    drawRoundedRect(ctx, 456, 62, 240, 218, 10); ctx.fill(); ctx.stroke();

    const isHover = Math.abs(V - vBal) <= 8;
    ctx.fillStyle = isHover ? '#34d399' : '#fbbf24'; ctx.font = 'bold 13px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(isHover ? '★ หยดน้ำมันลอยนิ่งสมดุล!' : (Fe > mg ? '▲ หยดน้ำมันลอยขึ้น (qE > mg)' : '▼ หยดน้ำมันตกลง (mg > qE)'), 470, 92);

    ctx.fillStyle = '#f8fafc'; ctx.font = '12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`ประจุ q = ${nElec}e = ${(nElec * 1.6).toFixed(1)}×10⁻¹⁹ C`, 470, 126);
    ctx.fillText(`ศักย์สมดุล V_สมดุล = ${vBal.toFixed(0)} V`, 470, 154);
    ctx.fillText(`ศักย์ปัจจุบัน V = ${V.toFixed(0)} V`, 470, 182);
    ctx.fillStyle = '#94a3b8'; ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('สูตร: q = mgd / V = n(1.6×10⁻¹⁹ C)', 470, 218);

    reading.innerHTML = `
      <div>• ประจุบนหยดน้ำมัน <var>q</var> = <span class="highlight">${(nElec * 1.6).toFixed(1)}×10⁻¹⁹ C (<var>n</var> = ${nElec})</span> &nbsp;|&nbsp; ศักย์ไฟฟ้าที่ทำให้ลอยนิ่ง = <span class="highlight">${vBal.toFixed(0)} V</span></div>
      <div class="sub">มิลลิแกนพบว่าไม่ว่าจะทดลองกับหยดน้ำมันกี่หยด ค่า q = mgd/V ที่คำนวณได้จะเป็นจำนวนเต็มเท่าของ e = 1.60×10⁻¹⁹ C เสมอ</div>
    `;
  }
}

// ---------- MODE 2: BOHR HYDROGEN ATOM & LINE SPECTRA ----------
function drawAtomBohr(ctx, W, H, reading) {
  const ni = parseInt(document.getElementById('sliderBohrNi').value, 10);
  const nf = parseInt(document.getElementById('sliderBohrNf').value, 10);
  document.getElementById('lblBohrNi').textContent = ni;
  document.getElementById('lblBohrNf').textContent = nf;

  const Ei = -13.6 / (ni * ni);
  const Ef = -13.6 / (nf * nf);
  const dE = Math.abs(Ei - Ef);
  const isEmit = ni > nf;
  const isAbsorb = ni < nf;

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('แบบจำลองอะตอมไฮโดรเจนของโบร์ (E_n = −13.6 / n² eV) และสเปกตรัมเส้น', 24, 26);

  // Left: Concentric Bohr Orbits (n = 1..6)
  const cx = 175, cy = 182;
  const radii = [0, 22, 38, 56, 76, 98, 120];
  ctx.fillStyle = '#ef4444';
  ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 10px sans-serif';
  ctx.fillText('p⁺', cx - 5, cy - 11);

  for (let n = 1; n <= 6; n++) {
    const isSel = (n === ni || n === nf);
    ctx.strokeStyle = n === ni ? '#38bdf8' : (n === nf ? '#34d399' : '#334155');
    ctx.lineWidth = isSel ? 2.2 : 1.1;
    ctx.beginPath(); ctx.arc(cx, cy, radii[n], 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = isSel ? '#f8fafc' : '#64748b'; ctx.font = '10px sans-serif';
    ctx.fillText(`n=${n}`, cx + radii[n] + 3, cy + 3);
  }

  // Electron transition arrow on left orbit
  if (ni !== nf) {
    const x1 = cx + radii[ni] * Math.cos(-Math.PI / 4);
    const y1 = cy + radii[ni] * Math.sin(-Math.PI / 4);
    const x2 = cx + radii[nf] * Math.cos(-Math.PI / 4);
    const y2 = cy + radii[nf] * Math.sin(-Math.PI / 4);
    ctx.strokeStyle = isEmit ? '#fbbf24' : '#f472b6'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.arc(x2, y2, 5, 0, Math.PI * 2); ctx.fill();
  } else {
    const x1 = cx + radii[ni];
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.arc(x1, cy, 5, 0, Math.PI * 2); ctx.fill();
  }

  // Right: Energy Level Ladder
  const lx1 = 355, lx2 = 545;
  const yMap = { 1: 294, 2: 184, 3: 138, 4: 112, 5: 94, 6: 80 };
  ctx.strokeStyle = '#64748b'; ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.moveTo(lx1, 58); ctx.lineTo(lx2, 58); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#94a3b8'; ctx.font = '11px sans-serif';
  ctx.fillText('n = ∞  (0.00 eV)', lx2 + 10, 62);

  for (let n = 1; n <= 6; n++) {
    const y = yMap[n];
    const eVal = -13.6 / (n * n);
    ctx.strokeStyle = n === ni ? '#38bdf8' : (n === nf ? '#34d399' : '#475569');
    ctx.lineWidth = (n === ni || n === nf) ? 2.5 : 1.5;
    ctx.beginPath(); ctx.moveTo(lx1, y); ctx.lineTo(lx2, y); ctx.stroke();
    ctx.fillStyle = (n === ni || n === nf) ? '#f8fafc' : '#94a3b8';
    ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`n = ${n}  (${eVal.toFixed(2)} eV)`, lx2 + 10, y + 4);
  }

  // Vertical transition arrow on ladder
  let lamNm = 0, seriesName = 'ไม่มีการเปลี่ยนชั้น', maxLines = (ni * (ni - 1)) / 2;
  if (ni !== nf) {
    const yi = yMap[ni], yf = yMap[nf];
    const mx = (lx1 + lx2) / 2;
    lamNm = 1239.84 / dE;
    const lowN = Math.min(ni, nf);
    if (lowN === 1) seriesName = 'อนุกรมไลแมน (Lyman — รังสีอัลตราไวโอเลต UV)';
    else if (lowN === 2) seriesName = 'อนุกรมบัลเมอร์ (Balmer — แสงที่ตามองเห็น)';
    else if (lowN === 3) seriesName = 'อนุกรมพาสเชน (Paschen — อินฟราเรด IR)';
    else seriesName = 'ช่วงอินฟราเรดไกล (IR)';

    let phCol = '#fbbf24';
    if (lamNm >= 380 && lamNm < 450) phCol = '#a78bfa';
    else if (lamNm >= 450 && lamNm < 495) phCol = '#38bdf8';
    else if (lamNm >= 495 && lamNm < 570) phCol = '#34d399';
    else if (lamNm >= 570 && lamNm < 620) phCol = '#facc15';
    else if (lamNm >= 620 && lamNm <= 750) phCol = '#f87171';

    ctx.strokeStyle = phCol; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mx, yi); ctx.lineTo(mx, yf); ctx.stroke();
    // Arrowhead
    const dir = yf > yi ? 1 : -1;
    ctx.fillStyle = phCol;
    ctx.beginPath();
    ctx.moveTo(mx, yf);
    ctx.lineTo(mx - 6, yf - dir * 10);
    ctx.lineTo(mx + 6, yf - dir * 10);
    ctx.closePath(); ctx.fill();

    ctx.fillStyle = phCol; ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`${isEmit ? 'คายโฟตอน' : 'ดูดกลืนโฟตอน'} λ ≈ ${lamNm.toFixed(1)} nm`, lx1 + 8, (yi + yf) / 2);
  }

  if (ni === nf) {
    reading.innerHTML = `<div>• ระดับชั้นปัจจุบัน: <var>n</var> = <span class="highlight">${ni}</span> (<var>E</var> = <span class="highlight">${Ei.toFixed(2)} eV</span>) • กรุณาเลือก <var>n</var><sub>i</sub> ≠ <var>n</var><sub>f</sub> เพื่อดูการคายหรือดูดกลืนโฟตอน</div><div class="sub">หากอิเล็กตรอนอยู่ที่ชั้น n = ${ni} จะคายเส้นสเปกตรัมได้สูงสุด n(n−1)/2 = ${maxLines} เส้น</div>`;
  } else {
    reading.innerHTML = `
      <div>• ${isEmit ? 'คายพลังงาน' : 'ต้องดูดกลืนพลังงาน'} Δ<var>E</var> = <span class="highlight">${dE.toFixed(2)} eV</span> &nbsp;|&nbsp; ความยาวคลื่นโฟตอน λ = <span class="highlight">${lamNm.toFixed(1)} nm</span> &nbsp;|&nbsp; <span class="highlight">${seriesName}</span></div>
      <div class="sub">E_i = ${Ei.toFixed(2)} eV → E_f = ${Ef.toFixed(2)} eV • จำนวนเส้นสเปกตรัมสูงสุดเมื่อตกจากชั้น n=${Math.max(ni, nf)} ลงมาทุกทางที่เป็นไปได้ = ${(Math.max(ni, nf) * (Math.max(ni, nf) - 1)) / 2} เส้น</div>
    `;
  }
}

// ---------- MODE 3: PHOTOELECTRIC EFFECT ----------
function drawAtomPhoto(ctx, W, H, reading) {
  const lamNm = parseFloat(document.getElementById('sliderPhotoLam').value);
  const intPct = parseFloat(document.getElementById('sliderPhotoInt').value);
  const vac = parseFloat(document.getElementById('sliderPhotoV').value);

  document.getElementById('lblPhotoLam').textContent = lamNm.toFixed(0);
  document.getElementById('lblPhotoInt').textContent = intPct.toFixed(0);
  document.getElementById('lblPhotoV').textContent = vac.toFixed(1);

  const hf_eV = 1239.84 / lamNm;
  const freq = 3.0e8 / (lamNm * 1e-9); // Hz
  const f0 = (photoWorkFunc * 1.602e-19) / 6.626e-34;
  const lam0Nm = 1239.84 / photoWorkFunc;
  const emitted = hf_eV >= photoWorkFunc;
  const ekMax = emitted ? (hf_eV - photoWorkFunc) : 0;
  const vs = emitted ? ekMax : 0;

  // Reach anode if ekMax + vac > 0 (since Vac is V_anode - V_cathode; negative Vac retards electrons)
  const reachRatio = !emitted ? 0 : Math.max(0, Math.min(1, (ekMax + vac) / Math.max(0.2, ekMax)));
  const currentRel = emitted ? (intPct * reachRatio) : 0;

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`ปรากฏการณ์โฟโตอิเล็กทริก — โลหะ${photoMetalName} (W = ${photoWorkFunc.toFixed(2)} eV, λ₀ = ${lam0Nm.toFixed(0)} nm)`, 24, 26);

  // Left: Vacuum Tube Chamber
  const tx = 28, ty = 54, tw = 385, th = 225;
  ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
  drawRoundedRect(ctx, tx, ty, tw, th, 16); ctx.stroke();

  // Cathode (left) & Anode (right)
  ctx.fillStyle = '#38bdf8'; ctx.fillRect(tx + 24, ty + 32, 12, th - 64);
  ctx.fillStyle = '#fbbf24'; ctx.fillRect(tx + tw - 36, ty + 32, 12, th - 64);
  ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('แคโทด (C)', tx + 14, ty + 22);
  ctx.fillStyle = '#fde68a';
  ctx.fillText(`แอโนด (A: ${vac >= 0 ? '+' : ''}${vac.toFixed(1)}V)`, tx + tw - 82, ty + 22);

  // Incident photon rays (color based on wavelength)
  let rayCol = '#a855f7';
  if (lamNm >= 400 && lamNm < 450) rayCol = '#8b5cf6';
  else if (lamNm >= 450 && lamNm < 495) rayCol = '#3b82f6';
  else if (lamNm >= 495 && lamNm < 570) rayCol = '#22c55e';
  else if (lamNm >= 570 && lamNm < 620) rayCol = '#eab308';
  else if (lamNm >= 620) rayCol = '#ef4444';

  const rayCount = Math.max(2, Math.round(intPct / 20));
  ctx.strokeStyle = rayCol; ctx.lineWidth = 2.4;
  for (let i = 0; i < rayCount; i++) {
    const hitY = ty + 56 + i * ((th - 112) / Math.max(1, rayCount - 1));
    ctx.beginPath(); ctx.moveTo(tx + 145, hitY - 38); ctx.lineTo(tx + 38, hitY); ctx.stroke();
  }

  // Photoelectrons flying from cathode to anode
  if (emitted) {
    const numE = Math.max(2, Math.round(intPct / 15));
    const travelFrac = vac >= -vs ? 1.0 : Math.max(0.12, ekMax / Math.abs(vac));
    const maxTravelX = (tw - 74) * travelFrac;
    for (let i = 0; i < numE; i++) {
      const ey = ty + 52 + ((i * 29) % (th - 104));
      const ex = tx + 44 + ((i * 53) % Math.max(20, maxTravelX));
      ctx.fillStyle = '#34d399';
      ctx.beginPath(); ctx.arc(ex, ey, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(52,211,153,0.45)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(tx + 38, ey); ctx.lineTo(ex, ey); ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#f87171'; ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('✖ hf < W (λ > λ₀) ไม่มีโฟโตอิเล็กตรอนหลุด!', tx + 76, ty + th / 2 + 4);
  }

  // Right: Ek,max vs Frequency f graph
  const gx = 456, gy = 230, gw = 235, gh = 155;
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy + 52); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();
  ctx.fillStyle = '#cbd5e1'; ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('กราฟ E_k,max กับความถี่ f (ชัน = h)', gx, gy - gh - 10);
  ctx.fillText('f (×10¹⁵ Hz)', gx + gw - 62, gy + 16);

  // Plot line from f=0 (-W) to f=1.6e15 Hz
  const fMaxPlot = 1.6e15;
  const eMaxPlot = 5.0; // eV
  function mapF(fVal) { return gx + (fVal / fMaxPlot) * gw; }
  function mapE(eVal) { return gy - (eVal / eMaxPlot) * gh; }

  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(mapF(0), Math.min(gy + 50, mapE(-photoWorkFunc)));
  ctx.lineTo(mapF(fMaxPlot), mapE((fMaxPlot * 6.626e-34) / 1.602e-19 - photoWorkFunc));
  ctx.stroke();

  // Current operating point
  const curX = Math.min(gx + gw, mapF(freq));
  const curY = mapE(ekMax);
  ctx.fillStyle = emitted ? '#34d399' : '#f87171';
  ctx.beginPath(); ctx.arc(curX, curY, 6, 0, Math.PI * 2); ctx.fill();

  reading.innerHTML = `
    <div>• พลังงานโฟตอน <var>hf</var> = <span class="highlight">${hf_eV.toFixed(2)} eV</span> &nbsp;|&nbsp; <var>E</var><sub>k,max</sub> = <span class="highlight">${ekMax.toFixed(2)} eV</span> &nbsp;|&nbsp; ศักย์หยุดยั้ง <var>V</var><sub>s</sub> = <span class="highlight">${vs.toFixed(2)} V</span> &nbsp;|&nbsp; กระแสสัมพัทธ์ = <span class="highlight">${currentRel.toFixed(0)}%</span></div>
    <div class="sub">${!emitted ? `พลังงานโฟตอน (${hf_eV.toFixed(2)} eV) น้อยกว่าฟังก์ชันงาน (${photoWorkFunc.toFixed(2)} eV) ต่อให้เพิ่มความเข้มแสงเป็น 100% ก็ไม่เกิดโฟโตอิเล็กตรอน` : (vac <= -vs ? `ความต่างศักย์ต้าน |V| ≥ V_s (${vs.toFixed(2)} V) อิเล็กตรอนที่มีพลังงานสูงสุดก็ไปไม่ถึงแอโนด (กระแส = 0)` : `ลองปรับความเข้มแสง: กระแสเปลี่ยนตามความเข้ม แต่ E_k,max และ V_s คงที่เสมอ!`)}</div>
  `;
}

// ---------- MODE 4: DE BROGLIE WAVELENGTH & STANDING WAVE ----------
function drawAtomDeb(ctx, W, H, reading) {
  const accV = parseFloat(document.getElementById('sliderDebV').value);
  const nOrbit = parseInt(document.getElementById('sliderDebN').value, 10);
  document.getElementById('lblDebV').textContent = accV.toFixed(0);
  document.getElementById('lblDebN').textContent = nOrbit;

  const h = 6.626e-34;
  const e = 1.602e-19;
  const me = 9.109e-31;
  const mp = 1.673e-27;

  const lamElec = h / Math.sqrt(2 * me * e * accV); // meters
  const lamProt = h / Math.sqrt(2 * mp * e * accV); // meters

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('คลื่นสสารของเดอบรอยล์ (λ = h / mv = h / √(2meV)) และคลื่นนิ่งในวงโคจรโบร์', 24, 26);

  // Left: Electron vs Proton de Broglie wave comparison
  const lx = 36, lw = 340;
  ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`1. คลื่นเดอบรอยล์ของอิเล็กตรอน (V = ${accV} V): λ_e = ${(lamElec * 1e9).toFixed(3)} nm`, lx, 62);

  const cyclesE = Math.max(1.5, Math.min(10, Math.sqrt(accV / 25) * 2.2));
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const t = i / 200;
    const y = 110 - Math.sin(t * cyclesE * Math.PI * 2) * 26;
    if (i === 0) ctx.moveTo(lx + t * lw, y); else ctx.lineTo(lx + t * lw, y);
  }
  ctx.stroke();

  ctx.fillStyle = '#f472b6'; ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`2. คลื่นเดอบรอยล์ของโปรตอน (V = ${accV} V): λ_p = ${(lamProt * 1e12).toFixed(3)} pm`, lx, 182);
  ctx.fillStyle = '#94a3b8'; ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('(โปรตอนมวลมากกว่าอิเล็กตรอน ~1836 เท่า ⇒ λ_p สั้นกว่า λ_e ถึง √1836 ≈ 42.8 เท่า)', lx, 200);

  const cyclesP = Math.min(26, cyclesE * 3.5);
  ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i <= 260; i++) {
    const t = i / 260;
    const y = 244 - Math.sin(t * cyclesP * Math.PI * 2) * 22;
    if (i === 0) ctx.moveTo(lx + t * lw, y); else ctx.lineTo(lx + t * lw, y);
  }
  ctx.stroke();

  // Right: Closed de Broglie standing wave on Bohr orbit (2*pi*r_n = n*lambda)
  const cx = 548, cy = 178, baseR = 82;
  ctx.strokeStyle = '#475569'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(cx, cy, baseR, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#ef4444';
  ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  for (let i = 0; i <= 360; i++) {
    const ang = (i / 360) * Math.PI * 2;
    const r = baseR + 12 * Math.sin(nOrbit * ang);
    const px = cx + r * Math.cos(ang);
    const py = cy + r * Math.sin(ang);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();

  ctx.fillStyle = '#34d399'; ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(`คลื่นนิ่งวงโคจรโบร์: 2πr_${nOrbit} = ${nOrbit}λ`, cx, 62);
  ctx.fillStyle = '#cbd5e1'; ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`(สมมูลกับ mvr = nℏ ของโบร์พอดี!)`, cx, 294);
  ctx.textAlign = 'left';

  reading.innerHTML = `
    <div>• ความยาวคลื่นเดอบรอยล์อิเล็กตรอน (ที่ <var>V</var> = ${accV} V): λ<sub>e</sub> = <span class="highlight">${(lamElec * 1e9).toFixed(3)} nm</span> &nbsp;|&nbsp; โปรตอน: λ<sub>p</sub> = <span class="highlight">${(lamProt * 1e12).toFixed(3)} pm</span></div>
    <div class="sub">เมื่อเพิ่มความต่างศักย์เร่ง V ความยาวคลื่นเดอบรอยล์ λ จะแปรผกผันกับ ${sqrtHTML('<var>V</var>')} และขนาดอะตอม/ผลึก (ระดับ 0.1 nm) ใกล้เคียงกับ λ_e จึงสังเกตการเลี้ยวเบนของอิเล็กตรอนได้ชัดเจน</div>
  `;
}


// ==================== CHAPTER 20: NUCLEAR & PARTICLE PHYSICS (6 STANDARD CASES - IPST) ====================
function buildCh20Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c20Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c20Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c20Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c20Amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#d97706"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'blue',
      title: 'แรงนิวเคลียร์อย่างเข้ม vs แรงคูลอมบ์ & แถบเสถียรภาพ (N–Z)',
      svg: `
        <!-- Left: Nucleus protons & neutrons -->
        <circle cx="88" cy="88" r="44" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="4 3"/>
        <circle cx="76" cy="76" r="10" fill="#dc2626"/><text x="76" y="79.5" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">p</text>
        <circle cx="100" cy="76" r="10" fill="#64748b"/><text x="100" y="79.5" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">n</text>
        <circle cx="88" cy="98" r="10" fill="#dc2626"/><text x="88" y="101.5" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">p</text>
        <circle cx="68" cy="100" r="10" fill="#64748b"/><text x="68" y="103.5" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">n</text>
        <circle cx="108" cy="100" r="10" fill="#64748b"/><text x="108" y="103.5" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">n</text>
        <line x1="88" y1="88" x2="132" y2="88" stroke="#0f766e" stroke-width="2" marker-end="url(#c20Green)"/>
        <text x="88" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">R = R₀A^(1/3)</text>
        <text x="88" y="164" text-anchor="middle" font-size="8.5" fill="#475569">แรงนิวเคลียร์ดึงดูดระยะสั้น</text>

        <!-- Divider -->
        <line x1="168" y1="14" x2="168" y2="170" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>

        <!-- Right: N vs Z stability band -->
        <line x1="196" y1="150" x2="340" y2="150" stroke="#334155" stroke-width="1.6" marker-end="url(#c20Blue)"/>
        <line x1="196" y1="150" x2="196" y2="20" stroke="#334155" stroke-width="1.6" marker-end="url(#c20Blue)"/>
        <text x="344" y="154" font-size="9.5" font-weight="700" fill="#334155">Z</text>
        <text x="190" y="20" text-anchor="end" font-size="9.5" font-weight="700" fill="#334155">N</text>

        <!-- N = Z line -->
        <line x1="196" y1="150" x2="318" y2="28" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.4"/>
        <text x="322" y="42" font-size="8.5" font-weight="700" fill="#64748b">N = Z</text>

        <!-- Stability curve bending up -->
        <path d="M196 150 Q238 108 266 72 T296 26" fill="none" stroke="#0f766e" stroke-width="7" opacity="0.3"/>
        <path d="M196 150 Q238 108 266 72 T296 26" fill="none" stroke="#0f766e" stroke-width="2.2"/>
        <text x="236" y="42" font-size="8.5" font-weight="700" fill="#0f766e">แถบเสถียรภาพ</text>
        <text x="236" y="54" font-size="8" fill="#0f766e">(ธาตุหนัก N &gt; Z)</text>
      `,
      eq: `<span class="eq-line"><span style="color:#34d399;"><var>R</var> = <var>R</var>₀<var>A</var><sup>1/3</sup></span> (<var>R</var>₀ ≈ 1.2×10⁻¹⁵ m) &nbsp;|&nbsp; ความหนาแน่นนิวเคลียสคงที่ (~2×10¹⁷ kg/m³)</span><span class="eq-line">ธาตุหนักต้องมีนิวตรอนมากกว่าโปรตอน (<var>N</var> &gt; <var>Z</var>) เพื่อช่วยเพิ่มแรงนิวเคลียร์ต้านแรงผลักโปรตอน</span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'green',
      title: 'กราฟพลังงานยึดเหนี่ยวต่อนิวคลีออน (BE/A กับเลขมวล A)',
      svg: `
        <!-- Axes -->
        <line x1="42" y1="152" x2="334" y2="152" stroke="#334155" stroke-width="1.8" marker-end="url(#c20Blue)"/>
        <line x1="42" y1="152" x2="42" y2="20" stroke="#334155" stroke-width="1.8" marker-end="url(#c20Blue)"/>
        <text x="338" y="156" font-size="9.5" font-weight="700" fill="#334155">A</text>
        <text x="38" y="18" text-anchor="end" font-size="9" font-weight="700" fill="#334155">BE/A</text>

        <!-- Curve -->
        <path d="M46 140 Q58 58 76 58 Q106 34 146 32 Q220 36 318 52" fill="none" stroke="#1d4ed8" stroke-width="2.6"/>

        <!-- Peak Fe-56 -->
        <circle cx="146" cy="32" r="4.5" fill="#dc2626"/>
        <text x="146" y="23" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">⁵⁶Fe (~8.8 MeV) เสถียรสุด</text>

        <!-- He-4 & U-235 -->
        <circle cx="62" cy="64" r="3.5" fill="#0f766e"/>
        <text x="72" y="76" font-size="8.5" font-weight="700" fill="#0f766e">⁴He</text>
        <circle cx="312" cy="51" r="3.5" fill="#d97706"/>
        <text x="308" y="42" text-anchor="end" font-size="8.5" font-weight="700" fill="#b45309">²³⁵U</text>

        <!-- Fusion & Fission arrows -->
        <line x1="60" y1="120" x2="122" y2="120" stroke="#0f766e" stroke-width="2" marker-end="url(#c20Green)"/>
        <text x="90" y="114" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">ฟิวชัน (รวมตัว)</text>

        <line x1="306" y1="120" x2="196" y2="120" stroke="#d97706" stroke-width="2" marker-end="url(#c20Amber)"/>
        <text x="252" y="114" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">ฟิชชัน (แตกตัว)</text>
      `,
      eq: `<span class="eq-line"><span style="color:#fbbf24;"><var>BE</var> = Δ<var>m</var>(u) × 931.5 MeV</span> &nbsp;|&nbsp; <span style="color:#34d399;">${fracHTML('<var>BE</var>', '<var>A</var>')} ยิ่งมาก นิวเคลียสยิ่งเสถียร</span></span><span class="eq-line">ทั้งฟิวชัน (รวมธาตุเบา) และฟิชชัน (แตกธาตุหนัก) ทำให้ผลิตภัณฑ์มี BE/A สูงขึ้นจึงคายพลังงาน</span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'red',
      title: 'การเบนของรังสี α, β⁻, γ ในสนามแม่เหล็ก & อำนาจทะลุทะลวง',
      svg: `
        <!-- Left: Magnetic deflection -->
        <rect x="20" y="34" width="144" height="122" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
        <text x="150" y="50" text-anchor="end" font-size="9.5" font-weight="700" fill="#0284c7">⊗ B (พุ่งเข้า)</text>
        <rect x="64" y="138" width="24" height="18" rx="2" fill="#475569"/>

        <!-- gamma straight -->
        <line x1="76" y1="138" x2="76" y2="42" stroke="#0f766e" stroke-width="2.2" marker-end="url(#c20Green)"/>
        <text x="84" y="54" font-size="10" font-weight="700" fill="#0f766e">γ</text>

        <!-- alpha slight left -->
        <path d="M76 138 Q72 90 48 48" fill="none" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c20Red)"/>
        <text x="38" y="54" font-size="10" font-weight="700" fill="#dc2626">α (+)</text>

        <!-- beta- sharp right -->
        <path d="M76 138 Q94 94 146 66" fill="none" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#c20Blue)"/>
        <text x="140" y="84" font-size="10" font-weight="700" fill="#1d4ed8">β⁻ (−)</text>

        <!-- Right: Penetration -->
        <rect x="226" y="40" width="8" height="114" fill="#fef3c7" stroke="#d97706"/>
        <text x="230" y="32" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b45309">กระดาษ</text>

        <rect x="274" y="40" width="12" height="114" fill="#dbeafe" stroke="#1d4ed8"/>
        <text x="280" y="32" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">แผ่น Al</text>

        <rect x="322" y="40" width="20" height="114" fill="#cbd5e1" stroke="#334155"/>
        <text x="332" y="32" text-anchor="middle" font-size="8.5" font-weight="700" fill="#334155">ตะกั่ว</text>

        <!-- Rays -->
        <line x1="184" y1="68" x2="224" y2="68" stroke="#dc2626" stroke-width="2.5" marker-end="url(#c20Red)"/>
        <text x="186" y="62" font-size="9.5" font-weight="700" fill="#dc2626">α</text>

        <line x1="184" y1="100" x2="272" y2="100" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#c20Blue)"/>
        <text x="186" y="94" font-size="9.5" font-weight="700" fill="#1d4ed8">β</text>

        <line x1="184" y1="132" x2="334" y2="132" stroke="#0f766e" stroke-width="2.2" stroke-dasharray="5 2" marker-end="url(#c20Green)"/>
        <text x="186" y="126" font-size="9.5" font-weight="700" fill="#0f766e">γ</text>
      `,
      eq: `<span class="eq-line">อำนาจทะลุทะลวง: <span style="color:#34d399;">γ &gt; β &gt; α</span> &nbsp;|&nbsp; การทำให้เกิดไอออน: <span style="color:#fca5a5;">α &gt; β &gt; γ</span></span><span class="eq-line">β⁻ เบนในสนาม B มากกว่ารังสี α เพราะมวลน้อยกว่ามาก • γ เป็นกลางจึงไม่เบี่ยงเบน</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'amber',
      title: 'กราฟการสลายตัวกัมมันตรังสี & ครึ่งชีวิต (Half-Life)',
      svg: `
        <!-- Axes -->
        <line x1="48" y1="146" x2="328" y2="146" stroke="#334155" stroke-width="1.8" marker-end="url(#c20Blue)"/>
        <line x1="48" y1="146" x2="48" y2="20" stroke="#334155" stroke-width="1.8" marker-end="url(#c20Blue)"/>
        <text x="334" y="150" font-size="10" font-weight="700" fill="#334155">t</text>
        <text x="42" y="20" text-anchor="end" font-size="10" font-weight="700" fill="#334155">N</text>

        <!-- Exponential decay curve -->
        <path d="M48 34 Q100 94 126 90 Q175 120 204 118 Q255 134 282 132 L322 139" fill="none" stroke="#dc2626" stroke-width="2.6"/>

        <!-- Points at T, 2T, 3T -->
        <circle cx="48" cy="34" r="4" fill="#dc2626"/><text x="42" y="38" text-anchor="end" font-size="9" font-weight="700" fill="#334155">N₀</text>

        <line x1="126" y1="90" x2="126" y2="146" stroke="#64748b" stroke-dasharray="3 3"/>
        <line x1="48" y1="90" x2="126" y2="90" stroke="#64748b" stroke-dasharray="3 3"/>
        <circle cx="126" cy="90" r="4" fill="#1d4ed8"/>
        <text x="42" y="94" text-anchor="end" font-size="8.5" font-weight="700" fill="#1d4ed8">N₀/2</text>
        <text x="126" y="160" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">T½</text>

        <line x1="204" y1="118" x2="204" y2="146" stroke="#64748b" stroke-dasharray="3 3"/>
        <circle cx="204" cy="118" r="4" fill="#0f766e"/>
        <text x="204" y="160" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">2T½</text>
        <text x="204" y="110" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f766e">N₀/4</text>

        <line x1="282" y1="132" x2="282" y2="146" stroke="#64748b" stroke-dasharray="3 3"/>
        <circle cx="282" cy="132" r="4" fill="#d97706"/>
        <text x="282" y="160" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">3T½</text>
        <text x="282" y="124" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b45309">N₀/8</text>
      `,
      eq: `<span class="eq-line"><span style="color:#fbbf24;"><var>N</var> = <var>N</var>₀(${fracHTML('1', '2')})<sup><var>t</var>/<var>T</var><sub>1/2</sub></sup></span> &nbsp;|&nbsp; <var>A</var> = λ<var>N</var> &nbsp;|&nbsp; <span style="color:#34d399;"><var>T</var><sub>1/2</sub> = ${fracHTML('0.693', 'λ')}</span></span><span class="eq-line">ทุกช่วงเวลา <var>T</var><sub>1/2</sub> ปริมาณนิวเคลียสกัมมันตรังสีจะลดลงเหลือครึ่งหนึ่งของก่อนหน้าเสมอ</span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: 'blue',
      title: 'ปฏิกิริยาฟิชชันลูกโซ่ (²³⁵U) vs ปฏิกิริยาฟิวชัน (²H + ³H)',
      svg: `
        <!-- Left: Fission -->
        <text x="86" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">ฟิชชัน (แตกนิวเคลียสหนัก)</text>
        <circle cx="26" cy="92" r="5" fill="#475569"/>
        <line x1="32" y1="92" x2="54" y2="92" stroke="#475569" stroke-width="1.8" marker-end="url(#c20Blue)"/>
        <circle cx="72" cy="92" r="18" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="72" y="95" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">²³⁵U</text>

        <line x1="90" y1="84" x2="122" y2="58" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#c20Blue)"/>
        <line x1="90" y1="100" x2="122" y2="126" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#c20Blue)"/>
        <circle cx="138" cy="52" r="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
        <text x="138" y="55" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">¹⁴¹Ba</text>
        <circle cx="138" cy="132" r="11" fill="#dcfce7" stroke="#0f766e" stroke-width="1.6"/>
        <text x="138" y="135" text-anchor="middle" font-size="8.5" font-weight="700" fill="#065f46">⁹²Kr</text>
        <text x="136" y="95" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">+ 3n + ~200 MeV</text>

        <!-- Divider -->
        <line x1="184" y1="14" x2="184" y2="168" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>

        <!-- Right: Fusion -->
        <text x="272" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">ฟิวชัน (รวมนิวเคลียสเบา)</text>
        <circle cx="212" cy="64" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
        <text x="212" y="67" text-anchor="middle" font-size="8.5" font-weight="700" fill="#991b1b">²H</text>
        <circle cx="212" cy="122" r="11" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
        <text x="212" y="125" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">³H</text>

        <line x1="224" y1="70" x2="256" y2="88" stroke="#dc2626" stroke-width="1.8" marker-end="url(#c20Red)"/>
        <line x1="224" y1="116" x2="256" y2="98" stroke="#d97706" stroke-width="1.8" marker-end="url(#c20Amber)"/>

        <circle cx="276" cy="93" r="15" fill="#dcfce7" stroke="#0f766e" stroke-width="2"/>
        <text x="276" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">⁴He</text>
        <line x1="292" y1="93" x2="322" y2="93" stroke="#0f766e" stroke-width="1.8" marker-end="url(#c20Green)"/>
        <text x="328" y="96" font-size="9" font-weight="700" fill="#334155">+ n</text>
        <text x="276" y="140" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">+ 17.6 MeV (อุณหภูมิสูงมาก)</text>
      `,
      eq: `<span class="eq-line">ฟิชชัน: <span style="color:#93c5fd;">²³⁵U + ¹n → ¹⁴¹Ba + ⁹²Kr + 3¹n + Q</span> &nbsp;|&nbsp; ฟิวชัน: <span style="color:#34d399;">²H + ³H → ⁴He + ¹n + Q</span></span><span class="eq-line">ทั้งสองปฏิกิริยาอนุรักษ์ผลรวมเลขมวล ∑<var>A</var>, เลขอะตอม ∑<var>Z</var> และเปลี่ยนส่วนพร่องมวลเป็นพลังงาน</span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: 'green',
      title: 'โครงสร้างควาร์กของโปรตอน–นิวตรอน & แบบจำลองมาตรฐาน',
      svg: `
        <!-- Proton (uud) -->
        <circle cx="82" cy="76" r="38" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <circle cx="70" cy="64" r="11" fill="#dc2626"/><text x="70" y="67.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">u</text>
        <circle cx="96" cy="64" r="11" fill="#dc2626"/><text x="96" y="67.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">u</text>
        <circle cx="82" cy="92" r="11" fill="#1d4ed8"/><text x="82" y="95.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">d</text>
        <text x="82" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">โปรตอน (uud)</text>
        <text x="82" y="146" text-anchor="middle" font-size="8.5" fill="#475569">+⅔ + ⅔ − ⅓ = +1e</text>

        <!-- Neutron (udd) -->
        <circle cx="196" cy="76" r="38" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <circle cx="196" cy="58" r="11" fill="#dc2626"/><text x="196" y="61.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">u</text>
        <circle cx="182" cy="86" r="11" fill="#1d4ed8"/><text x="182" y="89.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">d</text>
        <circle cx="210" cy="86" r="11" fill="#1d4ed8"/><text x="210" y="89.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">d</text>
        <text x="196" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#0284c7">นิวตรอน (udd)</text>
        <text x="196" y="146" text-anchor="middle" font-size="8.5" fill="#475569">+⅔ − ⅓ − ⅓ = 0</text>

        <!-- Standard Model Mini Summary Box -->
        <rect x="252" y="24" width="94" height="40" rx="5" fill="#ede9fe" stroke="#7c3aed"/>
        <text x="299" y="40" text-anchor="middle" font-size="9" font-weight="700" fill="#5b21b6">ควาร์ก (6)</text>
        <text x="299" y="54" text-anchor="middle" font-size="8" fill="#6d28d9">u, d, c, s, t, b</text>

        <rect x="252" y="72" width="94" height="40" rx="5" fill="#dcfce7" stroke="#0f766e"/>
        <text x="299" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">เลปตอน (6)</text>
        <text x="299" y="102" text-anchor="middle" font-size="8" fill="#0f766e">e, μ, τ &amp; ν</text>

        <rect x="252" y="120" width="94" height="42" rx="5" fill="#fef3c7" stroke="#d97706"/>
        <text x="299" y="136" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">โบซอน (5)</text>
        <text x="299" y="150" text-anchor="middle" font-size="8" fill="#b45309">γ, g, W±, Z⁰, H⁰</text>
      `,
      eq: `<span class="eq-line">โปรตอนและนิวตรอนไม่ใช่อนุภาคมูลฐาน แต่เป็น <span style="color:#fbbf24;">แบริออน</span> ที่ประกอบจากควาร์ก 3 ตัว</span><span class="eq-line">ยึดเข้าด้วยกันด้วย <span style="color:#34d399;">กลูออน (g)</span> • อิเล็กตรอนเป็นอนุภาคมูลฐานกลุ่มเลปตอน (ไม่ประกอบจากควาร์ก)</span>`
    }
  ];

  const grid = document.getElementById('ch20CasesGrid');
  if (!grid) return;
  grid.innerHTML = cases.map(c => `
    <div class="decomp-card">
      <div>
        <h5><span class="pill ${c.badgeClass}">${c.badge}</span> ${c.title}</h5>
        <div class="decomp-svg-wrap">
          <svg viewBox="0 0 360 185" width="100%" height="auto">${markerDefs}${c.svg}</svg>
        </div>
      </div>
      <div class="decomp-eq">${c.eq}</div>
    </div>
  `).join('');
}

// ==================== CH 20: INTERACTIVE NUCLEAR & PARTICLE SIMULATOR (4 MODES - IPST) ====================
let nucSimMode = 'half';
let halfLifeVal = 5730;
let halfLifeUnit = 'ปี';
let halfIsoName = 'คาร์บอน-14 (¹⁴C)';

const beNuclides = [
  { id: 'btnBeH2', sym: '²₁H', name: 'ดิวเทอเรียม', A: 2, Z: 1, dm: 0.002388, be: 2.225, bea: 1.112 },
  { id: 'btnBeHe4', sym: '⁴₂He', name: 'ฮีเลียม-4', A: 4, Z: 2, dm: 0.030377, be: 28.30, bea: 7.074 },
  { id: 'btnBeC12', sym: '¹²₆C', name: 'คาร์บอน-12', A: 12, Z: 6, dm: 0.09894, be: 92.16, bea: 7.680 },
  { id: 'btnBeO16', sym: '¹⁶₈O', name: 'ออกซิเจน-16', A: 16, Z: 8, dm: 0.13700, be: 127.62, bea: 7.976 },
  { id: 'btnBeFe56', sym: '⁵⁶₂₆Fe', name: 'เหล็ก-56', A: 56, Z: 26, dm: 0.52846, be: 492.26, bea: 8.790 },
  { id: 'btnBeU235', sym: '²³⁵₉₂U', name: 'ยูเรเนียม-235', A: 235, Z: 92, dm: 1.9150, be: 1783.9, bea: 7.591 }
];
let selBeIdx = 4;
let selNucRx = 'alpha';
let quarkTriple = ['u', 'u', 'd'];
let quarkBetaView = false;

function setNucMode(mode) {
  nucSimMode = mode;
  ['btnNucHalf', 'btnNucBe', 'btnNucReact', 'btnNucQuark'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const map = { half: 'btnNucHalf', be: 'btnNucBe', react: 'btnNucReact', quark: 'btnNucQuark' };
  const b = document.getElementById(map[mode]);
  if (b) b.classList.add('active-tab');

  document.getElementById('nucHalfControls').style.display = mode === 'half' ? 'block' : 'none';
  document.getElementById('nucBeControls').style.display = mode === 'be' ? 'block' : 'none';
  document.getElementById('nucReactControls').style.display = mode === 'react' ? 'block' : 'none';
  document.getElementById('nucQuarkControls').style.display = mode === 'quark' ? 'block' : 'none';
  drawNuclearCanvas();
}

function setHalfPreset(tHalf, unit, name) {
  halfLifeVal = tHalf;
  halfLifeUnit = unit;
  halfIsoName = name;
  ['btnIsoC14', 'btnIsoI131', 'btnIsoCo60', 'btnIsoTc99'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  if (tHalf === 5730) document.getElementById('btnIsoC14').classList.add('active-tab');
  else if (tHalf === 8) document.getElementById('btnIsoI131').classList.add('active-tab');
  else if (tHalf === 5.27) document.getElementById('btnIsoCo60').classList.add('active-tab');
  else document.getElementById('btnIsoTc99').classList.add('active-tab');
  drawNuclearCanvas();
}

function setBeNuclide(idx) {
  selBeIdx = idx;
  beNuclides.forEach((item, i) => {
    const el = document.getElementById(item.id);
    if (el) el.classList.toggle('active-tab', i === idx);
  });
  drawNuclearCanvas();
}

function setNucReaction(rx) {
  selNucRx = rx;
  ['btnRxAlpha', 'btnRxBetaM', 'btnRxBetaP', 'btnRxGamma', 'btnRxFission', 'btnRxFusion'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const map = { alpha: 'btnRxAlpha', betam: 'btnRxBetaM', betap: 'btnRxBetaP', gamma: 'btnRxGamma', fission: 'btnRxFission', fusion: 'btnRxFusion' };
  const b = document.getElementById(map[rx]);
  if (b) b.classList.add('active-tab');
  drawNuclearCanvas();
}

function updateQuarkButtons() {
  quarkTriple.forEach((q, idx) => {
    const el = document.getElementById('lblQ' + idx);
    if (el) el.textContent = q === 'u' ? 'u (+⅔e)' : 'd (−⅓e)';
  });
  ['btnQProton', 'btnQNeutron', 'btnQDeltaPP', 'btnQDeltaM', 'btnQBetaMode'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  if (quarkBetaView) {
    document.getElementById('btnQBetaMode').classList.add('active-tab');
  } else {
    const uCnt = quarkTriple.filter(q => q === 'u').length;
    if (uCnt === 2) document.getElementById('btnQProton').classList.add('active-tab');
    else if (uCnt === 1) document.getElementById('btnQNeutron').classList.add('active-tab');
    else if (uCnt === 3) document.getElementById('btnQDeltaPP').classList.add('active-tab');
    else document.getElementById('btnQDeltaM').classList.add('active-tab');
  }
}

function setQuarkCombo(q0, q1, q2) {
  quarkBetaView = false;
  quarkTriple = [q0, q1, q2];
  updateQuarkButtons();
  drawNuclearCanvas();
}

function flipQuark(idx) {
  quarkBetaView = false;
  quarkTriple[idx] = quarkTriple[idx] === 'u' ? 'd' : 'u';
  updateQuarkButtons();
  drawNuclearCanvas();
}

function toggleQuarkBeta() {
  quarkBetaView = !quarkBetaView;
  updateQuarkButtons();
  drawNuclearCanvas();
}

function drawNuclearCanvas() {
  const canvas = document.getElementById('nuclearCanvas');
  const reading = document.getElementById('nuclearReading');
  if (!canvas || !reading) return;

  const dpr = window.devicePixelRatio || 1;
  const W = 720, H = 335;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  if (nucSimMode === 'half') {
    drawNucHalf(ctx, W, H, reading);
  } else if (nucSimMode === 'be') {
    drawNucBe(ctx, W, H, reading);
  } else if (nucSimMode === 'react') {
    drawNucReact(ctx, W, H, reading);
  } else {
    drawNucQuark(ctx, W, H, reading);
  }

  ctx.restore();
}

// ---------- MODE 1: HALF-LIFE & DECAY CURVE ----------
function drawNucHalf(ctx, W, H, reading) {
  const nHalf = parseFloat(document.getElementById('sliderNucT').value);
  const N0 = parseInt(document.getElementById('sliderNucN0').value, 10);
  document.getElementById('lblNucT').textContent = nHalf.toFixed(2);
  document.getElementById('lblNucN0').textContent = N0;

  const fracRemain = Math.pow(0.5, nHalf);
  const Nremain = N0 * fracRemain;
  const Ndecayed = N0 - Nremain;
  const elapsed = nHalf * halfLifeVal;
  const lam = Math.LN2 / halfLifeVal;

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`การสลายตัวของ${halfIsoName} (T½ = ${halfLifeVal} ${halfLifeUnit}) — N = N₀(½)^(t/T½)`, 24, 26);

  // Left: 10x10 visual grid of 100 sample nuclei
  const gx = 32, gy = 54, cell = 22;
  const remainDots = Math.round(fracRemain * 100);
  // Deterministic shuffled order so nuclei decay randomly across the sample
  for (let i = 0; i < 100; i++) {
    const r = Math.floor(i / 10), c = i % 10;
    const rank = (i * 37 + 13) % 100;
    const isAlive = rank < remainDots;
    ctx.fillStyle = isAlive ? '#38bdf8' : '#f97316';
    ctx.beginPath();
    ctx.arc(gx + c * cell + 11, gy + r * cell + 11, 7.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`● ยังไม่สลาย: ${(fracRemain * 100).toFixed(1)}%`, gx, 294);
  ctx.fillStyle = '#fdba74';
  ctx.fillText(`● สลายแล้ว: ${((1 - fracRemain) * 100).toFixed(1)}%`, gx + 126, 294);

  // Right: Exponential Decay Graph
  const ox = 310, oy = 278, gw = 375, gh = 205;
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(ox, oy - gh); ctx.lineTo(ox, oy); ctx.lineTo(ox + gw, oy); ctx.stroke();

  ctx.fillStyle = '#cbd5e1'; ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('สัดส่วนที่เหลือ (N / N₀)', ox + 6, oy - gh - 8);
  ctx.fillText('เวลา (จำนวนเท่าของ T½)', ox + gw - 120, oy + 32);

  // Grid & ticks 0..5 T1/2
  for (let k = 0; k <= 5; k++) {
    const tx = ox + (k / 5) * gw;
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(tx, oy - gh); ctx.lineTo(tx, oy); ctx.stroke();
    ctx.fillStyle = '#94a3b8'; ctx.font = '10.5px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`${k}T½`, tx, oy + 16);
  }
  ctx.textAlign = 'right';
  [1, 0.5, 0.25].forEach(v => {
    const ty = oy - v * gh;
    ctx.strokeStyle = '#334155'; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(ox, ty); ctx.lineTo(ox + gw, ty); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`${Math.round(v * 100)}%`, ox - 6, ty + 4);
  });
  ctx.textAlign = 'left';

  // Plot curve
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.8;
  ctx.beginPath();
  for (let i = 0; i <= 150; i++) {
    const t = (i / 150) * 5;
    const x = ox + (t / 5) * gw;
    const y = oy - Math.pow(0.5, t) * gh;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Current marker
  const curX = ox + (nHalf / 5) * gw;
  const curY = oy - fracRemain * gh;
  ctx.strokeStyle = '#fbbf24'; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(curX, oy); ctx.lineTo(curX, curY); ctx.lineTo(ox, curY); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#f87171';
  ctx.beginPath(); ctx.arc(curX, curY, 6.5, 0, Math.PI * 2); ctx.fill();

  reading.innerHTML = `
    <div>• เวลาที่ผ่านไป <var>t</var> = <span class="highlight">${elapsed.toFixed(elapsed >= 100 ? 0 : 2)} ${halfLifeUnit}</span> &nbsp;|&nbsp; เหลืออยู่ <var>N</var> = <span class="highlight">${Nremain.toFixed(1)}</span> &nbsp;|&nbsp; สลายไปแล้ว Δ<var>N</var> = <span class="highlight">${Ndecayed.toFixed(1)}</span></div>
    <div class="sub">ค่าคงตัวการสลายตัว λ = 0.693 / T½ = ${lam.toExponential(2)} ต่อ${halfLifeUnit} • กัมมันตภาพ A ลดลงในสัดส่วนเดียวกับ N คือเหลือ ${(fracRemain * 100).toFixed(2)}% ของ A₀</div>
  `;
}

// ---------- MODE 2: MASS DEFECT & BINDING ENERGY PER NUCLEON ----------
function drawNucBe(ctx, W, H, reading) {
  const cur = beNuclides[selBeIdx];
  const R_fm = 1.2 * Math.pow(cur.A, 1 / 3);

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`กราฟพลังงานยึดเหนี่ยวต่อนิวคลีออน (BE/A) และเสถียรภาพของ ${cur.sym} (${cur.name})`, 24, 26);

  // Left: BE/A vs A Curve
  const ox = 56, oy = 278, gw = 408, gh = 206;
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(ox, oy - gh); ctx.lineTo(ox, oy); ctx.lineTo(ox + gw, oy); ctx.stroke();
  ctx.fillStyle = '#cbd5e1'; ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('BE / A (MeV / นิวคลีออน)', ox + 6, oy - gh - 8);
  ctx.fillText('เลขมวล (A)', ox + gw - 54, oy + 26);

  // Axis ticks
  [0, 50, 100, 150, 200, 250].forEach(a => {
    const x = ox + (a / 250) * gw;
    ctx.fillStyle = '#94a3b8'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(String(a), x, oy + 15);
  });
  ctx.textAlign = 'right';
  [2, 4, 6, 8, 9].forEach(b => {
    const y = oy - (b / 10) * gh;
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(ox, y); ctx.lineTo(ox + gw, y); ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(String(b), ox - 8, y + 4);
  });
  ctx.textAlign = 'left';

  // Approximate real BE/A curve points
  const curvePts = [
    [2, 1.11], [3, 2.83], [4, 7.07], [7, 5.60], [12, 7.68], [16, 7.98],
    [28, 8.45], [40, 8.55], [56, 8.79], [90, 8.71], [120, 8.50], [160, 8.20], [200, 7.90], [235, 7.59], [238, 7.57]
  ];
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  curvePts.forEach((pt, idx) => {
    const x = ox + (pt[0] / 250) * gw;
    const y = oy - (pt[1] / 10) * gh;
    if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Plot all 6 selectable nuclides
  beNuclides.forEach((item, idx) => {
    const x = ox + (item.A / 250) * gw;
    const y = oy - (item.bea / 10) * gh;
    const isSel = idx === selBeIdx;
    ctx.fillStyle = isSel ? '#f87171' : '#34d399';
    ctx.beginPath(); ctx.arc(x, y, isSel ? 7 : 4.2, 0, Math.PI * 2); ctx.fill();
    if (isSel) {
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#fde047'; ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
      ctx.fillText(`${item.sym} (${item.bea.toFixed(2)})`, Math.min(ox + gw - 76, x + 8), Math.max(oy - gh + 16, y - 10));
    }
  });

  // Fusion / Fission zone labels
  ctx.fillStyle = '#34d399'; ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('← โซนฟิวชัน (รวมแล้วเสถียรขึ้น)', ox + 12, oy - 18);
  ctx.fillStyle = '#fbbf24';
  ctx.fillText('โซนฟิชชัน (แตกแล้วเสถียรขึ้น) →', ox + 215, oy - 18);

  // Right: Data Card for Selected Nuclide
  ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.8;
  drawRoundedRect(ctx, 488, 56, 208, 224, 10); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#fde047'; ctx.font = 'bold 15px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`${cur.sym} — ${cur.name}`, 504, 86);

  ctx.fillStyle = '#f8fafc'; ctx.font = '12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`โปรตอน Z = ${cur.Z} | นิวตรอน N = ${cur.A - cur.Z}`, 504, 114);
  ctx.fillText(`ส่วนพร่องมวล Δm = ${cur.dm.toFixed(4)} u`, 504, 140);
  ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`BE = ${cur.be.toFixed(2)} MeV`, 504, 170);
  ctx.fillStyle = '#34d399';
  ctx.fillText(`BE/A = ${cur.bea.toFixed(3)} MeV/นิวคลีออน`, 504, 196);
  ctx.fillStyle = '#cbd5e1'; ctx.font = '12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`รัศมี R = R₀A^(1/3) = ${R_fm.toFixed(2)} fm`, 504, 226);
  ctx.fillStyle = '#94a3b8'; ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('(1 fm = 10⁻¹⁵ m, 1 u = 931.5 MeV)', 504, 254);

  reading.innerHTML = `
    <div>• <span class="highlight">${cur.sym} (${cur.name})</span>: Δ<var>m</var> = <span class="highlight">${cur.dm.toFixed(4)} u</span> &nbsp;|&nbsp; <var>BE</var> = <span class="highlight">${cur.be.toFixed(2)} MeV</span> &nbsp;|&nbsp; <var>BE/A</var> = <span class="highlight">${cur.bea.toFixed(3)} MeV/นิวคลีออน</span></div>
    <div class="sub">⁵⁶Fe มีค่า BE/A สูงสุด (~8.79 MeV/นิวคลีออน) จึงเสถียรมากที่สุด • นิวเคลียสเบากว่า Fe จะเสถียรขึ้นเมื่อเกิดฟิวชัน ส่วนหนักกว่า Fe จะเสถียรขึ้นเมื่อเกิดฟิชชัน</div>
  `;
}

// ---------- MODE 3: DECAY EQUATIONS & FISSION/FUSION ----------
function drawNucReact(ctx, W, H, reading) {
  const rxData = {
    alpha: {
      title: 'การสลายให้แอลฟา (Alpha Decay) — เลขมวลลด 4, เลขอะตอมลด 2',
      lhs: [{ sym: '²²⁶₈₈Ra', r: 34, col: '#38bdf8', sub: 'เรเดียม-226' }],
      rhs: [
        { sym: '²²²₈₆Rn', r: 30, col: '#34d399', sub: 'เรดอน-222' },
        { sym: '⁴₂He (α)', r: 16, col: '#f87171', sub: 'อนุภาคแอลฟา' }
      ],
      sumA: '226 = 222 + 4', sumZ: '88 = 86 + 2',
      qText: '+4.87 MeV (คายพลังงาน)',
      note: 'นิวเคลียสขนาดใหญ่เกินไปปล่อยอนุภาคแอลฟา (2p + 2n) เพื่อลดจำนวนโปรตอนและเพิ่มความเสถียร'
    },
    betam: {
      title: 'การสลายให้บีตาลบ (Beta-Minus Decay) — นิวตรอนเปลี่ยนเป็นโปรตอน',
      lhs: [{ sym: '¹⁴₆C', r: 30, col: '#38bdf8', sub: 'คาร์บอน-14' }],
      rhs: [
        { sym: '¹⁴₇N', r: 30, col: '#34d399', sub: 'ไนโตรเจน-14' },
        { sym: '⁰₋₁e (β⁻)', r: 14, col: '#fbbf24', sub: 'อิเล็กตรอน' },
        { sym: 'ν̄_e', r: 11, col: '#a78bfa', sub: 'แอนตินิวทริโน' }
      ],
      sumA: '14 = 14 + 0 + 0', sumZ: '6 = 7 + (−1) + 0',
      qText: '+0.156 MeV (คายพลังงาน)',
      note: 'เกิดขึ้นในนิวเคลียสที่มีนิวตรอนมากเกินไป: n → p + e⁻ + ν̄_e (เลขมวล A คงเดิม, เลขอะตอม Z เพิ่มขึ้น 1)'
    },
    betap: {
      title: 'การสลายให้บีตาบวก (Beta-Plus Decay) — โปรตอนเปลี่ยนเป็นนิวตรอน',
      lhs: [{ sym: '¹¹₆C', r: 30, col: '#38bdf8', sub: 'คาร์บอน-11' }],
      rhs: [
        { sym: '¹¹₅B', r: 30, col: '#34d399', sub: 'โบรอน-11' },
        { sym: '⁰₊₁e (β⁺)', r: 14, col: '#f472b6', sub: 'โพซิตรอน' },
        { sym: 'ν_e', r: 11, col: '#a78bfa', sub: 'นิวทริโน' }
      ],
      sumA: '11 = 11 + 0 + 0', sumZ: '6 = 5 + (+1) + 0',
      qText: '+0.96 MeV (คายพลังงาน)',
      note: 'เกิดขึ้นในนิวเคลียสที่มีโปรตอนมากเกินไป: p → n + e⁺ + ν_e (เลขมวล A คงเดิม, เลขอะตอม Z ลดลง 1)'
    },
    gamma: {
      title: 'การสลายให้รังสีแกมมา (Gamma Decay) — ลดระดับพลังงานจากสถานะกระตุ้น',
      lhs: [{ sym: '⁶⁰₂₈Ni*', r: 32, col: '#fbbf24', sub: 'นิกเกิล-60 (กระตุ้น)' }],
      rhs: [
        { sym: '⁶⁰₂₈Ni', r: 32, col: '#34d399', sub: 'นิกเกิล-60 (พื้น)' },
        { sym: '⁰₀γ', r: 15, col: '#f87171', sub: 'โฟตอนแกมมา' }
      ],
      sumA: '60 = 60 + 0', sumZ: '28 = 28 + 0',
      qText: '+2.50 MeV (โฟตอนพลังงานสูง)',
      note: 'นิวเคลียสเปลี่ยนจากสถานะกระตุ้นลงสู่สถานะพื้น ไม่มีการเปลี่ยนชนิดธาตุ (ทั้ง A และ Z คงเดิม)'
    },
    fission: {
      title: 'ปฏิกิริยาฟิชชัน (Nuclear Fission) — ยูเรเนียม-235 แตกตัวด้วยนิวตรอนช้า',
      lhs: [
        { sym: '²³⁵₉₂U', r: 34, col: '#38bdf8', sub: 'ยูเรเนียม-235' },
        { sym: '¹₀n', r: 14, col: '#94a3b8', sub: 'นิวตรอนช้า' }
      ],
      rhs: [
        { sym: '¹⁴¹₅₆Ba', r: 26, col: '#fbbf24', sub: 'แบเรียม-141' },
        { sym: '⁹²₃₆Kr', r: 23, col: '#34d399', sub: 'คริปทอน-92' },
        { sym: '3(¹₀n)', r: 15, col: '#f87171', sub: '3 นิวตรอน' }
      ],
      sumA: '235 + 1 = 141 + 92 + 3(1) = 236', sumZ: '92 + 0 = 56 + 36 + 0 = 92',
      qText: '+200 MeV (Δm ≈ 0.215 u)',
      note: 'นิวตรอน 3 ตัวที่เกิดขึ้นจะวิ่งไปชน ²³⁵U อะตอมอื่นต่อเนื่องเป็นปฏิกิริยาลูกโซ่ (Chain Reaction)'
    },
    fusion: {
      title: 'ปฏิกิริยาฟิวชัน (Nuclear Fusion) — ดิวเทอเรียมรวมกับทริเทียม',
      lhs: [
        { sym: '²₁H', r: 22, col: '#38bdf8', sub: 'ดิวเทอเรียม' },
        { sym: '³₁H', r: 24, col: '#fbbf24', sub: 'ทริเทียม' }
      ],
      rhs: [
        { sym: '⁴₂He', r: 26, col: '#34d399', sub: 'ฮีเลียม-4' },
        { sym: '¹₀n', r: 14, col: '#f87171', sub: 'นิวตรอน' }
      ],
      sumA: '2 + 3 = 4 + 1 = 5', sumZ: '1 + 1 = 2 + 0 = 2',
      qText: '+17.6 MeV (Δm ≈ 0.0189 u)',
      note: 'ให้พลังงานต่อหน่วยมวลสูงกว่าฟิชชันหลายเท่า แต่ต้องใช้อุณหภูมิสูงมาก (~10⁸ K) เพื่อเอาชนะแรงผลักคูลอมบ์'
    }
  };

  const d = rxData[selNucRx];
  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(d.title, 24, 26);

  // Draw LHS particles
  const cy = 142;
  const lhsStart = d.lhs.length === 1 ? 145 : 88;
  d.lhs.forEach((p, idx) => {
    const px = lhsStart + idx * 105;
    if (idx > 0) {
      ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('+', px - 52, cy + 7);
    }
    ctx.fillStyle = p.col;
    ctx.beginPath(); ctx.arc(px, cy, p.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(p.sym, px, cy + 4);
    ctx.fillStyle = '#cbd5e1'; ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(p.sub, px, cy + p.r + 18);
  });

  // Big Reaction Arrow
  const arrowX1 = 262, arrowX2 = 330;
  ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(arrowX1, cy); ctx.lineTo(arrowX2, cy); ctx.stroke();
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath(); ctx.moveTo(arrowX2 + 10, cy); ctx.lineTo(arrowX2 - 4, cy - 8); ctx.lineTo(arrowX2 - 4, cy + 8); ctx.closePath(); ctx.fill();

  // Draw RHS particles
  const rhsGap = d.rhs.length === 2 ? 125 : 102;
  const rhsStart = d.rhs.length === 2 ? 430 : 400;
  d.rhs.forEach((p, idx) => {
    const px = rhsStart + idx * rhsGap;
    if (idx > 0) {
      ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('+', px - rhsGap / 2, cy + 7);
    }
    ctx.fillStyle = p.col;
    ctx.beginPath(); ctx.arc(px, cy, p.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11.5px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(p.sym, px, cy + 4);
    ctx.fillStyle = '#cbd5e1'; ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(p.sub, px, cy + p.r + 18);
  });
  ctx.textAlign = 'left';

  // Bottom conservation banner
  ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#34d399'; ctx.lineWidth = 1.6;
  drawRoundedRect(ctx, 32, 232, 656, 74, 10); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#34d399'; ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`✓ อนุรักษ์เลขมวล (∑A): ${d.sumA}`, 52, 260);
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(`✓ อนุรักษ์เลขอะตอม (∑Z): ${d.sumZ}`, 52, 286);
  ctx.fillStyle = '#fde047'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`พลังงาน Q = ${d.qText}`, 415, 274);

  reading.innerHTML = `
    <div>• ตรวจสมการ: ∑<var>A</var>: <span class="highlight">${d.sumA}</span> &nbsp;|&nbsp; ∑<var>Z</var>: <span class="highlight">${d.sumZ}</span> &nbsp;|&nbsp; พลังงาน: <span class="highlight">${d.qText}</span></div>
    <div class="sub">${d.note}</div>
  `;
}

// ---------- MODE 4: QUARK BUILDER & STANDARD MODEL ----------
function drawNucQuark(ctx, W, H, reading) {
  if (quarkBetaView) {
    ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('การสลายตัวบีตาลบ (β⁻) ในระดับควาร์ก: นิวตรอน (udd) → โปรตอน (uud) + e⁻ + ν̄_e', 24, 26);

    // Left: Neutron (udd)
    ctx.fillStyle = 'rgba(56,189,248,0.14)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(130, 168, 66, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawQuarkBall(ctx, 130, 128, 'u');
    drawQuarkBall(ctx, 96, 186, 'd');
    drawQuarkBall(ctx, 164, 186, 'd', true);
    ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('นิวตรอน (udd, ประจุ 0)', 130, 262);

    // Middle W- boson arrow
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(212, 168); ctx.lineTo(352, 168); ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath(); ctx.moveTo(362, 168); ctx.lineTo(348, 160); ctx.lineTo(348, 176); ctx.closePath(); ctx.fill();
    ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('แรงนิวเคลียร์อย่างอ่อน', 284, 146);
    ctx.fillStyle = '#fde68a';
    ctx.fillText('สื่อด้วย W⁻ โบซอน (d → u)', 284, 194);

    // Right: Proton (uud) + e- + anti-neutrino
    ctx.fillStyle = 'rgba(248,113,113,0.14)'; ctx.strokeStyle = '#f87171'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(445, 168, 66, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawQuarkBall(ctx, 445, 128, 'u');
    drawQuarkBall(ctx, 411, 186, 'd');
    drawQuarkBall(ctx, 479, 186, 'u', true);
    ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('โปรตอน (uud, ประจุ +1e)', 445, 262);

    // Emitted leptons
    ctx.fillStyle = '#34d399';
    ctx.beginPath(); ctx.arc(618, 128, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13px sans-serif';
    ctx.fillText('e⁻', 618, 133);
    ctx.fillStyle = '#6ee7b7'; ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('อิเล็กตรอน (−1e)', 618, 166);

    ctx.fillStyle = '#a78bfa';
    ctx.beginPath(); ctx.arc(618, 224, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px sans-serif';
    ctx.fillText('ν̄_e', 618, 228);
    ctx.fillStyle = '#c4b5fd'; ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('แอนตินิวทริโน (0)', 618, 258);
    ctx.textAlign = 'left';

    reading.innerHTML = `
      <div>• กลไกระดับอนุภาคมูลฐาน: <span class="highlight">d (−⅓e) → u (+⅔e) + W⁻ (−1e)</span> แล้ว <span class="highlight">W⁻ → e⁻ + ν̄_e</span></div>
      <div class="sub">ตรวจการอนุรักษ์ประจุไฟฟ้า: ก่อนสลาย = 0 (นิวตรอน) • หลังสลาย = (+1e) + (−1e) + 0 = 0 (เท่ากันพอดี)</div>
    `;
    return;
  }

  // Quark Baryon Builder + Standard Model Reference Table
  const uCnt = quarkTriple.filter(q => q === 'u').length;
  const dCnt = 3 - uCnt;
  const chargeThirds = uCnt * 2 - dCnt; // in units of e/3
  const chargeVal = chargeThirds / 3;

  const names = {
    3: { th: 'อนุภาคเดลตา++ (Δ⁺⁺)', desc: 'แบริออน (u u u) ประจุ +2e' },
    2: { th: 'โปรตอน (Proton, p)', desc: 'นิวคลีออนเสถียรในนิวเคลียส (u u d) ประจุ +1e' },
    1: { th: 'นิวตรอน (Neutron, n)', desc: 'นิวคลีออนเป็นกลางทางไฟฟ้า (u d d) ประจุ 0' },
    0: { th: 'อนุภาคเดลตา− (Δ⁻)', desc: 'แบริออน (d d d) ประจุ −1e' }
  };
  const info = names[uCnt];

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('เครื่องประกอบแบริออนจากควาร์ก (3 ควาร์ก) & แผนผังแบบจำลองมาตรฐาน (สสวท.)', 24, 26);

  // Left: Interactive Baryon Bubble
  const bx = 165, by = 166, br = 86;
  ctx.fillStyle = uCnt === 2 ? 'rgba(248,113,113,0.14)' : (uCnt === 1 ? 'rgba(56,189,248,0.14)' : 'rgba(250,204,21,0.14)');
  ctx.strokeStyle = uCnt === 2 ? '#f87171' : (uCnt === 1 ? '#38bdf8' : '#facc15');
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  // Gluon wavy connections between the 3 quarks
  const qPos = [
    [bx, by - 42],
    [bx - 42, by + 28],
    [bx + 42, by + 28]
  ];
  ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(qPos[0][0], qPos[0][1]);
  ctx.lineTo(qPos[1][0], qPos[1][1]);
  ctx.lineTo(qPos[2][0], qPos[2][1]);
  ctx.closePath(); ctx.stroke();
  ctx.setLineDash([]);

  quarkTriple.forEach((q, idx) => drawQuarkBall(ctx, qPos[idx][0], qPos[idx][1], q));

  ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 13px "IBM Plex Sans Thai", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(`${info.th}`, bx, 282);
  ctx.fillStyle = '#34d399'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText(`ประจุสุทธิ = ${chargeVal > 0 ? '+' : ''}${chargeVal.toFixed(0)}e`, bx, 304);
  ctx.textAlign = 'left';

  // Right: Compact Standard Model Grid
  const sx = 320, sy = 56;
  ctx.fillStyle = '#a78bfa'; ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('ควาร์ก (Quarks — 6 รสชาติ)', sx, sy);
  const quarks = [
    ['u', '+⅔'], ['c', '+⅔'], ['t', '+⅔'],
    ['d', '−⅓'], ['s', '−⅓'], ['b', '−⅓']
  ];
  quarks.forEach((item, i) => {
    const c = i % 3, r = Math.floor(i / 3);
    const x = sx + c * 64, y = sy + 10 + r * 46;
    ctx.fillStyle = 'rgba(139,92,246,0.22)'; ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 1.4;
    drawRoundedRect(ctx, x, y, 56, 38, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(item[0], x + 28, y + 18);
    ctx.fillStyle = '#ddd6fe'; ctx.font = '10px sans-serif';
    ctx.fillText(item[1] + 'e', x + 28, y + 32);
  });

  ctx.textAlign = 'left';
  ctx.fillStyle = '#34d399'; ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('เลปตอน (Leptons — 6 ชนิด)', sx, sy + 124);
  const leptons = [
    ['e⁻', '−1'], ['μ⁻', '−1'], ['τ⁻', '−1'],
    ['ν_e', '0'], ['ν_μ', '0'], ['ν_τ', '0']
  ];
  leptons.forEach((item, i) => {
    const c = i % 3, r = Math.floor(i / 3);
    const x = sx + c * 64, y = sy + 134 + r * 46;
    ctx.fillStyle = 'rgba(16,185,129,0.2)'; ctx.strokeStyle = '#34d399'; ctx.lineWidth = 1.4;
    drawRoundedRect(ctx, x, y, 56, 38, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 12.5px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(item[0], x + 28, y + 18);
    ctx.fillStyle = '#a7f3d0'; ctx.font = '10px sans-serif';
    ctx.fillText(item[1], x + 28, y + 32);
  });

  // Bosons column
  const bx2 = sx + 206;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('โบซอนสื่อแรง & ฮิกส์', bx2, sy);
  const bosons = [
    ['g (กลูออน)', 'แรงเข้ม', '#f87171'],
    ['γ (โฟตอน)', 'แม่เหล็กไฟฟ้า', '#38bdf8'],
    ['W±, Z⁰', 'แรงอ่อน', '#fbbf24'],
    ['H⁰ (ฮิกส์)', 'ให้มวลอนุภาค', '#f472b6']
  ];
  bosons.forEach((item, i) => {
    const y = sy + 10 + i * 54;
    ctx.fillStyle = 'rgba(251,191,36,0.14)'; ctx.strokeStyle = item[2]; ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, bx2, y, 166, 44, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = item[2]; ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(item[0], bx2 + 10, y + 18);
    ctx.fillStyle = '#cbd5e1'; ctx.font = '10.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(item[1], bx2 + 10, y + 35);
  });

  const expr = quarkTriple.map(q => q === 'u' ? '(+⅔e)' : '(−⅓e)').join(' + ');
  reading.innerHTML = `
    <div>• อนุภาคที่ประกอบได้: <span class="highlight">${info.th}</span> (${quarkTriple.join('')}) &nbsp;|&nbsp; ประจุรวม: ${expr} = <span class="highlight">${chargeVal > 0 ? '+' : ''}${chargeVal.toFixed(0)}e</span></div>
    <div class="sub">${info.desc} • ยึดควาร์กทั้ง 3 เข้าด้วยกันด้วยกลูออน (Gluon) ซึ่งเป็นอนุภาคสื่อแรงนิวเคลียร์อย่างเข้ม</div>
  `;
}

function drawQuarkBall(ctx, x, y, qType, highlight) {
  ctx.fillStyle = qType === 'u' ? '#ef4444' : '#3b82f6';
  ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.fill();
  if (highlight) {
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3; ctx.stroke();
  }
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(qType, x, y + 1);
  ctx.font = '10px sans-serif';
  ctx.fillText(qType === 'u' ? '+⅔e' : '−⅓e', x, y + 14);
  ctx.textAlign = 'left';
}
