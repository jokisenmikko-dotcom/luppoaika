let tila = null;
let ajastinKahva = null;
let flashKahva = null;
let simonKahva = [];

function tyhjennaAjastimet() {
  if (ajastinKahva) {
    clearInterval(ajastinKahva);
    ajastinKahva = null;
  }
  if (flashKahva) {
    clearTimeout(flashKahva);
    flashKahva = null;
  }
  simonKahva.forEach(function (id) { clearTimeout(id); });
  simonKahva = [];
}

function piirraLajit() {
  const box = document.getElementById("laji-ruudukko");
  box.innerHTML = "";
  LAJIT.forEach(function (l) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "laji-nappi" + (l.id === "viisiottelu" ? " tahti" : "");
    b.innerHTML =
      '<span class="laji-ikoni">' + l.ikoni + "</span>" +
      '<span class="laji-nimi">' + escapeHtml(l.nimi) + "</span>" +
      '<span class="laji-selite">' + escapeHtml(l.selite) + "</span>";
    b.addEventListener("click", function () { aloitaPeli(l.id); });
    box.appendChild(b);
  });
}

function teeViisiottelu() {
  const n = TEHTAVIA.viisiotteluPer;
  return []
    .concat(teeMatematiikka(n))
    .concat(teeMuisti(n))
    .concat(teeKieli(n))
    .concat(teeLogiikka(n))
    .concat(teeHahmotus(n));
}

function teePaivanHaaste() {
  return kaytaSiementa("jumppatuokio-" + paivanAvain(), teeViisiottelu);
}

function teeTehtavat(laji) {
  if (laji === "viisiottelu") return teeViisiottelu();
  if (laji === "paivan_haaste") return teePaivanHaaste();
  if (laji === "matematiikka") return teeMatematiikka();
  if (laji === "muisti") return teeMuisti();
  if (laji === "kieli") return teeKieli();
  if (laji === "logiikka") return teeLogiikka();
  if (laji === "hahmotus") return teeHahmotus();
  return teeMatematiikka();
}

function aloitaPeli(laji) {
  jumppaAsetukset = lataaAsetukset();
  const nimi = (document.getElementById("nimimerkki").value || jumppaAsetukset.playerName || "").trim().slice(0, 12);
  jumppaAsetukset.playerName = nimi;
  const sek = lueEtusivunAika();
  jumppaAsetukset.timePerQuestionSec = sek;
  if (sek > 0) jumppaAsetukset.lastTimedSeconds = sek;
  tallennaAsetukset(jumppaAsetukset);
  if (nimi) muistaNimi(nimi);

  const tehtavat = teeTehtavat(laji);
  tila = {
    laji: laji,
    tehtavat: tehtavat,
    i: 0,
    pisteet: 0,
    oikein: 0,
    vaarin: 0,
    perLaji: {
      matematiikka: { oikein: 0, yhteensa: 0 },
      muisti: { oikein: 0, yhteensa: 0 },
      kieli: { oikein: 0, yhteensa: 0 },
      logiikka: { oikein: 0, yhteensa: 0 },
      hahmotus: { oikein: 0, yhteensa: 0 }
    },
    aikaraja: sek,
    nimi: nimi,
    lukittu: false,
    alkuMs: 0,
    kestoMs: 0
  };
  naytaNakyma("nakyma-peli");
  naytaTehtava();
}

function tehtavaAikaMs(t) {
  const perus = (tila.aikaraja || 0) * 1000;
  if (!perus) return 0;
  if (t.tyyppi === "parit") return perus * 3;
  if (t.tyyppi === "simon") return perus * 2;
  return perus;
}

function paivitaYla() {
  const t = tila.tehtavat[tila.i];
  const n = tila.tehtavat.length;
  document.getElementById("peli-otsikko").textContent = (tila.i + 1) + " / " + n;
  document.getElementById("peli-pisteet").textContent = "Pisteet: " + tila.pisteet;
  document.getElementById("eteneminen-taytto").style.width = (100 * tila.i / n) + "%";
  const nauha = document.getElementById("laji-nauha");
  nauha.textContent = LAJI_NIMET[t.laji] || "";
}

