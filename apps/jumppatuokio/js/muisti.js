const MUISTI_TEEMAT = [
  {
    nimi: "Maaseutu",
    sanat: [
      "lehmä", "hevonen", "lammas", "kana", "kukko", "vasikka",
      "traktori", "navetta", "pelto", "aitta", "lato", "heinä",
      "kaura", "ruis", "ohra", "niitty", "piha", "kaivo",
      "kärry", "aita"
    ]
  },
  {
    nimi: "Luonto",
    sanat: [
      "järvi", "metsä", "koivu", "kuusi", "mänty", "kataja",
      "orava", "karhu", "joutsen", "pääsky", "harakka", "kettu",
      "sammal", "kallio", "polku", "saari", "lahti", "puro",
      "sieni", "mustikka"
    ]
  },
  {
    nimi: "Keittiö",
    sanat: [
      "kahvi", "pulla", "maito", "leipä", "voi", "juusto",
      "piirakka", "puuro", "keitto", "tee", "kerma", "sokeri",
      "kuppi", "lautanen", "lusikka", "kattila", "pannu", "uuni",
      "kannu", "veitsi"
    ]
  },
  {
    nimi: "Puutarha",
    sanat: [
      "omena", "peruna", "porkkana", "sipuli", "kurkku", "tomaatti",
      "mansikka", "vadelma", "puolukka", "herukka", "raparperi", "päärynä",
      "ruusu", "tulppaani", "voikukka", "apila", "lapio", "harava",
      "kastelukannu", "kasvimaa"
    ]
  },
  {
    nimi: "Koti ja sauna",
    sanat: [
      "sauna", "kiuas", "vihta", "lauteet", "pyyhe", "ämpäri",
      "sohva", "pöytä", "tuoli", "lamppu", "matto", "verho",
      "kirja", "lehti", "kello", "kynttilä", "avain", "peili",
      "tyyny", "huopa"
    ]
  },
  {
    nimi: "Sää ja vuodenajat",
    sanat: [
      "aurinko", "sade", "lumi", "tuuli", "pilvi", "sumu",
      "pakkanen", "helle", "pouta", "myrsky", "ukkonen", "sateenkaari",
      "kevät", "kesä", "syksy", "talvi", "aamu", "ilta",
      "hanki", "jää"
    ]
  }
];

const MUISTI_SANAT = MUISTI_TEEMAT.reduce(function (acc, t) {
  return acc.concat(t.sanat);
}, []);

const MUISTI_SYMBOLI_TEEMAT = [
  { nimi: "Kuviot", merkit: ["★", "●", "▲", "■", "◆", "♥", "♣", "♠"] },
  { nimi: "Luonto", merkit: ["🌲", "🌸", "🍀", "🍄", "🌻", "🍁", "🌿"] },
  { nimi: "Maaseutu", merkit: ["🐄", "🐎", "🐑", "🐓", "🚜", "🌾", "🌻"] },
  { nimi: "Keittiö", merkit: ["☕", "🍞", "🍎", "🥕", "🧀", "🍰", "🥣"] },
  { nimi: "Sää", merkit: ["☀️", "🌙", "⭐", "☁️", "🌧️", "❄️", "🌈"] },
  { nimi: "Koti", merkit: ["🎵", "🔔", "🕯️", "🔑", "📚", "🕰️", "🪴"] },
  { nimi: "Eläimet", merkit: ["🐱", "🐶", "🦊", "🦉", "🐝", "🦋", "🦔"] },
  { nimi: "Matka", merkit: ["🚲", "🚗", "⛵", "🚂", "✈️", "🧭", "⚓"] }
];

function teeMuisti(maara) {
  const n = maara || TEHTAVIA.muisti;
  const tekijat = sekoita([
    tehtavaFlashLuvut,
    tehtavaFlashSanat,
    tehtavaFlashJarjestys,
    tehtavaFlashPuuttuva,
    tehtavaFlashKuvat,
    tehtavaSimon,
    tehtavaParit
  ]);
  const ulos = [];
  let i = 0;
  let suoj = 0;
  while (ulos.length < n && suoj++ < 50) {
    const t = tekijat[i % tekijat.length](ulos.length);
    i++;
    if (t) {
      t.laji = "muisti";
      ulos.push(t);
    }
  }
  return ulos.slice(0, n);
}

