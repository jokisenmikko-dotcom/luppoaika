// Luppoaika v0.5 — Tietotuokio ja Jumppatuokio Luppoajan sisällä (upotetut sovellukset + tilastot).
(function () {
  'use strict';
  const L = (window.Luppoaika = window.Luppoaika || {});
  L.Views = L.Views || {};

  const APPS = {
    tietotuokio: {
      label: 'Tietotuokio', icon: '❓', src: 'apps/tietotuokio/index.html', key: 'tietotuokio_ennatykset',
      desc: 'Rauhallinen suomenkielinen tietovisa.',
      children: [
        'TV ja elokuva', 'Musiikki', 'Yleistieto', 'Sanat', 'Luonto ja eläimet', 'Historia', 'Maantieto',
        'Urheilu', 'Ruoka', 'Suomi', 'ATK', 'Maanviljelys', 'Karjankasvatus', 'Ajankohtaista: Kotimaa',
        'Ajankohtaista: Ulkomaat', 'Omat'
      ].map((n) => ({ id: n, label: n, hash: 'aihe=' + encodeURIComponent(n) }))
    },
    jumppatuokio: {
      label: 'Jumppatuokio', icon: '🤸', src: 'apps/jumppatuokio/index.html', key: 'jumppatuokio_ennatykset',
      desc: 'Lyhyitä aivojumppa- ja hahmotusharjoituksia.',
      children: [
        ['viisiottelu', 'Viisiottelu'], ['paivan_haaste', 'Päivän haaste'], ['matematiikka', 'Matematiikka'],
        ['muisti', 'Muisti'], ['kieli', 'Kieli'], ['logiikka', 'Logiikka'], ['hahmotus', 'Hahmotus']
      ].map(([id, label]) => ({ id, label, hash: 'laji=' + id }))
    }
  };
  const LAJI_NIMET = { viisiottelu: 'Viisiottelu', paivan_haaste: 'Päivän haaste', matematiikka: 'Matematiikka', muisti: 'Muisti', kieli: 'Kieli', logiikka: 'Logiikka', hahmotus: 'Hahmotus' };
  const HIDDEN_KEY = 'luppoaika_ulkoiset_piilotetut';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function parse(s, d) { try { const v = JSON.parse(s); return v == null ? d : v; } catch (_) { return d; } }

  // ---------- Tilastot: luetaan sovellusten omat ennätyslistat ----------
  function hidden() { const h = parse(localStorage.getItem(HIDDEN_KEY), []); return new Set(Array.isArray(h) ? h : []); }
  function hide(id) { const h = hidden(); h.add(id); try { localStorage.setItem(HIDDEN_KEY, JSON.stringify(Array.from(h))); } catch (_) {} }

  function readApp(app) {
    const raw = parse(localStorage.getItem(APPS[app].key), app === 'jumppatuokio' ? {} : []);
    const out = [];
    const push = (r, laji) => {
      if (!r || typeof r !== 'object') return;
      const ts = app === 'jumppatuokio' ? r.pvm : r.aika;
      const max = app === 'jumppatuokio' ? r.yhteensa : r.max;
      const t = typeof ts === 'number' ? ts : Date.parse(ts);
      if (!isFinite(t)) return;
      const nimi = r.nimi || 'Vieras';
      const pelaajaNimi = typeof r.nimi === 'string' ? r.nimi.trim() : '';
      const id = 'ext-' + app + '-' + t + '-' + (laji || '') + '-' + nimi + '-' + r.pisteet;
      const lajiNimi = laji ? (LAJI_NIMET[laji] || laji) : '';
      out.push({
        id,
        topicKey: app,
        external: true,
        playerName: pelaajaNimi,
        title: APPS[app].label + (lajiNimi ? ': ' + lajiNimi : '') + ' · ' + nimi,
        summary: (typeof r.oikein === 'number' && typeof max === 'number' ? 'Oikein ' + r.oikein + '/' + max + ', ' : '') +
          (typeof r.pisteet === 'number' ? r.pisteet + ' p' : '') + (r.harjoitus ? ' (harjoittelu)' : ''),
        score: typeof r.oikein === 'number' ? r.oikein : null,
        maxScore: typeof max === 'number' ? max : null,
        pisteet: typeof r.pisteet === 'number' ? r.pisteet : null,
        oikein: typeof r.oikein === 'number' ? r.oikein : null,
        total: typeof max === 'number' ? max : null,
        timestamp: new Date(t).toISOString()
      });
    };
    if (app === 'jumppatuokio') {
      if (raw && typeof raw === 'object' && !Array.isArray(raw)) Object.keys(raw).forEach((l) => { if (Array.isArray(raw[l])) raw[l].forEach((r) => push(r, l)); });
    } else if (Array.isArray(raw)) raw.forEach((r) => push(r, ''));
    return out;
  }

  function externalResults() {
    const h = hidden();
    let list = [];
    Object.keys(APPS).forEach((app) => {
      if (L.Storage.isResultSavingEnabled(app)) list = list.concat(readApp(app));
    });
    return list.filter((r) => !h.has(r.id));
  }

  function allResults() {
    return L.Storage.getResults().concat(externalResults()).sort((a, b) => String(b.timestamp).localeCompare(String(a.timestamp)));
  }

  L.Upotus = { APPS, externalResults, allResults, hideExternal: hide, readApp };

  // ---------- Näkymä ----------
  let frame = null;
  let current = { app: null, hash: '' };
  let appView = '';
  let appLaji = '';

  function frameSrc(app, hash) { return APPS[app].src + (hash ? '#' + hash : ''); }

  function render(root, params) {
    const app = params && params.app && APPS[params.app] ? params.app : 'tietotuokio';
    const hash = (params && params.hash) || '';
    root.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'upotus-wrap';
    const bar = document.createElement('div');
    bar.className = 'upotus-bar';
    bar.innerHTML =
      '<span class="upotus-title">' + APPS[app].icon + ' ' + esc(APPS[app].label) + '</span>' +
      '<span class="upotus-spacer"></span>' +
      '<button type="button" class="btn btn-secondary btn-sm" id="upotus-reload" title="Aloita alusta">↺ Alkuun</button>' +
      '<button type="button" class="btn btn-secondary btn-sm fs-toggle game-fs-btn" id="upotus-fs"><span aria-hidden="true">⛶</span><span class="tb-label"> Koko näyttö</span></button>';
    wrap.appendChild(bar);
    const f = document.createElement('iframe');
    f.className = 'upotus-frame';
    f.id = 'upotus-frame';
    f.title = APPS[app].label;
    f.setAttribute('allow', 'fullscreen');
    if (L.Players) L.Players.syncEmbeddedNames();
    f.src = frameSrc(app, hash);
    wrap.appendChild(f);
    root.appendChild(wrap);
    frame = f;
    current = { app, hash };
    appView = '';
    appLaji = '';
    bar.querySelector('#upotus-reload').addEventListener('click', () => { f.src = frameSrc(app, ''); current.hash = ''; });
    if (!render.bound) {
      render.bound = true;
      document.addEventListener('luppoaika-pelaaja', () => {
        // Pelaaja vaihtui: ladataan upotettu peli uudelleen, jotta uusi nimi on valmiina.
        if (frame && frame.isConnected && current.app) { frame.src = frameSrc(current.app, ''); current.hash = ''; }
      });
    }
    bar.querySelector('#upotus-fs').addEventListener('click', () => {
      if (!L.Shell) return;
      if (L.Shell.isFullscreen()) L.Shell.exitFullscreen(); else L.Shell.enterFullscreen();
    });
  }
  L.Views.tietotuokio = (root, params) => render(root, Object.assign({ app: 'tietotuokio' }, params || {}));
  L.Views.jumppatuokio = (root, params) => render(root, Object.assign({ app: 'jumppatuokio' }, params || {}));

  L.Upotus.open = function (app, hash) {
    L.navigate(app, { app, hash: hash || '' });
  };
  L.Upotus.state = () => ({ app: current.app, hash: current.hash, view: appView, laji: appLaji });

  window.addEventListener('message', (e) => {
    const d = e.data;
    if (!d || d.lahde !== 'luppoaika-upotus' || !frame || e.source !== frame.contentWindow) return;
    if (d.tyyppi === 'nakyma' || d.tyyppi === 'valmis') {
      if (d.tyyppi === 'nakyma') { appView = d.nakyma || ''; appLaji = d.laji || ''; }
      if (L.Shell && L.Shell.refreshUpotus) L.Shell.refreshUpotus();
    } else if (d.tyyppi === 'tulos') {
      // Tulos tallentui sovelluksen omaan ennätyslistaan; tilastot lukevat sen sieltä.
      document.dispatchEvent(new CustomEvent('luppoaika-ulkoinen-tulos', { detail: { app: d.app } }));
    } else if (d.tyyppi === 'nimi') {
      if (L.Players) L.Players.adoptEmbeddedName(d.nimi);
    } else if (d.tyyppi === 'nappain' && d.nappain === 'Escape') {
      if (L.Shell && L.Shell.isFullscreen()) L.Shell.exitFullscreen();
    }
  });
})();
