function teeLogiikka(maara) {
  const n = maara || TEHTAVIA.logiikka;
  const tekijat = sekoita([
    tehtavaOutoLuku,
    tehtavaOutoSana,
    tehtavaKuvioJono,
    tehtavaJosNiin,
    tehtavaVariJono,
    tehtavaLukuJonoLogiikka,
    tehtavaAnalogia,
    tehtavaJarjestys
  ]);
  const kaytetyt = new Set();
  const ulos = [];
  let i = 0;
  let suoj = 0;
  while (ulos.length < n && suoj++ < 100) {
    const t = tekijat[i % tekijat.length](kaytetyt);
    i++;
    if (t) {
      t.laji = "logiikka";
      t.tyyppi = t.tyyppi || "valinta";
      ulos.push(t);
    }
  }
  return ulos.slice(0, n);
}

const LOGIIKKA_OUDOT_LUVUT = [
  { joukko: ["2", "4", "6", "9"], oikea: "9", selite: "9 on pariton, muut parillisia." },
  { joukko: ["3", "6", "9", "10"], oikea: "10", selite: "10 ei ole kolmella jaollinen." },
  { joukko: ["11", "13", "17", "15"], oikea: "15", selite: "15 ei ole alkuluku." },
  { joukko: ["10", "20", "30", "35"], oikea: "35", selite: "35 ei ole kymmenen monikerta." },
  { joukko: ["1", "4", "9", "12"], oikea: "12", selite: "12 ei ole neliöluku." },
  { joukko: ["5", "10", "15", "18"], oikea: "18", selite: "18 ei ole viidellä jaollinen." },
  { joukko: ["2", "3", "5", "8"], oikea: "8", selite: "8 ei ole alkuluku." },
  { joukko: ["7", "14", "21", "25"], oikea: "25", selite: "25 ei ole seitsemällä jaollinen." },
  { joukko: ["4", "8", "12", "15"], oikea: "15", selite: "15 ei ole neljällä jaollinen." },
  { joukko: ["6", "12", "18", "22"], oikea: "22", selite: "22 ei ole kuudella jaollinen." },
  { joukko: ["9", "18", "27", "32"], oikea: "32", selite: "32 ei ole yhdeksällä jaollinen." },
  { joukko: ["11", "22", "33", "45"], oikea: "45", selite: "45 ei ole yhdentoista monikerta." },
  { joukko: ["16", "25", "36", "40"], oikea: "40", selite: "40 ei ole neliöluku." },
  { joukko: ["2", "4", "8", "12"], oikea: "12", selite: "12 ei ole kahden potenssi (2, 4, 8, 16)." },
  { joukko: ["1", "3", "5", "6"], oikea: "6", selite: "6 on parillinen, muut parittomia." },
  { joukko: ["12", "24", "36", "42"], oikea: "42", selite: "42 ei ole kahdellatoista jaollinen." },
  { joukko: ["15", "30", "45", "55"], oikea: "55", selite: "55 ei ole viidellätoista jaollinen." },
  { joukko: ["25", "50", "75", "90"], oikea: "90", selite: "90 ei ole 25:llä jaollinen." },
  { joukko: ["100", "200", "300", "250"], oikea: "250", selite: "250 ei ole tasainen sataluku." },
  { joukko: ["13", "23", "33", "44"], oikea: "44", selite: "44 ei pääty numeroon 3." },
  { joukko: ["19", "29", "39", "48"], oikea: "48", selite: "48 ei pääty numeroon 9." },
  { joukko: ["12", "18", "24", "25"], oikea: "25", selite: "25 on pariton, muut parillisia." },
  { joukko: ["8", "16", "24", "30"], oikea: "30", selite: "30 ei ole kahdeksalla jaollinen." },
  { joukko: ["101", "202", "303", "410"], oikea: "410", selite: "410 ei ole palindromi." },
  { joukko: ["12", "21", "30", "35"], oikea: "35", selite: "Muiden numeroiden summa on 3 (1+2, 2+1, 3+0)." },
  { joukko: ["14", "23", "32", "44"], oikea: "44", selite: "Muiden numeroiden summa on 5." },
  { joukko: ["3", "5", "7", "9"], oikea: "9", selite: "9 ei ole alkuluku (3 × 3)." },
  { joukko: ["20", "40", "60", "70"], oikea: "70", selite: "70 ei ole kahdellakymmenellä jaollinen." }
];