function tehtavaFlashLuvut() {
  const maara = satunnais(4, 6);
  const luvut = [];
  while (luvut.length < maara) {
    const x = satunnais(1, 35);
    if (luvut.indexOf(x) === -1) luvut.push(x);
  }
  const oikea = poimi(luvut);
  const vaarat = [];
  while (vaarat.length < 5) {
    const x = satunnais(1, 40);
    if (luvut.indexOf(x) === -1 && vaarat.indexOf(x) === -1) vaarat.push(x);
  }
  const v = neljaTekstia(String(oikea), vaarat.map(String));
  return {
    tyyppi: "flash",
    kysymys: "Mikä näistä luvuista näkyi?",
    naytto: luvut.map(String),
    kesto: 3200,
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaFlashSanat() {
  const maara = satunnais(4, 5);
  const kaytaTeema = satunnais(0, 1) === 0;
  const allas = kaytaTeema ? poimi(MUISTI_TEEMAT).sanat : MUISTI_SANAT;
  const sanat = poimiMonta(allas, maara);
  const oikea = poimi(sanat);
  const vaarat = allas.filter(function (s) { return sanat.indexOf(s) === -1; });
  const v = neljaTekstia(oikea, poimiMonta(vaarat, 6));
  return {
    tyyppi: "flash",
    kysymys: "Mikä näistä sanoista näkyi?",
    naytto: sanat,
    kesto: 3400,
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaFlashPuuttuva() {
  const teema = poimi(MUISTI_TEEMAT);
  const sanat = poimiMonta(teema.sanat, 4);
  const poistettuI = satunnais(0, sanat.length - 1);
  const oikea = sanat[poistettuI];
  const jaljella = sanat.filter(function (_, idx) { return idx !== poistettuI; });
  const vaarat = teema.sanat.filter(function (s) { return sanat.indexOf(s) === -1; });
  const v = neljaTekstia(oikea, poimiMonta(vaarat, 6));
  return {
    tyyppi: "flash",
    kysymys: "Mikä sana jäi puuttumaan?",
    naytto: sanat,
    esikatselu: laattaRivi(jaljella.concat(["?"]), jaljella.length),
    kesto: 3600,
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaFlashKuvat() {
  const teema = poimi(MUISTI_SYMBOLI_TEEMAT);
  const naytto = poimiMonta(teema.merkit, 4);
  const oikea = poimi(naytto);
  const vaarat = teema.merkit.filter(function (m) { return naytto.indexOf(m) === -1; });
  const v = neljaTekstia(oikea, vaarat);
  return {
    tyyppi: "flash",
    kysymys: "Mikä näistä merkeistä näkyi?",
    naytto: naytto,
    kesto: 3200,
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea,
    kuvioTeksti: true
  };
}

function tehtavaFlashJarjestys() {
  const maara = 4;
  const luvut = [];
  while (luvut.length < maara) {
    const x = satunnais(10, 49);
    if (luvut.indexOf(x) === -1) luvut.push(x);
  }
  const kohta = satunnais(0, 3);
  const sanat = ["ensimmäisenä", "toisena", "kolmantena", "viimeisenä"];
  const oikea = luvut[kohta];
  const vaarat = luvut.filter(function (_, i) { return i !== kohta; });
  while (vaarat.length < 3) {
    const x = satunnais(10, 49);
    if (luvut.indexOf(x) === -1 && vaarat.indexOf(x) === -1) vaarat.push(x);
  }
  const v = neljaTekstia(String(oikea), vaarat.map(String));
  return {
    tyyppi: "flash",
    kysymys: "Mikä luku oli " + sanat[kohta] + "?",
    naytto: luvut.map(String),
    kesto: 3500,
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaSimon(indeksi) {
  const pituus = 3 + Math.min(2, indeksi % 3);
  const jono = [];
  for (let i = 0; i < pituus; i++) jono.push(satunnais(0, 8));
  return {
    tyyppi: "simon",
    kysymys: "Toista valoisa jono.",
    jono: jono,
    oikeaTeksti: "Jono oli " + jono.map(function (n) { return n + 1; }).join("–") + " (ruudut 1–9)."
  };
}

function tehtavaParit(indeksi) {
  const teema = poimi(MUISTI_SYMBOLI_TEEMAT);
  const parimaara = (indeksi && indeksi >= 4) ? 4 : 3;
  const merkit = sekoita(teema.merkit).slice(0, parimaara);
  const kortit = sekoita(merkit.concat(merkit));
  return {
    tyyppi: "parit",
    kysymys: parimaara === 4 ? "Etsi neljä paria (" + teema.nimi.toLowerCase() + ")." : "Etsi kolme paria (" + teema.nimi.toLowerCase() + ").",
    kortit: kortit,
    virheRaja: parimaara === 4 ? 5 : 3
  };
}
