(function () {
  const L = (window.Luppoaika = window.Luppoaika || {});
  L.Views = L.Views || {};

  const INKS = [
    { name: 'Musta', hex: '#1f2321' },
    { name: 'Grafiitti', hex: '#5b615d' },
    { name: 'Tummansininen', hex: '#27415c' },
    { name: 'Metsänvihreä', hex: '#274c48' },
    { name: 'Punaruskea', hex: '#994e32' },
    { name: 'Okra', hex: '#a87a2a' }
  ];

  const WIDTHS = [
    { label: 'Ohut', size: 2.5 },
    { label: 'Keskipaksu', size: 5.5 },
    { label: 'Paksu', size: 11 }
  ];

  const state = {
    mode: 'paiva', // 'paiva' | 'muoto' | 'muisti' | 'toinen'
    promptIndex: 0,
    shapeIndex: 0,
    memoryIndex: 0,
    nonDomIndex: 0,
    color: INKS[0].hex,
    width: WIDTHS[1].size,
    eraser: false,
    timerOn: false,
    timerSeconds: 120,
    timerDone: false,
    timerInterval: null,
    memoryPhase: 'ready', // 'ready' | 'viewing' | 'hidden'
    memorySeconds: 20,
    memoryInterval: null,
    statusMsg: ''
  };

  let undoStack = [];
  let currentCanvas = null;

  function clearTimers() {
    if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; }
    if (state.memoryInterval) { clearInterval(state.memoryInterval); state.memoryInterval = null; }
  }

  function currentPromptTitle() {
    const D = L.Data;
    if (state.mode === 'paiva') return D.DRAWING_PROMPTS[state.promptIndex % D.DRAWING_PROMPTS.length];
    if (state.mode === 'muoto') return 'Jatka muotoa: ' + D.STARTER_SHAPES[state.shapeIndex % D.STARTER_SHAPES.length].title;
    if (state.mode === 'muisti') return '20 s muistipiirros: ' + D.MEMORY_PATTERNS[state.memoryIndex % D.MEMORY_PATTERNS.length].title;
    return D.NON_DOMINANT_PROMPTS[state.nonDomIndex % D.NON_DOMINANT_PROMPTS.length];
  }

  function currentModeLabel() {
    if (state.mode === 'paiva') return 'Päivän aihe';
    if (state.mode === 'muoto') return 'Jatka muotoa';
    if (state.mode === 'muisti') return '20 s muistipiirros';
    return 'Toisen käden haaste';
  }

  function fillPaper(ctx, w, h) {
    ctx.save();
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  function pushUndo(canvas) {
    try {
      undoStack.push(canvas.toDataURL('image/png'));
      if (undoStack.length > 20) undoStack.shift();
    } catch (_) {}
  }

  function setupCanvas(canvas) {
    currentCanvas = canvas;
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(200, Math.round(rect.width || 720));
    const cssH = Math.max(120, Math.round(rect.height || 400));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    fillPaper(ctx, cssW, cssH);

    if (state.mode === 'muoto') {
      const shape = L.Data.STARTER_SHAPES[state.shapeIndex % L.Data.STARTER_SHAPES.length];
      shape.draw(ctx, cssW, cssH);
    }

    undoStack = [];
    pushUndo(canvas);

    let drawing = false;
    let lastX = 0;
    let lastY = 0;

    function getPos(e) {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      e.preventDefault();
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
      drawing = true;
      const pos = getPos(e);
      lastX = pos.x;
      lastY = pos.y;

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = state.eraser ? '#fffdf8' : state.color;
      ctx.fillStyle = state.eraser ? '#fffdf8' : state.color;
      ctx.lineWidth = state.eraser ? Math.max(14, state.width * 2.4) : state.width;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      e.preventDefault();
      const pos = getPos(e);
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = state.eraser ? '#fffdf8' : state.color;
      ctx.lineWidth = state.eraser ? Math.max(14, state.width * 2.4) : state.width;
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      ctx.restore();
      lastX = pos.x;
      lastY = pos.y;
    });

    function finishStroke() {
      if (!drawing) return;
      drawing = false;
      pushUndo(canvas);
    }

    canvas.addEventListener('pointerup', finishStroke);
    canvas.addEventListener('pointercancel', finishStroke);
  }

  function exportCompactPng(canvas) {
    const maxW = 720;
    const scale = Math.min(1, maxW / canvas.width);
    const out = document.createElement('canvas');
    out.width = Math.round(canvas.width * scale);
    out.height = Math.round(canvas.height * scale);
    const octx = out.getContext('2d');
    octx.fillStyle = '#fffdf8';
    octx.fillRect(0, 0, out.width, out.height);
    octx.drawImage(canvas, 0, 0, out.width, out.height);
    return out.toDataURL('image/png');
  }

  function formatMmSs(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m + ':' + String(s).padStart(2, '0');
  }

  L.Views.piirtely = function renderPiirtely(root, params) {
    clearTimers();
    if (params && params.mode) state.mode = params.mode;
    if (params && typeof params.promptIndex === 'number') state.promptIndex = params.promptIndex;

    root.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'view-header';
    header.innerHTML =
      '<span class="kicker">Piirtely</span>' +
      '<h1>Luonnoslehtiö</h1>' +
      '<p class="view-lead">Piirrä hiirellä, sormella tai kynällä ilman tulos- tai kiirepaineita. Voit tallentaa mieleiset luonnokset omaan luonnoskirjaasi.</p>';
    root.appendChild(header);

    // Tilavalinta
    const tabs = document.createElement('div');
    tabs.className = 'subtabs';
    [
      { id: 'paiva', label: 'Päivän aihe' },
      { id: 'muoto', label: 'Jatka muotoa' },
      { id: 'muisti', label: '20 s muistipiirros' },
      { id: 'toinen', label: 'Toisen käden haaste' }
    ].forEach((m) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'subtab' + (state.mode === m.id ? ' active' : '');
      b.textContent = m.label;
      b.addEventListener('click', () => {
        state.mode = m.id;
        state.memoryPhase = 'ready';
        state.memorySeconds = 20;
        state.statusMsg = '';
        L.rerender();
      });
      tabs.appendChild(b);
    });
    root.appendChild(tabs);

    const card = document.createElement('div');
    card.className = 'card piirtely-card';

    // Aihe-rivi
    const promptRow = document.createElement('div');
    promptRow.className = 'view-header-row';
    const promptInfo = document.createElement('div');
    promptInfo.innerHTML =
      '<span class="kicker">' + currentModeLabel() + '</span>' +
      '<h2 id="drawing-prompt-title">' + currentPromptTitle() + '</h2>';
    if (state.mode === 'muoto') {
      const sh = L.Data.STARTER_SHAPES[state.shapeIndex % L.Data.STARTER_SHAPES.length];
      promptInfo.innerHTML += '<p class="muted small-text">' + sh.hint + '</p>';
    } else if (state.mode === 'toinen') {
      promptInfo.innerHTML += '<p class="muted small-text">Kokeile piirtää sillä kädellä, jota et yleensä käytä kynään. Jäljen ei tarvitse olla siistiä.</p>';
    }

    const promptBtns = document.createElement('div');
    promptBtns.className = 'btn-row piirtely-prompt-btns';
    const changePromptBtn = document.createElement('button');
    changePromptBtn.type = 'button';
    changePromptBtn.className = 'btn btn-secondary btn-sm';
    changePromptBtn.textContent = 'Vaihda aihe';
    changePromptBtn.addEventListener('click', () => {
      if (state.mode === 'paiva') state.promptIndex = (state.promptIndex + 1) % L.Data.DRAWING_PROMPTS.length;
      else if (state.mode === 'muoto') state.shapeIndex = (state.shapeIndex + 1) % L.Data.STARTER_SHAPES.length;
      else if (state.mode === 'muisti') {
        state.memoryIndex = (state.memoryIndex + 1) % L.Data.MEMORY_PATTERNS.length;
        state.memoryPhase = 'ready';
        state.memorySeconds = 20;
      } else {
        state.nonDomIndex = (state.nonDomIndex + 1) % L.Data.NON_DOMINANT_PROMPTS.length;
      }
      L.rerender();
    });

    // Valinnainen 2 minuutin ajastin (oletuksena pois päältä)
    const timerBtn = document.createElement('button');
    timerBtn.type = 'button';
    timerBtn.id = 'drawing-timer-btn';
    timerBtn.className = 'btn btn-quiet btn-sm';
    const updateTimerLabel = () => {
      if (!state.timerOn) timerBtn.textContent = '2 min ajastin: pois';
      else if (state.timerDone) timerBtn.textContent = '2 minuuttia täynnä';
      else timerBtn.textContent = 'Ajastin: ' + formatMmSs(state.timerSeconds);
    };
    updateTimerLabel();
    timerBtn.addEventListener('click', () => {
      if (!state.timerOn) {
        state.timerOn = true;
        state.timerSeconds = 120;
        state.timerDone = false;
        updateTimerLabel();
        state.timerInterval = setInterval(() => {
          state.timerSeconds -= 1;
          if (state.timerSeconds <= 0) {
            state.timerSeconds = 0;
            state.timerDone = true;
            clearInterval(state.timerInterval);
            state.timerInterval = null;
          }
          updateTimerLabel();
        }, 1000);
      } else {
        state.timerOn = false;
        state.timerDone = false;
        if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; }
        updateTimerLabel();
      }
    });

    promptBtns.append(changePromptBtn, timerBtn);
    promptRow.append(promptInfo, promptBtns);
    card.appendChild(promptRow);

    // 20 s muistipiirros -mallilaatikko
    if (state.mode === 'muisti') {
      const pattern = L.Data.MEMORY_PATTERNS[state.memoryIndex % L.Data.MEMORY_PATTERNS.length];
      const memBox = document.createElement('div');
      memBox.className = 'memory-reference-box';
      memBox.id = 'memory-reference-box';

      const renderMemBox = () => {
        memBox.innerHTML = '';
        if (state.memoryPhase === 'ready') {
          memBox.innerHTML = '<p class="muted small-text">Katso mallikuvaa 20 sekuntia ja piirrä se sitten muistista. Voit vilkaista kuvaa myöhemmin uudelleen.</p>';
          const startBtn = document.createElement('button');
          startBtn.type = 'button';
          startBtn.className = 'btn btn-primary btn-sm';
          startBtn.textContent = 'Näytä mallikuva (20 s)';
          startBtn.addEventListener('click', () => {
            state.memoryPhase = 'viewing';
            state.memorySeconds = 20;
            renderMemBox();
            state.memoryInterval = setInterval(() => {
              state.memorySeconds -= 1;
              if (state.memorySeconds <= 0) {
                clearInterval(state.memoryInterval);
                state.memoryInterval = null;
                state.memoryPhase = 'hidden';
              }
              renderMemBox();
            }, 1000);
          });
          memBox.appendChild(startBtn);
        } else if (state.memoryPhase === 'viewing') {
          memBox.innerHTML =
            '<div class="small-text muted" style="margin-bottom:0.4rem;">Katso rauhassa: ' + state.memorySeconds + ' s jäljellä</div>' +
            '<div>' + pattern.svg + '</div>';
          const hideNow = document.createElement('button');
          hideNow.type = 'button';
          hideNow.className = 'btn btn-quiet btn-sm';
          hideNow.textContent = 'Piilota nyt ja aloita piirtäminen';
          hideNow.addEventListener('click', () => {
            if (state.memoryInterval) { clearInterval(state.memoryInterval); state.memoryInterval = null; }
            state.memoryPhase = 'hidden';
            renderMemBox();
          });
          memBox.appendChild(hideNow);
        } else {
          memBox.innerHTML = '<p class="muted small-text">Mallikuva on piilotettu. Piirrä muistamasi yksityiskohdat alle.</p>';
          const peekBtn = document.createElement('button');
          peekBtn.type = 'button';
          peekBtn.className = 'btn btn-secondary btn-sm';
          peekBtn.textContent = 'Vilkaise mallikuvaa uudelleen';
          peekBtn.addEventListener('click', () => {
            state.memoryPhase = 'viewing';
            state.memorySeconds = 10;
            renderMemBox();
            state.memoryInterval = setInterval(() => {
              state.memorySeconds -= 1;
              if (state.memorySeconds <= 0) {
                clearInterval(state.memoryInterval);
                state.memoryInterval = null;
                state.memoryPhase = 'hidden';
              }
              renderMemBox();
            }, 1000);
          });
          memBox.appendChild(peekBtn);
        }
      };
      renderMemBox();
      card.appendChild(memBox);
    }

    // Työkalurivi
    const toolbar = document.createElement('div');
    toolbar.className = 'drawing-toolbar';

    const colorsGroup = document.createElement('div');
    colorsGroup.className = 'tool-group';
    colorsGroup.setAttribute('aria-label', 'Kynän väri');
    INKS.forEach((ink) => {
      const sw = document.createElement('button');
      sw.type = 'button';
      sw.className = 'color-swatch' + (!state.eraser && state.color === ink.hex ? ' active' : '');
      sw.style.backgroundColor = ink.hex;
      sw.title = ink.name;
      sw.setAttribute('aria-label', 'Väri: ' + ink.name);
      sw.addEventListener('click', () => {
        state.color = ink.hex;
        state.eraser = false;
        toolbar.querySelectorAll('.color-swatch').forEach((el) => el.classList.remove('active'));
        sw.classList.add('active');
        eraserBtn.classList.remove('btn-primary');
        eraserBtn.classList.add('btn-secondary');
      });
      colorsGroup.appendChild(sw);
    });

    const widthGroup = document.createElement('div');
    widthGroup.className = 'tool-group';
    WIDTHS.forEach((w) => {
      const wb = document.createElement('button');
      wb.type = 'button';
      wb.className = 'btn btn-sm ' + (state.width === w.size ? 'btn-primary' : 'btn-secondary');
      wb.textContent = w.label;
      wb.addEventListener('click', () => {
        state.width = w.size;
        widthGroup.querySelectorAll('button').forEach((el) => {
          el.classList.remove('btn-primary');
          el.classList.add('btn-secondary');
        });
        wb.classList.remove('btn-secondary');
        wb.classList.add('btn-primary');
      });
      widthGroup.appendChild(wb);
    });

    const actionGroup = document.createElement('div');
    actionGroup.className = 'tool-group';

    const eraserBtn = document.createElement('button');
    eraserBtn.type = 'button';
    eraserBtn.className = 'btn btn-sm ' + (state.eraser ? 'btn-primary' : 'btn-secondary');
    eraserBtn.textContent = 'Pyyhekumi';
    eraserBtn.addEventListener('click', () => {
      state.eraser = !state.eraser;
      eraserBtn.classList.toggle('btn-primary', state.eraser);
      eraserBtn.classList.toggle('btn-secondary', !state.eraser);
    });

    const undoBtn = document.createElement('button');
    undoBtn.type = 'button';
    undoBtn.className = 'btn btn-secondary btn-sm';
    undoBtn.textContent = 'Kumoa';
    undoBtn.addEventListener('click', () => {
      if (!currentCanvas || undoStack.length <= 1) return;
      undoStack.pop();
      const prevUrl = undoStack[undoStack.length - 1];
      const img = new Image();
      img.onload = () => {
        const ctx = currentCanvas.getContext('2d');
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, currentCanvas.width, currentCanvas.height);
        ctx.drawImage(img, 0, 0, currentCanvas.width, currentCanvas.height);
        ctx.restore();
      };
      img.src = prevUrl;
    });

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'btn btn-quiet btn-sm';
    clearBtn.textContent = 'Tyhjennä';
    clearBtn.addEventListener('click', () => {
      if (currentCanvas) setupCanvas(currentCanvas);
    });

    actionGroup.append(eraserBtn, undoBtn, clearBtn);
    toolbar.append(colorsGroup, widthGroup, actionGroup);
    card.appendChild(toolbar);

    // Canvas
    const wrap = document.createElement('div');
    wrap.className = 'canvas-wrap';
    const canvas = document.createElement('canvas');
    canvas.className = 'drawing-canvas';
    canvas.id = 'drawing-canvas';
    canvas.setAttribute('aria-label', 'Piirtoalue');
    wrap.appendChild(canvas);
    card.appendChild(wrap);

    // Tallennusnapit
    const saveRow = document.createElement('div');
    saveRow.className = 'btn-row';
    saveRow.style.marginTop = '0.9rem';

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.id = 'save-sketch-btn';
    saveBtn.className = 'btn btn-primary';
    saveBtn.textContent = 'Tallenna luonnoskirjaan';
    saveBtn.addEventListener('click', () => {
      if (!currentCanvas) return;
      const dataUrl = exportCompactPng(currentCanvas);
      const res = L.Storage.saveSketch({
        prompt: currentPromptTitle(),
        mode: currentModeLabel(),
        dataUrl
      });
      if (res.ok) {
        state.statusMsg = 'Luonnos tallennettu luonnoskirjaan.';
        document.body.classList.add('gallery-open');
        L.Storage.recordResult('piirtely', {
          title: currentPromptTitle(),
          summary: 'Luonnos tallennettu',
          score: 1,
          maxScore: 1
        });
      } else {
        state.statusMsg = res.error || 'Tallennus epäonnistui.';
      }
      renderGallery();
      statusEl.textContent = state.statusMsg;
      statusEl.hidden = false;
    });

    const downloadBtn = document.createElement('button');
    downloadBtn.type = 'button';
    downloadBtn.className = 'btn btn-secondary';
    downloadBtn.textContent = 'Lataa PNG laitteelle';
    downloadBtn.addEventListener('click', () => {
      if (!currentCanvas) return;
      const a = document.createElement('a');
      a.href = currentCanvas.toDataURL('image/png');
      a.download = 'luppoaika-luonnos-' + L.Storage.todayIso() + '.png';
      a.click();
    });

    const galBtn = document.createElement('button');
    galBtn.type = 'button';
    galBtn.id = 'gallery-toggle-btn';
    galBtn.className = 'btn btn-secondary';
    galBtn.textContent = 'Luonnoskirja';
    galBtn.setAttribute('aria-expanded', 'false');
    galBtn.addEventListener('click', () => {
      const open = !document.body.classList.contains('gallery-open');
      document.body.classList.toggle('gallery-open', open);
      galBtn.setAttribute('aria-expanded', String(open));
    });
    saveRow.append(saveBtn, downloadBtn, galBtn);
    card.appendChild(saveRow);

    const statusEl = document.createElement('div');
    statusEl.className = 'notice notice-accent';
    statusEl.id = 'drawing-status';
    statusEl.hidden = !state.statusMsg;
    statusEl.textContent = state.statusMsg;
    card.appendChild(statusEl);

    root.appendChild(card);

    // Alusta canvas kun se on DOM:ssa
    requestAnimationFrame(() => setupCanvas(canvas));

    // Luonnoskirja
    const galCard = document.createElement('section');
    galCard.className = 'card sketch-gallery-card';
    galCard.style.marginTop = '1.25rem';
    galCard.innerHTML = '<div class="overlay-head"><h2>Luonnoskirja</h2><button type="button" class="btn btn-secondary btn-sm overlay-close">Sulje</button></div><p class="muted small-text">Tallennetut piirroksesi pysyvät tämän selaimen muistissa.</p>';
    galCard.querySelector('.overlay-close').addEventListener('click', () => document.body.classList.remove('gallery-open'));
    const galContainer = document.createElement('div');
    galContainer.id = 'sketch-gallery';
    galCard.appendChild(galContainer);
    root.appendChild(galCard);

    function renderGallery() {
      const sketches = L.Storage.getSketches();
      galContainer.innerHTML = '';
      if (sketches.length === 0) {
        galContainer.innerHTML = '<p class="muted small-text">Luonnoskirjassa ei ole vielä tallennettuja piirroksia.</p>';
        return;
      }
      const grid = document.createElement('div');
      grid.className = 'sketch-gallery';
      sketches.forEach((sk) => {
        const sc = document.createElement('article');
        sc.className = 'sketch-card';
        const img = document.createElement('img');
        img.src = sk.dataUrl;
        img.alt = sk.prompt;

        const body = document.createElement('div');
        body.className = 'sketch-card-body';
        body.innerHTML =
          '<div class="small-text muted">' + L.Storage.formatDateFi(sk.date) + ' · ' + sk.mode + '</div>' +
          '<strong>' + sk.prompt + '</strong>';

        const btns = document.createElement('div');
        btns.className = 'btn-row';
        const dl = document.createElement('a');
        dl.href = sk.dataUrl;
        dl.download = 'luppoaika-' + sk.date + '.png';
        dl.className = 'btn btn-quiet btn-sm';
        dl.textContent = 'Lataa PNG';

        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'btn btn-danger-quiet btn-sm';
        del.textContent = 'Poista';
        del.addEventListener('click', () => {
          L.Storage.deleteSketch(sk.id);
          renderGallery();
        });

        btns.append(dl, del);
        body.appendChild(btns);
        sc.append(img, body);
        grid.appendChild(sc);
      });
      galContainer.appendChild(grid);
    }

    renderGallery();
  };

  L.Views.piirtelyCleanup = clearTimers;
  // v0.4: sovita piirtoalue uuteen kokoon (koko näyttö, kierto) säilyttäen piirros.
  L.Views.piirtelyResize = function piirtelyResize() {
    const canvas = currentCanvas;
    if (!canvas || !canvas.isConnected) return;
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(200, Math.round(rect.width));
    const cssH = Math.max(120, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width === Math.round(cssW * dpr) && canvas.height === Math.round(cssH * dpr)) return;
    const snap = document.createElement('canvas');
    snap.width = canvas.width; snap.height = canvas.height;
    snap.getContext('2d').drawImage(canvas, 0, 0);
    const oldCssW = canvas.width / dpr, oldCssH = canvas.height / dpr;
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    fillPaper(ctx, cssW, cssH);
    const k = Math.min(cssW / oldCssW, cssH / oldCssH);
    ctx.drawImage(snap, 0, 0, oldCssW * k, oldCssH * k);
    undoStack = [];
    pushUndo(canvas);
  };
})();
