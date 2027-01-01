const KIELI_PUUTTUVAT = [
  { sana: "SAUNA", i: 2, vaarat: ["O", "I", "E"] },
  { sana: "KAHVI", i: 3, vaarat: ["W", "F", "P"] },
  { sana: "LEHMÄ", i: 3, vaarat: ["N", "K", "T"] },
  { sana: "METSÄ", i: 2, vaarat: ["K", "P", "L"] },
  { sana: "JÄRVI", i: 3, vaarat: ["W", "F", "K"] },
  { sana: "TALVI", i: 3, vaarat: ["K", "P", "M"] },
  { sana: "LEIPÄ", i: 2, vaarat: ["U", "A", "O"] },
  { sana: "MAITO", i: 2, vaarat: ["K", "N", "L"] },
  { sana: "KUUSI", i: 1, vaarat: ["O", "A", "I"] },
  { sana: "KOIVU", i: 2, vaarat: ["E", "A", "Y"] },
  { sana: "PELTO", i: 2, vaarat: ["K", "N", "R"] },
  { sana: "NAVETTA", i: 2, vaarat: ["K", "P", "M"] },
  { sana: "HEVONEN", i: 2, vaarat: ["K", "P", "T"] },
  { sana: "PERUNA", i: 2, vaarat: ["K", "T", "L"] },
  { sana: "AURINKO", i: 3, vaarat: ["A", "E", "O"] },
  { sana: "TRAKTORI", i: 4, vaarat: ["D", "P", "G"] },
  { sana: "MANSIKKA", i: 3, vaarat: ["K", "T", "P"] },
  { sana: "MUSTIKKA", i: 3, vaarat: ["P", "R", "N"] },
  { sana: "PUOLUKKA", i: 3, vaarat: ["R", "N", "S"] },
  { sana: "VADELMA", i: 2, vaarat: ["K", "P", "S"] },
  { sana: "PORKKANA", i: 2, vaarat: ["L", "N", "M"] },
  { sana: "TOMAATTI", i: 2, vaarat: ["N", "L", "R"] },
  { sana: "KURKKU", i: 2, vaarat: ["L", "N", "S"] },
  { sana: "SIPULI", i: 2, vaarat: ["K", "T", "M"] },
  { sana: "KAURA", i: 2, vaarat: ["E", "I", "O"] },
  { sana: "RUISLEIPÄ", i: 4, vaarat: ["K", "P", "M"] },
  { sana: "PIIRAKKA", i: 3, vaarat: ["L", "N", "M"] },
  { sana: "PULLA", i: 2, vaarat: ["R", "N", "S"] },
  { sana: "JUUSTO", i: 3, vaarat: ["K", "P", "R"] },
  { sana: "KERMA", i: 2, vaarat: ["L", "N", "T"] },
  { sana: "LAMMAS", i: 2, vaarat: ["N", "K", "T"] },
  { sana: "PORO", i: 2, vaarat: ["L", "K", "M"] },
  { sana: "KARHU", i: 2, vaarat: ["L", "N", "P"] },
  { sana: "ORAVA", i: 2, vaarat: ["L", "N", "K"] },
  { sana: "JOUTSEN", i: 3, vaarat: ["K", "P", "M"] },
  { sana: "PÄÄSKY", i: 3, vaarat: ["K", "T", "M"] },
  { sana: "HARAKKA", i: 2, vaarat: ["L", "N", "M"] },
  { sana: "VARPUNEN", i: 2, vaarat: ["L", "N", "K"] },
  { sana: "KEVÄT", i: 2, vaarat: ["K", "P", "M"] },
  { sana: "SYKSY", i: 2, vaarat: ["P", "T", "L"] },
  { sana: "PAKKANEN", i: 3, vaarat: ["P", "T", "L"] },
  { sana: "MYRSKY", i: 2, vaarat: ["L", "N", "P"] },
  { sana: "UKKONEN", i: 2, vaarat: ["P", "T", "L"] },
  { sana: "PILVI", i: 2, vaarat: ["R", "N", "K"] },
  { sana: "TUULI", i: 2, vaarat: ["O", "A", "E"] },
  { sana: "MÖKKI", i: 2, vaarat: ["P", "T", "L"] },
  { sana: "LAITURI", i: 3, vaarat: ["K", "P", "M"] },
  { sana: "SOUTUVENE", i: 4, vaarat: ["O", "A", "I"] },
  { sana: "KIUAS", i: 2, vaarat: ["O", "E", "A"] },
  { sana: "VIHTA", i: 2, vaarat: ["K", "P", "M"] },
  { sana: "PUUTARHA", i: 3, vaarat: ["K", "P", "M"] },
  { sana: "KUKKA", i: 2, vaarat: ["P", "T", "L"] },
  { sana: "RUUSU", i: 2, vaarat: ["O", "A", "I"] },
  { sana: "VOIKUKKA", i: 3, vaarat: ["P", "T", "M"] },
  { sana: "NIITTY", i: 3, vaarat: ["K", "P", "L"] },
  { sana: "POLKU", i: 2, vaarat: ["R", "N", "M"] },
  { sana: "SILTA", i: 2, vaarat: ["R", "N", "K"] },
  { sana: "KAIVO", i: 2, vaarat: ["O", "E", "A"] },
  { sana: "KIRJA", i: 2, vaarat: ["L", "N", "M"] },
  { sana: "KYNTTILÄ", i: 3, vaarat: ["K", "P", "L"] }
];

