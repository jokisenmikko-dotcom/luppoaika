(function () {
  const L = (window.Luppoaika = window.Luppoaika || {});

  const ROUTES = ['home', 'paattely', 'piirtely', 'uutiset', 'keskustelu', 'sattuma', 'linkit', 'tilastot', 'asetukset', 'tietotuokio', 'jumppatuokio'];
  let currentRoute = 'home';
  let currentParams = {};
  let catQuoteIdx = 0;

  function formatHeaderDate() {
    const d = new Date();
    const str = d.toLocaleDateString('fi-FI', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function updateNavHighlight() {
    document.querySelectorAll('.primary-nav .nav-item').forEach((btn) => {
      const active = btn.dataset.nav === currentRoute;
      btn.classList.toggle('active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
  }

  function renderCurrent() {
    const root = document.getElementById('view-root');
    if (!root) return;
    if (L.Views.piirtelyCleanup && currentRoute !== 'piirtely') {
      L.Views.piirtelyCleanup();
    }
    const fn = L.Views[currentRoute] || L.Views.home;
    document.body.classList.remove('gallery-open');
    fn(root, currentParams);
    updateNavHighlight();
    if (L.Shell) L.Shell.sync(currentRoute);
    if (L.applyUpdateIfSafe) L.applyUpdateIfSafe();
  }

  L.navigate = function navigate(route, params) {
    currentRoute = ROUTES.includes(route) ? route : 'home';
    currentParams = params || {};
    try {
      if (window.location.hash !== '#' + currentRoute) {
        window.history.replaceState(null, '', '#' + currentRoute);
      }
    } catch (_) {}
    renderCurrent();
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // v0.6: pelaajan vaihto päivittää näkymän (esim. tasojen suoritusmerkit) ja puuvalikon.
  document.addEventListener('luppoaika-pelaaja', () => {
    const keep = currentParams;
    // Kesken olevan tason näkymä luetaan uuden pelaajan etenemisestä.
    if (currentRoute === 'paattely' && L.PaattelyNav && L.PaattelyNav.state.screen === 'level') {
      // Palataan tasovalikkoon, ettei edellisen pelaajan taso kirjaudu uudelle pelaajalle.
      L.PaattelyNav.showPicker();
    }
    renderCurrent();
    currentParams = keep;
  });

  L.rerender = function rerender() {
    currentParams = {};
    renderCurrent();
  };

  // Piilotettu toimistokissa (Easter egg)
  function openCatModal() {
    const modal = document.getElementById('cat-modal');
    const quoteEl = document.getElementById('cat-quote');
    if (!modal || !quoteEl) return;
    const quotes = L.Data.CAT_QUOTES;
    quoteEl.textContent = quotes[catQuoteIdx % quotes.length];
    modal.hidden = false;
    const closeBtn = document.getElementById('cat-modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeCatModal() {
    const modal = document.getElementById('cat-modal');
    if (modal) modal.hidden = true;
  }

  function init() {
    L.Storage.applyVisualSettings();

    const dateEl = document.getElementById('header-date');
    if (dateEl) dateEl.textContent = formatHeaderDate();

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        L.navigate(btn.dataset.nav);
      });
    });

    // Nopea tekstinkoon vaihto otsikkopalkista
    const quickTextBtn = document.getElementById('quick-text-size');
    if (quickTextBtn) {
      quickTextBtn.addEventListener('click', () => {
        const order = ['normal', 'large', 'xlarge'];
        const s = L.Storage.getSettings();
        const nextIdx = (order.indexOf(s.textSize) + 1) % order.length;
        s.textSize = order[nextIdx];
        L.Storage.saveSettings(s);
        const live = document.getElementById('live-region');
        const names = { normal: 'Normaali', large: 'Suuri', xlarge: 'Erittäin suuri' };
        if (live) live.textContent = 'Tekstin koko: ' + names[s.textSize];
        if (currentRoute === 'asetukset') L.rerender();
      });
    }

    // Piilotettu kissayllätys: alatunnisteen pieni kolofoniornamentti + näppäinsana "kissa"
    const catBtn = document.getElementById('cat-ornament-btn');
    if (catBtn) catBtn.addEventListener('click', openCatModal);

    const catClose = document.getElementById('cat-modal-close');
    if (catClose) catClose.addEventListener('click', closeCatModal);

    const catModal = document.getElementById('cat-modal');
    if (catModal) {
      catModal.addEventListener('click', (e) => {
        if (e.target === catModal) closeCatModal();
      });
    }

    const catNext = document.getElementById('cat-next-quote');
    if (catNext) {
      catNext.addEventListener('click', () => {
        catQuoteIdx = (catQuoteIdx + 1) % L.Data.CAT_QUOTES.length;
        const quoteEl = document.getElementById('cat-quote');
        if (quoteEl) quoteEl.textContent = L.Data.CAT_QUOTES[catQuoteIdx];
      });
    }

    let keyBuffer = '';
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCatModal();
        return;
      }
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key && e.key.length === 1) {
        keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-8);
        if (keyBuffer.endsWith('kissa')) {
          keyBuffer = '';
          openCatModal();
        }
      }
    });

    // Lue alkunäkymä hashista
    const hash = (window.location.hash || '').replace('#', '').trim();
    const [h0, q0] = hash.split('/');
    currentRoute = ROUTES.includes(h0) ? h0 : 'home';
    if (q0 && L.Upotus) currentParams = { app: h0, hash: q0 };
    renderCurrent();

    window.addEventListener('hashchange', () => {
      const h = (window.location.hash || '').replace('#', '').trim();
      const [hr, hq] = h.split('/');
      if (ROUTES.includes(hr) && (hr !== currentRoute || hq)) {
        currentRoute = hr;
        currentParams = hq && L.Upotus ? { app: hr, hash: hq } : {};
        renderCurrent();
      }
    });

    // Service Worker vain HTTP(S)-ympäristössä (file:// avataan suoraan ilman virheitä)
    if (window.location.protocol === 'https:' || window.location.protocol === 'http:') {
      const mf = document.createElement('link');
      mf.rel = 'manifest';
      mf.href = 'manifest.json';
      document.head.appendChild(mf);
      if ('serviceWorker' in navigator) {
        const sw = navigator.serviceWorker;
        let hadController = Boolean(sw.controller);
        let updatePending = false;
        let reloading = false;

        function reloadForUpdate() {
          if (reloading) return;
          reloading = true;
          window.location.reload();
        }

        function showUpdateButton() {
          if (document.getElementById('update-available')) return;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.id = 'update-available';
          btn.className = 'update-available';
          btn.textContent = 'Uusi versio – päivitä';
          btn.addEventListener('click', reloadForUpdate);
          document.body.appendChild(btn);
        }

        // Etusivulla päivitetään kerran automaattisesti. Kesken peliä, piirrosta
        // tai muistiinpanoa sivua ei ladata uudelleen ilman käyttäjän lupaa.
        function applyUpdateIfSafe() {
          if (!updatePending || reloading) return;
          const modal = document.getElementById('cat-modal');
          const drawer = document.getElementById('drawer-toggle');
          const safe = currentRoute === 'home' &&
            !document.body.classList.contains('fs-mode') &&
            (!modal || modal.hidden) &&
            (!drawer || drawer.getAttribute('aria-expanded') !== 'true');
          if (safe) {
            try {
              const key = 'luppoaika_update_reload';
              const last = Number(window.sessionStorage.getItem(key) || 0);
              if (Date.now() - last > 60000) {
                window.sessionStorage.setItem(key, String(Date.now()));
                reloadForUpdate();
                return;
              }
            } catch (_) {
              // Jos istuntomuisti ei toimi, jätetään päivitys käyttäjän painettavaksi.
            }
          }
          showUpdateButton();
        }

        sw.addEventListener('controllerchange', () => {
          // Ensimmäinen asennus ottaa sivun hallintaan: mitään ei tarvitse ladata uudelleen.
          if (!hadController) {
            hadController = Boolean(sw.controller);
            return;
          }
          if (!sw.controller) {
            hadController = false;
            return;
          }
          updatePending = true;
          applyUpdateIfSafe();
        });
        L.applyUpdateIfSafe = applyUpdateIfSafe;

        let registration = null;
        sw.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
          registration = reg;
        }).catch(() => {});

        // Tabletti voi pitää sivun auki pitkään: tarkista päivitys, kun sivu palaa näkyviin.
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible' && registration && navigator.onLine !== false) {
            registration.update().catch(() => {});
          }
        });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
