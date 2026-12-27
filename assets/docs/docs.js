(() => {
  'use strict';

  const article = document.getElementById('doc-article');

  // 1. Wrap tables for clean horizontal scrolling
  if (article) {
    article.querySelectorAll('table').forEach(table => {
      if (table.parentElement && table.parentElement.classList.contains('table-scroll')) return;
      const wrap = document.createElement('div');
      wrap.className = 'table-scroll';
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });

    // 2. Transform GitHub-style alert blockquotes ([!IMPORTANT], [!NOTE], [!TIP], [!WARNING])
    const alertRe = /^\[!(NOTE|TIP|IMPORTANT|WARNING)\]\s*/i;
    article.querySelectorAll('blockquote').forEach(bq => {
      const firstP = bq.querySelector('p');
      if (!firstP) return;
      const m = firstP.innerHTML.match(alertRe);
      if (!m) return;
      const kind = m[1].toLowerCase();
      bq.classList.add('callout', `callout-${kind}`);
      firstP.innerHTML = firstP.innerHTML.replace(alertRe, '');
      const label = document.createElement('span');
      label.className = 'callout-title';
      label.textContent = kind.charAt(0).toUpperCase() + kind.slice(1);
      bq.insertBefore(label, bq.firstChild);
    });

    // 3. Add copy buttons to code blocks
    article.querySelectorAll('pre').forEach(pre => {
      const code = pre.querySelector('code');
      if (!code) return;
      const wrap = document.createElement('div');
      wrap.className = 'code-block-wrap';
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-code-btn';
      btn.textContent = 'Copy';
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(code.innerText);
          btn.textContent = 'Copied';
          btn.classList.add('is-copied');
          setTimeout(() => {
            btn.textContent = 'Copy';
            btn.classList.remove('is-copied');
          }, 1600);
        } catch {
          btn.textContent = 'Copy';
        }
      });
      wrap.appendChild(btn);
    });

    // 4. Add heading anchors and build right-side On-This-Page TOC
    const headings = Array.from(article.querySelectorAll('h2, h3'));
    const usedIds = new Set();
    const tocWrap = document.getElementById('docs-toc');
    const tocList = document.getElementById('toc-list');

    headings.forEach(h => {
      let id = h.id;
      if (!id) {
        id = h.textContent
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/-+/g, '-') || 'section';
      }
      let unique = id;
      let n = 2;
      while (usedIds.has(unique)) {
        unique = `${id}-${n++}`;
      }
      usedIds.add(unique);
      h.id = unique;

      const text = h.textContent.trim();
      const anchor = document.createElement('a');
      anchor.className = 'heading-anchor';
      anchor.href = `#${unique}`;
      anchor.setAttribute('aria-label', `Link to ${text}`);
      anchor.textContent = '#';
      h.appendChild(anchor);

      if (tocList) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.className = `toc-link toc-${h.tagName.toLowerCase()}`;
        a.href = `#${unique}`;
        a.textContent = text;
        li.appendChild(a);
        tocList.appendChild(li);
      }
    });

    if (tocWrap && tocList && headings.length >= 2) {
      tocWrap.hidden = false;
      const tocLinks = Array.from(tocList.querySelectorAll('.toc-link'));
      const setActive = id => {
        tocLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`));
      };

      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
          entries => {
            const visible = entries.filter(e => e.isIntersecting);
            if (visible.length) {
              visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
              setActive(visible[0].target.id);
            }
          },
          { rootMargin: '-72px 0px -70% 0px', threshold: 0 }
        );
        headings.forEach(h => observer.observe(h));
      }
      setActive(headings[0].id);
    }
  }

  // 5. Scroll active sidebar link into view cleanly
  const activeNav = document.querySelector('.docs-sidebar .nav-link.is-active');
  if (activeNav) {
    const sidebar = document.getElementById('docs-sidebar');
    if (sidebar) {
      const top = activeNav.offsetTop - sidebar.clientHeight * 0.35;
      if (top > 0) sidebar.scrollTop = top;
    }
  }

  // 6. Mobile sidebar drawer
  const sidebar = document.getElementById('docs-sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const openNavBtn = document.getElementById('mobile-nav-toggle');
  const closeNavBtn = document.getElementById('mobile-nav-close');

  const setDrawer = open => {
    if (!sidebar || !backdrop || !openNavBtn) return;
    sidebar.classList.toggle('is-open', open);
    backdrop.hidden = !open;
    openNavBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (openNavBtn) openNavBtn.addEventListener('click', () => setDrawer(!sidebar.classList.contains('is-open')));
  if (closeNavBtn) closeNavBtn.addEventListener('click', () => setDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));

  // 7. Instant client-side search (ALive Analysis + ALive AI only)
  const modal = document.getElementById('search-modal');
  const openSearchBtn = document.getElementById('search-open');
  const closeSearchBtn = document.getElementById('search-close');
  const searchInput = document.getElementById('search-input');
  const resultsEl = document.getElementById('search-results');
  const filterBtns = Array.from(document.querySelectorAll('[data-search-filter]'));

  let searchDocs = null;
  let activeFilter = 'all';
  let selectedIdx = 0;

  const escHtml = s =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const highlight = (text, terms) => {
    const words = terms.filter(t => t.length > 1).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!words.length) return escHtml(text);
    // One pass, so that a term never matches inside the <mark> of another one
    return String(text)
      .split(new RegExp(`(${words.join('|')})`, 'gi'))
      .map((part, i) => (i % 2 ? `<mark>${escHtml(part)}</mark>` : escHtml(part)))
      .join('');
  };

  const makeSnippet = (doc, terms) => {
    const source = doc.description || doc.content || '';
    const content = doc.content || '';
    const lower = content.toLowerCase();
    let bestPos = lower.indexOf(terms.join(' '));
    if (bestPos === -1) {
      for (const t of terms) {
        const pos = lower.indexOf(t);
        if (pos !== -1 && (bestPos === -1 || pos < bestPos)) bestPos = pos;
      }
    }
    if (bestPos === -1) return source.slice(0, 150);
    const start = Math.max(0, bestPos - 48);
    const end = Math.min(content.length, bestPos + 115);
    const prefix = start > 0 ? '…' : '';
    const suffix = end < content.length ? '…' : '';
    return prefix + content.slice(start, end).trim() + suffix;
  };

  const loadIndex = async () => {
    if (searchDocs) return searchDocs;
    const url = document.body.dataset.searchIndex;
    if (!url) return [];
    try {
      const res = await fetch(url);
      if (!res.ok) return [];
      const data = await res.json();
      searchDocs = Array.isArray(data) ? data : [];
      // The index holds HTML text: read &lt; as <
      const decoder = document.createElement('textarea');
      for (const doc of searchDocs) {
        decoder.innerHTML = doc.content;
        doc.content = decoder.value;
      }
      return searchDocs;
    } catch {
      return [];
    }
  };

  const renderSearch = async () => {
    if (!resultsEl || !searchInput) return;
    const query = searchInput.value.trim().toLowerCase();
    const docs = await loadIndex();

    if (!query) {
      resultsEl.innerHTML = '<p class="search-empty">Type to search across ALive Analysis, Sandboxed AL scripting, Query Designer, and ALive AI.</p>';
      selectedIdx = 0;
      return;
    }

    const terms = query.split(/\s+/).filter(Boolean);
    const scored = [];
    for (const doc of docs) {
      if (activeFilter !== 'all' && doc.section !== activeFilter) continue;
      const titleL = (doc.title || '').toLowerCase();
      const descL = (doc.description || '').toLowerCase();
      const bodyL = (doc.content || '').toLowerCase();
      let score = 0;
      let matchedAll = true;
      for (const t of terms) {
        let termScore = 0;
        if (titleL === t) termScore += 120;
        else if (titleL.startsWith(t)) termScore += 70;
        else if (titleL.includes(t)) termScore += 45;
        if (descL.includes(t)) termScore += 20;
        if (bodyL.includes(t)) termScore += 8;
        if (termScore === 0) {
          matchedAll = false;
          break;
        }
        score += termScore;
      }
      if (matchedAll) {
        if (titleL.includes(query)) score += 60;
        if (terms.length > 1 && bodyL.includes(terms.join(' '))) score += 40;
        scored.push({ doc, score });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    const top = scored.slice(0, 14);
    selectedIdx = 0;

    if (!top.length) {
      resultsEl.innerHTML = `<p class="search-empty">No results for "${escHtml(searchInput.value.trim())}".</p>`;
      return;
    }

    resultsEl.innerHTML = top
      .map(
        ({ doc }, idx) =>
          `<a class="search-hit${idx === 0 ? ' is-selected' : ''}" role="option" href="${escHtml(doc.url)}">` +
          `<div class="search-hit-head"><span class="search-hit-title">${highlight(doc.title, terms)}</span>` +
          `<span class="search-hit-badge">${escHtml(doc.sectionTitle)}</span></div>` +
          `<p class="search-hit-snippet">${highlight(makeSnippet(doc, terms), terms)}</p></a>`
      )
      .join('');
  };

  const updateSelected = () => {
    if (!resultsEl) return;
    const hits = Array.from(resultsEl.querySelectorAll('.search-hit'));
    if (!hits.length) return;
    selectedIdx = Math.max(0, Math.min(selectedIdx, hits.length - 1));
    hits.forEach((el, i) => el.classList.toggle('is-selected', i === selectedIdx));
    hits[selectedIdx].scrollIntoView({ block: 'nearest' });
  };

  const openSearch = () => {
    if (!modal || modal.open) return;
    modal.showModal();
    if (searchInput) {
      searchInput.focus();
      searchInput.select();
    }
    loadIndex();
  };

  if (openSearchBtn) openSearchBtn.addEventListener('click', openSearch);
  if (closeSearchBtn && modal) closeSearchBtn.addEventListener('click', () => modal.close());
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal) modal.close();
    });
  }
  if (searchInput) {
    searchInput.addEventListener('input', renderSearch);
    searchInput.addEventListener('keydown', e => {
      const hits = resultsEl ? Array.from(resultsEl.querySelectorAll('.search-hit')) : [];
      if (e.key === 'ArrowDown' && hits.length) {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % hits.length;
        updateSelected();
      } else if (e.key === 'ArrowUp' && hits.length) {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + hits.length) % hits.length;
        updateSelected();
      } else if (e.key === 'Enter' && hits[selectedIdx]) {
        e.preventDefault();
        window.location.href = hits[selectedIdx].href;
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.searchFilter || 'all';
      filterBtns.forEach(b => b.classList.toggle('is-active', b === btn));
      renderSearch();
      if (searchInput) searchInput.focus();
    });
  });

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
      return;
    }
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && !document.activeElement?.isContentEditable) {
        e.preventDefault();
        openSearch();
      }
    }
    if (e.key === 'Escape' && sidebar && sidebar.classList.contains('is-open')) {
      setDrawer(false);
    }
  });
})();
