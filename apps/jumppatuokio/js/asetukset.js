function syvalihio(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function nimiRaja() {
  return typeof NIMI_MAX === "number" ? NIMI_MAX : 12;
}

function nimetRaja() {
  return typeof NIMET_MAX === "number" ? NIMET_MAX : 5;
}

function siistiNimi(s) {
  return String(s || "").trim().slice(0, nimiRaja());
}

function yhdistaAsetukset(tallennetut) {
  const a = syvalihio(JUMPPA_OLETUKSET);
  if (!tallennetut || typeof tallennetut !== "object") return a;
  if (typeof tallennetut.timePerQuestionSec === "number") {
    a.timePerQuestionSec = Math.max(0, Math.min(90, Math.round(tallennetut.timePerQuestionSec)));
  }
  if (typeof tallennetut.lastTimedSeconds === "number") {
    a.lastTimedSeconds = Math.max(10, Math.min(90, Math.round(tallennetut.lastTimedSeconds)));
  }
  if (tallennetut.fontScale === "normaali" || tallennetut.fontScale === "suuri" || tallennetut.fontScale === "valtava") {
    a.fontScale = tallennetut.fontScale;
  }
  if (typeof tallennetut.sound === "boolean") a.sound = tallennetut.sound;
  if (typeof tallennetut.endOnMiss === "boolean") a.endOnMiss = tallennetut.endOnMiss;
  if (typeof tallennetut.playerName === "string") a.playerName = siistiNimi(tallennetut.playerName);
  return a;
}

function lataaAsetukset() {
  try {
    const raaka = localStorage.getItem(VARASTO.asetukset);
    return yhdistaAsetukset(raaka ? JSON.parse(raaka) : null);
  } catch (e) {
    return syvalihio(JUMPPA_OLETUKSET);
  }
}

function tallennaAsetukset(a) {
  try {
    localStorage.setItem(VARASTO.asetukset, JSON.stringify(a));
  } catch (e) { /* yksityinen tila */ }
}

function tyhjatNimet() {
  const a = [];
  const n = nimetRaja();
  for (var i = 0; i < n; i++) a.push("");
  return a;
}

function lueNimet() {
  const n = nimetRaja();
  try {
    const t = JSON.parse(localStorage.getItem(VARASTO.nimet) || "[]");
    if (!Array.isArray(t)) return tyhjatNimet();
    const a = t.map(siistiNimi);
    while (a.length < n) a.push("");
    return a.slice(0, n);
  } catch (e) {
    return tyhjatNimet();
  }
}

function tallennaNimet(lista) {
  const n = nimetRaja();
  const a = (lista || []).map(siistiNimi);
  while (a.length < n) a.push("");
  try {
    localStorage.setItem(VARASTO.nimet, JSON.stringify(a.slice(0, n)));
  } catch (e) { /* ignore */ }
}

function tyonNimiEteen(nimi) {
  const n = siistiNimi(nimi);
  if (!n) return;
  const vanhat = lueNimet();
  const taydet = vanhat.filter(function (x) { return x && x !== n; });
  const uusi = [n].concat(taydet);
  while (uusi.length < nimetRaja()) uusi.push("");
  tallennaNimet(uusi.slice(0, nimetRaja()));
}

function muistaNimi(nimi) {
  tyonNimiEteen(nimi);
}

function lueEnnatykset(laji) {
  try {
    const t = JSON.parse(localStorage.getItem(VARASTO.ennatykset) || "{}");
    const lista = t && t[laji];
    return Array.isArray(lista) ? lista : [];
  } catch (e) {
    return [];
  }
}

function tallennaEnnatys(laji, rivi) {
  let kaikki = {};
  try {
    kaikki = JSON.parse(localStorage.getItem(VARASTO.ennatykset) || "{}") || {};
  } catch (e) {
    kaikki = {};
  }
  const lista = Array.isArray(kaikki[laji]) ? kaikki[laji].slice() : [];
  lista.push(rivi);
  lista.sort(function (x, y) {
    return y.pisteet - x.pisteet || y.oikein - x.oikein;
  });
  kaikki[laji] = lista.slice(0, 8);
  try {
    localStorage.setItem(VARASTO.ennatykset, JSON.stringify(kaikki));
  } catch (e) { /* ignore */ }
}

function taytaAikaValinnat(selectEl, valittu) {
  selectEl.innerHTML = "";
  AIKA_VAIHTOEHDOT.forEach(function (s) {
    const o = document.createElement("option");
    o.value = String(s);
    o.textContent = s + " sekuntia";
    if (s === valittu) o.selected = true;
    selectEl.appendChild(o);
  });
  if (AIKA_VAIHTOEHDOT.indexOf(valittu) === -1 && valittu > 0) {
    const o = document.createElement("option");
    o.value = String(valittu);
    o.textContent = valittu + " sekuntia";
    o.selected = true;
    selectEl.appendChild(o);
  }
}

function asetaEtusivunAika(asetukset) {
  const ilman = document.querySelector('input[name="aika-tila"][value="ilman"]');
  const kanssa = document.querySelector('input[name="aika-tila"][value="aikaraja"]');
  const sek = document.getElementById("aika-sekunnit");
  if (!ilman || !kanssa || !sek) return;
  const timedSec = asetukset.lastTimedSeconds || 20;
  taytaAikaValinnat(sek, timedSec);
  const kaytossa = asetukset.timePerQuestionSec > 0;
  ilman.checked = !kaytossa;
  kanssa.checked = kaytossa;
  sek.disabled = !kaytossa;
  paivitaAikaKortit();
}

function lueEtusivunAika() {
  const kanssa = document.querySelector('input[name="aika-tila"][value="aikaraja"]');
  const sek = document.getElementById("aika-sekunnit");
  if (kanssa && kanssa.checked) {
    return parseInt(sek.value, 10) || 20;
  }
  return 0;
}

function paivitaAikaKortit() {
  document.querySelectorAll(".aika-kortti").forEach(function (el) {
    const inp = el.querySelector('input[type="radio"]');
    el.classList.toggle("valittu", !!(inp && inp.checked));
  });
  const sek = document.getElementById("aika-sekunnit");
  const kanssa = document.querySelector('input[name="aika-tila"][value="aikaraja"]');
  if (sek) sek.disabled = !(kanssa && kanssa.checked);
}

function tallennaEtusivunAikaValinta() {
  const a = lataaAsetukset();
  const sek = lueEtusivunAika();
  a.timePerQuestionSec = sek;
  if (sek > 0) a.lastTimedSeconds = sek;
  tallennaAsetukset(a);
  jumppaAsetukset = a;
}

function lueNimetLomakkeesta() {
  const juuri = document.getElementById("as-nimet");
  if (!juuri) return lueNimet();
  const kentat = juuri.querySelectorAll(".as-nimi-slot");
  const a = [];
  kentat.forEach(function (el) {
    a.push(siistiNimi(el.value));
  });
  while (a.length < nimetRaja()) a.push("");
  return a.slice(0, nimetRaja());
}

function taytaNimimerkitLomake(lista) {
  const juuri = document.getElementById("as-nimet");
  if (!juuri) return;
  juuri.innerHTML = "";
  const nimet = (lista && lista.length) ? lista.slice() : lueNimet();
  while (nimet.length < nimetRaja()) nimet.push("");
  nimet.slice(0, nimetRaja()).forEach(function (nimi, i) {
    const rivi = document.createElement("div");
    rivi.className = "nimi-rivi";
    rivi.dataset.index = String(i);

    const inp = document.createElement("input");
    inp.type = "text";
    inp.className = "as-nimi-slot";
    inp.maxLength = nimiRaja();
    inp.value = nimi || "";
    inp.setAttribute("aria-label", "Nimimerkki " + (i + 1));
    inp.placeholder = "Paikka " + (i + 1);

    const ylos = document.createElement("button");
    ylos.type = "button";
    ylos.className = "nappi-pieni";
    ylos.textContent = "Ylös";
    ylos.dataset.act = "ylos";

    const alas = document.createElement("button");
    alas.type = "button";
    alas.className = "nappi-pieni";
    alas.textContent = "Alas";
    alas.dataset.act = "alas";

    const poista = document.createElement("button");
    poista.type = "button";
    poista.className = "nappi-pieni";
    poista.textContent = "Poista";
    poista.dataset.act = "poista";

    rivi.appendChild(inp);
    rivi.appendChild(ylos);
    rivi.appendChild(alas);
    rivi.appendChild(poista);
    juuri.appendChild(rivi);
  });
}

function piirraNimpit() {
  const juuri = document.getElementById("nimimerkit");
  if (!juuri) return;
  juuri.innerHTML = "";
  const nyky = siistiNimi((document.getElementById("nimimerkki") || {}).value);
  const namet = lueNimet().filter(function (x) { return x; });
  if (!namet.length) {
    juuri.classList.add("piilossa");
    return;
  }
  juuri.classList.remove("piilossa");
  namet.forEach(function (nimi) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "nimi-siru" + (nimi === nyky ? " valittu" : "");
    b.textContent = nimi;
    b.addEventListener("click", function () {
      const kentta = document.getElementById("nimimerkki");
      if (kentta) kentta.value = nimi;
      const as = lataaAsetukset();
      as.playerName = nimi;
      tallennaAsetukset(as);
      jumppaAsetukset = as;
      piirraNimpit();
    });
    juuri.appendChild(b);
  });
}

