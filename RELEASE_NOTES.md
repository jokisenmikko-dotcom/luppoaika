# Luppoaika — Julkaisutiedot

## v0.6 (2027-01-01)

### Lisäykset
- Pelaajat: Luppoajassa voi olla yksi tai useampi pelaaja samaan tapaan kuin Tietotuokiossa. Yläpalkissa näkyy nykyinen pelaaja (👤 ja nimi), ja sitä napauttamalla aukeaa Pelaajat-ikkuna.
- Pelaajat-ikkunassa pelaajan voi valita nimipainikkeesta (pikavalinta), lisätä uuden pelaajan, nimetä uudelleen tai poistaa. Poisto varmistetaan ensin.
- Jokaisella pelaajalla on oma eteneminen sanapulmien tasoissa (aloitetut ja suoritetut tasot).
- Tulokset ja tilastot: uusi Pelaaja-suodatin ja pelaajan nimi jokaisella tulosrivillä. Myös Tietotuokion ja Jumppatuokion tulokset näkyvät sen pelaajan kohdalla, jonka nimellä ne on pelattu.
- Kun Luppoajassa valitaan pelaaja, sama nimi on valmiina Tietotuokion ja Jumppatuokion nimimerkkikentässä, joten nimeä ei tarvitse kirjoittaa uudelleen. Jos nimimerkkiä vaihdetaan pelin sisällä, Luppoajan pelaaja vaihtuu vastaavasti.

### Muutokset
- Nimeä ei tarvitse antaa: pelaaminen onnistuu heti nimellä Pelaaja. Ensimmäinen annettu nimi annetaan tälle pelaajalle, joten aiempi eteneminen säilyy.
- Tulosten tallennus on edelleen oletuksena pois päältä kaikissa aiheissa.
- Puhelimella yläpalkin murupolku piilotetaan, jotta pelaajapainike mahtuu mukaan myös suurella tekstillä.
- Jos Tietotuokiossa tai Jumppatuokiossa on jo käytetty nimimerkki, se otetaan ensimmäisen pelaajan nimeksi.

### Korjaukset
- Ei korjauksia.

## v0.5.1 (2027-01-01)

### Lisäykset
- Jos uusi versio on valmis kesken pelaamisen, piirtämisen tai kirjoittamisen, näkyviin tulee pieni painike "Uusi versio – päivitä".
- Testit tarkistavat, että offline-tiedosto sw.js on virheetön, että kaikki tiedostot tallentuvat välimuistiin ja että upotetut sovellukset ovat ajan tasalla.

### Muutokset
- Etusivulla Luppoaika lataa uuden version automaattisesti yhden kerran.
- Uusi versio tallentaa tiedostot suoraan verkosta, ja selain tarkistaa päivitystiedoston ohittaen välimuistin.
- Päivitys poistaa vain Luppoajan omat vanhat välimuistit; erillisten Tietotuokio- ja muiden sovellusten välimuistit säilyvät.

### Korjaukset
- Korjattu puuttuva pilkku tiedostosta sw.js. Virheen vuoksi v0.5 ei asentunut, vaan selain näytti edelleen välimuistissa ollutta v0.4:ää.
- tools/sync_apps.py korjaa nyt välimuistilistan pilkut ja tarkistaa tiedoston sw.js ennen tallentamista.

## v0.5 (2027-01-01)

### Lisäykset
- Tietotuokio ja Jumppatuokio ovat nyt Luppoajan sisällä omina moduuleinaan: ne löytyvät vasemmasta puuvalikosta, puhelimen ☰-valikosta, etusivulta ja Linkit-sivulta ja pelataan Luppoajan näkymässä.
- Puuvalikossa Tietotuokion alta voi avata aiheen (avaa Tietotuokion asetukset ja korostaa aiheen) ja Jumppatuokion alta lajin, joka aloittaa kyseisen lajin suoraan.
- Koko näytön tila (⛶) toimii myös Tietotuokiossa ja Jumppatuokiossa, samoin Esc, puhelimen takaisin-ele ja asetus "Aloita aina koko näytössä".
- Tulokset ja tilastot näyttää Tietotuokion ja Jumppatuokion tulokset muiden moduulien rinnalla: moduulikohtaiset määrät, paras tulosprosentti, viimeisin tulos ja rivit tuloslistassa. Mukaan tulevat myös erillisissä sovelluksissa pelatut aiemmat tulokset.
- Synkronointiskripti tools/sync_apps.py, joka kopioi Tietotuokion ja Jumppatuokion nykyiset versiot Luppoajan sisälle (ohje: docs/UPOTETUT_SOVELLUKSET.md).

### Muutokset
- Tietotuokion ja Jumppatuokion pelinäkymät on sovitettu Luppoajan ruutuun: päällekkäinen otsikkokenttä on piilotettu, välit ovat tiiviimmät ja pitkät kysymykset pienentävät näkymää hieman, joten pelatessa ei tarvitse vierittää (1366×768, 1280×800, 820×1180, 1180×820, 390×844, 360×740). Pelilogiikka on ennallaan.
- Linkit-sivun pääpainikkeet avaavat Tietotuokion ja Jumppatuokion Luppoajan sisällä; erilliset sivut ovat yhä saatavilla pienestä linkistä.
- Tietotuokion ja Jumppatuokion tulokset näkyvät tilastoissa vain, jos niiden tulosten tallennus on sallittu Asetuksissa (oletuksena pois päältä, kuten muissakin aiheissa).
- Offline-välimuisti (sw.js) sisältää upotetut sovellukset. Upotetut kopiot eivät rekisteröi omaa service workeria.

### Korjaukset
- Ei korjauksia.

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
