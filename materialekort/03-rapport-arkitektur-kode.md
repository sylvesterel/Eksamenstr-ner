# Materialekort 03 – Arkitektur, kode, drift og ibrugtagning

Dækker Rapport kap. 5.1, 8, 9 og 10-12, Bilag 15 (krav), Bilag 18 (kvalitetsattributter), Bilag 26 + 27 (arkitekturdiagrammer) og selve produktet The Back Office.

**To versioner – hold dem adskilt**

| Version | Hvad er det | Hvornår taler du om den |
|---|---|---|
| Branch `main` (sidste commit f47184b, 15.12.2026) | Den **afleverede** version. Alt i afsnit a-j handler om den. | Altid, når censor siger "jeres løsning" |
| Branch `forsvar-systemone-api` (13 commits fra 25.12.2026) | En **demo** bygget efter afleveringen: falsk SystemOne-API og automatisk runde. Afsnit k. | Kun når du selv siger "det her er ikke en del af afleveringen" |

> **Vigtigt i praksis:** Produktmappen står lige nu på `forsvar-systemone-api`. Kører du `make up`, starter du demoen og ikke det afleverede. Skal du vise den afleverede version, skal du først skifte med `git switch main`.

Filhenvisninger er relative til produktmappen og gælder `main`, medmindre andet står. Stien `artists/…` betyder `backend/src/artists/…`.

---

## Det korte overblik (lær det her først)

1. **Hvad er det?** En webapplikation, der styrer den ugentlige runde fra SystemOne-udtræk til tourplan hos agenten og hold-svar fra freelancerne. SystemOne ejer showdata. The Back Office ejer hold, svar og opgaver.
2. **Hvordan er den bygget?** React-frontend → REST/JSON → Node/Express-backend i tre lag (route → service → repository) → PostgreSQL. Alt kører i Docker Compose.
3. **Det vigtigste arkitekturvalg:** SystemOne har ikke et API, vi kan bruge i dag. Derfor er grænsen en fil (CSV/XLSX), og læsningen af filen er lagt ét sted, så den kan udskiftes.
4. **Det vigtigste for korrekthed:** Import sker i to trin (forhåndsvisning → godkend), i én databasetransaktion. Enten kommer hele filen ind, eller også kommer intet ind.
5. **Det, vi ikke har:** Microsoft-login, rigtig mail, hosting, TLS, backup, produktionsopsætning, frontend-tests og belastningstest.
6. **Den svageste sætning i rapporten:** "produktionsklar". Den ærlige version er: *funktionelt færdig og klar til at blive gjort driftsklar*.

---

## (a) Systemet i ét billede

```
   SystemOne (ekstern SaaS, ejer showdata)
        │  en medarbejder eksporterer en fil (CSV/XLSX) – ingen direkte forbindelse
        ▼
 ┌───────────────────────── Docker Compose ──────────────────────────┐
 │  Browser ──► Frontend (React + Vite, :5173)                        │
 │                 │  /api/… sendes videre (proxy)                    │
 │                 ▼                                                  │
 │              Backend (Node 26 + Express 5, :3000)                  │
 │                 routes      = præsentationslag (HTTP)              │
 │                 services    = logiklag (regler)                    │
 │                 repositories= datalag (SQL)                        │
 │                 ▼                         ▼                        │
 │              PostgreSQL 18 (volume)    Mailpit (falsk indbakke :8025)
 │              Swagger UI (:8080) viser openapi.yaml                 │
 └────────────────────────────────────────────────────────────────────┘
```

### Ugens runde: 7 trin (`rounds/conditions.js:6-14`)

| # | Trin | Hvem gør det typisk |
|---|---|---|
| 1 | Upload udtræk | Koordinator |
| 2 | Gennemgå ændringer, artist for artist | Koordinator |
| 3 | Ret i SystemOne | Koordinator |
| 4 | Send til agenter | Koordinator |
| 5 | Agenternes tjek-up | Agent |
| 6 | Agentrettelser i SystemOne | Koordinator |
| 7 | Send til produktion | Koordinator |

Derefter bemander produktionen: godkender holdet pr. show og sender mail. Freelancerne svarer via et link.

### Hvad kan hver rolle?

| Rolle | Kan |
|---|---|
| **Koordinator** (en udpegning, ikke en rolle i databasen) | Uploade og godkende import, gennemgå ændringer, afslutte eller afvise rettelser, sende til agenter, overtage et tjek-up, springe en runde over med begrundelse, se opgaver og historik |
| **Agent** (medarbejder, knyttet til en artist) | Få mail om tjek-up, godkende eller rette shows, melde et manglende show, printe tourplan |
| **Produktionsansvarlig** (medarbejder, knyttet til en artist) | Godkende freelancere pr. show, sende mail med personlig tekst, se svar i et skema, skifte en, der har sagt nej, registrere "Kan" for en freelancer, se dobbeltbooking |
| **Freelancer** | Logge ind med engangskode, se egne shows, svare Kan/Kan ikke (nej kræver begrundelse) – også direkte via mail-link uden login |
| **Administrator** | Alt ovenstående plus medarbejdere, roller, udpege koordinator, slette freelancer |

**Tre begreber, du skal kunne forklare**

- **Rettelse:** En rettelse står på showet i The Back Office med det samme og laver samtidig en opgave om at rette SystemOne. Kommer den rettede værdi med i næste import, lukkes rettelsen automatisk (`shows/import/applyCorrections.js:28-30`).
- **Tavshed = ja:** Svarer en freelancer ikke inden fristen (3 arbejdsdage), regnes personen som ledig. Det er kundens egen konvention, og den står i deres mailskabelon (Bilag 2, 01:32:55). Den blev bekræftet på midtvejsmødet (Bilag 3, 1:05:55; rapporten henviser til 00:56:23, som handler om Excel).
- **Afledt tilstand:** Status ("Afventer svar", "Klar") gemmes ikke. Den beregnes ud fra, hvem der har gjort hvad hvornår. Så kan status og fakta ikke være uenige.

---

## (b) Arkitektur AS-IS og TO-BE

### AS-IS (Rapport afsnit 5.1, Bilag 26 + 27, første diagram)

Rapporten bruger pensums tre begreber:

| Begreb | Betyder | Hos The Bank Live i dag |
|---|---|---|
| **Beslutninger** (decisions) | De valg, der er dyre at lave om | SystemOne (SaaS) er hovedsystem og autoritativ kilde. Outlook bruges til kommunikation. |
| **Grænser** (boundaries) | Hvor ét ansvar stopper og et andet begynder | Teknisk: CSV-eksporten. Organisatorisk: mellem koordinator og produktion. |
| **Konventioner** (conventions) | Aftalte måder at gøre ting på | Faste skrivemåder, og at tavshed betyder ja |

Pointen: AS-IS er ikke kun systemer. Det manuelle arbejde (Excel, print, PDF, Outlook) *er* integrationen. Et menneske flytter data over grænsen.

**Svagheder i AS-IS-diagrammet**
- SystemOne er tegnet inde i boksen "The Bank Live", selv om det er en ekstern SaaS. Systemgrænsen er altså tegnet forkert.
- Pilen med tourplan går direkte fra SystemOne til artistholdet. Teksten siger, at det går via Outlook.
- Agenten er ikke en aktør i diagrammet, men optræder kun som den, der godkender på print.