const LOGIIKKA_OUDOT_SANAT = [
  { joukko: ["koira", "kissa", "hevonen", "traktori"], oikea: "traktori", selite: "Traktori ei ole eläin." },
  { joukko: ["omena", "päärynä", "banaani", "porkkana"], oikea: "porkkana", selite: "Porkkana on juures, muut hedelmiä." },
  { joukko: ["maito", "voi", "juusto", "leipä"], oikea: "leipä", selite: "Leipä ei ole maitotuote." },
  { joukko: ["kesä", "talvi", "kevät", "maanantai"], oikea: "maanantai", selite: "Maanantai on viikonpäivä, muut vuodenaikoja." },
  { joukko: ["punainen", "sininen", "vihreä", "ympyrä"], oikea: "ympyrä", selite: "Ympyrä on muoto, muut värejä." },
  { joukko: ["saha", "vasara", "naula", "kahvi"], oikea: "kahvi", selite: "Kahvi ei ole työkalu tai tarvike." },
  { joukko: ["koivu", "kuusi", "mänty", "lammas"], oikea: "lammas", selite: "Lammas ei ole puu." },
  { joukko: ["sauna", "lauteet", "kiuas", "lehmä"], oikea: "lehmä", selite: "Lehmä ei kuulu saunaan." },
  { joukko: ["haarukka", "veitsi", "lusikka", "lapio"], oikea: "lapio", selite: "Lapio ei ole ruokailuväline." },
  { joukko: ["auto", "pyörä", "traktori", "tuoli"], oikea: "tuoli", selite: "Tuoli ei ole kulkuneuvo." },
  { joukko: ["mustikka", "puolukka", "vadelma", "peruna"], oikea: "peruna", selite: "Peruna ei ole marja." },
  { joukko: ["kantarelli", "herkkutatti", "rousku", "voikukka"], oikea: "voikukka", selite: "Voikukka ei ole sieni." },
  { joukko: ["joutsen", "pääsky", "harakka", "orava"], oikea: "orava", selite: "Orava ei ole lintu." },
  { joukko: ["ahven", "hauki", "lohi", "sammakko"], oikea: "sammakko", selite: "Sammakko ei ole kala." },
  { joukko: ["lehmä", "lammas", "sika", "karhu"], oikea: "karhu", selite: "Karhu on villieläin, muut kotieläimiä." },
  { joukko: ["tammikuu", "maaliskuu", "elokuu", "tiistai"], oikea: "tiistai", selite: "Tiistai on viikonpäivä, muut kuukausia." },
  { joukko: ["Helsinki", "Tampere", "Turku", "Ruotsi"], oikea: "Ruotsi", selite: "Ruotsi on valtio, muut suomalaisia kaupunkeja." },
  { joukko: ["kitara", "piano", "viulu", "kattila"], oikea: "kattila", selite: "Kattila ei ole soitin." },
  { joukko: ["villa", "puuvilla", "pellava", "graniitti"], oikea: "graniitti", selite: "Graniitti on kivi, muut tekstiilikuituja." },
  { joukko: ["sade", "lumi", "rae", "järvi"], oikea: "järvi", selite: "Järvi ei ole sadetyyppi." },
  { joukko: ["pulla", "piirakka", "kakku", "keitto"], oikea: "keitto", selite: "Keitto ei ole leivonnainen." },
  { joukko: ["porkkana", "nauris", "punajuuri", "mansikka"], oikea: "mansikka", selite: "Mansikka on marja, muut juureksia." },
  { joukko: ["kaura", "ruis", "ohra", "apila"], oikea: "apila", selite: "Apila ei ole vilja." },
  { joukko: ["ruusu", "tulppaani", "päivänkakkara", "kuusi"], oikea: "kuusi", selite: "Kuusi on puu, muut kukkia." },
  { joukko: ["sohva", "pöytä", "kaappi", "kynttilä"], oikea: "kynttilä", selite: "Kynttilä ei ole huonekalu." },
  { joukko: ["takki", "paita", "housut", "sateenvarjo"], oikea: "sateenvarjo", selite: "Sateenvarjo ei ole vaate." },
  { joukko: ["kattila", "paistinpannu", "vuoka", "harava"], oikea: "harava", selite: "Harava ei ole keittiöväline." },
  { joukko: ["kahvi", "tee", "mehu", "leipä"], oikea: "leipä", selite: "Leipä ei ole juoma." },
  { joukko: ["pohjoinen", "etelä", "itä", "ylös"], oikea: "ylös", selite: "Ylös ei ole ilmansuunta." },
  { joukko: ["neliö", "kolmio", "ympyrä", "keltainen"], oikea: "keltainen", selite: "Keltainen on väri, muut muotoja." },
  { joukko: ["kulta", "hopea", "kupari", "tammi"], oikea: "tammi", selite: "Tammi on puu, muut metalleja." },
  { joukko: ["kirja", "lehti", "sanakirja", "lamppu"], oikea: "lamppu", selite: "Lamppu ei ole luettava julkaisu." },
  { joukko: ["juna", "laiva", "lentokone", "silta"], oikea: "silta", selite: "Silta ei ole kulkuneuvo." },
  { joukko: ["silmä", "korva", "nenä", "kyynärpää"], oikea: "kyynärpää", selite: "Kyynärpää ei ole kasvojen osa." },
  { joukko: ["kello", "kalenteri", "tiimalasi", "kompassi"], oikea: "kompassi", selite: "Kompassi näyttää suunnan, muut ajan." },
  { joukko: ["suola", "pippuri", "kaneli", "jauho"], oikea: "jauho", selite: "Jauho ei ole mauste." },
  { joukko: ["hiihto", "luistelu", "pulkkailu", "soutu"], oikea: "soutu", selite: "Soutu on kesälaji, muut talvilajeja." },
  { joukko: ["aitta", "lato", "navetta", "laituri"], oikea: "laituri", selite: "Laituri on rannassa, muut piharakennuksia." },
  { joukko: ["muurahainen", "mehiläinen", "perhonen", "hiiri"], oikea: "hiiri", selite: "Hiiri on nisäkäs, muut hyönteisiä." },
  { joukko: ["kissa", "ilves", "leijona", "susi"], oikea: "susi", selite: "Susi on koiraeläin, muut kissaeläimiä." }
];

