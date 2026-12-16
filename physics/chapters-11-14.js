// ==================== CH 11: 6 STANDARD GEOMETRIC OPTICS DIAGRAMS ====================
function buildCh11Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c11Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c11Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c11Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c11Amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#d97706"/></marker>
      <marker id="c11Purple" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#6d28d9"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'blue',
      title: 'เลนส์นูน (f < s < 2f) เกิดภาพจริง หัวกลับ ขนาดใหญ่',
      svg: `
        <line x1="16" y1="96" x2="344" y2="96" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
        <path d="M 165 22 Q 179 96 165 170 Q 151 96 165 22 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <circle cx="110" cy="96" r="3.2" fill="#475569"/><text x="110" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">F</text>
        <circle cx="55" cy="96" r="3" fill="#64748b"/><text x="55" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">2F</text>
        <circle cx="220" cy="96" r="3.2" fill="#475569"/><text x="220" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">F</text>
        <circle cx="275" cy="96" r="3" fill="#64748b"/><text x="275" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">2F</text>
        <!-- Object at s = 1.6f (x = 77), h = 34 -->
        <line x1="77" y1="96" x2="77" y2="62" stroke="#1d4ed8" stroke-width="3" marker-end="url(#c11Blue)"/>
        <text x="77" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">วัตถุ (y)</text>
        <!-- Exact intersecting rays at (312, 153) -->
        <line x1="77" y1="62" x2="165" y2="62" stroke="#d97706" stroke-width="1.8"/>
        <line x1="165" y1="62" x2="328" y2="163" stroke="#d97706" stroke-width="1.8"/>
        <line x1="77" y1="62" x2="332" y2="161" stroke="#0f766e" stroke-width="1.8"/>
        <!-- Real Image at exact (312, 153) -->
        <line x1="312" y1="96" x2="312" y2="151" stroke="#dc2626" stroke-width="3" marker-end="url(#c11Red)"/>
        <text x="296" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">ภาพจริง หัวกลับ</text>
      `,
      eq: `<span class="eq-line">ระยะวัตถุ <var>f</var> &lt; <var>s</var> &lt; 2<var>f</var> ⇒ <span style="color:#38bdf8;"><var>s</var>' &gt; 2<var>f</var> (ภาพจริง ขยาย)</span></span><span class="eq-line">${fracHTML('1', '<var>f</var>')} = ${fracHTML('1', '<var>s</var>')} + ${fracHTML('1', '<var>s</var>\'')} &nbsp;|&nbsp; <var>m</var> = ${fracHTML('<var>s</var>\'', '<var>s</var>')} &gt; +1</span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'blue',
      title: 'เลนส์นูน (s < f) แว่นขยาย เกิดภาพเสมือน หัวตั้ง ขนาดใหญ่',
      svg: `
        <line x1="16" y1="124" x2="344" y2="124" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
        <path d="M 218 28 Q 232 124 218 178 Q 204 124 218 28 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <circle cx="146" cy="124" r="3.2" fill="#475569"/><text x="146" y="140" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">F</text>
        <circle cx="290" cy="124" r="3.2" fill="#475569"/><text x="290" y="140" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">F</text>
        <!-- Object at s = 42 < f = 72 => x = 176, h = 30 -->
        <line x1="176" y1="124" x2="176" y2="94" stroke="#1d4ed8" stroke-width="3" marker-end="url(#c11Blue)"/>
        <text x="176" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">วัตถุ</text>
        <!-- Exact rays -->
        <line x1="176" y1="94" x2="218" y2="94" stroke="#d97706" stroke-width="1.8"/>
        <line x1="218" y1="94" x2="338" y2="144" stroke="#d97706" stroke-width="1.8"/>
        <line x1="176" y1="94" x2="288" y2="174" stroke="#0f766e" stroke-width="1.8"/>
        <!-- Exact virtual extensions meeting at (117, 52) -->
        <line x1="218" y1="94" x2="117" y2="52" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="176" y1="94" x2="117" y2="52" stroke="#0f766e" stroke-width="1.5" stroke-dasharray="4 3"/>
        <!-- Virtual Image -->
        <line x1="117" y1="124" x2="117" y2="54" stroke="#dc2626" stroke-width="3" stroke-dasharray="5 3" marker-end="url(#c11Red)"/>
        <text x="68" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">ภาพเสมือน</text>
        <text x="68" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">หัวตั้ง ขยาย</text>
      `,
      eq: `<span class="eq-line">วางวัตถุในระยะโฟกัส (<var>s</var> &lt; <var>f</var>) ⇒ <span style="color:#fbbf24;"><var>s</var>' &lt; 0 (ภาพเสมือน หัวตั้ง)</span></span><span class="eq-line">กำลังขยายแว่นขยาย: &nbsp;<span style="color:#38bdf8;"><var>M</var> = ${fracHTML('25', '<var>f</var>')}</span> (ระยะ ∞) &nbsp;หรือ&nbsp; <var>M</var> = 1 + ${fracHTML('25', '<var>f</var>')}</span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'green',
      title: 'เลนส์เว้า / กระจกนูน (ภาพเสมือน หัวตั้ง ขนาดย่อเสมอ)',
      svg: `
        <line x1="16" y1="112" x2="344" y2="112" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
        <path d="M 192 26 L 216 26 Q 204 112 216 174 L 192 174 Q 204 112 192 26 Z" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
        <circle cx="124" cy="112" r="3.2" fill="#475569"/><text x="124" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">F</text>
        <circle cx="284" cy="112" r="3.2" fill="#475569"/><text x="284" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">F</text>
        <!-- Object at x = 68 (s = 136), h = 58 -->
        <line x1="68" y1="112" x2="68" y2="54" stroke="#1d4ed8" stroke-width="3" marker-end="url(#c11Blue)"/>
        <text x="68" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">วัตถุ</text>
        <!-- Ray 1 parallel then diverges cleanly from left F(124,112) -->
        <line x1="68" y1="54" x2="204" y2="54" stroke="#d97706" stroke-width="1.8"/>
        <line x1="204" y1="54" x2="256" y2="16" stroke="#d97706" stroke-width="1.8"/>
        <line x1="204" y1="54" x2="124" y2="112" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>
        <!-- Ray 2 through optical center (204, 112) -->
        <line x1="68" y1="54" x2="330" y2="166" stroke="#0f766e" stroke-width="1.8"/>
        <!-- Exact virtual image at x = 154, y = 90.5 -->
        <line x1="154" y1="112" x2="154" y2="91" stroke="#dc2626" stroke-width="3" stroke-dasharray="4 2" marker-end="url(#c11Red)"/>
        <text x="154" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">ภาพเสมือน ย่อ</text>
      `,
      eq: `<span class="eq-line">โฟกัสเป็นลบ (<span style="color:#fbbf24;"><var>f</var> &lt; 0</span>) ⇒ ได้ <span style="color:#38bdf8;">ภาพเสมือน หัวตั้ง ย่อ เสมอ</span></span><span class="eq-line">ตำแหน่งภาพอยู่ระหว่าง 0 ถึง <var>f</var> &nbsp;|&nbsp; ใช้ทำแว่นแก้สายตาสั้น &amp; กระจกมองข้าง</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'red',
      title: 'กฎของสเนลล์ มุมวิกฤต (θc) และการสะท้อนกลับหมด',
      svg: `
        <rect x="18" y="96" width="324" height="78" fill="#dbeafe" fill-opacity="0.75"/>
        <line x1="18" y1="96" x2="342" y2="96" stroke="#1e293b" stroke-width="2"/>
        <line x1="180" y1="18" x2="180" y2="174" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
        <text x="48" y="34" font-size="10.5" font-weight="700" fill="#475569">อากาศ (n₂ น้อย)</text>
        <text x="48" y="164" font-size="10.5" font-weight="700" fill="#1d4ed8">น้ำ / แก้ว (n₁ มาก)</text>
        <!-- Critical ray -->
        <line x1="115" y1="170" x2="180" y2="96" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#c11Blue)"/>
        <line x1="180" y1="96" x2="318" y2="96" stroke="#0f766e" stroke-width="2.4" marker-end="url(#c11Green)"/>
        <text x="275" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">θ₂ = 90° (มุมวิกฤต)</text>
        <!-- Total internal reflection ray -->
        <line x1="72" y1="154" x2="180" y2="96" stroke="#dc2626" stroke-width="2.2"/>
        <line x1="180" y1="96" x2="288" y2="154" stroke="#dc2626" stroke-width="2.2" marker-end="url(#c11Red)"/>
        <text x="276" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">สะท้อนกลับหมด (θ₁ &gt; θc)</text>
        <text x="165" y="138" text-anchor="end" font-size="10.5" font-weight="700" fill="#1d4ed8">θc</text>
      `,
      eq: `<span class="eq-line">กฎสเนลล์: &nbsp;<span style="color:#38bdf8;"><var>n</var>₁ sinθ₁ = <var>n</var>₂ sinθ₂</span></span><span class="eq-line">มุมวิกฤต (<var>n</var>₁ &gt; <var>n</var>₂): &nbsp;<span style="color:#fbbf24;">sinθ<sub>c</sub> = ${fracHTML('<var>n</var>₂', '<var>n</var>₁')}</span> (หลักเส้นใยนำแสง)</span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: 'green',
      title: 'ความลึกปรากฏ (มองปลาในน้ำจากอากาศ เห็นตื้นกว่าจริง)',
      svg: `
        <rect x="20" y="74" width="320" height="100" fill="#bae6fd" fill-opacity="0.55"/>
        <line x1="20" y1="74" x2="340" y2="74" stroke="#0284c7" stroke-width="2.2"/>
        <!-- Eye -->
        <ellipse cx="242" cy="32" rx="14" ry="8" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <circle cx="242" cy="32" r="4" fill="#0f172a"/>
        <text x="288" y="36" font-size="10.5" font-weight="700" fill="#0f172a">ตา (n₂ = 1)</text>
        <!-- Real fish at (130, 154) -->
        <ellipse cx="130" cy="154" rx="14" ry="7" fill="#1d4ed8"/>
        <polygon points="116,154 106,147 106,161" fill="#1d4ed8"/>
        <text x="78" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">ปลาจริง (s)</text>
        <!-- Apparent fish at (130, 128) -->
        <ellipse cx="130" cy="126" rx="14" ry="7" fill="#dc2626" fill-opacity="0.35" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2"/>
        <text x="74" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">ภาพตื้น (s')</text>
        <!-- Refracted light rays -->
        <line x1="130" y1="154" x2="188" y2="74" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="188" y1="74" x2="235" y2="38" stroke="#1d4ed8" stroke-width="2" marker-end="url(#c11Blue)"/>
        <line x1="188" y1="74" x2="130" y2="126" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>
        <!-- Depth indicators -->
        <line x1="205" y1="74" x2="205" y2="154" stroke="#1d4ed8" stroke-width="1.3" stroke-dasharray="2 2"/>
        <text x="218" y="142" font-size="10.5" font-weight="700" fill="#1d4ed8">s จริง</text>
        <text x="218" y="110" font-size="10.5" font-weight="700" fill="#dc2626">s' ปรากฏ</text>
      `,
      eq: `<span class="eq-line">มองเกือบตั้งฉาก: &nbsp;<span style="color:#38bdf8;">${fracHTML('<var>s</var>\'', '<var>s</var>')} = ${fracHTML('<var>n</var><sub>ผู้สังเกต</sub>', '<var>n</var><sub>วัตถุ</sub>')}</span></span><span class="eq-line">มองลงน้ำ (<var>n</var><sub>ตา</sub> &lt; <var>n</var><sub>น้ำ</sub>) ⇒ <span style="color:#fbbf24;">เห็นตื้นกว่าจริง</span> | ปลามองนก ⇒ เห็นสูงกว่าจริง</span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: 'red',
      title: 'การกระจายแสงผ่านปริซึม (ม่วงเบนมากสุด • แดงเบนน้อยสุด)',
      svg: `
        <polygon points="175,26 112,158 238,158" fill="#e0f2fe" fill-opacity="0.7" stroke="#0284c7" stroke-width="2.2"/>
        <!-- Incident white ray -->
        <line x1="34" y1="114" x2="144" y2="92" stroke="#475569" stroke-width="3.2"/>
        <text x="72" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">แสงขาว</text>
        <!-- Inside prism -->
        <line x1="144" y1="92" x2="206" y2="92" stroke="#dc2626" stroke-width="1.8"/>
        <line x1="144" y1="92" x2="213" y2="106" stroke="#16a34a" stroke-width="1.8"/>
        <line x1="144" y1="92" x2="220" y2="120" stroke="#7c3aed" stroke-width="1.8"/>
        <!-- Exiting dispersed rays -->
        <line x1="206" y1="92" x2="322" y2="108" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c11Red)"/>
        <line x1="213" y1="106" x2="322" y2="132" stroke="#16a34a" stroke-width="2.2"/>
        <line x1="220" y1="120" x2="322" y2="158" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#c11Purple)"/>
        <text x="330" y="108" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">แดง (เบนน้อย)</text>
        <text x="330" y="170" text-anchor="end" font-size="10" font-weight="700" fill="#6d28d9">ม่วง (เบนมากสุด)</text>
      `,
      eq: `<span class="eq-line">ดัชนีหักเหในแก้ว: &nbsp;<span style="color:#a78bfa;"><var>n</var><sub>ม่วง</sub></span> &gt; <span style="color:#f87171;"><var>n</var><sub>แดง</sub></span> ⇒ <span style="color:#fbbf24;">ม่วงเบี่ยงเบนมากสุด</span></span><span class="eq-line">รุ้งปฐมภูมิ: สะท้อนในหยดน้ำ 1 ครั้ง (40°–42°, แดงบน–ม่วงล่าง)</span>`
    }
  ];

  const grid = document.getElementById('ch11CasesGrid');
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

// ==================== CH 11: INTERACTIVE RAY OPTICS & SNELL SIMULATOR ====================
let rayOptMode = 'convex_lens';

let colorLightState = { R: true, G: true, B: true };
let colorPigmentState = { C: false, M: false, Y: false };
let colorFilterMode = 'none';

function toggleColorLight(ch) {
  colorLightState[ch] = !colorLightState[ch];
  updateColorControlButtons();
  drawRayOpticsCanvas();
}

function setColorLightPreset(r, g, b) {
  colorLightState = { R: !!r, G: !!g, B: !!b };
  updateColorControlButtons();
  drawRayOpticsCanvas();
}

function toggleColorPigment(pig) {
  colorPigmentState[pig] = !colorPigmentState[pig];
  updateColorControlButtons();
  drawRayOpticsCanvas();
}

function setColorPigmentPreset(c, m, y) {
  colorPigmentState = { C: !!c, M: !!m, Y: !!y };
  updateColorControlButtons();
  drawRayOpticsCanvas();
}

function setColorFilter(mode) {
  colorFilterMode = mode;
  updateColorControlButtons();
  drawRayOpticsCanvas();
}

function updateColorControlButtons() {
  const lMap = { R: 'btnLightR', G: 'btnLightG', B: 'btnLightB' };
  Object.keys(lMap).forEach(k => {
    const el = document.getElementById(lMap[k]);
    if (el) el.classList.toggle('active-tab', !!colorLightState[k]);
  });
  const pMap = { C: 'btnPigC', M: 'btnPigM', Y: 'btnPigY' };
  Object.keys(pMap).forEach(k => {
    const el = document.getElementById(pMap[k]);
    if (el) el.classList.toggle('active-tab', !!colorPigmentState[k]);
  });
  const fMap = {
    none: 'btnFiltNone',
    R: 'btnFiltR',
    G: 'btnFiltG',
    B: 'btnFiltB',
    Y: 'btnFiltY',
    M: 'btnFiltM',
    C: 'btnFiltC'
  };
  Object.keys(fMap).forEach(k => {
    const el = document.getElementById(fMap[k]);
    if (el) el.classList.toggle('active-tab', colorFilterMode === k);
  });
}

function setRayOptMode(mode) {
  rayOptMode = mode;
  ['btnRayConvexLens', 'btnRayConcaveLens', 'btnRayConcaveMirror', 'btnRayConvexMirror', 'btnRaySnell', 'btnRayColor'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const btnMap = {
    convex_lens: 'btnRayConvexLens',
    concave_lens: 'btnRayConcaveLens',
    concave_mirror: 'btnRayConcaveMirror',
    convex_mirror: 'btnRayConvexMirror',
    snell: 'btnRaySnell',
    color: 'btnRayColor'
  };
  const activeBtn = document.getElementById(btnMap[mode]);
  if (activeBtn) activeBtn.classList.add('active-tab');

  const isSnell = mode === 'snell';
  const isColor = mode === 'color';
  const isLens = !isSnell && !isColor;
  document.getElementById('rayLensControls').style.display = isLens ? 'grid' : 'none';
  document.getElementById('rayLensPresets').style.display = isLens ? 'flex' : 'none';
  document.getElementById('raySnellControls').style.display = isSnell ? 'grid' : 'none';
  document.getElementById('raySnellPresets').style.display = isSnell ? 'flex' : 'none';
  const colorCtrl = document.getElementById('rayColorControls');
  if (colorCtrl) colorCtrl.style.display = isColor ? 'block' : 'none';

  drawRayOpticsCanvas();
}

function setRayLensPreset(sVal, fVal) {
  if (rayOptMode === 'snell') setRayOptMode('convex_lens');
  document.getElementById('sliderRayS').value = sVal;
  document.getElementById('sliderRayF').value = fVal;
  drawRayOpticsCanvas();
}

function setRaySnellPreset(theta1, n1, n2) {
  if (rayOptMode !== 'snell') setRayOptMode('snell');
  document.getElementById('sliderSnellTheta').value = theta1;
  document.getElementById('sliderSnellN1').value = n1;
  document.getElementById('sliderSnellN2').value = n2;
  drawRayOpticsCanvas();
}

function drawCanvasArrow(ctx, x1, y1, x2, y2, color, width = 2.4, dashed = false, headLen = 9) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  if (dashed) ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len > 4) {
    const ang = Math.atan2(dy, dx);
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headLen * Math.cos(ang - 0.38), y2 - headLen * Math.sin(ang - 0.38));
    ctx.lineTo(x2 - headLen * Math.cos(ang + 0.38), y2 - headLen * Math.sin(ang + 0.38));
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawRaySegmentWithMidArrow(ctx, x1, y1, x2, y2, color, width = 1.9, dashed = false, showArrow = true) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  if (dashed) ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  if (showArrow && !dashed) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len > 26) {
      const mx = x1 + dx * 0.52;
      const my = y1 + dy * 0.52;
      const ang = Math.atan2(dy, dx);
      const hl = 7;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.lineTo(mx - hl * Math.cos(ang - 0.42), my - hl * Math.sin(ang - 0.42));
      ctx.lineTo(mx - hl * Math.cos(ang + 0.42), my - hl * Math.sin(ang + 0.42));
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawRayOpticsCanvas() {
  const canvas = document.getElementById('rayOpticsCanvas');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const W = 720, H = 325;
  if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
    canvas.width = W * dpr;
    canvas.height = H * dpr;
  }
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);

  if (rayOptMode === 'snell') {
    drawSnellMode(ctx, W, H);
  } else if (rayOptMode === 'color') {
    drawColorPigmentMode(ctx, W, H);
  } else {
    drawLensMirrorMode(ctx, W, H);
  }

  ctx.restore();
}

function drawLensMirrorMode(ctx, W, H) {
  const s = parseFloat(document.getElementById('sliderRayS').value);
  const fAbs = parseFloat(document.getElementById('sliderRayF').value);
  const hObj = parseFloat(document.getElementById('sliderRayH').value);

  document.getElementById('lblRayS').textContent = s.toFixed(0);
  document.getElementById('lblRayF').textContent = fAbs.toFixed(0);
  document.getElementById('lblRayH').textContent = hObj.toFixed(0);

  const isMirror = rayOptMode === 'concave_mirror' || rayOptMode === 'convex_mirror';
  const isConverging = rayOptMode === 'convex_lens' || rayOptMode === 'concave_mirror';
  const f = isConverging ? fAbs : -fAbs;

  // Background
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, W, H);

  // Subtle grid
  const cx = W / 2;
  const cy = 172;
  const scaleX = 5.4; // px per cm
  const scaleY = 7.6; // px per cm

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  for (let cm = -60; cm <= 60; cm += 10) {
    const gx = cx + cm * scaleX;
    ctx.beginPath();
    ctx.moveTo(gx, 32);
    ctx.lineTo(gx, H - 16);
    ctx.stroke();
  }

  // Title
  const modeNames = {
    convex_lens: 'เลนส์นูน (Convex Lens • รวมแสง f > 0)',
    concave_lens: 'เลนส์เว้า (Concave Lens • กระจายแสง f < 0)',
    concave_mirror: 'กระจกเว้า (Concave Mirror • รวมแสง f > 0)',
    convex_mirror: 'กระจกนูน (Convex Mirror • กระจายแสง f < 0)'
  };
  ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'left';
  ctx.fillText(modeNames[rayOptMode], 16, 22);

  ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'right';
  ctx.fillText(isMirror ? 'ด้านหน้ากระจก (s′ > 0 ภาพจริง) | ด้านหลังกระจก (s′ < 0 ภาพเสมือน)' : 'ด้านหน้าเลนส์ (วัตถุ) | ด้านหลังเลนส์ (s′ > 0 ภาพจริง)', W - 16, 22);

  // Principal axis
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(14, cy);
  ctx.lineTo(W - 14, cy);
  ctx.stroke();

  // Scale ticks on axis
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'center';
  for (let cm = -60; cm <= 60; cm += 10) {
    if (cm === 0) continue;
    const tx = cx + cm * scaleX;
    ctx.beginPath();
    ctx.moveTo(tx, cy - 3);
    ctx.lineTo(tx, cy + 3);
    ctx.stroke();
    ctx.fillText(Math.abs(cm), tx, cy + 14);
  }

  // Draw Optical Element at cx
  const topY = 44, botY = H - 24;
  ctx.save();
  if (rayOptMode === 'convex_lens') {
    ctx.fillStyle = 'rgba(186, 230, 253, 0.58)';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx, topY);
    ctx.quadraticCurveTo(cx + 18, cy, cx, botY);
    ctx.quadraticCurveTo(cx - 18, cy, cx, topY);
    ctx.fill();
    ctx.stroke();
  } else if (rayOptMode === 'concave_lens') {
    ctx.fillStyle = 'rgba(204, 251, 241, 0.68)';
    ctx.strokeStyle = '#0f766e';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - 12, topY);
    ctx.lineTo(cx + 12, topY);
    ctx.quadraticCurveTo(cx + 2, cy, cx + 12, botY);
    ctx.lineTo(cx - 12, botY);
    ctx.quadraticCurveTo(cx - 2, cy, cx - 12, topY);
    ctx.fill();
    ctx.stroke();
  } else if (rayOptMode === 'concave_mirror') {
    // Silvered reflective curve facing LEFT (curves slightly left at top/bottom, vertex at cx)
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(cx - 12, topY);
    ctx.quadraticCurveTo(cx + 12, cy, cx - 12, botY);
    ctx.stroke();
    // Back hatching on right side
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.2;
    for (let t = 0.08; t <= 0.92; t += 0.07) {
      const omt = 1 - t;
      const px = omt * omt * (cx - 12) + 2 * omt * t * (cx + 12) + t * t * (cx - 12);
      const py = omt * omt * topY + 2 * omt * t * cy + t * t * botY;
      ctx.beginPath();
      ctx.moveTo(px + 2, py);
      ctx.lineTo(px + 10, py - 6);
      ctx.stroke();
    }
  } else {
    // Convex mirror: reflective curve facing LEFT (bulges left at vertex cx)
    ctx.strokeStyle = '#0f766e';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(cx + 12, topY);
    ctx.quadraticCurveTo(cx - 12, cy, cx + 12, botY);
    ctx.stroke();
    // Back hatching on right side
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.2;
    for (let t = 0.08; t <= 0.92; t += 0.07) {
      const omt = 1 - t;
      const px = omt * omt * (cx + 12) + 2 * omt * t * (cx - 12) + t * t * (cx + 12);
      const py = omt * omt * topY + 2 * omt * t * cy + t * t * botY;
      ctx.beginPath();
      ctx.moveTo(px + 2, py);
      ctx.lineTo(px + 10, py - 6);
      ctx.stroke();
    }
  }
  // Thin paraxial reference line at x = cx
  ctx.strokeStyle = 'rgba(100,116,139,0.35)';
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(cx, topY - 4);
  ctx.lineTo(cx, botY + 4);
  ctx.stroke();
  ctx.restore();

  // Focal points F & 2F (or F & C)
  function drawPoint(xPos, label, col = '#dc2626') {
    if (xPos < 18 || xPos > W - 18) return;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(xPos, cy, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, xPos, cy + 28);
  }

  if (!isMirror) {
    drawPoint(cx - fAbs * scaleX, 'F', '#dc2626');
    drawPoint(cx - 2 * fAbs * scaleX, '2F', '#475569');
    drawPoint(cx + fAbs * scaleX, 'F′', '#dc2626');
    drawPoint(cx + 2 * fAbs * scaleX, '2F′', '#475569');
  } else if (rayOptMode === 'concave_mirror') {
    drawPoint(cx - fAbs * scaleX, 'F', '#dc2626');
    drawPoint(cx - 2 * fAbs * scaleX, 'C (2F)', '#475569');
  } else {
    drawPoint(cx + fAbs * scaleX, 'F (เสมือน)', '#dc2626');
    drawPoint(cx + 2 * fAbs * scaleX, 'C', '#475569');
  }

  // Object coordinates
  const xo = cx - s * scaleX;
  const yo = cy - hObj * scaleY;

  // Compute image via thin-lens / mirror equation: 1/f = 1/s + 1/s'
  const denom = s - f;
  const isInfinity = Math.abs(denom) < 1e-6;
  let sp = isInfinity ? Infinity : (s * f) / denom;
  let m = isInfinity ? Infinity : sp / s; // IPST convention: m = s'/s (+ real inverted, - virtual upright)
  let hImg = isInfinity ? Infinity : -hObj * m; // signed upward height (+ upright, - inverted)

  // Image canvas coordinates
  let xi = isInfinity ? Infinity : (isMirror ? cx - sp * scaleX : cx + sp * scaleX);
  let yi = isInfinity ? Infinity : cy - hImg * scaleY;

  // Clip ray drawing to canvas box
  ctx.save();
  ctx.beginPath();
  ctx.rect(12, 32, W - 24, H - 42);
  ctx.clip();

  const colRay1 = '#d97706'; // Amber: Parallel -> Focus
  const colRay2 = '#0f766e'; // Teal: Center / Vertex
  const colRay3 = '#7c3aed'; // Purple: Focus -> Parallel

  // Helper to extend a ray from (x0,y0) through (x1,y1) to targetX
  function rayToX(x0, y0, x1, y1, targetX) {
    if (Math.abs(x1 - x0) < 1e-6) return { x: targetX, y: y1 };
    const slope = (y1 - y0) / (x1 - x0);
    return { x: targetX, y: y0 + slope * (targetX - x0) };
  }

  if (rayOptMode === 'convex_lens') {
    const fRightX = cx + fAbs * scaleX;
    const fLeftX = cx - fAbs * scaleX;
    // Ray 1: (xo, yo) -> (cx, yo) -> through (fRightX, cy) -> right edge
    drawRaySegmentWithMidArrow(ctx, xo, yo, cx, yo, colRay1, 1.9, false, true);
    const r1End = rayToX(cx, yo, fRightX, cy, W - 12);
    drawRaySegmentWithMidArrow(ctx, cx, yo, r1End.x, r1End.y, colRay1, 1.9, false, true);
    if (!isInfinity && sp < 0) {
      drawRaySegmentWithMidArrow(ctx, cx, yo, xi, yi, colRay1, 1.5, true, false);
    }

    // Ray 2: (xo, yo) -> through (cx, cy) -> right edge
    const r2End = rayToX(xo, yo, cx, cy, W - 12);
    drawRaySegmentWithMidArrow(ctx, xo, yo, cx, cy, colRay2, 1.9, false, true);
    drawRaySegmentWithMidArrow(ctx, cx, cy, r2End.x, r2End.y, colRay2, 1.9, false, true);
    if (!isInfinity && sp < 0) {
      drawRaySegmentWithMidArrow(ctx, xo, yo, xi, yi, colRay2, 1.5, true, false);
    }

    // Ray 3: through left F -> hits lens -> horizontal right (only when not infinity)
    if (!isInfinity) {
      const yHit = yi;
      if (Math.abs(yHit - cy) < 220) {
        drawRaySegmentWithMidArrow(ctx, xo, yo, cx, yHit, colRay3, 1.6, false, false);
        drawRaySegmentWithMidArrow(ctx, cx, yHit, W - 12, yHit, colRay3, 1.6, false, true);
        if (sp < 0) {
          drawRaySegmentWithMidArrow(ctx, cx, yHit, xi, yi, colRay3, 1.4, true, false);
        }
      }
    }
  } else if (rayOptMode === 'concave_lens') {
    const fLeftX = cx - fAbs * scaleX;
    const fRightX = cx + fAbs * scaleX;
    // Ray 1: parallel to (cx, yo), diverges as if from fLeftX
    drawRaySegmentWithMidArrow(ctx, xo, yo, cx, yo, colRay1, 1.9, false, true);
    const r1End = rayToX(fLeftX, cy, cx, yo, W - 12);
    drawRaySegmentWithMidArrow(ctx, cx, yo, r1End.x, r1End.y, colRay1, 1.9, false, true);
    drawRaySegmentWithMidArrow(ctx, cx, yo, fLeftX, cy, colRay1, 1.5, true, false);

    // Ray 2: straight through optical center
    const r2End = rayToX(xo, yo, cx, cy, W - 12);
    drawRaySegmentWithMidArrow(ctx, xo, yo, cx, cy, colRay2, 1.9, false, true);
    drawRaySegmentWithMidArrow(ctx, cx, cy, r2End.x, r2End.y, colRay2, 1.9, false, true);

    // Ray 3: aimed at fRightX -> emerges horizontal
    drawRaySegmentWithMidArrow(ctx, xo, yo, cx, yi, colRay3, 1.6, false, false);
    drawRaySegmentWithMidArrow(ctx, cx, yi, W - 12, yi, colRay3, 1.6, false, true);
    drawRaySegmentWithMidArrow(ctx, cx, yi, xi, yi, colRay3, 1.4, true, false);
    drawRaySegmentWithMidArrow(ctx, cx, yi, fRightX, cy, 'rgba(124,58,237,0.35)', 1.2, true, false);
  } else if (rayOptMode === 'concave_mirror') {
    const fLeftX = cx - fAbs * scaleX;
    // Ray 1: parallel to (cx, yo) -> reflects left through (fLeftX, cy)
    drawRaySegmentWithMidArrow(ctx, xo, yo, cx, yo, colRay1, 1.9, false, true);
    const r1End = rayToX(cx, yo, fLeftX, cy, 12);
    drawRaySegmentWithMidArrow(ctx, cx, yo, r1End.x, r1End.y, colRay1, 1.9, false, true);
    if (!isInfinity && sp < 0) {
      drawRaySegmentWithMidArrow(ctx, cx, yo, xi, yi, colRay1, 1.5, true, false);
    }

    // Ray 2: (xo, yo) to vertex (cx, cy) -> reflects symmetrically to left
    drawRaySegmentWithMidArrow(ctx, xo, yo, cx, cy, colRay2, 1.9, false, true);
    const symY = cy + (cy - yo);
    const r2End = rayToX(cx, cy, xo, symY, 12);
    drawRaySegmentWithMidArrow(ctx, cx, cy, r2End.x, r2End.y, colRay2, 1.9, false, true);
    if (!isInfinity && sp < 0) {
      drawRaySegmentWithMidArrow(ctx, cx, cy, xi, yi, colRay2, 1.5, true, false);
    }

    // Ray 3: through F to mirror -> reflects parallel left
    if (!isInfinity && Math.abs(yi - cy) < 220) {
      drawRaySegmentWithMidArrow(ctx, xo, yo, cx, yi, colRay3, 1.6, false, false);
      drawRaySegmentWithMidArrow(ctx, cx, yi, 12, yi, colRay3, 1.6, false, true);
      if (sp < 0) {
        drawRaySegmentWithMidArrow(ctx, cx, yi, xi, yi, colRay3, 1.4, true, false);
      }
    }
  } else {
    // Convex mirror: fRightX behind mirror
    const fRightX = cx + fAbs * scaleX;
    // Ray 1: parallel to (cx, yo) -> reflects left diverging from fRightX
    drawRaySegmentWithMidArrow(ctx, xo, yo, cx, yo, colRay1, 1.9, false, true);
    const r1End = rayToX(fRightX, cy, cx, yo, 12);
    drawRaySegmentWithMidArrow(ctx, cx, yo, r1End.x, r1End.y, colRay1, 1.9, false, true);
    drawRaySegmentWithMidArrow(ctx, cx, yo, fRightX, cy, colRay1, 1.5, true, false);

    // Ray 2: to vertex (cx, cy) -> reflects symmetrically left; dashed behind mirror
    drawRaySegmentWithMidArrow(ctx, xo, yo, cx, cy, colRay2, 1.9, false, true);
    const symY = cy + (cy - yo);
    const r2End = rayToX(cx, cy, xo, symY, 12);
    drawRaySegmentWithMidArrow(ctx, cx, cy, r2End.x, r2End.y, colRay2, 1.9, false, true);
    drawRaySegmentWithMidArrow(ctx, cx, cy, xi, yi, colRay2, 1.5, true, false);

    // Ray 3: aimed at fRightX -> reflects horizontal left; dashed behind mirror
    drawRaySegmentWithMidArrow(ctx, xo, yo, cx, yi, colRay3, 1.6, false, false);
    drawRaySegmentWithMidArrow(ctx, cx, yi, 12, yi, colRay3, 1.6, false, true);
    drawRaySegmentWithMidArrow(ctx, cx, yi, xi, yi, colRay3, 1.4, true, false);
  }

  // Draw Object Arrow (Solid Blue)
  drawCanvasArrow(ctx, xo, cy, xo, yo, '#1d4ed8', 3.4, false, 10);
  ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#1d4ed8';
  ctx.textAlign = 'center';
  ctx.fillText(`วัตถุ (s=${s})`, xo, Math.max(44, yo - 8));

  // Draw Image Arrow (if finite and inside/near canvas)
  if (!isInfinity) {
    const isReal = sp > 0;
    const imgColor = isReal ? '#dc2626' : '#0f766e';
    const inBounds = xi >= 18 && xi <= W - 18 && yi >= 36 && yi <= H - 14;
    if (inBounds) {
      drawCanvasArrow(ctx, xi, cy, xi, yi, imgColor, 3.4, !isReal, 10);
      ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
      ctx.fillStyle = imgColor;
      ctx.textAlign = 'center';
      const lblY = hImg >= 0 ? Math.max(44, yi - 8) : Math.min(H - 16, yi + 15);
      ctx.fillText(isReal ? 'ภาพจริง' : 'ภาพเสมือน', xi, lblY);
    } else {
      ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
      ctx.fillStyle = imgColor;
      ctx.textAlign = xi > W ? 'right' : 'left';
      const edgeX = xi > W ? W - 20 : 20;
      ctx.fillText(
        `${isReal ? 'ภาพจริง' : 'ภาพเสมือน'}อยู่นอกกรอบ (s' = ${sp.toFixed(1)} cm) ${xi > W ? '→' : '←'}`,
        edgeX,
        56
      );
    }
  } else {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
    ctx.fillRect(W / 2 - 145, 42, 290, 28);
    ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillStyle = '#fde047';
    ctx.textAlign = 'center';
    ctx.fillText('s = f ⇒ รังสีออกขนานกัน (เกิดภาพที่ระยะอนันต์ ∞)', W / 2, 60);
  }
  ctx.restore();

  // Update Reading Box
  const readingEl = document.getElementById('rayOpticsReading');
  if (!readingEl) return;

  if (isInfinity) {
    readingEl.innerHTML = `
      <div>• <strong>${modeNames[rayOptMode]}</strong> | <var>f</var> = ${f > 0 ? '+' : ''}${f} cm, <var>s</var> = ${s} cm</div>
      <div style="margin-top:4px;">• เมื่อวางวัตถุไว้ที่จุดโฟกัสพอดี (<var>s</var> = <var>f</var>) รังสีที่ออกจากอุปกรณ์จะ <strong>ขนานกัน</strong> ⇒ <span class="highlight">เกิดภาพที่ระยะอนันต์ (s' = ∞)</span></div>
      <div class="sub">หลักการนี้ใช้ในการสร้างลำแสงขนาน เช่น โคมไฟหน้ารถยนต์ และไฟฉาย</div>
    `;
  } else {
    const isReal = sp > 0;
    const absM = Math.abs(m);
    const sizeText = Math.abs(absM - 1) < 0.02 ? 'ขนาดเท่ากับวัตถุ' : (absM > 1 ? 'ขนาดใหญ่กว่าวัตถุ (ขยาย)' : 'ขนาดเล็กกว่าวัตถุ (ย่อ)');
    const typeText = isReal ? 'ภาพจริง หัวกลับ' : 'ภาพเสมือน หัวตั้ง';
    const sideText = isMirror
      ? (isReal ? 'ด้านหน้ากระจก' : 'ด้านหลังกระจก')
      : (isReal ? 'ด้านหลังเลนส์ (รับบนฉากได้)' : 'ด้านหน้าเลนส์ (มองผ่านเลนส์)');

    readingEl.innerHTML = `
      <div>• สมการ ${fracHTML('1', '<var>f</var>')} = ${fracHTML('1', '<var>s</var>')} + ${fracHTML('1', '<var>s</var>\'')} &nbsp;|&nbsp; แทนค่า <var>f</var> = <strong>${f > 0 ? '+' : ''}${f} cm</strong>, <var>s</var> = <strong>+${s} cm</strong></div>
      <div style="margin-top:4px;">• ระยะภาพ (<strong><var>s</var>'</strong>) = <span class="highlight">${sp > 0 ? '+' : ''}${sp.toFixed(2)} cm</span> (${sideText}) &nbsp;|&nbsp; กำลังขยาย (<strong><var>m</var> = ${fracHTML('<var>s</var>\'', '<var>s</var>')}</strong>) = <span class="highlight">${m > 0 ? '+' : ''}${m.toFixed(2)} เท่า</span></div>
      <div style="margin-top:4px;">• ลักษณะภาพ: <span class="highlight">${typeText}, ${sizeText}</span> &nbsp;|&nbsp; ความสูงภาพ |<var>y</var>'| = <strong>${Math.abs(hImg).toFixed(2)} cm</strong> (วัตถุสูง ${hObj} cm)</div>
      <div class="sub">เกณฑ์เครื่องหมาย สสวท.: s′ &gt; 0 (m &gt; 0) คือ ภาพจริง หัวกลับ • s′ &lt; 0 (m &lt; 0) คือ ภาพเสมือน หัวตั้ง</div>
    `;
  }
}

