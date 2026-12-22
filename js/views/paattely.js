(function () {
  const L = (window.Luppoaika = window.Luppoaika || {});
  L.Views = L.Views || {};

  const state = {
    tab: 'neljan_ryhmat',
    nrIndex: 0,
    nrSolved: [],
    nrSelected: [],
    nrWords: [],
    nrAttempts: 0,
    nrFeedback: '',
    nrHint: '',
    nrRevealed: false,
    nrRecorded: false,

    saIndex: 0,
    saAnswered: null,
    saShowHint: false,
    saSessionRight: 0,
    saSessionTotal: 0,

    jlIndex: 0,
    jlOrder: [],
    jlChecked: null,
    jlShowHint: false
  };

  function shuffleArray(arr, seedVal) {
    const copy = arr.slice();
    let s = seedVal || 12345;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) % 4294967296;
      const j = Math.floor((s / 4294967296) * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function initConnections(index) {
    const puzzles = L.Data.CONNECTIONS_PUZZLES;
    state.nrIndex = ((index % puzzles.length) + puzzles.length) % puzzles.length;
    const p = puzzles[state.nrIndex];
    const allWords = [];
    p.groups.forEach((g, gi) => {
      g.words.forEach((w) => allWords.push({ word: w, groupIndex: gi }));
    });
    state.nrWords = shuffleArray(allWords, 913 + state.nrIndex * 37);
    state.nrSolved = [];
    state.nrSelected = [];
    state.nrAttempts = 0;
    state.nrFeedback = '';
    state.nrHint = '';
    state.nrRevealed = false;
    state.nrRecorded = false;
  }

  function initOrderPuzzle(index) {
    const puzzles = L.Data.ORDER_PUZZLES;
    state.jlIndex = ((index % puzzles.length) + puzzles.length) % puzzles.length;
    const p = puzzles[state.jlIndex];
    let shuffled = shuffleArray(p.items, 417 + state.jlIndex * 29);
    // Varmista ettei lista ole valmiiksi täysin oikeassa järjestyksessä
    if (shuffled.every((item, idx) => item.id === p.items[idx].id)) {
      const tmp = shuffled[0];
      shuffled[0] = shuffled[shuffled.length - 1];
      shuffled[shuffled.length - 1] = tmp;
    }
    state.jlOrder = shuffled;
    state.jlChecked = null;
    state.jlShowHint = false;
  }

  initConnections(0);
  initOrderPuzzle(0);

  function renderConnections(container) {
    const puzzle = L.Data.CONNECTIONS_PUZZLES[state.nrIndex];
    const card = document.createElement('div');
    card.className = 'card';

    const topRow = document.createElement('div');
    topRow.className = 'view-header-row';
    topRow.innerHTML =
      '<div><span class="kicker">Neljän ryhmät · Tehtävä ' + (state.nrIndex + 1) + '/' + L.Data.CONNECTIONS_PUZZLES.length + '</span>' +
      '<h2>' + puzzle.title + '</h2>' +
      '<p class="muted small-text">Valitse neljä sanaa, joilla on yhteinen tekijä, ja paina Tarkista valinta. Yrityksiä: ' + state.nrAttempts + '.</p></div>';

    const switcher = document.createElement('div');
    switcher.className = 'btn-row';
    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'btn btn-quiet btn-sm';
    prevBtn.textContent = 'Edellinen';
    prevBtn.addEventListener('click', () => { initConnections(state.nrIndex - 1); L.rerender(); });
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn btn-quiet btn-sm';
    nextBtn.textContent = 'Seuraava tehtävä';
    nextBtn.addEventListener('click', () => { initConnections(state.nrIndex + 1); L.rerender(); });
    switcher.append(prevBtn, nextBtn);
    topRow.appendChild(switcher);
    card.appendChild(topRow);

    // Ratkaistut ryhmät
    if (state.nrSolved.length > 0) {
      const solvedList = document.createElement('div');
      solvedList.className = 'connections-solved-list';
      state.nrSolved.forEach((gi) => {
        const g = puzzle.groups[gi];
        const band = document.createElement('div');
        band.className = 'connections-solved-band band-' + gi;
        band.innerHTML =
          '<div class="connections-band-title">' + g.title + '</div>' +
          '<div class="connections-band-words">' + g.words.join(' · ') + '</div>';
        solvedList.appendChild(band);
      });
      card.appendChild(solvedList);
    }

    // Jäljellä olevat sanat
    const remaining = state.nrWords.filter((w) => !state.nrSolved.includes(w.groupIndex));
    if (remaining.length > 0) {
      const grid = document.createElement('div');
      grid.className = 'connections-grid';
      grid.id = 'connections-grid';

      remaining.forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isSel = state.nrSelected.includes(item.word);
        btn.className = 'word-tile' + (isSel ? ' selected' : '');
        btn.setAttribute('aria-pressed', String(isSel));
        btn.dataset.word = item.word;
        btn.textContent = item.word;
        btn.addEventListener('click', () => {
          if (state.nrSelected.includes(item.word)) {
            state.nrSelected = state.nrSelected.filter((w) => w !== item.word);
          } else if (state.nrSelected.length < 4) {
            state.nrSelected = state.nrSelected.concat(item.word);
          }
          state.nrFeedback = '';
          L.rerender();
        });
        grid.appendChild(btn);
      });
      card.appendChild(grid);
    }

    if (state.nrFeedback) {
      const fb = document.createElement('div');
      fb.className = 'notice ' + (state.nrSolved.length === 4 ? 'notice-accent' : '');
      fb.id = 'connections-feedback';
      fb.textContent = state.nrFeedback;
      card.appendChild(fb);
    }

    if (state.nrHint) {
      const hb = document.createElement('div');
      hb.className = 'notice notice-warm';
      hb.id = 'connections-hint';
      hb.textContent = 'Vihje: ' + state.nrHint;
      card.appendChild(hb);
    }

    const actions = document.createElement('div');
    actions.className = 'btn-row';

    if (remaining.length > 0) {
      const checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.id = 'connections-check';
      checkBtn.className = 'btn btn-primary';
      checkBtn.textContent = 'Tarkista valinta (' + state.nrSelected.length + '/4)';
      checkBtn.disabled = state.nrSelected.length !== 4;
      checkBtn.addEventListener('click', () => {
        state.nrAttempts += 1;
        const selectedObjs = state.nrWords.filter((w) => state.nrSelected.includes(w.word));
        const counts = {};
        selectedObjs.forEach((o) => { counts[o.groupIndex] = (counts[o.groupIndex] || 0) + 1; });
        const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        const topGroup = Number(entries[0][0]);
        const topCount = entries[0][1];

        if (topCount === 4) {
          state.nrSolved.push(topGroup);
          state.nrSelected = [];
          state.nrHint = '';
          const solvedCount = state.nrSolved.length;
          if (solvedCount === 4) {
            state.nrFeedback = 'Ratkaistu 4/4 (' + state.nrAttempts + ' yritystä).';
            if (!state.nrRecorded) {
              state.nrRecorded = true;
              L.Storage.recordResult('neljan_ryhmat', {
                title: 'Neljän ryhmät: ' + puzzle.title,
                summary: 'Ratkaistu 4/4 (' + state.nrAttempts + ' yritystä)',
                score: 4,
                maxScore: 4
              });
            }
          } else {
            state.nrFeedback = 'Ryhmä löytyi: ' + puzzle.groups[topGroup].title + '. Ratkaistu ' + solvedCount + '/4.';
          }
        } else if (topCount === 3) {
          state.nrFeedback = 'Yksi sana on väärä.';
        } else {
          state.nrFeedback = 'Ei muodosta ryhmää.';
        }
        L.rerender();
      });

      const clearSelBtn = document.createElement('button');
      clearSelBtn.type = 'button';
      clearSelBtn.className = 'btn btn-secondary';
      clearSelBtn.textContent = 'Poista valinnat';
      clearSelBtn.disabled = state.nrSelected.length === 0;
      clearSelBtn.addEventListener('click', () => {
        state.nrSelected = [];
        state.nrFeedback = '';
        L.rerender();
      });

      const hintBtn = document.createElement('button');
      hintBtn.type = 'button';
      hintBtn.id = 'connections-hint-btn';
      hintBtn.className = 'btn btn-quiet';
      hintBtn.textContent = 'Vihje';
      hintBtn.addEventListener('click', () => {
        const unsolvedGroup = [0, 1, 2, 3].find((gi) => !state.nrSolved.includes(gi));
        if (unsolvedGroup !== undefined) {
          const g = puzzle.groups[unsolvedGroup];
          state.nrHint = 'Yksi ryhmistä on "' + g.title + '" (esimerkiksi sana ' + g.words[0] + ').';
          L.rerender();
        }
      });

      const revealBtn = document.createElement('button');
      revealBtn.type = 'button';
      revealBtn.className = 'btn btn-quiet';
      revealBtn.textContent = 'Näytä ratkaisu';
      revealBtn.addEventListener('click', () => {
        const solvedBefore = state.nrSolved.length;
        state.nrSolved = [0, 1, 2, 3];
        state.nrSelected = [];
        state.nrRevealed = true;
        state.nrFeedback = 'Ratkaisu näytetty. Ratkaistu itse ' + solvedBefore + '/4.';
        if (!state.nrRecorded) {
          state.nrRecorded = true;
          L.Storage.recordResult('neljan_ryhmat', {
            title: 'Neljän ryhmät: ' + puzzle.title,
            summary: 'Ratkaistu ' + solvedBefore + '/4',
            score: solvedBefore,
            maxScore: 4
          });
        }
        L.rerender();
      });

      actions.append(checkBtn, clearSelBtn, hintBtn, revealBtn);
    } else {
      const againBtn = document.createElement('button');
      againBtn.type = 'button';
      againBtn.className = 'btn btn-primary';
      againBtn.textContent = 'Seuraava tehtävä';
      againBtn.addEventListener('click', () => {
        initConnections(state.nrIndex + 1);
        L.rerender();
      });
      actions.appendChild(againBtn);
    }

    card.appendChild(actions);
    container.appendChild(card);
  }

  function renderProverbs(container) {
    const items = L.Data.PROVERBS_RIDDLES;
    const item = items[state.saIndex];
    const card = document.createElement('div');
    card.className = 'card';

    const topRow = document.createElement('div');
    topRow.className = 'view-header-row';
    topRow.innerHTML =
      '<div><span class="kicker">' + item.kind + ' · ' + (state.saIndex + 1) + '/' + items.length + '</span>' +
      '<h2>' + item.prompt + '</h2></div>';
    card.appendChild(topRow);

    const optList = document.createElement('div');
    optList.className = 'option-list';
    item.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.optionIndex = String(idx);
      if (state.saAnswered !== null) {
        btn.disabled = true;
        if (idx === item.correctIndex) btn.classList.add('is-correct');
        else if (idx === state.saAnswered) btn.classList.add('is-wrong');
      }
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        if (state.saAnswered !== null) return;
        state.saAnswered = idx;
        state.saSessionTotal += 1;
        const ok = idx === item.correctIndex;
        if (ok) state.saSessionRight += 1;
        L.Storage.recordResult('sananlaskut', {
          title: item.kind + ' (' + (state.saIndex + 1) + '/' + items.length + ')',
          summary: ok ? 'Oikein (1/1)' : 'Tarkistettu (0/1)',
          score: ok ? 1 : 0,
          maxScore: 1
        });
        L.rerender();
      });
      optList.appendChild(btn);
    });
    card.appendChild(optList);

    if (state.saShowHint && state.saAnswered === null) {
      const hb = document.createElement('div');
      hb.className = 'notice notice-warm';
      hb.id = 'proverb-hint';
      hb.textContent = 'Vihje: ' + item.hint;
      card.appendChild(hb);
    }

    if (state.saAnswered !== null) {
      const ok = state.saAnswered === item.correctIndex;
      const fb = document.createElement('div');
      fb.className = 'notice ' + (ok ? 'notice-accent' : '');
      fb.id = 'proverb-feedback';
      fb.textContent = (ok ? 'Oikein. ' : 'Oikea vastaus: "' + item.options[item.correctIndex] + '". ') + item.explanation;
      card.appendChild(fb);
    }

    const actions = document.createElement('div');
    actions.className = 'btn-row';
    if (state.saAnswered === null) {
      const hintBtn = document.createElement('button');
      hintBtn.type = 'button';
      hintBtn.className = 'btn btn-quiet';
      hintBtn.textContent = 'Vihje';
      hintBtn.addEventListener('click', () => {
        state.saShowHint = true;
        L.rerender();
      });
      actions.appendChild(hintBtn);
    }

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'btn btn-secondary';
    prevBtn.textContent = 'Edellinen';
    prevBtn.addEventListener('click', () => {
      state.saIndex = (state.saIndex - 1 + items.length) % items.length;
      state.saAnswered = null;
      state.saShowHint = false;
      L.rerender();
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn btn-primary';
    nextBtn.textContent = 'Seuraava kysymys';
    nextBtn.addEventListener('click', () => {
      state.saIndex = (state.saIndex + 1) % items.length;
      state.saAnswered = null;
      state.saShowHint = false;
      L.rerender();
    });

    actions.append(prevBtn, nextBtn);
    if (state.saSessionTotal > 0) {
      const summary = document.createElement('span');
      summary.className = 'muted small-text';
      summary.textContent = 'Tässä tuokiossa: ' + state.saSessionRight + '/' + state.saSessionTotal;
      actions.appendChild(summary);
    }
    card.appendChild(actions);
    container.appendChild(card);
  }

  function renderOrder(container) {
    const puzzles = L.Data.ORDER_PUZZLES;
    const puzzle = puzzles[state.jlIndex];
    const card = document.createElement('div');
    card.className = 'card';

    const topRow = document.createElement('div');
    topRow.className = 'view-header-row';
    topRow.innerHTML =
      '<div><span class="kicker">Järjestys ja logiikka · ' + (state.jlIndex + 1) + '/' + puzzles.length + '</span>' +
      '<h2>' + puzzle.title + '</h2>' +
      '<p class="muted small-text">' + puzzle.instruction + '</p></div>';

    const navBtns = document.createElement('div');
    navBtns.className = 'btn-row';
    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'btn btn-quiet btn-sm';
    prevBtn.textContent = 'Edellinen';
    prevBtn.addEventListener('click', () => { initOrderPuzzle(state.jlIndex - 1); L.rerender(); });
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn btn-quiet btn-sm';
    nextBtn.textContent = 'Seuraava tehtävä';
    nextBtn.addEventListener('click', () => { initOrderPuzzle(state.jlIndex + 1); L.rerender(); });
    navBtns.append(prevBtn, nextBtn);
    topRow.appendChild(navBtns);
    card.appendChild(topRow);

    const list = document.createElement('ol');
    list.className = 'order-list';
    list.id = 'order-list';

    state.jlOrder.forEach((item, idx) => {
      const li = document.createElement('li');
      const isRight = state.jlChecked && puzzle.items[idx].id === item.id;
      li.className = 'order-item' + (isRight ? ' is-correct-pos' : '');

      const num = document.createElement('span');
      num.className = 'order-item-num';
      num.textContent = (idx + 1) + '.';

      const lbl = document.createElement('span');
      lbl.className = 'order-item-label';
      lbl.textContent = item.label + (state.jlChecked ? ' (' + item.note + ')' : '');

      const ctrls = document.createElement('div');
      ctrls.className = 'order-item-controls';

      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'btn btn-secondary btn-sm';
      upBtn.textContent = 'Ylös';
      upBtn.setAttribute('aria-label', 'Siirrä ' + item.label + ' ylös');
      upBtn.disabled = idx === 0;
      upBtn.addEventListener('click', () => {
        const tmp = state.jlOrder[idx - 1];
        state.jlOrder[idx - 1] = state.jlOrder[idx];
        state.jlOrder[idx] = tmp;
        state.jlChecked = null;
        L.rerender();
      });

      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'btn btn-secondary btn-sm';
      downBtn.textContent = 'Alas';
      downBtn.setAttribute('aria-label', 'Siirrä ' + item.label + ' alas');
      downBtn.disabled = idx === state.jlOrder.length - 1;
      downBtn.addEventListener('click', () => {
        const tmp = state.jlOrder[idx + 1];
        state.jlOrder[idx + 1] = state.jlOrder[idx];
        state.jlOrder[idx] = tmp;
        state.jlChecked = null;
        L.rerender();
      });

      ctrls.append(upBtn, downBtn);
      li.append(num, lbl, ctrls);
      list.appendChild(li);
    });
    card.appendChild(list);

    if (state.jlShowHint) {
      const hb = document.createElement('div');
      hb.className = 'notice notice-warm';
      hb.textContent = 'Vihje: ' + puzzle.hint;
      card.appendChild(hb);
    }

    if (state.jlChecked !== null) {
      const fb = document.createElement('div');
      fb.className = 'notice ' + (state.jlChecked.correct === state.jlChecked.total ? 'notice-accent' : '');
      fb.id = 'order-feedback';
      fb.textContent = 'Ratkaistu ' + state.jlChecked.correct + '/' + state.jlChecked.total + '.';
      card.appendChild(fb);
    }

    const actions = document.createElement('div');
    actions.className = 'btn-row';

    const checkBtn = document.createElement('button');
    checkBtn.type = 'button';
    checkBtn.id = 'order-check-btn';
    checkBtn.className = 'btn btn-primary';
    checkBtn.textContent = 'Tarkista järjestys';
    checkBtn.addEventListener('click', () => {
      let correct = 0;
      state.jlOrder.forEach((item, idx) => {
        if (puzzle.items[idx].id === item.id) correct += 1;
      });
      state.jlChecked = { correct, total: puzzle.items.length };
      L.Storage.recordResult('jarjestys', {
        title: puzzle.title,
        summary: 'Ratkaistu ' + correct + '/' + puzzle.items.length,
        score: correct,
        maxScore: puzzle.items.length
      });
      L.rerender();
    });

    const hintBtn = document.createElement('button');
    hintBtn.type = 'button';
    hintBtn.className = 'btn btn-quiet';
    hintBtn.textContent = 'Vihje';
    hintBtn.addEventListener('click', () => {
      state.jlShowHint = true;
      L.rerender();
    });

    const showOrderBtn = document.createElement('button');
    showOrderBtn.type = 'button';
    showOrderBtn.className = 'btn btn-quiet';
    showOrderBtn.textContent = 'Näytä oikea järjestys';
    showOrderBtn.addEventListener('click', () => {
      state.jlOrder = puzzle.items.slice();
      state.jlChecked = { correct: puzzle.items.length, total: puzzle.items.length };
      L.rerender();
    });

    actions.append(checkBtn, hintBtn, showOrderBtn);
    card.appendChild(actions);
    container.appendChild(card);
  }

  L.Views.paattely = function renderPaattely(root, params) {
    if (params && params.tab) {
      state.tab = params.tab;
    }
    if (params && typeof params.puzzleIndex === 'number') {
      if (state.tab === 'neljan_ryhmat') initConnections(params.puzzleIndex);
      if (state.tab === 'jarjestys') initOrderPuzzle(params.puzzleIndex);
    }

    root.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'view-header';
    header.innerHTML =
      '<span class="kicker">Päättely ja sanat</span>' +
      '<h1>Sanapulmia ja logiikkaa</h1>' +
      '<p class="view-lead">Kolme rauhallista tehtävämuotoa ilman aikarajaa. Voit pyytää vihjeen milloin tahansa.</p>';
    root.appendChild(header);

    const tabs = document.createElement('div');
    tabs.className = 'subtabs';
    tabs.setAttribute('role', 'tablist');
    [
      { id: 'neljan_ryhmat', label: 'Neljän ryhmät' },
      { id: 'sananlaskut', label: 'Sananlaskut ja arvoitukset' },
      { id: 'jarjestys', label: 'Järjestys ja logiikka' }
    ].forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'subtab' + (state.tab === t.id ? ' active' : '');
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(state.tab === t.id));
      b.dataset.subtab = t.id;
      b.textContent = t.label;
      b.addEventListener('click', () => {
        state.tab = t.id;
        L.rerender();
      });
      tabs.appendChild(b);
    });
    root.appendChild(tabs);

    const body = document.createElement('div');
    if (state.tab === 'neljan_ryhmat') renderConnections(body);
    else if (state.tab === 'sananlaskut') renderProverbs(body);
    else renderOrder(body);
    root.appendChild(body);
  };
})();
