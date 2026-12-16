// ==================== CH 1: VERNIER & MICROMETER ANATOMY ====================
function buildCh1Anatomy() {
  const vStage = document.getElementById('vernierAnatomyStage');
  if (vStage) {
    vStage.innerHTML = `
      <svg viewBox="0 0 740 165" width="100%" height="auto" style="font-family: 'Sarabun', 'IBM Plex Sans Thai', sans-serif;">
        <rect x="10" y="10" width="720" height="145" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
        <text x="370" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ส่วนประกอบหลักของเวอร์เนียร์คาลิเปอร์ (Vernier Caliper)</text>
        <!-- Main Beam -->
        <rect x="95" y="68" width="560" height="26" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
        <!-- Fixed Upper & Lower Jaws -->
        <polygon points="95,68 95,36 112,36 124,68" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
        <polygon points="95,94 95,142 114,142 128,94" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
        <!-- Sliding Vernier Carriage -->
        <rect x="155" y="63" width="145" height="36" rx="4" fill="#dbeafe" fill-opacity="0.85" stroke="#2563eb" stroke-width="1.5"/>
        <polygon points="155,63 155,36 172,36 184,63" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
        <polygon points="155,99 155,142 174,142 188,99" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
        <!-- Depth Rod -->
        <rect x="655" y="78" width="55" height="6" fill="#94a3b8" stroke="#475569"/>
        <!-- Labels -->
        <text x="52" y="50" font-size="11" font-weight="600" fill="#1e40af">เขี้ยววัดใน</text>
        <line x1="88" y1="47" x2="104" y2="47" stroke="#2563eb" stroke-dasharray="2,2"/>
        <text x="48" y="128" font-size="11" font-weight="600" fill="#1e40af">ปากวัดนอก</text>
        <line x1="88" y1="125" x2="104" y2="125" stroke="#2563eb" stroke-dasharray="2,2"/>
        <text x="228" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">สเกลเวอร์เนียร์ (เลื่อนได้)</text>
        <text x="460" y="85" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">สเกลหลัก (Main Scale)</text>
        <text x="682" y="66" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">ก้านวัดลึก</text>
      </svg>
    `;
  }

  const mStage = document.getElementById('microAnatomyStage');
  if (mStage) {
    mStage.innerHTML = `
      <svg viewBox="0 0 740 165" width="100%" height="auto" style="font-family: 'Sarabun', 'IBM Plex Sans Thai', sans-serif;">
        <rect x="10" y="10" width="720" height="145" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
        <text x="370" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ส่วนประกอบหลักของไมโครมิเตอร์ (Micrometer Screw Gauge)</text>
        <!-- U-Frame -->
        <path d="M 110,75 C 110,145 270,145 270,75" fill="none" stroke="#64748b" stroke-width="14" stroke-linecap="round"/>
        <!-- Anvil & Spindle -->
        <rect x="105" y="64" width="38" height="18" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
        <rect x="185" y="66" width="85" height="14" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
        <!-- Sleeve & Thimble & Ratchet -->
        <rect x="270" y="56" width="140" height="34" rx="3" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
        <line x1="275" y1="73" x2="405" y2="73" stroke="#0f172a" stroke-width="1.2"/>
        <rect x="410" y="50" width="135" height="46" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
        <rect x="545" y="60" width="55" height="26" rx="4" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.5"/>
        <!-- Labels -->
        <text x="124" y="52" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">ทั่ง (Anvil)</text>
        <text x="225" y="52" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">แกนหมุน (Spindle)</text>
        <text x="340" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">ปลอกสเกลหลัก (Sleeve)</text>
        <text x="477" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">ปลอกหมุนวัด (Thimble)</text>
        <text x="575" y="48" text-anchor="middle" font-size="11" font-weight="600" fill="#1e40af">ปุ่มกระทบ</text>
        <text x="190" y="148" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">โครงรูปตัวยู (Frame)</text>
      </svg>
    `;
  }
}

function updatePrefixConv() {
  const valEl = document.getElementById('convVal');
  const fromEl = document.getElementById('convFrom');
  const toEl = document.getElementById('convTo');
  const outEl = document.getElementById('convOutput');
  if (!valEl || !fromEl || !toEl || !outEl) return;

  const symMap = {
    '18': 'E', '15': 'P', '12': 'T', '9': 'G', '6': 'M', '3': 'k',
    '2': 'h', '1': 'da', '0': '', '-1': 'd', '-2': 'c', '-3': 'm',
    '-6': 'µ', '-9': 'n', '-12': 'p', '-15': 'f', '-18': 'a'
  };

  const val = parseFloat(valEl.value);
  const fromExp = parseInt(fromEl.value, 10);
  const toExp = parseInt(toEl.value, 10);
  if (Number.isNaN(val)) {
    outEl.innerHTML = '<span style="color:#be123c;font-weight:600;">กรุณากรอกค่าตัวเลขที่ถูกต้อง</span>';
    return;
  }

  const fromSym = symMap[String(fromExp)] ?? '';
  const toSym = symMap[String(toExp)] ?? '';
  const diff = fromExp - toExp;
  const result = val * Math.pow(10, diff);

  let resultStr;
  if (result === 0) {
    resultStr = '0';
  } else if (Math.abs(result) >= 1e7 || Math.abs(result) < 1e-4) {
    const [mantissa, exp] = result.toExponential(4).split('e');
    const cleanM = parseFloat(mantissa).toString();
    const cleanE = parseInt(exp, 10);
    resultStr = `${cleanM} × 10<sup>${cleanE}</sup>`;
  } else {
    resultStr = Number(result.toPrecision(10)).toLocaleString('en-US', { maximumFractionDigits: 8 });
  }

  const fracStep = fracHTML(`10<sup>${fromExp}</sup>`, `10<sup>${toExp}</sup>`);
  outEl.innerHTML = `
    <div class="eq-line">
      <strong>${val} ${fromSym}</strong>
      &nbsp;=&nbsp; ${val} × ${fracStep} ${toSym}
      &nbsp;=&nbsp; ${val} × 10<sup>${fromExp} − (${toExp})</sup> ${toSym}
      &nbsp;=&nbsp; ${val} × 10<sup>${diff}</sup> ${toSym}
    </div>
    <div style="margin-top:6px; color:var(--primary-dark); font-size:1.02rem;">
      คำตอบสุทธิ: <strong>${resultStr} ${toSym}</strong>
    </div>
  `;
}