const KIELI_ANAGRAMMIT = [
  { sana: "SAUNA", vaarat: ["NAULA", "SANA", "AURA"] },
  { sana: "KAHVI", vaarat: ["KIVI", "HAKA", "VAHI"] },
  { sana: "METSÄ", vaarat: ["MÄTÄS", "SETÄ", "TEMSÄ"] },
  { sana: "KOIRA", vaarat: ["KORJA", "RAKKI", "AIRO"] },
  { sana: "KISSA", vaarat: ["KASSI", "SAKSI", "ISÄ"] },
  { sana: "MAITO", vaarat: ["TAIMI", "MOITA", "AITO"] },
  { sana: "LEIPÄ", vaarat: ["PILEÄ", "PELÄ", "ELI"] },
  { sana: "KUUSI", vaarat: ["SUKU", "UISKU", "KISU"] },
  { sana: "LUMI", vaarat: ["ILMU", "MULI", "UIMA"] },
  { sana: "PELTO", vaarat: ["LOPET", "TELPO", "POLE"] },
  { sana: "JÄRVI", vaarat: ["VÄRJÄ", "RIVI", "JÄVI"] },
  { sana: "TALVI", vaarat: ["VILTA", "LAVI", "VALTI"] },
  { sana: "OMENA", vaarat: ["NOMEA", "EMONA", "MANO"] },
  { sana: "SUOMI", vaarat: ["MUOSI", "SOIMU", "IUMO"] },
  { sana: "KOIVU", vaarat: ["KIVU", "VOUKI", "UIVO"] },
  { sana: "MÄNTY", vaarat: ["MÄTYN", "TÄNY", "NÄMY"] },
  { sana: "KARHU", vaarat: ["KAHRU", "RUHKA", "HARU"] },
  { sana: "ORAVA", vaarat: ["ARVO", "ROVA", "VARAO"] },
  { sana: "LINTU", vaarat: ["NULTI", "TULIN", "LITU"] },
  { sana: "KALA", vaarat: ["LAKA", "KALI", "ALKA"] },
  { sana: "MÖKKI", vaarat: ["KÖMMI", "MÖKI", "KIKÖ"] },
  { sana: "PULLA", vaarat: ["LUPPA", "PALU", "LULA"] },
  { sana: "KERMA", vaarat: ["MERKA", "KAME", "RAME"] },
  { sana: "KAURA", vaarat: ["KARA", "RAUKA", "ARUA"] },
  { sana: "SILTA", vaarat: ["TILA", "LATIS", "SLITA"] },
  { sana: "POLKU", vaarat: ["KOPU", "LUPKO", "KOLPU"] },
  { sana: "KAIVO", vaarat: ["KOVA", "VAKIO", "AIVO"] },
  { sana: "PILVI", vaarat: ["VIPI", "LIVPI", "PIVI"] },
  { sana: "TUULI", vaarat: ["TULI", "LITU", "UILU"] },
  { sana: "KEVÄT", vaarat: ["KÄVE", "VÄTKÄ", "TEVÄ"] },
  { sana: "SYKSY", vaarat: ["KYSSY", "SYKY", "YKSY"] },
  { sana: "RUUSU", vaarat: ["SUURU", "URSU", "RUSU"] },
  { sana: "KUKKA", vaarat: ["KAKU", "UKKA", "KUKA"] },
  { sana: "KIRJA", vaarat: ["KARJA", "RIKA", "JARKI"] },
  { sana: "KUPPI", vaarat: ["PIKKU", "PUKI", "KIPU"] },
  { sana: "LAIVA", vaarat: ["VALIA", "ALVA", "VAILA"] },
  { sana: "RAUTA", vaarat: ["AURA", "TARUA", "URATA"] },
  { sana: "PYÖRÄ", vaarat: ["PÖYRÄ", "RÖYPÄ", "YPRÄ"] },
  { sana: "SOHVA", vaarat: ["HOVAS", "VAHSO", "SOVA"] },
  { sana: "PÖYTÄ", vaarat: ["TÖYPÄ", "PÄYTÖ", "ÖPTÄ"] },
  { sana: "TUOLI", vaarat: ["TULO", "LOUTI", "OULI"] },
  { sana: "LAMPPU", vaarat: ["PALMUP", "LUPPA", "PAPPU"] },
  { sana: "KELLO", vaarat: ["KOLE", "LOLKE", "LEKO"] },
  { sana: "MARJA", vaarat: ["MAJA", "RAJMA", "JARMA"] },
  { sana: "SIENI", vaarat: ["SEINI", "NIESI", "ISEN"] },
  { sana: "HEINÄ", vaarat: ["HÄINE", "NEIHÄ", "EIHÄ"] },
  { sana: "NIITTY", vaarat: ["TIINYT", "TYNTII", "TYYNI"] },
  { sana: "KIUAS", vaarat: ["KASI", "SUKIA", "AUSKI"] },
  { sana: "VIHTA", vaarat: ["VATI", "TAHVI", "HIVAT"] },
  { sana: "LAHJA", vaarat: ["HALJA", "LAHA", "JAHLA"] }
];

