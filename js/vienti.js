(function () {
  const L = (window.Luppoaika = window.Luppoaika || {});
  const enc = new TextEncoder();
  let msg = '';

  function slug(s) {
    return String(s || 'luonnos').toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/å/g, 'a')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'luonnos';
  }
  function dataUrlToBytes(u) {
    const b = atob(String(u).split(',')[1] || '');
    const out = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i);
    return out;
  }
  function fd(d) { return L.Storage.formatDateFi(d); }

  function collect() {
    const S = L.Storage;
    return {
      sketches: S.getSketches(), news: S.getNewsEntries(), reflections: S.getReflections(),
      contacts: S.getContacts(), results: S.getResults(), settings: S.getSettings(),
      progress: S.getProgress ? S.getProgress() : null
    };
  }
  function counts() {
    const c = collect();
    return { sketches: c.sketches.length, news: c.news.length, reflections: c.reflections.length, contacts: c.contacts.length, results: c.results.length };
  }
  function folderName() { return 'luppoaika-vienti-' + L.Storage.todayIso(); }

  function buildFiles() {
    const c = collect();
    const files = [];
    const add = (path, text) => files.push({ path, data: enc.encode(text) });

    const idx = ['# Luonnoskirja', ''];
    const perDay = {};
    c.sketches.slice().reverse().forEach((sk) => {
      perDay[sk.date] = (perDay[sk.date] || 0) + 1;
      const name = sk.date + '_' + String(perDay[sk.date]).padStart(2, '0') + '_' + slug(sk.prompt) + '.png';
      files.push({ path: 'luonnoskirja/' + name, data: dataUrlToBytes(sk.dataUrl) });
      idx.push('- ' + name + ' — ' + fd(sk.date) + ' · ' + sk.mode + ' · ' + sk.prompt);
    });
    if (c.sketches.length) add('luonnoskirja/luettelo.md', idx.join('\n') + '\n');

    const n = ['# Uutismuistiinpanot', ''];
    c.news.forEach((e) => {
      n.push('## ' + fd(e.date), '');
      if (e.watchingNotes) n.push('Muistiinpanot katselun aikana:', e.watchingNotes, '');
      n.push('Pääasiat:');
      (e.points || []).forEach((p, i) => n.push((i + 1) + '. ' + (p || '—')));
      n.push('', 'Yllättävä asia: ' + (e.surprising || '—'), 'Kysymys: ' + (e.question || '—'));
      if (e.recallDone) n.push('Muistelu seuraavana päivänä: ' + e.recallCount + '/3 pääasiaa');
      n.push('');
    });
    if (!c.news.length) n.push('Ei tallennettuja uutismuistiinpanoja.');
    add('uutismuistiinpanot.md', n.join('\n') + '\n');

    const m = ['# Muistelut ja sattumakortit', ''];
    c.reflections.forEach((r) => m.push('## ' + r.prompt, fd(r.date), '', r.text, ''));
    if (!c.reflections.length) m.push('Ei tallennettuja muisteluita.');
    add('muistelut.md', m.join('\n') + '\n');

    const y = ['# Yhteydenpitomuistio', ''];
    c.contacts.forEach((k) => y.push('- ' + k.name + ' — viimeksi juteltu ' + fd(k.lastTalked) + (k.topic ? ' — seuraavaksi: ' + k.topic : '')));
    if (!c.contacts.length) y.push('Ei merkintöjä.');
    add('yhteydenpitomuistio.md', y.join('\n') + '\n');

    const t = ['# Tulokset', ''];
    c.results.forEach((r) => {
      const lbl = (L.Data.RESULT_TOPICS.find((x) => x.key === r.topicKey) || {}).label || r.topicKey;
      t.push('- ' + L.Storage.formatDateTimeFi(r.timestamp) + ' · ' + lbl + ' · ' + r.title + ' · ' + r.summary);
    });
    if (!c.results.length) t.push('Ei tallennettuja tuloksia (tulosten tallennus valitaan Asetuksista).');
    add('tulokset.md', t.join('\n') + '\n');

    if (c.progress && c.progress.areas) {
      const pl = ['# Tasojen eteneminen', ''];
      const names = { ryhmat: 'Neljän ryhmät', sananlaskut: 'Sananlaskut ja arvoitukset', jarjestys: 'Järjestys ja logiikka' };
      Object.keys(names).forEach((area) => {
        const lv = c.progress.areas[area] || {};
        const keys = Object.keys(lv).sort((x, y) => Number(x) - Number(y));
        pl.push('## ' + names[area], '');
        if (!keys.length) pl.push('Ei aloitettuja tasoja.');
        keys.forEach((k) => {
          const r = lv[k] || {};
          const ans = Object.values(r.answers || {});
          const ok = ans.filter((x) => x && x.correct).length;
          pl.push('- Taso ' + k + ': ' + (r.status === 'completed' ? 'suoritettu' : 'kesken') + ' · oikein ' + ok + '/' + ans.length + (typeof r.bestCorrect === 'number' ? ' · paras ' + r.bestCorrect : ''));
        });
        pl.push('');
      });
      add('tasojen-eteneminen.md', pl.join('\\n') + '\\n');
    }

    add('luppoaika-varmuuskopio.json', JSON.stringify({
      app: 'Luppoaika', version: '0.3', exportedAt: new Date().toISOString(),
      settings: c.settings, sketches: c.sketches, news: c.news, reflections: c.reflections, contacts: c.contacts, results: c.results, progress: c.progress
    }, null, 2));

    add('LUE-MINUT.txt', [
      'Luppoaika — oman sisällön vienti',
      'Viety: ' + new Date().toLocaleString('fi-FI'), '',
      'Sisältö:',
      '- luonnoskirja/ — ' + c.sketches.length + ' piirrosta PNG-kuvina sekä luettelo.md',
      '- uutismuistiinpanot.md — ' + c.news.length + ' uutismerkintää',
      '- muistelut.md — ' + c.reflections.length + ' muistelua',
      '- yhteydenpitomuistio.md — ' + c.contacts.length + ' merkintää',
      '- tulokset.md — ' + c.results.length + ' tulosta',
      '- luppoaika-varmuuskopio.json — täydellinen varmuuskopio, jonka voi tuoda takaisin Asetuksista', ''
    ].join('\r\n'));
    return files;
  }

  const CRC = (() => { const t = new Uint32Array(256); for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[i] = c >>> 0; } return t; })();
  function crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }

  function makeZip(files, prefix) {
    const parts = []; const central = []; let off = 0;
    const d = new Date();
    const dt = ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)) & 0xFFFF;
    const dd = (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xFFFF;
    files.forEach((f) => {
      const name = enc.encode((prefix ? prefix + '/' : '') + f.path);
      const crc = crc32(f.data); const sz = f.data.length;
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint16(10, dt, true); h.setUint16(12, dd, true); h.setUint32(14, crc, true); h.setUint32(18, sz, true); h.setUint32(22, sz, true);
      h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
      parts.push(new Uint8Array(h.buffer), name, f.data);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
      c.setUint16(12, dt, true); c.setUint16(14, dd, true); c.setUint32(16, crc, true); c.setUint32(20, sz, true); c.setUint32(24, sz, true);
      c.setUint16(28, name.length, true); c.setUint32(42, off, true);
      central.push(new Uint8Array(c.buffer), name);
      off += 30 + name.length + sz;
    });
    const cSize = central.reduce((a, b) => a + b.length, 0);
    const e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true);
    e.setUint32(12, cSize, true); e.setUint32(16, off, true);
    const all = parts.concat(central, [new Uint8Array(e.buffer)]);
    const out = new Uint8Array(all.reduce((a, b) => a + b.length, 0));
    let p = 0; all.forEach((b) => { out.set(b, p); p += b.length; });
    return out;
  }

  function buildZipBytes() { return makeZip(buildFiles(), folderName()); }

  function downloadZip() {
    const blob = new Blob([buildZipBytes()], { type: 'application/zip' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = folderName() + '.zip';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    return 'ZIP-paketti ladattu: ' + folderName() + '.zip';
  }

  async function exportToFolder() {
    try {
      const root = await window.showDirectoryPicker({ mode: 'readwrite' });
      const dir = await root.getDirectoryHandle(folderName(), { create: true });
      const files = buildFiles();
      for (const f of files) {
        const segs = f.path.split('/');
        let d = dir;
        for (let i = 0; i < segs.length - 1; i++) d = await d.getDirectoryHandle(segs[i], { create: true });
        const fh = await d.getFileHandle(segs[segs.length - 1], { create: true });
        const w = await fh.createWritable();
        await w.write(f.data); await w.close();
      }
      return 'Tallennettu kansioon: ' + folderName() + ' (' + files.length + ' tiedostoa)';
    } catch (err) {
      if (err && err.name === 'AbortError') return 'Vienti peruutettu';
      return 'Vienti kansioon ei onnistunut. Kokeile ZIP-latausta.';
    }
  }

  function importJson(text) {
    let data;
    try { data = JSON.parse(text); } catch (_) { return { ok: false, msg: 'Tiedosto ei ole kelvollinen varmuuskopio.' }; }
    if (!data || data.app !== 'Luppoaika') return { ok: false, msg: 'Tiedosto ei ole Luppoajan varmuuskopio.' };
    const K = L.Storage.KEYS; let added = 0;
    [['sketches', K.SKETCHES], ['news', K.NEWS], ['reflections', K.REFLECTIONS], ['contacts', K.CONTACTS], ['results', K.RESULTS]].forEach(([f, key]) => {
      if (!Array.isArray(data[f])) return;
      let cur = []; try { cur = JSON.parse(localStorage.getItem(key) || '[]'); } catch (_) {}
      const ids = new Set(cur.map((x) => x.id));
      data[f].forEach((x) => { if (x && !ids.has(x.id)) { cur.push(x); added++; } });
      cur.sort((a, b) => String(b.timestamp || b.updatedAt || '').localeCompare(String(a.timestamp || a.updatedAt || '')));
      localStorage.setItem(key, JSON.stringify(cur));
    });
    if (data.progress && typeof data.progress === 'object' && data.progress.areas && L.Storage.mergeProgress) {
      L.Storage.mergeProgress(data.progress);
    }
    return { ok: true, msg: 'Varmuuskopio tuotu: ' + added + ' uutta merkintää lisätty.' };
  }

  function renderCard(root) {
    const c = counts();
    const fsOk = typeof window.showDirectoryPicker === 'function';
    const card = document.createElement('section');
    card.className = 'card'; card.id = 'settings-export-section';
    card.innerHTML = '<h2>Oman sisällön vienti</h2>' +
      '<p class="muted small-text">Vie kaikki itse tuottamasi sisältö talteen: piirrokset PNG-kuvina, muistiinpanot luettavina tekstitiedostoina ja täydellinen varmuuskopio.</p>' +
      '<p class="small-text" id="export-summary">Tällä hetkellä tallennettuna: ' + c.sketches + ' luonnosta, ' + c.news + ' uutismuistiinpanoa, ' +
      c.reflections + ' muistelua, ' + c.contacts + ' yhteydenpitomerkintää, ' + c.results + ' tulosta.</p>';
    const row = document.createElement('div'); row.className = 'btn-row';
    const folderBtn = document.createElement('button'); folderBtn.type = 'button'; folderBtn.id = 'export-folder-btn';
    folderBtn.className = 'btn btn-primary'; folderBtn.textContent = 'Vie laitteen kansioon';
    const zipBtn = document.createElement('button'); zipBtn.type = 'button'; zipBtn.id = 'export-zip-btn';
    zipBtn.className = 'btn ' + (fsOk ? 'btn-secondary' : 'btn-primary'); zipBtn.textContent = 'Lataa ZIP-pakettina';
    const impBtn = document.createElement('button'); impBtn.type = 'button'; impBtn.id = 'import-json-btn';
    impBtn.className = 'btn btn-quiet'; impBtn.textContent = 'Tuo varmuuskopio (.json)';
    const file = document.createElement('input'); file.type = 'file'; file.accept = '.json,application/json'; file.hidden = true; file.id = 'import-json-input';
    if (fsOk) row.appendChild(folderBtn);
    row.append(zipBtn, impBtn, file);
    card.appendChild(row);
    if (!fsOk) {
      const p = document.createElement('p'); p.className = 'muted small-text'; p.style.marginTop = '0.6rem';
      p.textContent = 'Tämä selain ei tue suoraa kansioon tallennusta, joten sisältö ladataan ZIP-pakettina (toimii myös puhelimella ja tabletilla).';
      card.appendChild(p);
    }
    const st = document.createElement('div'); st.className = 'notice notice-accent'; st.id = 'export-status';
    st.hidden = !msg; st.textContent = msg; card.appendChild(st);
    const show = (t) => { msg = t; st.textContent = t; st.hidden = false; };
    folderBtn.addEventListener('click', async () => show(await exportToFolder()));
    zipBtn.addEventListener('click', () => show(downloadZip()));
    impBtn.addEventListener('click', () => file.click());
    file.addEventListener('change', async () => {
      const f = file.files && file.files[0]; if (!f) return;
      if (!window.confirm('Tuodaanko varmuuskopion sisältö? Uudet merkinnät lisätään nykyisten rinnalle, mitään ei poisteta.')) { show('Tuonti peruutettu'); return; }
      const res = importJson(await f.text()); msg = res.msg; L.rerender();
    });
    root.appendChild(card);
  }

  L.Export = { counts, buildFiles, makeZip, buildZipBytes, downloadZip, exportToFolder, importJson, renderCard, folderName };
})();