function renderVernier() {
  const slider = document.getElementById('vernierSlider');
  if (!slider) return;
  const ticks = parseInt(slider.value, 10);
  const val = ticks * 0.05;
  document.getElementById('lblVernierVal').textContent = val.toFixed(2) + ' mm';

  let mainMm = Math.floor(val + 1e-6);
  let vIdx = Math.round((val - mainMm) / 0.05);
  if (vIdx >= 20) {
    mainMm += 1;
    vIdx = 0;
  }

  const pxPerMm = 13.5;
  const startX = 48;
  const zeroX = startX + val * pxPerMm;

  let mainTicks = '';
  for (let m = 0; m <= 50; m++) {
    const x = startX + m * pxPerMm;
    const isTen = m % 10 === 0;
    const isFive = m % 5 === 0;
    const h = isTen ? 22 : (isFive ? 16 : 11);
    mainTicks += `<line x1="${x}" y1="${74 - h}" x2="${x}" y2="74" stroke="#1e293b" stroke-width="${isTen ? 1.8 : 1.1}"/>`;
    if (isTen) {
      mainTicks += `<text x="${x}" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">${m}</text>`;
    }
  }

  let vernierTicks = '';
  const vStepPx = 0.95 * pxPerMm;
  for (let i = 0; i <= 20; i++) {
    const vx = zeroX + i * vStepPx;
    const isMajor = i % 2 === 0;
    const isMatch = i === vIdx;
    const h = isMajor ? 20 : 13;
    vernierTicks += `<line x1="${vx}" y1="76" x2="${vx}" y2="${76 + h}" stroke="${isMatch ? '#dc2626' : '#1d4ed8'}" stroke-width="${isMatch ? 2.4 : 1.2}"/>`;
    if (isMajor) {
      vernierTicks += `<text x="${vx}" y="110" text-anchor="middle" font-size="10" font-weight="${isMatch ? '700' : '600'}" fill="${isMatch ? '#dc2626' : '#1e3a8a'}">${i / 2}</text>`;
    }
  }

  const matchX = zeroX + vIdx * vStepPx;
  document.getElementById('vernierSvg').innerHTML = `
    <rect x="24" y="26" width="696" height="48" rx="5" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
    ${mainTicks}
    <rect x="${zeroX - 14}" y="76" width="${20 * vStepPx + 28}" height="46" rx="5" fill="#dbeafe" fill-opacity="0.92" stroke="#1d4ed8" stroke-width="1.6"/>
    ${vernierTicks}
    <line x1="${matchX}" y1="30" x2="${matchX}" y2="122" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="${matchX}" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">ขีดที่ ${vIdx} ตรงกัน (${(vIdx * 0.05).toFixed(2)} mm)</text>
  `;

  document.getElementById('vernierReading').innerHTML = `
    <div>• สเกลหลัก (หน้าขีด 0 เวอร์เนียร์) = <strong>${mainMm.toFixed(2)} mm</strong> &nbsp;|&nbsp;
         สเกลเวอร์เนียร์ (ขีดที่ <strong>${vIdx}</strong> × 0.05 mm) = <strong>${(vIdx * 0.05).toFixed(2)} mm</strong></div>
    <div style="margin-top:4px;">• ค่าที่อ่านได้ทั้งหมด = <span class="highlight">${val.toFixed(2)} mm</span> (${(val / 10).toFixed(3)} cm)</div>
  `;
}

function randomizeVernier() {
  const el = document.getElementById('vernierSlider');
  if (!el) return;
  el.value = Math.floor(Math.random() * 860);
  renderVernier();
}