### TO-BE (Rapport afsnit 8.2, Figur 5, andet diagram)

| Diagrammet viser | Virkeligheden på `main` |
|---|---|
| "Node 24 + Express 5" | Node **26** (`backend/Dockerfile:1`) |
| Volume "pg-data" | `pgdata` (`docker-compose.yml:14`) |
| Swagger UI på "/docs" | Egen container på port 8080 (`docker-compose.yml:65-72`) |
| Mailpit mangler | Mailpit er med, og rapportens tekst i 8.2 nævner den |
| "Send shows" fra datalaget til Outlook | Mail sendes af services i logiklaget. Outlook er ikke sat op. |
| "Response" fra artistholdet går ind i datalaget | Svaret går via linkside i frontenden → REST-API → route → service → repository |
| "PostgresSQL" | Stavefejl for PostgreSQL |

**Godt svar:** "Diagrammet viser de rigtige dele og den rigtige lagdeling. Men to pile rammer datalaget direkte, og det bryder faktisk vores egen regel. Koden gør det rigtigt; diagrammet er tegnet forkert. Jeg ville rette pilene, versionen og tilføje Mailpit."

---

## (c) Lagene og to requests fulgt hele vejen

### Hvad ligger i hvilket lag?

| Lag | Ansvar | Eksempelfiler | Må ikke |
|---|---|---|---|
| Præsentation | HTTP ind og ud, hvem må hvad, statuskoder | `artists/artists.route.js`, `http/session.js`, `http/authorize.js`, `app.js` | Indeholde forretningsregler eller SQL |
| Logik | Regler, transaktioner, mails | `artists/artists.service.js`, `shows/import/applyShowImport.js` | Kende til `req` og `res` |
| Data | SQL | `repositories/artists.js`, `db/pool.js`, `migrations/` | Træffe forretningsvalg |

Mapperne er delt efter **funktion** (artists, shows, rounds, staffing, users) og ikke efter lag. Kun repositories ligger samlet. Det giver et præg af modulær monolit: én deployment, tydelige moduler.

**Lag eller tier?** *Layers* er en logisk opdeling af koden. *Tiers* er en fysisk opdeling i ting, der kører hver for sig. Vi har begge dele, og materialet blander dem: Rapport 8.1 siger, at de tre lag ligger **i backenden**. Gruppens constitution, princip IV, siger "tre lag: frontend, backend, database", og det er tiers. Konklusionen siger bare "trelagsarkitektur". Vær klar til at skelne.

### Holder reglen "afhængighederne peger nedad"?

Kontrolleret på alle imports i `backend/src`:

- **Ja:** Ingen route importerer et repository. Der er ingen cirkulære imports.
- **Næsten:** 22 logikfiler importerer `HttpError` fra `http/errors.js` (fx `artists.service.js:3`). Logiklaget kender dermed HTTP-statuskoder.
- **Undtagelser:** `shows/missingShows.service.js:2` henter `isCoordinator` fra `http/authorize.js`. `repositories/shows.js:1` henter feltlisten fra `shows/fields.js`. `http/session.js:4-5` og `http/authorize.js:1-2` går direkte til datalaget uden om en service. Health-tjekket kører `SELECT 1` direkte (`app.js:85`).

**Godt svar:** "Hovedreglen holder, men ikke 100 %. Den tydeligste afvigelse er, at services kaster en `HttpError` med statuskode. I en streng lagdeling ville servicen kaste en domænefejl, og præsentationslaget oversætte den til 404 eller 409. Vi valgte det enkle."

### Læse-request: GET /api/artists (rapportens eksempel)

| # | Sted | Hvad sker der |
|---|---|---|
| 1 | `frontend/src/main.jsx:46,57` | Ruten `/artister` ligger under `<RequireUser kind="employee">`. Det er kun brugervenlighed; serveren afgør adgangen. |
| 2 | `frontend/src/pages/ArtistsPage.jsx:14` | `useList('/api/artists')` beder om listen |
| 3 | `frontend/src/useList.js:31-42` | Henter, når siden åbnes. Kun det nyeste kald vinder. Ved fejl ryddes listen, så man ikke ser gamle data. |
| 4 | `frontend/src/api.js:19-24` | `fetch` med `credentials: 'same-origin'`, så session-cookien kommer med |
| 5 | `frontend/vite.config.js:10` | Udviklingsserveren sender `/api` videre til `http://backend:3000`. `backend` er servicenavnet i Compose. |
| 6 | `app.js:41-43` | Sikre headers (helmet), CORS, JSON-parser med maks. 10 kB |
| 7 | `app.js:65-68` → `http/session.js:47-59` | `requireAuth`: læser cookien, hasher den, slår sessionen op. Ingen gyldig session → **401**. Ellers sættes `req.user`. |
| 8 | `app.js:71-81` | Requesten valideres mod `openapi.yaml`. Fejl → **400**. |
| 9 | `artists/artists.route.js:7-9` | `requireInternal`: er du ikke medarbejder → **403** (`http/authorize.js:6-9`). Ellers kaldes `artists.list()`. |
| 10 | `artists/artists.service.js:11-13` | `list()` kalder repository'et |
| 11 | `repositories/artists.js:28-41` | SQL: artister med setups og antal medlemmer, sorteret efter navn. PostgreSQL bygger selv JSON-listen (`json_agg`), så der kun er ét databasekald. |
| 12 | Tilbage | `res.json(...)` → **200**. React viser tabellen, fx "Band · 5 personer". |

**Rapportens version (8.2) har fire trin og er rigtig, men springer 5-9 over**, altså alt om sikkerhed og validering. Det er netop dér, en eksaminator spørger.

**"Hvad laver servicen egentlig her?"** Ærligt: ingenting ud over at sende videre. Det kaldes *sinkhole* – et kald, der falder igennem et lag uden at blive behandlet *(ud over pensum)*. Laget tjener sig ind i de andre metoder i samme fil: `syncFreelancers` (linje 23-30) tager en lås, kører i en transaktion og skriver i loggen. Vi beholder laget for ens struktur.

### Skrive-request: import af showudtræk

**To kald med samme fil:** først `POST /api/show-imports/preview`, så `POST /api/show-imports/apply`.

**1. Forhåndsvisning – ændrer intet**

| Trin | Fil | Hvad |
|---|---|---|
| Fil ind | `import/importBody.js:5-12` | Rå fil, maks. 2 MB. For stor → **413**. Forkert type → **415**. |
| Adgang | `showImport.route.js:8` | Kun medarbejdere |
| Læs filen | `shows/import/readShowRows.js:26-38` | CSV eller XLSX bliver til `{ rows, errors }`. Fejl får rækkenummer som i Excel. |
| Validér | `readShowRows.js:8-21` | Hvert felt parses; slutdato før startdato er en fejl |
| Match | `shows/import/matchShows.js:10-16` | Er rækken et nyt show eller et, vi kender? (se nedenfor) |
| Plan + token | `planShowImport.js:63-97` | Laver en plan (nye, ændrede, manglende, mulige) og et **token** = SHA-256 af planen |

**2. Matchning uden id.** Udtrækket har ikke et id, vi kan matche på. Derfor sammenlignes fire ting: setup, startdato, venue og by. Alle fire + tid → alle fire → mindst tre. To ens er et "muligt match", hvor koordinatoren selv vælger. Et par godkendes kun, hvis række og show **peger entydigt på hinanden**; ellers ville rækkefølgen i filen afgøre resultatet (`matchShows.js:30-31`).