const KIELI_VASTAKOHDAT = [
  { sana: "iso", oikea: "pieni", vaarat: ["suuri", "leveä", "paksu"] },
  { sana: "kuuma", oikea: "kylmä", vaarat: ["lämmin", "tulinen", "kirkas"] },
  { sana: "pitkä", oikea: "lyhyt", vaarat: ["kapea", "ohut", "matala"] },
  { sana: "vanha", oikea: "nuori", vaarat: ["uusi", "ikivanha", "harmaa"] },
  { sana: "nopea", oikea: "hidas", vaarat: ["vikkelä", "kiireinen", "tarkka"] },
  { sana: "märkä", oikea: "kuiva", vaarat: ["kostea", "sateinen", "lämmin"] },
  { sana: "kova", oikea: "pehmeä", vaarat: ["jyrkkä", "vahva", "tiukka"] },
  { sana: "raskas", oikea: "kevyt", vaarat: ["iso", "paksu", "tiivis"] },
  { sana: "täysi", oikea: "tyhjä", vaarat: ["runsas", "ahdas", "valmis"] },
  { sana: "aamu", oikea: "ilta", vaarat: ["päivä", "yö", "keskipäivä"] },
  { sana: "kesä", oikea: "talvi", vaarat: ["kevät", "syksy", "helle"] },
  { sana: "päivä", oikea: "yö", vaarat: ["aamu", "ilta", "viikko"] },
  { sana: "iloinen", oikea: "surullinen", vaarat: ["väsynyt", "rauhallinen", "hiljainen"] },
  { sana: "lähellä", oikea: "kaukana", vaarat: ["vieressä", "sisällä", "alhaalla"] },
  { sana: "alku", oikea: "loppu", vaarat: ["keski", "reuna", "pohja"] },
  { sana: "korkea", oikea: "matala", vaarat: ["kapea", "lyhyt", "ohut"] },
  { sana: "leveä", oikea: "kapea", vaarat: ["matala", "lyhyt", "pieni"] },
  { sana: "paksu", oikea: "ohut", vaarat: ["lyhyt", "kevyt", "kapea"] },
  { sana: "valoisa", oikea: "pimeä", vaarat: ["kirkas", "harmaa", "kolea"] },
  { sana: "puhdas", oikea: "likainen", vaarat: ["märkä", "vanha", "rikki"] },
  { sana: "uusi", oikea: "vanha", vaarat: ["pieni", "halpa", "lyhyt"] },
  { sana: "kallis", oikea: "halpa", vaarat: ["arvokas", "suuri", "raskas"] },
  { sana: "makea", oikea: "hapan", vaarat: ["lämmin", "kuiva", "pehmeä"] },
  { sana: "terävä", oikea: "tylsä", vaarat: ["lyhyt", "ohut", "kevyt"] },
  { sana: "sileä", oikea: "karhea", vaarat: ["kova", "kylmä", "märkä"] },
  { sana: "suora", oikea: "mutkainen", vaarat: ["pitkä", "kapea", "jyrkkä"] },
  { sana: "syvä", oikea: "matala", vaarat: ["leveä", "kapea", "kylmä"] },
  { sana: "hiljainen", oikea: "äänekäs", vaarat: ["nopea", "vilkas", "suuri"] },
  { sana: "rohkea", oikea: "arka", vaarat: ["hidas", "väsynyt", "hiljainen"] },
  { sana: "ahkera", oikea: "laiska", vaarat: ["hidas", "väsynyt", "rauhallinen"] },
  { sana: "rikas", oikea: "köyhä", vaarat: ["pieni", "halpa", "nuori"] },
  { sana: "terve", oikea: "sairas", vaarat: ["väsynyt", "vanha", "hidas"] },
  { sana: "hereillä", oikea: "unessa", vaarat: ["hiljaa", "kotona", "paikallaan"] },
  { sana: "auki", oikea: "kiinni", vaarat: ["sisällä", "ulkona", "poissa"] },
  { sana: "sisällä", oikea: "ulkona", vaarat: ["ylhäällä", "alhaalla", "vieressä"] },
  { sana: "ylhäällä", oikea: "alhaalla", vaarat: ["edessä", "takana", "kaukana"] },
  { sana: "edessä", oikea: "takana", vaarat: ["vieressä", "sisällä", "ylhäällä"] },
  { sana: "vasen", oikea: "oikea", vaarat: ["suora", "keski", "ylä"] },
  { sana: "voitto", oikea: "tappio", vaarat: ["peli", "tasapeli", "kisa"] },
  { sana: "totta", oikea: "tarua", vaarat: ["uutta", "vanhaa", "selvää"] },
  { sana: "helppo", oikea: "vaikea", vaarat: ["pitkä", "hidas", "suuri"] },
  { sana: "aikaisin", oikea: "myöhään", vaarat: ["nopeasti", "hiljaa", "harvoin"] },
  { sana: "usein", oikea: "harvoin", vaarat: ["aina", "joskus", "pian"] },
  { sana: "aina", oikea: "ei koskaan", vaarat: ["joskus", "usein", "harvoin"] },
  { sana: "paljon", oikea: "vähän", vaarat: ["kaikki", "puolet", "riittävästi"] },
  { sana: "ystävä", oikea: "vihollinen", vaarat: ["naapuri", "vieras", "tuttava"] },
  { sana: "rauhallinen", oikea: "levoton", vaarat: ["hiljainen", "hidas", "väsynyt"] },
  { sana: "ystävällinen", oikea: "töykeä", vaarat: ["hiljainen", "ujo", "kiireinen"] },
  { sana: "loiva", oikea: "jyrkkä", vaarat: ["pitkä", "suora", "kapea"] },
  { sana: "tuore", oikea: "vanhentunut", vaarat: ["kylmä", "kova", "kuiva"] }
];