function drawSnellMode(ctx, W, H) {
  const th1Deg = parseFloat(document.getElementById('sliderSnellTheta').value);
  const n1 = parseFloat(document.getElementById('sliderSnellN1').value);
  const n2 = parseFloat(document.getElementById('sliderSnellN2').value);

  document.getElementById('lblSnellTheta').textContent = th1Deg.toFixed(0);
  document.getElementById('lblSnellN1').textContent = n1.toFixed(2);
  document.getElementById('lblSnellN2').textContent = n2.toFixed(2);

  const midY = H / 2 + 8;
  const cx = W / 2;

  // Medium tint proportional to refractive index
  const alpha1 = Math.min(0.45, Math.max(0.03, (n1 - 1.0) * 0.28));
  const alpha2 = Math.min(0.45, Math.max(0.03, (n2 - 1.0) * 0.28));

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = `rgba(56, 189, 248, ${alpha1})`;
  ctx.fillRect(0, 0, W, midY);
  ctx.fillStyle = `rgba(14, 165, 233, ${alpha2})`;
  ctx.fillRect(0, midY, W, H - midY);

  // Interface line & Normal line
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(20, midY);
  ctx.lineTo(W - 20, midY);
  ctx.stroke();

  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.4;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(cx, 26);
  ctx.lineTo(cx, H - 18);
  ctx.stroke();
  ctx.setLineDash([]);

  // Media labels
  function getMedName(n) {
    if (Math.abs(n - 1.0) < 0.03) return 'อากาศ';
    if (Math.abs(n - 1.33) < 0.04) return 'น้ำ';
    if (Math.abs(n - 1.50) < 0.04) return 'แก้ว';
    if (n >= 2.35) return 'เพชร';
    return 'ตัวกลางโปร่งใส';
  }
  ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'left';
  ctx.fillText(`ตัวกลางที่ 1 (ด้านบน): n₁ = ${n1.toFixed(2)} (${getMedName(n1)})`, 22, 28);
  ctx.fillText(`ตัวกลางที่ 2 (ด้านล่าง): n₂ = ${n2.toFixed(2)} (${getMedName(n2)})`, 22, H - 18);

  ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#475569';
  ctx.textAlign = 'left';
  ctx.fillText('เส้นปกติ (Normal)', cx + 8, 42);

  // Critical angle line if n1 > n2
  const hasCritical = n1 > n2 + 1e-6;
  const thCRad = hasCritical ? Math.asin(n2 / n1) : null;
  const thCDeg = hasCritical ? (thCRad * 180) / Math.PI : null;
  const rayLen = 148;

  if (hasCritical) {
    const cxEnd = cx - rayLen * Math.sin(thCRad);
    const cyEnd = midY - rayLen * Math.cos(thCRad);
    ctx.strokeStyle = 'rgba(217, 119, 6, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, midY);
    ctx.lineTo(cxEnd, cyEnd);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = 'bold 10.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillStyle = '#b45309';
    ctx.textAlign = 'right';
    ctx.fillText(`มุมวิกฤต θc = ${thCDeg.toFixed(1)}°`, cxEnd - 6, cyEnd + 4);
  }

  // Incident ray (top-left to center)
  const th1Rad = (th1Deg * Math.PI) / 180;
  const xInc = cx - rayLen * Math.sin(th1Rad);
  const yInc = midY - rayLen * Math.cos(th1Rad);
  drawRaySegmentWithMidArrow(ctx, xInc, yInc, cx, midY, '#dc2626', 2.8, false, true);

  // Angle arc for theta1
  if (th1Deg > 1) {
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, midY, 44, -Math.PI / 2 - th1Rad, -Math.PI / 2);
    ctx.stroke();
    ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillStyle = '#dc2626';
    ctx.textAlign = 'right';
    ctx.fillText(`θ₁ = ${th1Deg}°`, cx - 48 * Math.sin(th1Rad / 2) - 4, midY - 48 * Math.cos(th1Rad / 2) - 4);
  }

  // Snell calculation
  const sin2 = (n1 * Math.sin(th1Rad)) / n2;
  const isTIR = sin2 > 1.0001;
  const isExactCrit = !isTIR && sin2 >= 0.999;

  // Reflected ray (top-right)
  const xRefl = cx + rayLen * Math.sin(th1Rad);
  const yRefl = midY - rayLen * Math.cos(th1Rad);
  drawRaySegmentWithMidArrow(
    ctx,
    cx,
    midY,
    xRefl,
    yRefl,
    isTIR ? '#dc2626' : 'rgba(220, 38, 38, 0.32)',
    isTIR ? 2.8 : 1.6,
    !isTIR,
    true
  );

  if (isTIR) {
    ctx.fillStyle = 'rgba(185, 28, 28, 0.92)';
    ctx.fillRect(W - 268, midY + 26, 246, 32);
    ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText('เกิดการสะท้อนกลับหมด! (θ₁ > θc)', W - 145, midY + 46);

    ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillStyle = '#dc2626';
    ctx.textAlign = 'left';
    ctx.fillText(`สะท้อน θr = ${th1Deg}°`, xRefl + 6, yRefl + 6);
  } else {
    const th2Rad = Math.asin(Math.min(1, sin2));
    const th2Deg = (th2Rad * 180) / Math.PI;
    const xRefr = cx + rayLen * Math.sin(th2Rad);
    const yRefr = midY + rayLen * Math.cos(th2Rad);
    drawRaySegmentWithMidArrow(ctx, cx, midY, xRefr, yRefr, '#1d4ed8', 2.8, false, true);

    if (th2Deg > 1) {
      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, midY, 44, Math.PI / 2 - th2Rad, Math.PI / 2);
      ctx.stroke();
      ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
      ctx.fillStyle = '#1d4ed8';
      ctx.textAlign = 'left';
      ctx.fillText(`θ₂ = ${th2Deg.toFixed(1)}°`, cx + 50 * Math.sin(th2Rad / 2) + 4, midY + 50 * Math.cos(th2Rad / 2) + 12);
    }
  }

  // Update Reading Box
  const readingEl = document.getElementById('rayOpticsReading');
  if (!readingEl) return;

  const vRatio = n1 / n2;
  const critText = hasCritical ? `มุมวิกฤต <strong>θ<sub>c</sub> = ${thCDeg.toFixed(2)}°</strong>` : 'ไม่เกิดมุมวิกฤต (เพราะ n₁ ≤ n₂)';

  if (isTIR) {
    readingEl.innerHTML = `
      <div>• กฎของสเนลล์: <var>n</var>₁ sinθ₁ = ${n1.toFixed(2)} × sin(${th1Deg}°) = <strong>${(n1 * Math.sin(th1Rad)).toFixed(3)}</strong> &gt; <var>n</var>₂ (${n2.toFixed(2)})</div>
      <div style="margin-top:4px;">• ผลลัพธ์: <span class="highlight">เกิดการสะท้อนกลับหมด (Total Internal Reflection)</span> — รังสีสะท้อนกลับทั้งหมดด้วยมุม <strong>${th1Deg}°</strong></div>
      <div class="sub">${critText} | เงื่อนไขสะท้อนกลับหมด: แสงต้องเดินทางจากตัวกลาง n มาก → n น้อย และ θ₁ &gt; θc</div>
    `;
  } else {
    const th2Deg = (Math.asin(Math.min(1, sin2)) * 180) / Math.PI;
    const bendDesc = Math.abs(n1 - n2) < 0.01
      ? 'เดินทางเป็นเส้นตรงไม่เบี่ยงเบน (n₁ = n₂)'
      : (n2 > n1 ? 'เบนเข้าหาเส้นปกติ (v ลดลง, λ สั้นลง)' : (isExactCrit ? 'หักเหขนานผิวรอยต่อพอดี (θ₂ = 90°)' : 'เบนออกจากเส้นปกติ (v เพิ่มขึ้น, λ ยาวขึ้น)'));

    readingEl.innerHTML = `
      <div>• กฎของสเนลล์: <strong>${n1.toFixed(2)} × sin(${th1Deg}°) = ${n2.toFixed(2)} × sin(θ₂)</strong> ⇒ <span class="highlight">θ₂ = ${th2Deg.toFixed(2)}°</span></div>
      <div style="margin-top:4px;">• พฤติกรรมลำแสง: <strong>${bendDesc}</strong> &nbsp;|&nbsp; อัตราส่วนอัตราเร็ว ${fracHTML('<var>v</var>₂', '<var>v</var>₁')} = <strong>${vRatio.toFixed(2)} เท่า</strong></div>
      <div class="sub">${critText} • ความถี่แสง (<var>f</var>) คงที่เสมอเมื่อเปลี่ยนตัวกลาง</div>
    `;
  }
}