function naytaTehtava() {
  tyhjennaAjastimet();
  tila.lukittu = false;
  const t = tila.tehtavat[tila.i];
  paivitaYla();
  document.getElementById("kysymys-teksti").textContent = t.kysymys || "";
  document.getElementById("tehtava-alue").innerHTML = "";
  document.getElementById("vastaukset").innerHTML = "";
  document.getElementById("palaute").classList.add("piilossa");
  document.getElementById("ajastin").classList.add("piilossa");

  if (t.tyyppi === "flash") {
    naytaFlash(t);
    return;
  }
  if (t.tyyppi === "simon") {
    naytaSimon(t);
    return;
  }
  if (t.tyyppi === "parit") {
    naytaParit(t);
    return;
  }
  if (t.esikatselu) document.getElementById("tehtava-alue").innerHTML = t.esikatselu;
  piirraValinnat(t);
  kaynnistaAjastin(t);
}

function piirraValinnat(t) {
  const box = document.getElementById("vastaukset");
  box.innerHTML = "";
  const kuvio = !!(t.kuvio || t.visuaalisetVaihtoehdot);
  box.className = kuvio ? "vastaukset kuvio-vastaukset" : "vastaukset";
  const n = t.vaihtoehdot.length;
  for (let i = 0; i < n; i++) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = kuvio ? "vastaus kuvio-vastaus" : "vastaus";
    if (t.visuaalisetVaihtoehdot && t.visuaalisetVaihtoehdot[i]) {
      b.innerHTML = t.visuaalisetVaihtoehdot[i];
    } else if (t.kuvioTeksti) {
      b.innerHTML = '<span style="font-size:1.8em">' + escapeHtml(t.vaihtoehdot[i]) + "</span>";
    } else {
      b.textContent = t.vaihtoehdot[i];
    }
    b.addEventListener("click", function () { tarkistaValinta(i); });
    box.appendChild(b);
  }
}

function naytaFlash(t) {
  const alue = document.getElementById("tehtava-alue");
  alue.innerHTML =
    '<div class="muisti-kortit">' + t.naytto.map(function (x) {
      return '<div class="muisti-kortti">' + escapeHtml(x) + "</div>";
    }).join("") + '</div><p class="ohje-pieni">Muista nämä</p>';
  flashKahva = setTimeout(function () {
    alue.innerHTML = t.esikatselu || "";
    piirraValinnat(t);
    kaynnistaAjastin(t);
  }, t.kesto || 3200);
}

function naytaSimon(t) {
  const alue = document.getElementById("tehtava-alue");
  let html = '<div class="simon-ruudukko" id="simon">';
  for (let i = 0; i < 9; i++) {
    html += '<button type="button" class="simon-solu" data-i="' + i + '" disabled></button>';
  }
  html += '</div><p class="ohje-pieni" id="simon-ohje">Katso jono</p>';
  alue.innerHTML = html;
  soitaSimonJono(t.jono, function () {
    const ohje = document.getElementById("simon-ohje");
    if (ohje) ohje.textContent = "Toista sama jono";
    document.querySelectorAll(".simon-solu").forEach(function (el) {
      el.disabled = false;
      el.addEventListener("click", simonNaps);
    });
    tila.simonSyotto = [];
    kaynnistaAjastin(t);
  });
}

function soitaSimonJono(jono, cb) {
  let k = 0;
  function askel() {
    if (!tila) return;
    if (k >= jono.length) {
      cb();
      return;
    }
    const i = jono[k];
    const el = document.querySelector('.simon-solu[data-i="' + i + '"]');
    if (el) el.classList.add("paalla");
    soitaAani(420 + i * 35, 0.16);
    simonKahva.push(setTimeout(function () {
      if (el) el.classList.remove("paalla");
      k++;
      simonKahva.push(setTimeout(askel, 200));
    }, 420));
  }
  simonKahva.push(setTimeout(askel, 450));
}

