# 07 – Pensum i Systemudvikling (SU)

**Sådan læser du kortet:** Kortet dækker alt i mappen "Semester Pensum/Systemudvikling" og alle links i de to linkdokumenter. Pensum er facit. Det, der er hentet andre steder fra, er mærket "(ud over pensum)" med kilde. Bokse med **Jeres projekt** kobler stoffet til The Bank Live, fordi spørgsmålene formentlig tager udgangspunkt i det, I har lavet.

**Korte navne på kilderne**

| Kort navn | Materiale |
|---|---|
| Intro | Slides "1. Introduction to systems development" (48 slides) |
| Lec2 | Slides "Lec2 – sys ud", brugerrejser (28) |
| Lek3 | Slides "lek 3 kravstilling" (45) |
| AI-slides | Slides "AI og case" (54) |
| Spec II | Slides "spec driven II" (18, hvoraf slide 9-18 gentager user story-slides fra Lek3) |
| Lec11 | Slides "Lec 11 QA classic and AI" (52) |
| Lec12 | Slides "Lecture 12 domain model and ibrugtagning" (51) |
| Brugerrejsebogen | "Øjenåbnende brugerrejser – trin for trin", kap. 2-3 (s. 12-21) og kap. 6 (s. 42-49) |
| Fowler | "UML Distilled", uddraget om use cases (PDF'ens egne sidetal er 79-83) |
| Valente kap. 3, 4, 10 | softengbook.org: krav, UML-modeller, DevOps (link-pensum) |

---

## 0. Overblik

### Faget på et minut
Systemudvikling handler om vejen fra et problem i virkeligheden til et system, folk faktisk bruger. Den røde tråd er:

**brugerrejse → krav (user stories, use cases, kravspec) → model (domænemodel, klassediagram) → bygge (Scrum, spec-driven, AI) → kvalitetssikring (test, review) → ibrugtagning og drift**

AI ændrer, hvordan vi kommer gennem trinene. Den fjerner ikke behovet for krav, design og kvalitet (Intro, slide 47).

### Læringsmålene (Intro, slide 9) – det er dem, du bliver bedømt på

| Mål | Indhold | Afsnit her | I jeres projekt |
|---|---|---|---|
| A | Designe og modellere brugerrejser | 2 | Rapport afsnit 5.3, Bilag 12 |
| B | Opstille krav til informationssystemer | 3, 4, 5 | Rapport afsnit 7.3, Bilag 14, 15 og 18 |
| C | Anvende domænemodel til forretningsdomæner | 8 | **Ingen domænemodel i rapporten.** Der er en `data-model.md` pr. feature i koden |
| D | Kvalitetssikring: testtyper og review | 9 | Rapport afsnit 9.5 |
| E | Idriftsættelse og vedligehold | 10, 11 | Rapport afsnit 9.3-9.6 |

Studieordningen (Intro, slide 7-8) nævner også use cases, validering og verificering, compliance (interne regler og ekstern lovgivning, fx GDPR) og produktmodning.

### Hvad underviseren lægger vægt på
Det her går igen på tværs af slides:

1. **"Verify before you trust"** er kaldt den vane, der betyder mest for alt med AI i kurset (Lek3, slide 42).
2. **"The agent helps with the work; the group owns the requirements and the decisions."** (AI-slides, slide 39).
3. **Test giver evidens, ikke bevis** (Lec11, slide 19 og 52).
4. **Verificering er ikke validering.** Et system kan bestå alle test og stadig være det forkerte system (Lec11, slide 10).
5. **Lad ikke AI rette sine egne lektier** (Lec11, slide 34).
6. **Mennesker er en del af informationssystemet.** "People" er fremhævet med grønt (Intro, slide 26).
7. **Use cases er tekst, ikke diagrammer** (Lek3, slide 11).
8. **Domænemodel er analyse, klassediagram er design** (Lec12, slide 6 og 51).
9. **Ibrugtagning er mere end kode:** data, brugere og support (Lec12, slide 38 og 51).

### Spørgsmål, underviseren selv stiller i slides
De er gode bud på, hvad du kan blive spurgt om.

| Spørgsmål | Hvor |
|---|---|
| Hvad vil man opnå med brugerrejser, og hvad kan de bruges til i systemudvikling? | Intro, slide 48 |
| Hvor i forløbet hjælper AI mest, og hvor er det risikabelt? | Intro, slide 47 |
| Hvor mange har problemet? Hvilke personahypoteser har I, og hvordan validerer I dem? | Lec2, slide 6 |
| Hvad ville I anbefale at ændre ud fra mønstrene? | Lec2, slide 25 |
| Hvordan ved vi, at det virker? | Lec11, slide 4 |
| Tre fordele og tre ulemper ved automatiske test? | Lec11, slide 24 |
| Hvad kan være problemet med code coverage? | Lec11, slide 25 |
| Hvad gjorde I for QA, hvad er evidensen, og hvad mangler? | Lec11, slide 46 |
| Hvad byggede AI, hvad kontrollerede et menneske, og hvad besluttede agenten selv? | Lec11, slide 47 |
| Bruger systemet AI, mens det kører? Hvor kunne det, og hvor burde det ikke? | Lec11, slide 47 |
| Hvilke 5 test ville I tilføje til jeres vigtigste user story? Top 3-handlinger før produktion? Hvem beslutter? | Lec11, slide 48 |
| Systemet kører med `docker compose up`. Kunne kunden bruge det i morgen? | Lec12, slide 4 og 45 |
| Hvem kontrollerede AI'ens datamodel mod forretningen? Hvilke beslutninger tog AI, som kunden burde have taget? | Lec12, slide 27-28 |
| Hvem ejer koden, AI skrev? Er det nok at forstå spec og test? | Lec12, slide 40 |
| Go eller no-go, de tre største blokeringer, og hvilken go-live-strategi? | Lec12, slide 50 |

---

## 1. Udviklingsmetoder (`udviklingsmetoder`)

### Grundbegreber

| Begreb | Betydning |
|---|---|
| Software | Programmer og data, der fortæller en computer, hvordan den løser bestemte opgaver (Intro, slide 22) |
| Informationssystem | Software + hardware + data + **mennesker** (Intro, slide 26) |
| Softwareudvikling | At bygge selve softwaren |
| Systemudvikling | Bredere: hele vejen fra idé og krav til idriftsættelse, inkl. mennesker og arbejdsgange (Intro, slide 27-28) |
| SDLC (software development life cycle) | Livscyklussen: planlægning, analyse, design, implementering, test og integration, vedligehold (Intro, slide 24) |
| Procesmodel | En fast måde at organisere arbejdet på: "way of working" og best practice (Intro, slide 38) |

**Hvorfor går det galt?** Tre perspektiver (Intro, slide 29-36):

- **Slutbruger:** systemet er svært at bruge, langsomt, fejlfyldt eller rammer ikke behovet.
- **Kunde:** det bliver for dyrt, for sent eller irrelevant, fordi forretningen har ændret sig.
- **Udvikler:** tid og budget presser kvaliteten, og brugerne ved ikke altid, hvordan de skal bede om det, de har brug for.

### Modellerne

| Model | Idé | Styrker | Svagheder | Passer når |
|---|---|---|---|---|
| **Vandfald** (Intro, slide 39) | Faser i rækkefølge: krav → design → implementering → integration og test → deployment → vedligehold. Slidet viser også en udgave med pile tilbage fra vedligehold til tidligere faser | Overskueligt, god dokumentation, let at styre | Fejl i krav opdages sent, dyrt at ændre, kunden ser først noget til sidst | Krav er stabile og kendte |
| **V-model** (Intro, slide 41) | Hver udviklingsfase har en tilsvarende test, som planlægges samtidig | Test tænkes ind fra start, tydelig sporbarhed | Stadig sekventiel og tung | Krav til sikkerhed og dokumentation |
| **Inkrementel** (Intro, slide 42) | Systemet leveres i dele, og hver del virker | Værdi tidligt, mindre risiko pr. levering | Kræver, at arkitekturen kan rumme delene | Systemet kan deles op |
| **RAD** (Intro, slide 42) | Inkrementel model med meget kort udviklingstid og hurtige prototyper | Hurtig, brugerne er tæt på | Begrænset dokumentation, kræver engagerede brugere | Mindre, afgrænsede systemer |
| **Prototyping** (Intro, slide 42) | Byg en foreløbig udgave, få feedback, forbedr | Afklarer uklare krav | Prototypen kan ende som "produktet" | Krav er uklare |
| **Spiral** (Intro, slide 42) | Gentagne runder, hver med risikoanalyse (Boehm, 1988) | Håndterer risiko tidligt | Kræver ekspertise i risikovurdering | Store, risikofyldte projekter |
| **Concurrent** (Intro, slide 42) | Aktiviteter kører sideløbende og skifter tilstand, fx "under udvikling" og "afventer ændringer" | Viser projektets reelle status | Svær at overskue | Mange samtidige aktiviteter |
| **Scrum** (Intro, slide 40; Lek3, slide 14-15) | Agil: korte sprints, der hver leverer et inkrement | Hurtig feedback, tåler ændringer | Kræver en tilgængelig kunde og disciplin, mindre dokumentation | Krav ændrer sig |

Slide 42 nævner kun navnene på inkrementel, RAD, prototyping, spiral og concurrent. Forklaringerne af dem er (ud over pensum, kilder: https://en.wikipedia.org/wiki/Software_development_process og https://cpske.github.io/ISP/resources/Software-Process-Pressman.pdf) samt almen faglig viden.

Slidet deler dem i to grupper: **prescriptive** (vandfald, inkrementel, RAD) med planlagt rækkefølge og **evolutionary** (prototyping, spiral, concurrent), hvor produktet vokser gennem gentagelser.

**V-modellens par** – lær dem udenad:

| Udviklingsfase | Testes med |
|---|---|
| Kravanalyse | Accepttest |
| Systemdesign | Systemtest |
| Arkitekturdesign | Integrationstest |
| Moduldesign | Enhedstest |
| Kodning | Bunden af V'et |

### Scrum i detaljer
- **Roller:** Product Owner (ejer og prioriterer product backlog), Scrum Master (hjælper processen) og udviklingsteamet. *Slide 14 i Lek3 skriver "Project Owner". Det rigtige navn er Product Owner, som også står på Intro, slide 40.*
- **Artefakter:** product backlog, sprint backlog og inkrement.
- **Møder:** sprint planning, daily scrum, sprint review (vis produktet) og retrospective (forbedr samarbejdet).
- **Empirisk:** man lærer af forsøg og iagttagelser i stedet for at følge en fast opskrift (Lek3, slide 14).
- **Sprintlængde:** typisk 1-4 uger. **Korte** sprints giver hurtigere feedback og mindre tid i den forkerte retning. **Lange** sprints giver mere arbejdsro og mindre mødetid (Lek3, slide 15).

### Styrker og svagheder: plan eller agilt?
Planstyret passer, når kravene er kendte, og fejl er dyre. Agilt passer, når kravene ændrer sig. Slidet siger det forsigtigt: agilt er *nogle gange* at foretrække (Lek3, slide 8).

> **Jeres projekt.** Rapporten nævner ikke en udviklingsmetode som Scrum eller vandfald. Et ærligt svar: "Vi arbejdede iterativt, én feature ad gangen med egen spec og branch, styret af Spec Kit. Vi kørte ikke Scrum med sprints og faste roller. Hver feature lignede et lille vandfald (spec → plan → tasks → kode), men samlet var det inkrementelt." Der ligger seks features i `specs/` på `main`.

**Hænger sammen med:** krav (hvor meget skrives på forhånd), test-qa (V-modellen), spec-driven og ibrugtagning (DevOps).

---

## 2. Brugerrejse (`brugerrejse`)

### Hvad er det?
En **kronologisk kortlægning af det forløb, en bruger går igennem for at nå et bestemt mål**. Den viser brugerens handlinger, tanker og følelser, og hvor det går galt (Brugerrejsebogen, kap. 2). Kunderejse, servicerejse og borgerrejse er det samme. Forskellen er kun, hvem der rejser (s. 16).

**Hvorfor "rejse"?** Metaforen flytter fokus fra destinationen til selve forløbet, og den rejsende har en forventning, som ikke altid bliver indfriet (s. 14).

### Hvornår og til hvad?
Når I skal forstå et problem fra brugerens side, før I laver krav. Problemer ser anderledes ud indefra. I bogen undrer teaterdirektøren sig over klager, selvom anmeldelserne er gode. Brugerrejsen viser, at det handler om parkering og service, ikke om forestillingen (s. 15).

I systemudvikling bruges den som bro til kravene: en pain peger på et behov, som bliver til en user story.

### Begreber

| Begreb | Betydning |
|---|---|
| Touchpoint (kontaktpunkt) | Et punkt, hvor brugeren er i kontakt med virksomheden: brev, hjemmeside, skilt, opkald, person |
| Pain | Der, hvor det "gør mest ondt", altså hvor de negative følelser er stærkest |
| Gain | Højdepunkt, hvor brugeren "vinder" |
| Moment of truth | De touchpoints, der vejer tungest for det samlede indtryk. Ofte ét punkt, der afgør, om brugeren får eller mister tillid (Lec2, slide 20) |
| Persona | Fiktiv, men researchbaseret repræsentation af en brugertype (Lec2, slide 7) |
| Personahypotese | Et bud på en persona, som I tester undervejs |
| Affinity diagram | Data grupperes efter lighed, så man finder temaer på tværs af informanter (Lec2, slide 23) |

### Sådan gør man: faserne
Bogen har fire faser. Underviseren har lagt fase 0 og 5 til (Lec2, slide 4).

| Fase | Hvad sker der? |
|---|---|
| 0a | Hvilket problem vil I udforske? |
| 0b | Hvem er det et problem for? Lav personahypoteser |
| 1. Research | Formål, desk research, afgrænsning, valg af metode og informanter |
| 2. Kortlægning | Data fra brugerne sorteres i touchpoints, pains, gains og moments of truth |
| 3. Analyse | Sammenlign rejserne, og find mønstre, fx med affinity diagram. Hæng jer ikke i særtilfælde |
| 4. Forbedring | Anbefalinger ud fra mønstrene, fx på en workshop |
| 5. Grafisk præsentation | Skal vise personaer, metode, vigtige punkter fra analysen og de vigtigste anbefalinger (Lec2, slide 27) |

Bogen siger, at de tre første faser bør følges nøje, mens man i den fjerde selv vælger retning (kap. 3). Der er ingen fast opskrift på, hvordan rejsen skal *se ud* (s. 14).

**Brugerrejseinterviewet i fem dele** (kap. 6): 1) introduktion og samtykke, 2) opvarmning, 3) kortlægning på en tidslinje, gerne med post-its, 4) informanten udpeger 1-3 negative og 1-3 positive punkter, 5) afslutning. Tidslinjen skal have starttidspunkt, kronologisk rækkefølge og touchpoints.

