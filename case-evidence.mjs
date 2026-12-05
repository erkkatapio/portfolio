const forecastComparison = [
  ["Huomisen vartit", "15 päivää", 3.276, 3.167],
  ["Viikon päähän annettu päiväkeskiarvo", "34 päivää", 4.179, 3.729],
  ["Kuukausihinta ilman futuuria", "14 kuukautta, historiallinen toisto", 2.279, 2.154]
];
const formatError = new Intl.NumberFormat("fi-FI", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const errorCell = (value) => `<td>${formatError.format(value)}<meter min="0" max="5" value="${value}" aria-hidden="true"></meter></td>`;

export const evidence = {
  reittivaraus: {
    title: "Mitä tietoa tarvitaan missäkin vaiheessa?",
    className: "evidence-booking",
    jump: "Katso, miten tilauspolku on suunniteltu",
    linkAtTop: true,
    content: `<dl class="case-decisions">
      <div><dt>Hinnan laskemiseen</dt><dd>Asiakas valitsee tarvitsemansa todistuksen ja antaa kohteen osoitteen, rakennustyypin, pinta-alan ja rakentamisajankohdan. Tarkkaa vuosilukua ei tarvitse selvittää, sillä laskurille riittää ikäluokka.</dd></div>
      <div><dt>Käyntiajan valintaan</dt><dd>Kalenteri näyttää vapaiden aikojen hinnat ja avaa edullisimman päivän. Jos myöhemmin tehdyt varaukset vähentävät käyntiin tarvittavaa ajoa, asiakas voi saada osan säästöstä alennuksena laskulla.</dd></div>
      <div><dt>Tilausta ja työn tekemistä varten</dt><dd>Yhteystiedot kysytään vasta tilausvaiheessa. Palvelu pidättää ajan määräajaksi, kun asiakas valitsee <strong>Siirry tilaamaan</strong>. Pyydän tarkempia tietoja myöhemmin, jos niitä tarvitaan energiatodistuksen laatimiseen.</dd></div>
    </dl>
    <details class="evidence-detail"><summary>Kun kohteen tiedot on jo kerätty</summary>
      <p>Voin lähettää taloyhtiölle esitäytetyn linkin. Tilaaja voi siirtyä suoraan hinnan ja ajan valintaan ja tarkistaa valmiiksi täytetyt tiedot. Tarvittaessa linkki kertoo myös, mihin pinta-ala-arvio perustuu.</p>
    </details>
    <h3>Uudisrakennuksen energiaselvitys</h3>
    <p>Rakennustyypin valinta näyttää rakennuskohtaisen hinnan. Kokonaishinta näkyy ennen tilausta, ja suunnitelmat voi toimittaa myöhemmin, kun ne ovat valmiit.</p>
    <a class="text-link" href="https://www.erkkakulmala.info/tilaa-energiaselvitys/">Avaa energiaselvityksen tilauspalvelu</a>`
  },
  wayless: {
    title: "Kuljettajan työ ja reitin poikkeukset",
    className: "evidence-field",
    jump: "Katso havainnot ja suunnittelupäätökset",
    content: `<div class="field-layout">
      <section><h3>Mitä kentällä selvisi</h3>
        <dl class="case-decisions">
          <div><dt>Tiedot olivat hajallaan</dt><dd>Kuljettajat etsivät osoite- ja rappumerkintöjä eri kartoista ja kopioivat puhelinnumeroita. Ehdotimme seuraavan käynnin tietoja, soittamista ja karttaa samalle ruudulle.</dd></div>
          <div><dt>Valmistuminen kirjattiin käsin</dt><dd>Kuljettaja muokkasi valmistumistekstiä käsin. Ehdotimme kuittausta, joka kohdistuu suoraan oikeaan käyntiin.</dd></div>
        </dl>
        <p>Näkymää on vielä kokeiltava kuljettajien omilla työvälineillä.</p>
      </section>
      <section class="field-test"><h3>Erillinen reitityskoe</h3>
        <p>Kun auto keskeyttää työn ja palaa ajoon, uusi reitti alkaa auton todellisesta sijainnista. Demossa jo tehdyt käynnit ja autossa oleva kuorma säilyivät. Jos kelvollista reittiä ei löytynyt, järjestelmä ilmoitti siitä.</p>
        <p class="field-score"><strong>384</strong> synteettistä testitapausta</p>
        <details class="evidence-detail"><summary>Mitä testissä vaihdeltiin?</summary>
          <p>Katkon alkuaikaa, autoa, kesken olevan käynnin ratkaisua ja paluuviivettä vaihdeltiin demojulkaisuun valmistellussa ohjelmistoversiossa. Julkaistussa testipalvelussa kokeiltiin lisäksi tulevan päivän keskeytys ja paluu kolmesti.</p>
        </details>
      </section>
    </div>`
  },
  oncefetched: {
    title: "Kokeile ajokuitin varmennusta",
    className: "evidence-receipt",
    jump: "Siirry varmennusohjeeseen",
    linkAtTop: true,
    content: `<div class="receipt">
      <div>
        <h3>Suomen H-alkuiset kunnat</h3>
        <p>Demo näyttää mallille annetut ohjeet ja ajokuitin. Paina demossa <strong>Tarkista OpenAI:lta</strong>.</p>
      </div>
      <dl>
        <div><dt>Varmennus vertaa</dt><dd>Mallia, ohjeita ja tallennettua vastausta</dd></div>
        <div><dt>Hyväksytty tarkistus</dt><dd><time datetime="2026-12-05">05.12.2026</time></dd></div>
      </dl>
    </div>
    <p>Ratkaisin, mitä ostaja tarvitsee arvioidakseen aineiston alkuperää ennen tilausta. Ajokuitti sitoo mallille annetut ohjeet ja tallennetun vastauksen tarkisteeseen. Näytteen voi tarkistaa ilman maksua tai tilausta.</p>`
  },
  humak: {
    title: "Mitä työpajapohja ohjasi tekemään",
    className: "evidence-workshop",
    content: `<ol class="evidence-steps" role="list">
      <li><strong>Ideoi</strong><span>Osallistujat kirjasivat tulevaisuudessa tarvittavia taitoja.</span></li>
      <li><strong>Yhdistä</strong><span>Ryhmä kävi ehdotukset läpi ja yhdisti päällekkäiset ideat.</span></li>
      <li><strong>Äänestä</strong><span>Ryhmä asetti ehdotukset tärkeysjärjestykseen.</span></li>
    </ol>
    <p>Humakin julkaisussa työpajapohja on sivulla 138. Edeltävä sivu kuvaa roolini ja henkilökunnan 12 työpajaa.</p>`
  },
  kyvyrek: {
    title: "Mistä samat pisteet syntyivät?",
    className: "evidence-comparison",
    content: `<p>Julkisessa esimerkissä kaksi kuvitteellista hakijaa vastaa samaan toimitusvirheeseen.</p>
    <table class="comparison-table" aria-label="Kuvitteellisten vastausten pisteet">
      <thead><tr><th scope="col">Kriteeri</th><th scope="col">Hakija A</th><th scope="col">Hakija B</th></tr></thead>
      <tbody>
        <tr><th scope="row">Hyvittää puuttuvan lampun</th><td>1</td><td>1</td></tr>
        <tr><th scope="row">Selvittää ristiriidan johdon toimituksessa</th><td>0</td><td>1</td></tr>
        <tr><th scope="row">Kertoo, milloin asiakas kuulee lisää</th><td>1</td><td>0</td></tr>
      </tbody>
      <tfoot><tr><th scope="row">Pisteet</th><td>2 / 3</td><td>2 / 3</td></tr></tfoot>
    </table>
    <p>Yritys määrittelee, mitä tehtävällä halutaan selvittää. Koepaketin tarkastuksessa yhdistetään työssä tarvittava taito, tehtävässä näkyvä toiminta ja sille annetut pisteet. Codex tarkistaa arviointiperusteet teknisesti, ja erillisessä Codex-katselmuksessa etsitään muita selityksiä sille, miksi vastaaja sai tietyt pisteet.</p>`
  },
  vuorova: {
    title: "Yksi poissaolo, yksi muuttunut vuoro",
    className: "evidence-booking",
    jump: "Katso, mitä poissaolokokeessa tarkistettiin",
    content: `<ol class="evidence-steps" role="list">
      <li><strong>Työnjohto kirjaa poissaolon</strong><span>Ilmoitus voi tulla myös puhelimitse. Työnjohto merkitsee, ketä ja mitä vuoroa se koskee.</span></li>
      <li><strong>Optimointi ehdottaa korjausta</strong><span>Lukitut vuorot säilyvät. Korjausehdotus minimoi muutokset niin pitkälle kuin miehitys, osaamiset ja tuntirajat sallivat.</span></li>
      <li><strong>Työnjohto tarkistaa ja julkaisee</strong><span>Palvelu tarkistaa jaksotunnit ja näyttää, mitkä vuorot muuttuvat. Hyväksytty lista julkaistaan uutena versiona.</span></li>
    </ol>
    <p>Yhden poissaolon vähimmäiskorjaus toteutui kaikissa kolmessa synteettisessä kokeessa. Mukana oli 8, 32 ja 80 henkilöä. Suurempien alkuperäisten listojen laadun optimaalisuus jäi laskenta-ajalla avoimeksi. Työajansäästöä oikeassa yrityksessä ei ole mitattu.</p>`
  },
  sahkoennusteet: {
    title: "Miten Vaerivo muodostaa ennusteen",
    className: "evidence-forecast",
    jump: "Katso aineistot ja mallivertailu",
    linkAtTop: true,
    content: `<ol class="evidence-steps" role="list">
      <li><strong>Lähteet aikaleimoineen</strong><span>Fingridin kulutus-, tuuli- ja aurinkoennusteet, Energy-Chartsin aluehinnat, ECMWF:n säämalli ja Nord Poolin voimalailmoitukset.</span></li>
      <li><strong>Eri malli eri aikajänteille</strong><span>Huomisen malli korjaa hintatasoa aiempien virheiden perusteella. Viikkomalli hyödyntää alueellista sää- ja hintatietoa. Kuukausimallissa ydinvoiman ilmoitettu kapasiteetti yhdistyy pidemmän ajan käyttöasteeseen.</span></li>
      <li><strong>Vertailu määräajan jälkeen</strong><span>Ennuste jätetään ennen määräaikaa ja vastaanottokuitti säilytetään. Toteutunutta hintaa voi käyttää ennusteen arviointiin, kun kohdejakso on päättynyt.</span></li>
    </ol>
    <h3>Marraskuun 2026 kehitysvertailu</h3>
    <p>Keskimääräinen absoluuttinen hintavirhe, snt/kWh ilman arvonlisäveroa. Pienempi luku tarkoittaa pienempää virhettä.</p>
    <table class="comparison-table forecast-table">
      <caption class="visually-hidden">Ennustevirhe aiemmalla mallilla ja Vaerivo V4.8:lla</caption>
      <thead><tr><th scope="col">Ennuste</th><th scope="col">Aiempi</th><th scope="col">V4.8</th></tr></thead>
      <tbody>${forecastComparison.map(([series, period, oldError, newError]) =>
        `<tr><th scope="row">${series} <small>${period}</small></th>${errorCell(oldError)}${errorCell(newError)}</tr>`).join("\n")}</tbody>
    </table>
    <p>Vertailupäiviä käytettiin viikkomallin painon valinnassa. Kevään erillisessä viikkokokeessa virhe kasvoi hieman, ja kuukausimallin hyöty jäi epävarmaksi.</p>
    <details class="evidence-detail"><summary>Mitä opimme ennustevirheistä ja lähteistä?</summary>
      <p>Huomisen mallissa Codex kokeili kahta korjausta. Malli säätää tuntien hintatasoa enintään seitsemän aiemman ennusteen suhteellisten virheiden mediaanilla, kun kohdejaksojen hinnat ovat toteutuneet. Varttien välistä vaihtelua se arvioi muun muassa 84 päivän hintahistoriasta. Viikolla tuulituotannon yliarvio ja hinnan aliarvio osuivat usein samoille päiville. Viikkomalli painottaa alueellista sää- ja hintakorjausta 0–25 % Suomen lämpötilaennusteen mukaan.</p>
      <p>Vaerivon syyskuun 2026 V3.5-lähdekokeessa 476 rekisteröidystä sarakkeesta käytettävissä oli päiväajossa 342 ja marraskuun kohdekuukauden ajossa 238. Malli hyväksyy vain riittävän tuoreet ennusteet kyseiselle kohdejaksolle. Fingridin suoriin ennusteisiin perustuva kansallinen malli voi jatkaa, vaikka erillinen sääsyöte puuttuisi.</p>
      <p>Viikko- ja kuukausimallin oppivassa lisäkorjauksessa toteumien on oltava vähintään 48 tuntia vanhoja. Opetukseen käytettyjen toteumien pitää myös olla saatavilla ennen ensimmäistä tarkistusennustetta.</p>
    </details>
    <p>Julkisessa vertailussa valitse <strong>Ero toteumaan</strong>, jos haluat nähdä, missä kohtaa päivää ennuste poikkesi hinnasta. Tämä näkymä päivittyy erikseen kehitysvertailusta.</p>`
  },
  energiatodistusautomaatio: {
    title: "Laskentatuloksesta takaisin lähteeseen",
    className: "evidence-energy",
    anchor: "tyotapa",
    jump: "Katso raportti ja puuttuvan tiedon tapaus",
    content: `<p>Alla oleva synteettinen esimerkki näyttää, miten uudisrakennuksen selvitys koostaa laskennan tuloksia ja mitä tapahtuu, kun kohteen lähtötiedosto puuttuu.</p>
    <div class="energy-evidence">
      <section><h3>Lähtötiedot löytyvät</h3>
        <p>Synteettisestä laskentaraportista poimittiin pinta-ala sekä sähkön ja kaukolämmön ostoenergia. PDF:n sivulla 2 näkyvät arvot ja kertoimet, joista E-luku muodostuu.</p>
        <p class="calculation"><span class="visually-hidden">Sähkö 3 000 kertaa 1,20 plus kaukolämpö 14 500 kertaa 0,50. Jaettuna 145 neliömetrillä ja pyöristettynä ylöspäin tulos on 75.</span><span aria-hidden="true">(3 000 × 1,20 + 14 500 × 0,50) <span class="calculation-result">/ 145 = 74,83 → <strong>75</strong></span></span></p>
        <a class="text-link" href="../../assets/energiaselvitys-esimerkki.pdf">Energiaselvityksen esimerkki (PDF, 3 sivua)</a>
      </section>
      <section><h3>Lähtötieto puuttuu</h3>
        <p>Kun kohteen lähtötiedosto poistetaan, ajo kertoo, mikä tiedosto pitää palauttaa. Aiempi selvitys siirtyy historiaan, jotta se ei jää näkyviin nykyisen ajon tuloksena.</p>
        <a class="text-link" href="../../assets/energiaselvitys-tarkistus.pdf">Puuttuvan lähtötiedon raportti (PDF, 1 sivu)</a>
      </section>
    </div>
    <p class="fine-print">PDF:t ovat raportointityönkulun testiaineistoa. Laskentatulokset ja vertailuarvot koskevat kuvitteellista kohdetta.</p>`
  }
};