function renderMicrometer() {
  const slider = document.getElementById('microSlider');
  if (!slider) return;
  const ticks = parseInt(slider.value, 10);
  const val = ticks * 0.01;
  document.getElementById('lblMicroVal').textContent = val.toFixed(2) + ' mm';

  let mainHalf = Math.floor((val + 1e-6) / 0.5) * 0.5;
  let tIdx = Math.round((val - mainHalf) / 0.01);
  if (tIdx >= 50) {
    mainHalf += 0.5;
    tIdx = 0;
  }

  // Stationary sleeve coordinates (fixed so main scale NEVER moves)
  const sleeveX = 116;
  const sleeveW = 342;
  const startX = 132;
  const pxPerMm = 20.5; // 15 mm -> 307.5 px (ends at 439.5)
  const edgeX = startX + val * pxPerMm;
  const datumY = 92;

  let sleeveTicks = '';
  for (let m = 0; m <= 15; m++) {
    const x = startX + m * pxPerMm;
    const isFive = m % 5 === 0;
    const isLastWhole = Math.abs(m - mainHalf) < 1e-4;
    sleeveTicks += `<line x1="${x}" y1="${datumY - (isFive ? 22 : 14)}" x2="${x}" y2="${datumY}" stroke="${isLastWhole ? '#2563eb' : '#0f172a'}" stroke-width="${isLastWhole ? 2.4 : (isFive ? 1.8 : 1.2)}"/>`;
    if (isFive) {
      sleeveTicks += `<text x="${x}" y="${datumY - 26}" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">${m}</text>`;
    }
    if (m < 15) {
      const hx = x + 0.5 * pxPerMm;
      const isLastHalf = Math.abs((m + 0.5) - mainHalf) < 1e-4;
      sleeveTicks += `<line x1="${hx}" y1="${datumY}" x2="${hx}" y2="${datumY + 14}" stroke="${isLastHalf ? '#2563eb' : '#475569'}" stroke-width="${isLastHalf ? 2.4 : 1.2}"/>`;
    }
  }

  let thimbleTicks = '';
  for (let offset = -6; offset <= 6; offset++) {
    const div = (tIdx + offset + 50) % 50;
    const y = datumY - offset * 9.5;
    const isCenter = offset === 0;
    const isFive = div % 5 === 0;
    const len = isFive ? 22 : 13;
    thimbleTicks += `<line x1="${edgeX + 2}" y1="${y}" x2="${edgeX + 2 + len}" y2="${y}" stroke="${isCenter ? '#dc2626' : '#0f766e'}" stroke-width="${isCenter ? 2.4 : 1.2}"/>`;
    if (isFive || isCenter) {
      thimbleTicks += `<text x="${edgeX + 27}" y="${y + 4}" font-size="10.5" font-weight="${isCenter ? '700' : '600'}" fill="${isCenter ? '#dc2626' : '#0f766e'}">${div}</text>`;
    }
  }

  const labelX = Math.min(595, edgeX + 146);

  document.getElementById('microSvg').innerHTML = `
    <defs>
      <clipPath id="microExposedClip">
        <rect x="${sleeveX}" y="38" width="${Math.max(0, edgeX - sleeveX)}" height="108"/>
      </clipPath>
    </defs>

    <!-- 1. Stationary Left Frame Collar & Spindle Base (Fixed) -->
    <path d="M 24,148 Q 24,172 64,172 L 96,172 Q 112,172 112,140 L 112,44 Q 112,34 100,34 L 84,34 L 84,136 L 24,136 Z" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>
    <rect x="26" y="76" width="58" height="32" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>
    <text x="55" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">โครงยึดนิ่ง</text>

    <!-- 2. Stationary Main Sleeve (Fixed at sleeveX..sleeveX+sleeveW, revealed up to edgeX) -->
    <rect x="${sleeveX}" y="46" width="${sleeveW}" height="92" rx="4" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
    <g clip-path="url(#microExposedClip)">
      <rect x="${sleeveX}" y="46" width="${sleeveW}" height="92" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
      <line x1="${sleeveX}" y1="${datumY}" x2="${sleeveX + sleeveW}" y2="${datumY}" stroke="#dc2626" stroke-width="1.7"/>
      ${sleeveTicks}
    </g>
    <text x="${sleeveX + 170}" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">ปลอกสเกลหลัก (อยู่นิ่ง 0–15 mm)</text>

    <!-- 3. Sliding & Rotating Thimble + Ratchet Knob (Moves with val) -->
    <polygon points="${edgeX},44 ${edgeX + 46},22 ${edgeX + 46},162 ${edgeX},140" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
    <rect x="${edgeX + 46}" y="22" width="90" height="140" rx="5" fill="#99f6e4" stroke="#0f766e" stroke-width="2"/>
    <rect x="${edgeX + 136}" y="54" width="38" height="76" rx="5" fill="#5eead4" stroke="#0f766e" stroke-width="1.8"/>
    <line x1="${edgeX}" y1="44" x2="${edgeX}" y2="140" stroke="#0f766e" stroke-width="2.6"/>
    ${thimbleTicks}

    <!-- Reference Pointer -->
    <text x="${labelX}" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">▲ ขอบปลอกหมุนอยู่ที่ ${mainHalf.toFixed(2)} mm | เส้นอ้างอิงตรงขีด ${tIdx}</text>
  `;

  document.getElementById('microReading').innerHTML = `
    <div>• สเกลหลักบนปลอกใน (อยู่นิ่ง) = <strong>${mainHalf.toFixed(2)} mm</strong> &nbsp;|&nbsp;
         สเกลปลอกหมุน (ขีดที่ <strong>${tIdx}</strong> × 0.01 mm) = <strong>${(tIdx * 0.01).toFixed(2)} mm</strong></div>
    <div style="margin-top:4px;">• ค่าที่อ่านได้ทั้งหมด = <span class="highlight">${val.toFixed(2)} mm</span></div>
  `;
}

function randomizeMicrometer() {
  const el = document.getElementById('microSlider');
  if (!el) return;
  el.value = Math.floor(Math.random() * 1450);
  renderMicrometer();
}

// ==================== CH 2: SUVAT SOLVER & GRAPHS ====================
function setKinPreset(u, v, a, s, t) {
  document.getElementById('kinU').value = u;
  document.getElementById('kinV').value = v;
  document.getElementById('kinA').value = a;
  document.getElementById('kinS').value = s;
  document.getElementById('kinT').value = t;
  solveKinematics();
}

