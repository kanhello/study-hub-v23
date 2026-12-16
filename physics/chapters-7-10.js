// ==================== CH 7: 6 STANDARD CURVILINEAR DIAGRAMS ====================
function buildCh7Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c7Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c7Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c7Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c7Slate" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#475569"/></marker>
      <marker id="c7Amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#b45309"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'blue',
      title: 'โพรเจกไทล์พื้นราบ (ยิงทำมุม θ ตกระดับเดิม)',
      svg: `
        <line x1="25" y1="162" x2="335" y2="162" stroke="#475569" stroke-width="2.2"/>
        <path d="M 55 162 Q 180 -10 305 162" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-dasharray="5 3"/>
        <line x1="55" y1="162" x2="112" y2="108" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c7Red)"/>
        <text x="90" y="106" font-size="11.5" font-weight="700" fill="#dc2626">u</text>
        <line x1="55" y1="162" x2="112" y2="162" stroke="#1d4ed8" stroke-width="2" marker-end="url(#c7Blue)"/>
        <text x="92" y="177" font-size="10.5" font-weight="700" fill="#1d4ed8">u cosθ</text>
        <line x1="55" y1="162" x2="55" y2="112" stroke="#0f766e" stroke-width="2" marker-end="url(#c7Green)"/>
        <text x="48" y="128" text-anchor="end" font-size="10.5" font-weight="700" fill="#0f766e">u sinθ</text>
        <circle cx="180" cy="76" r="5" fill="#1d4ed8"/>
        <line x1="180" y1="76" x2="232" y2="76" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#c7Blue)"/>
        <text x="180" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">v_y = 0, v = u cosθ</text>
        <line x1="180" y1="76" x2="180" y2="162" stroke="#b45309" stroke-width="1.5" stroke-dasharray="3 2"/>
        <text x="186" y="125" font-size="11" font-weight="700" fill="#b45309">H_max</text>
        <text x="180" y="180" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">พิสัย R</text>
      `,
      eq: `<span class="eq-line"><var>H</var><sub>max</sub> = <span style="color:#38bdf8;">${fracHTML('<var>u</var>² sin²θ', '2<var>g</var>')}</span> &nbsp;|&nbsp; <var>R</var> = <span style="color:#38bdf8;">${fracHTML('<var>u</var>² sin2θ', '<var>g</var>')}</span></span><span class="eq-line">เวลารวม: &nbsp;<var>T</var> = ${fracHTML('2<var>u</var> sinθ', '<var>g</var>')} &nbsp;|&nbsp; ${fracHTML('<var>H</var><sub>max</sub>', '<var>R</var>')} = ${fracHTML('tanθ', '4')}</span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'blue',
      title: 'โพรเจกไทล์ยิงแนวระดับจากหน้าผาสูง h (θ = 0°)',
      svg: `
        <rect x="28" y="62" width="68" height="104" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
        <line x1="96" y1="166" x2="335" y2="166" stroke="#475569" stroke-width="2.2"/>
        <circle cx="96" cy="54" r="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="104" y1="54" x2="162" y2="54" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c7Red)"/>
        <text x="136" y="45" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">u (u_y = 0)</text>
        <path d="M 96 54 Q 210 58 282 166" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-dasharray="5 3"/>
        <text x="64" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">h</text>
        <line x1="96" y1="178" x2="282" y2="178" stroke="#0f766e" stroke-width="1.8"/>
        <text x="190" y="191" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">s_x = u · t</text>
      `,
      eq: `<span class="eq-line"><var>t</var> = <span style="color:#38bdf8;">${sqrtHTML(fracHTML('2<var>h</var>', '<var>g</var>'))}</span> &nbsp;|&nbsp; <var>s</var><sub>x</sub> = <span style="color:#fbbf24;"><var>u</var>${sqrtHTML(fracHTML('2<var>h</var>', '<var>g</var>'))}</span></span><span class="eq-line">ความเร็วกระทบพื้น: &nbsp;<var>v</var> = ${sqrtHTML('<var>u</var>² + 2<var>gh</var>')}</span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'green',
      title: 'ลูกตุ้มกรวย (Conical Pendulum: แกว่งวงกลมแนวราบ)',
      svg: `
        <line x1="115" y1="18" x2="245" y2="18" stroke="#334155" stroke-width="3.5"/>
        <line x1="180" y1="18" x2="180" y2="150" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
        <ellipse cx="180" cy="142" rx="76" ry="20" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
        <line x1="180" y1="18" x2="256" y2="142" stroke="#dc2626" stroke-width="2.4"/>
        <text x="191" y="54" font-size="11" font-weight="700">θ</text>
        <text x="230" y="76" font-size="11.5" font-weight="700" fill="#dc2626">T</text>
        <circle cx="256" cy="142" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="256" y1="142" x2="202" y2="142" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#c7Blue)"/>
        <text x="225" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">T sinθ</text>
        <line x1="256" y1="142" x2="256" y2="95" stroke="#0f766e" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#c7Green)"/>
        <text x="263" y="102" font-size="10.5" font-weight="700" fill="#0f766e">T cosθ</text>
        <line x1="256" y1="152" x2="256" y2="188" stroke="#475569" stroke-width="2" marker-end="url(#c7Slate)"/>
        <text x="264" y="185" font-size="10.5" font-weight="700">mg</text>
      `,
      eq: `<span class="eq-line"><var>T</var> cosθ = <var>mg</var> &nbsp;|&nbsp; <var>T</var> sinθ = ${fracHTML('<var>mv</var>²', '<var>R</var>')}</span><span class="eq-line">สูตรลัด: &nbsp;<span style="color:#38bdf8;">tanθ = ${fracHTML('<var>v</var>²', '<var>gR</var>')} = ${fracHTML('ω²<var>R</var>', '<var>g</var>')}</span> &nbsp;(<var>R</var> = <var>L</var> sinθ)</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'green',
      title: 'รถเลี้ยวโค้งบนถนนยกโค้งลื่นทำมุม θ (Banked Curve)',
      svg: `
        <polygon points="55,165 305,165 305,78" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
        <text x="122" y="159" font-size="11" font-weight="700">θ</text>
        <g transform="translate(195,116) rotate(-19.2)">
          <rect x="-24" y="-26" width="48" height="26" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
          <text x="0" y="-9" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">m</text>
        </g>
        <line x1="190" y1="102" x2="164" y2="28" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c7Red)"/>
        <text x="155" y="34" text-anchor="end" font-size="11.5" font-weight="700" fill="#dc2626">N</text>
        <line x1="190" y1="102" x2="190" y2="34" stroke="#0f766e" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#c7Green)"/>
        <text x="197" y="42" font-size="10.5" font-weight="700" fill="#0f766e">N cosθ</text>
        <line x1="190" y1="102" x2="122" y2="102" stroke="#1d4ed8" stroke-width="2.2" stroke-dasharray="4 2" marker-end="url(#c7Blue)"/>
        <text x="115" y="96" text-anchor="end" font-size="10.5" font-weight="700" fill="#1d4ed8">N sinθ (F_c)</text>
        <line x1="190" y1="112" x2="190" y2="160" stroke="#475569" stroke-width="2" marker-end="url(#c7Slate)"/>
        <text x="198" y="154" font-size="10.5" font-weight="700">mg</text>
      `,
      eq: `<span class="eq-line"><var>N</var> cosθ = <var>mg</var> &nbsp;|&nbsp; <var>N</var> sinθ = ${fracHTML('<var>mv</var>²', '<var>R</var>')}</span><span class="eq-line">ความเร็วพอดีโค้ง: &nbsp;<span style="color:#38bdf8;">tanθ = ${fracHTML('<var>v</var>²', '<var>gR</var>')}</span> &nbsp;⇒&nbsp; <span style="color:#fbbf24;"><var>v</var> = ${sqrtHTML('<var>gR</var> tanθ')}</span></span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: '',
      title: 'การแกว่งวงกลมในแนวดิ่ง (จุดบนสุด vs จุดล่างสุด)',
      svg: `
        <circle cx="180" cy="98" r="64" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/>
        <circle cx="180" cy="98" r="3.5" fill="#0f172a"/>
        <circle cx="180" cy="34" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <line x1="180" y1="44" x2="180" y2="78" stroke="#dc2626" stroke-width="2.2" marker-end="url(#c7Red)"/>
        <text x="190" y="64" font-size="10.5" font-weight="700" fill="#dc2626">T_บน + mg</text>
        <circle cx="180" cy="162" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="180" y1="152" x2="180" y2="116" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#c7Blue)"/>
        <text x="190" y="132" font-size="10.5" font-weight="700" fill="#1d4ed8">T_ล่าง</text>
        <line x1="180" y1="172" x2="180" y2="194" stroke="#475569" stroke-width="2" marker-end="url(#c7Slate)"/>
        <text x="190" y="191" font-size="10.5" font-weight="700">mg</text>
        <text x="108" y="102" text-anchor="end" font-size="11" font-weight="700" fill="#475569">รัศมี R</text>
      `,
      eq: `<span class="eq-line">บนสุด: <var>T</var><sub>บน</sub> + <var>mg</var> = ${fracHTML('<var>mv</var>²', '<var>R</var>')} &nbsp;|&nbsp; ล่างสุด: <var>T</var><sub>ล่าง</sub> − <var>mg</var> = ${fracHTML('<var>mv</var>²', '<var>R</var>')}</span><span class="eq-line">ความเร็วต่ำสุดที่จุดบน (<var>T</var><sub>บน</sub> = 0): &nbsp;<span style="color:#38bdf8;"><var>v</var><sub>min</sub> = ${sqrtHTML('<var>gR</var>')}</span></span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: '',
      title: 'การโคจรของดาวเทียมรอบดาวเคราะห์ (F_g = F_c)',
      svg: `
        <circle cx="180" cy="98" r="68" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
        <circle cx="180" cy="98" r="24" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>
        <text x="180" y="103" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">M</text>
        <circle cx="248" cy="98" r="9" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
        <text x="266" y="102" font-size="11.5" font-weight="700" fill="#0f766e">m</text>
        <line x1="239" y1="98" x2="210" y2="98" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c7Red)"/>
        <text x="224" y="89" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">F_g</text>
        <line x1="248" y1="89" x2="248" y2="44" stroke="#0f766e" stroke-width="2.2" marker-end="url(#c7Green)"/>
        <text x="256" y="55" font-size="11.5" font-weight="700" fill="#0f766e">v</text>
        <line x1="180" y1="98" x2="128" y2="54" stroke="#475569" stroke-width="1.4" stroke-dasharray="3 2"/>
        <text x="148" y="66" font-size="11" font-weight="700" fill="#475569">r</text>
      `,
      eq: `<span class="eq-line">${fracHTML('<var>GMm</var>', '<var>r</var>²')} = ${fracHTML('<var>mv</var>²', '<var>r</var>')} &nbsp;⇒&nbsp; <span style="color:#38bdf8;"><var>v</var> = ${sqrtHTML(fracHTML('<var>GM</var>', '<var>r</var>'))}</span></span><span class="eq-line">กฎเคปเลอร์ข้อ 3: &nbsp;<span style="color:#fbbf24;">${fracHTML('<var>T</var>²', '<var>r</var>³')} = ${fracHTML('4π²', '<var>GM</var>')} = ค่าคงตัว</span></span>`
    }
  ];

  document.getElementById('ch7CasesGrid').innerHTML = cases.map(c => `
    <div class="decomp-card">
      <h5><span class="pill ${c.badgeClass}">${c.badge}</span> ${c.title}</h5>
      <div class="decomp-svg-wrap">
        <svg viewBox="0 0 360 198" width="100%" height="auto">${markerDefs}${c.svg}</svg>
      </div>
      <div class="decomp-eq">${c.eq}</div>
    </div>
  `).join('');
}

// ==================== CH 7: INTERACTIVE PROJECTILE MOTION SIMULATOR ====================
let projAnimId = null;
let projPlaying = false;
let projTimeFrac = 0; // 0 to 1

function computeProjPhysics() {
  const u = parseFloat(document.getElementById('sliderProjU').value);
  const angleDeg = parseFloat(document.getElementById('sliderProjAngle').value);
  const h0 = parseFloat(document.getElementById('sliderProjH0').value);
  const g = 10;

  document.getElementById('lblProjU').textContent = u;
  document.getElementById('lblProjAngle').textContent = angleDeg;
  document.getElementById('lblProjH0').textContent = h0;

  const rad = (angleDeg * Math.PI) / 180;
  const ux = u * Math.cos(rad);
  const uy = u * Math.sin(rad);

  const tTotal = (uy + Math.sqrt(uy * uy + 2 * g * h0)) / g;
  const tPeak = uy > 0 ? uy / g : 0;
  const hMax = h0 + (uy > 0 ? (uy * uy) / (2 * g) : 0);
  const range = ux * tTotal;
  const xPeak = ux * tPeak;

  return { u, angleDeg, h0, g, ux, uy, tTotal, tPeak, hMax, range, xPeak };
}

function setProjPreset(u, angleDeg, h0) {
  stopProjPlay();
  document.getElementById('sliderProjU').value = u;
  document.getElementById('sliderProjAngle').value = angleDeg;
  document.getElementById('sliderProjH0').value = h0;
  projTimeFrac = 0;
  document.getElementById('sliderProjT').value = 0;
  drawProjectileCanvas();
}

function onProjParamChange() {
  stopProjPlay();
  projTimeFrac = 0;
  document.getElementById('sliderProjT').value = 0;
  drawProjectileCanvas();
}

function onProjTimeSlider() {
  stopProjPlay();
  projTimeFrac = parseFloat(document.getElementById('sliderProjT').value) / 100;
  drawProjectileCanvas();
}

function resetProjSim() {
  stopProjPlay();
  projTimeFrac = 0;
  document.getElementById('sliderProjT').value = 0;
  drawProjectileCanvas();
}

function stopProjPlay() {
  projPlaying = false;
  if (projAnimId) cancelAnimationFrame(projAnimId);
  projAnimId = null;
  const btn = document.getElementById('btnProjPlay');
  if (btn) btn.textContent = '▶ ยิงวัตถุ';
}

function toggleProjPlay() {
  if (projPlaying) {
    stopProjPlay();
    return;
  }
  if (projTimeFrac >= 0.995) {
    projTimeFrac = 0;
  }
  projPlaying = true;
  document.getElementById('btnProjPlay').textContent = '⏸ หยุดชั่วคราว';
  stepProjAnim();
}

function stepProjAnim() {
  if (!projPlaying) return;
  projTimeFrac += 0.011;
  if (projTimeFrac >= 1) {
    projTimeFrac = 1;
    document.getElementById('sliderProjT').value = 100;
    drawProjectileCanvas();
    stopProjPlay();
    return;
  }
  document.getElementById('sliderProjT').value = Math.round(projTimeFrac * 100);
  drawProjectileCanvas();
  projAnimId = requestAnimationFrame(stepProjAnim);
}

function drawProjectileCanvas() {
  const canvas = document.getElementById('projectileCanvas');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const W = 720, H = 270;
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

  const p = computeProjPhysics();
  const padL = 56, padR = 26, padT = 26, padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const groundY = H - padB;

  // 1:1 true-angle aspect ratio scaling
  const worldMaxX = Math.max(40, p.range * 1.16);
  const worldMaxY = Math.max(18, p.hMax * 1.24);
  const scale = Math.min(plotW / worldMaxX, plotH / worldMaxY);

  const toX = wx => padL + wx * scale;
  const toY = wy => groundY - wy * scale;

  // Subtle grid lines
  const gridStep = worldMaxX > 120 ? 20 : (worldMaxX > 60 ? 10 : 5);
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = '#64748b';
  for (let gx = 0; gx * scale <= plotW; gx += gridStep) {
    const px = toX(gx);
    ctx.beginPath();
    ctx.moveTo(px, padT);
    ctx.lineTo(px, groundY);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillText(gx + 'm', px, groundY + 15);
  }
  for (let gy = gridStep; gy * scale <= plotH; gy += gridStep) {
    const py = toY(gy);
    ctx.beginPath();
    ctx.moveTo(padL, py);
    ctx.lineTo(W - padR, py);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText(gy + 'm', padL - 7, py + 3);
  }

  // Ground & Y axis
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(padL, padT);
  ctx.lineTo(padL, groundY);
  ctx.lineTo(W - padR, groundY);
  ctx.stroke();

  // Platform / cliff if h0 > 0
  if (p.h0 > 0) {
    const topPlatY = toY(p.h0);
    ctx.fillStyle = '#cbd5e1';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.6;
    ctx.fillRect(padL - 28, topPlatY, 28, groundY - topPlatY);
    ctx.strokeRect(padL - 28, topPlatY, 28, groundY - topPlatY);
  }

  // Full parabolic path (dashed)
  ctx.save();
  ctx.strokeStyle = '#93c5fd';
  ctx.lineWidth = 2.2;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  const steps = 90;
  for (let i = 0; i <= steps; i++) {
    const ti = (i / steps) * p.tTotal;
    const wx = p.ux * ti;
    const wy = Math.max(0, p.h0 + p.uy * ti - 0.5 * p.g * ti * ti);
    const px = toX(wx);
    const py = toY(wy);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();

  // Peak marker
  if (p.uy > 0.1) {
    const pkX = toX(p.xPeak);
    const pkY = toY(p.hMax);
    ctx.save();
    ctx.strokeStyle = '#f59e0b';
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(pkX, pkY);
    ctx.lineTo(pkX, groundY);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#b45309';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`H_max=${p.hMax.toFixed(1)}m`, pkX, Math.max(padT + 10, pkY - 10));
  }

  // Current time t & position
  const tCur = projTimeFrac * p.tTotal;
  document.getElementById('lblProjT').textContent = tCur.toFixed(2);

  const xCur = p.ux * tCur;
  const yCur = Math.max(0, p.h0 + p.uy * tCur - 0.5 * p.g * tCur * tCur);
  const vxCur = p.ux;
  const vyCur = p.uy - p.g * tCur;
  const vCur = Math.sqrt(vxCur * vxCur + vyCur * vyCur);

  // Solid traveled trail
  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  const trailSteps = Math.max(1, Math.round(projTimeFrac * steps));
  for (let i = 0; i <= trailSteps; i++) {
    const ti = (i / steps) * p.tTotal;
    if (ti > tCur) break;
    const wx = p.ux * ti;
    const wy = Math.max(0, p.h0 + p.uy * ti - 0.5 * p.g * ti * ti);
    if (i === 0) ctx.moveTo(toX(wx), toY(wy));
    else ctx.lineTo(toX(wx), toY(wy));
  }
  ctx.lineTo(toX(xCur), toY(yCur));
  ctx.stroke();

  const bx = toX(xCur);
  const by = toY(yCur);

  // Velocity component vectors at current ball position
  const vVecScale = 1.55;
  drawArrowOnCanvas(ctx, bx, by, bx + vxCur * vVecScale, by, '#1d4ed8', '');
  drawArrowOnCanvas(ctx, bx, by, bx, by - vyCur * vVecScale, '#0f766e', '');
  drawArrowOnCanvas(ctx, bx, by, bx + vxCur * vVecScale, by - vyCur * vVecScale, '#dc2626', '');

  // Ball
  ctx.fillStyle = '#ef4444';
  ctx.strokeStyle = '#7f1d1d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Legend top-right
  ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#1d4ed8';
  ctx.fillText(`— v_x = ${vxCur.toFixed(1)} m/s`, W - 18, 22);
  ctx.fillStyle = '#0f766e';
  ctx.fillText(`— v_y = ${vyCur.toFixed(1)} m/s`, W - 18, 38);
  ctx.fillStyle = '#dc2626';
  ctx.fillText(`— v รวม = ${vCur.toFixed(1)} m/s`, W - 18, 54);

  ctx.restore();

  document.getElementById('projectileReading').innerHTML = `
    <div>
      • ความเร็วต้นแยกแกน: <strong>u<sub>x</sub> = u cosθ</strong> = <span class="highlight">${p.ux.toFixed(2)} m/s</span> &nbsp;|&nbsp;
      <strong>u<sub>y</sub> = u sinθ</strong> = <span class="highlight">${p.uy.toFixed(2)} m/s</span>
    </div>
    <div style="margin-top:4px;">
      • ตลอดวิถีโค้ง: เวลารวม <strong>T</strong> = <strong>${p.tTotal.toFixed(2)} s</strong> &nbsp;|&nbsp;
      ความสูงสูงสุด <strong>H<sub>max</sub></strong> = <span class="highlight">${p.hMax.toFixed(2)} m</span> &nbsp;|&nbsp;
      ระยะตกไกลแนวราบ <strong>R</strong> = <span class="highlight">${p.range.toFixed(2)} m</span>
    </div>
    <div style="margin-top:4px;">
      • ณ เวลา <strong>t = ${tCur.toFixed(2)} s</strong>: พิกัด (<strong>x</strong> = ${xCur.toFixed(2)} m, <strong>y</strong> = ${yCur.toFixed(2)} m) &nbsp;|&nbsp;
      ความเร็ว <strong>v<sub>x</sub></strong> = ${vxCur.toFixed(2)} m/s , <strong>v<sub>y</sub></strong> = ${vyCur.toFixed(2)} m/s , <strong>v</strong> = <span class="highlight">${vCur.toFixed(2)} m/s</span>
    </div>
  `;
}

// ==================== CH 8: 6 STANDARD SHM DIAGRAMS ====================
function buildCh8Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c8Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c8Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c8Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c8Slate" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#475569"/></marker>
      <marker id="c8Amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#b45309"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'blue',
      title: 'เงาของวงกลมอ้างอิง (Reference Circle → SHM)',
      svg: `
        <circle cx="180" cy="82" r="56" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="108" y1="82" x2="252" y2="82" stroke="#cbd5e1" stroke-width="1.3"/>
        <line x1="180" y1="18" x2="180" y2="178" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="3 3"/>
        <line x1="180" y1="82" x2="218" y2="41" stroke="#1d4ed8" stroke-width="2.2"/>
        <circle cx="218" cy="41" r="6" fill="#dc2626"/>
        <text x="196" y="75" font-size="11" font-weight="700" fill="#1e3a8a">θ = ωt</text>
        <text x="206" y="55" font-size="11" font-weight="700" fill="#1d4ed8">A</text>
        <line x1="218" y1="47" x2="218" y2="162" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 3"/>
        <line x1="110" y1="165" x2="250" y2="165" stroke="#475569" stroke-width="2.4"/>
        <circle cx="218" cy="165" r="7" fill="#1d4ed8"/>
        <text x="124" y="183" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">−A</text>
        <text x="180" y="183" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">0</text>
        <text x="236" y="183" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">+A</text>
        <text x="200" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">x</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;"><var>x</var> = <var>A</var> cos(ω<var>t</var>)</span> &nbsp;|&nbsp; <var>v</var> = −ω<var>A</var> sin(ω<var>t</var>)</span><span class="eq-line">ความเร่ง: &nbsp;<span style="color:#fbbf24;"><var>a</var> = −ω²<var>A</var> cos(ω<var>t</var>) = −ω²<var>x</var></span></span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'blue',
      title: 'เปรียบเทียบจุดสมดุล (x = 0) กับจุดปลายสุด (x = ±A)',
      svg: `
        <line x1="35" y1="126" x2="325" y2="126" stroke="#475569" stroke-width="2.2"/>
        <line x1="180" y1="26" x2="180" y2="152" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="4 3"/>
        <rect x="48" y="92" width="38" height="34" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="67" y="113" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">−A</text>
        <line x1="86" y1="109" x2="132" y2="109" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c8Red)"/>
        <text x="67" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">v = 0</text>
        <text x="67" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">a_max, Eₚ max</text>

        <rect x="161" y="92" width="38" height="34" rx="5" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
        <text x="180" y="113" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">0</text>
        <text x="180" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">v_max = ωA</text>
        <text x="180" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">a = 0, Eₖ max</text>

        <rect x="274" y="92" width="38" height="34" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="293" y="113" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">+A</text>
        <line x1="274" y1="109" x2="228" y2="109" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c8Red)"/>
        <text x="293" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">v = 0</text>
        <text x="293" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">a_max, Eₚ max</text>
        <text x="180" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">แรงดึงกลับ F และความเร่ง a พุ่งเข้าหาจุดสมดุล (x = 0) เสมอ</text>
      `,
      eq: `<span class="eq-line">สมดุล (<var>x</var>=0): <span style="color:#38bdf8;"><var>v</var><sub>max</sub> = ω<var>A</var></span> , <var>a</var> = 0</span><span class="eq-line">จุดปลาย (<var>x</var>=±<var>A</var>): <var>v</var> = 0 , <span style="color:#fbbf24;"><var>a</var><sub>max</sub> = ω²<var>A</var></span></span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'green',
      title: 'มวลติดปลายสปริงแนวราบ & แนวดิ่ง (คาบเท่ากัน!)',
      svg: `
        <rect x="24" y="62" width="12" height="72" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>
        <line x1="24" y1="134" x2="188" y2="134" stroke="#475569" stroke-width="2"/>
        <polyline points="36,112 46,100 58,124 70,100 82,124 94,100 106,112 114,112" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
        <rect x="114" y="92" width="42" height="42" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="135" y="117" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">m</text>
        <text x="105" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">สปริงแนวราบ</text>

        <line x1="212" y1="24" x2="212" y2="176" stroke="#cbd5e1" stroke-width="1.5"/>
        <line x1="246" y1="24" x2="326" y2="24" stroke="#334155" stroke-width="3.5"/>
        <polyline points="286,24 286,34 274,44 298,56 274,68 298,80 286,90 286,98" fill="none" stroke="#0f766e" stroke-width="2.2"/>
        <rect x="266" y="98" width="40" height="36" rx="5" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
        <text x="286" y="121" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">m</text>
        <text x="286" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">สปริงแนวดิ่ง (mg = ky₀)</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;"><var>T</var> = 2π${sqrtHTML(fracHTML('<var>m</var>', '<var>k</var>'))}</span> &nbsp;|&nbsp; <var>f</var> = ${fracHTML('1', '2π')}${sqrtHTML(fracHTML('<var>k</var>', '<var>m</var>'))}</span><span class="eq-line">แนวดิ่งยืดสมดุล <var>y</var>₀: &nbsp;<span style="color:#fbbf24;"><var>T</var> = 2π${sqrtHTML(fracHTML('<var>y</var>₀', '<var>g</var>'))}</span></span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'green',
      title: 'การต่อสปริงอนุกรม vs ขนาน (ขนาบ 2 ข้าง = ขนาน!)',
      svg: `
        <text x="90" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">อนุกรม (อ่อนลง)</text>
        <line x1="56" y1="34" x2="124" y2="34" stroke="#334155" stroke-width="3"/>
        <polyline points="90,34 82,44 98,54 82,64 90,74" fill="none" stroke="#1d4ed8" stroke-width="2"/>
        <text x="110" y="58" font-size="10.5" font-weight="700" fill="#1d4ed8">k₁</text>
        <polyline points="90,74 82,84 98,94 82,104 90,114" fill="none" stroke="#0f766e" stroke-width="2"/>
        <text x="110" y="98" font-size="10.5" font-weight="700" fill="#0f766e">k₂</text>
        <rect x="72" y="114" width="36" height="28" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <text x="90" y="133" text-anchor="middle" font-size="11" font-weight="700">m</text>

        <line x1="168" y1="18" x2="168" y2="178" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="262" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">ขนาน & ขนาบ 2 ข้าง (แข็งขึ้น)</text>
        <rect x="182" y="72" width="10" height="58" fill="#94a3b8"/>
        <rect x="334" y="72" width="10" height="58" fill="#94a3b8"/>
        <line x1="182" y1="130" x2="344" y2="130" stroke="#475569" stroke-width="2"/>
        <polyline points="192,108 202,96 214,120 226,96 236,108" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
        <text x="214" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">k₁</text>
        <rect x="236" y="88" width="46" height="42" rx="5" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
        <text x="259" y="113" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">m</text>
        <polyline points="282,108 292,96 304,120 316,96 326,108 334,108" fill="none" stroke="#dc2626" stroke-width="2.2"/>
        <text x="308" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">k₂</text>
        <text x="262" y="158" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">ช่วยกันต้าน → k_รวม = k₁ + k₂</text>
      `,
      eq: `<span class="eq-line">อนุกรม: &nbsp;${fracHTML('1', '<var>k</var><sub>รวม</sub>')} = ${fracHTML('1', '<var>k</var>₁')} + ${fracHTML('1', '<var>k</var>₂')}</span><span class="eq-line">ขนาน / ขนาบ 2 ข้าง: &nbsp;<span style="color:#38bdf8;"><var>k</var><sub>รวม</sub> = <var>k</var>₁ + <var>k</var>₂</span></span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: '',
      title: 'ลูกตุ้มอย่างง่าย (Simple Pendulum, มุมเล็ก θ ≤ 10°)',
      svg: `
        <line x1="115" y1="20" x2="245" y2="20" stroke="#334155" stroke-width="3.5"/>
        <line x1="180" y1="20" x2="180" y2="162" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="180" y1="20" x2="238" y2="142" stroke="#1e293b" stroke-width="2.2"/>
        <text x="190" y="66" font-size="11" font-weight="700">θ</text>
        <text x="218" y="84" font-size="11.5" font-weight="700" fill="#1e3a8a">L</text>
        <circle cx="238" cy="142" r="12" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="238" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">m</text>
        <line x1="238" y1="154" x2="238" y2="192" stroke="#475569" stroke-width="2" marker-end="url(#c8Slate)"/>
        <text x="246" y="188" font-size="11" font-weight="700">mg</text>
        <line x1="227" y1="147" x2="184" y2="166" stroke="#dc2626" stroke-width="2.4" marker-end="url(#c8Red)"/>
        <text x="165" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">F = −mg sinθ</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;"><var>T</var> = 2π${sqrtHTML(fracHTML('<var>L</var>', '<var>g</var>'))}</span> &nbsp;|&nbsp; <var>f</var> = ${fracHTML('1', '2π')}${sqrtHTML(fracHTML('<var>g</var>', '<var>L</var>'))}</span><span class="eq-line">แรงดึงกลับ: <var>F</var> ≈ −<var>mg</var>(${fracHTML('<var>x</var>', '<var>L</var>')}) &nbsp;(คาบไม่ขึ้นกับมวล <var>m</var>)</span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: '',
      title: 'กราฟความสัมพันธ์พลังงาน (Eₖ, Eₚ กับการกระจัด x)',
      svg: `
        <line x1="40" y1="158" x2="320" y2="158" stroke="#475569" stroke-width="2"/>
        <line x1="180" y1="26" x2="180" y2="164" stroke="#475569" stroke-width="2"/>
        <line x1="70" y1="48" x2="290" y2="48" stroke="#334155" stroke-width="2.2" stroke-dasharray="5 3"/>
        <text x="295" y="52" font-size="10.5" font-weight="700" fill="#334155">E_รวม</text>
        <path d="M 70 48 Q 180 268 290 48" fill="none" stroke="#1d4ed8" stroke-width="2.6"/>
        <path d="M 70 158 Q 180 -62 290 158" fill="none" stroke="#0f766e" stroke-width="2.6"/>
        <circle cx="102" cy="103" r="4" fill="#dc2626"/>
        <circle cx="258" cy="103" r="4" fill="#dc2626"/>
        <text x="112" y="72" font-size="11" font-weight="700" fill="#1d4ed8">Eₚ</text>
        <text x="234" y="72" font-size="11" font-weight="700" fill="#0f766e">Eₖ</text>
        <text x="70" y="175" text-anchor="middle" font-size="11" font-weight="700">−A</text>
        <text x="180" y="175" text-anchor="middle" font-size="11" font-weight="700">0</text>
        <text x="290" y="175" text-anchor="middle" font-size="11" font-weight="700">+A</text>
        <text x="172" y="34" text-anchor="end" font-size="11" font-weight="700">E</text>
      `,
      eq: `<span class="eq-line"><var>E</var><sub>รวม</sub> = <var>E</var><sub>k</sub> + <var>E</var><sub>p</sub> = <span style="color:#38bdf8;">${fracHTML('1', '2')}<var>kA</var>²</span> (เส้นตรงแนวนอน)</span><span class="eq-line">จุดตัด (<var>E</var><sub>k</sub> = <var>E</var><sub>p</sub>): &nbsp;<span style="color:#fbbf24;"><var>x</var> = ±${fracHTML('<var>A</var>', sqrtHTML('2'))}</span></span>`
    }
  ];

  document.getElementById('ch8CasesGrid').innerHTML = cases.map(c => `
    <div class="decomp-card">
      <h5><span class="pill ${c.badgeClass}">${c.badge}</span> ${c.title}</h5>
      <div class="decomp-svg-wrap">
        <svg viewBox="0 0 360 198" width="100%" height="auto">${markerDefs}${c.svg}</svg>
      </div>
      <div class="decomp-eq">${c.eq}</div>
    </div>
  `).join('');
}

