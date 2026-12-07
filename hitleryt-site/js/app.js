/* =========================================================================
   STATE, RENDERERS, PLAYER CONTROLLERS & EVENT WIRING
   ========================================================================= */
const PAGE_SIZE = 30;
const state = {
  view: 'catalog',
  mode: 'lang',
  value: 'te',
  search: '',
  page: 1,
  openGroups: { industry: false, languages: true, genres: false },
  activeItemId: null,
  seriesSeason: 1,
  seriesEpisode: 1,
  seriesDrawerOpen: false,
  seriesDrawerTab: 'episodes',
  autoSkip: true
};

function getBadgeTone(age) {
  if (!age) return '';
  const a = age.toUpperCase();
  if (a === 'U') return 'badge-age--all';
  if (a === 'TV-PG' || a === 'UA 7+') return 'badge-age--kids';
  if (a === 'PG-13' || a === 'UA' || a === 'UA 13+') return 'badge-age--teen';
  if (a === '15' || a === 'UA 16+' || a === 'NC16') return 'badge-age--mature';
  if (a === 'A' || a === 'TV-MA') return 'badge-age--adult';
  return 'badge-age--nr';
}

function makePosterDataUri(item, wide = false) {
  const [c1, c2] = item.palette || ['#312e81', '#090d16'];
  const w = wide ? 480 : 342;
  const h = wide ? 270 : 513;
  const safeTitle = item.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const words = safeTitle.split(' ');
  const lines = [];
  let cur = '';
  for (const word of words) {
    if ((cur + ' ' + word).trim().length > (wide ? 22 : 14)) {
      if (cur) lines.push(cur);
      cur = word;
    } else {
      cur = (cur + ' ' + word).trim();
    }
  }
  if (cur) lines.push(cur);
  const startY = wide ? 128 : 225 - (lines.length * 14);
  const tspans = lines.slice(0, 4).map((line, i) =>
    `<tspan x="50%" dy="${i === 0 ? 0 : 30}">${line}</tspan>`
  ).join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
      <radialGradient id="flare" cx="72%" cy="22%" r="60%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <rect width="100%" height="100%" fill="url(#flare)"/>
    <circle cx="${w * 0.2}" cy="${h * 0.78}" r="${w * 0.45}" fill="#000000" fill-opacity="0.24"/>
    <text x="50%" y="${startY}" text-anchor="middle" fill="#ffffff" fill-opacity="0.92" font-family="Syne, Figtree, sans-serif" font-weight="800" font-size="${wide ? 22 : 25}" letter-spacing="0.5">${tspans}</text>
    <text x="50%" y="${h - (wide ? 26 : 64)}" text-anchor="middle" fill="#ffffff" fill-opacity="0.45" font-family="Figtree, sans-serif" font-weight="700" font-size="11" letter-spacing="2.5">${item.year} • HiTLERYT</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function matchesFilter(item, mode, value) {
  if (mode === 'all') return true;
  if (mode === 'latest') return !!item.latest;
  if (mode === 'type') return item.type === value;
  if (mode === 'industry') return (item.industries || []).includes(value);
  if (mode === 'lang') return (item.langs || []).includes(value);
  if (mode === 'genre') return (item.genres || []).includes(value);
  return true;
}

function countMatching(mode, value) {
  return CATALOG.filter(item => matchesFilter(item, mode, value)).length;
}

function getFilteredItems() {
  const q = state.search.trim().toLowerCase();
  return CATALOG.filter(item => {
    if (!q && !matchesFilter(item, state.mode, state.value)) return false;
    if (!q) return true;
    const langLabels = item.langs.map(c => (LANGUAGES.find(l => l.code === c)?.label || c).toLowerCase()).join(' ');
    const genreLabels = (item.genres || []).join(' ').toLowerCase();
    const indLabels = (item.industries || []).join(' ').toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      String(item.year).includes(q) ||
      item.id.toLowerCase().includes(q) ||
      (item.tmdb || '').includes(q) ||
      langLabels.includes(q) ||
      item.langs.some(l => l.includes(q)) ||
      genreLabels.includes(q) ||
      indLabels.includes(q)
    );
  });
}

function getActiveTitle() {
  if (state.search.trim()) return `Search: “${state.search.trim()}”`;
  if (state.mode === 'all') return 'Now playing';
  if (state.mode === 'latest') return 'Latest';
  if (state.mode === 'type') return state.value === 'movie' ? 'Movies' : 'Series';
  if (state.mode === 'industry') return INDUSTRIES.find(i => i.slug === state.value)?.label || 'Industry';
  if (state.mode === 'lang') return LANGUAGES.find(l => l.code === state.value)?.label || 'Language';
  if (state.mode === 'genre') return GENRES.find(g => g.slug === state.value)?.label || 'Genre';
  return 'Now playing';
}

function renderSidebar() {
  document.querySelectorAll('.side-link').forEach(btn => {
    const nav = btn.dataset.nav;
    const isActive =
      (nav === 'all' && state.mode === 'all') ||
      (nav === 'latest' && state.mode === 'latest') ||
      ((nav === 'movie' || nav === 'series') && state.mode === 'type' && state.value === nav);
    btn.classList.toggle('is-active', isActive && !state.search.trim());
  });

  const sections = [
    {
      key: 'industry',
      title: 'INDUSTRY',
      icon: `<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
      items: INDUSTRIES.map(i => ({ mode: 'industry', value: i.slug, label: i.label, count: countMatching('industry', i.slug) }))
    },
    {
      key: 'languages',
      title: 'LANGUAGES',
      icon: `<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/></svg>`,
      items: LANGUAGES.map(l => ({ mode: 'lang', value: l.code, label: l.label, count: countMatching('lang', l.code) }))
    },
    {
      key: 'genres',
      title: 'GENRES',
      icon: `<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>`,
      items: GENRES.map(g => ({ mode: 'genre', value: g.slug, label: g.label, count: countMatching('genre', g.slug) }))
    }
  ];

  const container = document.getElementById('sideBrowse');
  container.innerHTML = sections.map(sec => `
    <div class="side-group ${state.openGroups[sec.key] ? 'is-open' : ''}">
      <button class="side-group-btn" data-group="${sec.key}">
        <span class="side-group-left">${sec.icon}<span>${sec.title}</span></span>
        <svg class="side-chevron" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
      </button>
      <div class="side-group-list">
        ${sec.items.map(it => {
          const active = state.mode === it.mode && state.value === it.value && !state.search.trim();
          return `
            <button class="side-facet-item ${active ? 'is-active' : ''}" data-fmode="${it.mode}" data-fval="${it.value}">
              <span>${it.label}</span>
              <span class="side-facet-count">${it.count}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.side-group-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.group;
      state.openGroups[key] = !state.openGroups[key];
      renderSidebar();
    });
  });

  container.querySelectorAll('.side-facet-item').forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.fmode, btn.dataset.fval));
  });
}

function renderFilterBar() {
  const bar = document.getElementById('filterBar');
  bar.innerHTML = FILTER_GROUPS.map((group, idx) => {
    const pills = group.map(p => {
      const active = !state.search.trim() && (
        (p.type === 'nav' && state.mode === p.value) ||
        (p.type === state.mode && state.value === p.value)
      );
      return `<button class="filter-pill ${active ? 'is-active' : ''}" data-ptype="${p.type}" data-pval="${p.value}">${p.label}</button>`;
    }).join('');
    return (idx > 0 ? '<span class="filter-sep" aria-hidden="true"></span>' : '') + pills;
  }).join('');

  bar.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = btn.dataset.ptype;
      const v = btn.dataset.pval;
      if (t === 'nav') applyFilter(v, null);
      else applyFilter(t, v);
    });
  });
}

function renderGrid() {
  const filtered = getFilteredItems();
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (state.page > totalPages) state.page = totalPages;

  const startIdx = (state.page - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);
  const startNum = total === 0 ? 0 : startIdx + 1;
  const endNum = startIdx + pageItems.length;

  const title = getActiveTitle();
  document.getElementById('sectionHeading').textContent = title;
  document.title = `${title} — HiTLERYT`;
  document.getElementById('resultCount').textContent = total === 0 ? '0 results' : `${startNum}–${endNum} of ${total}`;

  const grid = document.getElementById('catalogGrid');
  if (pageItems.length === 0) {
    grid.innerHTML = `<div class="empty-state">No titles found matching your filter. Try clearing search or selecting another category.</div>`;
  } else {
    grid.innerHTML = pageItems.map(item => `
      <button class="card" data-id="${item.id}" title="${item.title}">
        <div class="poster">
          <img src="${makePosterDataUri(item)}" alt="${item.title}" loading="lazy" />
          ${item.imax ? '<span class="badge-imax">IMAX</span>' : ''}
          ${item.age ? `<span class="badge-age ${getBadgeTone(item.age)}">${item.age}</span>` : ''}
          <div class="poster-badges">
            ${item.badgeText ? `<span class="${item.badgeType === 'ep' ? 'badge-new-ep' : 'badge-season'}">${item.badgeText}</span>` : ''}
            <div class="badge-langs">
              ${item.langs.map(l => `<span class="badge-lang">${l.toUpperCase()}</span>`).join('')}
            </div>
          </div>
        </div>
        <div class="poster-meta">
          <span class="poster-name">${item.title}</span>
          <span class="poster-sub">${item.meta ? `${item.year} · ${item.meta}` : item.year}</span>
        </div>
      </button>
    `).join('');

    grid.querySelectorAll('.card').forEach(card => {
      card.addEventListener('click', () => openTitle(card.dataset.id));
    });
  }

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const bar = document.getElementById('paginationBar');
  if (totalPages <= 1) {
    bar.innerHTML = `
      <button class="pager-btn is-disabled">Previous</button>
      <button class="pager-btn is-current">1</button>
      <button class="pager-btn is-disabled">Next</button>
    `;
    return;
  }

  const btns = [];
  btns.push(`<button class="pager-btn ${state.page <= 1 ? 'is-disabled' : ''}" data-page="${state.page - 1}">Previous</button>`);
  for (let p = 1; p <= totalPages; p++) {
    btns.push(`<button class="pager-btn ${p === state.page ? 'is-current' : ''}" data-page="${p}">${p}</button>`);
  }
  btns.push(`<button class="pager-btn ${state.page >= totalPages ? 'is-disabled' : ''}" data-page="${state.page + 1}">Next</button>`);
  bar.innerHTML = btns.join('');

  bar.querySelectorAll('.pager-btn:not(.is-disabled)').forEach(btn => {
    btn.addEventListener('click', () => {
      state.page = Number(btn.dataset.page);
      renderGrid();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function applyFilter(mode, value) {
  state.view = 'catalog';
  state.mode = mode;
  state.value = value;
  state.page = 1;
  state.search = '';
  document.getElementById('searchInput').value = '';
  document.getElementById('searchForm').classList.remove('has-value');
  document.getElementById('searchClearBtn').classList.remove('is-visible');
  document.body.classList.remove('is-watch-view', 'mobile-drawer-open');
  if (mode === 'industry') state.openGroups.industry = true;
  if (mode === 'lang') state.openGroups.languages = true;
  if (mode === 'genre') state.openGroups.genres = true;

  document.getElementById('watchView').style.display = 'none';
  document.getElementById('catalogView').style.display = 'flex';
  renderSidebar();
  renderFilterBar();
  renderGrid();
}

/* =========================================================================
   MOVIE WATCH/DETAIL VIEW & SERIES IMMERSIVE PLAYER
   ========================================================================= */
function openTitle(id) {
  const item = CATALOG.find(x => x.id === id);
  if (!item) return;
  state.activeItemId = id;
  if (item.type === 'series') openSeriesPlayer(item);
  else openMovieWatch(item);
}

function openMovieWatch(item) {
  state.view = 'watch';
  document.body.classList.add('is-watch-view');
  document.body.classList.remove('mobile-drawer-open');
  document.getElementById('catalogView').style.display = 'none';
  const wv = document.getElementById('watchView');
  wv.style.display = 'block';
  document.title = `${item.title} — HiTLERYT`;

  const langFull = item.langs.map(c => LANGUAGES.find(l => l.code === c)?.label || c.toUpperCase());
  const genreObjs = (item.genres || []).map(g => GENRES.find(x => x.slug === g)).filter(Boolean);
  const related = CATALOG.filter(x => x.id !== item.id).slice(0, 10);

  wv.innerHTML = `
    <div class="watch-shell">
      <div>
        <div class="player-stage" id="movieStage">
          <video id="movieVideo" src="${DEMO_STREAM}" playsinline></video>
          <div class="player-top-overlay">
            <div style="display:flex;align-items:center;gap:12px;">
              <button class="player-icon-btn" id="movieBackBtn" title="Back to catalog">←</button>
              <div>
                <div style="font-weight:700;font-size:1rem;">${item.title}</div>
                <div style="font-size:0.78rem;color:var(--muted);">${item.year} · ${langFull.join(', ')}</div>
              </div>
            </div>
            <button class="player-icon-btn" id="movieShareBtn" title="Copy link">↗</button>
          </div>

          <button class="player-center-play" id="movieCenterPlay">
            <span class="player-center-circle">
              <svg width="26" height="26" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/></svg>
            </span>
          </button>

          <div class="player-controls">
            <div class="scrub-bar" id="movieScrubBar"><div class="scrub-fill" id="movieScrubFill"></div></div>
            <div class="controls-row">
              <div class="controls-left">
                <button id="moviePlayBtn" class="ctrl-pill">Play</button>
                <button id="movieMuteBtn" class="ctrl-pill">Mute</button>
                <span id="movieTimeTxt" style="font-variant-numeric:tabular-nums;">0:00 · ${item.meta || '2h 15m'}</span>
              </div>
              <div class="controls-right">
                <button id="movieFitBtn" class="ctrl-pill">Screen: Fit</button>
                <button id="movieSpeedBtn" class="ctrl-pill">1×</button>
                <button id="movieAudioBtn" class="ctrl-pill is-accent">${(item.langs[0] || 'EN').toUpperCase()}</button>
                <button id="movieQualityBtn" class="ctrl-pill">Auto · 1080p</button>
                <button id="movieFsBtn" class="ctrl-pill">⛶</button>
              </div>
            </div>
          </div>
        </div>

        <section class="detail-card">
          <div class="detail-poster"><img src="${makePosterDataUri(item)}" alt="${item.title}" /></div>
          <div>
            <h1 class="detail-title">${item.title}</h1>
            <p class="detail-tagline">${item.tagline || 'Stream in HD across multiple audio tracks.'}</p>
            <div class="detail-pills">
              ${item.age ? `<span class="meta-pill">${item.age}</span>` : ''}
              <span class="meta-pill">${item.year}</span>
              ${item.meta ? `<span class="meta-pill">${item.meta}</span>` : ''}
              <span class="meta-pill">1080p</span>
              ${item.score ? `<span class="meta-pill" style="color:#fbbf24;">★ ${item.score}</span>` : ''}
            </div>
            <button class="trailer-btn" id="watchTrailerBtn">▶ Watch trailer</button>
            <p style="margin:0;color:#cbd5e1;font-size:0.9rem;">${item.synopsis || 'Available to stream in crisp HD with multi-language audio and subtitle support.'}</p>

            <div class="detail-kv">
              <div class="detail-kv-row">
                <span class="detail-k">Audio</span>
                ${item.langs.map(c => {
                  const lbl = LANGUAGES.find(l => l.code === c)?.label || c;
                  return `<button class="detail-chip" data-jump-mode="lang" data-jump-val="${c}">${lbl}</button>`;
                }).join('')}
              </div>
              <div class="detail-kv-row">
                <span class="detail-k">Genres</span>
                ${genreObjs.map(g => `<button class="detail-chip" data-jump-mode="genre" data-jump-val="${g.slug}">${g.label}</button>`).join('')}
              </div>
              ${item.director ? `<div class="detail-kv-row"><span class="detail-k">Director</span><span>${item.director}</span></div>` : ''}
              ${item.released ? `<div class="detail-kv-row"><span class="detail-k">Released</span><span>${item.released}</span></div>` : ''}
              ${item.cast ? `
                <div class="detail-kv-row">
                  <span class="detail-k">Cast</span>
                  ${item.cast.map(([actor, role]) => `<button class="detail-chip" data-jump-search="${actor}">${actor} · ${role}</button>`).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        </section>
      </div>

      <aside class="more-panel">
        <h2 class="more-heading">More like this</h2>
        <div class="more-list">
          ${related.map(r => {
            const shown = r.langs.slice(0, 3);
            const extra = r.langs.length - shown.length;
            return `
              <button class="more-item" data-rel-id="${r.id}">
                <div class="more-thumb">
                  <img src="${makePosterDataUri(r, true)}" alt="${r.title}" />
                  ${r.age ? `<span class="badge-age ${getBadgeTone(r.age)}" style="top:5px;left:5px;right:auto;font-size:0.6rem;">${r.age}</span>` : ''}
                  ${r.meta ? `<span class="more-dur">${r.meta}</span>` : ''}
                </div>
                <div style="min-width:0;">
                  <div class="poster-name" style="font-size:0.86rem;">${r.title}</div>
                  <div class="poster-sub" style="font-size:0.75rem;">${r.year} · 1080p</div>
                  <div class="badge-langs" style="margin-top:5px;">
                    ${shown.map(l => `<span class="badge-lang">${l.toUpperCase()}</span>`).join('')}
                    ${extra > 0 ? `<span class="badge-lang">+${extra}</span>` : ''}
                  </div>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </aside>
    </div>
  `;

  wirePlayer('movie');
  document.getElementById('movieBackBtn').addEventListener('click', () => applyFilter(state.mode, state.value));
  document.getElementById('movieShareBtn').addEventListener('click', () => copyTitleLink(item));
  document.getElementById('watchTrailerBtn').addEventListener('click', () => openModal(`${item.title} — Trailer`, `
    <div style="aspect-ratio:16/9;background:#040509;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;border:1px solid var(--line);text-align:center;padding:24px;">
      <div style="font-family:Syne,sans-serif;font-weight:800;font-size:1.15rem;">${item.title} (${item.year})</div>
      <p style="margin:0;color:var(--muted);font-size:0.86rem;">Official trailer preview container (local sandbox mode).</p>
    </div>
  `));
  wv.querySelectorAll('[data-jump-mode]').forEach(b => b.addEventListener('click', () => applyFilter(b.dataset.jumpMode, b.dataset.jumpVal)));
  wv.querySelectorAll('[data-jump-search]').forEach(b => b.addEventListener('click', () => {
    applyFilter('all', null);
    runSearch(b.dataset.jumpSearch);
  }));
  wv.querySelectorAll('[data-rel-id]').forEach(b => b.addEventListener('click', () => openTitle(b.dataset.relId)));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openSeriesPlayer(item) {
  const overlay = document.getElementById('seriesOverlay');
  const vid = document.getElementById('seriesVideo');
  vid.src = DEMO_STREAM;
  state.seriesSeason = item.seasons || 1;
  state.seriesEpisode = 1;
  state.seriesDrawerOpen = false;
  document.getElementById('seriesDrawer').classList.remove('is-open');
  overlay.classList.add('is-open');
  overlay.setAttribute('aria-hidden', 'false');
  updateSeriesHeaderAndDrawer(item);
}

function updateSeriesHeaderAndDrawer(item) {
  const sPad = String(state.seriesSeason).padStart(2, '0');
  const ePad = String(state.seriesEpisode).padStart(2, '0');
  const langNames = item.langs.map(c => LANGUAGES.find(l => l.code === c)?.label || c).join(', ');
  document.getElementById('seriesTopTitle').textContent = `${item.title} S${sPad} - EP${ePad}`;
  document.getElementById('seriesTopSub').textContent = `S${sPad}E${ePad} · ${langNames}`;

  const totalSeasons = item.seasons || 1;
  const epCount = item.episodesPerSeason || 6;
  const seasonsEl = document.getElementById('drawerSeasons');
  seasonsEl.innerHTML = Array.from({ length: totalSeasons }, (_, i) => {
    const s = i + 1;
    return `<button class="ctrl-pill ${s === state.seriesSeason ? 'is-accent' : ''}" data-s="${s}">S${String(s).padStart(2, '0')}</button>`;
  }).join('');
  seasonsEl.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => {
    state.seriesSeason = Number(b.dataset.s);
    state.seriesEpisode = 1;
    state.seriesDrawerTab = 'episodes';
    updateSeriesHeaderAndDrawer(item);
  }));

  document.getElementById('drawerSeasonSummary').textContent = `S${sPad} - Season ${state.seriesSeason} · ${epCount} eps · ${item.year}`;
  const listEl = document.getElementById('drawerEpisodes');
  if (state.seriesDrawerTab === 'seasons') {
    listEl.innerHTML = Array.from({ length: totalSeasons }, (_, i) => {
      const s = i + 1;
      return `
        <button class="ep-row ${s === state.seriesSeason ? 'is-active' : ''}" data-pick-s="${s}" style="grid-template-columns:1fr;">
          <div style="font-weight:700;">Season ${s} (S${String(s).padStart(2, '0')})</div>
          <div style="font-size:0.78rem;color:var(--muted);">${epCount} Episodes · ${item.year}</div>
        </button>
      `;
    }).join('');
    listEl.querySelectorAll('[data-pick-s]').forEach(b => b.addEventListener('click', () => {
      state.seriesSeason = Number(b.dataset.pickS);
      state.seriesDrawerTab = 'episodes';
      updateSeriesHeaderAndDrawer(item);
    }));
  } else {
    listEl.innerHTML = Array.from({ length: epCount }, (_, i) => {
      const ep = i + 1;
      const active = ep === state.seriesEpisode;
      return `
        <button class="ep-row ${active ? 'is-active' : ''}" data-pick-ep="${ep}">
          <div class="more-thumb"><img src="${makePosterDataUri(item, true)}" alt="EP ${ep}" /></div>
          <div style="min-width:0;">
            <div style="font-weight:700;font-size:0.84rem;">EP${String(ep).padStart(2, '0')} · Episode ${ep}</div>
            <div style="font-size:0.75rem;color:var(--muted);margin-top:3px;">36m · ${langNames}</div>
          </div>
        </button>
      `;
    }).join('');
    listEl.querySelectorAll('[data-pick-ep]').forEach(b => b.addEventListener('click', () => {
      state.seriesEpisode = Number(b.dataset.pickEp);
      updateSeriesHeaderAndDrawer(item);
    }));
  }

  document.querySelectorAll('.drawer-tab').forEach(tab => {
    tab.classList.toggle('is-active', tab.dataset.dtab === state.seriesDrawerTab);
  });
}

function wirePlayer(prefix) {
  const stage = document.getElementById(`${prefix}Stage`);
  const video = document.getElementById(`${prefix}Video`);
  const centerPlay = document.getElementById(`${prefix}CenterPlay`);
  const playBtn = document.getElementById(`${prefix}PlayBtn`);
  const muteBtn = document.getElementById(`${prefix}MuteBtn`);
  const fitBtn = document.getElementById(`${prefix}FitBtn`);
  const speedBtn = document.getElementById(`${prefix}SpeedBtn`);
  const scrubBar = document.getElementById(`${prefix}ScrubBar`);
  const scrubFill = document.getElementById(`${prefix}ScrubFill`);
  const timeTxt = document.getElementById(`${prefix}TimeTxt`);

  const togglePlay = () => {
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };
  centerPlay.onclick = togglePlay;
  playBtn.onclick = togglePlay;
  video.onclick = togglePlay;
  video.onplay = () => { centerPlay.classList.add('is-hidden'); playBtn.textContent = 'Pause'; };
  video.onpause = () => { centerPlay.classList.remove('is-hidden'); playBtn.textContent = 'Play'; };
  video.ontimeupdate = () => {
    const pct = video.duration ? (video.currentTime / video.duration) * 100 : 0;
    scrubFill.style.width = `${pct}%`;
    timeTxt.textContent = `${fmtSec(video.currentTime)} · ${fmtSec(video.duration || 0)}`;
  };
  scrubBar.onclick = e => {
    if (!video.duration) return;
    const rect = scrubBar.getBoundingClientRect();
    video.currentTime = ((e.clientX - rect.left) / rect.width) * video.duration;
  };
  muteBtn.onclick = () => {
    video.muted = !video.muted;
    muteBtn.textContent = video.muted ? 'Unmute' : 'Mute';
  };
  fitBtn.onclick = () => {
    stage.classList.toggle('is-cover');
    fitBtn.textContent = stage.classList.contains('is-cover') ? 'Screen: Fill' : 'Screen: Fit';
  };
  const speeds = [1, 1.25, 1.5, 2, 0.75];
  speedBtn.onclick = () => {
    const next = speeds[(speeds.indexOf(video.playbackRate) + 1) % speeds.length];
    video.playbackRate = next;
    speedBtn.textContent = `${next}×`;
  };
  document.getElementById(`${prefix}FsBtn`).onclick = () => {
    if (!document.fullscreenElement) stage.requestFullscreen?.();
    else document.exitFullscreen?.();
  };
}

function fmtSec(sec) {
  const s = Math.floor(sec || 0);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

function copyTitleLink(item) {
  navigator.clipboard?.writeText(window.location.href).catch(() => {});
  openModal('Share Title', `<p style="margin:0;color:#cbd5e1;">Link ready for <strong>${item.title}</strong> (${item.id}).</p>`);
}

function openModal(title, html) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('appModal').classList.add('is-open');
}

function closeModal() {
  document.getElementById('appModal').classList.remove('is-open');
}

function runSearch(query) {
  state.search = query;
  state.page = 1;
  const input = document.getElementById('searchInput');
  input.value = query;
  document.getElementById('searchForm').classList.toggle('has-value', !!query.trim());
  document.getElementById('searchClearBtn').classList.toggle('is-visible', !!query.trim());
  if (state.view !== 'catalog') {
    state.view = 'catalog';
    document.body.classList.remove('is-watch-view');
    document.getElementById('watchView').style.display = 'none';
    document.getElementById('catalogView').style.display = 'flex';
  }
  renderSidebar();
  renderFilterBar();
  renderGrid();
}

/* =========================================================================
   EVENT WIRING & INITIAL BOOT
   ========================================================================= */
document.getElementById('sidebarToggleBtn').addEventListener('click', () => {
  if (window.innerWidth <= 960) document.body.classList.toggle('mobile-drawer-open');
  else document.body.classList.toggle('sidebar-expanded');
});
document.getElementById('mobileMenuBtn').addEventListener('click', () => document.body.classList.add('mobile-drawer-open'));
document.getElementById('mobileBackdrop').addEventListener('click', () => document.body.classList.remove('mobile-drawer-open'));

document.querySelectorAll('.side-link').forEach(btn => {
  btn.addEventListener('click', () => {
    const nav = btn.dataset.nav;
    if (nav === 'movie' || nav === 'series') applyFilter('type', nav);
    else applyFilter(nav, null);
  });
});

document.getElementById('brandHomeLink').addEventListener('click', e => {
  e.preventDefault();
  applyFilter('all', null);
});

const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', e => runSearch(e.target.value));
document.getElementById('searchForm').addEventListener('submit', e => {
  e.preventDefault();
  runSearch(searchInput.value);
});
document.getElementById('searchClearBtn').addEventListener('click', () => runSearch(''));

document.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
  } else if (e.key === 'Escape') {
    closeModal();
    document.body.classList.remove('mobile-drawer-open');
    const overlay = document.getElementById('seriesOverlay');
    if (overlay.classList.contains('is-open')) {
      document.getElementById('seriesVideo').pause();
      overlay.classList.remove('is-open');
    }
  }
});

wirePlayer('series');
const toggleSeriesDrawer = () => {
  state.seriesDrawerOpen = !state.seriesDrawerOpen;
  document.getElementById('seriesDrawer').classList.toggle('is-open', state.seriesDrawerOpen);
};
document.getElementById('seriesDrawerBtn').addEventListener('click', toggleSeriesDrawer);
document.getElementById('seriesDrawerTopBtn').addEventListener('click', toggleSeriesDrawer);
document.getElementById('seriesDrawerCloseBtn').addEventListener('click', () => {
  state.seriesDrawerOpen = false;
  document.getElementById('seriesDrawer').classList.remove('is-open');
});
document.getElementById('seriesBackBtn').addEventListener('click', () => {
  document.getElementById('seriesVideo').pause();
  document.getElementById('seriesOverlay').classList.remove('is-open');
});
document.getElementById('seriesShareBtn').addEventListener('click', () => {
  const item = CATALOG.find(x => x.id === state.activeItemId);
  if (item) copyTitleLink(item);
});
document.getElementById('seriesPrevEpBtn').addEventListener('click', () => {
  const item = CATALOG.find(x => x.id === state.activeItemId);
  if (item && state.seriesEpisode > 1) {
    state.seriesEpisode--;
    updateSeriesHeaderAndDrawer(item);
  }
});
document.getElementById('seriesNextEpBtn').addEventListener('click', () => {
  const item = CATALOG.find(x => x.id === state.activeItemId);
  if (item && state.seriesEpisode < (item.episodesPerSeason || 6)) {
    state.seriesEpisode++;
    updateSeriesHeaderAndDrawer(item);
  }
});
document.getElementById('autoSkipBtn').addEventListener('click', e => {
  state.autoSkip = !state.autoSkip;
  e.target.textContent = `Auto skip: ${state.autoSkip ? 'ON' : 'OFF'}`;
});
document.querySelectorAll('.drawer-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    state.seriesDrawerTab = tab.dataset.dtab;
    const item = CATALOG.find(x => x.id === state.activeItemId);
    if (item) updateSeriesHeaderAndDrawer(item);
  });
});

document.querySelectorAll('[data-legal]').forEach(btn => {
  btn.addEventListener('click', () => {
    openModal(btn.dataset.legal, `<p style="margin:0;color:#cbd5e1;">${btn.dataset.legal} placeholder page for the HiTLERYT UI catalog.</p>`);
  });
});
document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
document.getElementById('appModal').addEventListener('click', e => {
  if (e.target.id === 'appModal') closeModal();
});

renderSidebar();
renderFilterBar();
renderGrid();