const KIELI_SYNONYYMIT = [
  { sana: "iso", oikea: "suuri", vaarat: ["pieni", "kapea", "ohut"] },
  { sana: "kaunis", oikea: "nätti", vaarat: ["ruma", "harmaa", "tylsä"] },
  { sana: "väsynyt", oikea: "uupunut", vaarat: ["virkeä", "nälkäinen", "kiireinen"] },
  { sana: "vihainen", oikea: "suuttunut", vaarat: ["iloinen", "rauhallinen", "ujostunut"] },
  { sana: "lapsi", oikea: "tenava", vaarat: ["aikuinen", "vanhus", "eläin"] },
  { sana: "talo", oikea: "rakennus", vaarat: ["tie", "metsä", "pelto"] },
  { sana: "iloinen", oikea: "hilpeä", vaarat: ["surullinen", "väsynyt", "vihainen"] },
  { sana: "nopea", oikea: "vikkelä", vaarat: ["hidas", "raskas", "kankea"] },
  { sana: "kylmä", oikea: "kolea", vaarat: ["kuuma", "aurinkoinen", "kuiva"] },
  { sana: "lämmin", oikea: "leuto", vaarat: ["jäinen", "myrskyinen", "kylmä"] },
  { sana: "vanha", oikea: "iäkäs", vaarat: ["nuori", "uusi", "tuore"] },
  { sana: "pieni", oikea: "pikkuinen", vaarat: ["valtava", "leveä", "korkea"] },
  { sana: "hiljainen", oikea: "äänetön", vaarat: ["meluisa", "vilkas", "nopea"] },
  { sana: "rohkea", oikea: "urhea", vaarat: ["arka", "hidas", "väsynyt"] },
  { sana: "viisas", oikea: "älykäs", vaarat: ["laiska", "kiireinen", "arka"] },
  { sana: "metsä", oikea: "korpi", vaarat: ["järvi", "niitty", "katu"] },
  { sana: "polku", oikea: "reitti", vaarat: ["silta", "kaivo", "piha"] },
  { sana: "koti", oikea: "asunto", vaarat: ["kauppa", "koulu", "asema"] },
  { sana: "lahja", oikea: "tuliainen", vaarat: ["lasku", "kirje", "kuitti"] },
  { sana: "myrsky", oikea: "rajuilma", vaarat: ["pouta", "tyyni", "helle"] },
  { sana: "pouta", oikea: "sateeton", vaarat: ["myrskyinen", "sumuinen", "märkä"] },
  { sana: "ystävä", oikea: "toveri", vaarat: ["vieras", "vihollinen", "tuntematon"] },
  { sana: "työ", oikea: "askare", vaarat: ["loma", "lepo", "uni"] },
  { sana: "ruoka", oikea: "ateria", vaarat: ["juoma", "astia", "pöytä"] },
  { sana: "juoma", oikea: "virvoke", vaarat: ["leipä", "keitto", "puuro"] },
  { sana: "puhe", oikea: "keskustelu", vaarat: ["hiljaisuus", "kirje", "laulu"] },
  { sana: "nauru", oikea: "hihitys", vaarat: ["itku", "huokaus", "kuiskaus"] },
  { sana: "pelko", oikea: "kauhu", vaarat: ["ilo", "rohkeus", "rauha"] },
  { sana: "kiire", oikea: "hoppu", vaarat: ["rauha", "lepo", "odotus"] },
  { sana: "rauha", oikea: "tyyneys", vaarat: ["melu", "kiire", "riita"] },
  { sana: "säästää", oikea: "koota talteen", vaarat: ["tuhlata", "unohtaa", "pudottaa"] },
  { sana: "etsiä", oikea: "hakea", vaarat: ["kadottaa", "heittää", "unohtaa"] },
  { sana: "alkaa", oikea: "käynnistyä", vaarat: ["päättyä", "pysähtyä", "tauota"] },
  { sana: "loppua", oikea: "päättyä", vaarat: ["alkaa", "jatkua", "kasvaa"] },
  { sana: "auttaa", oikea: "tukea", vaarat: ["estää", "haitata", "vältellä"] },
  { sana: "katsoa", oikea: "vilkaista", vaarat: ["kuunnella", "haistaa", "koskea"] },
  { sana: "kävellä", oikea: "astella", vaarat: ["istua", "maata", "seisoa"] },
  { sana: "juosta", oikea: "kiitää", vaarat: ["ryömiä", "istua", "pysähtyä"] },
  { sana: "puhdas", oikea: "siisti", vaarat: ["likainen", "sotkuinen", "pölyinen"] },
  { sana: "outo", oikea: "kummallinen", vaarat: ["tavallinen", "tuttu", "arkinen"] }
];

