(function () {
  const L = (window.Luppoaika = window.Luppoaika || {});
  L.Views = L.Views || {};

  const state = {
    cardIndex: 0,
    draft: '',
    statusMsg: ''
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  L.Views.sattuma = function renderSattuma(root, params) {
    const cards = L.Data.RANDOM_CARDS;
    if (params && typeof params.cardIndex === 'number') {
      state.cardIndex = ((params.cardIndex % cards.length) + cards.length) % cards.length;
    }

    const prompt = cards[state.cardIndex % cards.length];
    root.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'view-header';
    header.innerHTML =
      '<span class="kicker">Sattumakortti ja muistelu</span>' +
      '<h1>Lyhyt kirjoitus- ja muistelukortti</h1>' +
      '<p class="view-lead">Pari lausetta riittää. Voit vaihtaa korttia vapaasti ja tallentaa halutessasi ajatuksen oman laitteesi muistikirjaan.</p>';
    root.appendChild(header);

    const cardEl = document.createElement('section');
    cardEl.className = 'prompt-card sattuma-card';
    cardEl.innerHTML =
      '<div class="view-header-row">' +
      '<div><span class="kicker">Kortti ' + ((state.cardIndex % cards.length) + 1) + '/' + cards.length + '</span>' +
      '<div class="prompt-question" id="random-card-prompt">' + escapeHtml(prompt) + '</div></div>' +
      '<span class="btn-row sattuma-head-btns"><button type="button" class="btn btn-secondary btn-sm" id="change-card-btn">Vaihda kortti</button></span>' +
      '</div>';

    cardEl.querySelector('#change-card-btn').addEventListener('click', () => {
      state.cardIndex = (state.cardIndex + 1) % cards.length;
      state.statusMsg = '';
      L.rerender();
    });

    const field = document.createElement('div');
    field.className = 'field';
    field.innerHTML = '<label for="reflection-text">Oma muistelu tai ajatus</label>';
    const ta = document.createElement('textarea');
    ta.id = 'reflection-text';
    ta.rows = 4;
    ta.placeholder = 'Kirjoita vapaasti mitä aiheesta tulee mieleen...';
    ta.value = state.draft;
    ta.addEventListener('input', () => { state.draft = ta.value; });
    field.appendChild(ta);
    cardEl.appendChild(field);

    const actions = document.createElement('div');
    actions.className = 'btn-row';
    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.id = 'save-reflection-btn';
    saveBtn.className = 'btn btn-primary';
    saveBtn.textContent = 'Tallenna muistelu';
    saveBtn.addEventListener('click', () => {
      const text = (state.draft || '').trim();
      if (!text) {
        state.statusMsg = 'Kirjoita ensin lyhyt muistelu ennen tallentamista.';
        L.rerender();
        return;
      }
      L.Storage.saveReflection({ prompt, text });
      L.Storage.recordResult('sattuma', {
        title: prompt,
        summary: 'Muistelu tallennettu',
        score: 1,
        maxScore: 1
      });
      state.draft = '';
      state.statusMsg = 'Muistelu tallennettu.';
      L.rerender();
      document.body.classList.add('gallery-open');
    });
    actions.appendChild(saveBtn);
    const archBtn = document.createElement('button');
    archBtn.type = 'button';
    archBtn.id = 'archive-toggle-btn';
    archBtn.className = 'btn btn-secondary';
    archBtn.textContent = 'Tallennetut muistelut';
    archBtn.setAttribute('aria-expanded', 'false');
    archBtn.addEventListener('click', () => {
      const open = !document.body.classList.contains('gallery-open');
      document.body.classList.toggle('gallery-open', open);
      archBtn.setAttribute('aria-expanded', String(open));
    });
    actions.appendChild(archBtn);
    cardEl.appendChild(actions);

    if (state.statusMsg) {
      const st = document.createElement('div');
      st.className = 'notice notice-accent';
      st.id = 'reflection-status';
      st.textContent = state.statusMsg;
      cardEl.appendChild(st);
    }

    root.appendChild(cardEl);

    // Tallennetut muistelut
    const archiveCard = document.createElement('section');
    archiveCard.className = 'card reflection-archive-card';
    archiveCard.innerHTML = '<div class="overlay-head"><h2>Tallennetut muistelut</h2><button type="button" class="btn btn-secondary btn-sm overlay-close">Sulje</button></div>';
    archiveCard.querySelector('.overlay-close').addEventListener('click', () => document.body.classList.remove('gallery-open'));

    const items = L.Storage.getReflections();
    if (items.length === 0) {
      archiveCard.innerHTML += '<p class="muted small-text">Ei vielä tallennettuja muisteluita.</p>';
    } else {
      const list = document.createElement('div');
      list.className = 'entry-list';
      list.id = 'reflection-archive-list';
      items.forEach((it) => {
        const el = document.createElement('article');
        el.className = 'entry-item';
        el.innerHTML =
          '<div class="entry-header">' +
          '<div><strong>' + escapeHtml(it.prompt) + '</strong> <span class="muted small-text">· ' + L.Storage.formatDateFi(it.date) + '</span></div>' +
          '<button type="button" class="btn btn-danger-quiet btn-sm" data-del="' + it.id + '">Poista</button>' +
          '</div>' +
          '<p style="white-space:pre-wrap; margin:0;">' + escapeHtml(it.text) + '</p>';
        el.querySelector('[data-del]').addEventListener('click', () => {
          L.Storage.deleteReflection(it.id);
          L.rerender();
        });
        list.appendChild(el);
      });
      archiveCard.appendChild(list);
    }
    root.appendChild(archiveCard);
  };
})();
