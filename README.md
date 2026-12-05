# Erkka Kulmala – portfolio

[Tekoäly- ja tietotekniikkakonsultin portfolio](https://erkka-kulmala-portfolio.quick-gnat-2939.chatgpt.site)

Työnäytteiden perustiedot ovat tiedostossa `projects.mjs`. Esimerkit ja päivätty näyttö ovat tiedostossa `case-evidence.mjs`. Etusivun ja työnäytesivujen HTML muodostetaan samalla aineistolla, joten työnäytteet voi lukea myös ilman JavaScriptiä.

```sh
node build.mjs
ruby -run -e httpd dist -p 4173
```

Avaa selaimella osoite `http://localhost:4173`. Rakentamiseen ei tarvita npm-paketteja.

Julkinen sivusto käyttää olemassa olevaa ChatGPT Sites -projektia. GitHub on muokattavan lähteen repositorio. Julkaisuun synkronoidaan rakennettu `dist/` Sitesin lähderepoon sen nykyisen `.openai/hosting.json`-tiedoston rinnalle.

## Kuvitus

Kuvitus tehtiin ImageGenillä tätä sivua varten. Taitos kuvaa mittaruudukon läpi kulkevaa korallinpunaista paperinauhaa tummalla pohjalla. Lähdeketjussa yhtenäinen punainen viiva kulkee kolmen kerrostetun piirustuspaperin läpi. Sivustolla käytetään optimoituja WebP-versioita hakemistosta `assets/`.