function solveKinematics() {
  const out = document.getElementById('kinOutput');
  if (!out) return;

  const rawU = document.getElementById('kinU').value.trim();
  const rawV = document.getElementById('kinV').value.trim();
  const rawA = document.getElementById('kinA').value.trim();
  const rawS = document.getElementById('kinS').value.trim();
  const rawT = document.getElementById('kinT').value.trim();

  let u = rawU === '' ? null : parseFloat(rawU);
  let v = rawV === '' ? null : parseFloat(rawV);
  let a = rawA === '' ? null : parseFloat(rawA);
  let s = rawS === '' ? null : parseFloat(rawS);
  let t = rawT === '' ? null : parseFloat(rawT);

  const knownCount = [u, v, a, s, t].filter(x => x !== null && !isNaN(x)).length;
  if (knownCount < 3) {
    out.innerHTML = `<span style="color:#475569;">กรุณากรอกค่าตัวแปรที่ทราบอย่างน้อย <strong>3 ช่อง</strong> (ตอนนี้กรอกแล้ว ${knownCount} ช่อง)</span>`;
    return;
  }
  if (knownCount > 3) {
    out.innerHTML = `<span style="color:#b45309;">กรอกครบ <strong>3 ช่อง</strong> ก็เพียงพอแล้วครับ กรุณาลบช่องที่ไม่ทราบออกให้เหลือ 3 ช่องเพื่อให้ระบบคำนวณ 2 ตัวแปรที่เหลือ</span>`;
    return;
  }

  let steps = [];
  if (u !== null && a !== null && t !== null) {
    v = u + a * t;
    s = u * t + 0.5 * a * t * t;
    steps.push(`หา <var>v</var> จาก <var>v</var> = <var>u</var> + <var>at</var> = ${u} + (${a})(${t}) = <strong>${v.toFixed(2)} m/s</strong>`);
    steps.push(`หา <var>s</var> จาก <var>s</var> = <var>ut</var> + ½<var>at</var>² = (${u})(${t}) + ½(${a})(${t})² = <strong>${s.toFixed(2)} m</strong>`);
  } else if (u !== null && v !== null && t !== null) {
    if (Math.abs(t) < 1e-9) { out.innerHTML = '<span style="color:#dc2626;">เวลา t ต้องไม่เป็น 0</span>'; return; }
    a = (v - u) / t;
    s = ((u + v) / 2) * t;
    steps.push(`หา <var>a</var> จาก <var>a</var> = ${fracHTML('<var>v</var> − <var>u</var>', '<var>t</var>')} = ${fracHTML(`${v} − ${u}`, `${t}`)} = <strong>${a.toFixed(2)} m/s²</strong>`);
    steps.push(`หา <var>s</var> จาก <var>s</var> = ${fracHTML('<var>u</var> + <var>v</var>', '2')} · <var>t</var> = ${fracHTML(`${u} + ${v}`, '2')} × ${t} = <strong>${s.toFixed(2)} m</strong>`);
  } else if (u !== null && v !== null && a !== null) {
    if (Math.abs(a) < 1e-9) { out.innerHTML = '<span style="color:#dc2626;">ความเร่ง a ต้องไม่เป็น 0 เมื่อไม่ทราบเวลา</span>'; return; }
    t = (v - u) / a;
    s = (v * v - u * u) / (2 * a);
    steps.push(`หา <var>t</var> จาก <var>t</var> = ${fracHTML('<var>v</var> − <var>u</var>', '<var>a</var>')} = ${fracHTML(`${v} − ${u}`, `${a}`)} = <strong>${t.toFixed(2)} s</strong>`);
    steps.push(`หา <var>s</var> จาก <var>s</var> = ${fracHTML('<var>v</var>² − <var>u</var>²', '2<var>a</var>')} = ${fracHTML(`${v}² − ${u}²`, `2(${a})`)} = <strong>${s.toFixed(2)} m</strong>`);
  } else if (u !== null && v !== null && s !== null) {
    if (Math.abs(u + v) < 1e-9) { out.innerHTML = '<span style="color:#dc2626;">ผลรวม u + v ต้องไม่เป็น 0</span>'; return; }
    t = (2 * s) / (u + v);
    a = (v * v - u * u) / (2 * s);
    steps.push(`หา <var>t</var> จาก <var>t</var> = ${fracHTML('2<var>s</var>', '<var>u</var> + <var>v</var>')} = ${fracHTML(`2(${s})`, `${u} + ${v}`)} = <strong>${t.toFixed(2)} s</strong>`);
    steps.push(`หา <var>a</var> จาก <var>a</var> = ${fracHTML('<var>v</var>² − <var>u</var>²', '2<var>s</var>')} = <strong>${a.toFixed(2)} m/s²</strong>`);
  } else if (u !== null && a !== null && s !== null) {
    const disc = u * u + 2 * a * s;
    if (disc < 0) { out.innerHTML = '<span style="color:#dc2626;">ค่าภายใต้รากติดลบ (วัตถุเคลื่อนที่ไปไม่ถึงระยะ s นี้)</span>'; return; }
    v = Math.sqrt(disc);
    t = Math.abs(a) < 1e-9 ? s / u : (v - u) / a;
    steps.push(`หา <var>v</var> จาก <var>v</var> = ${sqrtHTML('<var>u</var>² + 2<var>as</var>')} = <strong>${v.toFixed(2)} m/s</strong>`);
    steps.push(`หา <var>t</var> = <strong>${t.toFixed(2)} s</strong>`);
  } else if (v !== null && a !== null && t !== null) {
    u = v - a * t;
    s = v * t - 0.5 * a * t * t;
    steps.push(`หา <var>u</var> จาก <var>u</var> = <var>v</var> − <var>at</var> = <strong>${u.toFixed(2)} m/s</strong>`);
    steps.push(`หา <var>s</var> จาก <var>s</var> = <var>vt</var> − ½<var>at</var>² = <strong>${s.toFixed(2)} m</strong>`);
  } else if (v !== null && a !== null && s !== null) {
    const disc = v * v - 2 * a * s;
    if (disc < 0) { out.innerHTML = '<span style="color:#dc2626;">ค่าภายใต้รากติดลบ (ไม่มีคำตอบจริง)</span>'; return; }
    u = Math.sqrt(disc);
    t = Math.abs(a) < 1e-9 ? s / v : (v - u) / a;
    steps.push(`หา <var>u</var> จาก <var>u</var> = ${sqrtHTML('<var>v</var>² − 2<var>as</var>')} = <strong>${u.toFixed(2)} m/s</strong>`);
    steps.push(`หา <var>t</var> = <strong>${t.toFixed(2)} s</strong>`);
  } else if (u !== null && s !== null && t !== null) {
    if (Math.abs(t) < 1e-9) { out.innerHTML = '<span style="color:#dc2626;">เวลา t ต้องไม่เป็น 0</span>'; return; }
    a = (2 * (s - u * t)) / (t * t);
    v = u + a * t;
    steps.push(`หา <var>a</var> จาก <var>a</var> = ${fracHTML('2(<var>s</var> − <var>ut</var>)', '<var>t</var>²')} = <strong>${a.toFixed(2)} m/s²</strong>`);
    steps.push(`หา <var>v</var> จาก <var>v</var> = <var>u</var> + <var>at</var> = <strong>${v.toFixed(2)} m/s</strong>`);
  } else if (v !== null && s !== null && t !== null) {
    if (Math.abs(t) < 1e-9) { out.innerHTML = '<span style="color:#dc2626;">เวลา t ต้องไม่เป็น 0</span>'; return; }
    a = (2 * (v * t - s)) / (t * t);
    u = v - a * t;
    steps.push(`หา <var>a</var> จาก <var>a</var> = ${fracHTML('2(<var>vt</var> − <var>s</var>)', '<var>t</var>²')} = <strong>${a.toFixed(2)} m/s²</strong>`);
    steps.push(`หา <var>u</var> จาก <var>u</var> = <var>v</var> − <var>at</var> = <strong>${u.toFixed(2)} m/s</strong>`);
  } else if (a !== null && s !== null && t !== null) {
    if (Math.abs(t) < 1e-9) { out.innerHTML = '<span style="color:#dc2626;">เวลา t ต้องไม่เป็น 0</span>'; return; }
    u = (s - 0.5 * a * t * t) / t;
    v = u + a * t;
    steps.push(`หา <var>u</var> จาก <var>u</var> = ${fracHTML('<var>s</var> − ½<var>at</var>²', '<var>t</var>')} = <strong>${u.toFixed(2)} m/s</strong>`);
    steps.push(`หา <var>v</var> จาก <var>v</var> = <var>u</var> + <var>at</var> = <strong>${v.toFixed(2)} m/s</strong>`);
  }

  out.innerHTML = `
    <div class="math">${steps.join('<br>')}</div>
    <div style="margin-top:8px; padding-top:8px; border-top:1px dashed #cbd5e1; font-size:0.9rem; color:var(--primary-dark);">
      <strong>สรุปครบ 5 ตัวแปร:</strong> u = ${u.toFixed(2)} m/s | v = ${v.toFixed(2)} m/s | a = ${a.toFixed(2)} m/s² | s = ${s.toFixed(2)} m | t = ${t.toFixed(2)} s
    </div>
  `;
}

