const root = document.documentElement;
const stored = localStorage.getItem('theme');
if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  root.classList.add('dark');
}
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    root.classList.toggle('dark');
    localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
  });
}

window.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();
});

window.TodoUI = {
  updateEmptyState(hasItems) {
    const el = document.getElementById('emptyState');
    if (el) el.classList.toggle('hidden', hasItems);
  },
  setCounts({ left = 0, total = 0, completed = 0 } = {}) {
    const L = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(v);
    };
    L('itemsLeft', left);
    L('totalCount', total);
    L('completedCount', completed);
    const bar = document.getElementById('progressBar');
    if (bar) {
      const pct = total ? Math.round((completed / total) * 100) : 0;
      bar.style.width = pct + '%';
    }
  },
  activate(tabId) {
    document.querySelectorAll('.filter-tab').forEach(b => b.removeAttribute('data-active'));
    const btn = document.getElementById(tabId);
    if (btn) btn.setAttribute('data-active', 'true');
  },
};

window.addEventListener('DOMContentLoaded', () => {
  const all = document.getElementById('filterAll');
  if (all) window.TodoUI.activate('filterAll');
});

const searchInput = document.getElementById('searchInput');
const sortSelect  = document.getElementById('sortSelect');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    document.dispatchEvent(new CustomEvent('todo:search', { detail: { query: e.target.value } }));
  });
}
if (sortSelect) {
  sortSelect.addEventListener('change', (e) => {
    document.dispatchEvent(new CustomEvent('todo:sort', { detail: { mode: e.target.value } }));
  });
}