function drawColorRoundedRect(ctx, x, y, w, h, r) {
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

function describeRgbColor(r, g, b) {
  const key = `${r ? 1 : 0}${g ? 1 : 0}${b ? 1 : 0}`;
  const map = {
    '111': { name: 'สีขาว (White)', comp: 'R + G + B', hex: '#ffffff', textDark: true },
    '100': { name: 'สีแดง (Red)', comp: 'R', hex: '#ef4444', textDark: false },
    '010': { name: 'สีเขียว (Green)', comp: 'G', hex: '#22c55e', textDark: false },
    '001': { name: 'สีน้ำเงิน (Blue)', comp: 'B', hex: '#3b82f6', textDark: false },
    '110': { name: 'สีเหลือง (Yellow)', comp: 'R + G', hex: '#facc15', textDark: true },
    '101': { name: 'สีม่วงแดง (Magenta)', comp: 'R + B', hex: '#e879f9', textDark: false },
    '011': { name: 'สีน้ำเงินเขียว (Cyan)', comp: 'G + B', hex: '#22d3ee', textDark: true },
    '000': { name: 'สีดำ / มืดสนิท (Black)', comp: 'ไม่มีแสง', hex: '#0f172a', textDark: false }
  };
  return map[key];
}

function drawColorPigmentMode(ctx, W, H) {
  const { R, G, B } = colorLightState;
  const { C, M, Y } = colorPigmentState;

  const filterSpecs = {
    none: { passR: true, passG: true, passB: true, label: 'ไม่ใส่แผ่นกรอง', short: 'ผ่านทั้งหมด', fill: 'rgba(148,163,184,0.12)', stroke: '#64748b' },
    R: { passR: true, passG: false, passB: false, label: 'แผ่นกรองสีแดง', short: 'ผ่าน R', fill: 'rgba(239,68,68,0.45)', stroke: '#ef4444' },
    G: { passR: false, passG: true, passB: false, label: 'แผ่นกรองสีเขียว', short: 'ผ่าน G', fill: 'rgba(34,197,94,0.45)', stroke: '#22c55e' },
    B: { passR: false, passG: false, passB: true, label: 'แผ่นกรองสีน้ำเงิน', short: 'ผ่าน B', fill: 'rgba(59,130,246,0.45)', stroke: '#3b82f6' },
    Y: { passR: true, passG: true, passB: false, label: 'แผ่นกรองสีเหลือง', short: 'ผ่าน R+G', fill: 'rgba(250,204,21,0.45)', stroke: '#facc15' },
    M: { passR: true, passG: false, passB: true, label: 'แผ่นกรองสีม่วงแดง', short: 'ผ่าน R+B', fill: 'rgba(232,121,249,0.45)', stroke: '#e879f9' },
    C: { passR: false, passG: true, passB: true, label: 'แผ่นกรองสีน้ำเงินเขียว', short: 'ผ่าน G+B', fill: 'rgba(34,211,238,0.45)', stroke: '#22d3ee' }
  };
  const filt = filterSpecs[colorFilterMode] || filterSpecs.none;

  // Light after passing filter
  const postR = R && filt.passR;
  const postG = G && filt.passG;
  const postB = B && filt.passB;

  // Cyan absorbs R; Magenta absorbs G; Yellow absorbs B
  const canReflectR = !C;
  const canReflectG = !M;
  const canReflectB = !Y;

  const refR = postR && canReflectR;
  const refG = postG && canReflectG;
  const refB = postB && canReflectB;

  const lightInfo = describeRgbColor(R, G, B);
  const postInfo = describeRgbColor(postR, postG, postB);
  const objUnderWhite = describeRgbColor(canReflectR, canReflectG, canReflectB);
  const perceived = describeRgbColor(refR, refG, refB);

  const lblLight = document.getElementById('lblColorLightBadge');
  if (lblLight) lblLight.textContent = `${lightInfo.name.split(' ')[0]} (${lightInfo.comp})`;
  const lblPig = document.getElementById('lblColorPigmentBadge');
  if (lblPig) lblPig.textContent = `วัตถุ${objUnderWhite.name.split(' ')[0]}`;
  const lblFilt = document.getElementById('lblColorFilterBadge');
  if (lblFilt) lblFilt.textContent = `${filt.label} (${filt.short})`;

  // Dark lab stage background
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  // Subtle vertical grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
  ctx.lineWidth = 1;
  for (let x = 40; x < W; x += 40) {
    ctx.beginPath(); ctx.moveTo(x, 32); ctx.lineTo(x, H - 14); ctx.stroke();
  }

  // Header
  ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'left';
  ctx.fillText('การผสมแสงสี (RGB) • แผ่นกรองแสงสี • สารสี (CMY) และการมองเห็นสีวัตถุ', 16, 22);

  ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'right';
  ctx.fillText('สีที่ตาเห็น = แสงที่ตกกระทบ ∩ แสงที่วัตถุสะท้อนได้', W - 16, 22);

  const midY = 176;

  // 1. Light Source (Left)
  ctx.save();
  ctx.fillStyle = '#334155';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.8;
  drawColorRoundedRect(ctx, 18, midY - 24, 52, 48, 7);
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(70, midY - 24);
  ctx.lineTo(96, midY - 46);
  ctx.lineTo(96, midY + 46);
  ctx.lineTo(70, midY + 24);
  ctx.closePath();
  ctx.fillStyle = '#475569';
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = lightInfo.hex;
  ctx.fillRect(96, midY - 44, 8, 88);

  ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#e2e8f0';
  ctx.textAlign = 'center';
  ctx.fillText('แหล่งกำเนิดแสง', 58, 74);
  ctx.fillStyle = '#fde047';
  ctx.fillText(lightInfo.name.split(' ')[0], 58, midY + 70);
  ctx.restore();

  // 2. Color Filter Plate (x = 216..230)
  const filtX = 216, filtW = 14, filtTop = 102, filtH = 148;
  ctx.save();
  ctx.fillStyle = filt.fill;
  ctx.strokeStyle = filt.stroke;
  ctx.lineWidth = colorFilterMode === 'none' ? 1.4 : 2.2;
  if (colorFilterMode === 'none') ctx.setLineDash([4, 4]);
  drawColorRoundedRect(ctx, filtX, filtTop, filtW, filtH, 4);
  ctx.fill(); ctx.stroke();
  ctx.setLineDash([]);

  ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#e2e8f0';
  ctx.textAlign = 'center';
  ctx.fillText('แผ่นกรองแสง', filtX + filtW / 2, 58);
  ctx.font = '10.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = colorFilterMode === 'none' ? '#94a3b8' : filt.stroke;
  ctx.fillText(filt.short, filtX + filtW / 2, 74);
  ctx.restore();

  // 3. Object with Pigments (x = 354..418)
  const objX = 354, objY = 102, objW = 64, objH = 148;
  const pigList = [C ? 'C' : '', M ? 'M' : '', Y ? 'Y' : ''].filter(Boolean);
  ctx.save();
  ctx.fillStyle = objUnderWhite.hex;
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2.2;
  drawColorRoundedRect(ctx, objX, objY, objW, objH, 10);
  ctx.fill(); ctx.stroke();

  ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.fillText('วัตถุ / สารสีที่เคลือบ', objX + objW / 2, 58);
  ctx.font = '10.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(pigList.length ? `สารสี: ${pigList.join('+')} (${objUnderWhite.name.split(' ')[0]})` : 'ไม่เคลือบสารสี (ขาว)', objX + objW / 2, 74);

  ctx.font = 'bold 10.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = objUnderWhite.textDark ? '#0f172a' : '#ffffff';
  ctx.fillText('สะท้อน:', objX + objW / 2, objY + 68);
  ctx.fillText(objUnderWhite.comp, objX + objW / 2, objY + 86);
  ctx.restore();

  // 4. Observer Eye & Perceived Swatch (Right)
  const eyeX = 560, eyeY = midY;
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(eyeX - 22, eyeY);
  ctx.quadraticCurveTo(eyeX, eyeY - 20, eyeX + 22, eyeY);
  ctx.quadraticCurveTo(eyeX, eyeY + 20, eyeX - 22, eyeY);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#0284c7';
  ctx.beginPath(); ctx.arc(eyeX - 5, eyeY, 8.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath(); ctx.arc(eyeX - 5, eyeY, 4.2, 0, Math.PI * 2); ctx.fill();

  ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#e2e8f0';
  ctx.textAlign = 'center';
  ctx.fillText('ตาผู้สังเกต', eyeX, eyeY - 28);

  const swX = 604, swY = 108, swW = 98, swH = 136;
  ctx.fillStyle = perceived.hex;
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 2.2;
  drawColorRoundedRect(ctx, swX, swY, swW, swH, 10);
  ctx.fill(); ctx.stroke();

  ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.fillText('สีที่ตามองเห็น', swX + swW / 2, swY - 12);

  ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = perceived.textDark ? '#0f172a' : '#ffffff';
  ctx.fillText(perceived.name.split(' ')[0], swX + swW / 2, swY + 62);
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillText(`(${perceived.comp})`, swX + swW / 2, swY + 80);
  ctx.restore();

  // 5. Draw R, G, B Rays through Lamp -> Filter -> Object -> Eye
  const channels = [
    { key: 'R', active: R, post: postR, reflected: refR, y: midY - 38, eyeDy: -12, color: '#ef4444' },
    { key: 'G', active: G, post: postG, reflected: refG, y: midY, eyeDy: 0, color: '#22c55e' },
    { key: 'B', active: B, post: postB, reflected: refB, y: midY + 38, eyeDy: 12, color: '#3b82f6' }
  ];

  channels.forEach(ch => {
    if (!ch.active) {
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(106, ch.y);
      ctx.lineTo(objX, ch.y);
      ctx.stroke();
      ctx.restore();
      return;
    }

    // Segment 1: Lamp -> Filter
    drawRaySegmentWithMidArrow(ctx, 106, ch.y, filtX - 2, ch.y, ch.color, 2.8, false, true);
    ctx.font = 'bold 10.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillStyle = ch.color;
    ctx.textAlign = 'center';
    ctx.fillText(ch.key, 160, ch.y - 7);

    if (!ch.post) {
      // Blocked at filter
      ctx.save();
      ctx.strokeStyle = ch.color;
      ctx.lineWidth = 2.2;
      const fx = filtX + filtW / 2;
      ctx.beginPath();
      ctx.moveTo(fx - 4, ch.y - 4); ctx.lineTo(fx + 4, ch.y + 4);
      ctx.moveTo(fx + 4, ch.y - 4); ctx.lineTo(fx - 4, ch.y + 4);
      ctx.stroke();
      ctx.font = '10px "IBM Plex Sans Thai", sans-serif';
      ctx.fillStyle = '#fca5a5';
      ctx.textAlign = 'left';
      ctx.fillText(`กั้น ${ch.key}`, filtX + filtW + 8, ch.y + 4);
      ctx.restore();
      return;
    }

    // Segment 2: Filter -> Object
    drawRaySegmentWithMidArrow(ctx, filtX + filtW + 2, ch.y, objX - 2, ch.y, ch.color, 2.8, false, true);
    ctx.font = 'bold 10.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillStyle = ch.color;
    ctx.textAlign = 'center';
    ctx.fillText(ch.key, 292, ch.y - 7);

    if (ch.reflected) {
      // Segment 3: Object -> Eye
      drawRaySegmentWithMidArrow(ctx, objX + objW + 2, ch.y, eyeX - 24, eyeY + ch.eyeDy, ch.color, 2.8, false, true);
      ctx.fillText(`สะท้อน ${ch.key}`, 476, (ch.y + eyeY + ch.eyeDy) / 2 - 7);
    } else {
      // Absorbed by pigment
      ctx.save();
      ctx.strokeStyle = ch.color;
      ctx.lineWidth = 2.2;
      const ax = objX + 10;
      ctx.beginPath();
      ctx.moveTo(ax - 4, ch.y - 4); ctx.lineTo(ax + 4, ch.y + 4);
      ctx.moveTo(ax + 4, ch.y - 4); ctx.lineTo(ax - 4, ch.y + 4);
      ctx.stroke();
      ctx.font = '10px "IBM Plex Sans Thai", sans-serif';
      ctx.fillStyle = '#fca5a5';
      ctx.textAlign = 'left';
      ctx.fillText(`ดูดกลืน ${ch.key}`, objX + objW + 8, ch.y + 4);
      ctx.restore();
    }
  });

  // Update Reading Box
  const readingEl = document.getElementById('rayOpticsReading');
  if (!readingEl) return;

  const incList = [R ? 'แดง (R)' : '', G ? 'เขียว (G)' : '', B ? 'น้ำเงิน (B)' : ''].filter(Boolean);
  const absList = [
    (postR && !canReflectR) ? 'แดง (R)' : '',
    (postG && !canReflectG) ? 'เขียว (G)' : '',
    (postB && !canReflectB) ? 'น้ำเงิน (B)' : ''
  ].filter(Boolean);
  const refList = [refR ? 'แดง (R)' : '', refG ? 'เขียว (G)' : '', refB ? 'น้ำเงิน (B)' : ''].filter(Boolean);

  readingEl.innerHTML = `
    <div>• <strong>แสงจากแหล่งกำเนิด:</strong> <span class="highlight">${lightInfo.name}</span> (${incList.length ? incList.join(' + ') : 'ปิดไฟทั้งหมด'}) &nbsp;|&nbsp; <strong>หลังผ่านแผ่นกรอง (${filt.label}):</strong> <strong>${postInfo.name}</strong></div>
    <div style="margin-top:4px;">• <strong>สมบัติวัตถุ:</strong> ${pigList.length ? `เคลือบสารสี <strong>${pigList.join(' + ')}</strong> (สีจริงภายใต้แสงขาวคือ ${objUnderWhite.name})` : 'ไม่มีสารสีดูดกลืน (วัตถุสีขาว)'} → สะท้อนได้เฉพาะ <strong>${objUnderWhite.comp}</strong></div>
    <div style="margin-top:4px;">• <strong>ผลลัพธ์ที่ตาเห็น:</strong> วัตถุดูดกลืน [<strong>${absList.length ? absList.join(', ') : 'ไม่มี'}</strong>] &nbsp;|&nbsp; สะท้อนเข้าตา [<strong>${refList.length ? refList.join(' + ') : 'ไม่มีแสงสะท้อน'}</strong>] ⇒ มองเห็นเป็น <span class="highlight">${perceived.name}</span></div>
    <div class="sub">เกณฑ์ สสวท.: แม่สีแสง (RGB) ผสมแบบบวกได้ขาว • แม่สีสารสี (CMY) ผสมแบบลบได้ดำ (C ดูด R, M ดูด G, Y ดูด B)</div>
  `;
}

// ==================== CH 12: 6 STANDARD SOUND DIAGRAMS ====================
function buildCh12Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c12Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c12Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c12Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c12Amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#d97706"/></marker>
    </defs>
  `;

  // Generate longitudinal particle dots for Case 1
  let dotsSvg = '';
  for (let i = 0; i <= 54; i++) {
    const xBase = 32 + i * 5.5;
    const phase = (i / 18) * Math.PI * 2;
    const xPos = xBase + 3.6 * Math.sin(phase);
    const density = Math.cos(phase);
    const col = density > 0.35 ? '#1d4ed8' : (density < -0.35 ? '#94a3b8' : '#475569');
    dotsSvg += `<circle cx="${xPos.toFixed(1)}" cy="72" r="2.2" fill="${col}"/>`;
    dotsSvg += `<circle cx="${xPos.toFixed(1)}" cy="86" r="2.2" fill="${col}"/>`;
  }

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'blue',
      title: 'คลื่นเสียงตามยาว (ส่วนอัด Compression & ส่วนขยาย Rarefaction)',
      svg: `
        <rect x="24" y="56" width="312" height="46" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.4"/>
        ${dotsSvg}
        <text x="36" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">ส่วนอัด (C)</text>
        <text x="82" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">ส่วนขยาย (R)</text>
        <text x="131" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">ส่วนอัด (C)</text>
        <text x="230" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">ส่วนอัด (C)</text>
        <line x1="131" y1="112" x2="131" y2="134" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3 2"/>
        <line x1="230" y1="112" x2="230" y2="134" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3 2"/>
        <line x1="133" y1="126" x2="226" y2="126" stroke="#dc2626" stroke-width="2" marker-end="url(#c12Red)"/>
        <text x="180" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">ความยาวคลื่น λ (ส่วนอัดถึงส่วนอัดติดกัน)</text>
        <line x1="42" y1="164" x2="148" y2="164" stroke="#0f766e" stroke-width="2" marker-end="url(#c12Green)"/>
        <text x="160" y="168" font-size="10.5" font-weight="700" fill="#0f766e">ทิศการเคลื่อนที่ของคลื่น ∥ ทิศสั่นอนุภาค</text>
      `,
      eq: `<span class="eq-line">อัตราเร็วเสียง: &nbsp;<span style="color:#38bdf8;"><var>v</var> = <var>f</var>λ</span> &nbsp;|&nbsp; ในอากาศ: <span style="color:#fbbf24;"><var>v</var> = 331 + 0.6<var>T</var></span> (m/s)</span><span class="eq-line">ช่วง C ถึง R ติดกัน = ${fracHTML('λ', '2')} &nbsp;|&nbsp; ช่วง C ถึง C ติดกัน = λ</span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'blue',
      title: 'การสั่นพ้องในท่อปลายปิด 1 ด้าน (เฉพาะฮาร์มอนิกคี่ n = 1, 3, 5)',
      svg: `
        <text x="36" y="48" font-size="10.5" font-weight="700" fill="#1d4ed8">n = 1 (f₁)</text>
        <rect x="96" y="28" width="210" height="32" fill="#eff6ff" stroke="none"/>
        <polyline points="306,28 96,28 96,60 306,60" fill="none" stroke="#1e293b" stroke-width="2.4"/>
        <path d="M 96 44 Q 201 30 306 29" fill="none" stroke="#dc2626" stroke-width="2"/>
        <path d="M 96 44 Q 201 58 306 59" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="96" cy="44" r="3.5" fill="#1d4ed8"/><text x="86" y="48" text-anchor="end" font-size="10" font-weight="700" fill="#1d4ed8">N</text>
        <text x="311" y="48" font-size="9.5" font-weight="700" fill="#dc2626">A(L=</text>
        <text x="342" y="42" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">λ</text>
        <line x1="336" y1="45" x2="348" y2="45" stroke="#dc2626" stroke-width="1.2"/>
        <text x="342" y="54" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">4</text>
        <text x="350" y="48" font-size="9.5" font-weight="700" fill="#dc2626">)</text>

        <text x="36" y="106" font-size="10.5" font-weight="700" fill="#0f766e">n = 3 (3f₁)</text>
        <rect x="96" y="86" width="210" height="32" fill="#f0fdfa" stroke="none"/>
        <polyline points="306,86 96,86 96,118 306,118" fill="none" stroke="#1e293b" stroke-width="2.4"/>
        <path d="M 96 102 Q 131 87 166 102 Q 201 117 236 102 Q 271 87 306 87" fill="none" stroke="#0f766e" stroke-width="2"/>
        <path d="M 96 102 Q 131 117 166 102 Q 201 87 236 102 Q 271 117 306 117" fill="none" stroke="#0f766e" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="96" cy="102" r="3.5" fill="#1d4ed8"/>
        <circle cx="236" cy="102" r="3.5" fill="#1d4ed8"/>
        <text x="86" y="106" text-anchor="end" font-size="10" font-weight="700" fill="#1d4ed8">N</text>
        <text x="310" y="106" font-size="9.5" font-weight="700" fill="#0f766e">A(L=</text>
        <text x="343" y="100" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">3λ</text>
        <line x1="336" y1="103" x2="350" y2="103" stroke="#0f766e" stroke-width="1.2"/>
        <text x="343" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">4</text>
        <text x="352" y="106" font-size="9.5" font-weight="700" fill="#0f766e">)</text>

        <line x1="236" y1="124" x2="236" y2="152" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 2"/>
        <line x1="306" y1="124" x2="306" y2="152" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 2"/>
        <line x1="236" y1="144" x2="306" y2="144" stroke="#d97706" stroke-width="2"/>
        <text x="274" y="166" text-anchor="end" font-size="10.5" font-weight="700" fill="#b45309">ΔL =</text>
        <text x="283" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">λ</text>
        <line x1="277" y1="163" x2="289" y2="163" stroke="#b45309" stroke-width="1.3"/>
        <text x="283" y="173" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">2</text>
        <text x="130" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">ปลายปิด = บัพ (N) • ปลายเปิด = ปฏิบัพ (A)</text>
      `,
      eq: `<span class="eq-line">ความถี่สั่นพ้อง: &nbsp;<span style="color:#38bdf8;"><var>f</var><sub>n</sub> = ${fracHTML('<var>nv</var>', '4<var>L</var>')}</span> &nbsp;(<span style="color:#fbbf24;"><var>n</var> = 1, 3, 5, ...</span>)</span><span class="eq-line">อัตราส่วนความถี่: <var>f</var>₁ : <var>f</var>₃ : <var>f</var>₅ = 1 : 3 : 5 &nbsp;|&nbsp; Δ<var>L</var> = ${fracHTML('λ', '2')}</span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'green',
      title: 'การสั่นพ้องในท่อปลายเปิด 2 ด้าน (เกิดครบทุกฮาร์มอนิก n = 1, 2, 3)',
      svg: `
        <text x="32" y="48" font-size="10.5" font-weight="700" fill="#1d4ed8">n = 1 (f₁)</text>
        <rect x="92" y="28" width="212" height="32" fill="#eff6ff"/>
        <line x1="92" y1="28" x2="304" y2="28" stroke="#1e293b" stroke-width="2.4"/>
        <line x1="92" y1="60" x2="304" y2="60" stroke="#1e293b" stroke-width="2.4"/>
        <path d="M 92 29 Q 198 59 304 29" fill="none" stroke="#dc2626" stroke-width="2"/>
        <path d="M 92 59 Q 198 29 304 59" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="198" cy="44" r="3.5" fill="#1d4ed8"/>
        <text x="312" y="48" font-size="10" font-weight="700" fill="#dc2626">L =</text>
        <text x="339" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">λ</text>
        <line x1="333" y1="45" x2="345" y2="45" stroke="#dc2626" stroke-width="1.3"/>
        <text x="339" y="55" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">2</text>

        <text x="32" y="108" font-size="10.5" font-weight="700" fill="#0f766e">n = 2 (2f₁)</text>
        <rect x="92" y="88" width="212" height="32" fill="#f0fdfa"/>
        <line x1="92" y1="88" x2="304" y2="88" stroke="#1e293b" stroke-width="2.4"/>
        <line x1="92" y1="120" x2="304" y2="120" stroke="#1e293b" stroke-width="2.4"/>
        <path d="M 92 89 Q 145 119 198 119 Q 251 119 304 89" fill="none" stroke="#0f766e" stroke-width="2"/>
        <path d="M 92 119 Q 145 89 198 89 Q 251 89 304 119" fill="none" stroke="#0f766e" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="145" cy="104" r="3.5" fill="#1d4ed8"/>
        <circle cx="251" cy="104" r="3.5" fill="#1d4ed8"/>
        <text x="312" y="108" font-size="10" font-weight="700" fill="#0f766e">L = λ</text>

        <text x="198" y="154" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">ปลายเปิดทั้ง 2 ข้าง = ปฏิบัพการกระจัด (A)</text>
        <text x="198" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">(ใช้สูตรเดียวกับคลื่นนิ่งในสายเครื่องดนตรีตรึงปลาย 2 ข้าง)</text>
      `,
      eq: `<span class="eq-line">ความถี่สั่นพ้อง: &nbsp;<span style="color:#38bdf8;"><var>f</var><sub>n</sub> = ${fracHTML('<var>nv</var>', '2<var>L</var>')}</span> &nbsp;(<span style="color:#fbbf24;"><var>n</var> = 1, 2, 3, ...</span>)</span><span class="eq-line">อัตราส่วนความถี่: <var>f</var>₁ : <var>f</var>₂ : <var>f</var>₃ = 1 : 2 : 3 &nbsp;|&nbsp; ความถี่มูลฐาน <var>f</var>₁ = ${fracHTML('<var>v</var>', '2<var>L</var>')}</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'red',
      title: 'การเกิดบีตส์ (Beats) จากการแทรกสอดของคลื่นความถี่ใกล้กัน',
      svg: `
        <line x1="24" y1="92" x2="336" y2="92" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
        <path d="M 36 92 Q 108 26 180 92 Q 252 26 324 92" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
        <path d="M 36 92 Q 108 158 180 92 Q 252 158 324 92" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
        <path d="M 36 92 L 45 84 L 54 104 L 63 72 L 72 118 L 81 62 L 90 128 L 99 54 L 108 134 L 117 56 L 126 126 L 135 66 L 144 114 L 153 76 L 162 102 L 171 86 L 180 92 L 189 84 L 198 104 L 207 72 L 216 118 L 225 62 L 234 128 L 243 54 L 252 134 L 261 56 L 270 126 L 279 66 L 288 114 L 297 76 L 306 102 L 315 86 L 324 92" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>
        <text x="108" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">ดังสุด (เสริม)</text>
        <text x="180" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">ค่อยสุด (หักล้าง)</text>
        <text x="252" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">ดังสุด (เสริม)</text>
        <line x1="108" y1="146" x2="252" y2="146" stroke="#0f766e" stroke-width="2"/>
        <text x="212" y="169" text-anchor="end" font-size="10" font-weight="700" fill="#0f766e">1 จังหวะบีตส์ (T_beat =</text>
        <text x="236" y="163" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">1</text>
        <line x1="217" y1="166" x2="255" y2="166" stroke="#0f766e" stroke-width="1.2"/>
        <text x="236" y="176" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">|f₁ − f₂|</text>
        <text x="258" y="169" font-size="10" font-weight="700" fill="#0f766e">)</text>
      `,
      eq: `<span class="eq-line">ความถี่บีตส์: &nbsp;<span style="color:#fbbf24;"><var>f</var><sub>beat</sub> = |<var>f</var>₁ − <var>f</var>₂|</span> &nbsp;(แยกได้ชัดเมื่อ ≤ 7 Hz)</span><span class="eq-line">ความถี่เสียงรวมที่ได้ยิน: &nbsp;<span style="color:#38bdf8;"><var>f</var><sub>เฉลี่ย</sub> = ${fracHTML('<var>f</var>₁ + <var>f</var>₂', '2')}</span> (ใช้เทียบเสียงดนตรี)</span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: 'blue',
      title: 'ปรากฏการณ์ดอปเพลอร์ (Doppler Effect เมื่อแหล่งกำเนิดเคลื่อนที่)',
      svg: `
        <circle cx="165" cy="92" r="74" fill="none" stroke="#93c5fd" stroke-width="1.6"/>
        <circle cx="182" cy="92" r="52" fill="none" stroke="#60a5fa" stroke-width="1.8"/>
        <circle cx="199" cy="92" r="30" fill="none" stroke="#2563eb" stroke-width="2"/>
        <circle cx="215" cy="92" r="7" fill="#dc2626"/>
        <line x1="224" y1="92" x2="254" y2="92" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c12Red)"/>
        <text x="238" y="82" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">v_S</text>
        <circle cx="305" cy="92" r="6" fill="#0f766e"/>
        <text x="305" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">ผู้ฟังด้านหน้า</text>
        <text x="305" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">λ' สั้น → f สูง</text>

        <circle cx="54" cy="92" r="6" fill="#475569"/>
        <text x="54" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">ผู้ฟังด้านหลัง</text>
        <text x="54" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">λ' ยาว → f ต่ำ</text>
      `,
      eq: `<span class="eq-line">สูตรทั่วไป: &nbsp;<span style="color:#38bdf8;"><var>f</var><sub>L</sub> = <var>f</var><sub>S</sub> (${fracHTML('<var>v</var> ± <var>v</var><sub>L</sub>', '<var>v</var> ∓ <var>v</var><sub>S</sub>')})</span></span><span class="eq-line"><span style="color:#fbbf24;">เข้าหา: + บน / − ล่าง</span> (ความถี่สูงขึ้น) &nbsp;|&nbsp; ออกห่าง: − บน / + ล่าง</span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: 'red',
      title: 'คลื่นกระแทกและกรวยมัค (Shock Wave เมื่อ v_S > v_เสียง)',
      svg: `
        <circle cx="116" cy="92" r="56" fill="none" stroke="#93c5fd" stroke-width="1.6"/>
        <circle cx="176" cy="92" r="37.3" fill="none" stroke="#60a5fa" stroke-width="1.8"/>
        <circle cx="236" cy="92" r="18.7" fill="none" stroke="#2563eb" stroke-width="2"/>
        <line x1="296" y1="92" x2="72" y2="21" stroke="#dc2626" stroke-width="2.5"/>
        <line x1="296" y1="92" x2="72" y2="163" stroke="#dc2626" stroke-width="2.5"/>
        <line x1="56" y1="92" x2="322" y2="92" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3"/>
        <polygon points="304,92 290,86 290,98" fill="#dc2626"/>
        <text x="235" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">θ</text>
        <text x="152" y="28" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">หน้าคลื่นกระแทก (Sonic Boom)</text>
        <text x="190" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">แหล่งกำเนิดเร็วเหนือเสียง (v_S &gt; v)</text>
      `,
      eq: `<span class="eq-line">เลขมัค: &nbsp;<span style="color:#38bdf8;">Mach = ${fracHTML('<var>v</var><sub>S</sub>', '<var>v</var>')}</span> &nbsp;|&nbsp; มุมกรวยมัค: &nbsp;<span style="color:#fbbf24;">sinθ = ${fracHTML('<var>v</var>', '<var>v</var><sub>S</sub>')} = ${fracHTML('1', 'Mach')}</span></span><span class="eq-line">เกิดเมื่อ <var>v</var><sub>S</sub> &gt; <var>v</var><sub>เสียง</sub> หน้าคลื่นซ้อนทับกันเป็นรูปกรวย</span>`
    }
  ];

  const grid = document.getElementById('ch12CasesGrid');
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

// ==================== CH 12: INTERACTIVE SOUND SIMULATOR (4 MODES) ====================
let soundMode = 'resonance';
let pipeEndType = 'closed';

function setSoundMode(mode) {
  soundMode = mode;
  ['btnSndResonance', 'btnSndIntensity', 'btnSndBeats', 'btnSndDoppler'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const map = {
    resonance: 'btnSndResonance',
    intensity: 'btnSndIntensity',
    beats: 'btnSndBeats',
    doppler: 'btnSndDoppler'
  };
  const btn = document.getElementById(map[mode]);
  if (btn) btn.classList.add('active-tab');

  document.getElementById('sndResControls').style.display = mode === 'resonance' ? 'block' : 'none';
  document.getElementById('sndIntControls').style.display = mode === 'intensity' ? 'block' : 'none';
  document.getElementById('sndBeatControls').style.display = mode === 'beats' ? 'block' : 'none';
  document.getElementById('sndDopControls').style.display = mode === 'doppler' ? 'block' : 'none';

  drawSoundCanvas();
}

function setPipeEndType(type) {
  pipeEndType = type;
  document.getElementById('btnPipeClosed').classList.toggle('active-tab', type === 'closed');
  document.getElementById('btnPipeOpen').classList.toggle('active-tab', type === 'open');
  const harmSlider = document.getElementById('sliderPipeN');
  if (type === 'closed') {
    harmSlider.min = 1; harmSlider.max = 7; harmSlider.step = 2;
    if (parseInt(harmSlider.value, 10) % 2 === 0) harmSlider.value = 3;
  } else {
    harmSlider.min = 1; harmSlider.max = 5; harmSlider.step = 1;
  }
  drawSoundCanvas();
}

function setBeatPreset(f1, f2) {
  document.getElementById('sliderBeatF1').value = f1;
  document.getElementById('sliderBeatF2').value = f2;
  drawSoundCanvas();
}

function setDopplerPreset(vs, vl) {
  document.getElementById('sliderDopVs').value = vs;
  document.getElementById('sliderDopVl').value = vl;
  drawSoundCanvas();
}

function drawSoundCanvas() {
  const canvas = document.getElementById('soundCanvas');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const W = 720, H = 325;
  if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
    canvas.width = W * dpr;
    canvas.height = H * dpr;
  }
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);

  if (soundMode === 'resonance') {
    drawSoundResonance(ctx, W, H);
  } else if (soundMode === 'intensity') {
    drawSoundIntensity(ctx, W, H);
  } else if (soundMode === 'beats') {
    drawSoundBeats(ctx, W, H);
  } else {
    drawSoundDoppler(ctx, W, H);
  }

  ctx.restore();
}

