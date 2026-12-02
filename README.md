# Kotova – Minidemo siivousvuorojen toiminnanohjaukseen

## 1. Projektin esittely

Demo on yksinkertainen esimerkki järjestelmä työnjohtoa varten työvuorojen järjestelyyn. Demo ei ole täysikokoinen järejestelmä ja ei sisällä kaikki tarvittavia ominaisuuksia. Demon ideana on esittää minun idea käyttöliitymästä jolla voidaan tehdä yksinkertaisia toimintoja kuten työvuorojen lisääminen, poistaminen ja muokkaus. Demo sisältää paljon "placeholder" komponenttejä ilman toimintoja, syynä on työmärän rajoittaminen mutta silti saada moderni ja puhdas kokonaisuus esille. 

**Demo:** [Lisää tähän Vercelin julkaisema osoite]

## 2. Ratkaistava ongelma

Siivousalan työnjohdossa työvuoroja järjestetään usein useille työntekijöille ja eri siivouskohteisiin. Päivittäiseen suunnitteluun liittyy useita haasteita:

- Työntekijöiden työvuorojen ja saatavuuden hahmottaminen.
- Työvuorojen päällekkäisyyksien välttäminen.
- Riittävän siirtymäajan varaaminen eri siivouskohteiden välille.
- Päivän työtilanteen nopea tarkistaminen.
- Työvuorojen muuttaminen ja ajantasaisen tilanteen ylläpitäminen.

Demon tavoitteena on tuoda nämä tiedot yhteen selkeään näkymään ja vähentää manuaalisen työvuorosuunnittelun virheitä.

## 3. Toteutetut ominaisuudet

### Yleiskatsaus
- Päivän työtilanteen yhteenveto.
- Töissä olevien ja vapaiden työntekijöiden määrä.
- Aktiivisten siivouskohteiden määrä.
- Päivän työvuorojen tarkastelu.
- Huomio-osio mahdollisille aikatauluongelmille.
- Pikatoiminto uuden työvuoron lisäämiseen.

### Työvuorot
- Työvuorojen lisääminen.
- Olemassa olevien työvuorojen muokkaaminen.
- Työvuorojen poistaminen.
- Työvuorojen tarkastelu päivämäärän perusteella.
- Työvuorojen validointi ennen tallentamista.

### Työntekijät
- Esimerkkityöntekijöiden listaaminen.
- Työntekijöiden työtilanteen tarkastelu.
- Työvuorojen näyttäminen työntekijäkohtaisesti.
- Työntekijöiden hakeminen nimellä.

### Siivouskohteet
- Esimerkkisiivouskohteiden listaaminen.
- Kohteiden osoitteiden näyttäminen.
- Päivän aktiivisten kohteiden tarkastelu.
- Kohteiden työvuorojen ja niihin osoitettujen työntekijöiden näyttäminen.
- Kohteiden hakeminen nimellä tai osoitteella.

### Käyttäjäprofiili ja ilmoitukset
- Käyttäjäprofiilin avaaminen sivupalkista.
- Käyttäjän roolin ja käyttöoikeuksien esittely.
- Ilmoitusikkuna, joka näyttää ilmoitusten nykyisen tilan.

## 4. Työvuorojen validointi

Yksi sovelluksen keskeisistä toiminnallisuuksista on työvuorojen automaattinen tarkistaminen.

Validoinnissa tarkistetaan:

1. Työvuoron päättymisajan on oltava aloitusajan jälkeen.
2. Samalla työntekijällä ei saa olla päällekkäisiä työvuoroja.
3. Eri siivouskohteiden välille on jäätävä vähintään 30 minuuttia siirtymäaikaa.
4. Saman siivouskohteen peräkkäiset työvuorot eivät edellytä erillistä siirtymäaikaa.

Validointi toteutetaan sekä sovelluksen käyttöliittymän käyttämässä logiikassa että Next.js API -reitillä.

Siirtymäajan tarkistus perustuu kiinteään 30 minuutin sääntöön. Se ei laske todellisia etäisyyksiä tai matka-aikoja kohteiden välillä.

## 5. Teknologiavalinnat