const LOGIIKKA_KUVIOJONOT = [
  { jono: ["■", "▲", "■", "▲"], seuraava: "■", vaarat: ["▲", "●", "◆"] },
  { jono: ["●", "●", "○", "●"], seuraava: "●", vaarat: ["○", "■", "▲"] },
  { jono: ["▲", "▲", "■", "▲"], seuraava: "▲", vaarat: ["■", "●", "◆"] },
  { jono: ["◆", "■", "◆", "■"], seuraava: "◆", vaarat: ["■", "▲", "●"] },
  { jono: ["■", "■", "▲", "■"], seuraava: "■", vaarat: ["▲", "●", "◆"] },
  { jono: ["○", "●", "○", "●"], seuraava: "○", vaarat: ["●", "■", "▲"] },
  { jono: ["▲", "●", "▲", "●"], seuraava: "▲", vaarat: ["●", "■", "◆"] },
  { jono: ["■", "▲", "●", "■"], seuraava: "▲", vaarat: ["●", "■", "◆"] },
  { jono: ["★", "●", "★", "●"], seuraava: "★", vaarat: ["●", "▲", "■"] },
  { jono: ["◆", "▲", "●", "◆"], seuraava: "▲", vaarat: ["●", "◆", "■"] },
  { jono: ["■", "●", "●", "■", "●"], seuraava: "●", vaarat: ["■", "▲", "◆"] },
  { jono: ["▲", "◆", "◆", "▲", "◆"], seuraava: "◆", vaarat: ["▲", "■", "●"] },
  { jono: ["★", "★", "●", "★", "★"], seuraava: "●", vaarat: ["★", "■", "▲"] },
  { jono: ["●", "▲", "■", "●", "▲"], seuraava: "■", vaarat: ["●", "▲", "◆"] },
  { jono: ["○", "■", "○", "■"], seuraava: "○", vaarat: ["■", "●", "▲"] },
  { jono: ["◆", "★", "◆", "★"], seuraava: "◆", vaarat: ["★", "●", "■"] },
  { jono: ["■", "▲", "▲", "■", "▲"], seuraava: "▲", vaarat: ["■", "●", "◆"] },
  { jono: ["●", "◆", "★", "●", "◆"], seuraava: "★", vaarat: ["●", "◆", "■"] },
  { jono: ["▲", "○", "▲", "○"], seuraava: "▲", vaarat: ["○", "●", "■"] },
  { jono: ["★", "■", "▲", "★", "■"], seuraava: "▲", vaarat: ["★", "■", "●"] },
  { jono: ["○", "○", "■", "○", "○"], seuraava: "■", vaarat: ["○", "●", "▲"] },
  { jono: ["◆", "●", "◆", "●"], seuraava: "◆", vaarat: ["●", "▲", "★"] },
  { jono: ["■", "★", "■", "★"], seuraava: "■", vaarat: ["★", "●", "◆"] },
  { jono: ["▲", "●", "◆", "▲", "●"], seuraava: "◆", vaarat: ["▲", "●", "■"] }
];

