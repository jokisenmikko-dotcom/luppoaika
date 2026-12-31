// Luppoaika v0.4 – Sananlaskut ja arvoitukset, 20 tasoa × 10 tehtävää.
// Vain aitoja suomalaisia sananlaskuja ja arvoituksia; käännökset ja kansainväliset lainat karsittu.
// Jokaisella tehtävällä on tarkistettu alkuperätieto (origin) ja lähdeosoite (source).
// Lähteet:
//   - SKS Kansanrunousarkisto (KRA): Sananlaskut – 15 904 sananlaskua Kansanrunousarkistosta (SKS 1978), fi.wikiquote.org
//   - SKS Säkkijärvi (MSA): Määppäs sanomaan! Säkkijärven sananparsia (Antti Seppä, SKS 2000)
//   - Henrik Florinus 1702: Wanhain Suomalaisten Tawaliset ja Suloiset Sananlascut / Kalevala 1849
//   - Christfrid Ganander 1783: Aenigmata Fennica (VVKS, Helsingin yliopisto)
//   - Elias Lönnrot 1851: Suomen kansan arwoituksia (Vahvike.fi)
(function () {
  'use strict';
  const L = (window.Luppoaika = window.Luppoaika || {});
  L.LEVELS = L.LEVELS || {};
  L.LEVELS.sananlaskut = [
  {
    "level": 1,
    "title": "Tuttuja sananlaskuja",
    "diff": 1,
    "intro": "Aloitetaan tutuista sananlaskuista. Täydennä ne oikein.",
    "items": [
      {
        "id": "sl01-01",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei vara …\"",
        "options": [
          "venettä kaada",
          "rekeä kaada",
          "taloa kaada",
          "miestä kaada"
        ],
        "correctIndex": 0,
        "hint": "Kyse on varautumisesta, ja kuva on vesiltä.",
        "explanation": "\"Ei vara venettä kaada\" muistuttaa, ettei varautumisesta ole haittaa.",
        "source": "https://fi.wiktionary.org/wiki/ei_vara_venett%C3%A4_kaada",
        "origin": "Henrik Florinus 1702; Kalevala 1849"
      },
      {
        "id": "sl01-02",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Oma tupa, …\"",
        "options": [
          "oma onni",
          "oma rauha",
          "oma valta",
          "oma lupa"
        ],
        "correctIndex": 3,
        "hint": "Jälkimmäinen sana kertoo vapaudesta tehdä niin kuin itse tahtoo.",
        "explanation": "\"Oma tupa, oma lupa\" kertoo oman kodin tuomasta vapaudesta.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Naantali (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl01-03",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Sanasta miestä, …\"",
        "options": [
          "hännästä härkää",
          "sarvesta sonnia",
          "sarvesta härkää",
          "korvasta hevosta"
        ],
        "correctIndex": 2,
        "hint": "Mies ja härkä otetaan kumpikin kiinni omasta \"kahvastaan\".",
        "explanation": "\"Sanasta miestä, sarvesta härkää\" tarkoittaa, että annettu sana pitää.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Vimpeli (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl01-04",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Aamu kuluu aatellessa, …\"",
        "options": [
          "päivä päätä käännellessä",
          "ilta istumaan jäädessä",
          "viikko vitkastellessa",
          "vuosi vuorollaan mennessä"
        ],
        "correctIndex": 0,
        "hint": "Lopussa mainitaan päivä ja pään liike.",
        "explanation": "\"Aamu kuluu aatellessa, päivä päätä käännellessä\" kuvaa sitä, kuinka pelkkään tuumaamiseen kuluu koko päivä.",
        "origin": "Kerätty: Salo (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl01-05",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Kylmä kahvi …\"",
        "options": [
          "kaunistaa",
          "piristää",
          "raikastaa",
          "vahvistaa"
        ],
        "correctIndex": 0,
        "hint": "Kyse on ulkonäköön liittyvästä leikillisestä lohdutuksesta.",
        "explanation": "\"Kylmä kahvi kaunistaa\" on tuttu suomalainen lohdutus, kun kahvikuppi on ehtinyt jäähtyä.",
        "origin": "Kerätty: Kurkijoki (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl01-06",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Laiska työnsä …\"",
        "options": [
          "kesken jättää",
          "toiselle antaa",
          "illalla aloittaa",
          "huomiseen lykkää"
        ],
        "correctIndex": 3,
        "hint": "Laiska siirtää työn seuraavaan päivään.",
        "explanation": "\"Laiska työnsä huomiseen lykkää\" kuvaa tapaa siirtää ikävät työt myöhemmäksi.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Loppi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl01-07",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Aikaa on, ja …\"",
        "options": [
          "Naantalista saadaan lisää",
          "Turusta tuodaan lisää",
          "huomenna on uutta",
          "kyllä päivät riittävät"
        ],
        "correctIndex": 0,
        "hint": "Mukana on eräs tunnettu varsinaissuomalainen rannikkokaupunki.",
        "explanation": "\"Aikaa on, ja Naantalista saadaan lisää\" on leppoisa sanonta, jolla rauhoitellaan turhaa kiirettä.",
        "origin": "Kerätty: Kokemäki (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl01-08",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei karhu …\"",
        "options": [
          "kaatajaansa sääli",
          "pesäänsä unohda",
          "talvea pelkää",
          "saalistaan jätä"
        ],
        "correctIndex": 0,
        "hint": "Metsästyksestä tuttu kuva: vastustaja ei anna armoa.",
        "explanation": "\"Ei karhu kaatajaansa sääli\" muistuttaa, ettei vaarallinen vastustaja anna armoa sitä uhmaavalle.",
        "origin": "Kerätty: Nurmijärvi (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl01-09",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei se heinää tee, joka …\"",
        "options": [
          "pilviä vahtaa",
          "viikatetta hioo",
          "niittyä kiertää",
          "poutaa kiittää"
        ],
        "correctIndex": 0,
        "hint": "Sään liiallinen pelkääminen estää työhön tarttumisen.",
        "explanation": "\"Ei se heinää tee, joka pilviä vahtaa\" tarkoittaa, ettei työ edisty, jos odottaa aina täydellistä säätä.",
        "origin": "Kerätty: Kokemäki (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl01-10",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ahkeruus kovan onnen …\"",
        "options": [
          "voittaa",
          "kääntää",
          "torjuu",
          "korjaa"
        ],
        "correctIndex": 0,
        "hint": "Kyse on kamppailun lopputuloksesta.",
        "explanation": "\"Ahkeruus kovan onnen voittaa\" korostaa, että sitkeällä työllä selviää vastoinkäymisistäkin.",
        "origin": "Kerätty: Tammela (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      }
    ]
  },
  {
    "level": 2,
    "title": "Tutut täydennykset ja arvoitukset",
    "diff": 1,
    "intro": "Lisää tuttuja sananlaskuja ja muutama helppo arvoitus.",
    "items": [
      {
        "id": "sl02-01",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Kalle huomaa, että vaikka sää näyttää suotuisalta, kaikki ei silti suju yhtä helposti kuin luulisi.",
        "options": [
          "Ei aina ole rekikeli, vaikka järvet on jäässä.",
          "Oma tupa, oma lupa.",
          "Kylmä kahvi kaunistaa.",
          "Nälkä leivän särvin."
        ],
        "correctIndex": 0,
        "hint": "Sananlasku liittyy talviseen kulkemiseen.",
        "explanation": "\"Ei aina ole rekikeli, vaikka järvet on jäässä\" muistuttaa, etteivät suotuisat merkit vielä takaa helppoa matkaa.",
        "origin": "Kerätty: Pori (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl02-02",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Torstai se on, joka …\"",
        "options": [
          "viikkoon loven tekee",
          "työt valmiiksi saa",
          "pyhän eteen tuo",
          "viikon selän taittaa"
        ],
        "correctIndex": 0,
        "hint": "Kuva on puun veistämisestä: viikkoon tulee kolo.",
        "explanation": "\"Torstai se on, joka viikkoon loven tekee\" kuvaa sitä, että torstain kohdalla työviikko on jo selvästi voiton puolella.",
        "origin": "Kerätty: Ilmajoki (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl02-03",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Metsässä syntynyt, korvessa kasvanut, seinällä seisoo, polvella laulaa.\" Mikä se on?",
        "options": [
          "Kantele",
          "Kirves",
          "Tuohikontti",
          "Päre"
        ],
        "correctIndex": 0,
        "hint": "Soitin, joka tehdään puusta.",
        "explanation": "Kanteleen puu kasvaa metsässä, soitin riippuu seinällä ja soi soittajan polvella.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      },
      {
        "id": "sl02-04",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Valkoinen maja, keskusta täynnä kultaa, talo ilman ovea.\" Mikä se on?",
        "options": [
          "Juusto",
          "Sipuli",
          "Koivunpahka",
          "Muna"
        ],
        "correctIndex": 3,
        "hint": "Se löytyy kanalasta.",
        "explanation": "Munan kuori on valkoinen maja, keltuainen on kultaa, eikä kuoressa ole ovea.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      },
      {
        "id": "sl02-05",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Paljon hampaita, muttei syö mitään.\" Mikä se on?",
        "options": [
          "Saha",
          "Harava",
          "Kampa",
          "Viikate"
        ],
        "correctIndex": 2,
        "hint": "Sillä selvitetään hiuksia.",
        "explanation": "Kamman piikit ovat kuin hampaita, mutta kampa ei syö.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      },
      {
        "id": "sl02-06",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Huhtikuu humauttaa lumet maasta ja …\"",
        "options": [
          "jäät järvestä",
          "hallat pelloista",
          "pilvet taivaalta",
          "pakkaset nurkista"
        ],
        "correctIndex": 0,
        "hint": "Kevään tulo näkyy sekä maalla että vesillä.",
        "explanation": "\"Huhtikuu humauttaa lumet maasta ja jäät järvestä\" kuvaa kevään nopeaa etenemistä huhtikuussa.",
        "origin": "Kerätty: Lavia (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl02-07",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei kukko …\"",
        "options": [
          "käskien laula",
          "laulaen käske",
          "pyytäen laula",
          "käskien kiekua"
        ],
        "correctIndex": 0,
        "hint": "Kukko laulaa omasta halustaan.",
        "explanation": "\"Ei kukko käskien laula\" tarkoittaa, ettei toista voi pakottaa tekemään jotain omasta tahdostaan.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Jyväskylä (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl02-08",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei raha tule …\"",
        "options": [
          "pyytämällä",
          "odottamalla",
          "laulamalla",
          "huutamalla"
        ],
        "correctIndex": 3,
        "hint": "Raha ei tule sillä, että sitä vain huutaa.",
        "explanation": "\"Ei raha tule huutamalla\" muistuttaa, että raha pitää ansaita työllä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kuhmoinen (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl02-09",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Nälkä leivän …\"",
        "options": [
          "lisä",
          "kuori",
          "särvin",
          "suola"
        ],
        "correctIndex": 2,
        "hint": "Särvin on leivän päälle tai kanssa syötävää.",
        "explanation": "\"Nälkä leivän särvin\" – nälkäisenä pelkkä leipäkin maistuu.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Eurajoki (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl02-10",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Mitäs se riiheen kuuluu, jos …\"",
        "options": [
          "sauna palaa",
          "aitta vuotaa",
          "lato kaatuu",
          "tupa savuaa"
        ],
        "correctIndex": 0,
        "hint": "Pihapiirin toinen tuttu lämmitettävä rakennus.",
        "explanation": "\"Mitäs se riiheen kuuluu, jos sauna palaa\" kuvaa välinpitämättömyyttä tai sitä, ettei toisen vahinko koske toista asiaa.",
        "origin": "Kerätty: Viitasaari (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      }
    ]
  },
  {
    "level": 3,
    "title": "Työ, koti ja raha",
    "diff": 2,
    "intro": "Täydennä sananlaskuja työstä, kodista ja rahasta.",
    "items": [
      {
        "id": "sl03-01",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Hiki laiskan syödessä, …\"",
        "options": [
          "vilu työtä tehdessä",
          "nälkä työtä tehdessä",
          "hiki työtä tehdessä",
          "jano levätessä"
        ],
        "correctIndex": 0,
        "hint": "Laiska hikoilee ruokapöydässä, mutta työssä häntä palelee.",
        "explanation": "\"Hiki laiskan syödessä, vilu työtä tehdessä\" pilkkaa sitä, joka on innokas syömään mutta ei töihin.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Mellilä (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl03-02",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei tule elo etsimättä, …\"",
        "options": [
          "kala verkon kuivumatta",
          "vilja kylvämättä",
          "kala veneen soutamatta",
          "kala jalan kastamatta"
        ],
        "correctIndex": 3,
        "hint": "Kalastajan on kasteltava jalkansa.",
        "explanation": "\"Ei tule elo etsimättä, kala jalan kastamatta\" muistuttaa, ettei mitään saa ilman vaivannäköä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Terijoki (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl03-03",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ajallansa aidan pano, …\"",
        "options": [
          "aikanaan aitan täyttö",
          "hetkellänsä hevosen hoito",
          "hetkellänsä heinän teko",
          "ajallansa pellon kyntö"
        ],
        "correctIndex": 2,
        "hint": "Toinen työ liittyy heinäntekoon.",
        "explanation": "\"Ajallansa aidan pano, hetkellänsä heinän teko\" neuvoo tekemään jokaisen työn oikeaan aikaan.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Loppi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl03-04",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Soutajalta ei lopu vesi eikä …\"",
        "options": [
          "kalastajalta kala",
          "työn tekijältä työ",
          "soutajalta soutu",
          "laiskalta lepo"
        ],
        "correctIndex": 1,
        "hint": "Jälkimmäinen osa koskee työn tekijää.",
        "explanation": "\"Soutajalta ei lopu vesi eikä työn tekijältä työ\" – työtä riittää aina sille, joka sitä tekee.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Turku (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl03-05",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Kylän ruoka jää …\"",
        "options": [
          "kynnykselle",
          "pöydälle",
          "naapurille",
          "portaille"
        ],
        "correctIndex": 0,
        "hint": "Ruoka ei pääse perille asti.",
        "explanation": "\"Kylän ruoka jää kynnykselle\" – kylässä syöty ei tuo kotiin mitään.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Helsinki (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl03-06",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ennen veljeltä vettä kuin …\"",
        "options": [
          "naapurilta leipää",
          "vieraalta vettä",
          "veljeltä olutta",
          "vieraalta olutta"
        ],
        "correctIndex": 3,
        "hint": "Oma veli ja vieras, vesi ja olut.",
        "explanation": "\"Ennen veljeltä vettä kuin vieraalta olutta\" arvostaa oman väen antamaa vähää enemmän kuin vieraan tarjoamaa parempaa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Virolahti (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl03-07",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Velka on veli otettaessa, …\"",
        "options": [
          "vieras maksettaessa",
          "veli maksettaessa",
          "veljenpoika maksettaessa",
          "veljenpoika otettaessa"
        ],
        "correctIndex": 2,
        "hint": "Velka on läheinen otettaessa, mutta etäisempi maksettaessa.",
        "explanation": "\"Velka on veli otettaessa, veljenpoika maksettaessa\" kuvaa, miten mieluisaa velan ottaminen on ja miten vastenmielistä sen maksaminen.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Turku (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl03-08",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Pennissä …\"",
        "options": [
          "markan loppu",
          "markan alku",
          "rahan arvo",
          "tuhannen loppu"
        ],
        "correctIndex": 1,
        "hint": "Pienestä alkaa suuri.",
        "explanation": "\"Pennissä markan alku\" muistuttaa, että säästäminen alkaa pienistä summista.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Muurla (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl03-09",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ahneus …\"",
        "options": [
          "kunnian pettää",
          "rahan tuo",
          "mielen ilahduttaa",
          "talon täyttää"
        ],
        "correctIndex": 0,
        "hint": "Ahneus vie ihmiseltä jotain arvokkaampaa kuin raha.",
        "explanation": "\"Ahneus kunnian pettää\" varoittaa, että ahneus saa ihmisen toimimaan kunniattomasti.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Rauma (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl03-10",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Hiki on hevosen väki ja …\"",
        "options": [
          "vaahti varsan kunnia",
          "juoksu tamman ylpeys",
          "reki oriin koetus",
          "kyyti ruunan mitta"
        ],
        "correctIndex": 0,
        "hint": "Nuoresta hevosesta ja sen ahkerasta ponnistelusta.",
        "explanation": "\"Hiki on hevosen väki ja vaahti varsan kunnia\" kiittää sitkeää työjuhtaa, joka tekee osuutensa kunnolla.",
        "origin": "Kerätty: Suomussalmi (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      }
    ]
  },
  {
    "level": 4,
    "title": "Helpot arvoitukset",
    "diff": 2,
    "intro": "Tuttuja vanhan kansan arvoituksia.",
    "items": [
      {
        "id": "sl04-01",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Musta lintu, punaisia munia hautoo.\" Mikä se on?",
        "options": [
          "Kana pesässä",
          "Korppi",
          "Pata tulella",
          "Kahvipannu"
        ],
        "correctIndex": 2,
        "hint": "Musta astia, jonka alla palaa tuli.",
        "explanation": "Musta pata on \"musta lintu\", ja tulen hehku sen alla on kuin punaisia munia.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      },
      {
        "id": "sl04-02",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Mikä on neulassa, ovessa ja ihmisen päässä?\" Mikä se on?",
        "options": [
          "Reikä",
          "Silmä",
          "Lukko",
          "Lanka"
        ],
        "correctIndex": 1,
        "hint": "Sama sana tarkoittaa neulan reikää, oven saranaa ja näköelintä.",
        "explanation": "Neulassa on silmä, ovessa voi olla sarana eli oven silmä, ja ihmisellä on silmät.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      },
      {
        "id": "sl04-03",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Pikkulintu, liinahäntä läpi seinän lentelee.\" Mikä se on?",
        "options": [
          "Neula ja lanka",
          "Pääsky",
          "Hämähäkki",
          "Sukkapuikko"
        ],
        "correctIndex": 0,
        "hint": "Lintu on pieni ja häntä on lankaa.",
        "explanation": "Neula on \"pikkulintu\" ja lanka sen \"liinahäntä\", ja ne kulkevat kankaan läpi kuin seinän läpi.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      },
      {
        "id": "sl04-04",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Mies mullassa, tukka tuulessa.\" Mikä se on?",
        "options": [
          "Peruna",
          "Porkkana",
          "Heinäkeko",
          "Nauris"
        ],
        "correctIndex": 3,
        "hint": "Juures, jonka lehdet näkyvät maan päällä.",
        "explanation": "Nauriin juuri on mullassa ja naatit heiluvat tuulessa kuin tukka.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      },
      {
        "id": "sl04-05",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Pitempi kuin pisin puu, matalampi kuin maan ruoho.\" Mikä se on?",
        "options": [
          "Joki",
          "Aita",
          "Maantie",
          "Varjo"
        ],
        "correctIndex": 2,
        "hint": "Se kulkee pitkälle, mutta on aivan maan tasalla.",
        "explanation": "Maantie voi olla hyvin pitkä, mutta se on matalampi kuin ruoho, koska se on maan pinnassa.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      },
      {
        "id": "sl04-06",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Vanha vakka, joka vuosi uusi kansi.\" Mikä se on?",
        "options": [
          "Tynnyri",
          "Järvi jäineen",
          "Arkku",
          "Kaivo"
        ],
        "correctIndex": 1,
        "hint": "Vakkaa peittää talvella uusi kansi.",
        "explanation": "Järvi on vanha vakka, ja joka syksy tai talvi sen päälle tulee uusi jääkansi.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      },
      {
        "id": "sl04-07",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Punainen navetta, luiset lehmät.\" Mikä se on?",
        "options": [
          "Suu",
          "Navetta",
          "Sauna",
          "Uuni"
        ],
        "correctIndex": 0,
        "hint": "Lehmät ovat hampaita.",
        "explanation": "Suu on punainen navetta, ja hampaat ovat sen luiset lehmät.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      },
      {
        "id": "sl04-08",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Yksi tupa ja tuhat ikkunaa.\" Mikä se on?",
        "options": [
          "Kirkko",
          "Mehiläispesä",
          "Lyhty",
          "Seula"
        ],
        "correctIndex": 3,
        "hint": "Siinä on paljon pieniä reikiä.",
        "explanation": "Seula on yksi tupa, ja sen pohjan monet reiät ovat kuin tuhat ikkunaa.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      },
      {
        "id": "sl04-09",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Teräsnokka puuta syö, mies pitää hännästä kiinni.\" Mikä se on?",
        "options": [
          "Saha",
          "Höylä",
          "Kirves",
          "Viikate"
        ],
        "correctIndex": 2,
        "hint": "Työkalu, jolla halkoja tehdään.",
        "explanation": "Kirveen terä puree puuhun, ja mies pitää kiinni sen varresta eli \"hännästä\".",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      },
      {
        "id": "sl04-10",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Ken vieraalle tupaan tullessa irvistää?\" Mikä se on?",
        "options": [
          "Koira",
          "Seinänrako",
          "Kissa",
          "Ovenkahva"
        ],
        "correctIndex": 1,
        "hint": "Se on seinässä ja katsoo tulijaa.",
        "explanation": "Seinänrako \"irvistää\" eli näkyy rakona, kun vieras astuu tupaan.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      }
    ]
  },
  {
    "level": 5,
    "title": "Aika, ruoka ja oppi",
    "diff": 2,
    "intro": "Täydennä sananlaskuja ajasta, ruoasta ja oppimisesta.",
    "items": [
      {
        "id": "sl05-01",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei ole hoppu hyväksi eikä …\"",
        "options": [
          "kiire kunniaksi",
          "kiire avuksi",
          "hoppu kunniaksi",
          "kiire hyödyksi"
        ],
        "correctIndex": 0,
        "hint": "Hoppu ja kiire ovat samaa sukua.",
        "explanation": "\"Ei ole hoppu hyväksi eikä kiire kunniaksi\" – hätiköinti ei tuota hyvää tulosta eikä kunniaa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Lappeenranta (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl05-02",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei aika miehestä, ellei …\"",
        "options": [
          "aika ajasta",
          "mies miehestä",
          "aika miehestä",
          "mies ajasta"
        ],
        "correctIndex": 3,
        "hint": "Aika ja mies tarvitsevat toisiaan.",
        "explanation": "\"Ei aika miehestä, ellei mies ajasta\" – aika ei tee miehestä mitään, ellei mies itse käytä aikaansa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Pomarkku (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl05-03",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Aamun torkku, illan virkku on …\"",
        "options": [
          "talon onni",
          "talon tapa",
          "talon hävitys",
          "talon rikkaus"
        ],
        "correctIndex": 2,
        "hint": "Aamulla nukkuva ja illalla virkeä ei hoida taloa.",
        "explanation": "\"Aamun torkku, illan virkku on talon hävitys\" – jos aamulla nukutaan ja illalla vasta virkistytään, työt jäävät tekemättä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kauhava (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl05-04",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Kohtuus on paras …\"",
        "options": [
          "leivässäkin",
          "makkarassakin",
          "puurossakin",
          "kaikessa"
        ],
        "correctIndex": 1,
        "hint": "Kohtuutta tarvitaan herkussakin.",
        "explanation": "\"Kohtuus on paras makkarassakin\" – liika on liikaa hyvänkin asian kanssa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Siikainen (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl05-05",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Suola ruoan …\"",
        "options": [
          "kunnia",
          "maku",
          "särvin",
          "höyste"
        ],
        "correctIndex": 0,
        "hint": "Suola antaa ruoalle arvoa.",
        "explanation": "\"Suola ruoan kunnia\" – suola tekee ruoasta maukasta ja arvostettua.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Varkaus (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl05-06",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Nuorena vihta …\"",
        "options": [
          "katkaistava",
          "kuivattava",
          "istutettava",
          "väännettävä"
        ],
        "correctIndex": 3,
        "hint": "Vihta taipuu, kun se on nuori.",
        "explanation": "\"Nuorena vihta väännettävä\" – oppiminen ja kasvatus onnistuvat parhaiten nuorena.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Saarijärvi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl05-07",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ojennuksesta oppii, …\"",
        "options": [
          "vahingosta oppii",
          "kokemuksesta kärsii",
          "vahingosta viisastuu",
          "virheestä suuttuu"
        ],
        "correctIndex": 2,
        "hint": "Vahinko tekee viisaammaksi.",
        "explanation": "\"Ojennuksesta oppii, vahingosta viisastuu\" – neuvosta oppii, ja omasta vahingosta tulee viisaammaksi.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Uusikirkko (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl05-08",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Hullu …\"",
        "options": [
          "omaansa moittii",
          "naapuriaan kiittää",
          "tyhjää nauraa",
          "päiväänsä pelkää"
        ],
        "correctIndex": 0,
        "hint": "Kyse on oman työn tai omaisuuden arvostamisesta.",
        "explanation": "\"Hullu omaansa moittii\" muistuttaa, ettei omaa työtään, kotiaan tai väkeään kannata turhaan vähätellä.",
        "origin": "Kerätty: Soanlahti (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl05-09",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei nimi miestä pahenna, jos ei …\"",
        "options": [
          "mies nimeä",
          "nimi miestä",
          "mies itseään",
          "nimi nimeä"
        ],
        "correctIndex": 0,
        "hint": "Nimi ja mies voivat pahentaa toisiaan.",
        "explanation": "\"Ei nimi miestä pahenna, jos ei mies nimeä\" – nimi ei tee ihmisestä huonoa, vaan ihminen voi teoillaan pilata nimensä.",
        "source": "https://fi.wikiquote.org/wiki/Suomenkielisi%C3%A4_sananlaskuja",
        "origin": "Kerätty: Rovaniemi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl05-10",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Kun hiljainen suuttuu, niin …\"",
        "options": [
          "maailma vaikenee",
          "hiljaisuus jatkuu",
          "kaikki nauravat",
          "maailma muuttuu"
        ],
        "correctIndex": 3,
        "hint": "Hiljaisen suuttumus on harvinaista ja voimakasta.",
        "explanation": "\"Kun hiljainen suuttuu, niin maailma muuttuu\" – rauhallisen ihmisen suuttumus on poikkeuksellista ja siksi vaikuttavaa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Viljakkala (SKS Kansanrunousarkisto, julk. 1978)"
      }
    ]
  },
  {
    "level": 6,
    "title": "Luonto, antaminen ja sopu",
    "diff": 2,
    "intro": "Täydennä sananlaskuja luonnosta, antamisesta ja sovusta.",
    "items": [
      {
        "id": "sl06-01",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Kevät keikkuen tulevi, …\"",
        "options": [
          "kesä keikkuen tullen",
          "syksy suuta vääristellen",
          "suvi suuta vääristellen",
          "talvi tullen tuiskien"
        ],
        "correctIndex": 2,
        "hint": "Kevään jälkeen tulee suvi.",
        "explanation": "\"Kevät keikkuen tulevi, suvi suuta vääristellen\" kuvaa kevään vaihtelevia säitä: välillä lämmintä, välillä kylmää.",
        "source": "https://www.finlit.fi/ajankohtaista/blogi/kevat-keikkuen-tulevi/",
        "origin": "Suomalainen kansanperinne (SKS)"
      },
      {
        "id": "sl06-02",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Talvi pitää tapansa, niin kuin …\"",
        "options": [
          "astia muotonsa",
          "astia makunsa",
          "ihminen tapansa",
          "astia värinsä"
        ],
        "correctIndex": 1,
        "hint": "Talvea verrataan astiaan.",
        "explanation": "\"Talvi pitää tapansa, niin kuin astia makunsa\" – talvi on aina talvi, kylmä ja luminen.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Mellilä (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl06-03",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Jouluksi talvi, …\"",
        "options": [
          "juhannukseksi kesä",
          "pääsiäiseksi kevät",
          "juhannukseksi syksy",
          "kekriksi talvi"
        ],
        "correctIndex": 0,
        "hint": "Juhannus on keskellä kesää.",
        "explanation": "\"Jouluksi talvi, juhannukseksi kesä\" – vuodenajat tulevat ajallaan.",
        "source": "https://fi.wikiquote.org/wiki/Suomenkielisi%C3%A4_sananlaskuja",
        "origin": "Kerätty: Jääski (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl06-04",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Puhumaton …\"",
        "options": [
          "viisaista hulluin",
          "puhujista paras",
          "hulluista hulluin",
          "hulluista viisain"
        ],
        "correctIndex": 3,
        "hint": "Vaikeneminen voi näyttää viisaudelta.",
        "explanation": "\"Puhumaton hulluista viisain\" – sekin, joka ei ole viisas, vaikuttaa viisaalta, kun hän on vaiti.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Turtola (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl06-05",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei haastavalta …\"",
        "options": [
          "puheet ala",
          "sanat ala",
          "sanat lopu",
          "ääni lopu"
        ],
        "correctIndex": 2,
        "hint": "Haastava eli puhuva ei jää sanattomaksi.",
        "explanation": "\"Ei haastavalta sanat lopu\" – puheliaalta riittää aina sanottavaa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Vesanto (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl06-06",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Lupa hyvä, …\"",
        "options": [
          "lupaus parempi",
          "anto parempi",
          "anto huonompi",
          "otto parempi"
        ],
        "correctIndex": 1,
        "hint": "Lupaaminen ei vielä riitä.",
        "explanation": "\"Lupa hyvä, anto parempi\" – lupaus on hyvä, mutta sen täyttäminen on parempi.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Lehtimäki (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl06-07",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Jos on lusikalla annettu, niin ei voi …\"",
        "options": [
          "kauhalla vaatia",
          "lusikalla vaatia",
          "kauhalla antaa",
          "kupilla vaatia"
        ],
        "correctIndex": 0,
        "hint": "Annettu ja vaadittu ovat eri kokoisia.",
        "explanation": "\"Jos on lusikalla annettu, niin ei voi kauhalla vaatia\" – ei pidä vaatia enemmän kuin on itse antanut.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Töysä (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl06-08",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Antajan kädet väsyvät, …\"",
        "options": [
          "antajan ei milloinkaan",
          "ottajan kädet väsyvät",
          "saajan kädet väsyvät",
          "ottajan ei milloinkaan"
        ],
        "correctIndex": 3,
        "hint": "Antaja väsyy, ottaja ei.",
        "explanation": "\"Antajan kädet väsyvät, ottajan ei milloinkaan\" – antaminen uuvuttaa, mutta ottaminen ei.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Vuokkiniemi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl06-09",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Kun sopu on hyvä, niin …\"",
        "options": [
          "tupa on lämmin",
          "sopu on suuri",
          "tupa on suuri",
          "tupa on pieni"
        ],
        "correctIndex": 2,
        "hint": "Sopu tekee tuvasta tilavan.",
        "explanation": "\"Kun sopu on hyvä, niin tupa on suuri\" – sovussa pienikin tupa tuntuu tilavalta.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Johannes (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl06-10",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei yhden puolen hyvä …\"",
        "options": [
          "koskaan kestä",
          "kauan kestä",
          "kauan riitä",
          "yhden puolen kestä"
        ],
        "correctIndex": 1,
        "hint": "Hyvä vain toiselle osapuolelle.",
        "explanation": "\"Ei yhden puolen hyvä kauan kestä\" – jos vain toinen hyötyy, järjestely ei kestä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kokemäki (SKS Kansanrunousarkisto, julk. 1978)"
      }
    ]
  },
  {
    "level": 7,
    "title": "Tutut merkitykset ja tilanteet",
    "diff": 2,
    "intro": "Mitä tuttu sananlasku tarkoittaa, ja mihin tilanteeseen se sopii?",
    "items": [
      {
        "id": "sl07-01",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Aikaa rokka anoo, tulta liha kiirehtii\"?",
        "options": [
          "Eri asiat vaativat erilaista käsittelyä: toinen kaipaa malttia, toinen ripeyttä.",
          "Hyvä ruoka syntyy vain silloin, kun uunissa on mahdollisimman kova tuli.",
          "Työt kannattaa aina tehdä kiireellä pois alta ennen iltaa.",
          "Ruoanlaitto on talon tärkein ja aikaavievin askare."
        ],
        "correctIndex": 0,
        "hint": "Hernerokka kypsyy hitaasti, liha vaatii kuuman tulen.",
        "explanation": "\"Aikaa rokka anoo, tulta liha kiirehtii\" opettaa, että jokaisella tehtävällä on oma tahtinsa.",
        "origin": "Kerätty: Rautalampi (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl07-02",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Olli on asunut vuosia ulkomailla, mutta kaipaa yhä kotiseutunsa maisemia ja pitää niitä kaikkia muita kauniimpina.",
        "options": [
          "Kylässä hyvä, mutta kotona paras.",
          "Oma tupa, oma lupa.",
          "Kaikki tiet Turkuun vie.",
          "Oma maa mansikka, muu maa mustikka."
        ],
        "correctIndex": 3,
        "hint": "Marjat vertaavat kotimaata ja vierasta maata.",
        "explanation": "\"Oma maa mansikka, muu maa mustikka\" kuvaa kiintymystä omaan kotimaahan.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Hyvinkää (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl07-03",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei hevonen häitä kiitä eikä mies yösijaansa\"?",
        "options": [
          "Raskas vaivannäkö tai vieraanvaraisuus jää usein ilman kiitosta.",
          "Matkalaisen ei sovi jäädä vieraaseen taloon yhtä yötä pidemmäksi.",
          "Hevonen väsyy juhlamatkoilla enemmän kuin peltotöissä.",
          "Häihin ei pidä lähteä ilman omaa kyytiä ja majapaikkaa."
        ],
        "correctIndex": 0,
        "hint": "Hevoselle häät merkitsivät kovaa ajoa, ja yösijan saaja jatkaa aamulla matkaansa.",
        "explanation": "\"Ei hevonen häitä kiitä eikä mies yösijaansa\" toteaa tyynesti, ettei kaikesta vaivasta tai avusta saa kiitosta.",
        "origin": "Kerätty: Soini (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl07-04",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Matti naureskelee yksinään naapurinsa kommellukselle, mutta kukaan muu ei yhdy nauruun, ja pian Mattikin vaikenee nolona.",
        "options": [
          "Hullu paljon nauraa, viisas vähän virnauttaa.",
          "Ei yksi kauan naura.",
          "Ei yksi kauan riitele.",
          "Porulla lapsi puolensa pitää."
        ],
        "correctIndex": 1,
        "hint": "Yksin naurava lopettaa pian.",
        "explanation": "\"Ei yksi kauan naura\" – nauru on yhteistä, ja yksin naurava lopettaa pian.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Padasjoki (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl07-05",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Aamurusko pilvipäivä, …\"",
        "options": [
          "iltarusko poutapäivä",
          "iltarusko sadepäivä",
          "aamurusko poutapäivä",
          "iltarusko tuulipäivä"
        ],
        "correctIndex": 0,
        "hint": "Aamu ja ilta, pilvi ja pouta.",
        "explanation": "\"Aamurusko pilvipäivä, iltarusko poutapäivä\" on vanha säämerkki: aamun rusko ennustaa pilvistä, illan rusko poutaa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kuopion pit. (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl07-06",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Kiusa kiertää …\"",
        "options": [
          "naapurin kuppiin",
          "omaan taskuun",
          "toisen kuppiin",
          "omaan kuppiin"
        ],
        "correctIndex": 3,
        "hint": "Kiusa palaa kiusaajalle.",
        "explanation": "\"Kiusa kiertää omaan kuppiin\" – toisen kiusaaminen kääntyy lopulta itseä vastaan.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kuru (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl07-07",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ennen virsta väärään kuin …\"",
        "options": [
          "virsta vaaraan",
          "vaaksa väärään",
          "vaaksa vaaraan",
          "syli vaaraan"
        ],
        "correctIndex": 2,
        "hint": "Virsta on pitkä matka, vaaksa lyhyt.",
        "explanation": "\"Ennen virsta väärään kuin vaaksa vaaraan\" – on parempi kiertää pitkäkin matka kuin ottaa pienikin riski.",
        "source": "https://fi.wikiquote.org/wiki/Suomenkielisi%C3%A4_sananlaskuja",
        "origin": "Kerätty: Vilppula (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl07-08",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Kerran tie ja …\"",
        "options": [
          "kerran katso",
          "kahdesti katso",
          "kahdesti kulje",
          "kolmesti katso"
        ],
        "correctIndex": 1,
        "hint": "Tie kuljetaan kerran, mutta katsotaan kahdesti.",
        "explanation": "\"Kerran tie ja kahdesti katso\" neuvoo katsomaan tarkasti ennen kuin lähtee kulkemaan.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Koivisto (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl07-09",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Siitä yli, mistä …\"",
        "options": [
          "aita matalin",
          "aita korkein",
          "tie levein",
          "portti auki"
        ],
        "correctIndex": 0,
        "hint": "Helpoin kohta ylittää aita.",
        "explanation": "\"Siitä yli, mistä aita matalin\" – helpoin tapa valitaan usein, joskus liiankin helposti.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Alavus (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl07-10",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Suuton ja kieletön puhelee, korvaton kuulee. Kaikki maailman kielet hallitsee ja nopeasti vastaa.\" Mikä se on?",
        "options": [
          "Tuuli",
          "Puhelin",
          "Varjo",
          "Kaiku"
        ],
        "correctIndex": 3,
        "hint": "Se vastaa, kun huudat kalliolle tai metsään.",
        "explanation": "Kaiku toistaa äänen ilman suuta ja kieltä ja \"vastaa\" millä kielellä tahansa.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      }
    ]
  },
  {
    "level": 8,
    "title": "Koti, suku ja työ",
    "diff": 3,
    "intro": "Kodin, suvun ja työn sananlaskujen merkityksiä.",
    "items": [
      {
        "id": "sl08-01",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei vieras pöytää poikki syö\"?",
        "options": [
          "Vierailulle mennessä kannattaa syödä kotona etukäteen.",
          "Vieraan pitää tuoda omat eväät.",
          "Vieraan tarjoaminen ei köyhdytä taloa.",
          "Usein vieraileva ihminen jää toisten ylläpidettäväksi."
        ],
        "correctIndex": 2,
        "hint": "Ajattele vieraanvaraisuutta.",
        "explanation": "Sananlasku rohkaisee vieraanvaraisuuteen: vieraan ruoka ei vie taloa köyhyyteen.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Juva (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl08-02",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Naapurit ovat riidelleet aidan paikasta vuosia, ja sukulaiset ovat asettuneet kumpikin omalle puolelleen.",
        "options": [
          "Ei vieras pöytää poikki syö.",
          "Suku se pahin on.",
          "Eri kylä, eri tapa.",
          "Toinen tupa, toinen tapa."
        ],
        "correctIndex": 1,
        "hint": "Riita on lähellä, omien kesken.",
        "explanation": "\"Suku se pahin on\" sanoo, että pahimmat riidat syntyvät usein omien sukulaisten kanssa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Sodankylä (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl08-03",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Porstuasta talon tavat tunnetaan\"?",
        "options": [
          "Talon järjestys ja tavat näkyvät jo eteisestä.",
          "Porstua on talon tärkein huone.",
          "Vieraat jätetään porstuaan odottamaan.",
          "Talon tavat opitaan vasta tuvassa."
        ],
        "correctIndex": 0,
        "hint": "Porstua on eteinen.",
        "explanation": "Jo eteisen siisteydestä ja järjestyksestä näkee, miten talossa eletään.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Oulu (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl08-04",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Kyläyhdistyksen talkoisiin tulee vieras, joka alkaa heti kertoa, miten kaikki pitäisi tehdä toisin.",
        "options": [
          "Suku se pahin on.",
          "Kylän ruoka jää kynnykselle.",
          "Toinen tupa, toinen tapa.",
          "Näkijänä on vieras kylässä."
        ],
        "correctIndex": 3,
        "hint": "Vieras huomaa helposti sen, mihin talonväki on tottunut.",
        "explanation": "\"Näkijänä on vieras kylässä\" tarkoittaa, että ulkopuolinen näkee asiat eri silmin – joskus tarkemmin, joskus vain arvostellen.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Leppävirta (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl08-05",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Sukulainen on pahempi sutta\"?",
        "options": [
          "Vaikeina aikoina vain sukulaisiin voi turvautua.",
          "Sukulaisten kesken tulee harvoin erimielisyyksiä.",
          "Sukulaisten kanssa voi joutua pahempiin riitoihin kuin vieraiden.",
          "Vieras ihminen kohtelee sinua aina huonommin kuin oma suku."
        ],
        "correctIndex": 2,
        "hint": "Vertaa sutta ja sukulaista.",
        "explanation": "Vanha sananlasku kuvaa sitä, että sukulaisten väliset riidat voivat olla katkerampia kuin vieraiden.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Viipuri (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl08-06",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ahkeralla hämähäkillä on suuri verkko\"?",
        "options": [
          "Hämähäkit ovat ahkeria eläimiä.",
          "Ahkera saa työnsä tuloksena paljon aikaan.",
          "Suuri verkko on merkki huolimattomuudesta.",
          "Ahkera joutuu tekemään turhaa työtä."
        ],
        "correctIndex": 1,
        "hint": "Verkko on hämähäkin työn tulos.",
        "explanation": "Mitä ahkerammin hämähäkki kutoo, sitä suurempi verkko sillä on – samoin ahkeran ihmisen työn jälki näkyy.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Vanaja (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl08-07",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Leena on yrittänyt aloittaa uutta harrastusta jo kolme kertaa ja luovuttanut aina. Nyt hän arastelee aloittaa uudelleen, mutta ystävä rohkaisee.",
        "options": [
          "Yrittänyttä ei laiteta.",
          "Lopussa kiitos seisoo.",
          "Ei yksi pääsky kesää tee.",
          "Laiska työnsä huomiseen lykkää."
        ],
        "correctIndex": 0,
        "hint": "Yritys itsessään on arvokas, vaikka ei onnistuisikaan.",
        "explanation": "\"Yrittänyttä ei laiteta\" tarkoittaa, ettei yrittävää ihmistä pidä moittia.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Pihtipudas (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl08-08",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Rakko on laiskan kämmenessä\"?",
        "options": [
          "Kova työ tekee rakkoja käsiin.",
          "Laiska tekee työtä käsineet kädessä.",
          "Rakot paranevat levossa.",
          "Laiska valittaa vaivojaan, vaikka ei ole tehnyt työtä."
        ],
        "correctIndex": 3,
        "hint": "Kenelle rakot oikeasti syntyvät – sille, joka tekee työtä, vai sille, joka välttelee sitä?",
        "explanation": "Työn tekijän käsiin tulee känsä, mutta laiska valittaa rakkoja, joita ei ole ansainnut.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Tuusniemi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl08-09",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Lapsi oppii kotona vanhemmiltaan saman tavan puhua ja toimia kuin he itse.",
        "options": [
          "Ei korppi pesten valkene.",
          "Kyllä kettukin kerran satimeen jää.",
          "Mitä emo edellä, sitä pennut perässä.",
          "Ei kukko käskien laula."
        ],
        "correctIndex": 2,
        "hint": "Emo kulkee edellä ja pennut seuraavat.",
        "explanation": "\"Mitä emo edellä, sitä pennut perässä\" – lapset ottavat mallia vanhemmistaan.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Mäntyharju (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl08-10",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei vene soutajatta …\"",
        "options": [
          "pysy",
          "kulje",
          "kaadu",
          "uppoa"
        ],
        "correctIndex": 1,
        "hint": "Vene tarvitsee soutajan.",
        "explanation": "\"Ei vene soutajatta kulje\" – mikään ei etene ilman tekijää.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Liperi (SKS Kansanrunousarkisto, julk. 1978)"
      }
    ]
  },
  {
    "level": 9,
    "title": "Raha ja eläimet",
    "diff": 3,
    "intro": "Rahan ja eläinten sananlaskujen merkityksiä.",
    "items": [
      {
        "id": "sl09-01",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Rahattoman kauppa on kallis\"?",
        "options": [
          "Köyhä joutuu usein maksamaan ostoksistaan enemmän.",
          "Köyhällä ei ole varaa käydä kaupassa.",
          "Rahaton ei osaa tehdä kauppoja.",
          "Vähävaraisen kannattaa odottaa hinnanalennuksia ennen ostamista."
        ],
        "correctIndex": 0,
        "hint": "Ajattele esimerkiksi ostamista velaksi tai pienissä erissä.",
        "explanation": "Kun ei voi ostaa kerralla tai valita edullisinta, ostokset tulevat usein kalliimmiksi.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Soini (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl09-02",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Rikas isäntä kehuskelee kylällä omaisuudellaan, mutta vanha emäntä toteaa hiljaa, ettei oikea varallisuus kaipaa mainostusta.",
        "options": [
          "Aina ahne köyhä on.",
          "Pennissä markan alku.",
          "Ei raha tule huutamalla.",
          "Ei rikas rahojaan kehu."
        ],
        "correctIndex": 3,
        "hint": "Kehuja ei ole se, jolla on eniten.",
        "explanation": "\"Ei rikas rahojaan kehu\" – todellinen varallisuus ei tarvitse kerskailua.",
        "source": "https://fi.wikiquote.org/wiki/Suomenkielisi%C3%A4_sananlaskuja",
        "origin": "Kerätty: Pori (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl09-03",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Aina ahne köyhä on\"?",
        "options": [
          "Ahneus johtaa aina köyhyyteen.",
          "Köyhät ovat ahneempia kuin rikkaat.",
          "Ahne ei ole koskaan tyytyväinen siihen, mitä hänellä on.",
          "Ahne kerää paljon omaisuutta."
        ],
        "correctIndex": 2,
        "hint": "Kyse on tyytyväisyydestä, ei vain rahamäärästä.",
        "explanation": "Ahne haluaa aina lisää, joten hän tuntee itsensä köyhäksi, vaikka hänellä olisi paljon.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Soini (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl09-04",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Nuukuus on hyvä, vaan saituus on suuri paha\"?",
        "options": [
          "Säästäväisyys on aina pahasta.",
          "Kohtuullinen säästäväisyys on hyväksi, mutta kitsaus on paha asia.",
          "Saituus on hyvä tapa säästää.",
          "Nuukuus ja saituus ovat sama asia."
        ],
        "correctIndex": 1,
        "hint": "Erota säästäväisyys ja kitsaus.",
        "explanation": "Nuuka pitää huolta omastaan, mutta saita ei raaski antaa mitään edes tarpeeseen.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Sysmä (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl09-05",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Pekka osti halvat saappaat, jotka hajosivat kuukaudessa, ja joutui ostamaan uudet.",
        "options": [
          "Halpa työ tulee tyyriiksi.",
          "Rahattoman kauppa on kallis.",
          "Pennissä markan alku.",
          "Ei rikas rahojaan kehu."
        ],
        "correctIndex": 0,
        "hint": "Halpa ei aina ole edullista.",
        "explanation": "\"Halpa työ tulee tyyriiksi\" – halpa ja huono joudutaan usein korvaamaan pian uudella.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kauhava (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl09-06",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Kahvi on kova veromies talossa\"?",
        "options": [
          "Pieniltä tuntuvat jokapäiväiset nautinnot kuluttavat vähitellen paljon rahaa.",
          "Verojen maksuun kuluu talossa enemmän rahaa kuin ruokaan.",
          "Vieraiden kestitseminen on talon suurin kunnia-asia.",
          "Kaupasta ostettu tavara on aina arvokkaampaa kuin omasta maasta saatu."
        ],
        "correctIndex": 0,
        "hint": "Veromies vie rahaa säännöllisesti, vaikka kertaerä ei tuntuisi suurelta.",
        "explanation": "\"Kahvi on kova veromies talossa\" muistuttaa, että jatkuva pikkuostelu verottaa taloutta yllättävän paljon.",
        "origin": "Kerätty: Askola (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl09-07",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Hiiren itku on kissan ilo\"?",
        "options": [
          "Vahvempi auttaa yleensä heikompaa tämän ollessa pulassa.",
          "Surullinen ihminen tarvitsee toisten lohdutusta.",
          "Toisen vahinko tai suru voi olla toisen onni.",
          "Muiden suru saa ihmisen arvostamaan omaa onneaan."
        ],
        "correctIndex": 2,
        "hint": "Mieti, kuka itkee ja kuka iloitsee.",
        "explanation": "Kun hiiri joutuu kissan kynsiin, hiiri itkee ja kissa iloitsee – toisen tappio on toisen voitto.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kiuruvesi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl09-08",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Kaksi isäntää keskustelee säästämisestä: toinen säästää järkevästi ja vaurastuu, toinen kitsastelee väärässä paikassa ja menettää tulonsa.",
        "options": [
          "Tarkkuus köyhyttää ja tarkkuus rikastuttaa.",
          "Rahattoman kauppa on kallis.",
          "Ei rikas rahojaan kehu.",
          "Hiiren itku on kissan ilo."
        ],
        "correctIndex": 0,
        "hint": "Sananlasku tarkastelee säästäväisyyden kahta eri puolta.",
        "explanation": "\"Tarkkuus köyhyttää ja tarkkuus rikastuttaa\" muistuttaa, että viisas tarkkuus tuo vaurautta, mutta vääränlainen nuukuus voi kostautua.",
        "origin": "Kerätty: Vimpeli (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl09-09",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Kyllä kettukin kerran satimeen jää\"?",
        "options": [
          "Viekkainkin jää lopulta kiinni tai joutuu vastuuseen.",
          "Ovela ihminen selviää aina seurauksitta.",
          "Virheen välttääkseen kannattaa toimia varovaisesti.",
          "Kettu osaa välttää kaikki satimet."
        ],
        "correctIndex": 0,
        "hint": "Kettu on viekkauden vertauskuva.",
        "explanation": "Vaikka kettu on ovela, kerran sekin jää kiinni – samoin käy viekkaalle ihmiselle.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Forssa (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl09-10",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Horjahtaahan elukkakin neljältä jalalta, saatikka ihminen kahdelta\"?",
        "options": [
          "Eläimiä pitää kohdella varovaisemmin kuin ihmisiä.",
          "Nelijalkaiset ovat varmempia kulkijoita.",
          "Kokeneen ihmisen virheille ei pidä antaa anteeksi.",
          "Kukaan ei ole erehtymätön, sillä eläinkin voi kompastua."
        ],
        "correctIndex": 3,
        "hint": "Elukalla on neljä jalkaa, ihmisellä kaksi.",
        "explanation": "Jos nelijalkainenkin eläin voi horjahtaa, ei ole ihme, että ihminen kahdella jalallaan erehtyy.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Helsinki (SKS Kansanrunousarkisto, julk. 1978)"
      }
    ]
  },
  {
    "level": 10,
    "title": "Puhe, aika ja maltti",
    "diff": 3,
    "intro": "Puheen, ajan ja maltin sananlaskuja.",
    "items": [
      {
        "id": "sl10-01",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Kahdesti ajatella, kerran puhua\"?",
        "options": [
          "Puhua pitää kahdesti, jotta asia ymmärretään.",
          "Ajatukset pitää sanoa heti.",
          "Asia kannattaa harkita huolellisesti ennen kuin sen sanoo ääneen.",
          "Puhuminen on tärkeämpää kuin ajattelu."
        ],
        "correctIndex": 2,
        "hint": "Kumpi tehdään useammin, ajattelu vai puhuminen?",
        "explanation": "Vanha ohje neuvoo harkitsemaan kahteen kertaan ennen kuin puhuu kerran.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Lappajärvi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl10-02",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ajattelemattoman suussa ei ole porstuaa\"?",
        "options": [
          "Ajattelematon ihminen kuuntelee mieluummin kuin puhuu.",
          "Ajattelematon puhuu suoraan kaiken, mitä mieleen tulee.",
          "Ajattelematon ihminen pysyy mieluiten omissa oloissaan kotona.",
          "Ajattelematon ihminen karttaa keskustelua vieraiden kanssa."
        ],
        "correctIndex": 1,
        "hint": "Porstua on eteinen, joka on tuvan ja pihan välissä.",
        "explanation": "Niin kuin porstua on välitila, ajattelemattoman puheen ja ajatuksen välissä ei ole mitään pidäkettä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Nurmes (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl10-03",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Mies lupasi auttaa naapuriaan katon korjauksessa ja tuli sovittuna päivänä paikalle, vaikka satoi.",
        "options": [
          "Sanansa mies pitää.",
          "Ajattele ensin ja puhu sitten.",
          "Puhumaton hulluista viisain.",
          "Puolet totta leikissä."
        ],
        "correctIndex": 0,
        "hint": "Lupaus pidetään.",
        "explanation": "\"Sanansa mies pitää\" – kunniallinen ihminen tekee niin kuin on luvannut.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Lahdenpohja (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl10-04",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Puolet totta leikissä\"?",
        "options": [
          "Leikki on puoliksi totta ja puoliksi valetta.",
          "Leikkiä ei pidä ottaa vakavasti.",
          "Totta ei saa sanoa leikillä.",
          "Leikillään sanotussa on usein osa totta."
        ],
        "correctIndex": 3,
        "hint": "Mieti, miksi joku sanoo vakavan asian \"leikillään\".",
        "explanation": "Sananlasku muistuttaa, että leikin varjolla voidaan sanoa asioita, joita tarkoitetaan ainakin osittain.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Iisalmi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl10-05",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Kaksi ystävystä on riidellyt, ja toinen suuttui aivan mitättömästä asiasta. Pian hän kuitenkin leppyy yhtä helposti.",
        "options": [
          "Sanansa mies pitää.",
          "Sana auttaa, sana painaa.",
          "Joka syyttä suuttuu, se lahjatta leppyy.",
          "Puolet totta leikissä."
        ],
        "correctIndex": 2,
        "hint": "Suuttuminen ilman syytä ja leppyminen ilman hyvitystä.",
        "explanation": "\"Joka syyttä suuttuu, se lahjatta leppyy\" – aiheeton suuttumus menee ohi ilman sovitteluja.",
        "source": "https://fi.wikiquote.org/wiki/Suomenkielisi%C3%A4_sananlaskuja",
        "origin": "Kerätty: Säkkijärvi (SKS, julk. 2000)"
      },
      {
        "id": "sl10-06",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei hopussa sata ajastaikaa eletä\"?",
        "options": [
          "Jatkuva kiirehtiminen kuluttaa ihmistä, eikä hätiköimällä rakenneta kestävää elämää.",
          "Pitkä ikä vaatii sen, että kaikki työt tehdään nuorena nopeasti valmiiksi.",
          "Vuosisadan aikana ehtii korjata jokaisen kiireessä tehdyn virheen.",
          "Aika kuluu nopeimmin silloin, kun ei ole mitään tekemistä."
        ],
        "correctIndex": 0,
        "hint": "Ajastaika tarkoittaa vuotta; sananlasku toppuuttelee turhaa kiirettä.",
        "explanation": "\"Ei hopussa sata ajastaikaa eletä\" kehottaa kohtuulliseen tahtiin, jotta voimat ja terveys kestävät pitkään.",
        "origin": "Kerätty: Naantali (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl10-07",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Matti pyytää suoraa vastausta kahdelta kyläläiseltä, joista kumpikin puhuu kierrellen ja väistelee totuutta.",
        "options": [
          "Kysy mutkalta, kyllä väärä vastaa.",
          "Sanansa mies pitää.",
          "Puolet totta leikissä.",
          "Ei aikainen myöhästy."
        ],
        "correctIndex": 0,
        "hint": "Sekä mutka että väärä viittaavat kieroiluun.",
        "explanation": "\"Kysy mutkalta, kyllä väärä vastaa\" kuvaa osuvasti tilannetta, jossa kierolta kysyttäessä saa vain yhtä kieron vastauksen.",
        "origin": "Kerätty: Kemi (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl10-08",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei aika ole jäniksen selässä\"?",
        "options": [
          "Tilaisuudet menevät nopeasti ohi, joten pitää toimia heti.",
          "Aika kuluu nopeasti kuin jänis.",
          "Kiire on hyväksi.",
          "Aikaa ei tarvitse jahdata, sillä sitä on käytettävissä."
        ],
        "correctIndex": 3,
        "hint": "Jäniksen selässä oleva karkaisi nopeasti.",
        "explanation": "Sananlasku rauhoittaa: aika ei pakene kuin jänis, joten ei ole syytä hätäillä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Pielavesi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl10-09",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei aikainen myöhästy\"?",
        "options": [
          "Aikainen herääjä on aina väsynyt.",
          "Myöhästyminen ei haittaa.",
          "Ajoissa liikkeelle lähtevä ehtii perille.",
          "Aikainen voi myöhästyä helposti."
        ],
        "correctIndex": 2,
        "hint": "Aikainen ja myöhästyminen ovat vastakohtia.",
        "explanation": "Kun lähtee ajoissa, ei myöhästy.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Naantali (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl10-10",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Kaksi keskellä juoksee, kaksitoista reunalla seisoo.\" Mikä se on?",
        "options": [
          "Kompassi",
          "Kello",
          "Aurinkokello",
          "Vuosi"
        ],
        "correctIndex": 1,
        "hint": "Keskellä liikkuvat viisarit.",
        "explanation": "Kellon kaksi viisaria kulkevat keskellä, ja kaksitoista numeroa seisovat reunalla.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/arvoituksia_ja_kompakysymyksia.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      }
    ]
  },
  {
    "level": 11,
    "title": "Luonto, ruoka ja vuodenajat",
    "diff": 3,
    "intro": "Luonnon, ruoan ja vuodenaikojen sananlaskuja.",
    "items": [
      {
        "id": "sl11-01",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Uusi lumi on vanhan lumen surma\"?",
        "options": [
          "Uusi lumisade sulattaa tai peittää alleen aiemman lumen.",
          "Uusi lumi on vaarallisempaa kuin vanha.",
          "Lumi sulaa aina keväällä.",
          "Vanha lumi on kovempaa kuin uusi."
        ],
        "correctIndex": 0,
        "hint": "Mieti, mitä tapahtuu, kun uutta lunta sataa vanhan päälle.",
        "explanation": "Kun uutta lunta sataa, vanha lumi jää sen alle ja sulaa – uusi syrjäyttää vanhan.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Lavia (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl11-02",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Heinäväki katsoo taivaalle ja toivoo poutaa, sillä sateella heinät eivät kuivu.",
        "options": [
          "Talvi pitää tapansa, niin kuin astia makunsa.",
          "Uusi lumi on vanhan lumen surma.",
          "Kevät keikkuen tulevi, suvi suuta vääristellen.",
          "Pouta on paras heinämies."
        ],
        "correctIndex": 3,
        "hint": "Heinänteossa sää ratkaisee paljon.",
        "explanation": "\"Pouta on paras heinämies\" – kuiva sää auttaa heinänteossa enemmän kuin mikään muu.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Renko (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl11-03",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Halla hanhen varpaassa, …\"",
        "options": [
          "syksy joutsenen siivessä",
          "talvi hanhen takissa",
          "talvi joutsenen takissa",
          "kesä joutsenen varpaassa"
        ],
        "correctIndex": 2,
        "hint": "Hanhi ja joutsen, varvas ja takki.",
        "explanation": "\"Halla hanhen varpaassa, talvi joutsenen takissa\" – muuttolintujen lähtö kertoo hallan ja talven tulosta.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kuhmoinen (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl11-04",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Helmikuun hellät tuulet maaliskuulla maksetaan\"?",
        "options": [
          "Maaliskuussa tuulee aina enemmän kuin helmikuussa.",
          "Helmikuun lauha sää kostautuu usein maaliskuun kylmyytenä.",
          "Helmikuun kovat pakkaset ennakoivat aikaista kevättä.",
          "Helmikuun myrskyt lupaavat tyyntä säätä maaliskuuksi."
        ],
        "correctIndex": 1,
        "hint": "Mieti, mitä \"maksaminen\" tässä tarkoittaa.",
        "explanation": "Jos helmikuu on leuto, maaliskuu tuo usein pakkaset takaisin.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Suomussalmi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl11-05",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Taivaalle nousee synkkä ukkospilvi, joka menee ohi kuivana, mutta seuraavan päivän tasaisen harmaa pilvi kastelee pellot läpikotaisin.",
        "options": [
          "Harmaa pilvi sataa, musta muuten hirvittää.",
          "Uusi lumi on vanhan lumen surma.",
          "Pouta on paras heinämies.",
          "Ei makeaa mahan täydeltä."
        ],
        "correctIndex": 0,
        "hint": "Sananlasku vertaa kahdenlaista pilveä.",
        "explanation": "\"Harmaa pilvi sataa, musta muuten hirvittää\" on vanha sääkokemus: pelottavin pilvi ei aina tuo sadetta, vaan tasainen harmaa pilvi.",
        "origin": "Kerätty: Värtsilä (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl11-06",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Mikä talvella syntyy, kesällä kuolee ja juuret ylöspäin kasvaa?\" Mikä se on?",
        "options": [
          "Lumiukko",
          "Kuura",
          "Routa",
          "Jääpuikko"
        ],
        "correctIndex": 3,
        "hint": "Se riippuu räystäästä.",
        "explanation": "Jääpuikko syntyy talvella, sulaa kesällä ja kasvaa ylhäältä alaspäin, ikään kuin juuret ylöspäin.",
        "source": "https://vahvike.fi/wp-content/uploads/sites/3/2025/09/suomalaisia_arvoituksia-1.pdf",
        "origin": "Suomalainen kansanperinne (Elias Lönnrot 1851 / Vahvike)"
      },
      {
        "id": "sl11-07",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Viimeinen pala makein\"?",
        "options": [
          "Hyvä asia kannattaa lopettaa ennen kuin siihen ehtii kyllästyä.",
          "Ruoka pitää syödä loppuun.",
          "Lopussa oleva tuntuu usein parhaalta.",
          "Makea syödään viimeisenä."
        ],
        "correctIndex": 2,
        "hint": "Mieti, miltä viimeinen pala tuntuu, kun ruoka on hyvää.",
        "explanation": "Kun herkku on loppumassa, viimeinen pala tuntuu erityisen hyvältä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Savonlinna (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl11-08",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Emäntä leipoo hyvää puuroa, mutta puuropadan peseminen on työlästä.",
        "options": [
          "Nälkä on hyvä kokki.",
          "Puuro on hyvä ruoka, mutta paha pata pestä.",
          "Viimeinen pala makein.",
          "Kohtuus kaikessa."
        ],
        "correctIndex": 1,
        "hint": "Hyvä ruoka, ikävä jälkityö.",
        "explanation": "\"Puuro on hyvä ruoka, mutta paha pata pestä\" – hyväänkin asiaan voi liittyä ikävä puoli.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Tottijärvi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl11-09",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei makeaa mahan täydeltä\"?",
        "options": [
          "Hyvääkään ei pidä ottaa liikaa.",
          "Makeaa ei saa syödä lainkaan.",
          "Makea täyttää mahan nopeasti.",
          "Makea ruoka on epäterveellistä."
        ],
        "correctIndex": 0,
        "hint": "Mieti kohtuutta.",
        "explanation": "Makeakin alkaa tympiä, jos sitä syö liikaa – kaikessa tarvitaan kohtuutta.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Ylöjärvi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl11-10",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Retkeläiset ovat kulkeneet koko päivän syömättä, ja illalla teltassa nälkä pitää heidät hereillä.",
        "options": [
          "Suola ruoan kunnia.",
          "Viimeinen pala makein.",
          "Kohtuus on paras makkarassakin.",
          "Ei nälkäistä nukuta."
        ],
        "correctIndex": 3,
        "hint": "Nälkäinen ei saa unta.",
        "explanation": "\"Ei nälkäistä nukuta\" – nälkä pitää hereillä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Ylitornio (SKS Kansanrunousarkisto, julk. 1978)"
      }
    ]
  },
  {
    "level": 12,
    "title": "Oppi, ihmiset ja antaminen",
    "diff": 3,
    "intro": "Oppimisen, ihmisten ja antamisen sananlaskuja.",
    "items": [
      {
        "id": "sl12-01",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Parempi kokema kuin lukema\"?",
        "options": [
          "Lukeminen on tärkeämpää kuin kokemus.",
          "Kokemus ei opeta mitään.",
          "Oma kokemus opettaa enemmän kuin pelkkä lukeminen.",
          "Kirjat ovat kokemusta parempia."
        ],
        "correctIndex": 2,
        "hint": "Kokema on koettua, lukema luettua.",
        "explanation": "Itse koettu jää mieleen paremmin kuin kirjoista luettu.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Tuusniemi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl12-02",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Nähnyt kuullutta parempi\"?",
        "options": [
          "Näkeminen on helpompaa kuin kuuleminen.",
          "Omin silmin nähty on luotettavampaa kuin kuultu puhe.",
          "Kuultu on aina totta.",
          "Nähty unohtuu nopeammin kuin kuultu."
        ],
        "correctIndex": 1,
        "hint": "Kumpi on varmempi: oma silmä vai toisen kertomus?",
        "explanation": "Sananlasku muistuttaa, että huhuihin ei pidä luottaa yhtä paljon kuin siihen, minkä on itse nähnyt.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Pielisjärvi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl12-03",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Eläkkeellä oleva mies epäröi lähteä kansalaisopiston kurssille, koska pelkää olevansa liian vanha oppimaan uutta. Ystävä rohkaisee.",
        "options": [
          "Ei oppi tyhmemmäksi tee.",
          "Nuorena vihta väännettävä.",
          "Nähnyt kuullutta parempi.",
          "Ojennuksesta oppii, vahingosta viisastuu."
        ],
        "correctIndex": 0,
        "hint": "Oppimisesta ei ole haittaa.",
        "explanation": "\"Ei oppi tyhmemmäksi tee\" – uuden oppiminen ei ole koskaan vahingoksi, oli ikä mikä tahansa.",
        "source": "https://fi.wikiquote.org/wiki/Suomenkielisi%C3%A4_sananlaskuja",
        "origin": "Kerätty: Turku (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl12-04",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Vanha kalastaja tietää kokemuksesta, milloin järvellä kannattaa lähteä verkkoja kokemaan, vaikka nuoret eivät usko häntä.",
        "options": [
          "Ei oppi ole taakaksi.",
          "Nuorena vihta väännettävä.",
          "Ojennuksesta oppii, vahingosta viisastuu.",
          "Kokenut onnensa tietää."
        ],
        "correctIndex": 3,
        "hint": "Kokemus tuo tietoa.",
        "explanation": "\"Kokenut onnensa tietää\" – kokemusta saanut tietää, mihin voi luottaa.",
        "source": "https://fi.wikiquote.org/wiki/Suomenkielisi%C3%A4_sananlaskuja",
        "origin": "Kerätty: Parikkala (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl12-05",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Näkö, koko nähtävillä, tavat tietymättömillä\"?",
        "options": [
          "Ihmisen ulkonäkö näkyy heti, mutta luonne ja tavat paljastuvat vasta ajan myötä.",
          "Tuntemattomaan ihmiseen kannattaa tutustua ensin kauempaa.",
          "Suuri koko herättää kunnioitusta, vaikka käytös olisi puutteellista.",
          "Hyvät tavat opitaan parhaiten katsomalla muiden esimerkkiä."
        ],
        "correctIndex": 0,
        "hint": "Sananlasku asettaa vastakkain ulkoisen olemuksen ja sisäiset tavat.",
        "explanation": "\"Näkö, koko nähtävillä, tavat tietymättömillä\" muistuttaa, ettei pelkkä ensivaikutelma kerro ihmisen luonteesta.",
        "origin": "Kerätty: Joroinen (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl12-06",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei pimeä silmää ota eikä hämärä häntää katkaise\"?",
        "options": [
          "Pimeää tai epävarmaa hetkeä ei kannata turhaan pelätä; rauhallisesti selviten pääsee eteenpäin.",
          "Pimeällä liikkuessa pitää varoa eläimiä enemmän kuin päiväsaikaan.",
          "Hämärässä tehty työ jää väistämättä keskeneräiseksi.",
          "Ilta on parempaa matka-aikaa kuin varhainen aamu."
        ],
        "correctIndex": 0,
        "hint": "Sananlasku rohkaisee kulkijaa, joka arastelee illan tuloa.",
        "explanation": "\"Ei pimeä silmää ota eikä hämärä häntää katkaise\" on leikkisä rohkaisu, ettei hämärästä koidu todellista vahinkoa.",
        "origin": "Kerätty: Sodankylä (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl12-07",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Hullu paljon nauraa, viisas vähän virnauttaa\"?",
        "options": [
          "Tyhmä nauraa äänekkäästi, viisas hymyilee hillitysti.",
          "Viisas ei naura koskaan.",
          "Iloinen nauru kertoo ihmisen älykkyydestä.",
          "Viisas nauraa enemmän kuin hullu."
        ],
        "correctIndex": 0,
        "hint": "Virnauttaa tarkoittaa hymähtää tai hymyillä.",
        "explanation": "Sananlasku kuvaa, että viisas suhtautuu asioihin hillitymmin kuin se, joka nauraa kaikelle.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kangasniemi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl12-08",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Kokouksessa yksi mies huutaa ja meluaa, kun taas vieressä istuva viisas vanhus kuuntelee tarkasti ja huomaa pienetkin asiat.",
        "options": [
          "Kun hiljainen suuttuu, niin maailma muuttuu.",
          "Ylpeys käy lankeemuksen edellä.",
          "Luulo on valheen kranni.",
          "Hullu huutaa, viisas kuulee vähemmänkin."
        ],
        "correctIndex": 3,
        "hint": "Huutaja ei kuule, kuuntelija kuulee.",
        "explanation": "\"Hullu huutaa, viisas kuulee vähemmänkin\" – viisas kuuntelee, kun toinen vain meluaa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Joensuu (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl12-09",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Parempi pieni anti kuin suuri lupaus\"?",
        "options": [
          "Suuri lupaus on parempi kuin pieni lahja.",
          "Lahjoja ei pidä antaa pieninä.",
          "Pieni mutta toteutunut lahja tai apu on arvokkaampi kuin suuri lupaus.",
          "Lupaus on sama kuin anti."
        ],
        "correctIndex": 2,
        "hint": "Kumpi on parempi: annettu pieni vai luvattu suuri?",
        "explanation": "Pieni teko, joka toteutuu, on arvokkaampi kuin suuri lupaus, joka jää täyttämättä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Vihti (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl12-10",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Annettu mikä luvattu\"?",
        "options": [
          "Annetun voi ottaa takaisin.",
          "Lupaus velvoittaa yhtä paljon kuin jo annettu.",
          "Lupausta ei tarvitse pitää.",
          "Lahja on sama kuin lupaus, jos se on pieni."
        ],
        "correctIndex": 1,
        "hint": "Lupaus sitoo.",
        "explanation": "Kun jotain on luvattu, se pitää antaa, aivan kuin se olisi jo annettu.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Askola (SKS Kansanrunousarkisto, julk. 1978)"
      }
    ]
  },
  {
    "level": 13,
    "title": "Sopu, matka ja sää",
    "diff": 3,
    "intro": "Sovun, matkan ja sään sananlaskujen merkityksiä ja tilanteita.",
    "items": [
      {
        "id": "sl13-01",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Viepä se koski rikkojakin\"?",
        "options": [
          "Vahva virta tai suuri muutos kuljettaa mukanaan myös vähäpätöiset ja heikommat asiat.",
          "Kosken laskeminen vaatii aina täysin ehjän ja tukevan veneen.",
          "Pienet roskat pysäyttävät lopulta nopeankin virtauksen.",
          "Luonnonvoimat kohtelevat kovia esteitä lempeämmin kuin hauraita."
        ],
        "correctIndex": 0,
        "hint": "Rikka tarkoittaa roskaa tai pientä murusta.",
        "explanation": "\"Viepä se koski rikkojakin\" muistuttaa, että suuri liike tai voima tempaa mukaansa pienemmätkin kulkijat ja asiat.",
        "origin": "Kerätty: Joroinen (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl13-02",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Lupa kysyä, vaikkei vara ostaa\"?",
        "options": [
          "Kysyä saa vain, jos ostaa.",
          "Asiakkaan pitää ostaa jotain, jos myyjä on käyttänyt aikaansa häneen.",
          "Köyhä ei saa kysyä hintaa.",
          "Kysyminen on sallittua, vaikka ei aikoisi tai voisi ostaa."
        ],
        "correctIndex": 3,
        "hint": "Kysyminen ei velvoita ostamaan.",
        "explanation": "Kaupassa saa kysyä hintaa, vaikka rahat eivät riittäisi ostoon.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Tampere (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl13-03",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Mitä ennen juhannusta sataa, se sataa laariin\"?",
        "options": [
          "Juhannuksen sade pilaa viljan.",
          "Ennen juhannusta tarvitaan kuivaa säätä, jotta vilja kasvaa hyvin.",
          "Juhannusta edeltävä sade on hyväksi viljasadolle.",
          "Juhannuksena ei saa sataa."
        ],
        "correctIndex": 2,
        "hint": "Laari on viljalaari.",
        "explanation": "Alkukesän sade auttaa viljaa kasvamaan, joten se \"sataa laariin\" eli tuo satoa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Tyrväntö (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl13-04",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Aatto juhlaa korkeampi\"?",
        "options": [
          "Aatto on juhlaa tärkeämpi kirkollisesti.",
          "Juhlan odotus voi olla juhlaa itseäänkin suurempi.",
          "Aattona ei saa juhlia.",
          "Juhla on aina aattoa parempi."
        ],
        "correctIndex": 1,
        "hint": "Aatto on juhlaa edeltävä päivä.",
        "explanation": "Juhlan odotus ja valmistelu voivat tuntua itse juhlaa suuremmilta.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kuru (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl13-05",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Joka siemenensä syö, se talonsa myy\"?",
        "options": [
          "Se, joka kuluttaa siemenviljan, menettää tulevan sadon ja joutuu pulaan.",
          "Siemenet pitää syödä ennen kylvöä.",
          "Talon voi pelastaa myymällä ylimääräiset siemenet.",
          "Uuden siemenviljan voi korvata lainaamalla rahaa naapureilta."
        ],
        "correctIndex": 0,
        "hint": "Siemenestä kasvaa uusi sato.",
        "explanation": "Jos siemenvilja syödään, ei ole mitään kylvettävää, ja talo voi joutua myyntiin.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Laukaa (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl13-06",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Kylässä vietetään harvoin suuria juhlia, ja vanha emäntä toteaa, että arki on tavallista ja juhla harvinaista.",
        "options": [
          "Aatto juhlaa korkeampi.",
          "Pouta pilvien perästä.",
          "Ei aina ole rekikeli, vaikka järvet on jäässä.",
          "Harva päivä hääpäivä."
        ],
        "correctIndex": 3,
        "hint": "Hääpäivä on juhlapäivä.",
        "explanation": "\"Harva päivä hääpäivä\" – juhlapäivät ovat harvassa, ja arki on tavallista.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Pori (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl13-07",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei yksi kauan riitele\"?",
        "options": [
          "Yksi ihminen riitelee pitkään.",
          "Riita kestää aina kauan.",
          "Riitaan tarvitaan kaksi, ja yksin riitelijä lopettaa pian.",
          "Riitaa ei pidä aloittaa yksin."
        ],
        "correctIndex": 2,
        "hint": "Riita tarvitsee vastapuolen.",
        "explanation": "Jos toinen ei vastaa riitaan, riita loppuu pian.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Padasjoki (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl13-08",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Kaksi sisarusta on riidellyt perinnöstä, ja sovittelija ehdottaa, että on parempi sopia reilusti ja erota kuin jatkaa riitaa.",
        "options": [
          "Kun sopu on hyvä, niin tupa on suuri.",
          "Parempi on hyvä ero kuin paha yhteys.",
          "Ei yksi kauan riitele.",
          "Ei yhden puolen hyvä kauan kestä."
        ],
        "correctIndex": 1,
        "hint": "Hyvä ero on parempi kuin paha yhdessäolo.",
        "explanation": "\"Parempi on hyvä ero kuin paha yhteys\" – sovinnollinen ero on parempi kuin jatkuva riita.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kiihtelysvaara (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl13-09",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei yhdeltä puolen kirvestä hiota\"?",
        "options": [
          "Asia pitää katsoa molemmilta puolilta.",
          "Kirves hiotaan vain yhdeltä puolelta.",
          "Huolellisesti tehty työ kestää pidempään kuin kiireessä tehty.",
          "Riidassa ensimmäisenä puhuva ansaitsee tulla uskotuksi."
        ],
        "correctIndex": 0,
        "hint": "Kirveen terä hiotaan molemmilta puolilta.",
        "explanation": "Niin kuin kirves hiotaan kahdelta puolelta, asiaa pitää tarkastella molempien osapuolten kannalta.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kuhmoinen (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl13-10",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Pilkka sattuu omaan nilkkaan\"?",
        "options": [
          "Pilkka sattuu aina siihen, jota pilkataan.",
          "Heikomman pilkkaaminen vahvistaa pilkkaajan asemaa.",
          "Pilkka on harmitonta leikkiä.",
          "Toisen pilkkaaminen kääntyy lopulta pilkkaajaa itseään vastaan."
        ],
        "correctIndex": 3,
        "hint": "Mieti, keneen pilkka lopulta osuu.",
        "explanation": "Sananlasku varoittaa, että toisen pilkkaaminen voi kostautua pilkkaajalle itselleen.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Reisjärvi (SKS Kansanrunousarkisto, julk. 1978)"
      }
    ]
  },
  {
    "level": 14,
    "title": "Sama ajatus, eri sanat",
    "diff": 4,
    "intro": "Etsi sananlasku, joka tarkoittaa samaa kuin annettu sananlasku.",
    "items": [
      {
        "id": "sl14-01",
        "kind": "Sananlasku",
        "type": "pari",
        "prompt": "Mikä sananlasku tarkoittaa samaa kuin \"Penni on markan pohja\"?",
        "options": [
          "Ei raha tule huutamalla.",
          "Aina ahne köyhä on.",
          "Penni on sadan alku.",
          "Ei rikas rahojaan kehu."
        ],
        "correctIndex": 2,
        "hint": "Pienestä alkaa suuri.",
        "explanation": "\"Penni on markan pohja\" ja \"Penni on sadan alku\" sanovat saman asian: suuret summat kertyvät pienistä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Laihia (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl14-02",
        "kind": "Sananlasku",
        "type": "pari",
        "prompt": "Mikä sananlasku tarkoittaa samaa kuin \"Toinen tupa, toinen tapa\"?",
        "options": [
          "Oma tupa, oma lupa.",
          "Eri kylä, eri tapa.",
          "Kylässä hyvä, mutta kotona paras.",
          "Suorin tie paras."
        ],
        "correctIndex": 1,
        "hint": "Molemmissa puhutaan tavoista, jotka vaihtelevat paikasta toiseen.",
        "explanation": "\"Toinen tupa, toinen tapa\" ja \"Eri kylä, eri tapa\" muistuttavat, että jokaisessa talossa ja kylässä on omat tapansa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Juuka (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl14-03",
        "kind": "Sananlasku",
        "type": "pari",
        "prompt": "Mikä sananlasku tarkoittaa samaa kuin \"Kyllä reki varsan neuvoo\"?",
        "options": [
          "Kyllä reki varsan vetämään opettaa.",
          "Ei vene soutajatta kulje.",
          "Ei reki pääse vetäjänsä edelle.",
          "Ei ajettu tie ruohotu."
        ],
        "correctIndex": 0,
        "hint": "Reki ja varsa, neuvoo ja opettaa.",
        "explanation": "Molemmat sananlaskut kertovat, että työ ja kokemus opettavat nuorta ja tottumatonta.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Lehtimäki (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl14-04",
        "kind": "Sananlasku",
        "type": "pari",
        "prompt": "Mikä sananlasku tarkoittaa samaa kuin \"Sauna köyhän apteekki\"?",
        "options": [
          "Terva on talonpojan tohtori.",
          "Nälkä on hyvä kokki.",
          "Suola ruoan kunnia.",
          "Löyly on köyhän lasareetti."
        ],
        "correctIndex": 3,
        "hint": "Sauna ja löyly, apteekki ja lasareetti.",
        "explanation": "Molemmat sananlaskut kertovat, että sauna ja löyly olivat köyhän lääke ja hoitopaikka.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Teuva (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl14-05",
        "kind": "Sananlasku",
        "type": "pari",
        "prompt": "Mikä sananlasku tarkoittaa samaa kuin \"Puute perheeseen toran tuo\"?",
        "options": [
          "Nälkä on hyvä kokki.",
          "Kun sopu on hyvä, niin tupa on suuri.",
          "Köyhyys tuo toran perheeseen.",
          "Ei yksi kauan riitele."
        ],
        "correctIndex": 2,
        "hint": "Puute ja köyhyys, tora on riitaa.",
        "explanation": "Molemmat sananlaskut kertovat, että puute ja köyhyys aiheuttavat riitaa perheessä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kiihtelysvaara (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl14-06",
        "kind": "Sananlasku",
        "type": "pari",
        "prompt": "Mikä sananlasku tarkoittaa samaa kuin \"Porulla lapsi puolensa pitää\"?",
        "options": [
          "Ei yksi kauan naura.",
          "Porullaan paha varis puolensa pitää.",
          "Sanansa mies pitää.",
          "Porstuasta talon tavat tunnetaan."
        ],
        "correctIndex": 1,
        "hint": "Poru on itkua ja äänekästä valitusta.",
        "explanation": "Molemmat sananlaskut kertovat, että äänekäs valitus tai itku auttaa pitämään puolensa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Mänttä (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl14-07",
        "kind": "Sananlasku",
        "type": "pari",
        "prompt": "Mikä sananlasku tarkoittaa samaa kuin \"Elämä opettaa, jos ei muuta niin hiljaa kävelemään\"?",
        "options": [
          "Kyllä maailma opettaa, jos ei muuta, niin hiljaa kävelemään.",
          "Ei oppi ole taakaksi.",
          "Kokenut onnensa tietää.",
          "Nähnyt kuullutta parempi."
        ],
        "correctIndex": 0,
        "hint": "Elämä ja maailma opettavat samaa.",
        "explanation": "Molemmat sananlaskut kertovat, että elämä ja maailma opettavat ihmistä, ainakin kulkemaan hiljaa ja varovasti.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Tuupovaara (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl14-08",
        "kind": "Sananlasku",
        "type": "pari",
        "prompt": "Mikä sananlasku tarkoittaa samaa kuin \"Aikaa Jumala loi eikä kiireestä virkkanut mitään\"?",
        "options": [
          "Ei ole hoppu hyväksi eikä kiire kunniaksi.",
          "Odottavan aika on pitkä.",
          "Aamun hetki kullan kallis.",
          "Jumala loi aikaa eikä puhunut kiireestä mitään."
        ],
        "correctIndex": 3,
        "hint": "Jumala loi aikaa, kiireestä ei puhuttu.",
        "explanation": "Molemmat sananlaskut muistuttavat, että aikaa on luotu riittävästi eikä kiirettä ole määrätty.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Parikkala (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl14-09",
        "kind": "Sananlasku",
        "type": "pari",
        "prompt": "Mikä sananlasku tarkoittaa samaa kuin \"Ei karhua vitsalla lyödä\"?",
        "options": [
          "Ei haukkuva koira pure.",
          "Ei kukko käskien laula.",
          "Älä karhua vihdalla lyö!",
          "Kyllä kettukin kerran satimeen jää."
        ],
        "correctIndex": 2,
        "hint": "Vitsa ja vihta ovat molemmat oksista tehtyjä.",
        "explanation": "Molemmat sananlaskut varoittavat ärsyttämästä vaarallista vastustajaa pienellä aseella.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Rovaniemi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl14-10",
        "kind": "Sananlasku",
        "type": "pari",
        "prompt": "Mikä sananlasku tarkoittaa samaa kuin \"Pennissä on miljoonan alku\"?",
        "options": [
          "Ei raha tule huutamalla.",
          "Äyrissä tuhannen alku.",
          "Rahattoman kauppa on kallis.",
          "Halpa työ tulee tyyriiksi."
        ],
        "correctIndex": 1,
        "hint": "Pienestä alkaa suuri.",
        "explanation": "Molemmat sananlaskut kertovat, että suuri omaisuus alkaa pienistä summista.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Lapinlahti (SKS Kansanrunousarkisto, julk. 1978)"
      }
    ]
  },
  {
    "level": 15,
    "title": "Vanhat sanat sananlaskuissa",
    "diff": 4,
    "intro": "Mitä vanha sana tarkoittaa sananlaskussa?",
    "items": [
      {
        "id": "sl15-01",
        "kind": "Vanha sana",
        "type": "sana",
        "prompt": "Mitä tarkoittaa sana \"visu\" sananlaskussa \"Tarkka aina elää, visu ei kuole milloinkaan\"?",
        "options": [
          "säästäväinen",
          "tuhlaavainen",
          "ahkera",
          "tarkkaamaton"
        ],
        "correctIndex": 0,
        "hint": "Tarkka ja visu ovat lähellä toisiaan.",
        "explanation": "\"Visu\" tarkoittaa säästäväistä. Sananlasku sanoo, että säästäväinen tulee toimeen.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Pyhäntä (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl15-02",
        "kind": "Vanha sana",
        "type": "sana",
        "prompt": "Mitä tarkoittaa sana \"kranni\" sananlaskussa \"Terva on lahon kranni\"?",
        "options": [
          "vihollinen",
          "sukulainen",
          "isäntä",
          "naapuri"
        ],
        "correctIndex": 3,
        "hint": "Terva ja laho ovat kuin naapurit.",
        "explanation": "\"Kranni\" tarkoittaa naapuria. Terva on lahon naapuri, koska tervattu puu ei lahoa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kauhajoki (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl15-03",
        "kind": "Vanha sana",
        "type": "sana",
        "prompt": "Mitä tarkoittaa sana \"kekri\" sananlaskussa \"Talonpojilla kekri, herrain joulu\"?",
        "options": [
          "kevään juhla",
          "juhannus",
          "vanha syysjuhla sadonkorjuun päättyessä",
          "pääsiäinen"
        ],
        "correctIndex": 2,
        "hint": "Se oli vuodenkierron juhla ennen kuin joulu syrjäytti sen.",
        "explanation": "\"Kekri\" oli vanha syksyinen juhla, jota vietettiin sadonkorjuun ja maatalousvuoden päättyessä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Hyrynsalmi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl15-04",
        "kind": "Vanha sana",
        "type": "sana",
        "prompt": "Mitä tarkoittaa sana \"rieska\" sananlaskussa \"Ruttoon rieska paistetaan, vitkaan vehnänen\"?",
        "options": [
          "puuro",
          "ohut, happamaton leipä",
          "kakku",
          "rieska ei ole leipä"
        ],
        "correctIndex": 1,
        "hint": "Se paistetaan nopeasti.",
        "explanation": "\"Rieska\" on ohut, happamaton leipä, joka paistuu nopeasti, kun taas vehnänen vaatii enemmän aikaa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Juva (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl15-05",
        "kind": "Vanha sana",
        "type": "sana",
        "prompt": "Mitä tarkoittaa sana \"orret\" sananlaskussa \"Ahkeralla on orret täydet, tyhjä laiskan tynnyrissä\"?",
        "options": [
          "tuvan katonrajassa olevat tangot, joilla säilytettiin tavaroita",
          "tynnyrit",
          "pellot",
          "verkot"
        ],
        "correctIndex": 0,
        "hint": "Ne ovat katonrajassa.",
        "explanation": "\"Orret\" ovat tuvan yläosassa olevia tankoja, joilla kuivattiin ja säilytettiin esimerkiksi leipää ja vaatteita. Ahkeran orret ovat täynnä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Polvijärvi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl15-06",
        "kind": "Vanha sana",
        "type": "sana",
        "prompt": "Mitä tarkoittaa sana \"pankko\" sananlaskussa \"Aikamies on aikamies, vaikka pankolla istukoon\"?",
        "options": [
          "pöytä",
          "kynnys",
          "sänky",
          "uunin kyljessä oleva muurattu penkki tai taso"
        ],
        "correctIndex": 3,
        "hint": "Se on uunin vieressä.",
        "explanation": "\"Pankko\" on uunin kylkeen muurattu penkki. Aikamies on arvokas, vaikka istuisi vaatimattomasti pankolla.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Iisalmi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl15-07",
        "kind": "Vanha sana",
        "type": "sana",
        "prompt": "Mitä tarkoittaa sana \"miero\" sananlaskussa \"Miero on monta mieheksi tehnyt, miero monta miehettömäksi\"?",
        "options": [
          "oma koti",
          "metsä",
          "vieras kylä tai maailma, jossa kuljetaan",
          "kirkko"
        ],
        "correctIndex": 2,
        "hint": "Miero on kodin ulkopuolinen maailma.",
        "explanation": "\"Miero\" tarkoittaa vierasta kylää tai maailmaa. Vieras maailma voi kasvattaa ihmisen, mutta myös tuhota hänet.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Joroinen (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl15-08",
        "kind": "Vanha sana",
        "type": "sana",
        "prompt": "Mitä tarkoittaa sana \"karkaisee\" sananlaskussa \"Kiista miestä karkaisee\"?",
        "options": [
          "riitelee",
          "vahvistaa, tekee kestävämmäksi",
          "väsyttää",
          "pelottaa"
        ],
        "correctIndex": 1,
        "hint": "Teräs karkaistaan, jotta siitä tulee kovaa.",
        "explanation": "\"Karkaista\" tarkoittaa tehdä kestävämmäksi, kuten teräs karkaistaan kovaksi. Kiista siis vahvistaa miestä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Polvijärvi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl15-09",
        "kind": "Vanha sana",
        "type": "sana",
        "prompt": "Mitä tarkoittaa sana \"partaalla\" sananlaskussa \"Se kosken tavat tietää, joka kosken partaalla asuu\"?",
        "options": [
          "reunalla, rannalla",
          "pohjalla",
          "keskellä",
          "yläpuolella"
        ],
        "correctIndex": 0,
        "hint": "Partaalla asuva on aivan kosken vieressä.",
        "explanation": "\"Partaalla\" tarkoittaa reunalla tai rannalla. Kosken vieressä asuva tuntee kosken tavat.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Jämijärvi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl15-10",
        "kind": "Vanha sana",
        "type": "sana",
        "prompt": "Mitä tarkoittaa sana \"kranni\" sananlaskussa \"Luulo on valheen kranni\"?",
        "options": [
          "kumppani",
          "veli",
          "sukulainen",
          "naapuri"
        ],
        "correctIndex": 3,
        "hint": "Sana on lainaa ruotsin granne-sanasta.",
        "explanation": "\"Kranni\" on vanha sana, joka tarkoittaa naapuria. Luulo on siis valheen naapuri: luulo voi johtaa harhaan yhtä helposti kuin valhe.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Kauhava (SKS Kansanrunousarkisto, julk. 1978)"
      }
    ]
  },
  {
    "level": 16,
    "title": "Matka, tavat ja harvinaiset",
    "diff": 4,
    "intro": "Matkan, tapojen ja ihmisten sananlaskujen merkityksiä ja tilanteita.",
    "items": [
      {
        "id": "sl16-01",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei kivi niin kauas heitetä, ettei se omaan päähän putoa\"?",
        "options": [
          "Pitkälle heitetty ongelma unohtuu ennen pitkää.",
          "Toisen virheet kannattaa paljastaa julkisesti.",
          "Toiselle tehty paha voi kääntyä tekijää itseään vastaan.",
          "Kaukana tehdyistä virheistä ei tarvitse kantaa vastuuta."
        ],
        "correctIndex": 2,
        "hint": "Mieti, mihin heitetty kivi voi palata.",
        "explanation": "Toiselle aiheutettu vahinko voi kostautua tekijälle itselleen.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Pyhämaa (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl16-02",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Auta miestä mäessä, älä mäen alla\"?",
        "options": [
          "Anna apua mieluummin niille, joilla menee jo hyvin.",
          "Auta ihmistä silloin, kun hän on vaikeuksissa, älä vasta sitten, kun vaikeus on ohi.",
          "Auta ihmistä vasta, kun hän on itse osoittanut selviävänsä vaikeuksista.",
          "Apu tulee aina liian myöhään."
        ],
        "correctIndex": 1,
        "hint": "Mäessä nousu on raskasta, mäen alla se on jo ohi.",
        "explanation": "Apu on arvokkainta silloin, kun ihminen on keskellä vaikeutta, ei vasta sen jälkeen.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Joensuu (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl16-03",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei matkoissaan rikastu, mutta viisastuu\"?",
        "options": [
          "Matkustaminen ei tuo rikkautta, mutta se avartaa ja opettaa.",
          "Matkustaminen tekee rikkaaksi.",
          "Matkalla ei opi mitään.",
          "Rikkaus tulee matkasta."
        ],
        "correctIndex": 0,
        "hint": "Rikastua ja viisastua.",
        "explanation": "Matka maksaa, mutta se opettaa ja avartaa näkemystä.",
        "source": "https://fi.wikiquote.org/wiki/Suomenkielisi%C3%A4_sananlaskuja",
        "origin": "Kerätty: Vöyri (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl16-04",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei ajettu tie ruohotu\"?",
        "options": [
          "Usein käytetty tie kuluu ja muuttuu lopulta käyttökelvottomaksi.",
          "Uusi reitti on aina vanhaa ja tuttua parempi.",
          "Pitkän matkan tekeminen vaatii hyvää valmistautumista.",
          "Käytössä oleva tie tai taito pysyy kunnossa."
        ],
        "correctIndex": 3,
        "hint": "Ruohottuminen kertoo käyttämättömyydestä.",
        "explanation": "Jos tietä käytetään, se ei kasva ruohoa – samoin käytössä pysyvä taito ei unohdu.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Mäntyharju (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl16-05",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Kun virstan kulkee, niin värssyn oppii\"?",
        "options": [
          "Vanhoja runoja kannattaa opetella ulkoa pitkinä iltoina.",
          "Oppiminen vaatii kirjoja.",
          "Matkalla ja kokemuksen myötä oppii uutta.",
          "Värssy opitaan kotona."
        ],
        "correctIndex": 2,
        "hint": "Virsta on vanha pituusmitta, värssy on säe.",
        "explanation": "Kulkeminen ja kokeminen opettavat, aivan kuin matkalla oppisi uuden säkeen.",
        "source": "https://fi.wikiquote.org/wiki/Suomenkielisi%C3%A4_sananlaskuja",
        "origin": "Kerätty: Sonkajärvi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl16-06",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Nuori nainen on muuttanut uudelle paikkakunnalle ja sanoo katsovansa luottavaisesti tulevaisuuteen, vaikka alku on vaikeaa.",
        "options": [
          "Suorin tie paras.",
          "Eteenpäin elävän mieli.",
          "Siitä yli, mistä aita matalin.",
          "Kaikki tiet Turkuun vie."
        ],
        "correctIndex": 1,
        "hint": "Elävä katsoo eteenpäin.",
        "explanation": "\"Eteenpäin elävän mieli\" – elävä ihminen suuntaa ajatuksensa tulevaan.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Hankasalmi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl16-07",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Kalastaja sanoo, että rannan omistajalla on oikeus rannan kaloihin.",
        "options": [
          "Kenen ranta, sen kala.",
          "Kenen hevonen suossa, sen käsi alinna.",
          "Ei vene soutajatta kulje.",
          "Siitä puhe, mistä puute."
        ],
        "correctIndex": 0,
        "hint": "Ranta ja kala kuuluvat yhteen.",
        "explanation": "\"Kenen ranta, sen kala\" – rannan omistajalla on oikeus sen kaloihin.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Vuokkiniemi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl16-08",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä vanha sääsananlasku: \"Poudiksi kuu kehii, …\"",
        "options": [
          "sateeksi aurinko sappii",
          "tuuleksi pilvi punertaa",
          "pakkaiseksi tähti tuikkii",
          "myrskyksi meri pauhaa"
        ],
        "correctIndex": 0,
        "hint": "Kyse on auringon ympärillä näkyvistä sivuauringoista eli sapista.",
        "explanation": "\"Poudiksi kuu kehii, sateeksi aurinko sappii\" on vanha taivaanmerkeistä luettu sääennuste.",
        "origin": "Kerätty: Pihlajavesi (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl16-09",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Puuseppä pyytää asiakasta odottamaan vielä päivän ennen tarkastusta, koska keskeneräinen työ näyttää asiaa tuntemattoman silmään huonolta.",
        "options": [
          "Herroille ja hullulle ei pidä puolitekoista työtä näyttää.",
          "Ei ajettu tie ruohotu.",
          "Kenen ranta, sen kala.",
          "Eteenpäin elävän mieli."
        ],
        "correctIndex": 0,
        "hint": "Sananlasku varoittaa esittelemästä keskeneräistä työtä.",
        "explanation": "\"Herroille ja hullulle ei pidä puolitekoista työtä näyttää\" muistuttaa, ettei työvaihetta tuntematon osaa nähdä valmista lopputulosta.",
        "origin": "Kerätty: Lehtimäki (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl16-10",
        "kind": "Sananlasku",
        "type": "tilanne",
        "prompt": "Mikä sananlasku sopii tilanteeseen? Vanha mies sanoo, että päivää ei ole ilman jotain pientä harmia tai vahinkoa.",
        "options": [
          "Ei surman jalat kapsa.",
          "Ei päivää ettei vahinkoa.",
          "Ei elä henki heilumatta.",
          "Ei vahinko tule kello kaulassa."
        ],
        "correctIndex": 1,
        "hint": "Joka päivä sattuu jotain.",
        "explanation": "\"Ei päivää ettei vahinkoa\" – pieniä vahinkoja sattuu lähes joka päivä.",
        "source": "https://fi.wikiquote.org/wiki/Suomenkielisi%C3%A4_sananlaskuja",
        "origin": "Kerätty: Säkkijärvi (SKS, julk. 2000)"
      }
    ]
  },
  {
    "level": 17,
    "title": "Harvinaisempia sananlaskuja",
    "diff": 4,
    "intro": "Harvinaisempia sananlaskuja: täydennä ja tulkitse.",
    "items": [
      {
        "id": "sl17-01",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Tarkka …\"",
        "options": [
          "takaansa löytää",
          "edestään löytää",
          "takaansa kadottaa",
          "taskustaan löytää"
        ],
        "correctIndex": 0,
        "hint": "Tarkka on säästäväinen, ja löytö tulee takaapäin.",
        "explanation": "\"Tarkka takaansa löytää\" on vanha sananlasku säästäväisyydestä. Sen merkityksestä ei löytynyt varmistettua selitystä, joten tehtävä on täydennystehtävä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Jaakkima (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl17-02",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei suola idä eikä …\"",
        "options": [
          "terva kuivu",
          "voi mätäne",
          "terva pala",
          "terva mätäne"
        ],
        "correctIndex": 3,
        "hint": "Suola ei idä, ja toinen aine ei mätäne.",
        "explanation": "\"Ei suola idä eikä terva mätäne\" on vanha sananlasku. Sen merkityksestä ei löytynyt varmistettua selitystä, joten tehtävä on täydennystehtävä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Joroinen (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl17-03",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ylpeälle lehmälle ei Luoja …\"",
        "options": [
          "sarvia anna",
          "häntää kasvata",
          "sarvia kasvata",
          "sarvia säästä"
        ],
        "correctIndex": 2,
        "hint": "Lehmällä on sarvet, mutta ylpeällä lehmällä ei.",
        "explanation": "\"Ylpeälle lehmälle ei Luoja sarvia kasvata\" on vanha sananlasku. Sen merkityksestä ei löytynyt varmistettua selitystä, joten tehtävä on täydennystehtävä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Ähtäri (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl17-04",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Hieno on …\"",
        "options": [
          "kiitoksen leipä",
          "kiitoksen liemi",
          "kiitoksen maku",
          "lahjan liemi"
        ],
        "correctIndex": 1,
        "hint": "Kiitosta verrataan ruokaan, ja sana \"hieno\" tarkoittaa tässä laihaa.",
        "explanation": "\"Hieno on kiitoksen liemi\" on vanha sananlasku. Sen merkityksestä ei löytynyt varmistettua selitystä, joten tehtävä on täydennystehtävä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Lapinlahti (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl17-05",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Halla hiljan kylväneelle, …\"",
        "options": [
          "nälkä siemenen syöneelle",
          "nälkä myöhään kylväneelle",
          "halla siemenen syöneelle",
          "sade siemenen säästäneelle"
        ],
        "correctIndex": 0,
        "hint": "Myöhäinen kylvö ja siemenen syöminen.",
        "explanation": "\"Halla hiljan kylväneelle, nälkä siemenen syöneelle\" – myöhäinen kylvö voi jäädä hallan armoille, ja siemenviljan syöjä jää ilman satoa.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Tammela (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl17-06",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Kurjet keväällä, …\"",
        "options": [
          "miehet keväällä",
          "kurjet syksyllä",
          "naiset syksyllä",
          "miehet syksyllä"
        ],
        "correctIndex": 3,
        "hint": "Kurjet tulevat keväällä.",
        "explanation": "\"Kurjet keväällä, miehet syksyllä\" – kurjet palaavat keväällä, ja miehet palaavat töistä tai matkoilta syksyllä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Hattula (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl17-07",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Pouta puolet jättää, sade kaikki vie\"?",
        "options": [
          "Pouta on aina parempi kuin sade.",
          "Kuivuus on viljelijälle haitallisempi kuin runsas sade.",
          "Kuivuus vie osan sadosta, mutta rankkasade voi viedä kaiken.",
          "Pouta ja sade ovat yhtä haitallisia."
        ],
        "correctIndex": 2,
        "hint": "Puolet ja kaikki.",
        "explanation": "Kuivuus jättää puolet sadosta, mutta tulva tai rankkasade voi viedä koko sadon.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Loppi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl17-08",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Kun ei ole vappuna vaossa, niin ei ole perttuna pohtimessa\"?",
        "options": [
          "Jos kevään kylvöt myöhästyvät, syksyllä Pertun päivän aikoihin ei ole viljaa puitavaksi.",
          "Kevätjuhlien aikana ei pidä tehdä raskaita peltotöitä.",
          "Syksyn sato riippuu enemmän puintisäästä kuin kylvöajasta.",
          "Vappuna alkanut sade pilaa koko kesän heinäsadon."
        ],
        "correctIndex": 0,
        "hint": "Vako liittyy kyntöön ja kylvöön, pohdin viljan puhdistamiseen; Pertun päivä on 24. elokuuta.",
        "explanation": "\"Kun ei ole vappuna vaossa, niin ei ole perttuna pohtimessa\" muistuttaa vanhasta maanviljelyn aikataulusta.",
        "origin": "Kerätty: Loppi (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl17-09",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Kenen hevonen suossa, sen käsi alinna\"?",
        "options": [
          "Se, joka on pulassa, joutuu pyytämään apua ja olemaan nöyrä.",
          "Pulassa olevaa pitää auttaa kysymättä, kenen syy ongelma on.",
          "Useamman ihmisen yhteistyöllä vaikeatkin tehtävät onnistuvat.",
          "Toisten ongelmiin ei pidä puuttua, ennen kuin ne koskevat itseä."
        ],
        "correctIndex": 0,
        "hint": "Käsi alinna tarkoittaa pyytävää asemaa.",
        "explanation": "Kun oma hevonen on suossa, joutuu pyytämään apua ja taipumaan toisten ehtoihin.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Nurmes (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl17-10",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Siitä puhe, mistä …\"",
        "options": [
          "puhe",
          "raha",
          "asia",
          "puute"
        ],
        "correctIndex": 3,
        "hint": "Puhe kääntyy siihen, mistä on pula.",
        "explanation": "\"Siitä puhe, mistä puute\" – ihmiset puhuvat siitä, mitä heiltä puuttuu.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Orimattila (SKS Kansanrunousarkisto, julk. 1978)"
      }
    ]
  },
  {
    "level": 18,
    "title": "Vanhat arvoitukset ja kompakysymykset",
    "diff": 5,
    "intro": "Vanhoja arvoituksia ja kompakysymyksiä.",
    "items": [
      {
        "id": "sl18-01",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Mikä se on, joka ei huku vedessä, eikä pala tulessa, eikä mahdu maan rakoon?\" Mikä se on?",
        "options": [
          "Sielu",
          "Varjo",
          "Nimi",
          "Ääni"
        ],
        "correctIndex": 2,
        "hint": "Se säilyy, vaikka ihminen katoaa.",
        "explanation": "Nimi ei huku, pala eikä mahdu maan rakoon, ja se jää elämään ihmisen jälkeen.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl18-02",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Yksi pölkky, yhdeksän reikää.\" Mikä se on?",
        "options": [
          "Huilu",
          "Ihminen",
          "Seula",
          "Mehiläispesä"
        ],
        "correctIndex": 1,
        "hint": "Reikiä on päässä ja vartalossa.",
        "explanation": "Ihmisen ruumiissa on yhdeksän aukkoa, ja vartalo on kuin pölkky.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl18-03",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Yksi tupa, viisi kamaria.\" Mikä se on?",
        "options": [
          "Hansikas",
          "Talo",
          "Saapas",
          "Lakki"
        ],
        "correctIndex": 0,
        "hint": "Kamarit ovat sormia varten.",
        "explanation": "Hansikas on yksi tupa, ja sen viisi sormea ovat kuin viisi kamaria.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl18-04",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Mieletön, kieletön, kaiken maailman viisas.\" Mikä se on?",
        "options": [
          "Kello",
          "Kirja",
          "Peili",
          "Puntari"
        ],
        "correctIndex": 3,
        "hint": "Se kertoo painon puhumatta.",
        "explanation": "Puntari ei puhu eikä ajattele, mutta kertoo tarkasti painon.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl18-05",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Miksi jänis hyppää tien yli?\" Mikä on vanha vastaus?",
        "options": [
          "Siksi, että tie on liian leveä.",
          "Siksi, että se pelkää kettua.",
          "Siksi, ettei se pääse tien alta.",
          "Siksi, että tie on liian kova."
        ],
        "correctIndex": 2,
        "hint": "Vastaus on leikillinen.",
        "explanation": "Vanha kompakysymys vastaa leikillään: jänis hyppää tien yli, koska se ei pääse tien alta.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl18-06",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Miksi sika ei näe tähtiä?\" Mikä on vanha vastaus?",
        "options": [
          "Koska sillä on pienet silmät.",
          "Koska se ei katso niin korkealle.",
          "Koska se nukkuu öisin.",
          "Koska tähdet ovat liian kaukana."
        ],
        "correctIndex": 1,
        "hint": "Sika katsoo maahan.",
        "explanation": "Kompakysymys vastaa: sika ei näe tähtiä, koska se ei katso niin korkealle.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl18-07",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Mitä varis tekee, kun se on kuusi vuotta elänyt?\" Mikä on vanha vastaus?",
        "options": [
          "Se lähtee seitsemännelle.",
          "Se lentää etelään.",
          "Se alkaa pesiä.",
          "Se vaihtaa höyhenensä."
        ],
        "correctIndex": 0,
        "hint": "Kuuden jälkeen tulee seitsemän.",
        "explanation": "Leikillinen vastaus: kuuden vuoden jälkeen varis lähtee seitsemännelle vuodelle.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl18-08",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Hakee, eikä soisi löytävänsä.\" Kuka se on?",
        "options": [
          "Metsästäjä",
          "Kadonneen etsijä",
          "Kalastaja",
          "Verkonpaikkaaja"
        ],
        "correctIndex": 3,
        "hint": "Hän etsii reikiä, joita ei toivoisi olevan.",
        "explanation": "Verkonpaikkaaja etsii verkosta reikiä, mutta ei soisi löytävänsä niitä.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl18-09",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Mies metsään menee, silmät kotiaan katsovat.\" Mikä se on?",
        "options": [
          "Koira",
          "Metsästäjä",
          "Kirves",
          "Saha"
        ],
        "correctIndex": 2,
        "hint": "Se kannetaan olalla.",
        "explanation": "Kun kirves kannetaan olalla metsään, sen terä eli \"silmät\" katsovat kotia kohti.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl18-10",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Luinen suu, lihainen parta.\" Mikä se on?",
        "options": [
          "Pukki",
          "Kukko",
          "Kissa",
          "Koira"
        ],
        "correctIndex": 1,
        "hint": "Sillä on heltta ja nokka.",
        "explanation": "Kukon nokka on \"luinen suu\" ja heltta \"lihainen parta\".",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      }
    ]
  },
  {
    "level": 19,
    "title": "Harvinaiset merkitykset",
    "diff": 5,
    "intro": "Harvinaisten sananlaskujen merkityksiä ja täydennyksiä.",
    "items": [
      {
        "id": "sl19-01",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Tunkio on talon kunnia\"?",
        "options": [
          "Hyvin hoidettu tunkio kertoi talon vauraudesta ja ahkeruudesta.",
          "Tunkio on talon häpeä.",
          "Tunkio pitää piilottaa.",
          "Kunnia tulee talon koosta."
        ],
        "correctIndex": 0,
        "hint": "Tunkio oli lannan ja jätteiden kokoamispaikka.",
        "explanation": "Vanhaan aikaan suuri ja hyvin hoidettu tunkio kertoi, että talossa oli karjaa ja ahkeruutta.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Laihia (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl19-02",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei reki pääse vetäjänsä edelle\"?",
        "options": [
          "Reki kulkee aina vetäjän edellä.",
          "Hyvä apuväline nopeuttaa työn tekemistä huomattavasti.",
          "Vetäjä jää reen jälkeen.",
          "Asia ei etene nopeammin kuin sen tekijä."
        ],
        "correctIndex": 3,
        "hint": "Reki seuraa vetäjää.",
        "explanation": "Reki ei kulje vetäjäänsä nopeammin, eikä työ valmistu nopeammin kuin tekijä sitä tekee.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Lehtimäki (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl19-03",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei elä henki heilumatta\"?",
        "options": [
          "Levoton mieli estää ihmistä keskittymästä työhönsä.",
          "Elämä on lepoa.",
          "Elävä olento liikkuu ja toimii, eikä elämä ole paikallaan pysymistä.",
          "Elämässä on parempi odottaa oikeaa hetkeä kuin toimia."
        ],
        "correctIndex": 2,
        "hint": "Heiluminen tarkoittaa liikkumista.",
        "explanation": "Elämä näkyy liikkeenä ja toimintana.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Lohja (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl19-04",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei surman jalat …\"",
        "options": [
          "kuulu",
          "kapsa",
          "näy",
          "kolise"
        ],
        "correctIndex": 1,
        "hint": "Surma tulee huomaamatta.",
        "explanation": "\"Ei surman jalat kapsa\" – kuolema tulee äänettömästi ja yllättäen.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Jääski (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl19-05",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Ei vahinko tule kello kaulassa, vaan se tulee ämpäri päässä\"?",
        "options": [
          "Vahinko tulee yllättäen, ilman ennakkovaroitusta.",
          "Vahinko tulee aina samaan aikaan.",
          "Vahingot toistuvat yleensä, jos niistä ei oteta oppia.",
          "Toisten kärsimistä vahingoista leviää nopeasti puhetta."
        ],
        "correctIndex": 0,
        "hint": "Kello kaulassa ilmoittaisi tulostaan.",
        "explanation": "Vahinko ei ilmoita tulostaan etukäteen.",
        "source": "https://fi.wikiquote.org/wiki/Suomenkielisi%C3%A4_sananlaskuja",
        "origin": "Kerätty: Lapinjärvi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl19-06",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Sen edestään löytää, minkä …\"",
        "options": [
          "edestään jättää",
          "taakseen löytää",
          "eteensä jättää",
          "taakseen jättää"
        ],
        "correctIndex": 3,
        "hint": "Eteen ja taakse.",
        "explanation": "\"Sen edestään löytää, minkä taakseen jättää\" – se, minkä jättää taakseen, löytyy myöhemmin edestä.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Sodankylä (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl19-07",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Eteensä elävä ajattelee, taakseen kuoleva katselee\"?",
        "options": [
          "Nuoruudessa tehdyt virheet vaikuttavat koko loppuelämään.",
          "Menneisyyteen palaaminen auttaa tekemään parempia päätöksiä tulevaisuudessa.",
          "Elävä suunnittelee tulevaa, kuoleva katsoo mennyttä.",
          "Elämässä kannattaa keskittyä nykyhetkeen tulevaisuutta miettimättä."
        ],
        "correctIndex": 2,
        "hint": "Eteen ja taakse, elävä ja kuoleva.",
        "explanation": "Elävä ihminen katsoo eteenpäin ja suunnittelee, mutta kuoleva katsoo taakseen elettyyn elämään.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Tampere (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl19-08",
        "kind": "Sananlasku",
        "type": "taydenna",
        "prompt": "Täydennä sananlasku: \"Ei yhtä päätä …\"",
        "options": [
          "kerran leikata",
          "kahdesti leikata",
          "kahdesti katsoa",
          "kahdesti halkaista"
        ],
        "correctIndex": 1,
        "hint": "Pää leikataan vain kerran.",
        "explanation": "\"Ei yhtä päätä kahdesti leikata\" – samaa rangaistusta tai tekoa ei voi tehdä kahdesti.",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja",
        "origin": "Kerätty: Tohmajärvi (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl19-09",
        "kind": "Sananlasku",
        "type": "merkitys",
        "prompt": "Mitä tarkoittaa sananlasku \"Halme huono leikataan, mutta heinä huono heitetään\"?",
        "options": [
          "Kehnostakin viljapellosta korjataan sato talteen, mutta heikko heinä jätetään niittämättä.",
          "Huonosti kasvanut pelto kannattaa aina jättää kesannolle seuraavaksi kesäksi.",
          "Heinänteko on tärkeämpää kuin kaskiviljan korjuu.",
          "Satoa ei kannata korjata, jos työ vie enemmän aikaa kuin siitä saa hyötyä."
        ],
        "correctIndex": 0,
        "hint": "Halme tarkoittaa kaskiviljaa; leipävilja oli elintärkeää huononakin vuonna.",
        "explanation": "\"Halme huono leikataan, mutta heinä huono heitetään\" kuvaa entisajan elinehtoja: leipäviljasta otettiin talteen jokainen tähkä.",
        "origin": "Kerätty: Kangasniemi (SKS Kansanrunousarkisto, julk. 1978)",
        "source": "https://fi.wikiquote.org/wiki/Suomalaisia_sananlaskuja"
      },
      {
        "id": "sl19-10",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Pää kuin kerä, häntä kuin korento, keskeltä yhtä ymmyrjäinen.\" Mikä se on?",
        "options": [
          "Koira",
          "Orava",
          "Jänis",
          "Kissa"
        ],
        "correctIndex": 3,
        "hint": "Kerä on pyöreä, ja korento on pitkä kantotanko.",
        "explanation": "Pää on pyöreä kuin kerä, häntä pitkä kuin korento, ja keskeltä eläin on tasaisen pyöreä: se on kissa.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      }
    ]
  },
  {
    "level": 20,
    "title": "Vanhan kansan visaiset",
    "diff": 5,
    "intro": "Vaikeimpia vanhoja arvoituksia ja yksi vanha sana.",
    "items": [
      {
        "id": "sl20-01",
        "kind": "Vanha sana",
        "type": "sana",
        "prompt": "Mitä tarkoittaa sana \"pantu\" sananlaskussa \"Ei kannettu vesi kaivossa pysy eikä pantu mieli päässä\"?",
        "options": [
          "pakotettu",
          "unohdettu",
          "toisen mieleen asettama, ulkoa päin annettu",
          "kirjoitettu"
        ],
        "correctIndex": 2,
        "hint": "Mieli on \"pantu\" päähän jonkun toisen toimesta.",
        "explanation": "\"Pantu mieli\" on mielipide, jonka joku toinen on asettanut ihmisen päähän. Sellainen ei pysy, niin kuin kannettu vesi ei pysy kaivossa.",
        "source": "https://fi.wikiquote.org/wiki/Suomenkielisi%C3%A4_sananlaskuja",
        "origin": "Kerätty: Tampere (SKS Kansanrunousarkisto, julk. 1978)"
      },
      {
        "id": "sl20-02",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Mitä kaikki maailma tekee yhtä haavaa?\" Mikä se on?",
        "options": [
          "Syö",
          "Vanhenee",
          "Nukkuu",
          "Hengittää"
        ],
        "correctIndex": 1,
        "hint": "Kaikki tekevät sitä samaan aikaan.",
        "explanation": "Kaikki maailmassa vanhenevat yhtä aikaa.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl20-03",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Lato täysi lampaita, punainen tillari keskellä.\" Mikä se on?",
        "options": [
          "Hampaat ja kieli",
          "Lammaslauma",
          "Marjat korissa",
          "Sormet ja kynnet"
        ],
        "correctIndex": 0,
        "hint": "Lampaat ovat valkoisia, ja tillari on punainen.",
        "explanation": "Valkoiset hampaat ovat kuin lampaita, ja punainen kieli on niiden keskellä.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl20-04",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Kesän leski, talven leski, syksyn uutena morsiamena.\" Mikä se on?",
        "options": [
          "Sauna",
          "Aitta",
          "Mylly",
          "Riihi"
        ],
        "correctIndex": 3,
        "hint": "Syksyllä siellä puidaan viljaa.",
        "explanation": "Riihi on kesällä ja talvella tyhjillään kuin leski, mutta syksyllä uutisviljan aikaan se on kuin morsian.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl20-05",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Yöksi pukee, päiväksi riisuu.\" Mikä se on?",
        "options": [
          "Sänky",
          "Uuni",
          "Sauna",
          "Lyhty"
        ],
        "correctIndex": 2,
        "hint": "Se puetaan, kun sitä lämmitetään.",
        "explanation": "Kun saunaa lämmitetään, se täyttyy savusta kuin vaatteesta, ja päivällä savu haihtuu.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl20-06",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Pohjaton, kanneton, tuoretta lihaa täynnä.\" Mikä se on?",
        "options": [
          "Pata",
          "Sormus",
          "Ämpäri",
          "Tynnyri"
        ],
        "correctIndex": 1,
        "hint": "Se on sormessa.",
        "explanation": "Sormuksessa ei ole pohjaa eikä kantta, ja sen sisällä on sormen \"tuore liha\".",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl20-07",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Viisi veljestä edellä menee, paljas pää takaa ajaa.\" Mikä se on?",
        "options": [
          "Varpaat ja kantapää",
          "Sormet ja kämmen",
          "Hevoset ja reki",
          "Pojat ja isä"
        ],
        "correctIndex": 0,
        "hint": "Veljekset kulkevat edellä, ja paljas pää seuraa.",
        "explanation": "Viisi varvasta kulkevat edellä, ja paljas kantapää tulee perässä.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl20-08",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Kivinen kenkä, tuohinen lakki.\" Mikä se on?",
        "options": [
          "Saapas",
          "Kirkko",
          "Myllynkivi",
          "Talo"
        ],
        "correctIndex": 3,
        "hint": "Kenkä on alla ja lakki päällä.",
        "explanation": "Talolla on kivijalka kuin kivinen kenkä ja tuohikatto kuin tuohinen lakki.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl20-09",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Livertelee, lavertelee eli kilkkaa kalkkaa luisten lukkojen takana.\" Mikä se on?",
        "options": [
          "Kello",
          "Lintu",
          "Kieli",
          "Avain"
        ],
        "correctIndex": 2,
        "hint": "Luuiset lukot ovat hampaita.",
        "explanation": "Kieli livertelee ja kalkattaa puhuessa hampaiden, \"luisten lukkojen\", takana.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      },
      {
        "id": "sl20-10",
        "kind": "Arvoitus",
        "type": "arvoitus",
        "prompt": "Vanha arvoitus: \"Pikku aittanen mäellä, suomen lukkonen suulla, Tapion rahat takana.\" Mikä se on?",
        "options": [
          "Aitta",
          "Oravan pesä",
          "Linnunpönttö",
          "Mehiläispesä"
        ],
        "correctIndex": 1,
        "hint": "Pieni aitta mäellä, ja takana on Tapion rahoja.",
        "explanation": "Pieni pesä on kuin pikku aitta mäellä. Mitä \"Tapion rahat\" tässä tarkkaan tarkoittavat, ei ole varmistettu, mutta lähteen vastaus on oravan pesä.",
        "source": "https://vvks.it.helsinki.fi/tekstit/1700_1_arkisempaa/35b",
        "origin": "Christfrid Ganander 1783 (Aenigmata Fennica)"
      }
    ]
  }
];
})();
