// Luppoaika v0.3 — tasomoottori: lataa tasotiedostot, pitää kirjaa etenemisestä (progress).
(function () {
  'use strict';
  const L = (window.Luppoaika = window.Luppoaika || {});
  L.LEVELS = L.LEVELS || {};
  const PROGRESS_KEY = 'luppoaika_progress';
  const MAX_LEVELS = 20;

  const AREAS = {
    ryhmat: { key: 'ryhmat', tab: 'neljan_ryhmat', label: 'Neljän ryhmät', resultKey: 'neljan_ryhmat', unit: 'tehtävää' },
    sananlaskut: { key: 'sananlaskut', tab: 'sananlaskut', label: 'Sananlaskut ja arvoitukset', resultKey: 'sananlaskut', unit: 'kysymystä' },
    jarjestys: { key: 'jarjestys', tab: 'jarjestys', label: 'Järjestys ja logiikka', resultKey: 'jarjestys', unit: 'tehtävää' }
  };
  const TAB_TO_AREA = { neljan_ryhmat: 'ryhmat', sananlaskut: 'sananlaskut', jarjestys: 'jarjestys' };

  function str(v, fallback) { return typeof v === 'string' && v.trim() ? v : (fallback || ''); }

  // ---- Varasisältö v0.2-aineistosta, jos tasotiedosto puuttuu ----
  function fallbackLevels(area) {
    const D = L.Data || {};
    if (area === 'sananlaskut') {
      return [{ level: 1, title: 'Tuttuja sananlaskuja ja arvoituksia', intro: '', items: (D.PROVERBS_RIDDLES || []).map((x) => Object.assign({}, x)) }];
    }
    if (area === 'ryhmat') {
      return [{ level: 1, title: 'Ensimmäiset ryhmät', intro: '', puzzles: (D.CONNECTIONS_PUZZLES || []).map((p) => ({ id: p.id, title: p.title, groups: p.groups.map((g, gi) => ({ title: g.title, words: g.words.slice(), taso: gi, explain: '' })) })) }];
    }
    return [{ level: 1, title: 'Järjestystehtäviä', intro: '', puzzles: (D.ORDER_PUZZLES || []).map((p) => Object.assign({ type: 'order' }, p)) }];
  }

  function normalizeItem(area, raw, li, ii) {
    if (!raw || typeof raw !== 'object') return null;
    const id = str(raw.id, area + '-' + (li + 1) + '-' + (ii + 1));
    if (area === 'ryhmat') {
      if (!Array.isArray(raw.groups) || raw.groups.length < 4) return null;
      const groups = raw.groups.slice(0, 4).map((g, gi) => ({
        title: str(g && g.title, 'Ryhmä ' + (gi + 1)),
        words: Array.isArray(g && g.words) ? g.words.map(String) : [],
        taso: g && typeof g.taso === 'number' ? g.taso : gi,
        explain: str(g && g.explain)
      }));
      if (groups.some((g) => g.words.length !== 4)) return null;
      return { type: 'groups', id, title: str(raw.title, 'Tehtävä ' + (ii + 1)), groups };
    }
    if (area === 'jarjestys' && (raw.type === 'order' || (!raw.type && Array.isArray(raw.items)))) {
      if (!Array.isArray(raw.items) || raw.items.length < 2) return null;
      return {
        type: 'order', id, title: str(raw.title, 'Järjestä'), instruction: str(raw.instruction, 'Järjestä oikeaan järjestykseen.'),
        hint: str(raw.hint), explanation: str(raw.explanation),
        items: raw.items.map((it, k) => ({ id: str(it && it.id, id + '-' + (k + 1)), label: str(it && it.label), note: str(it && it.note) }))
      };
    }
    // monivalinta: sananlaskut/arvoitukset tai logiikka
    if (!Array.isArray(raw.options) || raw.options.length < 2) return null;
    const ci = Number(raw.correctIndex);
    if (!Number.isInteger(ci) || ci < 0 || ci >= raw.options.length) return null;
    return {
      type: area === 'jarjestys' ? 'logic' : 'choice', id,
      kind: str(raw.kind, area === 'jarjestys' ? 'Logiikka' : 'Kysymys'),
      title: str(raw.title), prompt: str(raw.prompt), options: raw.options.map(String), correctIndex: ci,
      hint: str(raw.hint), explanation: str(raw.explanation), origin: str(raw.origin), source: str(raw.source)
    };
  }

  function normalizeLevels(area, raw) {
    if (!Array.isArray(raw)) return [];
    const out = [];
    raw.forEach((lv, li) => {
      if (!lv || typeof lv !== 'object') return;
      const list = area === 'sananlaskut' ? lv.items : lv.puzzles;
      if (!Array.isArray(list)) return;
      const items = list.map((it, ii) => normalizeItem(area, it, li, ii)).filter(Boolean);
      if (!items.length) return;
      const level = Number.isInteger(lv.level) && lv.level > 0 ? lv.level : out.length + 1;
      const norm = { level, title: str(lv.title, 'Taso ' + level), intro: str(lv.intro), items };
      if (lv.diff != null) norm.diff = lv.diff;
      out.push(norm);
    });
    out.sort((a, b) => a.level - b.level);
    return out;
  }

  function getLevels(area) {
    const own = normalizeLevels(area, L.LEVELS && L.LEVELS[area]);
    if (own.length) return own;
    return normalizeLevels(area, fallbackLevels(area));
  }

  function isFallback(area) {
    return normalizeLevels(area, L.LEVELS && L.LEVELS[area]).length === 0;
  }

  function getLevel(area, level) {
    return getLevels(area).find((l) => l.level === Number(level)) || null;
  }

  function difficulty(level) {
    if (level && typeof level === 'object') {
      if (level.diff != null) return level.diff;
      level = level.level;
    }
    const n = Number(level) || 1;
    return Math.max(1, Math.min(5, Math.ceil(n / 4)));
  }

  // ---- Eteneminen (progress) — tallennetaan aina, riippumatta tulosten tallennuksesta ----
  // v0.6: eteneminen on pelaajakohtainen; oletuspelaaja käyttää vanhaa avainta luppoaika_progress.
  function progressKey() {
    return L.Players && L.Players.activeProgressKey ? L.Players.activeProgressKey() : PROGRESS_KEY;
  }

  function readProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(progressKey()) || 'null');
      if (raw && typeof raw === 'object' && raw.areas && typeof raw.areas === 'object') return raw;
    } catch (_) {}
    return { version: 1, areas: {} };
  }

  function writeProgress(p) {
    try { localStorage.setItem(progressKey(), JSON.stringify(p)); return true; } catch (_) { return false; }
  }

  function levelRec(p, area, level, create) {
    if (!p.areas[area]) { if (!create) return null; p.areas[area] = {}; }
    const k = String(level);
    if (!p.areas[area][k]) {
      if (!create) return null;
      p.areas[area][k] = { status: 'in_progress', answers: {}, index: 0, startedAt: new Date().toISOString() };
    }
    return p.areas[area][k];
  }

  function starsFor(correct, total) {
    if (!total) return 0;
    const r = correct / total;
    return r >= 0.9 ? 3 : r >= 0.6 ? 2 : 1;
  }

  function summarize(area, lv, rec) {
    const total = lv.items.length;
    if (!rec) return { status: 'not_started', done: 0, total, correct: 0, stars: 0, index: 0 };
    const answers = rec.answers || {};
    let done = 0, correct = 0;
    lv.items.forEach((it) => {
      if (answers[it.id] && answers[it.id].done) { done += 1; if (answers[it.id].correct) correct += 1; }
    });
    const completed = rec.status === 'completed';
    const best = typeof rec.bestCorrect === 'number' ? rec.bestCorrect : correct;
    return {
      status: completed ? 'completed' : (done > 0 || rec.index > 0 ? 'in_progress' : 'in_progress'),
      done, total, correct, bestCorrect: best,
      stars: completed ? starsFor(best, total) : 0,
      index: Math.max(0, Math.min(rec.index || 0, total))
    };
  }

  function getLevelStatus(area, level) {
    const lv = getLevel(area, level);
    if (!lv) return null;
    return summarize(area, lv, levelRec(readProgress(), area, lv.level, false));
  }

  function getAreaOverview(area) {
    const p = readProgress();
    return getLevels(area).map((lv) => Object.assign({ level: lv.level, title: lv.title, difficulty: difficulty(lv) }, summarize(area, lv, levelRec(p, area, lv.level, false))));
  }

  function recommendedLevel(area) {
    const ov = getAreaOverview(area);
    const started = ov.find((x) => x.status === 'in_progress');
    if (started) return started.level;
    const next = ov.find((x) => x.status !== 'completed');
    if (next) return next.level;
    return ov.length ? ov[0].level : 1;
  }

  function startLevel(area, level, restart) {
    const p = readProgress();
    const rec = levelRec(p, area, level, true);
    if (restart) {
      rec.answers = {};
      rec.index = 0;
      rec.attemptStartedAt = new Date().toISOString();
      if (rec.status !== 'completed') rec.status = 'in_progress';
    }
    if (!rec.attemptStartedAt) rec.attemptStartedAt = new Date().toISOString();
    writeProgress(p);
    return rec;
  }

  function getAnswers(area, level) {
    const rec = levelRec(readProgress(), area, level, false);
    return rec ? Object.assign({}, rec.answers || {}) : {};
  }

  function recordAnswer(area, level, itemId, correct, detail) {
    const p = readProgress();
    const rec = levelRec(p, area, level, true);
    rec.answers = rec.answers || {};
    if (!rec.answers[itemId] || !rec.answers[itemId].done) {
      rec.answers[itemId] = { done: true, correct: Boolean(correct), detail: detail || null };
    }
    writeProgress(p);
  }

  function setIndex(area, level, index) {
    const p = readProgress();
    const rec = levelRec(p, area, level, true);
    rec.index = index;
    writeProgress(p);
  }

  function completeLevel(area, level) {
    const lv = getLevel(area, level);
    const p = readProgress();
    const rec = levelRec(p, area, level, true);
    const s = summarize(area, lv, rec);
    rec.status = 'completed';
    rec.completedAt = new Date().toISOString();
    rec.bestCorrect = Math.max(typeof rec.bestCorrect === 'number' ? rec.bestCorrect : 0, s.correct);
    rec.lastCorrect = s.correct;
    const started = Date.parse(rec.attemptStartedAt || rec.startedAt || '');
    rec.lastSeconds = isNaN(started) ? null : Math.max(0, Math.round((Date.now() - started) / 1000));
    writeProgress(p);
    return { correct: s.correct, total: s.total, bestCorrect: rec.bestCorrect, stars: starsFor(rec.bestCorrect, s.total), seconds: rec.lastSeconds };
  }

  function nextLevelNumber(area, level) {
    const lvs = getLevels(area);
    const i = lvs.findIndex((l) => l.level === Number(level));
    return i >= 0 && i < lvs.length - 1 ? lvs[i + 1].level : null;
  }

  // ---- Tarkistin testeille ja sisällöntuottajille ----
  function validate(area) {
    const errors = [];
    const raw = L.LEVELS && L.LEVELS[area];
    const fallback = !Array.isArray(raw) || !raw.length;
    const levels = getLevels(area);
    const ids = new Set();
    if (!levels.length) errors.push(area + ': ei tasoja');
    levels.forEach((lv, li) => {
      if (lv.level !== li + 1) errors.push(area + ': tasojen numerointi ei ole juokseva kohdassa ' + lv.level);
      if (!lv.title) errors.push(area + ' taso ' + lv.level + ': otsikko puuttuu');
      lv.items.forEach((it) => {
        if (ids.has(it.id)) errors.push(area + ': sama id kahdesti: ' + it.id);
        ids.add(it.id);
        if (it.type === 'groups') {
          const words = [];
          it.groups.forEach((g) => g.words.forEach((w) => words.push(w.trim().toLowerCase())));
          if (it.groups.length !== 4 || words.length !== 16) errors.push(it.id + ': pitää olla 4 ryhmää × 4 sanaa');
          if (new Set(words).size !== words.length) errors.push(it.id + ': sama sana useassa kohdassa');
        } else if (it.type === 'order') {
          if (it.items.length < 3) errors.push(it.id + ': järjestettävässä pitää olla vähintään 3 kohtaa');
          const iids = it.items.map((x) => x.id);
          if (new Set(iids).size !== iids.length) errors.push(it.id + ': kohtien id:t eivät ole yksilöllisiä');
          if (it.items.some((x) => !x.label)) errors.push(it.id + ': tyhjä kohta');
        } else {
          if (it.options.length !== 4) errors.push(it.id + ': vaihtoehtoja ' + it.options.length + ' (odotettu 4)');
          if (new Set(it.options.map((o) => o.trim().toLowerCase())).size !== it.options.length) errors.push(it.id + ': sama vaihtoehto kahdesti');
          if (!(it.correctIndex >= 0 && it.correctIndex < it.options.length)) errors.push(it.id + ': correctIndex virheellinen');
          if (!it.prompt) errors.push(it.id + ': kysymys puuttuu');
        }
      });
    });
    return { area, fallback, levels: levels.length, items: ids.size, errors };
  }

  function validateAll() {
    return ['ryhmat', 'sananlaskut', 'jarjestys'].map(validate);
  }

  L.LevelEngine = {
    PROGRESS_KEY, MAX_LEVELS, AREAS, TAB_TO_AREA,
    getLevels, getLevel, isFallback, difficulty,
    getProgress: readProgress, getLevelStatus, getAreaOverview, recommendedLevel,
    startLevel, getAnswers, recordAnswer, setIndex, completeLevel, nextLevelNumber, starsFor,
    validate, validateAll
  };
})();
