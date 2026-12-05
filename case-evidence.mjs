export const evidence = {
  reittivaraus: {
    title: "Mitä ajan valinta muuttaa?",
    className: "evidence-route",
    sourceCase: "wayless",
    content: `<p>WayLessin julkisessa demossa perjantain klo 9–11 valinta sijoittaa uuden varauksen päivän kahden muun työn edelle. Ajan vaihtaminen vaihtaa myös ajolistan.</p>
    <ol class="route-schedule" role="list" aria-label="Perjantain esimerkkiajot">
      <li><span>9–11</span><strong>Uusi varaus</strong></li>
      <li><span>12–14</span><strong>Nouto</strong></li>
      <li><span>14–16</span><strong>Toimitus</strong></li>
    </ol>`
  },
  oncefetched: {
    title: "Ajokuitin voi tarkistaa",
    className: "evidence-receipt",
    content: `<div class="receipt">
      <div>
        <h3>Suomen H-alkuiset kunnat</h3>
        <p>Demo näyttää mallille annetut ohjeet ja ajokuitin. Paina demossa <strong>Tarkista OpenAI:lta</strong>.</p>
      </div>
      <dl>
        <div><dt>Varmennus vertaa</dt><dd>Mallia, ohjeita ja tallennettua vastausta</dd></div>
        <div><dt>Hyväksytty tarkistus</dt><dd><time datetime="2026-12-05">05.12.2026</time></dd></div>
      </dl>
    </div>`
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
    </table>`
  },
  sahkoennusteet: {
    title: "Vaerivon ennusteita verrataan toteumaan",
    className: "evidence-forecast",
    content: `<p>Tulostaulun varttihintasarja, viimeiset 30 päivää. Otos <time datetime="2026-12-05">05.12.2026</time>.</p>
    <dl class="forecast-metrics">
      <div><dt>Kattavuus</dt><dd>100 %</dd></div>
      <div><dt>Keskivirhe</dt><dd>4,04 <small>snt/kWh</small></dd></div>
    </dl>
    <p>Tarkistushetkellä taulussa oli yksi ennustaja. Valitse palvelussa <strong>Ero toteumaan</strong>, jos haluat tutkia, miten virhe vaihtelee päivän aikana.</p>`
  }
};

export const trace = `<section class="case-evidence evidence-trace" id="tyotapa" aria-labelledby="case-evidence-title">
  <div class="method-layout">
    <div>
      <h2 id="case-evidence-title">Milloin mitta jää tarkistettavaksi?</h2>
      <p>Vertaa pohjapiirroksen ja ikkunataulukon leveyttä. Kokeile, miten ristiriita vaikuttaa pinta-alan laskentaan.</p>
      <p class="fine-print">Esimerkissä käytetään kuvitteellisia mittoja.</p>
      <img class="trace-art" src="../../assets/lahdeketju.webp" width="800" height="600" alt="" loading="lazy">
    </div>
    <div>
      <div class="trace-controls" role="group" aria-label="Valitse ikkunataulukon leveys" hidden>
        <button type="button" aria-pressed="true" data-scenario="same">Leveys 1 200 mm</button>
        <button type="button" aria-pressed="false" data-scenario="different">Leveys 1 300 mm</button>
      </div>
      <dl class="trace-sources">
        <div><dt>Pohjapiirros</dt><dd>1 200 × 1 500 mm</dd></div>
        <div><dt>Ikkunataulukko</dt><dd id="trace-width">1 200 mm leveä</dd></div>
      </dl>
      <div class="trace-result" id="trace-result" aria-live="polite" aria-atomic="true">
        <strong id="trace-decision">Ehdotus laskentaan</strong>
        <span id="trace-detail">1,20 m × 1,50 m = 1,80 m². Lähteet ja kaava säilyvät arvon mukana.</span>
      </div>
      <noscript><p>Jos taulukossa leveys on 1 300 mm, arvo jää odottamaan tarkistusta.</p></noscript>
    </div>
  </div>
</section>`;
