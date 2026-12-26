# 08 · Pensum: Softwarearkitektur (SWA) og IT-infrastruktur (INFRA)

Underviser: Claus Bove. Kilde: kursusmappen `EK_ITA_SWA_2026_fall` (alle 135 filer er gennemgået) plus kursets offentlige GitHub-repo, hvor session 1, 2 og 20 ligger. De mangler i din lokale mappe.

**Sådan er kilder markeret**
- "Session 8" = står i undervisningsmaterialet.
- "(kursets GitHub)" = lærerens materiale, som ikke ligger i din lokale mappe.
- "(arkiveret session)" = skrevet af læreren, men taget ud af forløbet. Det er ikke pensum, men viser hvordan læreren tænker.
- "(ud over pensum)" = almen faglig viden eller net, med link hvor det er slået op.
- "Vores" = hvad gruppen gjorde. Kodeudsagn gælder `main`, dvs. den afleverede version.

---

## 1. Overblik på to minutter

Faget handler om **beslutninger, grænser og konventioner** (decisions, boundaries, conventions): de regler et system holder sig til, så det kan vokse uden at falde sammen. Lærerens metode er: *læs strukturen, ikke syntaksen, og tjek selv i koden, om det AI'en siger, passer.* Du skal altså ikke kunne kode Kotlin i hovedet. Du skal kunne pege på en struktur, sige hvorfor den er der, hvad den giver, og hvad den koster.

**Den røde tråd i én fortælling (lær den udenad):**
1. Et program kører på en maskine, og man styrer den fra **terminalen**.
2. Programmer taler sammen over **netværket** med **HTTP**.
3. **Docker** pakker hvert program, så det kører ens alle steder. **Compose** starter flere sammen.
4. Når der er flere dele, skal man beslutte, hvor grænserne går. Det er **arkitektur**.
5. Om grænserne er gode, måler man med **kvalitetsattributter**.
6. Inde i backenden er den mest brugte opdeling **lag**.
7. Mellem systemer er grænsen et **REST-API**, og løftet er **kontrakten**, skrevet ned i **OpenAPI**.
8. Bagerst ligger **data**: Hvem har sandheden, og hvad er bare en kopi?
9. På tværs af det hele: **sikkerhed**. Hvem er du, hvad må du, og hvor ligger nøglerne?

**Det ene spørgsmål læreren vender tilbage til:** *"Hvilke kvalitetsattributter køber det dig, og hvad koster det?"* (Session 7). Har du ét svar klar til hver af jeres beslutninger, er du godt stillet.

### Hvad læreren lægger vægt på (evalueringerne, session 11 og 12)
22 studerende svarede på en skala fra 1 til 5:

| Udsagn | Snit |
|---|---|
| Jeg ved, hvad jeg skal kunne til eksamen | **1,7** |
| Jeg får noget ud af at møde op | 2,3 |
| Jeg ved, hvad jeg skal forberede | 2,4 |
| Jeg forstår det i timerne | 2,7 |
| Jeg kan se sammenhængen | 2,7 |

Det sværeste var ifølge holdet **"hvorfor – hvad bruges det til?"** og forskellen på infrastruktur og arkitektur (7 svar), tempoet (6) og materialet (5). Holdet bad om mere "hvorfor" og færre sidespor, og ville beholde hands-on, tavlen og Docker Compose-opgaven. Fra Session 11 skifter materialet også form: Session 11, 12, 18, 19 og 20 er på dansk og er bygget op om ét "dagens spørgsmål".

**Min tolkning (ikke et løfte fra læreren):** Forvent "hvorfor"-spørgsmål og "hvad sker der hvis…" frem for "hvad hedder kommandoen". De fem *dagens spørgsmål* i afsnit 20 er de bedste enkeltbud på eksamensspørgsmål.

### Infrastruktur eller arkitektur?
- **Infrastruktur** = det systemet *kører på*: maskiner, netværk, containere, cloud, drift.
- **Arkitektur** = hvordan systemet er *delt op*, og hvilke regler delene følger.
- De mødes i Docker Compose: Filen er infrastruktur, men opdelingen i services er en arkitekturbeslutning.

### Sessionerne

| Session | Indhold | Status |
|---|---|---|
| 1 Intro | Installation af Mistral Vibe, semesterkort | Tom lokalt, hentet fra kursets GitHub |
| 2 Terminal, Linux, Git | Filsystem, rettigheder, apt, git | Tom lokalt, hentet fra kursets GitHub |
| 3 Bash og HTTP | Pipes, curl, statuskoder, bearer token | Fuldt |
| 4 Netværk | DNS, porte, request-rejsen, partial failure | Fuldt |
| 5 Docker, Compose, cloud | Images, containere, IaaS/PaaS/SaaS | Fuldt |
| 6 Intro til arkitektur | Decisions, boundaries, conventions | Fuldt |
| 7 Kvalitetsattributter | Seks attributter, scenarier, trade-offs | Fuldt |
| 8 Lagdelt arkitektur | Lag, afhængigheder nedad, tre fejlmåder | Fuldt + kode i Node, Kotlin, Python |
| 9 Lagdelt hands-on | Skift database ved at ændre én linje | Fuldt + kode |
| 10 REST 1 | Fem constraints, metoder, statuskoder | Fuldt |
| 11 REST 2 | API-kontrakt, breaking changes, fejl | Fuldt |
| 12 OpenAPI | `swagger.json`, Swagger UI | Fuldt |
| 13 | Intet materiale (heller ikke på GitHub) | Tom. Var tidligere planlagt som caching |
| 14–17 Projekt | Lille distribueret system bygget som modular monolith | Kun en stub: "Project brief to be drafted" |
| 18 Dataarkitektur 1 | Vektordatabaser, embeddings | Fuldt + kode |
| 19 Dataarkitektur 2 | Semantisk søgning i notes-service | Fuldt + kode |
| 20 Sikkerhedsarkitektur | Hvor ligger jeres secrets? | **Mangler lokalt**, hentet fra kursets GitHub (nov. 2026) |
| 21 | Intet i forløbet | Der findes et udkast om ADR og C4 på en gren |
| 22–29 Eksamensprojekt | Find kunde, kortlæg, design, byg, forsvar | Stub: "Exam brief and rubric to be drafted" |

Session 20 skriver eksamensdatoerne som **4.–5. samt 7.–8. januar**. Tjek din egen tid i den officielle plan.

To systemer går igen: **mistral-vibe** (et rigtigt AI-værktøj i terminalen, som I *læser*) og **notes-service** (en lille note-app, som I *bygger* og ændrer).

---

# DEL A · SOFTWAREARKITEKTUR

## 2. Arkitekturens grundbegreber (`arkitektur-grundbegreber`) – valgt

**Kort:** Arkitektur er de beslutninger, der er sværest at lave om.

**Tre definitioner fra Session 6**, som peger på det samme:
- de dele, der er **sværest at ændre**
- de beslutninger, man **ville ønske, man havde truffet tidligere**
- det, den **næste udvikler er nødt til at vide**

| Begreb | Betyder | Eksempel fra hverdagen | Vores |
|---|---|---|---|
| **Decision** (beslutning) | Et valg, der binder systemet | At bygge i beton frem for træ | SystemOne er hovedsystem og autoritativ kilde |
| **Boundary** (grænse) | Hvor ét ansvar stopper, og et andet begynder | Væggen mellem to lejligheder | CSV-eksporten mellem SystemOne og os |
| **Convention** (konvention) | En regel alle følger, uden at systemet tvinger dem | Man holder til højre på rulletrappen | Faste skrivemåder; "tavshed betyder ja" |
| **Component** (komponent) | En del med ét ansvar | Køkkenet | Frontend, backend, database |
| **Contract** (kontrakt) | Hvad de to sider af grænsen lover hinanden | Lejekontrakten | `openapi.yaml` |

**Arkitektur eller implementation?** Stil to spørgsmål: Gør det ondt at ændre senere? Ville du ønske, det var besluttet tidligt? To ja'er = arkitektur. Valg af database er arkitektur. Navnet på en variabel er implementation.

**Sådan læser man et ukendt system (Session 6):** *ask, verify, refine*.
1. Spørg AI'en: "Beskriv arkitekturen i 5–7 punkter, med fil som bevis for hvert."
2. Åbn filerne og tjek. Mappestrukturen bærer det meste af signalet.
3. Led efter skjulte konventioner, og find stedet, hvor de bliver brudt.
4. Find det, der er sværest at ændre: Tæl, hvor mange steder der peger på det.

**Styrker ved modellen:** Få ord, virker på både kode og organisation, tvinger én til at sige *hvorfor*.
**Svagheder:** Den siger ikke, om beslutningen er *god*. Dertil skal man bruge kvalitetsattributter. Skillelinjerne kan flyde: En CSV-fil er både en grænse og en slags kontrakt.

