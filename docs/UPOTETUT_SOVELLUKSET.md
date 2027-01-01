# Tietotuokio ja Jumppatuokio Luppoajan sisällä (v0.5)

Alkuperäiset projektit `/workspace/projects/tietotuokio/src` ja `/workspace/projects/jumppatuokio/src`
ovat ainoa totuuden lähde. Luppoajan `src/apps/tietotuokio/` ja `src/apps/jumppatuokio/` ovat niistä
tehtyjä kopioita. Kopioita ei muokata käsin.

## Synkronointi (esim. kuukauden Ajankohtaista-päivityksen jälkeen)

```
cd /workspace/projects/luppoaika/src && python3 tools/sync_apps.py
```

Skripti:
- kopioi pelitiedostot (Tietotuokio: index.html, editori.html, css/, js/ mukaan lukien JS-peilit, data/, icons/; Jumppatuokio: index.html, css/, js/),
- jättää pois sovellusten omat sw.js-tiedostot ja poistaa upotetuista sivuista service workerin rekisteröinnin ja manifest-linkin,
- lisää sivuihin upotussillan `luppoaika-upotus.js` ja `luppoaika-upotus.css` (lähteet `tools/embed/`),
- päivittää `apps/SYNC.json` (lähdeversiot) ja `sw.js`:n välimuistilistan (APPS-BEGIN/APPS-END).

Tarkistus ilman muutoksia: `python3 tools/sync_apps.py --check` (poistumiskoodi 1, jos apps/ ei ole ajan tasalla).

Sen jälkeen: `node tests/test_e2e.js`, commit, ja julkaisu GitHub Pagesiin (ks. docs/DEPLOY_PAGES.md).
Jos Luppoajan versio ei muutu, nosta silti `sw.js`:n CACHE_NAME-päätteeseen juokseva numero (esim. `luppoaika-v0.5-2027-02`), jotta välimuisti päivittyy.

## Miten upotus toimii

- Luppoajan näkymä näyttää sovelluksen saman alkuperän iframe-kehyksessä, joka täyttää sisältöalueen.
- Syvälinkit: `apps/jumppatuokio/index.html#laji=muisti` aloittaa lajin, `apps/tietotuokio/index.html#aihe=Historia` avaa asetukset ja korostaa aiheen.
- Silta kertoo Luppoajalle näkymän (alku, peli, tulos), välittää Esc-näppäimen koko näytöstä poistumiseen ja sovittaa pelinäkymän korkeuden.
- Tallennukset: localStorage on yhteinen koko osoitteelle jokisenmikko-dotcom.github.io, joten erillisten sovellusten avaimet (tietotuokio_*, jumppatuokio_*) toimivat sellaisenaan. Luppoaika käyttää vain luppoaika_*-avaimia.
- Tilastot lukevat ennätyslistat `tietotuokio_ennatykset` ja `jumppatuokio_ennatykset`, jos kyseisen moduulin tulosten tallennus on sallittu Asetuksissa. Tilastoista poistettu ulkoinen tulos merkitään piilotetuksi avaimeen `luppoaika_ulkoiset_piilotetut`; pelien omia listoja ei muuteta.
- Erilliset sivut https://jokisenmikko-dotcom.github.io/tietotuokio/ ja /jumppatuokio/ toimivat ennallaan.