const LOGIIKKA_JOSNIIN = [
  { kysymys: "Jos kaikki kissat ovat eläimiä ja Misu on kissa, niin…", oikea: "Misu on eläin", vaarat: ["Misu on koira", "Kaikki eläimet ovat kissoja", "Misu ei ole eläin"] },
  { kysymys: "Jos sataa, maa kastuu. Nyt sataa. Mitä tästä seuraa?", oikea: "Maa kastuu", vaarat: ["Maa kuivuu", "Aurinko paistaa", "Sade loppuu"] },
  { kysymys: "Kaikki lehmät syövät heinää. Mansikki on lehmä. Mitä tästä seuraa?", oikea: "Mansikki syö heinää", vaarat: ["Mansikki on hevonen", "Heinä on lehmä", "Mansikki ei syö"] },
  { kysymys: "Jos traktori on navetan edessä ja isäntä istuu traktorissa, niin…", oikea: "Isäntä on navetan edessä", vaarat: ["Traktori on navetassa", "Isäntä on pellolla", "Navetta on traktorissa"] },
  { kysymys: "Jokainen neliö on nelikulmio. Tämä kuvio on neliö. Siis…", oikea: "Kuvio on nelikulmio", vaarat: ["Kuvio on ympyrä", "Kaikki nelikulmiot ovat neliöitä", "Kuvio on kolmio"] },
  { kysymys: "Jos kahvi on kuumaa, sitä ei juoda heti. Kahvi on kuumaa. Siis…", oikea: "Sitä ei juoda heti", vaarat: ["Kahvi on kylmää", "Sitä juodaan heti", "Kuppi on tyhjä"] },
  { kysymys: "Kaikki koivut ovat puita. Pihamme kasvi on koivu. Siis…", oikea: "Pihamme kasvi on puu", vaarat: ["Pihamme kasvi on kuusi", "Kaikki puut ovat koivuja", "Pihalla ei ole puita"] },
  { kysymys: "Jos lamppu palaa, huoneessa on valoa. Lamppu palaa. Siis…", oikea: "Huoneessa on valoa", vaarat: ["Huone on pimeä", "Lamppu on rikki", "Ikkuna on auki"] },
  { kysymys: "Jos on pakkasta, vesi jäätyy ulkona. Tänään on pakkasta. Siis…", oikea: "Vesi jäätyy ulkona", vaarat: ["Ulkona on helle", "Vesi kiehuu", "Sataa vettä"] },
  { kysymys: "Kaikki joutsenet ovat lintuja. Järvellä ui joutsen. Siis…", oikea: "Järvellä ui lintu", vaarat: ["Kaikki linnut ovat joutsenia", "Järvellä ei ole lintuja", "Joutsen on kala"] },
  { kysymys: "Jos sauna on lämmin, kiuas on kuuma. Sauna on lämmin. Siis…", oikea: "Kiuas on kuuma", vaarat: ["Kiuas on kylmä", "Sauna on pimeä", "Vesi on jäässä"] },
  { kysymys: "Kaikki omenat ovat hedelmiä. Korissa on omena. Siis…", oikea: "Korissa on hedelmä", vaarat: ["Korissa on vain omenoita", "Kaikki hedelmät ovat omenoita", "Kori on tyhjä"] },
  { kysymys: "Jos bussi on myöhässä, tulen kotiin kuuden jälkeen. Bussi on myöhässä. Siis…", oikea: "Tulen kotiin kuuden jälkeen", vaarat: ["Tulen kotiin viideltä", "Bussi ei kulje", "Olen jo kotona"] },
  { kysymys: "Kaikki ahvenet ovat kaloja. Siiman päässä on ahven. Siis…", oikea: "Siiman päässä on kala", vaarat: ["Kaikki kalat ovat ahvenia", "Siima on tyhjä", "Ahven on lintu"] },
  { kysymys: "Jos uuni on päällä, pullat paistuvat. Uuni on päällä. Siis…", oikea: "Pullat paistuvat", vaarat: ["Uuni on kylmä", "Pullat jäätyvät", "Keittiössä ei leivota"] },
  { kysymys: "Kaikki ruusut ovat kukkia. Maljakossa on ruusu. Siis…", oikea: "Maljakossa on kukka", vaarat: ["Maljakko on tyhjä", "Kaikki kukat ovat ruusuja", "Ruusu on puu"] },
  { kysymys: "Jos avain on taskussa, ovi saadaan auki. Avain on taskussa. Siis…", oikea: "Ovi saadaan auki", vaarat: ["Avain on kadonnut", "Ovi pysyy lukossa", "Tasku on tyhjä"] },
  { kysymys: "Kaikki mustikat ovat marjoja. Ämpärissä on mustikoita. Siis…", oikea: "Ämpärissä on marjoja", vaarat: ["Ämpärissä on sieniä", "Kaikki marjat ovat mustikoita", "Ämpäri on tyhjä"] },
  { kysymys: "Jos tuulee kovaa, puiden oksat heiluvat. Nyt tuulee kovaa. Siis…", oikea: "Puiden oksat heiluvat", vaarat: ["On täysin tyyntä", "Puut eivät liiku", "Sataa lunta"] },
  { kysymys: "Kaikki ruisleivät tehdään viljasta. Pöydällä on ruisleipä. Siis…", oikea: "Pöydällä oleva leipä on tehty viljasta", vaarat: ["Kaikki vilja on ruisleipää", "Pöydällä ei ole leipää", "Leipä on tehty maidosta"] },
  { kysymys: "Jos kissa kehrää, se on tyytyväinen. Kissa kehrää sylissä. Siis…", oikea: "Kissa on tyytyväinen", vaarat: ["Kissa on vihainen", "Kissa on ulkona", "Kissa ei nuku"] },
  { kysymys: "Jos kirjeessä on postimerkki, sen voi lähettää. Kirjeessä on postimerkki. Siis…", oikea: "Kirjeen voi lähettää", vaarat: ["Kirje jää kotiin", "Postimerkki puuttuu", "Kirje on tyhjä"] },
  { kysymys: "Kaikki kantarellit ovat sieniä. Korissa on kantarelli. Siis…", oikea: "Korissa on sieni", vaarat: ["Kaikki sienet ovat kantarelleja", "Korissa on marjoja", "Kori on rikki"] },
  { kysymys: "Jos kello on 12 päivällä, on keskipäivä. Kello on 12 päivällä. Siis…", oikea: "On keskipäivä", vaarat: ["On keskiyö", "On ilta", "Kello on pysähtynyt"] },
  { kysymys: "Kaikki kuuset ovat havupuita. Pihalla kasvaa kuusi. Siis…", oikea: "Pihalla kasvaa havupuu", vaarat: ["Pihalla kasvaa koivu", "Kaikki havupuut ovat kuusia", "Pihalla ei kasva puita"] },
  { kysymys: "Jos kattilassa vesi kiehuu, siitä nousee höyryä. Vesi kiehuu. Siis…", oikea: "Kattilasta nousee höyryä", vaarat: ["Vesi on kylmää", "Kattila on tyhjä", "Liesi on pois päältä"] },
  { kysymys: "Kaikki soutuveneet ovat vesikulkuneuvoja. Rannassa on soutuvene. Siis…", oikea: "Rannassa on vesikulkuneuvo", vaarat: ["Rannassa on auto", "Kaikki veneet ovat soutuveneitä", "Ranta on tyhjä"] },
  { kysymys: "Jos kesällä paistaa aurinko, nurmikko kuivuu. Nyt paistaa aurinko. Siis…", oikea: "Nurmikko kuivuu", vaarat: ["Nurmikko jäätyy", "Sataa kaatamalla", "On talvi"] },
  { kysymys: "Kaikki porkkanat ovat juureksia. Keitossa on porkkanaa. Siis…", oikea: "Keitossa on juuresta", vaarat: ["Kaikki juurekset ovat porkkanoita", "Keitossa on hedelmiä", "Keitto on kylmää"] },
  { kysymys: "Jos kynttilä sytytetään, se valaisee pöytää. Kynttilä sytytettiin. Siis…", oikea: "Se valaisee pöytää", vaarat: ["Pöytä on pimeä", "Kynttilä sammui", "Huoneessa ei ole pöytää"] },
  { kysymys: "Kaikki villasukat lämmittävät jalkoja. Jalassa on villasukat. Siis…", oikea: "Jalat pysyvät lämpiminä", vaarat: ["Jalat palelevat", "Sukat ovat märät", "Jalassa on sandaalit"] },
  { kysymys: "Jos pellolle kylvetään kauraa, sieltä kasvaa kauraa. Pellolle kylvettiin kauraa. Siis…", oikea: "Pellolta kasvaa kauraa", vaarat: ["Pellolta kasvaa omenoita", "Pelto jää tyhjäksi", "Pellolla on metsä"] }
];