const KIELI_SANANLASKUT = [
  { alku: "Parempi pyy pivossa kuin", oikea: "kymmenen oksalla", vaarat: ["kaksi metsässä", "sata navetassa", "yksi lautasella"] },
  { alku: "Ei se pelaa joka", oikea: "pelkää", vaarat: ["nauraa", "nukkuu", "laulaa"] },
  { alku: "Oma koti kullan", oikea: "kallis", vaarat: ["kiiltävä", "kevyt", "kapea"] },
  { alku: "Parempi myöhään kuin", oikea: "ei milloinkaan", vaarat: ["liian aikaisin", "huomenna", "kiireessä"] },
  { alku: "Ei savua ilman", oikea: "tulta", vaarat: ["piippua", "saunaa", "tuulta"] },
  { alku: "Joka kuuseen kurkottaa, se", oikea: "katajaan kapsahtaa", vaarat: ["mäntyyn putoaa", "koivuun kiipeää", "kotiin kävelee"] },
  { alku: "Niin metsä vastaa kuin", oikea: "sinne huudetaan", vaarat: ["sieltä tuulee", "puut kasvavat", "lintu laulaa"] },
  { alku: "Hätä ei lue", oikea: "lakia", vaarat: ["lehteä", "karttaa", "kelloa"] },
  { alku: "Ei kahta ilman", oikea: "kolmatta", vaarat: ["neljättä", "ensimmäistä", "viidettä"] },
  { alku: "Hiljaa hyvä", oikea: "tulee", vaarat: ["menee", "nukkuu", "odottaa"] },
  { alku: "Aika parantaa", oikea: "haavat", vaarat: ["sään", "koneen", "tien"] },
  { alku: "Ei kannettu vesi kaivossa", oikea: "pysy", vaarat: ["kiehu", "jäädy", "maistu"] },
  { alku: "Tyvestä puuhun", oikea: "noustaan", vaarat: ["kaadutaan", "nukutaan", "nauretaan"] },
  { alku: "Sitä niittää mitä", oikea: "kylvää", vaarat: ["leikkaa", "syö", "ostaa"] },
  { alku: "Ei kaikki ole kultaa mikä", oikea: "kiiltää", vaarat: ["painaa", "lämpenee", "helisee"] },
  { alku: "Valheella on lyhyet", oikea: "jäljet", vaarat: ["jalat", "hiukset", "päivät"] },
  { alku: "Rehellisyys maan", oikea: "perii", vaarat: ["myy", "unohtaa", "pelkää"] },
  { alku: "Niin makaa kuin", oikea: "petaa", vaarat: ["syö", "laulaa", "sanoo"] },
  { alku: "Aamu on iltaa", oikea: "viisaampi", vaarat: ["pitempi", "kylmempi", "hiljaisempi"] },
  { alku: "Ei oppi ojaan", oikea: "kaada", vaarat: ["juokse", "lennä", "putoa"] },
  { alku: "Minkä nuorena oppii, sen", oikea: "vanhana taitaa", vaarat: ["huomenna unohtaa", "kesällä muistaa", "illalla näkee"] },
  { alku: "Nälkä kasvaa", oikea: "syödessä", vaarat: ["nukkuessa", "kävellessä", "odottaessa"] },
  { alku: "Oma maa mansikka, muu maa", oikea: "mustikka", vaarat: ["puolukka", "vadelma", "karpalo"] },
  { alku: "Rakkaalla lapsella on monta", oikea: "nimeä", vaarat: ["lelua", "kenkää", "hattua"] },
  { alku: "Työ tekijäänsä", oikea: "kiittää", vaarat: ["odottaa", "kutsuu", "etsii"] },
  { alku: "Vanhassa vara", oikea: "parempi", vaarat: ["suurempi", "kevyempi", "nopeampi"] },
  { alku: "Yrittänyttä ei", oikea: "laiteta", vaarat: ["unohdeta", "herätetä", "kutsuta"] },
  { alku: "Vierivä kivi ei", oikea: "sammaloidu", vaarat: ["pysähdy", "halkea", "kastu"] },
  { alku: "Pata kattilaa", oikea: "soimaa", vaarat: ["auttaa", "kiittää", "lämmittää"] },
  { alku: "Joka toiselle kuoppaa kaivaa, se", oikea: "itse siihen lankeaa", vaarat: ["väsyy nopeasti", "löytää aarteen", "saa uuden lapion"] },
  { alku: "Kerta kiellon", oikea: "päälle", vaarat: ["alle", "taakse", "viereen"] },
  { alku: "Ei näe metsää", oikea: "puilta", vaarat: ["kiviltä", "pilviltä", "tieltä"] },
  { alku: "Kyllä routa porsaan kotiin", oikea: "ajaa", vaarat: ["kantaa", "kutsuu", "taluttaa"] },
  { alku: "Ei haukku haavaa", oikea: "tee", vaarat: ["paranna", "löydä", "näe"] },
  { alku: "Kaksi kärpästä yhdellä", oikea: "iskulla", vaarat: ["verkolla", "kerralla", "matkalla"] },
  { alku: "Sopii kuin nenä", oikea: "päähän", vaarat: ["käteen", "taskuun", "kenkään"] },
  { alku: "Aikainen lintu madon", oikea: "nappaa", vaarat: ["unohtaa", "piilottaa", "kadottaa"] },
  { alku: "Puhuminen on hopeaa, vaikeneminen", oikea: "kultaa", vaarat: ["rautaa", "pronssia", "tinaa"] },
  { alku: "Hyvin suunniteltu on puoliksi", oikea: "tehty", vaarat: ["valmis", "unohdettu", "maksettu"] },
  { alku: "Sopu sijaa", oikea: "antaa", vaarat: ["vie", "etsii", "piilottaa"] },
  { alku: "Raha ei kasva", oikea: "puussa", vaarat: ["pellolla", "maassa", "metsässä"] },
  { alku: "Hädässä ystävä", oikea: "tunnetaan", vaarat: ["kutsutaan", "unohdetaan", "tavataan"] },
  { alku: "Ei nimi miestä", oikea: "pahenna", vaarat: ["muuta", "kasvata", "hidasta"] },
  { alku: "Pieni kivi kaataa suuren", oikea: "kuorman", vaarat: ["puun", "talon", "aidan"] },
  { alku: "Suutarin lapsella ei ole", oikea: "kenkiä", vaarat: ["hattua", "takkia", "käsineitä"] },
  { alku: "Ei Roomaakaan päivässä", oikea: "rakennettu", vaarat: ["maalattu", "löydetty", "kierretty"] },
  { alku: "Siinä paha missä", oikea: "mainitaan", vaarat: ["kävellään", "nukutaan", "istutaan"] },
  { alku: "Laiska töitään", oikea: "luettelee", vaarat: ["unohtaa", "piilottaa", "myöhästyy"] },
  { alku: "Kuka kissan hännän nostaa, jos ei", oikea: "kissa itse", vaarat: ["koira pihalla", "tuuli syksyllä", "emäntä illalla"] },
  { alku: "Kissalla sanotaan olevan yhdeksän", oikea: "henkeä", vaarat: ["häntää", "tassua", "nimeä"] },
  { alku: "Kevät keikkuen", oikea: "tulevi", vaarat: ["menevi", "viipyvi", "katoavi"] },
  { alku: "Pieni on", oikea: "kaunista", vaarat: ["raskasta", "hidasta", "kallista"] },
  { alku: "Harjoitus tekee", oikea: "mestarin", vaarat: ["kiireisen", "väsyneen", "hiljaisen"] },
  { alku: "Ei omena kauas puusta", oikea: "putoa", vaarat: ["vieri", "lennä", "kasva"] },
  { alku: "Jokainen on oman onnensa", oikea: "seppä", vaarat: ["leipuri", "maalari", "vartija"] },
  { alku: "Poissa silmistä, poissa", oikea: "mielestä", vaarat: ["kotoa", "pihalta", "tieltä"] },
  { alku: "Mitä isompi puu, sitä kovempi", oikea: "kaatuminen", vaarat: ["tuuli", "sade", "varjo"] },
  { alku: "Ahkeruus kovan onnen", oikea: "voittaa", vaarat: ["unohtaa", "kutsuu", "piilottaa"] },
  { alku: "Kyllä aika tavaran", oikea: "kaupitsee", vaarat: ["unohtaa", "rikkoo", "piilottaa"] },
  { alku: "Lopussa kiitos", oikea: "seisoo", vaarat: ["istuu", "juoksee", "odottaa"] }
];

