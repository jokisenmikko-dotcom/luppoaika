(function () {
  const L = (window.Luppoaika = window.Luppoaika || {});
  L.LEVELS = L.LEVELS || {};
  L.LEVELS.ryhmat = [
    { level: 1, title: 'Arjen ryhmiä', intro: 'Aloitetaan tutuista arjen aiheista, mutta jokaisessa pulmassa yksi sana yrittää houkutella väärään ryhmään.', puzzles: [
      { id: 'nr01-1', title: 'Keittiössä ja pihalla', groups: [
        { title: 'Keittiövälineitä', words: ['Kauha', 'Vispilä', 'Kaulin', 'Siivilä'], taso: 1, explain: 'Näillä valmistetaan ja leivotaan ruokaa keittiössä.' },
        { title: 'Huonekaluja', words: ['Tuoli', 'Pöytä', 'Sänky', 'Kaappi'], taso: 2, explain: 'Nämä ovat kodin tavallisia huonekaluja.' },
        { title: 'Kotieläimiä', words: ['Lehmä', 'Hevonen', 'Lammas', 'Kana'], taso: 3, explain: 'Nämä eläimet kuuluvat perinteiseen maatalon pihapiiriin.' },
        { title: 'Pihapiirin lintuja', words: ['Varis', 'Harakka', 'Talitiainen', 'Lokki'], taso: 4, explain: 'Nämä luonnonvaraiset linnut näkyvät usein pihoilla; kana on lintu, mutta se on kotieläin.' }
      ]},
      { id: 'nr01-2', title: 'Puutarhan satoa', groups: [
        { title: 'Puutarhamarjoja', words: ['Mansikka', 'Vadelma', 'Herukka', 'Karviainen'], taso: 1, explain: 'Nämä marjat kasvavat puutarhan pensaissa ja mansikkamaalla.' },
        { title: 'Hedelmiä', words: ['Omena', 'Päärynä', 'Luumu', 'Kirsikka'], taso: 2, explain: 'Nämä hedelmät kasvavat puissa; kirsikka on hedelmä, vaikka se muistuttaa marjaa.' },
        { title: 'Puutarhatyökaluja', words: ['Lapio', 'Harava', 'Kuokka', 'Kottikärryt'], taso: 3, explain: 'Näillä muokataan maata ja siistitään puutarhaa.' },
        { title: 'Kukkia', words: ['Ruusu', 'Tulppaani', 'Orvokki', 'Daalia'], taso: 4, explain: 'Nämä ovat puutarhan koristekukkia.' }
      ]},
      { id: 'nr01-3', title: 'Pukeutumista', groups: [
        { title: 'Päähineitä', words: ['Hattu', 'Lakki', 'Pipo', 'Huivi'], taso: 1, explain: 'Nämä puetaan päähän tai pään suojaksi.' },
        { title: 'Jalkineita', words: ['Kenkä', 'Saapas', 'Sandaali', 'Tossu'], taso: 2, explain: 'Nämä puetaan jalkaan.' },
        { title: 'Vaatekappaleita', words: ['Paita', 'Housut', 'Hame', 'Takki'], taso: 3, explain: 'Nämä ovat vartalon päälle puettavia vaatteita.' },
        { title: 'Asusteita', words: ['Vyö', 'Solmio', 'Käsine', 'Sukka'], taso: 4, explain: 'Nämä täydentävät asua; sukan voisi kuvitella jalkineeksi, mutta se on asuste.' }
      ]}
    ]},
    { level: 2, title: 'Koti ja pihapiiri', intro: 'Kodin, pihan ja metsän tuttuja asioita, joissa yksi sana sopii näöltään kahteen ryhmään.', puzzles: [
      { id: 'nr02-1', title: 'Puita ja lukuja', groups: [
        { title: 'Juomia', words: ['Vesi', 'Tee', 'Kahvi', 'Kaakao'], taso: 1, explain: 'Näitä juodaan arkena ja juhlassa.' },
        { title: 'Huoneen osia', words: ['Lattia', 'Katto', 'Seinä', 'Ikkuna'], taso: 2, explain: 'Nämä rajaavat ja muodostavat huoneen.' },
        { title: 'Puita', words: ['Pihlaja', 'Leppä', 'Tammi', 'Kuusi'], taso: 3, explain: 'Nämä ovat Suomen luonnon puita.' },
        { title: 'Lukuja', words: ['Neljä', 'Viisi', 'Seitsemän', 'Kahdeksan'], taso: 4, explain: 'Nämä ovat lukusanoja; kuusi on myös luku, mutta tässä se kuuluu puihin.' }
      ]},
      { id: 'nr02-2', title: 'Maatilan piha', groups: [
        { title: 'Viljalajeja', words: ['Ohra', 'Ruis', 'Kaura', 'Vehnä'], taso: 1, explain: 'Nämä ovat Suomessa viljeltäviä viljalajeja.' },
        { title: 'Piharakennuksia', words: ['Navetta', 'Lato', 'Aitta', 'Riihi'], taso: 2, explain: 'Nämä rakennukset kuuluvat vanhaan maatalon pihapiiriin.' },
        { title: 'Peltotyövälineitä', words: ['Aura', 'Äes', 'Viikate', 'Sirppi'], taso: 3, explain: 'Näillä muokattiin peltoa ja korjattiin satoa.' },
        { title: 'Maitotuotteita', words: ['Kerma', 'Piimä', 'Viili', 'Rahka'], taso: 4, explain: 'Nämä valmistetaan maidosta; riihessä kuivattiin viljaa, mutta riihi on rakennus.' }
      ]},
      { id: 'nr02-3', title: 'Metsän väkeä', groups: [
        { title: 'Ruokasieniä', words: ['Kantarelli', 'Tatti', 'Rousku', 'Korvasieni'], taso: 1, explain: 'Nämä sienet kelpaavat oikein käsiteltyinä ruoaksi.' },
        { title: 'Metsän nisäkkäitä', words: ['Hirvi', 'Kettu', 'Ilves', 'Karhu'], taso: 2, explain: 'Nämä nisäkkäät elävät Suomen metsissä.' },
        { title: 'Uintityylejä', words: ['Selkäuinti', 'Rintauinti', 'Krooli', 'Vapaauinti'], taso: 3, explain: 'Nämä ovat uinnin tyylejä ja lajeja.' },
        { title: 'Hyönteisiä', words: ['Leppäkerttu', 'Mehiläinen', 'Muurahainen', 'Perhonen'], taso: 4, explain: 'Nämä ovat hyönteisiä; perhonen on myös uintityyli, mutta tässä se kuuluu hyönteisiin.' }
      ]}
    ]},
    { level: 3, title: 'Suomalainen arki', intro: 'Saunaa, juhlaa ja kulkemista – ryhmät ovat selviä, kunhan ei anna yhden sanan hämätä.', puzzles: [
      { id: 'nr03-1', title: 'Sauna ja pyykki', groups: [
        { title: 'Saunaan liittyviä', words: ['Kiuas', 'Lauteet', 'Löyly', 'Vasta'], taso: 1, explain: 'Nämä kuuluvat saunomiseen.' },
        { title: 'Pyykinpesuun liittyviä', words: ['Pyykkikori', 'Pyykkipoika', 'Silitysrauta', 'Pesukone'], taso: 2, explain: 'Näitä tarvitaan pyykin pesussa ja huollossa.' },
        { title: 'Keittiövälineitä', words: ['Kauha', 'Vispilä', 'Kaulin', 'Siivilä'], taso: 3, explain: 'Näillä tehdään ruokaa ja leivotaan.' },
        { title: 'Siivousvälineitä', words: ['Luuta', 'Rikkalapio', 'Moppi', 'Rätti'], taso: 4, explain: 'Näillä siivotaan; kauha muistuttaa löylykauhaa, mutta tässä se on keittiöväline.' }
      ]},
      { id: 'nr03-2', title: 'Joulun aikaa', groups: [
        { title: 'Jouluruokia', words: ['Joulukinkku', 'Lanttulaatikko', 'Rosolli', 'Riisipuuro'], taso: 1, explain: 'Nämä kuuluvat perinteiseen joulupöytään.' },
        { title: 'Makeisia', words: ['Suklaa', 'Toffee', 'Lakritsi', 'Marmeladi'], taso: 2, explain: 'Nämä ovat makeisia.' },
        { title: 'Joulun koristeita ja hahmoja', words: ['Joulukuusi', 'Tähti', 'Kynttilä', 'Joulupukki'], taso: 3, explain: 'Nämä koristavat joulua tai kuuluvat sen hahmoihin.' },
        { title: 'Talvisia sääilmiöitä', words: ['Pakkanen', 'Pyry', 'Tuisku', 'Kuura'], taso: 4, explain: 'Nämä liittyvät talven säähän.' }
      ]},
      { id: 'nr03-3', title: 'Matkalla', groups: [
        { title: 'Vesillä kulkevia', words: ['Vene', 'Laiva', 'Kanootti', 'Lautta'], taso: 1, explain: 'Nämä kulkevat vedessä.' },
        { title: 'Talvella kulkevia', words: ['Sukset', 'Pulkka', 'Kelkka', 'Potkukelkka'], taso: 2, explain: 'Näillä liikutaan lumella ja jäällä.' },
        { title: 'Ilmassa kulkevia', words: ['Lentokone', 'Helikopteri', 'Purjelentokone', 'Kuumailmapallo'], taso: 3, explain: 'Nämä liikkuvat ilmassa.' },
        { title: 'Teillä kulkevia', words: ['Auto', 'Linja-auto', 'Kuorma-auto', 'Moottoripyörä'], taso: 4, explain: 'Nämä kulkevat maanteillä; lautta voi kuljettaa autoja, mutta se on vesikulkuneuvo.' }
      ]}
    ]},
    { level: 4, title: 'Ruokapöydän ääressä', intro: 'Ruokaa, kattamista ja luonnon makuja. Ryhmät alkavat sivuta toisiaan.', puzzles: [
      { id: 'nr04-1', title: 'Leivinuunin lämpöä', groups: [
        { title: 'Leipiä', words: ['Rieska', 'Reikäleipä', 'Hapankorppu', 'Näkkileipä'], taso: 1, explain: 'Nämä ovat perinteisiä suomalaisia leipiä.' },
        { title: 'Laatikkoruokia', words: ['Perunalaatikko', 'Maksalaatikko', 'Kaalilaatikko', 'Lanttulaatikko'], taso: 2, explain: 'Nämä ovat uunissa valmistettavia laatikkoruokia.' },
        { title: 'Puuroja', words: ['Kaurapuuro', 'Ohraryynipuuro', 'Mannapuuro', 'Talkkuna'], taso: 3, explain: 'Nämä ovat puuroja; talkkuna on paahdetusta jauhosta tehty perinnepuuro.' },
        { title: 'Keittoja', words: ['Kalakeitto', 'Kesäkeitto', 'Makkarakeitto', 'Klimppisoppa'], taso: 4, explain: 'Nämä ovat keittoja; soppa on keiton toinen nimitys.' }
      ]},
      { id: 'nr04-2', title: 'Kattaus', groups: [
        { title: 'Ruokailuvälineitä', words: ['Haarukka', 'Veitsi', 'Lusikka', 'Ruokalusikka'], taso: 1, explain: 'Näillä syödään.' },
        { title: 'Pöydän astioita', words: ['Lautanen', 'Kulho', 'Muki', 'Tarjotin'], taso: 2, explain: 'Näistä syödään ja juodaan tai niillä kannetaan tarjottavaa.' },
        { title: 'Pöytätekstiilejä', words: ['Lautasliina', 'Tabletti', 'Kaitaliina', 'Liina'], taso: 3, explain: 'Nämä ovat pöydän tekstiilejä.' },
        { title: 'Juomalaseja', words: ['Viinilasi', 'Snapsilasi', 'Mehulasi', 'Olutlasi'], taso: 4, explain: 'Nämä ovat juomalaseja; tabletti voi tarkoittaa myös lääketablettia, mutta tässä se on pöytätabletti.' }
      ]},
      { id: 'nr04-3', title: 'Metsän ja puutarhan maut', groups: [
        { title: 'Yrttejä', words: ['Tilli', 'Persilja', 'Ruohosipuli', 'Basilika'], taso: 1, explain: 'Nämä ovat ruoanlaitossa käytettäviä yrttejä.' },
        { title: 'Ruokasieniä', words: ['Suppilovahvero', 'Keltavahvero', 'Lampaankääpä', 'Haaparousku'], taso: 2, explain: 'Nämä ovat hyviä ruokasieniä.' },
        { title: 'Metsän marjoja', words: ['Mustikka', 'Puolukka', 'Juolukka', 'Variksenmarja'], taso: 3, explain: 'Nämä marjat poimitaan metsästä ja soilta.' },
        { title: 'Juureksia', words: ['Palsternakka', 'Mukulaselleri', 'Retiisi', 'Piparjuuri'], taso: 4, explain: 'Nämä ovat juureksia.' }
      ]}
    ]},
    { level: 5, title: 'Maatilan töitä', intro: 'Karjaa, heinäntekoa ja maitohuoneen askareita.', puzzles: [
      { id: 'nr05-1', title: 'Navetan ja tallin väki', groups: [
        { title: 'Nautoja', words: ['Lehmä', 'Hieho', 'Sonni', 'Vasikka'], taso: 1, explain: 'Nämä ovat nautojen nimityksiä iän ja sukupuolen mukaan.' },
        { title: 'Lampaita', words: ['Uuhi', 'Pässi', 'Karitsa', 'Lammas'], taso: 2, explain: 'Nämä ovat lampaiden nimityksiä.' },
        { title: 'Hevosia', words: ['Tamma', 'Ori', 'Varsa', 'Ruuna'], taso: 3, explain: 'Nämä ovat hevosten nimityksiä; ruuna on kuohittu ori.' },
        { title: 'Sikoja', words: ['Emakko', 'Karju', 'Porsas', 'Sika'], taso: 4, explain: 'Nämä ovat sikojen nimityksiä; varsa on hevosen, ei sian poikanen.' }
      ]},
      { id: 'nr05-2', title: 'Heinänteossa', groups: [
        { title: 'Heinätyövälineitä', words: ['Viikate', 'Harava', 'Taloushanko', 'Niittokone'], taso: 1, explain: 'Näillä niitettiin ja koottiin heinää.' },
        { title: 'Heinän kuivatusta ja säilytystä', words: ['Heinäseiväs', 'Heinähäkki', 'Lato', 'Paali'], taso: 2, explain: 'Näissä heinä kuivattiin ja säilytettiin.' },
        { title: 'Hevosen valjaiden osia', words: ['Länget', 'Luokki', 'Ohjat', 'Setolkka'], taso: 3, explain: 'Nämä kuuluvat hevosen valjaisiin; setolkka on selän yli kulkeva sila.' },
        { title: 'Hevosvetoisia kuljetusvälineitä', words: ['Reki', 'Kärryt', 'Rattaat', 'Vankkurit'], taso: 4, explain: 'Näillä hevonen veti tavaraa ja väkeä.' }
      ]},
      { id: 'nr05-3', title: 'Maitohuone', groups: [
        { title: 'Maitotalouden välineitä', words: ['Kirnu', 'Separaattori', 'Maitotonkka', 'Lypsykone'], taso: 1, explain: 'Näillä lypsettiin, kuljetettiin ja käsiteltiin maitoa ja kirnuttiin voita.' },
        { title: 'Maitotuotteita', words: ['Voi', 'Kirnupiimä', 'Ternimaito', 'Juusto'], taso: 2, explain: 'Nämä saadaan maidosta.' },
        { title: 'Vanhoja säilytysastioita', words: ['Saavi', 'Tiinu', 'Pytty', 'Kiulu'], taso: 3, explain: 'Näissä säilytettiin ja kannettiin maitoa ja muita aineksia.' },
        { title: 'Lehmän hoitoon liittyviä', words: ['Lypsy', 'Ruokinta', 'Laidun', 'Navetta'], taso: 4, explain: 'Nämä liittyvät lehmän hoitoon; kiululla kannettiin maitoa, mutta kiulu on astia.' }
      ]}
    ]},
    { level: 6, title: 'Suomen kartalla', intro: 'Kaupunkeja, maakuntia ja vesistöjä – muista, missä mikäkin sijaitsee.', puzzles: [
      { id: 'nr06-1', title: 'Kaupunkeja eri puolilta', groups: [
        { title: 'Lounais- ja Länsi-Suomen kaupunkeja', words: ['Turku', 'Pori', 'Rauma', 'Uusikaupunki'], taso: 1, explain: 'Nämä kaupungit sijaitsevat Varsinais-Suomessa tai Satakunnassa.' },
        { title: 'Itä-Suomen kaupunkeja', words: ['Kuopio', 'Joensuu', 'Mikkeli', 'Savonlinna'], taso: 2, explain: 'Nämä kaupungit sijaitsevat Savossa tai Pohjois-Karjalassa.' },
        { title: 'Pohjois-Suomen kaupunkeja', words: ['Oulu', 'Rovaniemi', 'Kemi', 'Kajaani'], taso: 3, explain: 'Nämä kaupungit sijaitsevat Pohjois-Pohjanmaalla, Lapissa tai Kainuussa.' },
        { title: 'Etelä-Suomen kaupunkeja', words: ['Helsinki', 'Lahti', 'Hämeenlinna', 'Kotka'], taso: 4, explain: 'Nämä kaupungit sijaitsevat eteläisessä Suomessa.' }
      ]},
      { id: 'nr06-2', title: 'Vesistöjä ja saaria', groups: [
        { title: 'Suuria järviä', words: ['Saimaa', 'Päijänne', 'Pielinen', 'Kallavesi'], taso: 1, explain: 'Nämä ovat Suomen suuria järviä.' },
        { title: 'Jokia', words: ['Tornionjoki', 'Iijoki', 'Tenojoki', 'Vuoksi'], taso: 2, explain: 'Nämä ovat Suomen jokia.' },
        { title: 'Saaria', words: ['Hailuoto', 'Suomenlinna', 'Seili', 'Örö'], taso: 3, explain: 'Nämä ovat saaria merellä tai saaristossa.' },
        { title: 'Kansallispuistoja', words: ['Nuuksio', 'Koli', 'Repovesi', 'Lemmenjoki'], taso: 4, explain: 'Nämä ovat kansallispuistoja; Lemmenjoki on myös joki, mutta tässä se on kansallispuisto.' }
      ]},
      { id: 'nr06-3', title: 'Maakuntia', groups: [
        { title: 'Länsi-Suomen maakuntia', words: ['Satakunta', 'Pirkanmaa', 'Pohjanmaa', 'Ahvenanmaa'], taso: 1, explain: 'Nämä maakunnat sijaitsevat Länsi-Suomessa.' },
        { title: 'Itä- ja Keski-Suomen maakuntia', words: ['Pohjois-Savo', 'Etelä-Savo', 'Kainuu', 'Keski-Suomi'], taso: 2, explain: 'Nämä maakunnat sijaitsevat Itä- ja Keski-Suomessa.' },
        { title: 'Etelä-Suomen maakuntia', words: ['Uusimaa', 'Kanta-Häme', 'Päijät-Häme', 'Kymenlaakso'], taso: 3, explain: 'Nämä maakunnat sijaitsevat Etelä-Suomessa.' },
        { title: 'Maakuntien keskuskaupunkeja', words: ['Tampere', 'Kuopio', 'Mikkeli', 'Jyväskylä'], taso: 4, explain: 'Tampere on Pirkanmaan, Kuopio Pohjois-Savon, Mikkeli Etelä-Savon ja Jyväskylä Keski-Suomen keskus; kaupungit eivät ole maakuntia.' }
      ]}
    ]},
    { level: 7, title: 'Iskelmä ja viihde', intro: 'Suomalaisen viihteen tuttuja nimiä laulusta televisioon.', puzzles: [
      { id: 'nr07-1', title: 'Iskelmän tähtiä', groups: [
        { title: 'Mieslaulajia', words: ['Olavi Virta', 'Reijo Taipale', 'Eino Grön', 'Rautavaara'], taso: 1, explain: 'Nämä ovat tunnettuja suomalaisia mieslaulajia.' },
        { title: 'Naislaulajia', words: ['Katri Helena', 'Koivuniemi', 'Marion Rung', 'Annikki Tähti'], taso: 2, explain: 'Nämä ovat tunnettuja suomalaisia naislaulajia.' },
        { title: 'Yhtyeitä', words: ['Dingo', 'Eppu Normaali', 'Hurriganes', 'Popeda'], taso: 3, explain: 'Nämä ovat suomalaisia yhtyeitä.' },
        { title: 'Iskelmäsäveltäjiä', words: ['Toivo Kärki', 'Georg Malmstén', 'Erik Lindström', 'Unto Mononen'], taso: 4, explain: 'Nämä sävelsivät suomalaista iskelmää.' }
      ]},
      { id: 'nr07-2', title: 'Ruudun takaa', groups: [
        { title: 'Televisiosarjoja', words: ['Tankki täyteen', 'Reinikainen', 'Naapurilähiö', 'Kaverukset'], taso: 1, explain: 'Nämä ovat suomalaisia televisiosarjoja.' },
        { title: 'Viihdetaiteilijoita', words: ['Spede Pasanen', 'Loiri', 'Simo Salminen', 'Melasniemi'], taso: 2, explain: 'Nämä ovat tunnettuja suomalaisia viihdetaiteilijoita; Loiri on Vesa-Matti Loiri.' },
        { title: 'Lastenohjelmia ja -hahmoja', words: ['Pikku Kakkonen', 'Nukkumatti', 'Sirkuspelle', 'Ransu'], taso: 3, explain: 'Nämä ovat lastenohjelmia tai niiden hahmoja.' },
        { title: 'Uutistenlukijoita', words: ['Arvi Lind', 'Heikki Kahila', 'Leena Pakkanen', 'Kari Toivonen'], taso: 4, explain: 'Nämä ovat tunnettuja television uutistenlukijoita.' }
      ]},
      { id: 'nr07-3', title: 'Laulun ja näyttämön nimiä', groups: [
        { title: 'Iskelmälauluja', words: ['Satumaa', 'Hopeinen kuu', 'Eviva España', 'Lapin tango'], taso: 1, explain: 'Nämä ovat tunnettuja suomalaisia iskelmiä.' },
        { title: 'Elokuviksi tehtyjä näytelmiä ja romaaneja', words: ['Miehen tie', 'Pohjalaisia', 'Nummisuutarit', 'Niskavuori'], taso: 2, explain: 'Näistä näytelmistä ja romaaneista on tehty tunnettuja suomalaisia elokuvia.' },
        { title: 'Kirjailijoita', words: ['Väinö Linna', 'Mika Waltari', 'Aleksis Kivi', 'Minna Canth'], taso: 3, explain: 'Nämä ovat suomalaisia kirjailijoita.' },
        { title: 'Näyttelijöitä', words: ['Tauno Palo', 'Ansa Ikonen', 'Edvin Laine', 'Tarmo Manni'], taso: 4, explain: 'Nämä ovat suomalaisia näyttelijöitä; Edvin Laine tunnetaan myös elokuvaohjaajana.' }
      ]}
    ]},
    { level: 8, title: 'Historia ja urheilu', intro: 'Suomen historian ja urheilun suuria nimiä sekä menneiden vuosikymmenten merkkejä.', puzzles: [
      { id: 'nr08-1', title: 'Valtion johdossa', groups: [
        { title: 'Presidenttejä', words: ['Kekkonen', 'Paasikivi', 'Koivisto', 'Kallio'], taso: 1, explain: 'Nämä ovat olleet Suomen tasavallan presidenttejä.' },
        { title: 'Kenraaleja', words: ['Mannerheim', 'Talvela', 'Heinrichs', 'Öhquist'], taso: 2, explain: 'Nämä olivat suomalaisia kenraaleja.' },
        { title: 'Kansallisia vaikuttajia', words: ['Snellman', 'Lönnrot', 'Runeberg', 'Topelius'], taso: 3, explain: 'Nämä vaikuttivat 1800-luvulla suomen kielen, kirjallisuuden ja kansallisen kulttuurin nousuun.' },
        { title: 'Sotia', words: ['Talvisota', 'Jatkosota', 'Lapin sota', 'Sisällissota'], taso: 4, explain: 'Nämä ovat Suomen 1900-luvun sotia; Mannerheim oli myös presidentti, mutta tässä hän kuuluu kenraaleihin.' }
      ]},
      { id: 'nr08-2', title: 'Urheilulegendoja', groups: [
        { title: 'Juoksijoita', words: ['Paavo Nurmi', 'Lasse Virén', 'Ville Ritola', 'Kolehmainen'], taso: 1, explain: 'Nämä ovat suomalaisia kestävyysjuoksun olympiavoittajia.' },
        { title: 'Mäkihyppääjiä', words: ['Matti Nykänen', 'Janne Ahonen', 'Toni Nieminen', 'Hautamäki'], taso: 2, explain: 'Nämä ovat suomalaisia mäkihyppääjiä.' },
        { title: 'Hiihtäjiä', words: ['Juha Mieto', 'Mäntyranta', 'Hakulinen', 'Siiri Rantanen'], taso: 3, explain: 'Nämä ovat suomalaisia maastohiihtäjiä.' },
        { title: 'Formula-kuljettajia', words: ['Keke Rosberg', 'Mika Häkkinen', 'Kimi Räikkönen', 'Bottas'], taso: 4, explain: 'Nämä ovat suomalaisia Formula 1 -kuljettajia.' }
      ]},
      { id: 'nr08-3', title: 'Vuosikymmenten merkkejä', groups: [
        { title: 'Radio- ja televisiomerkkejä', words: ['Salora', 'Finlux', 'Asa', 'Helvar'], taso: 1, explain: 'Nämä olivat Suomessa tunnettuja radio- ja televisiomerkkejä.' },
        { title: 'Automerkkejä', words: ['Lada', 'Wartburg', 'Trabant', 'Mosse'], taso: 2, explain: 'Nämä automerkit olivat tuttuja Suomen teillä 1950–1980-luvuilla; Mosse on Moskvitšin lempinimi.' },
        { title: 'Elintarvikemerkkejä', words: ['Elovena', 'Jalostaja', 'Saarioinen', 'Paulig'], taso: 3, explain: 'Nämä ovat tunnettuja suomalaisia elintarvikemerkkejä.' },
        { title: 'Muotoilumerkkejä', words: ['Marimekko', 'Arabia', 'Iittala', 'Fiskars'], taso: 4, explain: 'Nämä ovat suomalaisia muotoilu- ja tuotemerkkejä.' }
      ]}
    ]},
    { level: 9, title: 'Sama sana, monta mieltä', intro: 'Monet sanat tarkoittavat useampaa asiaa. Ryhmän yhteys löytyy joskus vasta, kun miettii sanan toista merkitystä.', puzzles: [
      { id: 'nr09-1', title: 'Kaksi merkitystä', groups: [
        { title: 'Puita', words: ['Mänty', 'Koivu', 'Haapa', 'Pihlaja'], taso: 1, explain: 'Nämä ovat puita.' },
        { title: 'Soittimia', words: ['Kitara', 'Rumpu', 'Huilu', 'Harppu'], taso: 2, explain: 'Nämä ovat soittimia.' },
        { title: 'Kenkiä', words: ['Avokas', 'Korkokenkä', 'Sandaali', 'Lenkkari'], taso: 3, explain: 'Nämä ovat kenkiä; korko liittyy kenkiin, mutta sana korko kuuluu monimerkityksisiin.' },
        { title: 'Monimerkityksisiä sanoja', words: ['Kuusi', 'Vuori', 'Kieli', 'Korko'], taso: 4, explain: 'Jokaisella on kaksi merkitystä: kuusi on puu ja luku, vuori mäki ja vaatteen sisävuori, kieli puhetta ja suussa, korko kengässä ja lainassa.' }
      ]},
      { id: 'nr09-2', title: 'Kortit ja kuviot', groups: [
        { title: 'Keittoastioita', words: ['Kattila', 'Kasari', 'Paistinpannu', 'Kulho'], taso: 1, explain: 'Näissä valmistetaan ruokaa.' },
        { title: 'Geometrisia kuvioita', words: ['Neliö', 'Ympyrä', 'Kolmio', 'Soikio'], taso: 2, explain: 'Nämä ovat geometrisia kuvioita; ruutu on myös kuvio, mutta tässä se on korttimaa.' },
        { title: 'Korttipelin maita', words: ['Hertta', 'Ruutu', 'Risti', 'Pata'], taso: 3, explain: 'Nämä ovat korttipakan neljä maata; pata on myös keittoastia.' },
        { title: 'Korttipelin arvoja', words: ['Ässä', 'Kuningas', 'Kuningatar', 'Sotamies'], taso: 4, explain: 'Nämä ovat korttien arvoja.' }
      ]},
      { id: 'nr09-3', title: 'Luonto ja sää', groups: [
        { title: 'Eläimiä', words: ['Kurki', 'Susi', 'Hirvi', 'Ilves'], taso: 1, explain: 'Nämä ovat eläimiä; kurki on lintu.' },
        { title: 'Nostolaitteita', words: ['Nosturi', 'Vintturi', 'Talja', 'Pylpyrä'], taso: 2, explain: 'Näillä nostetaan kuormia; kurkea on kutsuttu myös nosturiksi, mutta tässä kurki on eläin.' },
        { title: 'Kuukausia', words: ['Tammikuu', 'Helmikuu', 'Maaliskuu', 'Huhtikuu'], taso: 3, explain: 'Nämä ovat vuoden ensimmäiset kuukaudet.' },
        { title: 'Sääilmiöitä', words: ['Sumu', 'Kuura', 'Kaste', 'Tihku'], taso: 4, explain: 'Nämä ovat sääilmiöitä.' }
      ]}
    ]},
    { level: 10, title: 'Yhdyssanojen osat', intro: 'Nyt ryhmän yhteys voi olla sanan alku- tai loppuosa, joka muodostaa yhdyssanan.', puzzles: [
      { id: 'nr10-1', title: 'Pää edellä', groups: [
        { title: 'Kaupunkeja', words: ['Tampere', 'Turku', 'Oulu', 'Vaasa'], taso: 1, explain: 'Nämä ovat Suomen kaupunkeja.' },
        { title: 'Ammatteja', words: ['Opettaja', 'Lääkäri', 'Sairaanhoitaja', 'Insinööri'], taso: 2, explain: 'Nämä ovat ammatteja.' },
        { title: 'Ruumiinosia', words: ['Käsi', 'Jalka', 'Korva', 'Nenä'], taso: 3, explain: 'Nämä ovat ruumiinosia; kallo liittyy päähän, mutta tässä se kuuluu pää-yhdyssanoihin.' },
        { title: 'Muodostavat yhdyssanan pää-alkuisena', words: ['Kaupunki', 'Ministeri', 'Johtaja', 'Kallo'], taso: 4, explain: 'Pääkaupunki, pääministeri, pääjohtaja ja pääkallo ovat kaikki yhdyssanoja.' }
      ]},
      { id: 'nr10-2', title: 'Kodin sanat', groups: [
        { title: 'Pihaan kuuluvia', words: ['Nurmi', 'Pensasaita', 'Kukkapenkki', 'Käytävä'], taso: 1, explain: 'Nämä kuuluvat pihaan.' },
        { title: 'Lemmikkieläimiä', words: ['Kissa', 'Koira', 'Kani', 'Hamsteri'], taso: 2, explain: 'Nämä ovat lemmikkieläimiä.' },
        { title: 'Kieliä', words: ['Suomi', 'Ruotsi', 'Saame', 'Venäjä'], taso: 3, explain: 'Nämä ovat kieliä; sana kieli kuuluu kuitenkin koti-yhdyssanoihin.' },
        { title: 'Muodostavat yhdyssanan koti-alkuisena', words: ['Piha', 'Eläin', 'Kieli', 'Seutu'], taso: 4, explain: 'Kotipiha, kotieläin, kotikieli ja kotiseutu ovat yhdyssanoja.' }
      ]},
      { id: 'nr10-3', title: 'Miehen mitalla', groups: [
        { title: 'Tulipaloon liittyviä', words: ['Liekit', 'Savu', 'Sammutin', 'Palokunta'], taso: 1, explain: 'Nämä liittyvät tulipaloon.' },
        { title: 'Merenkulkuun liittyviä', words: ['Satama', 'Majakka', 'Ankkuri', 'Ruori'], taso: 2, explain: 'Nämä liittyvät merenkulkuun.' },
        { title: 'Oikeudenkäyntiin liittyviä', words: ['Tuomari', 'Käräjät', 'Syyttäjä', 'Tuomio'], taso: 3, explain: 'Nämä liittyvät oikeudenkäyntiin; laki liittyy siihenkin, mutta tässä se kuuluu -mies-sanoihin.' },
        { title: 'Muodostavat yhdyssanan -mies-loppuisena', words: ['Palo', 'Meri', 'Laki', 'Puhe'], taso: 4, explain: 'Palomies, merimies, lakimies ja puhemies ovat yhdyssanoja.' }
      ]}
    ]},
    { level: 11, title: 'Piilotetut sanat', intro: 'Ryhmän sanat kätkevät sisäänsä saman pienen sanan tai alkavat samalla tavalla.', puzzles: [
      { id: 'nr11-1', title: 'Kuu piilossa', groups: [
        { title: 'Puita', words: ['Mänty', 'Koivu', 'Haapa', 'Pihlaja'], taso: 1, explain: 'Nämä ovat puita; kuusi on puu, mutta tässä se kuuluu kuu-sanoihin.' },
        { title: 'Nukkumiseen liittyviä', words: ['Tyyny', 'Peitto', 'Uni', 'Sänky'], taso: 2, explain: 'Nämä liittyvät nukkumiseen.' },
        { title: 'Lupauksiin liittyviä', words: ['Lupaus', 'Vala', 'Todistus', 'Allekirjoitus'], taso: 3, explain: 'Nämä liittyvät lupauksiin ja niiden vahvistamiseen.' },
        { title: 'Sisältävät sanan kuu', words: ['Kuusi', 'Takuu', 'Vakuutus', 'Makuu'], taso: 4, explain: 'Jokaisen sanan sisältä löytyvät peräkkäin kirjaimet k-u-u.' }
      ]},
      { id: 'nr11-2', title: 'Eläin sanan sisällä', groups: [
        { title: 'Kaloja', words: ['Lahna', 'Siika', 'Made', 'Säyne'], taso: 1, explain: 'Nämä ovat kaloja.' },
        { title: 'Luonnonkasveja', words: ['Apila', 'Voikukka', 'Nokkonen', 'Horsma'], taso: 2, explain: 'Nämä ovat luonnonkasveja.' },
        { title: 'Hyönteisiä', words: ['Mehiläinen', 'Muurahainen', 'Leppäkerttu', 'Hyttynen'], taso: 3, explain: 'Nämä ovat hyönteisiä; sudenkorento on hyönteinen, mutta tässä se kuuluu piilosanoihin.' },
        { title: 'Sisältävät eläimen nimen', words: ['Kalastaja', 'Karhunputki', 'Oravanmarja', 'Sudenkorento'], taso: 4, explain: 'Sanojen sisällä ovat kala, karhu, orava ja susi.' }
      ]},
      { id: 'nr11-3', title: 'Väri sanan alussa', groups: [
        { title: 'Juureksia', words: ['Porkkana', 'Lanttu', 'Nauris', 'Palsternakka'], taso: 1, explain: 'Nämä ovat juureksia; punajuuri on juures, mutta tässä se kuuluu värisanoihin.' },
        { title: 'Kukkia', words: ['Ruusu', 'Tulppaani', 'Orvokki', 'Kielo'], taso: 2, explain: 'Nämä ovat kukkia; sinikello on kukka, mutta tässä se kuuluu värisanoihin.' },
        { title: 'Marjoja', words: ['Puolukka', 'Juolukka', 'Karpalo', 'Vadelma'], taso: 3, explain: 'Nämä ovat marjoja; mustikka on marja, mutta tässä se kuuluu värisanoihin.' },
        { title: 'Alkavat värin nimellä', words: ['Punajuuri', 'Sinikello', 'Mustikka', 'Valkosipuli'], taso: 4, explain: 'Sanojen alussa ovat värit punainen, sininen, musta ja valkoinen.' }
      ]}
    ]},
    { level: 12, title: 'Monimerkityksiset sanat', intro: 'Ryhmän yhteys on se, että jokaisella sanalla on kaksi eri merkitystä.', puzzles: [
      { id: 'nr12-1', title: 'Kaksoismerkitykset', groups: [
        { title: 'Lintuja', words: ['Varis', 'Harakka', 'Lokki', 'Talitiainen'], taso: 1, explain: 'Nämä ovat lintuja; kurki on lintu, mutta tässä se kuuluu monimerkityksisiin.' },
        { title: 'Keittiöastioita', words: ['Kattila', 'Kasari', 'Paistinpannu', 'Kulho'], taso: 2, explain: 'Nämä ovat keittiöastioita; pata on myös keittoastia, mutta tässä se kuuluu monimerkityksisiin.' },
        { title: 'Korttipeliin liittyviä', words: ['Hertta', 'Risti', 'Ässä', 'Jätkä'], taso: 3, explain: 'Hertta ja risti ovat korttimaita, ässä ja jätkä korttien arvoja.' },
        { title: 'Monimerkityksisiä sanoja', words: ['Laki', 'Kurki', 'Ruutu', 'Pata'], taso: 4, explain: 'Laki on säädös ja pään laki, kurki lintu ja nostolaite, ruutu korttimaa ja kuvio, pata korttimaa ja keittoastia.' }
      ]},
      { id: 'nr12-2', title: 'Sanan toinen puoli', groups: [
        { title: 'Lintuja', words: ['Kotka', 'Haukka', 'Pöllö', 'Korppi'], taso: 1, explain: 'Nämä ovat lintuja; nokka on linnun osa, mutta sana nokka kuuluu monimerkityksisiin.' },
        { title: 'Mittavälineitä', words: ['Mittari', 'Viivoitin', 'Mittanauha', 'Puntari'], taso: 2, explain: 'Näillä mitataan; vaaka on myös mittaväline, mutta tässä se kuuluu monimerkityksisiin.' },
        { title: 'Musiikkiin liittyviä', words: ['Sävel', 'Nuotti', 'Sointu', 'Tahti'], taso: 3, explain: 'Nämä liittyvät musiikkiin; ääni liittyy musiikkiin, mutta tässä se kuuluu monimerkityksisiin.' },
        { title: 'Monimerkityksisiä sanoja', words: ['Kuori', 'Vaaka', 'Nokka', 'Ääni'], taso: 4, explain: 'Kuori on kuorta ja kehotus kuoria, vaaka punnitusväline ja vaakasuora asento, nokka linnun nokka ja puhekielessä nenä, ääni kuultavaa ja ääni vaaleissa.' }
      ]},
      { id: 'nr12-3', title: 'Merkitysten verkko', groups: [
        { title: 'Kirjan osia', words: ['Esipuhe', 'Sisällys', 'Hakemisto', 'Kansi'], taso: 1, explain: 'Nämä ovat kirjan osia; luku on myös kirjan osa, mutta tässä se kuuluu monimerkityksisiin.' },
        { title: 'Kengän osia', words: ['Pohja', 'Korko', 'Nauha', 'Kärki'], taso: 2, explain: 'Nämä ovat kengän osia; kanta on myös kengän osa, mutta tässä se kuuluu monimerkityksisiin.' },
        { title: 'Sukulaisia', words: ['Isoisä', 'Serkku', 'Täti', 'Eno'], taso: 3, explain: 'Nämä ovat sukulaisia; polvi tarkoittaa myös sukupolvea, mutta tässä se kuuluu monimerkityksisiin.' },
        { title: 'Monimerkityksisiä sanoja', words: ['Kanta', 'Luku', 'Polvi', 'Tapa'], taso: 4, explain: 'Kanta on mielipide ja kengän kanta, luku numero ja kirjan luku, polvi nivel ja sukupolvi, tapa tottumus ja keino.' }
      ]}
    ]},
    { level: 13, title: 'Yksi kirjain vaihtuu', intro: 'Ryhmän jokainen sana syntyy samasta piilosanasta, kun yksi kirjain vaihdetaan.', puzzles: [
      { id: 'nr13-1', title: 'Kukan muunnokset', groups: [
        { title: 'Kukkia', words: ['Ruusu', 'Tulppaani', 'Orvokki', 'Daalia'], taso: 1, explain: 'Nämä ovat kukkia.' },
        { title: 'Siipikarjaa', words: ['Kana', 'Ankka', 'Hanhi', 'Kalkkuna'], taso: 2, explain: 'Nämä ovat siipikarjaa; kukko on siipikarjaa, mutta tässä se kuuluu kirjainmuunnoksiin.' },
        { title: 'Vaatteita', words: ['Paita', 'Housut', 'Hame', 'Takki'], taso: 3, explain: 'Nämä ovat vaatteita; sukka on vaate, mutta tässä se kuuluu kirjainmuunnoksiin.' },
        { title: 'Sanasta kukka yhdellä kirjaimella', words: ['Kukko', 'Tukka', 'Sukka', 'Nukka'], taso: 4, explain: 'Kukka muuttuu kukoksi, tukaksi, sukaksi ja nukaksi, kun yksi kirjain vaihdetaan.' }
      ]},
      { id: 'nr13-2', title: 'Kalan muunnokset', groups: [
        { title: 'Kaloja', words: ['Ahven', 'Särki', 'Hauki', 'Muikku'], taso: 1, explain: 'Nämä ovat kaloja.' },
        { title: 'Lintuja', words: ['Varis', 'Harakka', 'Lokki', 'Talitiainen'], taso: 2, explain: 'Nämä ovat lintuja; kana on lintu, mutta tässä se kuuluu kirjainmuunnoksiin.' },
        { title: 'Työkaluja', words: ['Lapio', 'Harava', 'Kuokka', 'Talikko'], taso: 3, explain: 'Nämä ovat työkaluja; kola on myös työväline, mutta tässä se kuuluu kirjainmuunnoksiin.' },
        { title: 'Sanasta kala yhdellä kirjaimella', words: ['Kana', 'Pala', 'Kola', 'Sala'], taso: 4, explain: 'Kala muuttuu kanaksi, palaksi, kolaksi ja salaksi, kun yksi kirjain vaihdetaan.' }
      ]},
      { id: 'nr13-3', title: 'Talon muunnokset', groups: [
        { title: 'Rakennuksia', words: ['Mökki', 'Tupa', 'Pirtti', 'Aitta'], taso: 1, explain: 'Nämä ovat rakennuksia.' },
        { title: 'Valoon liittyviä', words: ['Lamppu', 'Kynttilä', 'Lyhty', 'Aurinko'], taso: 2, explain: 'Nämä liittyvät valoon; valo kuuluu kuitenkin kirjainmuunnoksiin.' },
        { title: 'Tulipaloon liittyviä', words: ['Liekit', 'Savu', 'Sammutin', 'Palokunta'], taso: 3, explain: 'Nämä liittyvät tulipaloon; palo kuuluu kuitenkin kirjainmuunnoksiin.' },
        { title: 'Sanasta talo yhdellä kirjaimella', words: ['Palo', 'Salo', 'Valo', 'Taho'], taso: 4, explain: 'Talo muuttuu paloksi, saloksi, valoksi ja tahoksi, kun yksi kirjain vaihdetaan.' }
      ]}
    ]},
    { level: 14, title: 'Kirjaimet uuteen järjestykseen', intro: 'Kirjaimia voi järjestää uudelleen tai lukea sanan takaperin.', puzzles: [
      { id: 'nr14-1', title: 'Anagrammeja', groups: [
        { title: 'Rantaan liittyviä', words: ['Hiekka', 'Aalto', 'Laituri', 'Vene'], taso: 1, explain: 'Nämä liittyvät rantaan; ranta kuuluu kuitenkin anagrammeihin.' },
        { title: 'Kodin huoneita', words: ['Keittiö', 'Makuuhuone', 'Olohuone', 'Eteinen'], taso: 2, explain: 'Nämä ovat kodin huoneita; sali on huone, mutta lasi kuuluu anagrammeihin.' },
        { title: 'Rakennuksia', words: ['Mökki', 'Tupa', 'Pirtti', 'Aitta'], taso: 3, explain: 'Nämä ovat rakennuksia; lato on rakennus, mutta talo kuuluu anagrammeihin.' },
        { title: 'Kirjaimet voi järjestää toiseksi sanaksi', words: ['Ranta', 'Nasta', 'Lasi', 'Talo'], taso: 4, explain: 'Rannasta tulee tarna, nastasta sanat, lasista sali ja talosta lato.' }
      ]},
      { id: 'nr14-2', title: 'Takaperin luettuna', groups: [
        { title: 'Vesikulkuneuvoja', words: ['Vene', 'Laiva', 'Kanootti', 'Lautta'], taso: 1, explain: 'Nämä kulkevat vedessä; alus on myös vesikulkuneuvo, mutta tässä se kuuluu takaperin-sanoihin.' },
        { title: 'Juomia', words: ['Vesi', 'Tee', 'Kahvi', 'Mehu'], taso: 2, explain: 'Nämä ovat juomia; olut on juoma, mutta tässä se kuuluu takaperin-sanoihin.' },
        { title: 'Kotieläimiä', words: ['Lehmä', 'Hevonen', 'Sika', 'Vuohi'], taso: 3, explain: 'Nämä ovat kotieläimiä; lammas on kotieläin, mutta tässä se kuuluu takaperin-sanoihin.' },
        { title: 'Takaperin luettuna toinen sana', words: ['Alus', 'Olut', 'Lammas', 'Oja'], taso: 4, explain: 'Takaperin aluksesta tulee sula, oluesta tulo, lampaasta sammal ja ojasta ajo.' }
      ]},
      { id: 'nr14-3', title: 'Kirjainten leikkiä', groups: [
        { title: 'Uimiseen liittyviä', words: ['Uimahalli', 'Uimalasit', 'Hyppytorni', 'Pukuhuone'], taso: 1, explain: 'Nämä liittyvät uimiseen; allas on uima-allas, mutta tässä se kuuluu takaperin-sanoihin.' },
        { title: 'Tunteita', words: ['Suru', 'Viha', 'Pelko', 'Riemu'], taso: 2, explain: 'Nämä ovat tunteita; ilo on tunne, mutta tässä se kuuluu takaperin-sanoihin.' },
        { title: 'Vesillä olevia', words: ['Luoto', 'Kari', 'Saari', 'Särkkä'], taso: 3, explain: 'Nämä ovat vesillä olevia saaria ja matalikkoja; kari on takaperin Irak, mutta tässä se kuuluu vesillä oleviin.' },
        { title: 'Takaperin luettuna toinen sana', words: ['Allas', 'Ilo', 'Oja', 'Alus'], taso: 4, explain: 'Takaperin altaasta tulee Salla, ilosta oli, ojasta ajo ja aluksesta sula.' }
      ]}
    ]},
    { level: 15, title: 'Murretta ja vanhaa sanastoa', intro: 'Vanhat ja murteelliset sanat kertovat, miten ennen puhuttiin kotona ja kylällä.', puzzles: [
      { id: 'nr15-1', title: 'Hevosia ja lapsia', groups: [
        { title: 'Kotieläimiä', words: ['Lehmä', 'Lammas', 'Sika', 'Vuohi'], taso: 1, explain: 'Nämä ovat kotieläimiä.' },
        { title: 'Perheenjäseniä', words: ['Äiti', 'Isä', 'Sisko', 'Veli'], taso: 2, explain: 'Nämä ovat perheenjäseniä.' },
        { title: 'Lapsen kansanomaisia nimityksiä', words: ['Mukula', 'Tenava', 'Vekara', 'Kersa'], taso: 3, explain: 'Nämä ovat lapsen kansanomaisia nimityksiä.' },
        { title: 'Hevosen vanhoja nimityksiä', words: ['Hepo', 'Koni', 'Kaakki', 'Polle'], taso: 4, explain: 'Hepo, koni, kaakki ja polle ovat hevosen vanhoja tai kansanomaisia nimityksiä.' }
      ]},
      { id: 'nr15-2', title: 'Vanhempia ja perunaa', groups: [
        { title: 'Juureksia', words: ['Palsternakka', 'Mukulaselleri', 'Retiisi', 'Piparjuuri'], taso: 1, explain: 'Nämä ovat juureksia.' },
        { title: 'Sukulaisia', words: ['Mummo', 'Vaari', 'Täti', 'Setä'], taso: 2, explain: 'Nämä ovat sukulaisia.' },
        { title: 'Perunan vanhoja nimityksiä', words: ['Pottu', 'Potaatti', 'Maaomena', 'Peruna'], taso: 3, explain: 'Pottu, potaatti ja maaomena ovat perunan vanhoja tai murteellisia nimityksiä.' },
        { title: 'Vanhoja nimityksiä vanhemmille', words: ['Taatto', 'Maammo', 'Äitee', 'Muori'], taso: 4, explain: 'Taatto on isä, maammo ja äitee äiti; muori on vanha nimitys äidille tai vanhalle naiselle.' }
      ]},
      { id: 'nr15-3', title: 'Kylän väkeä', groups: [
        { title: 'Rakennuksia', words: ['Mökki', 'Tupa', 'Pirtti', 'Sauna'], taso: 1, explain: 'Nämä ovat rakennuksia.' },
        { title: 'Vanhoja käsityöläisammatteja', words: ['Seppä', 'Suutari', 'Räätäli', 'Mylläri'], taso: 2, explain: 'Nämä ovat vanhoja käsityöläisammatteja.' },
        { title: 'Vanhoja työkaluja', words: ['Kirves', 'Viikate', 'Sirppi', 'Tahko'], taso: 3, explain: 'Nämä ovat vanhoja työkaluja.' },
        { title: 'Vanhaa kyläsanastoa', words: ['Likka', 'Kloppi', 'Piika', 'Renki'], taso: 4, explain: 'Likka on murteessa tyttö ja kloppi poika; piika ja renki olivat talon palvelusväkeä.' }
      ]}
    ]},
    { level: 16, title: 'Kalevala ja perinne', intro: 'Kalevalan henkilöitä, paikkoja ja esineitä sekä vanhaa perinnettä.', puzzles: [
      { id: 'nr16-1', title: 'Kalevalan väkeä', groups: [
        { title: 'Kalevalan sankareita', words: ['Väinämöinen', 'Ilmarinen', 'Lemminkäinen', 'Joukahainen'], taso: 1, explain: 'Nämä ovat Kalevalan miespuolisia sankareita.' },
        { title: 'Kalevalan naisia', words: ['Louhi', 'Aino', 'Marjatta', 'Kyllikki'], taso: 2, explain: 'Nämä ovat Kalevalan naisia; Louhi on Pohjolan emäntä.' },
        { title: 'Kalevalan paikkoja', words: ['Pohjola', 'Tuonela', 'Väinölä', 'Kalevala'], taso: 3, explain: 'Nämä ovat Kalevalan maita ja paikkoja.' },
        { title: 'Kalevalan keskeisiä asioita', words: ['Sampo', 'Kantele', 'Runo', 'Loitsu'], taso: 4, explain: 'Sampo ja kantele ovat Kalevalan keskeisiä esineitä, ja eepos koostuu runoista ja loitsuista.' }
      ]},
      { id: 'nr16-2', title: 'Sammon taonta', groups: [
        { title: 'Sepän työhön liittyviä', words: ['Alasin', 'Palje', 'Ahjo', 'Vasara'], taso: 1, explain: 'Nämä kuuluvat sepän työhön; Ilmarinen oli seppä, mutta hän on hahmo.' },
        { title: 'Soittimia', words: ['Kitara', 'Jouhikko', 'Torvi', 'Sarvi'], taso: 2, explain: 'Nämä ovat soittimia.' },
        { title: 'Kalevalan hahmoja', words: ['Kullervo', 'Untamo', 'Vipunen', 'Ilmarinen'], taso: 3, explain: 'Nämä ovat Kalevalan hahmoja; Vipunen on Antero Vipunen.' },
        { title: 'Vanhoja juhlia', words: ['Kekri', 'Laskiainen', 'Juhannus', 'Mikkelinpäivä'], taso: 4, explain: 'Nämä ovat vanhan kansan juhlapäiviä.' }
      ]},
      { id: 'nr16-3', title: 'Perinteen kerääjiä', groups: [
        { title: 'Kansansoittimia', words: ['Kantele', 'Jouhikko', 'Avainviulu', 'Säkkipilli'], taso: 1, explain: 'Nämä ovat suomalaisia kansansoittimia.' },
        { title: 'Kansallisia kirjailijoita', words: ['Runeberg', 'Topelius', 'Kivi', 'Canth'], taso: 2, explain: 'Nämä ovat suomalaisia kirjailijoita.' },
        { title: 'Kalevalan paikkoja', words: ['Pohjola', 'Tuonela', 'Väinölä', 'Untamola'], taso: 3, explain: 'Nämä ovat Kalevalan paikkoja.' },
        { title: 'Kansanrunouden kerääjiä ja tutkijoita', words: ['Lönnrot', 'Ganander', 'Porthan', 'Castrén'], taso: 4, explain: 'Lönnrot kokosi Kalevalan; Ganander, Porthan ja Castrén keräsivät tai tutkivat kansanrunoutta.' }
      ]}
    ]},
    { level: 17, title: 'Harhauttavat ryhmät', intro: 'Useampi sana sopii näöltään kahteen ryhmään, mutta vain yksi jako toimii kokonaan.', puzzles: [
      { id: 'nr17-1', title: 'Tuoli ja kortit', groups: [
        { title: 'Geometrisia kuvioita', words: ['Neliö', 'Ympyrä', 'Kolmio', 'Soikio'], taso: 1, explain: 'Nämä ovat geometrisia kuvioita.' },
        { title: 'Ruumiinosia', words: ['Käsi', 'Pää', 'Polvi', 'Olkapää'], taso: 2, explain: 'Nämä ovat ruumiinosia.' },
        { title: 'Tuolin osia', words: ['Istuin', 'Käsinoja', 'Jalka', 'Selkä'], taso: 3, explain: 'Nämä ovat tuolin osia; jalka ja selkä ovat myös ruumiinosia.' },
        { title: 'Korttipelin maita', words: ['Hertta', 'Ruutu', 'Risti', 'Pata'], taso: 4, explain: 'Nämä ovat korttipakan maat; ruutu on myös kuvio ja pata keittoastia.' }
      ]},
      { id: 'nr17-2', title: 'Pää ja kaupunki', groups: [
        { title: 'Kaupunkeja', words: ['Tampere', 'Turku', 'Oulu', 'Vaasa'], taso: 1, explain: 'Nämä ovat kaupunkeja; kaupunki on yleisnimi ja kuuluu pää-sanoihin.' },
        { title: 'Ammatteja', words: ['Opettaja', 'Lääkäri', 'Pappi', 'Tuomari'], taso: 2, explain: 'Nämä ovat ammatteja; ministeri on myös ammatti, mutta tässä se kuuluu pää-sanoihin.' },
        { title: 'Koulun aineita', words: ['Matematiikka', 'Historia', 'Maantieto', 'Biologia'], taso: 3, explain: 'Nämä ovat koulun oppiaineita; aine kuuluu pää-sanoihin.' },
        { title: 'Muodostavat yhdyssanan pää-alkuisena', words: ['Kaupunki', 'Ministeri', 'Aine', 'Syy'], taso: 4, explain: 'Pääkaupunki, pääministeri, pääaine ja pääsyy ovat yhdyssanoja.' }
      ]},
      { id: 'nr17-3', title: 'Kukka ja kana', groups: [
        { title: 'Siipikarjaa', words: ['Kana', 'Ankka', 'Hanhi', 'Kalkkuna'], taso: 1, explain: 'Nämä ovat siipikarjaa; kukko on siipikarjaa, mutta tässä se kuuluu kirjainmuunnoksiin.' },
        { title: 'Vaatteita', words: ['Paita', 'Housut', 'Hame', 'Takki'], taso: 2, explain: 'Nämä ovat vaatteita; sukka on vaate, mutta tässä se kuuluu kirjainmuunnoksiin.' },
        { title: 'Hiuksiin liittyviä', words: ['Kampa', 'Harja', 'Pinni', 'Peili'], taso: 3, explain: 'Nämä liittyvät hiusten hoitoon; tukka on hiukset, mutta tässä se kuuluu kirjainmuunnoksiin.' },
        { title: 'Sanasta kukka yhdellä kirjaimella', words: ['Kukko', 'Tukka', 'Sukka', 'Nukka'], taso: 4, explain: 'Kukka muuttuu kukoksi, tukaksi, sukaksi ja nukaksi, kun yksi kirjain vaihdetaan.' }
      ]}
    ]},
    { level: 18, title: 'Päällekkäiset merkitykset', intro: 'Sanat houkuttelevat useaan suuntaan, ja ratkaisu löytyy vasta, kun koko jako mietitään loppuun.', puzzles: [
      { id: 'nr18-1', title: 'Maa edellä', groups: [
        { title: 'Teitä', words: ['Polku', 'Katu', 'Väylä', 'Raitti'], taso: 1, explain: 'Nämä ovat kulkuteitä; tie kuuluu maa-sanoihin.' },
        { title: 'Sääilmiöitä', words: ['Sumu', 'Kuura', 'Kaste', 'Tihku'], taso: 2, explain: 'Nämä ovat sääilmiöitä; ilma liittyy säähän, mutta tässä se kuuluu maa-sanoihin.' },
        { title: 'Maakuntia', words: ['Uusimaa', 'Satakunta', 'Pirkanmaa', 'Kainuu'], taso: 3, explain: 'Nämä ovat maakuntia; kunta kuuluu maa-sanoihin.' },
        { title: 'Muodostavat yhdyssanan maa-alkuisena', words: ['Tie', 'Ilma', 'Kunta', 'Seutu'], taso: 4, explain: 'Maantie, maailma, maakunta ja maaseutu ovat yhdyssanoja.' }
      ]},
      { id: 'nr18-2', title: 'Kala ja talo', groups: [
        { title: 'Lintuja', words: ['Varis', 'Harakka', 'Lokki', 'Talitiainen'], taso: 1, explain: 'Nämä ovat lintuja; kana on lintu, mutta tässä se kuuluu kalan muunnoksiin.' },
        { title: 'Rakennuksia', words: ['Mökki', 'Tupa', 'Pirtti', 'Aitta'], taso: 2, explain: 'Nämä ovat rakennuksia.' },
        { title: 'Sanasta talo yhdellä kirjaimella', words: ['Palo', 'Salo', 'Valo', 'Taho'], taso: 3, explain: 'Talo muuttuu paloksi, saloksi, valoksi ja tahoksi, kun yksi kirjain vaihdetaan.' },
        { title: 'Sanasta kala yhdellä kirjaimella', words: ['Kana', 'Pala', 'Kola', 'Sala'], taso: 4, explain: 'Kala muuttuu kanaksi, palaksi, kolaksi ja salaksi, kun yksi kirjain vaihdetaan.' }
      ]},
      { id: 'nr18-3', title: 'Takaperin ja murre', groups: [
        { title: 'Juomia', words: ['Vesi', 'Tee', 'Kahvi', 'Mehu'], taso: 1, explain: 'Nämä ovat juomia; olut on juoma, mutta tässä se kuuluu takaperin-sanoihin.' },
        { title: 'Kotieläimiä', words: ['Lehmä', 'Sika', 'Vuohi', 'Kana'], taso: 2, explain: 'Nämä ovat kotieläimiä; lammas on kotieläin, mutta tässä se kuuluu takaperin-sanoihin.' },
        { title: 'Hevosen vanhoja nimityksiä', words: ['Hepo', 'Koni', 'Kaakki', 'Polle'], taso: 3, explain: 'Nämä ovat hevosen vanhoja nimityksiä.' },
        { title: 'Takaperin luettuna toinen sana', words: ['Alus', 'Olut', 'Lammas', 'Oja'], taso: 4, explain: 'Takaperin näistä tulee sula, tulo, sammal ja ajo.' }
      ]}
    ]},
    { level: 19, title: 'Sanaleikin ansat', intro: 'Yhdyssanat, piilosanat ja monimerkityksisyys kietoutuvat toisiinsa.', puzzles: [
      { id: 'nr19-1', title: 'Kuu ja kuusi', groups: [
        { title: 'Puita', words: ['Mänty', 'Koivu', 'Haapa', 'Pihlaja'], taso: 1, explain: 'Nämä ovat puita; kuusi on puu ja luku, mutta tässä se kuuluu kuu-sanoihin.' },
        { title: 'Lukuja', words: ['Neljä', 'Viisi', 'Seitsemän', 'Kahdeksan'], taso: 2, explain: 'Nämä ovat lukuja; kuusi on luku, mutta tässä se kuuluu kuu-sanoihin.' },
        { title: 'Nukkumiseen liittyviä', words: ['Tyyny', 'Peitto', 'Uni', 'Sänky'], taso: 3, explain: 'Nämä liittyvät nukkumiseen; makuu liittyy nukkumiseen, mutta tässä se kuuluu kuu-sanoihin.' },
        { title: 'Sisältävät sanan kuu', words: ['Kuusi', 'Takuu', 'Vakuutus', 'Makuu'], taso: 4, explain: 'Jokaisen sanan sisältä löytyy kuu.' }
      ]},
      { id: 'nr19-2', title: 'Eläin ja hyönteinen', groups: [
        { title: 'Kaloja', words: ['Lahna', 'Siika', 'Made', 'Säyne'], taso: 1, explain: 'Nämä ovat kaloja.' },
        { title: 'Hyönteisiä', words: ['Mehiläinen', 'Muurahainen', 'Leppäkerttu', 'Hyttynen'], taso: 2, explain: 'Nämä ovat hyönteisiä; sudenkorento on hyönteinen, mutta tässä se kuuluu piilosanoihin.' },
        { title: 'Metsän nisäkkäitä', words: ['Hirvi', 'Kettu', 'Ilves', 'Karhu'], taso: 3, explain: 'Nämä ovat metsän nisäkkäitä; karhu on piilosanan sisällä, mutta sana karhu kuuluu nisäkkäisiin.' },
        { title: 'Sisältävät eläimen nimen', words: ['Kalastaja', 'Karhunputki', 'Oravanmarja', 'Sudenkorento'], taso: 4, explain: 'Sanojen sisällä ovat kala, karhu, orava ja susi.' }
      ]},
      { id: 'nr19-3', title: 'Kalevala ja soitin', groups: [
        { title: 'Kalevalan naisia', words: ['Louhi', 'Aino', 'Marjatta', 'Kyllikki'], taso: 1, explain: 'Nämä ovat Kalevalan naisia.' },
        { title: 'Kalevalan sankareita', words: ['Väinämöinen', 'Ilmarinen', 'Lemminkäinen', 'Joukahainen'], taso: 2, explain: 'Nämä ovat Kalevalan sankareita.' },
        { title: 'Soittimia', words: ['Kitara', 'Rumpu', 'Huilu', 'Harppu'], taso: 3, explain: 'Nämä ovat soittimia; kantele on soitin, mutta tässä se kuuluu Kalevalan asioihin.' },
        { title: 'Kalevalan esineitä ja paikkoja', words: ['Sampo', 'Kantele', 'Pohjola', 'Tuonela'], taso: 4, explain: 'Sampo ja kantele ovat Kalevalan esineitä, Pohjola ja Tuonela sen paikkoja.' }
      ]}
    ]},
    { level: 20, title: 'Mestarin ryhmät', intro: 'Vaikeimmat pulmat: monta sanaa sopii kahteen ryhmään, mutta vain yksi jako kattaa kaikki kuusitoista sanaa.', puzzles: [
      { id: 'nr20-1', title: 'Neljä ansaa', groups: [
        { title: 'Puita', words: ['Mänty', 'Koivu', 'Haapa', 'Pihlaja'], taso: 1, explain: 'Nämä ovat puita; kuusi on puu, mutta tässä se kuuluu monimerkityksisiin.' },
        { title: 'Kenkiä', words: ['Avokas', 'Korkokenkä', 'Sandaali', 'Lenkkari'], taso: 2, explain: 'Nämä ovat kenkiä; korko liittyy kenkiin, mutta tässä se kuuluu monimerkityksisiin.' },
        { title: 'Lukuja', words: ['Neljä', 'Viisi', 'Seitsemän', 'Kahdeksan'], taso: 3, explain: 'Nämä ovat lukuja; kuusi on luku, mutta tässä se kuuluu monimerkityksisiin.' },
        { title: 'Monimerkityksisiä sanoja', words: ['Kuusi', 'Vuori', 'Kieli', 'Korko'], taso: 4, explain: 'Jokaisella on kaksi merkitystä: kuusi on puu ja luku, vuori mäki ja vaatteen sisävuori, kieli puhetta ja suussa, korko kengässä ja lainassa.' }
      ]},
      { id: 'nr20-2', title: 'Kortit, kuviot ja astiat', groups: [
        { title: 'Geometrisia kuvioita', words: ['Neliö', 'Ympyrä', 'Kolmio', 'Soikio'], taso: 1, explain: 'Nämä ovat geometrisia kuvioita.' },
        { title: 'Keittoastioita', words: ['Kattila', 'Kasari', 'Paistinpannu', 'Kulho'], taso: 2, explain: 'Näissä valmistetaan ruokaa; pata on keittoastia, mutta tässä se on korttimaa.' },
        { title: 'Korttipelin arvoja', words: ['Ässä', 'Kuningas', 'Kuningatar', 'Sotamies'], taso: 3, explain: 'Nämä ovat korttien arvoja.' },
        { title: 'Korttipelin maita', words: ['Hertta', 'Ruutu', 'Risti', 'Pata'], taso: 4, explain: 'Nämä ovat korttipakan maat; ruutu on myös kuvio ja pata keittoastia.' }
      ]},
      { id: 'nr20-3', title: 'Viimeinen jako', groups: [
        { title: 'Tulipaloon liittyviä', words: ['Liekit', 'Savu', 'Sammutin', 'Palokunta'], taso: 1, explain: 'Nämä liittyvät tulipaloon; palo kuuluu -mies-sanoihin.' },
        { title: 'Merenkulkuun liittyviä', words: ['Satama', 'Majakka', 'Ankkuri', 'Ruori'], taso: 2, explain: 'Nämä liittyvät merenkulkuun; meri kuuluu -mies-sanoihin.' },
        { title: 'Monimerkityksisiä sanoja', words: ['Kurki', 'Ruutu', 'Pata', 'Vaaka'], taso: 3, explain: 'Kurki on lintu ja nostolaite, ruutu korttimaa ja kuvio, pata korttimaa ja astia, vaaka punnitusväline ja vaakasuora; laki on myös monimerkityksinen, mutta tässä se kuuluu -mies-sanoihin.' },
        { title: 'Muodostavat yhdyssanan -mies-loppuisena', words: ['Palo', 'Meri', 'Laki', 'Puhe'], taso: 4, explain: 'Palomies, merimies, lakimies ja puhemies ovat yhdyssanoja.' }
      ]}
    ]}
  ];
})();