const LOGIIKKA_VARIJONOT = [
  { jono: ["teal", "kulta", "teal", "kulta"], seuraava: "teal", vaarat: ["kulta", "tiili", "metsa"] },
  { jono: ["tiili", "tiili", "teal", "tiili"], seuraava: "tiili", vaarat: ["teal", "kulta", "kerma"] },
  { jono: ["kulta", "teal", "metsa", "kulta"], seuraava: "teal", vaarat: ["kulta", "tiili", "kerma"] },
  { jono: ["metsa", "kulta", "metsa", "kulta"], seuraava: "metsa", vaarat: ["kulta", "teal", "tiili"] },
  { jono: ["sininen", "kulta", "sininen", "kulta"], seuraava: "sininen", vaarat: ["kulta", "tiili", "metsa"] },
  { jono: ["luumu", "teal", "luumu", "teal"], seuraava: "luumu", vaarat: ["teal", "kulta", "sininen"] },
  { jono: ["tiili", "kulta", "sininen", "tiili", "kulta"], seuraava: "sininen", vaarat: ["tiili", "kulta", "metsa"] },
  { jono: ["metsa", "metsa", "kulta", "metsa", "metsa"], seuraava: "kulta", vaarat: ["metsa", "tiili", "sininen"] },
  { jono: ["sininen", "tiili", "tiili", "sininen", "tiili"], seuraava: "tiili", vaarat: ["sininen", "kulta", "luumu"] },
  { jono: ["teal", "luumu", "kulta", "teal", "luumu"], seuraava: "kulta", vaarat: ["teal", "luumu", "tiili"] },
  { jono: ["kulta", "kulta", "sininen", "kulta", "kulta"], seuraava: "sininen", vaarat: ["kulta", "tiili", "metsa"] },
  { jono: ["luumu", "metsa", "tiili", "luumu", "metsa"], seuraava: "tiili", vaarat: ["luumu", "metsa", "kulta"] },
  { jono: ["kerma", "sininen", "kerma", "sininen"], seuraava: "kerma", vaarat: ["sininen", "tiili", "kulta"] },
  { jono: ["tiili", "metsa", "kulta", "tiili", "metsa"], seuraava: "kulta", vaarat: ["tiili", "metsa", "sininen"] },
  { jono: ["sininen", "sininen", "luumu", "sininen", "sininen"], seuraava: "luumu", vaarat: ["sininen", "kulta", "teal"] },
  { jono: ["teal", "tiili", "teal", "tiili"], seuraava: "teal", vaarat: ["tiili", "kulta", "sininen"] }
];

