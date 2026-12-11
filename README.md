# Social Specialister VIKAR – hjemmeside

Hjemmeside for **Social Specialister VIKAR (SSV)** – vikarer til social- og sundhedsområdet.
Bygget med [Astro](https://astro.build) og [Tailwind CSS](https://tailwindcss.com) efter designskitserne i mappen `design/`.

**Se siden:** <https://mucco2.github.io/VikaWebsite/> (forhåndsvisning på GitHub Pages – opdateres automatisk ved hvert push til `main`)

## Sådan ser siden ud

Skærmbilleder af den færdige side. Klik på et billede for at se det i fuld størrelse.

<table>
  <tr>
    <th width="50%">Forside – toppen</th>
    <th width="50%">Forside – fagområder, værdier og "Hvem er vi?"</th>
  </tr>
  <tr>
    <td valign="top"><a href="docs/skaermbilleder/forside-top.webp"><img src="docs/skaermbilleder/forside-top.webp" alt="Forsiden: menu og topbillede med overskriften Faglige vikarer til social- og sundhedsområdet"></a></td>
    <td valign="top"><a href="docs/skaermbilleder/forside-fagomraader-og-hvem-er-vi.webp"><img src="docs/skaermbilleder/forside-fagomraader-og-hvem-er-vi.webp" alt="Forsiden: de 7 fagområder som ikoner, den grønne værdibjælke og afsnittet Hvem er vi?"></a></td>
  </tr>
  <tr>
    <th>Forside – vores fagområder, Kontakt os i dag og footeren</th>
    <th>Til institutioner – Bestil en vikar</th>
  </tr>
  <tr>
    <td valign="top"><a href="docs/skaermbilleder/forside-bund-og-footer.webp"><img src="docs/skaermbilleder/forside-bund-og-footer.webp" alt="Forsiden: de 7 fagområder som ikonrække, Kontakt os i dag og footeren"></a></td>
    <td valign="top"><a href="docs/skaermbilleder/bestil-vikar.webp"><img src="docs/skaermbilleder/bestil-vikar.webp" alt="Siden Bestil en vikar med fordele og bestillingsformular"></a></td>
  </tr>
  <tr>
    <th>Bliv vikar</th>
    <th>Kontakt</th>
  </tr>
  <tr>
    <td valign="top"><a href="docs/skaermbilleder/bliv-vikar.webp"><img src="docs/skaermbilleder/bliv-vikar.webp" alt="Siden Bliv vikar med fordele og ansøgningsformular"></a></td>
    <td valign="top"><a href="docs/skaermbilleder/kontakt.webp"><img src="docs/skaermbilleder/kontakt.webp" alt="Kontaktsiden med telefonnumre, e-mail og kontaktformular"></a></td>
  </tr>
  <tr>
    <th>Om os</th>
    <th>Om os – tilgang og værdier</th>
  </tr>
  <tr>
    <td valign="top"><a href="docs/skaermbilleder/om-os.webp"><img src="docs/skaermbilleder/om-os.webp" alt="Siden Om os med faneblade og afsnittet Hvem er vi?"></a></td>
    <td valign="top"><a href="docs/skaermbilleder/om-os-tilgang-og-vaerdier.webp"><img src="docs/skaermbilleder/om-os-tilgang-og-vaerdier.webp" alt="Om os: Vores tilgang og Vores værdier"></a></td>
  </tr>
  <tr>
    <th>Fagområde (her: Handicap- og specialområdet)</th>
    <th></th>
  </tr>
  <tr>
    <td valign="top"><a href="docs/skaermbilleder/fagomraade-handicap.webp"><img src="docs/skaermbilleder/fagomraade-handicap.webp" alt="Fagområdesiden Handicap- og specialområdet med menu over alle fagområder og relevant lovgivning"></a></td>
    <td></td>
  </tr>
</table>

**På mobil** (med fast bjælke nederst: "Ring til os" og "Bestil vikar")

<p>
  <a href="docs/skaermbilleder/mobil-forside.webp"><img src="docs/skaermbilleder/mobil-forside.webp" width="260" alt="Forsiden på mobil"></a>
  &nbsp;
  <a href="docs/skaermbilleder/mobil-fagomraade.webp"><img src="docs/skaermbilleder/mobil-fagomraade.webp" width="260" alt="Fagområdesiden Børn og unge på mobil"></a>
</p>

### Designskitser

Siden er bygget efter kundens skitser, som ligger i mappen `design/`: samme sider, afsnit, tekster, farver, ikoner og billeder. Fotoene er klippet ud af skitserne og forstørret (se *Billeder*). Her afviger siden fra skitserne:

- Telefonnumre og e-mail er taget fra kontaktsiden (40 25 85 39 / 22 52 12 66, kontakt@ssv.dk). Forsiden i skitsen viste andre numre (+45 70 60 50 40, kontakt@socialspecialistervikar.dk).
- Lovhenvisningerne er opdateret, fordi nogle i skitserne var forældede: børneområdet følger nu Barnets lov (fra 2024), og ældreområdet følger Ældreloven (fra 1. juli 2025). Kunden bør gennemgå dem.
- Logoet er gentegnet som SVG ud fra skitsen (se *Logo*).

## Kør projektet lokalt

Kræver Node.js 22 eller nyere.

```bash
npm install        # installer afhængigheder (første gang)
npm run dev        # udviklingsserver på http://localhost:4321
npm run build      # byg den færdige side til mappen dist/ (tager ca. 1 minut pga. billedoptimering)
npm run preview    # se den byggede side lokalt
npm run check      # tjek for fejl i koden
npm run og         # lav delingsbilledet public/og-image.png på ny (fx efter ændret telefonnummer)
```

## Sider

| Side | Adresse | Fil |
| --- | --- | --- |
| Forside | `/` | `src/pages/index.astro` |
| Til institutioner – Bestil en vikar (formular) | `/bestil-vikar` | `src/pages/bestil-vikar.astro` |
| Bliv vikar (ansøgning med CV) | `/bliv-vikar` | `src/pages/bliv-vikar.astro` |
| Om os (Hvem er vi, tilgang, værdier, netværk) | `/om-os` | `src/pages/om-os.astro` |
| Vores fagområder + én side pr. fagområde | `/fagomraader`, `/fagomraader/<slug>` | `src/pages/fagomraader/` |
| Kontakt (formular) | `/kontakt` | `src/pages/kontakt.astro` |
| Sådan arbejder vi | `/saadan-arbejder-vi` | `src/pages/saadan-arbejder-vi.astro` |
| Spørgsmål og svar | `/faq` | `src/pages/faq.astro` |
| Viden og gode råd (artikler) | `/viden`, `/viden/<slug>` | `src/pages/viden/` + `src/content/viden/` |
| Privatlivspolitik | `/privatlivspolitik` | `src/pages/privatlivspolitik.astro` |
| Kvittering og 404 | `/tak`, `/404` | `src/pages/tak.astro`, `src/pages/404.astro` |

## Ret indhold

**Næsten alt rettes ét sted: `src/config/site.ts`**

| Hvad | Hvor i `site.ts` |
| --- | --- |
| Navn, telefonnumre, e-mail, åbningstid | `site` |
| Adresse og CVR (vises automatisk, når de er udfyldt) | `site.address`, `site.cvr` |
| Facebook, LinkedIn, Instagram (vises i footeren, når de er udfyldt) | `site.social` |
| Domæne (bruges til sitemap og delingslinks) | `site.url` |
| De 7 fagområder – tekster, lovgivning og billede | `areas` (hvert område får automatisk sin egen side) |
| Faglig baggrund i "Bliv vikar"-formularen | `educations` |
| Spørgsmål og svar | `faqs` |
| Menu | `nav` |
| Formularer | `forms` (se nedenfor) |

Farver og skrifttype: `src/styles/global.css` (`brand` = grøn knapfarve, `pine` = mørk petroleumsgrøn).

### Logo

Logoet ligger som vektorfiler (SVG) i `public/`:

| Fil | Bruges |
| --- | --- |
| `logo.svg` | Header og andre lyse flader |
| `logo-hvid.svg` | Footeren (mørk baggrund) |
| `logo-tagline.svg` | Med undertitlen "Vikarer til social- og sundhedsområdet" – bruges i delingsbilledet |
| `logo-ikon.svg`, `favicon.svg`, `apple-touch-icon.png` | Ikonet alene (fane-ikon og genvej på mobil) |

Logoet er gentegnet ud fra designskitsen. Har I den originale logofil (SVG eller stor PNG), så læg den ind med samme filnavn.

### Billeder

Alle billeder ligger i `src/assets/images/`. Astro laver automatisk små, hurtige udgaver (AVIF/WebP i flere størrelser).

- **Udskift et billede:** læg en ny fil med **samme navn** i mappen (fx `fag-aeldre.jpg`). Liggende format, gerne mindst 2000 px bredt.
- **Husk alt-teksten:** beskrivelsen af billedet står ved siden af billednavnet (`imageAlt` i `site.ts` eller `imageAlt`/`alt` i sidefilen).
- Billederne på forsiden, Bestil en vikar, Bliv vikar, Om os, Kontakt og fagområderne er klippet ud af designskitserne. Skitserne er kun 470 px brede, så billederne er forstørret 4× med AI (Remacri-modellen i Real-ESRGAN), og ansigterne er gendannet med GFPGAN. **Har I de originale billedfiler, så læg dem ind med samme navn – så bliver de skarpere.**
- De øvrige billeder (artikler og *Sådan arbejder vi*) er gratis fotos fra Pexels. Se `src/assets/images/CREDITS.md`. Husk samtykke fra dem, der er med på billedet, når I bruger jeres egne.

### Artikler (Viden)

Hver artikel er en Markdown-fil i `src/content/viden/`. Filnavnet bliver adressen (`boerneattest.md` → `/viden/boerneattest`).

Ny artikel: kopiér en eksisterende fil, ret teksten og felterne øverst:

```md
---
title: 'Overskrift'
description: 'Kort tekst til oversigten og Google (ca. 150 tegn)'
date: 2026-11-01
audience: institutioner   # eller: vikarer
image: '../../assets/images/mit-billede.jpg'
imageAlt: 'Beskrivelse af billedet'
draft: true               # valgfri – skjuler artiklen, til den er klar
---
```

## Formularer

Der er tre formularer: *Bestil en vikar*, *Bliv vikar* (med CV-upload) og *Kontakt*. De valideres i browseren med danske fejlbeskeder, og efter indsendelse sendes brugeren til `/tak`.

Vælg udbyder i `forms.provider` i `src/config/site.ts`:

- **`'netlify'`** (standard): virker automatisk, når siden hostes på Netlify. Indsendelser kan ses under *Forms* i Netlify-dashboardet, hvor I også kan slå e-mailnotifikationer til. CV-upload understøttes.
- **`'formspree'`**: opret tre formularer på [formspree.io](https://formspree.io), og indsæt deres URL'er i `forms.formspree`. Virker på alle hosts. Bemærk, at filupload (CV) kræver en betalt Formspree-plan.

## Før siden går live – tjekliste

- [ ] **CVR-nummer** i `site.cvr` (skal stå på hjemmesiden) og evt. adresse i `site.address`
- [ ] **Domæne** i `site.url` (står nu til `https://www.ssv.dk` ud fra e-mailadressen)
- [ ] Bekræft telefonnumre og e-mail i `site` (forsiden i designskitsen viste andre numre end kontaktsiden – kontaktsidens er brugt)
- [ ] Læg den originale logofil ind, hvis I har den (se *Logo*)
- [ ] Læg de originale billedfiler fra designskitserne ind, hvis I har dem (se *Billeder*) – de nuværende er forstørret fra skitserne
- [ ] Få privatlivspolitikken gennemgået, og tilpas opbevaringsperioder og leverandører
- [ ] Gennemgå lovhenvisningerne under hvert fagområde (`areas` i `site.ts`)
- [ ] Slå e-mailnotifikationer til for formularerne (Netlify → Forms)

## Deploy

Kør `npm run build`. Den færdige side ligger i `dist/` og kan hostes alle steder, der kan servere statiske filer.

- **Netlify:** Forbind jeres Git-repo. `netlify.toml` er allerede sat op (build: `npm run build`, mappe: `dist`).
- **Vercel:** Importér repoet. Astro bliver genkendt automatisk. Husk at bruge Formspree til formularerne.
- **Cloudflare Pages:** Build command `npm run build`, output directory `dist`, og miljøvariablen `NODE_VERSION=22`. Brug Formspree til formularerne.
- **GitHub Pages (sat op):** Forhåndsvisningen på <https://mucco2.github.io/VikaWebsite/> bygges af `.github/workflows/deploy.yml` ved hvert push til `main` (kræver *Settings → Pages → Source: GitHub Actions*, som allerede er slået til). Siden ligger under `/VikaWebsite/`, så interne links skal skrives med `withBase('/sti')` fra `site.ts` (links i artikler rettes automatisk). **Formularerne virker ikke på GitHub Pages**, så længe `forms.provider` står til `'netlify'`: skift til `'formspree'`, hvis de skal kunne sendes derfra.

**Delingsbillede (Open Graph):** Hver side bruger automatisk sit eget billede, beskåret til 1200×630. Sider uden billede bruger `public/og-image.png` – kør `npm run og` for at lave det på ny.

## Teknik i korte træk

- Statisk output, ingen server
- SEO: titel og meta description pr. side, Open Graph med billede pr. side, canonical, `sitemap-index.xml`, `robots.txt` og schema.org-data (`EmploymentAgency`, `Service`, `Article`, `FAQPage`, `BreadcrumbList`)
- Billeder optimeres automatisk (AVIF/WebP, flere størrelser, lazy loading)
- Skrifttypen Source Sans 3 og alle billeder hostes selv (ingen kald til Google), og der er ingen cookies eller tracking – derfor intet cookie-banner. Tilføjer I statistik senere (fx Google Analytics), skal I også have et cookie-samtykke.
- Tilgængelighed: semantisk HTML, `lang="da"`, "Spring til indhold"-link, labels og fejlbeskeder koblet til alle felter, tastaturvenlige menuer (Esc lukker), alt-tekster og respekt for "reducér bevægelse"
- Mobil: fast bjælke nederst med "Ring til os" og "Bestil vikar"
