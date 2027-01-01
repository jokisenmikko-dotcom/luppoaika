/**
 * Jumppatuokio – tiedostotason oletukset.
 * Asetukset-näkymä ja etusivun aikavalinta tallentuvat selaimeen.
 *
 * timePerQuestionSec: 0 = ei aikarajaa (suositus, etusivun oletus).
 */
const JUMPPA_VERSIO = "0.4";

const JUMPPA_OLETUKSET = {
  timePerQuestionSec: 0,
  lastTimedSeconds: 20,
  fontScale: "suuri",
  sound: true,
  endOnMiss: false,
  playerName: ""
};

const VARASTO = {
  asetukset: "jumppatuokio_asetukset",
  ennatykset: "jumppatuokio_ennatykset",
  nimet: "jumppatuokio_nimet"
};

const AIKA_VAIHTOEHDOT = [15, 20, 30, 45, 60];

const NIMI_MAX = 12;
const NIMET_MAX = 5;

const LAJIT = [
  { id: "viisiottelu", nimi: "Viisiottelu", selite: "Pieni setti kaikista viidestä", ikoni: "★" },
  { id: "paivan_haaste", nimi: "Päivän haaste", selite: "Sama 10 tehtävän setti tänään", ikoni: "☀" },
  { id: "matematiikka", nimi: "Matematiikka", selite: "Laskut, jonot ja arjen pulmat", ikoni: "∑" },
  { id: "muisti", nimi: "Muisti", selite: "Numerot, sanat, kuvat ja parit", ikoni: "◉" },
  { id: "kieli", nimi: "Kieli", selite: "Sanat, yhdyssanat ja sananlaskut", ikoni: "A" },
  { id: "logiikka", nimi: "Logiikka", selite: "Päättely, suhteet ja kuviot", ikoni: "◇" },
  { id: "hahmotus", nimi: "Hahmotus", selite: "Muodot, palapelit, kierto ja peili", ikoni: "△" }
];

const LAJI_NIMET = {
  viisiottelu: "Viisiottelu",
  paivan_haaste: "Päivän haaste",
  matematiikka: "Matematiikka",
  muisti: "Muisti",
  kieli: "Kieli",
  logiikka: "Logiikka",
  hahmotus: "Hahmotus"
};

const TEHTAVIA = {
  matematiikka: 10,
  muisti: 9,
  kieli: 10,
  logiikka: 10,
  hahmotus: 8,
  viisiotteluPer: 2
};

const PISTE_ILMAN = 100;
const PISTE_AJALLA_MIN = 70;
const PISTE_AJALLA_MAX = 100;