function buildCh2BasicGraphs() {
  const items = [
    {
      title: 'หยุดนิ่ง (v = 0, a = 0)',
      desc: 's คงที่, v = 0, a = 0',
      svg: `<line x1="25" y1="75" x2="175" y2="75" stroke="#64748b" stroke-width="1.5"/>
            <line x1="25" y1="15" x2="25" y2="75" stroke="#64748b" stroke-width="1.5"/>
            <line x1="25" y1="40" x2="165" y2="40" stroke="#1d4ed8" stroke-width="2.5"/>
            <text x="165" y="33" text-anchor="end" font-size="11" font-weight="700" fill="#1d4ed8">s-t คงที่</text>`
    },
    {
      title: 'ความเร็วคงตัว (v คงที่, a = 0)',
      desc: 's-t เส้นตรงเอียง, v-t ขนานแกน t',
      svg: `<line x1="25" y1="75" x2="175" y2="75" stroke="#64748b" stroke-width="1.5"/>
            <line x1="25" y1="15" x2="25" y2="75" stroke="#64748b" stroke-width="1.5"/>
            <line x1="25" y1="75" x2="165" y2="22" stroke="#0f766e" stroke-width="2.5"/>
            <text x="165" y="20" text-anchor="end" font-size="11" font-weight="700" fill="#0f766e">s-t ชันคงที่</text>`
    },
    {
      title: 'ความเร่งคงตัว (a > 0)',
      desc: 's-t พาราโบลาหงาย, v-t เส้นตรงเอียงขึ้น',
      svg: `<line x1="25" y1="75" x2="175" y2="75" stroke="#64748b" stroke-width="1.5"/>
            <line x1="25" y1="15" x2="25" y2="75" stroke="#64748b" stroke-width="1.5"/>
            <path d="M 25 75 Q 95 72 165 20" fill="none" stroke="#6d28d9" stroke-width="2.5"/>
            <text x="160" y="20" text-anchor="end" font-size="11" font-weight="700" fill="#6d28d9">s-t โค้งหงาย</text>`
    }
  ];

  document.getElementById('ch2BasicGraphsGrid').innerHTML = items.map(it => `
    <div class="mini-card" style="text-align:center;">
      <h5>${it.title}</h5>
      <svg viewBox="0 0 200 90" width="100%" height="auto" style="max-width:190px;">${it.svg}</svg>
      <p style="font-size:0.83rem; color:var(--text-muted); margin-bottom:0;">${it.desc}</p>
    </div>
  `).join('');
}

let currentGraphMode = 'const_v';

function setGraphPreset(mode) {
  currentGraphMode = mode;
  document.querySelectorAll('#sec-ch2-sim .btn-sm.outline').forEach(b => b.classList.remove('active-tab'));
  const mapBtn = {
    const_v: 'btnModeConstV',
    const_a: 'btnModeConstA',
    brake: 'btnModeBrake',
    throw_up: 'btnModeThrow',
    custom: 'btnModeCustom'
  };
  if (mapBtn[mode]) document.getElementById(mapBtn[mode]).classList.add('active-tab');
  document.getElementById('customGraphInputs').style.display = mode === 'custom' ? 'grid' : 'none';
  renderMotionGraphs();
}