const LOGIIKKA_LUKUJONOT = [
  { jono: [2, 4, 6, 8], seuraava: 10 },
  { jono: [3, 6, 9, 12], seuraava: 15 },
  { jono: [10, 9, 8, 7], seuraava: 6 },
  { jono: [1, 2, 4, 8], seuraava: 16 },
  { jono: [5, 10, 15, 20], seuraava: 25 },
  { jono: [1, 1, 2, 3], seuraava: 5 },
  { jono: [4, 8, 12, 16], seuraava: 20 },
  { jono: [9, 7, 5, 3], seuraava: 1 },
  { jono: [6, 12, 18, 24], seuraava: 30 },
  { jono: [7, 14, 21, 28], seuraava: 35 },
  { jono: [100, 90, 80, 70], seuraava: 60 },
  { jono: [2, 5, 8, 11], seuraava: 14 },
  { jono: [3, 7, 11, 15], seuraava: 19 },
  { jono: [50, 45, 40, 35], seuraava: 30 },
  { jono: [1, 3, 7, 15], seuraava: 31 },
  { jono: [2, 3, 5, 7, 11], seuraava: 13 },
  { jono: [1, 4, 9, 16], seuraava: 25 },
  { jono: [20, 18, 16, 14], seuraava: 12 },
  { jono: [10, 20, 40, 80], seuraava: 160 },
  { jono: [81, 27, 9, 3], seuraava: 1 },
  { jono: [12, 24, 36, 48], seuraava: 60 },
  { jono: [2, 6, 10, 14], seuraava: 18 },
  { jono: [30, 26, 22, 18], seuraava: 14 },
  { jono: [1, 2, 4, 7, 11], seuraava: 16 }
];

const LOGIIKKA_ANALOGIAT = [
  { pari: "kesä : talvi = päivä : ?", oikea: "yö", vaarat: ["aamu", "viikko", "aurinko"] },
  { pari: "lehmä : maito = kana : ?", oikea: "muna", vaarat: ["villa", "hunaja", "leipä"] },
  { pari: "koivu : puu = ruusu : ?", oikea: "kukka", vaarat: ["marja", "sieni", "lintu"] },
  { pari: "silmä : nähdä = korva : ?", oikea: "kuulla", vaarat: ["puhua", "kävellä", "haistaa"] },
  { pari: "kissa : naukua = koira : ?", oikea: "haukkua", vaarat: ["laulaa", "lentää", "uida"] },
  { pari: "talvi : lumi = kesä : ?", oikea: "helle", vaarat: ["jää", "pakkanen", "hanki"] },
  { pari: "käsine : käsi = sukka : ?", oikea: "jalka", vaarat: ["pää", "kaula", "selkä"] },
  { pari: "kirja : lukea = kahvi : ?", oikea: "juoda", vaarat: ["kirjoittaa", "maalata", "soutaa"] },
  { pari: "lammas : villa = mehiläinen : ?", oikea: "hunaja", vaarat: ["maito", "muna", "kaura"] },
  { pari: "lintu : lentää = kala : ?", oikea: "uida", vaarat: ["juosta", "kiivetä", "hyppiä"] },
  { pari: "sauna : kiuas = keittiö : ?", oikea: "liesi", vaarat: ["laituri", "pelto", "aitta"] },
  { pari: "vasara : naula = neula : ?", oikea: "lanka", vaarat: ["saha", "lapio", "kivi"] },
  { pari: "sormi : käsi = varvas : ?", oikea: "jalka", vaarat: ["polvi", "olkapää", "korva"] },
  { pari: "aamu : aamupala = ilta : ?", oikea: "iltapala", vaarat: ["lounas", "aamu", "yö"] },
  { pari: "tammikuu : talvi = heinäkuu : ?", oikea: "kesä", vaarat: ["kevät", "syksy", "talvi"] },
  { pari: "juna : raiteet = laiva : ?", oikea: "vesi", vaarat: ["ilma", "pelto", "metsä"] },
  { pari: "pieni : suuri = hidas : ?", oikea: "nopea", vaarat: ["lyhyt", "kevyt", "hiljainen"] },
  { pari: "omena : puu = peruna : ?", oikea: "maa", vaarat: ["järvi", "taivas", "katto"] },
  { pari: "avain : lukko = kansi : ?", oikea: "kattila", vaarat: ["ikkuna", "polku", "tuoli"] },
  { pari: "leipuri : leipä = seppä : ?", oikea: "rauta", vaarat: ["maito", "kukka", "pilvi"] },
  { pari: "kello : aika = mittanauha : ?", oikea: "pituus", vaarat: ["paino", "lämpö", "väri"] },
  { pari: "lämpömittari : lämpötila = vaaka : ?", oikea: "paino", vaarat: ["aika", "matka", "nopeus"] },
  { pari: "tuoli : istua = sänky : ?", oikea: "nukkua", vaarat: ["juosta", "kokata", "lukea"] },
  { pari: "sade : sateenvarjo = aurinko : ?", oikea: "aurinkolasit", vaarat: ["kumisaappaat", "lapaset", "kaulahuivi"] },
  { pari: "metsä : puu = kirjasto : ?", oikea: "kirja", vaarat: ["kivi", "vene", "omena"] },
  { pari: "mustikka : marja = kantarelli : ?", oikea: "sieni", vaarat: ["hedelmä", "vilja", "kala"] },
  { pari: "hevonen : varsa = lehmä : ?", oikea: "vasikka", vaarat: ["karitsa", "porsas", "pentu"] },
  { pari: "lammas : karitsa = kissa : ?", oikea: "pentu", vaarat: ["varsa", "vasikka", "tipu"] },
  { pari: "kana : tipu = sika : ?", oikea: "porsas", vaarat: ["varsa", "vasikka", "karitsa"] },
  { pari: "pohjoinen : etelä = itä : ?", oikea: "länsi", vaarat: ["koillinen", "kaakko", "pohjoinen"] }
];

