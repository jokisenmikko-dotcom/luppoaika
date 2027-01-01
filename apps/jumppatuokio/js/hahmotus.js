function matCopy(m) {
  return m.map(function (r) { return r.slice(); });
}

function kaanna90(mat) {
  const r = mat.length;
  const s = mat[0].length;
  const u = [];
  for (let x = 0; x < s; x++) {
    u[x] = [];
    for (let y = r - 1; y >= 0; y--) u[x].push(mat[y][x]);
  }
  return u;
}

function peilaa(mat) {
  return mat.map(function (rivi) { return rivi.slice().reverse(); });
}

function kaannaN(mat, n) {
  let m = matCopy(mat);
  for (let i = 0; i < n; i++) m = kaanna90(m);
  return m;
}

function muotoHtml(mat, koko) {
  const rivit = mat.length;
  const sarak = mat[0].length;
  const px = koko || 120;
  let html = '<div class="muoto-ruudukko" style="width:' + px + "px;height:" + px + "px;grid-template-columns:repeat(" + sarak + ',1fr)">';
  for (let y = 0; y < rivit; y++) {
    for (let x = 0; x < sarak; x++) {
      const val = mat[y][x];
      const luokka = val === 2 ? "kolo" : (val ? "taynna" : "tyhja");
      html += '<div class="muoto-solu ' + luokka + '"></div>';
    }
  }
  html += "</div>";
  return html;
}

