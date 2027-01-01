let _rng = null;

function _satunnaisLuku() {
  return _rng ? _rng() : Math.random();
}

function luoSiemenRng(teksti) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < teksti.length; i++) {
    h ^= teksti.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  let a = h || 123456789;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function paivanAvain() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const p = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + p;
}

function kaytaSiementa(avain, fn) {
  const edellinen = _rng;
  _rng = luoSiemenRng(String(avain));
  try {
    return fn();
  } finally {
    _rng = edellinen;
  }
}

function satunnais(min, max) {
  return min + Math.floor(_satunnaisLuku() * (max - min + 1));
}

function sekoita(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(_satunnaisLuku() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}

function poimi(arr) {
  return arr[Math.floor(_satunnaisLuku() * arr.length)];
}

function poimiMonta(arr, n) {
  return sekoita(arr).slice(0, n);
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function neljaLukua(oikea) {
  const set = new Set([oikea]);
  let suoj = 0;
  const span = Math.max(3, Math.round(Math.abs(oikea) * 0.25) || 4);
  while (set.size < 4 && suoj++ < 100) {
    const d = satunnais(1, span);
    const merkki = _satunnaisLuku() < 0.5 ? -1 : 1;
    const v = oikea + merkki * d;
    if (v !== oikea && v >= 0) set.add(v);
  }
  let lisa = 1;
  while (set.size < 4) {
    const v = oikea + lisa;
    if (v >= 0) set.add(v);
    lisa++;
  }
  const vaih = sekoita(Array.from(set));
  return {
    vaihtoehdot: vaih.map(String),
    oikea: vaih.indexOf(oikea)
  };
}

function neljaTekstia(oikea, vaarat) {
  const uniq = [];
  const nayt = String(oikea);
  uniq.push(nayt);
  sekoita(vaarat).forEach(function (v) {
    const s = String(v);
    if (s !== nayt && uniq.indexOf(s) === -1) uniq.push(s);
  });
  let i = 1;
  while (uniq.length < 4) {
    const s = nayt + String.fromCharCode(65 + i);
    if (uniq.indexOf(s) === -1) uniq.push(s);
    i++;
  }
  const vaih = sekoita(uniq.slice(0, 4));
  return {
    vaihtoehdot: vaih,
    oikea: vaih.indexOf(nayt)
  };
}

function laattaRivi(osat, tyhjaIndeksi) {
  return '<div class="laatta-rivi">' + osat.map(function (osa, i) {
    const luokka = i === tyhjaIndeksi ? "laatta tyhja" : "laatta";
    return '<span class="' + luokka + '">' + escapeHtml(osa) + "</span>";
  }).join("") + "</div>";
}

let _audioCtx = null;
function audioCtx() {
  if (!_audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    _audioCtx = new AC();
  }
  return _audioCtx;
}

function soitaAani(taajuus, kesto, tyyppi) {
  if (!window.jumppaAsetukset || !jumppaAsetukset.sound) return;
  try {
    const ctx = audioCtx();
    if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = tyyppi || "sine";
    o.frequency.value = taajuus;
    g.gain.setValueAtTime(0.07, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + kesto);
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + kesto);
  } catch (e) { /* hiljaa */ }
}

function soitaOikein() {
  soitaAani(523, 0.12);
  setTimeout(function () { soitaAani(659, 0.16); }, 90);
}

function soitaVaarin() {
  soitaAani(196, 0.22, "triangle");
}

function soitaNaps() {
  soitaAani(440, 0.08);
}

function tasoNimi(osuus) {
  if (osuus >= 0.95) return { id: "mestari", nimi: "Aivomestari" };
  if (osuus >= 0.8) return { id: "terava", nimi: "Teräväpäinen" };
  if (osuus >= 0.6) return { id: "virkea", nimi: "Virkeä mieli" };
  if (osuus >= 0.4) return { id: "vauhti", nimi: "Hyvä vauhti" };
  return { id: "alku", nimi: "Alkuverryttely" };
}

function naytaNakyma(id) {
  document.querySelectorAll(".nakyma").forEach(function (el) {
    el.classList.toggle("piilossa", el.id !== id);
  });
}

function kaytaFonttia(asteikko) {
  document.documentElement.setAttribute("data-fontti", asteikko || "suuri");
}