Husk, at **rejsen starter, før brugeren ankommer**. Camillas rejse begyndte, da hun så reklamen på Instagram.

### Metoder til data

| Metode | God til | Pas på |
|---|---|---|
| Interview | Kvalitativt og undersøgende, "når I ikke ved, hvad I ikke ved" | Tidskrævende. Folk giver ofte en idealiseret version |
| Observation | Bedste kilde til faktisk adfærd | Kan føles grænseoverskridende, kræver træning |
| Etnoraid | Mange korte samtaler på stedet | Lidt tid til hver |
| Service safari | I prøver selv rejsen | Farvet af jeres forhåndsviden |
| Spørgeskema | Bredt og kvantitativt, billigt | Svarer kun på det, I spørger om. Test det først |
| Desk research og dokumentanalyse | Eksisterende viden | Mangler brugerens egen stemme |
| Workshop | Flere perspektiver på én gang | Slides nævner den kun |

**Åbne spørgsmål** (hvorfor, hvordan, hvad) udvider jeres viden. **Lukkede** bruges til at sikre, at I har forstået rigtigt (Lec2, slide 15-16).

### Eksemplet Camilla
- **Gains:** reklamen inspirerede, velkomstdrinken lød hyggelig.
- **Pains:** ingen parkering, uvenlig billetkontrollør, ingen penge tilbage.
- **Temaer:** parkering og fremkomst, personalets tone, information og kommunikation.
- **Anbefalinger:** parkeringsinfo i bekræftelsesmailen, klare regler for refundering, servicetræning.
- Hun klager ikke, hun kommer bare aldrig igen. Derfor er klager alene et dårligt mål for tilfredshed.

