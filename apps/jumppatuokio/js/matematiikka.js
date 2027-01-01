const MAT_ARKIELAMA = [
  { kysymys: "Kahvipöydässä on 4 kuppia, ja jokaiseen kaadetaan 2 dl kahvia. Montako desilitraa kahvia kuluu yhteensä?", oikea: 8, selite: "4 × 2 = 8 dl" },
  { kysymys: "Leivotaan 24 pullaa ja jaetaan ne tasan 4 lautaselle. Montako pullaa tulee yhdelle lautaselle?", oikea: 6, selite: "24 ÷ 4 = 6 pullaa" },
  { kysymys: "Torilta ostetaan 3 kg perunoita hintaan 2 € / kg ja lisäksi 4 € mansikkarasia. Paljonko ostokset maksavat yhteensä?", oikea: 10, selite: "3 × 2 + 4 = 10 €" },
  { kysymys: "Sauna alkaa lämmetä klo 17.15 ja lämpiää 45 minuuttia. Moneltako sauna on valmis? (Anna tasatunti)", oikea: 18, selite: "17.15 + 45 min = klo 18" },
  { kysymys: "Kananmunakennoissa on 6 munaa kussakin. Jos ostat 3 kennoa ja käytät 4 munaa leivontaan, montako munaa jää?", oikea: 14, selite: "3 × 6 − 4 = 14 munaa" },
  { kysymys: "Kasvimaalla on 5 riviä porkkanoita, ja jokaisessa rivissä kasvaa 12 porkkanaa. Montako porkkanaa on yhteensä?", oikea: 60, selite: "5 × 12 = 60 porkkanaa" },
  { kysymys: "Ajomatka mökille on 90 km. Kun on ajettu 35 km, montako kilometriä on vielä jäljellä?", oikea: 55, selite: "90 − 35 = 55 km" },
  { kysymys: "Pihalla on 3 puupinoa, ja jokaisessa pinossa on 15 halkoa. Montako halkoa on yhteensä?", oikea: 45, selite: "3 × 15 = 45 halkoa" },
  { kysymys: "Mustikoita kerättiin aamulla 7 litraa ja iltapäivällä 5 litraa. Niistä 3 litraa syötiin heti. Montako litraa jäi pakastimeen?", oikea: 9, selite: "7 + 5 − 3 = 9 litraa" },
  { kysymys: "Bussilippu maksaa 4 €. Paljonko jää takaisin 20 € setelistä, kun ostetaan 3 lippua?", oikea: 8, selite: "20 − 3 × 4 = 8 €" },
  { kysymys: "Kukkapenkkiin istutetaan 18 tulppaania kolmeen yhtä suureen riviin. Montako tulppaania on yhdessä rivissä?", oikea: 6, selite: "18 ÷ 3 = 6 tulppaania" },
  { kysymys: "Kirjassa on 120 sivua. Jos luet 30 sivua päivässä, monessako päivässä kirja on luettu?", oikea: 4, selite: "120 ÷ 30 = 4 päivää" },
  { kysymys: "Lämpömittari näytti aamulla +8 astetta ja päivällä lämpötila nousi 9 astetta. Paljonko mittari näytti päivällä?", oikea: 17, selite: "8 + 9 = 17 astetta" },
  { kysymys: "Piirakka leikataan 12 palaksi. Viisi vierasta syö kukin 2 palaa. Montako palaa jää jäljelle?", oikea: 2, selite: "12 − 5 × 2 = 2 palaa" },
  { kysymys: "Kaupassa omena maksaa 1 € ja kahvipaketti 6 €. Paljonko maksavat 4 omenaa ja 2 kahvipakettia yhteensä?", oikea: 16, selite: "4 × 1 + 2 × 6 = 16 €" },
  { kysymys: "Kävelylenkki kestää 25 minuuttia menomatkalla ja 20 minuuttia paluumatkalla. Montako minuuttia lenkki kestää yhteensä?", oikea: 45, selite: "25 + 20 = 45 minuuttia" },
  { kysymys: "Pellon reuna on 14 metriä pitkä ja toinen sivu 6 metriä. Paljonko on suorakulmaisen alueen ympärysmitta metreinä?", oikea: 40, selite: "2 × (14 + 6) = 40 m" },
  { kysymys: "Ämpäriin mahtuu 10 litraa vettä. Jos kaivoon tehdään 4 reissua täysillä ämpäreillä, montako litraa vettä saadaan?", oikea: 40, selite: "4 × 10 = 40 litraa" },
  { kysymys: "Korissa on 28 omenaa. Puolet annetaan naapurille. Montako omenaa jää koriin?", oikea: 14, selite: "28 ÷ 2 = 14 omenaa" },
  { kysymys: "Maitopurkissa on 1 litra eli 10 dl maitoa. Kuinka monta 2 dl lasillista siitä saa?", oikea: 5, selite: "10 ÷ 2 = 5 lasillista" },
  { kysymys: "Juna lähtee klo 11.20 ja matka kestää 30 minuuttia. Montako minuuttia yli yhdentoista juna on perillä?", oikea: 50, selite: "20 + 30 = 50 (klo 11.50)" },
  { kysymys: "Puutarhassa on 4 omenapuuta ja 7 marjapensasta. Jos istutetaan vielä 5 pensasta, montako puuta ja pensasta on yhteensä?", oikea: 16, selite: "4 + 7 + 5 = 16" },
  { kysymys: "Päivän lehdessä on 32 sivua. Olet lukenut 19 sivua. Montako sivua on vielä lukematta?", oikea: 13, selite: "32 − 19 = 13 sivua" },
  { kysymys: "Navetassa on 16 lehmää ja 9 vasikkaa. Montako eläintä on yhteensä?", oikea: 25, selite: "16 + 9 = 25 eläintä" },
  { kysymys: "Kaksi ystävää jakaa 50 € ravintolalaskun tasan. Paljonko kumpikin maksaa euroina?", oikea: 25, selite: "50 ÷ 2 = 25 €" },
  { kysymys: "Viikossa on 7 päivää. Montako päivää on kuudessa viikossa?", oikea: 42, selite: "6 × 7 = 42 päivää" },
  { kysymys: "Ruisleipä maksaa 3 €. Montako leipää saa 18 eurolla?", oikea: 6, selite: "18 ÷ 3 = 6 leipää" },
  { kysymys: "Lankakerässä on 80 metriä lankaa. Sukkaan kuluu 55 metriä. Montako metriä jää jäljelle?", oikea: 25, selite: "80 − 55 = 25 metriä" },
  { kysymys: "Kissa nukkuu 14 tuntia vuorokaudessa. Montako tuntia vuorokaudesta (24 h) se on hereillä?", oikea: 10, selite: "24 − 14 = 10 tuntia" },
  { kysymys: "Tunnissa on 60 minuuttia. Montako minuuttia on puolessatoista tunnissa?", oikea: 90, selite: "60 + 30 = 90 minuuttia" }
];

