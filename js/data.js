(function () {
  const L = (window.Luppoaika = window.Luppoaika || {});

  const TOPICS = [
    {
      id: 'paattely',
      title: 'Päättely ja sanat',
      shortTitle: 'Päättely & sanat',
      description: 'Neljän ryhmät, tuttuja sananlaskuja ja arvoituksia sekä kevyitä järjestys- ja logiikkapulmia.'
    },
    {
      id: 'piirtely',
      title: 'Piirtely',
      shortTitle: 'Piirtely',
      description: 'Rauhallinen luonnoslehtiö päivän aiheilla, muodon jatkamisella ja 20 sekunnin muistipiirroksella.'
    },
    {
      id: 'uutiset',
      title: 'Uutiset ja muistiinpanot',
      shortTitle: 'Uutiset',
      description: 'Jäsentele päivän uutiset kolmeen pääasiaan ja palaa seuraavana päivänä kokeilemaan, mitä jäi mieleen.'
    },
    {
      id: 'keskustelu',
      title: 'Keskustelu ja ihmiset',
      shortTitle: 'Keskustelu',
      description: 'Keskustelukortteja ja jatkokysymysvinkkejä läheisten kanssa käytäviin juttutuokioihin sekä yhteydenpitomuistio.'
    },
    {
      id: 'sattuma',
      title: 'Sattumakortti ja muistelu',
      shortTitle: 'Sattumakortti',
      description: 'Lyhyitä kirjoitus- ja muistelukortteja, joihin voi palata omassa tahdissa.'
    },
    {
      id: 'linkit',
      title: 'Linkit muihin tuokioihin',
      shortTitle: 'Linkit',
      description: 'Suorat linkit Tietotuokion visailuihin ja Jumppatuokion aivojumppaan.'
    }
  ];

  const RESULT_TOPICS = [
    { key: 'neljan_ryhmat', label: 'Neljän ryhmät', group: 'paattely', desc: 'Ratkaistut sanaryhmät ja yritykset' },
    { key: 'sananlaskut', label: 'Sananlaskut ja arvoitukset', group: 'paattely', desc: 'Sananlaskutehtävien ja arvoitusten tulokset' },
    { key: 'jarjestys', label: 'Järjestys ja logiikka', group: 'paattely', desc: 'Järjestystehtävien tarkistukset' },
    { key: 'piirtely', label: 'Piirtely', group: 'piirtely', desc: 'Tallennetut luonnoshetket' },
    { key: 'uutiset', label: 'Uutiset ja muistiinpanot', group: 'uutiset', desc: 'Uutiskoosteet ja seuraavan päivän muistelut' },
    { key: 'keskustelu', label: 'Keskustelu ja ihmiset', group: 'keskustelu', desc: 'Keskusteluaiheiden ja muistion käyttö' },
    { key: 'sattuma', label: 'Sattumakortti ja muistelu', group: 'sattuma', desc: 'Tallennetut lyhyet muistelut' },
    { key: 'tietotuokio', label: 'Tietotuokio', group: 'tietotuokio', desc: 'Tietovisojen tulokset (myös erillisessä Tietotuokiossa pelatut)' },
    { key: 'jumppatuokio', label: 'Jumppatuokio', group: 'jumppatuokio', desc: 'Aivojumpan tulokset lajeittain (myös erillisessä Jumppatuokiossa pelatut)' }
  ];

  const CONNECTIONS_PUZZLES = [
    {
      id: 'nr-1',
      title: 'Arkea ja luontoa',
      groups: [
        { title: 'Suomen yleisimmät puulajit', words: ['Koivu', 'Mänty', 'Kuusi', 'Haapa'] },
        { title: 'Kahvipöydän leivonnaisia', words: ['Pulla', 'Viineri', 'Korvapuusti', 'Munkki'] },
        { title: 'Perinteisiä korttipelejä', words: ['Ristiseiska', 'Pasianssi', 'Maija', 'Tuppi'] },
        { title: 'Keittiön mittavälineitä', words: ['Desimitta', 'Ruokalusikka', 'Vaaka', 'Teelusikka'] }
      ]
    },
    {
      id: 'nr-2',
      title: 'Vuodenajat ja koti',
      groups: [
        { title: 'Metsämarjoja', words: ['Mustikka', 'Puolukka', 'Lakka', 'Karpalo'] },
        { title: 'Saunomiseen liittyviä esineitä', words: ['Kiulu', 'Löylykauha', 'Vihta', 'Pefletti'] },
        { title: 'Suomalaisia jokia', words: ['Kemijoki', 'Oulujoki', 'Kymijoki', 'Kokemäenjoki'] },
        { title: 'Ompelutarvikkeita', words: ['Sormustin', 'Nuppineula', 'Lankarulla', 'Mittanauha'] }
      ]
    },
    {
      id: 'nr-3',
      title: 'Kulttuuria ja kädentaitoja',
      groups: [
        { title: 'Suomalaisia säveltäjiä', words: ['Sibelius', 'Merikanto', 'Kuula', 'Madetoja'] },
        { title: 'Puusepän työkaluja', words: ['Höylä', 'Taltta', 'Saha', 'Vasara'] },
        { title: 'Järvikaloja', words: ['Ahven', 'Kuha', 'Hauki', 'Muikku'] },
        { title: 'Sanomalehden osastoja', words: ['Pääkirjoitus', 'Kotimaa', 'Kulttuuri', 'Urheilu'] }
      ]
    },
    {
      id: 'nr-4',
      title: 'Matkalla ja puutarhassa',
      groups: [
        { title: 'Kevään ensimmäisiä kukkia', words: ['Sinivuokko', 'Valkovuokko', 'Leskenlehti', 'Kielo'] },
        { title: 'Rautatieaseman sanastoa', words: ['Laituri', 'Konduktööri', 'Aikataulu', 'Vaunu'] },
        { title: 'Suomalaisia perinneruokia', words: ['Karjalanpaisti', 'Kalakukko', 'Hernekeitto', 'Lohikeitto'] },
        { title: 'Sääilmiöitä', words: ['Räntä', 'Pouta', 'Halla', 'Usva'] }
      ]
    },
    {
      id: 'nr-5',
      title: 'Sanoja ja merkityksiä',
      groups: [
        { title: 'Kodin tekstiilejä', words: ['Ryijy', 'Räsymatto', 'Päiväpeite', 'Pöytäliina'] },
        { title: 'Mausteita', words: ['Kardemumma', 'Kaneli', 'Neilikka', 'Inkivääri'] },
        { title: 'Muuttolintuja', words: ['Pääskynen', 'Kurki', 'Peippo', 'Kottarainen'] },
        { title: 'Kirjan osia', words: ['Esipuhe', 'Sisällysluettelo', 'Luku', 'Hakemisto'] }
      ]
    },
    {
      id: 'nr-6',
      title: 'Suomi tutuksi',
      groups: [
        { title: 'Suomen suuria järviä', words: ['Saimaa', 'Päijänne', 'Inarijärvi', 'Oulujärvi'] },
        { title: 'Soittimia', words: ['Kantele', 'Haitari', 'Viulu', 'Klarinetti'] },
        { title: 'Juureksia', words: ['Porkkana', 'Lanttu', 'Punajuuri', 'Nauris'] },
        { title: 'Ajan yksiköitä', words: ['Vuosikymmen', 'Vuosisata', 'Neljännesvuosi', 'Vuorokausi'] }
      ]
    }
  ];

  const PROVERBS_RIDDLES = [
    {
      id: 'sa-1',
      kind: 'Sananlasku',
      prompt: 'Täydennä tuttu sananlasku: "Ei oppi ojaan kaada, eikä tieto..."',
      options: ['tieltä työnnä', 'mieltä paina', 'päätä särje', 'kotiin kanna'],
      correctIndex: 0,
      hint: 'Loppuosa liittyy matkantekoon ja tiellä pysymiseen.',
      explanation: '"Ei oppi ojaan kaada, eikä tieto tieltä työnnä" muistuttaa, ettei uuden oppimisesta ole haittaa.'
    },
    {
      id: 'sa-2',
      kind: 'Arvoitus',
      prompt: 'Kansanarvoitus: "Menee veteen eikä kastu, kulkee metsässä eikä oksat tartu." Mikä se on?',
      options: ['Auringonsäde', 'Varjo', 'Tuuli', 'Kaiku'],
      correctIndex: 1,
      hint: 'Se seuraa kulkijaa kirkkaana päivänä aivan hiljaa.',
      explanation: 'Perinteinen vastaus on varjo — se liikkuu veden ja metsän yli kastumatta ja tarttumatta.'
    },
    {
      id: 'sa-3',
      kind: 'Sananlasku',
      prompt: 'Täydennä sananlasku: "Hiljaa hyvä tulee..."',
      options: ['ajatellen aivan kaunis', 'kiireellä kuluu päivä', 'maltti on valttia', 'vaan ei viivytellen'],
      correctIndex: 0,
      hint: 'Jatko kuvaa harkitsemisen merkitystä.',
      explanation: 'Koko sananlasku kuuluu perinteisesti: "Hiljaa hyvä tulee, ajatellen aivan kaunis."'
    },
    {
      id: 'sa-4',
      kind: 'Arvoitus',
      prompt: 'Arvoitus: "Sillä on neljä jalkaa aamulla, kaksi päivällä ja kolme illalla." Mikä on kyseessä?',
      options: ['Ihminen', 'Pöytä', 'Vuodenaika', 'Kello'],
      correctIndex: 0,
      hint: 'Kyse on vanhasta sfinksin arvoituksesta, jossa vuorokausi kuvaa elämänkaarta.',
      explanation: 'Ihminen konttaa pienenä, kävelee kahdella jalalla aikuisena ja käyttää vanhana usein keppiä.'
    },
    {
      id: 'sa-5',
      kind: 'Sananlasku',
      prompt: 'Täydennä sananlasku: "Joka vanhoja muistelee, sitä..."',
      options: ['tikulla silmään', 'kivellä kenkään', 'kepillä selkään', 'sanalla vastaan'],
      correctIndex: 0,
      hint: 'Hyvin tunnettu, hieman leikkisä varoitus vanhojen kaunojen kaivelusta.',
      explanation: '"Joka vanhoja muistelee, sitä tikulla silmään" kehottaa jättämään vanhat riidat taakse.'
    },
    {
      id: 'sa-6',
      kind: 'Arvoitus',
      prompt: 'Kansanarvoitus: "Talo täynnä ruokaa, ei ovea eikä ikkunaa." Mikä se on?',
      options: ['Kananmuna', 'Pähkinä', 'Peruna', 'Sieni'],
      correctIndex: 0,
      hint: 'Löytyy kanalasta ja aamiaispöydästä.',
      explanation: 'Kananmuna on vanha suomalainen arvoitus — kuoren sisällä on ravintoa ilman yhtäkään aukkoa.'
    },
    {
      id: 'sa-7',
      kind: 'Sananlasku',
      prompt: 'Täydennä sananlasku: "Minkä nuorena oppii, sen..."',
      options: ['vanhana taitaa', 'aikuisena muistaa', 'kerran unohtaa', 'myöhemmin huomaa'],
      correctIndex: 0,
      hint: 'Viimeinen sana tarkoittaa osaamista.',
      explanation: '"Minkä nuorena oppii, sen vanhana taitaa" kuvaa syvään juurtuneita taitoja.'
    },
    {
      id: 'sa-8',
      kind: 'Arvoitus',
      prompt: 'Arvoitus: "Mitä enemmän siitä otat pois, sitä suuremmaksi se kasvaa." Mikä se on?',
      options: ['Kuoppa', 'Velka', 'Salaisuus', 'Aika'],
      correctIndex: 0,
      hint: 'Ajattele lapiota ja maata.',
      explanation: 'Kun kuopasta kaivaa maata pois, kuoppa suurenee.'
    }
  ];

  const ORDER_PUZZLES = [
    {
      id: 'jl-1',
      title: 'Suomen kaupungit etelästä pohjoiseen',
      instruction: 'Järjestä kaupungit eteläisimmästä pohjoisimpaan (1 = eteläisin).',
      hint: 'Hanko on Manner-Suomen eteläisin kaupunki ja Rovaniemi napapiirillä.',
      items: [
        { id: 'hanko', label: 'Hanko', note: '59°50′ N' },
        { id: 'tampere', label: 'Tampere', note: '61°30′ N' },
        { id: 'jyvaskyla', label: 'Jyväskylä', note: '62°14′ N' },
        { id: 'oulu', label: 'Oulu', note: '65°01′ N' },
        { id: 'rovaniemi', label: 'Rovaniemi', note: '66°30′ N' }
      ]
    },
    {
      id: 'jl-2',
      title: 'Suomen lähihistorian merkkipaaluja',
      instruction: 'Järjestä tapahtumat vanhimmasta uusimpaan (1 = vanhin).',
      hint: 'Olympialaiset olivat 1952 ja markka vaihtui euroon 2002.',
      items: [
        { id: 'oly', label: 'Helsingin olympialaiset', note: '1952' },
        { id: 'tv', label: 'Yleisradion televisiolähetykset alkavat', note: '1958' },
        { id: 'peruskoulu', label: 'Peruskoulu-uudistus alkaa Lapista', note: '1972' },
        { id: 'eu', label: 'Suomi liittyy Euroopan unioniin', note: '1995' },
        { id: 'euro', label: 'Eurokäteinen otetaan käyttöön', note: '2002' }
      ]
    },
    {
      id: 'jl-3',
      title: 'Suomen presidenttejä virkakausien järjestyksessä',
      instruction: 'Järjestä presidentit varhaisimmasta uusimpaan (1 = varhaisin).',
      hint: 'Paasikivi edelsi Kekkosta ja Ahtisaari Halosta.',
      items: [
        { id: 'paasikivi', label: 'J. K. Paasikivi', note: '1946–1956' },
        { id: 'kekkonen', label: 'Urho Kekkonen', note: '1956–1982' },
        { id: 'koivisto', label: 'Mauno Koivisto', note: '1982–1994' },
        { id: 'ahtisaari', label: 'Martti Ahtisaari', note: '1994–2000' },
        { id: 'halonen', label: 'Tarja Halonen', note: '2000–2012' }
      ]
    },
    {
      id: 'jl-4',
      title: 'Kevään ja kesän kukinta Suomessa',
      instruction: 'Järjestä luonnonilmiöt vuodenkierron mukaan varhaisimmasta myöhäisimpään.',
      hint: 'Leskenlehti ilmestyy jo sulaville pientareille, puolukka kypsyy loppukesällä.',
      items: [
        { id: 'leskenlehti', label: 'Leskenlehti kukkii pientareella', note: 'Huhtikuu' },
        { id: 'koivu', label: 'Koivut puhkeavat hiirenkorvalle', note: 'Toukokuu' },
        { id: 'juhannusruusu', label: 'Juhannusruusu kukkii', note: 'Kesäkuu' },
        { id: 'mustikka', label: 'Mustikat kypsyvät metsässä', note: 'Heinäkuu' },
        { id: 'puolukka', label: 'Puolukat kypsyvät kankailla', note: 'Elokuu–syyskuu' }
      ]
    },
    {
      id: 'jl-5',
      title: 'Kirjeen matka ennen sähköpostia',
      instruction: 'Järjestä vaiheet loogiseen tapahtumajärjestykseen alusta loppuun.',
      hint: 'Kuoreen kirjoitetaan osoite ennen postilaatikkoon viemistä.',
      items: [
        { id: 'kirjoitus', label: 'Kirje kirjoitetaan paperille ja taitellaan kuoreen', note: 'Vaihe 1' },
        { id: 'merkki', label: 'Kuoreen kirjoitetaan osoite ja liimataan postimerkki', note: 'Vaihe 2' },
        { id: 'laatikko', label: 'Kirje pudotetaan keltaiseen kirjelaatikkoon', note: 'Vaihe 3' },
        { id: 'lajittelu', label: 'Posti leimaa ja lajittelee kirjeen paikkakunnan mukaan', note: 'Vaihe 4' },
        { id: 'jakelu', label: 'Postinjakaja tuo kirjeen vastaanottajan laatikkoon', note: 'Vaihe 5' }
      ]
    },
    {
      id: 'jl-6',
      title: 'Mittayksiköt pienimmästä suurimpaan',
      instruction: 'Järjestä pituuden yksiköt lyhimmästä pisimpään (1 = lyhin).',
      hint: 'Tuumassa on noin 2,54 senttimetriä ja meripeninkulmassa 1 852 metriä.',
      items: [
        { id: 'mm', label: 'Millimetri', note: '0,001 m' },
        { id: 'tuuma', label: 'Tuuma', note: '2,54 cm' },
        { id: 'jalka', label: 'Jalka', note: '30,48 cm' },
        { id: 'metri', label: 'Metri', note: '1 m' },
        { id: 'mpk', label: 'Meripeninkulma', note: '1 852 m' }
      ]
    }
  ];

  const DRAWING_PROMPTS = [
    'Kahvikuppi ikkunalaudalla',
    'Kesämökin laituri ja tyyni järvi',
    'Vanha puutalo ja pihakoivu',
    'Avoin kirja ja silmälasit pöydällä',
    'Kynttilänjalka ja liekki',
    'Sateenvarjo tuulisena syyspäivänä',
    'Polkupyörä nojaamassa aitaan',
    'Omenakori puutarhapöydällä',
    'Soutuvene rannassa',
    'Lintulauta talvipäivänä',
    'Pieni silta puron yli',
    'Kukkaruukku ja pelargonia',
    'Takkavalkea ja halot',
    'Majakka kallioluodolla',
    'Vanha herätyskello',
    'Metsäpolku ja kiviä',
    'Lämpimät villasukat',
    'Teepannu ja kaksi kuppia',
    'Purjevene horisontissa',
    'Pihakeinu puiden alla'
  ];

  const STARTER_SHAPES = [
    {
      id: 'kaari',
      title: 'Kaareva viiva',
      hint: 'Jatka kaarta esimerkiksi sillaksi, sateenkaareksi, kukkulaksi tai kupin reunaksi.',
      draw: function (ctx, w, h) {
        ctx.save();
        ctx.strokeStyle = '#6c7570';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.62);
        ctx.quadraticCurveTo(w * 0.5, h * 0.22, w * 0.78, h * 0.62);
        ctx.stroke();
        ctx.restore();
      }
    },
    {
      id: 'ympyra',
      title: 'Kaksi sisäkkäistä ympyrää',
      hint: 'Muodosta niistä vaikkapa kello, kukka, kahvikuppi ylhäältä tai pyörä.',
      draw: function (ctx, w, h) {
        ctx.save();
        ctx.strokeStyle = '#6c7570';
        ctx.lineWidth = 2.5;
        const r = Math.min(w, h) * 0.2;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, r * 0.45, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    },
    {
      id: 'kolmio',
      title: 'Katto tai purje',
      hint: 'Kolmio voi muuttua taloksi, kuuseksi, purjeveneeksi tai vuoren huipuksi.',
      draw: function (ctx, w, h) {
        ctx.save();
        ctx.strokeStyle = '#6c7570';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.3, h * 0.66);
        ctx.lineTo(w * 0.7, h * 0.66);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }
    },
    {
      id: 'aalto',
      title: 'Aaltoileva linja',
      hint: 'Voit piirtää sen ylle tai alle maiseman, veneen, pilviä tai pienen polun.',
      draw: function (ctx, w, h) {
        ctx.save();
        ctx.strokeStyle = '#6c7570';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.56);
        ctx.bezierCurveTo(w * 0.3, h * 0.4, w * 0.45, h * 0.72, w * 0.6, h * 0.54);
        ctx.bezierCurveTo(w * 0.72, h * 0.4, w * 0.8, h * 0.62, w * 0.88, h * 0.52);
        ctx.stroke();
        ctx.restore();
      }
    },
    {
      id: 'nelio',
      title: 'Ikkunakehys',
      hint: 'Piirrä mitä ikkunasta näkyy — tai tee kehyksestä taulu tai postimerkki.',
      draw: function (ctx, w, h) {
        ctx.save();
        ctx.strokeStyle = '#6c7570';
        ctx.lineWidth = 2.5;
        const size = Math.min(w, h) * 0.44;
        const x = (w - size) / 2;
        const y = (h - size) / 2;
        ctx.strokeRect(x, y, size, size);
        ctx.beginPath();
        ctx.moveTo(x + size / 2, y);
        ctx.lineTo(x + size / 2, y + size);
        ctx.moveTo(x, y + size / 2);
        ctx.lineTo(x + size, y + size / 2);
        ctx.stroke();
        ctx.restore();
      }
    },
    {
      id: 'spiraali',
      title: 'Kevyt spiraali',
      hint: 'Jatka spiraalia etanaksi, kanelipullaksi, aalloksi tai kukaksi.',
      draw: function (ctx, w, h) {
        ctx.save();
        ctx.strokeStyle = '#6c7570';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        const cx = w * 0.5;
        const cy = h * 0.5;
        for (let t = 0; t < 18; t += 0.15) {
          const r = 4 * t;
          const x = cx + Math.cos(t) * r;
          const y = cy + Math.sin(t) * r;
          if (t === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      }
    }
  ];

  const MEMORY_PATTERNS = [
    {
      id: 'mp-1',
      title: 'Talo ja kaksi kuusta',
      svg: '<svg viewBox="0 0 240 120" width="240" height="120"><line x1="20" y1="100" x2="220" y2="100" stroke="#1f2321" stroke-width="2"/><rect x="85" y="58" width="56" height="42" fill="none" stroke="#1f2321" stroke-width="2"/><polygon points="78,58 113,26 148,58" fill="none" stroke="#1f2321" stroke-width="2"/><rect x="106" y="76" width="14" height="24" fill="none" stroke="#1f2321" stroke-width="2"/><polygon points="48,100 58,52 68,100" fill="none" stroke="#1f2321" stroke-width="2"/><polygon points="172,100 184,46 196,100" fill="none" stroke="#1f2321" stroke-width="2"/><circle cx="195" cy="24" r="10" fill="none" stroke="#1f2321" stroke-width="2"/></svg>'
    },
    {
      id: 'mp-2',
      title: 'Purjevene aalloilla',
      svg: '<svg viewBox="0 0 240 120" width="240" height="120"><path d="M20 96 Q45 86 70 96 T120 96 T170 96 T220 96" fill="none" stroke="#1f2321" stroke-width="2"/><path d="M68 86 L172 86 L156 100 L84 100 Z" fill="none" stroke="#1f2321" stroke-width="2"/><line x1="120" y1="86" x2="120" y2="20" stroke="#1f2321" stroke-width="2"/><polygon points="120,24 120,78 164,78" fill="none" stroke="#1f2321" stroke-width="2"/><polygon points="116,34 116,78 86,78" fill="none" stroke="#1f2321" stroke-width="2"/></svg>'
    },
    {
      id: 'mp-3',
      title: 'Kahvikuppi ja höyry',
      svg: '<svg viewBox="0 0 240 120" width="240" height="120"><line x1="58" y1="98" x2="182" y2="98" stroke="#1f2321" stroke-width="2"/><path d="M78 52 L150 52 L142 94 L86 94 Z" fill="none" stroke="#1f2321" stroke-width="2"/><path d="M150 60 C172 60, 172 84, 146 84" fill="none" stroke="#1f2321" stroke-width="2"/><path d="M98 42 Q92 30 100 20" fill="none" stroke="#1f2321" stroke-width="2"/><path d="M116 42 Q110 30 118 20" fill="none" stroke="#1f2321" stroke-width="2"/><path d="M134 42 Q128 30 136 20" fill="none" stroke="#1f2321" stroke-width="2"/></svg>'
    },
    {
      id: 'mp-4',
      title: 'Kolme geometrista muotoa',
      svg: '<svg viewBox="0 0 240 120" width="240" height="120"><circle cx="62" cy="62" r="28" fill="none" stroke="#1f2321" stroke-width="2"/><line x1="34" y1="62" x2="90" y2="62" stroke="#1f2321" stroke-width="2"/><rect x="104" y="34" width="44" height="56" fill="none" stroke="#1f2321" stroke-width="2"/><line x1="104" y1="34" x2="148" y2="90" stroke="#1f2321" stroke-width="2"/><polygon points="164,90 192,32 218,90" fill="none" stroke="#1f2321" stroke-width="2"/></svg>'
    },
    {
      id: 'mp-5',
      title: 'Kukka maljakossa',
      svg: '<svg viewBox="0 0 240 120" width="240" height="120"><path d="M98 104 L142 104 L134 68 L106 68 Z" fill="none" stroke="#1f2321" stroke-width="2"/><line x1="120" y1="68" x2="120" y2="34" stroke="#1f2321" stroke-width="2"/><circle cx="120" cy="28" r="8" fill="none" stroke="#1f2321" stroke-width="2"/><circle cx="120" cy="14" r="6" fill="none" stroke="#1f2321" stroke-width="2"/><circle cx="134" cy="28" r="6" fill="none" stroke="#1f2321" stroke-width="2"/><circle cx="106" cy="28" r="6" fill="none" stroke="#1f2321" stroke-width="2"/><path d="M120 56 Q100 48 96 58 Q106 64 120 56" fill="none" stroke="#1f2321" stroke-width="2"/></svg>'
    },
    {
      id: 'mp-6',
      title: 'Kello ja viisarit',
      svg: '<svg viewBox="0 0 240 120" width="240" height="120"><circle cx="120" cy="60" r="42" fill="none" stroke="#1f2321" stroke-width="2"/><line x1="120" y1="22" x2="120" y2="30" stroke="#1f2321" stroke-width="2"/><line x1="120" y1="90" x2="120" y2="98" stroke="#1f2321" stroke-width="2"/><line x1="82" y1="60" x2="90" y2="60" stroke="#1f2321" stroke-width="2"/><line x1="150" y1="60" x2="158" y2="60" stroke="#1f2321" stroke-width="2"/><line x1="120" y1="60" x2="120" y2="36" stroke="#1f2321" stroke-width="2.5"/><line x1="120" y1="60" x2="142" y2="68" stroke="#1f2321" stroke-width="2.5"/></svg>'
    }
  ];

  const NON_DOMINANT_PROMPTS = [
    'Piirrä heikommalla kädellä yksinkertainen kahvikuppi.',
    'Piirrä heikommalla kädellä kolme erikokoista puuta vierekkäin.',
    'Kirjoita heikommalla kädellä oma etunimesi ja piirrä sen ympärille kehys.',
    'Piirrä heikommalla kädellä pieni mökki, savupiippu ja polku.',
    'Piirrä heikommalla kädellä silmälasit tai rannekello.',
    'Piirrä heikommalla kädellä viisi kukan terälehteä ja varsi.',
    'Piirrä heikommalla kädellä omena ja päärynä vierekkäin.',
    'Piirrä heikommalla kädellä kissa tai lintu muutamalla viivalla.'
  ];

  const CONVERSATION_PACKS = {
    muistot: {
      title: 'Muistot',
      desc: 'Elämän varrelta mieleen jääneitä hetkiä ja paikkoja.',
      cards: [
        { q: 'Mikä lapsuuden tai nuoruuden kesäpäivä on jäänyt erityisen kirkkaasti mieleesi?', followup: 'Kysy jatkoksi: keitä muita oli paikalla ja mikä tuoksu tai ääni hetkestä muistuu?' },
        { q: 'Mikä oli ensimmäinen oma hankintasi, josta olit aidosti ylpeä?', followup: 'Kysy jatkoksi: miten olit säästänyt siihen ja kuinka kauan se pysyi käytössä?' },
        { q: 'Kuka opettaja, naapuri tai sukulainen jätti sinuun pysyvän jäljen?', followup: 'Kysy jatkoksi: minkä yksittäisen neuvon tai tavan muistat häneltä edelleen?' },
        { q: 'Millainen oli tavallinen sunnuntai kodissasi parikymmentä vuotta sitten?', followup: 'Kysy jatkoksi: kaipaatko jotakin siitä rytmistä nykyiseen arkeen?' },
        { q: 'Mikä matka on jäänyt mieleen siksi, ettei kaikki mennyt suunnitelman mukaan?', followup: 'Kysy jatkoksi: milloin tapahtunut alkoi naurattaa harmituksen sijaan?' },
        { q: 'Mikä entinen työpaikka tai työyhteisö on jäänyt lämpimimmin mieleen?', followup: 'Kysy jatkoksi: mikä teki arjesta siellä toimivaa?' },
        { q: 'Minkä ruoan maku vie sinut heti takaisin johonkin tiettyyn elämänvaiheeseen?', followup: 'Kysy jatkoksi: oletko kokeillut valmistaa sitä itse myöhemmin?' },
        { q: 'Mikä musiikkikappale tai radio-ohjelma tuo elävästi mieleen tietyn vuosikymmenen?', followup: 'Kysy jatkoksi: missä yleensä kuuntelit sitä?' }
      ]
    },
    mielipiteet: {
      title: 'Mielipiteet',
      desc: 'Rauhallista ajatustenvaihtoa arjesta, ajasta ja maailman menosta.',
      cards: [
        { q: 'Mikä viime vuosikymmenten keksintö on aidosti helpottanut arkea eniten — ja mikä olisi saanut jäädä keksimättä?', followup: 'Kysy jatkoksi: miten arki sujui ennen sitä?' },
        { q: 'Onko jokin vanha tapa tai kohteliaisuussääntö, jonka toivoisit palaavan yleisemmäksi?', followup: 'Kysy jatkoksi: missä tilanteessa huomaat sen puuttumisen selvimmin?' },
        { q: 'Kumpi sinulle merkitsee enemmän: tuttu, luotettava rutiini vai pieni vaihtelu viikossa?', followup: 'Kysy jatkoksi: mikä pieni vaihtelu piristää päivääsi parhaiten?' },
        { q: 'Mitä hyvä naapuruus tarkoittaa sinulle käytännössä?', followup: 'Kysy jatkoksi: milloin naapurista on ollut sinulle erityisen paljon iloa?' },
        { q: 'Miten uutisten seuraaminen on muuttunut elämäsi aikana?', followup: 'Kysy jatkoksi: mikä uutislähde tuntuu sinusta nykyään luotettavimmalta?' },
        { q: 'Mikä vuodenaika Suomessa on mielestäsi aliarvostetuin?', followup: 'Kysy jatkoksi: mikä yksittäinen hetki siinä vuodenajassa on parasta?' },
        { q: 'Mitä taitoa arvostat toisessa ihmisessä yhä enemmän iän myötä?', followup: 'Kysy jatkoksi: kenellä läheiselläsi on juuri tämä taito?' },
        { q: 'Millainen on hyvä viikonloppu ilman kiirettä?', followup: 'Kysy jatkoksi: mikä asia pilaa viikonlopun tunnelman nopeimmin?' }
      ]
    },
    opeta: {
      title: 'Opeta minulle jotain',
      desc: 'Jaetaan käytännön taitoja, niksejä ja kokemuksen tuomaa osaamista.',
      cards: [
        { q: 'Mikä on sellainen arjen niksi tai kädentaito, jonka osaat hyvin ja voisit neuvoa viidessä minuutissa?', followup: 'Kysy jatkoksi: keneltä itse opit sen ja mikä on yleisin virhe aloittelijalla?' },
        { q: 'Miten valitset hyvän raaka-aineen kaupassa — esimerkiksi kalan, juurekset tai kahvin?', followup: 'Kysy jatkoksi: mistä huomaat heti, että laatu on kohdallaan?' },
        { q: 'Mikä on paras neuvosi puutarhan, huonekasvien tai pihan hoitoon?', followup: 'Kysy jatkoksi: minkä kasvin kanssa olet itse oppinut kantapään kautta?' },
        { q: 'Miten korjaat tai huollat jotakin tavaraa niin, että se kestää vuosia pidempään?', followup: 'Kysy jatkoksi: mikä on vanhin edelleen käytössä oleva esineesi?' },
        { q: 'Miten rauhoitat mielesi tai saat unen päästä kiinni, jos ajatukset pyörivät illalla?', followup: 'Kysy jatkoksi: milloin huomasit tämän keinon toimivan parhaiten?' },
        { q: 'Mikä vanha sanonta tai sääennustuksen merkki luonnossa on osoittautunut yllättävän paikkansapitäväksi?', followup: 'Kysy jatkoksi: oletko testannut sitä viime aikoina?' },
        { q: 'Mikä ruokalaji on sinun varma bravuuri — mikä on sen tärkein yksityiskohta?', followup: 'Kysy jatkoksi: muuttuuko resepti koskaan, vai pysyykö se aina samana?' },
        { q: 'Miten suunnittelet onnistuneen päiväretken tai vierailun?', followup: 'Kysy jatkoksi: mikä yksi asia on hyvä muistaa aina ottaa mukaan?' }
      ]
    },
    suositukset: {
      title: 'Suositukset',
      desc: 'Kirjoja, ohjelmia, paikkoja ja pieniä arjen iloja jaettavaksi.',
      cards: [
        { q: 'Mikä kirja on jäänyt mieleesi niin, että suosittelisit sitä ystävälle empimättä?', followup: 'Kysy jatkoksi: mikä kirjassa erityisesti teki vaikutuksen — kieli, henkilöt vai aihe?' },
        { q: 'Minkä kotimaisen paikan tai maiseman jokaisen kannattaisi nähdä kerran elämässään?', followup: 'Kysy jatkoksi: mihin vuodenaikaan siellä kannattaa käydä?' },
        { q: 'Onko jokin televisiosarja, dokumentti tai radio-ohjelma tehnyt sinuun viime aikoina vaikutuksen?', followup: 'Kysy jatkoksi: mistä sen löytää ja miksi se jäi mieleen?' },
        { q: 'Mikä kahvila, tori tai lounaspaikka on ollut sinulle mieluisa pysähdyspaikka?', followup: 'Kysy jatkoksi: mitä siellä kannattaa tilata?' },
        { q: 'Mikä arkinen esine kotona on osoittautunut hintaansa arvokkaammaksi?', followup: 'Kysy jatkoksi: kuinka kauan se on ollut käytössä?' },
        { q: 'Minkä kävelyreitin tai ulkoilupaikan tunnelmasta pidät eniten?', followup: 'Kysy jatkoksi: mihin aikaan päivästä reitti on parhaimmillaan?' },
        { q: 'Mikä elokuva kestää mielestäsi useammankin katselukerran?', followup: 'Kysy jatkoksi: huomaatko siinä eri asioita nyt kuin ensi kerralla?' },
        { q: 'Mikä pieni arjen tapa on tuonut sinulle viime aikoina eniten hyvää mieltä?', followup: 'Kysy jatkoksi: miten sait sen osaksi tavallista päivää?' }
      ]
    }
  };

  const RANDOM_CARDS = [
    'Ensimmäinen oma polkupyörä',
    'Tuoksu, joka tuo mieleen lapsuuden',
    'Taito, josta olet ollut ylpeä',
    'Koulumatka syysaamuna',
    'Paras saunailta, jonka muistat',
    'Vanha valokuva, joka naurattaa',
    'Esine, josta et raaski luopua',
    'Sunnuntaiaamun äänet kotona',
    'Ystävällinen teko tuntemattomalta',
    'Ensimmäinen palkka ja mihin se meni',
    'Sää, joka jäi pysyvästi mieleen',
    'Paikka, jossa ajatukset selkenevät',
    'Maku, jota kaipaat lapsuudesta',
    'Kirja, jonka luit yhdeltä istumalta',
    'Käsityö tai korjaus, joka onnistui',
    'Naapuri, jota muistelet lämmöllä',
    'Junamatka tai bussimatka, joka jäi mieleen',
    'Kevään ensimmäinen merkki pihalla',
    'Keskustelu, joka muutti näkökulmaasi',
    'Laulu, jonka sanat muistat yhä ulkoa',
    'Pieni kommellus, jolle voi nyt hymyillä',
    'Aamu, jolloin ei ollut kiire mihinkään',
    'Lempipaikkasi kotikunnassasi',
    'Neuvo, joka osoittautui vuosien päästä oikeaksi',
    'Metsäretki ja eväät',
    'Ensimmäinen kerta, kun opit uimaan tai ajamaan',
    'Talvi-ilta sähkökatkon aikaan',
    'Kukka tai puu, jolla on sinulle tarina',
    'Tapahtuma, jota koko kylä tai suku muisteli pitkään',
    'Asia, josta olet kiitollinen juuri tällä viikolla'
  ];

  const CAT_QUOTES = [
    '"Aika, joka on vietetty kissan seurassa, ei ole koskaan hukkaan heitettyä." — Colette',
    '"Kissa ei kiirehdi, mutta se on aina juuri siellä missä haluaa olla."',
    '"Pienikin kehräys rauhoittaa huoneen paremmin kuin pitkä puhe."',
    '"Hyvä lukutuoli, kuppi kahvia ja ikkunalaudalla torkkuva kissa — siinä on viikonlopun perusta."',
    '"Kissa opettaa arvokkaan taidon: keskity yhteen asiaan kerrallaan ja lepää välissä kunnolla."'
  ];

  L.Data = {
    TOPICS,
    RESULT_TOPICS,
    CONNECTIONS_PUZZLES,
    PROVERBS_RIDDLES,
    ORDER_PUZZLES,
    DRAWING_PROMPTS,
    STARTER_SHAPES,
    MEMORY_PATTERNS,
    NON_DOMINANT_PROMPTS,
    CONVERSATION_PACKS,
    RANDOM_CARDS,
    CAT_QUOTES
  };
})();