const HAHMO_MUODOT = [
  /* 3x3 muodot (16 kpl) */
  [[1, 0, 0], [1, 0, 0], [1, 1, 0]],
  [[1, 1, 1], [0, 1, 0], [0, 1, 0]],
  [[0, 1, 0], [0, 1, 0], [1, 1, 1]],
  [[1, 1, 0], [0, 1, 0], [0, 1, 1]],
  [[1, 1, 1], [1, 0, 0], [1, 0, 0]],
  [[1, 0, 1], [1, 1, 1], [0, 0, 0]],
  [[1, 1, 0], [1, 1, 0], [0, 1, 0]],
  [[0, 1, 1], [0, 1, 0], [1, 1, 0]],
  [[1, 1, 1], [0, 0, 1], [0, 1, 1]],
  [[1, 0, 0], [1, 1, 1], [0, 1, 0]],
  [[0, 1, 0], [1, 1, 1], [1, 0, 0]],
  [[1, 1, 0], [1, 0, 0], [1, 1, 1]],
  [[1, 0, 1], [1, 1, 0], [1, 0, 0]],
  [[0, 1, 1], [1, 1, 0], [1, 0, 0]],
  [[1, 1, 0], [0, 1, 1], [0, 0, 1]],
  [[1, 0, 0], [1, 1, 0], [0, 1, 1]],
  /* 4x4 muodot (8 kpl) */
  [[1, 0, 0, 0], [1, 0, 0, 0], [1, 1, 1, 0], [0, 0, 1, 0]],
  [[1, 1, 1, 0], [0, 1, 0, 0], [0, 1, 1, 0], [0, 0, 0, 0]],
  [[0, 1, 1, 0], [0, 1, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0]],
  [[1, 1, 0, 0], [0, 1, 1, 0], [0, 0, 1, 1], [0, 0, 0, 0]],
  [[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [0, 1, 0, 0]],
  [[0, 0, 1, 0], [1, 1, 1, 0], [1, 0, 0, 0], [1, 1, 0, 0]],
  [[1, 1, 1, 1], [1, 0, 0, 0], [1, 1, 0, 0], [0, 0, 0, 0]],
  [[0, 1, 0, 0], [1, 1, 1, 0], [0, 0, 1, 0], [0, 1, 1, 0]]
];

const HAHMO_NELIOT = [
  { rivit: 1, sarak: 1, vastaus: 1, selite: "Yksi neliö." },
  { rivit: 1, sarak: 2, vastaus: 2, selite: "Kaksi pientä neliötä vierekkäin." },
  { rivit: 1, sarak: 3, vastaus: 3, selite: "Kolme pientä neliötä vierekkäin." },
  { rivit: 1, sarak: 4, vastaus: 4, selite: "Neljä pientä neliötä vierekkäin." },
  { rivit: 2, sarak: 2, vastaus: 5, selite: "Neljä pientä ja yksi 2×2-neliö." },
  { rivit: 2, sarak: 3, vastaus: 8, selite: "Kuusi pientä ja kaksi 2×2-neliötä." },
  { rivit: 2, sarak: 4, vastaus: 11, selite: "Kahdeksan pientä ja kolme 2×2-neliötä." },
  { rivit: 2, sarak: 5, vastaus: 14, selite: "Kymmenen pientä ja neljä 2×2-neliötä." },
  { rivit: 3, sarak: 2, vastaus: 8, selite: "Kuusi pientä ja kaksi 2×2-neliötä." },
  { rivit: 3, sarak: 3, vastaus: 14, selite: "Yhdeksän pientä, neljä 2×2 ja yksi 3×3." },
  { rivit: 3, sarak: 4, vastaus: 20, selite: "12 pientä, 6 keskikokoista (2×2) ja 2 isoa (3×3)." },
  { rivit: 4, sarak: 4, vastaus: 30, selite: "16 pientä, 9 (2×2), 4 (3×3) ja 1 iso (4×4)." }
];

const HAHMO_TAYDENNYS = [
  /* 2x2 kuviot (12 kpl) */
  { koko: 2, ruutu: ["■", "●", "■", null], oikea: "●", vaarat: ["■", "▲", "◆"] },
  { koko: 2, ruutu: ["▲", "▲", "●", null], oikea: "●", vaarat: ["▲", "■", "◆"] },
  { koko: 2, ruutu: ["●", "■", "■", null], oikea: "●", vaarat: ["■", "▲", "◆"] },
  { koko: 2, ruutu: ["◆", "◆", "▲", null], oikea: "▲", vaarat: ["◆", "■", "●"] },
  { koko: 2, ruutu: ["★", "●", "★", null], oikea: "●", vaarat: ["★", "■", "▲"] },
  { koko: 2, ruutu: ["■", "◆", "◆", null], oikea: "■", vaarat: ["◆", "●", "▲"] },
  { koko: 2, ruutu: ["○", "●", "●", null], oikea: "○", vaarat: ["●", "■", "▲"] },
  { koko: 2, ruutu: ["▲", "★", "▲", null], oikea: "★", vaarat: ["▲", "●", "■"] },
  { koko: 2, ruutu: ["teal", "kulta", "kulta", null], oikea: "teal", vaarat: ["kulta", "tiili", "metsa"], vari: true },
  { koko: 2, ruutu: ["tiili", "tiili", "teal", null], oikea: "teal", vaarat: ["tiili", "kulta", "kerma"], vari: true },
  { koko: 2, ruutu: ["sininen", "kulta", "sininen", null], oikea: "kulta", vaarat: ["sininen", "tiili", "metsa"], vari: true },
  { koko: 2, ruutu: ["luumu", "metsa", "metsa", null], oikea: "luumu", vaarat: ["metsa", "kulta", "sininen"], vari: true },
  /* 3x3 matriisit (12 kpl: jokaisella rivillä ja sarakkeella samat 3 merkkiä/väriä kerran) */
  { koko: 3, ruutu: ["■", "●", "▲", "●", "▲", "■", "▲", "■", null], oikea: "●", vaarat: ["■", "▲", "◆"] },
  { koko: 3, ruutu: ["▲", "◆", "●", "◆", "●", "▲", "●", "▲", null], oikea: "◆", vaarat: ["▲", "●", "■"] },
  { koko: 3, ruutu: ["★", "■", "●", "●", "★", "■", "■", "●", null], oikea: "★", vaarat: ["■", "●", "▲"] },
  { koko: 3, ruutu: ["●", "○", "■", "■", "●", "○", "○", "■", null], oikea: "●", vaarat: ["○", "■", "▲"] },
  { koko: 3, ruutu: ["◆", "★", "▲", "▲", "◆", "★", "★", "▲", null], oikea: "◆", vaarat: ["★", "▲", "●"] },
  { koko: 3, ruutu: ["■", "■", "■", "●", "●", "●", "▲", "▲", null], oikea: "▲", vaarat: ["■", "●", "◆"] },
  { koko: 3, ruutu: ["★", "●", "▲", "★", "●", "▲", "★", "●", null], oikea: "▲", vaarat: ["★", "●", "■"] },
  { koko: 3, ruutu: ["◆", "■", "●", "◆", "■", "●", "◆", "■", null], oikea: "●", vaarat: ["◆", "■", "▲"] },
  { koko: 3, ruutu: ["teal", "kulta", "tiili", "kulta", "tiili", "teal", "tiili", "teal", null], oikea: "kulta", vaarat: ["teal", "tiili", "metsa"], vari: true },
  { koko: 3, ruutu: ["sininen", "kulta", "metsa", "metsa", "sininen", "kulta", "kulta", "metsa", null], oikea: "sininen", vaarat: ["kulta", "metsa", "tiili"], vari: true },
  { koko: 3, ruutu: ["luumu", "teal", "kulta", "luumu", "teal", "kulta", "luumu", "teal", null], oikea: "kulta", vaarat: ["luumu", "teal", "sininen"], vari: true },
  { koko: 3, ruutu: ["tiili", "tiili", "tiili", "sininen", "sininen", "sininen", "kulta", "kulta", null], oikea: "kulta", vaarat: ["tiili", "sininen", "metsa"], vari: true }
];

/* Palapeli: lauta (1 = täynnä, 2 = tyhjä kolo) ja oikea pala (1 = pala, 0 = tyhjä). */
const HAHMO_PALAPELIT = [
  /* 3x3 laudat (8 kpl) */
  {
    lauta: [[1, 1, 1], [1, 2, 2], [1, 2, 1]],
    pala: [[0, 0, 0], [0, 1, 1], [0, 1, 0]]
  },
  {
    lauta: [[2, 2, 1], [1, 2, 1], [1, 1, 1]],
    pala: [[1, 1, 0], [0, 1, 0], [0, 0, 0]]
  },
  {
    lauta: [[1, 2, 1], [1, 2, 1], [1, 2, 2]],
    pala: [[0, 1, 0], [0, 1, 0], [0, 1, 1]]
  },
  {
    lauta: [[1, 1, 1], [2, 2, 2], [1, 2, 1]],
    pala: [[0, 0, 0], [1, 1, 1], [0, 1, 0]]
  },
  {
    lauta: [[2, 1, 1], [2, 2, 1], [1, 2, 1]],
    pala: [[1, 0, 0], [1, 1, 0], [0, 1, 0]]
  },
  {
    lauta: [[1, 1, 2], [1, 2, 2], [1, 2, 1]],
    pala: [[0, 0, 1], [0, 1, 1], [0, 1, 0]]
  },
  {
    lauta: [[2, 2, 2], [1, 1, 2], [1, 1, 1]],
    pala: [[1, 1, 1], [0, 0, 1], [0, 0, 0]]
  },
  {
    lauta: [[1, 2, 2], [1, 2, 2], [1, 1, 1]],
    pala: [[0, 1, 1], [0, 1, 1], [0, 0, 0]]
  },
  /* 4x4 laudat (8 kpl) */
  {
    lauta: [[1, 1, 1, 1], [1, 2, 2, 1], [1, 2, 1, 1], [1, 2, 1, 1]],
    pala: [[0, 0, 0, 0], [0, 1, 1, 0], [0, 1, 0, 0], [0, 1, 0, 0]]
  },
  {
    lauta: [[1, 1, 1, 1], [1, 2, 1, 1], [1, 2, 2, 2], [1, 1, 1, 1]],
    pala: [[0, 0, 0, 0], [0, 1, 0, 0], [0, 1, 1, 1], [0, 0, 0, 0]]
  },
  {
    lauta: [[1, 1, 1, 1], [1, 2, 2, 1], [1, 1, 2, 2], [1, 1, 1, 1]],
    pala: [[0, 0, 0, 0], [0, 1, 1, 0], [0, 0, 1, 1], [0, 0, 0, 0]]
  },
  {
    lauta: [[1, 2, 1, 1], [1, 2, 2, 1], [1, 2, 1, 1], [1, 1, 1, 1]],
    pala: [[0, 1, 0, 0], [0, 1, 1, 0], [0, 1, 0, 0], [0, 0, 0, 0]]
  },
  {
    lauta: [[1, 1, 1, 1], [1, 2, 2, 2], [1, 1, 2, 1], [1, 1, 2, 1]],
    pala: [[0, 0, 0, 0], [0, 1, 1, 1], [0, 0, 1, 0], [0, 0, 1, 0]]
  },
  {
    lauta: [[1, 1, 2, 2], [1, 1, 2, 1], [1, 2, 2, 1], [1, 1, 1, 1]],
    pala: [[0, 0, 1, 1], [0, 0, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]
  },
  {
    lauta: [[1, 1, 1, 1], [2, 2, 1, 1], [1, 2, 2, 1], [1, 1, 2, 1]],
    pala: [[0, 0, 0, 0], [1, 1, 0, 0], [0, 1, 1, 0], [0, 0, 1, 0]]
  },
  {
    lauta: [[1, 1, 1, 1], [1, 2, 1, 2], [1, 2, 2, 2], [1, 1, 1, 1]],
    pala: [[0, 0, 0, 0], [0, 1, 0, 1], [0, 1, 1, 1], [0, 0, 0, 0]]
  }
];

function normalisoiPala(mat) {
  let minY = mat.length, maxY = -1, minX = mat[0].length, maxX = -1;
  for (let y = 0; y < mat.length; y++) {
    for (let x = 0; x < mat[0].length; x++) {
      if (mat[y][x]) {
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
    }
  }
  const koko = mat.length;
  const out = [];
  for (let y = 0; y < koko; y++) {
    out[y] = [];
    for (let x = 0; x < koko; x++) out[y][x] = 0;
  }
  if (maxY < minY) return out;
  const h = maxY - minY + 1;
  const w = maxX - minX + 1;
  const offY = Math.floor((koko - h) / 2);
  const offX = Math.floor((koko - w) / 2);
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      if (mat[y][x]) out[y - minY + offY][x - minX + offX] = 1;
    }
  }
  return out;
}

function muodotSamanlaiset(a, b) {
  if (a.length !== b.length || a[0].length !== b[0].length) return false;
  for (let y = 0; y < a.length; y++) {
    for (let x = 0; x < a[0].length; x++) {
      if (a[y][x] !== b[y][x]) return false;
    }
  }
  return true;
}

function teeHahmotus(maara) {
  const n = maara || TEHTAVIA.hahmotus;
  const tekijat = sekoita([
    tehtavaKierto,
    tehtavaNeliot,
    tehtavaTaydennys,
    tehtavaPeili,
    tehtavaPalapeli,
    tehtavaPalikat
  ]);
  const kaytetyt = new Set();
  const ulos = [];
  let i = 0;
  let suoj = 0;
  while (ulos.length < n && suoj++ < 60) {
    const t = tekijat[i % tekijat.length](kaytetyt);
    i++;
    if (t) {
      t.laji = "hahmotus";
      t.tyyppi = t.tyyppi || "valinta";
      ulos.push(t);
    }
  }
  return ulos.slice(0, n);
}

function tehtavaKierto() {
  const pohja = poimi(HAHMO_MUODOT);
  const samaKoko = HAHMO_MUODOT.filter(function (m) { return m.length === pohja.length; });
  const kierto = satunnais(1, 3);
  const oikea = kaannaN(pohja, kierto);
  const peili = peilaa(pohja);
  let vieras = poimi(samaKoko);
  let suoj = 0;
  while (muodotSamanlaiset(vieras, pohja) && suoj++ < 15) vieras = poimi(samaKoko);
  const vaaraKierto = kaannaN(vieras, satunnais(0, 3));
  const vajaa = matCopy(oikea);
  ulko:
  for (let y = 0; y < vajaa.length; y++) {
    for (let x = 0; x < vajaa[0].length; x++) {
      if (vajaa[y][x]) {
        vajaa[y][x] = 0;
        break ulko;
      }
    }
  }
  const ehdokkaat = [oikea, peili, vaaraKierto, vajaa];
  const vaihtoehdotMat = [];
  ehdokkaat.forEach(function (m) {
    const sama = vaihtoehdotMat.some(function (x) { return muodotSamanlaiset(x, m); });
    if (!sama) vaihtoehdotMat.push(m);
  });
  let suoj2 = 0;
  while (vaihtoehdotMat.length < 4 && suoj2++ < 40) {
    const extra = kaannaN(poimi(samaKoko), satunnais(0, 3));
    if (!vaihtoehdotMat.some(function (x) { return muodotSamanlaiset(x, extra); })) {
      vaihtoehdotMat.push(extra);
    }
  }
  const seko = sekoita(vaihtoehdotMat.slice(0, 4));
  let oikeaI = 0;
  seko.forEach(function (m, i) {
    if (muodotSamanlaiset(m, oikea)) oikeaI = i;
  });
  return {
    kysymys: "Mikä kuvio on sama, vain käännettynä?",
    esikatselu: '<div class="hahmo-kehys">' + muotoHtml(pohja, 140) + "</div>",
    vaihtoehdot: ["A", "B", "C", "D"],
    visuaalisetVaihtoehdot: seko.map(function (m) { return muotoHtml(m, 110); }),
    oikea: oikeaI,
    kuvio: true
  };
}

function tehtavaNeliot(kaytetyt) {
  const vapaat = HAHMO_NELIOT.filter(function (m) { return !kaytetyt || !kaytetyt.has("nel-" + m.rivit + "x" + m.sarak); });
  const m = poimi(vapaat.length ? vapaat : HAHMO_NELIOT);
  if (kaytetyt) kaytetyt.add("nel-" + m.rivit + "x" + m.sarak);
  const soluPx = m.sarak >= 5 || m.rivit >= 4 ? 38 : 48;
  let ruudukko = '<div class="neliolasku" style="grid-template-columns:repeat(' + m.sarak + ',auto)">';
  for (let i = 0; i < m.rivit * m.sarak; i++) {
    ruudukko += '<div class="ns" style="width:' + soluPx + "px;height:" + soluPx + 'px"></div>';
  }
  ruudukko += "</div>";
  const v = neljaLukua(m.vastaus);
  return {
    kysymys: "Kuinka monta neliötä näet?",
    esikatselu: '<div class="hahmo-kehys">' + ruudukko + "</div>",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea,
    selite: m.selite
  };
}

function kuvioSolu(sisalto, kysymys, vari) {
  if (kysymys) return '<div class="kuvio-solu kysymys">?</div>';
  if (vari || (sisalto && (sisalto.charAt(0) === "#" || sisalto.indexOf("var(") === 0))) {
    return '<div class="kuvio-solu" style="background:' + sisalto + '"></div>';
  }
  return '<div class="kuvio-solu">' + sisalto + "</div>";
}

function tehtavaTaydennys(kaytetyt) {
  const vapaat = HAHMO_TAYDENNYS.filter(function (m, idx) { return !kaytetyt || !kaytetyt.has("tay-" + idx); });
  const m = poimi(vapaat.length ? vapaat : HAHMO_TAYDENNYS);
  const idx = HAHMO_TAYDENNYS.indexOf(m);
  if (kaytetyt) kaytetyt.add("tay-" + idx);
  const varit = {
    teal: "var(--accent)",
    kulta: "var(--gold)",
    tiili: "var(--no)",
    metsa: "#1a7a45",
    kerma: "var(--paper)",
    sininen: "#2d5f9a",
    luumu: "#7b3f61"
  };
  function solu(arvo, kys) {
    if (kys) return kuvioSolu("", true);
    if (m.vari) return kuvioSolu(varit[arvo] || "#ccc", false, true);
    return kuvioSolu(arvo, false);
  }
  const luokka = m.koko === 3 ? "kuvio-3x3" : "kuvio-2x2";
  const ruutuHtml = '<div class="' + luokka + '">' +
    m.ruutu.map(function (arvo) { return solu(arvo, arvo === null); }).join("") +
    "</div>";
  const v = neljaTekstia(m.oikea, m.vaarat);
  const vis = v.vaihtoehdot.map(function (k) {
    if (m.vari) return '<div class="kuvio-solu" style="background:' + (varit[k] || "#ccc") + ';width:64px;height:64px;margin:0 auto"></div>';
    return '<div style="font-size:2em">' + k + "</div>";
  });
  return {
    kysymys: "Mikä pala täydentää kuvion?",
    esikatselu: ruutuHtml,
    vaihtoehdot: m.vari ? ["A", "B", "C", "D"] : v.vaihtoehdot,
    visuaalisetVaihtoehdot: vis,
    oikea: v.oikea,
    kuvio: true
  };
}

function tehtavaPeili() {
  const epaSym = HAHMO_MUODOT.filter(function (m) { return !muodotSamanlaiset(m, peilaa(m)); });
  const pohja = poimi(epaSym);
  const samaKoko = HAHMO_MUODOT.filter(function (m) { return m.length === pohja.length; });
  const oikea = peilaa(pohja);
  const kierto = kaannaN(pohja, satunnais(1, 3));
  let vieras = poimi(samaKoko);
  let suoj = 0;
  while ((muodotSamanlaiset(vieras, pohja) || muodotSamanlaiset(peilaa(vieras), oikea)) && suoj++ < 15) {
    vieras = poimi(samaKoko);
  }
  const toinen = peilaa(vieras);
  const sama = matCopy(pohja);
  const raaka = [oikea, kierto, toinen, sama];
  const vaihtoehdotMat = [];
  raaka.forEach(function (m) {
    if (!vaihtoehdotMat.some(function (x) { return muodotSamanlaiset(x, m); })) {
      vaihtoehdotMat.push(m);
    }
  });
  let suoj2 = 0;
  while (vaihtoehdotMat.length < 4 && suoj2++ < 40) {
    const extra = kaannaN(poimi(samaKoko), satunnais(0, 3));
    if (!vaihtoehdotMat.some(function (x) { return muodotSamanlaiset(x, extra); })) {
      vaihtoehdotMat.push(extra);
    }
  }
  const seko = sekoita(vaihtoehdotMat.slice(0, 4));
  let oikeaI = 0;
  seko.forEach(function (m, i) {
    if (muodotSamanlaiset(m, oikea)) oikeaI = i;
  });
  return {
    kysymys: "Mikä on peilikuva (vasen–oikea)?",
    esikatselu: '<div class="hahmo-kehys">' + muotoHtml(pohja, 140) + "</div>",
    vaihtoehdot: ["A", "B", "C", "D"],
    visuaalisetVaihtoehdot: seko.map(function (m) { return muotoHtml(m, 110); }),
    oikea: oikeaI,
    kuvio: true
  };
}

function tehtavaPalapeli(kaytetyt) {
  const vapaat = HAHMO_PALAPELIT.filter(function (_, idx) { return !kaytetyt || !kaytetyt.has("pala-" + idx); });
  const m = poimi(vapaat.length ? vapaat : HAHMO_PALAPELIT);
  const idx = HAHMO_PALAPELIT.indexOf(m);
  if (kaytetyt) kaytetyt.add("pala-" + idx);
  const oikeaNorm = normalisoiPala(m.pala);
  const koko = m.lauta.length;
  const vaihtoehdotMat = [oikeaNorm];
  const ehdokkaat = [
    normalisoiPala(peilaa(m.pala)),
    normalisoiPala(kaanna90(m.pala)),
    normalisoiPala(kaannaN(m.pala, 2)),
    normalisoiPala(kaannaN(m.pala, 3))
  ];
  ehdokkaat.forEach(function (c) {
    if (vaihtoehdotMat.length < 4 && !vaihtoehdotMat.some(function (x) { return muodotSamanlaiset(x, c); })) {
      vaihtoehdotMat.push(c);
    }
  });
  const muut = sekoita(HAHMO_PALAPELIT.filter(function (p) { return p.lauta.length === koko; }));
  muut.forEach(function (p) {
    const c = normalisoiPala(p.pala);
    if (vaihtoehdotMat.length < 4 && !vaihtoehdotMat.some(function (x) { return muodotSamanlaiset(x, c); })) {
      vaihtoehdotMat.push(c);
    }
  });
  const seko = sekoita(vaihtoehdotMat.slice(0, 4));
  let oikeaI = 0;
  seko.forEach(function (x, i) {
    if (muodotSamanlaiset(x, oikeaNorm)) oikeaI = i;
  });
  return {
    kysymys: "Mikä pala sopii keltaiseen koloon (ilman kääntämistä)?",
    esikatselu: '<div class="hahmo-kehys">' + muotoHtml(m.lauta, 148) + "</div>",
    vaihtoehdot: ["A", "B", "C", "D"],
    visuaalisetVaihtoehdot: seko.map(function (x) { return muotoHtml(x, 110); }),
    oikea: oikeaI,
    kuvio: true
  };
}

function tehtavaPalikat(kaytetyt) {
  const vapaat = HAHMO_MUODOT.filter(function (_, idx) { return !kaytetyt || !kaytetyt.has("pal-" + idx); });
  const m = poimi(vapaat.length ? vapaat : HAHMO_MUODOT);
  const idx = HAHMO_MUODOT.indexOf(m);
  if (kaytetyt) kaytetyt.add("pal-" + idx);
  let maara = 0;
  for (let y = 0; y < m.length; y++) {
    for (let x = 0; x < m[0].length; x++) {
      if (m[y][x]) maara++;
    }
  }
  const v = neljaLukua(maara);
  return {
    kysymys: "Kuinka monta palikkaa kuviossa on?",
    esikatselu: '<div class="hahmo-kehys">' + muotoHtml(m, 140) + "</div>",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea,
    selite: "Kuviossa on " + maara + " palikkaa."
  };
}