### Styrker og svagheder

| Styrker | Svagheder |
|---|---|
| Viser oplevelse og følelser, som et procesdiagram ikke viser | Bygger på fortolkning, og kvaliteten følger data |
| Let at forstå for alle | Én persona dækker ikke alle brugere |
| Gør det klart, hvor det er vigtigst at sætte ind | Viser ikke forgreninger, systemlogik eller ansvar |
| God bro til krav | Er et øjebliksbillede, der forældes |

> **Jeres projekt (Rapport afsnit 5.3, Bilag 12).** Persona: koordinatoren "Line". Ni touchpoints fra "ser behov" til "send tourplan", med farver, følelseskurve og to stjerner for moment of truth: touchpoint 6 (agentens godkendelse) og 8 (afstemning af modtagere). Vigtigste forbedring: flyt holdafstemningen til produktionen.
>
> **Det kan I blive spurgt kritisk om:**
> - Rapportteksten taler om *ét* moment of truth (touchpoint 8), men bilaget viser *to*. Svar: 8 vejer tungest, fordi hele arbejdet kan gå tabt, og 6 er det næstvigtigste.
> - Rejsen bygger på interview med administrationen og ikke på flere sammenlignede rejser. I skriver selv i afsnit 3.7, at produktion, agenter og freelancere ikke er interviewet. Fase 3 handler netop om at finde mønstre på tværs. Personaen er derfor tættere på en underbygget hypotese.
> - I har ingen brugerrejse for freelanceren, som er en af systemets brugere.
> - Anbefalingerne står i rapporten, men ikke på selve figuren (fase 5 siger, de skal med).
> - **Brugerrejse eller BPMN?** BPMN viser processens logik og ansvar, brugerrejsen viser oplevelsen. At smertepunkterne falder samme sted, styrker analysen.

**Hænger sammen med:** dataindsamling, BPMN, user stories, VPC (pains og gains bruges også dér).

---

## 3. Krav og kravspecifikation (`kravspecifikation`)

### Hvad er krav?
Krav er **broen mellem problemet i den virkelige verden og softwareløsningen** (Lek3, slide 3). *Requirements engineering* er det systematiske arbejde med at **identificere, analysere, specificere og validere** krav gennem hele systemets liv. *Elicitation* er den del, hvor man opdager og forstår kravene (Lek3, slide 4), fx med etnografi, interview, observation, dokumentanalyse og workshops (slide 5).

En **kravspecifikation** er dokumentet, der samler kravene i almindeligt sprog, både funktionelle og ikke-funktionelle (Lek3, slide 6).

### Funktionelle og ikke-funktionelle krav

| | Funktionelle (F) | Ikke-funktionelle (NF) |
|---|---|---|
| Spørgsmål | **Hvad** gør systemet? | **Hvor godt** gør det det? |
| Eksempler | Login, søgning, forretningsregler | Ydelse, sikkerhed, brugervenlighed, tilgængelighed, skalerbarhed, compliance |
| Fra StudyBuddy (Lek3, slide 10) | "Brugere skal kunne oprette en profil" | "Svartid på søgning må ikke overstige 2 sekunder" |
| Testes med | Test af funktion, API og UI | Performance-, sikkerheds- og usabilitytest |

**Vær kritisk over for tabellen på Lek3, slide 28.** Den siger, at ikke-funktionelle krav ikke er obligatoriske, men ønskelige. Det er en forenkling. Et bookingsystem, der lækker persondata, er ubrugeligt, selvom alle funktioner virker.

Et ikke-funktionelt krav skal kunne **måles**. Valente kap. 3 giver eksempler: svartid og gennemløb (ydelse), oppetid og tid mellem fejl (pålidelighed), oplæringstid (brugervenlighed).