// ==================== CH 8: INTERACTIVE SHM & REFERENCE CIRCLE SIMULATOR ====================
let shmAnimId = null;
let shmPlaying = false;
let shmPhaseRad = 0; // 0 to 2π
let shmLastTs = null;

function computeShmPhysics() {
  const m = parseFloat(document.getElementById('sliderShmM').value);
  const k = parseFloat(document.getElementById('sliderShmK').value);
  const A = parseFloat(document.getElementById('sliderShmA').value);

  document.getElementById('lblShmM').textContent = m;
  document.getElementById('lblShmK').textContent = k;
  document.getElementById('lblShmA').textContent = A.toFixed(1);

  const omega = Math.sqrt(k / m);
  const T = (2 * Math.PI) / omega;
  const f = 1 / T;

  const x = A * Math.cos(shmPhaseRad);
  const v = -omega * A * Math.sin(shmPhaseRad);
  const a = -omega * omega * x;
  const F = -k * x;

  const vMax = omega * A;
  const aMax = omega * omega * A;

  const eTotal = 0.5 * k * A * A;
  const eP = 0.5 * k * x * x;
  const eK = Math.max(0, eTotal - eP);
  const tCur = shmPhaseRad / omega;

  return { m, k, A, omega, T, f, x, v, a, F, vMax, aMax, eTotal, eP, eK, tCur };
}

