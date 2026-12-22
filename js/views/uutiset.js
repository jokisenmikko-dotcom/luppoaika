(function () {
  const L = (window.Luppoaika = window.Luppoaika || {});
  L.Views = L.Views || {};

  const state = {
    recallEntryId: null,
    recallText: '',
    recallRevealed: false,
    statusMsg: ''
  };

  L.Views.uutiset = function renderUutiset(root) {
    const entries = L.Storage.getNewsEntries();
    const today = L.Storage.todayIso();
    const earlierEntries = entries.filter((e) => e.date < today);

    // Valitse oletuksena viimeisin aiempi päivä, tai käyttäjän valitsema merkintä
    if (!state.recallEntryId && earlierEntries.length > 0) {
      state.recallEntryId = earlierEntries[0].id;
    }
    const recallTarget = entries.find((e) => e.id === state.recallEntryId) || earlierEntries[0] || null;

    root.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'view-header';
    header.innerHTML =
      '<span class="kicker">Uutiset ja muistiinpanot</span>' +
      '<h1>Päivän uutiskooste</h1>' +
      '<p class="view-lead">Tee lyhyet muistiinpanot uutisia lukiessa tai katsoessa ja kokoa lopuksi tärkeimmät kohdat. Seuraavana päivänä voit kokeilla, mitä jäi mieleen.</p>';
    root.appendChild(header);

    // Seuraavan päivän muistelukortti ("Muistatko eilisen pääasiat?")
    if (recallTarget) {
      const recallCard = document.createElement('section');
      recallCard.className = 'card';
      recallCard.id = 'news-recall-card';

      const isEarlier = recallTarget.date < today;
      recallCard.innerHTML =
        '<span class="kicker">Muisteluharjoitus · ' + L.Storage.formatDateFi(recallTarget.date) + '</span>' +
        '<h2>' + (isEarlier ? 'Muistatko eilisen pääasiat?' : 'Muistele valitun päivän pääasiat') + '</h2>' +
        '<p class="muted small-text">Kirjoita ensin omin sanoin, mitä muistat kyseisen päivän pääuutisista, ennen kuin avaat omat muistiinpanosi vertailuun.</p>';

      const taWrap = document.createElement('div');
      taWrap.className = 'field';
      const taLabel = document.createElement('label');
      taLabel.setAttribute('for', 'recall-input');
      taLabel.textContent = 'Mitä muistat nyt?';
      const ta = document.createElement('textarea');
      ta.id = 'recall-input';
      ta.rows = 3;
      ta.placeholder = 'Kirjoita mieleen palautuvat pääasiat...';
      ta.value = state.recallText;
      ta.addEventListener('input', () => { state.recallText = ta.value; });
      taWrap.append(taLabel, ta);
      recallCard.appendChild(taWrap);

      const compareBtn = document.createElement('button');
      compareBtn.type = 'button';
      compareBtn.id = 'news-compare-btn';
      compareBtn.className = 'btn btn-primary';
      compareBtn.textContent = state.recallRevealed ? 'Piilota vertailu' : 'Vertaa omiin muistiinpanoihin';
      compareBtn.addEventListener('click', () => {
        state.recallRevealed = !state.recallRevealed;
        L.rerender();
      });
      recallCard.appendChild(compareBtn);

      if (state.recallRevealed) {
        const comp = document.createElement('div');
        comp.className = 'notice notice-accent';
        comp.id = 'news-recall-comparison';
        const pts = (recallTarget.points || []).filter(Boolean);
        comp.innerHTML =
          '<strong>Omat muistiinpanosi (' + L.Storage.formatDateFi(recallTarget.date) + '):</strong>' +
          '<ol style="margin:0.4rem 0 0.6rem 1.2rem; padding:0;">' +
          (pts.length ? pts.map((p) => '<li>' + escapeHtml(p) + '</li>').join('') : '<li>Ei kirjattuja pääasioita</li>') +
          '</ol>' +
          (recallTarget.surprising ? '<div class="small-text"><strong>Yllättävää:</strong> ' + escapeHtml(recallTarget.surprising) + '</div>' : '') +
          (recallTarget.question ? '<div class="small-text"><strong>Kysymys:</strong> ' + escapeHtml(recallTarget.question) + '</div>' : '');

        const markRow = document.createElement('div');
        markRow.className = 'btn-row';
        markRow.style.marginTop = '0.75rem';
        const promptSpan = document.createElement('span');
        promptSpan.className = 'small-text';
        promptSpan.textContent = 'Montako pääasiaa muistit?';
        markRow.appendChild(promptSpan);

        [0, 1, 2, 3].forEach((n) => {
          const nb = document.createElement('button');
          nb.type = 'button';
          nb.className = 'btn btn-sm ' + (recallTarget.recallCount === n ? 'btn-primary' : 'btn-secondary');
          nb.textContent = n + '/3';
          nb.addEventListener('click', () => {
            L.Storage.saveNewsEntry({
              ...recallTarget,
              recallDone: true,
              recallCount: n
            });
            L.Storage.recordResult('uutiset', {
              title: 'Uutismuistelu (' + L.Storage.formatDateFi(recallTarget.date) + ')',
              summary: 'Muistettu ' + n + '/3 pääasiaa',
              score: n,
              maxScore: 3
            });
            state.statusMsg = 'Muistelutulos merkitty: ' + n + '/3 pääasiaa.';
            L.rerender();
          });
          markRow.appendChild(nb);
        });
        comp.appendChild(markRow);
        recallCard.appendChild(comp);
      }

      root.appendChild(recallCard);
    }

    // Uuden uutiskoosteen lomake
    const formCard = document.createElement('section');
    formCard.className = 'card';
    formCard.innerHTML = '<h2>Kirjaa uutismuistiinpanot</h2>';

    const form = document.createElement('form');
    form.id = 'news-form';
    form.innerHTML =
      '<div class="field"><label for="news-date">Päivämäärä</label><input type="date" id="news-date" value="' + today + '"></div>' +
      '<div class="field"><label for="news-watching">Muistiinpanot katselun tai lukemisen aikana</label>' +
      '<textarea id="news-watching" rows="3" placeholder="Voit kirjata tähän irrallisia avainsanoja tai huomioita uutisten aikana..."></textarea></div>' +
      '<div class="field"><label for="news-p1">Pääasia 1</label><input type="text" id="news-p1" placeholder="Ensimmäinen tärkeä uutisaihe"></div>' +
      '<div class="field"><label for="news-p2">Pääasia 2</label><input type="text" id="news-p2" placeholder="Toinen tärkeä uutisaihe"></div>' +
      '<div class="field"><label for="news-p3">Pääasia 3</label><input type="text" id="news-p3" placeholder="Kolmas tärkeä uutisaihe"></div>' +
      '<div class="field"><label for="news-surprising">1 yllättävä asia</label><input type="text" id="news-surprising" placeholder="Mikä uutisissa yllätti tai pysäytti?"></div>' +
      '<div class="field"><label for="news-question">1 kysymys, joka jäi mieleen</label><input type="text" id="news-question" placeholder="Mitä jäit vielä pohtimaan?"></div>' +
      '<div class="btn-row"><button type="submit" class="btn btn-primary" id="news-save-btn">Tallenna uutiskooste</button></div>';

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const date = form.querySelector('#news-date').value || today;
      const watchingNotes = form.querySelector('#news-watching').value.trim();
      const points = [
        form.querySelector('#news-p1').value.trim(),
        form.querySelector('#news-p2').value.trim(),
        form.querySelector('#news-p3').value.trim()
      ];
      const surprising = form.querySelector('#news-surprising').value.trim();
      const question = form.querySelector('#news-question').value.trim();

      if (!watchingNotes && !points.some(Boolean) && !surprising && !question) {
        state.statusMsg = 'Kirjoita vähintään yksi kohta ennen tallentamista.';
        L.rerender();
        return;
      }

      const filledPoints = points.filter(Boolean).length;
      L.Storage.saveNewsEntry({ date, watchingNotes, points, surprising, question });
      L.Storage.recordResult('uutiset', {
        title: 'Uutiskooste (' + L.Storage.formatDateFi(date) + ')',
        summary: 'Tallennettu (' + filledPoints + '/3 pääasiaa)',
        score: filledPoints,
        maxScore: 3
      });
      state.statusMsg = 'Uutiskooste tallennettu (' + L.Storage.formatDateFi(date) + ').';
      L.rerender();
    });

    formCard.appendChild(form);
    if (state.statusMsg) {
      const st = document.createElement('div');
      st.className = 'notice notice-accent';
      st.id = 'news-status';
      st.textContent = state.statusMsg;
      formCard.appendChild(st);
    }
    root.appendChild(formCard);

    // Aiemmat merkinnät
    const archiveCard = document.createElement('section');
    archiveCard.className = 'card';
    archiveCard.innerHTML = '<h2>Tallennetut uutismerkinnät</h2>';

    if (entries.length === 0) {
      archiveCard.innerHTML += '<p class="muted small-text">Ei vielä tallennettuja uutismerkintöjä.</p>';
    } else {
      const list = document.createElement('div');
      list.className = 'entry-list';
      list.id = 'news-archive-list';
      entries.forEach((en) => {
        const item = document.createElement('article');
        item.className = 'entry-item';
        const pts = (en.points || []).filter(Boolean);
        item.innerHTML =
          '<div class="entry-header">' +
          '<strong>' + L.Storage.formatDateFi(en.date) + (en.recallDone ? ' · Muisteltu ' + en.recallCount + '/3' : '') + '</strong>' +
          '<div class="btn-row">' +
          '<button type="button" class="btn btn-quiet btn-sm" data-practice="' + en.id + '">Harjoittele muistelua</button>' +
          '<button type="button" class="btn btn-danger-quiet btn-sm" data-del="' + en.id + '">Poista</button>' +
          '</div></div>' +
          (pts.length ? '<ol style="margin:0.2rem 0 0.4rem 1.2rem; padding:0;">' + pts.map((p) => '<li>' + escapeHtml(p) + '</li>').join('') + '</ol>' : '') +
          (en.surprising ? '<div class="small-text"><strong>Yllättävää:</strong> ' + escapeHtml(en.surprising) + '</div>' : '') +
          (en.question ? '<div class="small-text"><strong>Kysymys:</strong> ' + escapeHtml(en.question) + '</div>' : '');

        item.querySelector('[data-practice]').addEventListener('click', () => {
          state.recallEntryId = en.id;
          state.recallText = '';
          state.recallRevealed = false;
          L.rerender();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        item.querySelector('[data-del]').addEventListener('click', () => {
          L.Storage.deleteNewsEntry(en.id);
          if (state.recallEntryId === en.id) state.recallEntryId = null;
          L.rerender();
        });
        list.appendChild(item);
      });
      archiveCard.appendChild(list);
    }
    root.appendChild(archiveCard);
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})();
