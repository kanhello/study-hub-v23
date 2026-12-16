// ==================== GLOBAL HELPERS ====================
function fracHTML(num, den) {
  return `<span class="frac"><span class="num">${num}</span><span class="den">${den}</span></span>`;
}

function sqrtHTML(inner) {
  return `<span class="sqrt"><svg class="sqrt-glyph" viewBox="0 0 14 24" preserveAspectRatio="none"><path d="M1 14 L5 22 L13 1" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><span class="radicand">${inner}</span></span>`;
}

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const ov = document.getElementById('sidebarOverlay');
  if (sb) sb.classList.toggle('open');
  if (ov) ov.classList.toggle('open');
}

function closeSidebarMobile() {
  const sb = document.getElementById('sidebar');
  const ov = document.getElementById('sidebarOverlay');
  if (sb) sb.classList.remove('open');
  if (ov) ov.classList.remove('open');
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

// ==================== PLUG-AND-PLAY CHAPTER ENGINE ====================
function normalizeChapterId(chId) {
  return String(chId || '').replace(/^view-/, '').replace('-', '');
}

function getChapterNumber(chId) {
  const m = String(chId || '').match(/\d+/);
  return m ? parseInt(m[0], 10) : 999;
}

function findChapterElements(chId) {
  const clean = normalizeChapterId(chId);
  return {
    view: document.getElementById('view-' + chId) || document.getElementById('view-' + clean),
    btn: document.getElementById('btn-' + chId) || document.getElementById('btn-' + clean),
    sub: document.getElementById('sub-' + chId) || document.getElementById('sub-' + clean)
  };
}

function switchChapter(chId, scrollToTop = true) {
  const { view, btn, sub } = findChapterElements(chId);
  if (!view) return;

  document.querySelectorAll('.chapter-view').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.chapter-btn').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.sub-nav').forEach(el => el.classList.remove('open'));

  view.classList.add('active');
  if (btn) btn.classList.add('active');
  if (sub) sub.classList.add('open');

  closeSidebarMobile();
  if (scrollToTop) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // รีเฟรชขนาด Canvas ในบทที่เพิ่งเปิด
  setTimeout(() => {
    window.dispatchEvent(new Event('resize'));
  }, 30);
}

// ฟังก์ชันกลางสำหรับลงทะเบียนบทใหม่ (เรียกใช้ใน ch-3.js ถึง ch-13.js ได้ทันที)
function registerChapter({ id, subNavHtml = '', contentHtml = '', init = null }) {
  const cleanId = normalizeChapterId(id);
  const runMount = () => {
    const mainEl = document.getElementById('mainContent') || document.querySelector('main.main');
    if (mainEl && contentHtml && !document.getElementById('view-' + cleanId)) {
      mainEl.insertAdjacentHTML('beforeend', contentHtml);
    }

    const { btn } = findChapterElements(cleanId);
    if (btn && subNavHtml && !document.getElementById('sub-' + cleanId)) {
      btn.insertAdjacentHTML('afterend', subNavHtml);
    }

    syncAllChapters();
    safeInit(init);
    safeInit(formatRenderedEqLines);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runMount);
  } else {
    runMount();
  }
}

// ปลดล็อกปุ่มใน Sidebar และสร้างปุ่มเปลี่ยนบทอัตโนมัติ (สำหรับบทที่ใช้ data-auto-nav="true")
function syncAllChapters() {
  const views = Array.from(document.querySelectorAll('.chapter-view[id^="view-"]'));
  if (!views.length) return;

  views.sort((a, b) => getChapterNumber(a.id) - getChapterNumber(b.id));

  const readyList = views.map(view => {
    const rawId = view.id.replace('view-', '');
    const { btn } = findChapterElements(rawId);
    const titleSpan = btn ? btn.querySelector('span') : null;
    const title = titleSpan ? titleSpan.textContent.trim() : rawId.toUpperCase();

    if (btn) {
      btn.classList.remove('locked');
      btn.disabled = false;
      btn.removeAttribute('disabled');
      const badge = btn.querySelector('.badge-soon');
      if (badge) badge.remove();
      btn.setAttribute('onclick', `switchChapter('${rawId}')`);
    }

    return { rawId, view, title };
  });

  // เชื่อมปุ่ม "บทก่อนหน้า / บทถัดไป" อัตโนมัติเฉพาะจุดที่มี data-auto-nav="true"
  readyList.forEach((item, idx) => {
    const nav = item.view.querySelector('.chapter-footer-nav[data-auto-nav="true"]');
    if (!nav) return;

    const prev = readyList[idx - 1];
    const next = readyList[idx + 1];

    const prevHtml = prev
      ? `<button class="btn-sm secondary" type="button" onclick="switchChapter('${prev.rawId}')">← ${prev.title}</button>`
      : `<a class="btn-sm secondary" href="../index.html" style="text-decoration:none;">← กลับหน้าเลือกวิชาทั้งหมด</a>`;

    const nextHtml = next
      ? `<button class="btn-sm" type="button" onclick="switchChapter('${next.rawId}')">${next.title} →</button>`
      : `<span style="font-size:0.88rem; font-weight:600; color:var(--primary-dark);">✓ จบ${item.title}</span>`;

    nav.innerHTML = prevHtml + nextHtml;
  });
}

function activateInitialChapter() {
  syncAllChapters();

  const hash = window.location.hash;
  if (hash) {
    const targetEl = document.querySelector(hash);
    const parentView = targetEl ? targetEl.closest('.chapter-view') : null;
    if (parentView && parentView.id.startsWith('view-')) {
      switchChapter(parentView.id.replace('view-', ''), false);
      setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth' }), 60);
      return;
    }
  }

  if (!document.querySelector('.chapter-view.active')) {
    const views = Array.from(document.querySelectorAll('.chapter-view[id^="view-"]'));
    views.sort((a, b) => getChapterNumber(a.id) - getChapterNumber(b.id));
    if (views[0]) {
      switchChapter(views[0].id.replace('view-', ''), false);
    }
  }
}

// เฝ้าดู #mainContent เผื่อมีไฟล์ ch-*.js แทรกเนื้อหาเข้ามาทีหลัง ให้ปลดล็อกปุ่มทันที
function watchMainContent() {
  const mainEl = document.getElementById('mainContent') || document.querySelector('main.main');
  if (!mainEl || mainEl.dataset.watched === '1') return;
  mainEl.dataset.watched = '1';

  const observer = new MutationObserver(() => {
    syncAllChapters();
    if (!document.querySelector('.chapter-view.active')) {
      activateInitialChapter();
    }
  });
  observer.observe(mainEl, { childList: true });
}

document.addEventListener('DOMContentLoaded', () => {
  watchMainContent();
  setTimeout(activateInitialChapter, 0);
});
window.addEventListener('load', activateInitialChapter);