**3. Godkend – alt eller intet** (`applyShowImport.js:126-144`)

1. `withTransaction` starter en transaktion (`db/pool.js:18-31`).
2. `imports.lock` tager en lås i databasen, så to importer ikke kører samtidig.
3. Planen beregnes **igen** ud fra filen og databasen, som den ser ud nu.
4. Ugyldige rækker → **400**, hele filen afvises (linje 130).
5. Token passer ikke → **409**: data er ændret, siden du så forhåndsvisningen (linje 131).
6. Er runden låst, fordi den allerede har sit udtræk → **409**.
7. Setups, shows, ændringer og rettelser skrives.
8. En hændelse logges, og rundens trin 1 godkendes.
9. `COMMIT`. Går noget galt undervejs → `ROLLBACK`, og databasen er uændret.

**Hvorfor et token?** Ellers kunne koordinatoren godkende én ting og få noget andet, hvis en kollega ændrede data imens. Det kaldes optimistisk samtidighedskontrol (optimistic concurrency) *(ud over pensum)*: vi låser ikke, mens mennesket tænker, men tjekker til sidst.

**Bevist af tests** (`backend/test/showImport.test.js`): forhåndsvisning ændrer intet; samme fil to gange giver 0 ændringer; en flyttet dato er en ændring og ikke en dublet; ændres data imellem, svares 409; ugyldige rækker giver rækkenumre og 400; en freelancer får 403.

---

## (d) Datamodellen

### Kernen

```
artist 1──* setup 1──* show 1──* show_freelancer *──1 freelancer
              │                     │
              └──* setup_member *───┼──1 freelancer
                                    └── show_answer (Kan / Kan ikke)
```

- Et **setup** er en opstilling af artisten, fx "Band" eller "DJ-set", med sit faste hold. En artist kan have flere setups.
- **setup_member** og **show_freelancer** er koblingstabeller. De løser mange-til-mange: en freelancer er på mange shows, og et show har mange freelancere.
- Holdet **kopieres** fra setup til show. Det er bevidst: ændrer man det faste hold, må gamle shows ikke ændre sig.

### Tabellerne i grupper (21 migrationer)

| Gruppe | Tabeller |
|---|---|
| Brugere | `app_user`, `employee`, `freelancer`, `role`, `session`, `login_code` |
| Artister og hold | `artist`, `setup`, `setup_member` |
| Shows | `show`, `show_field`, `show_import`, `show_change`, `correction`, `missing_show` |
| Runden | `review_round`, `round_artist` |
| Bemanding | `show_freelancer`, `show_answer`, `show_removal`, `answer_link`, `answer_link_show` |
| Øvrigt | `app_setting`, `security_event`, `security_event_type` |

### Nøgler og regler, du kan nævne

| Regel | Hvor | Hvorfor |
|---|---|---|
| `end_date >= start_date` | `migrations/003_shows.sql:29` | Rapportens eksempel. Databasen nægter, også hvis koden har en fejl. |
| Show skal have et setup (FK, `RESTRICT`) | `003_shows.sql:25` | Man kan ikke slette et setup med shows |
| Honorar er `numeric(12,2)` og ≥ 0 | `003_shows.sql:36` | Penge må aldrig være float på grund af afrunding |
| Mail er unik og med små bogstaver | `001_init.sql:14` | Samme person kan ikke oprettes to gange |
| Kun én åben rettelse pr. show og felt | `003_shows.sql:99` | Delvist unikt indeks (gælder kun åbne rækker) |
| Rækkefølge: sendt til agent kræver koordinatorens godkendelse | `003_shows.sql:72-73` | Processen kan ikke springes over i data |
| En bruger er **enten** medarbejder eller freelancer | `001_init.sql:13-33` | Supertype/subtype med sammensat fremmednøgle |

### Tredje normalform (3NF)

*Hver oplysning står ét sted, og hver kolonne afhænger af nøglen, hele nøglen og intet andet end nøglen.* Eksempel: artistens navn står kun i `artist`. `show` peger på `setup`, som peger på `artist`. Skifter artisten navn, rettes ét sted.

**Er vores i 3NF?** I hovedtræk ja. Gruppen lavede en 3NF-gennemgang af de første otte tabeller (`specs/001…/quickstart.md`, 4.12.2026). Bevidste afvigelser:
- `show_freelancer` er en kopi af holdet (øjebliksbillede).
- `show_change` gemmer gammel og ny værdi som tekst (historik kan ikke genberegnes).
- Nogle jsonb-felter er øjebliksbilleder, fx opsummeringen af en lukket runde.
- `setup.systemone_name` gemmes, selv om navnet ligner artist + setup, fordi det er nøglen til SystemOne.

**Hul i rapporten:** Kap. 8.5 nævner ikke 3NF ved navn. Afsnit 9.2.3 nævner det kun som en del af prompten. Sig det selv mundtligt.

### Hvorfor PostgreSQL og ikke MongoDB?

**Rapportens grunde:** gruppen kendte den, den er udbredt, og data hænger sammen. Den første grund er svag alene. **MongoDB er ikke diskuteret nogen steder** – hverken i rapporten eller i specs. Så sig: "Vi har ikke dokumenteret en sammenligning, men her er begrundelsen":

| Behov hos os | PostgreSQL | MongoDB |
|---|---|---|
| Mange-til-mange (freelancer ↔ show) | Koblingstabel og JOIN | Enten dubletter i dokumenter eller opslag i flere omgange |
| En forkert dato er en kritisk fejl | FK, CHECK og UNIQUE i databasen | Har skemavalidering, men ikke fremmednøgler |
| Import skal være alt-eller-intet over mange tabeller | Naturligt med transaktioner | Muligt, men ikke det, modellen er bygget til |
| Data med skiftende form | jsonb til de få steder, vi har det | Her er MongoDB stærkest |

*(MongoDB-kolonnen er delvist almen faglig viden, ud over pensum.)* **Hvornår ville MongoDB være rigtigt?** Hvis hvert show havde sin egen form og altid blev læst som ét samlet dokument.

---

## (e) REST og OpenAPI

**REST kort:** ressourcer har adresser (`/api/artists/12`), HTTP-metoden siger, hvad man vil, og statuskoden siger, hvordan det gik.

**Ressourcer:** artists, setups, freelancers, employees, shows, show-imports, artist-imports, corrections, missing-shows, rounds, tasks, staffing, settings, my/shows, my/answers, answer-links, auth, me, health.

### Statuskoder i vores API

| Kode | Betyder | Eksempel hos os |
|---|---|---|
| 200 / 201 / 204 | OK / oprettet / OK uden indhold | Artistliste / nyt setup / log ud |
| 202 | Modtaget | Bed om engangskode – samme svar, uanset om mailen findes |
| 400 | Ugyldigt input | Dato, der ikke findes |
| 401 | Ikke logget ind | Ingen eller udløbet session |
| 403 | Logget ind, men må ikke | Freelancer kalder `/api/artists` |
| 404 | Findes ikke | Ukendt artist |
| 409 | Konflikt med nuværende tilstand | Data ændret siden forhåndsvisning |
| 410 | Findes ikke længere | Svar-link brugt eller udløbet |
| 413 / 415 | Fil for stor / forkert type | Import |
| 429 | For mange forsøg | Login |
| 500 / 503 | Serverfejl / databasen svarer ikke | `/api/health` |

