(function () {
  const L = (window.Luppoaika = window.Luppoaika || {});
  L.Views = L.Views || {};

  const state = {
    period: 'day', // 'day' | 'week' | 'month'
    metric: 'count', // 'count' | 'rate'
    topicFilter: 'all',
    playerFilter: 'all' // v0.6: 'all' | playerId | 'ext:<nimi>'
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function topicLabel(key) {
    const found = L.Data.RESULT_TOPICS.find((t) => t.key === key);
    return found ? found.label : key;
  }

  function isoDateOf(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function startOfIsoWeek(dateObj) {
    const d = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
    const day = d.getDay() || 7; // Mon=1 .. Sun=7
    d.setDate(d.getDate() - (day - 1));
    return d;
  }

  function buildBuckets(results, period) {
    const now = new Date();
    const buckets = [];

    if (period === 'day') {
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
        const key = isoDateOf(d);
        const label = d.getDate() + '.' + (d.getMonth() + 1) + '.';
        buckets.push({ key, label, items: [] });
      }
      results.forEach((r) => {
        const d = new Date(r.timestamp);
        if (isNaN(d.getTime())) return;
        const k = isoDateOf(d);
        const b = buckets.find((x) => x.key === k);
        if (b) b.items.push(r);
      });
    } else if (period === 'week') {
      const thisMon = startOfIsoWeek(now);
      for (let i = 5; i >= 0; i--) {
        const d = new Date(thisMon.getFullYear(), thisMon.getMonth(), thisMon.getDate() - i * 7);
        const key = isoDateOf(d);
        const label = d.getDate() + '.' + (d.getMonth() + 1) + '.';
        buckets.push({ key, label: 'vk ' + label, items: [] });
      }
      results.forEach((r) => {
        const d = new Date(r.timestamp);
        if (isNaN(d.getTime())) return;
        const k = isoDateOf(startOfIsoWeek(d));
        const b = buckets.find((x) => x.key === k);
        if (b) b.items.push(r);
      });
    } else {
      const monthNames = ['tammi', 'helmi', 'maalis', 'huhti', 'touko', 'kesä', 'heinä', 'elo', 'syys', 'loka', 'marras', 'joulu'];
      for (let i = 5; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
        buckets.push({ key, label: monthNames[d.getMonth()], items: [] });
      }
      results.forEach((r) => {
        const d = new Date(r.timestamp);
        if (isNaN(d.getTime())) return;
        const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
        const b = buckets.find((x) => x.key === key);
        if (b) b.items.push(r);
      });
    }

    return buckets.map((b) => {
      const count = b.items.length;
      const scored = b.items.filter((it) => typeof it.score === 'number' && typeof it.maxScore === 'number' && it.maxScore > 0);
      const rate = scored.length > 0
        ? Math.round((scored.reduce((acc, it) => acc + (it.score / it.maxScore), 0) / scored.length) * 100)
        : 0;
      return { ...b, count, rate };
    });
  }

  function renderSvgChart(buckets, metric) {
    const W = 680;
    const H = 230;
    const padL = 42;
    const padR = 18;
    const padT = 22;
    const padB = 38;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const values = buckets.map((b) => (metric === 'count' ? b.count : b.rate));
    const maxVal = metric === 'rate' ? 100 : Math.max(4, ...values);
    const slotW = plotW / buckets.length;
    const barW = Math.min(46, Math.max(18, slotW * 0.56));

    let gridLines = '';
    const ticks = metric === 'rate' ? [0, 50, 100] : [0, Math.ceil(maxVal / 2), maxVal];
    ticks.forEach((t) => {
      const y = padT + plotH - (t / maxVal) * plotH;
      gridLines +=
        '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="#dcd4c6" stroke-width="1"/>' +
        '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#555c58">' +
        (metric === 'rate' ? t + '%' : t) + '</text>';
    });

    let bars = '';
    buckets.forEach((b, idx) => {
      const v = metric === 'count' ? b.count : b.rate;
      const bh = maxVal > 0 ? (v / maxVal) * plotH : 0;
      const cx = padL + slotW * idx + slotW / 2;
      const x = cx - barW / 2;
      const y = padT + plotH - bh;
      bars +=
        '<rect class="chart-bar" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(bh, v > 0 ? 3 : 0).toFixed(1) + '" rx="3" fill="#274c48"/>' +
        (v > 0 ? '<text x="' + cx.toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="600" fill="#1f2321">' + (metric === 'rate' ? v + '%' : v) + '</text>' : '') +
        '<text x="' + cx.toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" font-size="11" fill="#555c58">' + escapeHtml(b.label) + '</text>';
    });

    return (
      '<svg id="stats-chart-svg" class="stats-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Tilastokaavio">' +
      gridLines +
      bars +
      '</svg>'
    );
  }

  L.Views.tilastot = function renderTilastot(root) {
    const settings = L.Storage.getSettings();
    const optedInCount = Object.values(settings.saveResults).filter(Boolean).length;
    const P = L.Players;
    const allResults = L.Upotus ? L.Upotus.allResults() : L.Storage.getResults();
    // v0.6: pelaajakohtainen suodatus
    const playerKeyOf = (r) => {
      if (!P) return 'all';
      const id = P.resultPlayerId(r);
      if (id) return id;
      return 'ext:' + (r.playerName || 'Vieras');
    };
    const playerOptions = [];
    if (P) {
      P.list().forEach((p) => playerOptions.push({ key: p.id, label: p.name }));
      allResults.forEach((r) => {
        const k = playerKeyOf(r);
        if (!playerOptions.some((o) => o.key === k)) playerOptions.push({ key: k, label: P.resultPlayerName(r) });
      });
      if (state.playerFilter !== 'all' && !playerOptions.some((o) => o.key === state.playerFilter)) state.playerFilter = 'all';
    }
    const byPlayer = state.playerFilter === 'all' ? allResults : allResults.filter((r) => playerKeyOf(r) === state.playerFilter);
    const filtered = state.topicFilter === 'all'
      ? byPlayer
      : byPlayer.filter((r) => r.topicKey === state.topicFilter);

    root.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'view-header';
    header.innerHTML =
      '<span class="kicker">Tulokset ja tilastot</span>' +
      '<h1>Oma tekeminen</h1>' +
      '<p class="view-lead">Täällä näkyvät vain niiden aiheiden tulokset, joille olet itse sallinut tallennuksen Asetuksissa. Voit poistaa minkä tahansa yksittäisen tuloksen suoraan listasta.</p>';
    root.appendChild(header);

    if (optedInCount === 0 && allResults.length === 0) {
      const emptyCard = document.createElement('section');
      emptyCard.className = 'card';
      emptyCard.id = 'stats-empty-optin';
      emptyCard.innerHTML =
        '<h2>Tulosten tallennus ei ole vielä käytössä</h2>' +
        '<p class="muted">Oletuksena Luppoaika ei tallenna pelien tai tehtävien tuloksia, jotta tekeminen pysyy rentona. Jos haluat nähdä edistymistäsi kaaviona, valitse haluamasi aiheet Asetuksista.</p>' +
        '<button type="button" class="btn btn-primary" id="stats-go-settings">Avaa asetukset</button>';
      emptyCard.querySelector('#stats-go-settings').addEventListener('click', () => L.navigate('asetukset'));
      root.appendChild(emptyCard);
    }

    // Yhteenvetolaatat
    const scored = filtered.filter((r) => typeof r.score === 'number' && typeof r.maxScore === 'number' && r.maxScore > 0);
    const avgPct = scored.length > 0
      ? Math.round((scored.reduce((acc, r) => acc + (r.score / r.maxScore), 0) / scored.length) * 100) + ' %'
      : '—';

    const summary = document.createElement('div');
    summary.className = 'stats-summary-row';
    summary.innerHTML =
      '<div class="stat-tile"><div class="stat-tile-value" id="stat-total-count">' + filtered.length + '</div><div class="stat-tile-label">Tallennetut tulokset</div></div>' +
      '<div class="stat-tile"><div class="stat-tile-value">' + avgPct + '</div><div class="stat-tile-label">Keskimääräinen ratkaisu-%</div></div>' +
      '<div class="stat-tile"><div class="stat-tile-value">' + optedInCount + '/' + L.Data.RESULT_TOPICS.length + '</div><div class="stat-tile-label">Aiheita seurannassa</div></div>';
    root.appendChild(summary);

    // v0.5: moduulikohtaiset yhteenvedot, kun Tietotuokion tai Jumppatuokion seuranta on päällä
    if (L.Upotus && (settings.saveResults.tietotuokio || settings.saveResults.jumppatuokio)) {
      const modCard = document.createElement('section');
      modCard.className = 'card';
      modCard.id = 'stats-modules';
      modCard.innerHTML = '<h2>Moduulit yhteensä</h2>';
      const grid = document.createElement('div');
      grid.className = 'stats-module-grid';
      L.Data.RESULT_TOPICS.forEach((tp) => {
        const items = byPlayer.filter((x) => x.topicKey === tp.key);
        if (!items.length && !settings.saveResults[tp.key]) return;
        const sc = items.filter((x) => typeof x.score === 'number' && typeof x.maxScore === 'number' && x.maxScore > 0);
        const best = sc.length ? Math.max(...sc.map((x) => x.score / x.maxScore)) : null;
        const bestPts = items.filter((x) => typeof x.pisteet === 'number');
        const last = items.length ? items.map((x) => x.timestamp).sort().pop() : null;
        const d = document.createElement('div');
        d.className = 'stats-module';
        d.dataset.module = tp.key;
        d.innerHTML = '<strong>' + escapeHtml(tp.label) + '</strong>' +
          '<span>' + items.length + ' tulosta</span>' +
          (best != null ? '<span>Paras: ' + Math.round(best * 100) + ' %</span>' : '') +
          (last ? '<span class="muted small-text">Viimeisin: ' + L.Storage.formatDateTimeFi(last) + '</span>' : '');
        grid.appendChild(d);
      });
      modCard.appendChild(grid);
      const note = document.createElement('p');
      note.className = 'muted small-text';
      note.textContent = 'Tietotuokion ja Jumppatuokion tulokset luetaan pelien omista ennätyslistoista, joten mukana ovat myös ennen upotusta pelatut pelit. Pelit säilyttävät lajikohtaisesti parhaat tulokset (Tietotuokio 12, Jumppatuokio 8 per laji).';
      modCard.appendChild(note);
      root.appendChild(modCard);
    }

    // Kaavio
    const chartCard = document.createElement('section');
    chartCard.className = 'card';
    chartCard.innerHTML = '<h2>Tilastokaavio</h2>';

    const controls = document.createElement('div');
    controls.className = 'chart-controls';

    // Jakso: Päivä / Viikko / Kuukausi
    const periodGroup = document.createElement('div');
    periodGroup.className = 'btn-row';
    [
      { id: 'day', label: 'Päivä' },
      { id: 'week', label: 'Viikko' },
      { id: 'month', label: 'Kuukausi' }
    ].forEach((p) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-sm ' + (state.period === p.id ? 'btn-primary' : 'btn-secondary');
      b.dataset.period = p.id;
      b.textContent = p.label;
      b.addEventListener('click', () => {
        state.period = p.id;
        L.rerender();
      });
      periodGroup.appendChild(b);
    });

    // Mittari
    const metricWrap = document.createElement('div');
    metricWrap.className = 'field';
    metricWrap.innerHTML = '<label for="stats-metric-select">Tilasto</label>';
    const metricSel = document.createElement('select');
    metricSel.id = 'stats-metric-select';
    metricSel.innerHTML =
      '<option value="count"' + (state.metric === 'count' ? ' selected' : '') + '>Tehdyt tuokiot (kpl)</option>' +
      '<option value="rate"' + (state.metric === 'rate' ? ' selected' : '') + '>Ratkaisuprosentti (%)</option>';
    metricSel.addEventListener('change', () => {
      state.metric = metricSel.value;
      L.rerender();
    });
    metricWrap.appendChild(metricSel);

    // Aihesuodatin
    const topicWrap = document.createElement('div');
    topicWrap.className = 'field';
    topicWrap.innerHTML = '<label for="stats-topic-select">Aihe</label>';
    const topicSel = document.createElement('select');
    topicSel.id = 'stats-topic-select';
    topicSel.innerHTML =
      '<option value="all"' + (state.topicFilter === 'all' ? ' selected' : '') + '>Kaikki aiheet</option>' +
      L.Data.RESULT_TOPICS.map((t) =>
        '<option value="' + t.key + '"' + (state.topicFilter === t.key ? ' selected' : '') + '>' + escapeHtml(t.label) + '</option>'
      ).join('');
    topicSel.addEventListener('change', () => {
      state.topicFilter = topicSel.value;
      L.rerender();
    });
    topicWrap.appendChild(topicSel);

    // v0.6: pelaajasuodatin
    if (P) {
      const plWrap = document.createElement('div');
      plWrap.className = 'field';
      plWrap.innerHTML = '<label for="stats-player-select">Pelaaja</label>';
      const plSel = document.createElement('select');
      plSel.id = 'stats-player-select';
      plSel.innerHTML = '<option value="all"' + (state.playerFilter === 'all' ? ' selected' : '') + '>Kaikki pelaajat</option>' +
        playerOptions.map((o) => '<option value="' + escapeHtml(o.key) + '"' + (state.playerFilter === o.key ? ' selected' : '') + '>' + escapeHtml(o.label) + '</option>').join('');
      plSel.addEventListener('change', () => {
        state.playerFilter = plSel.value;
        L.rerender();
      });
      plWrap.appendChild(plSel);
      controls.appendChild(plWrap);
    }

    controls.append(periodGroup, metricWrap, topicWrap);
    chartCard.appendChild(controls);

    const buckets = buildBuckets(filtered, state.period);
    const chartBox = document.createElement('div');
    chartBox.className = 'chart-box';
    chartBox.innerHTML = renderSvgChart(buckets, state.metric);
    chartCard.appendChild(chartBox);
    root.appendChild(chartCard);

    // Tuloslista + suora Poista-nappi joka rivillä
    const listCard = document.createElement('section');
    listCard.className = 'card';
    listCard.innerHTML = '<h2>Tuloslista</h2>';

    if (filtered.length === 0) {
      listCard.innerHTML += '<p class="muted small-text">Ei tallennettuja tuloksia valitulla suodattimella.</p>';
    } else {
      const list = document.createElement('div');
      list.className = 'entry-list';
      list.id = 'results-list';
      filtered.forEach((r) => {
        const row = document.createElement('article');
        row.className = 'result-row';
        row.dataset.resultId = r.id;
        row.innerHTML =
          '<div class="result-row-main">' +
          '<div><strong>' + escapeHtml(r.title || topicLabel(r.topicKey)) + '</strong></div>' +
          '<div class="result-meta">' + (L.Players ? '<span class="result-player">👤 ' + escapeHtml(L.Players.resultPlayerName(r)) + '</span> · ' : '') + escapeHtml(topicLabel(r.topicKey)) + ' · ' + L.Storage.formatDateTimeFi(r.timestamp) + '</div>' +
          '</div>' +
          '<span class="result-badge">' + escapeHtml(r.summary) + '</span>' +
          '<button type="button" class="btn btn-danger-quiet btn-sm" data-delete-result="' + r.id + '">Poista</button>';

        row.querySelector('[data-delete-result]').addEventListener('click', () => {
          if (r.external && L.Upotus) L.Upotus.hideExternal(r.id);
          else L.Storage.deleteResult(r.id);
          L.rerender();
        });
        list.appendChild(row);
      });
      listCard.appendChild(list);
    }
    root.appendChild(listCard);
  };
})();