function setShmPreset(m, k, A, deg) {
  stopShmPlay();
  document.getElementById('sliderShmM').value = m;
  document.getElementById('sliderShmK').value = k;
  document.getElementById('sliderShmA').value = A;
  shmPhaseRad = (deg * Math.PI) / 180;
  document.getElementById('sliderShmPhase').value = deg;
  drawShmCanvas();
}

function jumpShmPhase(deg) {
  stopShmPlay();
  shmPhaseRad = (deg * Math.PI) / 180;
  document.getElementById('sliderShmPhase').value = deg;
  drawShmCanvas();
}

function onShmParamChange() {
  drawShmCanvas();
}

function onShmPhaseSlider() {
  stopShmPlay();
  const deg = parseFloat(document.getElementById('sliderShmPhase').value);
  shmPhaseRad = (deg * Math.PI) / 180;
  drawShmCanvas();
}

function resetShmSim() {
  stopShmPlay();
  shmPhaseRad = 0;
  document.getElementById('sliderShmPhase').value = 0;
  drawShmCanvas();
}

function stopShmPlay() {
  shmPlaying = false;
  shmLastTs = null;
  if (shmAnimId) cancelAnimationFrame(shmAnimId);
  shmAnimId = null;
  const btn = document.getElementById('btnShmPlay');
  if (btn) btn.textContent = '▶ เล่นแอนิเมชัน';
}

function toggleShmPlay() {
  if (shmPlaying) {
    stopShmPlay();
    return;
  }
  shmPlaying = true;
  shmLastTs = null;
  document.getElementById('btnShmPlay').textContent = '⏸ หยุดชั่วคราว';
  shmAnimId = requestAnimationFrame(stepShmAnim);
}

function stepShmAnim(ts) {
  if (!shmPlaying) return;
  if (shmLastTs === null) shmLastTs = ts;
  const dt = Math.min(0.05, (ts - shmLastTs) / 1000);
  shmLastTs = ts;

  const m = parseFloat(document.getElementById('sliderShmM').value);
  const k = parseFloat(document.getElementById('sliderShmK').value);
  const omega = Math.sqrt(k / m);

  // Visual speed factor so even high omega stays easy to observe
  shmPhaseRad = (shmPhaseRad + omega * dt * 0.55) % (Math.PI * 2);
  const deg = Math.round((shmPhaseRad * 180) / Math.PI) % 360;
  document.getElementById('sliderShmPhase').value = deg;

  drawShmCanvas();
  shmAnimId = requestAnimationFrame(stepShmAnim);
}

