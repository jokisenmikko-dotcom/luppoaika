# Luppoaika — Julkaisutiedot

## v0.4 (2026-12-31)

### Lisäykset
- Vasen puuvalikko isoilla näytöillä (≥900 px): moduulit, osa-alueet ja Tasot 1–20 suoritusmerkkeineen sekä kavennettava sivupalkki; kapeammilla näytöillä sivulta liukuva ☰-valikko.
- Koko näytön pelitila ⛶-painikkeella (Koko näyttö / Poistu koko näytöstä), Fullscreen API + CSS-keskittymistila, Esc- ja takaisin-poistuminen, viimeisimmän tilan muistaminen sekä Asetukset-valinta "Aloita aina koko näytössä".
- Alkuperätieto (Lähde: ...) näkyviin jokaiseen sananlaskuun ja arvoitukseen vastaamisen jälkeen (keruupitäjä/kokoelma ja vuosi, esim. SKS Kansanrunousarkisto, Henrik Florinus 1702, Christfrid Ganander 1783, Elias Lönnrot 1851).
- Lähdeluettelo docs/SANANLASKUT_LAHTEET.md, jossa on kaikkien 200 tehtävän alkuperätiedot ja luettelo karsituista lainasanalaskuista.

### Muutokset
- Käyttöliittymä uudistettu sisältö edellä: yläpalkki on tiivis ja pelinäkymä täyttää ruudun ilman pystyvieritystä läppärillä, tabletilla ja puhelimella (1366×768, 1280×800, 820×1180, 1180×820, 390×844, 360×740).
- Karsittu 26 ruotsista, saksasta, latinasta tai Raamatusta lainattua tai varmentamatonta sananlaskua ja korvattu ne aidoilla SKS:n Kansanrunousarkiston suomalaisilla sananlaskuilla.
- Seuraava-painike pysyy suurena ja helposti osuttavana kaikilla näyttökoilla; v0.3-etenemistallennukset säilyvät yhteensopivina.

### Korjaukset
- Poistettu pelaamisen aikainen turha ruudun vieritystarve kaikista Päättely ja sanat-, Piirtely- ja Sattumakortti-näkymistä.
- Päivitetty offline-välimuisti (sw.js) sisältämään uusi sovelluskehys (shell.js).

## v0.3 (2026-12-31)

### Lisäykset
- Neljän ryhmät, Sananlaskut ja arvoitukset sekä Järjestys ja logiikka: kussakin 20 vaativuudeltaan kasvavaa tasoa.
- Sananlaskut ja arvoitukset: 200 tehtävää, joiden sananlaskut ja arvoitukset on tarkistettu suomalaisista lähteistä.
- Neljän ryhmät: 60 tehtävää. Järjestys ja logiikka: 100 tehtävää.
- Tasovalikko, joka näyttää vaikeustason, etenemisen ja tähdet; eteneminen tallentuu laitteelle ja sisältyy varmuuskopioon.
- Suuri Seuraava-painike, joka pysyy ruudun alareunassa puhelimella, tabletilla ja läppärillä ja toimii myös Enter-näppäimellä.

### Muutokset
- Päättely ja sanat -osion aiempien yksittäisten tehtäväsarjojen tilalle tulivat tasot; kaikki tasot ovat avoinna.
- Merkitystehtävien vääriä vastausvaihtoehtoja vaativammilla tasoilla on muutettu uskottavammiksi.

### Korjaukset
- Ei korjauksia.

## v0.2 (2026-12-22)

### Lisäykset
- Asetuksiin Oman sisällön vienti: Vie laitteen kansioon (Chrome, Edge, Brave) ja Lataa ZIP-pakettina (kaikki laitteet).
- Viennissä piirrokset PNG-kuvina, uutismuistiinpanot, muistelut, yhteydenpitomuistio ja tulokset luettavina tiedostoina, täysi JSON-varmuuskopio ja LUE-MINUT.txt.
- Tuo varmuuskopio (.json): sisällön siirto laitteelta toiselle, uudet merkinnät lisätään poistamatta mitään.

### Muutokset
- Asetuksissa näkyy, paljonko sisältöä on tallennettuna.

### Korjaukset
- Ei korjauksia.

## v0.1 (2026-12-22)

### Lisäykset
- Ensimmäinen täysimittainen prototyyppi rauhallisella viikonloppuliite-ulkoasulla ja suomenkielisellä sisällöllä.
- Etusivu: Päivän 3 ehdotusta (päivämääräpohjainen + vaihdettava) ja vapaa selaus aiheittain.
- Päättely ja sanat: Neljän ryhmät (6 tehtävää), Sananlaskut ja arvoitukset (8 tehtävää), Järjestys ja logiikka (6 tehtävää), vihjenapit ja neutraali palaute.
- Piirtely: Pointer Events -piirtoalue, 4 tilaa (Päivän aihe, Jatka muotoa, 20 s muistipiirros, Toisen käden haaste), valinnainen 2 min ajastin ja Luonnoskirja (PNG).
- Uutiset ja muistiinpanot: katselumuistiinpanot, 3 pääasiaa + 1 yllättävä + 1 kysymys sekä seuraavan päivän muisteluvertailu.
- Keskustelu ja ihmiset: 4 teemapakkaa jatkokysymysvinkkeineen sekä yhteydenpitomuistio.
- Sattumakortti ja muistelu: 30 korttia, Vaihda kortti -nappi ja paikallinen muisteluarkisto.
- Linkit: Tietotuokio ja Jumppatuokio muokattavilla osoitteilla.
- Asetukset: aktiiviset aiheet, tekstin koko (Normaali / Suuri / Erittäin suuri), korkea kontrasti sekä valinnainen tulosten tallennus (oletuksena pois päältä kaikissa aiheissa).
- Tulokset & tilastot: graafinen SVG-tilastokaavio (Päivä / Viikko / Kuukausi, valittavat mittarit) ja tuloslista suoralla yksittäisen rivin poistolla.
- Hillitty piilotettu toimistokissa-yllätys alatunnisteen kolofonissa ja näppäinsanalla "kissa".

### Muutokset
- Ensimmäinen julkaisu.

### Korjaukset
- Ensimmäinen julkaisu.