function avaaAsetukset() {
  const a = lataaAsetukset();
  document.querySelectorAll('input[name="as-fontti"]').forEach(function (el) {
    el.checked = el.value === a.fontScale;
  });
  document.getElementById("as-aanet").checked = a.sound;
  document.getElementById("as-endOnMiss").checked = a.endOnMiss;
  document.getElementById("as-nimi").value = a.playerName || document.getElementById("nimimerkki").value || "";
  const timed = a.timePerQuestionSec > 0;
  document.querySelector('input[name="as-aika-tila"][value="ilman"]').checked = !timed;
  document.querySelector('input[name="as-aika-tila"][value="aikaraja"]').checked = timed;
  taytaAikaValinnat(document.getElementById("as-aika-sekunnit"), a.lastTimedSeconds || 20);
  document.getElementById("as-aika-sekunnit").disabled = !timed;
  taytaNimimerkitLomake(lueNimet());
  naytaNakyma("nakyma-asetukset");
}

function tallennaAsetuksetLomake() {
  const a = lataaAsetukset();
  const fontti = document.querySelector('input[name="as-fontti"]:checked');
  a.fontScale = fontti ? fontti.value : "suuri";
  a.sound = document.getElementById("as-aanet").checked;
  a.endOnMiss = document.getElementById("as-endOnMiss").checked;
  a.playerName = siistiNimi(document.getElementById("as-nimi").value);
  const timed = document.querySelector('input[name="as-aika-tila"][value="aikaraja"]').checked;
  const sek = parseInt(document.getElementById("as-aika-sekunnit").value, 10) || 20;
  a.lastTimedSeconds = sek;
  a.timePerQuestionSec = timed ? sek : 0;
  tallennaNimet(lueNimetLomakkeesta());
  tallennaAsetukset(a);
  jumppaAsetukset = a;
  kaytaFonttia(a.fontScale);
  document.getElementById("nimimerkki").value = a.playerName;
  asetaEtusivunAika(a);
  piirraNimpit();
  naytaNakyma("nakyma-alku");
}

