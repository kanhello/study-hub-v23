// ==================== CHAPTER REGISTRY (ครบทั้ง 15 บทตามหลักสูตร สสวท. 2560) ====================
const CHAPTER_GROUPS = [
  {
    label: 'ม.4 เพิ่มเติม (บทที่ 1–6)',
    items: [
      { id: 'ch1', title: 'บทที่ 1 เซต' },
      { id: 'ch2', title: 'บทที่ 2 ตรรกศาสตร์' },
      { id: 'ch3', title: 'บทที่ 3 จำนวนจริง' },
      { id: 'ch4', title: 'บทที่ 4 ความสัมพันธ์และฟังก์ชัน' },
      { id: 'ch5', title: 'บทที่ 5 เอกซ์โพเนนเชียล & ลอการิทึม' },
      { id: 'ch6', title: 'บทที่ 6 เรขาคณิตวิเคราะห์ & ภาคตัดกรวย' }
    ]
  },
  {
    label: 'ม.5 เพิ่มเติม (บทที่ 7–11)',
    items: [
      { id: 'ch7', title: 'บทที่ 7 ฟังก์ชันตรีโกณมิติ' },
      { id: 'ch8', title: 'บทที่ 8 เมทริกซ์' },
      { id: 'ch9', title: 'บทที่ 9 เวกเตอร์' },
      { id: 'ch10', title: 'บทที่ 10 จำนวนเชิงซ้อน' },
      { id: 'ch11', title: 'บทที่ 11 หลักการนับเบื้องต้นและความน่าจะเป็น' }
    ]
  },
  {
    label: 'ม.6 เพิ่มเติม (บทที่ 12–14)',
    items: [
      { id: 'ch12', title: 'บทที่ 12 ลำดับและอนุกรม' },
      { id: 'ch13', title: 'บทที่ 13 แคลคูลัสเบื้องต้น' },
      { id: 'ch14', title: 'บทที่ 14 การแจกแจงความน่าจะเป็น' }
    ]
  },
  {
    label: 'ม.6 พื้นฐาน (บทที่ 15)',
    items: [
      { id: 'ch15', title: 'บทที่ 15 สถิติ' }
    ]
  }
];

let currentChapterId = 'ch1';

// ==================== AUTO-DETECTION & SPA SWITCHING ====================
function isChapterReady(chapterId) {
  return Boolean(window.MATH_CHAPTERS && window.MATH_CHAPTERS[chapterId]);
}

function getChapterSubs(chapterId) {
  const html = (window.MATH_CHAPTERS || {})[chapterId];
  if (!html) return [];
  const temp = document.createElement('div');
  temp.innerHTML = html;
  const subs = [];
  temp.querySelectorAll('section.card[id]').forEach(sec => {
    const numEl = sec.querySelector('.section-num');
    const titleEl = sec.querySelector('.section-title h3');
    if (titleEl) {
      const numText = numEl ? `${numEl.textContent.trim()} ` : '';
      subs.push({
        href: `#${sec.id}`,
        text: `${numText}${titleEl.textContent.trim()}`
      });
    }
  });
  return subs;
}

function closeSidebarMobile() {
  const sb = document.getElementById('sidebar');
  if (sb) sb.classList.remove('open');
}

function renderMobileHeader() {
  const mobileHeader = document.getElementById('mobile-header');
  if (!mobileHeader) return;
  mobileHeader.innerHTML = `
    <div class="mobile-header-left">
      <a class="mobile-hub-link" href="../index.html">← รวมวิชา</a>
      <strong>คณิตศาสตร์ ม.ปลาย</strong>
    </div>
    <button type="button" class="menu-toggle" onclick="document.getElementById('sidebar').classList.toggle('open')">☰ เมนูบทเรียน</button>
  `;
}

function renderSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  let html = `
    <a class="back-hub-link" href="../index.html">← กลับหน้าเลือกวิชาทั้งหมด</a>
    <div class="brand">
      <div class="brand-icon">∑</div>
      <div>
        <h1>คณิตศาสตร์ ม.ปลาย</h1>
        <span>สสวท. 2560 • ครบ 15 บทสรุปสอบ</span>
      </div>
    </div>
  `;

  CHAPTER_GROUPS.forEach(group => {
    html += `<div class="nav-label">${group.label}</div>`;
    group.items.forEach(ch => {
      const ready = isChapterReady(ch.id);
      const isActive = ch.id === currentChapterId;

      if (ready) {
        html += `
          <button type="button" class="chapter-btn ${isActive ? 'active' : ''}" onclick="switchChapter('${ch.id}')">
            <span>${ch.title}</span>
          </button>
        `;
        if (isActive) {
          const subs = getChapterSubs(ch.id);
          if (subs.length) {
            html += `<nav class="sub-nav open">`;
            subs.forEach(s => {
              html += `<a href="${s.href}" onclick="closeSidebarMobile()">${s.text}</a>`;
            });
            html += `</nav>`;
          }
        }
      } else {
        html += `
          <button type="button" class="chapter-btn locked" disabled>
            <span>${ch.title}</span>
            <span class="badge-soon">รอเพิ่ม</span>
          </button>
        `;
      }
    });
  });

  sidebar.innerHTML = html;
}

function renderFooterNav() {
  const footerNav = document.getElementById('chapter-footer-nav');
  if (!footerNav) return;

  const allChapters = CHAPTER_GROUPS.flatMap(g => g.items);
  const idx = allChapters.findIndex(c => c.id === currentChapterId);
  const prev = idx > 0 ? allChapters[idx - 1] : null;
  const next = idx >= 0 && idx < allChapters.length - 1 ? allChapters[idx + 1] : null;

  const prevHTML = prev && isChapterReady(prev.id)
    ? `<button type="button" class="btn-sm outline" onclick="switchChapter('${prev.id}')">← บทก่อนหน้า: ${prev.title}</button>`
    : `<span></span>`;

  let nextHTML = `<span></span>`;
  if (next) {
    nextHTML = isChapterReady(next.id)
      ? `<button type="button" class="btn-sm" onclick="switchChapter('${next.id}')">บทถัดไป: ${next.title} →</button>`
      : `<button type="button" class="btn-sm secondary" disabled style="opacity:0.6; cursor:not-allowed;">บทถัดไป: ${next.title} (รอเพิ่ม) →</button>`;
  }

  footerNav.innerHTML = prevHTML + nextHTML;
}

function switchChapter(chapterId, scrollTop = true) {
  const registry = window.MATH_CHAPTERS || {};
  const allChapters = CHAPTER_GROUPS.flatMap(g => g.items);
  const meta = allChapters.find(c => c.id === chapterId);

  if (!meta || !isChapterReady(chapterId)) return;

  currentChapterId = chapterId;
  document.title = `${meta.title} | คณิตศาสตร์ ม.ปลาย สสวท. 2560`;

  const container = document.getElementById('chapter-container');
  if (container) {
    container.innerHTML = registry[chapterId];
  }

  renderSidebar();
  renderFooterNav();
  formatRenderedEqLines();
  closeSidebarMobile();

  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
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

document.addEventListener('DOMContentLoaded', () => {
  renderMobileHeader();
  switchChapter('ch1', false);
});
