# Materialekort 06: Forretningsanalyse og datavisualisering (emneområde 3)

Dækker alle 12 slidesæt "2026-10 Datavisualisering 1–12" og "Tableau youtube links.docx".
Emne-id'er: `forretningsanalyse` (fravalgt i rapporten), `datavisualisering`, `digital-transformation`.

Kildehenvisninger: "DV 5, slide 7" betyder "2026-10 Datavisualisering 5 …", side 7 i PDF'en. Alt uden anden markering er pensum. Resten er mærket "(ud over pensum)".

## Overblik på to minutter

**Hvad emneområdet handler om.** Man gør data til beslutninger: finder datakilder, renser dem, undersøger dem, vælger den rigtige graf og samler det i et dashboard. Værktøjet er Tableau.

**Jeres rapport.** I skulle bruge mindst to af tre emneområder (eksamensopgaven, side 3). I valgte forretningsudvikling og innovation samt forretningsprocesser og optimering. Forretningsanalyse blev fravalgt i afsnit 3.3.1.

**De fem ting, du skal kunne sige uden noter:**

1. *Hvorfor fravalgt?* I forventede ikke at få adgang til tal om artister, omsætning og andre fortrolige oplysninger. Problemet var også en proces, ingen målte på.
2. *Var det fornuftigt?* Ja, som valg. Begrundelsen er dog tynd: I *forventede* et nej, og rapporten skriver ikke, at I spurgte. Procesdata er heller ikke fortrolige på samme måde som omsætning.
3. *Hvad kunne det have givet?* Et dashboard med gennemløbstid, svarprocent og andel uafklarede hold. Det kunne vise, om The Back Office virker.
4. *Hvor skulle data komme fra?* Fra The Back Offices egen database. Den gemmer allerede de fleste tidspunkter.
5. *Hvilken analysetype?* Først deskriptiv (hvordan står det til) og diagnosticerende (hvorfor). Prædiktiv og præskriptiv kræver historik, som ikke findes endnu.

**Det vigtigste fund at kende før eksamen:** Kravspecifikationen har faktisk et krav fra dette emneområde. F25 i Bilag 15 lyder: statistik over gennemløbstid pr. tourplanrunde, antal rettelser pr. plan og antal rykkere, "så målene i kvalitetsattributterne kan måles". Kilden er angivet som Forretningsdesign og analytics, og prioriteten er Should. I det afleverede produkt er F25 sat uden for scope (`specs/002-shows/spec.md`, linje 443). Emneområdet er altså fravalgt som metode, men behovet står i jeres egne krav. Kender du den sammenhæng, står du stærkt.

---

## 1. Data som grundlag for digital transformation

Hvor: DV 1. Bygger på Kræmmergaard, *Digital Transformation*, samme bog som modenhedsmodellen i rapportens afsnit 5.4.

### 1.1 Kompetent dataorganisering: seks elementer (DV 1, slide 3)

| Element | Spørgsmål, det besvarer | Hos The Bank Live |
|---|---|---|
| Dataprincipper | Hvilken forretningsmæssig rolle spiller data som aktiv? | SystemOne er "sandheden", men beslutninger er ca. 50 % data, 40 % erfaring og 10 % mavefornemmelse (afsnit 5.4) |
| Datakvalitet | Er data gode nok til det, de skal bruges til? | Agenterne taster forskelligt. Koordinatoren renser CSV i hånden |
| Metadata | Ved brugerne, hvad data betyder? | Skrivemåder som TBC og AKKC er uskrevne regler |
| Dataadgang | Hvem må se hvad? | SystemOne kan kun vise en tur for alle eller ingen (SWOT T8) |
| Dataetik | Hvilke retningslinjer gælder for brug af data? | Ca. 500 freelanceres navn, mail, telefon og svar |
| Datatransparens | Ved de registrerede, hvad data bruges til, og kan de sige fra? | Ny privatlivspolitik for billetkøbere (Bilag 2, 00:43:51). For freelancere er det ikke beskrevet i rapporten |

**Husk:** Datakvalitet er relativ. Data skal passe til *formålet*. Et tal kan være godt nok til en tendens og for dårligt til en faktura. KEA-eksemplet (slide 5) viser energiforbrug pr. studerende 2020–2024 og skriver selv, at der har været målerproblemer. Det er god praksis at oplyse usikkerheden.

### 1.2 Værdiskabelse med data (DV 1, slide 10, efter Porter og Heppelmann 2015)

1. **Datakilder:** eksterne (priser, vejr, lager), intelligente forbundne produkter (placering, tilstand, brug) og virksomhedens egne (servicehistorik, garantier).
2. **Data lake:** et sted, hvor rådata samles.
3. **Analytics:** de fire analysetyper nedenfor.
4. **Værdi** til virksomhed, kunde og partner.

Slidens pointe: trin 1 er en større data lake, trin 2 er at blive bedre til at få noget ud af den. Visualisering kan være nøglen til værdien.

### 1.3 De fire analysetyper (DV 1, slide 12)

| Type | Spørgsmål | Eksempel for The Bank Live | Kræver |
|---|---|---|---|
| Deskriptiv (descriptive) | Hvordan er tilstanden? | Hvor mange hold er uafklarede i denne runde? | Aktuelle data |
| Diagnosticerende (diagnostic) | Hvad er sket, og hvorfor? | Ligger ventetiden hos agent eller produktion? | Tidspunkter pr. trin |
| Prædiktiv (predictive) | Hvordan ser fremtiden ud ud fra mønstre? | Hvilke artister bliver sandsynligvis forsinkede? | Historik over mange runder |
| Præskriptiv (prescriptive) | Hvad kan gøres? | Start disse tre artister en uge før | Prædiktion og regler for handling |

Undervisningens eksempel er frafald på IT-arkitektur (slide 13–16).

**Typisk fejl:** at kalde en graf over tid for prædiktiv. En historisk linje er deskriptiv, indtil man modellerer frem i tiden.

### 1.4 KPI'er

En KPI (Key Performance Indicator) er et nøgletal, der er knyttet til et mål. "Antal shows" er et tal. "Andel planer sendt inden fem arbejdsdage, mål 100 %" er en KPI.

Tegneserien på DV 1, slide 6 rammer faldgruben: den KPI, der går mod nul, måler, hvor godt man forstår alle de andre. Få, forståede nøgletal er bedre end mange.