function teeMatematiikka(maara) {
  const n = maara || TEHTAVIA.matematiikka;
  const tekijat = sekoita([
    tehtavaYhteen,
    tehtavaVahennys,
    tehtavaKerto,
    tehtavaJako,
    tehtavaJono,
    tehtavaPuuttuva,
    tehtavaSuurin,
    tehtavaPienin,
    tehtavaKaksivaihe,
    tehtavaArkielama,
    tehtavaLahin
  ]);
  const ulos = [];
  const kaytetyt = new Set();
  let suoj = 0;
  while (ulos.length < n && suoj++ < 120) {
    const fn = tekijat[ulos.length % tekijat.length];
    const t = fn(kaytetyt);
    if (!t) continue;
    if (kaytetyt.has(t.avain)) continue;
    kaytetyt.add(t.avain);
    t.laji = "matematiikka";
    t.tyyppi = t.tyyppi || "valinta";
    ulos.push(t);
  }
  return sekoita(ulos).slice(0, n);
}

function tehtavaYhteen() {
  const a = satunnais(6, 58);
  const b = satunnais(3, 42);
  const vastaus = a + b;
  const v = neljaLukua(vastaus);
  return {
    avain: "y+" + a + "+" + b,
    kysymys: "Paljonko on " + a + " + " + b + "?",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaVahennys() {
  const a = satunnais(18, 95);
  const b = satunnais(4, Math.min(45, a - 2));
  const vastaus = a - b;
  const v = neljaLukua(vastaus);
  return {
    avain: "y-" + a + "-" + b,
    kysymys: "Paljonko on " + a + " − " + b + "?",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaKerto() {
  const a = satunnais(2, 12);
  const b = satunnais(3, 10);
  const vastaus = a * b;
  const v = neljaLukua(vastaus);
  return {
    avain: "y*" + a + "*" + b,
    kysymys: "Paljonko on " + a + " × " + b + "?",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaJako() {
  const b = satunnais(2, 10);
  const vastaus = satunnais(2, 12);
  const a = b * vastaus;
  const v = neljaLukua(vastaus);
  return {
    avain: "y/" + a + "/" + b,
    kysymys: "Paljonko on " + a + " ÷ " + b + "?",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaJono() {
  const mallit = [
    function () {
      const alku = satunnais(1, 15);
      const askel = satunnais(2, 9);
      const jono = [alku, alku + askel, alku + 2 * askel, alku + 3 * askel];
      return { jono: jono, seuraava: alku + 4 * askel, selite: "+" + askel };
    },
    function () {
      const alku = satunnais(2, 6);
      const jono = [alku, alku * 2, alku * 4, alku * 8];
      return { jono: jono, seuraava: alku * 16, selite: "×2" };
    },
    function () {
      const alku = satunnais(25, 80);
      const askel = satunnais(3, 9);
      const jono = [alku, alku - askel, alku - 2 * askel, alku - 3 * askel];
      return { jono: jono, seuraava: alku - 4 * askel, selite: "−" + askel };
    },
    function () {
      return { jono: [1, 4, 9, 16], seuraava: 25, selite: "neliöt" };
    },
    function () {
      return { jono: [4, 9, 16, 25], seuraava: 36, selite: "neliöt2" };
    },
    function () {
      return { jono: [2, 3, 5, 8], seuraava: 13, selite: "fibo" };
    },
    function () {
      return { jono: [1, 1, 2, 3, 5], seuraava: 8, selite: "fibo1" };
    },
    function () {
      return { jono: [1, 3, 6, 10], seuraava: 15, selite: "kolmio" };
    },
    function () {
      const alku = satunnais(1, 6);
      return { jono: [alku, alku + 1, alku + 3, alku + 6], seuraava: alku + 10, selite: "delta" };
    },
    function () {
      return { jono: [5, 10, 15, 20], seuraava: 25, selite: "+5" };
    },
    function () {
      return { jono: [64, 32, 16, 8], seuraava: 4, selite: "puolitus" };
    },
    function () {
      return { jono: [96, 48, 24, 12], seuraava: 6, selite: "puolitus2" };
    },
    function () {
      return { jono: [1, 8, 27, 64], seuraava: 125, selite: "kuutiot" };
    },
    function () {
      return { jono: [11, 22, 33, 44], seuraava: 55, selite: "+11" };
    },
    function () {
      return { jono: [15, 30, 45, 60], seuraava: 75, selite: "+15" };
    },
    function () {
      return { jono: [25, 50, 75, 100], seuraava: 125, selite: "+25" };
    },
    function () {
      const alku = satunnais(10, 20);
      return { jono: [alku, alku + 5, alku + 3, alku + 8, alku + 6], seuraava: alku + 11, selite: "+5,-2" };
    },
    function () {
      return { jono: [2, 6, 12, 20], seuraava: 30, selite: "n(n+1)" };
    }
  ];
  const m = poimi(mallit)();
  const v = neljaLukua(m.seuraava);
  return {
    avain: "jono-" + m.jono.join("-") + "-" + m.selite,
    kysymys: "Mikä luku jatkaa jonoa?",
    esikatselu: laattaRivi(m.jono.map(String).concat(["?"]), m.jono.length),
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaPuuttuva() {
  const tyyppi = satunnais(0, 4);
  let vastaus, osat, tyhja, avain;
  if (tyyppi === 0) {
    const a = satunnais(8, 40);
    const c = satunnais(a + 5, a + 40);
    vastaus = c - a;
    osat = [String(a), "+", "□", "=", String(c)];
    tyhja = 2;
    avain = "puu+" + a + "+" + c;
  } else if (tyyppi === 1) {
    const b = satunnais(6, 30);
    const c = satunnais(b + 8, b + 45);
    vastaus = c - b;
    osat = ["□", "+", String(b), "=", String(c)];
    tyhja = 0;
    avain = "puu-a-" + b + "-" + c;
  } else if (tyyppi === 2) {
    const a = satunnais(20, 80);
    const b = satunnais(4, 25);
    const c = a - b;
    vastaus = b;
    osat = [String(a), "−", "□", "=", String(c)];
    tyhja = 2;
    avain = "puu-" + a + "-" + c;
  } else if (tyyppi === 3) {
    const a = satunnais(2, 9);
    const b = satunnais(3, 9);
    const c = a * b;
    vastaus = a;
    osat = ["□", "×", String(b), "=", String(c)];
    tyhja = 0;
    avain = "puu*" + b + "*" + c;
  } else {
    const b = satunnais(2, 8);
    const c = satunnais(3, 9);
    const a = b * c;
    vastaus = b;
    osat = [String(a), "÷", "□", "=", String(c)];
    tyhja = 2;
    avain = "puu/" + a + "/" + c;
  }
  const v = neljaLukua(vastaus);
  return {
    avain: avain,
    kysymys: "Mikä luku puuttuu?",
    esikatselu: laattaRivi(osat, tyhja),
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function teeNeljaIlmaisua() {
  const ilmaisut = [];
  function lisaa(txt, arvo) {
    ilmaisut.push({ txt: txt, arvo: arvo });
  }
  const a = satunnais(3, 9);
  const b = satunnais(4, 9);
  lisaa(a + " × " + b, a * b);
  const c = satunnais(10, 40);
  const d = satunnais(5, 30);
  lisaa(c + " + " + d, c + d);
  const e = satunnais(30, 90);
  const f = satunnais(5, 25);
  lisaa(e + " − " + f, e - f);
  const g = satunnais(4, 9);
  const h = g * satunnais(3, 8);
  lisaa(h + " ÷ " + g, h / g);
  const uniq = [];
  const naytetyt = new Set();
  sekoita(ilmaisut).forEach(function (x) {
    if (!naytetyt.has(x.arvo) && uniq.length < 4) {
      naytetyt.add(x.arvo);
      uniq.push(x);
    }
  });
  while (uniq.length < 4) {
    const n = satunnais(8, 70);
    if (!naytetyt.has(n)) {
      naytetyt.add(n);
      uniq.push({ txt: String(n), arvo: n });
    }
  }
  return sekoita(uniq.slice(0, 4));
}

function tehtavaSuurin() {
  const vaih = teeNeljaIlmaisua();
  let paras = 0;
  vaih.forEach(function (x, i) {
    if (x.arvo > vaih[paras].arvo) paras = i;
  });
  return {
    avain: "suur-" + vaih.map(function (x) { return x.txt; }).join("|"),
    kysymys: "Mikä näistä on suurin?",
    vaihtoehdot: vaih.map(function (x) { return x.txt; }),
    oikea: paras
  };
}

function tehtavaPienin() {
  const vaih = teeNeljaIlmaisua();
  let pienin = 0;
  vaih.forEach(function (x, i) {
    if (x.arvo < vaih[pienin].arvo) pienin = i;
  });
  return {
    avain: "pien-" + vaih.map(function (x) { return x.txt; }).join("|"),
    kysymys: "Mikä näistä on pienin?",
    vaihtoehdot: vaih.map(function (x) { return x.txt; }),
    oikea: pienin
  };
}

function tehtavaKaksivaihe() {
  const tyyppi = satunnais(0, 3);
  let kysymys, vastaus, avain;
  if (tyyppi === 0) {
    const a = satunnais(3, 8);
    const b = satunnais(3, 9);
    const c = satunnais(4, 15);
    vastaus = a * b + c;
    kysymys = "Paljonko on " + a + " × " + b + " + " + c + "?";
    avain = "kv0-" + a + "-" + b + "-" + c;
  } else if (tyyppi === 1) {
    const a = satunnais(4, 12);
    const b = satunnais(3, 10);
    const c = satunnais(2, 5);
    vastaus = (a + b) * c;
    kysymys = "Paljonko on (" + a + " + " + b + ") × " + c + "?";
    avain = "kv1-" + a + "-" + b + "-" + c;
  } else if (tyyppi === 2) {
    const b = satunnais(2, 6);
    const c = satunnais(3, 7);
    const a = b * c + satunnais(8, 30);
    vastaus = a - b * c;
    kysymys = "Paljonko on " + a + " − " + b + " × " + c + "?";
    avain = "kv2-" + a + "-" + b + "-" + c;
  } else {
    const b = satunnais(2, 8);
    const q = satunnais(3, 10);
    const a = b * q;
    const c = satunnais(5, 20);
    vastaus = q + c;
    kysymys = "Paljonko on (" + a + " ÷ " + b + ") + " + c + "?";
    avain = "kv3-" + a + "-" + b + "-" + c;
  }
  const v = neljaLukua(vastaus);
  return {
    avain: avain,
    kysymys: kysymys,
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaArkielama(kaytetyt) {
  const vapaat = MAT_ARKIELAMA.filter(function (x, idx) {
    return !kaytetyt || !kaytetyt.has("arki-" + idx);
  });
  const m = poimi(vapaat.length ? vapaat : MAT_ARKIELAMA);
  const idx = MAT_ARKIELAMA.indexOf(m);
  const v = neljaLukua(m.oikea);
  return {
    avain: "arki-" + idx,
    kysymys: m.kysymys,
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea,
    selite: m.selite
  };
}

function tehtavaLahin() {
  const mallit = [
    { txt: "19 × 5", oikea: 100, vaih: ["60", "80", "100", "130"] },
    { txt: "49 + 52", oikea: 100, vaih: ["70", "100", "130", "160"] },
    { txt: "31 × 3", oikea: 90, vaih: ["60", "90", "120", "150"] },
    { txt: "98 − 29", oikea: 70, vaih: ["40", "70", "90", "110"] },
    { txt: "21 × 4", oikea: 80, vaih: ["50", "80", "110", "140"] },
    { txt: "62 + 59", oikea: 120, vaih: ["90", "120", "150", "180"] },
    { txt: "148 − 51", oikea: 100, vaih: ["70", "100", "130", "160"] },
    { txt: "29 × 2", oikea: 60, vaih: ["40", "60", "80", "100"] },
    { txt: "39 + 42", oikea: 80, vaih: ["50", "80", "110", "130"] },
    { txt: "48 × 2", oikea: 100, vaih: ["70", "100", "130", "160"] },
    { txt: "79 + 72", oikea: 150, vaih: ["110", "150", "190", "220"] },
    { txt: "199 − 48", oikea: 150, vaih: ["100", "150", "180", "210"] }
  ];
  const m = poimi(mallit);
  const vaih = sekoita(m.vaih);
  return {
    avain: "lahin-" + m.txt,
    kysymys: "Mikä pyöreä luku on lähimpänä tulosta " + m.txt + "?",
    vaihtoehdot: vaih,
    oikea: vaih.indexOf(String(m.oikea))
  };
}