**401 mod 403 er et sikkert spørgsmål:** 401 = "jeg ved ikke, hvem du er". 403 = "jeg ved, hvem du er, og du må ikke".

**Fejlformat:** altid `{ "error": { "code", "message" } }`, eventuelt `blockers` (hvad der mangler, før et trin kan godkendes). Beskeden er på dansk. Ukendte fejl bliver til 500 "Der skete en fejl", og detaljerne står kun i loggen (`http/errors.js:36-48`).

**Kontrakten:** `backend/openapi.yaml` (OpenAPI 3.0.3) bruges til to ting: Swagger UI viser den, og backenden **validerer requests** mod den (`app.js:71-81`). Dokumentation og validering kan derfor ikke glide fra hinanden på input-siden.

**Svagheder, du selv kan nævne**
- **Svar valideres ikke** (`validateResponses: false`, `app.js:75`).
- **Ingen versionering:** ingen `/v1`, og `info.version` er 0.1.0. Det går, fordi vi selv ejer den eneste klient. Kom der andre klienter, skulle vi versionere ved breaking changes.
- **Ikke ren REST:** adresser som `/approve`, `/send` og `/apply` er handlinger. Det er et bevidst kompromis, fordi en godkendelse er mere end at ændre et felt.
- **Små fejl i kontrakten:** koden `gone` returneres ved 410 (`http/errors.js:27`), men står ikke i kontraktens liste over fejlkoder.
- "Try it out" i Swagger UI virker ikke. Kontrakten angiver kun `/api` som server (`openapi.yaml:11-12`), så kaldet rammer Swagger UI selv på port 8080. Skrev man backendens fulde adresse, ville CORS stoppe kaldet bagefter, for kun frontendens adresse er tilladt.

---

## (f) Login, adgang og sikkerhed

### Freelancer: engangskode på mail (`auth/freelancer/code.service.js`)

1. Freelanceren skriver sin mail. Svaret er altid **202**, så man ikke kan finde ud af, hvem der er oprettet.
2. Er mailen kendt og aktiv, laves en tilfældig 6-cifret kode (linje 37).
3. Kun en **HMAC-SHA256** af koden gemmes, lavet med en hemmelig nøgle (linje 21). Stjæles databasen, kan man ikke bare prøve de en million muligheder af.
4. Koden gælder 10 minutter, 5 forsøg og kan bestilles 3 gange pr. 15 minutter (`config/auth.js:1-4`).
5. Rigtig kode → session. Alle fejl giver samme besked (linje 65).

**Det er ikke TOTP.** TOTP er koden i en authenticator-app, beregnet ud fra tiden og en delt nøgle. Vores er en *email-OTP*. Rapport 9.2.3 fortæller selv, at begrebet først var brugt forkert.

**Fra link til kode:** Mockuppen (`docs/design/mockup/login.html`) viste et login-link på mail, der gjaldt i 15 minutter. Produktet endte med en 6-cifret kode, der gælder i 10. Senere kom svar-linket i bemandingsmailen, så freelanceren kan svare helt uden login. Skiftet er dokumenteret: `specs/001…/research.md`, afsnit 4, nævner login-linket som fravalgt alternativ, fordi gruppen valgte en kode.

### Session og cookie (`http/session.js`)

- Cookien `bo_session` indeholder 32 tilfældige bytes. Databasen har kun hashen (linje 8-18).
- `httpOnly`: JavaScript kan ikke læse den (mod tyveri via XSS). `sameSite: strict`: sendes ikke fra andre sites (mod CSRF). `secure`: kun over HTTPS, slået til i produktion (linje 20-27).
- Udløber efter 8 timers inaktivitet. Der er ingen øvre grænse ved løbende brug.
- **Hvorfor ikke JWT?** En session i databasen kan lukkes med det samme. Deaktiveres en bruger, afvises næste request (`repositories/sessions.js:5-16`). Et JWT gælder normalt, til det udløber.

### Medarbejder: udviklingslogin i dag, SSO som plan

- I dag: kun en mailadresse, **ingen adgangskode**. Må kun bruges i udvikling. Backenden nægter at starte i produktion, hvis det er slået til (`config/env.js:19-22`).
- Knappen til Microsoft-login står som "Kommer snart" (`frontend/src/pages/LoginPage.jsx:46`).
- **Konsekvens:** I produktion kan **ingen medarbejder logge ind** i dag. Det er det stærkeste argument mod "produktionsklar".
- Plan: Microsoft Entra ID med OpenID Connect. Ændringen er mere end ét modul: ny route med redirect og callback, app-registrering hos kunden, miljøvariabler, kontrakt og knap i frontenden. Til gengæld bliver `startSession` og alt efter den genbrugt.

### Roller og rettigheder

| Vagt | Hvem | Eksempel |
|---|---|---|
| `requireAuth` | Alle logget ind | `/api/me` |
| `requireInternal` | Medarbejdere | Artister, shows, import |
| `requireCoordinator` | Udpeget koordinator + admin | Afslutte og afvise rettelser |
| `requireAdmin` | Administratorer | Medarbejdere, slet freelancer |
| `requireFreelancer` | Freelancere, kun egne data | `/api/my/…` |

- **En vigtig detalje:** Rapport 9.4 siger, at koordinatoren har ansvar for at "godkende ændringer og afslutte rettelser". I koden er kun det sidste begrænset (`shows/corrections.route.js:15,19`). **Enhver medarbejder kan godkende ændringer** (`shows/changes.route.js:7`) og importere. Det er bevidst: processen må ikke gå i stå, når koordinatoren er væk.
- **Honorar:** Alle medarbejdere kan se honorar på showlisten, også produktionen. Constitution siger, at honorar "aldrig" må vises for band, crew **eller produktion**. Gruppen tolkede reglen som "i det, der sendes ud" (`specs/002-shows/spec.md`, afklaring 5.12 + FR-034), og bemandingssiden viser det ikke. Freelancere ser det aldrig. Tolkningen er dokumenteret, men constitutions tekst blev ikke rettet.

### Resten af sikkerheden

- **Secrets** ligger i `.env`, som ikke er i Git. `.env.example` viser navnene uden værdier. Mangler en variabel, starter backenden ikke (`config/env.js:12-18`).
- **Rate limiting:** 20 pr. 15 minutter pr. IP på login, koder og svar-links (`app.js:45-62`). Tælles i hukommelsen, så det virker kun med én instans.
- **SQL-injection:** alle værdier sendes som parametre (`$1`), aldrig sat ind i teksten.
- **Svar-link i mail:** 32 tilfældige bytes, gemt som hash, gælder 7 dage, ét svar.
- **Log:** `security_event` gemmer hvem gjorde hvad hvornår. Slettes en person, fjernes koblingen (GDPR).
- **Mangler:** TLS, kryptering af backup, automatisk sletning af persondata, sikkerhedstest og afhængighedsscanning.

---

## (g) Docker og Compose

**Begreber:** Et *image* er opskriften færdigpakket. En *container* er et kørende image. *Compose* beskriver flere containere i én fil. Et *volume* er lager, der overlever, at containeren slettes.