function drawShmCanvas() {
  const canvas = document.getElementById('shmCanvas');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const W = 720, H = 300;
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

  const s = computeShmPhysics();
  const deg = Math.round((shmPhaseRad * 180) / Math.PI) % 360;
  document.getElementById('lblShmPhase').textContent = deg;

  // ---------- LEFT PANEL: REFERENCE CIRCLE + SPRING-MASS ----------
  const cx = 225, cy = 108;
  const rPx = s.A * 27; // 0.5m -> 13.5px, 3.0m -> 81px
  const px = cx + rPx * Math.cos(shmPhaseRad);
  const py = cy - rPx * Math.sin(shmPhaseRad);

  ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#1e3a8a';
  ctx.textAlign = 'center';
  ctx.fillText('วงกลมอ้างอิง (เงาบนแกน X = มวลติดสปริง)', 205, 19);

  // Reference circle axes
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cx - 96, cy);
  ctx.lineTo(cx + 96, cy);
  ctx.moveTo(cx, cy - 88);
  ctx.lineTo(cx, cy + 88);
  ctx.stroke();

  // Circle track
  ctx.save();
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Angle arc
  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(cx, cy, Math.min(22, rPx * 0.65), 0, -shmPhaseRad, true);
  ctx.stroke();

  // Radius arm
  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(px, py);
  ctx.stroke();

  // Projection dashed line down to block
  const floorY = 262;
  const blockSize = 40;
  const massY = floorY - blockSize / 2;

  ctx.save();
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(px, py);
  ctx.lineTo(px, massY - blockSize / 2);
  ctx.stroke();
  ctx.restore();

  // Reference dot on circle
  ctx.fillStyle = '#ef4444';
  ctx.strokeStyle = '#7f1d1d';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(px, py, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Wall & Floor
  const wallX = 28;
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(wallX - 10, floorY - 56, 10, 56);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(wallX, floorY - 56);
  ctx.lineTo(wallX, floorY);
  ctx.lineTo(368, floorY);
  ctx.stroke();

  // Equilibrium & ±A markers
  ctx.save();
  ctx.strokeStyle = '#0f766e';
  ctx.lineWidth = 1.4;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(cx, floorY - 56);
  ctx.lineTo(cx, floorY + 6);
  ctx.stroke();
  ctx.restore();

  ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#0f766e';
  ctx.fillText('x=0', cx, floorY + 18);
  ctx.fillStyle = '#475569';
  ctx.fillText(`−A`, cx - rPx, floorY + 18);
  ctx.fillText(`+A`, cx + rPx, floorY + 18);

  // Spring zig-zag from wallX to left face of block
  const springStart = wallX;
  const springEnd = px - blockSize / 2;
  const coils = 10;
  const segLen = (springEnd - springStart - 14) / coils;
  ctx.strokeStyle = '#1e3a8a';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(springStart, massY);
  ctx.lineTo(springStart + 7, massY);
  for (let i = 0; i < coils; i++) {
    const sx = springStart + 7 + (i + 0.5) * segLen;
    const sy = massY + (i % 2 === 0 ? -11 : 11);
    ctx.lineTo(sx, sy);
  }
  ctx.lineTo(springEnd - 7, massY);
  ctx.lineTo(springEnd, massY);
  ctx.stroke();

  // Mass block
  ctx.fillStyle = '#dbeafe';
  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(px - blockSize / 2, floorY - blockSize, blockSize, blockSize, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1e3a8a';
  ctx.font = 'bold 12px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`${s.m}kg`, px, massY + 4);

  // Velocity vector (green) & Acceleration vector (red)
  const vArrowLen = (s.v / Math.max(0.01, s.vMax)) * 52;
  const aArrowLen = (s.a / Math.max(0.01, s.aMax)) * 52;
  drawArrowOnCanvas(ctx, px, floorY - blockSize - 10, px + vArrowLen, floorY - blockSize - 10, '#0f766e', Math.abs(vArrowLen) > 10 ? 'v' : '');
  drawArrowOnCanvas(ctx, px, floorY - blockSize - 26, px + aArrowLen, floorY - blockSize - 26, '#dc2626', Math.abs(aArrowLen) > 10 ? 'a, F' : '');

  // ---------- DIVIDER ----------
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(386, 16);
  ctx.lineTo(386, H - 16);
  ctx.stroke();

  // ---------- RIGHT TOP: PHASE WAVEFORMS x(t), v(t), a(t) ----------
  const gL = 408, gR = 702, gMidY = 98, gAmp = 54;
  const gW = gR - gL;

  ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1d4ed8';
  ctx.fillText('— x (การกระจัด)', gL, 20);
  ctx.fillStyle = '#0f766e';
  ctx.fillText('— v (ความเร็ว)', gL + 102, 20);
  ctx.fillStyle = '#dc2626';
  ctx.fillText('- - a (ความเร่ง)', gL + 196, 20);

  // Axes for wave graph
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(gL, gMidY - gAmp - 8);
  ctx.lineTo(gL, gMidY + gAmp + 8);
  ctx.moveTo(gL, gMidY);
  ctx.lineTo(gR, gMidY);
  ctx.stroke();

  // Draw x = cos(θ)
  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let i = 0; i <= 90; i++) {
    const th = (i / 90) * Math.PI * 2;
    const wx = gL + (i / 90) * gW;
    const wy = gMidY - Math.cos(th) * gAmp;
    if (i === 0) ctx.moveTo(wx, wy);
    else ctx.lineTo(wx, wy);
  }
  ctx.stroke();

  // Draw v = -sin(θ)
  ctx.strokeStyle = '#0f766e';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  for (let i = 0; i <= 90; i++) {
    const th = (i / 90) * Math.PI * 2;
    const wx = gL + (i / 90) * gW;
    const wy = gMidY - (-Math.sin(th)) * gAmp;
    if (i === 0) ctx.moveTo(wx, wy);
    else ctx.lineTo(wx, wy);
  }
  ctx.stroke();

  // Draw a = -cos(θ) dashed
  ctx.save();
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([5, 3]);
  ctx.beginPath();
  for (let i = 0; i <= 90; i++) {
    const th = (i / 90) * Math.PI * 2;
    const wx = gL + (i / 90) * gW;
    const wy = gMidY - (-Math.cos(th)) * gAmp;
    if (i === 0) ctx.moveTo(wx, wy);
    else ctx.lineTo(wx, wy);
  }
  ctx.stroke();
  ctx.restore();

  // Cursor line at current phase
  const curGx = gL + (shmPhaseRad / (Math.PI * 2)) * gW;
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(curGx, gMidY - gAmp - 6);
  ctx.lineTo(curGx, gMidY + gAmp + 6);
  ctx.stroke();

  // Dots on wave curves
  const dotList = [
    { y: gMidY - Math.cos(shmPhaseRad) * gAmp, col: '#1d4ed8' },
    { y: gMidY - (-Math.sin(shmPhaseRad)) * gAmp, col: '#0f766e' },
    { y: gMidY - (-Math.cos(shmPhaseRad)) * gAmp, col: '#dc2626' }
  ];
  dotList.forEach(d => {
    ctx.fillStyle = d.col;
    ctx.beginPath();
    ctx.arc(curGx, d.y, 4.2, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'center';
  ctx.fillText('0°', gL, gMidY + gAmp + 18);
  ctx.fillText('90°', gL + gW * 0.25, gMidY + gAmp + 18);
  ctx.fillText('180°', gL + gW * 0.5, gMidY + gAmp + 18);
  ctx.fillText('270°', gL + gW * 0.75, gMidY + gAmp + 18);
  ctx.fillText('360°', gR, gMidY + gAmp + 18);

  // ---------- RIGHT BOTTOM: LIVE ENERGY BARS ----------
  const eTopY = 198;
  ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'left';
  ctx.fillText(`การถ่ายโอนพลังงาน (E รวม = ${s.eTotal.toFixed(1)} J คงตัว)`, gL, eTopY);

  const barMaxW = 215;
  const barData = [
    { label: 'Eₚ', val: s.eP, col: '#1d4ed8', y: eTopY + 12 },
    { label: 'Eₖ', val: s.eK, col: '#0f766e', y: eTopY + 38 },
    { label: 'รวม', val: s.eTotal, col: '#475569', y: eTopY + 64 }
  ];

  barData.forEach(b => {
    const bw = (b.val / Math.max(0.01, s.eTotal)) * barMaxW;
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.roundRect(gL + 30, b.y, barMaxW, 18, 4);
    ctx.fill();

    ctx.fillStyle = b.col;
    ctx.beginPath();
    ctx.roundRect(gL + 30, b.y, Math.max(2, bw), 18, 4);
    ctx.fill();

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 11px "IBM Plex Sans Thai", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(b.label, gL, b.y + 13);

    ctx.fillStyle = b.col;
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillText(`${b.val.toFixed(1)}J`, gL + 30 + barMaxW + 8, b.y + 13);
  });

  ctx.restore();

  document.getElementById('shmReading').innerHTML = `
    <div>
      • สมบัติการสั่น: <strong>ω = ${sqrtHTML(fracHTML('k', 'm'))}</strong> = <span class="highlight">${s.omega.toFixed(2)} rad/s</span> &nbsp;|&nbsp;
      คาบ <strong>T</strong> = <span class="highlight">${s.T.toFixed(2)} s</span> &nbsp;|&nbsp;
      ความถี่ <strong>f</strong> = <strong>${s.f.toFixed(2)} Hz</strong>
    </div>
    <div style="margin-top:4px;">
      • ณ เฟส <strong>θ = ${deg}°</strong> (t = ${s.tCur.toFixed(2)} s):
      <strong>x</strong> = <span class="highlight">${s.x >= 0 ? '+' : ''}${s.x.toFixed(2)} m</span> &nbsp;|&nbsp;
      <strong>v</strong> = <span class="highlight">${s.v >= 0 ? '+' : ''}${s.v.toFixed(2)} m/s</span> &nbsp;|&nbsp;
      <strong>a</strong> = <strong style="color:#f87171;">${s.a >= 0 ? '+' : ''}${s.a.toFixed(2)} m/s²</strong> &nbsp;|&nbsp;
      แรงดึงกลับ <strong>F</strong> = <strong>${s.F >= 0 ? '+' : ''}${s.F.toFixed(1)} N</strong>
    </div>
    <div style="margin-top:4px;">
      • ค่าสูงสุด: <strong>v<sub>max</sub> = ωA</strong> = <strong>${s.vMax.toFixed(2)} m/s</strong> &nbsp;|&nbsp;
      <strong>a<sub>max</sub> = ω²A</strong> = <strong>${s.aMax.toFixed(2)} m/s²</strong> &nbsp;|&nbsp;
      พลังงานรวม <strong>E = ½kA²</strong> = <span class="highlight">${s.eTotal.toFixed(1)} J</span>
    </div>
  `;
}

// ==================== CH 9: 6 STANDARD WAVE DIAGRAMS ====================
function buildCh9Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c9Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c9Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c9Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c9Slate" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#475569"/></marker>
      <marker id="c9Amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#b45309"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'blue',
      title: 'องค์ประกอบของคลื่น & จุดเฟสตรงกัน / ตรงข้าม',
      svg: `
        <line x1="25" y1="102" x2="335" y2="102" stroke="#64748b" stroke-width="1.6"/>
        <path d="M 35 102 Q 70 28 105 102 T 175 102 T 245 102 T 315 102" fill="none" stroke="#1d4ed8" stroke-width="2.6"/>
        <line x1="70" y1="65" x2="210" y2="65" stroke="#0f766e" stroke-width="1.8"/>
        <line x1="70" y1="59" x2="70" y2="71" stroke="#0f766e" stroke-width="1.8"/>
        <line x1="210" y1="59" x2="210" y2="71" stroke="#0f766e" stroke-width="1.8"/>
        <text x="140" y="55" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">1 ความยาวคลื่น (λ)</text>
        <line x1="280" y1="102" x2="280" y2="139" stroke="#dc2626" stroke-width="2"/>
        <text x="290" y="126" font-size="11.5" font-weight="700" fill="#dc2626">A</text>
        <circle cx="70" cy="65" r="4.5" fill="#1d4ed8"/>
        <circle cx="210" cy="65" r="4.5" fill="#1d4ed8"/>
        <circle cx="140" cy="139" r="4.5" fill="#dc2626"/>
        <text x="70" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">P₁</text>
        <text x="210" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">P₂ (เฟสตรง P₁)</text>
        <text x="140" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Q (เฟสตรงข้าม P₁)</text>
      `,
      eq: `<span class="eq-line"><var>v</var> = <span style="color:#38bdf8;"><var>f</var>λ = ${fracHTML('λ', '<var>T</var>')}</span> &nbsp;|&nbsp; Δφ = ${fracHTML('Δ<var>x</var>', 'λ')}(360°)</span><span class="eq-line">เฟสตรงกัน: Δ<var>x</var> = <var>n</var>λ &nbsp;|&nbsp; เฟสตรงข้าม: Δ<var>x</var> = (<var>n</var> − ½)λ</span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'blue',
      title: 'การสะท้อนในเส้นเชือก (ปลายตรึง vs ปลายอิสระ)',
      svg: `
        <text x="35" y="24" font-size="11" font-weight="700" fill="#dc2626">1) ปลายตรึง (Fixed End) → เฟสเปลี่ยน 180°</text>
        <rect x="295" y="34" width="12" height="58" fill="#64748b"/>
        <line x1="40" y1="64" x2="295" y2="64" stroke="#94a3b8" stroke-width="1.5"/>
        <path d="M 95 64 Q 125 28 155 64" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
        <line x1="158" y1="48" x2="195" y2="48" stroke="#1d4ed8" stroke-width="2" marker-end="url(#c9Blue)"/>
        <path d="M 195 64 Q 225 98 255 64" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="4 3"/>
        <line x1="190" y1="80" x2="152" y2="80" stroke="#dc2626" stroke-width="2" marker-end="url(#c9Red)"/>

        <text x="35" y="122" font-size="11" font-weight="700" fill="#0f766e">2) ปลายอิสระ (Free End) → เฟสคงเดิม 0°</text>
        <line x1="298" y1="128" x2="298" y2="186" stroke="#475569" stroke-width="3"/>
        <circle cx="298" cy="158" r="5" fill="#fff" stroke="#0f766e" stroke-width="2.2"/>
        <line x1="40" y1="158" x2="293" y2="158" stroke="#94a3b8" stroke-width="1.5"/>
        <path d="M 95 158 Q 125 122 155 158" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
        <path d="M 195 158 Q 225 122 255 158" fill="none" stroke="#0f766e" stroke-width="2.4" stroke-dasharray="4 3"/>
        <line x1="190" y1="142" x2="152" y2="142" stroke="#0f766e" stroke-width="2" marker-end="url(#c9Green)"/>
      `,
      eq: `<span class="eq-line">ปลายตรึง / เบา→หนัก: &nbsp;<span style="color:#fbbf24;">สะท้อนกลับเฟส 180°</span></span><span class="eq-line">ปลายอิสระ / หนัก→เบา: &nbsp;<span style="color:#38bdf8;">สะท้อนเฟสคงเดิม 0°</span></span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'green',
      title: 'การหักเหของคลื่นผิวน้ำ (น้ำลึก → น้ำตื้น, f คงที่)',
      svg: `
        <rect x="25" y="16" width="310" height="82" fill="#dbeafe" fill-opacity="0.45"/>
        <rect x="25" y="98" width="310" height="84" fill="#ccfbf1" fill-opacity="0.55"/>
        <line x1="25" y1="98" x2="335" y2="98" stroke="#334155" stroke-width="2"/>
        <line x1="180" y1="22" x2="180" y2="176" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="95" y1="28" x2="180" y2="98" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#c9Blue)"/>
        <line x1="180" y1="98" x2="228" y2="174" stroke="#0f766e" stroke-width="2.5" marker-end="url(#c9Green)"/>
        <text x="155" y="64" font-size="11" font-weight="700" fill="#1d4ed8">θ₁</text>
        <text x="188" y="142" font-size="11" font-weight="700" fill="#0f766e">θ₂</text>
        <text x="36" y="40" font-size="11" font-weight="700" fill="#1e3a8a">น้ำลึก (v₁ มาก, λ₁ ยาว)</text>
        <text x="36" y="166" font-size="11" font-weight="700" fill="#0f766e">น้ำตื้น (v₂ น้อย, λ₂ สั้น)</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;">${fracHTML('sinθ₁', 'sinθ₂')} = ${fracHTML('<var>v</var>₁', '<var>v</var>₂')} = ${fracHTML('λ₁', 'λ₂')} = ${sqrtHTML(fracHTML('<var>d</var>₁', '<var>d</var>₂'))}</span></span><span class="eq-line">ลึก → ตื้น: เบนเข้าเส้นปกติ (θ₁ &gt; θ₂) &nbsp;|&nbsp; <var>f</var> คงที่เสมอ</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'green',
      title: 'การแทรกสอด 2 แหล่งกำเนิดอาพันธ์ (S₁, S₂ เฟสตรงกัน)',
      svg: `
        <circle cx="115" cy="166" r="6" fill="#dc2626"/>
        <circle cx="245" cy="166" r="6" fill="#dc2626"/>
        <text x="115" y="185" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">S₁</text>
        <text x="245" y="185" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">S₂</text>
        <line x1="115" y1="166" x2="245" y2="166" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3 2"/>
        <text x="180" y="181" text-anchor="middle" font-size="11" font-weight="700">d</text>

        <line x1="180" y1="24" x2="180" y2="166" stroke="#1d4ed8" stroke-width="2.4"/>
        <text x="180" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">A₀</text>
        <path d="M 150 166 Q 140 90 105 26" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
        <path d="M 210 166 Q 220 90 255 26" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="102" y="20" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">N₁</text>
        <text x="258" y="20" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">N₁</text>
        <path d="M 128 166 Q 100 104 45 48" fill="none" stroke="#1d4ed8" stroke-width="2"/>
        <path d="M 232 166 Q 260 104 315 48" fill="none" stroke="#1d4ed8" stroke-width="2"/>
        <text x="42" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">A₁</text>
        <text x="318" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">A₁</text>
      `,
      eq: `<span class="eq-line">ปฏิบัพ (A): <span style="color:#38bdf8;">|<var>S</var>₁<var>P</var> − <var>S</var>₂<var>P</var>| = <var>d</var> sinθ = <var>n</var>λ</span></span><span class="eq-line">บัพ (N): <span style="color:#fbbf24;">|<var>S</var>₁<var>P</var> − <var>S</var>₂<var>P</var>| = <var>d</var> sinθ = (<var>n</var> − ½)λ</span></span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: '',
      title: `คลื่นนิ่งในเส้นเชือก (Node & Antinode, <var>L</var> = <var>n</var>·${fracHTML('λ', '2')})`,
      svg: `
        <rect x="28" y="46" width="10" height="96" fill="#64748b"/>
        <rect x="322" y="46" width="10" height="96" fill="#64748b"/>
        <line x1="38" y1="94" x2="322" y2="94" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
        <path d="M 38 94 Q 85.3 26 132.7 94 T 227.3 94 T 322 94" fill="none" stroke="#dc2626" stroke-width="2.6"/>
        <path d="M 38 94 Q 85.3 162 132.7 94 T 227.3 94 T 322 94" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
        <circle cx="38" cy="94" r="4.5" fill="#0f172a"/>
        <circle cx="132.7" cy="94" r="4.5" fill="#0f172a"/>
        <circle cx="227.3" cy="94" r="4.5" fill="#0f172a"/>
        <circle cx="322" cy="94" r="4.5" fill="#0f172a"/>
        <text x="132.7" y="114" text-anchor="middle" font-size="11" font-weight="700">N</text>
        <text x="227.3" y="114" text-anchor="middle" font-size="11" font-weight="700">N</text>
        <text x="85.3" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">A</text>
        <text x="180" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">A</text>
        <text x="274.6" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">A</text>
        <line x1="132.7" y1="164" x2="227.3" y2="164" stroke="#1d4ed8" stroke-width="2"/>
        <text x="174" y="183" text-anchor="end" font-size="11.5" font-weight="700" fill="#1d4ed8">1 ลูป =</text>
        <text x="185" y="177" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">λ</text>
        <line x1="178" y1="180" x2="192" y2="180" stroke="#1d4ed8" stroke-width="1.4"/>
        <text x="185" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">2</text>
      `,
      eq: `<span class="eq-line"><var>N</var>–<var>N</var> = <var>A</var>–<var>A</var> = <span style="color:#38bdf8;">${fracHTML('λ', '2')}</span> &nbsp;|&nbsp; <var>N</var>–<var>A</var> = <span style="color:#fbbf24;">${fracHTML('λ', '4')}</span></span><span class="eq-line">ความยาวเชือก <var>n</var> ลูป: &nbsp;<var>L</var> = <var>n</var>(${fracHTML('λ', '2')}) &nbsp;⇒&nbsp; <var>f</var><sub>n</sub> = ${fracHTML('<var>nv</var>', '2<var>L</var>')}</span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: '',
      title: 'การเลี้ยวเบนผ่านช่องเปิดแคบ (หลักของฮอยเกนส์)',
      svg: `
        <line x1="45" y1="36" x2="45" y2="164" stroke="#1d4ed8" stroke-width="2.2"/>
        <line x1="75" y1="36" x2="75" y2="164" stroke="#1d4ed8" stroke-width="2.2"/>
        <line x1="105" y1="36" x2="105" y2="164" stroke="#1d4ed8" stroke-width="2.2"/>
        <line x1="45" y1="26" x2="75" y2="26" stroke="#0f766e" stroke-width="1.6"/>
        <text x="60" y="21" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">λ</text>
        <rect x="132" y="24" width="12" height="62" fill="#334155"/>
        <rect x="132" y="114" width="12" height="62" fill="#334155"/>
        <text x="124" y="104" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">d</text>
        <path d="M 144 74 A 26 26 0 0 1 144 126" fill="none" stroke="#0f766e" stroke-width="2.2"/>
        <path d="M 144 46 A 54 54 0 0 1 144 154" fill="none" stroke="#0f766e" stroke-width="2.2"/>
        <path d="M 144 18 A 82 82 0 0 1 144 182" fill="none" stroke="#0f766e" stroke-width="2.2"/>
        <text x="275" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">d ≤ λ เลี้ยวเบนชัด</text>
      `,
      eq: `<span class="eq-line">เลี้ยวเบนชัดเจนเมื่อ: &nbsp;<span style="color:#38bdf8;"><var>d</var> ≤ λ</span> (หน้าคลื่นเป็นวงกลม)</span><span class="eq-line">ถ้า <var>d</var> &gt; λ เกิดแนวบัพที่: &nbsp;<span style="color:#fbbf24;"><var>d</var> sinθ = <var>n</var>λ</span></span>`
    }
  ];

  document.getElementById('ch9CasesGrid').innerHTML = cases.map(c => `
    <div class="decomp-card">
      <h5><span class="pill ${c.badgeClass}">${c.badge}</span> ${c.title}</h5>
      <div class="decomp-svg-wrap">
        <svg viewBox="0 0 360 198" width="100%" height="auto">${markerDefs}${c.svg}</svg>
      </div>
      <div class="decomp-eq">${c.eq}</div>
    </div>
  `).join('');
}

// ==================== CH 9: INTERACTIVE WAVE & STANDING WAVE SIMULATOR ====================
let waveAnimId = null;
let wavePlaying = true;
let waveTime = 0;
let waveLastTs = null;
let waveMode = 'standing'; // 'standing' | 'super' | 'single'

function getWaveParams() {
  const lam = parseFloat(document.getElementById('sliderWaveLam').value);
  const freq = parseFloat(document.getElementById('sliderWaveFreq').value);
  const amp = parseFloat(document.getElementById('sliderWaveAmp').value);
  const phaseDeg = parseFloat(document.getElementById('sliderWavePhase').value);

  document.getElementById('lblWaveLam').textContent = lam.toFixed(1);
  document.getElementById('lblWaveFreq').textContent = freq.toFixed(2);
  document.getElementById('lblWaveAmp').textContent = amp.toFixed(1);
  document.getElementById('lblWavePhase').textContent = phaseDeg;

  const v = freq * lam;
  const T = 1 / freq;
  const kNum = (2 * Math.PI) / lam;
  const omega = 2 * Math.PI * freq;
  const phaseRad = (phaseDeg * Math.PI) / 180;

  return { lam, freq, amp, phaseDeg, phaseRad, v, T, kNum, omega };
}

function setWaveMode(mode) {
  waveMode = mode;
  document.querySelectorAll('#sec-ch9-sim .btn-sm.outline').forEach(b => b.classList.remove('active-tab'));
  const btnMap = {
    standing: 'btnWaveStanding',
    super: 'btnWaveSuper',
    single: 'btnWaveSingle'
  };
  if (btnMap[mode]) document.getElementById(btnMap[mode]).classList.add('active-tab');

  const showPhase = mode === 'super';
  document.getElementById('wavePhaseControl').style.display = showPhase ? 'block' : 'none';
  document.getElementById('wavePhasePresets').style.display = showPhase ? 'flex' : 'none';
  drawWaveCanvas();
}

function setWavePhase(deg) {
  document.getElementById('sliderWavePhase').value = deg;
  drawWaveCanvas();
}

function onWaveParamChange() {
  drawWaveCanvas();
}

function resetWaveSim() {
  waveTime = 0;
  waveLastTs = null;
  drawWaveCanvas();
}

function toggleWavePlay() {
  wavePlaying = !wavePlaying;
  const btn = document.getElementById('btnWavePlay');
  if (btn) btn.textContent = wavePlaying ? '⏸ หยุดชั่วคราว' : '▶ เล่นแอนิเมชัน';
  if (wavePlaying) {
    waveLastTs = null;
    waveAnimId = requestAnimationFrame(stepWaveAnim);
  } else if (waveAnimId) {
    cancelAnimationFrame(waveAnimId);
    waveAnimId = null;
  }
}

function stepWaveAnim(ts) {
  if (!wavePlaying) return;
  if (waveLastTs === null) waveLastTs = ts;
  const dt = Math.min(0.05, (ts - waveLastTs) / 1000);
  waveLastTs = ts;
  waveTime += dt * 0.55;
  drawWaveCanvas();
  waveAnimId = requestAnimationFrame(stepWaveAnim);
}

function drawWaveCanvas() {
  const canvas = document.getElementById('waveCanvas');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const W = 720, H = 285;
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

  const w = getWaveParams();
  const padL = 48, padR = 24, padT = 36, padB = 34;
  const plotW = W - padL - padR;
  const midY = padT + (H - padT - padB) / 2;
  const maxWorldX = 12; // 0 to 12 meters
  const pxPerM = plotW / maxWorldX;
  const pxPerY = 30; // 1m displacement = 30px

  const toX = xM => padL + xM * pxPerM;
  const toY = yM => midY - yM * pxPerY;

  // Subtle vertical meter grid
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = '#64748b';
  for (let xm = 0; xm <= maxWorldX; xm += 1) {
    const px = toX(xm);
    ctx.beginPath();
    ctx.moveTo(px, padT);
    ctx.lineTo(px, H - padB);
    ctx.stroke();
    if (xm % 2 === 0) {
      ctx.textAlign = 'center';
      ctx.fillText(`${xm}m`, px, H - padB + 16);
    }
  }

  // Equilibrium & Y axis
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(padL, padT);
  ctx.lineTo(padL, H - padB);
  ctx.moveTo(padL, midY);
  ctx.lineTo(W - padR, midY);
  ctx.stroke();

  ctx.textAlign = 'right';
  ctx.fillText('+2m', padL - 6, toY(2) + 4);
  ctx.fillText('0', padL - 6, midY + 4);
  ctx.fillText('−2m', padL - 6, toY(-2) + 4);

  const sampleCount = 240;

  const evalY1 = xM => w.amp * Math.sin(w.kNum * xM - w.omega * waveTime);
  const evalY2 = xM => {
    if (waveMode === 'standing') {
      return w.amp * Math.sin(w.kNum * xM + w.omega * waveTime);
    } else if (waveMode === 'super') {
      return w.amp * Math.sin(w.kNum * xM - w.omega * waveTime + w.phaseRad);
    }
    return 0;
  };

  // Draw component waves (y1 blue dashed, y2 green dashed) when in standing/super mode
  if (waveMode !== 'single') {
    ctx.save();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    for (let i = 0; i <= sampleCount; i++) {
      const xM = (i / sampleCount) * maxWorldX;
      const px = toX(xM);
      const py = toY(evalY1(xM));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.strokeStyle = '#0f766e';
    ctx.beginPath();
    for (let i = 0; i <= sampleCount; i++) {
      const xM = (i / sampleCount) * maxWorldX;
      const px = toX(xM);
      const py = toY(evalY2(xM));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Draw resultant wave (solid thick red / blue)
  ctx.strokeStyle = waveMode === 'single' ? '#1d4ed8' : '#dc2626';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= sampleCount; i++) {
    const xM = (i / sampleCount) * maxWorldX;
    const yRes = waveMode === 'single' ? evalY1(xM) : (evalY1(xM) + evalY2(xM));
    const px = toX(xM);
    const py = toY(yRes);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Mode-specific annotations
  if (waveMode === 'standing') {
    // Highlight Nodes (N) at x = n * λ/2 and Antinodes (A) at (n + 0.5) * λ/2
    const halfLam = w.lam / 2;
    for (let n = 0; n * halfLam <= maxWorldX + 0.01; n++) {
      const nx = toX(n * halfLam);
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(nx, midY, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('N', nx, midY + 16);

      const axM = (n + 0.5) * halfLam;
      if (axM <= maxWorldX) {
        const ax = toX(axM);
        const ay = toY(evalY1(axM) + evalY2(axM));
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(ax, ay, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillText('A', ax, toY(2 * w.amp) - 6);
      }
    }
  } else {
    // Show vibrating medium particles at fixed x positions (proving transverse motion)
    for (let xm = 1; xm <= maxWorldX - 1; xm += 1.5) {
      const yRes = waveMode === 'single' ? evalY1(xm) : (evalY1(xm) + evalY2(xm));
      const px = toX(xm);
      const py = toY(yRes);
      ctx.strokeStyle = 'rgba(220, 38, 38, 0.35)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(px, midY);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Top Legend
  ctx.font = 'bold 11.5px "IBM Plex Sans Thai", sans-serif';
  ctx.textAlign = 'left';
  if (waveMode === 'standing') {
    ctx.fillStyle = '#3b82f6';
    ctx.fillText('- - y₁ (ไปขวา →)', padL, 20);
    ctx.fillStyle = '#0f766e';
    ctx.fillText('- - y₂ (ไปซ้าย ←)', padL + 118, 20);
    ctx.fillStyle = '#dc2626';
    ctx.fillText('— คลื่นนิ่งลัพธ์ (N = บัพ, A = ปฏิบัพ)', padL + 236, 20);
  } else if (waveMode === 'super') {
    ctx.fillStyle = '#3b82f6';
    ctx.fillText('- - y₁', padL, 20);
    ctx.fillStyle = '#0f766e';
    ctx.fillText(`- - y₂ (Δφ = ${w.phaseDeg}°)`, padL + 58, 20);
    ctx.fillStyle = '#dc2626';
    ctx.fillText('— คลื่นลัพธ์ (y₁ + y₂)', padL + 185, 20);
  } else {
    ctx.fillStyle = '#1d4ed8';
    ctx.fillText('— คลื่นขบวนเดี่ยวเคลื่อนที่ไปทางขวา (v = fλ) • จุดแดงสั่นขึ้น–ลงตั้งฉากทิศคลื่น', padL, 20);
  }

  ctx.restore();

  const aResultSuper = 2 * w.amp * Math.abs(Math.cos(w.phaseRad / 2));
  let modeSummary = '';
  if (waveMode === 'standing') {
    modeSummary = `• คลื่นนิ่ง: แอมพลิจูดที่จุดปฏิบัพ (<strong>A<sub>max</sub> = 2A</strong>) = <span class="highlight">${(2 * w.amp).toFixed(2)} m</span> &nbsp;|&nbsp; ระยะ <strong>N–N = ${fracHTML('λ', '2')}</strong> = <strong>${(w.lam / 2).toFixed(2)} m</strong> &nbsp;|&nbsp; ระยะ <strong>N–A = ${fracHTML('λ', '4')}</strong> = <strong>${(w.lam / 4).toFixed(2)} m</strong>`;
  } else if (waveMode === 'super') {
    const typeTxt = Math.abs(w.phaseDeg % 360) < 1
      ? '<span style="color:#4ade80;">แทรกสอดแบบเสริมสมบูรณ์</span>'
      : (Math.abs(w.phaseDeg - 180) < 1
        ? '<span style="color:#f87171;">แทรกสอดแบบหักล้างสมบูรณ์ (คลื่นหายเรียบ!)</span>'
        : '<span style="color:#fbbf24;">แทรกสอดบางส่วน</span>');
    modeSummary = `• ผลซ้อนทับ (Δφ = ${w.phaseDeg}°): ${typeTxt} &nbsp;|&nbsp; แอมพลิจูดลัพธ์ <strong>A<sub>รวม</sub> = 2A cos(${fracHTML('Δφ', '2')})</strong> = <span class="highlight">${aResultSuper.toFixed(2)} m</span>`;
  } else {
    modeSummary = `• คลื่นตามขวาง: อนุภาคตัวกลางสั่นขึ้น–ลงด้วยความถี่ <strong>${w.freq.toFixed(2)} Hz</strong> แอมพลิจูด <strong>${w.amp.toFixed(1)} m</strong> ขณะที่พลังงานคลื่นแผ่ไปทางขวาด้วยอัตราเร็ว <strong>${w.v.toFixed(2)} m/s</strong>`;
  }

  document.getElementById('waveReading').innerHTML = `
    <div>
      • สมบัติคลื่น: <strong>v = fλ</strong> = <span class="highlight">${w.v.toFixed(2)} m/s</span> &nbsp;|&nbsp;
      ความยาวคลื่น <strong>λ</strong> = <strong>${w.lam.toFixed(1)} m</strong> &nbsp;|&nbsp;
      ความถี่ <strong>f</strong> = <strong>${w.freq.toFixed(2)} Hz</strong> &nbsp;|&nbsp;
      คาบ <strong>T = ${fracHTML('1', '<var>f</var>')}</strong> = <strong>${w.T.toFixed(2)} s</strong>
    </div>
    <div style="margin-top:4px;">${modeSummary}</div>
  `;
}

// ==================== CH 10: 6 STANDARD WAVE OPTICS DIAGRAMS ====================
function buildCh10Diagrams() {
  const markerDefs = `
    <defs>
      <marker id="c10Red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="c10Blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="c10Green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="c10Purple" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#6d28d9"/></marker>
    </defs>
  `;

  const cases = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'blue',
      title: 'การแทรกสอดผ่านสลิตคู่ของยัง (Young\'s Double Slit)',
      svg: `
        <rect x="78" y="24" width="8" height="46" fill="#334155"/>
        <rect x="78" y="82" width="8" height="32" fill="#334155"/>
        <rect x="78" y="126" width="8" height="48" fill="#334155"/>
        <text x="66" y="79" text-anchor="end" font-size="10.5" font-weight="700" fill="#1d4ed8">S₁</text>
        <text x="66" y="124" text-anchor="end" font-size="10.5" font-weight="700" fill="#1d4ed8">S₂</text>
        <text x="58" y="102" text-anchor="end" font-size="11" font-weight="700" fill="#0f766e">d</text>
        <line x1="86" y1="98" x2="292" y2="98" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
        <line x1="86" y1="76" x2="292" y2="52" stroke="#16a34a" stroke-width="1.8"/>
        <line x1="86" y1="120" x2="292" y2="52" stroke="#16a34a" stroke-width="1.8"/>
        <rect x="292" y="22" width="10" height="154" fill="#1e293b"/>
        <circle cx="297" cy="98" r="4.5" fill="#4ade80"/>
        <circle cx="297" cy="52" r="4.5" fill="#4ade80"/>
        <circle cx="297" cy="144" r="4.5" fill="#4ade80"/>
        <text x="310" y="56" font-size="10.5" font-weight="700" fill="#15803d">A₁</text>
        <text x="310" y="102" font-size="10.5" font-weight="700" fill="#15803d">A₀</text>
        <text x="310" y="148" font-size="10.5" font-weight="700" fill="#15803d">A₁</text>
        <text x="276" y="78" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">x</text>
        <text x="190" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">ระยะถึงฉาก L</text>
      `,
      eq: `<span class="eq-line">แถบสว่าง: <span style="color:#38bdf8;"><var>d</var> sinθ = <var>d</var>${fracHTML('<var>x</var>', '<var>L</var>')} = <var>n</var>λ</span></span><span class="eq-line">แถบมืด: <span style="color:#fbbf24;"><var>d</var> sinθ = (<var>n</var> − ½)λ</span> &nbsp;|&nbsp; Δ<var>x</var> = ${fracHTML('λ<var>L</var>', '<var>d</var>')}</span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'blue',
      title: 'การเลี้ยวเบนผ่านสลิตเดี่ยว (แถบสว่างกลางกว้าง 2 เท่า)',
      svg: `
        <rect x="65" y="22" width="10" height="58" fill="#334155"/>
        <rect x="65" y="114" width="10" height="60" fill="#334155"/>
        <text x="56" y="101" text-anchor="end" font-size="11.5" font-weight="700" fill="#1d4ed8">a</text>
        <line x1="75" y1="97" x2="262" y2="97" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
        <line x1="75" y1="97" x2="262" y2="54" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2"/>
        <line x1="75" y1="97" x2="262" y2="140" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2"/>
        <line x1="262" y1="22" x2="262" y2="174" stroke="#1e293b" stroke-width="3"/>
        <path d="M 262 24 C 276 32 276 42 262 54 C 340 72 340 122 262 140 C 276 152 276 162 262 170" fill="#fecaca" fill-opacity="0.7" stroke="#dc2626" stroke-width="2.2"/>
        <text x="252" y="57" text-anchor="end" font-size="10.5" font-weight="700" fill="#dc2626">N₁</text>
        <text x="252" y="143" text-anchor="end" font-size="10.5" font-weight="700" fill="#dc2626">N₁</text>
        <text x="318" y="101" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">W₀ = 2x₁</text>
      `,
      eq: `<span class="eq-line">แถบมืด: &nbsp;<span style="color:#fbbf24;"><var>a</var> sinθ = <var>a</var>${fracHTML('<var>x</var>', '<var>L</var>')} = <var>n</var>λ</span> &nbsp;(<var>n</var> = 1, 2, ...)</span><span class="eq-line">ความกว้างแถบสว่างกลาง: &nbsp;<span style="color:#38bdf8;"><var>W</var><sub>0</sub> = ${fracHTML('2λ<var>L</var>', '<var>a</var>')}</span></span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'green',
      title: 'เกรตติงกับแสงขาว (แยกสเปกตรัมม่วงใกล้–แดงไกล)',
      svg: `
        <line x1="25" y1="98" x2="96" y2="98" stroke="#64748b" stroke-width="4"/>
        <text x="55" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">แสงขาว</text>
        <rect x="96" y="34" width="10" height="128" fill="#1e293b"/>
        <line x1="106" y1="98" x2="295" y2="98" stroke="#94a3b8" stroke-width="2.6"/>
        <line x1="106" y1="98" x2="295" y2="62" stroke="#7c3aed" stroke-width="2.2"/>
        <line x1="106" y1="98" x2="295" y2="46" stroke="#16a34a" stroke-width="2.2"/>
        <line x1="106" y1="98" x2="295" y2="28" stroke="#dc2626" stroke-width="2.2"/>
        <line x1="106" y1="98" x2="295" y2="134" stroke="#7c3aed" stroke-width="2.2"/>
        <line x1="106" y1="98" x2="295" y2="150" stroke="#16a34a" stroke-width="2.2"/>
        <line x1="106" y1="98" x2="295" y2="168" stroke="#dc2626" stroke-width="2.2"/>
        <line x1="295" y1="18" x2="295" y2="180" stroke="#1e293b" stroke-width="3.5"/>
        <text x="303" y="32" font-size="10.5" font-weight="700" fill="#dc2626">แดง</text>
        <text x="303" y="66" font-size="10.5" font-weight="700" fill="#7c3aed">ม่วง</text>
        <text x="303" y="102" font-size="10.5" font-weight="700" fill="#334155">ขาว (n=0)</text>
        <text x="303" y="138" font-size="10.5" font-weight="700" fill="#7c3aed">ม่วง</text>
        <text x="303" y="172" font-size="10.5" font-weight="700" fill="#dc2626">แดง</text>
      `,
      eq: `<span class="eq-line"><span style="color:#38bdf8;"><var>d</var> sinθ = <var>n</var>λ</span> &nbsp;โดย <var>d</var> = ${fracHTML('1', '<var>N</var>')}</span><span class="eq-line">λ มาก → เบนมาก (สีแดงอยู่ไกลแถบกลางกว่าสีม่วง)</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'green',
      title: 'เทียบกราฟความเข้มแสง: สลิตคู่ vs สลิตเดี่ยว vs เกรตติง',
      svg: `
        <text x="26" y="24" font-size="10.5" font-weight="700" fill="#1d4ed8">สลิตคู่ (แถบกว้างเท่ากัน)</text>
        <path d="M 30 60 Q 55 24 80 60 Q 105 24 130 60 Q 155 24 180 60 Q 205 24 230 60 Q 255 24 280 60 Q 305 24 330 60" fill="none" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="25" y1="60" x2="335" y2="60" stroke="#94a3b8" stroke-width="1"/>

        <text x="26" y="84" font-size="10.5" font-weight="700" fill="#0f766e">สลิตเดี่ยว (แถบกลางกว้างและสูงเด่น)</text>
        <path d="M 30 120 Q 55 110 80 120 Q 105 104 130 120 Q 180 62 230 120 Q 255 104 280 120 Q 305 110 330 120" fill="none" stroke="#0f766e" stroke-width="2.2"/>
        <line x1="25" y1="120" x2="335" y2="120" stroke="#94a3b8" stroke-width="1"/>

        <text x="26" y="144" font-size="10.5" font-weight="700" fill="#dc2626">เกรตติง (ยอดแหลมคมชัดมาก)</text>
        <path d="M 30 180 L 74 180 L 80 144 L 86 180 L 174 180 L 180 144 L 186 180 L 274 180 L 280 144 L 286 180 L 330 180" fill="none" stroke="#dc2626" stroke-width="2.2"/>
        <line x1="25" y1="180" x2="335" y2="180" stroke="#94a3b8" stroke-width="1"/>
      `,
      eq: `<span class="eq-line">สลิตคู่: แถบสม่ำเสมอ &nbsp;|&nbsp; สลิตเดี่ยว: กลางกว้าง 2 เท่า</span><span class="eq-line">เกรตติง: จำนวนช่องมาก → <span style="color:#38bdf8;">แถบสว่างยิ่งแคบและคมชัด</span></span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: '',
      title: 'โพลาไรเซชันผ่านแผ่นโพลารอยด์ 2 แผ่น (กฎของมาลุส)',
      svg: `
        <line x1="25" y1="100" x2="330" y2="100" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>
        <line x1="56" y1="74" x2="56" y2="126" stroke="#dc2626" stroke-width="2"/>
        <line x1="34" y1="88" x2="78" y2="112" stroke="#dc2626" stroke-width="2"/>
        <line x1="34" y1="112" x2="78" y2="88" stroke="#dc2626" stroke-width="2"/>
        <text x="56" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">แสงไม่โพลาไรซ์ (I₀)</text>

        <rect x="112" y="46" width="28" height="108" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="126" y1="56" x2="126" y2="144" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="4 2"/>
        <text x="126" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">แผ่น 1</text>

        <line x1="176" y1="68" x2="176" y2="132" stroke="#1d4ed8" stroke-width="2.4"/>
        <text x="175" y="156" text-anchor="end" font-size="10.5" font-weight="700" fill="#1d4ed8">I₁ =</text>
        <text x="185" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">I₀</text>
        <line x1="178" y1="153" x2="192" y2="153" stroke="#1d4ed8" stroke-width="1.3"/>
        <text x="185" y="163" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">2</text>

        <rect x="218" y="46" width="28" height="108" rx="4" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
        <line x1="224" y1="62" x2="240" y2="138" stroke="#0f766e" stroke-width="2" stroke-dasharray="4 2"/>
        <text x="232" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">แผ่น 2 (มุม θ)</text>

        <line x1="286" y1="80" x2="298" y2="120" stroke="#0f766e" stroke-width="2.4"/>
        <text x="296" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">I₂ = I₁cos²θ</text>
      `,
      eq: `<span class="eq-line">แผ่นแรก: <var>I</var><sub>1</sub> = ${fracHTML('<var>I</var><sub>0</sub>', '2')} &nbsp;|&nbsp; แผ่นสอง: <span style="color:#38bdf8;"><var>I</var><sub>2</sub> = <var>I</var><sub>1</sub> cos²θ</span></span><span class="eq-line">ถ้าตั้งฉากกัน (θ = 90°) ⇒ แสงผ่านไม่ได้ (<var>I</var><sub>2</sub> = 0)</span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: '',
      title: 'การกระเจิงของแสงในชั้นบรรยากาศ (Rayleigh Scattering)',
      svg: `
        <circle cx="54" cy="96" r="24" fill="#fef08a" stroke="#ca8a04" stroke-width="2.2"/>
        <text x="54" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">ดวงอาทิตย์</text>
        <line x1="82" y1="96" x2="178" y2="96" stroke="#f59e0b" stroke-width="3" marker-end="url(#c10Red)"/>
        <circle cx="194" cy="96" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="194" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">โมเลกุลอากาศ</text>

        <line x1="194" y1="84" x2="194" y2="34" stroke="#2563eb" stroke-width="2.2" marker-end="url(#c10Blue)"/>
        <line x1="186" y1="88" x2="152" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#c10Blue)"/>
        <line x1="202" y1="88" x2="236" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#c10Blue)"/>
        <text x="194" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">แสงสีฟ้า (λ สั้น) กระเจิงทุกทิศ</text>

        <line x1="206" y1="96" x2="322" y2="96" stroke="#dc2626" stroke-width="2.8" marker-end="url(#c10Red)"/>
        <text x="274" y="85" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">สีแดง–ส้ม (λ ยาว)</text>
        <text x="274" y="114" text-anchor="middle" font-size="10" font-weight="600" fill="#991b1b">ทะลุผ่านไปได้ไกล</text>
      `,
      eq: `<span class="eq-line">ความเข้มกระเจิง: &nbsp;<span style="color:#38bdf8;"><var>I</var> ∝ ${fracHTML('1', 'λ⁴')}</span> (λ ยิ่งสั้น ยิ่งกระเจิงมาก)</span><span class="eq-line">กลางวันเห็นฟ้าสีน้ำเงิน | ตอนเย็นเห็นดวงอาทิตย์สีแดงส้ม</span>`
    }
  ];

  document.getElementById('ch10CasesGrid').innerHTML = cases.map(c => `
    <div class="decomp-card">
      <h5><span class="pill ${c.badgeClass}">${c.badge}</span> ${c.title}</h5>
      <div class="decomp-svg-wrap">
        <svg viewBox="0 0 360 198" width="100%" height="auto">${markerDefs}${c.svg}</svg>
      </div>
      <div class="decomp-eq">${c.eq}</div>
    </div>
  `).join('');
}

