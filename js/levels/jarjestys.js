// Luppoaika v0.3 — Järjestys ja logiikka, 20 tasoa.
// Järjestystehtävissä items on oikeassa järjestyksessä; käyttöliittymä sekoittaa ne.
// Logiikkatehtävissä options-listan oikea vastaus on kohdassa correctIndex.
(function () {
  var L = (window.Luppoaika = window.Luppoaika || {});
  L.LEVELS = L.LEVELS || {};

  function O(id, title, instruction, hint, items, explanation) {
    return { type: 'order', id: id, title: title, instruction: instruction, hint: hint,
      items: items.map(function (it, i) { return { id: id + '-' + (i + 1), label: it[0], note: it[1] }; }),
      explanation: explanation };
  }
  function Q(id, title, prompt, options, correctIndex, hint, explanation) {
    return { type: 'logic', id: id, title: title, prompt: prompt, options: options, correctIndex: correctIndex, hint: hint, explanation: explanation };
  }

  L.LEVELS.jarjestys = [
  { level: 1, title: 'Tutut aloitukset', intro: 'Järjestä tuttuja asioita ja ratkaise ensimmäiset päättelytehtävät.', puzzles: [
    O('jl-1', 'Suomen kaupungit etelästä pohjoiseen', 'Järjestä kaupungit eteläisimmästä pohjoisimpaan (1 = eteläisin).', 'Hanko on Manner-Suomen eteläisin kaupunki ja Rovaniemi napapiirillä.',
      [['Hanko', '59°50′ N'], ['Tampere', '61°30′ N'], ['Jyväskylä', '62°14′ N'], ['Oulu', '65°01′ N'], ['Rovaniemi', '66°30′ N']],
      'Järjestys etelästä pohjoiseen: Hanko, Tampere, Jyväskylä, Oulu, Rovaniemi.'),
    O('jl-4', 'Kevään ja kesän kukinta Suomessa', 'Järjestä luonnonilmiöt vuodenkierron mukaan varhaisimmasta myöhäisimpään.', 'Leskenlehti ilmestyy jo sulaville pientareille, puolukka kypsyy loppukesällä.',
      [['Leskenlehti kukkii pientareella', 'Huhtikuu'], ['Koivut puhkeavat hiirenkorvalle', 'Toukokuu'], ['Juhannusruusu kukkii', 'Kesäkuu'], ['Mustikat kypsyvät metsässä', 'Heinäkuu'], ['Puolukat kypsyvät kankailla', 'Elokuu–syyskuu']],
      'Kevät alkaa leskenlehdestä, ja marjat kypsyvät vasta keskikesällä ja loppukesällä.'),
    O('jl-5', 'Kirjeen matka ennen sähköpostia', 'Järjestä vaiheet loogiseen tapahtumajärjestykseen alusta loppuun.', 'Kuoreen kirjoitetaan osoite ennen postilaatikkoon viemistä.',
      [['Kirje kirjoitetaan paperille ja taitellaan kuoreen', 'Vaihe 1'], ['Kuoreen kirjoitetaan osoite ja liimataan postimerkki', 'Vaihe 2'], ['Kirje pudotetaan keltaiseen kirjelaatikkoon', 'Vaihe 3'], ['Posti leimaa ja lajittelee kirjeen paikkakunnan mukaan', 'Vaihe 4'], ['Postinjakaja tuo kirjeen vastaanottajan laatikkoon', 'Vaihe 5']],
      'Kirje kirjoitetaan, osoitetaan, postitetaan, lajitellaan ja jaetaan.'),
    O('jl-6', 'Mittayksiköt pienimmästä suurimpaan', 'Järjestä pituuden yksiköt lyhimmästä pisimpään (1 = lyhin).', 'Tuumassa on noin 2,54 senttimetriä ja meripeninkulmassa 1 852 metriä.',
      [['Millimetri', '0,001 m'], ['Tuuma', '2,54 cm'], ['Jalka', '30,48 cm'], ['Metri', '1 m'], ['Meripeninkulma', '1 852 m']],
      'Millimetri, tuuma, jalka, metri ja meripeninkulma.'),
    Q('jl-l1-1', 'Lukujono', 'Mikä luku jatkaa jonoa: 2, 4, 8, 16, …?', ['24', '32', '20', '30'], 1, 'Jokainen luku on edellinen kerrottuna kahdella.', '16 × 2 = 32.')
  ]},

  { level: 2, title: 'Lähihistoria ja presidentit', intro: 'Sodanjälkeisiä merkkipaaluja, presidenttejä ja pieni kalenteripähkinä.', puzzles: [
    O('jl-2', 'Suomen lähihistorian merkkipaaluja', 'Järjestä tapahtumat vanhimmasta uusimpaan (1 = vanhin).', 'Olympialaiset olivat 1952 ja markka vaihtui euroon 2002.',
      [['Helsingin olympialaiset', '1952'], ['Yleisradion televisiolähetykset alkavat', '1958'], ['Peruskoulu-uudistus alkaa Lapista', '1972'], ['Suomi liittyy Euroopan unioniin', '1995'], ['Eurokäteinen otetaan käyttöön', '2002']],
      '1952 olympialaiset, 1958 televisio, 1972 peruskoulu, 1995 EU, 2002 euro.'),
    O('jl-3', 'Suomen presidenttejä virkakausien järjestyksessä', 'Järjestä presidentit varhaisimmasta uusimpaan (1 = varhaisin).', 'Paasikivi edelsi Kekkosta ja Ahtisaari Halosta.',
      [['J. K. Paasikivi', '1946–1956'], ['Urho Kekkonen', '1956–1982'], ['Mauno Koivisto', '1982–1994'], ['Martti Ahtisaari', '1994–2000'], ['Tarja Halonen', '2000–2012']],
      'Paasikivi, Kekkonen, Koivisto, Ahtisaari, Halonen.'),
    Q('jl-l2-1', 'Viikonpäivät', 'Jos tänään on keskiviikko, mikä viikonpäivä on kymmenen päivän kuluttua?', ['Perjantai', 'Lauantai', 'Sunnuntai', 'Torstai'], 1, 'Seitsemän päivän kuluttua on taas keskiviikko.', 'Kymmenen päivää on viikko ja kolme päivää: keskiviikosta kolme eteenpäin on lauantai.'),
    Q('jl-l2-2', 'Lukujono', 'Mikä luku jatkaa jonoa: 3, 6, 12, 24, …?', ['36', '30', '48', '42'], 2, 'Luku kaksinkertaistuu joka askeleella.', '24 × 2 = 48.'),
    O('jl-2-5', 'Vuorokauden ateriat', 'Järjestä ateriat päivän kulun mukaan ensimmäisestä viimeiseen.', 'Lounas syödään keskipäivällä.',
      [['Aamiainen', 'Aamu'], ['Lounas', 'Keskipäivä'], ['Päivällinen', 'Alkuilta'], ['Iltapala', 'Ilta']],
      'Aamiainen, lounas, päivällinen, iltapala.')
  ]},

  { level: 3, title: 'Vuodenkierto ja maatilan työt', intro: 'Maatilan vuoden työt, kuukaudet ja kellonajat.', puzzles: [
    O('jl-3-1', 'Maatilan vuosi', 'Järjestä työt vuodenkierron mukaan keväästä talveen.', 'Kylvö tehdään keväällä ja puinti syksyllä.',
      [['Kevätkylvö', 'Toukokuu'], ['Heinänteko', 'Heinäkuu'], ['Viljan puinti', 'Elo–syyskuu'], ['Syyskyntö', 'Syys–lokakuu'], ['Polttopuiden teko metsässä', 'Talvi']],
      'Kylvö, heinänteko, puinti, syyskyntö ja talvinen puunteko.'),
    O('jl-3-2', 'Kuukaudet vuoden alusta', 'Järjestä kuukaudet kalenterivuoden järjestyksessä.', 'Maaliskuu on vuoden kolmas kuukausi.',
      [['Tammikuu', '1.'], ['Maaliskuu', '3.'], ['Kesäkuu', '6.'], ['Syyskuu', '9.'], ['Joulukuu', '12.']],
      'Tammikuu, maaliskuu, kesäkuu, syyskuu, joulukuu.'),
    Q('jl-l3-1', 'Kellonaika', 'Kello on 14.20. Kuinka monta minuuttia on kello 15.05:een?', ['35 minuuttia', '45 minuuttia', '55 minuuttia', '25 minuuttia'], 1, 'Laske ensin tasatuntiin 15.00.', '14.20–15.00 on 40 minuuttia ja siitä vielä 5 minuuttia, yhteensä 45.'),
    Q('jl-l3-2', 'Lukujono', 'Mikä luku jatkaa jonoa: 1, 4, 9, 16, 25, …?', ['30', '36', '35', '49'], 1, 'Jonossa ovat lukujen neliöt: 1×1, 2×2, 3×3…', 'Seuraava on 6 × 6 = 36.'),
    O('jl-3-5', 'Vuodenajat', 'Järjestä vuodenajat keväästä alkaen.', 'Kevättä seuraa kesä.',
      [['Kevät', 'Maalis–toukokuu'], ['Kesä', 'Kesä–elokuu'], ['Syksy', 'Syys–marraskuu'], ['Talvi', 'Joulu–helmikuu']],
      'Kevät, kesä, syksy, talvi.')
  ]},

  { level: 4, title: 'Keksinnöt ja tekniikka', intro: 'Milloin mikäkin keksintö tuli käyttöön?', puzzles: [
    O('jl-4-1', 'Keksintöjä aikajärjestyksessä', 'Järjestä keksinnöt vanhimmasta uusimpaan.', 'Kirjapainotaito on 1400-luvulta ja puhelin 1870-luvulta.',
      [['Kirjapainotaito (Gutenberg)', 'noin 1440'], ['Höyrykone (Watt)', '1769'], ['Puhelin (Bell)', '1876'], ['Hehkulamppu (Edison)', '1879'], ['Langaton lennätin (Marconi)', '1895']],
      'Kirjapaino noin 1440, Wattin höyrykone 1769, Bellin puhelin 1876, Edisonin hehkulamppu 1879, Marconin langaton lennätin 1895.'),
    O('jl-4-2', 'Viestinnän kehitys Suomessa', 'Järjestä viestinnän vaiheet vanhimmasta uusimpaan.', 'Radio yleistyi ennen televisiota.',
      [['Lennätin', '1800-luku'], ['Puhelin', '1870-luvulta alkaen'], ['Yleisradiotoiminta alkaa', '1926'], ['Televisiolähetykset', '1950-luku'], ['Matkapuhelinverkot', '1980–1990-luvut']],
      'Lennätin, puhelin, radio, televisio, matkapuhelimet.'),
    Q('jl-l4-1', 'Lukujono', 'Mikä luku jatkaa jonoa: 5, 10, 20, 40, …?', ['60', '80', '70', '50'], 1, 'Jokainen luku on kaksinkertainen edelliseen verrattuna.', '40 × 2 = 80.'),
    Q('jl-l4-2', 'Viikonpäivät taaksepäin', 'Jos ylihuomenna on sunnuntai, mikä päivä oli eilen?', ['Torstai', 'Perjantai', 'Lauantai', 'Keskiviikko'], 0, 'Selvitä ensin, mikä päivä tänään on.', 'Jos ylihuomenna on sunnuntai, tänään on perjantai, joten eilen oli torstai.'),
    O('jl-4-5', 'Tallennusvälineet', 'Järjestä tallennusvälineet käyttöönoton mukaan vanhimmasta uusimpaan.', 'Savikiekko edelsi vinyylilevyä.',
      [['Savikiekko', '1900-luvun alku'], ['Vinyylilevy', '1940–1950-luvut'], ['C-kasetti', '1960-luvulta'], ['CD-levy', '1980-luku'], ['Suoratoisto', '2000-luku']],
      'Savikiekko, vinyyli, C-kasetti, CD ja suoratoisto.')
  ]},

  { level: 5, title: 'Järvet, joet ja tunturit', intro: 'Suomen maantiedettä: pinta-aloja, pituuksia ja korkeuksia.', puzzles: [
    O('jl-5-1', 'Suomen suurimmat järvet', 'Järjestä järvet pinta-alaltaan suurimmasta pienimpään.', 'Saimaa on selvästi suurin.',
      [['Saimaa', 'noin 4 400 km²'], ['Päijänne', 'noin 1 080 km²'], ['Inarijärvi', 'noin 1 040 km²'], ['Pielinen', 'noin 894 km²'], ['Oulujärvi', 'noin 887 km²']],
      'Saimaa, Päijänne, Inarijärvi, Pielinen, Oulujärvi.'),
    O('jl-5-2', 'Suomen pitkiä jokia', 'Järjestä joet pisimmästä lyhimpään.', 'Kemijoki on Suomen pisin joki.',
      [['Kemijoki', 'noin 550 km'], ['Iijoki', 'noin 330 km'], ['Ounasjoki', 'noin 300 km'], ['Muonionjoki', 'noin 230 km'], ['Kymijoki', 'noin 180 km']],
      'Kemijoki, Iijoki, Ounasjoki, Muonionjoki, Kymijoki.'),
    O('jl-5-3', 'Korkeita tuntureita', 'Järjestä tunturit korkeimmasta matalimpaan.', 'Halti on Suomen korkein kohta.',
      [['Halti', '1 324 m'], ['Ridnitšohkka', '1 317 m'], ['Kovddoskaisi', '1 230 m'], ['Saana', '1 029 m'], ['Ylläs', '719 m']],
      'Halti, Ridnitšohkka, Kovddoskaisi, Saana, Ylläs.'),
    Q('jl-l5-1', 'Lukujono', 'Mikä luku jatkaa jonoa: 2, 3, 5, 8, 12, …?', ['15', '16', '17', '18'], 2, 'Erotusten väli kasvaa yhdellä joka askeleella: +1, +2, +3…', 'Erotukset ovat +1, +2, +3, +4, joten seuraava ero on +5 ja luku 17.'),
    Q('jl-l5-2', 'Painot', 'Kaksi omenaa painaa yhtä paljon kuin yksi päärynä ja yksi omena. Kumpi painaa enemmän, omena vai päärynä?', ['Omena', 'Päärynä', 'Ne painavat yhtä paljon', 'Ei voi päätellä'], 2, 'Poista kummaltakin puolelta yksi omena.', 'Kun molemmilta puolilta poistetaan yksi omena, jäljelle jää: yksi omena = yksi päärynä.')
  ]},

  { level: 6, title: 'Kaupungit ja välimatkat', intro: 'Asukaslukuja, etäisyyksiä ja päättelyä.', puzzles: [
    O('jl-6-1', 'Suomen suurimmat kaupungit', 'Järjestä kaupungit asukasluvultaan suurimmasta pienimpään.', 'Helsinki on suurin ja Espoo toiseksi suurin.',
      [['Helsinki', 'Suurin'], ['Espoo', '2.'], ['Tampere', '3.'], ['Vantaa', '4.'], ['Oulu', '5.']],
      'Helsinki, Espoo, Tampere, Vantaa, Oulu.'),
    O('jl-6-2', 'Etäisyyksiä Helsingistä', 'Järjestä kaupungit lähimmästä kauimpaan Helsingistä.', 'Tampere on lähempänä kuin Oulu.',
      [['Espoo', 'Naapurikaupunki'], ['Tampere', 'Noin 180 km'], ['Jyväskylä', 'Noin 270 km'], ['Oulu', 'Noin 610 km'], ['Rovaniemi', 'Noin 830 km']],
      'Espoo, Tampere, Jyväskylä, Oulu, Rovaniemi.'),
    Q('jl-l6-1', 'Kuka asuu missäkin', 'Aino, Bertta ja Cecilia asuvat punaisessa, keltaisessa ja sinisessä talossa, kukin omassaan. Bertta asuu keltaisessa talossa. Aino ei asu punaisessa talossa. Kuka asuu sinisessä talossa?', ['Aino', 'Bertta', 'Cecilia', 'Ei voi päätellä'], 0, 'Bertta vie keltaisen talon. Mitkä talot jäävät Ainolle?', 'Bertta asuu keltaisessa. Aino ei asu punaisessa, joten Aino asuu sinisessä ja Cecilia punaisessa.'),
    Q('jl-l6-2', 'Lukujono', 'Mikä luku jatkaa jonoa: 1, 1, 2, 3, 5, 8, …?', ['11', '12', '13', '14'], 2, 'Jokainen luku on kahden edellisen summa.', '5 + 8 = 13. Tämä on Fibonaccin lukujono.'),
    O('jl-6-5', 'Pohjoismaiden pääkaupungit pohjoisesta', 'Järjestä pääkaupungit pohjoisimmasta eteläisimpään.', 'Reykjavik on pohjoisin.',
      [['Reykjavik', 'Noin 64° N'], ['Helsinki', 'Noin 60° N'], ['Oslo', 'Noin 60° N, hieman Helsinkiä etelämpänä'], ['Tukholma', 'Noin 59° N'], ['Kööpenhamina', 'Noin 56° N']],
      'Reykjavik, Helsinki, Oslo, Tukholma, Kööpenhamina.')
  ]},

  { level: 7, title: 'Keittiössä ja leivonnassa', intro: 'Reseptien vaiheita ja päättelyä määristä.', puzzles: [
    O('jl-7-1', 'Pullan leipominen', 'Järjestä pullan leipomisen vaiheet alusta loppuun.', 'Taikina kohotetaan ennen leipomista.',
      [['Maito lämmitetään kädenlämpöiseksi', 'Vaihe 1'], ['Hiiva liuotetaan maitoon', 'Vaihe 2'], ['Sokeri, kardemumma, suola ja muna lisätään', 'Vaihe 3'], ['Jauhot ja voi lisätään ja taikina vaivataan', 'Vaihe 4'], ['Taikina kohotetaan', 'Vaihe 5'], ['Pullat leivotaan ja paistetaan', 'Vaihe 6']],
      'Lämmitä maito, liuota hiiva, lisää mausteet, vaivaa, kohota, leivo ja paista.'),
    O('jl-7-2', 'Karjalanpiirakan valmistus', 'Järjestä vaiheet alusta loppuun.', 'Kuori kaulitaan ennen täyttämistä.',
      [['Riisipuuro keitetään ja jäähdytetään', 'Vaihe 1'], ['Kuoritaikina valmistetaan', 'Vaihe 2'], ['Taikina kaulitaan ohuiksi kuoriksi', 'Vaihe 3'], ['Täyte levitetään kuorelle ja reunat rypytetään', 'Vaihe 4'], ['Piirakat paistetaan kuumassa uunissa', 'Vaihe 5']],
      'Puuro, taikina, kaulinta, täyttö ja rypytys, paisto.'),
    Q('jl-l7-1', 'Leivontamäärät', 'Reseptiin tarvitaan 3 dl jauhoja neljää henkeä varten. Kuinka paljon jauhoja tarvitaan kahdeksalle hengelle?', ['4,5 dl', '6 dl', '9 dl', '5 dl'], 1, 'Kahdeksan on kaksi kertaa neljä.', 'Määrä kaksinkertaistuu: 3 dl × 2 = 6 dl.'),
    Q('jl-l7-2', 'Lukujono', 'Mikä luku jatkaa jonoa: 100, 95, 85, 70, …?', ['55', '50', '60', '45'], 1, 'Vähennykset kasvavat: −5, −10, −15…', 'Seuraava vähennys on −20, joten 70 − 20 = 50.'),
    O('jl-7-5', 'Kahvin keittäminen pannulla', 'Järjestä vaiheet alusta loppuun.', 'Kahvi jauhetaan ennen kuin se lisätään veteen.',
      [['Vesi mitataan pannuun ja kuumennetaan', 'Vaihe 1'], ['Kahvinpavut jauhetaan', 'Vaihe 2'], ['Kahvijauhe lisätään kiehuvaan veteen', 'Vaihe 3'], ['Kahvi saa hautua hetken', 'Vaihe 4'], ['Kahvi kaadetaan kuppeihin', 'Vaihe 5']],
      'Vesi, jauhatus, lisäys, hautuminen, kaataminen.')
  ]},

  { level: 8, title: 'Iskelmän vuosikymmenet', intro: 'Tunnettuja suomalaisia lauluja julkaisuvuosien mukaan.', puzzles: [
    O('jl-8-1', 'Iskelmiä aikajärjestyksessä', 'Järjestä laulut julkaisuvuoden mukaan vanhimmasta uusimpaan.', 'Isoisän olkihattu on 1950-luvun alusta.',
      [['Isoisän olkihattu – Tapio Rautavaara', '1951'], ['Satumaa – Reijo Taipale', '1962'], ['Puhelinlangat laulaa – Katri Helena', '1964'], ['Paratiisi – Rauli Badding Somerjoki', '1973'], ['Hard Rock Hallelujah – Lordi (Euroviisuvoitto)', '2006']],
      'Isoisän olkihattu 1951, Satumaa (Reijo Taipaleen levytys) 1962, Puhelinlangat laulaa 1964, Paratiisi 1973 ja Lordin Hard Rock Hallelujah 2006.'),
    O('jl-8-2', 'Suomalaisen musiikin merkkipaaluja', 'Järjestä tapahtumat vanhimmasta uusimpaan.', 'Finlandia on 1800-luvun lopulta.',
      [['Sibeliuksen Finlandia valmistuu', '1899'], ['Helsingin olympialaiset', '1952'], ['Tangomarkkinat alkavat Seinäjoella', '1985'], ['Lordi voittaa Eurovision laulukilpailun', '2006']],
      'Finlandia 1899, olympialaiset 1952, Tangomarkkinat 1985, Lordin voitto 2006.'),
    Q('jl-l8-1', 'Lukujono', 'Mikä luku jatkaa jonoa: 7, 14, 28, 56, …?', ['84', '112', '98', '108'], 1, 'Luvut kaksinkertaistuvat.', '56 × 2 = 112.'),
    Q('jl-l8-2', 'Kuukauden päivät', 'Erään vuoden helmikuussa on 29 päivää. Mikä vuosi on kyseessä?', ['2021', '2022', '2024', '2023'], 2, 'Karkausvuosi on jaollinen neljällä.', '2024 on jaollinen neljällä, joten se on karkausvuosi. Muut vaihtoehdot eivät ole.'),
    O('jl-8-5', 'Levytyypit', 'Järjestä äänitteet käyttöönoton mukaan vanhimmasta uusimpaan.', 'Savikiekko on vanhin.',
      [['Savikiekko', '1900-luvun alku'], ['Kelanauhuri', '1950-luvulta kotikäyttöön'], ['C-kasetti', '1963'], ['CD-levy', '1982']],
      'Savikiekko, kelanauhuri, C-kasetti, CD.')
  ]},

  { level: 9, title: 'Kello ja kalenteri', intro: 'Ajan päättelyä: viikonpäiviä, kuukausia ja kellonaikoja.', puzzles: [
    Q('jl-l9-1', 'Viikonpäivä', 'Jos 1. päivä on maanantai, mikä viikonpäivä on saman kuun 15. päivä?', ['Sunnuntai', 'Maanantai', 'Tiistai', 'Lauantai'], 1, '14 päivää on tasan kaksi viikkoa.', '1. päivästä 15. päivään on 14 päivää eli kaksi viikkoa, joten päivä on taas maanantai.'),
    Q('jl-l9-2', 'Kellon viisarit', 'Kello on tasan kolme. Mikä kulma on tunti- ja minuuttiosoittimen välissä?', ['60 astetta', '90 astetta', '120 astetta', '45 astetta'], 1, 'Kellotaulu on 360 astetta ja siinä on 12 tuntia.', 'Yksi tunti vastaa 30 astetta, joten kolme tuntia on 90 astetta.'),
    Q('jl-l9-3', 'Kuukaudet', 'Kuinka monta kuukautta vuodessa on 31 päivää?', ['6', '7', '5', '8'], 1, 'Muistele lorua: "Kolmekymmentä päivää on kuussa syys-, huhti-, kesä- ja marraskuussa."', '31 päivää on tammi-, maalis-, touko-, heinä-, elo-, loka- ja joulukuussa, yhteensä 7 kuukautta.'),
    O('jl-9-4', 'Vuoden juhlapäivät', 'Järjestä juhlapäivät vuoden alusta alkaen.', 'Vappu on toukokuussa.',
      [['Loppiainen', '6.1.'], ['Vappu', '1.5.'], ['Juhannus', 'Kesäkuun loppu'], ['Pyhäinpäivä', 'Loka–marraskuun vaihde'], ['Itsenäisyyspäivä', '6.12.']],
      'Loppiainen, vappu, juhannus, pyhäinpäivä, itsenäisyyspäivä.'),
    Q('jl-l9-5', 'Aikavyöhykkeet', 'Suomessa kello on 12.00. Paljonko kello on Lontoossa, joka on kaksi tuntia Suomea jäljessä?', ['10.00', '14.00', '11.00', '9.00'], 0, 'Jäljessä tarkoittaa pienempää kellonaikaa.', '12.00 − 2 tuntia = 10.00.')
  ]},

  { level: 10, title: 'Painot ja mitat', intro: 'Vertailuja, yksiköitä ja vaakapähkinöitä.', puzzles: [
    O('jl-10-1', 'Painoyksiköt', 'Järjestä painoyksiköt kevyimmästä raskaimpaan.', 'Kilossa on tuhat grammaa.',
      [['Milligramma', '0,001 g'], ['Gramma', '1 g'], ['Kilogramma', '1 000 g'], ['Tonni', '1 000 kg']],
      'Milligramma, gramma, kilogramma, tonni.'),
    Q('jl-l10-1', 'Vaakatehtävä', 'Tiiliskivi painaa kilon ja puoli tiiliskiveä. Paljonko tiiliskivi painaa?', ['1,5 kg', '2 kg', '2,5 kg', '3 kg'], 1, 'Puoli tiiliskiveä painaa saman kuin kilo.', 'Jos puoli tiiltä painaa kilon, koko tiili painaa 2 kg.'),
    Q('jl-l10-2', 'Punnitseminen', 'Sinulla on kolme kolikkoa, joista yksi on muita kevyempi. Kuinka monta punnitusta tasapainovaa’alla tarvitaan kevyen kolikon löytämiseen varmasti?', ['1', '2', '3', '4'], 0, 'Punnitse kaksi kolikkoa keskenään.', 'Punnitse kaksi kolikkoa: kevyempi on väärä, ja jos ne painavat saman, kolmas on kevyt. Yksi punnitus riittää.'),
    O('jl-10-4', 'Tilavuusyksiköt', 'Järjestä tilavuusyksiköt pienimmästä suurimpaan.', 'Desilitrassa on 10 senttilitraa.',
      [['Millilitra', '1 ml'], ['Senttilitra', '10 ml'], ['Desilitra', '100 ml'], ['Litra', '1 000 ml']],
      'Millilitra, senttilitra, desilitra, litra.'),
    Q('jl-l10-5', 'Lukujono', 'Mikä luku jatkaa jonoa: 81, 27, 9, 3, …?', ['1', '0', '2', '1,5'], 0, 'Jokainen luku jaetaan kolmella.', '3 ÷ 3 = 1.')
  ]},

  { level: 11, title: 'Kuka asuu missäkin', intro: 'Päättelytehtäviä, joissa vihjeet rajaavat vaihtoehtoja.', puzzles: [
    Q('jl-l11-1', 'Kolme naapuria', 'Eero, Lauri ja Matti asuvat eri kerroksissa: 1., 2. ja 3. Eero ei asu ylimmässä kerroksessa. Lauri asuu Eeroa ylempänä. Matti asuu alimmassa kerroksessa. Missä kerroksessa Eero asuu?', ['1. kerroksessa', '2. kerroksessa', '3. kerroksessa', 'Ei voi päätellä'], 1, 'Matti vie alimman kerroksen.', 'Matti asuu 1. kerroksessa. Lauri asuu Eeroa ylempänä, joten Eero asuu 2. ja Lauri 3. kerroksessa.'),
    Q('jl-l11-2', 'Lemmikit', 'Kolmella sisaruksella on koira, kissa ja kani. Liisalla ei ole koiraa eikä kania. Pekalla on kani. Mikä eläin on Kaisalla?', ['Koira', 'Kissa', 'Kani', 'Ei voi päätellä'], 0, 'Mikä eläin jää Liisalle?', 'Liisalla on kissa, Pekalla kani, joten Kaisalla on koira.'),
    Q('jl-l11-3', 'Jonossa', 'Viisi henkilöä seisoo jonossa. Maija on kolmas. Kuinka monta henkilöä on Maijan edessä?', ['1', '2', '3', '4'], 1, 'Kolmas tarkoittaa, että edellä on kaksi.', 'Maijan edessä on kaksi henkilöä.'),
    O('jl-11-4', 'Suomen itsenäisyyden alkuvaiheet', 'Järjestä tapahtumat vanhimmasta uusimpaan.', 'Itsenäisyysjulistus annettiin 1917.',
      [['Suomi julistautuu itsenäiseksi', '6.12.1917'], ['Sisällissota', '1918'], ['Talvisota alkaa', '1939'], ['Jatkosota alkaa', '1941'], ['Pariisin rauhansopimus', '1947']],
      '1917 itsenäisyys, 1918 sisällissota, 1939 talvisota, 1941 jatkosota, 1947 Pariisin rauha.'),
    Q('jl-l11-5', 'Iät', 'Äiti on kolme kertaa niin vanha kuin tyttärensä. Yhdessä he ovat 48 vuotta. Minkä ikäinen tytär on?', ['10', '12', '14', '16'], 1, 'Yhteensä ikä on neljä tytön ikää.', 'Tytär + 3 × tytär = 4 osaa = 48, joten tytär on 12 ja äiti 36.')
  ]},

  { level: 12, title: 'Kuka valehtelee?', intro: 'Tehtäviä, joissa osa puhujista puhuu totta ja osa ei.', puzzles: [
    Q('jl-l12-1', 'Yksi valehtelija', 'A, B ja C:stä tasan yksi valehtelee aina, muut puhuvat totta. A sanoo: "C valehtelee." B sanoo: "A puhuu totta." C sanoo: "B valehtelee." Kuka valehtelee?', ['A', 'B', 'C', 'Ei voi päätellä'], 2, 'Kokeile vuorotellen, kuka voisi olla valehtelija.', 'Jos C valehtelee, B puhuu totta, joten A puhuu totta ja A:n väite "C valehtelee" pitää paikkansa. Muut vaihtoehdot johtavat ristiriitaan.'),
    Q('jl-l12-2', 'Ritari ja kelmi', 'Saarella ritarit puhuvat aina totta ja kelmit valehtelevat aina. A sanoo: "B on kelmi." B sanoo: "Me olemme samaa tyyppiä." Mitä B on?', ['Ritari', 'Kelmi', 'Kumpikin käy', 'Ei voi päätellä'], 1, 'Ovatko A ja B samaa tyyppiä vai eri tyyppiä?', 'Jos B olisi ritari, A ja B olisivat samaa tyyppiä, joten A olisi ritari ja A:n väite "B on kelmi" olisi tosi – ristiriita. Siis B on kelmi. Silloin B:n väite on epätosi, joten A ja B ovat eri tyyppiä ja A on ritari, jonka väite pitää paikkansa.'),
    Q('jl-l12-3', 'Kaksi lausetta', 'Yksi kolmesta laatikosta sisältää palkinnon. Laatikoissa lukee: 1: "Palkinto on täällä." 2: "Palkinto ei ole täällä." 3: "Palkinto ei ole laatikossa 1." Tasan yksi teksti on tosi. Missä palkinto on?', ['Laatikossa 1', 'Laatikossa 2', 'Laatikossa 3', 'Ei voi päätellä'], 1, 'Kokeile, missä palkinto on, ja laske todet tekstit.', 'Jos palkinto on laatikossa 2, teksti 1 on epätosi, teksti 2 on epätosi ja teksti 3 on tosi. Tasan yksi tosi. Muissa tapauksissa tosia on kaksi.'),
    O('jl-12-4', 'Presidentit itsenäisyyden alussa', 'Järjestä presidentit virkakauden alun mukaan.', 'Ståhlberg oli ensimmäinen presidentti.',
      [['K. J. Ståhlberg', '1919–1925'], ['L. K. Relander', '1925–1931'], ['P. E. Svinhufvud', '1931–1937'], ['Kyösti Kallio', '1937–1940'], ['Risto Ryti', '1940–1944']],
      'Ståhlberg, Relander, Svinhufvud, Kallio, Ryti.'),
    Q('jl-l12-5', 'Totuus', 'Kaksi henkilöä. Toinen sanoo: "Me molemmat valehtelemme." Voiko tämä pitää paikkansa?', ['Kyllä', 'Ei', 'Vain jos molemmat puhuvat totta', 'Ei voi päätellä'], 1, 'Jos molemmat valehtelisivat, lause olisi tosi.', 'Jos molemmat valehtelisivat, väite "molemmat valehtelevat" olisi tosi, mikä on ristiriita. Siksi väite ei voi pitää paikkaansa.')
  ]},

  { level: 13, title: 'Päättelyketjut', intro: 'Syllogismeja: mitä annetuista väitteistä todella seuraa?', puzzles: [
    Q('jl-l13-1', 'Syllogismi', 'Kaikki kissat ovat nisäkkäitä. Kaikki nisäkkäät ovat eläimiä. Mikä seuraa varmasti?', ['Kaikki eläimet ovat kissoja', 'Kaikki kissat ovat eläimiä', 'Kaikki nisäkkäät ovat kissoja', 'Mikään eläin ei ole kissa'], 1, 'Seuraa ketjua kissasta eläimeen.', 'Kissat kuuluvat nisäkkäisiin ja nisäkkäät eläimiin, joten kaikki kissat ovat eläimiä.'),
    Q('jl-l13-2', 'Syllogismi', 'Kaikki ruusut ovat kukkia. Mikään kukka ei ole kivi. Mikä seuraa varmasti?', ['Mikään ruusu ei ole kivi', 'Kaikki kukat ovat ruusuja', 'Jokin kivi on ruusu', 'Kaikki kivet ovat kukkia'], 0, 'Ruusut ovat kukkia, eivätkä kukat ole kiviä.', 'Koska ruusut ovat kukkia eikä yksikään kukka ole kivi, mikään ruusu ei ole kivi.'),
    Q('jl-l13-3', 'Syllogismi', 'Jotkut linnut osaavat uida. Kaikki pingviinit ovat lintuja. Mikä seuraa varmasti?', ['Kaikki pingviinit osaavat uida', 'Jotkut pingviinit osaavat uida', 'Mikään ei seuraa pingviinien uimisesta varmasti', 'Pingviinit eivät osaa uida'], 2, 'Väite koskee vain joitakin lintuja.', 'Siitä, että jotkut linnut uivat, ei voi päätellä, kuuluvatko pingviinit niihin. Siksi pingviinien uimisesta ei seuraa mitään varmasti.'),
    O('jl-13-4', 'Suomen järvet pinta-alan mukaan', 'Järjestä järvet suurimmasta pienimpään.', 'Saimaa on suurin.',
      [['Saimaa', 'Noin 4 400 km²'], ['Päijänne', 'Noin 1 080 km²'], ['Inarijärvi', 'Noin 1 040 km²'], ['Pielinen', 'Noin 894 km²']],
      'Saimaa, Päijänne, Inarijärvi, Pielinen.'),
    Q('jl-l13-5', 'Ehto', 'Jos sataa, katu on märkä. Katu ei ole märkä. Mitä tästä seuraa?', ['Sataa', 'Ei sada', 'Katu on kuiva ja sataa', 'Ei voi päätellä'], 1, 'Jos seuraus puuttuu, ehto ei voi olla voimassa.', 'Jos sataisi, katu olisi märkä. Koska katu ei ole märkä, ei sada.')
  ]},

  { level: 14, title: 'Suomen historian käänteet', intro: 'Itsenäisyyden ajan tapahtumia ja vaativampaa päättelyä.', puzzles: [
    O('jl-14-1', 'Suomen historian käännekohtia', 'Järjestä tapahtumat vanhimmasta uusimpaan.', 'Porvoon valtiopäivät olivat 1809.',
      [['Porvoon valtiopäivät', '1809'], ['Suomi julistautuu itsenäiseksi', '1917'], ['Talvisota', '1939'], ['Helsingin olympialaiset', '1952'], ['Suomi liittyy Euroopan unioniin', '1995'], ['Suomi liittyy Natoon', '2023']],
      '1809, 1917, 1939, 1952, 1995, 2023.'),
    O('jl-14-2', 'Presidentit 1940-luvulta nykypäivään', 'Järjestä presidentit virkakauden alun mukaan.', 'Mannerheim oli presidenttinä ennen Paasikiveä.',
      [['Risto Ryti', '1940–1944'], ['C. G. E. Mannerheim', '1944–1946'], ['J. K. Paasikivi', '1946–1956'], ['Sauli Niinistö', '2012–2024'], ['Alexander Stubb', '2024–']],
      'Ryti, Mannerheim, Paasikivi, Niinistö, Stubb.'),
    Q('jl-l14-1', 'Lukujono', 'Mikä luku jatkaa jonoa: 2, 6, 12, 20, 30, …?', ['40', '42', '44', '36'], 1, 'Erotukset kasvavat kahdella: +4, +6, +8, +10…', 'Seuraava erotus on +12, joten 30 + 12 = 42. Luvut ovat myös 1×2, 2×3, 3×4…'),
    Q('jl-l14-2', 'Kolme ystävää', 'Antti, Ville ja Kalle harrastavat hiihtoa, uintia ja shakkia, kukin eri lajia. Antti ei harrasta uintia. Ville harrastaa shakkia. Mitä Kalle harrastaa?', ['Hiihtoa', 'Uintia', 'Shakkia', 'Ei voi päätellä'], 1, 'Ville vie šakin. Mitä Antille jää?', 'Ville harrastaa shakkia. Antti ei ui, joten Antti hiihtää ja Kalle ui.'),
    Q('jl-l14-3', 'Kalenteri', 'Jos tammikuun 1. päivä on perjantai eikä vuosi ole karkausvuosi, mikä viikonpäivä on saman vuoden joulukuun 31. päivä?', ['Perjantai', 'Lauantai', 'Torstai', 'Sunnuntai'], 0, 'Tavallisessa vuodessa on 365 päivää.', '365 päivää on 52 viikkoa ja 1 päivä, joten vuoden viimeinen päivä on sama viikonpäivä kuin ensimmäinen: perjantai.')
  ]},

  { level: 15, title: 'Pohjoismaat ja Eurooppa', intro: 'Naapurimaita, pääkaupunkeja ja päättelyä.', puzzles: [
    O('jl-15-1', 'Pohjoismaat pinta-alan mukaan', 'Järjestä maat pinta-alaltaan suurimmasta pienimpään.', 'Ruotsi on Pohjoismaista suurin ja Islanti pienin.',
      [['Ruotsi', 'Noin 450 000 km²'], ['Suomi', 'Noin 338 000 km²'], ['Norja', 'Noin 324 000 km² (ilman Huippuvuoria)'], ['Islanti', 'Noin 103 000 km²'], ['Tanska', 'Noin 43 000 km²']],
      'Ruotsi, Suomi, Norja, Islanti, Tanska. Norjan pinta-ala on tässä ilman Huippuvuoria.'),
    O('jl-15-2', 'Euroopan jokia', 'Järjestä joet pisimmästä lyhimpään.', 'Volga on Euroopan pisin joki.',
      [['Volga', 'Noin 3 530 km'], ['Tonava', 'Noin 2 850 km'], ['Rein', 'Noin 1 230 km'], ['Thames', 'Noin 346 km']],
      'Volga, Tonava, Rein, Thames.'),
    Q('jl-l15-1', 'Päättely', 'Kaikki suomalaiset puhuvat suomea tai ruotsia. Liisa on suomalainen eikä puhu ruotsia. Mitä seuraa?', ['Liisa puhuu suomea', 'Liisa ei puhu suomea', 'Liisa puhuu molempia', 'Ei voi päätellä'], 0, 'Toinen vaihtoehdoista on poissuljettu.', 'Koska Liisa ei puhu ruotsia, hänen on puhuttava suomea.'),
    Q('jl-l15-2', 'Lukujono', 'Mikä luku jatkaa jonoa: 1, 2, 6, 24, 120, …?', ['240', '600', '720', '480'], 2, 'Kerroin kasvaa yhdellä joka askeleella: ×2, ×3, ×4, ×5…', 'Seuraava kerroin on ×6, joten 120 × 6 = 720.'),
    Q('jl-l15-3', 'Viikonpäivät', 'Jos toissapäivänä oli torstai, mikä päivä on ylihuomenna?', ['Sunnuntai', 'Maanantai', 'Tiistai', 'Lauantai'], 1, 'Selvitä ensin tämä päivä.', 'Jos toissapäivänä oli torstai, tänään on lauantai, joten ylihuomenna on maanantai.')
  ]},

  { level: 16, title: 'Lukujonot ja säännöt', intro: 'Vaativampia lukujonoja ja sääntöjen päättelyä.', puzzles: [
    Q('jl-l16-1', 'Lukujono', 'Mikä luku jatkaa jonoa: 3, 5, 9, 17, 33, …?', ['49', '65', '57', '66'], 1, 'Katso, miten luku saadaan edellisestä: kerro ja lisää.', 'Sääntö on ×2 − 1: 33 × 2 − 1 = 65.'),
    Q('jl-l16-2', 'Lukujono', 'Mikä luku jatkaa jonoa: 2, 12, 30, 56, 90, …?', ['120', '132', '110', '140'], 1, 'Luvut ovat 1×2, 3×4, 5×6, 7×8, 9×10.', 'Seuraava on 11 × 12 = 132.'),
    Q('jl-l16-3', 'Kaksi vuorottelevaa jonoa', 'Mikä luku jatkaa jonoa: 1, 10, 3, 8, 5, 6, 7, …?', ['4', '8', '9', '5'], 0, 'Katso joka toista lukua.', 'Parittomilla paikoilla jono kasvaa 1, 3, 5, 7 ja parillisilla pienenee 10, 8, 6, 4. Seuraava on 4.'),
    O('jl-16-4', 'Luvut suuruusjärjestyksessä', 'Järjestä luvut pienimmästä suurimpaan.', 'Muunna kaikki desimaaliluvuiksi.',
      [['1/4', '0,25'], ['0,3', '0,3'], ['1/2', '0,5'], ['2/3', 'Noin 0,67'], ['0,75', '0,75']],
      '1/4 = 0,25; 0,3; 1/2 = 0,5; 2/3 ≈ 0,67; 0,75.'),
    Q('jl-l16-5', 'Puuttuva luku', 'Mikä luku puuttuu: 4, 9, 19, 39, …?', ['59', '79', '69', '78'], 1, 'Kerro kahdella ja lisää yksi.', '39 × 2 + 1 = 79.')
  ]},

  { level: 17, title: 'Presidentit alusta alkaen', intro: 'Koko presidenttien ketju ja tarkkaa päättelyä.', puzzles: [
    O('jl-17-1', 'Presidentit Ståhlbergistä Paasikiveen', 'Järjestä presidentit virkakauden alun mukaan.', 'Relander seurasi Ståhlbergiä.',
      [['K. J. Ståhlberg', '1919–1925'], ['L. K. Relander', '1925–1931'], ['P. E. Svinhufvud', '1931–1937'], ['Kyösti Kallio', '1937–1940'], ['Risto Ryti', '1940–1944'], ['C. G. E. Mannerheim', '1944–1946']],
      'Ståhlberg, Relander, Svinhufvud, Kallio, Ryti, Mannerheim.'),
    O('jl-17-2', 'Presidentit Paasikivestä Stubbiin', 'Järjestä presidentit virkakauden alun mukaan.', 'Koivisto seurasi Kekkosta.',
      [['J. K. Paasikivi', '1946–1956'], ['Urho Kekkonen', '1956–1982'], ['Mauno Koivisto', '1982–1994'], ['Martti Ahtisaari', '1994–2000'], ['Tarja Halonen', '2000–2012'], ['Sauli Niinistö', '2012–2024']],
      'Paasikivi, Kekkonen, Koivisto, Ahtisaari, Halonen, Niinistö. Stubb aloitti 2024.'),
        Q('jl-l17-1', 'Valehtelijat', 'Kolmesta henkilöstä tasan yksi puhuu totta, kaksi valehtelee. A: "B valehtelee." B: "C valehtelee." C: "A ja B valehtelevat." Kuka puhuu totta?', ['A', 'B', 'C', 'Ei voi päätellä'], 1, 'Kokeile vuorotellen, kuka puhuu totta.', 'Jos B puhuu totta, C valehtelee, joten A ja B eivät molemmat valehtele – tämä sopii, koska B puhuu totta. A:n väite "B valehtelee" on silloin epätosi, joten A valehtelee. Muut vaihtoehdot johtavat ristiriitaan.'),
    Q('jl-l17-2', 'Iät', 'Isä on 40 vuotta ja poika 10. Kuinka monen vuoden kuluttua isä on kaksi kertaa pojan ikäinen?', ['10', '15', '20', '30'], 2, 'Merkitse vuosien määrää kirjaimella ja kirjoita yhtälö.', '40 + x = 2 × (10 + x) → 40 + x = 20 + 2x → x = 20. Silloin isä on 60 ja poika 30.'),
    O('jl-17-5', 'Itsenäisyyden vuosikymmenet', 'Järjestä tapahtumat vanhimmasta uusimpaan.', 'YK-jäsenyys tuli 1955.',
      [['Suomi liittyy YK:hon', '1955'], ['Suomi liittyy EFTAn liitännäisjäseneksi', '1961'], ['ETYK Helsingissä', '1975'], ['Suomi liittyy Euroopan unioniin', '1995'], ['Suomi liittyy Natoon', '2023']],
      '1955, 1961, 1975, 1995, 2023.')
  ]},

  { level: 18, title: 'Vaativat järjestykset', intro: 'Pidempiä järjestyksiä, joissa vuodet ovat lähellä toisiaan.', puzzles: [
    O('jl-18-1', 'Keksintöjä ja käyttöönottoja', 'Järjestä vanhimmasta uusimpaan.', 'Lennätin edelsi puhelinta.',
      [['Sähkösanomien lennätin (Morse)', '1837'], ['Puhelin', '1876'], ['Radio', '1895'], ['Ensimmäinen lentokone (Wright)', '1903'], ['Televisio kokeiluna', '1920-luku']],
      'Lennätin 1837, puhelin 1876, radio 1895, lentokone 1903, televisio 1920-luvulla.'),
    O('jl-18-2', 'Suomen kaupunkeja perustamisvuoden mukaan', 'Järjestä kaupungit vanhimmasta uusimpaan.', 'Turku on Suomen vanhin kaupunki.',
      [['Turku', '1229 mennessä'], ['Porvoo', '1346'], ['Helsinki', '1550'], ['Oulu', '1605'], ['Tampere', '1779']],
      'Turku, Porvoo, Helsinki, Oulu, Tampere.'),
    Q('jl-l18-1', 'Lukujono', 'Mikä luku jatkaa jonoa: 0, 1, 1, 2, 3, 5, 8, 13, …?', ['18', '20', '21', '26'], 2, 'Kaksi edellistä yhteen.', '8 + 13 = 21.'),
    Q('jl-l18-2', 'Kuka puhuu totta', 'Kolmesta henkilöstä yksi on syyllinen. Syyllinen valehtelee, viattomat puhuvat totta. A: "B on syyllinen." B: "C on syyllinen." C: "B valehtelee." Kuka on syyllinen?', ['A', 'B', 'C', 'Ei voi päätellä'], 1, 'Kokeile kutakin syylliseksi.', 'Jos B on syyllinen, B valehtelee, joten C ei ole syyllinen. A sanoo "B on syyllinen", mikä on tosi, joten A on viaton. C sanoo "B valehtelee", mikä on tosi. Toimii. Muut vaihtoehdot johtavat ristiriitaan.'),
    O('jl-18-5', 'Maapallon mantereet', 'Järjestä mantereet pinta-alaltaan suurimmasta pienimpään.', 'Aasia on suurin.',
      [['Aasia', 'Noin 44,6 milj. km²'], ['Afrikka', 'Noin 30,4 milj. km²'], ['Pohjois-Amerikka', 'Noin 24,7 milj. km²'], ['Etelä-Amerikka', 'Noin 17,8 milj. km²'], ['Antarktis', 'Noin 14,0 milj. km²'], ['Eurooppa', 'Noin 10,2 milj. km²']],
      'Aasia, Afrikka, Pohjois-Amerikka, Etelä-Amerikka, Antarktis, Eurooppa. Australia on pienin manner.')
  ]},

  { level: 19, title: 'Monivaiheinen päättely', intro: 'Tehtäviä, joissa tarvitaan useampi päättelyaskel.', puzzles: [
    Q('jl-l19-1', 'Kolme taloa', 'Kolme taloa rivissä: punainen, vihreä ja sininen. Punainen ei ole keskellä. Sininen on punaisen oikealla puolella. Vihreä ei ole oikeanpuoleisin. Mikä talo on vasemmanpuoleisin?', ['Punainen', 'Vihreä', 'Sininen', 'Ei voi päätellä'], 0, 'Kokeile, missä punainen voi olla.', 'Sininen on punaisen oikealla puolella, joten punainen ei ole oikeanpuoleisin. Punainen ei myöskään ole keskellä, joten punainen on vasemmanpuoleisin. Vihreä ei ole oikeanpuoleisin, joten keskellä on vihreä ja oikealla sininen.'),
    Q('jl-l19-2', 'Lukujono', 'Mikä luku jatkaa jonoa: 2, 5, 11, 23, 47, …?', ['94', '95', '96', '93'], 1, 'Kerro kahdella ja lisää yksi.', '47 × 2 + 1 = 95.'),
    Q('jl-l19-3', 'Sukulaiset', 'Miehen isän ainoa poika on minun isäni. Kuka mies on minulle?', ['Isäni', 'Isoisäni', 'Setäni', 'Veljeni'], 0, 'Kuka on "miehen isän ainoa poika"?', 'Miehen isän ainoa poika on mies itse. Kun hän on minun isäni, mies on isäni.'),
    O('jl-19-4', 'Aurinkokunnan planeetat', 'Järjestä planeetat Auringosta ulospäin.', 'Merkurius on lähinnä Aurinkoa.',
      [['Merkurius', '1.'], ['Venus', '2.'], ['Maa', '3.'], ['Mars', '4.'], ['Jupiter', '5.'], ['Saturnus', '6.']],
      'Merkurius, Venus, Maa, Mars, Jupiter, Saturnus.'),
    Q('jl-l19-5', 'Todennäköisyys', 'Pussissa on 3 punaista ja 2 sinistä palloa. Nostat yhden sokkona. Kumpi väri on todennäköisempi?', ['Punainen', 'Sininen', 'Yhtä todennäköisiä', 'Ei voi päätellä'], 0, 'Vertaa määriä.', 'Punaisia on enemmän, joten punainen on todennäköisempi.')
  ]},

  { level: 20, title: 'Mestarin taso', intro: 'Vaativia järjestyksiä ja päättelytehtäviä lopuksi.', puzzles: [
    O('jl-20-1', 'Suomen presidentit järjestyksessä', 'Järjestä presidentit virkakauden alun mukaan.', 'Aloita Ståhlbergistä.',
      [['K. J. Ståhlberg', '1919'], ['P. E. Svinhufvud', '1931'], ['Urho Kekkonen', '1956'], ['Mauno Koivisto', '1982'], ['Tarja Halonen', '2000'], ['Alexander Stubb', '2024']],
      'Ståhlberg 1919, Svinhufvud 1931, Kekkonen 1956, Koivisto 1982, Halonen 2000, Stubb 2024.'),
    Q('jl-l20-1', 'Valehtelijat', 'Saarella on ritareita, jotka puhuvat aina totta, ja kelmejä, jotka valehtelevat aina. A sanoo: "Me olemme molemmat kelmejä." Mitä A ja B ovat?', ['A ritari, B kelmi', 'A kelmi, B ritari', 'Molemmat kelmejä', 'Molemmat ritareita'], 1, 'Voiko A olla ritari?', 'Jos A olisi ritari, väite olisi tosi ja A olisi kelmi. Ristiriita. Siis A on kelmi, joten väite on epätosi: molemmat eivät ole kelmejä, joten B on ritari.'),
    Q('jl-l20-2', 'Lukujono', 'Mikä luku jatkaa jonoa: 1, 3, 7, 15, 31, …?', ['47', '62', '63', '64'], 2, 'Kerro kahdella ja lisää yksi.', '31 × 2 + 1 = 63.'),
    Q('jl-l20-3', 'Kalenteri', 'Vuonna, joka ei ole karkausvuosi, 1. tammikuuta on sunnuntai. Mikä viikonpäivä on 1. maaliskuuta?', ['Sunnuntai', 'Maanantai', 'Tiistai', 'Keskiviikko'], 3, 'Tammikuussa on 31 päivää ja helmikuussa 28.', 'Tammikuun 31 ja helmikuun 28 päivää ovat yhteensä 59 päivää. 59 = 8 × 7 + 3, joten 1. maaliskuuta on kolme päivää sunnuntaista eteenpäin: keskiviikko.'),
    O('jl-20-5', 'Suomen historian vuosisadat tiivistettynä', 'Järjestä tapahtumat vanhimmasta uusimpaan.', 'Uskonpuhdistus alkoi 1500-luvulla.',
      [['Mikael Agricola julkaisee Abckirian', '1543'], ['Turun akatemia perustetaan', '1640'], ['Suomen sota ja Porvoon valtiopäivät', '1808–1809'], ['Suomi julistautuu itsenäiseksi', '1917'], ['Suomi liittyy Euroopan unioniin', '1995']],
      '1543, 1640, 1809, 1917, 1995.')
  ]}
  ];
})();