const LOGIIKKA_JARJESTYS = [
  { kysymys: "Matti on pidempi kuin Pekka, ja Liisa on pidempi kuin Matti. Kuka on pisin?", oikea: "Liisa", vaarat: ["Matti", "Pekka", "Ei voi tietää"] },
  { kysymys: "Aino on nuorempi kuin Kerttu, ja Kerttu on nuorempi kuin Eeva. Kuka on vanhin?", oikea: "Eeva", vaarat: ["Aino", "Kerttu", "Ei voi tietää"] },
  { kysymys: "Jos tänään on keskiviikko, mikä päivä on ylihuomenna?", oikea: "perjantai", vaarat: ["torstai", "lauantai", "tiistai"] },
  { kysymys: "Jos eilen oli sunnuntai, mikä päivä on huomenna?", oikea: "tiistai", vaarat: ["maanantai", "keskiviikko", "lauantai"] },
  { kysymys: "Mikä kuukausi tulee heti elokuun jälkeen?", oikea: "syyskuu", vaarat: ["heinäkuu", "lokakuu", "kesäkuu"] },
  { kysymys: "Mikä kuukausi on heti ennen huhtikuuta?", oikea: "maaliskuu", vaarat: ["helmikuu", "toukokuu", "tammikuu"] },
  { kysymys: "Punainen kuppi on vasemmalla, sininen keskellä ja valkoinen oikealla. Mikä kuppi on keskellä?", oikea: "sininen", vaarat: ["punainen", "valkoinen", "vihreä"] },
  { kysymys: "Koivu on korkeampi kuin omenapuu, ja kuusi on korkeampi kuin koivu. Mikä puu on matalin?", oikea: "omenapuu", vaarat: ["koivu", "kuusi", "mänty"] },
  { kysymys: "Juna saapuu ennen bussia, ja bussi saapuu ennen laivaa. Mikä saapuu viimeisenä?", oikea: "laiva", vaarat: ["juna", "bussi", "auto"] },
  { kysymys: "Mansikkakori on painavampi kuin mustikkakori, ja puolukkakori on kevyempi kuin mustikkakori. Mikä kori on painavin?", oikea: "mansikkakori", vaarat: ["mustikkakori", "puolukkakori", "kaikki yhtä painavia"] },
  { kysymys: "Jos toissapäivänä oli tiistai, mikä päivä on tänään?", oikea: "torstai", vaarat: ["keskiviikko", "perjantai", "maanantai"] },
  { kysymys: "Mikä vuodenaika tulee heti syksyn jälkeen?", oikea: "talvi", vaarat: ["kevät", "kesä", "syksy"] },
  { kysymys: "Kerttu saapui ennen Maijaa, ja Pentti saapui ennen Kerttua. Kuka saapui ensimmäisenä?", oikea: "Pentti", vaarat: ["Kerttu", "Maija", "He saapuivat yhtä aikaa"] },
  { kysymys: "Hyllyllä on 3 kirjaa: sanakirja on romaanin alla ja keittokirja on romaanin päällä. Mikä kirja on ylimpänä?", oikea: "keittokirja", vaarat: ["romaani", "sanakirja", "kaikki samassa tasossa"] },
  { kysymys: "Jos kello on nyt 14.00, paljonko kello on 3 tunnin kuluttua?", oikea: "17.00", vaarat: ["16.00", "18.00", "11.00"] },
  { kysymys: "Misu-kissa on nopeampi kuin Musti-koira, ja jänis on nopeampi kuin Misu. Kuka on nopein?", oikea: "jänis", vaarat: ["Misu", "Musti", "kaikki yhtä nopeita"] },
  { kysymys: "Mikä viikonpäivä on heti perjantain jälkeen?", oikea: "lauantai", vaarat: ["torstai", "sunnuntai", "maanantai"] },
  { kysymys: "Järvi on syvempi kuin lampi, ja meri on syvempi kuin järvi. Mikä on matalin?", oikea: "lampi", vaarat: ["järvi", "meri", "joki"] },
  { kysymys: "Kahvi keitettiin ennen pullien paistoa, ja pöytä katettiin pullien paiston jälkeen. Mikä tehtiin viimeiseksi?", oikea: "pöytä katettiin", vaarat: ["kahvi keitettiin", "pullat paistettiin", "tiskit pestiin"] },
  { kysymys: "Jos huomenna on maanantai, mikä päivä oli eilen?", oikea: "lauantai", vaarat: ["sunnuntai", "perjantai", "tiistai"] }
];

function tehtavaOutoLuku(kaytetyt) {
  const vapaat = LOGIIKKA_OUDOT_LUVUT.filter(function (m) { return !kaytetyt.has("ol-" + m.oikea + m.joukko.join()); });
  const m = poimi(vapaat.length ? vapaat : LOGIIKKA_OUDOT_LUVUT);
  kaytetyt.add("ol-" + m.oikea + m.joukko.join());
  const seko = sekoita(m.joukko);
  return {
    kysymys: "Mikä luku ei kuulu joukkoon?",
    esikatselu: laattaRivi(seko, -1),
    vaihtoehdot: seko,
    oikea: seko.indexOf(m.oikea),
    selite: m.selite
  };
}