function drawSingleMotionGraph(svgId, points, tSel, yMin, yMax, color, fillArea, unitLabel) {
  const svg = document.getElementById(svgId);
  const W = 320, H = 210;
  const padL = 42, padR = 16, padT = 18, padB = 28;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const tMax = points[points.length - 1].t;

  const toX = t => padL + (t / tMax) * plotW;
  const toY = y => padT + ((yMax - y) / (yMax - yMin)) * plotH;
  const zeroY = toY(0);

  let pathD = '';
  let areaD = `M ${toX(0)} ${zeroY}`;
  points.forEach((pt, idx) => {
    const x = toX(pt.t);
    const y = toY(pt.y);
    pathD += (idx === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`);
    if (pt.t <= tSel + 1e-6) {
      areaD += ` L ${x} ${y}`;
    }
  });

  const selPt = points.reduce((prev, curr) => Math.abs(curr.t - tSel) < Math.abs(prev.t - tSel) ? curr : prev);
  const sx = toX(selPt.t);
  const sy = toY(selPt.y);
  areaD += ` L ${sx} ${zeroY} Z`;

  svg.innerHTML = `
    <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#64748b" stroke-width="1.5"/>
    <line x1="${padL}" y1="${zeroY}" x2="${W - padR}" y2="${zeroY}" stroke="#64748b" stroke-width="1.5"/>
    <text x="${padL - 5}" y="${padT + 8}" text-anchor="end" font-size="10" fill="#475569">${yMax.toFixed(0)}</text>
    <text x="${padL - 5}" y="${zeroY + 4}" text-anchor="end" font-size="10" fill="#475569">0</text>
    ${yMin < 0 ? `<text x="${padL - 5}" y="${H - padB}" text-anchor="end" font-size="10" fill="#475569">${yMin.toFixed(0)}</text>` : ''}
    <text x="${W - padR}" y="${zeroY + 14}" text-anchor="end" font-size="10" fill="#475569">${tMax}s</text>
    ${fillArea ? `<path d="${areaD}" fill="${color}" fill-opacity="0.18"/>` : ''}
    <path d="${pathD}" fill="none" stroke="${color}" stroke-width="2.6"/>
    <line x1="${sx}" y1="${padT}" x2="${sx}" y2="${H - padB}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
    <circle cx="${sx}" cy="${sy}" r="4.5" fill="${color}" stroke="#fff" stroke-width="1.5"/>
    <text x="${Math.min(W - 65, Math.max(padL + 8, sx + 6))}" y="${Math.max(padT + 12, sy - 8)}" font-size="10.5" font-weight="700" fill="${color}">${selPt.y.toFixed(1)} ${unitLabel}</text>
  `;
}

function renderMotionGraphs() {
  let u = 8, a = 0, tMax = 10;
  if (currentGraphMode === 'const_v') { u = 8; a = 0; tMax = 10; }
  else if (currentGraphMode === 'const_a') { u = 0; a = 2; tMax = 10; }
  else if (currentGraphMode === 'brake') { u = 20; a = -2; tMax = 10; }
  else if (currentGraphMode === 'throw_up') { u = 30; a = -10; tMax = 6; }
  else {
    u = parseFloat(document.getElementById('sliderCustomU').value);
    a = parseFloat(document.getElementById('sliderCustomA').value);
    document.getElementById('lblCustomU').textContent = u;
    document.getElementById('lblCustomA').textContent = a;
    tMax = 10;
  }

  const pct = parseFloat(document.getElementById('sliderGraphTime').value) / 100;
  const tSel = pct * tMax;
  document.getElementById('lblGraphTime').textContent = tSel.toFixed(2);

  const ptsS = [], ptsV = [], ptsA = [];
  const steps = 100;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * tMax;
    ptsS.push({ t, y: u * t + 0.5 * a * t * t });
    ptsV.push({ t, y: u + a * t });
    ptsA.push({ t, y: a });
  }

  const allS = ptsS.map(p => p.y);
  const allV = ptsV.map(p => p.y);
  const sMin = Math.min(0, ...allS) - 5;
  const sMax = Math.max(10, ...allS) + 5;
  const vMin = Math.min(0, ...allV) - 4;
  const vMax = Math.max(5, ...allV) + 4;
  const aMin = Math.min(-2, a - 2);
  const aMax = Math.max(2, a + 2);

  drawSingleMotionGraph('svgGraphS', ptsS, tSel, sMin, sMax, '#1d4ed8', false, 'm');
  drawSingleMotionGraph('svgGraphV', ptsV, tSel, vMin, vMax, '#0f766e', true, 'm/s');
  drawSingleMotionGraph('svgGraphA', ptsA, tSel, aMin, aMax, '#6d28d9', true, 'm/s²');

  const sCur = u * tSel + 0.5 * a * tSel * tSel;
  const vCur = u + a * tSel;
  const dvCur = a * tSel;

  document.getElementById('graphReading').innerHTML = `
    <div>ณ เวลา <strong>t = ${tSel.toFixed(2)} s</strong> (กำหนด u = ${u} m/s, a = ${a} m/s²):</div>
    <div>• กราฟ s–t: การกระจัด <strong>s</strong> = <span class="highlight">${sCur.toFixed(2)} m</span> &nbsp;|&nbsp; ความชันกราฟ s–t = ความเร็ว <strong>v = ${vCur.toFixed(2)} m/s</strong></div>
    <div>• กราฟ v–t: พื้นที่ใต้กราฟ v–t = การกระจัด <strong>s = ${sCur.toFixed(2)} m</strong> &nbsp;|&nbsp; ความชันกราฟ v–t = ความเร่ง <strong>a = ${a.toFixed(2)} m/s²</strong></div>
    <div>• กราฟ a–t: พื้นที่ใต้กราฟ a–t = ความเร็วที่เปลี่ยนไป <strong>Δv = ${dvCur.toFixed(2)} m/s</strong></div>
  `;
}

// ==================== CH 3: 6 FORCE DECOMPOSITION DIAGRAMS & INCLINE SIM ====================
function buildDecompDiagrams() {
  const markers = `
    <defs>
      <marker id="dRed" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="dBlue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="dGreen" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="dSlate" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#475569"/></marker>
    </defs>
  `;

  const cards = [
    {
      badge: 'กรณีที่ 1', badgeClass: 'blue',
      title: 'แรงดึงเฉียงขึ้นทำมุม θ กับแนวระดับ',
      svg: `
        <line x1="30" y1="150" x2="330" y2="150" stroke="#64748b" stroke-width="2"/>
        <rect x="85" y="102" width="66" height="48" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
        <text x="118" y="131" text-anchor="middle" font-size="13" font-weight="700">m</text>
        <line x1="151" y1="126" x2="265" y2="55" stroke="#dc2626" stroke-width="2.6" marker-end="url(#dRed)"/>
        <text x="272" y="54" font-size="12.5" font-weight="700" fill="#dc2626">F</text>
        <line x1="151" y1="126" x2="265" y2="126" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#dBlue)"/>
        <text x="220" y="142" font-size="11.5" font-weight="700" fill="#1d4ed8">F cosθ</text>
        <line x1="151" y1="126" x2="151" y2="55" stroke="#0f766e" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#dGreen)"/>
        <text x="145" y="50" text-anchor="end" font-size="11.5" font-weight="700" fill="#0f766e">F sinθ</text>
        <text x="184" y="121" font-size="11.5" font-weight="700">θ</text>
      `,
      eq: `<span class="eq-line"><var>F</var><sub>x</sub> = <var>F</var> cosθ &nbsp;|&nbsp; <var>F</var><sub>y</sub> = <var>F</var> sinθ</span><span class="eq-line">แรงแนวฉาก: &nbsp;<span style="color:#38bdf8;"><var>N</var> = <var>mg</var> − <var>F</var> sinθ</span></span>`
    },
    {
      badge: 'กรณีที่ 2', badgeClass: 'blue',
      title: 'แรงผลักเฉียงลงทำมุม θ กับแนวระดับ',
      svg: `
        <line x1="30" y1="155" x2="330" y2="155" stroke="#64748b" stroke-width="2"/>
        <rect x="175" y="107" width="66" height="48" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
        <text x="208" y="136" text-anchor="middle" font-size="13" font-weight="700">m</text>
        <line x1="70" y1="55" x2="173" y2="126" stroke="#dc2626" stroke-width="2.6" marker-end="url(#dRed)"/>
        <text x="64" y="52" font-size="12.5" font-weight="700" fill="#dc2626">F</text>
        <line x1="208" y1="131" x2="305" y2="131" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#dBlue)"/>
        <text x="278" y="123" font-size="11.5" font-weight="700" fill="#1d4ed8">F cosθ</text>
        <line x1="208" y1="131" x2="208" y2="188" stroke="#0f766e" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#dGreen)"/>
        <text x="216" y="185" font-size="11.5" font-weight="700" fill="#0f766e">F sinθ</text>
        <text x="132" y="121" font-size="11.5" font-weight="700">θ</text>
      `,
      eq: `<span class="eq-line"><var>F</var><sub>x</sub> = <var>F</var> cosθ &nbsp;|&nbsp; <var>F</var><sub>y</sub> = <var>F</var> sinθ (กดลง)</span><span class="eq-line">แรงแนวฉาก: &nbsp;<span style="color:#fbbf24;"><var>N</var> = <var>mg</var> + <var>F</var> sinθ</span></span>`
    },
    {
      badge: 'กรณีที่ 3', badgeClass: 'green',
      title: 'วัตถุบนพื้นเอียงทำมุม θ (แตกน้ำหนัก mg)',
      svg: `
        <polygon points="45,165 310,165 310,45" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
        <text x="102" y="159" font-size="11.5" font-weight="700">θ</text>
        <g transform="translate(185,102) rotate(-24.3)">
          <rect x="-25" y="-34" width="50" height="34" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
          <text x="0" y="-13" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">m</text>
          <line x1="0" y1="-17" x2="-78" y2="-17" stroke="#0f766e" stroke-width="2.2" stroke-dasharray="4 3" marker-end="url(#dGreen)"/>
          <text x="-72" y="-24" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">mg sinθ</text>
          <line x1="0" y1="-17" x2="0" y2="54" stroke="#1d4ed8" stroke-width="2.2" stroke-dasharray="4 3" marker-end="url(#dBlue)"/>
          <text x="8" y="48" font-size="11" font-weight="700" fill="#1d4ed8">mg cosθ</text>
          <line x1="0" y1="-17" x2="0" y2="-72" stroke="#475569" stroke-width="2" marker-end="url(#dSlate)"/>
          <text x="7" y="-65" font-size="11.5" font-weight="700" fill="#334155">N</text>
        </g>
        <line x1="178" y1="86" x2="178" y2="162" stroke="#dc2626" stroke-width="2.4" marker-end="url(#dRed)"/>
        <text x="168" y="158" text-anchor="end" font-size="11.5" font-weight="700" fill="#dc2626">mg</text>
      `,
      eq: `<span class="eq-line">ขนานพื้นเอียง: <span style="color:#38bdf8;"><var>mg</var> sinθ</span> &nbsp;|&nbsp; ตั้งฉาก: <span style="color:#38bdf8;"><var>N</var> = <var>mg</var> cosθ</span></span><span class="eq-line">แรงเสียดทานสูงสุด: &nbsp;<var>f</var><sub>s,max</sub> = μ<sub>s</sub><var>mg</var> cosθ</span>`
    },
    {
      badge: 'กรณีที่ 4', badgeClass: 'green',
      title: 'แรงแนวระดับ F ดันวัตถุขึ้นพื้นเอียงทำมุม θ',
      svg: `
        <polygon points="45,165 310,165 310,45" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
        <text x="102" y="159" font-size="11.5" font-weight="700">θ</text>
        <g transform="translate(185,102) rotate(-24.3)">
          <rect x="-25" y="-34" width="50" height="34" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
          <text x="0" y="-13" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">m</text>
          <line x1="0" y1="-17" x2="72" y2="-17" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#dBlue)"/>
          <text x="64" y="-24" font-size="11" font-weight="700" fill="#1d4ed8">F cosθ</text>
          <line x1="0" y1="-17" x2="0" y2="48" stroke="#0f766e" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#dGreen)"/>
          <text x="8" y="45" font-size="11" font-weight="700" fill="#0f766e">F sinθ</text>
        </g>
        <line x1="88" y1="86" x2="158" y2="86" stroke="#dc2626" stroke-width="2.5" marker-end="url(#dRed)"/>
        <text x="82" y="83" text-anchor="end" font-size="12" font-weight="700" fill="#dc2626">F</text>
      `,
      eq: `<span class="eq-line">ดันขึ้นพื้นเอียง: &nbsp;<span style="color:#38bdf8;"><var>F</var> cosθ</span></span><span class="eq-line">กดตั้งฉากพื้นเอียง: &nbsp;<span style="color:#fbbf24;"><var>N</var> = <var>mg</var> cosθ + <var>F</var> sinθ</span></span>`
    },
    {
      badge: 'กรณีที่ 5', badgeClass: '',
      title: 'แขวนวัตถุด้วยเชือก 2 เส้นทำมุม θ₁, θ₂ กับเพดาน',
      svg: `
        <line x1="40" y1="22" x2="320" y2="22" stroke="#334155" stroke-width="3.5"/>
        <line x1="75" y1="22" x2="180" y2="105" stroke="#dc2626" stroke-width="2.3"/>
        <line x1="285" y1="22" x2="180" y2="105" stroke="#1d4ed8" stroke-width="2.3"/>
        <line x1="115" y1="105" x2="245" y2="105" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
        <text x="108" y="38" font-size="11" font-weight="700">θ₁</text>
        <text x="244" y="38" font-size="11" font-weight="700">θ₂</text>
        <text x="115" y="65" font-size="11.5" font-weight="700" fill="#dc2626">T₁</text>
        <text x="242" y="65" font-size="11.5" font-weight="700" fill="#1d4ed8">T₂</text>
        <line x1="180" y1="105" x2="180" y2="132" stroke="#475569" stroke-width="2"/>
        <rect x="158" y="132" width="44" height="34" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
        <text x="180" y="154" text-anchor="middle" font-size="12" font-weight="700">mg</text>
      `,
      eq: `<span class="eq-line">แกน X: &nbsp;<var>T</var>₁ cosθ₁ = <var>T</var>₂ cosθ₂</span><span class="eq-line">แกน Y: &nbsp;<span style="color:#38bdf8;"><var>T</var>₁ sinθ₁ + <var>T</var>₂ sinθ₂ = <var>mg</var></span></span>`
    },
    {
      badge: 'กรณีที่ 6', badgeClass: '',
      title: 'เชือกแขวนเอียงทำมุม θ กับแนวดิ่ง (ดึงแนวระดับ / รถเร่ง)',
      svg: `
        <line x1="80" y1="20" x2="260" y2="20" stroke="#334155" stroke-width="3.5"/>
        <line x1="160" y1="20" x2="160" y2="155" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="160" y1="20" x2="225" y2="128" stroke="#dc2626" stroke-width="2.4"/>
        <text x="172" y="62" font-size="11" font-weight="700">θ</text>
        <text x="206" y="72" font-size="12" font-weight="700" fill="#dc2626">T</text>
        <circle cx="225" cy="128" r="16" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="225" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">m</text>
        <line x1="241" y1="128" x2="298" y2="128" stroke="#0f766e" stroke-width="2.3" marker-end="url(#dGreen)"/>
        <text x="272" y="119" font-size="11.5" font-weight="700" fill="#0f766e">F</text>
        <line x1="225" y1="144" x2="225" y2="184" stroke="#475569" stroke-width="2" marker-end="url(#dSlate)"/>
        <text x="234" y="178" font-size="11.5" font-weight="700">mg</text>
      `,
      eq: `<span class="eq-line"><var>T</var> cosθ = <var>mg</var> &nbsp;|&nbsp; <var>T</var> sinθ = <var>F</var> (หรือ <var>ma</var>)</span><span class="eq-line">สูตรลัดมุมเอียง: &nbsp;<span style="color:#38bdf8;">tanθ = ${fracHTML('<var>F</var>', '<var>mg</var>')} = ${fracHTML('<var>a</var>', '<var>g</var>')}</span></span>`
    }
  ];

  document.getElementById('decompCardsGrid').innerHTML = cards.map(c => `
    <div class="decomp-card">
      <h5><span class="pill ${c.badgeClass}">${c.badge}</span> ${c.title}</h5>
      <div class="decomp-svg-wrap">
        <svg viewBox="0 0 360 198" width="100%" height="auto">${markers}${c.svg}</svg>
      </div>
      <div class="decomp-eq">${c.eq}</div>
    </div>
  `).join('');
}

function renderInclineSim() {
  const thetaDeg = parseFloat(document.getElementById('sliderIncTheta').value);
  const m = parseFloat(document.getElementById('sliderIncMass').value);
  const mu = parseFloat(document.getElementById('sliderIncMu').value);
  const g = 10;

  document.getElementById('lblIncTheta').textContent = thetaDeg;
  document.getElementById('lblIncMass').textContent = m;
  document.getElementById('lblIncMu').textContent = mu.toFixed(2);

  const rad = (thetaDeg * Math.PI) / 180;
  const mg = m * g;
  const mgSin = mg * Math.sin(rad);
  const mgCos = mg * Math.cos(rad);
  const fMax = mu * mgCos;

  const sliding = mgSin > fMax + 1e-6;
  const fActual = sliding ? fMax : mgSin;
  const a = sliding ? (mgSin - fMax) / m : 0;

  const baseX = 140, baseY = 225, len = 390;
  const topX = baseX + len * Math.cos(rad);
  const topY = baseY - len * Math.sin(rad);

  const midX = baseX + (len * 0.52) * Math.cos(rad);
  const midY = baseY - (len * 0.52) * Math.sin(rad);

  document.getElementById('inclineSimSvg').innerHTML = `
    <defs>
      <marker id="incRed" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
      <marker id="incBlue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8"/></marker>
      <marker id="incGreen" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
      <marker id="incAmber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#b45309"/></marker>
    </defs>
    <line x1="60" y1="${baseY}" x2="660" y2="${baseY}" stroke="#475569" stroke-width="2.5"/>
    <polygon points="${baseX},${baseY} ${topX},${baseY} ${topX},${topY}" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
    <text x="${baseX + 42}" y="${baseY - 8}" font-size="13" font-weight="700" fill="#1e293b">θ = ${thetaDeg}°</text>

    <g transform="translate(${midX}, ${midY}) rotate(${-thetaDeg})">
      <rect x="-28" y="-42" width="56" height="42" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>
      <text x="0" y="-16" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">${m} kg</text>
      <line x1="0" y1="-21" x2="0" y2="-88" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#incBlue)"/>
      <text x="10" y="-82" font-size="12" font-weight="700" fill="#1d4ed8">N = ${mgCos.toFixed(1)} N</text>

      <line x1="0" y1="-21" x2="${-Math.min(115, 25 + mgSin * 0.7)}" y2="-21" stroke="#0f766e" stroke-width="2.4" stroke-dasharray="5 3" marker-end="url(#incGreen)"/>
      <text x="${-Math.min(115, 25 + mgSin * 0.7)}" y="-30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">mg sinθ = ${mgSin.toFixed(1)} N</text>

      ${fActual > 0.1 ? `
        <line x1="0" y1="-4" x2="${Math.min(115, 25 + fActual * 0.7)}" y2="-4" stroke="#b45309" stroke-width="2.4" marker-end="url(#incAmber)"/>
        <text x="${Math.min(115, 25 + fActual * 0.7)}" y="-12" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">f = ${fActual.toFixed(1)} N</text>
      ` : ''}
    </g>

    <line x1="${midX - 10 * Math.sin(rad)}" y1="${midY - 20 * Math.cos(rad)}" x2="${midX - 10 * Math.sin(rad)}" y2="${Math.min(256, midY + 75)}" stroke="#dc2626" stroke-width="2.6" marker-end="url(#incRed)"/>
    <text x="${midX - 10 * Math.sin(rad) + 10}" y="${Math.min(254, midY + 72)}" font-size="12" font-weight="700" fill="#dc2626">mg = ${mg.toFixed(1)} N</text>
  `;

  document.getElementById('inclineReading').innerHTML = `
    <div>• แตกแรงน้ำหนัก: <strong>mg sinθ</strong> = <span class="highlight">${mgSin.toFixed(2)} N</span> &nbsp;|&nbsp; <strong>N = mg cosθ</strong> = <span class="highlight">${mgCos.toFixed(2)} N</span></div>
    <div>• แรงเสียดทานสถิตสูงสุด (<strong>f<sub>s,max</sub> = μN</strong>) = <strong>${fMax.toFixed(2)} N</strong></div>
    <div style="margin-top:4px;">• สถานะ: ${sliding
      ? `<span style="color:#4ade80; font-weight:700;">วัตถุไถลลงพื้นเอียง</span> ด้วยความเร่ง <strong>a = ${a.toFixed(2)} m/s²</strong>`
      : `<span style="color:#fbbf24; font-weight:700;">วัตถุหยุดนิ่งสมดุลบนพื้นเอียง</span> (แรงเสียดทานสถิต f<sub>s</sub> = ${fActual.toFixed(2)} N, a = 0 m/s²)`}
    </div>
  `;
}