**FURPS+** (nævnt på Lek3, slide 11, uden forklaring): Functionality, Usability, Reliability, Performance, Supportability. Plusset dækker krav til design, implementering, grænseflader og fysiske forhold (ud over pensum, kilde: https://en.wikipedia.org/wiki/FURPS). Bruges som huskeliste, så man ikke glemmer de ikke-funktionelle krav. Use cases dækker F'et.

**Brugerkrav og systemkrav** (Valente kap. 3): brugerkrav er skrevet i brugerens sprog på højt niveau. Systemkrav er mere tekniske og præcise.

### Gode krav (Lek3, slide 7)

| Egenskab | Kontrolspørgsmål |
|---|---|
| Korrekt | Passer det med virkeligheden, fx en beregning i en bank? |
| Præcist | Kan det kun forstås på én måde? |
| Komplet | Er alt med? |
| Konsistent | Modsiger kravene hinanden på tværs af interessenter? |
| Verificerbart | Kan vi kontrollere det? "Brugervenligt" kan man ikke uden et mål |

### Hvad en kravspec bør indeholde
StudyBuddy-eksemplet (Lek3, slide 10) har kolonnerne: **ID, type (F/NF), prioritet, beskrivelse, kilde, interessenter, testkriterier, status, kommentar.** Kilden giver sporbarhed, og testkriteriet gør kravet verificerbart.

### Hvad går typisk galt? (Lek3, slide 9)
Ufuldstændige eller udokumenterede krav (48 %), dårlig kommunikation mellem udviklere og kunder (41 %), krav der hele tiden ændrer sig (33 %), for abstrakte krav (33 %), tidspres (32 %) og svært ved at skelne krav fra løsninger (25 %). Tallene kommer fra en undersøgelse fra 2016 med 228 virksomheder i 10 lande (Valente kap. 3).

### MoSCoW i systemudvikling (Lek3, slide 29)

| | Betydning | Kontrolspørgsmål |
|---|---|---|
| **Must** | Uden det er leverancen en fiasko | "Hvad sker der, hvis kravet ikke opfyldes?" Er svaret "så aflyser vi", er det et Must |
| **Should** | Vigtigt, men produktet virker uden | Findes der en midlertidig løsning? |
| **Could** | Rart at have, ryger først | Betyder det lidt, hvis det mangler? |
| **Won't** | Aftalt fravalg i denne omgang. Slidet nævner, at W også kan stå for "Wish" | Er det skrevet ned, så ingen forventer det? |

(Ud over pensum, kilde: https://www.agilebusiness.org/?p=1907): Kontrolspørgsmålene stammer herfra. Tommelfingerreglen er højst ca. 60 % af *indsatsen* på Must og ca. 20 % på Could som buffer. Typiske fejl er, at alt bliver Must, og at et Must afhænger af et Should.

*Linket om MoSCoW i pensumlisten er dødt. Det fører nu til forsiden for et tidsregistreringsfirma uden noget om MoSCoW.*

### MVP og prototyper

| | MVP | Prototype |
|---|---|---|
| Formål | Teste, om produktet løser kerneproblemet | Udforske en idé eller et design |
| Skal det virke? | Ja, men i begrænset omfang | Nej, må være "fup" (Wizard of Oz) |
| Bagefter | Bygges videre: build → measure → learn | Smides som regel væk |

Kilde: Lek3, slide 30-31. *Slidet kalder det "Minimal valuable product". Standardudtrykket er Minimum Viable Product (Valente kap. 3, Eric Ries).*

- **Low-fidelity:** papirskitser og klikbare wireframes. **High-fidelity:** rigtig brugerflade uden backend.
- **Horisontal prototype:** hele fladen, ingen dybde. God til navigation og omfang.
- **Vertikal prototype:** én funktion hele vejen fra UI til data. God til at afprøve teknisk risiko (Lek3, slide 32).

Valente nævner også **designsprint** (fem dage fra problem til testet prototype) og **A/B-test** (to varianter sammenlignes på rigtige brugere).

### Hvilken form for krav skal man vælge? (Valente kap. 3)

| Situation | Valg |
|---|---|
| Krav ændrer sig, og systemet er ikke kritisk | User stories |
| Stabile krav, måske krav om certificering | Use cases eller fuld kravspec |
| Usikkert, om nogen vil have produktet | MVP |

### Styrker og svagheder ved en kravspec
**Styrker:** samlet aftalegrundlag, sporbarhed, grundlag for test. **Svagheder:** bliver hurtigt forældet, giver falsk tryghed og siger lidt om, *hvorfor* brugeren har behovet.

> **Jeres projekt (Rapport afsnit 7.3, Bilag 15).** Fire grupper: arkitektur (A1-A9), tekniske (T1-T16), funktionelle (F1-F26) og interne (I1-I26), med kilde og MoSCoW-prioritet.
>
> **Stærkt:** ID, kilde og prioritet på næsten alt. T14 om GDPR viser compliance.
>
> **Svagt, og hvad du kan svare:**
> - 19 af de 26 funktionelle krav er Must, 6 er Should, 1 er Could, og der er ingen Won't. Prioriteringen skiller derfor dårligt. Fravalgene (Entra ID, cloud-hosting, rigtig mail) står i rapportens afsnit 9.5, men burde stå som Won't.
> - Ingen kolonne med testkriterier. De ligger i stedet som acceptscenarier i `spec.md`.
> - T15 siger "uden mærkbar ventetid". Det kan ikke måles. I spec 002 blev det skærpet til under 1 sekund (SC-006), men der er ingen dokumenteret måling.
> - Rækkerne blander krav til systemet med krav fra eksamensopgaven (I9, I17-I20).
> - F7 og F11 mangler kilde.

---

## 4. Use cases (foreslået nyt emne: `use-cases`)

### Hvad er det?
En teknik til at fange **funktionelle krav** ved at beskrive samspillet mellem bruger og system som en fortælling. Et **scenarie** er ét forløb. En **use case er et sæt scenarier med samme brugermål** (Fowler, kap. 9).

**Hovedpointe:** use cases er *tekst*. Diagrammet er en indholdsfortegnelse med begrænset værdi (Fowler; Lek3, slide 11).

### Begreber

| Begreb | Betydning |
|---|---|
| Aktør | En **rolle**, ikke en person. Kan være et andet system |
| Primær aktør | Den, hvis mål use casen opfylder |
| Sekundær aktør | Andre, systemet taler med undervejs |
| Main success scenario (MSS) | Det normale forløb, der lykkes |
| Extension | Afvigelse fra MSS, fx "6a: betaling afvises" |
| Pre-condition | Skal være sandt, før use casen starter |
| Guarantee | Det, systemet sikrer til sidst |
| Trigger | Hændelsen, der starter den |
| «include» | En use case bruger en anden |
| «extend» | Udvidelse under en betingelse. Fowler anbefaler at ignorere den |
| System boundary | Rammen om det, systemet dækker |

**Niveauer (Cockburn):** *kite* (forretningsniveau), *sea* (ét brugermål, et par minutter til en halv time) og *fish* (delfunktioner). De fleste bør ligge på sea level.

### Sådan gør man
1. Find aktører og deres mål.
2. Skriv MSS som nummererede trin. Hvert trin viser, hvem der gør hvad, og hensigten, ikke knapper og skærme.
3. Spørg ved hvert trin: "Hvad kan gå anderledes? Hvad kan gå galt?" Skriv det som extensions.
4. Hold det kort. Mere risiko giver mere detalje.

Valente kap. 3 anbefaler højst ni hovedtrin og ingen algoritmer eller UI-detaljer.

### Use case eller user story?

| | User story | Use case |
|---|---|---|
| Længde | Én sætning + samtale + kriterier | En til to sider |
| Skrevet af | Typisk kunden eller Product Owner | Typisk udviklere, men læsbar for brugere |
| Styrke | Planlægning og prioritering | Fuldt forløb med undtagelser |
| Svaghed | Mister sammenhængen | Tung at vedligeholde |

*Lek3, slide 17 skriver, at "use cases are (mostly) written by the customer". Det står på et slide om user stories og er formentlig en skrivefejl for user stories. Valente siger det modsatte om use cases. Slide 18 tilføjer, at user stories kan skrives af flere, fx kunde, bruger, leder eller udviklingsteam.*

> **Jeres projekt.** I valgte user stories frem for use cases. Begrundelse: krav ændrede sig undervejs, og Spec Kit tager udgangspunkt i user stories. Use cases kunne have givet undtagelserne tidligere, fx "importen har et show, der ligner et andet". De undtagelser endte som acceptscenarier i specs. Eksempel på en use case hos jer: *Importér shows*, primær aktør koordinator, extension: "3a: filen mangler kolonner → systemet afviser og viser hvorfor".

**Kilder:** Fowler (PDF s. 79-83), Lek3, slide 11-13, Valente kap. 3.

---

## 5. User stories (`user-stories`)

### Hvad er det?
En **kort, uformel beskrivelse af en funktion set fra brugerens side** (Lek3, slide 18). Skabelonen siger hvem, hvad og hvorfor:

> Som [bruger] vil jeg [mål], så [værdi]

En god story beskriver **hvad**, ikke **hvordan**, i et sprog alle forstår. Den er en grænseflade mellem bruger og udviklere (Lek3, slide 20). Den har lige nok detaljer til, at udviklerne kan forstå den og estimere (slide 17).

### De tre C'er (Lek3, slide 21)
- **Card:** den korte tekst, en påmindelse.
- **Conversation:** samtalen, hvor detaljerne kommer frem.
- **Confirmation:** test, der viser, hvornår den er færdig.

Kortet alene er altså *ikke* kravet. Derfor siger slide 17, at stories ikke rigtig er krav på samme måde som use cases.

### INVEST (Lek3, slide 25)

| | Betydning | Dårligt eksempel |
|---|---|---|
| **I**ndependent | Uafhængig af andre | "Kan først bruges, når story 4, 5 og 9 er lavet" |
| **N**egotiable | Til forhandling, ikke en kontrakt | Fastlåst ned til knappens farve |
| **V**aluable | Har værdi for brugeren | "Vi skal bruge React" |
| **E**stimable | Kan estimeres | "Systemet skal være smart" |
| **S**mall | Kan nås i en iteration | "En ny og velfungerende proces" |
| **T**estable | Kan testes | "Det skal være nemt" |

### Acceptkriterier
Hver story skal have dem, ellers kan man ikke afgøre, om den er færdig (Lek3, slide 17). En fast form er **Given / When / Then** (Lec11, slide 43): "Given en saldo på 0 kr., when den rejsende tjekker ind, then afvises kortet."

### Fra story til opgaver (Lek3, slide 24)
"Som bruger kan jeg indtaste et password" (estimat 8 point, prioritet høj) deles i opgaver: design af UI, HTML/CSS, databasefelter, validering, testcases, usabilitytest og hjælpetekst. Stories er brugerens sprog, tasks er udviklernes.

Fra Valente kap. 3: en **epic** er en stor story, der skal deles. En **spike** er en tidsafgrænset undersøgelse af noget usikkert. **Gold plating** er at bygge mere, end nogen har bedt om. Ikke-funktionelle krav kan lægges i teamets "definition of done".

### Styrker og svagheder

| Styrker | Svagheder |
|---|---|
| Hurtige at skrive og ændre | Mangler detaljer uden samtalen |
| Fokus på værdi | Overblikket over helheden går tabt |
| Gode til prioritering og planlægning | Dækker dårligt ikke-funktionelle krav |

> **Jeres projekt (Bilag 14, Rapport afsnit 7.3).** Bilaget viser to udgaver: de første 12 og en rettet liste med 20, hvor hver har en begrundelse. Det er en god historie: I fandt selv fejl, fx at "20 % i betaling" og "nemt login" ikke var dækket af interviewet.
>
> **Svagt, og hvad du kan svare:**
> - Bilag 14 har **ingen acceptkriterier**, selvom jeres eget krav I3 kræver INVEST *og* acceptkriterier. De findes i `spec.md` på Given/When/Then-form.
> - Story 1 ("én samlet proces fra start til slut") er en epic og bryder *Small*. #12 kan slås sammen med #10, som I selv skriver.
> - Flere stories er formuleret som "undgå" (#11) eller er kultur mere end krav (#5).
> - Rapporten siger fire roller. Bilaget har også artisten.
> - #9 er mærket "Skal valideres". Det er ærligt, for freelancerne er ikke interviewet (Rapport afsnit 3.7). Det samme gælder agenter og produktion, så deres stories bygger på administrationens beskrivelse.

---

## 6. Spec-driven development og Spec Kit (`spec-driven`)

### Hvad er det?
Man beskriver først problemet og hvad softwaren skal gøre, gør det til klare krav og succeskriterier, og lader kravene styre plan, opgaver og kode. Undervejs tjekker man, at koden stadig passer med spec'en (AI-slides, slide 45).

GitHubs egen tekst kalder det en "power inversion": **spec'en er sandheden, og koden er et udtryk for den** (https://github.com/github/spec-kit/blob/main/spec-driven.md).

### Hvorfor sammen med AI?
AI-agenter gætter, når opgaven er vag. En spec giver fælles kontekst, rammer og mål. Det mindsker misforståelser, men **forhindrer ikke alle fejl**: mennesker skal gennemgå krav, plan og kode (AI-slides, slide 46).

### Workflowet (AI-slides, slide 48; Spec II, slide 3-7; Lec11, slide 37)

| Trin | Formål | Resultat |
|---|---|---|
| **Constitution** | Principper og rammer for hele projektet. Laves normalt én gang | `constitution.md` |
| **Specify** | Hvad: funktion, brugere, krav, succeskriterier | `spec.md` |
| **Clarify** | Find uklarheder ved at stille spørgsmål | Opdaterer spec'en |
| **Plan** | Hvordan: teknologi, arkitektur, datamodel | `plan.md`, `data-model.md` |
| *Checklist* | "Enhedstest af kravene": komplette, klare, konsistente? | Tjekliste, som et menneske krydser af |
| **Tasks** | Små opgaver ordnet efter user stories | `tasks.md` |
| *Analyze* | Stemmer spec, plan og tasks overens? | Rapport, ændrer intet |
| **Implement** | Byg og test | Kode |
| **Converge** | Passer koden til spec, plan og tasks? | Tilføjer kun nye opgaver, rører aldrig koden |

**Husk forskellen:** *Spec siger hvad, plan siger hvordan* (Spec II, slide 4). *Analyze tjekker dokumenter mod hinanden, før koden skrives. Converge tjekker koden bagefter.* Implement og Converge gentages, til den melder "Converged".

**Kobling til QA** (Lec11, slide 37): Clarify er tættest på validering, men kun hvis I kender behovet. Checklist ser på kravenes kvalitet. Analyze er verificering af dokumenterne, og Converge er verificering af koden.

### Hvad Spec Kit giver (AI-slides, slide 49)
Instruktioner til agenten, skabeloner, et gentageligt workflow og kvalitetstjek. Ifølge GitHubs dokumentation tvinger skabelonerne også AI til at markere uklarheder med `[NEEDS CLARIFICATION]` i stedet for at gætte. Dokumentet beskriver desuden ni artikler i en constitution, bl.a. test først, enkelhed og ingen unødig abstraktion.

### Gode råd fra underviseren (AI-slides, slide 53-54)
- Ét trin ad gangen, og gennemgå hvert trin.
- Bed om evidens: hvilket fund i casen støtter kravet? Resten er antagelser.
- Lad ikke agenten opfinde forretningsregler.
- Få en anden agent eller session til at gennemgå spec'en.
- Beskyt casedata: brug anonymiserede eller syntetiske persondata.

### Styrker og svagheder

| Styrker | Svagheder |
|---|---|
| Sporbarhed fra krav til kode | Mange dokumenter, der skal holdes ajour |
| Fælles ramme for hele gruppen og alle agenter | Kan føles tungt til små ændringer |
| Uklarheder findes tidligt | En forkert spec giver forkert, men pæn kode |
| Kvalitetstjek indbygget | Drift: kode og spec glider fra hinanden, hvis man springer over |

> **Jeres projekt (Rapport afsnit 9.1, 9.2 og 9.6, Bilag 20-24).** Seks features i `specs/` på `main`. Constitution er i version 3.0.0.
>
> **Stærkt:** Reglerne i constitution formulerede I selv. Version 1.0.0 forstod ikke The Bank Live og lagde op til et almindeligt banksystem, og det rettede I i 2.0.0. Det er et rigtig godt eksempel på "verify before you trust". Clarify-svar er skrevet ind i spec'en med dato.
>
> **Svagt, og hvad du kan svare:**
> - Runde- og UI-arbejdet blev bygget 5/12, *uden at spec'en blev opdateret først*, og skrevet ind bagefter 11/12. Det står åbent i `specs/002-shows/spec.md`. Det er et brud på spec-first, men I opdagede og rettede det.
> - Der står **én åben Converge-opgave** på `main`: T062 i `specs/006-rettelser-efter-afklaring/tasks.md` om at dele en fil på 240 linjer, fordi constitution sætter en blød grænse på ca. 200. Sig det selv, hvis I bliver spurgt til jeres sidste Converge-resultat (krav I4). Den er om vedligeholdelse, ikke om funktion.
> - Rapporten siger ærligt, at I ikke har sammenlignet med et forløb uden Spec Kit, så gevinsten kan ikke dokumenteres.
> - Afsnit 9.1 nævner ikke Clarify og Checklist, selvom I brugte dem.

---

## 7. AI i udviklingen (`ai-udvikling`)

### Hvad er en LLM?
En **sandsynlighedsmaskine, der gætter næste token** ud fra træningsdata (AI-slides, slide 4-8). Et token er et stykke af et ord. *Context window* er, hvor meget modellen kan have med ad gangen. Slidet angiver 100.000 tokens til ca. 75.000 ord.

**Begrænsninger** (slide 9): hallucinationer, bias, manglende egentlig forståelse og omkostninger.

### LLM og agent

| | LLM | AI-agent |
|---|---|---|
| Kan | Skrive tekst | Nå et mål gennem flere trin |
| Beslutter selv | Nej | Ja |
| Bruger værktøjer | Nej | Ja |
| Eksempel | Skriver et afsnit | Booker en aftale |

(AI-slides, slide 15). En agent er **LLM + harness** (softwaren omkring) **+ værktøjer + hukommelse** (slide 11). Fire elementer: *perception, decision-making, action, memory* (slide 16).

En **kodeagent** er mere end modellen: model, værktøjer, instruktioner og kontekst samt **tilladelser og godkendelser** (slide 38).

**Agent-niveauer** (slide 22): simple processor → router → tool caller → multi-step agent → multi-agent. Jo højere, jo mere styrer AI'en selv. **Sekventielle** agenter passer til forudsigelige trin, **parallelle** til opgaver, der kan deles (slide 23).

### Prompt engineering (slide 25-30)
At formulere og forfine input, så modellen giver det ønskede svar. Fire dele:

| Del | Eksempel fra slides |
|---|---|
| Rolle | "Act as a senior software architect" |
| Opgave | "Outline a project plan for a new microservices application" |
| Krav | "Numbered list, max five items" |
| Instruktioner | "For each microservice, describe it and list its dependencies" |

### Markdown, MD-filer og skills
Markdown er ren tekst, som både mennesker og AI læser let (slide 32). Filerne (slide 43): `README.md` (hvad projektet er), `AGENTS.md` og `CLAUDE.md` (hvordan agenten arbejder her), `SKILL.md` (genbrugelig instruktion), `Memory.md` (beslutninger på tværs af sessioner) og `SOUL.md` (agentens stil).

En **skill** er en fast arbejdsgang, som agenten slår op ved behov. Kun beskrivelsen er altid indlæst, så det sparer tokens (slide 41-42).

### Grader af AI-brug til krav (Lek3, slide 40)
Manuelt → AI som reviewer → AI som medforfatter → AI skriver udkast, du retter → "vibe-spec" (vag idé, næsten intet tjek).

**Vibe coding** (Andrej Karpathy, 2025; Lek3, slide 41): man beskriver ønsket, AI skriver koden, og man læser den ikke. Godt til hurtige prototyper. Risikabelt til alt, der betyder noget, fordi fejl, sikkerhedshuller og teknisk gæld gemmer sig.

### Ejerskab
Nogen skal kunne forklare koden, vurdere en rettelse og tage ansvar, med eller uden AI (Lec12, slide 40).

> **Jeres projekt (Rapport afsnit 3.6 og 9.2, Bilag 20-24).** I brugte Claude Code med Spec Kit. Systemet har ingen AI i drift (krav T8), så det hører til "AI builds the system", ikke "AI in the system".
>
> **Gode eksempler på ejerskab:** I skrev selv reglerne i constitution, og I rettede "TOTP" til engangskode på mail, da begrebet var forkert.
>
> **Vær klar på det her:**
> - Jeres første prompt har krav og instruktioner, men ingen rolle. "Gør det grundigt" er vagt. Den er til gengæld stærk på rammer.
> - I gav AI adgang til ClickUp med mødereferat og **transskription** via en MCP-server. Underviserens råd er anonymiserede data (AI-slides, slide 54). Hav et ærligt svar klar om samtykke og GDPR.
> - Rapporten skriver, at AI "ikke har besluttet" løsningen. Agenten har dog truffet tekniske detaljevalg. I `specs/002-shows/spec.md` står fx et valg taget ud fra BPMN, "fordi spørgsmålet ikke blev besvaret". Afsnit 9.5 siger også, at AI har indbygget sikkerhed fra starten. Sig hellere: "Vi besluttede problem, proces og features. AI foreslog tekniske detaljer. Vi prøvede løsningen i browseren, men har ikke skrevet ned, hvem der gennemgik hvad."

---

## 8. Domænemodel, UML og klassediagram (`domaenemodel`)

### UML kort
UML er et **visuelt sprog** til diagrammer om software. Det er *ikke* en metode, proces eller designvejledning (Intro, slide 43). To familier (slide 44):

- **Struktur:** klasse-, objekt-, komponent-, composite structure-, deployment-, pakke- og profildiagram.
- **Adfærd:** aktivitets-, tilstands- og use case-diagram samt interaktionsdiagrammer (sekvens, kommunikation, timing, interaction overview).

Tre måder at bruge UML på (Valente kap. 4): **sketch** (skitse til samtale, det mest almindelige), **blueprint** (detaljeret tegning før kodning) og **programmeringssprog** (kode genereres). "Alle modeller er forkerte, men nogle er nyttige."

Andre diagrammer, du bør kende: **deploymentdiagram** viser, hvad der kører hvor (noder, artefakter, kommunikationsveje). **Tilstandsdiagram** viser ét objekts liv, fx et show: ny → godkendt → sendt. **Sekvensdiagram** viser beskeder over tid.

### Domænemodel eller klassediagram? (Lec12, slide 6 og 24)

| | Domænemodel | Klassediagram |
|---|---|---|
| Fase | Analyse | Design |
| Handler om | Forretningens begreber | Softwarens klasser |
| Sprog | Brugernes | Udviklernes |
| Indhold | Begreber, attributter, relationer, antal | + datatyper, synlighed, metoder, navigation, tekniske klasser |
| Læses af | Kunde og team | Udviklere |

En domænemodel giver et **fælles ordforråd** og er uafhængig af teknologi. Den hører til **problemrummet, ikke løsningsrummet** (videoen "Domain Model – Part A" via billedet i linkdokumentet, og https://en.wikipedia.org/wiki/Domain_model).

### Sådan gør man: fire trin (Lec12, slide 9)
1. **Navneord** i teksten → begreber.
2. **Egenskaber** → attributter.
3. **Udsagnsord** → associationer.
4. **Antalsord** ("en", "flere", "mindst én") → multipliciteter.

### Notation

| Element | Betydning | Eksempel |
|---|---|---|
| Association | Streg mellem begreber, navngives med udsagnsord | Gæst *laver* Booking |
| Multiplicitet | `1`, `0..1`, `*` (= `0..*`), `1..*`, `2..4` | Gæst 1 – * Booking |
| Generalisering | "Er en", hul trekant mod det generelle | Cocktail *er et* Produkt |
| Associationsklasse | Data om selve relationen, stiplet linje | Karakter på Tilmelding |
| Aggregering | Hul rombe ved helheden, delen kan leve alene | Hold – Spiller |
| Komposition | Fyldt rombe, delen dør med helheden | Hus – Rum |

**Læs altid en association som to sætninger** (Lec12, slide 10): "En gæst har nul til mange bookinger. En booking hører til præcis én gæst."

Aggregering og komposition er kun med i videoen "Association vs. Aggregation vs. Composition" og på agilemodeling.com. Valente undlader dem bevidst, og Fowler kalder aggregering "strictly meaningless" (Valente kap. 4). Rådet er: er du i tvivl, så lad den være. Hold/spiller-eksemplet er almen viden (ud over pensum), hus/rum er fra https://www.tutorialspoint.com/uml/uml_association_vs_aggregation_vs_composition.htm.

### Hoteleksemplet (Lec12, slide 22)
Land 1–* Gæst 1–* Booking *–1 Værelse 1..*–1 Værelsestype *–* Sæson, med **Pris** som associationsklasse mellem værelsestype og sæson. Prisen hører hverken til typen eller sæsonen alene, men til kombinationen. Det er et oplagt eksamenseksempel.

### Fra klassediagram til database (Lec12, slide 26)

| Klassediagram | Database |
|---|---|
| Klasse | Tabel |
| Attribut | Kolonne |
| 1–* | Fremmednøgle på *-siden |
| *–* | Koblingstabel |
| Associationsklasse | Egen tabel med to fremmednøgler |
| Generalisering | Én tabel eller én pr. subklasse, et valg |

### Abstraktion (Lek3, slide 35-37)
At håndtere kompleksitet ved at skjule unødige detaljer. *Dataabstraktion* skjuler lagringen, *kontrolabstraktion* skjuler trinene (man kalder bare `sort()`), og *objektorientering* bruger interfaces. Gevinsten er mindre kompleksitet, mere genbrug og lettere vedligehold.

### Styrker og svagheder ved en domænemodel
**Styrker:** fanger misforståelser om begreber tidligt, fælles sprog, godt grundlag for databasen. **Svagheder:** viser ikke proces eller adfærd, kræver adgang til fagfolk og kan blive for detaljeret.

> **Jeres projekt.** I har ingen domænemodel i rapporten, selvom det er læringsmål C. I har datamodeller i `specs/*/data-model.md`, som blev lavet i Plan-trinnet. Det er præcis, hvad underviseren advarer om: *design uden analysemodel* (Lec12, slide 27).
>
> **Et ærligt svar:** "Vi gik fra BPMN, brugerrejse og user stories direkte til datamodellen. En domænemodel kunne have givet os et fælles ordforråd med The Bank Live, fx forskellen på show, setup, tourplan og runde, før AI designede tabellerne."
>
> **Øv dig i at tegne den på et par minutter.** Et forslag ud fra `specs/002-shows/data-model.md` og casen:
> - Artist 1 – * Setup 1 – * Show (en artist kan have flere setups, fx band og DJ-set)
> - Medarbejder (som agent) 0..1 – * Artist
> - Medarbejder (som produktionsansvarlig) 0..1 – * Artist
> - Show * – * Freelancer, med **Bemanding** (spurgt hvornår, svar, begrundelse) som associationsklasse
> - Show 1 – * Rettelse
>
> Relationerne er læst ud af datamodellerne i 002 og 003. Navnet *Bemanding* er mit forslag. I databasen ligger det i tabellerne `show_freelancer` og `show_answer` (`specs/003-bemanding/data-model.md`), og svaret hører til netop den freelancer på netop det show, ligesom karakteren på Tilmelding.

---

## 9. Test og kvalitetssikring (`test-qa`)

### Grundidé
Kvalitetssikring er **de aktiviteter, der giver os tillid til, at kvalitetskravene bliver opfyldt** (Lec11, slide 7). Test er kun en af dem. *Ekstern* kodekvalitet betyder, at programmet opfører sig og regner rigtigt. *Intern* kodekvalitet betyder, at designet er læsbart og let at vedligeholde (slide 8).

### Verificering og validering (Lec11, slide 10)

| | Verificering | Validering |
|---|---|---|
| Spørgsmål | Bygger vi det **rigtigt**? | Bygger vi **det rigtige**? |
| Måles mod | Specifikationen | Det reelle behov |
| Eksempler | Enhedstest, review, Analyze, Converge | Accepttest med brugere, prototype, kundemøde |

**Lær sætningen:** Et system kan bestå alle test og stadig være det forkerte system.

### Testniveauer (Lec11, slide 11-14)

| Niveau | Tester | Hvem |
|---|---|---|
| Enhedstest (unit) | Én funktion eller klasse for sig | Udvikler |
| Integrationstest | At dele virker sammen, fx API og database | Udvikler |
| Systemtest | Hele systemet udefra, både F og NF | Testere |
| Accepttest (UAT) | Om brugerne kan bruge det til deres opgave | Kunde og brugere |

### Kan man teste alt?
Nej. To 64-bit tal giver 2^128, ca. 3,4 × 10^38 kombinationer (Lec11, slide 17). Og `0.1 + 0.2` er ikke præcis 0,3 på en computer. Dijkstras pointe: test kan vise, at der er fejl, aldrig at der ingen er. Derfor er det **evidens, ikke bevis**.

**Så hvad tester man?** (slide 20): ækvivalensklasser (én repræsentant pr. gruppe), grænseværdier (lige omkring grænsen), det risikofyldte og det, spec'en lover.

*Eksempel:* et felt tager 1-100. Test 50 (gyldig gruppe), 0 og 101 (ugyldige) samt 1 og 100 (grænser).

### Andre begreber

| Begreb | Betydning |
|---|---|
| Regressionstest | Kør gamle test igen, så nyt ikke ødelægger det gamle |
| Black box | Test udefra mod krav |
| White box | Test med kendskab til koden, alle veje igennem |
| Code coverage | Hvor stor en del af koden der køres af test |
| Statisk analyse | Undersøger koden uden at køre den, fx lint |
| Code review | Mennesker læser koden: formelt, pull request eller uformelt |
| Legacy code | Værdifuld kode, man er bange for at ændre. "Kode uden test" |
| Teknisk gæld | Genveje, der gør hver ændring dyrere. Slidets kurve går fra $1 over $10 til $100 |
| Refactoring | At forbedre kodens struktur uden at ændre, hvad den gør. Holder kurven nede |

**Problemet med coverage** (slide 25 og 34): koden kan være *kørt* uden at være *kontrolleret*. En test uden rigtige krav til resultatet giver også dækning. 100 % coverage er ikke 100 % kontrolleret.

**Automatiske test** (slide 24 stiller spørgsmålet, svaret er mit forslag):
- *Fordele:* hurtige at gentage, fanger regression, gør ændringer trygge.
- *Ulemper:* koster at skrive og vedligeholde, finder kun det, man har tænkt på, og siger ikke, om systemet er rart at bruge.

**Reviewerens spørgsmål** (slide 28): *Begynderen* ser på læsbarhed, størrelse, dubletter og standarder. *Eksperten* ser også på skalerbarhed, sikkerhed, ydelse, arkitektur og designprincipper som single responsibility og dependency injection.

### QA, når AI er med

**To steder, AI dukker op** (slide 30): *AI bygger systemet* (resultatet er almindelig kode, så klassisk QA gælder) og *AI er i systemet* (en chatbot i drift, kræver evals).

| | Deterministisk | Stokastisk |
|---|---|---|
| Samme input | Samme output | Måske et andet |
| Rigtigt svar | Normalt ét | Et spænd af acceptable |
| Test | Output = forventet | Egenskaber, mange kørsler, vurdering |

**Hvorfor AI-output er svært at teste** (slide 32): variation, plausibelt men forkert, skjulte antagelser, model drift og svært at genskabe.

**Når AI bygger** (slide 33-35):
- Spec'en er facitlisten.
- "AI-genereret kode uden test = legacy code med det samme".
- Skriver samme agent kode og test, kan testen gentage misforståelsen.
- Skriv eller godkend selv accepttest ud fra spec'en.

**Kvalitetsprincipper til en constitution** (slide 38): mindst én automatisk test pr. acceptkriterium, test skrives fra spec før koden, agenten må ikke ændre et forventet resultat for at få testen til at bestå, beregninger er almindelig kode og aldrig AI, og et menneske godkender.

**AI tjekker AI** (slide 39-41): second opinion, LLM-as-judge, angreb og AI council. Begrænsninger: fælles blinde vinkler, for enige, bias mod lange svar og stadig stokastisk.

**Evals** (slide 42-44): send eksempler ind mange gange, tjek egenskaber og mål en *pass rate*, fx 47 af 50 = 94 %. Kør igen ved ny prompt eller model. Gør den stokastiske del så lille som muligt.

### Hvornår er det godt nok? (Lec11, slide 50)
Vi får aldrig bevis, kun **nok evidens til risikoen**: accepttest består, review er lavet, kendte fejl er skrevet ned, og nogen har ansvaret.

> **Jeres projekt (Rapport afsnit 9.5).** Ca. 400 test i 28 filer. De fleste er integrationstest mod en rigtig PostgreSQL. Frontend er testet manuelt, og det er kun kort noteret i 9.5 og opgavelisterne. CI på GitHub kører lint og test på pull requests og push til `main`.
>
> **Underviserens egen tabel (Lec11, slide 46), udfyldt for jer:**
>
> | Type | Hvad gjorde I? | Evidens | Mangler |
> |---|---|---|---|
> | Validering | Interview, og foreløbige resultater gennemgået med kunden på midtvejsmødet | Bilag 2 og 3, Rapport afsnit 3.7 | **Ingen beskrevet accepttest med brugere** |
> | Verificering | Test, Converge | `backend/test`, `tasks.md` | Én åben Converge-opgave |
> | Automatiske test | Integration og enkelte enhedstest | 28 testfiler | Ingen automatisk frontend-test, og belastningstest er ikke beskrevet (T15) |
> | AI-tjek | Clarify, Checklist, Analyze, Converge | `specs/` | Spec blev en gang skrevet bagefter |
> | Menneskeligt review | Pull requests | Seks merges på `main` | Rapporten beskriver ikke, hvem der gennemgik hvad |
> | Principper i constitution | VI. Pragmatisk test | `constitution.md` | Ingen regel om, at agenten ikke må ændre forventede resultater |
>
> **Største hul:** I har stærk verificering og svag validering. Sig det selv, og sig hvad næste skridt er: en pilot, hvor koordinatoren kører én rigtig ugerunde.
>
> **"Fem test til jeres vigtigste story"** (import uden dubletter), forslag: samme fil to gange giver 0 ændringer, flyttet dato bliver en ændring og ikke et nyt show, manglende kolonne afvises, tvivlsomt match spørger koordinatoren, og en bruger uden rettigheder afvises.

---

## 10. Ibrugtagning og drift (`ibrugtagning`)

### To ord (Lec12, slide 31)
- **Ibrugtagning (go-live):** systemet tages i brug af rigtige brugere, med rigtige data, i en rigtig organisation. Et projekt med en dato.
- **Drift (operations):** holder systemet kørende bagefter. Overvågning, support, backup, opdateringer. Varer hele systemets liv.

### Fire strategier (Lec12, slide 37)

| Strategi | Hvad sker der? | Risiko | God når |
|---|---|---|---|
| Big bang | Gammelt slukkes og nyt tændes samme dag | Høj | De to ikke kan køre samtidig |
| Parallel | Begge kører side om side | Lav, men dobbeltarbejde | Fejl er dyre |
| Faseopdelt | Én del ad gangen | Middel | Systemet kan deles |
| Pilot | Én brugergruppe først | Lav | Man vil lære før udrulning |

Kolonnen "God når" er min tilføjelse (ud over pensum).

### Mere end kode (Lec12, slide 38)
Data (flyttet *og* kontrolleret), integrationer, konfiguration og hemmeligheder, brugere (tillid og oplæring) og support.

### Overlevering til drift (Lec12, slide 39)
Hvem ejer systemet? Hvordan ved vi, at det kører (monitorering, logning, alarmer)? Hvad gør vi, når det fejler (runbook, rollback)? Er data sikre, og er en **gendannelse testet**? Hvordan laves ændringer?

- **Runbook:** trin for trin-vejledning til drift og fejl.
- **Rollback:** at gå tilbage til den forrige version, der virkede.

### ITIL-ord (Lec12, slide 42)

| Ord | Betydning |
|---|---|
| Service desk | Der, brugerne melder fejl |
| Incident | Noget virker ikke. Få det op at køre hurtigt |
| Problem | Årsagen bag en eller flere incidents |
| Change | En planlagt ændring, vurderet og godkendt |
| SLA | Aftale om serviceniveau, fx oppetid og svartid |

**Incident eller problem?** Genstarter du serveren, løser du en incident. Finder du ud af, hvorfor den går ned hver mandag, løser du et problem.

### Produktmodning og vedligehold
**POC → prototype → MVP → release 1.0 → vedligehold og videreudvikling** (Lec12, slide 43).

| Vedligehold (slide 44) | Betydning | Hos jer |
|---|---|---|
| Korrigerende | Ret fejl | Et show matches forkert |
| Adaptiv | Tilpas til en ændret verden | SystemOnes API kommer, og importmodulet udskiftes |
| Perfektiv | Gør det bedre | Kalendersynk (F26), som ikke blev bygget |
| Forebyggende | Undgå problemer senere | Del en for stor fil (T062), opdatér biblioteker |

### Go-live-tjeklisten (Lec12, slide 48), vurderet for jer

| Punkt | Status ud fra rapport og `main` |
|---|---|
| Test består | Backend ja, frontend kun manuelt |
| Kode og spec gennemgået | Delvist dokumenteret |
| Data migreret og kontrolleret | Kun testdata. Rigtigt udtræk skal afprøves |
| Hemmeligheder ude af repo | Ja, miljøvariabler |
| Monitorering og logning | Ikke beskrevet i rapporten |
| Backup og gendannelse | Mangler, nævnt som næste skridt i 9.6 |
| Rollback-plan | Ikke fundet |
| Runbook/README | README til start, ingen runbook fundet |
| Brugere oplært, support | Ikke på plads |
| Nogen ejer det | Ikke aftalt i rapporten |

> **Jeres projekt.** "Kunne The Bank Live bruge det i morgen?" **Nej, og det siger I også selv** i konklusionen: hosting, rigtig mailserver, Entra ID-login og en uafhængig sikkerhedsgennemgang mangler. (Krav I26 er noget andet: Det kræver, at sikkerheden dokumenteres, fx mod OWASP Top 10, og det mangler også.) Sig derfor "produktionsklar inden for opgavens rammer", ikke bare "produktionsklar".
>
> **De tre største blokeringer (forslag):** 1) sikkerhed og login, 2) hosting med backup, 3) ejerskab og oplæring, fordi produktionen skal overtage en ny opgave.
>
> **Strategi (forslag):** pilot med få artister, mens den gamle proces kører parallelt i et par ugerunder. Det begrænser skaden ved en forkert dato, og korrekthed har veto hos jer. Ulempen er dobbeltarbejde for en koordinator, der allerede er presset. Hold derfor perioden kort.
>
> **Hvem beslutter?** The Bank Live, ikke jer og ikke AI.

---

## 11. DevOps, CI/CD og miljøer (foreslået nyt emne: `devops`)

### Hvad er det?
En **kultur og teknisk tilgang, hvor udvikling og drift arbejder sammen** om at levere software hurtigere og mere stabilt (Lec12, slide 33). Tidligere var det to afdelinger. Driften så først systemet lige før go-live, og så dukkede problemerne op (slide 32).

**Cyklussen** (slide 34): Plan → Code → Build → Test → Release → Deploy → Operate → Monitor → og forfra.

Principper (Valente kap. 10): automatisér, versionér alt, gør det svære tit, "færdig" betyder klar til levering, og alle har ansvar.

### De tre C'er, som ofte forveksles (Lec12, slide 35)

| Begreb | Betydning | Menneske trykker? |
|---|---|---|
| Continuous **integration** (CI) | Hver ændring bygges og testes automatisk | – |
| Continuous **delivery** | Hver ændring *kan* gå i produktion med et tryk | Ja |
| Continuous **deployment** | Hver ændring, der består testene, *går* i produktion | Nej |

- **Feature flag:** ny kode er i produktion, men slukket. Skiller *deploy* fra *release*.
- **Canary release:** få brugere får den nye version først.
- **Merge hell:** store konflikter, fordi grene har levet for længe hver for sig. Medicinen er at integrere mindst dagligt.
- **Trunk-based development:** alle arbejder på én hovedgren.
- Et CI-build bør være hurtigt, under ca. 10 minutter (Valente kap. 10).

### Miljøer (Lec12, slide 36)
**Development → Test → Staging → Production.** Det **samme Docker-image** flytter gennem dem alle, så "det virker på min maskine" ikke er nok.

### Styrker og svagheder
**Styrker:** hurtig feedback, små og ufarlige udgivelser, færre overraskelser. **Svagheder:** kræver automatiske test, disciplin og værktøjer. Continuous deployment passer ikke til alt, fx mobilapps eller software hos kunden.

> **Jeres projekt.** I har **CI**: GitHub Actions kører `make up`, `make lint` og `make test`. I har **ikke** continuous delivery eller deployment, for der er intet staging eller produktionsmiljø. Næste skridt: byg ét image i CI, læg det på staging hos Azure, og lad et menneske godkende produktion. Det er continuous delivery.

---

## 12. Sådan hænger emnerne sammen

| Fra | Til | Hvorfor |
|---|---|---|
| Brugerrejse | User stories | Hver pain bliver til et behov med værdi |
| User stories | Acceptkriterier → test | Kriteriet er det, testen kontrollerer |
| Krav | Domænemodel | Navneordene i kravene er kandidater til begreber |
| Domænemodel | Klassediagram → database | Analyse bliver til design |
| Constitution og spec | QA | Facitlisten, som AI-koden holdes op imod |
| V-model | Testniveauer | Hver fase har sin test |
| QA | Go-live | Nok evidens til risikoen |
| Drift | Nye krav | Monitorering og vedligehold starter runden forfra |

**Ét eksempel hele vejen hos jer:** *Pain* i touchpoint 4 (dobbeltrettelser) → *user story* #10 ("rette data ét sted") → *krav* F1 og F19 → *spec* 002, user story 1 (import uden dubletter) → *test* i `showImport.test.js` og `matchShows.test.js` → *drift*: importmodulet udskiftes, når SystemOnes API kommer.

---

## 13. Fejl og uklarheder i materialet

| Hvor | Hvad | Det rigtige |
|---|---|---|
| Lek3, slide 14 | "Project Owner" | Product Owner |
| Lek3, slide 17 | "Use cases are (mostly) written by the customer" | Formentlig user stories |
| Lek3, slide 28 | NF-krav "not mandatory but desirable" | Forenkling. De kan være afgørende |
| Lek3, slide 30 | "Minimal valuable product" | Minimum Viable Product |
| Lec12, skoleeksemplet (slide 11-16) | "What is missing?" | Bl.a. at en lærer underviser i en klasse, samt attributterne |
| Linket om MoSCoW | Fører til TimeTacs forside | Se Agile Business Consortium, afsnit 3 |
| Intro, slide 10 | Skriver aflevering 18-12-2026 | Rapporten er dateret 16/12-2026, og jeres krav I17 siger 16/12 |
| Spec Kit-kommandoer | README skriver `/speckit-specify`, `spec-driven.md` skriver `/speckit.specify` | Samme kommando, forskellig skrivemåde |

**Det har jeg ikke selv kunnet se:** De tre YouTube-videoer er ikke afspillet, og undertekster kunne ikke hentes. Indholdet er dækket gennem titel, beskrivelse, kapitler og skriftlige kilder om samme emne. Linksene til SlideShare (Intro, slide 45) og CodeProject (Lec11, slide 28) kunne heller ikke åbnes, men figurerne, de henviser til, står på selve slides.