function simonNaps(ev) {
  if (!tila || tila.lukittu) return;
  const t = tila.tehtavat[tila.i];
  if (t.tyyppi !== "simon") return;
  const i = parseInt(ev.currentTarget.getAttribute("data-i"), 10);
  soitaNaps();
  ev.currentTarget.classList.add("paalla");
  const el = ev.currentTarget;
  setTimeout(function () { el.classList.remove("paalla"); }, 180);
  tila.simonSyotto.push(i);
  const odotus = t.jono[tila.simonSyotto.length - 1];
  if (i !== odotus) {
    merkitseVastaus(false, t.oikeaTeksti || "Jono meni väärin.");
    return;
  }
  if (tila.simonSyotto.length >= t.jono.length) {
    merkitseVastaus(true, "Hieno muisti!");
  }
}

function naytaParit(t) {
  const alue = document.getElementById("tehtava-alue");
  const riviLuokka = t.kortit.length >= 8 ? "pari-ruudukko nelja" : "pari-ruudukko";
  let html = '<div class="' + riviLuokka + '" id="parit">';
  t.kortit.forEach(function (merkki, i) {
    html += '<button type="button" class="pari-kortti" data-i="' + i + '" aria-label="Kortti ' + (i + 1) + '"></button>';
  });
  html += '</div><p class="ohje-pieni">Käännä kaksi korttia kerrallaan</p>';
  alue.innerHTML = html;
  tila.pariAuki = [];
  tila.pariOsuttu = [];
  tila.pariVirheet = 0;
  tila.pariLukko = false;
  document.querySelectorAll(".pari-kortti").forEach(function (el) {
    el.addEventListener("click", pariNaps);
  });
  kaynnistaAjastin(t);
}

function pariNaps(ev) {
  if (!tila || tila.lukittu || tila.pariLukko) return;
  const t = tila.tehtavat[tila.i];
  const i = parseInt(ev.currentTarget.getAttribute("data-i"), 10);
  if (tila.pariOsuttu.indexOf(i) !== -1) return;
  if (tila.pariAuki.indexOf(i) !== -1) return;
  soitaNaps();
  kaannaPari(i, true);
  tila.pariAuki.push(i);
  if (tila.pariAuki.length < 2) return;
  const a = tila.pariAuki[0];
  const b = tila.pariAuki[1];
  if (t.kortit[a] === t.kortit[b]) {
    tila.pariOsuttu.push(a, b);
    document.querySelectorAll(".pari-kortti").forEach(function (el) {
      const ix = parseInt(el.getAttribute("data-i"), 10);
      if (ix === a || ix === b) el.classList.add("osuttu");
    });
    tila.pariAuki = [];
    if (tila.pariOsuttu.length >= t.kortit.length) {
      const ok = tila.pariVirheet < (t.virheRaja || 3);
      merkitseVastaus(ok, ok ? "Parit löytyivät!" : "Parit löytyivät, mutta yrityksiä kului.");
    }
  } else {
    tila.pariVirheet++;
    tila.pariLukko = true;
    setTimeout(function () {
      kaannaPari(a, false);
      kaannaPari(b, false);
      tila.pariAuki = [];
      tila.pariLukko = false;
    }, 700);
  }
}

function kaannaPari(i, auki) {
  const el = document.querySelector('.pari-kortti[data-i="' + i + '"]');
  if (!el || !tila) return;
  const t = tila.tehtavat[tila.i];
  if (auki) {
    el.classList.add("auki");
    el.textContent = t.kortit[i];
  } else {
    el.classList.remove("auki");
    el.textContent = "";
  }
}

