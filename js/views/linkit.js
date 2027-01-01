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

  L.Views.linkit = function renderLinkit(root) {
    const settings = L.Storage.getSettings();
    const links = settings.links;

    root.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'view-header';
    header.innerHTML =
      '<span class="kicker">Linkit</span>' +
      '<h1>Muut tuokiot</h1>' +
      '<p class="view-lead">Tietotuokio ja Jumppatuokio löytyvät nyt Luppoajan sisältä. Alta voit avata ne tai niiden erilliset sivut. Voit muokata linkkien osoitteita alla omien laitteidesi mukaan.</p>';
    root.appendChild(header);

    const grid = document.createElement('div');
    grid.className = 'grid-2';
    grid.style.marginBottom = '1.25rem';

    const tietoCard = document.createElement('article');
    tietoCard.className = 'card';
    tietoCard.innerHTML =
      '<span class="kicker">Visailut</span>' +
      '<h2>Tietotuokio</h2>' +
      '<p class="muted">Rauhallinen suomenkielinen tietovisa kotimaan, luonnon, historian ja arjen aiheista.</p>' +
      '<p class="small-text muted" style="word-break:break-all;">' + escapeHtml(links.tietotuokio) + '</p>' +
      '<button type="button" class="btn btn-primary" id="open-tietotuokio" data-open-app="tietotuokio">Avaa Tietotuokio</button>' +
      '<p class="small-text"><a id="link-tietotuokio" href="' + escapeHtml(links.tietotuokio) + '" target="_blank" rel="noopener noreferrer">Avaa erillinen Tietotuokio-sivu</a></p>';

    const jumppaCard = document.createElement('article');
    jumppaCard.className = 'card';
    jumppaCard.innerHTML =
      '<span class="kicker">Liike ja aivot</span>' +
      '<h2>Jumppatuokio</h2>' +
      '<p class="muted">Lyhyitä aivojumppa- ja hahmotusharjoituksia yhdistettynä kevyeen arjen aktiivisuuteen.</p>' +
      '<p class="small-text muted" style="word-break:break-all;">' + escapeHtml(links.jumppatuokio) + '</p>' +
      '<button type="button" class="btn btn-primary" id="open-jumppatuokio" data-open-app="jumppatuokio">Avaa Jumppatuokio</button>' +
      '<p class="small-text"><a id="link-jumppatuokio" href="' + escapeHtml(links.jumppatuokio) + '" target="_blank" rel="noopener noreferrer">Avaa erillinen Jumppatuokio-sivu</a></p>';

    grid.append(tietoCard, jumppaCard);
    grid.querySelectorAll('[data-open-app]').forEach((b) => b.addEventListener('click', () => L.navigate(b.dataset.openApp)));
    root.appendChild(grid);

    // Osoitteiden muokkaus
    const editCard = document.createElement('section');
    editCard.className = 'card';
    editCard.innerHTML =
      '<h2>Muokkaa linkkien osoitteita</h2>' +
      '<p class="muted small-text">Jos käytät sovelluksia esimerkiksi paikalliselta tikulta tai kotipalvelimelta, voit vaihtaa osoitteet tähän.</p>';

    const form = document.createElement('form');
    form.id = 'links-edit-form';
    form.innerHTML =
      '<div class="field"><label for="url-tietotuokio">Tietotuokion osoite</label><input type="url" id="url-tietotuokio" value="' + escapeHtml(links.tietotuokio) + '"></div>' +
      '<div class="field"><label for="url-jumppatuokio">Jumppatuokion osoite</label><input type="url" id="url-jumppatuokio" value="' + escapeHtml(links.jumppatuokio) + '"></div>' +
      '<div class="btn-row">' +
      '<button type="submit" class="btn btn-primary" id="links-save-btn">Tallenna osoitteet</button>' +
      '<button type="button" class="btn btn-quiet" id="links-reset-btn">Palauta oletukset</button>' +
      '</div>';

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const next = L.Storage.getSettings();
      next.links.tietotuokio = form.querySelector('#url-tietotuokio').value.trim() || L.Storage.DEFAULT_LINKS.tietotuokio;
      next.links.jumppatuokio = form.querySelector('#url-jumppatuokio').value.trim() || L.Storage.DEFAULT_LINKS.jumppatuokio;
      L.Storage.saveSettings(next);
      statusMsg = 'Osoitteet tallennettu.';
      L.rerender();
    });

    form.querySelector('#links-reset-btn').addEventListener('click', () => {
      const next = L.Storage.getSettings();
      next.links = { ...L.Storage.DEFAULT_LINKS };
      L.Storage.saveSettings(next);
      statusMsg = 'Oletusosoitteet palautettu.';
      L.rerender();
    });

    editCard.appendChild(form);
    if (statusMsg) {
      const st = document.createElement('div');
      st.className = 'notice notice-accent';
      st.textContent = statusMsg;
      editCard.appendChild(st);
    }
    root.appendChild(editCard);
  };
})();