const KIELI_OIKEINKIRJOITUS = [
  { oikea: "kahvi", vaarat: ["kahwi", "kaffi", "kahfii"] },
  { oikea: "sauna", vaarat: ["saouna", "savna", "sawna"] },
  { oikea: "Helsinki", vaarat: ["Helsincki", "Helsingi", "Helsinky"] },
  { oikea: "peruna", vaarat: ["perunna", "beruna", "perunaa"] },
  { oikea: "järvi", vaarat: ["järwi", "jarvi", "järvii"] },
  { oikea: "traktori", vaarat: ["tractori", "traktorii", "traktory"] },
  { oikea: "navetta", vaarat: ["nawetta", "naveta", "navettai"] },
  { oikea: "lehmä", vaarat: ["lechmä", "lehma", "lehmi"] },
  { oikea: "omena", vaarat: ["omenna", "omema", "omenah"] },
  { oikea: "koivu", vaarat: ["koewu", "koiwu", "koifuu"] },
  { oikea: "pulla", vaarat: ["bulla", "pullaa", "pula"] },
  { oikea: "maito", vaarat: ["maitto", "maitoo", "maido"] },
  { oikea: "kuulostaa", vaarat: ["kuullostaa", "kulostaa", "kuulosta"] },
  { oikea: "sydämeen", vaarat: ["sydämmeen", "sydämen", "syddämeen"] },
  { oikea: "ystävällinen", vaarat: ["ystävälinen", "ystävällinnen", "ystävlinen"] },
  { oikea: "puutarha", vaarat: ["putarha", "puuttarha", "puutarhha"] },
  { oikea: "mustikka", vaarat: ["mustika", "musstikka", "mustikkaa"] },
  { oikea: "mansikka", vaarat: ["mansika", "mannsikka", "mansikkka"] },
  { oikea: "puolukka", vaarat: ["puoluka", "puollukka", "polukka"] },
  { oikea: "vadelma", vaarat: ["vadelmma", "wadelma", "vattelma"] },
  { oikea: "päärynä", vaarat: ["pärynä", "päärynna", "pääryna"] },
  { oikea: "tomaatti", vaarat: ["tomatti", "tomaati", "tommaatti"] },
  { oikea: "appelsiini", vaarat: ["apelsiini", "appelsini", "appelsiinni"] },
  { oikea: "porkkana", vaarat: ["porkana", "porkkanna", "porckana"] },
  { oikea: "kaupunki", vaarat: ["kaupunkki", "kaupungi", "kaubunki"] },
  { oikea: "maaseutu", vaarat: ["maseutu", "maaseuttu", "maasuetu"] },
  { oikea: "joulukuusi", vaarat: ["joulukusi", "joulukuussi", "jollukuusi"] },
  { oikea: "savusauna", vaarat: ["sawusauna", "savusaunna", "savu-sauna"] },
  { oikea: "erityinen", vaarat: ["erittyinen", "erityinnen", "eritynen"] },
  { oikea: "yhteistyö", vaarat: ["yhteisttyö", "yhteystyö", "yhteisty"] },
  { oikea: "hiihtää", vaarat: ["hihtää", "hiihtä", "hiihhtää"] },
  { oikea: "kangaspuut", vaarat: ["kangaspput", "kangasput", "kankaspuut"] },
  { oikea: "kynttilä", vaarat: ["kyntilä", "kynttilää", "kynttillä"] },
  { oikea: "pakkanen", vaarat: ["pakanen", "pakkannen", "packanen"] },
  { oikea: "aurinko", vaarat: ["aurinkko", "aurigo", "aurinkoo"] },
  { oikea: "joutsen", vaarat: ["joutsenn", "jousen", "joutssen"] },
  { oikea: "pääskynen", vaarat: ["päskynen", "pääskynnen", "pääskyynen"] },
  { oikea: "harakka", vaarat: ["haraka", "harrakka", "harackka"] },
  { oikea: "piirakka", vaarat: ["pirakka", "piiraka", "piirackka"] },
  { oikea: "ruisleipä", vaarat: ["ruisleippä", "ruisleipa", "ruis-leipä"] },
  { oikea: "soutuvene", vaarat: ["sotuvene", "soutuvenne", "soutuwene"] },
  { oikea: "laituri", vaarat: ["laitturi", "laiturii", "laitury"] },
  { oikea: "kesämökki", vaarat: ["kesämöki", "kesämmökki", "kesämokki"] },
  { oikea: "marjapiirakka", vaarat: ["marjapirakka", "marjapiiraka", "marjapiirackka"] },
  { oikea: "kahvikuppi", vaarat: ["kahvikupi", "kahwikuppi", "kahvikuppii"] }
];