function drawSoundResonance(ctx, W, H) {
  let n = parseInt(document.getElementById('sliderPipeN').value, 10);
  if (pipeEndType === 'closed' && n % 2 === 0) {
    n = Math.max(1, n - 1);
    document.getElementById('sliderPipeN').value = n;
  }
  const Lcm = parseFloat(document.getElementById('sliderPipeL').value);
  const tempC = parseFloat(document.getElementById('sliderPipeT').value);

  document.getElementById('lblPipeN').textContent = n;
  document.getElementById('lblPipeL').textContent = Lcm.toFixed(0);
  document.getElementById('lblPipeT').textContent = tempC.toFixed(0);

  const vSound = 331 + 0.6 * tempC;
  const Lm = Lcm / 100;
  const lambdaM = pipeEndType === 'closed' ? (4 * Lm) / n : (2 * Lm) / n;
  const freq = vSound / lambdaM;
  const f1 = pipeEndType === 'closed' ? vSound / (4 * Lm) : vSound / (2 * Lm);

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, W, H);

  ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'left';
  const modeLabel = pipeEndType === 'closed'
    ? `ท่อปลายปิด 1 ด้าน — ฮาร์มอนิกที่ n = ${n} (ความถี่ ${n === 1 ? 'มูลฐาน f₁' : n + 'f₁'})`
    : `ท่อปลายเปิด 2 ด้าน — ฮาร์มอนิกที่ n = ${n} (ความถี่ ${n === 1 ? 'มูลฐาน f₁' : n + 'f₁'})`;
  ctx.fillText(modeLabel, 18, 24);

  ctx.font = '11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#475569';
  ctx.textAlign = 'right';
  ctx.fillText(`อัตราเร็วเสียงในอากาศ v = 331 + 0.6(${tempC}) = ${vSound.toFixed(1)} m/s`, W - 18, 24);

  const pipeX = 86, pipeW = 540;
  const pipeTop = 76, pipeBot = 228;
  const pipeMidY = (pipeTop + pipeBot) / 2;
  const amp = (pipeBot - pipeTop) * 0.42;

  ctx.fillStyle = '#eff6ff';
  ctx.fillRect(pipeX, pipeTop, pipeW, pipeBot - pipeTop);

  function dispEnv(u) {
    if (pipeEndType === 'closed') {
      return Math.sin((n * Math.PI * u) / 2);
    } else {
      return Math.cos(n * Math.PI * u);
    }
  }

  ctx.fillStyle = 'rgba(59, 130, 246, 0.16)';
  ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const u = i / 180;
    const x = pipeX + u * pipeW;
    const y = pipeMidY - amp * dispEnv(u);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  for (let i = 180; i >= 0; i--) {
    const u = i / 180;
    const x = pipeX + u * pipeW;
    const y = pipeMidY + amp * dispEnv(u);
    ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const u = i / 180;
    const x = pipeX + u * pipeW;
    const y = pipeMidY - amp * dispEnv(u);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.save();
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const u = i / 180;
    const x = pipeX + u * pipeW;
    const y = pipeMidY + amp * dispEnv(u);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(pipeX, pipeMidY);
  ctx.lineTo(pipeX + pipeW, pipeMidY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(pipeX, pipeTop);
  ctx.lineTo(pipeX + pipeW, pipeTop);
  ctx.moveTo(pipeX, pipeBot);
  ctx.lineTo(pipeX + pipeW, pipeBot);
  if (pipeEndType === 'closed') {
    ctx.moveTo(pipeX, pipeTop - 2);
    ctx.lineTo(pipeX, pipeBot + 2);
  }
  ctx.stroke();

  ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'center';
  if (pipeEndType === 'closed') {
    for (let k = 0; k <= (n - 1) / 2; k++) {
      const u = (2 * k) / n;
      const nx = pipeX + u * pipeW;
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath();
      ctx.arc(nx, pipeMidY, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText('N', nx, pipeTop - 10);
    }
    for (let k = 0; k <= (n - 1) / 2; k++) {
      const u = (2 * k + 1) / n;
      const ax = pipeX + u * pipeW;
      ctx.fillStyle = '#dc2626';
      ctx.fillText('A', ax, pipeTop - 10);
    }
  } else {
    for (let k = 0; k <= n; k++) {
      const u = k / n;
      const ax = pipeX + u * pipeW;
      ctx.fillStyle = '#dc2626';
      ctx.fillText('A', ax, pipeTop - 10);
    }
    for (let k = 0; k < n; k++) {
      const u = (2 * k + 1) / (2 * n);
      const nx = pipeX + u * pipeW;
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath();
      ctx.arc(nx, pipeMidY, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText('N', nx, pipeTop - 10);
    }
  }

  const brY = pipeBot + 24;
  ctx.strokeStyle = '#0f766e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pipeX, pipeBot + 10);
  ctx.lineTo(pipeX, brY + 6);
  ctx.moveTo(pipeX + pipeW, pipeBot + 10);
  ctx.lineTo(pipeX + pipeW, brY + 6);
  ctx.moveTo(pipeX, brY);
  ctx.lineTo(pipeX + pipeW, brY);
  ctx.stroke();

  const ratioFrac = pipeEndType === 'closed' ? { num: `${n}λ`, den: '4' } : { num: `${n}λ`, den: '2' };
  ctx.fillStyle = '#0f766e';
  ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  drawCanvasTextWithFrac(ctx, [`ความยาวท่อ L = ${Lcm.toFixed(0)} cm = `, ratioFrac, `  ⇒  λ = ${(lambdaM * 100).toFixed(1)} cm`], pipeX + pipeW / 2, brY + 23, 'center');

  const readingEl = document.getElementById('soundReading');
  if (readingEl) {
    const formulaText = pipeEndType === 'closed'
      ? `<var>f</var><sub>${n}</sub> = ${fracHTML(`${n}<var>v</var>`, '4<var>L</var>')}`
      : `<var>f</var><sub>${n}</sub> = ${fracHTML(`${n}<var>v</var>`, '2<var>L</var>')}`;
    readingEl.innerHTML = `
      <div>• รูปแบบท่อ: <strong>${pipeEndType === 'closed' ? 'ท่อปลายปิด 1 ด้าน' : 'ท่อปลายเปิด 2 ด้าน'}</strong> | <var>L</var> = <strong>${Lm.toFixed(2)} m</strong>, <var>v</var> = <strong>${vSound.toFixed(1)} m/s</strong></div>
      <div style="margin-top:4px;">• ความยาวคลื่นสั่นพ้อง (<strong>λ</strong>) = <span class="highlight">${lambdaM.toFixed(3)} m</span> (${(lambdaM * 100).toFixed(1)} cm) &nbsp;|&nbsp; ความถี่สั่นพ้อง (${formulaText}) = <span class="highlight">${freq.toFixed(1)} Hz</span></div>
      <div style="margin-top:4px;">• ความถี่มูลฐาน (<var>f</var>₁) = <strong>${f1.toFixed(1)} Hz</strong> &nbsp;|&nbsp; ระยะเลื่อนลูกสูบระหว่างสั่นพ้องติดกัน (<strong>Δ<var>L</var> = ${fracHTML('λ', '2')}</strong>) = <strong>${(lambdaM * 50).toFixed(1)} cm</strong></div>
      <div class="sub">N = ตำแหน่งบัพการกระจัด (อากาศอยู่นิ่ง แต่ความดันแปรปรวนสูงสุด) • A = ปฏิบัพการกระจัด (อากาศสั่นแรงสุด)</div>
    `;
  }
}

function drawSoundIntensity(ctx, W, H) {
  const powExp = parseFloat(document.getElementById('sliderSndPow').value);
  const R = parseFloat(document.getElementById('sliderSndR').value);
  const N = parseInt(document.getElementById('sliderSndN').value, 10);

  const P = Math.pow(10, powExp);
  const pStr = P >= 1 ? `${P.toFixed(2)} W` : `${(P * 1000).toFixed(2)} mW`;
  document.getElementById('lblSndPow').textContent = pStr;
  document.getElementById('lblSndR').textContent = R.toFixed(0);
  document.getElementById('lblSndN').textContent = N;

  const I1 = P / (4 * Math.PI * R * R);
  const IN = N * I1;
  const beta1 = Math.max(0, 10 * Math.log10(I1 / 1e-12));
  const betaN = Math.max(0, 10 * Math.log10(IN / 1e-12));

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'left';
  drawCanvasTextWithFrac(ctx, ['การแผ่พลังงานเสียงทรงกลม (I = ', { num: 'P', den: '4πR²' }, ') และมาตรวัดระดับเสียง (เดซิเบล, dB)'], 18, 25, 'left');

  const srcX = 92, srcY = 165;
  const maxPxR = 360;
  const rPx = 45 + ((R - 2) / 98) * (maxPxR - 45);

  for (let k = 1; k <= 6; k++) {
    const rad = k * 58;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(srcX, srcY, rad, -0.55, 0.55);
    ctx.stroke();
  }

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(srcX, srcY);
  ctx.lineTo(srcX + rPx, srcY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(srcX, srcY, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#fde68a';
  ctx.textAlign = 'center';
  ctx.fillText(`แหล่งกำเนิด (${N} ตัว)`, srcX, srcY + 28);
  ctx.fillText(`P รวม = ${(N * P >= 1 ? (N * P).toFixed(2) + ' W' : (N * P * 1000).toFixed(2) + ' mW')}`, srcX, srcY + 43);

  const lx = srcX + rPx;
  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.arc(lx, srcY, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#bbf7d0';
  ctx.fillText(`ผู้ฟัง (R = ${R} m)`, lx, srcY - 16);

  const barX = 540, barW = 46, barTop = 58, barH = 220;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(barX, barTop, barW, barH);
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(barX, barTop, barW, barH);

  const clampedBeta = Math.min(140, Math.max(0, betaN));
  const fillH = (clampedBeta / 140) * barH;
  const barColor = clampedBeta >= 120 ? '#ef4444' : (clampedBeta >= 85 ? '#f59e0b' : '#22c55e');
  ctx.fillStyle = barColor;
  ctx.fillRect(barX + 2, barTop + barH - fillH, barW - 4, fillH);

  ctx.font = '10.5px "JetBrains Mono", monospace';
  ctx.fillStyle = '#cbd5e1';
  ctx.textAlign = 'left';
  [0, 30, 60, 85, 120, 140].forEach(db => {
    const ty = barTop + barH - (db / 140) * barH;
    ctx.strokeStyle = '#64748b';
    ctx.beginPath();
    ctx.moveTo(barX + barW, ty);
    ctx.lineTo(barX + barW + 6, ty);
    ctx.stroke();
    const tag = db === 85 ? '85 dB (เริ่มอันตราย)' : (db === 120 ? '120 dB (เจ็บหู)' : `${db} dB`);
    ctx.fillStyle = db >= 120 ? '#fca5a5' : (db === 85 ? '#fde68a' : '#cbd5e1');
    ctx.fillText(tag, barX + barW + 10, ty + 3);
  });

  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.fillStyle = barColor;
  ctx.textAlign = 'center';
  ctx.fillText(`${betaN.toFixed(1)} dB`, barX + barW / 2, barTop - 10);

  const readingEl = document.getElementById('soundReading');
  if (readingEl) {
    readingEl.innerHTML = `
      <div>• ความเข้มเสียงจาก 1 แหล่ง (<var>I</var>₁ = ${fracHTML('<var>P</var>', '4π<var>R</var>²')}) = <strong>${I1.toExponential(2)} W/m²</strong> &nbsp;⇒&nbsp; ระดับเสียง 1 แหล่ง (<var>β</var>₁) = <strong>${beta1.toFixed(1)} dB</strong></div>
      <div style="margin-top:4px;">• เมื่อเปิดพร้อมกัน <strong>${N} แหล่ง</strong>: ความเข้มรวม <var>I</var><sub>รวม</sub> = <strong>${IN.toExponential(2)} W/m²</strong> &nbsp;⇒&nbsp; ระดับเสียงรวม (<var>β</var><sub>รวม</sub> = <var>β</var>₁ + 10 log ${N}) = <span class="highlight">${betaN.toFixed(1)} dB</span></div>
      <div class="sub">ข้อสังเกต: ถ้าระยะห่าง R เพิ่มขึ้น 2 เท่า → ความเข้มเสียง <var>I</var> ลดลงเหลือ ${fracHTML('1', '4')} → ระดับเสียง β ลดลง 6.02 dB เสมอ</div>
    `;
  }
}

function drawSoundBeats(ctx, W, H) {
  const f1 = parseFloat(document.getElementById('sliderBeatF1').value);
  const f2 = parseFloat(document.getElementById('sliderBeatF2').value);

  document.getElementById('lblBeatF1').textContent = f1.toFixed(0);
  document.getElementById('lblBeatF2').textContent = f2.toFixed(0);

  const fBeat = Math.abs(f1 - f2);
  const fAvg = (f1 + f2) / 2;

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  const padL = 52, padR = 24;
  const plotW = W - padL - padR;
  const tSpan = 0.50;

  const topMidY = 86, topAmp = 34;
  const botMidY = 224, botAmp = 62;

  ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#e2e8f0';
  ctx.textAlign = 'left';
  ctx.fillText(`คลื่นเสียงต้นกำเนิด 2 แหล่ง (f₁ = ${f1} Hz และ f₂ = ${f2} Hz) ในช่วงเวลา 0.50 วินาที`, padL, 22);
  ctx.fillText(`คลื่นลัพธ์จากการแทรกสอด (เกิดบีตส์ f_beat = |f₁ − f₂| = ${fBeat} Hz)`, padL, 146);

  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1;
  [topMidY, botMidY].forEach(y0 => {
    ctx.beginPath();
    ctx.moveTo(padL, y0);
    ctx.lineTo(padL + plotW, y0);
    ctx.stroke();
  });

  const visualCarrier = 56;
  const f1Vis = visualCarrier - fBeat / 2;
  const f2Vis = visualCarrier + fBeat / 2;

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let px = 0; px <= plotW; px++) {
    const t = (px / plotW) * tSpan;
    const y = topMidY - topAmp * Math.sin(2 * Math.PI * f1Vis * t);
    if (px === 0) ctx.moveTo(padL + px, y);
    else ctx.lineTo(padL + px, y);
  }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let px = 0; px <= plotW; px++) {
    const t = (px / plotW) * tSpan;
    const y = topMidY - topAmp * Math.sin(2 * Math.PI * f2Vis * t);
    if (px === 0) ctx.moveTo(padL + px, y);
    else ctx.lineTo(padL + px, y);
  }
  ctx.stroke();

  ctx.strokeStyle = '#4ade80';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let px = 0; px <= plotW; px++) {
    const t = (px / plotW) * tSpan;
    const ySum = 0.5 * (Math.sin(2 * Math.PI * f1Vis * t) + Math.sin(2 * Math.PI * f2Vis * t));
    const y = botMidY - botAmp * ySum;
    if (px === 0) ctx.moveTo(padL + px, y);
    else ctx.lineTo(padL + px, y);
  }
  ctx.stroke();

  ctx.save();
  ctx.strokeStyle = '#f87171';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([5, 4]);
  [1, -1].forEach(sign => {
    ctx.beginPath();
    for (let px = 0; px <= plotW; px++) {
      const t = (px / plotW) * tSpan;
      const env = Math.abs(Math.cos(Math.PI * fBeat * t));
      const y = botMidY - sign * botAmp * env;
      if (px === 0) ctx.moveTo(padL + px, y);
      else ctx.lineTo(padL + px, y);
    }
    ctx.stroke();
  });
  ctx.restore();

  ctx.font = '10.5px "JetBrains Mono", monospace';
  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'center';
  for (let k = 0; k <= 5; k++) {
    const tx = padL + (k / 5) * plotW;
    ctx.fillText(`${(k * 0.1).toFixed(1)} s`, tx, H - 10);
  }

  const readingEl = document.getElementById('soundReading');
  if (readingEl) {
    const earStatus = fBeat === 0
      ? 'ความถี่เท่ากันพอดี (ไม่เกิดบีตส์ — เสียงดังคงที่)'
      : (fBeat <= 7
        ? `หูมนุษย์แยกจังหวะดัง–ค่อยได้ชัดเจน (${fBeat} ครั้ง/วินาที)`
        : `ความถี่บีตส์เกิน 7 Hz — หูมนุษย์เริ่มแยกจังหวะไม่ทัน (ได้ยินเป็นเสียงรัว/พร่า)`);
    readingEl.innerHTML = `
      <div>• ความถี่บีตส์ (<strong><var>f</var><sub>beat</sub> = |<var>f</var>₁ − <var>f</var>₂|</strong>) = <span class="highlight">${fBeat} Hz</span> (${fBeat} จังหวะ/วินาที) &nbsp;|&nbsp; คาบบีตส์ = <strong>${fBeat > 0 ? (1 / fBeat).toFixed(3) + ' s' : '∞'}</strong></div>
      <div style="margin-top:4px;">• ความถี่เสียงเฉลี่ยที่ได้ยิน (<strong>${fracHTML('<var>f</var>₁ + <var>f</var>₂', '2')}</strong>) = <span class="highlight">${fAvg.toFixed(1)} Hz</span> &nbsp;|&nbsp; การรับฟัง: <strong>${earStatus}</strong></div>
      <div class="sub">ในการจูนสายกีตาร์/เปียโน เมื่อปรับสายจนความถี่บีตส์ลดลงเหลือ 0 Hz แสดงว่าเสียงตรงกันพอดี</div>
    `;
  }
}

function drawSoundDoppler(ctx, W, H) {
  const vS = parseFloat(document.getElementById('sliderDopVs').value);
  const vL = parseFloat(document.getElementById('sliderDopVl').value);
  const f0 = parseFloat(document.getElementById('sliderDopF0').value);
  const v = 340;

  document.getElementById('lblDopVs').textContent = vS.toFixed(0);
  document.getElementById('lblDopVl').textContent = (vL > 0 ? '+' : '') + vL.toFixed(0);
  document.getElementById('lblDopF0').textContent = f0.toFixed(0);

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  const cy = 172;
  const isSupersonic = vS > v;
  const mach = vS / v;

  ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'left';
  ctx.fillText(
    isSupersonic
      ? `คลื่นกระแทกและกรวยมัค (Supersonic: v_S = ${vS} m/s > v = 340 m/s • Mach ${mach.toFixed(2)})`
      : `ปรากฏการณ์ดอปเพลอร์ (Doppler Effect: v_S = ${vS} m/s, v_เสียง = 340 m/s)`,
    18,
    24
  );

  const srcX = isSupersonic ? 540 : 410;
  const pxScale = 0.34;
  const dtStep = 0.14;

  for (let k = 1; k <= 6; k++) {
    const age = k * dtStep;
    const cxWave = srcX - vS * age * pxScale;
    const radWave = v * age * pxScale;
    if (radWave > 2) {
      ctx.strokeStyle = isSupersonic ? 'rgba(56, 189, 248, 0.55)' : 'rgba(96, 165, 250, 0.65)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cxWave, cy, radWave, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  if (isSupersonic) {
    const sinTheta = v / vS;
    const thetaRad = Math.asin(sinTheta);
    const coneLen = 470;
    const dx = coneLen * Math.cos(thetaRad);
    const dy = coneLen * Math.sin(thetaRad);

    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(srcX, cy);
    ctx.lineTo(srcX - dx, cy - dy);
    ctx.moveTo(srcX, cy);
    ctx.lineTo(srcX - dx, cy + dy);
    ctx.stroke();

    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(srcX - coneLen, cy);
    ctx.lineTo(srcX + 40, cy);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillStyle = '#fca5a5';
    ctx.textAlign = 'right';
    ctx.fillText(`มุมกรวยมัค θ = ${((thetaRad * 180) / Math.PI).toFixed(1)}°`, srcX - 42, cy - 10);
  }

  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(srcX, cy, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#fde68a';
  ctx.textAlign = 'center';
  ctx.fillText(`แหล่งกำเนิด (S)`, srcX, cy - 18);
  if (vS > 0) {
    drawCanvasArrow(ctx, srcX + 14, cy, srcX + 54, cy, '#f59e0b', 2.4, false, 8);
    ctx.fillText(`v_S = ${vS}`, srcX + 36, cy + 18);
  }

  const frontObsX = 648, backObsX = 76;
  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.arc(frontObsX, cy, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#bbf7d0';
  ctx.fillText('ผู้ฟังด้านหน้า', frontObsX, cy - 15);

  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(backObsX, cy, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#bae6fd';
  ctx.fillText('ผู้ฟังด้านหลัง', backObsX, cy - 15);

  const readingEl = document.getElementById('soundReading');
  if (!readingEl) return;

  if (isSupersonic) {
    const thetaDeg = (Math.asin(v / vS) * 180) / Math.PI;
    readingEl.innerHTML = `
      <div>• แหล่งกำเนิดเคลื่อนที่เร็วเหนือเสียง: <strong><var>v</var><sub>S</sub> = ${vS} m/s</strong> &gt; <var>v</var><sub>เสียง</sub> (340 m/s) &nbsp;⇒&nbsp; เลขมัค (<strong>Mach = ${fracHTML('<var>v</var><sub>S</sub>', '<var>v</var>')}</strong>) = <span class="highlight">${mach.toFixed(2)} มัค</span></div>
      <div style="margin-top:4px;">• มุมครึ่งยอดกรวยมัค (<strong>sinθ = ${fracHTML('<var>v</var>', '<var>v</var><sub>S</sub>')}</strong>) = <span class="highlight">${thetaDeg.toFixed(1)}°</span> — หน้าคลื่นอัดตัวซ้อนทับเกิดเสียงดังสนั่น (<strong>Sonic Boom</strong>)</div>
      <div class="sub">ผู้ฟังด้านหน้าจะยังไม่ได้ยินเสียงจนกว่ากรวยคลื่นกระแทกจะเคลื่อนที่ผ่านตัวผู้ฟัง</div>
    `;
  } else if (Math.abs(vS - v) < 1e-6) {
    readingEl.innerHTML = `
      <div>• แหล่งกำเนิดเร็วเท่าเสียงพอดี (<strong><var>v</var><sub>S</sub> = <var>v</var> = 340 m/s • Mach 1.00</strong>) — กำแพงเสียง (Sound Barrier)</div>
      <div class="sub">หน้าคลื่นด้านหน้าทุกวงซ้อนทับกันที่ตำแหน่งแหล่งกำเนิดพอดี (λ'<sub>หน้า</sub> = 0)</div>
    `;
  } else {
    const fFront = f0 * ((v + vL) / (v - vS));
    const fBack = f0 * ((v + vL) / (v + vS));
    const lamFront = (v - vS) / f0;
    const lamBack = (v + vS) / f0;
    readingEl.innerHTML = `
      <div>• <strong>ผู้ฟังด้านหน้า</strong> (แหล่งกำเนิดวิ่งเข้าหา): λ'<sub>หน้า</sub> = <strong>${lamFront.toFixed(3)} m</strong> &nbsp;⇒&nbsp; ความถี่ที่ได้ยิน <var>f</var><sub>หน้า</sub> = <span class="highlight">${fFront.toFixed(1)} Hz</span> (${fFront >= f0 ? 'สูงขึ้น' : 'ต่ำลง'})</div>
      <div style="margin-top:4px;">• <strong>ผู้ฟังด้านหลัง</strong> (แหล่งกำเนิดวิ่งออกห่าง): λ'<sub>หลัง</sub> = <strong>${lamBack.toFixed(3)} m</strong> &nbsp;⇒&nbsp; ความถี่ที่ได้ยิน <var>f</var><sub>หลัง</sub> = <span class="highlight">${fBack.toFixed(1)} Hz</span></div>
      <div class="sub">ความถี่จริงแหล่งกำเนิด <var>f</var>₀ = ${f0} Hz | สูตร: <var>f</var><sub>L</sub> = <var>f</var><sub>S</sub> ${fracHTML('<var>v</var> ± <var>v</var><sub>L</sub>', '<var>v</var> ∓ <var>v</var><sub>S</sub>')}</div>
    `;
  }
}


// ==================== CH 13: 6 STANDARD ELECTROSTATICS DIAGRAMS ====================
function buildCh13Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c13Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c13Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c13Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c13Amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#d97706"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'red',
      title: 'กฎคูลอมบ์ & การรวมแรงไฟฟ้า 2 มิติ (Coulomb Force)',
      svg: `
        <!-- Top row: Repulsion -->
        <line x1="28" y1="42" x2="62" y2="42" stroke="#dc2626" stroke-width="2.2" marker-end="url(#c13Red)"/>
        <line x1="168" y1="42" x2="202" y2="42" stroke="#dc2626" stroke-width="2.2" marker-end="url(#c13Red)"/>
        <line x1="80" y1="42" x2="150" y2="42" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
        <circle cx="80" cy="42" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="80" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">+</text>
        <circle cx="150" cy="42" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="150" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">+</text>
        <text x="115" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">r</text>
        <text x="115" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">ชนิดเดียวกัน: ผลักกัน (F₁₂ = F₂₁)</text>

        <!-- Bottom left: Attraction -->
        <line x1="94" y1="118" x2="112" y2="118" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#c13Blue)"/>
        <line x1="136" y1="118" x2="118" y2="118" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#c13Blue)"/>
        <circle cx="80" cy="118" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="80" y="123" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">+</text>
        <circle cx="150" cy="118" r="14" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="150" y="123" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">−</text>
        <text x="115" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">ต่างชนิดกัน: ดูดกัน (F₁₂ = F₂₁)</text>

        <!-- Right side: 2D vector addition -->
        <rect x="224" y="18" width="122" height="148" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="285" y="35" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">รวมแรง 2 มิติ (ทำมุม θ)</text>
        <line x1="252" y1="138" x2="320" y2="138" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#c13Blue)"/>
        <line x1="252" y1="138" x2="274" y2="74" stroke="#0f766e" stroke-width="2.2" marker-end="url(#c13Green)"/>
        <line x1="320" y1="138" x2="342" y2="74" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
        <line x1="274" y1="74" x2="342" y2="74" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
        <line x1="252" y1="138" x2="338" y2="78" stroke="#dc2626" stroke-width="2.6" marker-end="url(#c13Red)"/>
        <circle cx="252" cy="138" r="4.5" fill="#1e293b"/>
        <text x="305" y="153" font-size="10" font-weight="700" fill="#1d4ed8">F₁</text>
        <text x="242" y="96" font-size="10" font-weight="700" fill="#0f766e">F₂</text>
        <text x="304" y="98" font-size="10.5" font-weight="700" fill="#dc2626">Fรวม</text>
        <text x="275" y="128" font-size="9.5" font-weight="700" fill="#475569">θ</text>
      `,
      eq: `<span class="eq-line"><span style="color:#f87171;"><var>F</var> = ${fracHTML('<var>k</var>|<var>q</var>₁<var>q</var>₂|', '<var>r</var>²')}</span> &nbsp;|&nbsp; <var>F</var><sub>รวม</sub> = ${sqrtHTML('<var>F</var>₁² + <var>F</var>₂² + 2<var>F</var>₁<var>F</var>₂ cosθ')}</span><span class="eq-line">ขนาดไม่ต้องแทนเครื่องหมาย +, − • ใช้เครื่องหมายระบุทิศผลัก/ดูด</span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'blue',
      title: 'เส้นสนามไฟฟ้า (ประจุเดี่ยว & คู่ขั้ว Dipole)',
      svg: `
        <!-- Left: Single + and - -->
        <circle cx="62" cy="60" r="13" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="62" y="65" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">+</text>
        <line x1="62" y1="45" x2="62" y2="22" stroke="#dc2626" stroke-width="1.6" marker-end="url(#c13Red)"/>
        <line x1="62" y1="75" x2="62" y2="98" stroke="#dc2626" stroke-width="1.6" marker-end="url(#c13Red)"/>
        <line x1="47" y1="60" x2="24" y2="60" stroke="#dc2626" stroke-width="1.6" marker-end="url(#c13Red)"/>
        <line x1="77" y1="60" x2="100" y2="60" stroke="#dc2626" stroke-width="1.6" marker-end="url(#c13Red)"/>
        <line x1="72" y1="50" x2="88" y2="34" stroke="#dc2626" stroke-width="1.5" marker-end="url(#c13Red)"/>
        <line x1="52" y1="50" x2="36" y2="34" stroke="#dc2626" stroke-width="1.5" marker-end="url(#c13Red)"/>
        <line x1="72" y1="70" x2="88" y2="86" stroke="#dc2626" stroke-width="1.5" marker-end="url(#c13Red)"/>
        <line x1="52" y1="70" x2="36" y2="86" stroke="#dc2626" stroke-width="1.5" marker-end="url(#c13Red)"/>
        <text x="62" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">ประจุ (+) พุ่งออก</text>

        <circle cx="62" cy="148" r="12" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="62" y="153" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">−</text>
        <line x1="26" y1="148" x2="46" y2="148" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#c13Blue)"/>
        <line x1="98" y1="148" x2="78" y2="148" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#c13Blue)"/>
        <text x="62" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">ประจุ (−) พุ่งเข้า</text>

        <!-- Right: Dipole -->
        <rect x="136" y="16" width="210" height="154" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="241" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">คู่ขั้วไฟฟ้า (Electric Dipole)</text>
        <line x1="196" y1="96" x2="280" y2="96" stroke="#0f766e" stroke-width="1.8" marker-end="url(#c13Green)"/>
        <path d="M 192 86 Q 241 42 288 84" fill="none" stroke="#0f766e" stroke-width="1.6" marker-end="url(#c13Green)"/>
        <path d="M 192 106 Q 241 150 288 108" fill="none" stroke="#0f766e" stroke-width="1.6" marker-end="url(#c13Green)"/>
        <path d="M 184 82 Q 241 18 296 80" fill="none" stroke="#0f766e" stroke-width="1.3" stroke-dasharray="4 2" marker-end="url(#c13Green)"/>
        <path d="M 184 110 Q 241 174 296 112" fill="none" stroke="#0f766e" stroke-width="1.3" stroke-dasharray="4 2" marker-end="url(#c13Green)"/>
        <circle cx="186" cy="96" r="13" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="186" y="101" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">+</text>
        <circle cx="296" cy="96" r="13" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="296" y="101" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">−</text>
        <text x="241" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">เส้นสนามไม่ตัดกัน • หนาแน่นมาก = สนามเข้มมาก</text>
      `,
      eq: `<span class="eq-line">สนามจุดประจุ: <span style="color:#38bdf8;"><var>E</var> = ${fracHTML('<var>k</var>|<var>Q</var>|', '<var>r</var>²')}</span> &nbsp;|&nbsp; แรงบนประจุ <var>q</var>: <span style="color:#fbbf24;"><var>F</var> = <var>qE</var></span></span><span class="eq-line">ทิศสนาม <var>E</var> คือทิศของแรงที่กระทำต่อประจุทดสอบบวก (+1 C)</span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'amber',
      title: 'จุดสะเทิน (Neutral Point: Eรวม = 0)',
      svg: `
        <!-- Case A: Same sign -->
        <text x="22" y="24" font-size="10.5" font-weight="700" fill="#dc2626">1) ประจุชนิดเดียวกัน (|q₁| &lt; |q₂|): จุดสะเทินอยู่ระหว่างกลาง</text>
        <line x1="36" y1="54" x2="326" y2="54" stroke="#cbd5e1" stroke-width="1.5"/>
        <circle cx="80" cy="54" r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="80" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">+q₁</text>
        <circle cx="272" cy="54" r="15" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="272" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">+q₂</text>
        <circle cx="152" cy="54" r="5" fill="#d97706"/>
        <line x1="152" y1="36" x2="152" y2="76" stroke="#d97706" stroke-width="1.5" stroke-dasharray="3 2"/>
        <line x1="152" y1="54" x2="180" y2="54" stroke="#dc2626" stroke-width="2" marker-end="url(#c13Red)"/>
        <line x1="152" y1="54" x2="124" y2="54" stroke="#1d4ed8" stroke-width="2" marker-end="url(#c13Blue)"/>
        <text x="152" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">จุดสะเทิน (ใกล้ประจุน้อย)</text>
        <text x="116" y="47" text-anchor="middle" font-size="9.5" fill="#475569">x</text>
        <text x="215" y="47" text-anchor="middle" font-size="9.5" fill="#475569">d − x</text>

        <!-- Case B: Opposite sign -->
        <text x="22" y="114" font-size="10.5" font-weight="700" fill="#1d4ed8">2) ประจุต่างชนิดกัน (|q₁| &lt; |q₂|): อยู่ด้านนอกฝั่งประจุน้อย</text>
        <line x1="22" y1="146" x2="334" y2="146" stroke="#cbd5e1" stroke-width="1.5"/>
        <circle cx="72" cy="146" r="5" fill="#d97706"/>
        <line x1="72" y1="126" x2="72" y2="168" stroke="#d97706" stroke-width="1.5" stroke-dasharray="3 2"/>
        <line x1="72" y1="146" x2="44" y2="146" stroke="#dc2626" stroke-width="2" marker-end="url(#c13Red)"/>
        <line x1="72" y1="146" x2="100" y2="146" stroke="#1d4ed8" stroke-width="2" marker-end="url(#c13Blue)"/>
        <circle cx="164" cy="146" r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="164" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">+q₁</text>
        <circle cx="282" cy="146" r="15" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="282" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">−q₂</text>
        <text x="118" y="138" text-anchor="middle" font-size="9.5" fill="#475569">x</text>
        <text x="223" y="138" text-anchor="middle" font-size="9.5" fill="#475569">d</text>
        <text x="72" y="179" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">จุดสะเทิน E₁ = E₂</text>
      `,
      eq: `<span class="eq-line">เงื่อนไข: <span style="color:#fbbf24;">${fracHTML('|<var>q</var>₁|', '<var>x</var>₁²')} = ${fracHTML('|<var>q</var>₂|', '<var>x</var>₂²')}</span> &nbsp;⇒&nbsp; จุดสะเทินอยู่ใกล้ประจุขนาดน้อยเสมอ</span><span class="eq-line">หมายเหตุ: ประจุต่างชนิดขนาดเท่ากัน (|<var>q</var>₁| = |<var>q</var>₂|) จะ<u>ไม่มีจุดสะเทิน</u></span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'green',
      title: 'กราฟ E(r) และ V(r) ของตัวนำทรงกลมรัศมี R',
      svg: `
        <!-- Left Graph: E vs r -->
        <rect x="14" y="16" width="160" height="154" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="94" y="33" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">กราฟสนามไฟฟ้า E(r)</text>
        <line x1="34" y1="142" x2="162" y2="142" stroke="#334155" stroke-width="1.6" marker-end="url(#c13Blue)"/>
        <line x1="34" y1="142" x2="34" y2="44" stroke="#334155" stroke-width="1.6"/>
        <line x1="78" y1="48" x2="78" y2="142" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
        <line x1="34" y1="142" x2="78" y2="142" stroke="#dc2626" stroke-width="3.2"/>
        <circle cx="78" cy="142" r="3.2" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
        <circle cx="78" cy="56" r="3.5" fill="#dc2626"/>
        <path d="M 78 56 Q 94 114 156 135" fill="none" stroke="#dc2626" stroke-width="2.6"/>
        <text x="56" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">E = 0</text>
        <text x="78" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">r = R</text>
        <text x="129" y="96" text-anchor="end" font-size="9.5" font-weight="700" fill="#dc2626">E ∝</text>
        <text x="139" y="90" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">1</text>
        <line x1="133" y1="93" x2="145" y2="93" stroke="#dc2626" stroke-width="1.2"/>
        <text x="139" y="102" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">r²</text>

        <!-- Right Graph: V vs r -->
        <rect x="186" y="16" width="160" height="154" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="266" y="33" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">กราฟศักย์ไฟฟ้า V(r)</text>
        <line x1="206" y1="142" x2="334" y2="142" stroke="#334155" stroke-width="1.6" marker-end="url(#c13Blue)"/>
        <line x1="206" y1="142" x2="206" y2="44" stroke="#334155" stroke-width="1.6"/>
        <line x1="250" y1="48" x2="250" y2="142" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
        <line x1="206" y1="64" x2="250" y2="64" stroke="#0f766e" stroke-width="3"/>
        <circle cx="250" cy="64" r="3.5" fill="#0f766e"/>
        <path d="M 250 64 Q 278 106 328 122" fill="none" stroke="#0f766e" stroke-width="2.6"/>
        <text x="228" y="56" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">V คงที่</text>
        <text x="250" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">r = R</text>
        <text x="303" y="92" text-anchor="end" font-size="9.5" font-weight="700" fill="#0f766e">V ∝</text>
        <text x="313" y="86" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">1</text>
        <line x1="307" y1="89" x2="319" y2="89" stroke="#0f766e" stroke-width="1.2"/>
        <text x="313" y="98" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">r</text>
      `,
      eq: `<span class="eq-line">ภายใน (<var>r</var> &lt; <var>R</var>): <span style="color:#f87171;"><var>E</var> = 0</span> แต่ <span style="color:#34d399;"><var>V</var><sub>ใน</sub> = <var>V</var><sub>ผิว</sub> = ${fracHTML('<var>kQ</var>', '<var>R</var>')}</span></span><span class="eq-line">ภายนอก (<var>r</var> ≥ <var>R</var>): <var>E</var> = ${fracHTML('<var>kQ</var>', '<var>r</var>²')} และ <var>V</var> = ${fracHTML('<var>kQ</var>', '<var>r</var>')}</span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: 'blue',
      title: 'อนุภาคมีประจุในสนามไฟฟ้าสม่ำเสมอ (แผ่นขนาน)',
      svg: `
        <!-- Parallel plates -->
        <rect x="26" y="24" width="308" height="10" rx="3" fill="#dc2626"/>
        <text x="180" y="19" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">แผ่นบวก (+V) • + + + + + + + + +</text>
        <rect x="26" y="144" width="308" height="10" rx="3" fill="#1d4ed8"/>
        <text x="180" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">แผ่นลบ (0 V) • − − − − − − − − −</text>

        <!-- Uniform E arrows -->
        <line x1="60" y1="38" x2="60" y2="136" stroke="#cbd5e1" stroke-width="1.3" marker-end="url(#c13Blue)"/>
        <line x1="120" y1="38" x2="120" y2="136" stroke="#cbd5e1" stroke-width="1.3" marker-end="url(#c13Blue)"/>
        <line x1="190" y1="38" x2="190" y2="136" stroke="#cbd5e1" stroke-width="1.3" marker-end="url(#c13Blue)"/>
        <line x1="270" y1="38" x2="270" y2="136" stroke="#cbd5e1" stroke-width="1.3" marker-end="url(#c13Blue)"/>
        <text x="322" y="92" font-size="11" font-weight="700" fill="#0f766e">E</text>

        <!-- Left: Oil drop equilibrium -->
        <circle cx="84" cy="90" r="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="84" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">−</text>
        <line x1="84" y1="81" x2="84" y2="52" stroke="#dc2626" stroke-width="2.2" marker-end="url(#c13Red)"/>
        <line x1="84" y1="99" x2="84" y2="128" stroke="#0f766e" stroke-width="2.2" marker-end="url(#c13Green)"/>
        <text x="106" y="64" font-size="9.5" font-weight="700" fill="#dc2626">qE</text>
        <text x="106" y="122" font-size="9.5" font-weight="700" fill="#0f766e">mg</text>

        <!-- Right: Parabolic beam -->
        <line x1="158" y1="88" x2="310" y2="88" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
        <path d="M 158 88 Q 236 88 304 42" fill="none" stroke="#d97706" stroke-width="2.4" marker-end="url(#c13Amber)"/>
        <circle cx="158" cy="88" r="6" fill="#1d4ed8"/>
        <text x="158" y="91" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">−</text>
        <text x="242" y="54" font-size="9.5" font-weight="700" fill="#b45309">เบนโค้งเข้าหาแผ่น (+)</text>
      `,
      eq: `<span class="eq-line">สนามสม่ำเสมอ: <span style="color:#38bdf8;"><var>E</var> = ${fracHTML('Δ<var>V</var>', '<var>d</var>')}</span> &nbsp;|&nbsp; สมดุลลอยนิ่ง: <span style="color:#34d399;"><var>qE</var> = <var>mg</var></span></span><span class="eq-line">วิถีโค้งพาราโบลา: <var>a</var><sub>y</sub> = ${fracHTML('<var>qE</var>', '<var>m</var>')} และ <var>y</var> = ${fracHTML('1', '2')}<var>a</var><sub>y</sub>(<span class="frac"><span class="num"><var>x</var></span><span class="den"><var>v</var>₀</span></span>)²</span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: 'green',
      title: 'วงจรตัวเก็บประจุ (อนุกรม vs ขนาน) & ถ่ายเทประจุ',
      svg: `
        <!-- Top half: Series -->
        <rect x="14" y="14" width="160" height="156" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="94" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">ต่ออนุกรม (Series)</text>
        <line x1="28" y1="78" x2="62" y2="78" stroke="#334155" stroke-width="2"/>
        <line x1="62" y1="60" x2="62" y2="96" stroke="#1d4ed8" stroke-width="2.6"/>
        <line x1="72" y1="60" x2="72" y2="96" stroke="#1d4ed8" stroke-width="2.6"/>
        <line x1="72" y1="78" x2="112" y2="78" stroke="#334155" stroke-width="2"/>
        <line x1="112" y1="60" x2="112" y2="96" stroke="#d97706" stroke-width="2.6"/>
        <line x1="122" y1="60" x2="122" y2="96" stroke="#d97706" stroke-width="2.6"/>
        <line x1="122" y1="78" x2="158" y2="78" stroke="#334155" stroke-width="2"/>
        <text x="67" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">C₁</text>
        <text x="117" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">C₂</text>
        <text x="94" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Q เท่า: Q₁ = Q₂ = Qรวม</text>
        <text x="94" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Vรวม = V₁ + V₂</text>

        <!-- Right half: Parallel -->
        <rect x="186" y="14" width="160" height="156" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="266" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">ต่อขนาน (Parallel)</text>
        <line x1="202" y1="82" x2="226" y2="82" stroke="#334155" stroke-width="2"/>
        <line x1="226" y1="54" x2="226" y2="110" stroke="#334155" stroke-width="2"/>
        <line x1="226" y1="54" x2="260" y2="54" stroke="#334155" stroke-width="2"/>
        <line x1="260" y1="42" x2="260" y2="66" stroke="#1d4ed8" stroke-width="2.6"/>
        <line x1="270" y1="42" x2="270" y2="66" stroke="#1d4ed8" stroke-width="2.6"/>
        <line x1="270" y1="54" x2="306" y2="54" stroke="#334155" stroke-width="2"/>

        <line x1="226" y1="110" x2="260" y2="110" stroke="#334155" stroke-width="2"/>
        <line x1="260" y1="98" x2="260" y2="122" stroke="#d97706" stroke-width="2.6"/>
        <line x1="270" y1="98" x2="270" y2="122" stroke="#d97706" stroke-width="2.6"/>
        <line x1="270" y1="110" x2="306" y2="110" stroke="#334155" stroke-width="2"/>
        <line x1="306" y1="54" x2="306" y2="110" stroke="#334155" stroke-width="2"/>
        <line x1="306" y1="82" x2="332" y2="82" stroke="#334155" stroke-width="2"/>

        <text x="265" y="79" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">C₁</text>
        <text x="265" y="135" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706">C₂</text>
        <text x="266" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">V เท่า: V₁ = V₂ = Vรวม</text>
        <text x="266" y="165" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">Qรวม = Q₁ + Q₂</text>
      `,
      eq: `<span class="eq-line">อนุกรม: ${fracHTML('1', '<var>C</var><sub>รวม</sub>')} = ${fracHTML('1', '<var>C</var>₁')} + ${fracHTML('1', '<var>C</var>₂')} &nbsp;|&nbsp; ขนาน: <span style="color:#34d399;"><var>C</var><sub>รวม</sub> = <var>C</var>₁ + <var>C</var>₂</span></span><span class="eq-line">พลังงานสะสม: <span style="color:#fbbf24;"><var>U</var> = ${fracHTML('1', '2')}<var>CV</var>² = ${fracHTML('1', '2')}<var>QV</var> = ${fracHTML('<var>Q</var>²', '2<var>C</var>')}</span></span>`
    }
  ];

  const grid = document.getElementById('ch13CasesGrid');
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


// ==================== CH 13: INTERACTIVE ELECTROSTATICS SIMULATOR (4 MODES) ====================
let electroMode = 'coulomb';
let spherePlateSub = 'sphere';
let plateParticleSign = -1;
let capConnType = 'series';

function setElectroMode(mode) {
  electroMode = mode;
  ['btnElecCoulomb', 'btnElecField', 'btnElecSpherePlate', 'btnElecCap'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const map = {
    coulomb: 'btnElecCoulomb',
    field: 'btnElecField',
    sphere_plate: 'btnElecSpherePlate',
    capacitor: 'btnElecCap'
  };
  const btn = document.getElementById(map[mode]);
  if (btn) btn.classList.add('active-tab');

  document.getElementById('elecCoulombControls').style.display = mode === 'coulomb' ? 'block' : 'none';
  document.getElementById('elecFieldControls').style.display = mode === 'field' ? 'block' : 'none';
  document.getElementById('elecSpherePlateControls').style.display = mode === 'sphere_plate' ? 'block' : 'none';
  document.getElementById('elecCapControls').style.display = mode === 'capacitor' ? 'block' : 'none';

  drawElectroCanvas();
}

function setCoulombPreset(q1, q2, d) {
  document.getElementById('sliderCouQ1').value = q1;
  document.getElementById('sliderCouQ2').value = q2;
  document.getElementById('sliderCouD').value = d;
  drawElectroCanvas();
}

function setFieldPreset(q1, q2, px, py) {
  document.getElementById('sliderFldQ1').value = q1;
  document.getElementById('sliderFldQ2').value = q2;
  document.getElementById('sliderFldPx').value = px;
  document.getElementById('sliderFldPy').value = py;
  drawElectroCanvas();
}

function setSpherePlateSub(sub) {
  spherePlateSub = sub;
  document.getElementById('btnSubSphere').classList.toggle('active-tab', sub === 'sphere');
  document.getElementById('btnSubPlate').classList.toggle('active-tab', sub === 'plate');
  document.getElementById('subSphereControls').style.display = sub === 'sphere' ? 'block' : 'none';
  document.getElementById('subPlateControls').style.display = sub === 'plate' ? 'block' : 'none';
  drawElectroCanvas();
}

function setPlateSign(sign) {
  plateParticleSign = sign;
  document.getElementById('btnPlateNeg').classList.toggle('active-tab', sign < 0);
  document.getElementById('btnPlatePos').classList.toggle('active-tab', sign > 0);
  drawElectroCanvas();
}

function setCapConnType(type) {
  capConnType = type;
  document.getElementById('btnCapSeries').classList.toggle('active-tab', type === 'series');
  document.getElementById('btnCapParallel').classList.toggle('active-tab', type === 'parallel');
  drawElectroCanvas();
}

function fmtSignedInt(val) {
  if (val > 0) return '+' + val;
  if (val < 0) return '−' + Math.abs(val);
  return '0';
}

function drawCanvasArrow(ctx, x1, y1, x2, y2, color, lw = 2.5, headLen = 9) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const angle = Math.atan2(dy, dx);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawChargeCircle(ctx, x, y, qVal, label) {
  const r = 18 + Math.min(8, Math.abs(qVal) * 0.7);
  const isPos = qVal > 0;
  const isNeg = qVal < 0;
  const fill = isPos ? '#ef4444' : (isNeg ? '#3b82f6' : '#64748b');
  const stroke = isPos ? '#fecaca' : (isNeg ? '#bfdbfe' : '#cbd5e1');

  ctx.save();
  // Glow
  const grad = ctx.createRadialGradient(x, y, 2, x, y, r + 10);
  grad.addColorStop(0, isPos ? 'rgba(239,68,68,0.45)' : (isNeg ? 'rgba(59,130,246,0.45)' : 'rgba(148,163,184,0.2)'));
  grad.addColorStop(1, 'rgba(15,23,42,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r + 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 13px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(fmtSignedInt(qVal) + ' µC', x, y);

  if (label) {
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(label, x, y + r + 15);
  }
  ctx.restore();
}

function drawElectroCanvas() {
  const canvas = document.getElementById('electroCanvas');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const W = 720, H = 325;
  if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
    canvas.width = W * dpr;
    canvas.height = H * dpr;
  }
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);

  // Dark slate background
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  if (electroMode === 'coulomb') {
    drawElectroCoulomb(ctx, W, H);
  } else if (electroMode === 'field') {
    drawElectroField(ctx, W, H);
  } else if (electroMode === 'sphere_plate') {
    if (spherePlateSub === 'sphere') {
      drawElectroSphere(ctx, W, H);
    } else {
      drawElectroPlate(ctx, W, H);
    }
  } else {
    drawElectroCapacitor(ctx, W, H);
  }

  ctx.restore();
}

// ---------- MODE 1: COULOMB FORCE & NEUTRAL POINT ----------
function drawElectroCoulomb(ctx, W, H) {
  const q1u = parseInt(document.getElementById('sliderCouQ1').value, 10);
  const q2u = parseInt(document.getElementById('sliderCouQ2').value, 10);
  const dCm = parseInt(document.getElementById('sliderCouD').value, 10);

  document.getElementById('lblCouQ1').textContent = fmtSignedInt(q1u);
  document.getElementById('lblCouQ2').textContent = fmtSignedInt(q2u);
  document.getElementById('lblCouD').textContent = dCm;

  const k = 9e9;
  const q1 = q1u * 1e-6;
  const q2 = q2u * 1e-6;
  const dM = dCm / 100;

  const F = k * Math.abs(q1 * q2) / (dM * dM);
  const U = k * q1 * q2 / dM;
  const sameSign = (q1u * q2u) > 0;
  const oppSign = (q1u * q2u) < 0;

  // Axis setup
  const yAxis = 175;
  const xCenter = W / 2;
  const pxPerCm = 4.2; // 60 cm -> 252 px
  const x1 = xCenter - (dCm * pxPerCm) / 2;
  const x2 = xCenter + (dCm * pxPerCm) / 2;

  // Title banner
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 13px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('โหมดที่ 1: แรงระหว่างประจุตามกฎคูลอมบ์ & ตำแหน่งจุดสะเทิน (Eรวม = 0)', 18, 26);

  // Subtle horizontal axis & ruler ticks
  ctx.strokeStyle = 'rgba(148,163,184,0.3)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(28, yAxis);
  ctx.lineTo(W - 28, yAxis);
  ctx.stroke();

  // Distance bracket between q1 and q2
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x1, yAxis + 52);
  ctx.lineTo(x1, yAxis + 62);
  ctx.lineTo(x2, yAxis + 62);
  ctx.lineTo(x2, yAxis + 52);
  ctx.stroke();
  ctx.fillStyle = '#38bdf8';
  ctx.font = '600 12px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`d = ${dCm} cm (${dM.toFixed(2)} m)`, xCenter, yAxis + 79);

  // Force vectors
  if (F > 0) {
    const arrowLen = Math.min(115, Math.max(36, 30 + 26 * Math.log10(1 + F)));
    const forceColor = sameSign ? '#f87171' : '#34d399';
    if (sameSign) {
      drawCanvasArrow(ctx, x1 - 24, yAxis, x1 - 24 - arrowLen, yAxis, forceColor, 3);
      drawCanvasArrow(ctx, x2 + 24, yAxis, x2 + 24 + arrowLen, yAxis, forceColor, 3);
      ctx.fillStyle = forceColor;
      ctx.font = '700 12px "IBM Plex Sans Thai", sans-serif';
      ctx.fillText(`F ผลัก = ${F.toFixed(2)} N`, x1 - 24 - arrowLen / 2, yAxis - 16);
      ctx.fillText(`F ผลัก = ${F.toFixed(2)} N`, x2 + 24 + arrowLen / 2, yAxis - 16);
    } else if (oppSign) {
      const innerLen = Math.min(arrowLen, (x2 - x1) / 2 - 26);
      if (innerLen > 12) {
        drawCanvasArrow(ctx, x1 + 24, yAxis, x1 + 24 + innerLen, yAxis, forceColor, 3);
        drawCanvasArrow(ctx, x2 - 24, yAxis, x2 - 24 - innerLen, yAxis, forceColor, 3);
      }
      ctx.fillStyle = forceColor;
      ctx.font = '700 12px "IBM Plex Sans Thai", sans-serif';
      ctx.fillText(`แรงดูด F = ${F.toFixed(2)} N`, xCenter, yAxis - 34);
    }
  }

  // Neutral point calculation (relative to q1, positive to the right)
  let neutralText = '';
  let xNeutralCm = null;
  if (q1u === 0 && q2u === 0) {
    neutralText = 'ประจุทั้งสองเป็นศูนย์ (E = 0 ทุกตำแหน่ง)';
  } else if (q1u === 0 || q2u === 0) {
    neutralText = 'มีประจุเพียงตัวเดียว ไม่มีจุดสะเทินในระยะจำกัด (E → 0 เมื่อ r → ∞)';
  } else if (sameSign) {
    const ratio = Math.sqrt(Math.abs(q2u) / Math.abs(q1u));
    xNeutralCm = dCm / (1 + ratio);
    neutralText = `อยู่<strong>ระหว่างกลาง</strong> ห่างจาก <var>q</var>₁ ไปทางขวา <span class="highlight">${xNeutralCm.toFixed(2)} cm</span> (ห่างจาก <var>q</var>₂ = ${(dCm - xNeutralCm).toFixed(2)} cm)`;
  } else if (oppSign) {
    if (Math.abs(q1u) === Math.abs(q2u)) {
      neutralText = '<strong>ไม่มีจุดสะเทิน</strong> เพราะประจุต่างชนิดและมีขนาดเท่ากัน (|<var>q</var>₁| = |<var>q</var>₂|)';
    } else if (Math.abs(q1u) < Math.abs(q2u)) {
      const ratio = Math.sqrt(Math.abs(q2u) / Math.abs(q1u));
      const distLeft = dCm / (ratio - 1);
      xNeutralCm = -distLeft;
      neutralText = `อยู่<strong>ด้านนอกฝั่ง <var>q</var>₁ (ซ้าย)</strong> ห่างจาก <var>q</var>₁ = <span class="highlight">${distLeft.toFixed(2)} cm</span> (ห่างจาก <var>q</var>₂ = ${(distLeft + dCm).toFixed(2)} cm)`;
    } else {
      const ratio = Math.sqrt(Math.abs(q1u) / Math.abs(q2u));
      const distRight = dCm / (ratio - 1);
      xNeutralCm = dCm + distRight;
      neutralText = `อยู่<strong>ด้านนอกฝั่ง <var>q</var>₂ (ขวา)</strong> ห่างจาก <var>q</var>₂ = <span class="highlight">${distRight.toFixed(2)} cm</span> (ห่างจาก <var>q</var>₁ = ${(distRight + dCm).toFixed(2)} cm)`;
    }
  }

  // Draw neutral point marker if it exists
  if (xNeutralCm !== null) {
    const xN = x1 + xNeutralCm * pxPerCm;
    const clampedX = Math.max(46, Math.min(W - 46, xN));
    const offScreen = xN < 46 || xN > W - 46;

    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(clampedX, 62);
    ctx.lineTo(clampedX, yAxis + 36);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(clampedX, yAxis, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fef3c7';
    ctx.font = '700 12px "IBM Plex Sans Thai", sans-serif';
    ctx.textAlign = 'center';
    const tag = offScreen
      ? (xN < 46 ? '← จุดสะเทิน (นอกกรอบฝั่งซ้าย)' : 'จุดสะเทิน (นอกกรอบฝั่งขวา) →')
      : 'จุดสะเทิน (Eรวม = 0)';
    ctx.fillText(tag, Math.max(105, Math.min(W - 105, clampedX)), 54);
    ctx.restore();
  }

  // Draw the two charges on top
  drawChargeCircle(ctx, x1, yAxis, q1u, 'q₁');
  drawChargeCircle(ctx, x2, yAxis, q2u, 'q₂');

  const readingEl = document.getElementById('electroReading');
  if (readingEl) {
    const fType = sameSign ? 'แรงผลักกัน (Repulsion)' : (oppSign ? 'แรงดูดกัน (Attraction)' : 'ไม่มีแรงกระทำ (ประจุเป็น 0)');
    readingEl.innerHTML = `
      <div>• แรงระหว่างประจุ (<strong><var>F</var> = ${fracHTML('<var>k</var>|<var>q</var>₁<var>q</var>₂|', '<var>d</var>²')}</strong>): <span class="highlight">${F.toFixed(3)} N</span> — ${fType}</div>
      <div style="margin-top:4px;">• พลังงานศักย์ไฟฟ้าของระบบ (<strong><var>U</var> = ${fracHTML('<var>kq</var>₁<var>q</var>₂', '<var>d</var>')}</strong>): <strong>${U >= 0 ? '+' : '−'}${Math.abs(U).toFixed(4)} J</strong></div>
      <div style="margin-top:4px;">• ตำแหน่งจุดสะเทิน (<var>E</var><sub>รวม</sub> = 0): ${neutralText}</div>
    `;
  }
}

// ---------- MODE 2: 2D ELECTRIC FIELD & POTENTIAL ----------
function drawElectroField(ctx, W, H) {
  const q1u = parseInt(document.getElementById('sliderFldQ1').value, 10);
  const q2u = parseInt(document.getElementById('sliderFldQ2').value, 10);
  const pxCm = parseInt(document.getElementById('sliderFldPx').value, 10);
  const pyCm = parseInt(document.getElementById('sliderFldPy').value, 10);

  document.getElementById('lblFldQ1').textContent = fmtSignedInt(q1u);
  document.getElementById('lblFldQ2').textContent = fmtSignedInt(q2u);
  document.getElementById('lblFldPx').textContent = fmtSignedInt(pxCm);
  document.getElementById('lblFldPy').textContent = pyCm;

  const k = 9e9;
  const q1 = q1u * 1e-6;
  const q2 = q2u * 1e-6;

  // World coords: origin (0,0) at (W/2, 245), scale 7.5 px/cm
  const ox = W / 2;
  const oy = 248;
  const scale = 7.5;
  const toCanvas = (xCm, yCm) => [ox + xCm * scale, oy - yCm * scale];

  const c1x = -15, c1y = 0;
  const c2x = 15, c2y = 0;

  // Draw vector field background grid
  for (let gx = -42; gx <= 42; gx += 6) {
    for (let gy = -6; gy <= 28; gy += 6) {
      const d1 = Math.hypot(gx - c1x, gy - c1y);
      const d2 = Math.hypot(gx - c2x, gy - c2y);
      if (d1 < 4.5 || d2 < 4.5) continue;

      let ex = 0, ey = 0;
      if (q1u !== 0) {
        const e1 = q1u / (d1 * d1);
        ex += e1 * (gx - c1x) / d1;
        ey += e1 * (gy - c1y) / d1;
      }
      if (q2u !== 0) {
        const e2 = q2u / (d2 * d2);
        ex += e2 * (gx - c2x) / d2;
        ey += e2 * (gy - c2y) / d2;
      }
      const mag = Math.hypot(ex, ey);
      if (mag < 1e-6) continue;
      const ux = ex / mag;
      const uy = ey / mag;
      const [sx, sy] = toCanvas(gx, gy);
      const len = 13;
      const alpha = Math.min(0.6, 0.16 + 0.18 * Math.log10(1 + mag * 40));
      drawCanvasArrow(ctx, sx - ux * len * 0.45, sy + uy * len * 0.45, sx + ux * len * 0.55, sy - uy * len * 0.55, `rgba(148,163,184,${alpha.toFixed(2)})`, 1.2, 4.5);
    }
  }

  // Title & axes
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 13px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('โหมดที่ 2: สนามไฟฟ้าเวกเตอร์ (E₁, E₂, Eรวม) และศักย์ไฟฟ้าสเกลาร์ (Vรวม) ที่จุดทดสอบ P', 18, 24);

  ctx.strokeStyle = 'rgba(148,163,184,0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(20, oy); ctx.lineTo(W - 20, oy);
  ctx.moveTo(ox, 36); ctx.lineTo(ox, H - 14);
  ctx.stroke();

  const [x1p, y1p] = toCanvas(c1x, c1y);
  const [x2p, y2p] = toCanvas(c2x, c2y);
  const [px, py] = toCanvas(pxCm, pyCm);

  // Dashed lines from charges to P
  ctx.save();
  ctx.strokeStyle = 'rgba(203,213,225,0.35)';
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(x1p, y1p); ctx.lineTo(px, py);
  ctx.moveTo(x2p, y2p); ctx.lineTo(px, py);
  ctx.stroke();
  ctx.restore();

  // Physics at P
  const r1m = Math.hypot(pxCm - c1x, pyCm - c1y) / 100;
  const r2m = Math.hypot(pxCm - c2x, pyCm - c2y) / 100;
  const tooClose = r1m < 0.025 || r2m < 0.025;

  let E1x = 0, E1y = 0, E2x = 0, E2y = 0, E1mag = 0, E2mag = 0, V1 = 0, V2 = 0;
  if (!tooClose) {
    E1mag = k * Math.abs(q1) / (r1m * r1m);
    const s1 = q1 >= 0 ? 1 : -1;
    E1x = s1 * E1mag * ((pxCm - c1x) / 100) / r1m;
    E1y = s1 * E1mag * ((pyCm - c1y) / 100) / r1m;

    E2mag = k * Math.abs(q2) / (r2m * r2m);
    const s2 = q2 >= 0 ? 1 : -1;
    E2x = s2 * E2mag * ((pxCm - c2x) / 100) / r2m;
    E2y = s2 * E2mag * ((pyCm - c2y) / 100) / r2m;

    V1 = k * q1 / r1m;
    V2 = k * q2 / r2m;
  }

  const EnetX = E1x + E2x;
  const EnetY = E1y + E2y;
  const Enet = Math.hypot(EnetX, EnetY);
  const Vnet = V1 + V2;

  // Draw vectors at P
  if (!tooClose) {
    const maxRef = Math.max(E1mag, E2mag, Enet, 1);
    const vecScale = 72 / maxRef;

    if (E1mag > 1) {
      drawCanvasArrow(ctx, px, py, px + E1x * vecScale, py - E1y * vecScale, '#fb923c', 2.4, 8);
    }
    if (E2mag > 1) {
      drawCanvasArrow(ctx, px, py, px + E2x * vecScale, py - E2y * vecScale, '#38bdf8', 2.4, 8);
    }
    if (Enet > 1) {
      drawCanvasArrow(ctx, px, py, px + EnetX * vecScale, py - EnetY * vecScale, '#facc15', 3.4, 10);
    }
  }

  // Draw charges & point P
  drawChargeCircle(ctx, x1p, y1p, q1u, 'q₁ (−15, 0)');
  drawChargeCircle(ctx, x2p, y2p, q2u, 'q₂ (+15, 0)');

  ctx.fillStyle = '#facc15';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(px, py, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fef08a';
  ctx.font = '700 12px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`P(${pxCm}, ${pyCm})`, px + 10, py - 8);

  // Legend top-right
  ctx.font = '600 11px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#fb923c'; ctx.fillText('■ เวกเตอร์ E₁', W - 18, 46);
  ctx.fillStyle = '#38bdf8'; ctx.fillText('■ เวกเตอร์ E₂', W - 18, 64);
  ctx.fillStyle = '#facc15'; ctx.fillText('■ เวกเตอร์ลัพธ์ Eรวม', W - 18, 82);

  const readingEl = document.getElementById('electroReading');
  if (readingEl) {
    if (tooClose) {
      readingEl.innerHTML = `<div style="color:#f87171;">• จุดทดสอบ P อยู่ซ้อนทับตำแหน่งจุดประจุพอดี — กรุณาขยับตำแหน่ง <var>x</var><sub>P</sub> หรือ <var>y</var><sub>P</sub> ออกห่างจากประจุ</div>`;
    } else {
      const angDeg = ((Math.atan2(EnetY, EnetX) * 180 / Math.PI) + 360) % 360;
      const fmtE = val => val >= 1e6 ? (val / 1e6).toFixed(2) + ' MN/C' : (val / 1e3).toFixed(1) + ' kN/C';
      const fmtV = val => (val >= 0 ? '+' : '−') + (Math.abs(val) / 1e3).toFixed(1) + ' kV';
      readingEl.innerHTML = `
        <div>• สนามไฟฟ้ารวม (เวกเตอร์): <span class="highlight">|<var>E</var><sub>รวม</sub>| = ${fmtE(Enet)}</span> ${Enet > 1 ? `(ทำมุม <strong>${angDeg.toFixed(1)}°</strong> กับแกน +x)` : '(สนามหักล้างเป็นศูนย์)'} &nbsp;|&nbsp; <var>E</var>₁ = ${fmtE(E1mag)}, <var>E</var>₂ = ${fmtE(E2mag)}</div>
        <div style="margin-top:4px;">• ศักย์ไฟฟ้ารวม (สเกลาร์): <strong><var>V</var><sub>รวม</sub> = <var>V</var>₁ + <var>V</var>₂</strong> = (${fmtV(V1)}) + (${fmtV(V2)}) = <span class="highlight">${fmtV(Vnet)}</span></div>
        <div class="sub">สังเกตกรณีไดโพล (+4, −4 µC) ที่ x_P = 0: ศักย์ไฟฟ้า Vรวม = 0 V เสมอ แต่สนามไฟฟ้า Eรวม ≠ 0!</div>
      `;
    }
  }
}

// ---------- MODE 3A: CONDUCTING SPHERE ----------
function drawElectroSphere(ctx, W, H) {
  const Qu = parseInt(document.getElementById('sliderSphQ').value, 10);
  const Rcm = parseInt(document.getElementById('sliderSphR').value, 10);
  const rCm = parseInt(document.getElementById('sliderSphDist').value, 10);

  document.getElementById('lblSphQ').textContent = fmtSignedInt(Qu);
  document.getElementById('lblSphR').textContent = Rcm;
  document.getElementById('lblSphDist').textContent = rCm;

  const k = 9e9;
  const Q = Qu * 1e-6;
  const Rm = Rcm / 100;
  const rm = rCm / 100;

  const E_surf = k * Math.abs(Q) / (Rm * Rm);
  const V_surf = k * Q / Rm;
  const C_pf = (Rm / k) * 1e12;

  const isInside = rCm < Rcm;
  const E_at_r = isInside ? 0 : (k * Math.abs(Q) / (rm * rm));
  const V_at_r = isInside ? V_surf : (k * Q / rm);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 13px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('โหมดที่ 3A: ตัวนำทรงกลมสมดุลไฟฟ้าสถิต — เปรียบเทียบภายใน (r < R) และภายนอก (r ≥ R)', 18, 24);

  // Left side: Conducting sphere diagram
  const cx = 148, cy = 180;
  const pxScale = 2.55; // 50 cm -> 127.5 px
  const rPx = Rcm * pxScale;
  const distPx = rCm * pxScale;

  // Radial field lines outside
  if (Qu !== 0) {
    const col = Qu > 0 ? 'rgba(248,113,113,0.55)' : 'rgba(96,165,250,0.55)';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const sx = cx + (rPx + 6) * Math.cos(a);
      const sy = cy + (rPx + 6) * Math.sin(a);
      const ex = cx + (rPx + 36) * Math.cos(a);
      const ey = cy + (rPx + 36) * Math.sin(a);
      if (Qu > 0) drawCanvasArrow(ctx, sx, sy, ex, ey, col, 1.5, 6);
      else drawCanvasArrow(ctx, ex, ey, sx, sy, col, 1.5, 6);
    }
  }

  // Sphere body
  const spGrad = ctx.createRadialGradient(cx - rPx * 0.25, cy - rPx * 0.25, 4, cx, cy, rPx);
  spGrad.addColorStop(0, '#334155');
  spGrad.addColorStop(1, '#1e293b');
  ctx.fillStyle = spGrad;
  ctx.strokeStyle = Qu > 0 ? '#ef4444' : (Qu < 0 ? '#3b82f6' : '#94a3b8');
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Surface charge signs
  if (Qu !== 0) {
    ctx.fillStyle = Qu > 0 ? '#fca5a5' : '#93c5fd';
    ctx.font = '700 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const signChar = Qu > 0 ? '+' : '−';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.39;
      ctx.fillText(signChar, cx + (rPx - 8) * Math.cos(a), cy + (rPx - 8) * Math.sin(a));
    }
  }

  // Center label
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 10.5px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Eใน = 0', cx, cy - 4);
  ctx.fillText(`R = ${Rcm} cm`, cx, cy + 12);

  // Measurement line & point r
  const measX = cx + distPx;
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(measX, cy);
  ctx.stroke();

  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(measX, cy, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fef08a';
  ctx.font = '700 11px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`r=${rCm}cm`, measX, cy - 12);

  // Right side: Dual graphs E(r) top and |V(r)| bottom
  const gx0 = 338, gW = 352;

  // Graph 1: E(r)
  const gy1Top = 52, gy1Bot = 158, g1H = gy1Bot - gy1Top;
  ctx.strokeStyle = 'rgba(148,163,184,0.45)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(gx0, gy1Top); ctx.lineTo(gx0, gy1Bot); ctx.lineTo(gx0 + gW, gy1Bot);
  ctx.stroke();

  const xR = gx0 + (Rcm / 50) * gW;
  const xCur = gx0 + (rCm / 50) * gW;
  ctx.save();
  ctx.strokeStyle = 'rgba(148,163,184,0.35)';
  ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.moveTo(xR, gy1Top); ctx.lineTo(xR, gy1Bot); ctx.stroke();
  ctx.restore();

  // Plot E(r) normalized to E_surf
  ctx.strokeStyle = '#f87171';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(gx0, gy1Bot);
  ctx.lineTo(xR, gy1Bot);
  ctx.stroke();

  if (Qu !== 0) {
    ctx.beginPath();
    for (let rr = Rcm; rr <= 50; rr += 0.5) {
      const px = gx0 + (rr / 50) * gW;
      const ratio = (Rcm / rr) * (Rcm / rr);
      const py = gy1Bot - ratio * (g1H - 14);
      if (rr === Rcm) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  const curEy = (Qu === 0 || isInside) ? gy1Bot : gy1Bot - ((Rcm / rCm) ** 2) * (g1H - 14);
  ctx.fillStyle = '#facc15';
  ctx.beginPath(); ctx.arc(xCur, curEy, 5.5, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#fca5a5';
  ctx.font = '700 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('กราฟขนาดสนามไฟฟ้า |E(r)|', gx0 + 8, gy1Top + 12);

  // Graph 2: |V(r)|
  const gy2Top = 188, gy2Bot = 294, g2H = gy2Bot - gy2Top;
  ctx.strokeStyle = 'rgba(148,163,184,0.45)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(gx0, gy2Top); ctx.lineTo(gx0, gy2Bot); ctx.lineTo(gx0 + gW, gy2Bot);
  ctx.stroke();

  ctx.save();
  ctx.strokeStyle = 'rgba(148,163,184,0.35)';
  ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.moveTo(xR, gy2Top); ctx.lineTo(xR, gy2Bot); ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 2.8;
  const vTopY = Qu === 0 ? gy2Bot : gy2Top + 16;
  ctx.beginPath();
  ctx.moveTo(gx0, vTopY);
  ctx.lineTo(xR, vTopY);
  if (Qu !== 0) {
    for (let rr = Rcm; rr <= 50; rr += 0.5) {
      const px = gx0 + (rr / 50) * gW;
      const ratio = Rcm / rr;
      const py = gy2Bot - ratio * (g2H - 16);
      ctx.lineTo(px, py);
    }
  } else {
    ctx.lineTo(gx0 + gW, gy2Bot);
  }
  ctx.stroke();

  const curVy = Qu === 0 ? gy2Bot : (isInside ? vTopY : gy2Bot - (Rcm / rCm) * (g2H - 16));
  ctx.fillStyle = '#facc15';
  ctx.beginPath(); ctx.arc(xCur, curVy, 5.5, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#6ee7b7';
  ctx.font = '700 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('กราฟขนาดศักย์ไฟฟ้า |V(r)| (ภายในคงที่เท่าที่ผิว)', gx0 + 8, gy2Top + 10);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 10.5px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`R (${Rcm} cm)`, xR, gy2Bot + 15);
  ctx.fillText('r (cm)', gx0 + gW - 14, gy2Bot + 15);

  const readingEl = document.getElementById('electroReading');
  if (readingEl) {
    const posTag = isInside ? 'ภายในตัวนำทรงกลม (r < R)' : (rCm === Rcm ? 'ที่ผิวตัวนำทรงกลม (r = R)' : 'ภายนอกตัวนำทรงกลม (r > R)');
    const fmtE = val => val >= 1e6 ? (val / 1e6).toFixed(2) + ' MN/C' : (val / 1e3).toFixed(1) + ' kN/C';
    const fmtV = val => (val >= 0 ? '+' : '−') + (Math.abs(val) / 1e3).toFixed(1) + ' kV';
    readingEl.innerHTML = `
      <div>• ตำแหน่งวัด <var>r</var> = <strong>${rCm} cm</strong> (${posTag}): &nbsp;สนามไฟฟ้า <span class="highlight"><var>E</var> = ${isInside ? '0 N/C' : fmtE(E_at_r)}</span> &nbsp;|&nbsp; ศักย์ไฟฟ้า <span class="highlight"><var>V</var> = ${fmtV(V_at_r)}</span></div>
      <div style="margin-top:4px;">• ค่าที่ผิวตัวนำ (<var>r</var> = ${Rcm} cm): <var>E</var><sub>ผิว</sub> = <strong>${fmtE(E_surf)}</strong> &nbsp;|&nbsp; <var>V</var><sub>ผิว</sub> = <strong>${fmtV(V_surf)}</strong> &nbsp;|&nbsp; ความจุทรงกลม (<var>C</var> = ${fracHTML('<var>R</var>', '<var>k</var>')}) = <strong>${C_pf.toFixed(2)} pF</strong></div>
    `;
  }
}

// ---------- MODE 3B: UNIFORM PARALLEL PLATES ----------
function drawElectroPlate(ctx, W, H) {
  const dV = parseInt(document.getElementById('sliderPlateV').value, 10);
  const dCm = parseInt(document.getElementById('sliderPlateD').value, 10);
  const v0Lvl = parseInt(document.getElementById('sliderPlateV0').value, 10);

  document.getElementById('lblPlateV').textContent = dV;
  document.getElementById('lblPlateD').textContent = dCm;
  document.getElementById('lblPlateV0').textContent = v0Lvl;

  const dM = dCm / 100;
  const E = dV / dM; // V/m

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 13px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'left';
  drawCanvasTextWithFrac(ctx, ['โหมดที่ 3B: อนุภาคมีประจุเคลื่อนที่ในสนามไฟฟ้าสม่ำเสมอระหว่างแผ่นขนาน (E = ', { num: 'ΔV', den: 'd' }, ')'], 18, 25, 'left');

  const pxLeft = 115, pxRight = 615, plateW = pxRight - pxLeft;
  const gapPx = 110 + (dCm - 2) * 9; // visual gap scales with d
  const yMid = 178;
  const yTop = yMid - gapPx / 2;
  const yBot = yMid + gapPx / 2;

  // Uniform field arrows (pointing down from + to -)
  for (let x = pxLeft + 32; x <= pxRight - 32; x += 54) {
    drawCanvasArrow(ctx, x, yTop + 14, x, yBot - 14, 'rgba(56,189,248,0.28)', 1.5, 6);
  }

  // Top plate (+) and Bottom plate (-)
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(pxLeft, yTop - 10, plateW, 10);
  ctx.fillStyle = '#fecaca';
  ctx.font = '700 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`แผ่นบน (+${dV} V)    +   +   +   +   +   +   +   +   +   +`, W / 2, yTop - 16);

  ctx.fillStyle = '#3b82f6';
  ctx.fillRect(pxLeft, yBot, plateW, 10);
  ctx.fillStyle = '#bfdbfe';
  ctx.fillText(`แผ่นล่าง (0 V)    −   −   −   −   −   −   −   −   −   −`, W / 2, yBot + 24);

  // Dimension d on right
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(pxRight + 18, yTop); ctx.lineTo(pxRight + 26, yTop);
  ctx.moveTo(pxRight + 22, yTop); ctx.lineTo(pxRight + 22, yBot);
  ctx.moveTo(pxRight + 18, yBot); ctx.lineTo(pxRight + 26, yBot);
  ctx.stroke();
  ctx.fillStyle = '#e2e8f0';
  ctx.textAlign = 'left';
  ctx.fillText(`d = ${dCm} cm`, pxRight + 32, yMid + 4);
  ctx.fillStyle = '#38bdf8';
  ctx.fillText('E ↓', pxRight + 32, yMid - 18);

  // Reference center line
  ctx.save();
  ctx.strokeStyle = 'rgba(148,163,184,0.35)';
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(50, yMid);
  ctx.lineTo(pxRight + 10, yMid);
  ctx.stroke();
  ctx.restore();

  // Compute parabolic deflection (normalized visual physics: y ~ (E / v0^2) * x^2)
  // Negative charge deflects UP toward + plate; Positive charge deflects DOWN toward - plate
  const dir = plateParticleSign < 0 ? -1 : 1;
  const coeff = (E / 15000) / (v0Lvl * v0Lvl) * 0.0014;
  let hitPlate = false;
  let endX = pxRight;
  let endY = yMid;

  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(58, yMid);
  ctx.lineTo(pxLeft, yMid);

  for (let dx = 0; dx <= plateW; dx += 3) {
    const x = pxLeft + dx;
    const dy = dir * coeff * dx * dx;
    const y = yMid + dy;
    if (y <= yTop + 4 || y >= yBot - 4) {
      endX = x;
      endY = y <= yTop + 4 ? yTop + 4 : yBot - 4;
      ctx.lineTo(endX, endY);
      hitPlate = true;
      break;
    }
    ctx.lineTo(x, y);
    endX = x;
    endY = y;
  }
  ctx.stroke();

  // Incoming particle & velocity arrow
  drawCanvasArrow(ctx, 52, yMid, 98, yMid, '#34d399', 2.4, 8);
  ctx.fillStyle = plateParticleSign < 0 ? '#3b82f6' : '#ef4444';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(58, yMid, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(plateParticleSign < 0 ? '−' : '+', 58, yMid);

  // Force vector at midpoint of trajectory
  const midDx = (endX - pxLeft) * 0.45;
  const midX = pxLeft + midDx;
  const midY = yMid + dir * coeff * midDx * midDx;
  drawCanvasArrow(ctx, midX, midY, midX, midY + dir * 34, '#fb923c', 2.5, 8);
  ctx.fillStyle = '#fb923c';
  ctx.font = '700 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('F = qE', midX + 8, midY + dir * 20);

  // End marker
  ctx.fillStyle = hitPlate ? '#f87171' : '#facc15';
  ctx.beginPath();
  ctx.arc(endX, endY, 5.5, 0, Math.PI * 2);
  ctx.fill();

  const readingEl = document.getElementById('electroReading');
  if (readingEl) {
    const pName = plateParticleSign < 0 ? 'อิเล็กตรอน / ประจุลบ (−q)' : 'โปรตอน / ประจุบวก (+q)';
    const forceDir = plateParticleSign < 0 ? 'ทิศขึ้น (สวนทางสนาม E — เบนเข้าหาแผ่นบวก)' : 'ทิศลง (ตามทิศสนาม E — เบนเข้าหาแผ่นลบ)';
    const statusTxt = hitPlate ? '<span style="color:#f87171;">ชนแผ่นตัวนำก่อนหลุดออก!</span> (สนามแรงเกินไปหรือ v₀ ช้าเกินไป)' : '<span style="color:#34d399;">ทะลุออกจากช่องแผ่นขนานได้</span> เป็นเส้นโค้งพาราโบลา';
    const eForce1e = 1.6e-19 * E;
    readingEl.innerHTML = `
      <div>• สนามไฟฟ้าสม่ำเสมอ (<strong><var>E</var> = ${fracHTML('Δ<var>V</var>', '<var>d</var>')}</strong>) = ${fracHTML(`${dV}`, `${dM.toFixed(2)}`)} = <span class="highlight">${(E / 1e3).toFixed(1)} kV/m</span> (${E.toFixed(0)} N/C) ทิศพุ่งลงล่าง</div>
      <div style="margin-top:4px;">• อนุภาค <strong>${pName}</strong>: แรงไฟฟ้า <var>F</var> = <var>qE</var> = <strong>${eForce1e.toExponential(2)} N</strong> ${forceDir}</div>
      <div style="margin-top:4px;">• ผลการเคลื่อนที่: ${statusTxt} &nbsp;|&nbsp; พลังงานเมื่อข้ามเต็มความต่างศักย์ Δ<var>E</var><sub>k</sub> = <strong>${dV} eV</strong></div>
    `;
  }
}

// ---------- MODE 4: CAPACITOR CIRCUITS ----------
function drawElectroCapacitor(ctx, W, H) {
  const C1 = parseInt(document.getElementById('sliderCapC1').value, 10);
  const C2 = parseInt(document.getElementById('sliderCapC2').value, 10);
  const V = parseInt(document.getElementById('sliderCapV').value, 10);

  document.getElementById('lblCapC1').textContent = C1;
  document.getElementById('lblCapC2').textContent = C2;
  document.getElementById('lblCapV').textContent = V;

  const isSeries = capConnType === 'series';
  let Ceq, Qtot, Q1, Q2, V1, V2;
  if (isSeries) {
    Ceq = (C1 * C2) / (C1 + C2);
    Qtot = Ceq * V; // µC
    Q1 = Qtot;
    Q2 = Qtot;
    V1 = Q1 / C1;
    V2 = Q2 / C2;
  } else {
    Ceq = C1 + C2;
    V1 = V;
    V2 = V;
    Q1 = C1 * V1;
    Q2 = C2 * V2;
    Qtot = Q1 + Q2;
  }
  const U1 = 0.5 * C1 * V1 * V1; // µJ
  const U2 = 0.5 * C2 * V2 * V2; // µJ
  const Utot = U1 + U2;

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 13px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    isSeries
      ? 'โหมดที่ 4: วงจรตัวเก็บประจุต่อแบบอนุกรม (Series) — ประจุ Q เท่ากันทุกตัว แต่แบ่งแรงดัน V'
      : 'โหมดที่ 4: วงจรตัวเก็บประจุต่อแบบขนาน (Parallel) — แรงดัน V เท่ากันทุกตัว แต่แบ่งประจุ Q',
    18, 24
  );

  // Left: Circuit Schematic
  const bx = 92, byTop = 86, byBot = 258, byMid = (byTop + byBot) / 2;

  // Battery symbol
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(bx, byTop); ctx.lineTo(bx, byMid - 14);
  ctx.moveTo(bx, byMid + 14); ctx.lineTo(bx, byBot);
  ctx.stroke();

  // Battery plates
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(bx - 18, byMid - 14); ctx.lineTo(bx + 18, byMid - 14); ctx.stroke();
  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.moveTo(bx - 10, byMid + 14); ctx.lineTo(bx + 10, byMid + 14); ctx.stroke();

  ctx.fillStyle = '#f87171';
  ctx.font = '700 12px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`+${V} V`, bx - 24, byMid + 4);

  if (isSeries) {
    // Series loop
    const c1x = 225, c2x = 345, rx = 435;
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(bx, byTop); ctx.lineTo(c1x - 8, byTop);
    ctx.moveTo(c1x + 8, byTop); ctx.lineTo(c2x - 8, byTop);
    ctx.moveTo(c2x + 8, byTop); ctx.lineTo(rx, byTop);
    ctx.lineTo(rx, byBot); ctx.lineTo(bx, byBot);
    ctx.stroke();

    // C1 plates
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(c1x - 8, byTop - 24); ctx.lineTo(c1x - 8, byTop + 24);
    ctx.moveTo(c1x + 8, byTop - 24); ctx.lineTo(c1x + 8, byTop + 24);
    ctx.stroke();

    // C2 plates
    ctx.strokeStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(c2x - 8, byTop - 24); ctx.lineTo(c2x - 8, byTop + 24);
    ctx.moveTo(c2x + 8, byTop - 24); ctx.lineTo(c2x + 8, byTop + 24);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#38bdf8';
    ctx.font = '700 12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`C₁ = ${C1} µF`, c1x, byTop + 42);
    ctx.font = '600 11px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`V₁ = ${V1.toFixed(2)} V`, c1x, byTop + 59);
    ctx.fillText(`Q₁ = ${Q1.toFixed(1)} µC`, c1x, byTop + 76);

    ctx.fillStyle = '#fbbf24';
    ctx.font = '700 12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`C₂ = ${C2} µF`, c2x, byTop + 42);
    ctx.font = '600 11px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`V₂ = ${V2.toFixed(2)} V`, c2x, byTop + 59);
    ctx.fillText(`Q₂ = ${Q2.toFixed(1)} µC`, c2x, byTop + 76);

    ctx.fillStyle = '#34d399';
    ctx.font = '700 12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`Q เท่ากันทั้งวงจร = ${Qtot.toFixed(1)} µC`, (bx + rx) / 2, byBot - 16);
  } else {
    // Parallel branches
    const c1x = 235, c2x = 375;
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(bx, byTop); ctx.lineTo(c2x, byTop);
    ctx.moveTo(bx, byBot); ctx.lineTo(c2x, byBot);
    // Branch 1
    ctx.moveTo(c1x, byTop); ctx.lineTo(c1x, byMid - 8);
    ctx.moveTo(c1x, byMid + 8); ctx.lineTo(c1x, byBot);
    // Branch 2
    ctx.moveTo(c2x, byTop); ctx.lineTo(c2x, byMid - 8);
    ctx.moveTo(c2x, byMid + 8); ctx.lineTo(c2x, byBot);
    ctx.stroke();

    // C1 horizontal plates
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(c1x - 24, byMid - 8); ctx.lineTo(c1x + 24, byMid - 8);
    ctx.moveTo(c1x - 24, byMid + 8); ctx.lineTo(c1x + 24, byMid + 8);
    ctx.stroke();

    // C2 horizontal plates
    ctx.strokeStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(c2x - 24, byMid - 8); ctx.lineTo(c2x + 24, byMid - 8);
    ctx.moveTo(c2x - 24, byMid + 8); ctx.lineTo(c2x + 24, byMid + 8);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#38bdf8';
    ctx.font = '700 12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`C₁ = ${C1} µF`, c1x, byMid + 30);
    ctx.font = '600 11px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`V₁ = ${V1.toFixed(1)} V`, c1x, byMid + 47);
    ctx.fillText(`Q₁ = ${Q1.toFixed(1)} µC`, c1x, byMid + 64);

    ctx.fillStyle = '#fbbf24';
    ctx.font = '700 12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`C₂ = ${C2} µF`, c2x, byMid + 30);
    ctx.font = '600 11px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`V₂ = ${V2.toFixed(1)} V`, c2x, byMid + 47);
    ctx.fillText(`Q₂ = ${Q2.toFixed(1)} µC`, c2x, byMid + 64);

    ctx.fillStyle = '#34d399';
    ctx.font = '700 12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`V เท่ากันทุกกิ่ง = ${V} V`, (c1x + c2x) / 2, byTop - 12);
  }

  // Right Panel: Visual proportion bars for V, Q, and Energy U
  const px = 472, pw = 224;
  ctx.fillStyle = 'rgba(30,41,59,0.85)';
  ctx.strokeStyle = 'rgba(148,163,184,0.28)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(px, 52, pw, 240, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 12.5px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('สัดส่วนเปรียบเทียบ C₁ vs C₂', px + 14, 76);

  const drawSplitBar = (y, title, val1, val2, unit) => {
    const sum = val1 + val2 || 1;
    const w1 = ((val1 / sum) * (pw - 28));
    const w2 = (pw - 28) - w1;
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 11px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(title, px + 14, y);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(px + 14, y + 6, w1, 16);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(px + 14 + w1, y + 6, w2, 16);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 10.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`C₁: ${val1.toFixed(1)} ${unit}   |   C₂: ${val2.toFixed(1)} ${unit}`, px + 14, y + 36);
  };

  drawSplitBar(100, 'ความต่างศักย์ตกคร่อม (V₁ vs V₂)', V1, V2, 'V');
  drawSplitBar(160, 'ประจุไฟฟ้าสะสม (Q₁ vs Q₂)', Q1, Q2, 'µC');
  drawSplitBar(220, 'พลังงานสะสม (U₁ vs U₂)', U1, U2, 'µJ');

  const readingEl = document.getElementById('electroReading');
  if (readingEl) {
    const cFormula = isSeries ? `<var>C</var><sub>รวม</sub> = ${fracHTML('<var>C</var>₁<var>C</var>₂', '<var>C</var>₁ + <var>C</var>₂')}` : '<var>C</var><sub>รวม</sub> = <var>C</var>₁ + <var>C</var>₂';
    readingEl.innerHTML = `
      <div>• ความจุรวม (<strong>${cFormula}</strong>) = <span class="highlight">${Ceq.toFixed(2)} µF</span> &nbsp;|&nbsp; ประจุรวม <var>Q</var><sub>รวม</sub> = <span class="highlight">${Qtot.toFixed(1)} µC</span></div>
      <div style="margin-top:4px;">• แจกแจงรายตัว: <strong><var>C</var>₁</strong> (<var>V</var>₁ = ${V1.toFixed(2)} V, <var>Q</var>₁ = ${Q1.toFixed(1)} µC, <var>U</var>₁ = ${U1.toFixed(1)} µJ) &nbsp;|&nbsp; <strong><var>C</var>₂</strong> (<var>V</var>₂ = ${V2.toFixed(2)} V, <var>Q</var>₂ = ${Q2.toFixed(1)} µC, <var>U</var>₂ = ${U2.toFixed(1)} µJ)</div>
      <div class="sub">พลังงานสะสมรวมในวงจร Uรวม = ½ Cรวม V² = ${Utot.toFixed(1)} µJ (${(Utot / 1e3).toFixed(3)} mJ)</div>
    `;
  }
}


// ==================== CHAPTER 14: ELECTRIC CURRENT (6 STANDARD CASES) ====================
function buildCh14Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c14Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c14Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c14Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c14Amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#d97706"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'red',
      title: 'ทิศกระแสสมมุติ (I) & อัตราเร็วลอยเลื่อนของอิเล็กตรอน (v_d)',
      svg: `
        <!-- Conventional current & E -->
        <line x1="78" y1="30" x2="282" y2="30" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c14Red)"/>
        <text x="180" y="21" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">ทิศสนามไฟฟ้า E และกระแสสมมุติ I (ศักย์สูง → ต่ำ)</text>

        <!-- Wire cylinder -->
        <rect x="46" y="54" width="268" height="68" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
        <ellipse cx="46" cy="88" rx="11" ry="34" fill="#cbd5e1" stroke="#64748b" stroke-width="1.6"/>
        <ellipse cx="314" cy="88" rx="11" ry="34" fill="#f1f5f9" stroke="#64748b" stroke-width="1.6"/>

        <!-- Cross-section A -->
        <ellipse cx="180" cy="88" rx="11" ry="34" fill="rgba(29,78,216,0.12)" stroke="#1d4ed8" stroke-dasharray="4 3" stroke-width="1.6"/>
        <text x="180" y="139" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">พื้นที่หน้าตัด A</text>

        <!-- Potentials -->
        <circle cx="20" cy="88" r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
        <text x="20" y="93" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">+</text>
        <circle cx="340" cy="88" r="12" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
        <text x="340" y="93" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">−</text>

        <!-- Free electrons moving left -->
        <circle cx="114" cy="74" r="8" fill="#1d4ed8"/><text x="114" y="77.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">e⁻</text>
        <line x1="104" y1="74" x2="74" y2="74" stroke="#1d4ed8" stroke-width="2" marker-end="url(#c14Blue)"/>

        <circle cx="235" cy="99" r="8" fill="#1d4ed8"/><text x="235" y="102.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">e⁻</text>
        <line x1="225" y1="99" x2="195" y2="99" stroke="#1d4ed8" stroke-width="2" marker-end="url(#c14Blue)"/>

        <circle cx="280" cy="74" r="8" fill="#1d4ed8"/><text x="280" y="77.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">e⁻</text>
        <line x1="270" y1="74" x2="240" y2="74" stroke="#1d4ed8" stroke-width="2" marker-end="url(#c14Blue)"/>

        <text x="180" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">อิเล็กตรอนอิสระเคลื่อนที่สวนทาง E ด้วยอัตราเร็วลอยเลื่อน v_d (ราว mm/s)</text>
      `,
      eq: `<span class="eq-line"><var>I</var> = ${fracHTML('Δ<var>Q</var>', 'Δ<var>t</var>')} = <span style="color:#38bdf8;"><var>n</var><var>e</var><var>v</var><sub>d</sub><var>A</var></span> &nbsp;|&nbsp; สารละลาย/แก๊ส: <var>I</var> = ${fracHTML('|<var>Q</var><sub>+</sub>| + |<var>Q</var><sub>−</sub>|', '<var>t</var>')}</span><span class="eq-line">ทิศ <var>I</var> สมมุติ: <span style="color:#fca5a5;">ขั้ว (+) → ขั้ว (−)</span> &nbsp;(สวนทาง <var>e</var>⁻)</span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'green',
      title: 'กราฟกฎของโอห์ม (I–V): ตัวนำโอห์มมิก vs นอนโอห์มมิก',
      svg: `
        <!-- Axes -->
        <line x1="52" y1="150" x2="332" y2="150" stroke="#334155" stroke-width="1.8" marker-end="url(#c14Green)"/>
        <line x1="52" y1="150" x2="52" y2="20" stroke="#334155" stroke-width="1.8"/>
        <text x="330" y="168" text-anchor="end" font-size="11" font-weight="700" fill="#334155">ความต่างศักย์ V (V)</text>
        <text x="45" y="28" text-anchor="end" font-size="11" font-weight="700" fill="#334155">I (A)</text>

        <!-- Ohmic R1 small -->
        <line x1="52" y1="150" x2="195" y2="28" stroke="#0f766e" stroke-width="2.6"/>
        <text x="200" y="34" font-size="10.5" font-weight="700" fill="#0f766e">โอห์มมิก (ชันมาก → R น้อย)</text>

        <!-- Ohmic R2 large -->
        <line x1="52" y1="150" x2="305" y2="70" stroke="#1d4ed8" stroke-width="2.4"/>
        <text x="315" y="64" text-anchor="end" font-size="10.5" font-weight="700" fill="#1d4ed8">โอห์มมิก (ชันน้อย → R มาก)</text>

        <!-- Non-ohmic filament -->
        <path d="M52 150 Q145 92 308 112" fill="none" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6 3"/>
        <text x="315" y="130" text-anchor="end" font-size="10" font-weight="700" fill="#b45309">นอนโอห์มมิก (หลอดไส้ร้อนขึ้น → R เพิ่ม)</text>

        <!-- Origin dot -->
        <circle cx="52" cy="150" r="3.5" fill="#0f172a"/>
      `,
      eq: `<span class="eq-line">กฎของโอห์ม: <span style="color:#34d399;"><var>V</var> = <var>IR</var></span> &nbsp;|&nbsp; ความชันกราฟ <var>I</var>–<var>V</var> = ${fracHTML('1', '<var>R</var>')}</span><span class="eq-line">ลวดตัวนำ: <var>R</var> = ρ${fracHTML('<var>L</var>', '<var>A</var>')} &nbsp;|&nbsp; รีดยาว <var>k</var> เท่า ⇒ <span style="color:#fbbf24;"><var>R</var>' = <var>k</var>²<var>R</var></span></span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'red',
      title: 'กราฟความต่างศักย์ขั้วเซลล์ไฟฟ้า V_ขั้ว = ε − Ir',
      svg: `
        <!-- Axes -->
        <line x1="54" y1="146" x2="330" y2="146" stroke="#334155" stroke-width="1.8"/>
        <line x1="54" y1="146" x2="54" y2="20" stroke="#334155" stroke-width="1.8"/>
        <text x="328" y="166" text-anchor="end" font-size="11" font-weight="700" fill="#334155">กระแสไฟฟ้า I (A)</text>
        <text x="48" y="28" text-anchor="end" font-size="11" font-weight="700" fill="#334155">V_ขั้ว</text>

        <!-- V = E - Ir line -->
        <line x1="54" y1="36" x2="275" y2="146" stroke="#dc2626" stroke-width="2.8"/>

        <!-- Intercepts -->
        <circle cx="54" cy="36" r="5" fill="#d97706"/>
        <text x="64" y="38" font-size="11" font-weight="700" fill="#b45309">จุดตัดแกน Y = ε (วงจรเปิด I = 0)</text>

        <circle cx="275" cy="146" r="5" fill="#1d4ed8"/>
        <text x="275" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">I_ลัดวงจร = ε/r</text>

        <!-- Slope triangle -->
        <line x1="128" y1="73" x2="200" y2="73" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="200" y1="73" x2="200" y2="109" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="208" y="94" font-size="10.5" font-weight="700" fill="#dc2626">ความชัน = −r</text>
        <text x="164" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">ΔI</text>
      `,
      eq: `<span class="eq-line">จ่ายไฟ: <span style="color:#fca5a5;"><var>V</var><sub>ขั้ว</sub> = ε − <var>Ir</var> = <var>IR</var></span> &nbsp;|&nbsp; อัดประจุ: <var>V</var><sub>ชาร์จ</sub> = ε + <var>Ir</var></span><span class="eq-line">กำลังสูงสุดที่โหลด: เกิดเมื่อ <span style="color:#fbbf24;"><var>R</var> = <var>r</var></span> ⇒ <var>P</var><sub>max</sub> = ${fracHTML('ε²', '4<var>r</var>')}</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'blue',
      title: 'วงจรตัวต้านทาน: อนุกรม (แบ่งแรงดัน) vs ขนาน (แบ่งกระแส)',
      svg: `
        <!-- Left: Series -->
        <text x="86" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">ต่ออนุกรม (I เท่า • แบ่ง V)</text>
        <line x1="14" y1="68" x2="36" y2="68" stroke="#334155" stroke-width="2"/>
        <rect x="36" y="55" width="42" height="26" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
        <text x="57" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">R₁</text>
        <line x1="78" y1="68" x2="96" y2="68" stroke="#334155" stroke-width="2"/>
        <rect x="96" y="55" width="42" height="26" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
        <text x="117" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">R₂</text>
        <line x1="138" y1="68" x2="160" y2="68" stroke="#334155" stroke-width="2"/>
        <text x="86" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">I₁ = I₂ = Iรวม</text>
        <text x="86" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">V₁ ∝ R₁  |  P ∝ R</text>
        <text x="86" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">หลอดวัตต์น้อยสว่างกว่า</text>

        <!-- Divider -->
        <line x1="178" y1="14" x2="178" y2="170" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>

        <!-- Right: Parallel -->
        <text x="270" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">ต่อขนาน (V เท่า • แบ่ง I)</text>
        <line x1="194" y1="74" x2="220" y2="74" stroke="#334155" stroke-width="2"/>
        <line x1="220" y1="48" x2="220" y2="100" stroke="#334155" stroke-width="2"/>
        <line x1="220" y1="48" x2="246" y2="48" stroke="#334155" stroke-width="2"/>
        <rect x="246" y="37" width="48" height="22" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
        <text x="270" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">R₁</text>
        <line x1="294" y1="48" x2="320" y2="48" stroke="#334155" stroke-width="2"/>

        <line x1="220" y1="100" x2="246" y2="100" stroke="#334155" stroke-width="2"/>
        <rect x="246" y="89" width="48" height="22" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
        <text x="270" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">R₂</text>
        <line x1="294" y1="100" x2="320" y2="100" stroke="#334155" stroke-width="2"/>
        <line x1="320" y1="48" x2="320" y2="100" stroke="#334155" stroke-width="2"/>
        <line x1="320" y1="74" x2="346" y2="74" stroke="#334155" stroke-width="2"/>

        <text x="270" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">V₁ = V₂ = Vรวม  |  I₁ ∝ 1/R₁</text>
        <text x="270" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">หลอดวัตต์มากสว่างกว่า</text>
      `,
      eq: `<span class="eq-line">แบ่งแรงดัน: <var>V</var>₁ = <var>V</var>·${fracHTML('<var>R</var>₁', '<var>R</var>₁ + <var>R</var>₂')} &nbsp;|&nbsp; แบ่งกระแส: <span style="color:#34d399;"><var>I</var>₁ = <var>I</var>·${fracHTML('<var>R</var>₂', '<var>R</var>₁ + <var>R</var>₂')}</span></span><span class="eq-line">ขนาน 2 ตัว: <var>R</var><sub>รวม</sub> = ${fracHTML('<var>R</var>₁<var>R</var>₂', '<var>R</var>₁ + <var>R</var>₂')} &nbsp;|&nbsp; อนุกรม: <var>R</var><sub>รวม</sub> = <var>R</var>₁ + <var>R</var>₂</span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: 'green',
      title: 'วงจรสะพานวีตสโตนสมดุล (Balanced Wheatstone Bridge)',
      svg: `
        <!-- Leads -->
        <line x1="32" y1="92" x2="78" y2="92" stroke="#334155" stroke-width="2.2"/>
        <line x1="282" y1="92" x2="328" y2="92" stroke="#334155" stroke-width="2.2"/>

        <!-- Diamond arms -->
        <line x1="78" y1="92" x2="180" y2="30" stroke="#1d4ed8" stroke-width="2.4"/>
        <line x1="180" y1="30" x2="282" y2="92" stroke="#1d4ed8" stroke-width="2.4"/>
        <line x1="78" y1="92" x2="180" y2="154" stroke="#d97706" stroke-width="2.4"/>
        <line x1="180" y1="154" x2="282" y2="92" stroke="#d97706" stroke-width="2.4"/>

        <!-- Middle branch -->
        <line x1="180" y1="30" x2="180" y2="154" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
        <rect x="162" y="76" width="36" height="32" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
        <text x="180" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">R₅</text>

        <!-- Arm labels -->
        <text x="118" y="52" font-size="12" font-weight="700" fill="#1d4ed8">R₁</text>
        <text x="232" y="52" font-size="12" font-weight="700" fill="#1d4ed8">R₂</text>
        <text x="118" y="140" font-size="12" font-weight="700" fill="#b45309">R₃</text>
        <text x="232" y="140" font-size="12" font-weight="700" fill="#b45309">R₄</text>

        <!-- Nodes -->
        <circle cx="78" cy="92" r="4" fill="#0f172a"/><text x="64" y="84" font-size="10.5" font-weight="700" fill="#334155">A</text>
        <circle cx="282" cy="92" r="4" fill="#0f172a"/><text x="292" y="84" font-size="10.5" font-weight="700" fill="#334155">C</text>
        <circle cx="180" cy="30" r="4.5" fill="#0f766e"/><text x="180" y="20" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">B (V_B = V_D)</text>
        <circle cx="180" cy="154" r="4.5" fill="#0f766e"/><text x="180" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">D  •  ถ้า R₁R₄ = R₂R₃ ⇒ ตัด R₅ ทิ้ง</text>
      `,
      eq: `<span class="eq-line">เงื่อนไขสมดุล: <span style="color:#34d399;"><var>R</var>₁<var>R</var>₄ = <var>R</var>₂<var>R</var>₃</span> ⇒ <var>V</var><sub>B</sub> = <var>V</var><sub>D</sub>, <var>I</var><sub>R₅</sub> = 0</span><span class="eq-line">ยุบวงจรได้ทันที: <var>R</var><sub>AC</sub> = (<var>R</var>₁+<var>R</var>₂) ∥ (<var>R</var>₃+<var>R</var>₄)</span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: 'blue',
      title: 'ดัดแปลงแกลแวนอมิเตอร์เป็นแอมมิเตอร์ & โวลต์มิเตอร์',
      svg: `
        <!-- Left: Ammeter -->
        <text x="88" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">แอมมิเตอร์ (ต่อ R_s ขนาน)</text>
        <line x1="16" y1="80" x2="40" y2="80" stroke="#334155" stroke-width="2"/>
        <line x1="40" y1="54" x2="40" y2="106" stroke="#334155" stroke-width="2"/>
        <line x1="40" y1="54" x2="136" y2="54" stroke="#334155" stroke-width="2"/>
        <circle cx="88" cy="54" r="15" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="88" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">G</text>

        <line x1="40" y1="106" x2="136" y2="106" stroke="#334155" stroke-width="2"/>
        <rect x="66" y="95" width="44" height="22" rx="4" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.8"/>
        <text x="88" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">R_s</text>

        <line x1="136" y1="54" x2="136" y2="106" stroke="#334155" stroke-width="2"/>
        <line x1="136" y1="80" x2="160" y2="80" stroke="#334155" stroke-width="2"/>

        <text x="88" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">ต่ออนุกรมกับวงจรที่วัด</text>
        <text x="88" y="155" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">R_s ค่าต่ำ (ช่วยแบ่งกระแส)</text>

        <!-- Divider -->
        <line x1="178" y1="14" x2="178" y2="170" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>

        <!-- Right: Voltmeter -->
        <text x="270" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">โวลต์มิเตอร์ (ต่อ R_m อนุกรม)</text>
        <line x1="194" y1="80" x2="346" y2="80" stroke="#334155" stroke-width="2.2"/>
        <circle cx="235" cy="80" r="15" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="235" y="85" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">G</text>
        <rect x="276" y="69" width="48" height="22" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
        <text x="300" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">R_m</text>

        <text x="270" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">ต่อขนานคร่อมจุดที่วัด</text>
        <text x="270" y="155" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">R_m ค่าสูง (ช่วยรับแรงดัน)</text>
      `,
      eq: `<span class="eq-line">แอมมิเตอร์: <span style="color:#34d399;"><var>R</var><sub>s</sub> = ${fracHTML('<var>I</var><sub>g</sub><var>R</var><sub>g</sub>', '<var>I</var> − <var>I</var><sub>g</sub>')}</span> &nbsp;|&nbsp; โวลต์มิเตอร์: <span style="color:#fbbf24;"><var>R</var><sub>m</sub> = ${fracHTML('<var>V</var>', '<var>I</var><sub>g</sub>')} − <var>R</var><sub>g</sub></span></span><span class="eq-line">อุดมคติ: <var>R</var><sub>A</sub> → 0 &nbsp;|&nbsp; <var>R</var><sub>V</sub> → ∞</span>`
    }
  ];

  const grid = document.getElementById('ch14CasesGrid');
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

// ==================== CH 14: INTERACTIVE ELECTRIC CURRENT SIMULATOR (4 MODES) ====================
let currentSimMode = 'ohm';
let ohmMaterialKey = 'nichrome';
let resConnType = 'series';
let meterConvMode = 'ammeter';

const OHM_MATERIALS = {
  nichrome: { name: 'ลวดนิโครม (Nichrome)', rho: 1.1e-6, color: '#f59e0b' },
  iron:     { name: 'ลวดเหล็ก (Iron)',      rho: 1.0e-7, color: '#94a3b8' },
  copper:   { name: 'ลวดทองแดง (Copper)',   rho: 1.7e-8, color: '#f97316' }
};

function setCurrentMode(mode) {
  currentSimMode = mode;
  ['btnCurrOhm', 'btnCurrEmf', 'btnCurrCircuit', 'btnCurrMeter'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const mapBtn = { ohm: 'btnCurrOhm', emf: 'btnCurrEmf', circuit: 'btnCurrCircuit', meter: 'btnCurrMeter' };
  const activeBtn = document.getElementById(mapBtn[mode]);
  if (activeBtn) activeBtn.classList.add('active-tab');

  document.getElementById('currOhmControls').style.display = mode === 'ohm' ? 'block' : 'none';
  document.getElementById('currEmfControls').style.display = mode === 'emf' ? 'block' : 'none';
  document.getElementById('currCircuitControls').style.display = mode === 'circuit' ? 'block' : 'none';
  document.getElementById('currMeterControls').style.display = mode === 'meter' ? 'block' : 'none';
  drawCurrentCanvas();
}

function setOhmMaterial(key) {
  ohmMaterialKey = key;
  ['btnMatNichrome', 'btnMatIron', 'btnMatCopper'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active-tab');
  });
  const map = { nichrome: 'btnMatNichrome', iron: 'btnMatIron', copper: 'btnMatCopper' };
  const b = document.getElementById(map[key]);
  if (b) b.classList.add('active-tab');
  drawCurrentCanvas();
}

function setEmfPreset(e, ir, r) {
  document.getElementById('sliderEmfE').value = e;
  document.getElementById('sliderEmfIr').value = ir;
  document.getElementById('sliderEmfR').value = r;
  drawCurrentCanvas();
}

function setResConnType(type) {
  resConnType = type;
  document.getElementById('btnResSeries').classList.toggle('active-tab', type === 'series');
  document.getElementById('btnResParallel').classList.toggle('active-tab', type === 'parallel');
  drawCurrentCanvas();
}

function setMeterMode(mode) {
  meterConvMode = mode;
  document.getElementById('btnMeterAmm').classList.toggle('active-tab', mode === 'ammeter');
  document.getElementById('btnMeterVolt').classList.toggle('active-tab', mode === 'voltmeter');
  const titleEl = document.getElementById('lblMetTargetTitle');
  const unitEl = document.getElementById('lblMetTargetUnit');
  const sl = document.getElementById('sliderMetTarget');
  if (mode === 'ammeter') {
    titleEl.innerHTML = 'พิสัยกระแสสูงสุดที่ต้องการ (<var>I</var><sub>max</sub>)';
    unitEl.textContent = 'A';
    sl.min = 1; sl.max = 20; sl.step = 1; sl.value = 2;
  } else {
    titleEl.innerHTML = 'พิสัยความต่างศักย์สูงสุดที่ต้องการ (<var>V</var><sub>max</sub>)';
    unitEl.textContent = 'V';
    sl.min = 5; sl.max = 50; sl.step = 5; sl.value = 15;
  }
  drawCurrentCanvas();
}

function drawCurrentCanvas() {
  const canvas = document.getElementById('currentCanvas');
  const reading = document.getElementById('currentReading');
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

  // Dark slate background
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  if (currentSimMode === 'ohm') {
    drawCurrentOhm(ctx, W, H, reading);
  } else if (currentSimMode === 'emf') {
    drawCurrentEmf(ctx, W, H, reading);
  } else if (currentSimMode === 'circuit') {
    drawCurrentCircuit(ctx, W, H, reading);
  } else {
    drawCurrentMeter(ctx, W, H, reading);
  }

  ctx.restore();
}

// ---------- MODE 1: OHM'S LAW & WIRE RESISTANCE ----------
function drawCurrentOhm(ctx, W, H, reading) {
  const V = parseFloat(document.getElementById('sliderOhmV').value);
  const L = parseFloat(document.getElementById('sliderOhmL').value);
  const A_mm2 = parseFloat(document.getElementById('sliderOhmA').value);
  const mat = OHM_MATERIALS[ohmMaterialKey];

  document.getElementById('lblOhmV').textContent = V.toFixed(0);
  document.getElementById('lblOhmL').textContent = L.toFixed(0);
  document.getElementById('lblOhmA').textContent = A_mm2.toFixed(1);

  const A_m2 = A_mm2 * 1e-6;
  const R = mat.rho * L / A_m2;
  const I = V / R;
  const P = V * I;

  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('จำลองลวดตัวนำ: ' + mat.name, 26, 28);

  const wireLenPx = 90 + (L / 30) * 195;
  const wireH = 18 + (A_mm2 / 4.0) * 44;
  const wireX = 48;
  const wireY = 142 - wireH / 2;

  // Circuit wires to battery
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(wireX, 142);
  ctx.lineTo(wireX - 22, 142);
  ctx.lineTo(wireX - 22, 256);
  ctx.lineTo(154, 256);
  ctx.moveTo(wireX + wireLenPx, 142);
  ctx.lineTo(wireX + wireLenPx + 22, 142);
  ctx.lineTo(wireX + wireLenPx + 22, 256);
  ctx.lineTo(186, 256);
  ctx.stroke();

  // Battery symbol
  ctx.strokeStyle = '#f87171'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(154, 237); ctx.lineTo(154, 275); ctx.stroke();
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(186, 245); ctx.lineTo(186, 267); ctx.stroke();
  ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`+  ${V} V  −`, 140, 296);

  // Wire cylinder body
  const grad = ctx.createLinearGradient(0, wireY, 0, wireY + wireH);
  grad.addColorStop(0, mat.color);
  grad.addColorStop(0.5, '#fde68a');
  grad.addColorStop(1, mat.color);
  ctx.fillStyle = grad;
  ctx.fillRect(wireX, wireY, wireLenPx, wireH);
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(wireX, wireY, wireLenPx, wireH);

  // Current arrows inside wire
  const arrowCount = Math.min(6, Math.max(2, Math.round(Math.log10(I + 1) * 4 + 2)));
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 13px sans-serif';
  for (let k = 0; k < arrowCount; k++) {
    const ax = wireX + (k + 0.5) * (wireLenPx / arrowCount);
    ctx.fillText('→', ax - 6, 147);
  }
  ctx.fillStyle = '#38bdf8';
  ctx.font = '600 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`L = ${L} m  •  A = ${A_mm2.toFixed(1)} mm²`, wireX, wireY - 12);
  ctx.fillStyle = '#34d399';
  ctx.fillText(`R = ${R.toFixed(3)} Ω   |   I = ${I.toFixed(2)} A`, wireX, wireY + wireH + 22);

  // Right: I-V Graph
  const gx = 415, gy = 266, gw = 265, gh = 198;
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy);
  ctx.stroke();

  ctx.fillStyle = '#cbd5e1'; ctx.font = '600 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('กราฟความสัมพันธ์ I – V (ความชัน = 1/R)', gx + 10, gy - gh - 12);
  ctx.fillText('V (โวลต์)', gx + gw - 48, gy + 24);
  ctx.fillText('I (A)', gx - 32, gy - gh + 8);

  const maxV = 24;
  const maxI = Math.max(2, (maxV / R) * 1.15);
  const yEnd = gy - Math.min(gh, ((maxV / R) / maxI) * gh);
  ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + gw, yEnd); ctx.stroke();

  const px = gx + (V / maxV) * gw;
  const py = gy - Math.min(gh, (I / maxI) * gh);
  ctx.strokeStyle = '#fbbf24'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(px, gy); ctx.lineTo(px, py); ctx.lineTo(gx, py);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#f87171';
  ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fde68a'; ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`(${V} V, ${I.toFixed(2)} A)`, Math.min(px + 8, 575), Math.max(py - 8, 76));

  reading.innerHTML = `
    <div>• ความต้านทานลวด (<var>R</var> = ρ${fracHTML('<var>L</var>', '<var>A</var>')}) = <span class="highlight">${R.toFixed(3)} Ω</span> &nbsp;|&nbsp; กระแสไฟฟ้า (<var>I</var> = ${fracHTML('<var>V</var>', '<var>R</var>')}) = <span class="highlight">${I.toFixed(2)} A</span> &nbsp;|&nbsp; กำลังไฟฟ้า (<var>P</var> = <var>IV</var>) = <span class="highlight">${P.toFixed(2)} W</span></div>
    <div class="sub">ความชันกราฟ I–V = 1/R = ${(1 / R).toFixed(3)} A/V • ลวดยาวขึ้น (L เพิ่ม) ⇒ R เพิ่ม กระแสลด • หน้าตัดใหญ่ขึ้น (A เพิ่ม) ⇒ R ลด กระแสเพิ่ม</div>
  `;
}

// ---------- MODE 2: EMF, INTERNAL RESISTANCE & MAX POWER ----------
function drawCurrentEmf(ctx, W, H, reading) {
  const E = parseFloat(document.getElementById('sliderEmfE').value);
  const ir = parseFloat(document.getElementById('sliderEmfIr').value);
  const R = parseFloat(document.getElementById('sliderEmfR').value);

  document.getElementById('lblEmfE').textContent = E.toFixed(0);
  document.getElementById('lblEmfIr').textContent = ir.toFixed(1);
  document.getElementById('lblEmfR').textContent = R.toFixed(1);

  const I = E / (R + ir);
  const Vterm = E - I * ir;
  const Pload = I * I * R;
  const Pmax = (E * E) / (4 * ir);
  const eff = (R / (R + ir)) * 100;

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('วงจรปิด: เซลล์ไฟฟ้า (ε, r) ต่อกับโหลด R', 26, 28);

  // Main circuit loop
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.4;
  ctx.strokeRect(52, 72, 265, 174);

  // Dashed battery box (top)
  ctx.save();
  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.6;
  ctx.strokeRect(98, 46, 174, 52);
  ctx.restore();
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(114, 56, 144, 30);

  // Battery plates
  ctx.strokeStyle = '#f87171'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(132, 55); ctx.lineTo(132, 87); ctx.stroke();
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(148, 61); ctx.lineTo(148, 81); ctx.stroke();

  // Internal resistor r
  ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2;
  ctx.fillRect(180, 59, 64, 24); ctx.strokeRect(180, 59, 64, 24);
  ctx.fillStyle = '#fde68a'; ctx.font = 'bold 11.5px sans-serif';
  ctx.fillText(`r=${ir.toFixed(1)}Ω`, 188, 75);
  ctx.fillStyle = '#fca5a5';
  ctx.fillText(`ε = ${E} V`, 108, 114);

  // External load R (bottom)
  ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.2;
  ctx.fillRect(138, 231, 94, 30); ctx.strokeRect(138, 231, 94, 30);
  ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 13px sans-serif';
  ctx.fillText(`R = ${R.toFixed(1)} Ω`, 154, 251);

  // Inside circuit info
  ctx.fillStyle = '#34d399'; ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`V_ขั้ว = ${Vterm.toFixed(2)} V`, 136, 148);
  ctx.fillStyle = '#f87171';
  ctx.fillText(`กระแส I = ${I.toFixed(2)} A ↻`, 128, 173);
  ctx.fillStyle = '#cbd5e1'; ctx.font = '12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`แรงดันตกในเซลล์ Ir = ${(I * ir).toFixed(2)} V`, 108, 198);

  // Right: P_load vs R graph
  const gx = 398, gy = 266, gw = 288, gh = 194;
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy);
  ctx.stroke();

  ctx.fillStyle = '#cbd5e1'; ctx.font = '600 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('กราฟกำลังที่โหลด P กับ R (สูงสุดเมื่อ R = r)', gx + 6, gy - gh - 12);
  ctx.fillText('R (Ω)', gx + gw - 32, gy + 24);
  ctx.fillText('P (W)', gx - 36, gy - gh + 8);

  const maxR = 15;
  const maxPlotP = Pmax * 1.18;
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const rVal = (i / 120) * maxR;
    const pVal = (E * E * rVal) / Math.pow(rVal + ir, 2);
    const px = gx + (rVal / maxR) * gw;
    const py = gy - (pVal / maxPlotP) * gh;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Peak marker R = r
  const peakX = gx + (ir / maxR) * gw;
  const peakY = gy - (Pmax / maxPlotP) * gh;
  ctx.strokeStyle = '#fbbf24'; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(peakX, gy); ctx.lineTo(peakX, peakY); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath(); ctx.arc(peakX, peakY, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText(`P_max=${Pmax.toFixed(1)}W (R=r)`, Math.min(peakX + 6, 545), peakY - 8);

  // Current operating point
  const curX = gx + (R / maxR) * gw;
  const curY = gy - (Pload / maxPlotP) * gh;
  ctx.fillStyle = '#f87171';
  ctx.beginPath(); ctx.arc(curX, curY, 6, 0, Math.PI * 2); ctx.fill();

  const isPeak = Math.abs(R - ir) < 0.05;
  reading.innerHTML = `
    <div>• กระแสวงจร <var>I</var> = ${fracHTML('ε', '<var>R</var> + <var>r</var>')} = <span class="highlight">${I.toFixed(2)} A</span> &nbsp;|&nbsp; ความต่างศักย์ขั้วเซลล์ <var>V</var><sub>ขั้ว</sub> = ε − <var>Ir</var> = <span class="highlight">${Vterm.toFixed(2)} V</span> &nbsp;|&nbsp; กำลังที่โหลด <var>P</var> = <span class="highlight">${Pload.toFixed(2)} W</span></div>
    <div class="sub">กำลังสูงสุดที่ส่งให้โหลดได้ (เมื่อ R = r = ${ir.toFixed(1)} Ω): P_max = ε²/(4r) = ${Pmax.toFixed(2)} W • ประสิทธิภาพส่งกำลัง = ${eff.toFixed(1)}% ${isPeak ? '★ กำลังอยู่ที่จุดกำลังสูงสุด (R = r)!' : ''}</div>
  `;
}