| Service | Image | Port på din maskine | Bemærk |
|---|---|---|---|
| `db` | `postgres:18-alpine` | **Ingen** – kan kun nås af de andre containere | Healthcheck `pg_isready` hvert 2. sekund, 15 forsøg. Volume `pgdata`. |
| `backend` | bygges fra `./backend` | 3000 | Venter på, at `db` er *healthy* og `mailpit` *started* |
| `frontend` | bygges fra `./frontend` | 5173 | Vites udviklingsserver. Venter på, at backend er *started*. |
| `mailpit` | `axllent/mailpit` | 8025 (indbakke), 1025 (SMTP) | Fanger alle mails |
| `swagger` | `swaggerapi/swagger-ui` | 8080 | Viser `openapi.yaml` |

**Netværk:** Compose laver ét netværk, hvor servicenavnet er værtsnavnet (intern DNS). Derfor hedder databasen `db:5432` i forbindelsesstrengen og ikke `localhost` (`docker-compose.yml:26`).

**Hvorfor healthcheck?** *Started* betyder, at processen kører. *Healthy* betyder, at databasen svarer. PostgreSQL kan være nogle sekunder om at blive klar, og backenden kører migrationer med det samme ved start.

**Opstart af backend** (`server.js:6-14`): læs konfiguration → kør migrationer → sørg for en administrator → lyt på porten.

**Fejl i rapporten:** 9.3 siger, at backenden "ville fejle stille", hvis den startede før databasen. Det passer ikke. Den skriver "Backend kunne ikke starte: …" og stopper med fejlkode 1 (`server.js:11-14`).

### Kommandoer

| Kommando | Gør |
|---|---|
| `make up` | Laver `.env` hvis den mangler, bygger og starter alt og venter på, at det er klar |
| `make baseline` | Fylder testdata i, med sidste uges runde gennemført |
| `make test` / `make lint` | Kører tests / kodetjek |
| `make down` / `make reset` | Stopper / stopper **og sletter data** |

### Udvikling mod produktion

| Udvikling (det vi har) | Produktion (det der mangler) |
|---|---|
| `NODE_ENV=development`, udviklingslogin til | `production`, Entra ID |
| Vites udviklingsserver | Byggede statiske filer bag en webserver |
| `node --watch` og mapper mountet ind | Kode kun i imaget |
| HTTP | HTTPS via reverse proxy |
| Mailpit | Rigtig mailserver med login og TLS |
| Lokalt volume, ingen backup | Backup og gendannelsestest, evt. administreret database |
| Ingen genstartspolitik | `restart` eller platformens egen |
| `mailpit` og `swagger-ui` uden fast version | Faste versioner |
| Containere kører som root | Egen bruger |

---

## (h) Tests og CI

| Type | Hvad | Eksempel |
|---|---|---|
| Integrationstest (de fleste) | Kalder API'et mod en rigtig PostgreSQL og Mailpit | `showImport.test.js`, `importLock.test.js` |
| Rettighedstest | Én tabel over endpoints × roller | `permissions.test.js` |
| Enhedstest (få) | Ren logik uden database | `matchShows.test.js`, `changeTags.test.js` |

**Tallet:** 28 testfiler og **402 tests**, talt i koden uden at køre dem. Det passer med gruppens egen notering "402/402" (`specs/006…/tasks.md`, T060). Vær ærlig om, at **232 af de 402** kommer fra én tabel: 57 operationer prøvet med 4-5 slags brugere. Det er god test af adgang, men det er ikke 402 forskellige funktioner.

**Hvorfor rigtig database og ikke mocks?** Meget af logikken ligger i SQL og constraints. En mock ville sige ja til data, som PostgreSQL afviser. Prisen er langsommere tests, der kører én ad gangen.

**Skrev I testene først?** Det var reglen: `tasks.md` for feature 001 og 002 siger, at tests skrives før koden og skal fejle først. Git bekræfter rækkefølgen for flere dele af 002: testen for matchning kl. 12.00 og koden kl. 12.02 (5.12), testen for runden kl. 13.10 og koden kl. 13.13. Der gik altså kun minutter, for AI skrev begge dele. *Kritisk punkt:* Skriver den samme AI både test og kode, kan den misforstå kravet på samme måde begge steder. Derfor er specen og menneskets kontrol vigtige.

**Fire gode eksempler på, hvad testene beviser**

| Test | Beviser |
|---|---|
| `freelancerLogin.test.js` | 5 forkerte koder **på samme tid** kan ikke omgå grænsen, og koden står aldrig i loggen |
| `employees.test.js` | Den eneste aktive administrator kan ikke fjerne sig selv; en deaktiveret bruger afvises med det samme |
| `artistImport.test.js` | Et billede omdøbt til CSV afvises, en fil i forkert tegnkodning afvises, over 2 MB giver 413 |
| `staffing.test.js` | Honoraret står ikke i mailen til freelanceren; et svar-link kan kun bruges én gang |

**Testdata:** `testdata/The_Bank_Live_tourplan_v2_TESTDATA.xlsx` har 224 shows i 15 kolonner. Klokkeslæt er skrevet på mange måder (20.00, 17:00, TBC). Det viser, hvorfor validering og ens format er nødvendigt, og hvorfor F19 (automatisk rensning) var et rimeligt krav.

**CI** (`.github/workflows/ci.yml`): Ved push til `main` og ved pull requests kører GitHub `make up` → `make lint` → `make test` → `make down`. Rene dokumentændringer springes over. Det er **CI, ikke CD**: intet bliver udrullet.

**Mangler:** automatiske frontend-tests, end-to-end-test, belastningstest (krav T15 om 1000 shows og 500 freelancere: ingen dokumenteret måling), dækningsgrad og brugertest med kunden.

---

## (i) Spec Kit i praksis

**Flowet:** constitution → specify → (clarify) → plan → tasks → analyze → implement → converge.

### Hvad constitution kræver (version 3.0.0)

| Princip | Kerne |
|---|---|
| I. Produktet og kunden | SystemOne er eneste sandhed; et menneske godkender før udsendelse; korrekthed før hastighed; honorar holdes fortroligt |
| II. Rodårsag og genbrug | Ingen lappeløsninger; hver regel står ét sted |
| III. Sikkerhed først (kan ikke fraviges) | Validering, parametriserede queries, secrets, roller, rate limiting |
| IV. Små filer | Ca. 200 linjer som blød grænse; tre lag |
| V. Minimal dokumentation | – |
| VI. Pragmatiske tests | Kernelogik, få og hurtige |

**Versionerne fortæller en historie:** 1.x troede, at det var en bankapplikation ("The Bank"), 2.0.0 blev skrevet om til kunden, og 3.0.0 (5.12) ændrede reglen, så en rettelse står i systemet med det samme. Rapporten siger "1.0.0"; den første version i Git er 1.2.0, men banktanken står der (2.12, commit b56fce0).

### Én feature fra spec til kode: mærker på ændringer (feature 006, FR-005)

| Trin | Hvad skete der |
|---|---|
| Behov | Afklaringsmødet 11.12: man skal kunne se, *hvad* der er ændret |
| Spec | FR-005: mærkerne "Ny dato", "Ændret dag", "Bekræftet tid", "Ændret tid" |
| Plan | Tjekket mod constitution II: reglen skal stå ét sted. Ingen ny tabel, fordi mærket kan udledes. |
| Research | Beregnes i backend, så app og mails siger det samme |
| Tasks | T030-T032 |
| Kode | `shows/changeTags.js` (35 linjer) + `test/changeTags.test.js` |
| Review | Fandt bl.a., at et flyttet show fik både "Ændret dag" og "Ændret". Rettet i spec **og** kode. |
| Converge | Ny opgave T062: `repositories/staffing.js` er 240 linjer. **Stadig åben.** |

