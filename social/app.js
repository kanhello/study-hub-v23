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

function toggleNavGroup(toggleBtn) {
  const group = toggleBtn.closest('.nav-group');
  if (!group) return;
  const isOpen = group.classList.toggle('open');
  toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

function openNavGroupForButton(chapterBtn) {
  if (!chapterBtn) return;
  const group = chapterBtn.closest('.nav-group');
  if (!group) return;
  group.classList.add('open');
  const toggleBtn = group.querySelector('.nav-group-toggle');
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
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

// ==================== IMAGE FIGURE & LIGHTBOX SYSTEM ====================
function ensureLightboxModal() {
  if (document.getElementById('imgLightbox')) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div class="img-lightbox" id="imgLightbox" onclick="closeImgLightbox()">
      <button class="img-lightbox-close" type="button" aria-label="ปิดรูปภาพ" onclick="closeImgLightbox()">✕</button>
      <img id="imgLightboxPic" src="" alt="" onclick="event.stopPropagation()" />
      <div class="img-lightbox-caption" id="imgLightboxCap" onclick="event.stopPropagation()"></div>
    </div>
  `);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeImgLightbox();
  });
}

function openImgLightbox(src, caption = '') {
  ensureLightboxModal();
  const modal = document.getElementById('imgLightbox');
  const pic = document.getElementById('imgLightboxPic');
  const cap = document.getElementById('imgLightboxCap');
  if (!modal || !pic) return;
  pic.src = src;
  pic.alt = caption;
  if (cap) cap.textContent = caption;
  modal.classList.add('open');
}

function closeImgLightbox() {
  const modal = document.getElementById('imgLightbox');
  if (modal) modal.classList.remove('open');
}

function renderMissingImagePlaceholder(img) {
  const frame = img.closest('.img-frame');
  if (!frame || frame.dataset.missingRendered === '1') return;
  frame.dataset.missingRendered = '1';
  const rawSrc = img.getAttribute('src') || 'images/...';
  const altText = img.getAttribute('alt') || 'ภาพประกอบบทเรียน';
  frame.innerHTML = `
    <div class="img-missing">
      <div class="img-missing-icon">🖼️</div>
      <div class="img-missing-title">รอไฟล์ภาพประกอบ: ${altText}</div>
      <div style="font-size:0.82rem; color:#7c2d12;">วางไฟล์ภาพตามตำแหน่งนี้เพื่อแสดงผลอัตโนมัติ:</div>
      <div class="img-missing-path">${rawSrc}</div>
    </div>
  `;
}

function enhanceChapterImages(root = document) {
  ensureLightboxModal();
  root.querySelectorAll('.img-frame img').forEach(img => {
    if (img.dataset.imgEnhanced === '1') return;
    img.dataset.imgEnhanced = '1';

    img.addEventListener('error', () => renderMissingImagePlaceholder(img));
    if (img.complete && img.naturalWidth === 0) {
      renderMissingImagePlaceholder(img);
      return;
    }

    img.addEventListener('click', () => {
      const fig = img.closest('.img-figure');
      const capEl = fig ? fig.querySelector('.img-caption') : null;
      const capText = capEl ? capEl.textContent.trim() : (img.alt || '');
      openImgLightbox(img.src, capText);
    });
  });
}

// Helper สำหรับสร้างกล่องรูปภาพในไฟล์ ch-X.js อย่างเป็นระเบียบ
function figureHTML({ src, alt = '', tag = 'รูปประกอบ', caption = '', size = 'md' }) {
  const sizeClass = size ? ` img-${size}` : '';
  return `
    <figure class="img-figure${sizeClass}">
      <div class="img-frame">
        <img src="${src}" alt="${alt}" loading="lazy" />
        <span class="img-zoom-hint">🔍 คลิกเพื่อขยาย</span>
      </div>
      <figcaption class="img-caption">
        ${tag ? `<span class="img-tag">${tag}</span>` : ''}${caption}
      </figcaption>
    </figure>
  `;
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

  // ถ้ากดซ้ำที่บทเดิม ให้พับ/กางเมนูย่อย (1.1 - 1.10)
  if (view.classList.contains('active') && scrollToTop && sub) {
    const isOpen = sub.classList.toggle('open');
    if (btn) btn.classList.toggle('sub-open', isOpen);
    return;
  }

  document.querySelectorAll('.chapter-view').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.chapter-btn').forEach(el => el.classList.remove('active', 'sub-open'));
  document.querySelectorAll('.sub-nav').forEach(el => el.classList.remove('open'));

  view.classList.add('active');
  if (btn) {
    btn.classList.add('active');
    if (sub) btn.classList.add('sub-open');
  }
  if (sub) sub.classList.add('open');

  closeSidebarMobile();
  if (scrollToTop) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  setTimeout(() => {
    window.dispatchEvent(new Event('resize'));
  }, 30);
}

// ฟังก์ชันกลางสำหรับลงทะเบียนบทใหม่ (เรียกใช้ใน ch-1.js ถึง ch-15.js)
function registerChapter({ id, subNavHtml = '', contentHtml = '', init = null }) {
  const cleanId = normalizeChapterId(id);
  const runMount = () => {
    const mainEl = document.getElementById('mainContent') || document.querySelector('main.main');
    const emptyEl = document.getElementById('emptyStateBanner');
    if (emptyEl) emptyEl.remove();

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
    safeInit(() => enhanceChapterImages(document.getElementById('view-' + cleanId) || document));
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

function showEmptyStateIfNeeded() {
  const mainEl = document.getElementById('mainContent') || document.querySelector('main.main');
  if (!mainEl) return;
  const hasViews = mainEl.querySelector('.chapter-view');
  if (!hasViews && !document.getElementById('emptyStateBanner')) {
    mainEl.innerHTML = `
      <div class="empty-state" id="emptyStateBanner">
        <div style="font-size:2.4rem; margin-bottom:10px;">🌏</div>
        <h2>โครงเว็บสังคมศึกษา ม.ปลาย (A-Level) พร้อมใช้งานแล้ว</h2>
        <p style="color:var(--text-muted); max-width:560px; margin:0 auto;">
          วางไฟล์ <code>ch-1.js</code> ถึง <code>ch-15.js</code> ในโฟลเดอร์นี้ ระบบจะปลดล็อกปุ่มใน Sidebar และเปิดเนื้อหาให้อัตโนมัติ
        </p>
      </div>
    `;
  }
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
    } else {
      showEmptyStateIfNeeded();
    }
  }
}

function watchMainContent() {
  const mainEl = document.getElementById('mainContent') || document.querySelector('main.main');
  if (!mainEl || mainEl.dataset.watched === '1') return;
  mainEl.dataset.watched = '1';

  const observer = new MutationObserver(() => {
    syncAllChapters();
    enhanceChapterImages(mainEl);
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