// ---------- MODE 3: SERIES & PARALLEL RESISTOR CIRCUITS ----------
function drawCurrentCircuit(ctx, W, H, reading) {
  const R1 = parseFloat(document.getElementById('sliderResR1').value);
  const R2 = parseFloat(document.getElementById('sliderResR2').value);
  const V = parseFloat(document.getElementById('sliderResV').value);

  document.getElementById('lblResR1').textContent = R1.toFixed(0);
  document.getElementById('lblResR2').textContent = R2.toFixed(0);
  document.getElementById('lblResV').textContent = V.toFixed(0);

  let Rtot, Itot, I1, I2, V1, V2, P1, P2, Ptot;
  if (resConnType === 'series') {
    Rtot = R1 + R2;
    Itot = V / Rtot;
    I1 = Itot; I2 = Itot;
    V1 = I1 * R1; V2 = I2 * R2;
  } else {
    Rtot = (R1 * R2) / (R1 + R2);
    Itot = V / Rtot;
    V1 = V; V2 = V;
    I1 = V / R1; I2 = V / R2;
  }
  P1 = V1 * I1; P2 = V2 * I2; Ptot = P1 + P2;

  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(resConnType === 'series' ? 'วงจรตัวต้านทานแบบอนุกรม (I เท่า • แบ่งแรงดัน)' : 'วงจรตัวต้านทานแบบขนาน (V เท่า • แบ่งกระแส)', 26, 28);

  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.4;
  if (resConnType === 'series') {
    ctx.strokeRect(56, 74, 320, 174);
    ctx.fillStyle = '#0f172a'; ctx.fillRect(42, 138, 28, 44);
    ctx.strokeStyle = '#f87171'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(42, 150); ctx.lineTo(70, 150); ctx.stroke();
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(48, 166); ctx.lineTo(64, 166); ctx.stroke();
    ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 12px sans-serif';
    ctx.fillText(V + ' V', 14, 164);

    const drawR = (x, y, label, val, pVal, col) => {
      const glow = Math.min(0.6, pVal / (Ptot + 0.01));
      ctx.fillStyle = `rgba(251,191,36,${0.15 + glow * 0.55})`;
      ctx.strokeStyle = col; ctx.lineWidth = 2.2;
      ctx.fillRect(x, y, 86, 32); ctx.strokeRect(x, y, 86, 32);
      ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 12px sans-serif';
      ctx.fillText(`${label} = ${val} Ω`, x + 12, y + 20);
    };
    drawR(102, 58, 'R₁', R1, P1, '#38bdf8');
    drawR(238, 58, 'R₂', R2, P2, '#fbbf24');

    ctx.fillStyle = '#38bdf8'; ctx.font = '12px sans-serif';
    ctx.fillText(`V₁=${V1.toFixed(1)}V | P₁=${P1.toFixed(1)}W`, 92, 114);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(`V₂=${V2.toFixed(1)}V | P₂=${P2.toFixed(1)}W`, 228, 114);
    ctx.fillStyle = '#34d399'; ctx.font = 'bold 13px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`I = ${Itot.toFixed(2)} A (เท่ากันตลอดวงจร)`, 124, 226);
  } else {
    ctx.beginPath();
    ctx.moveTo(60, 76); ctx.lineTo(352, 76);
    ctx.moveTo(60, 246); ctx.lineTo(352, 246);
    ctx.moveTo(60, 76); ctx.lineTo(60, 246);
    ctx.moveTo(214, 76); ctx.lineTo(214, 246);
    ctx.moveTo(352, 76); ctx.lineTo(352, 246);
    ctx.stroke();

    ctx.fillStyle = '#0f172a'; ctx.fillRect(46, 138, 28, 44);
    ctx.strokeStyle = '#f87171'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(46, 150); ctx.lineTo(74, 150); ctx.stroke();
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(52, 166); ctx.lineTo(68, 166); ctx.stroke();
    ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 12px sans-serif';
    ctx.fillText(V + ' V', 14, 164);

    const drawVertR = (cx, label, val, iVal, pVal, col) => {
      const glow = Math.min(0.6, pVal / (Ptot + 0.01));
      ctx.fillStyle = `rgba(251,191,36,${0.15 + glow * 0.55})`;
      ctx.strokeStyle = col; ctx.lineWidth = 2.2;
      ctx.fillRect(cx - 32, 122, 64, 72); ctx.strokeRect(cx - 32, 122, 64, 72);
      ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 12px sans-serif';
      ctx.fillText(`${label}=${val}Ω`, cx - 24, 154);
      ctx.fillStyle = col; ctx.font = '11px sans-serif';
      ctx.fillText(`I=${iVal.toFixed(2)}A`, cx - 24, 174);
      ctx.fillText(`P=${pVal.toFixed(1)}W`, cx - 24, 212);
    };
    drawVertR(214, 'R₁', R1, I1, P1, '#38bdf8');
    drawVertR(352, 'R₂', R2, I2, P2, '#fbbf24');
    ctx.fillStyle = '#34d399'; ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`I_รวม = ${Itot.toFixed(2)} A`, 86, 65);
  }

  // Right: Power comparison bar chart
  const bx = 435, by = 252, bw = 245, bh = 175;
  ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 12.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('เทียบกำลังไฟฟ้า (ความสว่าง / ความร้อน)', bx, 56);
  ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + bw, by); ctx.stroke();

  const maxP = Math.max(P1, P2, 1);
  const h1 = (P1 / maxP) * (bh - 36);
  const h2 = (P2 / maxP) * (bh - 36);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(bx + 36, by - h1, 56, h1);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(bx + 138, by - h2, 56, h2);

  ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText(P1.toFixed(1) + ' W', bx + 42, by - h1 - 8);
  ctx.fillText(P2.toFixed(1) + ' W', bx + 144, by - h2 - 8);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillText('P₁ (R₁)', bx + 44, by + 20);
  ctx.fillText('P₂ (R₂)', bx + 146, by + 20);

  const brighter = P1 > P2 ? 'R₁ ใช้กำลังมากกว่า (สว่าง/ร้อนกว่า)' : (P2 > P1 ? 'R₂ ใช้กำลังมากกว่า (สว่าง/ร้อนกว่า)' : 'R₁ และ R₂ ใช้กำลังเท่ากัน');
  const rFormula = resConnType === 'series' ? '<var>R</var>₁ + <var>R</var>₂' : fracHTML('<var>R</var>₁<var>R</var>₂', '<var>R</var>₁ + <var>R</var>₂');
  reading.innerHTML = `
    <div>• ความต้านทานรวม (<var>R</var><sub>รวม</sub> = ${rFormula}) = <span class="highlight">${Rtot.toFixed(2)} Ω</span> &nbsp;|&nbsp; กระแสรวม <var>I</var><sub>รวม</sub> = <span class="highlight">${Itot.toFixed(2)} A</span> &nbsp;|&nbsp; กำลังรวม <var>P</var><sub>รวม</sub> = <span class="highlight">${Ptot.toFixed(2)} W</span></div>
    <div class="sub">R₁: V₁ = ${V1.toFixed(2)} V, I₁ = ${I1.toFixed(2)} A, P₁ = ${P1.toFixed(2)} W  |  R₂: V₂ = ${V2.toFixed(2)} V, I₂ = ${I2.toFixed(2)} A, P₂ = ${P2.toFixed(2)} W  •  ${brighter}</div>
  `;
}