Et klokkeslæt genkendes på formen 20:00 eller 20.00. Går feltet fra "TBA" til "20:00", er det "Bekræftet tid". Fra "19:00" til "20:00" er det "Ændret tid" (`changeTags.js:13-24`).

### Hvad må de enkelte trin?

| Trin | Må | Må ikke |
|---|---|---|
| Specify | Beskrive hvad og hvorfor | Vælge teknik |
| Clarify | Stille højst 5 spørgsmål og skrive svarene i specen | Gætte |
| Plan / Tasks | Vælge teknik / dele op i små opgaver med filnavne | – |
| Analyze | Finde modsigelser mellem spec, plan og tasks. Brud på constitution er altid "kritisk" | Rette noget selv |
| Implement | Udføre opgaverne og krydse dem af | – |
| Converge | Sammenligne koden med specen og **tilføje** nye opgaver | Ændre kode eller gamle opgaver |

Feature 001 har 72 opgaver og 002 har 83. Alle er krydset af. Et kryds er en påstand og ikke et bevis: T044 i 002 er krydset af, men samme linje siger, at skærmbillederne "udestår".

### Holdt vi flowet?

Ikke helt, og det kan ses i Git:
- Feature 004, 005 og 006 blev lavet på `main` uden egen branch. Det står i deres egne specs.
- Dele af 002 og 003 blev bygget først og dokumenteret bagefter ("Efterdokumentation", 11.12).
- Den sidste del af 002 (opgave T067-T083) hedder "Rettelsesrunde … implementeret direkte uden plan". Specen blev opdateret, men plan og analyse blev sprunget over.
- For 003 kom Analyze **efter** den første kode: koden kl. 21.36-21.44, analysen med det ene kritiske fund kl. 21.49 den 6.12. For 001 og 002 kom analysen før koden.

### Hvem skrev koden?

AI skrev koden på gruppens specs. Rapporten siger det åbent (3.6, 9.1, promptloggen). Git viser 537 commits fra 2. til 15. december, næsten alle fra én konto, og 530 af dem har de to andre som medforfattere. Constitution krævede de linjer og forbød at nævne AI som medforfatter.

**Forsvar:** "Linjerne viser, at vi ejer koden sammen, ikke hvem der sad ved tastaturet. AI-brugen står i rapporten. Vores arbejde var reglerne, kravene, prioriteringen og kontrollen."

---

## (j) Kontrol af rapportens tekniske påstande

✅ stemmer · ⚠️ upræcist · ❌ stemmer ikke

### Kapitel 5.1 og 8

| # | Påstand | Dom | Belæg |
|---|---|---|---|
| 1 | SystemOne tilbyder i dag ikke et API (5.1) | ⚠️ | Gruppens egen mail nævner et API lavet til shows på hjemmesider (Bilag 25). Der er ikke et generelt API, vi kan bruge. |
| 2 | API kommer i 2027 | ⚠️ | "On our roadmap for 2027", omfang og tidspunkt er ikke fastlagt (Bilag 25). Rapport kap. 10 siger det rigtigt. |
| 3 | Backenden har tre lag (8.1) | ✅ | Route/service/repository, fx `artists/` + `repositories/artists.js` |
| 4 | `artists.service.js` importerer `artists.js` fra datalaget | ✅ | `artists.service.js:4` |
| 5 | Afhængighederne peger nedad | ⚠️ | Som hovedregel. Undtagelser i afsnit c. Rapporten formulerer det som et princip, ikke som et resultat. |
| 6 | Frontenden taler kun med API'et (A4) | ✅ | `frontend/src/api.js`; `db` har ingen åben port |
| 7 | Compose indeholder frontend, backend, database, Swagger UI, Mailpit | ✅ | `docker-compose.yml:1-75` |
| 8 | De fire trin i requesten (8.2) | ✅ | Rigtige, men uden session, validering og rettigheder |
| 9 | Rettelser gemmes lokalt, så koordinatoren kan se, hvad der skal rettes (8.3) | ✅ | Tabellen `correction`, `003_shows.sql:80-99` |
| 10 | 200, 401 og 403 på GET /api/artists (8.4) | ✅ | `session.js:51`, `authorize.js:7` |
| 11 | Requests valideres mod OpenAPI | ✅ | `app.js:71-81`. Kun requests, ikke svar. |
| 12 | Kontrakten beskriver endpoints, svar og statuskoder | ✅ | Med små huller (koden `gone`) |
| 13 | Setup → artist, show → setup, FK, slutdato-regel (8.5) | ✅ | `002_artists.sql:9`, `003_shows.sql:25,29` |
| 14 | Fejl skal rettes begge steder (8.6) | ✅ | Sådan er det designet. Næste import lukker rettelsen automatisk. |

### Kapitel 9

| # | Påstand | Dom | Belæg |
|---|---|---|---|
| 15 | Hver feature får egen mappe og Git-branch og følger samme trin (9.1) | ⚠️ | Mapper: ja. Branches: kun 001-003. Dele er efterdokumenteret. |
| 16 | Constitution 1.0.0 antog et banksystem; rettet i 2.0.0 (9.2.2) | ✅ | Første version i Git er 1.2.0 med teksten "bankapplikation" (b56fce0); 2.0.0 er d106e8f |
| 17 | TOTP var forkert og blev rettet (9.2.3) | ⚠️ | Promptloggen (Bilag 24) bruger ordet TOTP, og spec 001 retter det til engangskode på mail. TOTP står ikke i nogen af de otte versioner af constitution i Git. |
| 18 | Én fil, én kommando (9.3) | ✅ | `make up` / `docker compose up` |
| 19 | "Starter ens på alle maskiner og på en server" | ⚠️ | Miljøet er ens, men to images har ikke fast version, og opsætningen er kun til udvikling. Rapporten siger selv det sidste. |
| 20 | Rækkefølge: database healthy + Mailpit startet → backend → frontend | ✅ | `docker-compose.yml:35-39,51-52` |
| 21 | Backenden "ville fejle stille" | ❌ | Skriver en fejl og stopper: `server.js:11-14` |
| 22 | Nøgler ligger i miljøvariabler | ✅ | `config/env.js`; `.env` er ikke i Git |
| 23 | Kodebasen på GitHub er privat (9.4) | ? | Kan ikke ses lokalt. **Tjek selv**, og tjek at censor har adgang. |
| 24 | To roller; koordinator er en udpegning | ✅ | `authorize.js:17-28`, `003_shows.sql:103-105` |
| 25 | Udpegningen giver ansvar for at godkende ændringer og afslutte rettelser | ⚠️ | Kun rettelser er begrænset til koordinatoren |
| 26 | Freelancere ser kun egne shows, logger ind med engangskode | ✅ | `requireFreelancer`, `code.service.js` |
| 27 | Microsoft-login indføres i det modul, der har udviklingslogin (9.5) | ⚠️ | Rigtigt sted, men også frontend, kontrakt, miljø og app-registrering |
| 28 | Mail styres af miljøvariabler, så Mailpit kan skiftes ud | ⚠️ | Kun server, port og afsender. Login og TLS til en rigtig mailserver kræver en kodeændring: `mail/sendMail.js:12` |
| 29 | Ca. 400 tests i 28 filer | ✅ | 402 i 28 filer; 232 er rettighedstabellen |
| 30 | Rigtig PostgreSQL i stedet for mocks | ✅ | `backend/test/env.js` |
| 31 | Frontenden er testet manuelt | ⚠️ | Der er ingen automatiske frontend-tests. Den manuelle test er kun kort noteret i 9.5 og opgavelisterne (`specs/005…/tasks.md` T020, `specs/006…/tasks.md` T060). Måleskemaet i 001 quickstart er ikke udfyldt. |
| 32 | Sikre headers, begrænsede loginforsøg, httpOnly/sameSite strict, servertjek | ✅ | `app.js:41,45-62`, `session.js:20-27` |
| 33 | Analyze gav kritiske fund, **før der blev skrevet kode** (9.6) | ⚠️ | For 001 og 002 før koden. Det ene fund mærket "kritisk" (003) kom efter første kode. |
| 34 | Converge fandt løbende flere overtrædelser (9.6) | ⚠️ | I specs er kun én konvergens dokumenteret: T062 i 006, og den er åben |
| 35 | En ny udvikler kan forholdsvis let sætte sig ind i koden | ⚠️ | Rimelig vurdering, men ikke afprøvet |