EK's Power BI-side (slide 7–9) viser to gode vaner: filtre til brugeren og en "Savner du mere viden?"-side med definitioner og opdateringstidspunkt. Det er metadata i praksis.

---

## 2. Factfulness: tænk klart om tal

Hvor: DV 2. Bogen er af Hans Rosling med Ola Rosling og Anna Rosling Rönnlund.

**Kernen:** Vi misforstår verden systematisk, fordi dramatiske historier fylder mere end jævn udvikling. Data skal rette vores mavefornemmelse, og visualisering skal få folk til at *se* det. Gapminders boblediagram viser fem ting på én gang: indkomst (x), levealder (y), befolkning (størrelse), region (farve) og år (animation). Roslings nøgleord på slides: farverigt, smukt, interessant, æstetik, wow.

**De ti instinkter** (slides nævner bogen, listen er ud over pensum, kilde: https://en.wikipedia.org/wiki/Factfulness):

| Instinkt | Fejlen | Modtræk |
|---|---|---|
| Kløft (gap) | Man ser to adskilte grupper | Find flertallet i midten |
| Negativitet | Dårlige nyheder fylder mest | Forvent dårlige nyheder |
| Lige linje | Tendensen fortsætter for evigt | Kurver kan bøje |
| Frygt | Det skræmmende overvurderes | Regn på risikoen |
| Størrelse | Et stort tal uden sammenligning | Sæt i forhold til noget |
| Generalisering | Én kategori dækker alle | Undersøg kategorierne |
| Skæbne | "Sådan har det altid været" | Læg mærke til langsom forandring |
| Ét perspektiv | Én forklaring på alt | Brug flere værktøjer |
| Skyld | Find en syndebuk | Se på systemet |
| Hastværk | Det skal være nu | Tag små skridt |

**Kobling til jeres projekt:** Koordinatoren husker de planer, der gik galt. "Fem dage" og "tre måneder" er yderpunkter fra ét interview (negativitet og størrelse). Uden målinger ved man ikke, hvad den *typiske* ventetid er. Det er et ærligt og stærkt argument for et dashboard bagefter. Skyld-instinktet passer også: agenten er ikke problemet, processen er.

---

## 3. Arbejdsprocessen fra undren til graf

Hvor: DV 3, 4 og 8.

### 3.1 Trinene

1. Undren og hypotese.
2. Dataindsamling og overvejelse af fejlkilder.
3. Datavask.
4. Analyse. Hypoteserne justeres gerne en ekstra gang, når data er forberedt (DV 8).
5. Visualisering og dashboard.
6. Anbefaling til forretningen.

**Deduktivt** er at starte med en hypotese og teste den mod data. **Induktivt** er at kigge i data uden hypotese og finde mønstre (DV 2 og 7). Gode analyser skifter mellem de to.

### 3.2 Cykeleksemplet og AI som analytiker (DV 3)

Underviseren talte cykler og elcykler på vej mellem EK og Virum og lod ChatGPT analysere tallene. Resultat: ca. 16 % elcykler og i snit 59 cykler pr. tælling over 39 tællinger.

| Fordele ved AI til data | Ulemper ved AI til data |
|---|---|
| God til sparring i starten | Skjulte mellemregninger, som man skal forstå |
| Hurtigt overblik | Problemer ved store datamængder |
| Nøgletal til folk uden regnearksforståelse | Hastighed |
| Peger på fejlkilder | Ingen dynamisk brug og ingen kommunikativ visualisering |

AI'en brugte kun 19 af 23 tællinger for 2025, fordi den stiltiende havde afgrænset til kl. 13–18. Underviseren kunne også afvise en påstand om regn ud fra egen erfaring. **Læring: AI-svar skal efterprøves af en, der kender data.** Samme argument kan du bruge om jeres AI-genererede kode og analyser.

**Flere fejl i eksemplet, som er gode at kende** (egne observationer fra slides, ud over pensum):

- 8/8-2025 står som torsdag i Excel, men er en fredag. Datakvalitet.
- Feltet "EL-cykel andel" er beregnet som elcykler divideret med *almindelige* cykler (17/57 = 30 %). Andel af *alle* er 17/74 = 23 %. Definitionen på et nøgletal skal skrives ned.

### 3.3 Datavask (DV 5 og 8)

- CSV åbnes i Excel med "Tekst til kolonner".
- Excel kan lave 28.9 om til "28. sep". Samme type fejl som jeres koordinator oplever med "Excel bøvler" (afsnit 5.3).
- **Bredt format** har én kolonne pr. måling (jan, feb, mar). **Langt format** har én række pr. observation. Tableau foretrækker langt.
- Et produkt-id skal være tekst. Man lægger ikke id'er sammen.
- "Transponer" bytter rækker og kolonner.

---

## 4. Tableau: værktøjet

Hvor: DV 4, 5, 6, 11, 12 og videolinks.

### 4.1 Begreber, du skal kunne

| Begreb | Forklaring |
|---|---|
| Datakilde (data source) | Fil, database eller API, som Tableau læser |
| Live / Extract | Live læser direkte. Extract er et øjebliksbillede, der er hurtigere, men skal opdateres |
| Sheet | Én visualisering |
| Dashboard | Flere sheets samlet på én side, ofte med filtre |
| Dimension | Beskriver og grupperer: artist, by, status |
| Measure (måltal) | Tal, man kan regne på: antal, sum, gennemsnit |
| Diskret / kontinuert | Diskret giver overskrifter (kategorier). Kontinuert giver en akse |
| Marks card | Styrer type, farve, størrelse, form, label, detalje og tooltip |
| Filter | Afgrænser data. Kan gælde ét, flere eller alle sheets |
| Calculated field (beregnet felt) | Nyt felt ud fra andre, fx Cost = [Sales] − [Profit] |
| Aggregering | SUM, AVG, CNT. Samme graf betyder noget nyt, når den skifter fra SUM til CNT |
| Dual axis | To måltal i samme graf. Husk at synkronisere akserne |
| .hyper / .twb / .twbx | Kun data / kun visualisering / begge dele. Aflever .twbx |

**Præcisering af farverne:** Slides siger, at dimensioner er blå og measures grønne. Det passer som udgangspunkt. Teknisk viser blå *diskret* og grøn *kontinuert*, og en dimension som dato kan være grøn (ud over pensum, kilde: https://help.tableau.com/current/pro/desktop/en-us/datafields_typesandroles.htm).

### 4.2 Datoer

- **Date part:** "maj" på tværs af alle år. Viser sæson.
- **Date value:** "maj 2015". Viser tendens.
- Faldgrube fra slides: en date part-graf viser den *samlede* aktivitet i perioden og ikke et gennemsnit.

For The Bank Live: date part viser, om sommeren altid giver forsinkelser. Date value viser, om processen bliver bedre efter ibrugtagning.

### 4.3 Kombinere tabeller: relationship, join og blend (DV 11)

| | Relationship | Join | Blend |
|---|---|---|---|
| Hvad sker der | Tabeller kobles på et fælles felt, men holdes adskilt | Tabeller smeltes til én før analysen | To datakilder regnes hver for sig og samles på ét sheet |
| Fordel | Bevarer detaljeniveau, færre dubletter | Fuld kontrol | Kan koble publicerede kilder og skifte kobling pr. sheet |
| Risiko | Kræver god nøgle | Rækker kan gentages, så summer bliver for høje | Kun værdier, der findes i den primære kilde, kommer med |

De fire joins: **inner** (kun match), **left** (alt fra venstre), **right** (alt fra højre) og **full outer** (alt fra begge).

**Pas på sliden:** Den siger, at et left join også kaldes et blend. De *ligner* hinanden, men er ikke det samme. Et join samler rækkerne først og aggregerer bagefter. Et blend aggregerer hver kilde først og samler derefter (ud over pensum, kilde: https://help.tableau.com/current/pro/desktop/en-us/multiple_connections.htm). Tableau anbefaler relationships som standard (ud over pensum, kilde: https://help.tableau.com/current/pro/desktop/en-us/datasource_relationships_learnmorepage.htm).

**Eksempel på dublet-fælden i jeres data:** Et show har honorar 50.000 kr. og otte freelancere. Et join mellem show og freelancere giver otte rækker, og summen bliver 400.000 kr. Med en relationship bliver den 50.000.

Undervisningens eksempler: cykeldata koblet til regndata på dato, og Airbnb-data, hvor listings.id = reviews.listing_id.

### 4.4 API som datakilde (DV 12)

Eksemplet er DMI's åbne API. Tableau får en REST API-connector fra Tableau Exchange. Man angiver URL, svarformat (JSON), JSON-sti (`$.features`) og login ("No Authentication").

- **Query-parametre** afgrænser: `stationId`, `parameterId`, `datetime`, `limit`. Standardgrænsen er lav, så man kan få for få rækker uden at opdage det.
- **Efterbehandling:** koordinater splittes til bredde- og længdegrad, og UTC flyttes til dansk tid med DATEADD.
- Andre åbne kilder på slides: Energi Data Service, Danmarks Statistik, Dataforsyningen, opendata.dk og Open-Meteo.

**Bro til softwarearkitektur:** Det er samme REST og JSON som i afsnit 8.4. The Back Office kunne udstille `GET /api/statistik`, som Tableau læser på samme måde. Forskellen er, at jeres API kræver login. DMI's gør ikke.

**UTC-fælden:** Et fast tillæg på to timer passer kun om sommeren. Jeres backend regner med tidszonen Europe/Copenhagen (`backend/src/config/tasks.js`) og undgår den fejl.

### 4.5 Dashboards (DV 6)

- **Tiled** ligger i et fast gitter. **Floating** kan placeres frit oven på andet.
- Containere (vandret og lodret) holder orden. Saml filtre og forklaringer i én.
- Et filter kan gælde kun dette sheet, valgte sheets, alle med samme datakilde eller relaterede datakilder.
- Skriv en overskrift, og navngiv alle sheets.
- Superstore-eksemplet (DV 5, slide 10) har nøgletalsfelter øverst: salg 1,04 mio. € (▲ 36,2 %), profit 129.000 € (▲ 30,9 %) og 706 kunder (▲ 6,0 %). Et nøgletal uden sammenligning siger ikke meget.

### 4.6 Fordele og ulemper ved Tableau

- **Plus:** gør det nemt at fortælle historien, er interaktivt og håndterer mange formater (DV 4).
- **Minus:** mulighederne er så mange, at man skal vælge, hvilken historie der skal fortælles (DV 4).
- Ud over pensum: licens, oplæring og endnu et system i et landskab, der allerede har for mange (SWOT W6).

---

## 5. Vælg den rigtige visualisering

Hvor: DV 5 og 7. DV 7 følger Cole Nussbaumer Knaflics *Storytelling with Data*.

**Først:** Er du *analyserende* (leder selv efter noget) eller *forklarende* (har fundet noget og skal vise det)? Et dashboard til en travl koordinator er forklarende.

| Du vil vise | Brug | Undgå | Husk |
|---|---|---|---|
| Ét eller to tal | Stor, enkel tekst | En graf med to søjler | |
| Mange præcise tal | Tabel med lette linjer | Tunge rammer | For stor tabel forvirrer |
| Mønster i en tabel | Heatmap (farvet tabel) | Ren taltabel | Øjet finder den højeste værdi med det samme |
| Udvikling over tid | Linjegraf | Søjler med mange perioder | Fremhæv én linje |
| Spredning over tid | Linje for gennemsnit med bånd for min. og maks. | Kun gennemsnit | Slides bruger ventetid på pas |
| Før og efter | Slope graph (hældningsgraf) | To cirkeldiagrammer | |
| Sammenligne kategorier | Søjler | Akse, der ikke starter i nul | Vandrette ved lange navne |
| Dele af en helhed over kategorier | Stablet søjle | For mange lag | Kun nederste lag er let at sammenligne |
| Sammenhæng mellem to tal | Punktdiagram (scatter plot) | Linje mellem punkterne | Sammenhæng er ikke årsag |
| Geografi | Kort | Kort, når sted er ligegyldigt | |
| Andele | Søjler | Cirkel, og især 3D-cirkel | Slides siger "Not to" og "Don't go there!!" |

**Reglen om nul:** Søjler sammenlignes på længden, så aksen *skal* starte i nul. Linjer læses på hældningen og kan starte et andet sted, hvis det fremgår tydeligt.

**Farvepaletter (DV 5):** kategorisk (forskellige ting), sekventiel (lidt til meget) og divergerende (minus og plus omkring et midtpunkt). Rød-grøn er almindelig, men svær for farveblinde (ud over pensum).

**Videoen "Low Tech SUPER POWERS for Data Storytelling"** (Tableau Conference 2019, ca. 47 min.): løsningen på dashboards, der falder til jorden, er papir. Planlæg budskabet i hånden, før du åbner værktøjet (ud over pensum, kilde: videoens beskrivelse, https://youtu.be/2-48m867oTc).

---

## 6. Styr opmærksomheden: preattentive attributter og gestaltlove

Hvor: DV 9 (og DV 5, slide 5).

**Preattentive attributter** er det, øjet opfatter, før man tænker: længde, bredde, form, størrelse, farve og gruppering. Slides siger: "Få brugerne til at se det, før end de ved, at de ser det."

**Gestaltlovene** kommer fra tysk perceptionspsykologi i starten af 1900-tallet.

| Lov | Vi opfatter … | Slides' eksempel | På et dashboard |
|---|---|---|---|
| Nærhed (proximity) | ting tæt på hinanden som en gruppe | Menukort, formularfelter | Sæt filteret ved den graf, det styrer |
| Lighed (similarity) | ens farve eller form som samme slags | Grønne og grå firkanter | Samme farve for "uafklaret" overalt |
| Lukkethed (closure) | hele figurer, selv om noget mangler | WWF's panda | Drop unødvendige rammer |
| Indramning (enclosure) | ting i samme felt som en gruppe | Skyggede måneder aug.–okt. | Lys baggrund bag nøgletal |
| Kontinuitet (continuity) | en linje, der fortsætter | Prikker på linje | Ret elementer ind efter hinanden |
| Forbindelse (connection) | forbundne ting som hørende sammen | Flowchart, linjegraf | Linje mellem runderne |
| Intensitet (intensity) | det kraftigste først | Tæl 3-tallene | Kun det kritiske er mættet farve |

**Eksemplet at huske:** Ti grå søjler med bilfejl. "Der sker ikke meget." Farv de syv med mindst ti pr. 1.000. Fremhæv til sidst de tre om støj med en kort tekst. Data er de samme, men budskabet kan ses. Det er lighed, der brydes med vilje.

Lovene gælder også for jeres BPMN-model, brugerrejse og brugerflade. Spørger censor til æstetik, kan du bruge dem dér.

---

## 7. Manipulation: sådan snyder grafer

Hvor: DV 9. Slides' råd: "Stop med at manipulere, du bliver fanget før eller siden alligevel."

| Trick | Eksempel | Afslør det |
|---|---|---|
| Afkortet y-akse | Huspriser fra 80.000 til 82.000 vist som "massiv stigning". Reelt 2,5 % | Starter aksen i nul? |
| Forkert placerede punkter | FOX: 8,6 % ledighed tegnet på højde med 9,0 % | Passer punkt og tal? |
| Misvisende søjler | 6.000.000 tilmeldte mod mål på 7.066.000 ligner en brøkdel | Læs tallene |
| Ord | "Omkostninger" eller "investeringer" | Hvem har valgt ordet? |
| Sammenhæng som årsag | Mexicanske citroner og trafikdræbte, R² = 0,97 | Findes en fælles forklaring? |
| Forkert form | Cirkel med 50 + 38 + 60 = 148 % | Summer til 100? |
| Cherry picking | 88 % opbakning, men kun blandt egne vælgere | Hvem er spurgt? |
| Skala og kort | Tegning ude af skala, kortprojektioner | Er arealet rigtigt? |

**Vend det mod jer selv:** Rapporten skriver "en reduktion på 45 %" (7.5). Det er *antal aktiviteter*, ikke tid. En læser kan tro, processen er 45 % hurtigere. Sig det selv, før censor gør.

---

## 8. Korrelation, r, R² og p-værdi

Hvor: DV 10, og DV 9 om årsag.

| Tal | Hvad det siger | Interval |
|---|---|---|
| r (korrelationskoefficient) | Styrke og retning af en lineær sammenhæng | −1 til 1 |
| R² (forklaringsgrad) | Hvor stor en del af variationen i Y modellen forklarer. 0,85 = 85 % | 0 til 1 |
| p-værdi | Om sammenhængen er statistisk sikker. Under 0,05 kaldes signifikant | 0 til 1 |

**Skalaen på slides gælder |r|:** 0,0–0,2 meget svag. 0,2–0,4 svag. 0,4–0,6 moderat. 0,6–0,8 stærk. 0,8–1,0 meget stærk.

**I Tableau:** lav et punktdiagram med kontinuerte felter, vælg Analytics → Trend Line → Linear, og hold musen over linjen. Linjen er y = a + b·x.

**Præciseringer (ud over pensum):**

- Sliden kalder R² for korrelationskoefficienten. Det korrekte er, at r er korrelationskoefficienten, og R² er determinationskoefficienten. Ved én forklarende variabel er r = ±√R², med samme fortegn som hældningen.
- p-værdien er sandsynligheden for at se data mindst så ekstreme som disse, *hvis* der ingen sammenhæng er. Den er ikke sandsynligheden for, at sammenhængen er tilfældig.

**Regn eksemplet igennem:** Cykler = −16,46 · nedbør + 148,7, R² = 0,161 og p = 0,173. Så er r ≈ −0,40, altså på grænsen mellem svag og moderat negativ. Kun 16 % er forklaret, og p er over 0,05. **Konklusion: man kan ikke påvise, at regn giver færre cykler ud fra disse data.** At alle tørre dage er lagt sammen i ét stort punkt, forvrænger også linjen (egen observation).

**Fra korrelation til kausalitet:** Spørg efter tidsrækkefølge, en troværdig mekanisme og andre forklaringer (en tredje variabel). For The Bank Live: falder ventetiden efter ibrugtagning, kan det også skyldes lavsæson. Sammenlign derfor med samme måned året før, eller lad nogle artister starte senere.

---

## 9. Var fravalget fornuftigt?

### 9.1 Hvad rapporten siger (3.3.1)

I forventede ikke, at The Bank Live ville dele faktiske data om artister, omsætning og andet fortroligt. I anerkender, at forretningsanalyse *kan* bidrage til procesoptimering, men vurderede de to andre områder som mere relevante.

### 9.2 Argumenter for fravalget

- Kravet var to af tre emneområder. Rapporten har højst 30 normalsider, og dybde er bedre end bredde.
- Problemet var en proces uden målinger. Der var intet datasæt om ventetid at visualisere.
- Et dashboard viser et problem, men løser det ikke. Flaskehalsen var ansvar og viden (afsnit 4.4 og 6.2).
- Metoden var kvalitativ: I ville forstå arbejdsgangen frem for at måle den (afsnit 3.7).
- Rækkefølgen er rigtig. Først skal en proces være digital, så opstår data, og så kan man analysere.

### 9.3 Argumenter imod

- Begrundelsen er en *forventning*. Rapporten viser ikke, at I spurgte.
- Kunden fortalte selv åbent, at de har "ret klare målepunkter" og meget salgsdata (Bilag 2, 00:37:16).
- Et dashboard behøver ikke omsætning. Ventetid og svar er procesdata.
- Strategien er at blive mere datadrevet (afsnit 4.3.2), og eksamensopgaven siger det samme om organisationen.
- Billetsalg hver mandag i forskellige formater, tastet ind i Excel (5.2.1.3), er skoleeksemplet på et dashboard. Det blev fravalgt som kort proces, der kan klares med AI.
- I har selv kravet F25 om statistik.

### 9.4 Et svar, du kan sige højt

> "Vi skulle vælge to af tre områder. Vi fravalgte forretningsanalyse, fordi vi forventede, at vi ikke kunne få data om artister og omsætning, og fordi der ikke fandtes målinger af selve processen. Set tilbage er begrundelsen for snæver. Et dashboard havde ikke krævet omsætningstal, og vi burde have spurgt. Men rækkefølgen holder: processen skal være digital, før den kan måles. Nu gemmer The Back Office tidspunkterne, så et dashboard over gennemløbstid og svarprocent er et naturligt næste skridt. Vi har det faktisk som krav F25, men nåede det ikke."

Skift "nåede det ikke" ud, hvis det var et bevidst valg. Specen siger kun "uden for scope", ikke hvorfor.

---

## 10. Hvad et dashboard kunne have givet The Bank Live

Eksamensopgaven beder i emneområde 3 om et Tableau-dashboard, begrundet datavalg, en løsningsmodel for, hvordan data hentes ind, og et overblik til målgruppen (side 3). Her er alle dele skitseret.

### 10.1 Nøgletallene

Tabel- og feltnavne er kontrolleret i den afleverede version (`main`, mappen `backend/migrations`).

| Nøgletal | Beregning | Datakilde i The Back Office | Visualisering | Beslutning, det støtter |
|---|---|---|---|---|
| Gennemløbstid pr. artist i en runde | Fra runden åbner, til artisten er hos produktionen | `review_round.opened_at` → `round_artist.production_at` | Linje pr. uge med min./maks.-bånd og målstreg ved fem arbejdsdage | Bliver processen hurtigere? |
| Agentens svartid | Fra sendt til godkendt | `show_change.sent_to_agent_at` → `agent_approved_at` | Vandrette søjler med median pr. agent | Hvem har brug for hjælp eller en anden frist? |
| Tid til holdet er afstemt | Fra overdragelse til godkendt bemanding | `show.production_at` → `staffing_approved_at` | Samme linje, anden farve | Flyttede flaskehalsen til produktionen? |
| Andel uafklarede hold | Shows hos produktionen uden godkendt bemanding ÷ alle shows hos produktionen | `show` | Stort tal og heatmap (artist × uge) | Hvilke artister kræver opkald i dag? |
| Svarprocent | Aktive svar (ja + nej) ÷ spurgte | `show_freelancer.requested_at`, `show_answer.answer` | Stablet vandret søjle: ja, nej, venter, antaget ja | Virker linket, eller lever vi på tavshed? |
| Rettelser pr. artist | Antal rettelser, fordelt på felt | `correction.field_key`, `created_at`, `resolved_at` | Søjler, sorteret | Hvilke felter skal have faste skriveregler i SystemOne? |

**Den stærkeste pointe:** Skil "sagde ja" fra "svarede ikke". Tavshed er stadig et ja (afsnit 7.1), men systemet kender forskellen: status hedder `accepted` og `assumed` (`backend/src/staffing/memberState.js`). Vises de som ét tal, ser alt fint ud, mens risikoen er skjult. Det er manipulation uden ond vilje.

### 10.2 Skitse

```
+--------------------------------------------------------------------+
| UGENS RUNDE  uge 3        Filter: [Artist v] [Produktion v] [Uge v] |
+----------------+----------------+----------------+-----------------+
| Uafklarede     | Median tid til | Aktive svar    | Over frist      |
| hold  4 af 40  | produktion 3 d | 71 %           | 2 artister      |
+----------------+----------------+----------------+-----------------+
| Gennemløbstid pr. uge           | Uafklarede hold (artist x uge)   |
| linje + baand, maal = 5 dage    | heatmap, kun roedt paa kritiske  |
+---------------------------------+----------------------------------+
| Svar: ja | nej | venter | antaget ja       (stablet, pr. artist)    |
+--------------------------------------------------------------------+
```

Tallene i skitsen er opfundne og viser kun formen.

**To målgrupper, to visninger:** Koordinatoren skal bruge status *i dag*. Ledelsen skal bruge udviklingen *over tid*. Bland dem ikke på samme side.

**Designvalg med teori bag:** Nøgletal øverst som stor tekst (DV 7). Én mættet farve til det kritiske (intensitet). Filtre samlet i én container (nærhed, DV 6). Median frem for gennemsnit, fordi få ekstreme ventetider trækker gennemsnittet op (ud over pensum).

### 10.3 Hvordan data kommer ind

1. SystemOne → CSV eller XLSX → import i The Back Office (findes).
2. Tidspunkter gemmes, når medarbejderne arbejder (findes).
3. En læseadgang til Tableau: en database-view uden navne, eller et statistik-endpoint (mangler).
4. Tableau med dagligt extract (mangler).

**Et enklere alternativ:** en statistikside direkte i The Back Office. Den kræver ingen licens og intet nyt system. Tableau er bedst, hvis man også vil koble billetsalg på. Noget af grundlaget findes: rundens historik viser i forvejen en tidslinje og optællinger (`backend/src/rounds/history.js`).

### 10.4 Begrænsninger, du bør nævne selv

- **Ingen baseline.** Før-tallene er skøn fra ét interview: fem minutter til fem dage hos agenten, en uge til tre måneder for afklaring af hold (Rapport 6.1 skriver 1 uge til 10 dage), ca. tre uger for 15 planer og ca. 10 timer i en aktiv uge. Man kan ikke måle forbedring præcist mod et skøn. Bilag 18 indrømmer selv, at der mangler målinger.
- **Historik overskrives.** En freelancer har ét svar pr. show og ét tidspunkt for seneste forespørgsel. Spørges der igen, erstattes tidspunktet. Det samme sker med godkendt bemanding, når et ændret show sendes til produktionen på ny. Rundens egne tidspunkter bevares derimod. Et dashboard over tid kræver en log eller et ugentligt øjebliksbillede.
- **Rykkere registreres ikke.** F25 vil tælle dem, men de sker på mail og telefon.
- **Små tal.** 40 artister og 52 uger er lidt. Vær varsom med signifikans og prædiktion.
- **Goodharts lov** (ud over pensum): bliver et tal et mål, bliver det dårligere som mål. Måles agenter på svartid, kan de godkende uden at læse. Korrekthed har veto over effektivitet (afsnit 7.3), så vis altid fejl ved siden af tid.

### 10.5 GDPR

- Vis svar pr. *artist* og ikke en rangliste over freelancere. "Hvem siger oftest nej" kan koste folk arbejde. SWOT T4 nævner netop deres usikre vilkår.
- Svar indsamlet for at bemande et show må ikke uden videre bruges til at vurdere personer. GDPR kalder det formålsbegrænsning (ud over pensum).
- Constitution kræver rollebaseret adgang, kun nødvendige persondata og en regel for sletning. I løsningen er sletning manuel og foretages af en administrator. Der er ingen automatisk frist.
- Fortæl freelancerne, hvad data bruges til. Det er datatransparens (DV 1).
- Median pr. agent er overvågning af kolleger. Aftal det først.

---

## 11. Sammenhæng med det, I valgte

| Jeres metode | Hvad data kunne tilføje |
|---|---|
| BPMN AS-IS | Målt tid på hvert trin i stedet for antal trin |
| Waste-analyse | Dokumentation for, at ventetid er størst |
| 5 Whys | Test af rodårsagen: forsvinder ventetiden, når holdet afstemmes først? |
| Gap-analyse | Målbart mål for juni 2027 |
| Digital modenhed | "Anvendelse af data" er sat til 2 (svagt) i Bilag 19. Et dashboard løfter netop den dimension |
| Kvalitetsattributter | Målene i Bilag 18 (fem arbejdsdage, 50 % mindre tid, 95 % rettet automatisk) kan kun efterprøves med data |
| SWOT S4 | "Meget salgsdata" er en styrke, der ikke bruges i løsningen |

---

## 12. Sandsynlige spørgsmål

1. *Hvorfor fravalgte I forretningsanalyse?* Se 9.4.
2. *Hvilke tre nøgletal ville du vælge?* Gennemløbstid, andel uafklarede hold og svarprocent med antaget ja for sig.
3. *Hvad er forskellen på en dimension og et measure?* Artist grupperer, antal dage regnes på.
4. *Join eller relationship?* Relationship som standard. Join kan gentage rækker og give for høje summer.
5. *Hvilken graf til ventetid?* Linje med bånd for spredning. Gennemsnittet alene skjuler de fem dage.
6. *Hvad betyder R² = 0,16?* Modellen forklarer 16 %. Er p samtidig over 0,05, kan man ikke konkludere en sammenhæng.
7. *Hvordan ved I, at løsningen virker?* Det ved vi ikke endnu. Vi har reduceret antal aktiviteter i modellen, men ikke målt tid.
8. *Hvordan kan en graf manipulere?* Afkortet akse, cherry picking, forkert form.
9. *Hvordan hænger det sammen med digital modenhed?* Brug af egne data på tværs er generation 2.
10. *Hvad er de etiske problemer?* Måling af enkeltpersoner i en branche med usikre ansættelser.

---

## 13. Hvor finder jeg det?

| Slidesæt | Indhold | Sider |
|---|---|---|
| DV 1 Digitaltransformation | Dataorganisering, værdikæde, fire analysetyper | 16 |
| DV 2 FactFulness | Rosling, Gapminder, hypoteser | 8 |
| DV 3 Cykeldata | Dataindsamling, AI-analyse og kritik | 13 |
| DV 4 Cykeldata i Tableau | Import, datatyper, dual axis | 11 |
| DV 5 Sheets, Superstore | Grundbegreber, datavask, marks, filtre, datoer | 47 |
| DV 6 Dashboards, Superstore | Containere, filtre, aggregering | 15 |
| DV 7 Choosing an effective visual | Valg af graf | 32 |
| DV 8 Selvvalgt opgave | Hele processen som opgave | 6 |
| DV 9 Manipulation og gestaltlove | Snyd, preattentive attributter, gestalt | 43 |
| DV 10 Korrelationskoefficienten | R², p, trendlinje | 3 |
| DV 11 Relationship og Airbnb | Relationship, joins, case | 12 |
| DV 12 API'er | REST-connector, DMI | 11 |
| Tableau youtube links.docx | To videoer: installation og første graf (17 min.) samt joins (14 min.) | – |

### Links, der er slået op

| Link | Hvad det er | Status |
|---|---|---|
| https://youtu.be/6xv1KvCMF1Q | Alex The Analyst: installation og første visualisering, video 1 af 5 | Titel, beskrivelse og kapitler læst, se afsnit 14 |
| https://youtu.be/A4SVUF-fTwc | Alex The Analyst: joins i Tableau, video 4 af 5 | Titel, beskrivelse og kapitler læst, se afsnit 14 |
| https://youtu.be/zOR0-nygfDE | Alex The Analyst: begynderprojekt med Airbnb-data, video 5 af 5, 44 min. | Titel, beskrivelse og kapitler læst, se afsnit 14 |
| https://youtu.be/j8FSP8XuFyk | Alex The Analyst: Tableau på under to timer. 90 min. ifølge YouTube, 130 på sliden | Titel og beskrivelse læst (ingen kapitler), se afsnit 14 |
| https://youtu.be/2-48m867oTc | Knaflic: Low Tech SUPER POWERS | Titel, beskrivelse og kapitler læst, se afsnit 14 |
| https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen | Roslings TED-foredrag fra 2006 | Transskript læst som referat, se 14.1 |
| https://fb.watch/j8Cg5bZCa5/ | Rosling i DR2 Deadline 2015 | Selve klippet er ikke set. At interviewet fandt sted er bekræftet på https://videnskab.dk |
| SharePoint-mapper i DV 2, 7 og 9 | Upload af elevopgaver | Kræver login. Ikke åbnet |

Videoernes tale er ikke hørt. Hvad de handler om, og hvordan emnerne er dækket på anden vis, står i afsnit 14.

---

## 14. Videoer i pensum

**Hvad er gjort.** YouTube har undertekster til alle ti videoer, men svaret var tomt, da de blev hentet. Ingen af videoerne er altså hørt. I stedet er titel, beskrivelse og YouTubes kapitelliste læst, og hvert emne er dækket af en anden åben kilde. Alt i afsnittet er **(ud over pensum)**, medmindre der står en slide. Vil du se noget selv, så tag Knaflic og TED-foredraget først.

### 14.1 Hans Rosling: "The best stats you've ever seen" (TED2006, DV 2)

Talen er læst som referat af et offentligt transskript (kilde: https://singjupost.com/?p=929, dér under titlen "Stats That Reshape Your World-View"; indholdet svarer til TED-foredraget).

1. **Problemet er forudfattede meninger, ikke uvidenhed.** Svenske studerende skulle fem gange vælge det land med højest børnedødelighed. De fik i snit 1,8 rigtige ud af 5. En chimpanse, der gætter, ville få 2,5.
2. **Boblediagrammet.** Hvert land er en boble, størrelsen er befolkning. Han lader årene løbe fra 1962. "Vi" (små familier, langt liv) og "dem" (store familier, kort liv) smelter sammen undervejs.
3. **Sammenligning gør tallet levende.** Vietnam i 2003 lå, hvor USA lå i 1974, både på levetid og familiestørrelse.
4. **Kløften er en myte.** De fleste mennesker er i midten af indkomstfordelingen.
5. **Gennemsnit skjuler forskelle.** Der er store forskelle inden for Afrika og inden for det enkelte land. Løsninger skal passe til konteksten.
6. **Data ligger låst inde** bag adgangskoder, priser og kedelige tabeller. Gapminder skal gøre dem frie, søgbare og synlige.
7. **Visualisering skaber hypoteser.** Den beviser ikke noget alene.

**Kobling til jer:** Punkt 5 er argumentet for at vise spredning og ikke kun gennemsnitlig ventetid. Punkt 6 ligner SystemOne: data findes, men kan kun komme ud som en fil.

### 14.2 Hans Rosling i DR2 Deadline 2015 (DV 2)

Klippet ligger på Facebook og er ikke set. Indholdet kendes fra omtale: Han sagde "Det går langt bedre, end vi tror", brugte æbler til at vise, hvor flygtningene fra Syrien faktisk var, og kritiserede at danne sit verdensbillede ud fra medierne (kilder: https://videnskab.dk/kultur-samfund/5-ting-vi-kan-laere-af-hans-rosling/ og https://www.altinget.dk/artikel/doedsfald-professor-hans-rosling-68). **Pointe:** god visualisering kræver ikke dyrt værktøj. Den kræver et klart budskab.

### 14.3 Cole Nussbaumer Knaflic: "Low Tech SUPER POWERS for Data Storytelling" (47 min., DV 7)

Kapitlerne viser forløbet: det mislykkede dashboard → iterér på visualiseringer → spørg hvorfor → analysér og forbered data → storyboard → brainstorm og redigér → feedback → fortællebue → præsentér.

Metoden er beskrevet i Knaflics egne tekster (kilder: https://www.storytellingwithdata.com/blog/2015/8/24/how-i-storyboard og https://www.storytellingwithdata.com/blog/2018/11/18/stickies):

1. **Storyboard før software.** Skriv én idé pr. gul seddel. En seddel kan blive til en slide, et afsnit eller en graf.
2. **Brainstorm først, redigér bagefter.** Hold de to adskilt. Gruppér sedlerne, flyt rundt, og læg de fravalgte i en bunke for sig.
3. **Læg dem i en fortællebue.** Hvert trin skal give mening uden tallene. Ellers er overskriften forkert.
4. **Få feedback, mens det er papir.** Det er let at smide en seddel ud og svært at slette en færdig graf.

**Brug det i eksamen:** I arbejdede sådan med BMC og SWOT på sedler. Skulle I lave et dashboard, ville første skridt være en papirskitse, som koordinatoren kunne rette i.

### 14.4 Alex The Analyst: fire Tableau-videoer (DV 5, 6, 11 og linkdokumentet)

| Video | Kapitler i videoen | Det skal du kunne |
|---|---|---|
| Installation og første visualisering (17 min.) | Tableau Public, forbind til data, brugerfladen, linjegraf, marks card, labels, filtre, dashboard | Rækkefølgen: data → sheet → marks → filter → dashboard |
| Joins (14 min.) | Relationships mod joins, inner, right, full og left, egne join-betingelser, flere tabeller | Se 4.3 |
| Begynderprojekt med Airbnb (44 min.) | Undersøg data, forbered, join tabeller, løs datafejl, pris pr. postnummer, kort, omsætning, pris pr. soveværelse, konkurrence, dashboard, publicér | En hel analyse fra spørgsmål til råd |
| Tableau på under to timer (90 min.) | Ingen kapitelliste. Beskrivelsen nævner videospil, Starbucks, joins og Airbnb | Samler de tre andre |

**Joins, som Tableaus egen vejledning forklarer dem** (kilde: https://help.tableau.com/current/pro/desktop/en-us/joining_tables.htm):
- Inner join smider rækker uden match helt væk. Left, right og full outer beholder dem og viser null, hvor der mangler noget.
- Er der flere betingelser, skal alle være opfyldt. Felterne skal have samme datatype.
- **Union** er ikke et join. Union lægger rækker *under* hinanden, join sætter kolonner *ved siden af*.
- Relationships er standard, fordi hver tabel beholder sit detaljeniveau. Vælg join, når du bevidst vil filtrere eller gentage rækker.

**Airbnb-projektet trin for trin** (to andres gengivelser af samme type projekt med samme grafer: https://sites.google.com/view/nicholas-ramsdell/project-1 og https://dennis-muchemi.github.io/DennisMuchemiDA.github.io/Seattle%20AirBnB%20Tableau%20Project/seattle_airbnb_insights_projects.html):
1. Spørgsmål: Hvilken bolig skal man købe for at leje ud?
2. Kobl boliger (listings) og kalender på id.
3. Søjler med gennemsnitspris pr. postnummer, og de samme tal på et kort.
4. Linje over året, som viser sæson.
5. Pris efter antal soveværelser. Flere rum giver højere pris.
6. Antal boliger pr. rumstørrelse. Få store boliger betyder mindre konkurrence.
7. Dashboard og anbefaling.

**Læring:** Pris alene er ikke nok. Først sammen med konkurrencen bliver det et råd. På samme måde skal ventetid hos The Bank Live ses sammen med antal shows.

### 14.5 "What is GAP Analysis?" (Business School 101, 7 min., gap-emnet)

Kapitler: syvtrinsproces, typer, fordele, begrænsninger. De syv trin kunne ikke findes ordret. Kernen er den samme i alle kilder: sæt målet, mål nutiden, beskriv gabet og dets årsag, og lav en plan (kilder: https://www.techtarget.com/news/gap-analysis/847843/, https://asana.com/resources/gap-analysis.md og HBS-artiklen i pensum).
- **To typer gab:** *performance gap* (vi når ikke vores mål) og *opportunity gap* (vi udnytter ikke en mulighed). Jeres er mest det første.
- **Fordel:** giver et fælles sprog for "hvor er vi" og "hvor vil vi hen" og peger på, hvor ressourcer skal bruges.
- **Begrænsning:** resultatet er kun så godt som mål og målinger. Har man ikke en baseline, bliver gabet et skøn. Det gælder også Bilag 17.

### 14.6 "Business Capabilities" (SAP LeanIX, 10 min., capability-emnet)

Kapitler: hvad er capabilities, hvad opnår man med mapping, hvordan starter man, gode råd. Fra LeanIX' egen side (kilde: https://www.leanix.net/en/wiki/ea/business-capability): en capability siger *hvad* virksomheden skal kunne og ikke *hvordan*. Den er stabil over tid. Start med strategien, find 5-10 på øverste niveau, del dem op, undgå overlap, vurdér dem, og kobl dem til it-systemerne. Så ser man huller og dobbelte systemer.

### 14.7 "The Improvement Kata in 10 Minutes" og Toyota Kaizen (lean-emnet, Lean Simulation Game slide 11-12)

- **Improvement Kata:** forstå retningen → forstå nutiden → sæt næste måltilstand → eksperimentér dig frem (kilde: https://www.lean.org/the-lean-post/articles/kata-classics-the-improvement-kata-in-10-minutes/, kendt fra søgeresultat, og slide 11). Næsten samme tankegang som jeres gap-analyse, men i små skridt og uden en færdig plan.
- **Kaizen:** små, løbende forbedringer, foreslået af dem, der gør arbejdet. Det kræver en fast standard, for ellers kan man ikke se, hvad der afviger (kilde: https://mag.toyota.co.uk/kaizen-toyota-production-system). Hvilket klip sliden mener, kunne ikke afgøres.

### 14.8 Videoer i Systemudvikling

**"Domain Model – Part A" (BigLeap Solutions, 13 min.).** Kapitler: domæneentiteter, invarianter mod forretningsregler, hvad modellen er til, hvordan man laver den, tjekliste til at finde entiteter, øvelse.
- *Forretningsregel:* hvordan forretningen vil have, at systemet opfører sig. *Invariant:* en regel, der aldrig må brydes. Alle invarianter er forretningsregler, men ikke omvendt (kilde: https://dev.to/saras_growth_space/lld-domain-modeling-business-rules-invariants-the-rules-your-system-must-never-break-13o6).
- *Hos jer:* "slutdato må ikke ligge før startdato" er en invariant, og databasen håndhæver den. "Intet svar inden fristen betyder ja" er en forretningsregel, som kunden kan ændre.
- *Find entiteter* (Larmans metode, kilde: https://courses.cs.vt.edu/cs3704/spring22/lecture_notes/SE3-Requirement5.pdf, kendt fra søgeresultat): brug en kategoriliste, understreg navneord i teksten, tegn klasserne, og tilføj associationer og attributter. Er du i tvivl, så lav en klasse frem for en attribut.

**"UML Class and Object Diagrams" (Geekific, 10 min.).** Kapitler: klassediagram, arv, association, aggregering, komposition, objektdiagram.
- *Association:* to klasser kender hinanden. *Aggregering:* helheden har delen, men delen overlever alene (klasse og elev). *Komposition:* delen dør med helheden (hus og værelse) (kilde: https://www.tutorialspoint.com/uml/uml_association_vs_aggregation_vs_composition.htm).
- *Hos jer:* freelancer og setup er aggregering, for freelanceren findes, selv om holdet slettes. Forfatteren retter selv, at en pil i objektdiagrammet til sidst vender forkert.

**"How I'd Teach a 5 Year Old to Build AI Agents" (9x, 19 min.).** Kapitler: komponenter, værktøjer, sprogmodel, hukommelse, systemprompt, websøgning, mail, test, brug i virksomheder. Eksemplet er en julemandshjælper, der finder legetøj og sender ønskelister.
- En agent består af **sprogmodel** (ræsonnerer), **hukommelse** (kontekst), **systemprompt** (rolle og regler) og **værktøjer** (kan handle, fx søge og sende mail). En **trigger** starter den (kilder: videoens beskrivelse og https://www.freecodecamp.org/news/how-to-build-ai-workflows-with-n8n/).
- *Hos jer:* Claude Code er en agent. Constitution og specs er dens faste regler og kontekst, og filer og terminal er dens værktøjer. Derfor gav en forkert constitution forkerte forslag.