// ---------- MODE 4: AMMETER & VOLTMETER CONVERSION ----------
function drawCurrentMeter(ctx, W, H, reading) {
  const Ig_mA = parseFloat(document.getElementById('sliderMetIg').value);
  const Rg = parseFloat(document.getElementById('sliderMetRg').value);
  const rawTarget = parseFloat(document.getElementById('sliderMetTarget').value);
  const Ig = Ig_mA / 1000;
  const Vg = Ig * Rg;

  document.getElementById('lblMetIg').textContent = Ig_mA.toFixed(0);
  document.getElementById('lblMetRg').textContent = Rg.toFixed(0);

  if (meterConvMode === 'ammeter') {
    const Imax = rawTarget * 0.5;
    document.getElementById('lblMetTarget').textContent = Imax.toFixed(1);
    const Is = Math.max(0.0001, Imax - Ig);
    const Rs = (Ig * Rg) / Is;
    const Rtot = (Rg * Rs) / (Rg + Rs);

    ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('ดัดแปลงแกลแวนอมิเตอร์เป็นแอมมิเตอร์ (ต่อชันต์ R_s ขนาน)', 26, 28);

    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(42, 165); ctx.lineTo(135, 165);
    ctx.moveTo(135, 105); ctx.lineTo(135, 225);
    ctx.moveTo(135, 105); ctx.lineTo(365, 105);
    ctx.moveTo(135, 225); ctx.lineTo(365, 225);
    ctx.moveTo(365, 105); ctx.lineTo(365, 225);
    ctx.moveTo(365, 165); ctx.lineTo(442, 165);
    ctx.stroke();

    // Galvanometer G
    ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(250, 105, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 18px sans-serif';
    ctx.fillText('G', 243, 111);
    ctx.font = '12px sans-serif';
    ctx.fillText(`I_g = ${Ig_mA} mA, R_g = ${Rg} Ω`, 186, 66);

    // Shunt Rs
    ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.6;
    ctx.fillRect(190, 207, 120, 36); ctx.strokeRect(190, 207, 120, 36);
    ctx.fillStyle = '#34d399'; ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`R_s = ${Rs.toFixed(3)} Ω`, 200, 230);
    ctx.font = '12px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`กระแสผ่านชันต์ I_s = ${Is.toFixed(3)} A`, 175, 268);

    ctx.fillStyle = '#f87171'; ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`I_max = ${Imax.toFixed(1)} A →`, 24, 150);

    drawMeterDial(ctx, 575, 185, 84, 'AMMETER', `0 – ${Imax.toFixed(1)} A`, '#34d399');

    reading.innerHTML = `
      <div>• ตัวต้านทานชันต์ที่ต้องต่อขนาน (<var>R</var><sub>s</sub> = ${fracHTML('<var>I</var><sub>g</sub><var>R</var><sub>g</sub>', '<var>I</var> − <var>I</var><sub>g</sub>')}) = <span class="highlight">${Rs.toFixed(4)} Ω</span> &nbsp;|&nbsp; ความต้านทานรวมแอมมิเตอร์ = <span class="highlight">${Rtot.toFixed(4)} Ω</span></div>
      <div class="sub">แรงดันเต็มสเกลของ G: V_g = ${Vg.toFixed(2)} V • กระแสส่วนเกิน ${((Is / Imax) * 100).toFixed(1)}% ถูกเบี่ยงผ่านชันต์ R_s เพื่อไม่ให้ขดลวด G เสียหาย</div>
    `;
  } else {
    const Vmax = rawTarget;
    document.getElementById('lblMetTarget').textContent = Vmax.toFixed(0);
    const Rm = Math.max(0, (Vmax / Ig) - Rg);
    const Rtot = Rm + Rg;

    ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText('ดัดแปลงแกลแวนอมิเตอร์เป็นโวลต์มิเตอร์ (ต่อมัลติพลายเออร์ R_m อนุกรม)', 26, 28);

    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(42, 165); ctx.lineTo(442, 165); ctx.stroke();

    // Galvanometer G
    ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(162, 165, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 18px sans-serif';
    ctx.fillText('G', 155, 171);
    ctx.font = '12px sans-serif';
    ctx.fillText(`V_g = ${Vg.toFixed(2)} V`, 128, 126);

    // Multiplier Rm
    ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.6;
    ctx.fillRect(262, 147, 132, 36); ctx.strokeRect(262, 147, 132, 36);
    ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`R_m = ${Rm.toFixed(0)} Ω`, 280, 170);
    ctx.font = '12px sans-serif';
    ctx.fillText(`V_m = ${(Vmax - Vg).toFixed(2)} V`, 284, 126);

    ctx.fillStyle = '#f87171'; ctx.font = 'bold 13px "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(`← วัดความต่างศักย์รวม V_max = ${Vmax.toFixed(0)} V →`, 112, 232);

    drawMeterDial(ctx, 575, 185, 84, 'VOLTMETER', `0 – ${Vmax.toFixed(0)} V`, '#fbbf24');

    reading.innerHTML = `
      <div>• ตัวต้านทานมัลติพลายเออร์ที่ต้องต่ออนุกรม (<var>R</var><sub>m</sub> = ${fracHTML('<var>V</var>', '<var>I</var><sub>g</sub>')} − <var>R</var><sub>g</sub>) = <span class="highlight">${Rm.toFixed(1)} Ω</span> &nbsp;|&nbsp; ความต้านทานรวมโวลต์มิเตอร์ = <span class="highlight">${Rtot.toFixed(1)} Ω</span></div>
      <div class="sub">โวลต์มิเตอร์ที่ดีต้องมีความต้านทานสูงมาก เพื่อไม่ให้ดึงกระแสออกจากจุดที่กำลังวัดคร่อม</div>
    `;
  }
}