const KIELI_YHDYSSANAT = [
  { alku: "kahvi", oikea: "kuppi", vaarat: ["sammal", "hanki", "pelti"] },
  { alku: "sauna", oikea: "kiuas", vaarat: ["katto", "kivi", "peruna"] },
  { alku: "marja", oikea: "piirakka", vaarat: ["traktori", "vasara", "ankkuri"] },
  { alku: "lumi", oikea: "hiutale", vaarat: ["kattila", "omena", "tuoli"] },
  { alku: "aurinko", oikea: "lasit", vaarat: ["kengät", "sukki", "lapio"] },
  { alku: "maito", oikea: "kannu", vaarat: ["saha", "naula", "polku"] },
  { alku: "puu", oikea: "tarha", vaarat: ["kahvi", "pulla", "muna"] },
  { alku: "lintu", oikea: "lauta", vaarat: ["pata", "paita", "kello"] },
  { alku: "vesi", oikea: "sade", vaarat: ["leipä", "tuoli", "kissa"] },
  { alku: "kissan", oikea: "pentu", vaarat: ["traktori", "peruna", "silta"] },
  { alku: "joulu", oikea: "kuusi", vaarat: ["heinä", "pelto", "kaivo"] },
  { alku: "kesä", oikea: "mökki", vaarat: ["hanki", "jää", "luistin"] },
  { alku: "talvi", oikea: "takki", vaarat: ["mansikka", "soutu", "uima"] },
  { alku: "ruis", oikea: "leipä", vaarat: ["sauna", "pilvi", "kello"] },
  { alku: "omena", oikea: "puu", vaarat: ["järvi", "katu", "juna"] },
  { alku: "pelto", oikea: "hiiri", vaarat: ["laiva", "pilvi", "kirja"] },
  { alku: "metsä", oikea: "polku", vaarat: ["kattila", "ikkuna", "lusikka"] },
  { alku: "kirja", oikea: "hylly", vaarat: ["pelto", "sade", "maito"] },
  { alku: "pöytä", oikea: "liina", vaarat: ["kuusi", "silta", "pilvi"] },
  { alku: "sade", oikea: "takki", vaarat: ["pulla", "lehmä", "kivi"] },
  { alku: "yö", oikea: "pöytä", vaarat: ["traktori", "järvi", "koivu"] },
  { alku: "aamu", oikea: "puuro", vaarat: ["laituri", "vasara", "saha"] },
  { alku: "ilta", oikea: "pala", vaarat: ["silta", "kaivo", "myrsky"] },
  { alku: "piha", oikea: "portti", vaarat: ["kahvi", "juusto", "omena"] },
  { alku: "käsi", oikea: "pyyhe", vaarat: ["traktori", "pelto", "koivu"] },
  { alku: "jalka", oikea: "pallo", vaarat: ["kattila", "pulla", "sade"] },
  { alku: "korva", oikea: "puusti", vaarat: ["silta", "laiva", "vasara"] },
  { alku: "sieni", oikea: "kori", vaarat: ["kello", "juna", "ikkuna"] },
  { alku: "heinä", oikea: "lato", vaarat: ["kahvi", "kirja", "paita"] },
  { alku: "savu", oikea: "piippu", vaarat: ["omena", "tuoli", "kukka"] },
  { alku: "kivi", oikea: "muuri", vaarat: ["pulla", "maito", "laulu"] },
  { alku: "tuli", oikea: "tikku", vaarat: ["lehmä", "järvi", "pöytä"] },
  { alku: "valo", oikea: "kuva", vaarat: ["sade", "pelto", "leipä"] },
  { alku: "posti", oikea: "kortti", vaarat: ["kuusi", "sauna", "kerma"] },
  { alku: "kukka", oikea: "maljakko", vaarat: ["traktori", "vasara", "laituri"] }
];