### Konklusionen

| # | Påstand | Dom | Belæg |
|---|---|---|---|
| 36 | Når API'et kommer, "kræves kun en ændring i adapteren" | ⚠️ | For stærkt – se boksen |
| 37 | "Løsningen håndterer en kopi af den nye data fra SystemOne: holdvalg og svar" | ❌ | Kopien er **showdata**. Holdvalg og svar er vores egne data. De næste to sætninger i rapporten siger det rigtigt. |
| 38 | "Produktionsklar inden for rammerne …" | ⚠️ | Se røde flag nr. 1 |
| 39 | "Fire afgrænsede trin" mangler | ⚠️ | 9.5 siger tre ting uden for scope, 9.6 tilføjer produktionsopsætning og backup. Der er altså mindst seks. |
| 40 | "Trelagsarkitektur med dokumenteret REST-API" | ✅ | – |

> **Adapteren – det gode svar**
> "Det er formuleret for skarpt. Grænsen findes: `readShowRows.js:23-26` er det eneste sted, der ved, at data kommer fra en fil. Alt efter den – matchning, plan, godkendelse – får bare rækker. Men et rigtigt API giver også nye ting: id'er at matche på, nøgler, fejl når API'et er nede, og spørgsmålet om, hvornår vi henter. Vi har efterprøvet det i en demo: Selve klienten er 72 linjer, og matchningen blev genbrugt. Men hele ændringen rørte 112 filer, fordi vi også lavede automatisk runde og skrivning tilbage. Så: adapteren er udskiftningspunktet, ikke hele arbejdet."

### Krav i Bilag 15, der ikke er opfyldt eller kun delvist

| Krav | Status på `main` |
|---|---|
| **F2** Office 365-login (Must) | Ikke lavet. Kun udviklingslogin. |
| **F19** Automatisk rensning af data (Must) | Uden for scope i spec 002. Kun trimning og ens format på datoer og beløb. |
| **F16/F17** Tourplan som weblink og PDF, med og uden honorar (Must) | Delvist: der er én printside med honorar til agenten, som kan gemmes som PDF fra browseren. Holdet får i stedet deres egne shows i mail og på en webside, begge uden honorar. De to færdige tourplaner mangler. |
| **F24** Freelancere kan se, at en tourplan er på vej (Should) | Ikke fundet. En freelancer ser først et show, når vedkommende er spurgt. |
| **F26** Kalendersynk, .ics (Could) | Ikke lavet. (SMS blev derimod valgt fra i spec 006) |
| **T16** Udsendte mails kan findes i Outlook, fx via BCC til afsender (Could) | Ikke lavet. Der er kun cc/svar-til på bemandingsmails, så svar lander hos en medarbejder (`mail/sendMail.js:8-15`). |
| **F15** Interne notifikationer (Must) | Delvist: opgaveliste med frister, men ingen automatiske påmindelser |
| **F25** Statistik over gennemløbstid, rettelser og rykkere (Should) | Kun totaler i rundehistorikken. Vigtigt, fordi F25 skulle bruges til at måle kvalitetsattributterne. |
| **T14** Plan for sletning af persondata (Must) | Kun manuel sletning af en administrator |
| **T15** 1000 shows, 40 artister og 500 freelancere uden ventetid (Should) | Bygget med indekser og sideinddeling, men ingen dokumenteret måling |
| **I6** README med arkitekturdiagram og CONTRIBUTE.md (Must) | README er der, men uden diagram, og der er ingen CONTRIBUTE.md |
| **I26** Dokumenteret sikkerhed, fx mod OWASP Top 10 (Must) | Ingen sådan dokumentation i repoet. Rapporten henviser kun til OWASP om nøgler. Den *uafhængige* gennemgang i 9.5 er rapportens egen anbefaling, ikke kravet. |
| **A8** Back Office retter ikke selv showdata, men foreslår (Must) | Afveget bevidst: en rettelse står på showet med det samme (constitution 3.0.0) |

### Kvalitetsattributterne (Bilag 18)

| Attribut | Mål | Hvad understøtter den i koden | Målt? |
|---|---|---|---|
| Effektivitet | 15 turplaner på højst 5 arbejdsdage; halvt så meget administration | Runde med frister, massegodkendelse, samlet import | Nej |
| Korrekthed | 0 faktuelle fejl; mindst 95 % af kosmetiske fejl rettes automatisk | Forhåndsvisning, constraints, transaktion, rettelser | Nej. **De 95 % hviler på F19, som ikke blev bygget.** |
| Gennemsigtighed | Status og ansvarlig er synlig; ingen rykkere | Rundens trin, opgaver, svarskema | Nej |

**Kritik, du bør være klar på:** Der er ingen før-måling, så "−50 %" kan ikke bevises. Bilag 18 har en rest af AI-tekst ("og I mangler nogle målinger"). Bilaget nævner selv, at Claude blev brugt til at finde tidsstempler. Bilaget siger 33 aktiviteter og beslutningspunkter, rapporten 22 aktiviteter. Det kan være to måder at tælle på, men det er ikke forklaret. Sikkerhed og modificerbarhed er ikke valgt som attributter, selv om krav A5-A7 handler om netop det.

**Et trade-off, du kan bruge:** Korrekthed mod effektivitet. Forhåndsvisning og godkendelse koster tid, men en forkert dato koster en freelancer arbejde. Derfor vandt korrekthed.

---

## (k) Forsvars-branchen `forsvar-systemone-api`

**Hvad er det?** En demo, der viser, hvordan løsningen kan se ud, *hvis* SystemOne får et API. SystemOne i demoen er falsk og bygget af gruppen.

| Tilføjelse | Kort forklaret |
|---|---|
| Falsk SystemOne (port 4000) | Lille server med REST-API og en side, hvor man kan ændre shows |
| API-klient (`systemone/client.js`) | Henter shows og returnerer samme form som fil-læseren |
| Webhook | SystemOne "ringer på døren", når noget er ændret. Vi stoler ikke på indholdet, men henter selv alt igen. |
| Signatur (HMAC) | Beviser, at webhooken kommer fra SystemOne. Tjekkes på de rå bytes (`systemone/signature.js:8-16`). |
| Automatisk runde, 5 trin | Hentet → koordinator godkender → agenter godkender → administrator godkender rettelser → sendt til produktion |
| Skriv tilbage | Godkendte rettelser skrives i SystemOne. Dobbeltrettelsen forsvinder. |