function drawMeterDial(ctx, cx, cy, r, title, rangeText, accent) {
  ctx.save();
  const bx = cx - r - 12, by = cy - r - 24, bw = (r + 12) * 2, bh = r + 66, rad = 12;
  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(bx + rad, by);
  ctx.lineTo(bx + bw - rad, by);
  ctx.quadraticCurveTo(bx + bw, by, bx + bw, by + rad);
  ctx.lineTo(bx + bw, by + bh - rad);
  ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw - rad, by + bh);
  ctx.lineTo(bx + rad, by + bh);
  ctx.quadraticCurveTo(bx, by + bh, bx, by + bh - rad);
  ctx.lineTo(bx, by + rad);
  ctx.quadraticCurveTo(bx, by, bx + rad, by);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Semicircle arc
  ctx.strokeStyle = accent; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 14, Math.PI, 0);
  ctx.stroke();

  // Ticks
  for (let i = 0; i <= 10; i++) {
    const ang = Math.PI + (i / 10) * Math.PI;
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = i % 5 === 0 ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * (r - 22), cy + Math.sin(ang) * (r - 22));
    ctx.lineTo(cx + Math.cos(ang) * (r - 12), cy + Math.sin(ang) * (r - 12));
    ctx.stroke();
  }

  // Needle at 75% deflection
  const needleAng = Math.PI + 0.75 * Math.PI;
  ctx.strokeStyle = '#f87171'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(needleAng) * (r - 24), cy + Math.sin(needleAng) * (r - 24));
  ctx.stroke();
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(title, cx, cy - r - 4);
  ctx.fillStyle = accent; ctx.font = 'bold 13px sans-serif';
  ctx.fillText(rangeText, cx, cy + 26);
  ctx.restore();
}