function tehtavaOutoSana(kaytetyt) {
  const vapaat = LOGIIKKA_OUDOT_SANAT.filter(function (m) { return !kaytetyt.has("os-" + m.oikea); });
  const m = poimi(vapaat.length ? vapaat : LOGIIKKA_OUDOT_SANAT);
  kaytetyt.add("os-" + m.oikea);
  const seko = sekoita(m.joukko);
  return {
    kysymys: "Mikä ei kuulu joukkoon?",
    vaihtoehdot: seko,
    oikea: seko.indexOf(m.oikea),
    selite: m.selite
  };
}

function tehtavaKuvioJono(kaytetyt) {
  const vapaat = LOGIIKKA_KUVIOJONOT.filter(function (m) { return !kaytetyt.has("kj-" + m.jono.join()); });
  const m = poimi(vapaat.length ? vapaat : LOGIIKKA_KUVIOJONOT);
  kaytetyt.add("kj-" + m.jono.join());
  const v = neljaTekstia(m.seuraava, m.vaarat);
  return {
    kysymys: "Mikä kuvio jatkaa jonoa?",
    esikatselu: '<div class="jono-merkit">' + m.jono.map(function (x) {
      return '<span class="jono-merkki">' + x + "</span>";
    }).join("") + '<span class="jono-merkki">?</span></div>',
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea,
    kuvioTeksti: true
  };
}

function tehtavaJosNiin(kaytetyt) {
  const vapaat = LOGIIKKA_JOSNIIN.filter(function (m) { return !kaytetyt.has("jn-" + m.kysymys); });
  const m = poimi(vapaat.length ? vapaat : LOGIIKKA_JOSNIIN);
  kaytetyt.add("jn-" + m.kysymys);
  const v = neljaTekstia(m.oikea, m.vaarat);
  return {
    kysymys: m.kysymys,
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaVariJono(kaytetyt) {
  const vapaat = LOGIIKKA_VARIJONOT.filter(function (m) { return !kaytetyt.has("vj-" + m.jono.join()); });
  const m = poimi(vapaat.length ? vapaat : LOGIIKKA_VARIJONOT);
  kaytetyt.add("vj-" + m.jono.join());
  function pallo(luokka) {
    return '<span class="vari-pallo ' + luokka + '"></span>';
  }
  const nimet = {
    teal: "vihreä",
    kulta: "keltainen",
    tiili: "punainen",
    metsa: "tummanvihreä",
    kerma: "vaalea",
    sininen: "sininen",
    luumu: "luumu"
  };
  const v = neljaTekstia(m.seuraava, m.vaarat);
  return {
    kysymys: "Mikä väri jatkaa jonoa?",
    esikatselu: '<div class="jono-merkit">' + m.jono.map(function (c) {
      return '<span class="jono-merkki">' + pallo(c) + "</span>";
    }).join("") + '<span class="jono-merkki">?</span></div>',
    vaihtoehdot: v.vaihtoehdot.map(function (k) { return nimet[k] || k; }),
    oikea: v.oikea,
    visuaalisetVaihtoehdot: v.vaihtoehdot.map(function (k) {
      return '<span class="logiikka-vaihtoehto">' + pallo(k) + "</span>";
    }),
    kuvio: true
  };
}

function tehtavaLukuJonoLogiikka(kaytetyt) {
  const vapaat = LOGIIKKA_LUKUJONOT.filter(function (m) { return !kaytetyt.has("lj-" + m.jono.join()); });
  const m = poimi(vapaat.length ? vapaat : LOGIIKKA_LUKUJONOT);
  kaytetyt.add("lj-" + m.jono.join());
  const v = neljaLukua(m.seuraava);
  return {
    kysymys: "Mikä luku jatkaa jonoa?",
    esikatselu: laattaRivi(m.jono.map(String).concat(["?"]), m.jono.length),
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaAnalogia(kaytetyt) {
  const vapaat = LOGIIKKA_ANALOGIAT.filter(function (m) { return !kaytetyt.has("an-" + m.pari); });
  const m = poimi(vapaat.length ? vapaat : LOGIIKKA_ANALOGIAT);
  kaytetyt.add("an-" + m.pari);
  const v = neljaTekstia(m.oikea, m.vaarat);
  return {
    kysymys: "Täydennä sanapari:",
    esikatselu: '<div class="analogia-kehys">' + escapeHtml(m.pari) + "</div>",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaJarjestys(kaytetyt) {
  const vapaat = LOGIIKKA_JARJESTYS.filter(function (m) { return !kaytetyt.has("ja-" + m.kysymys); });
  const m = poimi(vapaat.length ? vapaat : LOGIIKKA_JARJESTYS);
  kaytetyt.add("ja-" + m.kysymys);
  const v = neljaTekstia(m.oikea, m.vaarat);
  return {
    kysymys: m.kysymys,
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}
