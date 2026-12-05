# Erkka Kulmala – portfolio

[Tekoäly- ja tietotekniikkakonsultin portfolio](https://erkka-kulmala-portfolio.quick-gnat-2939.chatgpt.site)

Työnäytteiden perustiedot ovat tiedostossa `projects.mjs`. Esimerkit ja päivätty näyttö ovat tiedostossa `case-evidence.mjs`. Etusivun, arkiston ja työnäytesivujen HTML muodostetaan samalla aineistolla. Näytteet voi lukea myös ilman JavaScriptiä.

```sh
node build.mjs
ruby -run -e httpd dist -p 4173
```

Avaa selaimella osoite `http://localhost:4173`. Rakentamiseen ei tarvita npm-paketteja.

Julkinen sivusto käyttää olemassa olevaa ChatGPT Sites -projektia. GitHub on muokattavan lähteen repositorio. Julkaisuun synkronoidaan rakennettu `dist/` Sitesin lähderepoon sen nykyisen `.openai/hosting.json`-tiedoston rinnalle.

## Näyteaineisto ja kuvitus

Energiatodistuksen työnäytteen PDF:t ovat ETOD-raportointityönkulun synteettisiä esimerkkiajoja 24.11.2026. Etusivulla käytetään optimoituja WebP-versioita tätä sivua varten tehdystä Taitos-kuvituksesta.