function kaynnistaAjastin(t) {
  const ms = tehtavaAikaMs(t);
  const raita = document.getElementById("ajastin");
  if (!ms) {
    raita.classList.add("piilossa");
    return;
  }
  raita.classList.remove("piilossa");
  raita.classList.remove("kriittinen");
  tila.alkuMs = Date.now();
  tila.kestoMs = ms;
  paivitaAjastinNaytto(1, Math.ceil(ms / 1000));
  ajastinKahva = setInterval(function () {
    const jaljella = tila.kestoMs - (Date.now() - tila.alkuMs);
    const osuus = Math.max(0, jaljella / tila.kestoMs);
    paivitaAjastinNaytto(osuus, Math.ceil(Math.max(0, jaljella) / 1000));
    if (jaljella <= tila.kestoMs * 0.2) raita.classList.add("kriittinen");
    if (jaljella <= 0) {
      aikaLoppui();
    }
  }, 80);
}

function paivitaAjastinNaytto(osuus, sek) {
  document.getElementById("ajastin-taytto").style.width = (osuus * 100) + "%";
  document.getElementById("ajastin-luku").textContent = String(sek);
}

function aikaLoppui() {
  if (!tila || tila.lukittu) return;
  const t = tila.tehtavat[tila.i];
  let lisat = "Aika loppui.";
  if (t.tyyppi === "valinta" || !t.tyyppi) {
    lisat += " Oikea vastaus: " + oikeaTeksti(t) + ".";
  }
  merkitseVastaus(false, lisat);
}

function oikeaTeksti(t) {
  if (t.selite) return t.selite;
  if (typeof t.oikea === "number" && t.vaihtoehdot && t.vaihtoehdot[t.oikea] != null) {
    const s = t.vaihtoehdot[t.oikea];
    if (s === "A" || s === "B" || s === "C" || s === "D") return "kuvio " + s;
    return s;
  }
  return "";
}

function tarkistaValinta(i) {
  if (!tila || tila.lukittu) return;
  const t = tila.tehtavat[tila.i];
  const ok = i === t.oikea;
  const napit = document.querySelectorAll("#vastaukset .vastaus");
  napit.forEach(function (b, ix) {
    b.disabled = true;
    if (ix === t.oikea) b.classList.add("oikea");
    else if (ix === i && !ok) b.classList.add("vaara");
  });
  const lisat = ok ? "" : (oikeaTeksti(t) ? "Oikea vastaus: " + oikeaTeksti(t) + "." : "");
  merkitseVastaus(ok, lisat);
}

function merkitseVastaus(ok, lisat) {
  if (!tila || tila.lukittu) return;
  tila.lukittu = true;
  tyhjennaAjastimet();
  document.querySelectorAll(".simon-solu, .pari-kortti").forEach(function (el) {
    el.disabled = true;
  });
  const t = tila.tehtavat[tila.i];
  const laji = t.laji;
  if (tila.perLaji[laji]) {
    tila.perLaji[laji].yhteensa++;
    if (ok) tila.perLaji[laji].oikein++;
  }
  if (ok) {
    tila.oikein++;
    let piste = PISTE_ILMAN;
    if (tila.aikaraja > 0 && tila.kestoMs) {
      const jaljella = Math.max(0, tila.kestoMs - (Date.now() - tila.alkuMs));
      const osuus = jaljella / tila.kestoMs;
      piste = Math.round(PISTE_AJALLA_MIN + (PISTE_AJALLA_MAX - PISTE_AJALLA_MIN) * osuus);
    }
    tila.pisteet += piste;
    soitaOikein();
  } else {
    tila.vaarin++;
    soitaVaarin();
  }
  paivitaYla();
  const ots = document.getElementById("palaute-otsikko");
  ots.textContent = ok ? "Oikein!" : "Ei aivan";
  ots.className = "palaute-otsikko " + (ok ? "ok" : "ei");
  document.getElementById("palaute-lisat").textContent = lisat || (ok ? "Hienoa." : "");
  document.getElementById("palaute").classList.remove("piilossa");
  document.getElementById("palaute-nappi").focus();
}

