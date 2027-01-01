(function () {
  const L = (window.Luppoaika = window.Luppoaika || {});

  const KEYS = {
    SETTINGS: 'luppoaika_settings',
    RESULTS: 'luppoaika_results',
    SKETCHES: 'luppoaika_sketches',
    NEWS: 'luppoaika_news',
    CONTACTS: 'luppoaika_contacts',
    REFLECTIONS: 'luppoaika_reflections'
  };

  const DEFAULT_LINKS = {
    tietotuokio: 'https://jokisenmikko-dotcom.github.io/tietotuokio/',
    jumppatuokio: 'https://jokisenmikko-dotcom.github.io/jumppatuokio/'
  };

  const DEFAULT_SETTINGS = {
    enabledTopics: {
      paattely: true,
      piirtely: true,
      uutiset: true,
      keskustelu: true,
      sattuma: true,
      linkit: true
    },
    // Oletuksena POIS PÄÄLTÄ kaikissa aiheissa suorituspaineiden välttämiseksi
    saveResults: {
      neljan_ryhmat: false,
      sananlaskut: false,
      jarjestys: false,
      piirtely: false,
      uutiset: false,
      keskustelu: false,
      sattuma: false,
      tietotuokio: false,
      jumppatuokio: false
    },
    textSize: 'normal', // 'normal' | 'large' | 'xlarge'
    highContrast: false,
    autoFullscreen: false, // v0.4: aloita pelit aina koko näytössä
    links: { ...DEFAULT_LINKS }
  };

  function safeParse(raw, fallback) {
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed !== null && typeof parsed === 'object' ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err && err.name === 'QuotaExceededError'
          ? 'Selaimen tallennustila on täynnä. Poista vanhoja luonnoksia vapauttaaksesi tilaa.'
          : 'Tallennus epäonnistui.'
      };
    }
  }

  function makeId(prefix) {
    return prefix + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
  }

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function formatDateFi(isoOrDate) {
    if (!isoOrDate) return '';
    const d = typeof isoOrDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(isoOrDate)
      ? new Date(isoOrDate + 'T12:00:00')
      : new Date(isoOrDate);
    if (isNaN(d.getTime())) return String(isoOrDate);
    return d.toLocaleDateString('fi-FI', { day: 'numeric', month: 'numeric', year: 'numeric' });
  }

  function formatDateTimeFi(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso || '');
    return d.toLocaleString('fi-FI', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function getSettings() {
    const stored = safeParse(localStorage.getItem(KEYS.SETTINGS), {});
    return {
      enabledTopics: { ...DEFAULT_SETTINGS.enabledTopics, ...(stored.enabledTopics || {}) },
      saveResults: { ...DEFAULT_SETTINGS.saveResults, ...(stored.saveResults || {}) },
      textSize: ['normal', 'large', 'xlarge'].includes(stored.textSize) ? stored.textSize : 'normal',
      highContrast: Boolean(stored.highContrast),
      autoFullscreen: Boolean(stored.autoFullscreen),
      links: { ...DEFAULT_LINKS, ...(stored.links || {}) }
    };
  }

  function saveSettings(next) {
    const merged = {
      enabledTopics: { ...DEFAULT_SETTINGS.enabledTopics, ...(next.enabledTopics || {}) },
      saveResults: { ...DEFAULT_SETTINGS.saveResults, ...(next.saveResults || {}) },
      textSize: ['normal', 'large', 'xlarge'].includes(next.textSize) ? next.textSize : 'normal',
      highContrast: Boolean(next.highContrast),
      autoFullscreen: Boolean(next.autoFullscreen),
      links: { ...DEFAULT_LINKS, ...(next.links || {}) }
    };
    safeSet(KEYS.SETTINGS, merged);
    applyVisualSettings(merged);
    return merged;
  }

  function applyVisualSettings(settings) {
    const s = settings || getSettings();
    document.documentElement.classList.remove('text-size-normal', 'text-size-large', 'text-size-xlarge');
    document.documentElement.classList.add('text-size-' + s.textSize);
    document.documentElement.classList.toggle('high-contrast', Boolean(s.highContrast));
  }

  function getResults() {
    const list = safeParse(localStorage.getItem(KEYS.RESULTS), []);
    return Array.isArray(list) ? list : [];
  }

  function isResultSavingEnabled(topicKey) {
    const s = getSettings();
    return Boolean(s.saveResults && s.saveResults[topicKey]);
  }

  function recordResult(topicKey, { title, summary, score = null, maxScore = null, timestamp = null }) {
    if (!isResultSavingEnabled(topicKey)) {
      return { saved: false };
    }
    const list = getResults();
    const pl = L.Players && L.Players.active ? L.Players.active() : null;
    const entry = {
      id: makeId('res'),
      playerId: pl ? pl.id : undefined,
      playerName: pl ? pl.name : undefined,
      topicKey,
      title: title || '',
      summary: summary || 'Valmis',
      score: typeof score === 'number' ? score : null,
      maxScore: typeof maxScore === 'number' ? maxScore : null,
      timestamp: timestamp || new Date().toISOString()
    };
    list.unshift(entry);
    const res = safeSet(KEYS.RESULTS, list);
    return { saved: res.ok, entry, error: res.error };
  }

  function deleteResult(id) {
    const list = getResults().filter((r) => r.id !== id);
    safeSet(KEYS.RESULTS, list);
    return list;
  }

  // Luonnoskirja
  function getSketches() {
    const list = safeParse(localStorage.getItem(KEYS.SKETCHES), []);
    return Array.isArray(list) ? list : [];
  }

  function saveSketch({ prompt, mode, dataUrl }) {
    const list = getSketches();
    const item = {
      id: makeId('sk'),
      date: todayIso(),
      timestamp: new Date().toISOString(),
      prompt: prompt || 'Vapaa luonnos',
      mode: mode || 'Päivän aihe',
      dataUrl
    };
    list.unshift(item);
    const res = safeSet(KEYS.SKETCHES, list);
    if (!res.ok) return res;
    return { ok: true, item };
  }

  function deleteSketch(id) {
    const list = getSketches().filter((s) => s.id !== id);
    safeSet(KEYS.SKETCHES, list);
    return list;
  }

  // Uutiset ja muistiinpanot
  function getNewsEntries() {
    const list = safeParse(localStorage.getItem(KEYS.NEWS), []);
    return Array.isArray(list) ? list : [];
  }

  function saveNewsEntry(entry) {
    const list = getNewsEntries();
    const item = {
      id: entry.id || makeId('news'),
      date: entry.date || todayIso(),
      timestamp: entry.timestamp || new Date().toISOString(),
      watchingNotes: entry.watchingNotes || '',
      points: Array.isArray(entry.points) ? entry.points.slice(0, 3) : ['', '', ''],
      surprising: entry.surprising || '',
      question: entry.question || '',
      recallDone: Boolean(entry.recallDone),
      recallCount: typeof entry.recallCount === 'number' ? entry.recallCount : null
    };
    const idx = list.findIndex((x) => x.id === item.id);
    if (idx >= 0) {
      list[idx] = item;
    } else {
      list.unshift(item);
    }
    list.sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.timestamp || '').localeCompare(a.timestamp || ''));
    const res = safeSet(KEYS.NEWS, list);
    return res.ok ? { ok: true, item } : res;
  }

  function deleteNewsEntry(id) {
    const list = getNewsEntries().filter((n) => n.id !== id);
    safeSet(KEYS.NEWS, list);
    return list;
  }

  // Yhteydenpitomuistio
  function getContacts() {
    const list = safeParse(localStorage.getItem(KEYS.CONTACTS), []);
    return Array.isArray(list) ? list : [];
  }

  function saveContact(contact) {
    const list = getContacts();
    const item = {
      id: contact.id || makeId('cnt'),
      name: (contact.name || '').trim(),
      topic: (contact.topic || '').trim(),
      lastTalked: contact.lastTalked || todayIso(),
      updatedAt: new Date().toISOString()
    };
    const idx = list.findIndex((x) => x.id === item.id);
    if (idx >= 0) list[idx] = item;
    else list.unshift(item);
    const res = safeSet(KEYS.CONTACTS, list);
    return res.ok ? { ok: true, item } : res;
  }

  function deleteContact(id) {
    const list = getContacts().filter((c) => c.id !== id);
    safeSet(KEYS.CONTACTS, list);
    return list;
  }

  // Sattumakortin muistelut
  function getReflections() {
    const list = safeParse(localStorage.getItem(KEYS.REFLECTIONS), []);
    return Array.isArray(list) ? list : [];
  }

  function saveReflection({ prompt, text }) {
    const list = getReflections();
    const item = {
      id: makeId('ref'),
      date: todayIso(),
      timestamp: new Date().toISOString(),
      prompt,
      text: (text || '').trim()
    };
    list.unshift(item);
    const res = safeSet(KEYS.REFLECTIONS, list);
    return res.ok ? { ok: true, item } : res;
  }

  function deleteReflection(id) {
    const list = getReflections().filter((r) => r.id !== id);
    safeSet(KEYS.REFLECTIONS, list);
    return list;
  }

  // Tasojen eteneminen (v0.3). Tallennetaan aina, myös kun tulosten tallennus on pois päältä.
  const PROGRESS_KEY = 'luppoaika_progress';
  function getProgress() {
    const p = safeParse(localStorage.getItem(progressKey()), null);
    return p && typeof p === 'object' && p.areas && typeof p.areas === 'object' ? p : { version: 1, areas: {} };
  }
  // v0.6: pelaajakohtainen eteneminen
  function progressKey() {
    return L.Players && L.Players.activeProgressKey ? L.Players.activeProgressKey() : PROGRESS_KEY;
  }
  function mergeProgress(incoming) {
    if (!incoming || typeof incoming !== 'object' || !incoming.areas) return getProgress();
    const cur = getProgress();
    Object.keys(incoming.areas).forEach((area) => {
      const src = incoming.areas[area] || {};
      cur.areas[area] = cur.areas[area] || {};
      Object.keys(src).forEach((k) => {
        const a = cur.areas[area][k];
        const b = src[k];
        if (!b || typeof b !== 'object') return;
        if (!a) { cur.areas[area][k] = b; return; }
        const merged = Object.assign({}, b, a);
        merged.answers = Object.assign({}, b.answers || {}, a.answers || {});
        if (a.status === 'completed' || b.status === 'completed') merged.status = 'completed';
        const best = Math.max(typeof a.bestCorrect === 'number' ? a.bestCorrect : -1, typeof b.bestCorrect === 'number' ? b.bestCorrect : -1);
        if (best >= 0) merged.bestCorrect = best;
        cur.areas[area][k] = merged;
      });
    });
    safeSet(progressKey(), cur);
    return cur;
  }

  L.Storage = {
    KEYS,
    PROGRESS_KEY,
    getProgress,
    mergeProgress,
    DEFAULT_LINKS,
    DEFAULT_SETTINGS,
    todayIso,
    formatDateFi,
    formatDateTimeFi,
    getSettings,
    saveSettings,
    applyVisualSettings,
    getResults,
    isResultSavingEnabled,
    recordResult,
    deleteResult,
    getSketches,
    saveSketch,
    deleteSketch,
    getNewsEntries,
    saveNewsEntry,
    deleteNewsEntry,
    getContacts,
    saveContact,
    deleteContact,
    getReflections,
    saveReflection,
    deleteReflection
  };
})();