**Vores (Rapport 3.5 og 5.1, Figur 2; bilagsfilen "Bilag 26 + 27 - Arkitekturdiagrammer"):**
- Vi har brugt begreberne på The Bank Lives *nuværende* landskab. Det er rigtigt brugt, og opgaven beder om det.
- Stærkt: Vi fandt også en **organisatorisk** grænse mellem koordinator og produktion. Grænser er ikke kun teknik.
- Stærkt: Vi antog først, at "tavshed betyder ja" skulle laves om. Midtvejsmødet viste det modsatte (Bilag 3, 1:05:55), og vi beholdt den. Den står også i kundens mailskabelon (Bilag 2, 01:32:55).
- **Svaghed:** Kortlægningen dækker kun tourplan-processen, og vi havde ikke indsigt i, hvordan de øvrige systemer taler sammen. Rapporten skriver det selv. *Forsvar:* Vi afgrænsede til det, vi kunne dokumentere, i stedet for at gætte.
- **Svaghed:** Vi laver ikke den samme tredeling for vores *egen* løsning. Hav den klar mundtligt:
  - *Decisions:* tre lag, REST-API, PostgreSQL, SystemOne forbliver sandheden, ingen direkte integration endnu.
  - *Boundaries:* browser ↔ API, API ↔ database, CSV-import ↔ SystemOne.
  - *Conventions:* filnavne `*.route.js` → `*.service.js` → `repositories/`, ét fast fejlformat, 3NF, regler i constitution.

**Hænger sammen med:** kvalitetsattributter (er beslutningen god?), lagdelt (én bestemt måde at sætte grænser), api-kontrakt (løftet på grænsen).

---

## 3. Kvalitetsattributter (`kvalitetsattributter`) – valgt

**Kort:** Ikke *hvad* systemet gør, men *hvor godt* det gør det.

**De seks i pensum (Session 7):**

| Attribut | Spørgsmålet bag | Hverdagsbillede |
|---|---|---|
| **Performance** | Hvor hurtigt svarer det? | Hvor længe venter du på kaffen? |
| **Scalability** (skalerbarhed) | Hvad sker der med 10 gange så mange? | Hvad hvis hele holdet bestiller samtidig? |
| **Availability** (tilgængelighed) | Er det oppe, når man skal bruge det? | Er der åbent? |
| **Security** (sikkerhed) | Kan kun de rigtige se og ændre? Fortrolighed, integritet, tilgængelighed | Lås på døren |
| **Maintainability** (vedligeholdbarhed) | Hvor let er det at ændre? | Kan man skifte pæren uden elektriker? |
| **Cost** (omkostning) | Hvad koster det at bygge og drive? | Huslejen |

De er **linser, ikke en tjekliste**. Man vælger de få, der betyder noget for netop dette system.

**Trade-off (afvejning):** Man får aldrig en attribut gratis.
- Cache giver fart, men gør koden sværere at vedligeholde og data kan være forældede.
- Ekstra sikkerhedstjek giver tryghed, men koster tid.
- Pæn struktur gør det let at ændre senere, men sænker farten nu.

Lærerens skarpe definition: *En beslutning er arkitektonisk, når den binder systemet til en afvejning, som ikke let kan fortrydes.*

### Scenarie-skabelonen (lær rækkefølgen)
"Systemet skal være hurtigt" kan ikke testes. Et **scenarie** kan.

| Felt | Spørgsmål | Lærerens eksempel | Forslag til vores (står **ikke** i rapporten) |
|---|---|---|---|
| **Source** (kilde) | Hvem udløser det? | En bruger | Koordinatoren |
| **Stimulus** (hændelse) | Hvad sker der? | skriver `vibe` | uploader en CSV, hvor et show slutter før det starter |
| **Environment** (omgivelser) | Under hvilke forhold? | To år gammel laptop, varm cache | Normal drift i en aktiv uge |
| **Artefact** (del af systemet) | Hvad rammes? | CLI-programmet | Import og database |
| **Response** (svar) | Hvad skal der ske? | Prompten er klar | Showet gemmes ikke, og fejlen vises |
| **Response measure** (mål) | Hvordan måler vi det? | Under 1,5 sekund | 0 shows med slutdato før startdato i databasen |

