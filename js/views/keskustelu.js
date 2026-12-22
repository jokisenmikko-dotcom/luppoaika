(function () {
  const L = (window.Luppoaika = window.Luppoaika || {});
  L.Views = L.Views || {};

  const state = {
    pack: 'muistot',
    cardIndex: 0,
    editingContactId: null,
    statusMsg: ''
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  L.Views.keskustelu = function renderKeskustelu(root, params) {
    const packs = L.Data.CONVERSATION_PACKS;
    if (params && params.pack && packs[params.pack]) {
      state.pack = params.pack;
      state.cardIndex = 0;
    }

    const pack = packs[state.pack];
    const card = pack.cards[state.cardIndex % pack.cards.length];

    root.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'view-header';
    header.innerHTML =
      '<span class="kicker">Keskustelu ja ihmiset</span>' +
      '<h1>Jutunjuuria läheisten kanssa</h1>' +
      '<p class="view-lead">Kysymyksiä, jotka vievät keskustelun "mitä kuuluu" -kysymystä pidemmälle. Alla on myös kevyt yhteydenpitomuistio.</p>';
    root.appendChild(header);

    // Pakkavalinta
    const tabs = document.createElement('div');
    tabs.className = 'subtabs';
    Object.keys(packs).forEach((key) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'subtab' + (state.pack === key ? ' active' : '');
      b.textContent = packs[key].title;
      b.addEventListener('click', () => {
        state.pack = key;
        state.cardIndex = 0;
        L.rerender();
      });
      tabs.appendChild(b);
    });
    root.appendChild(tabs);

    // Keskustelukortti
    const promptCard = document.createElement('section');
    promptCard.className = 'prompt-card';
    promptCard.innerHTML =
      '<span class="kicker">' + pack.title + ' · Kortti ' + ((state.cardIndex % pack.cards.length) + 1) + '/' + pack.cards.length + '</span>' +
      '<div class="prompt-question" id="conv-question">' + escapeHtml(card.q) + '</div>' +
      '<div class="followup-box"><strong>Jatkokysymysvinkki:</strong> ' + escapeHtml(card.followup) + '</div>';

    const cardBtns = document.createElement('div');
    cardBtns.className = 'btn-row';
    cardBtns.style.marginTop = '1rem';

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.id = 'conv-next-btn';
    nextBtn.className = 'btn btn-primary';
    nextBtn.textContent = 'Seuraava kysymys';
    nextBtn.addEventListener('click', () => {
      state.cardIndex = (state.cardIndex + 1) % pack.cards.length;
      L.rerender();
    });

    const markBtn = document.createElement('button');
    markBtn.type = 'button';
    markBtn.className = 'btn btn-secondary';
    markBtn.textContent = 'Merkitse käydyksi';
    markBtn.addEventListener('click', () => {
      L.Storage.recordResult('keskustelu', {
        title: 'Keskustelu: ' + pack.title,
        summary: 'Aihe käyty läpi',
        score: 1,
        maxScore: 1
      });
      state.statusMsg = 'Merkitty käydyksi.';
      L.rerender();
    });

    cardBtns.append(nextBtn, markBtn);
    promptCard.appendChild(cardBtns);
    if (state.statusMsg) {
      const st = document.createElement('div');
      st.className = 'notice notice-accent';
      st.textContent = state.statusMsg;
      promptCard.appendChild(st);
    }
    root.appendChild(promptCard);

    // Yhteydenpitomuistio
    const contacts = L.Storage.getContacts();
    const editing = contacts.find((c) => c.id === state.editingContactId) || null;

    const memoCard = document.createElement('section');
    memoCard.className = 'card';
    memoCard.innerHTML =
      '<h2>Yhteydenpitomuistio</h2>' +
      '<p class="muted small-text">Kevyt muistilista: kenelle voisi soittaa ja mistä haluat kysyä ensi kerralla.</p>';

    const form = document.createElement('form');
    form.id = 'contact-form';
    form.innerHTML =
      '<div class="grid-2">' +
      '<div class="field"><label for="contact-name">Nimi tai nimikirjaimet</label><input type="text" id="contact-name" placeholder="Esim. Pekka" value="' + escapeHtml(editing ? editing.name : '') + '"></div>' +
      '<div class="field"><label for="contact-date">Viimeksi juteltu</label><input type="date" id="contact-date" value="' + escapeHtml(editing ? editing.lastTalked : L.Storage.todayIso()) + '"></div>' +
      '</div>' +
      '<div class="field"><label for="contact-topic">Mistä kysyä tai jutella seuraavaksi</label>' +
      '<input type="text" id="contact-topic" placeholder="Esim. Miten mökkiremontti eteni?" value="' + escapeHtml(editing ? editing.topic : '') + '"></div>' +
      '<div class="btn-row">' +
      '<button type="submit" class="btn btn-primary" id="contact-save-btn">' + (editing ? 'Tallenna muutokset' : 'Lisää muistioon') + '</button>' +
      (editing ? '<button type="button" class="btn btn-quiet" id="contact-cancel-btn">Peruuta</button>' : '') +
      '</div>';

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#contact-name').value.trim();
      const topic = form.querySelector('#contact-topic').value.trim();
      const lastTalked = form.querySelector('#contact-date').value || L.Storage.todayIso();
      if (!name) return;
      L.Storage.saveContact({ id: editing ? editing.id : null, name, topic, lastTalked });
      state.editingContactId = null;
      state.statusMsg = '';
      L.rerender();
    });

    if (editing) {
      form.querySelector('#contact-cancel-btn').addEventListener('click', () => {
        state.editingContactId = null;
        L.rerender();
      });
    }

    memoCard.appendChild(form);

    if (contacts.length > 0) {
      const list = document.createElement('div');
      list.className = 'entry-list';
      list.id = 'contact-list';
      contacts.forEach((c) => {
        const item = document.createElement('article');
        item.className = 'entry-item';
        item.innerHTML =
          '<div class="entry-header">' +
          '<div><strong>' + escapeHtml(c.name) + '</strong> <span class="muted small-text">· Viimeksi juteltu ' + L.Storage.formatDateFi(c.lastTalked) + '</span></div>' +
          '<div class="btn-row">' +
          '<button type="button" class="btn btn-quiet btn-sm" data-edit="' + c.id + '">Muokkaa</button>' +
          '<button type="button" class="btn btn-danger-quiet btn-sm" data-del="' + c.id + '">Poista</button>' +
          '</div></div>' +
          (c.topic ? '<div class="small-text">' + escapeHtml(c.topic) + '</div>' : '');

        item.querySelector('[data-edit]').addEventListener('click', () => {
          state.editingContactId = c.id;
          L.rerender();
        });
        item.querySelector('[data-del]').addEventListener('click', () => {
          L.Storage.deleteContact(c.id);
          if (state.editingContactId === c.id) state.editingContactId = null;
          L.rerender();
        });
        list.appendChild(item);
      });
      memoCard.appendChild(list);
    } else {
      const empty = document.createElement('p');
      empty.className = 'muted small-text';
      empty.style.marginTop = '0.85rem';
      empty.textContent = 'Muistiossa ei ole vielä merkintöjä.';
      memoCard.appendChild(empty);
    }

    root.appendChild(memoCard);
  };
})();