function jatkaPelinJalkeen() {
  if (!tila) return;
  const t = tila.tehtavat[tila.i];
  const lopetaVaaraan = jumppaAsetukset.endOnMiss && !viimeOikein();
  /* viimeOikein: check if last answer was correct via comparing - easier flag */
  document.getElementById("palaute").classList.add("piilossa");
  if (jumppaAsetukset.endOnMiss) {
    const ots = document.getElementById("palaute-otsikko");
    if (ots.classList.contains("ei")) {
      lopetaPeli();
      return;
    }
  }
  tila.i++;
  if (tila.i >= tila.tehtavat.length) {
    lopetaPeli();
    return;
  }
  naytaTehtava();
}

function viimeOikein() {
  return document.getElementById("palaute-otsikko").classList.contains("ok");
}

function lopetaPeli() {
  tyhjennaAjastimet();
  if (!tila) {
    naytaNakyma("nakyma-alku");
    return;
  }
  const yhteensa = tila.oikein + tila.vaarin || tila.tehtavat.length;
  const osuus = yhteensa ? tila.oikein / yhteensa : 0;
  const taso = tasoNimi(osuus);
  const nimi = tila.nimi || "Pelaaja";
  document.getElementById("loppu-otsikko").textContent = "Hieno tuokio, " + nimi + "!";
  const tasoEl = document.getElementById("loppu-taso");
  tasoEl.textContent = taso.nimi;
  tasoEl.setAttribute("data-taso", taso.id);
  document.getElementById("loppu-yhteenveto").textContent =
    "Sait " + tila.pisteet + " pistettä. Oikein " + tila.oikein + " / " + yhteensa +
    " (" + Math.round(osuus * 100) + " %).";

  const mitt = document.getElementById("loppu-mittarit");
  mitt.innerHTML =
    mittariHtml(Math.round(osuus * 100) + " %", "Tarkkuus", osuus) +
    mittariHtml(String(tila.pisteet), "Pisteet", Math.min(1, tila.pisteet / (PISTE_ILMAN * tila.tehtavat.length)));

  const palkitOts = document.getElementById("loppu-palkit-otsikko");
  const palkit = document.getElementById("loppu-palkit");
  if (tila.laji === "viisiottelu" || tila.laji === "paivan_haaste") {
    palkitOts.classList.remove("piilossa");
    palkit.innerHTML = "";
    ["matematiikka", "muisti", "kieli", "logiikka", "hahmotus"].forEach(function (id) {
      const s = tila.perLaji[id];
      const o = s.yhteensa ? s.oikein / s.yhteensa : 0;
      palkit.appendChild(palkkiRivi(LAJI_NIMET[id], o));
    });
  } else {
    palkitOts.classList.add("piilossa");
    palkit.innerHTML = "";
  }

  tallennaEnnatys(tila.laji, {
    nimi: nimi,
    pisteet: tila.pisteet,
    oikein: tila.oikein,
    yhteensa: yhteensa,
    pvm: Date.now()
  });
  piirraEnnatykset(tila.laji);
  naytaNakyma("nakyma-loppu");
}

function mittariHtml(luku, nimi, osuus) {
  return '<div class="mittari"><div class="mittari-rengas" style="--osuus:' +
    Math.round(osuus * 100) + '"><span class="mittari-luku">' + escapeHtml(luku) +
    '</span></div><p class="mittari-nimi">' + escapeHtml(nimi) + "</p></div>";
}

function palkkiRivi(nimi, osuus) {
  const r = document.createElement("div");
  r.className = "palkki-rivi";
  r.innerHTML =
    '<span class="palkki-nimi">' + escapeHtml(nimi) + "</span>" +
    '<span class="palkki-tausta"><span class="palkki-taytto" style="width:' + Math.round(osuus * 100) + '%"></span></span>' +
    '<span class="palkki-luku">' + Math.round(osuus * 100) + "</span>";
  return r;
}