// ==================== CH 10: INTERACTIVE WAVE OPTICS SIMULATOR ====================
let opticsMode = 'double'; // 'double' | 'single' | 'grating' | 'white'

function wavelengthToRGB(nm) {
  let r = 0, g = 0, b = 0;
  if (nm >= 380 && nm < 440) {
    r = -(nm - 440) / (440 - 380); g = 0; b = 1;
  } else if (nm >= 440 && nm < 490) {
    r = 0; g = (nm - 440) / (490 - 440); b = 1;
  } else if (nm >= 490 && nm < 510) {
    r = 0; g = 1; b = -(nm - 510) / (510 - 490);
  } else if (nm >= 510 && nm < 580) {
    r = (nm - 510) / (580 - 510); g = 1; b = 0;
  } else if (nm >= 580 && nm < 645) {
    r = 1; g = -(nm - 645) / (645 - 580); b = 0;
  } else if (nm >= 645 && nm <= 750) {
    r = 1; g = 0; b = 0;
  }
  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
}

function getColorNameThai(nm) {
  if (nm < 445) return 'ม่วง–คราม';
  if (nm < 490) return 'น้ำเงิน';
  if (nm < 515) return 'เขียวอมฟ้า';
  if (nm < 565) return 'เขียว';
  if (nm < 595) return 'เหลือง';
  if (nm < 625) return 'ส้ม';
  return 'แดง';
}

