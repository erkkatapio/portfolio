"use strict";

export const projects = [
  {
    id: "energiatodistusautomaatio", title: "Energiatodistuksen lähteet ja laskenta",
    context: "Oma energiapalvelu · työnkulku käytössä, esimerkkiraportti testiaineistolla", groups: ["automaatio"],
    summary: "Laskennan pitää osoittaa, mistä lähtöarvot tulevat. Puuttuva tieto voi pysäyttää uuden raportin muodostamisen.",
    problem: "Rakennuksen energiatehokkuuden arvioinnissa tarvitaan tietoa muun muassa rakenteista, ilmanvaihdosta ja ostoenergiasta. Jos suunnitelmat muuttuvat, selvityksen tekijän pitää tietää, mihin versioon tulos perustuu ja mitä pitää laskea uudelleen.",
    role: "Määrittelin lähtötietojen jäljitettävyyden ja tarkastuksen vaatimukset. Codex toteutti poiminnan, raportoinnin ja testit. Omassa asiakastyössäni vastaan laskennan ja todistuksen tarkastamisesta.",
    result: "Käytän asiakastyössä lähteisiin sidottua laskentaa. Uudisrakennuksen synteettisessä ajossa erillinen tarkistus kävi läpi 81 poimittua arvoa. Kun kohteen lähtötiedosto poistettiin, uusi ajo tuotti tarkistusraportin ja siirsi aiemman selvityksen historiaan.",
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
    context: "Aittaja · asiakastyön havainnointi ja testattu demo", groups: ["palvelut", "tutkimus"],
    summary: "Kuljettajien mukana näin, missä tieto katkesi myymälän ja auton välillä. Asiakkaan tärkein toive oli mahdollisuus varata nouto verkossa.",
    problem: "Reittioptimointi oli tuotekehityksen lähtökohta. Asiakas nosti tärkeimmäksi sen, että noudon voi varata verkossa. Kuljettajan arjessa taas aikaa kului puhelinnumeroiden kopiointiin ja työn valmistumisen kirjaamiseen käsin.",
    role: "Osallistuin asiakkaan työpäivään ja kävin työnkulun läpi henkilökunnan kanssa. Rajasin sen pohjalta ensimmäisen kokonaisuuden yhdessä tiimin kanssa. Codex ehdotti kentällä havaittuihin pulmiin näkymää, jossa seuraavan käynnin tiedot, soittaminen ja kuittaus ovat samalla ruudulla.",
    result: "Valmistelimme verkkovarauksen, yhteisen kuljetuskalenterin ja selkeämmän ajolistan ensimmäiseksi kokonaisuudeksi. Automaattinen tavaroiden hyväksyntä kuvista jäi sen ulkopuolelle. Kuljettajan näkymä jäi suunnitteluehdotukseksi."
  },
  {
    id: "reittivaraus", title: "Energiatodistus ilman tarjouskierrosta",
    context: "Erkka Kulmalan energiapalvelu · tuotannossa", groups: ["automaatio", "palvelut"],
    summary: "Rakensin palvelun, jossa asiakas näkee energiatodistuksen hinnan muutamalla kohdetiedolla ja voi varata käynnin samalla sivulla.",
    problem: "Asiakas haluaa tietää hinnan ja sopivan käyntiajan ennen päätöstä. Laatijana minun pitää arvioida työn laajuus ja löytää aika, joka sopii päivän muihin ajoihin. Yhdistin nämä samaan palveluun, jotta asiakkaan ei tarvitse odottaa tarjousta tai sopia käyntiä erikseen.",
    role: "Hoidan itse myös tilauksia ja käyntejä. Määrittelin, mitkä kohdetiedot riittävät hinnan laskemiseen, milloin kysytään yhteystiedot ja miten käynnin sijoittuminen reitille voi vaikuttaa hintaan. Codex toteutti ja testasi tilauspolun osoitteesta vahvistukseen.",
    result: "Tuotantokalenteri näyttää päivä- ja viikkohinnat ja avaa edullisimman vapaan päivän. Hinnanhaku ja kalenterin avaus varmennettiin tuotannossa, varauksen vahvistus eristetyssä testissä. Muutoksen vaikutusta myyntiin tai ajokilometreihin ei ole mitattu.",
    links: [["Katso hinnanlaskenta ja ajanvaraus", "https://www.erkkakulmala.info/energiatodistus-tampere/"]]
  },
  {
    id: "sahkoennusteet", title: "Vaerivo – sähkön hintaennuste",
    context: "Sähkön hintaennuste · julkinen toteumavertailu", groups: ["automaatio", "tutkimus"],
    summary: "Suomen pörssisähkön hintamalli yhdistää sähkömarkkina- ja säätietoa. Ennen määräaikaa jätettyjä ennusteita voi verrata toteutuneisiin hintoihin.",
    problem: "Huomisen varttihinnan ja tulevan kuukauden keskihinnan ennustaminen vaatii eri tietoja. Mallivertailu vääristyy, jos uudelle mallille annetaan jälkikäteen havaintoja, joita aiemmalla mallilla ei ollut käytettävissä.",
    role: "Asetin ennusteajon, arvioinnin ja julkaisun tavoitteet. Codex rakensi lähteiden keruun, toteutti vertailuja ja kokeili mallikorjauksia. Valitsin käyttöönotettavat versiot kokeiden ja julkaisuvarmennuksen perusteella.",
    result: "Viikon päähän annetun päiväkeskiarvon keskimääräinen absoluuttinen hintavirhe laski 34 päivän kehitysvertailussa 4,18:sta 3,73 senttiin kilowattitunnilta. Jaksoa käytettiin uuden mallin painotuksen valinnassa. Käyttöönotossa vertasimme palvelusta luettuja 35 232 varttiarvoa ja 14 ennusteen aikaleimoja lähetettyihin.",
    links: [["Katso toteumat Sähköennustajissa", "https://aittaja.fi/sahkoennustajat"]]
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
    context: "Työvuorosuunnittelu · suojattu pilvitesti", groups: ["automaatio", "tutkimus"],
    summary: "Kun työntekijä jää pois, Vuorova etsii korjausta julkaistuun työvuorolistaan ja pyrkii muuttamaan mahdollisimman harvaa vuoroa.",
    problem: "Poissaolon korjaaminen voi vaikuttaa useaan tiimiin. Työnjohdon pitää nähdä uuden listan vaikutus miehitykseen ja jokaisen työntekijän tunteihin ennen julkaisua.",
    role: "Toin optimointimallin aiemmasta projektistani ja rajasin kokeeseen henkilöstön tuonnin, julkaisun ja poissaolon korjauksen. Codex toteutti korjauksen, julkaisuversioinnin ja erilliset tarkistukset.",
    result: "Suojatussa pilvikokeessa suurimman testiviikon kaikki 250 vuoroa täyttyivät. Yhden poissaolon korjaus vaihtoi yhden vuoron työntekijän. Aineistossa oli 80 kuvitteellista työntekijää viidessä tiimissä."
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
