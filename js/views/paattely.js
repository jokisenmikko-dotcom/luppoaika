// Luppoaika v0.3 — Päättely ja sanat: tasovalikko ja tasojen tehtävät.
(function () {
  'use strict';
  const L = (window.Luppoaika = window.Luppoaika || {});
  L.Views = L.Views || {};
  const E = L.LevelEngine;

  const TABS = [
    { id: 'neljan_ryhmat', area: 'ryhmat', label: 'Neljän ryhmät' },
    { id: 'sananlaskut', area: 'sananlaskut', label: 'Sananlaskut ja arvoitukset' },
    { id: 'jarjestys', area: 'jarjestys', label: 'Järjestys ja logiikka' }
  ];

  const state = {
    tab: 'neljan_ryhmat',
    screen: 'picker', // 'picker' | 'level' | 'summary'
    level: null,
    index: 0,
    summary: null,
    item: null // tehtäväkohtainen tila
  };

  function area() { return E.TAB_TO_AREA[state.tab] || 'ryhmat'; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function button(cls, text, onClick, id) {
    const b = el('button', cls);
    b.type = 'button';
    if (id) b.id = id;
    b.textContent = text;
    if (onClick) b.addEventListener('click', onClick);
    return b;
  }
  function announce(msg) {
    const lr = document.getElementById('live-region');
    if (lr) lr.textContent = msg;
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function dots(n) {
    let s = '<span class="lvl-dots" role="img" aria-label="Vaikeustaso ' + n + '/5">';
    for (let i = 1; i <= 5; i++) s += '<span class="lvl-dot' + (i <= n ? ' on' : '') + '" aria-hidden="true"></span>';
    return s + '</span>';
  }
  function starsText(n) {
    let s = '';
    for (let i = 1; i <= 3; i++) s += i <= n ? '★' : '☆';
    return s;
  }
  function fmtTime(sec) {
    if (sec == null) return '';
    const m = Math.floor(sec / 60), s = sec % 60;
    return m > 0 ? m + ' min ' + s + ' s' : s + ' s';
  }

  // ---------- Tasovalikko ----------
  function renderPicker(body) {
    const a = area();
    const info = E.AREAS[a];
    const ov = E.getAreaOverview(a);
    const rec = E.recommendedLevel(a);
    const recInfo = ov.find((x) => x.level === rec);
    const doneCount = ov.filter((x) => x.status === 'completed').length;

    const card = el('section', 'card lvl-picker');
    card.setAttribute('aria-labelledby', 'lvl-picker-title');
    const head = el('div', 'lvl-picker-head');
    head.innerHTML =
      '<div><h2 id="lvl-picker-title">' + esc(info.label) + ' · tasot</h2>' +
      '<p class="muted small-text">' + ov.length + ' tasoa, vaikeus kasvaa taso kerrallaan. Kaikki tasot ovat avoinna, mutta suosittelemme etenemään järjestyksessä. ' +
      'Suoritettu ' + doneCount + '/' + ov.length + ' tasoa.</p></div>';
    const cont = button('btn btn-primary lvl-continue', recInfo && recInfo.status === 'in_progress' ? 'Jatka tasolta ' + rec : (doneCount === ov.length ? 'Pelaa uudelleen tasolta ' + rec : 'Aloita tasolta ' + rec), () => openLevel(rec, false), 'lvl-continue');
    cont.setAttribute('aria-label', cont.textContent + (recInfo ? ': ' + recInfo.title : ''));
    head.appendChild(cont);
    card.appendChild(head);

    const grid = el('div', 'lvl-grid');
    grid.setAttribute('role', 'list');
    ov.forEach((x) => {
      const tile = button('lvl-tile lvl-' + x.status + (x.level === rec ? ' lvl-recommended' : ''));
      tile.setAttribute('role', 'listitem');
      tile.dataset.level = String(x.level);
      tile.dataset.area = a;
      const statusTxt = x.status === 'completed'
        ? '✓ Suoritettu · ' + starsText(x.stars) + ' · ' + x.bestCorrect + '/' + x.total
        : x.status === 'in_progress' ? '◐ Kesken · ' + x.done + '/' + x.total : '○ Ei aloitettu';
      tile.innerHTML =
        '<span class="lvl-tile-top"><span class="lvl-num">Taso ' + x.level + '</span>' + dots(x.difficulty) + '</span>' +
        '<span class="lvl-title">' + esc(x.title) + '</span>' +
        '<span class="lvl-status">' + statusTxt + '</span>' + (x.level === rec ? '<span class="lvl-rec-badge">Suositus</span>' : '') + '';
      tile.setAttribute('aria-label', 'Taso ' + x.level + ': ' + x.title + '. Vaikeus ' + x.difficulty + '/5. ' + statusTxt.replace(/[✓◐○★☆]/g, '').trim());
      tile.addEventListener('click', () => openLevel(x.level, false));
      grid.appendChild(tile);
    });
    card.appendChild(grid);
    const legend = el('p', 'muted small-text lvl-legend', 'Merkinnät: ○ ei aloitettu · ◐ kesken · ✓ suoritettu. Tähdet: ★★★ vähintään 90 % oikein, ★★ vähintään 60 %, ★ suoritettu. Pisteet osoittavat vaikeuden (1–5).');
    card.appendChild(legend);
    body.appendChild(card);
  }

  function openLevel(level, restart) {
    const a = area();
    const lv = E.getLevel(a, level);
    if (!lv) return;
    const rec = E.startLevel(a, lv.level, restart);
    state.level = lv.level;
    state.summary = null;
    if (restart) {
      state.index = 0;
    } else {
      // jatka ensimmäisestä vastaamattomasta tehtävästä
      const answers = rec.answers || {};
      let idx = lv.items.findIndex((it) => !(answers[it.id] && answers[it.id].done));
      if (idx < 0) idx = 0;
      if (rec.status === 'completed' && idx === 0 && lv.items.every((it) => answers[it.id] && answers[it.id].done)) {
        // suoritettu taso avataan alusta uudelleen, mutta aiempi tulos säilyy parhaana
        E.startLevel(a, lv.level, true);
      }
      state.index = idx;
    }
    state.screen = 'level';
    state.item = null;
    L.rerender();
    window.scrollTo({ top: 0 });
  }

  function toPicker() {
    state.screen = 'picker';
    state.item = null;
    removeSticky();
    L.rerender();
    window.scrollTo({ top: 0 });
  }

  // Pienennä pitkien sanojen fonttia, kunnes sana mahtuu laattaaansa (myös suurella tekstikoolla).
  const measureCtx = document.createElement('canvas').getContext('2d');
  function fitWords(grid) {
    if (!measureCtx) return;
    grid.querySelectorAll('.lvl-word').forEach((b) => {
      b.style.fontSize = '';
      const cs = getComputedStyle(b);
      let size = parseFloat(cs.fontSize);
      const avail = b.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 2;
      if (!(avail > 0)) return;
      const font = (px) => cs.fontStyle + ' ' + cs.fontWeight + ' ' + px + 'px ' + cs.fontFamily;
      measureCtx.font = font(size);
      let guard = 0;
      while (measureCtx.measureText(b.textContent).width > avail && size > 8 && guard++ < 30) {
        size -= 0.5;
        measureCtx.font = font(size);
      }
      if (guard > 0) b.style.fontSize = size + 'px';
    });
  }

  // ---------- Tehtäväkohtainen tila ----------
  function currentLevel() { return E.getLevel(area(), state.level); }

  function initItem() {
    const lv = currentLevel();
    const it = lv.items[state.index];
    const s = { id: it.id, type: it.type, showHint: false, answered: false, correct: false, focusNext: false };
    if (it.type === 'groups') {
      const all = [];
      it.groups.forEach((g, gi) => g.words.forEach((w) => all.push({ word: w, groupIndex: gi })));
      s.words = shuffle(all);
      s.solved = [];
      s.selected = [];
      s.mistakes = 0;
      s.feedback = '';
      s.hint = '';
      s.revealed = false;
      s.locked = false;
    } else if (it.type === 'order') {
      let sh = shuffle(it.items);
      let guard = 0;
      while (sh.every((x, i) => x.id === it.items[i].id) && guard++ < 10) sh = shuffle(it.items);
      if (sh.every((x, i) => x.id === it.items[i].id)) sh = sh.slice().reverse();
      s.order = sh;
      s.checked = null;
      s.revealed = false;
      s.tries = 0;
    } else {
      s.choice = null;
    }
    // jos tehtävään on jo vastattu aiemmin (jatkettaessa), näytetään se valmiina
    const prev = E.getAnswers(area(), lv.level)[it.id];
    if (prev && prev.done) {
      s.answered = true;
      s.correct = Boolean(prev.correct);
      s.previouslyDone = true;
      if (it.type === 'groups') { s.solved = [0, 1, 2, 3]; s.revealed = !prev.correct; s.feedback = prev.correct ? 'Ratkaistu 4/4.' : 'Ratkaisu näytetty aiemmin.'; }
      if (it.type === 'order') { s.order = it.items.slice(); s.checked = { correct: prev.correct ? it.items.length : 0, total: it.items.length }; }
      if (it.type !== 'groups' && it.type !== 'order') s.choice = prev.correct ? it.correctIndex : -1;
    }
    state.item = s;
  }

  function finishItem(correct, detail) {
    const s = state.item;
    if (s.answered) return;
    s.answered = true;
    s.correct = Boolean(correct);
    s.focusNext = true;
    const lv = currentLevel();
    E.recordAnswer(area(), lv.level, s.id, s.correct, detail);
    E.setIndex(area(), lv.level, state.index);
  }

  // ---------- Tehtävänäkymä ----------
  function renderLevel(body) {
    const a = area();
    const lv = currentLevel();
    if (!lv) { state.screen = 'picker'; return renderPicker(body); }
    if (state.index >= lv.items.length) state.index = lv.items.length - 1;
    if (!state.item || state.item.id !== lv.items[state.index].id) initItem();
    const it = lv.items[state.index];
    const total = lv.items.length;

    const card = el('section', 'card lvl-play');
    const top = el('div', 'lvl-play-top');
    const back = button('btn btn-quiet btn-sm', '← Tasovalikkoon', toPicker, 'lvl-back');
    top.appendChild(back);
    top.appendChild(el('div', 'lvl-play-title', '<span class="kicker">' + esc(E.AREAS[a].label) + ' · Taso ' + lv.level + '</span><h2>' + esc(lv.title) + '</h2>'));
    card.appendChild(top);

    const pct = Math.round(((state.index + (state.item.answered ? 1 : 0)) / total) * 100);
    const prog = el('div', 'lvl-progress');
    prog.innerHTML = '<div class="lvl-progress-label" id="lvl-progress-label">Tehtävä ' + (state.index + 1) + '/' + total + '</div>' +
      '<div class="lvl-progress-track" role="progressbar" aria-labelledby="lvl-progress-label" aria-valuemin="1" aria-valuemax="' + total + '" aria-valuenow="' + (state.index + 1) + '"><div class="lvl-progress-fill" style="width:' + pct + '%"></div></div>';
    card.appendChild(prog);

    if (state.index === 0 && lv.intro && !state.item.answered) card.appendChild(el('p', 'lvl-intro', esc(lv.intro)));

    if (it.type === 'groups') renderGroups(card, it);
    else if (it.type === 'order') renderOrder(card, it);
    else renderChoice(card, it);

    body.appendChild(card);
    document.body.classList.toggle('lvl-has-sticky', state.item.answered);
    if (state.item.answered) showSticky(lv);
    else removeSticky();
    buildBottomBar(card, lv);
  }

  // v0.4: alapalkki kortin sisällä. Ennen vastausta toimintopainikkeet, vastauksen jälkeen Seuraava.
  function buildBottomBar(card, lv) {
    const s = state.item;
    const bar = el('div', 'lvl-bottom');
    bar.id = 'lvl-bottom';
    const actions = card.querySelector('.lvl-actions');
    if (actions && !s.answered) {
      actions.classList.add('lvl-bottom-actions');
      bar.appendChild(actions);
    }
    if (!s.answered && s.type !== 'groups' && s.type !== 'order') {
      // monivalinta: vihjenappi alapalkkiin
      const hb = card.querySelector('#lvl-hint-btn');
      if (hb) {
        const row = hb.parentElement;
        const wrap = el('div', 'btn-row lvl-actions lvl-bottom-actions');
        wrap.appendChild(hb);
        bar.appendChild(wrap);
        if (row && row.classList.contains('btn-row')) row.remove();
      }
    }
    const nb = document.getElementById('lvl-next-bar');
    if (nb && s.answered) {
      nb.classList.add('lvl-next-inline');
      bar.appendChild(nb);
    }
    // palaute ja vihjeet omaan vieritettävään laatikkoon
    const fb = el('div', 'lvl-feedback');
    fb.id = 'lvl-feedback';
    card.querySelectorAll('.notice').forEach((n) => fb.appendChild(n));
    if (fb.childNodes.length) {
      bar.insertBefore(fb, bar.firstChild);
    }
    if (!bar.childNodes.length) bar.classList.add('is-empty');
    card.appendChild(bar);
    card.classList.add('lvl-type-' + s.type);
  }

  function hintBlock(text, id) {
    const hb = el('div', 'notice notice-warm');
    if (id) hb.id = id;
    hb.textContent = 'Vihje: ' + text;
    return hb;
  }

  // --- Monivalinta (sananlaskut, arvoitukset, logiikka) ---
  function renderChoice(card, it) {
    const s = state.item;
    const head = el('div', 'lvl-question');
    head.innerHTML = '<span class="kicker">' + esc(it.type === 'logic' ? (it.title || 'Logiikka') : it.kind) + '</span>' +
      (it.type === 'logic' && it.title ? '' : '') +
      '<h3 class="lvl-prompt">' + esc(it.prompt) + '</h3>';
    card.appendChild(head);

    const list = el('div', 'option-list');
    list.setAttribute('role', 'group');
    list.setAttribute('aria-label', 'Vastausvaihtoehdot');
    it.options.forEach((opt, idx) => {
      const b = button('option-btn lvl-option');
      b.dataset.optionIndex = String(idx);
      b.innerHTML = '<span class="lvl-option-letter" aria-hidden="true">' + 'ABCD'.charAt(idx) + '</span><span>' + esc(opt) + '</span>';
      if (s.answered) {
        b.disabled = true;
        if (idx === it.correctIndex) { b.classList.add('is-correct'); b.setAttribute('aria-label', opt + ' (oikea vastaus)'); }
        else if (idx === s.choice) { b.classList.add('is-wrong'); b.setAttribute('aria-label', opt + ' (valitsemasi, väärin)'); }
      }
      b.addEventListener('click', () => {
        if (s.answered) return;
        s.choice = idx;
        const ok = idx === it.correctIndex;
        finishItem(ok);
        L.Storage.recordResult(E.AREAS[area()].resultKey, {
          title: (it.kind || 'Kysymys') + ': taso ' + state.level + ', tehtävä ' + (state.index + 1),
          summary: ok ? 'Oikein (1/1)' : 'Tarkistettu (0/1)', score: ok ? 1 : 0, maxScore: 1
        });
        announce(ok ? 'Oikein.' : 'Väärä vastaus.');
        L.rerender();
      });
      list.appendChild(b);
    });
    card.appendChild(list);

    if (s.showHint && !s.answered && it.hint) card.appendChild(hintBlock(it.hint, 'proverb-hint'));
    if (s.answered) {
      const ok = s.correct;
      const fb = el('div', 'notice lvl-explain ' + (ok ? 'notice-accent' : ''));
      fb.id = 'proverb-feedback';
      fb.setAttribute('role', 'status');
      fb.innerHTML = '<strong>' + (ok ? 'Oikein. ' : (s.choice === -1 ? 'Aiemmin ohitettu tai väärin. ' : 'Ei aivan. ') + 'Oikea vastaus: "' + esc(it.options[it.correctIndex]) + '". ') + '</strong>' + esc(it.explanation || '') + (it.origin ? '<span class="lvl-origin" id="proverb-origin">Lähde: ' + esc(it.origin) + '</span>' : '');
      card.appendChild(fb);
    } else if (!s.showHint && it.hint) {
      const row = el('div', 'btn-row');
      row.appendChild(button('btn btn-quiet', 'Näytä vihje', () => { s.showHint = true; L.rerender(); }, 'lvl-hint-btn'));
      card.appendChild(row);
    }
  }

  // --- Järjestys ---
  function renderOrder(card, it) {
    const s = state.item;
    card.appendChild(el('div', 'lvl-question', '<span class="kicker">Järjestä</span><h3 class="lvl-prompt">' + esc(it.title) + '</h3><p class="muted">' + esc(it.instruction) + '</p>'));
    const locked = s.answered;
    const list = el('ol', 'order-list');
    list.id = 'order-list';
    s.order.forEach((item, idx) => {
      const li = el('li', 'order-item');
      const isRight = s.checked && it.items[idx] && it.items[idx].id === item.id;
      if (s.checked) li.classList.add(isRight ? 'is-correct-pos' : 'is-wrong-pos');
      li.appendChild(el('span', 'order-item-num', (idx + 1) + '.'));
      li.appendChild(el('span', 'order-item-label', esc(item.label) + (s.checked && item.note ? ' <span class="muted">(' + esc(item.note) + ')</span>' : '')));
      const ctrls = el('div', 'order-item-controls');
      const up = button('btn btn-secondary lvl-move', '↑', () => move(idx, -1));
      up.setAttribute('aria-label', 'Siirrä ' + item.label + ' ylös');
      up.disabled = idx === 0 || locked;
      const down = button('btn btn-secondary lvl-move', '↓', () => move(idx, 1));
      down.setAttribute('aria-label', 'Siirrä ' + item.label + ' alas');
      down.disabled = idx === s.order.length - 1 || locked;
      if (!locked) {
        // säilytä vanhat tekstit saavutettavuuden lisäksi
        up.title = 'Ylös'; down.title = 'Alas';
      }
      ctrls.append(up, down);
      li.appendChild(ctrls);
      list.appendChild(li);
    });
    card.appendChild(list);

    if (s.showHint && !s.answered && it.hint) card.appendChild(hintBlock(it.hint));

    if (s.checked && !s.answered) {
      const fb = el('div', 'notice');
      fb.id = 'order-feedback';
      fb.setAttribute('role', 'status');
      fb.textContent = 'Ratkaistu ' + s.checked.correct + '/' + s.checked.total + ' — oikealla paikalla ' + s.checked.correct + '/' + s.checked.total + '. Voit vielä siirtää kohtia ja tarkistaa uudelleen, tai katsoa oikean järjestyksen.';
      card.appendChild(fb);
    }
    if (s.answered) {
      const fb = el('div', 'notice lvl-explain ' + (s.correct ? 'notice-accent' : ''));
      fb.id = 'order-feedback';
      fb.setAttribute('role', 'status');
      const head = s.revealed ? 'Oikea järjestys näytetty. ' : (s.correct ? 'Oikein, kaikki oikeassa järjestyksessä. ' : 'Järjestys ei ollut vielä oikein. ');
      fb.innerHTML = '<strong>' + head + '</strong>' + esc(it.explanation || ('Oikea järjestys: ' + it.items.map((x) => x.label).join(', ') + '.'));
      card.appendChild(fb);
    }

    if (!s.answered) {
      const actions = el('div', 'btn-row lvl-actions');
      actions.appendChild(button('btn btn-primary', 'Tarkista järjestys', () => {
        let correct = 0;
        s.order.forEach((item, idx) => { if (it.items[idx].id === item.id) correct += 1; });
        s.tries += 1;
        s.checked = { correct, total: it.items.length };
        if (correct === it.items.length) {
          finishItem(true);
          L.Storage.recordResult('jarjestys', { title: it.title + ' (taso ' + state.level + ')', summary: 'Ratkaistu ' + correct + '/' + it.items.length, score: correct, maxScore: it.items.length });
        }
        announce('Oikealla paikalla ' + correct + '/' + it.items.length + '.');
        L.rerender();
      }, 'order-check-btn'));
      if (it.hint && !s.showHint) actions.appendChild(button('btn btn-quiet', 'Näytä vihje', () => { s.showHint = true; L.rerender(); }, 'lvl-hint-btn'));
      if (s.checked) {
        actions.appendChild(button('btn btn-secondary', 'Näytä oikea järjestys ja jatka', () => {
          const correct = s.checked.correct;
          s.order = it.items.slice();
          s.revealed = true;
          s.checked = { correct, total: it.items.length };
          finishItem(false);
          L.Storage.recordResult('jarjestys', { title: it.title + ' (taso ' + state.level + ')', summary: 'Ratkaistu ' + correct + '/' + it.items.length, score: correct, maxScore: it.items.length });
          L.rerender();
        }, 'order-reveal-btn'));
      }
      card.appendChild(actions);
    }
  }

  function move(idx, dir) {
    const s = state.item;
    const j = idx + dir;
    if (j < 0 || j >= s.order.length) return;
    [s.order[idx], s.order[j]] = [s.order[j], s.order[idx]];
    s.checked = null;
    L.rerender();
    const items = document.querySelectorAll('#order-list .order-item');
    const target = items[j] && items[j].querySelectorAll('.lvl-move')[dir < 0 ? 0 : 1];
    if (target && !target.disabled) target.focus();
    else if (items[j]) { const other = items[j].querySelector('.lvl-move:not(:disabled)'); if (other) other.focus(); }
  }

  // --- Neljän ryhmät ---
  const MAX_MISTAKES = 4;
  function renderGroups(card, it) {
    const s = state.item;
    card.appendChild(el('div', 'lvl-question', '<span class="kicker">Neljän ryhmät</span><h3 class="lvl-prompt">' + esc(it.title) + '</h3>' +
      '<p class="muted small-text">Valitse neljä sanaa, joilla on yhteinen tekijä, ja paina Lähetä. Vääriä arvauksia jäljellä: ' + Math.max(0, MAX_MISTAKES - s.mistakes) + '/' + MAX_MISTAKES + '.</p>'));

    if (s.solved.length) {
      const solvedList = el('div', 'connections-solved-list');
      s.solved.forEach((gi) => {
        const g = it.groups[gi];
        const band = el('div', 'connections-solved-band band-' + (typeof g.taso === 'number' ? Math.max(0, Math.min(3, g.taso)) : gi));
        band.innerHTML = '<div class="connections-band-title">' + esc(g.title) + '</div><div class="connections-band-words">' + g.words.map(esc).join(' · ') + '</div>' +
          (s.answered && g.explain ? '<div class="connections-band-explain">' + esc(g.explain) + '</div>' : '');
        solvedList.appendChild(band);
      });
      card.appendChild(solvedList);
    }

    const remaining = s.words.filter((w) => !s.solved.includes(w.groupIndex));
    if (remaining.length && !s.locked) {
      const grid = el('div', 'connections-grid lvl-groups-grid');
      grid.id = 'connections-grid';
      grid.setAttribute('role', 'group');
      grid.setAttribute('aria-label', 'Sanaruudukko');
      remaining.forEach((w) => {
        const b = button('word-tile lvl-word');
        const sel = s.selected.includes(w.word);
        if (sel) b.classList.add('selected');
        b.setAttribute('aria-pressed', String(sel));
        b.dataset.word = w.word;
        b.textContent = w.word;
        const len = w.word.length;
        b.dataset.len = len >= 14 ? 'xl' : len >= 10 ? 'l' : 'm';
        b.addEventListener('click', () => {
          if (s.selected.includes(w.word)) s.selected = s.selected.filter((x) => x !== w.word);
          else if (s.selected.length < 4) s.selected = s.selected.concat(w.word);
          s.feedback = '';
          L.rerender();
          const again = document.querySelector('[data-word="' + CSS.escape(w.word) + '"]');
          if (again) again.focus({ preventScroll: true });
        });
        grid.appendChild(b);
      });
      card.appendChild(grid);
    }

    if (s.feedback) {
      const fb = el('div', 'notice' + (s.answered && s.correct ? ' notice-accent' : ''));
      fb.id = 'connections-feedback';
      fb.setAttribute('role', 'status');
      fb.textContent = s.feedback;
      card.appendChild(fb);
    }
    if (s.hint && !s.answered) {
      const hb = el('div', 'notice notice-warm');
      hb.id = 'connections-hint';
      hb.textContent = 'Vihje: ' + s.hint;
      card.appendChild(hb);
    }
    if (s.answered) {
      const ex = it.groups.filter((g) => g.explain);
      if (ex.length && s.solved.length < 4) { /* selitteet näkyvät kaistoissa */ }
      const fb = el('div', 'notice lvl-explain ' + (s.correct ? 'notice-accent' : ''));
      fb.setAttribute('role', 'status');
      fb.innerHTML = '<strong>' + (s.correct ? 'Hienoa, kaikki ryhmät löytyivät. ' : 'Ratkaisu: ') + '</strong>' +
        it.groups.map((g) => esc(g.title) + ': ' + g.words.map(esc).join(', ') + (g.explain ? ' — ' + esc(g.explain) : '')).join('<br>');
      card.appendChild(fb);
    }

    if (!s.answered) {
      const actions = el('div', 'btn-row lvl-actions lvl-groups-actions');
      if (!s.locked) {
        const send = button('btn btn-primary', 'Lähetä (' + s.selected.length + '/4)', () => submitGroups(it), 'connections-check');
        send.disabled = s.selected.length !== 4;
        const shuffleBtn = button('btn btn-secondary', 'Sekoita', () => { s.words = shuffle(s.words); L.rerender(); }, 'connections-shuffle');
        const clear = button('btn btn-secondary', 'Poista valinnat', () => { s.selected = []; s.feedback = ''; L.rerender(); }, 'connections-clear');
        clear.disabled = !s.selected.length;
        actions.append(send, shuffleBtn, clear);
        actions.appendChild(button('btn btn-quiet', 'Näytä vihje', () => {
          const gi = [0, 1, 2, 3].find((g) => !s.solved.includes(g));
          if (gi !== undefined) {
            const g = it.groups[gi];
            s.hint = 'Yksi ryhmistä on "' + g.title + '" (esimerkiksi sana ' + g.words[0] + ').';
          }
          L.rerender();
        }, 'connections-hint-btn'));
      }
      if (s.locked || s.mistakes > 0) {
        actions.appendChild(button('btn btn-quiet', 'Näytä ratkaisu', () => revealGroups(it), 'connections-reveal'));
      }
      card.appendChild(actions);
    }
  }

  function submitGroups(it) {
    const s = state.item;
    const sel = s.words.filter((w) => s.selected.includes(w.word));
    const counts = {};
    sel.forEach((o) => { counts[o.groupIndex] = (counts[o.groupIndex] || 0) + 1; });
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const topGroup = Number(entries[0][0]);
    const topCount = entries[0][1];
    if (topCount === 4) {
      s.solved.push(topGroup);
      s.selected = [];
      s.hint = '';
      if (s.solved.length === 4) {
        s.feedback = 'Ratkaistu 4/4 (' + s.mistakes + ' väärää arvausta).';
        finishItem(true, { mistakes: s.mistakes });
        L.Storage.recordResult('neljan_ryhmat', { title: 'Neljän ryhmät: ' + it.title + ' (taso ' + state.level + ')', summary: 'Ratkaistu 4/4 (' + s.mistakes + ' väärää arvausta)', score: 4, maxScore: 4 });
      } else {
        s.feedback = 'Ryhmä löytyi: ' + it.groups[topGroup].title + '. Ratkaistu ' + s.solved.length + '/4.';
      }
    } else {
      s.mistakes += 1;
      const left = MAX_MISTAKES - s.mistakes;
      const base = topCount === 3 ? 'Yksi sana on väärä. ' : 'Ei muodosta ryhmää. ';
      if (left <= 0) {
        s.locked = true;
        s.selected = [];
        s.feedback = base + 'Arvaukset loppuivat tällä kertaa. Ei hätää — voit katsoa ratkaisun ja jatkaa seuraavaan tehtävään.';
      } else {
        s.feedback = base + 'Vääriä arvauksia jäljellä: ' + left + '.';
      }
    }
    announce(s.feedback);
    L.rerender();
  }

  function revealGroups(it) {
    const s = state.item;
    const before = s.solved.length;
    s.solved = [0, 1, 2, 3];
    s.selected = [];
    s.revealed = true;
    s.feedback = 'Ratkaisu näytetty. Löysit itse ' + before + '/4 ryhmää.';
    finishItem(false, { mistakes: s.mistakes, solvedBefore: before });
    L.Storage.recordResult('neljan_ryhmat', { title: 'Neljän ryhmät: ' + it.title + ' (taso ' + state.level + ')', summary: 'Ratkaistu ' + before + '/4', score: before, maxScore: 4 });
    L.rerender();
  }

  // --- Irrallinen Seuraava-painike ---
  function removeSticky() {
    const old = document.getElementById('lvl-next-bar');
    if (old) old.remove();
    document.body.classList.remove('lvl-has-sticky');
  }

  function goNext() {
    const lv = currentLevel();
    if (!lv) return;
    if (state.index + 1 < lv.items.length) {
      state.index += 1;
      E.setIndex(area(), lv.level, state.index);
      state.item = null;
      removeSticky();
      L.rerender();
      window.scrollTo({ top: 0 });
      const h = document.querySelector('.lvl-play h2');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    } else {
      state.summary = E.completeLevel(area(), lv.level);
      state.screen = 'summary';
      state.item = null;
      removeSticky();
      L.rerender();
      window.scrollTo({ top: 0 });
    }
  }

  function showSticky(lv) {
    removeSticky();
    document.body.classList.add('lvl-has-sticky');
    const last = state.index + 1 >= lv.items.length;
    const bar = el('div', 'lvl-next-bar');
    bar.id = 'lvl-next-bar';
    const b = button('btn btn-primary lvl-next-btn', last ? 'Näytä yhteenveto →' : 'Seuraava tehtävä →', goNext, 'lvl-next-btn');
    b.setAttribute('aria-label', (last ? 'Näytä tason yhteenveto' : 'Seuraava tehtävä') + ' (Enter)');
    bar.appendChild(b);
    document.body.appendChild(bar);
    if (state.item && state.item.focusNext) {
      state.item.focusNext = false;
      setTimeout(() => { try { b.focus({ preventScroll: true }); } catch (_) { b.focus(); } }, 0);
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
    const bar = document.getElementById('lvl-next-bar');
    if (!bar || state.screen !== 'level') return;
    const t = e.target;
    const tag = t && t.tagName;
    const onNext = t && t.id === 'lvl-next-btn';
    if (!onNext && (tag === 'BUTTON' || tag === 'A' || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT')) return;
    e.preventDefault();
    goNext();
  });

  // ---------- Yhteenveto ----------
  function renderSummary(body) {
    const a = area();
    const lv = currentLevel();
    const sum = state.summary || { correct: 0, total: lv ? lv.items.length : 0, stars: 0 };
    const card = el('section', 'card lvl-summary');
    card.id = 'lvl-summary';
    const nxt = E.nextLevelNumber(a, state.level);
    card.innerHTML =
      '<span class="kicker">' + esc(E.AREAS[a].label) + '</span>' +
      '<h2>Taso ' + state.level + ' suoritettu</h2>' +
      '<p class="lvl-summary-title">' + esc(lv ? lv.title : '') + '</p>' +
      '<p class="lvl-summary-score" id="lvl-summary-score">Oikein ' + sum.correct + '/' + sum.total + ' <span class="lvl-stars" aria-label="' + sum.stars + ' tähteä kolmesta">' + starsText(sum.stars) + '</span></p>' +
      (sum.seconds != null && sum.seconds >= 5 ? '<p class="muted small-text">Aikaa kului noin ' + fmtTime(sum.seconds) + '.</p>' : '') +
      '<p class="muted">' + (sum.correct === sum.total ? 'Kaikki oikein — hienoa päättelyä!' : 'Hyvä suoritus. Voit halutessasi kokeilla tasoa uudelleen.') + '</p>';
    const row = el('div', 'btn-row lvl-summary-actions');
    if (nxt) row.appendChild(button('btn btn-primary lvl-summary-next', 'Seuraava taso →', () => openLevel(nxt, false), 'lvl-summary-next'));
    row.appendChild(button('btn btn-secondary', 'Uudelleen', () => openLevel(state.level, true), 'lvl-retry'));
    row.appendChild(button('btn btn-secondary', 'Tasovalikkoon', toPicker, 'lvl-to-picker'));
    card.appendChild(row);
    body.appendChild(card);
    const f = card.querySelector('#lvl-summary-next') || card.querySelector('#lvl-to-picker');
    if (f) setTimeout(() => f.focus({ preventScroll: true }), 0);
  }

  L.Views.paattely = function renderPaattely(root, params) {
    if (params && params.tab && E.TAB_TO_AREA[params.tab]) {
      if (params.tab !== state.tab) { state.screen = 'picker'; state.item = null; }
      state.tab = params.tab;
    }
    if (params && typeof params.level === 'number') {
      state.level = params.level;
      state.screen = 'level';
    }
    root.innerHTML = '';
    removeSticky();
    root.dataset.screen = state.screen;

    const header = el('div', 'view-header');
    header.innerHTML =
      '<span class="kicker">Päättely ja sanat</span>' +
      '<h1>Sanapulmia ja logiikkaa</h1>' +
      '<p class="view-lead">Kolme tehtävämuotoa, jokaisessa tasoja rauhallisesti vaikeutuen. Ei aikarajaa, ja vihjeen saa halutessaan.</p>';
    root.appendChild(header);

    const tabs = el('div', 'subtabs');
    tabs.setAttribute('role', 'tablist');
    TABS.forEach((t) => {
      const b = button('subtab' + (state.tab === t.id ? ' active' : ''), t.label, () => {
        if (state.tab !== t.id) { state.screen = 'picker'; state.item = null; }
        state.tab = t.id;
        L.rerender();
      });
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(state.tab === t.id));
      b.dataset.subtab = t.id;
      tabs.appendChild(b);
    });
    root.appendChild(tabs);

    const body = el('div', 'lvl-body');
    if (state.screen === 'level') renderLevel(body);
    else if (state.screen === 'summary') renderSummary(body);
    else renderPicker(body);
    root.appendChild(body);
    const gw = root.querySelector('.lvl-groups-grid');
    if (gw) fitWords(gw);
  };

  // Testejä ja muita näkymiä varten
  L.PaattelyNav = {
    openLevel: (tab, level) => { state.tab = tab; openLevel(level, false); },
    showPicker: (tab) => { if (tab) state.tab = tab; toPicker(); },
    fitWords,
    state
  };
})();