| Teknologia | Käyttötarkoitus |
|---|---|
| Next.js | Sovelluksen rakenne ja API-reitit |
| React | Käyttöliittymän rakentaminen |
| TypeScript | Tyyppiturvallinen ohjelmointi |
| Tailwind CSS | Käyttöliittymän tyylittely |
| Lucide React | Käyttöliittymän kuvakkeet |
| Zod | API:n syötteiden validointi |
| LocalStorage | Työvuorojen tallentaminen selaimeen |
| Vercel | Sovelluksen julkaisu ja hosting |

### Arkkitehtuuriratkaisut

Sovellus toteutettiin Next.js App Router -rakenteella. Erillistä backend-palvelua ei rakennettu, vaan validointia varten käytetään Next.js Route Handler -rajapintaa.

Ratkaisu pitää demon rakenteen yksinkertaisena ja mahdollistaa sekä käyttöliittymän että palvelinpuolen logiikan toteuttamisen samassa projektissa.

Työvuorot tallennetaan selaimen LocalStorageen, joten erillistä tietokantaa tai käyttäjätunnistusta ei tarvittu tässä demossa.

## 6. Paikallinen käynnistäminen

### Vaatimukset
- Node.js
- npm

### Asennus

Kloonaa projekti GitHubista:

```bash
git clone https://github.com/OMA-KAYTTAJANIMI/kotova-demo.git
```

Siirry projektikansioon:

```bash
cd kotova-demo
```

Asenna riippuvuudet:

```bash
npm install
```

Käynnistä kehityspalvelin:

```bash
npm run dev
```

Avaa selain osoitteessa:

```text
http://localhost:3000
```

### Tuotantoversion tarkistaminen

Voit testata tuotantorakennetta komennoilla:

```bash
npm run build
npm run start
```

## 7. Demon testaaminen

Sovelluksessa on valmiiksi lisätty kuvitteellisia työntekijöitä, työvuoroja ja siivouskohteita.

Suositeltu testauspolku:

1. Avaa yleiskatsaus ja tarkastele päivän tilannetta.
2. Siirry Työntekijät-sivulle ja tarkista työntekijöiden työtilanne.
3. Siirry Siivouskohteet-sivulle ja tarkastele kohteiden työvuoroja.
4. Avaa Työvuorot-sivu ja lisää uusi työvuoro.
5. Kokeile lisätä työntekijälle päällekkäinen työvuoro.
6. Kokeile lisätä työvuoro eri kohteeseen liian lyhyellä siirtymäajalla.
7. Kokeile hyväksyttävää työvuoroa, jossa siirtymäaikaa on vähintään 30 minuuttia.
8. Muokkaa ja poista työvuoroja.
9. Päivitä selain ja tarkista, että tekemäsi muutokset ovat tallessa.
10. Tutustu sivupalkin käyttäjäprofiiliin ja ilmoituskelloon.

Huom! Mock-dataa löytyy 01.12-23.12 ainoastaan!

## 8. Rajaukset ja jatkokehitys

Tämä projekti on toiminnallinen demo, ei valmis tuotantokäyttöön tarkoitettu työvuorojärjestelmä.

Toteutuksen nykyiset rajaukset:

- Työvuorot tallennetaan selaimen LocalStorageen.
- Sovelluksessa käytetään kuvitteellisia esimerkkitietoja.
- Käyttäjätunnistusta ja oikeaa käyttäjähallintaa ei ole toteutettu.
- Ilmoituskeskus on tässä vaiheessa käyttöliittymätason demo.
- Siirtymäajan tarkistus käyttää kiinteää 30 minuutin sääntöä.
- Työntekijöiden ja siivouskohteiden tietoja ei vielä voi lisätä tai muokata käyttöliittymästä.
- Tietojen synkronointia eri käyttäjien tai selainten välillä ei ole toteutettu.

Mahdollisia jatkokehityskohteita:

- Tietokannan ja käyttäjätunnistuksen lisääminen.
- Työntekijöiden ja siivouskohteiden hallintatoiminnot.
- Oikeat ilmoitukset työvuoromuutoksista ja poikkeamista.
- Todellisiin kohteiden välisiin matka-aikoihin perustuva siirtymäajan laskenta.
- Työvuorojen viikko- ja kuukausinäkymä.