function piirraEnnatykset(laji) {
  const ol = document.getElementById("ennatykset");
  ol.innerHTML = "";
  const lista = lueEnnatykset(laji);
  if (!lista.length) {
    const li = document.createElement("li");
    li.textContent = "Ei ennätyksiä vielä tässä lajissa.";
    ol.appendChild(li);
    return;
  }
  lista.forEach(function (r) {
    const li = document.createElement("li");
    li.textContent = r.nimi + " — " + r.pisteet + " pistettä (" + r.oikein + "/" + r.yhteensa + ")";
    ol.appendChild(li);
  });
}

function pelaaUudestaan() {
  if (!tila) {
    naytaNakyma("nakyma-alku");
    return;
  }
  aloitaPeli(tila.laji);
}

function kotiin() {
  tyhjennaAjastimet();
  tila = null;
  piirraNimpit();
  naytaNakyma("nakyma-alku");
}

function alusta() {
  jumppaAsetukset = lataaAsetukset();
  kaytaFonttia(jumppaAsetukset.fontScale);
  document.getElementById("nimimerkki").value = jumppaAsetukset.playerName || "";
  asetaEtusivunAika(jumppaAsetukset);
  piirraNimpit();
  piirraLajit();
  const vm = document.getElementById("versio-merkki");
  if (vm && typeof JUMPPA_VERSIO === "string") vm.textContent = "Jumppatuokio v" + JUMPPA_VERSIO;
  sidoAsetuksetLomake();

  document.querySelectorAll('input[name="aika-tila"]').forEach(function (el) {
    el.addEventListener("change", function () {
      paivitaAikaKortit();
      tallennaEtusivunAikaValinta();
    });
  });
  document.getElementById("aika-sekunnit").addEventListener("change", tallennaEtusivunAikaValinta);
  document.querySelectorAll(".aika-kortti").forEach(function (el) {
    el.addEventListener("click", function (ev) {
      if (ev.target.tagName === "SELECT") return;
      var inp = el.querySelector('input[type="radio"]');
      if (inp) { inp.checked = true; paivitaAikaKortit(); tallennaEtusivunAikaValinta(); }
    });
  });

  document.getElementById("nimimerkki").addEventListener("input", function () {
    var kentta = document.getElementById("nimimerkki");
    if (kentta.value.length > nimiRaja()) {
      kentta.value = siistiNimi(kentta.value);
    }
    piirraNimpit();
  });
  document.getElementById("nimimerkki").addEventListener("change", function () {
    jumppaAsetukset.playerName = siistiNimi(document.getElementById("nimimerkki").value);
    document.getElementById("nimimerkki").value = jumppaAsetukset.playerName;
    tallennaAsetukset(jumppaAsetukset);
    piirraNimpit();
  });

  document.getElementById("nappi-asetukset").addEventListener("click", avaaAsetukset);
  document.getElementById("as-tallenna").addEventListener("click", tallennaAsetuksetLomake);
  document.getElementById("as-peru").addEventListener("click", function () {
    document.getElementById("nimimerkki").value = jumppaAsetukset.playerName || "";
    asetaEtusivunAika(jumppaAsetukset);
    piirraNimpit();
    naytaNakyma("nakyma-alku");
  });
  document.getElementById("palaute-nappi").addEventListener("click", jatkaPelinJalkeen);
  document.getElementById("nappi-uudestaan").addEventListener("click", pelaaUudestaan);
  document.getElementById("nappi-kotiin").addEventListener("click", kotiin);
  document.getElementById("nappi-lopeta").addEventListener("click", function () {
    if (tila && (tila.oikein + tila.vaarin) > 0) lopetaPeli();
    else kotiin();
  });
}

document.addEventListener("DOMContentLoaded", alusta);