Målet skal være et tal, et ja/nej eller en navngiven tærskel, fx "under 200 ms p95" (95 % af alle kald er hurtigere end 200 ms). Response og response measure er de vigtigste felter (ud over pensum, kilde: https://people.ece.ubc.ca/matei/EECE417/BASS/ch04lev1sec3.html).

**Styrker:** Gør bløde ønsker målbare, og gør uenighed synlig. **Svagheder:** Tal uden måling er pynt; for mange attributter gør dem ligegyldige; kunden taler sjældent i de ord, så man skal oversætte.

**Vores (Rapport 7.3, Bilag 18):** effektivitet, korrekthed og gennemsigtighed. Korrekthed har **veto** over effektivitet, fordi en forkert dato kan koste en freelancer arbejde.
- Rigtigt gjort: få attributter, bygget på interviewet, og en klar prioritering ved konflikt. Vetoet *er* en trade-off.
- **Svaghed 1:** De tre er ikke pensums seks. De ligner proces- og forretningskvaliteter. *Forsvar:* Pensum siger linser, ikke tjekliste. Vi valgte kundens ord og kan oversætte: korrekthed ≈ integritet (en del af security), effektivitet ≈ performance for processen, gennemsigtighed ≈ brugervenlighed/overblik. Men vi burde have vist oversættelsen i rapporten.
- **Svaghed 2:** Bilag 18 bruger ikke de seks felter. Der er målbare mål (højst 5 arbejdsdage, 50 % mindre tid, 95 % af kosmetiske fejl), men kilde, hændelse og omgivelser mangler.
- **Svaghed 3:** Vi mangler udgangspunktet. Vi har ikke et tal for antallet af fejl i dag (skrevet i 7.3), så korrekthed kan ikke måles før/efter. *Næste skridt:* tæl fejl i 2–3 runder før ibrugtagning.
- **Svaghed 4:** Bilag 18 har en rest af AI-formulering ("I mangler nogle målinger…"). Bilaget nævner selv, at Claude blev brugt til at finde tidsstempler. Bliver du spurgt: indrøm, at korrekturen svigtede, og forklar målene med egne ord. AI-brugen er beskrevet i 3.6 og promptloggen (hedder Bilag 23 i rapporten, men filen hedder "Bilag 24 - Promptlog").

**Afvejninger i vores løsning, du kan nævne:**

| Beslutning | Køber | Koster |
|---|---|---|
| CSV-import i stedet for API | Kan leveres nu, ingen afhængighed af leverandøren | Data er kun så friske som sidste import |
| Lag i backend | Vedligeholdbarhed, testbarhed | Flere filer pr. ændring |
| Session gemt i databasen | Kan tilbagekaldes med det samme | Et opslag pr. kald |
| Tests mod rigtig PostgreSQL | Finder ægte fejl | Langsommere og kræver Docker |

**Hænger sammen med:** kravspecifikation (ikke-funktionelle krav), lagdelt (køber maintainability), cloud (køber skalering).

---

## 4. Lagdelt arkitektur (`lagdelt`) – valgt

**Kort:** Del koden i vandrette lag med hvert sit ansvar, og lad afhængigheder kun pege nedad.

**Billedet:** En restaurant. Tjeneren (presentation) tager imod bestillingen. Køkkenet (application/domain) bestemmer, hvordan retten laves. Lageret (persistence) finder varerne. Gæsten går ikke selv på lageret.

| Lag | Ansvar | Må ikke | Vores |
|---|---|---|---|
| **Presentation** | Tager imod HTTP, sender svar | Indeholde forretningsregler eller SQL | `*.route.js` |
| **Application** | Styrer rækkefølgen i en opgave | Kende HTTP-detaljer | `*.service.js` |
| **Domain** | Regler og begreber ("titel må højst være 100 tegn") | Kende database eller web | Ikke et selvstændigt lag hos os |
| **Persistence** | Henter og gemmer | Bestemme regler | `repositories/*.js` |

**Reglen: dependencies point downward only.** Det gælder **importer**, altså hvem der *kender* hvem. Det gælder ikke data. At svaret kommer op igen er helt normalt. Det er det mest oplagte fælde-spørgsmål.

**Strict eller relaxed:** *Strict* = man må kun tale med laget lige under. *Relaxed* = man må springe et lag over, fx når laget imellem kun ville sende videre.

**Hvad det giver:** vedligeholdbarhed (skift ét lag), testbarhed (test regler uden web), let at komme ind i for nye.
**Hvad det koster:** flere filer, "sende videre"-kode og en ændring, der ofte rammer alle lag.

### Tre måder det går galt (Session 8)
| Fejl | Hvad sker der | Sådan opdager man den |
|---|---|---|
| **The shortcut** (genvejen) | Presentation kalder databasen direkte. Validering bliver sprunget over | `grep "^import"` i presentation |
| **The God-domain** (reglerne samler sig ét forkert sted) | Forretningslogik hober sig op i controllers | En controller på over 400 linjer |
| **The anaemic stack** (de blodfattige lag) | Lagene laver ikke noget selv; hver ændring rammer dem alle | Se på et commit: Rørte det alle lag for en lille ting? |

> "Layered is a discipline, not a folder structure." Mapper beviser ingenting. Importerne gør.

**Eksemplerne:** Kotlin- og Python-udgaven har `web → application → domain/persistence`, og `Main` samler delene (**composition root**: det ene sted, hvor man vælger, hvilke konkrete dele der bruges). Node-udgaven har kun to lag. Mistral Vibe *ligner* lag, men `core/` importerer opad fra `cli/`, så det lækker.

**Session 9 i praksis:** Man skifter fra hardcodede noter til MongoDB eller MySQL ved at lave én ny fil og ændre **én** `require`-linje. Det går kun, fordi alle repositories holder samme kontrakt: `findAll`, `findById`, `create`, og fordi funktionerne er asynkrone fra starten. Bagefter får servicen et application-lag, `notesService.js`, som trimmer titlen. Det er en regel, så den hører ikke til i hverken web eller database.

**Vores (Rapport 8.1–8.2, Figur 5; krav A1, A4, A5, A6 i Bilag 15).** Forklar kaldet `GET /api/artists`:
1. React-frontenden sender kaldet.
2. `artists.route.js` tjekker adgang og sender videre.
3. `artists.service.js` beder datalaget om artisterne.
4. `repositories/artists.js` kører SQL mod PostgreSQL.
5. Data går tilbage som JSON med `200 OK`.

**Rigtigt gjort:** Ingen route-fil importerer et repository direkte. Genvejen findes altså ikke i vores routes. Det kan bevises med en søgning.

**Undtagelser i koden, som du skal kende, før censor finder dem:**

| Fund på `main` | Hvad det er | Ærligt svar |
|---|---|---|
| `http/session.js` og `http/authorize.js` importerer repositories | Presentation springer logiklaget over | Relaxed layering i login-tjek, der kører på hvert kald. Den rene løsning er en lille auth-service |
| `repositories/shows.js` importerer `shows/fields.js` | En pil, der peger **opad** | Et ægte brud på reglen. Feltlisten burde ligge i et fælles domænemodul, som begge kan bruge |
| Services importerer `HttpError` | Logiklaget kender HTTP | Bekvemt, men koblet. Renere: kast en domænefejl og oversæt den til 404 i presentation |
| Services bruger `getPool`/`withTransaction` fra `db/pool.js` | Logiklaget kender databasen | Bevidst: Servicen ved, hvilke skridt der skal lykkes samlet |

**Svagheder i rapporten:**
- 3.5 kalder frontend, backend og database for de tre lag. 8.1 siger, at de tre lag ligger *inde i* backenden. Det er to forskellige ting: **tiers** (kører hver for sig) og **layers** (opdeling af kode). *Sig:* "Vi har begge dele: tre tiers i Docker Compose og tre layers i backenden. Det burde vi have skilt ad." (tier/layer-ordene er ud over pensum)
- Rapporten skriver selv, at det ikke er undersøgt, om et helt lag kan udskiftes. *Sig:* "Skiftede vi til MySQL, skulle vi rette `db/pool.js`, SQL i de 23 filer i `repositories/` og de 21 migrationer. Routes burde ikke røres. Det er vores forventning, ikke noget vi har testet."
- Valget begrundes mest med, at opgaven krævede det. *Sig:* "Opgaven tillod et andet valg med begrundelse. Vi beholdt lagene, fordi løsningen er lille, reglerne er få, og en ny udvikler skal kunne overtage."

### Figur 5 passer ikke helt med koden – kend fejlene
Figuren er TO-BE-diagrammet på side 33 i rapporten. Peg selv på fejlene, hvis du får den vist:

| Figuren viser | Koden på `main` | Sådan siger du det |
|---|---|---|
| Artistholdets svar går direkte ind i **datalaget** | Svar kommer som HTTP-kald til en route og går gennem alle tre lag | "Pilen burde ramme præsentationslaget. Som den er tegnet, ligner den genvejen, vi netop undgår" |
| "Send shows" til **Outlook** | Mails sendes med SMTP til Mailpit; Outlook/Microsoft 365 er næste skridt | "Det er målbilledet, ikke det, vi har bygget" |
| **Mailpit** mangler | Mailpit er en service i Docker Compose, og teksten i 8.2 nævner den | "Den mangler i figuren" |
| Pil fra **frontend til Swagger UI**, med adressen `/docs` | Swagger UI er en selvstændig service på port 8080, som læser `openapi.yaml` | "De to hænger ikke sammen. Swagger læser kontrakten" |
| **Node 24** | Dockerfile bruger `node:26-alpine` | "Figuren er fra før opgraderingen" (sig det kun, hvis I ved, at det er årsagen) |
| "PostgresSQL" | PostgreSQL | Stavefejl |

Det er også et godt eksempel på lærerens pointe: *Tjek diagrammet mod koden.*

---

## 5. Modular monolith (projektet i session 14–17)

Session 14–17 er projekttid uden undervisning: byg *et lille distribueret system som en modular monolith*. Microservices og hexagonal arkitektur er taget ud af forløbet og er ikke med her.

**Kort:** Ét program, der udgives samlet, men med tydelige grænser mellem modulerne indeni.

**Et netværkskald er ikke et funktionskald (Session 4).** Et funktionskald lykkes eller fejler. Et netværkskald har en tredje mulighed: **Du ved det ikke.** Forsvaret er **timeout** (vent ikke evigt), **retry** (prøv igen) og **idempotens** (det gør ikke noget, at det sker to gange).

**Er The Back Office en modular monolith?** *Næsten*.
- **Ja:** Én backend, der udgives samlet, og mapper efter område: `artists/`, `shows/`, `rounds/`, `staffing/`, `tasks/`.
- **Nej:** Modulerne bruger hinandens filer på kryds, og alle deler én `repositories/`-mappe.
- **Så:** Kald den lagdelt. Det er det ord, rapporten bruger.

---

## 6. REST (`rest`) – valgt

**Kort:** En stil for API'er, hvor man arbejder på *ressourcer* via adresser og et lille fast sæt metoder.

**Fem constraints (Session 10).** Hver tager en frihed og giver noget igen:

| Constraint | Regel | Giver | Pris (ud over pensum, Fielding kap. 5) |
|---|---|---|---|
| **Client–server** | Skil brugerflade og data | Kan ændres hver for sig | – |
| **Stateless** | Hvert kald har alt med; serveren husker intet imellem | Enhver server kan svare → skalering | Samme data sendes igen og igen |
| **Cacheable** | Svar siger, om de må gemmes | Færre kald | Data kan være forældede |
| **Uniform interface** | Samme måde overalt: URL'er, metoder, koder, links | Let at lære og læse | Mindre skræddersyet |
| **Layered system** | Klienten ved ikke, hvad der er imellem | Cache, load balancer og sikkerhed kan sættes ind | Lidt ekstra ventetid |

Fielding har en sjette, valgfri: *code-on-demand* (serveren sender kode til klienten). Kilde: https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm

### URL-regler
- Navneord, ikke verber: `/notes`, ikke `/getNotes`.
- Flertal for samlinger: `/notes`. Id for én: `/notes/3`.
- Indlejring betyder "tilhører": `/artists/7/shows`.
- Ental, når der kun er én: `/user`.

### Metoder

| Metode | Gør | Ændrer noget? | Idempotent? |
|---|---|---|---|
| GET | Hent | Nej | Ja |
| POST | Opret, eller sæt en handling i gang | Ja | **Nej** |
| PUT | Erstat hele | Ja | Ja |
| PATCH | Ret en del | Ja | Ikke garanteret |
| DELETE | Slet | Ja | Ja |

**Idempotent** = at gøre det to gange har samme virkning som én gang. Elevatorknappen er idempotent. "Tilføj en øl til regningen" er ikke. Svaret må gerne være forskelligt: Første DELETE giver 204, den næste 404, men resultatet er det samme (ud over pensum, kilde: https://developer.mozilla.org/en-US/docs/Glossary/Idempotent).

**Hvorfor det er vigtigt:** Når svaret forsvinder på nettet, vil klienten prøve igen. Det er sikkert med PUT og DELETE. Med POST kan man komme til at betale to gange.

### Statuskoder

| Kode | Betyder | Huskeregel |
|---|---|---|
| 200 / 201 / 204 | OK / oprettet / OK uden indhold | 2xx: det gik godt |
| 202 | Modtaget, bliver behandlet | bruges i vores engangskode |
| 301 / 304 | Flyttet / ikke ændret, brug din kopi | 3xx: kig et andet sted |
| 400 / 422 | Forstår ikke kaldet / forstår det, men indholdet er ugyldigt | 4xx: **din** fejl |
| 401 | Jeg ved ikke, hvem du er | "Vis legitimation" |
| 403 | Jeg ved, hvem du er, men du må ikke | "Du er ikke på listen" |
| 404 / 405 | Findes ikke / metoden er ikke tilladt her | |
| 409 | Konflikt med den nuværende tilstand | |
| 429 | For mange kald | |
| 500 / 503 | Serveren fejlede / er ikke klar | 5xx: **vores** fejl |

**Headers fra GitHub-øvelsen:** `ETag` er et fingeraftryk af svaret. Send det igen i `If-None-Match`, så får man `304` uden indhold, hvis intet er ændret. `Cache-Control: max-age=60` = gem i 60 sekunder. `X-RateLimit-*` = hvor mange kald man har tilbage.

**HATEOAS:** Svaret indeholder links til det næste, man kan gøre, ligesom en webside. Fielding mener, at et API uden det ikke er REST. Næsten ingen gør det, og lærerens holdning er, at de fleste REST-API'er ikke er strengt RESTful, *"and that's fine"*. (Indlægget "REST APIs must be hypertext-driven" er af Roy Fielding, 2008. Session 10 krediterer det til Tilkov, men det er Fieldings: https://roy.gbiv.com/untangled/2008/rest-apis-must-be-hypertext-driven)

**Vores (Rapport 8.4):** `GET /api/artists` → 200 med JSON, 401 hvis ikke logget ind, 403 uden adgang. Koden bruger GET, POST, PUT, PATCH og DELETE samt ensartede fejl: `{ "error": { "code", "message" } }`.
- **Svaghed:** Flere adresser er handlinger, fx `/rounds/{id}/steps/{step}/approve`, `/agent-checkups/send` og `/freelancers/sync`. Det bryder navneordsreglen. *Forsvar:* Godkend og send er processkridt med regler, ikke bare et felt, der ændres. Alternativet var fx `POST /rounds/{id}/approvals`. Vi valgte læsbarhed.
- **Er vi stateless?** Ikke rent. Browseren sender en cookie, og backenden slår sessionen op i databasen. Serverprocessen husker dog ikke selv noget, så to backends kan dele databasen. Undtagelsen er tælleren for loginforsøg, som ligger i hukommelsen.
- **Bruger vi HATEOAS?** Nej. Der er kun én klient, vores egen frontend.

---

## 7. API-kontrakt og ændringer (`api-kontrakt`) – valgt

**Kort:** Kontrakten er alt det, en klient skal vide for at bruge API'et uden at ringe til dem, der ejer det.

**Dagens spørgsmål (Session 11):** *AI kan ændre et API på 30 sekunder. Hvorfor betragtes det så stadig som dyrt at ændre et API?*
**Svaret:** Koden er billig. Det dyre er at koordinere med alle klienterne: apps på 10.000 telefoner, som man ikke kender og ikke kan opdatere.

**Kontrakten indeholder:** URL'er, metoder, feltnavne, typer, statuskoder **og fejlene**. Den findes altid. Spørgsmålet er, om den er skrevet ned.

**Breaking change** = en ændring, der får en eksisterende klient til at gå i stykker, uden at den selv er ændret.

**Tre strategier:**
1. **Tilføj, fjern ikke:** Send både `body` og `content` i en periode.
2. **Gør det valgfrit:** Nyt felt med standardværdi.
3. **Ny version:** `/v1/notes` lever videre, mens `/v2/notes` er den nye. Det koster at holde to i live.

**De otte forandringskort (Session 11).** Læreren giver ikke facit; svarene er min vurdering:

| Ændring | Breaking? | Hvorfor / løsning |
|---|---|---|
| Omdøb `body` til `content` | Ja | Klienten leder efter `body`. Send begge |
| Tilføj tags | Nej, hvis valgfrit | Bliver tags *påkrævet* i POST, er det breaking |
| Kun 10 noter pr. side | Ja, hvis det bliver standard | Gamle klienter mister noter uden at vide det. Gør det valgfrit: `?page=1` |
| UUID i stedet for tal som id | Ja | Typen skifter fra tal til tekst |
| `body` må mangle | Kan være | Skrivende klienter er glade; læsende kan fejle på et tomt felt |
| Fast fejlformat med kode | Ja, hvis nogen læser det gamle | Fejl er også en del af kontrakten |
| Vis oprettelsesdato | Nej | Ekstra felt i svaret |
| Mulighed for at slette | Nej | Nyt endpoint, ingen brugte det før |

**Fejl er også kontrakt.** Fejljagten i Session 11 prøver manglende titel, ugyldig JSON, ukendt id, id som ikke er et tal, ukendt URL og ukendt metode. Testen er: *Kan klienten gøre noget fornuftigt med svaret?* "Error" hjælper ingen. `{"code":"title_required","message":"Titel mangler"}` gør.

**Fagfolk er uenige om versioner:** Pensum bruger `/v1` i stien. Zalandos retningslinjer (valgfri læsning i Session 11) siger tværtimod: undgå versionering, og brug **ikke** version i URL'en (kilde: https://opensource.zalando.com/restful-api-guidelines/, regel 106–115). Godt at nævne som nuance.

**Vores (Rapport 8.4):** Kontrakten står i `backend/openapi.yaml`, og fejlformatet er ens overalt.
- **Svaghed:** Vi har ingen version i stien, kun `/api`. *Forsvar:* Vi har én klient, som vi selv ejer og udgiver sammen med backenden, så begge sider ændres på én gang. Får andre systemer adgang, skal vi indføre `/api/v1` *først*, for det er selv en breaking change at gøre senere.
- **SystemOnes CSV er også en kontrakt**, bare en vi ikke ejer. Omdøber de en kolonne, er det en breaking change for os. Derfor er importen samlet ét sted.

---

## 8. OpenAPI (`openapi`) – valgt

**Kort:** Kontrakten skrevet ned i en fil, som både mennesker og maskiner kan læse.

**Bestanddele i `swagger.json` (Session 12 og 19):** `openapi` (version af formatet, 3.0.3) · `info` (navn og version) · `servers` (hvor API'et bor) · `paths` (endpoints og metoder) · `responses` (koder og fejl) · `components/schemas` (formen på data, genbrugt med `$ref`).

**Ordene:** *OpenAPI* er standarden. *Swagger UI* er en webside, der viser filen, så man kan prøve kaldene. *Insomnia* er et program til at sende kald.

**Kravene i Session 12:** alle endpoints, GET/POST/PUT/DELETE, mindst ét fejlsvar pr. endpoint, version i stien. Derefter bytter to grupper spec og tester hinandens.

**Kernepointen:** *AI'en skrev specifikationen på få sekunder. Men passer den? Og hvem opdager det, hvis den ikke gør?* En forkert spec er værre end ingen, fordi folk stoler på den.

**Giver:** én fælles sandhed, automatisk dokumentation, validering, mulighed for at frontend og backend arbejder samtidig.
**Koster:** skal holdes ved lige, ellers glider den fra koden. Den siger ikke *hvorfor* eller i hvilken rækkefølge man kalder.

**Vores (Rapport 8.4, 9.3):** `openapi.yaml` vises i Swagger UI på port 8080, og backenden **validerer indkommende kald** mod filen. Et kald, der ikke passer, afvises, før det når koden. Det er stærkere end pensum, hvor filen kun er dokumentation.
- **Svaghed:** Kun kald valideres, ikke svar (`validateResponses: false`). Sender vi et felt, som ikke står i spec'en, opdager systemet det ikke. *Forsvar og forbedring:* Slå svar-validering til i testkørslen, så fanges afvigelser uden at påvirke driften.
- **Svaghed:** Knappen "Try it out" virker ikke. Filen angiver kun `/api`, så kaldet rammer Swagger UI selv. Med backendens fulde adresse ville CORS stoppe det bagefter. Som dokumentation virker siden fint.

---

## 9. Dataarkitektur (`dataarkitektur`) – valgt

**Kort:** Hvor data bor, hvilken form de har, og hvem der har ret, når to steder er uenige.

**Pensum (Session 18–19) har ét hovedbegreb: source of truth (sandhedskilden).** I notes-servicen er MongoDB sandheden, og Qdrant er et **indeks**: en afledt kopi, som altid kan bygges igen. Omvendt går ikke. Man kan ikke genskabe noten ud fra tallene.

**Tommelfingerregel:** Kan det genskabes fra noget andet? Så er det en kopi. Kan det ikke? Så er det sandheden, og så skal der være backup.

**Rækkefølgen ved skrivning:** Sandheden først, indekset bagefter. Fejler indekset, findes noten stadig, og søgningen kan repareres. Gjorde man det omvendt, kunne søgningen finde en note, der ikke eksisterer.

### Relationel eller dokument
Pensum viser begge i kode (PostgreSQL/MySQL og MongoDB), men forklarer ikke forskellen. Dette er ud over pensum og støttet af lærerens arkiverede datasession (x12):

| | Relationel (PostgreSQL, MySQL) | Dokument (MongoDB) |
|---|---|---|
| Form | Tabeller med faste kolonner | Dokumenter, der ligner JSON |
| Sammenhænge | Fremmednøgler og joins | Må klares i koden eller ved at lægge data ind i hinanden |
| Regler | Databasen håndhæver dem | Koden må gøre det |
| God til | Data, der hænger sammen; korrekthed | Skiftende form; ét dokument hentes samlet |

Arkivet nævner også key–value (Redis), wide-column (Cassandra) og søgning (Elasticsearch). Lærerens konklusion er, at de fleste apps bruger relationel som sandhed og måske én specialist ved siden af.

### Nøgler og normalisering (ud over pensum, men brugt hos os)
- **Primary key:** entydigt id for rækken. **Foreign key:** peger på en række i en anden tabel, og databasen nægter at pege på noget, der ikke findes.
- **Constraint:** en regel i databasen, fx at slutdato ikke må ligge før startdato.
- **Transaktion:** Flere ændringer lykkes samlet eller slet ikke.
- **1NF:** én værdi pr. felt. **2NF:** alt afhænger af *hele* nøglen. **3NF:** intet afhænger af et felt, der ikke er nøglen. Huskeregel: *nøglen, hele nøglen og intet andet end nøglen.*
- Eksempel: Skriver man artistens telefonnummer på hvert show, skal det rettes 40 steder. I 3NF står det ét sted, hos artisten.
- **Denormalisering:** bevidst at gemme en dublet for at gøre læsning hurtigere. Prisen er at holde den opdateret.
- **Migration:** en nummereret fil, der ændrer databasens form. Sikker metode på et kørende system er **expand–contract**: tilføj det nye, understøt begge, flyt data, fjern det gamle (arkiveret session x12).

**Vores (Rapport 8.3, 8.5; 3NF i 9.2.3 og Bilag 22):**
- PostgreSQL, fordi artister, setups, shows og freelancere hænger tydeligt sammen: `artist` ← `setup` ← `show`. En artist kan have flere setups. Vi kendte den også i forvejen.
- Databasen håndhæver regler: Et show skal have et eksisterende setup, slutdato ≥ startdato, og honorar er et præcist decimaltal ≥ 0.
- **SystemOne er sandheden om showdata.** Vi har en lokal kopi og gemmer rettelser, så koordinatoren kan se, hvad der skal rettes i SystemOne.
- **Svaghed:** To systemer kan være uenige, indtil nogen retter i SystemOne, og ændringer dér ses først ved næste import. Rapporten siger det selv i 8.6. *Fagordet* er **eventual consistency**: De bliver enige på et tidspunkt, ikke med det samme.
- **Nuance:** Noget data findes *kun* hos os: runder, godkendelser og freelancernes svar. Dér er **vi** sandheden. "SystemOne er sandheden" er altså kun rigtigt for showdata, og derfor er backup nødvendig før drift.
- **"Hvorfor ikke MongoDB?"** Sammenhængene er faste, og korrekthed har veto. Så skal databasen selv kunne sige nej.

---

## 10. Vektorsøgning (`vektor-soegning`) – pensum

**Kort:** Søg på betydning i stedet for bogstaver ved at lave tekst om til tal.

**Dagens spørgsmål (Session 18):** *Hvordan kan en database finde siden om løb, når I søger på "motion", og ordet ikke står på siden?*
**Svaret:** Tekst laves om til et punkt, og tekster med ens betydning ligger tæt. Søgningen finder de nærmeste punkter.

**Lærerens 2D-billede:** x = "drikker", y = "motion". Kaffe ligger på [9, 1], espresso på [10, 0,5], løb på [1, 9] og yoga på [1,5, 8]. "Cappuccino" ville lande ved kaffen. Tilføjer man en tredje akse, energi, kan man også skelne espresso fra te.

| Begreb | Forklaring |
|---|---|
| **Embedding** | Listen af tal, en model laver ud af en tekst |
| **Dimension** | Antal tal i listen: 384, 768 eller 1024. Afhænger af **modellen**, ikke tekstens længde |
| **Cosine similarity** | Mål for, om to pile peger samme vej. 1 = samme retning |
| **Qdrant** | Vektordatabasen |
| **Collection / point** | "Tabel" / "række" med id, vektor og **payload** (almindelige data) |
| **Ollama** | Kører modellen lokalt. `bge-m3` (1024 tal) er bedst til dansk ifølge materialet |
| **Score threshold** | Den grænse, man selv sætter for "tæt nok på" |

**`LIKE '%billig kaffe%'` mod vektor:** MySQL finder kun de præcise bogstaver i den rækkefølge. "kaffe billig" giver nul.

**Den vigtige fælde:** En vektordatabase finder *altid* det nærmeste. Søg på "rumfart" i kaffesider, og du får kaffe. Den siger aldrig "ingen resultater". Grænsen er dit ansvar.

**Giver:** finder synonymer og forskellige formuleringer. **Koster:** en model at køre, et indeks at holde ved lige, svært at forklare hvorfor noget blev fundet, dårlig til præcise koder og navne. Store databaser søger *tilnærmet* for at være hurtige (ud over pensum, kilde: https://qdrant.tech/articles/what-is-a-vector-database/).

**Lagene i Session 19:** `server.js` (HTTP) → `notesService.js` (bestemmer rækkefølgen MongoDB → Ollama → Qdrant) → tre filer i persistence. Endpoint: `GET /v1/notes/search?q=kaffe`. 400 uden `q`, 503 hvis søgningen er nede.

**Kunne vi have brugt det?** Vi har det ikke, og det er et rigtigt fravalg. Vi leder efter præcise ting: dato, artist, show. Dér er "næsten rigtigt" en fejl, og korrekthed har veto. Et muligt senere sted er søgning i frie noter eller gamle mails.

---

# DEL B · INFRASTRUKTUR

## 11. Terminal og Linux (`terminal-linux`) – pensum

**Kort:** Terminalen er kontrolpanelet: Man skriver, hvad maskinen skal gøre. (Session 2, kursets GitHub)

**De tre spørgsmål man altid stiller:** Hvor er jeg? `pwd`. Hvad er her? `ls -la`. Hvordan flytter jeg mig? `cd`.

| Opgave | Kommando |
|---|---|
| Læs en fil | `cat`, `less`, `head`, `tail` |
| Opret / kopiér / flyt / slet | `mkdir`, `touch` / `cp` / `mv` / `rm` (`rm -r` sletter mapper uden papirkurv) |
| Hjælp | `man ls`, `ls --help` |
| Installér program | `sudo apt update`, `sudo apt install tree` |

**Absolut sti** starter fra roden: `/home/abc`. **Relativ sti** starter, hvor du står: `../docs`.

**Rettigheder:** `rwx` = read, write, execute, for tre grupper: ejer, gruppe, alle andre.
`-rwxr-x---` læses: ejeren må alt; gruppen må læse og køre; andre må intet. `chmod +x script.sh` gør en fil kørbar. (Talformen 750 er ud over pensum: r=4, w=2, x=1.)

**`sudo`** kører én kommando som administrator. Man arbejder som almindelig bruger og løfter kun rettighederne, når det er nødvendigt. Det er samme tanke som *least privilege* i sikkerhed.

**Pakkehåndtering** er samme idé overalt: `apt` (Ubuntu), `brew` (Mac), `choco`/`winget` (Windows), `npm` og `pip` til biblioteker. I en Dockerfile hedder det `RUN npm ci`.

**Hvorfor det er med i faget:** En AI-agent har ingen magisk adgang. Den kører de samme kommandoer. Kan du læse dem, kan du kontrollere den.

**Kobling:** Vores Docker-containere er Linux, og CI-tests kører via kommandoer. Vi har brugt Claude Code, som arbejder i terminalen.

---

## 12. Git (`git`) – valgt

**Kort:** Git gemmer snapshots af projektet, så man kan se, hvem der ændrede hvad, og gå tilbage.

**Arbejdsgangen:** `git clone` (hent) → ret → `git status` (hvad er ændret?) → `git add .` (vælg) → `git commit -m "…"` (gem et snapshot lokalt) → `git push` (send til GitHub).

| Begreb | Forklaring |
|---|---|
| **Repository** | Projektet med hele historikken |
| **Commit** | Ét gemt snapshot med besked |
| **Branch** (ud over Session 2) | En sidevej, hvor man kan arbejde uden at forstyrre `main` |
| **Pull request** (ud over Session 2) | "Vil I kigge på min gren, før den flettes ind?" |
| **PAT** (personal access token) | En nøgle i stedet for password, med afgrænset adgang og udløbsdato |
| **.gitignore** | Liste over filer, Git skal lade ligge, fx `.env` |

**Git er ikke GitHub:** Git er værktøjet på din maskine. GitHub er et sted at dele.

**Historikken glemmer ikke.** Slettes et password i en ny commit, ligger det stadig i den gamle og i alle kloner. Det binder Git sammen med sikkerhed (Session 20).

**Styrker:** fuld historik, parallelt arbejde, sporbarhed. **Svagheder:** konflikter, når to retter det samme; dårlig til store binære filer; historikken gemmer også fejltagelser.

**Vores (Rapport kap. 9):** Hver feature har sin egen Spec Kit-mappe. Kun feature 001-003 fik også sin egen gren, selv om rapporten 9.1 siger, at alle gjorde. `main` har 537 commits, og GitHub Actions kører lint og tests automatisk. `.env` er ignoreret, og historikken har ingen commit, hvor den er med.

---

## 13. Bash og HTTP (`bash-http`) – pensum

**Kort:** Små værktøjer, der kan én ting, kædes sammen. Og HTTP er sproget, programmer taler på nettet. (Session 3)

**Tre strømme:** *stdin* (ind), *stdout* (ud), *stderr* (fejl). **Pipe** `|` sender den enes output ind i den næste. `>` overskriver en fil, `>>` tilføjer.

**Lærerens hovedeksempel: de fem travleste IP-adresser i en log**
```bash
cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | head -5
```
Sagt højt: tag første kolonne → sortér, så ens står sammen → tæl ens → sortér efter tal, størst først → vis fem.
**Fælde:** `uniq` fjerner kun dubletter, der står *lige efter hinanden*. Derfor skal `sort` komme før.

**Andre begreber:** `grep` (find linjer), `wc -l` (tæl linjer), `find` (find filer), **exit code** (`echo $?`, 0 = gik godt), **miljøvariabel** (`$TOKEN`), **PATH** (hvor maskinen leder efter programmer).

**HTTP-kald består af:** metode + URL + headers + evt. body. **Svaret:** statuskode + headers + body.

| `curl`-del | Gør |
|---|---|
| `-I` | Vis kun headers |
| `-X POST` | Vælg metode |
| `-H "…"` | Send en header |
| `-d '{…}'` | Send data |
| `-w "%{http_code}"` | Vis statuskoden |

**Bearer token:** `curl -H "Authorization: Bearer $TOKEN" …`. *Bearer* betyder ihændehaver: Den, der *har* tokenet, har adgangen, ligesom en biografbillet. Derfor hentes det fra en miljøvariabel og skrives aldrig i koden.

**`report.sh` (Session 5):** `set -euo pipefail` = stop ved første fejl, ved manglende variabel og ved fejl midt i en pipe. Det er god praksis, fordi et script ellers fortsætter på et forkert grundlag.

**Kobling:** Når vores frontend henter artister, sker præcis det samme som med `curl`. Vores healthcheck bruger exit code: 0 = databasen er klar.

---

## 14. Netværk (`netvaerk`) – pensum

**Kort:** En klient spørger, en server svarer, og imellem dem kan alt gå galt. (Session 4)

**Rejsen, når man trykker Enter** (dagens bedste fortællespørgsmål):
1. **Navn → adresse.** DNS slår `github.com` op og får en IP. `/etc/hosts` på egen maskine tjekkes først.
2. **Adresse → maskine.** Pakkerne finder vej til IP'en.
3. **Port → program.** Porten vælger det rigtige program på maskinen.
4. **Programmet behandler kaldet** og kalder måske selv en database.
5. **Svaret kommer retur**, hvis alt går godt.

**Billede:** IP er gadeadressen, porten er lejlighedsnummeret, DNS er telefonbogen.

| Port | Bruges til | | Vores porte | |
|---|---|---|---|---|
| 80 | HTTP | | 5173 | Frontend |
| 443 | HTTPS | | 3000 | Backend |
| 22 | SSH | | 8080 | Swagger UI |
| 5432 | PostgreSQL | | 8025 / 1025 | Mailpit web / mail |

- Kun ét program pr. port. Ellers: *address already in use*.
- **localhost / 127.0.0.1** = kun mig selv. **0.0.0.0** = tag imod fra alle.
- **DNS giver mere end en fast IP:** Navnet er stabilt, selv om serveren flytter, og ét navn kan pege på flere maskiner (load balancing).
- **SSH** er samme rejse, men man får en terminal på den anden maskine.

### Når det går galt

| Fejl | Betyder |
|---|---|
| **Connection refused** | Maskinen svarede, men intet program lytter på porten |
| **Timeout** | Intet svar. Du ved ikke hvorfor |
| **Partial failure** | Noget af det skete, og du kan ikke vide hvad |

**Eksemplet, du skal kunne:** Du sender `POST /charge`. Kortet bliver trukket. Svaret går tabt. Klienten ser en timeout. Den kan **ikke** skelne "svaret forsvandt" fra "det skete aldrig". Prøver den igen, kan kunden betale to gange. **Løsning:** timeout + retry + idempotens, fx et unikt nummer på betalingen, så serveren genkender den.

**Vores:** Mail er vores sted for partial failure. Databasen kan være gemt, mens mailen fejler. Vi har valgt, at en fejlet mail ikke må rulle arbejdet tilbage: Tjek-up-mailen til agenten sendes først, når databasen har gemt, og opgaven ligger under "Opgaver" uanset hvad. Fejlede mails skrives i loggen, men der er ingen automatisk genudsendelse i koden. *Forbedring:* en kø med genforsøg, eller at gemme "mail skal sendes" sammen med ændringen (mønstret **outbox**, arkiveret session x18).

---

## 15. Docker og Compose (`docker`) – valgt

**Kort:** Docker pakker et program med alt, det skal bruge, så det kører ens overalt. Compose starter flere sammen. (Session 5)

| Begreb | Forklaring | Billede |
|---|---|---|
| **Image** | Frossen skabelon, kan ikke ændres | Opskriften / kageformen |
| **Container** | En kørende udgave af et image | Kagen |
| **Dockerfile** | Trinene, der bygger imaget | Fremgangsmåden |
| **Layer** | Hvert trin gemmes og genbruges (cache) | Allerede hakkede løg |
| **Volume** | Data, der overlever containeren | Køleskabet |
| **Port mapping** `-p 8080:80` | *vært:container* | Dørklokke udenfor → rum indenfor |
| **Service** | Én del i Compose | |
| **Healthcheck** | Fast test af, om en service virker | Pulsen |

**Dockerfile:** `FROM` (udgangspunkt) → `WORKDIR` (mappe) → `COPY` → `RUN` (ved bygning) → `CMD` (ved start). Kopiér `package.json` og installér *før* resten af koden. Så skal pakkerne ikke hentes igen, hver gang en linje ændres.

**Livscyklus:** run → running → stop → start → rm. `docker compose up --build` starter alt, `down` fjerner containerne. Volumes bliver, medmindre man skriver `down -v`.

### Container eller virtuel maskine?
En **VM** emulerer en hel computer med eget styresystem: tung, men stærkere adskilt. En **container** deler værtens kerne: let og hurtig, men svagere adskilt. På Mac og Windows kører Docker selv i en lille Linux-VM (ud over pensum, kilde: https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/).

### To ting, der altid driller
1. **Navne:** Inde i Compose-netværket finder services hinanden ved **servicenavn**: `db:5432`. Udefra bruger man `localhost`. Browseren kører *uden for* Docker, så frontend-koden skal kalde `localhost:3000`, ikke `backend:3000`.
2. **Startet er ikke klar:** `depends_on` alene venter kun på, at containeren er *startet*. En database bruger flere sekunder på at blive *klar*. Løsning: healthcheck + `condition: service_healthy`, eller at koden prøver igen.

**Vores (Rapport 9.3):** Fem services: `db`, `backend`, `frontend`, `mailpit`, `swagger`. `db` tjekkes med `pg_isready`, og backend venter på `service_healthy` for databasen og på, at Mailpit er startet (`service_started`). Det er præcis pensums rigtige løsning. Data ligger i volumen `pgdata`.
- **Svaghed:** Det er en *udviklingsopsætning*: `npm run dev`, kildekode monteret udefra, udviklingslogin slået til. Rapporten siger det selv. *Produktion kræver:* byggede images, ingen Mailpit eller åbent Swagger, HTTPS foran, backup.
- **Svaghed:** Rapporten skriver, at systemet starter "ens på alle maskiner". Men `mailpit` og `swagger-ui` har intet versionsnummer, så to maskiner kan få hver sin udgave. *Løsning:* skriv versionen på, som vi gør med `postgres:18-alpine`.
- **Præcisering:** "Er databasen ikke healthy, starter systemet ikke" gælder backend og frontend. Database og Mailpit starter stadig.

---

## 16. Cloud (`cloud`) – pensum

**Kort:** Lej computerkraft i stedet for at eje den, og vælg, hvor meget du selv vil passe. (Session 5)

| | Du styrer | De styrer | Eksempel | Pizza-billedet (ud over pensum) |
|---|---|---|---|---|
| **On-premises** | Alt | Intet | Egen server i kælderen | Lav den selv hjemme |
| **IaaS** | Styresystem, programmer, data | Maskiner og netværk | En rå virtuel maskine | Køb dej og bag selv |
| **PaaS** | Din kode og data | Resten: drift, skalering, opdateringer | Azure App Service (ud over pensum) | Få den leveret |
| **SaaS** | Kun dine data og indstillinger | Alt andet | Gmail, GitHub, **SystemOne** | Spis på restaurant |

| | On-prem | Cloud |
|---|---|---|
| Økonomi | Stor udgift først (capex) | Løbende betaling (opex) |
| Kapacitet | Fast | Elastisk, op og ned |
| Drift | Dit problem | Mest deres |
| Risiko | Hardware dør, få folk kan det | **Vendor lock-in**, løbende regning, hvor ligger data? |

**Der er ingen universel vinder.** Lærerens tre cases (svarene er min vurdering):
- *Startup med en MVP:* PaaS. Hurtigt i gang, lille regning, ingen driftsfolk.
- *Hospital med patientjournaler:* On-prem eller privat/europæisk cloud. Kontrol og lovgivning vejer tungest.
- *Webshop med Black Friday:* Cloud. Man lejer 20 gange kapaciteten i tre dage.

**Vores (Rapport 5.1, 9.5):** Vi kører lokalt; cloud er bevidst uden for scope. Anbefalingen er **Azure**, fordi The Bank Live allerede bruger Microsoft 365: ét login, én leverandør.
- **Kritisk punkt:** Det øger afhængigheden af Microsoft. *Forsvar:* Alt kører i containere og på standard-PostgreSQL, så vi kan flytte. Det mest bundne bliver login.
- Et fornuftigt valg er PaaS: containerne i en administreret tjeneste og en administreret PostgreSQL med backup. The Bank Live har ikke folk til at passe servere (min vurdering).
- Freelancernes data er persondata, så hosting i EU, en databehandleraftale og en slettepolitik skal være på plads (ud over pensum).

---

## 17. Sikkerhed (`sikkerhed`) – valgt

**Kort:** Hvem er du, hvad må du, og hvor ligger nøglerne?

**Dagens spørgsmål (Session 20, kursets GitHub):** *Hvor ligger jeres secrets, og hvem kan læse dem lige nu?*

### Authentication og authorization
| | Authentication (autentificering) | Authorization (autorisation) |
|---|---|---|
| Spørgsmål | Hvem er du? | Hvad må du? |
| Billede | Pas i lufthavnen | Boardingpas til netop dit fly |
| Fejlkode | **401** | **403** |
| Vores | Engangskode, udviklingslogin | Rollerne medarbejder og administrator |

**Fælde:** 401 hedder "Unauthorized", men handler om autentificering.

(Forskellen på 401/403 og scopes står i curriculum og en tidligere udgave af Session 20; den endelige udgave lægger vægten på secrets.)

**Token:** et adgangskort. Det har **scopes** (hvad det må), en **udløbsdato** og en **ejer** (alt ser ud, som om *du* gjorde det).
**Least privilege:** Giv kun den adgang, der er brug for. Derfor havde GitHub-tokenet i Session 10 kun læseadgang.

### Secrets
En **secret** er alt, der giver adgang: password, API-nøgle, token.
- **Aldrig i:** kode, Git, Docker-image, logfiler eller **frontend** (alle kan trykke "vis kilde").
- **Godt nok lokalt:** `.env`, som står i `.gitignore`, plus `.env.example` med navne uden værdier.
- **I drift:** en secrets manager, fx Azure Key Vault eller HashiCorp Vault (Key Vault er ud over pensum).
- **`.env` beskytter mod Git, ikke mod maskinen.** Alle med adgang til Docker kan læse værdierne med `docker compose config` eller `docker inspect`.

### Når en secret er lækket: rækkefølgen er svaret
1. **Tilbagekald den, og lav en ny.** Altid først.
2. Find ud af, om den er blevet brugt.
3. Fortæl det til dem, det går ud over.
4. Fjern den fra koden, og sørg for, at det ikke sker igen.

At slette den i en ny commit er **ikke** nok. Den ligger i historikken og i alle kloner, og bots scanner offentlige repos inden for minutter.

**Skattejagten (Session 20): fem steder, folk gemmer secrets forkert**

| Sted | Hvem kan se den? |
|---|---|
| Password direkte i `docker-compose.yml` | Alle med repoet |
| `.env` committet og slettet igen | Alle med repoet, via historikken |
| `ENV` i Dockerfile | Alle med repoet **og** alle med imaget |
| Token i `frontend/app.js` | **Alle besøgende.** Den værste |
| Password i en URL i README | Alle med repoet |

### Login: session, SSO, OAuth og OIDC (ud over pensum, men brugt i projektet)
- **Session-cookie:** Efter login får browseren et tilfældigt nummer i en cookie. Serveren slår det op. Let at tilbagekalde. `httpOnly` = JavaScript kan ikke læse den. `secure` = kun over HTTPS. `sameSite` = sendes ikke med fra fremmede sider.
- **JWT:** et underskrevet token med oplysningerne i sig selv. Intet opslag, men svært at tilbagekalde før udløb, og indholdet kan læses af alle, der har det.
- **SSO** (single sign-on): ét login til flere systemer, fx Microsoft-kontoen.
- **OAuth 2.0:** *autorisation*. Giv en app begrænset adgang uden at udlevere password. **Access token** = adgangskortet. **Refresh token** = giver et nyt, når det udløber.
- **OpenID Connect (OIDC):** *autentificering* oven på OAuth. **ID token** = hvem du er.
- **Entra ID** er Microsofts udgave. Appen registreres og får et client ID og en redirect URI.

**Flowet sagt i fem skridt** (kilde: https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow):
1. Klik på "Log ind med Microsoft". Browseren sendes til Microsoft.
2. Man logger ind *dér*. Vores system ser aldrig passwordet.
3. Microsoft sender browseren tilbage med en kortlivet kode.
4. Koden byttes til tokens. **PKCE** sikrer, at kun den, der startede, kan bytte.
5. Systemet læser ID-tokenet, finder brugeren og opretter sin egen session.

### OWASP Top 10 (ekstra læsning i Session 7)
De mest udbredte svagheder i webapps, udgave 2025: A01 brudt adgangskontrol · A02 forkert opsætning · A03 usikre afhængigheder/leverandørkæde · A04 svag kryptering · A05 injection · A06 usikkert design · A07 fejl i login · A08 manglende integritetskontrol · A09 mangelfuld logning og alarmer · A10 dårlig håndtering af fejl (kilde: https://top10.owasp.org/2025/0x00_2025-Introduction).

**Injection** kort: Brugerens tekst bliver kørt som kommando. **Løsning:** parametriserede forespørgsler, hvor data og SQL sendes hver for sig. Lærerens eksempler og vores egen kode gør det.

**Vores (Rapport 9.4–9.5):**

| Tiltag | Hvad det beskytter mod |
|---|---|
| Secrets i miljøvariabler, `.env.example` uden værdier | Nøgler i Git |
| Rettigheder tjekkes i backend, ikke kun i frontend | At man kalder API'et direkte uden om knapperne |
| Kun et *hash* af session-tokenet i databasen | At en lækket database giver adgang |
| `httpOnly`, `sameSite strict`, `secure` i produktion | Tyveri og misbrug af cookies |
| Engangskode: 10 minutter, 5 forsøg | Gætteri |
| Altid svar 202 på "send kode" | At man kan afprøve, hvilke mails der findes |
| Begrænsning af antal forsøg pr. IP | Automatiseret gætteri |

**Svagheder og ærlige svar:**
- **SSO er ikke bygget.** Der er kun et udviklingslogin, og det skal være slukket i drift. *Forsvar:* Det kræver adgang til The Bank Lives Microsoft-opsætning. Vi har samlet login ét sted, så det kan skiftes.
- **Afsnit 9.4 kan læses, som om SSO findes** ("har vi valgt"). 9.5 siger klart, at det er uden for scope. Sig det selv, før du bliver spurgt.
- **Gruppens viden om sikkerhed er begrænset, og en del kom fra AI.** Rapporten siger det og anbefaler en uafhængig gennemgang. Krav I26 er noget andet: Det kræver, at sikkerheden *dokumenteres*, fx mod OWASP Top 10, og det er ikke gjort. Åbenheden er et godt svar, hvis du samtidig kan forklare de syv tiltag ovenfor.
- **Tælleren for loginforsøg ligger i hukommelsen.** Med to backends tæller de hver for sig.
- **Kun to roller.** Koordinator er en *udpegning*, ikke en rolle. Det er bevidst, fordi ansvaret skifter mellem personer.

---

## 18. Hvordan emnerne følger op på hinanden

| Du har lavet… | …næste naturlige skridt | Fordi |
|---|---|---|
| Decisions, boundaries, conventions | Kvalitetsattributter | De afgør, om beslutningerne er gode |
| Kvalitetsattributter | Scenarier og derefter valg af arkitekturstil | Stilen skal købe de rigtige attributter |
| REST-API | Kontrakt og versionering | Når andre end én selv bruger det |
| OpenAPI | Automatisk kontrol af kald og svar | Så spec og kode ikke glider fra hinanden |
| Relationel database | Indeks, cache eller søgemotor ved siden af | Når læsning bliver for langsom |
| Docker Compose | Cloud og automatisk udrulning | Når andre end udviklerne skal bruge det |
| `.env` | Secrets manager | Når det kører på en server |

---

## 20. Lærerens egne spørgsmål med korte svar

Svarene er formuleret af mig ud fra materialet, medmindre andet står.

### De fem "dagens spørgsmål"
1. **S11:** *AI kan ændre et API på 30 sekunder. Hvorfor er det så dyrt?* Koden er billig. Koordineringen med klienter, man ikke styrer, er dyr.
2. **S12:** *AI'en skrev specifikationen på få sekunder. Passer den, og hvem opdager det, hvis ikke?* Ingen, medmindre man tester mod den. Hos os opdager backenden forkerte **kald**, men ikke forkerte **svar**.
3. **S18:** *Hvordan finder databasen siden om løb, når jeg søger på "motion"?* Tekst bliver til tal, og ens betydning ligger tæt.
4. **S19:** *Hvad skal der til, for at notes-servicen finder espresso, når jeg søger på "kaffe"?* En model, der laver embeddings, en vektordatabase og et application-lag, der styrer rækkefølgen.
5. **S20:** *Hvor ligger jeres secrets, og hvem kan læse dem lige nu?* I `.env` på vores egne maskiner, ikke i Git. Alle med adgang til maskinens Docker kan læse dem.

### Session 3–5
- *Hvordan ved GitHub, at kaldet kom fra dig, og hvor bor tokenet?* Af tokenet i `Authorization`-headeren. Det bor i en miljøvariabel, ikke i scriptet.
- *Hvad skete der mellem Enter og svaret?* DNS → IP → port → program → svar.
- *Hvorfor kan klienten ikke skelne et tabt svar fra arbejde, der aldrig blev gjort?* Fordi begge ligner stilhed.
- *Hvad giver DNS, som en fast IP ikke gør?* Et stabilt navn, når maskinen skiftes, og mulighed for flere maskiner bag ét navn.
- *Startup, hospital, Black Friday: on-prem eller cloud?* Se afsnit 16.

### Session 6–7
- *Hvad er sværest at ændre i systemet, og hvordan ved du det?* Tæl, hvor mange steder der afhænger af det. Hos os: databasens form og selve rundeforløbet.
- *Arkitektur eller implementation?* Python som sprog: arkitektur. Adskilte `cli/` og `acp/`: arkitektur, det er en grænse. Et mappenavn: implementation, medmindre andre bygger på det. Pakkeværktøj: til diskussion. (Læreren giver ikke facit.)
- *Hvilken beslutning ville du gøre om?* Forslag: skrive kvalitetsattributterne som scenarier *før* koden, og give API'et en version fra start.
- *Hvad køber stilen, og hvad koster den?* Se tabellen i afsnit 3.

### Session 8–9
- *Hvor ligger lagene, og hvilken vej peger afhængighederne? Bevis det.* Læs importerne, ikke mappenavnene.
- *Hvor bor den ene linje, der bestemmer databasen?* I notes-servicen: `require`-linjen i `server.js`.
- *Hvilke filer skal **ikke** ændres, når databasen skiftes?* Presentation og, når det findes, application.
- *Hvorfor hører `trim` til i application?* Det er en regel om noter. Den skal gælde, uanset om noten kommer fra web eller et script, og uanset database.
- *Skift jeres eget projekt til MySQL. Hvilke filer rammes?* Se afsnit 4.

### Session 10–12
- *Er star (PUT) og unstar (DELETE) på GitHub idempotente?* Ja. To gange giver samme tilstand.
- *Hvorfor svarer GitHub 404 og ikke 403 på et privat repo?* 403 ville afsløre, at det findes (bekræftet i GitHubs dokumentation). Vores 202 på engangskoder er samme tanke.
- *Koster et 304-svar af rate limit?* Nej, ikke når kaldet er korrekt autoriseret.
- *Hvornår får man 405?* Når adressen findes, men metoden ikke er tilladt, fx DELETE på et issue.
- *Forskel på `/user` og `/users`?* Den ene er mig, den anden er samlingen.
- *Skitsér et REST-API til et lille domæne.* Øv dig på vores: `GET /shows`, `GET /shows/{id}`, `PATCH /shows/{id}`, `GET /artists/{id}/shows` med koder.
- *Find et sted, hvor spec og API ikke siger det samme.* Se svar-validering i afsnit 8.

### Session 18–19
- *Hvorfor `localhost:11434` fra computeren, men `ollama:11434` fra backend?* Inde i Compose bruger man servicenavnet. For en container er `localhost` den selv.
- *Volume eller ej: hvad mister man?* Uden volume mistes MongoDB-noterne for altid. Qdrant kan bygges igen. Ollama skal hente modellen igen.
- *Hvorfor ligger Ollama-filen i persistence?* Laget rummer alt, der taler med noget uden for programmet, ikke kun databaser.
- *Hvorfor samme id i begge databaser?* Så et søgeresultat kan findes i sandheden, og ret/slet rammer det rigtige.
- *Hvorfor passer upsert til både POST og PUT?* Den opretter eller overskriver, så indekset ender rigtigt begge gange.
- *Hvad sker der, hvis modellen skifter fra 1024 til 768 tal?* Tallene passer ikke ind i samlingen. Den skal slettes og bygges igen.
- *Hvad hvis man skrev til Qdrant først, og MongoDB fejlede?* Søgningen finder en note, der ikke findes.
- *Hvad skal brugeren have at vide, når indekset fejler?* At noten er gemt, men ikke kan findes i søgning endnu. Sandheden er i orden.
- *Hvorfor går `findAll` gennem application, når den bare sender videre?* Så presentation kun kender ét sted. Prisen er en tom mellemstation.
- *Hører `score_threshold` til i persistence eller application?* Jeg ville sige application: "tæt nok på" er en regel. Persistence sender bare tallet videre.

### Session 20
- *Hvad sker der, når et GitHub-token pushes til et offentligt repo?* GitHub kan stoppe pushet (push protection). Slipper det igennem, scanner både GitHub og bots det.
- *Hvilken af de fem secrets er værst?* Frontend-tokenet, for alle besøgende har det (lærerens svar).
- *Hvilken kan ikke fjernes med en ny commit?* Den slettede `.env`. Den skal tilbagekaldes (lærerens svar).
- *Hjælper det at fjerne `ENV` fra Dockerfilen, når imaget er pushet?* Nej, nøglen ligger i det gamle image. Tilbagekald den.
- *Hvad viser `docker compose config`?* Alle værdier i klar tekst (lærerens svar).
- *AI-agenten har læst jeres secrets. Er de lækket?* De er sendt til en tredjepart. At den skjuler dem i svaret, hjælper ikke, for den har allerede læst dem. Er de rigtige, så skift dem.

---

## 21. Hvad der ikke kunne afklares

- **Bilagsnumrene stemmer ikke.** Rapport 3.5 henviser til Bilag 26 for arkitekturdiagrammet, men i rapportens bilagsliste er Bilag 26 "Skabeloner fra The bank". I bilagsmappen er 26 + 27 arkitekturdiagrammerne, og skabelonerne ligger der ikke. Promptloggen er Bilag 23 i rapporten og 24 i mappen. Hav den rigtige fil klar til eksamen.
- **Session 13:** intet materiale nogen steder i kursets nuværende udgave.
- **Session 14–17 og 22–29:** Projektoplæg og bedømmelseskriterier er ikke skrevet i kursusmappen. Brug den tværfaglige opgavebeskrivelse i stedet.
- **Session 21:** Der findes et udkast om ADR og C4, men det er ikke i det endelige forløb. Spørg en medstuderende, om det blev gennemgået.
- **Den lokale mappe er ældre end kursets GitHub.** Ud over Session 20 er der kun små tekstforskelle i Session 18, README og curriculum.

## 22. Kilder uden for kursusmappen
Kursets GitHub: https://github.com/Ek-Ita-Swa-Iti/EK_ITA_SWA_2026_fall (Session 1, 2 og 20 på `master`; arkiv på `archive-x-sessions`; udkast på `session-21-documentation`; lærerens løsninger på `session-20-del3-loesning`). Øvrige: Fowler, Fielding, Cockburn, Zalando, MDN, Qdrant, Docker, Microsoft Learn, OWASP og GitHub Docs (https://docs.github.com/en/rest/using-the-rest-api/troubleshooting-the-rest-api, https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api), med links ved de enkelte afsnit.