function teeKieli(maara) {
  const n = maara || TEHTAVIA.kieli;
  const tekijat = sekoita([
    tehtavaPuuttuvaKirjain,
    tehtavaAnagrammi,
    tehtavaVastakohta,
    tehtavaSynonyymi,
    tehtavaSananlasku,
    tehtavaOikeinkirjoitus,
    tehtavaYhdyssana
  ]);
  const kaytetyt = new Set();
  const ulos = [];
  let i = 0;
  let suoj = 0;
  while (ulos.length < n && suoj++ < 100) {
    const t = tekijat[i % tekijat.length](kaytetyt);
    i++;
    if (t) {
      t.laji = "kieli";
      t.tyyppi = "valinta";
      ulos.push(t);
    }
  }
  return ulos.slice(0, n);
}

function tehtavaPuuttuvaKirjain(kaytetyt) {
  const vapaat = KIELI_PUUTTUVAT.filter(function (x) { return !kaytetyt.has("pk-" + x.sana); });
  const x = poimi(vapaat.length ? vapaat : KIELI_PUUTTUVAT);
  kaytetyt.add("pk-" + x.sana);
  const kirjaimet = x.sana.split("");
  const oikea = kirjaimet[x.i];
  kirjaimet[x.i] = "_";
  const v = neljaTekstia(oikea, x.vaarat);
  return {
    avain: "pk-" + x.sana,
    kysymys: "Mikä kirjain puuttuu?",
    esikatselu: laattaRivi(kirjaimet, x.i),
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function sekoitaKirjaimet(sana) {
  let s = sana;
  for (let i = 0; i < 12; i++) {
    s = sekoita(sana.split("")).join("");
    if (s !== sana) return s;
  }
  return sana.split("").reverse().join("");
}

function tehtavaAnagrammi(kaytetyt) {
  const vapaat = KIELI_ANAGRAMMIT.filter(function (x) { return !kaytetyt.has("an-" + x.sana); });
  const x = poimi(vapaat.length ? vapaat : KIELI_ANAGRAMMIT);
  kaytetyt.add("an-" + x.sana);
  const sek = sekoitaKirjaimet(x.sana);
  const v = neljaTekstia(x.sana, x.vaarat);
  return {
    avain: "an-" + x.sana,
    kysymys: "Mikä sana näistä kirjaimista tulee?",
    esikatselu: laattaRivi(sek.split(""), -1),
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaVastakohta(kaytetyt) {
  const vapaat = KIELI_VASTAKOHDAT.filter(function (x) { return !kaytetyt.has("vk-" + x.sana); });
  const x = poimi(vapaat.length ? vapaat : KIELI_VASTAKOHDAT);
  kaytetyt.add("vk-" + x.sana);
  const v = neljaTekstia(x.oikea, x.vaarat);
  return {
    avain: "vk-" + x.sana,
    kysymys: "Mikä on sanan «" + x.sana + "» vastakohta?",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaSynonyymi(kaytetyt) {
  const vapaat = KIELI_SYNONYYMIT.filter(function (x) { return !kaytetyt.has("sy-" + x.sana); });
  const x = poimi(vapaat.length ? vapaat : KIELI_SYNONYYMIT);
  kaytetyt.add("sy-" + x.sana);
  const v = neljaTekstia(x.oikea, x.vaarat);
  return {
    avain: "sy-" + x.sana,
    kysymys: "Mikä tarkoittaa samaa kuin «" + x.sana + "»?",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaSananlasku(kaytetyt) {
  const vapaat = KIELI_SANANLASKUT.filter(function (x) { return !kaytetyt.has("sl-" + x.alku); });
  const x = poimi(vapaat.length ? vapaat : KIELI_SANANLASKUT);
  kaytetyt.add("sl-" + x.alku);
  const v = neljaTekstia(x.oikea, x.vaarat);
  return {
    avain: "sl-" + x.alku,
    kysymys: "Täydennä sananlasku: «" + x.alku + " …»",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaOikeinkirjoitus(kaytetyt) {
  const vapaat = KIELI_OIKEINKIRJOITUS.filter(function (x) { return !kaytetyt.has("ok-" + x.oikea); });
  const x = poimi(vapaat.length ? vapaat : KIELI_OIKEINKIRJOITUS);
  kaytetyt.add("ok-" + x.oikea);
  const v = neljaTekstia(x.oikea, x.vaarat);
  return {
    avain: "ok-" + x.oikea,
    kysymys: "Mikä on kirjoitettu oikein?",
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea
  };
}

function tehtavaYhdyssana(kaytetyt) {
  const vapaat = KIELI_YHDYSSANAT.filter(function (x) { return !kaytetyt.has("ys-" + x.alku + "-" + x.oikea); });
  const x = poimi(vapaat.length ? vapaat : KIELI_YHDYSSANAT);
  kaytetyt.add("ys-" + x.alku + "-" + x.oikea);
  const v = neljaTekstia(x.oikea, x.vaarat);
  return {
    avain: "ys-" + x.alku + "-" + x.oikea,
    kysymys: "Mikä sana muodostaa tutun yhdyssanan?",
    esikatselu: laattaRivi([x.alku, "+", "?"], 2),
    vaihtoehdot: v.vaihtoehdot,
    oikea: v.oikea,
    selite: x.alku + x.oikea
  };
}