**Bedste demo (3-4 minutter)**
1. Åbn SystemOne-siden (`localhost:4000`) ved siden af The Back Office (`localhost:5173`). Ret en dato.
2. Som koordinator: åbn runden, se ændringen, "Godkend og send til agenter".
3. Som agent: ret et felt og godkend.
4. Som administrator: godkend rettelsen. Den dukker op i SystemOne.

**Sig altid selv:**
- "Det er lavet efter afleveringen og er ikke en del af det, vi bedømmes på."
- "SystemOne er falsk. Vi ved ikke, hvordan deres rigtige API bliver."
- "Den bryder vores egen constitution, som siger, at Back Office aldrig må skrive til SystemOne. Skulle den i drift, krævede det en ny beslutning med kunden."
- "Den er ikke lavet gennem Spec Kit-flowet" – der er ikke en spec-mappe til den.

**Brug den til:** perspektivering (kap. 12), adapter-spørgsmålet, dobbeltrettelser, og hvis Infra spørger til webhooks, signaturer eller fejl i netværket.

**Risici:** Begge versioner bruger port 5173, 3000, 8080 og 8025, så de kan ikke køre samtidig. Demoen har sin egen database (projektnavn `backoffice-forsvar`). Branchen ser ud til kun at ligge lokalt. Prøv den dagen før, hav images bygget, og hav skærmbilleder klar.

---

## (l) Røde flag og kritiske spørgsmål

### 1. "I skriver, at den er produktionsklar. Er den det?"
"Ikke i betydningen klar til at tænde i morgen. Den er funktionelt færdig og testet, og der er afgrænset, hvad der mangler: Microsoft-login, mail, hosting, TLS, backup og en sikkerhedsgennemgang. Uden Microsoft-login kan medarbejdere faktisk ikke logge ind i produktion, fordi udviklingslogin med vilje er spærret dér. Vores egen spec 001 siger også, at systemet ikke er klar til produktion, og vores krav I14 undtog kun cloud og hosting – ikke login og mail. Jeg ville i dag skrive 'klar til at blive gjort driftsklar'."

### 2. "Kræver API'et virkelig kun en ændring i adapteren?"
Se boksen i afsnit j. Kernen: *adapteren er udskiftningspunktet, ikke hele arbejdet*.

### 3. "Hvorfor tre lag og ikke microservices?"
"Tre lag var et krav i opgaven (A1), men det passer også. Vi er tre udviklere, én kunde og få brugere. Microservices giver netværkskald, flere deployments og svær konsistens – og vores import skal være én transaktion på tværs af shows, rettelser og hold. Prisen er, at alt skaleres og udrulles samlet. Det er ikke et problem ved den størrelse."

### 4. "Har I selv skrevet koden? Kan du forklare den?"
"AI skrev koden, og det står i rapporten. Vi skrev reglerne, valgte kravene og prøvede løsningen i browseren." Tag så et konkret eksempel: GET /api/artists eller importen. **Det her spørgsmål afgøres af, om du kan afsnit c udenad.**

### 5. "Hvad er jeres største tekniske svaghed?"
"At vi har to kopier af showdata. Vi ejer kopien, SystemOne ejer sandheden, og mellem to importer kan de være uenige. Vi gør det synligt med rettelser og opgaver, men vi kan ikke fjerne det uden et API."

### 6. "Hvad sker der, hvis to importerer på samme tid?"
"Den anden venter på en lås i databasen. Når den får den, beregnes planen igen. Er noget ændret, får man 409 og skal se forhåndsvisningen igen. Vi har en test af, at ændrede data giver 409, men ikke af to importer i præcis samme øjeblik."

### 7. "Kan I dokumentere, at det er blevet mere effektivt?"
"Nej. Vi har mål, men ingen før-måling og ingen måling efter. Næste skridt er en pilot: tage tid på én runde i dag og én i systemet."

### 8. "Er brugerdata sikre?"
"Vi har de grundlæggende ting: hashede sessioner, httpOnly-cookies, roller på serveren, rate limiting og parametriseret SQL. Men ingen udefra har testet det, og vi har selv anbefalet en uafhængig gennemgang. Sletning efter GDPR er manuel."

### 9. "Hvorfor kan produktionen se honorarer?"
"Vi tolkede reglen som, at honorar ikke må sendes ud. Bemandingssiden viser det ikke, men showlisten gør. Reglens tekst siger faktisk 'aldrig produktion', så enten skulle vi have rettet teksten eller skjult feltet. Det burde vi have spurgt kunden om."

### 10. "Hvorfor en kode på mail og ikke kodeord?"
"Freelancere bruger det sjældent, og kunden ville ikke have flere adgangskoder (Bilag 3, 00:22:22). Ulempen er, at sikkerheden bliver den samme som i personens mailkonto."

### 11. "I har mange must-krav. Er de alle opfyldt?"
"Nej. F2, Office 365-login, er Must og ikke lavet. Vi valgte det fra med vilje og skriver det i 9.5. Det mest ærlige havde været at omprioritere kravet i Bilag 15."

### 12. "Hvad ville du gøre anderledes?"
"Tre ting: lave Microsoft-login tidligt, fordi alt i produktion afhænger af det. Måle processen i dag, før vi byggede. Og lade servicelaget kaste domænefejl i stedet for HTTP-fejl."

### Småfejl, det er godt at kende
- Bilagsnumre passer ikke sammen: Rapportens tekst kalder promptloggen Bilag 23, men filen hedder Bilag 24. Bilag 26 er i bilagslisten "Skabeloner fra The Bank", men filen er arkitekturdiagrammerne.
- README på `main` har ikke et arkitekturdiagram.
- En beskrivelse i `openapi.yaml` (linje 2474) siger, at trin er nummereret 1-6; koden har 7.

---

## Hvad hænger sammen med hvad

| Emne | Bruges sammen med |
|---|---|
| Kvalitetsattributter (Bilag 18) | → krav (Bilag 15) → constraints og forhåndsvisning (afsnit c, d) |
| BPMN TO-BE (Bilag 11) | → rundens 7 trin (afsnit a) |
| 5 whys og waste | → frister og opgaver; dobbeltrettelsen er det spild, der er tilbage |
| Lagdeling | → test (logik kan testes for sig) → udskiftning af adapter |
| Docker | → "ens miljø" → CI bruger samme `make`-kommandoer |
| Digital modenhed | → integration mangler, derfor generation 2 og ikke højere (kap. 10) |

## Lær det her udenad

- **401** = hvem er du? **403** = du må ikke. **409** = noget er ændret imens.
- **Route** taler HTTP, **service** kender reglerne, **repository** taler SQL.
- **Forhåndsvis → token → lås → genberegn → skriv alt eller intet.**
- **SystemOne ejer showdata. Vi ejer hold og svar.**
- **402 tests, 28 filer, 232 af dem er rettigheder.**
- **Healthy er ikke det samme som started.**
- **Adapteren er udskiftningspunktet, ikke hele arbejdet.**
