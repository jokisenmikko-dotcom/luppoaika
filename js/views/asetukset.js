(function () {
  const L = (window.Luppoaika = window.Luppoaika || {});
  L.Views = L.Views || {};

  let statusMsg = '';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  L.Views.asetukset = function renderAsetukset(root) {
    const settings = L.Storage.getSettings();
    root.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'view-header';
    header.innerHTML =
      '<span class="kicker">Asetukset</span>' +
      '<h1>Omat valinnat</h1>' +
      '<p class="view-lead">Valitse näkyvät aiheet, säädä tekstin koko ja päätä itse, mistä aiheista haluat tallentaa tuloksia.</p>';
    root.appendChild(header);

    if (statusMsg) {
      const st = document.createElement('div');
      st.className = 'notice notice-accent';
      st.id = 'settings-status';
      st.textContent = statusMsg;
      root.appendChild(st);
    }

    // 1. Tekstin koko ja kontrasti
    const visualCard = document.createElement('section');
    visualCard.className = 'card';
    visualCard.innerHTML = '<h2>Tekstin koko ja luettavuus</h2><p class="muted small-text">Asetus tulee voimaan heti kaikilla sivuilla.</p>';

    const sizeRow = document.createElement('div');
    sizeRow.className = 'btn-row';
    sizeRow.style.marginBottom = '0.9rem';
    [
      { id: 'normal', label: 'Normaali' },
      { id: 'large', label: 'Suuri' },
      { id: 'xlarge', label: 'Erittäin suuri' }
    ].forEach((opt) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn ' + (settings.textSize === opt.id ? 'btn-primary' : 'btn-secondary');
      b.dataset.textSize = opt.id;
      b.textContent = opt.label;
      b.addEventListener('click', () => {
        const next = L.Storage.getSettings();
        next.textSize = opt.id;
        L.Storage.saveSettings(next);
        statusMsg = 'Tekstin koko: ' + opt.label + '.';
        L.rerender();
      });
      sizeRow.appendChild(b);
    });
    visualCard.appendChild(sizeRow);

    const hcLabel = document.createElement('label');
    hcLabel.className = 'check-row';
    hcLabel.innerHTML =
      '<input type="checkbox" id="setting-high-contrast"' + (settings.highContrast ? ' checked' : '') + '>' +
      '<span><span class="check-row-title">Korkea kontrasti</span>' +
      '<span class="check-row-desc">Tummempi teksti ja selkeämmät reunaviivat vaalealla taustalla.</span></span>';
    hcLabel.querySelector('input').addEventListener('change', (e) => {
      const next = L.Storage.getSettings();
      next.highContrast = e.target.checked;
      L.Storage.saveSettings(next);
      statusMsg = next.highContrast ? 'Korkea kontrasti käytössä.' : 'Tavallinen paperitausta käytössä.';
      L.rerender();
    });
    visualCard.appendChild(hcLabel);
    const fsLabel = document.createElement('label');
    fsLabel.className = 'check-row';
    fsLabel.innerHTML =
      '<input type="checkbox" id="setting-auto-fullscreen"' + (settings.autoFullscreen ? ' checked' : '') + '>' +
      '<span><span class="check-row-title">Aloita aina koko näytössä</span>' +
      '<span class="check-row-desc">Kun avaat pelin tai tason, se aukeaa koko näytön tilassa. Voit poistua ✕-painikkeella tai Esc-näppäimellä.</span></span>';
    fsLabel.querySelector('input').addEventListener('change', (e) => {
      const next = L.Storage.getSettings();
      next.autoFullscreen = e.target.checked;
      L.Storage.saveSettings(next);
      statusMsg = next.autoFullscreen ? 'Pelit alkavat jatkossa koko näytössä.' : 'Pelit alkavat jatkossa tavallisessa näkymässä.';
      L.rerender();
    });
    visualCard.appendChild(fsLabel);
    root.appendChild(visualCard);

    // 2. Aktiiviset aiheet
    const topicsCard = document.createElement('section');
    topicsCard.className = 'card';
    topicsCard.innerHTML =
      '<h2>Aktiiviset aiheet</h2>' +
      '<p class="muted small-text">Valinnat vaikuttavat suoraan etusivun "Päivän 3 ehdotusta" -nostoihin sekä aihelistaan.</p>';

    const topicList = document.createElement('div');
    topicList.className = 'check-list';
    L.Data.TOPICS.forEach((t) => {
      const row = document.createElement('label');
      row.className = 'check-row';
      row.innerHTML =
        '<input type="checkbox" data-enable-topic="' + t.id + '"' + (settings.enabledTopics[t.id] ? ' checked' : '') + '>' +
        '<span><span class="check-row-title">' + escapeHtml(t.title) + '</span>' +
        '<span class="check-row-desc">' + escapeHtml(t.description) + '</span></span>';
      row.querySelector('input').addEventListener('change', (e) => {
        const next = L.Storage.getSettings();
        next.enabledTopics[t.id] = e.target.checked;
        L.Storage.saveSettings(next);
        statusMsg = 'Aihevalinnat päivitetty.';
        L.rerender();
      });
      topicList.appendChild(row);
    });
    topicsCard.appendChild(topicList);
    root.appendChild(topicsCard);

    // 3. Tulosten tallennus (Opt-in — oletuksena pois päältä)
    const optInCard = document.createElement('section');
    optInCard.className = 'card';
    optInCard.id = 'settings-optin-section';
    optInCard.innerHTML =
      '<h2>Tulosten tallennus (valinnainen)</h2>' +
      '<p class="muted small-text">Tuloksia ei tallenneta oletuksena, jotta harjoittelu pysyy paineettomana. Valitse alta aiheet, joista haluat seurata omaa tekemistäsi Tulokset &amp; tilastot -sivulla.</p>' +
      '<p class="muted small-text" id="settings-progress-note">Sanapulmien tasojen eteneminen (aloitetut ja suoritetut tasot) tallentuu aina laitteellesi, myös silloin kun tulosten tallennus on pois päältä, jotta voit jatkaa siitä mihin jäit.</p>' +
      '<p class="muted small-text">Huomaa: itse tallentamasi sisällöt (luonnoskirjan piirrokset, uutismuistiinpanot, muistelut ja yhteydenpitomuistio) tallentuvat aina, kun painat Tallenna-painiketta.</p>';

    const resList = document.createElement('div');
    resList.className = 'check-list';
    L.Data.RESULT_TOPICS.forEach((rt) => {
      const row = document.createElement('label');
      row.className = 'check-row';
      row.innerHTML =
        '<input type="checkbox" data-save-result="' + rt.key + '"' + (settings.saveResults[rt.key] ? ' checked' : '') + '>' +
        '<span><span class="check-row-title">' + escapeHtml(rt.label) + '</span>' +
        '<span class="check-row-desc">' + escapeHtml(rt.desc) + '</span></span>';
      row.querySelector('input').addEventListener('change', (e) => {
        const next = L.Storage.getSettings();
        next.saveResults[rt.key] = e.target.checked;
        L.Storage.saveSettings(next);
        statusMsg = e.target.checked
          ? 'Tulosten tallennus otettu käyttöön: ' + rt.label + '.'
          : 'Tulosten tallennus poistettu käytöstä: ' + rt.label + '.';
        L.rerender();
      });
      resList.appendChild(row);
    });
    optInCard.appendChild(resList);
    root.appendChild(optInCard);

    if (L.Export) L.Export.renderCard(root);

    // 4. Linkkien osoitteet
    const linkCard = document.createElement('section');
    linkCard.className = 'card';
    linkCard.innerHTML = '<h2>Linkkien osoitteet</h2>';
    const form = document.createElement('form');
    form.innerHTML =
      '<div class="field"><label for="set-url-tieto">Tietotuokio</label><input type="url" id="set-url-tieto" value="' + escapeHtml(settings.links.tietotuokio) + '"></div>' +
      '<div class="field"><label for="set-url-jumppa">Jumppatuokio</label><input type="url" id="set-url-jumppa" value="' + escapeHtml(settings.links.jumppatuokio) + '"></div>' +
      '<div class="btn-row">' +
      '<button type="submit" class="btn btn-primary">Tallenna osoitteet</button>' +
      '<button type="button" class="btn btn-quiet" id="set-url-reset">Palauta oletukset</button>' +
      '</div>';

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const next = L.Storage.getSettings();
      next.links.tietotuokio = form.querySelector('#set-url-tieto').value.trim() || L.Storage.DEFAULT_LINKS.tietotuokio;
      next.links.jumppatuokio = form.querySelector('#set-url-jumppa').value.trim() || L.Storage.DEFAULT_LINKS.jumppatuokio;
      L.Storage.saveSettings(next);
      statusMsg = 'Linkkien osoitteet tallennettu.';
      L.rerender();
    });
    form.querySelector('#set-url-reset').addEventListener('click', () => {
      const next = L.Storage.getSettings();
      next.links = { ...L.Storage.DEFAULT_LINKS };
      L.Storage.saveSettings(next);
      statusMsg = 'Oletusosoitteet palautettu.';
      L.rerender();
    });
    linkCard.appendChild(form);
    root.appendChild(linkCard);
  };
})();
