// Luppoaika v0.6 — pelaajat ja nimimerkit (Tietotuokion periaatteella: muistetut nimet, pikavalinta, nimeäminen, poisto).
(function () {
  'use strict';
  const L = (window.Luppoaika = window.Luppoaika || {});
  const KEY = 'luppoaika_pelaajat';
  const PROGRESS_KEY = 'luppoaika_progress';
  const DEFAULT_ID = 'p_oletus';
  const DEFAULT_NAME = 'Pelaaja';
  const NAME_MAX = 12; // sama kuin Tietotuokiossa ja Jumppatuokiossa
  const MAX_PLAYERS = 12;

  function parse(raw, d) { try { const v = JSON.parse(raw); return v == null ? d : v; } catch (_) { return d; } }
  function clean(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, NAME_MAX); }
  function norm(s) { return clean(s).toLocaleLowerCase('fi'); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function now() { return new Date().toISOString(); }
  function progressKey(id) { return id === DEFAULT_ID ? PROGRESS_KEY : PROGRESS_KEY + '_' + id; }

  let state = null;

  function freshDefault() {
    return { version: 1, activeId: DEFAULT_ID, players: [{ id: DEFAULT_ID, name: DEFAULT_NAME, named: false, aliases: [], createdAt: now() }] };
  }

  function sanitize(d) {
    if (!d || typeof d !== 'object' || !Array.isArray(d.players)) return null;
    const players = [];
    d.players.forEach((p) => {
      if (!p || typeof p !== 'object' || typeof p.id !== 'string' || !p.id) return;
      if (players.some((x) => x.id === p.id)) return;
      players.push({
        id: p.id,
        name: clean(p.name) || DEFAULT_NAME,
        named: p.named !== false,
        aliases: Array.isArray(p.aliases) ? p.aliases.map(clean).filter(Boolean) : [],
        createdAt: p.createdAt || now()
      });
    });
    if (!players.length) return null;
    const activeId = players.some((p) => p.id === d.activeId) ? d.activeId : players[0].id;
    return { version: 1, activeId, players };
  }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {} }

  // Siirto: v0.3–v0.5.1:n yhteinen eteneminen (luppoaika_progress) kuuluu ensimmäiselle pelaajalle "Pelaaja".
  // Vanha avain jää ennalleen oletuspelaajan avaimeksi, joten mitään ei kopioida eikä menetetä.
  function load() {
    if (state) return state;
    const stored = sanitize(parse(localStorage.getItem(KEY), null));
    if (stored) { state = stored; return state; }
    state = freshDefault();
    // Jos Tietotuokiossa tai Jumppatuokiossa on jo käytetty nimimerkki, ehdotetaan sitä oletuspelaajan nimeksi.
    try {
      const tt = parse(localStorage.getItem('tietotuokio_asetukset'), {}) || {};
      const jt = parse(localStorage.getItem('jumppatuokio_asetukset'), {}) || {};
      const n = clean(tt.playerName) || clean(jt.playerName);
      if (n) { state.players[0].name = n; state.players[0].named = true; }
    } catch (_) {}
    save();
    return state;
  }

  function list() { return load().players.map((p) => Object.assign({}, p, { aliases: p.aliases.slice() })); }
  function active() { const s = load(); return Object.assign({}, s.players.find((p) => p.id === s.activeId)); }
  function find(id) { return load().players.find((p) => p.id === id) || null; }
  function byName(name) {
    const n = norm(name);
    if (!n) return null;
    return load().players.find((p) => norm(p.name) === n || p.aliases.some((a) => norm(a) === n)) || null;
  }
  function activeProgressKey() { return progressKey(load().activeId); }

  function emit(reason) {
    updateTopbar();
    syncEmbeddedNames();
    document.dispatchEvent(new CustomEvent('luppoaika-pelaaja', { detail: { reason, player: active() } }));
  }

  function nameTaken(name, exceptId) {
    const n = norm(name);
    return load().players.some((p) => p.id !== exceptId && norm(p.name) === n);
  }

  function add(name, opts) {
    const s = load();
    const n = clean(name);
    if (!n) return { ok: false, error: 'Kirjoita pelaajan nimi.' };
    if (nameTaken(n)) return { ok: false, error: 'Pelaaja "' + n + '" on jo olemassa.' };
    if (s.players.length >= MAX_PLAYERS) return { ok: false, error: 'Pelaajia voi olla enintään ' + MAX_PLAYERS + '.' };
    // Jos ainoa pelaaja on vielä nimeämätön oletuspelaaja, uusi nimi annetaan sille, jotta aiempi eteneminen säilyy.
    if (s.players.length === 1 && s.players[0].id === DEFAULT_ID && !s.players[0].named) {
      s.players[0].name = n; s.players[0].named = true;
      if (!opts || opts.activate !== false) s.activeId = s.players[0].id;
      save(); emit('rename');
      return { ok: true, player: Object.assign({}, s.players[0]) };
    }
    const p = { id: 'p_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: n, named: true, aliases: [], createdAt: now() };
    s.players.push(p);
    if (!opts || opts.activate !== false) s.activeId = p.id;
    save(); emit('add');
    return { ok: true, player: Object.assign({}, p) };
  }

  function select(id) {
    const s = load();
    if (!s.players.some((p) => p.id === id)) return false;
    if (s.activeId === id) return true;
    s.activeId = id;
    save(); emit('select');
    return true;
  }

  function rename(id, name) {
    const s = load();
    const p = s.players.find((x) => x.id === id);
    const n = clean(name);
    if (!p) return { ok: false, error: 'Pelaajaa ei löytynyt.' };
    if (!n) return { ok: false, error: 'Kirjoita pelaajan nimi.' };
    if (nameTaken(n, id)) return { ok: false, error: 'Pelaaja "' + n + '" on jo olemassa.' };
    if (p.named && p.name !== n && !p.aliases.includes(p.name)) p.aliases.push(p.name);
    p.aliases = p.aliases.filter((a) => norm(a) !== norm(n));
    p.name = n; p.named = true;
    save(); emit('rename');
    return { ok: true };
  }

  function remove(id) {
    const s = load();
    const idx = s.players.findIndex((p) => p.id === id);
    if (idx < 0) return { ok: false, error: 'Pelaajaa ei löytynyt.' };
    if (s.players.length === 1) {
      // Viimeistä pelaajaa ei poisteta, vaan se palautetaan nimettömäksi oletuspelaajaksi. Eteneminen säilyy.
      const p = s.players[0];
      if (p.named && !p.aliases.includes(p.name)) p.aliases.push(p.name);
      p.name = DEFAULT_NAME; p.named = false;
      save(); emit('remove');
      return { ok: true, reset: true };
    }
    s.players.splice(idx, 1);
    try { if (id !== DEFAULT_ID) localStorage.removeItem(progressKey(id)); } catch (_) {}
    if (id === DEFAULT_ID) { try { localStorage.removeItem(PROGRESS_KEY); } catch (_) {} }
    if (s.activeId === id) s.activeId = s.players[0].id;
    save(); emit('remove');
    return { ok: true };
  }

  // Tuloksen pelaaja: Luppoajan omat tulokset kantavat playerId:n; vanhat tulokset kuuluvat oletuspelaajalle.
  // Upotettujen pelien tulokset liitetään nimen perusteella.
  function resultPlayerId(r) {
    if (!r) return null;
    if (r.external) {
      const nm = clean(r.playerName);
      if (!nm || nm === 'Vieras') {
        const d = find(DEFAULT_ID);
        return d && !d.named ? DEFAULT_ID : null;
      }
      const p = byName(nm);
      return p ? p.id : null;
    }
    if (r.playerId && find(r.playerId)) return r.playerId;
    if (r.playerId) return r.playerId; // poistetun pelaajan tulos
    return DEFAULT_ID;
  }
  function resultPlayerName(r) {
    const id = resultPlayerId(r);
    const p = id && find(id);
    if (p) return p.name;
    if (r && r.external) return clean(r.playerName) || 'Vieras';
    return (r && r.playerName) || DEFAULT_NAME;
  }

  // ---------- Upotetut sovellukset: nimi valmiiksi niiden omiin avaimiin ----------
  const APPS = [
    { asetukset: 'tietotuokio_asetukset', nimet: 'tietotuokio_nimet' },
    { asetukset: 'jumppatuokio_asetukset', nimet: 'jumppatuokio_nimet' }
  ];
  function syncEmbeddedNames() {
    const s = load();
    const a = s.players.find((p) => p.id === s.activeId);
    if (!a) return;
    const named = s.players.filter((p) => p.named).map((p) => p.name);
    APPS.forEach((app) => {
      try {
        const raw = localStorage.getItem(app.asetukset);
        const st = parse(raw, null);
        const cur = st && typeof st === 'object' && !Array.isArray(st) ? st : {};
        const want = a.named ? a.name : '';
        // Nimetön oletuspelaaja ei muuta pelien omaa nimimerkkiä.
        if (a.named && (cur.playerName || '') !== want) {
          cur.playerName = want;
          localStorage.setItem(app.asetukset, JSON.stringify(cur));
        }
        if (named.length) {
          const old = parse(localStorage.getItem(app.nimet), []);
          const oldList = Array.isArray(old) ? old.map(clean).filter(Boolean) : [];
          const order = [a.named ? a.name : ''].concat(named, oldList).filter(Boolean);
          const merged = [];
          order.forEach((n) => { if (!merged.some((x) => norm(x) === norm(n))) merged.push(n); });
          const out = merged.slice(0, 5);
          while (out.length < 5) out.push('');
          if (JSON.stringify(out) !== JSON.stringify(Array.isArray(old) ? old : null)) localStorage.setItem(app.nimet, JSON.stringify(out));
        }
      } catch (_) {}
    });
  }

  // Kun nimimerkkiä vaihdetaan upotetun pelin sisällä, vaihdetaan Luppoajan pelaaja vastaavaksi (tai lisätään uusi).
  function adoptEmbeddedName(name) {
    const n = clean(name);
    if (!n) return;
    const s = load();
    const a = s.players.find((p) => p.id === s.activeId);
    if (a && norm(a.name) === norm(n) && a.named) return;
    const p = s.players.find((x) => norm(x.name) === norm(n));
    if (p) { select(p.id); return; }
    add(n);
  }

  // ---------- Yläpalkki ----------
  function updateTopbar() {
    const b = document.getElementById('player-btn');
    if (!b) return;
    const a = active();
    const n = list().length;
    b.querySelector('.player-btn-name').textContent = a.name;
    b.setAttribute('aria-label', 'Pelaaja: ' + a.name + (n > 1 ? ' (' + n + ' pelaajaa)' : '') + '. Vaihda tai muokkaa pelaajia');
    b.title = 'Pelaaja: ' + a.name + ' – vaihda pelaajaa';
  }

  // ---------- Valintaikkuna ----------
  let dlg = null;
  let lastFocus = null;
  let editId = null;
  let confirmId = null;

  function ensureDialog() {
    if (dlg) return dlg;
    dlg = document.createElement('div');
    dlg.className = 'modal-backdrop';
    dlg.id = 'player-modal';
    dlg.hidden = true;
    dlg.setAttribute('role', 'dialog');
    dlg.setAttribute('aria-modal', 'true');
    dlg.setAttribute('aria-labelledby', 'player-modal-title');
    dlg.innerHTML =
      '<div class="modal-card player-card">' +
      '<div class="modal-header"><h2 id="player-modal-title" class="serif-heading">Pelaajat</h2>' +
      '<button type="button" class="btn btn-quiet btn-sm" id="player-modal-close">Sulje</button></div>' +
      '<div class="player-body">' +
      '<p class="muted small-text" id="player-current"></p>' +
      '<div class="player-chips" id="player-chips" aria-label="Pelaajat, pikavalinta"></div>' +
      '<ul class="player-list" id="player-list"></ul>' +
      '<form class="player-add" id="player-add-form" autocomplete="off">' +
      '<label class="kentta" for="player-new-name">Uusi pelaaja</label>' +
      '<div class="player-add-row"><input type="text" id="player-new-name" maxlength="' + NAME_MAX + '" placeholder="Esim. Mikko" autocomplete="nickname">' +
      '<button type="submit" class="btn btn-primary" id="player-add-btn">Lisää</button></div></form>' +
      '<p class="player-msg" id="player-msg" role="status" aria-live="polite"></p>' +
      '<p class="muted small-text">Jokaisella pelaajalla on oma eteneminen sanapulmissa. Nimeä ei tarvitse antaa: voit pelata heti nimellä Pelaaja. Nimi näkyy myös Tietotuokiossa ja Jumppatuokiossa.</p>' +
      '</div></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
    dlg.querySelector('#player-modal-close').addEventListener('click', close);
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); close(); }
    });
    dlg.querySelector('#player-add-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = dlg.querySelector('#player-new-name');
      const res = add(inp.value);
      msg(res.ok ? 'Pelaaja lisätty: ' + clean(inp.value) + '.' : res.error, !res.ok);
      if (res.ok) inp.value = '';
      renderDialog();
    });
    return dlg;
  }

  function msg(text, err) {
    const m = dlg.querySelector('#player-msg');
    m.textContent = text || '';
    m.classList.toggle('error', Boolean(err));
  }

  function renderDialog() {
    const s = load();
    const a = s.players.find((p) => p.id === s.activeId);
    dlg.querySelector('#player-current').textContent = 'Pelaa nyt: ' + a.name + '. Napauta nimeä vaihtaaksesi pelaajaa.';
    const chips = dlg.querySelector('#player-chips');
    chips.innerHTML = '';
    s.players.forEach((p) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'player-chip' + (p.id === s.activeId ? ' valittu' : '');
      b.dataset.playerId = p.id;
      b.setAttribute('aria-pressed', p.id === s.activeId ? 'true' : 'false');
      b.textContent = p.name;
      b.addEventListener('click', () => { select(p.id); editId = null; confirmId = null; msg('Pelaaja vaihdettu: ' + p.name + '.'); renderDialog(); });
      chips.appendChild(b);
    });
    const ul = dlg.querySelector('#player-list');
    ul.innerHTML = '';
    s.players.forEach((p) => {
      const li = document.createElement('li');
      li.className = 'player-row' + (p.id === s.activeId ? ' active' : '');
      li.dataset.playerId = p.id;
      if (editId === p.id) {
        li.innerHTML = '<form class="player-edit" autocomplete="off"><input type="text" class="player-edit-input" maxlength="' + NAME_MAX + '" value="' + esc(p.named ? p.name : '') + '" aria-label="Uusi nimi pelaajalle ' + esc(p.name) + '">' +
          '<button type="submit" class="btn btn-primary btn-sm">Tallenna</button><button type="button" class="btn btn-quiet btn-sm" data-act="cancel">Peruuta</button></form>';
        li.querySelector('form').addEventListener('submit', (e) => {
          e.preventDefault();
          const res = rename(p.id, li.querySelector('input').value);
          if (res.ok) { editId = null; msg('Nimi vaihdettu.'); } else msg(res.error, true);
          renderDialog();
        });
        li.querySelector('[data-act="cancel"]').addEventListener('click', () => { editId = null; renderDialog(); });
      } else if (confirmId === p.id) {
        li.innerHTML = '<span class="player-row-name">Poistetaanko ' + esc(p.name) + '?' + (s.players.length === 1 ? ' Nimi palautuu: Pelaaja.' : ' Pelaajan eteneminen poistuu.') + '</span>' +
          '<span class="player-row-actions"><button type="button" class="btn btn-danger-quiet btn-sm" data-act="confirm-remove">Poista</button><button type="button" class="btn btn-quiet btn-sm" data-act="cancel">Peruuta</button></span>';
        li.querySelector('[data-act="confirm-remove"]').addEventListener('click', () => { remove(p.id); confirmId = null; msg('Pelaaja poistettu.'); renderDialog(); });
        li.querySelector('[data-act="cancel"]').addEventListener('click', () => { confirmId = null; renderDialog(); });
      } else {
        li.innerHTML = '<button type="button" class="player-row-pick" data-act="pick"><span class="player-row-name">' + esc(p.name) + '</span>' + (p.id === s.activeId ? '<span class="player-row-badge">pelaa nyt</span>' : '') + '</button>' +
          '<span class="player-row-actions"><button type="button" class="btn btn-secondary btn-sm" data-act="rename">Nimeä uudelleen</button>' +
          '<button type="button" class="btn btn-danger-quiet btn-sm" data-act="remove">Poista</button></span>';
        li.querySelector('[data-act="pick"]').addEventListener('click', () => { select(p.id); msg('Pelaaja vaihdettu: ' + p.name + '.'); renderDialog(); });
        li.querySelector('[data-act="rename"]').addEventListener('click', () => { editId = p.id; confirmId = null; renderDialog(); const i = dlg.querySelector('.player-edit-input'); if (i) { i.focus(); i.select(); } });
        li.querySelector('[data-act="remove"]').addEventListener('click', () => { confirmId = p.id; editId = null; renderDialog(); });
      }
      ul.appendChild(li);
    });
  }

  function open() {
    ensureDialog();
    lastFocus = document.activeElement;
    editId = null; confirmId = null;
    msg('');
    renderDialog();
    dlg.hidden = false;
    const first = dlg.querySelector('.player-chip');
    if (first) first.focus({ preventScroll: true });
  }
  function close() {
    if (!dlg || dlg.hidden) return;
    dlg.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function isOpen() { return Boolean(dlg && !dlg.hidden); }

  function init() {
    load();
    const b = document.getElementById('player-btn');
    if (b) b.addEventListener('click', open);
    updateTopbar();
    syncEmbeddedNames();
    // Toinen välilehti muutti pelaajia
    window.addEventListener('storage', (e) => { if (e.key === KEY) { state = null; updateTopbar(); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  L.Players = {
    KEY, DEFAULT_ID, DEFAULT_NAME, NAME_MAX,
    list, active, find, byName, add, select, rename, remove,
    progressKey, activeProgressKey, resultPlayerId, resultPlayerName,
    syncEmbeddedNames, adoptEmbeddedName, open, close, isOpen, updateTopbar, clean
  };
  load();
})();
