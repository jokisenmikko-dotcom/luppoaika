/* Luppoaika v0.5 – upotussilta. Lisätään synkronoinnissa Tietotuokion ja Jumppatuokion
 * kopioihin (tools/sync_apps.py). Toimii vain, kun sivu on Luppoajan iframe-kehyksessä.
 * Ei muuta pelilogiikkaa: lukee näkymän tilaa ja välittää tiedot yläkehykselle. */
(function () {
  "use strict";
  var embedded = false;
  try { embedded = window.parent && window.parent !== window; } catch (e) { embedded = true; }
  if (!embedded) return;
  var APP = /jumppatuokio/i.test(document.title) ? "jumppatuokio" : "tietotuokio";
  document.documentElement.classList.add("luppoaika-upotus");

  function laheta(msg) {
    msg.lahde = "luppoaika-upotus";
    msg.app = APP;
    try { window.parent.postMessage(msg, "*"); } catch (e) {}
  }

  // Upotetun kopion oma service worker pois: Luppoajan sw.js hoitaa välimuistin.
  if ("serviceWorker" in navigator && (location.protocol === "http:" || location.protocol === "https:")) {
    try {
      navigator.serviceWorker.getRegistrations().then(function (regs) {
        regs.forEach(function (r) {
          if (r.scope.indexOf("/apps/") !== -1) r.unregister();
        });
      }).catch(function () {});
    } catch (e) {}
  }

  function nakyvaNakyma() {
    var ids = ["nakyma-alku", "nakyma-asetukset", "nakyma-peli", "nakyma-loppu"];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && !el.classList.contains("piilossa")) return ids[i].replace("nakyma-", "");
    }
    return "";
  }
  var viimeisin = "";
  function ilmoita() {
    var n = nakyvaNakyma();
    var nauha = document.getElementById("laji-nauha");
    var laji = n === "peli" && nauha ? nauha.textContent.trim() : "";
    var avain = n + "|" + laji;
    if (avain === viimeisin) return;
    viimeisin = avain;
    laheta({ tyyppi: "nakyma", nakyma: n, laji: laji });
  }

  // Tulosten tallennus: seurataan ennätysavaimen kirjoituksia.
  var AVAIN = APP === "jumppatuokio" ? "jumppatuokio_ennatykset" : "tietotuokio_ennatykset";
  try {
    var proto = window.Storage && Storage.prototype;
    if (proto && !proto.__luppoaikaSeuranta) {
      var alkup = proto.setItem;
      proto.setItem = function (k, v) {
        var r = alkup.apply(this, arguments);
        if (this === window.localStorage && k === AVAIN) laheta({ tyyppi: "tulos" });
        return r;
      };
      proto.__luppoaikaSeuranta = true;
    }
  } catch (e) {}

  // Syvälinkit: #laji=<id> (Jumppatuokio) tai #aihe=<nimi> / #asetukset (Tietotuokio)
  var LAJI_NIMET = { viisiottelu: "Viisiottelu", paivan_haaste: "Päivän haaste", matematiikka: "Matematiikka", muisti: "Muisti", kieli: "Kieli", logiikka: "Logiikka", hahmotus: "Hahmotus" };
  function kasitteleHash() {
    var h = "";
    try { h = decodeURIComponent((location.hash || "").replace(/^#/, "")); } catch (e) { h = ""; }
    if (!h) return;
    if (h.indexOf("laji=") === 0 && APP === "jumppatuokio") {
      var nimi = LAJI_NIMET[h.slice(5)];
      var napit = document.querySelectorAll("#laji-ruudukko .laji-nappi");
      for (var i = 0; i < napit.length; i++) {
        var nn = napit[i].querySelector(".laji-nimi");
        if (nimi && nn && nn.textContent.trim() === nimi) { napit[i].click(); break; }
      }
    } else if (h === "asetukset" || h.indexOf("aihe=") === 0) {
      var as = document.getElementById("nappi-asetukset");
      var alku = document.getElementById("nakyma-alku");
      if (as && alku && !alku.classList.contains("piilossa")) as.click();
      if (h.indexOf("aihe=") === 0) {
        var aihe = h.slice(5);
        var labs = document.querySelectorAll("#as-kategoriat label");
        for (var j = 0; j < labs.length; j++) {
          var t = (labs[j].querySelector("span") || labs[j]).textContent.replace(/\s*\d+\s*$/, "").trim();
          if (t === aihe) { labs[j].scrollIntoView({ block: "center" }); labs[j].classList.add("luppoaika-korostus"); break; }
        }
      }
    }
    ilmoita();
  }

  // v0.6: nimimerkin vaihto pelin sisällä kerrotaan Luppoajalle (vain luku, ei muutoksia peliin).
  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t && t.id === "nimimerkki") laheta({ tyyppi: "nimi", nimi: String(t.value || "").trim().slice(0, 12) });
  }, true);
  document.addEventListener("click", function (e) {
    var siru = e.target && e.target.closest ? e.target.closest(".nimi-siru") : null;
    if (siru) setTimeout(function () { laheta({ tyyppi: "nimi", nimi: String(siru.textContent || "").trim().slice(0, 12) }); }, 0);
  }, true);

  // Esc iframe-kehyksen sisällä: välitetään Luppoajalle (koko näytöstä poistuminen)
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") laheta({ tyyppi: "nappain", nappain: "Escape" });
  });

  window.addEventListener("hashchange", kasitteleHash);

  // Sovita pelinäkymä kehyksen korkeuteen: pitkät kysymykset pienentävät näkymää hieman,
  // jotta vieritystä ei tarvita. Muuten zoom = 1.
  var sovitusAjastin = 0;
  function sovita() {
    var html = document.documentElement;
    html.style.zoom = "";
    if (nakyvaNakyma() !== "peli") return;
    var ch = html.clientHeight;
    var sh = html.scrollHeight;
    if (sh > ch + 1 && ch > 0) {
      var z = Math.max(0.7, Math.floor((ch / sh) * 100) / 100);
      html.style.zoom = String(z);
      if (html.scrollHeight > html.clientHeight + 1 && z > 0.7) {
        z = Math.max(0.7, Math.floor(z * (html.clientHeight / html.scrollHeight) * 100) / 100);
        html.style.zoom = String(z);
      }
      window.scrollTo(0, 0);
    }
  }
  function sovitaMyohemmin() {
    clearTimeout(sovitusAjastin);
    sovitusAjastin = setTimeout(sovita, 30);
  }

  function kaynnista() {
    window.addEventListener("resize", sovitaMyohemmin);
    new MutationObserver(sovitaMyohemmin).observe(document.body, { attributes: true, subtree: true, childList: true, characterData: true });
    sovitaMyohemmin();
    var mo = new MutationObserver(ilmoita);
    mo.observe(document.body, { attributes: true, subtree: true, attributeFilter: ["class"], childList: true, characterData: true });
    kasitteleHash();
    ilmoita();
    laheta({ tyyppi: "valmis" });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kaynnista);
  else kaynnista();
})();
