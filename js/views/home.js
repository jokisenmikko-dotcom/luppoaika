(function () {
  const L = (window.Luppoaika = window.Luppoaika || {});
  L.Views = L.Views || {};

  let shuffleOffset = 0;

  function dateSeed(iso) {
    let h = 2166136261;
    for (let i = 0; i < iso.length; i++) {
      h ^= iso.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function buildSuggestionPool(enabledTopics) {
    const D = L.Data;
    const pool = [];
    const today = L.Storage.todayIso();
    const seed = dateSeed(today) + shuffleOffset * 13;

    if (enabledTopics.paattely) {
      const nr = D.CONNECTIONS_PUZZLES[seed % D.CONNECTIONS_PUZZLES.length];
      pool.push({
        topicId: 'paattely',
        kicker: 'Päättely ja sanat',
        title: 'Neljän ryhmät: ' + nr.title,
        desc: 'Etsi 16 sanasta neljä toisiinsa liittyvää ryhmää omassa tahdissa.',
        actionLabel: 'Avaa tehtävä',
        route: 'paattely',
        params: { tab: 'neljan_ryhmat', puzzleIndex: seed % D.CONNECTIONS_PUZZLES.length }
      });
      const jl = D.ORDER_PUZZLES[(seed + 1) % D.ORDER_PUZZLES.length];
      pool.push({
        topicId: 'paattely',
        kicker: 'Päättely ja sanat',
        title: jl.title,
        desc: jl.instruction,
        actionLabel: 'Avaa järjestystehtävä',
        route: 'paattely',
        params: { tab: 'jarjestys', puzzleIndex: (seed + 1) % D.ORDER_PUZZLES.length }
      });
    }

    if (enabledTopics.piirtely) {
      const prompt = D.DRAWING_PROMPTS[seed % D.DRAWING_PROMPTS.length];
      pool.push({
        topicId: 'piirtely',
        kicker: 'Piirtely',
        title: prompt,
        desc: 'Kevyt luonnos ilman paineita. Voit piirtää vapaasti tai kokeilla 20 sekunnin muistipiirrosta.',
        actionLabel: 'Avaa luonnoslehtiö',
        route: 'piirtely',
        params: { mode: 'paiva', promptIndex: seed % D.DRAWING_PROMPTS.length }
      });
    }

    if (enabledTopics.uutiset) {
      const news = L.Storage.getNewsEntries();
      const earlier = news.find((n) => n.date < today);
      pool.push({
        topicId: 'uutiset',
        kicker: 'Uutiset ja muistiinpanot',
        title: earlier ? 'Muistatko aiemman päivän pääasiat?' : 'Päivän uutiskooste',
        desc: earlier
          ? 'Palaa aiempaan uutismerkintääsi (' + L.Storage.formatDateFi(earlier.date) + ') ja vertaa muistikuvaasi muistiinpanoihin.'
          : 'Kirjaa uutisten lomassa kolme pääasiaa, yksi yllättävä havainto ja yksi mieleen jäänyt kysymys.',
        actionLabel: 'Avaa uutismuistio',
        route: 'uutiset',
        params: {}
      });
    }

    if (enabledTopics.keskustelu) {
      const packKeys = Object.keys(D.CONVERSATION_PACKS);
      const pk = packKeys[seed % packKeys.length];
      const pack = D.CONVERSATION_PACKS[pk];
      const card = pack.cards[seed % pack.cards.length];
      pool.push({
        topicId: 'keskustelu',
        kicker: 'Keskustelu · ' + pack.title,
        title: card.q,
        desc: 'Hyvä kysymys kahvipöytään tai puheluun läheisen kanssa.',
        actionLabel: 'Katso keskustelukortit',
        route: 'keskustelu',
        params: { pack: pk }
      });
    }

    if (enabledTopics.sattuma) {
      const rc = D.RANDOM_CARDS[seed % D.RANDOM_CARDS.length];
      pool.push({
        topicId: 'sattuma',
        kicker: 'Sattumakortti',
        title: rc,
        desc: 'Muutaman rivin rauhallinen muistelu tai ajatus talteen omalle laitteelle.',
        actionLabel: 'Avaa kortti',
        route: 'sattuma',
        params: { cardIndex: seed % D.RANDOM_CARDS.length }
      });
    }

    if (enabledTopics.linkit) {
      pool.push({
        topicId: 'linkit',
        kicker: 'Linkit',
        title: 'Tietotuokio ja Jumppatuokio',
        desc: 'Kaipaatko visailua tai lyhyttä liike- ja aivojumppaa? Siirry suoraan sisarsovelluksiin.',
        actionLabel: 'Avaa linkit',
        route: 'linkit',
        params: {}
      });
    }

    return pool;
  }

  function pickDailyThree(enabledTopics) {
    const pool = buildSuggestionPool(enabledTopics);
    if (pool.length <= 3) return pool;

    // Suosi kolmea eri aihetta, jotta ehdotukset ovat monipuolisia
    const seed = dateSeed(L.Storage.todayIso()) + shuffleOffset * 7;
    const rotated = [];
    for (let i = 0; i < pool.length; i++) {
      rotated.push(pool[(seed + i) % pool.length]);
    }
    const picked = [];
    const usedTopics = new Set();
    for (const item of rotated) {
      if (picked.length >= 3) break;
      if (!usedTopics.has(item.topicId)) {
        picked.push(item);
        usedTopics.add(item.topicId);
      }
    }
    for (const item of rotated) {
      if (picked.length >= 3) break;
      if (!picked.includes(item)) picked.push(item);
    }
    return picked;
  }

  L.Views.home = function renderHome(root) {
    const settings = L.Storage.getSettings();
    const enabled = settings.enabledTopics;
    const suggestions = pickDailyThree(enabled);
    const enabledTopicList = L.Data.TOPICS.filter((t) => enabled[t.id]);

    root.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'view-header';
    header.innerHTML =
      '<span class="kicker">Päivän numero</span>' +
      '<h1>Hyvää luppoaikaa</h1>' +
      '<p class="view-lead">Valitse alla olevista päivän ehdotuksista tai selaa aiheita omaan tahtiisi. Ei aikarajoja, ei kiirettä.</p>';
    root.appendChild(header);

    // Päivän 3 ehdotusta
    const sugSection = document.createElement('section');
    sugSection.className = 'section-block';
    sugSection.setAttribute('aria-labelledby', 'daily-heading');

    const sugHead = document.createElement('div');
    sugHead.className = 'section-heading-row';
    sugHead.innerHTML = '<h2 id="daily-heading">Päivän 3 ehdotusta</h2>';
    if (enabledTopicList.length > 0) {
      const shuffleBtn = document.createElement('button');
      shuffleBtn.type = 'button';
      shuffleBtn.className = 'btn btn-quiet btn-sm';
      shuffleBtn.textContent = 'Vaihda ehdotuksia';
      shuffleBtn.addEventListener('click', () => {
        shuffleOffset += 1;
        L.Views.home(root);
      });
      sugHead.appendChild(shuffleBtn);
    }
    sugSection.appendChild(sugHead);

    if (suggestions.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'notice';
      empty.innerHTML =
        'Kaikki aiheet on tällä hetkellä piilotettu asetuksissa. ' +
        '<button type="button" class="btn btn-secondary btn-sm" id="home-open-settings" style="margin-left:0.5rem;">Avaa asetukset</button>';
      sugSection.appendChild(empty);
      empty.querySelector('#home-open-settings').addEventListener('click', () => L.navigate('asetukset'));
    } else {
      const grid = document.createElement('div');
      grid.className = suggestions.length === 1 ? 'grid-2' : 'grid-3';
      grid.id = 'daily-suggestions-grid';

      suggestions.forEach((s) => {
        const card = document.createElement('article');
        card.className = 'suggestion-card';
        card.dataset.topic = s.topicId;

        const top = document.createElement('div');
        const kicker = document.createElement('span');
        kicker.className = 'kicker';
        kicker.textContent = s.kicker;
        const h3 = document.createElement('h3');
        h3.textContent = s.title;
        const p = document.createElement('p');
        p.className = 'muted small-text';
        p.textContent = s.desc;
        top.append(kicker, h3, p);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-primary';
        btn.textContent = s.actionLabel;
        btn.addEventListener('click', () => L.navigate(s.route, s.params));

        card.append(top, btn);
        grid.appendChild(card);
      });
      sugSection.appendChild(grid);
    }
    root.appendChild(sugSection);

    // Selaa aiheittain
    const catSection = document.createElement('section');
    catSection.className = 'section-block';
    catSection.setAttribute('aria-labelledby', 'browse-heading');

    const catHead = document.createElement('div');
    catHead.className = 'section-heading-row';
    catHead.innerHTML =
      '<h2 id="browse-heading">Selaa aiheittain</h2>' +
      '<span class="muted small-text">Voit valita näkyvät aiheet Asetuksista</span>';
    catSection.appendChild(catHead);

    if (enabledTopicList.length > 0) {
      const grid = document.createElement('div');
      grid.className = 'grid-3';
      grid.id = 'category-browse-grid';

      enabledTopicList.forEach((topic) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'category-card';
        card.dataset.topic = topic.id;
        card.innerHTML =
          '<div><h3>' + topic.title + '</h3>' +
          '<p class="muted small-text">' + topic.description + '</p></div>' +
          '<span class="category-card-link">Siirry aiheeseen →</span>';
        card.addEventListener('click', () => L.navigate(topic.id));
        grid.appendChild(card);
      });
      catSection.appendChild(grid);
    }
    root.appendChild(catSection);

    // v0.5: Tietotuokio ja Jumppatuokio Luppoajan sisällä
    if (L.Upotus) {
      const appSection = document.createElement('section');
      appSection.className = 'section-block';
      appSection.id = 'home-apps';
      appSection.setAttribute('aria-labelledby', 'apps-heading');
      appSection.innerHTML = '<div class="section-heading-row"><h2 id="apps-heading">Tietovisa ja aivojumppa</h2></div>';
      const ag = document.createElement('div');
      ag.className = 'grid-2';
      [['tietotuokio', 'Tietotuokio', 'Rauhallinen suomenkielinen tietovisa kotimaan, luonnon, historian ja arjen aiheista.'],
       ['jumppatuokio', 'Jumppatuokio', 'Lyhyitä aivojumppa- ja hahmotusharjoituksia yhdistettynä kevyeen arjen aktiivisuuteen.']].forEach(([id, title, desc]) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'category-card';
        card.dataset.topic = id;
        card.innerHTML = '<div><h3>' + title + '</h3><p class="muted small-text">' + desc + '</p></div><span class="category-card-link">Avaa ' + title + ' →</span>';
        card.addEventListener('click', () => L.navigate(id));
        ag.appendChild(card);
      });
      appSection.appendChild(ag);
      root.appendChild(appSection);
    }
  };
})();