function setOpticsMode(mode) {
  opticsMode = mode;
  document.querySelectorAll('#sec-ch10-sim .btn-sm.outline').forEach(b => b.classList.remove('active-tab'));
  const mapBtn = {
    double: 'btnOptDouble',
    single: 'btnOptSingle',
    grating: 'btnOptGrating',
    white: 'btnOptWhite'
  };
  if (mapBtn[mode]) document.getElementById(mapBtn[mode]).classList.add('active-tab');

  const gapSlider = document.getElementById('sliderOptGap');
  const gapTitle = document.getElementById('lblOptGapTitle');
  const gapUnit = document.getElementById('lblOptGapUnit');
  const lamGroup = document.getElementById('optLamGroup');
  const colorPresets = document.getElementById('optColorPresets');

  const isWhite = mode === 'white';
  lamGroup.style.display = isWhite ? 'none' : 'block';
  colorPresets.style.display = isWhite ? 'none' : 'flex';

  if (mode === 'double') {
    gapTitle.innerHTML = 'ระยะห่างช่องสลิตคู่ (<var>d</var>)';
    gapUnit.textContent = 'mm';
    gapSlider.min = 1; gapSlider.max = 10; gapSlider.step = 0.5; gapSlider.value = 4; // val * 0.05 = 0.05..0.50 mm
  } else if (mode === 'single') {
    gapTitle.innerHTML = 'ความกว้างช่องสลิตเดี่ยว (<var>a</var>)';
    gapUnit.textContent = 'mm';
    gapSlider.min = 1; gapSlider.max = 10; gapSlider.step = 0.5; gapSlider.value = 3; // val * 0.05 = 0.05..0.50 mm
  } else {
    gapTitle.innerHTML = 'จำนวนช่องเกรตติง (<var>N</var>)';
    gapUnit.textContent = 'ช่อง/mm';
    gapSlider.min = 100; gapSlider.max = 600; gapSlider.step = 50; gapSlider.value = 300;
  }

  drawOpticsCanvas();
}

