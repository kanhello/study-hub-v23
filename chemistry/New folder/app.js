// ==================== GLOBAL HELPERS & NAVIGATION ====================
function fracHTML(num, den) {
  return `<span class="frac"><span class="num">${num}</span><span class="den">${den}</span></span>`;
}

function sqrtHTML(inner) {
  return `<span class="sqrt"><svg class="sqrt-glyph" viewBox="0 0 14 24" preserveAspectRatio="none"><path d="M1 14 L5 22 L13 1" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><span class="radicand">${inner}</span></span>`;
}

function closeSidebarMobile() {
  const sb = document.getElementById('sidebar');
  if (sb) sb.classList.remove('open');
}

function switchChapter(chId) {
  document.querySelectorAll('.chapter-view').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.chapter-btn').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.sub-nav').forEach(el => el.classList.remove('open'));

  const targetView = document.getElementById('view-' + chId);
  const targetBtn = document.getElementById('btn-' + chId);
  const targetSub = document.getElementById('sub-' + chId);

  if (targetView) targetView.classList.add('active');
  if (targetBtn) targetBtn.classList.add('active');
  if (targetSub) targetSub.classList.add('open');

  closeSidebarMobile();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (chId === 'ch1' && typeof drawTargetCanvas === 'function') {
    setTimeout(drawTargetCanvas, 30);
  }
}

function stepSlider(id, delta) {
  const el = document.getElementById(id);
  if (!el) return;
  const min = el.min !== '' ? parseFloat(el.min) : -Infinity;
  const max = el.max !== '' ? parseFloat(el.max) : Infinity;
  const stepAttr = el.step && el.step !== 'any' ? parseFloat(el.step) : null;
  const cur = parseFloat(el.value) || 0;
  let next = cur + delta;
  if (stepAttr && Number.isFinite(min)) {
    next = min + Math.round((next - min) / stepAttr) * stepAttr;
  }
  next = Math.min(max, Math.max(min, next));
  const dec = Math.max(
    (String(delta).split('.')[1] || '').length,
    stepAttr ? (String(stepAttr).split('.')[1] || '').length : 0
  );
  el.value = dec > 0 ? Number(next.toFixed(dec)) : Math.round(next);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}

window.addEventListener('resize', () => {
  if (typeof drawTargetCanvas === 'function') {
    drawTargetCanvas();
  }
});

function formatRenderedEqLines() {
  document.querySelectorAll('.decomp-eq .eq-line').forEach(line => {
    if (line.dataset.eqFormatted === '1') return;
    const nodes = Array.from(line.childNodes);
    const hasPipe = nodes.some(n => n.nodeType === 3 && n.textContent.includes('|'));
    if (!hasPipe) {
      line.dataset.eqFormatted = '1';
      return;
    }
    const groups = [[]];
    nodes.forEach(node => {
      if (node.nodeType === 3 && node.textContent.includes('|')) {
        const parts = node.textContent.split('|');
        parts.forEach((part, idx) => {
          if (idx > 0) groups.push([]);
          const trimmed = part.replace(/^[\s\u00A0]+|[\s\u00A0]+$/g, '');
          if (trimmed) groups[groups.length - 1].push(document.createTextNode(part));
        });
      } else {
        groups[groups.length - 1].push(node);
      }
    });
    line.textContent = '';
    groups.forEach((grp, idx) => {
      if (idx > 0) {
        const sep = document.createElement('span');
        sep.className = 'eq-sep';
        sep.textContent = '|';
        line.appendChild(sep);
      }
      const seg = document.createElement('span');
      seg.className = 'eq-seg';
      grp.forEach(n => seg.appendChild(n));
      line.appendChild(seg);
    });
    line.dataset.eqFormatted = '1';
  });
}

function safeInit(fn) {
  try {
    if (typeof fn === 'function') fn();
  } catch (err) {
    console.error('Init error:', err);
  }
}

// Initialize Chapter 1 modules on load
safeInit(buildGhsExplorer);
safeInit(() => renderNfpaDiamond(true));
safeInit(buildGlasswareDiagrams);
safeInit(renderMeniscusSim);
safeInit(buildAccPrecCases);
safeInit(rerollTargetShots);
safeInit(evaluateExpData);
safeInit(formatRenderedEqLines);