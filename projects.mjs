"use strict";

export const projects = [
  {
    id: "energiatodistusautomaatio", title: "Piirustuksesta laskennan lähtötiedoksi",
    context: "Energiatodistus · käytössä omassa asiakastyössä", groups: ["automaatio"],
    summary: "Rakennuksen mitat ja rakennetiedot kulkevat piirustuksesta laskentaan lähdeviitteineen.",
    problem: "Energiatodistus perustuu useaan asiakirjaan, kohdehavaintoihin ja tarvittaessa perusteltuihin oletuksiin. Jokaisen laskennassa käytetyn arvon alkuperä pitää pystyä selvittämään.",
    role: "Määrittelin, mitä tietoja piirustuksista poimitaan ja milloin arvo vaatii tarkistuksen. Teen kohdekäynnin, tarkistan laskennan ja vastaan valmiista todistuksesta.",
    result: "Omassa palvelussani käytettävä työnkulku säilyttää yhteyden piirustukseen, raakamittaan ja käytettyyn laskukaavaan. Tarkastan epäselvät kohdat ennen laskentaa.",
    links: [["Energiatodistuspalvelu", "https://www.erkkakulmala.info/energiatodistus-tampere/"]]
  },
  {
    id: "puhepalvelu", title: "Aittajan puhepalvelu",
    context: "Aittaja · julkaistu palvelu", groups: ["automaatio", "palvelut"],
    summary: "Puheagentti hakee vastauksia yrityksen hyväksymästä tietopankista.",
    problem: "Puhelinpalvelun pitää ymmärtää asia keskustelusta ja vastata yrityksen omilla tiedoilla.",
    role: "Olen Aittajan perustajaosakas. Määrittelin palvelun käyttötapauksia ja kuvasin, mitä palveluun kuuluu. Varmistin ääniyhteyden koesoitolla.",
    result: "Tiimin julkaisemassa palvelussa puhekanava ja tietopankkia käyttävä tausta-agentti toimivat yhdessä. Julkaisukokeessa selainpuhelu vaihtoi kieltä soittajan vahvistuksen jälkeen. Demon kokeiluun tarvitaan tunnus ja salasana.",
    links: [["Puhelindemon aloitussivu", "https://aittaja.fi/puhelindemo"]]
  },
  {
    id: "wayless", title: "WayLess",
    context: "Aittaja · julkinen demo", groups: ["palvelut", "tutkimus"],
    summary: "Ajanvaraus näyttää, miten asiakkaan valitsema käyntiaika sijoittuu päivän ajoreitille.",
    problem: "Liikkuvassa työssä vapaan ajan lisäksi pitää huomioida, missä päivän muut käynnit ovat.",
    role: "Vastaan tiimissä WayLessin tuotekuvauksesta ja kehityssuunnasta. Olen rajannut tiimin kanssa, miten liikkuvaa työtä tekevä yritys tarjoaa käyntiaikoja.",
    result: "Valitse demossa perjantai klo 9–11. Uusi varaus näkyy silloin perjantain ajolistalla. Omassa energiapalvelussani samaa ajanvarauksen periaatetta käytetään asiakastyössä.",
    links: [["Kokeile WayLessin demoa", "https://www.wayless.cc/#demo"]]
  },
  {
    id: "reittivaraus", title: "Hinta ja reittiin sopiva käyntiaika",
    context: "Erkka Kulmalan energiapalvelu · tuotannossa", groups: ["automaatio", "palvelut"],
    summary: "Asiakas näkee kohteensa hinnan ja vapaat ajat. Kalenteri suosittelee päivän reitille sopivia käyntejä.",
    problem: "Hinta riippuu kohteen ominaisuuksista ja sijainnista. Puhelimessa sovittu vapaa aika voi kasvattaa työpäivän ajomatkaa.",
    role: "Määrittelin tilauspolun, hinnoitteluperiaatteen ja hyväksymiskriteerit. Kävin läpi tuotantotarkistukset ja hyväksyin julkaisun.",
    result: "Osoitehaku, reititys, hintojen laskenta ja ajanvalinta tarkistettiin tuotannossa. Varauksen vahvistus testattiin eristetyssä ympäristössä. Toteutunutta myynti- ja päästövaikutusta ei ole mitattu.",
    links: [["Katso hinnanlaskenta ja ajanvaraus", "https://www.erkkakulmala.info/energiatodistus-tampere/"]]
  },
  {
    id: "sahkoennusteet", title: "Vaerivo ja Sähköennustajat",
    context: "Sähkön hintaennuste · julkinen toteumavertailu", groups: ["automaatio", "tutkimus"],
    summary: "Ajastettu hintaennuste osallistuu kilpailuun, jossa ennusteita verrataan toteutuneisiin varttihintoihin.",
    problem: "Mallien vertaaminen vaatii yhteisen määräajan, samat kohdejaksot ja tiedon siitä, mitä ennustettiin ennen toteumaa.",
    role: "Määrittelin Vaerivon toistuvan ennusteajon ja toteumaseurannan tavoitteen. Hyväksyin ennusteiden toimittamisen Sähköennustajiin.",
    result: "Varmistimme käyttöönotossa, että palvelu kuittaa ennusteen vastaanotetuksi ja julkaistut arvot voi lukea vertailusta. Ennustaja voi salata arvot omalla laitteellaan. Vertailu avaa ne ennustejakson päätyttyä.",
    links: [["Sähköennustajien toteumat ja ennusteet", "https://aittaja.fi/sahkoennustajat"]]
  },
  {
    id: "sudoku", title: "Opastava Sudoku",
    context: "iOS ja selain · kutsupeli julkaistu", groups: ["palvelut", "tutkimus"],
    summary: "Peli opastaa seuraavan ratkaisuaskeleen ja muistaa keskeneräisen pulman.",
    problem: "Vaikeustason pitää tuntua mielekkäältä, ja vihjeen pitäisi samalla opettaa, mihin seuraava siirto perustuu.",
    role: "Ohjasin vaikeusmallin ja käyttökokemuksen kehitystä sekä määrittelin testipelaamisen ja mittaamisen rajat.",
    result: "Verkkoversiossa on neljä valittavaa vaikeustasoa, seuraavan siirron opastus sekä pelin jatkaminen. Julkaistuun peliin palaaminen varmistettiin kirjautuneella Android-puhelimella.",
    links: [["Kutsupelin kirjautumissivu", "https://sudoku.erkkakulmala.info/"]]
  },
  {
    id: "oncefetched", title: "OnceFetched",
    context: "Aineiston jakelu · julkinen demo", groups: ["automaatio", "palvelut"],
    summary: "Aineiston ostaja voi tarkistaa jo etukäteen, millä ohjeilla tekoälyajo tehtiin.",
    problem: "Valmiista aineistosta voi olla vaikea arvioida, mistä tulos on peräisin ja mitä tiedostoa ostaja lopulta saa.",
    role: "Kehitin tuoteidean ja rajasin, mitä tietoja ajosta ja toimituksesta ostajan pitää voida tarkistaa.",
    result: "Erillisessä koeympäristössä tarkistettiin lisenssi, testitilaus ja toimitustiedosto.",
    links: [["Avaa demo ja tarkista ajokuitti", "https://oncefetched-demo.erkkatapio.workers.dev/aineistot/finland-h-municipalities"]]
  },
  {
    id: "kyvyrek", title: "Kyvyrek",
    context: "Rekrytoinnin työnäytteet · avoin esimerkki ja suojattu koe", groups: ["palvelut", "tutkimus"],
    summary: "Selaimessa kokeiltava työtilanne näyttää, miten hakijan vastaus ja arviointiperusteet liittyvät toisiinsa.",
    problem: "Pelkkä hakemus kertoo rajallisesti siitä, miten hakija tarttuu käytännön tehtävään. Tehtävänanto ja arviointi pitää pystyä kokeilemaan.",
    role: "Ohjasin oman työnäytepalvelun kehitystä ja määrittelin, miten harjoittelu ja tehtävän suorittaminen etenevät selaimessa.",
    result: "Suojatussa testissä oli 15 tehtävää. Testasimme harjoittelun, pisteytyksen ja tulosten tallentamisen. Tehtävien ennustearvo työssä suoriutumiselle on avoin tutkimuskysymys.",
    links: [["Vertaa vastauksia ja pisteytystä", "https://kyvyrek.erkkakulmala.info/esimerkki#vertailu"], ["Kokeile harjoitustehtäviä", "https://kyvyrek.erkkakulmala.info/demo"]]
  },
  {
    id: "energiatodistajat", title: "Energiatodistajat.fi",
    context: "Tilauspalvelu · tuotannossa", groups: ["palvelut"],
    summary: "Tavallisille todistuksille, kevennetyille todistuksille ja uudiskohteille on omat asiointipolkunsa.",
    problem: "Eri palveluihin tarvitaan eri lähtötiedot. Asiakkaan täytyy löytää oikea lomake ennen tietojen täyttämistä.",
    role: "Rajasin tilausvaihtoehdot ja kaupalliset ehdot sekä vastaan omien toimeksiantojeni toimituksesta.",
    result: "Julkinen sivusto ohjaa tavallisen todistuksen ajanvaraukseen ja tarjoaa erilliset polut kevennetylle todistukselle ja energiaselvitykselle. Asiakkaan ja laatijan tarjous- ja maksupolut kokeiltiin erillisessä markkinapaikkapilotissa testimaksuilla.",
    links: [["Energiatodistajat.fi", "https://www.energiatodistajat.fi/"], ["Kevennetyn todistuksen tilauspalvelu", "https://www.erkkakulmala.info/asuinrakennuksen-kevennetty-energiatodistus/"]]
  },
  {
    id: "vuorova", title: "Vuorova",
    context: "Työvuorojen optimointi · pilvitesti", groups: ["automaatio", "tutkimus"],
    summary: "Suojatussa kokeessa suunniteltiin ja täytettiin 250 vuoroa 80 kuvitteelliselle työntekijälle.",
    problem: "Viikon työvuorojen laskenta on vasta alku. Listaa pitää pystyä myös muuttamaan, kun työntekijä jää pois.",
    role: "Ohjasin kehitystä ja toin optimointimallin aiemmasta projektistani. Rajasin kokeeseen henkilöstön tuonnin, julkaisun ja poissaolon korjauksen.",
    result: "Pilvitesteissä laadittiin, julkaistiin ja korjattiin viikkolista kolmella testiaineistolla, joissa oli 8, 32 ja 80 kuvitteellista työntekijää."
  },
  {
    id: "yritysapuri", title: "Yritysapuri ja Tilisuvi",
    context: "Taloushallinto · oma käyttö ja pilvikokeilu", groups: ["automaatio", "palvelut"],
    summary: "Laskut ja pankkiaineisto omassa yrityksessä, kuitin tietojen poiminta erillisessä pilvikokeessa.",
    problem: "Yrittäjä joutuu yhdistämään samojen töiden laskut, kulut, pankkitapahtumat ja kuitit useasta paikasta.",
    role: "Määrittelin tarpeet oman toiminimeni arjesta ja käytin Yritysapuria talousprosessissani. Tilisuvissa ohjasin saman laskupohjan käyttöä pilvityökalussa.",
    result: "Yritysapurin sääntöpohjainen laskenta ja tarkistukset ovat olleet omassa käytössä. Tilisuvin suojatussa harjoitteluympäristössä testattiin laskutus, pankkituonti, maksun kohdistaminen ja kuitin tietojen poiminta ihmisen tarkistettavaksi."
  },
  {
    id: "huoltoparvi", title: "Huoltoparvi",
    context: "Kiinteistöhuollon työnvälitys · julkaistu testi", groups: ["automaatio", "palvelut"],
    summary: "Vikailmoitus, tarjous ja työraportti kulkevat asiakkaan, ylläpidon ja yrittäjän välillä.",
    problem: "Vikailmoitus sisältää usein liian vähän tietoa tarjoukseen. Työn valmistuessa myös loppuraportin pitää löytää takaisin tilaajalle.",
    role: "Omistan palvelukonseptin. Rajasin kolmen roolin työnkulun ja tekoälyn roolin vikailmoituksen luonnostelussa.",
    result: "Julkaistussa testissä kokeiltiin vikailmoituksen tekemistä, tarjousta, työn vastaanottoa ja työraporttia kuvitteellisilla toimeksiannoilla. Kokeisiin kuului myös poikkeustilanteita."
  },
  {
    id: "asiakirjakone", title: "Asiakirjakone",
    context: "Yhteinen asiakirjapalvelu · prototyyppi", groups: ["automaatio", "palvelut"],
    summary: "Lomake tarkistaa vaaditut tiedot, ja generaattori tuottaa asiakirjan sääntöjen perusteella.",
    problem: "Viranomais- tai rekisteriasiaa varten tarvittavan asiakirjan rakenne ja pakolliset tiedot vaihtelevat.",
    role: "Kehitin tiimin kanssa prototyyppiä, jossa lomakkeeseen annetut tiedot siirtyvät asiakirjaan. Hyödynsimme toteutuksessa tekoälyagentteja.",
    result: "Paikallinen prototyyppi muodostaa täytetyistä tiedoista asiakirjan myös PDF-muodossa. Lomakkeelle ja generaattorille kohdistetut 12 testiä läpäisivät tarkistuksen."
  },
  {
    id: "agenttityo", title: "Aittajan yhteinen tietopohja",
    context: "Aittaja · sisäisessä käytössä", groups: ["automaatio"],
    summary: "Yhteinen tietopohja auttaa jatkamaan agenttityötä sovituista lähteistä ja päätöksistä.",
    problem: "Kun useampi ihminen ja agentti työskentelee samalla tuotteella, tieto päätöksistä ja luvista voi jäädä hajalle keskusteluihin.",
    role: "Osallistuin lähdeviittausten, työn jatkuvuuden, hyväksyntärajojen ja versionhallinnan määrittelyyn.",
    result: "Yrityksellä on käytössä tietopohja ja yhteiset toimintatavat sen ylläpitoon ja agenttityöhön.",
    links: [["Aittaja Oy", "https://aittaja.fi/fi"]]
  },
  {
    id: "macin-naytto", title: "Macin näyttö iPhonessa",
    context: "Selainkäyttöliittymä · omassa käytössä", groups: ["palvelut", "tutkimus"],
    summary: "Macin näyttöä ja näppäimistöä voi ohjata puhelimen selaimesta.",
    problem: "Tarvitsin tavan jatkaa Macilla auki olevaa työtä iPhonesta.",
    role: "Määrittelin puhelinkäytön tarpeet, kokeilin ratkaisua omalla laitteellani ja raportoin havaitut poikkeamat.",
    result: "Varmistin pääsyavaimella avattavan yhteyden ja tavallisen näppäinsyötön iPhonessa. iOS:n automaattitäytössä on erillisiä rajoituksia."
  },
  {
    id: "humak", title: "Humakin verkkotyöpajat",
    context: "Opetussuunnitelmauudistus · Humak, 2021", groups: ["opetus"],
    summary: "Rakensin Mural-työtiloja ja työpajapohjia opetussuunnitelmauudistukseen.",
    problem: "Opetussuunnitelmaa uudistettaessa lähtötilanne ja työpajoissa kertyvät havainnot piti saada yhteisesti käsiteltävään muotoon.",
    role: "Kartoitin lähtötilannetta ja tein verkkotyöpajojen työtilat ja pohjat osana ammatillista harjoittelua.",
    result: "Pohjia käytettiin henkilökunnan, opiskelijoiden ja työelämän edustajien työpajoissa. Humakin artikkeli kuvaa myös, miten osallistujat perehdytettiin työkaluun ennen työpajaa.",
    links: [["Katso työpajapohja Humakin julkaisusta (PDF, s. 138)", "https://www.humak.fi/wp-content/uploads/2026/02/Timonen-Dookie-Kurkistuksia-verkko-opetuksen-ja-opetusteknologian-mahdollisuuksiin-2021.pdf#page=138"]]
  },
  {
    id: "energiakirjoitukset", title: "Energiatodistusten käytännön oppaat",
    context: "Energiaviestintä · julkaistut artikkelit", groups: ["opetus"],
    summary: "Kirjoitan siitä, mitä rakennuksen omistajan on hyvä tietää energiatodistuksesta ja sen laskennasta.",
    problem: "Asiakas joutuu usein erottamaan toisistaan energiatodistuksen vaatimukset, laskennan tulokset ja todellisen energiankulutuksen.",
    role: "Olen kirjoittanut ja julkaissut käytännön artikkeleita asiakkaiden ja laatijoiden kysymyksistä.",
    result: "Julkisessa artikkelikokoelmassa käsitellään muun muassa pientalojen energiatodistuksia, laskennan perusteita ja laatijoiden vertaisryhmän perustamista.",
    links: [["Energiatodistusartikkelit", "https://www.erkkakulmala.info/energiatodistus-artikkelit/"]]
  }
];
