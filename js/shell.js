// Luppoaika v0.4 — sovelluskehys: vasen puuvalikko, murupolku, laatikko ja koko näytön tila.
(function () {
  'use strict';
  const L = (window.Luppoaika = window.Luppoaika || {});
  const UI_KEY = 'luppoaika_ui';
  const WIDE = '(min-width: 900px)';

  const MODULES = [
    { id: 'paattely', label: 'Päättely ja sanat', icon: '🧩' },
    { id: 'piirtely', label: 'Piirtely', icon: '✏️' },
    { id: 'uutiset', label: 'Uutiset ja muistiinpanot', icon: '📰' },
    { id: 'keskustelu', label: 'Keskustelu ja ihmiset', icon: '💬' },
    { id: 'sattuma', label: 'Sattumakortti ja muistelu', icon: '🃏' },
    { id: 'linkit', label: 'Linkit', icon: '🔗' }
  ];
  const APPS = [
    { id: 'tietotuokio', label: 'Tietotuokio', icon: '❓' },
    { id: 'jumppatuokio', label: 'Jumppatuokio', icon: '🤸' }
  ];
  const TOOLS = [
    { id: 'tilastot', label: 'Tulokset ja tilastot', icon: '📊' },
    { id: 'asetukset', label: 'Asetukset', icon: '⚙️' }
  ];
  const AREAS = [
    { tab: 'neljan_ryhmat', area: 'ryhmat', label: 'Neljän ryhmät' },
    { tab: 'sananlaskut', area: 'sananlaskut', label: 'Sananlaskut ja arvoitukset' },
    { tab: 'jarjestys', area: 'jarjestys', label: 'Järjestys ja logiikka' }
  ];
  const ROUTE_LABEL = { home: 'Etusivu' };
  MODULES.concat(APPS, TOOLS).forEach((m) => { ROUTE_LABEL[m.id] = m.label; });

  function readUi() {
    try { return JSON.parse(localStorage.getItem(UI_KEY) || '{}') || {}; } catch (_) { return {}; }
  }
  function writeUi(u) { try { localStorage.setItem(UI_KEY, JSON.stringify(u)); } catch (_) {} }
  const ui = readUi();
  ui.expanded = ui.expanded || {};

  function isWide() { return window.matchMedia(WIDE).matches; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function expanded(key, def) { return ui.expanded[key] == null ? def : Boolean(ui.expanded[key]); }
  function setExpanded(key, v) { ui.expanded[key] = Boolean(v); writeUi(ui); }

  let loc = { route: 'home', tab: null, level: null, screen: null };
  let drawerOpen = false;

  function pst() { return L.PaattelyNav ? L.PaattelyNav.state : null; }

  function currentLocation(route) {
    const l = { route, tab: null, level: null, screen: null };
    if (route === 'paattely') {
      const st = pst();
      if (st) {
        l.tab = st.tab;
        l.screen = st.screen;
        if (st.screen === 'level' || st.screen === 'summary') l.level = st.level;
      }
    }
    if (isAppRoute(route) && L.Upotus) {
      const s = L.Upotus.state();
      if (s.app === route) { l.screen = s.view; l.tab = s.laji || null; }
    }
    return l;
  }

  function isAppRoute(r) { return r === 'tietotuokio' || r === 'jumppatuokio'; }
  function isGameLocation(l) {
    return isAppRoute(l.route) || (l.route === 'paattely' && l.screen === 'level') || l.route === 'piirtely' || l.route === 'sattuma';
  }

  // ---------- Puu ----------
  function statusIcon(s) { return s === 'completed' ? '✓' : s === 'in_progress' ? '◐' : '○'; }
  function statusText(s) { return s === 'completed' ? 'suoritettu' : s === 'in_progress' ? 'kesken' : 'ei aloitettu'; }

  function nodeButton(opts) {
    // opts: {cls, label, html, nav, depth, current, expanded, key, icon}
    const li = document.createElement('li');
    li.className = 'tree-node depth-' + opts.depth;
    li.setAttribute('role', 'none');
    const row = document.createElement('div');
    row.className = 'tree-row';
    if (opts.key) {
      const t = document.createElement('button');
      t.type = 'button';
      t.className = 'tree-toggle';
      t.tabIndex = -1;
      t.dataset.toggle = opts.key;
      t.setAttribute('aria-hidden', 'true');
      t.textContent = opts.expanded ? '▾' : '▸';
      row.appendChild(t);
    } else {
      const sp = document.createElement('span');
      sp.className = 'tree-toggle-spacer';
      sp.setAttribute('aria-hidden', 'true');
      row.appendChild(sp);
    }
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tree-item' + (opts.cls ? ' ' + opts.cls : '') + (opts.current ? ' current' : '');
    b.setAttribute('role', 'treeitem');
    b.setAttribute('aria-level', String(opts.depth));
    b.tabIndex = -1;
    if (opts.key) b.setAttribute('aria-expanded', String(Boolean(opts.expanded)));
    if (opts.current) b.setAttribute('aria-current', 'page');
    if (opts.nav) b.dataset.nav = opts.nav;
    if (opts.data) Object.keys(opts.data).forEach((k) => { b.dataset[k] = opts.data[k]; });
    b.dataset.depth = String(opts.depth);
    if (opts.aria) b.setAttribute('aria-label', opts.aria);
    b.innerHTML = (opts.icon ? '<span class="tree-icon" aria-hidden="true">' + opts.icon + '</span>' : '') +
      '<span class="tree-label">' + opts.html + '</span>' + (opts.tail || '');
    row.appendChild(b);
    li.appendChild(row);
    return li;
  }

  function renderTree() {
    const nav = document.getElementById('tree-nav');
    if (!nav) return;
    const active = document.activeElement;
    const focusKey = active && nav.contains(active) ? treeKey(active) : null;
    const scroll = nav.scrollTop;
    nav.innerHTML = '';
    const root = document.createElement('ul');
    root.className = 'tree';
    root.setAttribute('role', 'tree');
    root.setAttribute('aria-label', 'Moduulit');

    root.appendChild(nodeButton({ depth: 1, icon: '🏠', html: 'Etusivu', nav: 'home', current: loc.route === 'home', data: { key: 'home' } }));

    const modsOpen = expanded('modules', true);
    const mods = nodeButton({ depth: 1, html: 'Moduulit', key: 'modules', expanded: modsOpen, cls: 'tree-group', data: { key: 'modules' } });
    root.appendChild(mods);
    if (modsOpen) {
      const ul = document.createElement('ul');
      ul.setAttribute('role', 'group');
      MODULES.forEach((m) => {
        if (m.id === 'paattely') {
          const pOpen = expanded('paattely', true);
          const inP = loc.route === 'paattely';
          const pn = nodeButton({ depth: 2, icon: m.icon, html: esc(m.label), key: 'paattely', expanded: pOpen, nav: 'paattely',
            current: inP && !loc.tab ? false : false, cls: inP ? 'ancestor' : '', data: { key: 'paattely' } });
          ul.appendChild(pn);
          if (pOpen) {
            const aul = document.createElement('ul');
            aul.setAttribute('role', 'group');
            AREAS.forEach((a) => {
              const aOpen = expanded('area:' + a.tab, inP && loc.tab === a.tab);
              const here = inP && loc.tab === a.tab;
              const an = nodeButton({ depth: 3, html: esc(a.label), key: 'area:' + a.tab, expanded: aOpen,
                current: here && !loc.level, cls: here ? 'ancestor' : '', data: { key: 'area:' + a.tab, tab: a.tab, area: a.area } });
              aul.appendChild(an);
              if (aOpen) {
                const lul = document.createElement('ul');
                lul.setAttribute('role', 'group');
                let ov = [];
                try { ov = L.LevelEngine.getAreaOverview(a.area); } catch (_) {}
                ov.forEach((x) => {
                  const cur = here && loc.level === x.level;
                  const ln = nodeButton({ depth: 4, html: 'Taso ' + x.level, current: cur, cls: 'tree-level lvl-' + x.status,
                    tail: '<span class="tree-status" aria-hidden="true">' + statusIcon(x.status) + '</span>',
                    aria: a.label + ', taso ' + x.level + ': ' + x.title + ', ' + statusText(x.status),
                    data: { key: 'level:' + a.tab + ':' + x.level, tab: a.tab, level: String(x.level) } });
                  lul.appendChild(ln);
                });
                an.appendChild(lul);
              }
            });
            pn.appendChild(aul);
          }
        } else {
          ul.appendChild(nodeButton({ depth: 2, icon: m.icon, html: esc(m.label), nav: m.id, current: loc.route === m.id, data: { key: m.id } }));
        }
      });
      APPS.forEach((m) => {
        const def = L.Upotus ? L.Upotus.APPS[m.id] : null;
        const kids = def ? def.children : [];
        const aOpen = expanded('app:' + m.id, false);
        const an = nodeButton({ depth: 2, icon: m.icon, html: esc(m.label), key: kids.length ? 'app:' + m.id : null, expanded: aOpen,
          nav: m.id, current: loc.route === m.id, data: { key: m.id } });
        ul.appendChild(an);
        if (kids.length && aOpen) {
          const kul = document.createElement('ul');
          kul.setAttribute('role', 'group');
          kids.forEach((c) => {
            kul.appendChild(nodeButton({ depth: 3, html: esc(c.label),
              data: { key: 'appchild:' + m.id + ':' + c.id, app: m.id, apphash: c.hash } }));
          });
          an.appendChild(kul);
        }
      });
      mods.appendChild(ul);
    }
    TOOLS.forEach((m) => {
      root.appendChild(nodeButton({ depth: 1, icon: m.icon, html: esc(m.label), nav: m.id, current: loc.route === m.id, data: { key: m.id } }));
    });
    nav.appendChild(root);
    nav.scrollTop = scroll;

    const items = visibleItems();
    let target = focusKey ? items.find((b) => treeKey(b) === focusKey) : null;
    if (!target) target = items.find((b) => b.classList.contains('current')) || items[0];
    items.forEach((b) => { b.tabIndex = -1; });
    if (target) target.tabIndex = 0;
    if (focusKey && target) target.focus({ preventScroll: true });
  }

  function treeKey(b) { return b && b.dataset ? b.dataset.key : null; }
  function visibleItems() {
    return Array.from(document.querySelectorAll('#tree-nav .tree-item')).filter((b) => b.offsetParent !== null || isWide());
  }

  function activate(b) {
    const d = b.dataset;
    if (d.toggle && !d.nav && !d.level && !d.tab) {
      setExpanded(d.toggle, b.getAttribute('aria-expanded') !== 'true');
      renderTree();
      return;
    }
    if (d.app && d.apphash) {
      closeDrawer(false);
      L.Upotus.open(d.app, d.apphash);
      return;
    }
    if (d.level) {
      closeDrawer(false);
      if (loc.route !== 'paattely') L.navigate('paattely', { tab: d.tab });
      L.PaattelyNav.openLevel(d.tab, Number(d.level));
      return;
    }
    if (d.tab) {
      closeDrawer(false);
      if (loc.route !== 'paattely') L.navigate('paattely', { tab: d.tab });
      else L.PaattelyNav.showPicker(d.tab);
      return;
    }
    if (d.nav) {
      closeDrawer(false);
      if (d.nav === 'paattely' && loc.route !== 'paattely') L.navigate('paattely');
      else if (d.nav === 'paattely') L.PaattelyNav.showPicker();
      else L.navigate(d.nav);
    }
  }

  function onTreeClick(e) {
    const t = e.target.closest('.tree-toggle');
    if (t) {
      const key = t.dataset.toggle;
      setExpanded(key, !expanded(key, key === 'modules' || key === 'paattely'));
      renderTree();
      return;
    }
    const b = e.target.closest('.tree-item');
    if (!b) return;
    visibleItems().forEach((x) => { x.tabIndex = -1; });
    b.tabIndex = 0;
    activate(b);
  }

  function onTreeKey(e) {
    const b = e.target.closest('.tree-item');
    if (!b) return;
    const items = visibleItems();
    const i = items.indexOf(b);
    const move = (j) => {
      const n = items[Math.max(0, Math.min(items.length - 1, j))];
      if (!n) return;
      items.forEach((x) => { x.tabIndex = -1; });
      n.tabIndex = 0;
      n.focus();
    };
    const key = b.dataset.key;
    const canExpand = b.hasAttribute('aria-expanded');
    const isOpen = b.getAttribute('aria-expanded') === 'true';
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); move(i + 1); break;
      case 'ArrowUp': e.preventDefault(); move(i - 1); break;
      case 'Home': e.preventDefault(); move(0); break;
      case 'End': e.preventDefault(); move(items.length - 1); break;
      case 'ArrowRight':
        e.preventDefault();
        if (canExpand && !isOpen) { setExpanded(key, true); renderTree(); }
        else if (canExpand && isOpen) move(i + 1);
        break;
      case 'ArrowLeft': {
        e.preventDefault();
        if (canExpand && isOpen) { setExpanded(key, false); renderTree(); break; }
        // siirry vanhempaan
        const depth = Number(b.dataset.depth);
        for (let j = i - 1; j >= 0; j--) {
          if (Number(items[j].dataset.depth) < depth) { move(j); break; }
        }
        break;
      }
      case 'Enter':
      case ' ':
        e.preventDefault();
        activate(b);
        break;
      case 'Escape':
        if (drawerOpen) { e.preventDefault(); closeDrawer(true); }
        break;
      default: break;
    }
  }

  // ---------- Laatikko ja sivupalkki ----------
  function openDrawer() {
    drawerOpen = true;
    document.body.classList.add('drawer-open');
    const bd = document.getElementById('drawer-backdrop');
    if (bd) bd.hidden = false;
    const tg = document.getElementById('drawer-toggle');
    if (tg) tg.setAttribute('aria-expanded', 'true');
    const sb = document.getElementById('sidebar');
    if (sb) sb.removeAttribute('inert');
    const cur = document.querySelector('#tree-nav .tree-item.current') || document.querySelector('#tree-nav .tree-item');
    if (cur) setTimeout(() => cur.focus({ preventScroll: true }), 30);
  }
  function closeDrawer(focusToggle) {
    if (!drawerOpen) return;
    drawerOpen = false;
    document.body.classList.remove('drawer-open');
    const bd = document.getElementById('drawer-backdrop');
    if (bd) bd.hidden = true;
    const tg = document.getElementById('drawer-toggle');
    if (tg) {
      tg.setAttribute('aria-expanded', 'false');
      if (focusToggle) tg.focus();
    }
    syncInert();
  }
  function syncInert() {
    const sb = document.getElementById('sidebar');
    if (!sb) return;
    if (!isWide() && !drawerOpen) sb.setAttribute('inert', '');
    else sb.removeAttribute('inert');
  }
  function applyRail() {
    document.body.classList.toggle('sidebar-rail', Boolean(ui.rail));
    const c = document.getElementById('sidebar-collapse');
    if (c) {
      c.setAttribute('aria-expanded', String(!ui.rail));
      c.setAttribute('aria-label', ui.rail ? 'Laajenna sivupalkki' : 'Pienennä sivupalkki');
      c.innerHTML = ui.rail ? '&raquo;' : '&laquo;';
    }
  }

  // ---------- Murupolku ----------
  function renderBreadcrumb() {
    const bc = document.getElementById('breadcrumb');
    if (!bc) return;
    const parts = [];
    if (loc.route === 'home') parts.push({ label: 'Etusivu' });
    else {
      parts.push({ label: 'Etusivu', go: () => L.navigate('home') });
      if (loc.route === 'paattely') {
        const a = AREAS.find((x) => x.tab === loc.tab);
        parts.push({ label: 'Päättely ja sanat', go: a ? () => L.PaattelyNav.showPicker(loc.tab) : null });
        if (a) parts.push({ label: a.label, go: loc.level ? () => L.PaattelyNav.showPicker(a.tab) : null });
        if (loc.level) parts.push({ label: 'Taso ' + loc.level });
      } else {
        parts.push({ label: ROUTE_LABEL[loc.route] || '' });
        if (isAppRoute(loc.route) && loc.tab) parts.push({ label: loc.tab });
      }
    }
    bc.innerHTML = '';
    const ol = document.createElement('ol');
    parts.forEach((p, i) => {
      const li = document.createElement('li');
      if (p.go && i < parts.length - 1) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'crumb-btn';
        b.textContent = p.label;
        b.addEventListener('click', p.go);
        li.appendChild(b);
      } else {
        const s = document.createElement('span');
        s.textContent = p.label;
        if (i === parts.length - 1) s.setAttribute('aria-current', 'page');
        li.appendChild(s);
      }
      ol.appendChild(li);
    });
    bc.appendChild(ol);
  }

  // ---------- Koko näyttö ----------
  let fsActive = false;
  let fsNative = false;
  let fsPushedHistory = false;
  let ignoringPop = false;
  let autoTriedFor = '';

  function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement || null; }

  function updateFsButtons() {
    const label = fsActive ? 'Poistu koko näytöstä' : 'Koko näyttö';
    document.querySelectorAll('.fs-toggle').forEach((b) => {
      b.setAttribute('aria-pressed', String(fsActive));
      b.setAttribute('aria-label', label);
      b.title = label;
      const lab = b.querySelector('.tb-label');
      if (lab) lab.textContent = ' ' + label;
      b.classList.toggle('is-on', fsActive);
    });
    const strip = document.getElementById('fs-strip');
    if (strip) strip.hidden = !fsActive;
  }

  function updateStrip() {
    if (!fsActive) return;
    const t = document.getElementById('fs-title');
    const p = document.getElementById('fs-progress');
    const h = document.getElementById('fs-hint');
    let title = ROUTE_LABEL[loc.route] || '';
    let prog = '';
    if (loc.route === 'paattely') {
      const a = AREAS.find((x) => x.tab === loc.tab);
      title = (a ? a.label : 'Päättely ja sanat') + (loc.level ? ' · Taso ' + loc.level : '');
      const pl = document.getElementById('lvl-progress-label');
      if (pl) prog = pl.textContent.replace('Tehtävä ', '');
      else if (loc.screen === 'summary') prog = 'Valmis';
    } else if (loc.route === 'piirtely') {
      const pt = document.getElementById('drawing-prompt-title');
      if (pt) prog = pt.textContent;
    } else if (loc.route === 'sattuma') {
      const k = document.querySelector('#view-root .prompt-card .kicker');
      if (k) prog = k.textContent;
    }
    if (isAppRoute(loc.route)) {
      const names = { alku: '', asetukset: 'Asetukset', peli: 'Peli käynnissä', loppu: 'Tulos' };
      if (loc.tab) title += ' · ' + loc.tab;
      prog = names[loc.screen] || '';
    }
    if (t) t.textContent = title;
    if (p) p.textContent = prog;
    if (h) {
      const hb = findHintButton();
      h.hidden = !hb || isAppRoute(loc.route);
    }
  }

  function findHintButton() {
    const ids = ['lvl-hint-btn', 'connections-hint-btn'];
    for (const id of ids) {
      const b = document.getElementById(id);
      if (b && !b.disabled) return b;
    }
    return null;
  }

  function enterFullscreen(opts) {
    const remember = !opts || opts.remember !== false;
    if (fsActive) return;
    fsActive = true;
    if (remember) { ui.lastFullscreen = true; writeUi(ui); }
    document.body.classList.add('fs-mode');
    if (!fsPushedHistory) {
      try {
        history.pushState({ luppoaikaFs: true }, '');
        fsPushedHistory = true;
      } catch (_) {}
    }
    updateFsButtons();
    updateStrip();
    const el = document.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) {
      try {
        const r = req.call(el, { navigationUI: 'hide' });
        if (r && r.then) r.then(() => { fsNative = Boolean(fsElement()); updateFsButtons(); }).catch(() => { fsNative = false; });
        else fsNative = true;
      } catch (_) { fsNative = false; }
    }
    window.dispatchEvent(new Event('resize'));
    setTimeout(() => { updateStrip(); refit(); }, 60);
  }

  function exitFullscreen(opts) {
    const fromPop = Boolean(opts && opts.fromPopstate);
    const remember = !opts || opts.remember !== false;
    if (!fsActive) return;
    fsActive = false;
    if (remember) { ui.lastFullscreen = false; writeUi(ui); }
    document.body.classList.remove('fs-mode');
    updateFsButtons();
    if (fsElement()) {
      const ex = document.exitFullscreen || document.webkitExitFullscreen;
      if (ex) { try { const r = ex.call(document); if (r && r.catch) r.catch(() => {}); } catch (_) {} }
    }
    fsNative = false;
    if (!fromPop && fsPushedHistory) {
      fsPushedHistory = false;
      try {
        if (history.state && history.state.luppoaikaFs) {
          ignoringPop = true;
          history.back();
          setTimeout(() => { ignoringPop = false; }, 120);
        }
      } catch (_) { ignoringPop = false; }
    } else if (fromPop) {
      fsPushedHistory = false;
    }
    window.dispatchEvent(new Event('resize'));
    setTimeout(refit, 60);
  }

  function toggleFullscreen() { if (fsActive) exitFullscreen(); else enterFullscreen(); }

  function onFsChange() {
    const el = fsElement();
    if (el) {
      fsNative = true;
      if (!fsActive) {
        fsActive = true;
        document.body.classList.add('fs-mode');
      }
      updateFsButtons();
      updateStrip();
    } else if (fsNative) {
      fsNative = false;
      if (fsActive) exitFullscreen({ remember: true });
    }
  }

  function refit() {
    const gw = document.querySelector('.lvl-groups-grid');
    if (gw && L.PaattelyNav && L.PaattelyNav.fitWords) L.PaattelyNav.fitWords(gw);
    if (loc.route === 'piirtely' && L.Views.piirtelyResize) L.Views.piirtelyResize();
  }

  // Pelinäkymän oma koko näytön painike
  function addGameFsButton() {
    const root = document.getElementById('view-root');
    if (!root || !isGameLocation(loc)) return;
    if (root.querySelector('.game-fs-btn')) return;
    const label = fsActive ? 'Poistu koko näytöstä' : 'Koko näyttö';
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn btn-secondary btn-sm fs-toggle game-fs-btn';
    b.setAttribute('aria-pressed', String(fsActive));
    b.setAttribute('aria-label', label);
    b.title = label;
    b.innerHTML = '<span aria-hidden="true">⛶</span><span class="tb-label"> ' + label + '</span>';
    b.addEventListener('click', toggleFullscreen);
    let host = null;
    if (loc.route === 'paattely') host = root.querySelector('.lvl-play-top');
    else if (loc.route === 'piirtely') host = root.querySelector('.piirtely-prompt-btns');
    else if (loc.route === 'sattuma') host = root.querySelector('.sattuma-head-btns');
    if (host) host.appendChild(b);
    else root.insertBefore(b, root.firstChild);
  }

  // ---------- Ohje-kytkin ----------
  function addHelpToggles() {
    document.querySelectorAll('#view-root .view-lead, #view-root .view-help').forEach((lead) => {
      if (lead.dataset.helpReady) return;
      lead.dataset.helpReady = '1';
      const header = lead.closest('.view-header') || lead.parentElement;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-quiet btn-sm help-toggle';
      btn.textContent = 'ⓘ Ohje';
      btn.setAttribute('aria-expanded', 'false');
      lead.hidden = true;
      btn.addEventListener('click', () => {
        lead.hidden = !lead.hidden;
        btn.setAttribute('aria-expanded', String(!lead.hidden));
      });
      const h1 = header.querySelector('h1');
      if (h1) h1.insertAdjacentElement('afterend', btn);
      else header.appendChild(btn);
    });
  }

  // ---------- Julkinen ----------
  L.Shell = {
    sync(route) {
      loc = currentLocation(route);
      const game = isGameLocation(loc);
      document.body.dataset.route = route;
      document.body.classList.toggle('play-fit', game);
      document.body.classList.toggle('level-screen', route === 'paattely' && loc.screen === 'level');
      document.body.classList.toggle('app-embedded', isAppRoute(route));
      if (route === 'paattely' && loc.tab && ui.expanded['area:' + loc.tab] == null) ui.expanded['area:' + loc.tab] = true;
      renderTree();
      renderBreadcrumb();
      addHelpToggles();
      addGameFsButton();
      updateFsButtons();
      const key = route + ':' + (loc.tab || '') + ':' + (loc.level || '') + ':' + (loc.screen || '');
      if (game && (L.Storage.getSettings().autoFullscreen || ui.lastFullscreen) && !fsActive && autoTriedFor !== key) {
        autoTriedFor = key;
        enterFullscreen({ remember: false });
      }
      if (!game) autoTriedFor = '';
      updateStrip();
      syncInert();
    },
    refreshTree: renderTree,
    refreshUpotus() {
      if (!isAppRoute(loc.route)) return;
      loc = currentLocation(loc.route);
      renderBreadcrumb();
      updateStrip();
    },
    isFullscreen: () => fsActive,
    enterFullscreen,
    exitFullscreen
  };

  function initShell() {
    applyRail();
    const nav = document.getElementById('tree-nav');
    if (nav) {
      nav.addEventListener('click', onTreeClick);
      nav.addEventListener('keydown', onTreeKey);
    }
    const tg = document.getElementById('drawer-toggle');
    if (tg) tg.addEventListener('click', () => { if (drawerOpen) closeDrawer(true); else openDrawer(); });
    const dc = document.getElementById('drawer-close');
    if (dc) dc.addEventListener('click', () => closeDrawer(true));
    const bd = document.getElementById('drawer-backdrop');
    if (bd) bd.addEventListener('click', () => closeDrawer(true));
    const sc = document.getElementById('sidebar-collapse');
    if (sc) sc.addEventListener('click', () => { ui.rail = !ui.rail; writeUi(ui); applyRail(); setTimeout(refit, 50); });
    const ft = document.getElementById('fs-toggle');
    if (ft) ft.addEventListener('click', toggleFullscreen);
    const fx = document.getElementById('fs-exit');
    if (fx) fx.addEventListener('click', () => { toggleFullscreen(); const m = document.getElementById('main-content'); if (m) m.focus({ preventScroll: true }); });
    const fh = document.getElementById('fs-hint');
    if (fh) fh.addEventListener('click', () => { const b = findHintButton(); if (b) b.click(); updateStrip(); });
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    window.addEventListener('popstate', () => { if (ignoringPop) { ignoringPop = false; return; } if (fsActive) exitFullscreen({ fromPopstate: true }); });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (drawerOpen) { closeDrawer(true); return; }
      if (fsActive) { e.preventDefault(); exitFullscreen(); }
    });
    const mq = window.matchMedia(WIDE);
    const onMq = () => { if (isWide() && drawerOpen) closeDrawer(false); syncInert(); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else mq.addListener(onMq);
    window.addEventListener('resize', () => { if (fsActive) updateStrip(); });
    syncInert();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initShell);
  else initShell();
})();