function setOpticsLambda(nm) {
  document.getElementById('sliderOptLam').value = nm;
  drawOpticsCanvas();
}

function drawOpticsCanvas() {
  const canvas = document.getElementById('opticsCanvas');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const W = 720, H = 315;
  if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
    canvas.width = W * dpr;
    canvas.height = H * dpr;
  }
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);

  const lamNm = parseFloat(document.getElementById('sliderOptLam').value);
  const lamM = lamNm * 1e-9;
  const L = parseFloat(document.getElementById('sliderOptL').value);
  const rawGap = parseFloat(document.getElementById('sliderOptGap').value);

  document.getElementById('lblOptLam').textContent = lamNm;
  document.getElementById('lblOptL').textContent = L.toFixed(2);

  let dM = 0.2e-3;
  let NperMm = 300;
  if (opticsMode === 'double' || opticsMode === 'single') {
    const mmVal = rawGap * 0.05;
    dM = mmVal * 1e-3;
    document.getElementById('lblOptGap').textContent = mmVal.toFixed(2);
  } else {
    NperMm = rawGap;
    dM = 1e-3 / NperMm;
    document.getElementById('lblOptGap').textContent = NperMm.toFixed(0);
  }

  // Dark optical bench background
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  const padL = 44, padR = 24;
  const plotW = W - padL - padR;
  const centerX = padL + plotW / 2;

  // Screen band region (top) & Intensity Graph region (bottom)
  const screenTop = 34, screenH = 82;
  const graphTop = 148, graphBottom = 278;
  const graphH = graphBottom - graphTop;

  // Physical x-range shown on screen
  const maxXScreenM = (opticsMode === 'grating' || opticsMode === 'white') ? 0.90 : 0.025; // ±90 cm for grating, ±2.5 cm for slits

  // Title
  ctx.font = 'bold 12px "IBM Plex Sans Thai", sans-serif';
  ctx.fillStyle = '#e2e8f0';
  ctx.textAlign = 'left';
  const titleMap = {
    double: 'ภาพแถบแทรกสอดบนฉากจริง (สลิตคู่) และกราฟความเข้มแสง I(x)',
    single: 'ภาพแถบเลี้ยวเบนบนฉากจริง (สลิตเดี่ยว) และกราฟความเข้มแสง I(x)',
    grating: 'ภาพเส้นสว่างบนฉากจริง (เกรตติงเลี้ยวเบน) และกราฟความเข้มแสง I(x)',
    white: 'สเปกตรัมแสงขาวผ่านเกรตติง (แถบกลางสีขาว • n=1, 2 แยกสีม่วง → แดง)'
  };
  ctx.fillText(titleMap[opticsMode], padL, 21);

  // Screen border
  ctx.fillStyle = '#020617';
  ctx.fillRect(padL, screenTop, plotW, screenH);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(padL, screenTop, plotW, screenH);

  const rgb = wavelengthToRGB(lamNm);
  const badge = document.getElementById('badgeOptLam');
  if (badge && opticsMode !== 'white') {
    badge.style.background = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.16)`;
    badge.style.borderColor = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.55)`;
    badge.style.color = '#0f172a';
  }

  if (opticsMode === 'white') {
    // Superpose 24 wavelengths from 400 to 700 nm across screen
    const nSlitsVisual = 9;
    const specWaves = [];
    for (let nm = 400; nm <= 700; nm += 10) {
      specWaves.push({ nm, m: nm * 1e-9, col: wavelengthToRGB(nm) });
    }

    const curvePts = [];
    for (let px = 0; px < plotW; px++) {
      const xM = ((px - plotW / 2) / (plotW / 2)) * maxXScreenM;
      const sinTh = xM / Math.sqrt(xM * xM + L * L);
      let sumR = 0, sumG = 0, sumB = 0, totalI = 0;

      for (let j = 0; j < specWaves.length; j++) {
        const sw = specWaves[j];
        const beta = (Math.PI * dM * sinTh) / sw.m;
        const sinB = Math.sin(beta);
        let inten = 1;
        if (Math.abs(sinB) > 1e-6) {
          const num = Math.sin(nSlitsVisual * beta);
          inten = Math.pow(num / (nSlitsVisual * sinB), 2);
        }
        sumR += sw.col.r * inten;
        sumG += sw.col.g * inten;
        sumB += sw.col.b * inten;
        totalI += inten;
      }

      const normR = Math.min(255, Math.round(sumR * 0.42));
      const normG = Math.min(255, Math.round(sumG * 0.42));
      const normB = Math.min(255, Math.round(sumB * 0.42));
      ctx.fillStyle = `rgb(${normR}, ${normG}, ${normB})`;
      ctx.fillRect(padL + px, screenTop + 1, 1.5, screenH - 2);

      curvePts.push(Math.min(1, totalI / 8));
    }

    // Draw total white-light intensity envelope below
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let px = 0; px < plotW; px++) {
      const gy = graphBottom - curvePts[px] * graphH;
      if (px === 0) ctx.moveTo(padL + px, gy);
      else ctx.lineTo(padL + px, gy);
    }
    ctx.stroke();

    // Annotate orders n = 0, 1, 2
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.fillText('n=0 (ขาว)', centerX, screenTop + screenH + 15);
    for (let n = 1; n <= 2; n++) {
      const sinMid = (n * 550e-9) / dM;
      if (sinMid < 0.92) {
        const xPosM = L * Math.tan(Math.asin(sinMid));
        if (xPosM < maxXScreenM * 0.94) {
          const offsetPx = (xPosM / maxXScreenM) * (plotW / 2);
          ctx.fillStyle = '#fbbf24';
          ctx.fillText(`สเปกตรัม n=${n}`, centerX + offsetPx, screenTop + screenH + 15);
          ctx.fillText(`สเปกตรัม n=${n}`, centerX - offsetPx, screenTop + screenH + 15);
        }
      }
    }
  } else {
    // Monochromatic modes: double, single, grating
    const curveVals = [];
    for (let px = 0; px < plotW; px++) {
      const xM = ((px - plotW / 2) / (plotW / 2)) * maxXScreenM;
      const sinTh = xM / Math.sqrt(xM * xM + L * L);
      let inten = 0;

      if (opticsMode === 'double') {
        const delta = (Math.PI * dM * sinTh) / lamM;
        const envArg = (Math.PI * (dM * 0.22) * sinTh) / lamM;
        const env = Math.abs(envArg) < 1e-6 ? 1 : Math.pow(Math.sin(envArg) / envArg, 2);
        inten = Math.pow(Math.cos(delta), 2) * (0.25 + 0.75 * env);
      } else if (opticsMode === 'single') {
        const alpha = (Math.PI * dM * sinTh) / lamM;
        inten = Math.abs(alpha) < 1e-6 ? 1 : Math.pow(Math.sin(alpha) / alpha, 2);
      } else {
        // Grating (use 12 effective slits for crisp visible fringes)
        const nEff = 12;
        const beta = (Math.PI * dM * sinTh) / lamM;
        const sinB = Math.sin(beta);
        inten = Math.abs(sinB) < 1e-6 ? 1 : Math.pow(Math.sin(nEff * beta) / (nEff * sinB), 2);
      }

      curveVals.push(inten);

      // Gamma boost so dim secondary maxima are visible on screen like real eye response
      const vis = Math.pow(inten, 0.58);
      ctx.fillStyle = `rgb(${Math.round(rgb.r * vis)}, ${Math.round(rgb.g * vis)}, ${Math.round(rgb.b * vis)})`;
      ctx.fillRect(padL + px, screenTop + 1, 1.5, screenH - 2);
    }

    // Draw Intensity Graph
    ctx.strokeStyle = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
    ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.22)`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(padL, graphBottom);
    for (let px = 0; px < plotW; px++) {
      const gy = graphBottom - curveVals[px] * graphH;
      ctx.lineTo(padL + px, gy);
    }
    ctx.lineTo(padL + plotW, graphBottom);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Mark key positions (A0, A1 or N1)
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText('A₀', centerX, screenTop + screenH + 14);

    const sinFirst = lamM / dM;
    if (sinFirst < 0.95) {
      const x1M = L * Math.tan(Math.asin(sinFirst));
      if (x1M < maxXScreenM * 0.95) {
        const offPx = (x1M / maxXScreenM) * (plotW / 2);
        const lbl = opticsMode === 'single' ? 'N₁' : 'A₁';
        ctx.fillStyle = opticsMode === 'single' ? '#f87171' : '#38bdf8';
        ctx.fillText(lbl, centerX + offPx, screenTop + screenH + 14);
        ctx.fillText(lbl, centerX - offPx, screenTop + screenH + 14);
      }
    }
  }

  // Graph axes & ruler
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(padL, graphBottom);
  ctx.lineTo(padL + plotW, graphBottom);
  ctx.moveTo(centerX, graphTop - 6);
  ctx.lineTo(centerX, graphBottom + 5);
  ctx.stroke();

  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'center';
  const unitCm = (opticsMode === 'grating' || opticsMode === 'white') ? 'cm' : 'mm';
  const scaleFactor = (opticsMode === 'grating' || opticsMode === 'white') ? 100 : 1000;
  const ticks = [-1, -0.5, 0, 0.5, 1];
  ticks.forEach(tf => {
    const tx = centerX + tf * (plotW / 2);
    const valDisp = tf * maxXScreenM * scaleFactor;
    ctx.fillText(`${valDisp > 0 ? '+' : ''}${valDisp.toFixed(0)} ${unitCm}`, tx, graphBottom + 18);
  });

  ctx.textAlign = 'right';
  ctx.fillText('I_max', padL - 6, graphTop + 6);
  ctx.fillText('0', padL - 6, graphBottom + 3);

  ctx.restore();

  // Reading box output
  const readingEl = document.getElementById('opticsReading');
  if (opticsMode === 'double') {
    const dxMm = ((lamM * L) / dM) * 1000;
    const dark1Mm = dxMm * 0.5;
    readingEl.innerHTML = `
      <div>• โหมด <strong>สลิตคู่</strong> | แสงสี <strong>${getColorNameThai(lamNm)}</strong> (λ = ${lamNm} nm), d = ${(dM * 1000).toFixed(2)} mm, L = ${L.toFixed(2)} m</div>
      <div style="margin-top:4px;">• ระยะห่างแถบสว่างติดกัน (<strong>Δ<var>x</var> = ${fracHTML('λ<var>L</var>', '<var>d</var>')}</strong>) = <span class="highlight">${dxMm.toFixed(2)} mm</span> &nbsp;|&nbsp; ตำแหน่งแถบมืดแรก (<strong>N₁</strong>) = <strong>±${dark1Mm.toFixed(2)} mm</strong></div>
      <div class="sub">สังเกต: ยิ่งเพิ่ม λ (ไปทางสีแดง) หรือลดระยะช่อง d แถบสว่างจะยิ่งขยายกว้างห่างกันมากขึ้น</div>
    `;
  } else if (opticsMode === 'single') {
    const x1Mm = ((lamM * L) / dM) * 1000;
    const w0Mm = 2 * x1Mm;
    readingEl.innerHTML = `
      <div>• โหมด <strong>สลิตเดี่ยว</strong> | แสงสี <strong>${getColorNameThai(lamNm)}</strong> (λ = ${lamNm} nm), ช่องกว้าง a = ${(dM * 1000).toFixed(2)} mm, L = ${L.toFixed(2)} m</div>
      <div style="margin-top:4px;">• แถบมืดแรก (<strong>N₁</strong>) อยู่ห่างกลาง = <strong>±${x1Mm.toFixed(2)} mm</strong> &nbsp;|&nbsp; ความกว้างแถบสว่างกลาง (<strong><var>W</var>₀ = ${fracHTML('2λ<var>L</var>', '<var>a</var>')}</strong>) = <span class="highlight">${w0Mm.toFixed(2)} mm</span></div>
      <div class="sub">สังเกต: ช่องสลิตยิ่งแคบ (a น้อย) แสงยิ่งเลี้ยวเบนบานออกมาก ทำให้แถบสว่างกลางกว้างขึ้นชัดเจน</div>
    `;
  } else if (opticsMode === 'grating') {
    const dUm = dM * 1e6;
    const nMax = Math.floor(dM / lamM);
    const sin1 = lamM / dM;
    const th1Deg = sin1 <= 1 ? (Math.asin(sin1) * 180) / Math.PI : null;
    const x1Cm = th1Deg !== null ? L * Math.tan(Math.asin(sin1)) * 100 : null;
    readingEl.innerHTML = `
      <div>• โหมด <strong>เกรตติง</strong> | N = <strong>${NperMm} ช่อง/mm</strong> ⇒ ระยะช่อง <strong><var>d</var> = ${fracHTML('1', '<var>N</var>')}</strong> = <span class="highlight">${dUm.toFixed(2)} µm</span></div>
      <div style="margin-top:4px;">• แถบสว่างลำดับที่ 1 (n=1): มุม <strong>θ₁</strong> = <span class="highlight">${th1Deg !== null ? th1Deg.toFixed(2) + '°' : 'ไม่เกิด'}</span> &nbsp;|&nbsp; ระยะบนฉาก <strong>x₁ = L tanθ₁</strong> = <strong>${x1Cm !== null ? x1Cm.toFixed(1) + ' cm' : '—'}</strong></div>
      <div style="margin-top:4px;">• ลำดับสูงสุดที่เกิดได้ (<strong><var>n</var><sub>max</sub> = ⌊${fracHTML('<var>d</var>', 'λ')}⌋</strong>) = <strong>${nMax}</strong> &nbsp;⇒&nbsp; จำนวนแถบสว่างทั้งหมด (<strong>2n<sub>max</sub> + 1</strong>) = <span class="highlight">${2 * nMax + 1} แถบ</span></div>
    `;
  } else {
    const dUm = dM * 1e6;
    const thViolet = (Math.asin(Math.min(1, 400e-9 / dM)) * 180) / Math.PI;
    const thRed = (Math.asin(Math.min(1, 700e-9 / dM)) * 180) / Math.PI;
    readingEl.innerHTML = `
      <div>• โหมด <strong>เกรตติง + แสงขาว</strong> | N = <strong>${NperMm} ช่อง/mm</strong> (d = ${dUm.toFixed(2)} µm)</div>
      <div style="margin-top:4px;">• สเปกตรัมลำดับที่ 1 (n=1): แสงม่วง (400 nm) เบน <strong>θ = ${thViolet.toFixed(1)}°</strong> → แสงแดง (700 nm) เบน <span class="highlight">θ = ${thRed.toFixed(1)}°</span></div>
      <div class="sub">สังเกต: แถบกลาง (n = 0) ทุกสีซ้อนทับกันเป็นสีขาว ส่วนลำดับถัดไปสีม่วงจะอยู่ใกล้แถบกลางและสีแดงอยู่ไกลสุดเสมอ</div>
    `;
  }
}