function sidoAsetuksetLomake() {
  document.querySelectorAll('#nakyma-asetukset input[name="as-aika-tila"]').forEach(function (inp) {
    inp.addEventListener("change", function () {
      const kanssa = document.querySelector('#nakyma-asetukset input[name="as-aika-tila"][value="aikaraja"]');
      document.getElementById("as-aika-sekunnit").disabled = !(kanssa && kanssa.checked);
    });
  });
  const nimetJuuri = document.getElementById("as-nimet");
  if (nimetJuuri && !nimetJuuri.dataset.sidottu) {
    nimetJuuri.dataset.sidottu = "1";
    nimetJuuri.addEventListener("click", function (ev) {
      const nappi = ev.target.closest("button[data-act]");
      if (!nappi) return;
      const rivi = nappi.closest(".nimi-rivi");
      if (!rivi) return;
      const lista = lueNimetLomakkeesta();
      const i = parseInt(rivi.dataset.index, 10);
      const act = nappi.dataset.act;
      if (act === "poista") {
        lista[i] = "";
      } else if (act === "ylos" && i > 0) {
        const t = lista[i - 1];
        lista[i - 1] = lista[i];
        lista[i] = t;
      } else if (act === "alas" && i < lista.length - 1) {
        const t = lista[i + 1];
        lista[i + 1] = lista[i];
        lista[i] = t;
      }
      taytaNimimerkitLomake(lista);
    });
  }
  const lisaa = document.getElementById("as-nimi-lisaa");
  if (lisaa && !lisaa.dataset.sidottu) {
    lisaa.dataset.sidottu = "1";
    lisaa.addEventListener("click", function () {
      const lista = lueNimetLomakkeesta();
      const tyhja = lista.findIndex(function (x) { return !x; });
      if (tyhja === -1) {
        window.alert("Kaikki viisi paikkaa ovat täynnä. Poista jokin nimimerkki ensin.");
        return;
      }
      const uusi = window.prompt("Uusi nimimerkki (enintään " + nimiRaja() + " merkkiä):", "");
      if (uusi == null) return;
      const n = siistiNimi(uusi);
      if (!n) return;
      lista[tyhja] = n;
      taytaNimimerkitLomake(lista);
    });
  }
}

let jumppaAsetukset = lataaAsetukset();
