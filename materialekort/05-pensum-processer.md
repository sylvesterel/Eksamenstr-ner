# 05 – Forretningsprocesser & optimering (FDA, emneområde 2)

**Sådan læser du kortet.** Pensum er facit. Alt der kommer andre steder fra, er mærket *(ud over pensum)*, gerne med kilde. "FDA 7. BPMN case, slide 12" betyder filen i mappen "Forretningsdesign og analytics" og slidets nummer i PDF'en. Bøgerne har også bogens egne sidetal ("s. 24").

## 0. Overblik: hele emneområdet på én side

Emneområdet handler om ét forløb: **forstå processen → find det, der ikke virker → find årsagen → tegn en bedre proces → find ud af, hvad der skal til for at nå derhen.**

| Trin | Spørgsmål | Værktøj | Emne-id | I jeres opgave |
|---|---|---|---|---|
| Ramme | Hvordan arbejder vi struktureret med processer? | BPM (4 faser) | bpm | valgt |
| 1 | Hvad er processen, og hvem er med? | SIPOC | sipoc | valgt |
| 2 | Hvordan løber den helt præcist i dag? | BPMN AS-IS | bpmn | valgt |
| 3a | Hvad skaber ikke værdi? | Waste (Lean) | waste, lean | valgt |
| 3b | Hvor lang tid tager strømmen, og hvor ligger ventetiden? | Value Stream Analysis/Mapping | vsa | fravalgt |
| 3c | Hvorfor sker det? | 5 Whys, fishbone, A3/DMAIC | five-whys | valgt |
| 3d | Hvad skal forretningen kunne? | Capability mapping | capability | fravalgt |
| 3e | Hvor digitale er de? | Digital modenhed (5 generationer) | digital-modenhed | valgt |
| 4 | Hvordan skal processen se ud? | BPMN TO-BE | bpmn | valgt |
| 5 | Hvad mangler for at komme derhen? | Gap-analyse | gap | valgt |

**Pensums egen rækkefølge** (FDA 7. BPMN case, slide 25, øvelsen med ridecenteret): SIPOC → marker waste med rødt og nødvendig waste med gult → vælg en proces og tegn den i BPMN → marker problemer med lyn → lav root cause-analyse, fx 5 Whys. Bagefter (FDA 8. BPMN to-be, slide 9-17): capabilities, digital modenhed, gap og BPMN TO-BE. Jeres rapport følger stort set den rækkefølge. Det er et godt argument, hvis du bliver spurgt "hvorfor i den rækkefølge?".

**Fem forskelle du skal kunne sige i søvne**

| Par | Forskel |
|---|---|
| BPM og BPMN | BPM er *ledelsesdisciplinen* (arbejde løbende med processer). BPMN er *tegnesproget*. |
| SIPOC og BPMN | SIPOC er 5-7 trin set oppefra uden beslutninger. BPMN viser hver aktivitet, rolle, beslutning og slutning. |
| Proces og capability | Processen er *hvordan*. Capabilityen er *hvad* man skal kunne. |
| Waste og root cause | Waste siger *at* og *hvor* noget er spild. Root cause siger *hvorfor*. |
| Digital modenhed og gap | Modenhed er *hvor* de står. Gap er *afstanden* til målet, og hvad der skal til for at lukke den. |

---

## 1. BPM – Business Process Management (`bpm`, valgt)

### Hvad det er
En **holistisk ledelsesfilosofi** med fokus på løbende procesforbedringer og operationel disciplin. Man designer, implementerer, eksekverer, overvåger og optimerer processer (FDA 5. BPMN intro 1, slide 4).

**Cyklussen:** Definér → Implementér → Eksekvér → Monitorér → Analysér og optimér → og forfra. Pointen er, at BPM ikke er et projekt med en slutdato.

### De 4 faser (FDA 5. BPMN intro 1, slide 9-14)

| Fase | Hvad man gør |
|---|---|
| 1. Scoping og planlægning | Formål og mandat på plads. Overblik over processer og forretningsmodel. Afklar potentiale og forventninger med procesejere. Vælg og validér processen. Find interessenter: hvem skal med? |
| 2. Proceskortlægning (as-is) | Workshop: aktiviteter og aktører, data, it-systemer, problemer og idéer. Tegn flowet, evt. med tidsforbrug. Interview og observation kan også bruges. |
| 3. Analyse og (re)design (to-be) | Lean-spild, root cause, nye mål, kundens perspektiv på værdi, digitalisering. |
| 4. Implementering | Governance med roller og ansvar (procesejerskab), læring og forandringsledelse, procesmodenhed. En cyklus, ikke noget statisk. |

Rundt om faserne ligger projekt- og programledelse, modelleringsteknikker, facilitering og interview samt kommunikation og forandringsledelse (slide 10).

### Begreber
- **Harmons pyramide** (slide 5, Harmon 2014): *Enterprise level* (strategi, procesarkitektur, måling, governance) → *Business process level* (redesign, Six Sigma, Lean, dokumentation) → *Implementation level* (HR: jobdesign, træning, viden; IT: BPM-systemer, ERP, databaser). Pointe: en procesændring skal hænge sammen på alle tre niveauer.
- **Porters værdikæde** (slide 8): ledelsesprocesser, **kerneprocesser** (skaber værdi for kunden) og **støtteprocesser** (finans, HR, indkøb, IT).
- **Proces i forretningsmodellen** (slide 7): venstre side af Business Model Canvas er *operating model*, højre side er *value model*. Processerne bor i venstre side.
- **Procesejer (process owner)** (FDA 8. BPMN to-be, slide 7): designer, coach og advokat for processen. En organisation kan være *influencing* (procesejeren kan kun påvirke), *matrix* (delt magt) eller *pure process organization* (organiseret efter processer).
- **RACI** (FDA 5. BPMN intro 1, slide 32): R = udfører. A = har det endelige ansvar, **kun én pr. opgave**. C = rådføres (tovejs). I = informeres (envejs). Tjek: ingen opgave uden R, og ikke for mange R/A på samme person, for det giver flaskehals *(ud over pensum, kilde: leansixsigmagroep.nl, linket på sliden)*.
- **Procesmodenhed, CMMI** (FDA 8. BPMN to-be, slide 6):

| Niveau | Navn | Kendetegn |
|---|---|---|
| 1 | Initial | Uforudsigelig og reaktiv |
| 2 | Managed | Styret på projektniveau |
| 3 | Defined | Proaktiv, fælles standarder i hele organisationen |
| 4 | Quantitatively managed | Målt og datadrevet |
| 5 | Optimizing | Stabil og fleksibel, forbedres løbende |

  **Forveksl ikke** CMMI (hvor modne er *processerne*) med Kræmmergaards generationer (hvor *digital* er organisationen). Det er oplagt eksamensstof.
- **PEMM** (Michael Hammer, link på slide 37): modenhed målt på 5 *process enablers* (design, performers, owner, infrastructure, metrics) og 4 *enterprise capabilities* (leadership, culture, expertise, governance) *(ud over pensum, kilde: resuméer af Hammer, "The Process Audit", HBR 2007)*.

### Gode regler for proceskort (FDA Page 1 How to – BPM, PL Lean)
1 Definér formålet. 2 Hold det simpelt. 3 Definér hver aktivitet klart. 4 Skriv enkelt og **med verbet først** ("Entre the order into the ERP System"). 5 Involvér dem, der udfører processen. 6 En udenforstående skal kunne forstå det. 7 **Kortlæg det typiske as-is-forløb** (80/20) og hold varianter adskilt. 8 Sørg for ejerskab.

### Facilitering af en procesworkshop (slide 35)
Start med *happy flow*, og tag varianter bagefter. Stil åbne spørgsmål. Sæt procenter på gateways. **Hold problemer (as-is) og løsninger (to-be) adskilt.** Byg i lag, parkér sidespor, og validér til sidst: er modellen "fit for purpose"?

### Styrker og svagheder
- **Styrker:** giver en rød tråd fra scope til drift; får forretning og IT til at tale om det samme; tvinger as-is før to-be.
- **Svagheder:** tidskrævende; kan ende i flotte diagrammer uden ændring; kræver procesejer og opbakning; fokus på eksisterende processer kan skygge for radikalt nye løsninger. *(Vurderingerne er delvis ud over pensum.)*

### Kobling til jeres opgave
Rapport afsnit 3.1 bruger de fire trin som rød tråd, og kapitel 5-7 dækker fase 1-3. **Fase 4 er ikke gennemført**: The Back Office er udviklet, men ikke sat i drift. Sig det selv, og sig hvad den ville kræve: en procesejer (oplagt koordinator eller produktion), oplæring og opfølgning på målinger.

---

## 2. SIPOC (`sipoc`, valgt)

### Hvad det er
Et **overordnet proceskort** på én side med Suppliers, Inputs, Process, Outputs og Customers. Bruges **før** det detaljerede kort for at blive enige om, hvor processen starter og slutter, og hvem der er med. I Six Sigma hører det til fasen *Define* i DMAIC (FDA 7. BPMN case, slide 9-11; artiklen fra 6sigma.us i pensummappen).

| Felt | Spørgsmål | Husk |
|---|---|---|
| **S**uppliers | Hvem leverer det, vi skal bruge? | Interne og eksterne |
| **I**nputs | Hvad får vi? | Materialer, ressourcer, information |
| **P**rocess | Hvad gør vi, i 5-7 store trin? | Ingen beslutninger, ingen detaljer |
| **O**utputs | Hvad kommer der ud? | Neutralt formuleret og målbart; her noteres også *waste output* |
| **C**ustomers | Hvem modtager det? | Interne og eksterne |

### Sådan gør man – 7 trin (slide 11)
1 Afgræns processen (start og slut). 2 Outputs. 3 Customers. 4 Processtrin (5-7). 5 Inputs. 6 Suppliers. 7 Validér og justér.
**Læg mærke til rækkefølgen:** man arbejder *bagfra* fra kunden, selv om modellen læses fra venstre mod højre.

### Gode råd og typiske fejl (6sigma.us-artiklen, som rapporten henviser til)
- **Gør:** inddrag flere afdelinger, brug enkelt sprog, hold det overordnet, og validér med data eller observation.
- **Undgå:** at overse interessenter, at blande inputs og outputs sammen, at glemme kundens krav og at have for mange detaljer. Over 7 trin bliver rodet.
- **Voice of the Customer (VOC):** find kundens behov gennem interview, spørgeskema eller fokusgruppe, så outputs passer til det, kunden vil have.
- **Udvidelser:** man kan tilføje kundekrav, målinger (KPI'er) og kontroller, eller lave under-SIPOC'er for komplekse processer.
- **SIPOC er en forløber** for mere detaljerede kort: flowdiagram, swimlane (som BPMN) og value stream map. Den bruges også som grundlag for FMEA (risikoanalyse af fejl) og årsagsmatrix.

### Pensums udvidelse: farver
Skabelonen (FDA SIPOC.pdf; 7. BPMN case, slide 9) farver processtrinnene: **grøn = Value Added (VA)**, **rød = Non Value Added (NVA)**, **gul = Necessary Non Value Added (NNVA)**. Under Outputs står "Identify Waste Output". Derfor er SIPOC i jeres fag også startskuddet til waste-analysen. I den klassiske SIPOC findes farverne ikke.

### Styrker og svagheder
- **Styrker:** hurtig, alle kan læse den, god til afgrænsning, sætter fokus på kunden.
- **Svagheder:** viser ikke hvem der gør hvad, beslutninger, tilbageløb, ventetid eller tid. Man kan ikke redesigne ud fra den alene.
- **Følges op af:** BPMN (detaljer), waste, evt. VSM (tid).

### Kobling til jeres opgave (Bilag 8, Rapport 5.2.2)
Rigtigt: 7 trin, farver efter skabelonen, både interne og eksterne kunder.
**To ting at være klar på:**
1. Rapporten skriver "to af de **tre** leverandører er interne". Bilag 8 viser **fire** (agent, SystemOne, produktionsansvarlig, Outlook).
2. Trin 1 ("gennemgår shows og retter showdata") er grønt, altså værdiskabende. Efter pensums egen definition er rettelser omarbejde. Forsvar: gennemgangen sikrer den korrekthed, som kunden efterspørger, men selve rettelsen giver strengt taget ikke værdi. I dag ville vi dele trinnet i to: gennemgå og rette.

---

## 3. BPMN – Business Process Model and Notation (`bpmn`, valgt)

### Hvad det er
En **international standard** fra OMG (Object Management Group) til at tegne processer, så både forretning og IT kan læse dem. Den bygger på flowcharts, EPC og UML-aktivitetsdiagrammer (FDA 5. BPMN intro 1, slide 18). Version 2.0 kan også eksekveres af et workflowsystem.

**Hvorfor modellere?** (slide 17) Synliggøre ansvar, ressourcer, relationer og informationsflow, finde kritisk vej, flaskehalse og deadlocks samt give grundlag for optimering og automatisering.

**AS-IS** viser processen i dag. **TO-BE** viser den ønskede proces.

### Bruce Silvers grundbegreber (FDA BPMN method and style)
- **God BPMN er korrekt, klar, komplet og konsistent** (*correct, clear, complete, consistent*). Standarden kræver kun det første (s. 4-5).
- **Aktivitet:** en afgrænset handling med klar start og slut, som gentages for hver sag. Den er det eneste element, der har en *performer*. "Håndter kunder" er en løbende funktion, ikke en aktivitet (s. 10-12).
- **Proces:** en sekvens af aktiviteter fra en udløsende hændelse til et defineret slutstadie. Modellen er kort over **alle** mulige veje, ikke kun den typiske (s. 11-13).
- **Hvad BPMN ikke viser:** hvor lang tid noget tager, hvordan den enkelte task udføres, KPI'er og hvorfor (s. 14). Derfor må jeres tider komme fra interview, ikke fra diagrammet.
- **Spørgsmål til fageksperten** (s. 12-13): Hvordan starter processen? Hvad afgør, at den er færdig? Er der forskellige slutstadier? Hvordan kommer man fra X til Y, og er der andre veje?

### Notationsoversigt

#### Hændelser (events) – cirkler
| Symbol | Navn | Betydning | Regel |
|---|---|---|---|
| Tynd ring | Start event | Udløser processen | Blank (None), konvolut (Message) eller ur (Timer) |
| Dobbelt ring | Intermediate event | Noget sker undervejs | Hvidt ikon = *catching* (venter på/modtager). Udfyldt ikon = *throwing* (sender) |
| Dobbelt ring på kanten af en aktivitet | Boundary event | Noget sker, *mens* aktiviteten kører | Fuldt optrukket = afbryder. Stiplet = afbryder ikke |
| Tyk ring | End event | Et slutstadie | Blank, konvolut (sender besked) eller udfyldt cirkel (Terminate) |

- **Message start** hedder "Modtag X" (*Receive X*), og message flowet skal tegnes og navngives. **Timer start** navngives med frekvensen, fx "Hver mandag" (s. 42-43).
- **Flere start events** bruges kun på øverste niveau, fx når samme ordre kan komme ind ad to kanaler (s. 44).
- **Terminate** stopper *alt* på niveauet, også parallelle veje. Brug den kun, når det er meningen (s. 45).
- **"Big 3"** blandt hændelserne er Timer, Message og Error (s. 88-89). Hele standarden har 13 typer.

#### Aktiviteter – rektangler med runde hjørner
| Symbol | Navn | Brug |
|---|---|---|
| Person-ikon | User task | Et menneske udfører den, også hvis det bare er ét klik |
| Tandhjul | Service task | Systemet gør det helt uden menneske |
| Uden ikon | Abstract/None task | Typen er ikke angivet |
| Udfyldt/hvid konvolut | Send/Receive task | Sender/modtager besked |
| Hånd, skriftrulle, tabel | Manual, Script, Business Rule task | Mest til eksekverbare modeller. I almindelige modeller: brug User eller Service (s. 34-35) |
| [+] forneden | Subprocess (sammenfoldet) | Detaljer ligger på et underniveau |
| Tyk kant | Call activity | Genbruger en proces, der findes et andet sted |

Navngiv altid med **verbum + navneord**: "Godkend tourplan", ikke "Tourplan-godkendelse". En subprocess skal starte med en blank start event, og sekvensflow må ikke krydse dens kant (s. 35-36).

#### Gateways – ruder
| Symbol | Navn | Betydning |
|---|---|---|
| Tom eller X | Exclusive (XOR) | Præcis **én** vej vælges. Vælg enten tom eller X, og hold dig til det |
| + | Parallel (AND) | **Alle** veje går i gang. Ved samling ventes på alle |
| Dobbeltring med femkant | Event-based | Den hændelse, der sker **først**, afgør vejen, fx svar modtaget eller frist udløbet *(ikke i bogudsnittet; ud over pensum, men I bruger den)* |
| O | Inclusive (OR) | En eller flere veje *(ud over pensum)* |

- **En gateway træffer ikke en beslutning.** Den tester et resultat, som en aktivitet før den har skabt. Først "Gennemgå tourplan", så gateway "Er den godkendt?" (s. 40-41, fig. 4-10).
- **Alternative veje kræver en gateway.** To pile direkte ud af en aktivitet betyder *parallelt* (s. 39-41).
- **AND-samling må ikke udelades**, når parallelle veje skal mødes. Ellers udføres næste trin én gang pr. vej (s. 41-42).
- Skriv spørgsmål på XOR ("Er holdet afklaret?") og svar på udgangene ("Ja"/"Nej"). Sæt ikke tekst på AND.

#### Ramme og forbindelser
| Element | Betydning | Regel |
|---|---|---|
| Pool | En proces eller en ekstern part | Egen proces: navngiv efter **processen**. Ekstern part: tom *black-box pool* med partens navn (s. 46-48) |
| Lane | Rolle eller afdeling i poolen | Bruges lanes, skal alle elementer ligge i en lane (s. 48-49) |
| Sequence flow (fuldt optrukket pil) | Rækkefølge | **Kun inden for samme pool**. Må krydse lanes, ikke pools |
| Message flow (stiplet pil, cirkel i starten) | Kommunikation | **Kun mellem pools**, aldrig inde i samme proces |
| Association (prikket) | Knytter data/noter til et element | Påvirker ikke flowet |
| Data object (ark) | Midlertidige data i denne sag | Forsvinder når processen slutter |
| Data store (cylinder) | Varige data | Pil ind = opdater, pil ud = læs (s. 49-50) |
| Text annotation, Group | Noter og visuel gruppering | Ingen betydning for flowet |

### Silvers stilregler samlet
Fra bogudsnittet, suppleret fra hans egen liste *(ud over pensum, kilde: https://www.trisotech.com/bpmn-style-rules/)*:
1. Navngiv alle aktiviteter med verbum + navneord.
2. **Én slut-event pr. forskelligt slutstadie**, navngivet efter tilstanden ("Hold bekræftet").
3. Gatewayens udgange svarer til slutstadierne for aktiviteten lige før.
4. Message flow navngives med navneordet for beskeden ("Tourplan (PDF)"), ikke en handling.
5. Alle elementer ligger på en ubrudt kæde fra start til slut.
6. Eksterne parter er black-box pools. Interne afdelinger er **lanes, ikke pools**.
7. Sæt ikke tekst på AND-gateways eller samlende gateways.
8. Hold hvert niveau på højst ca. 10 aktiviteter (*ud over pensum*). Bliver det større, så brug subprocesser.
9. Arbejd oppefra og ned (*top-down*): først overblik, så detaljer.

**Undervisningens egne retningslinjer** (FDA 5. BPMN intro 1, slide 25 og 31): kronologi fra venstre mod højre; defineret starttrigger og slutstadie; definerede roller; artefakter kun hvis nødvendigt; standardiseret sprog; let at forstå. Slide 25 viser desuden et eksempel på **blokstruktur**, hvor hver AND-split samles i en AND-join. Det er et eksempel og ikke en skrevet regel.

Man behøver ikke hele sproget: "Less than 20% of its vocabulary is regularly used" (slide 27). Kernen er sequence flow, task, start, slut, pool og XOR.

### Typiske fejl
| Fejl | Hvorfor er det forkert? |
|---|---|
| Sequence flow mellem to pools | Skal være message flow |
| Message flow mellem to lanes | Lanes er samme proces: brug sequence flow |
| Gateway uden aktivitet før | Hvem har undersøgt det, der spørges om? |
| Afdelinger som hver sin pool | Splitter én proces op i flere |
| Én slut-event til alt | Man kan ikke se, hvordan sagen endte |
| Service task, hvor et menneske klikker | Skal være user task |
| Parallelle veje samlet i XOR eller direkte i en aktivitet | Næste trin køres flere gange |
| Navne som "Excel" eller "Godkendelse" | Ikke en handling |
| Løsninger tegnet ind i AS-IS | Blander nutid og ønske |

### Styrker og svagheder
- **Styrker:** standardiseret; viser ansvar, overdragelser, beslutninger og løkker; samme sprog til as-is og to-be; kan bruges direkte i kravarbejde og automatisering.
- **Svagheder:** viser ikke tid, værdi, oplevelse eller årsag; bliver hurtigt stort; kræver at læseren kender symbolerne; kvaliteten afhænger af kilderne.
- **Følges op af:** waste (værdi), VSM (tid), brugerrejse (oplevelse), 5 Whys (årsag), krav og user stories (løsning).

### Kobling til jeres opgave (Bilag 10 og 11)
**Rigtigt gjort:** kunden/artistholdet som black-box pool, interne roller som lanes, message flows kun mellem pools, flere navngivne slutstadier, lyn på smertepunkter som i undervisningen, og den eventbaserede gateway udtrykker "tavshed er et ja" præcist.

**Her kan censor prikke:**
| Punkt | Ærligt svar |
|---|---|
| Poolen hedder "The Bank Live". Silver vil have processens navn (s. 47) | "Rigtigt, den burde hedde fx 'Udsend tourplan'. Navnet viser nu organisationen, men flowet ændrer sig ikke." |
| TO-BE: "Er hold afstemt?" (produktion) og "Er der fejl i shows?" (koordinator) har ingen aktivitet foran sig i deres lane | "Der mangler en user task, fx 'Afstem hold' og 'Gennemgå ændringer'. Gatewayen tester kun resultatet." |
| TO-BE: "Back-Office DB" peger ind i en gateway | "Dataforbindelser skal gå til en aktivitet eller et event, ikke en gateway (s. 49)." |
| TO-BE: et uafklaret hold ender i "afvent næste runde", men er der ingen ændringer mandagen efter, slutter processen med det samme | "Det er et hul i modellen. Der mangler en vej tilbage til afstemning, fx en timer med påmindelse." |
| Kilden er kun angivet som Silver "Chapter 2" | "Kapitel 2 handler om, hvad en model betyder. Selve symbolerne står i kapitel 4 og 7." |
| TO-BE: AND-split uden AND-join | "De to veje har hver sit formål og sit eget slutstadie, og det er lovligt. Men det afviger fra undervisningens eksempel på blokstruktur (slide 25)." |
| "Generér CSV-fil" er en service task, selv om et menneske starter udtrækket i SystemOne | "Klikker koordinator selv, er det efter Silver en user task (s. 34)." |
| AS-IS har 22 aktiviteter i ét niveau | "Vi ville vise hele flowet samlet. Subprocesser ville give bedre overblik." |

---

## 4. Lean (`lean`, pensum)

### Hvad det er
Lean handler om at give **maksimal kundeværdi med mindst muligt spild**. Pensum giver tre vinkler:

| Kilde | Hvad er Lean? |
|---|---|
| PL Lean (6 Lean Simulation Game, slide 2; PL LEAN Booklet s. 8) | En systematisk tilgang til at forbedre processer, fjerne spild og øge værdi, båret af en kultur |
| Bicheno & Holweg (The Lean Toolbox, s. 4-9) | Et **system**, ikke en værktøjskasse: "vision first, THEN the necessary tools" |
| Modig & Åhlström (Dette er lean, s. 118-125) | En **virksomhedsstrategi**, der sætter floweffektivitet før ressourceeffektivitet |

### Womack & Jones' 5 principper (Lean Toolbox s. 12-13; 6 Lean Simulation Game, slide 2)
1. **Value** – definér værdi fra kundens synspunkt. 2. **Value stream** – find alle trin fra start til kunde. 3. **Flow** – få det til at glide uden batches og køer. 4. **Pull** – producér først, når kunden trækker. 5. **Perfection** – bliv ved. Det er en rejse, ikke en tjekliste.

### De tre M'er (Lean Toolbox s. 5-7)
| Japansk | Betydning | Eksempel |
|---|---|---|
| **Muda** | Spild | Dobbeltindtastning |
| **Mura** | Ujævnhed, variation | Alle tourplaner skal ud lige før højsæsonen |
| **Muri** | Overbelastning | Én person sidder med næsten alle trin |

De hænger sammen i en cirkel: Mura giver Muri, som giver Muda, som igen giver Mura. Bogens terningespil viser hvorfor: når belastningen når ca. **80-90 % af kapaciteten**, vokser køerne voldsomt, og mere variation gør det værre. Man *skal* altså have lidt luft i kapaciteten.

### Flow- og ressourceeffektivitet (Dette er lean, s. 98-109; PL LEAN Booklet s. 14)
- **Ressourceeffektivitet:** har folk og maskiner travlt hele tiden?
- **Floweffektivitet:** hvor stor en del af gennemløbstiden får *enheden* (kunden, sagen) værdi?

**Effektivitetsmatricen**

| | Lav floweffektivitet | Høj floweffektivitet |
|---|---|---|
| **Høj ressourceeffektivitet** | **Effektive øer** – alle har travlt, men kunden venter | **Den perfekte tilstand** ("stjernen") – kun et ideal |
| **Lav ressourceeffektivitet** | **Ørken** – spild af begge dele | **Effektivt ocean** – kunden får hurtig hjælp, men der er ledig kapacitet |

- **Effektivitetsgrænsen** er sat af variation i efterspørgsel og udbud. Mere variation skubber den indad.
- **Effektivitetsparadokset:** fokus på at holde alle beskæftiget skaber ekstraarbejde (køer, rykkere, opstart igen), så man i sidste ende spilder mere.
- **Eksempel** (s. 118-122): Toyotas serviceeftersyn indeholdt højst 3 timers arbejde, men kunden ventede op til en uge. Et team på en synsmand og to mekanikere, standarder, specialværktøj og visualisering bragte det ned på **45 minutter**. De gik først *ned* i ressourceeffektivitet (A→B), så op i flow (C), og siden op i begge (D→E).
- Ryanair er eksempel på fokus på ressourcer, luksushotellet på flow. Ingen af dem er "forkert": det afhænger af strategien.

### Toyotas grundpiller (Dette er lean s. 70-77; Lean Toolbox s. 16-17, 32)
- **Just-in-time** – lav kun det, der skal bruges, når det skal bruges.
- **Jidoka** – stop ved fejl, så de ikke sendes videre. Stammer fra Sakichi Toyodas væv, der stoppede, når en tråd knækkede.
- **The Toyota Way:** Challenge, Kaizen, Genchi Genbutsu (gå selv ud og se), Respect, Teamwork.
- **Gemba** – der hvor arbejdet sker. Ohno satte chefer i en kridtcirkel for at observere (Lean Toolbox s. 27-28).

### Værktøjer i pensum
| Værktøj | Kort | Kilde |
|---|---|---|
| Kaizen + PDCA | Små løbende forbedringer: Plan, Do (pilot), Check, Act (standardisér) | PL Booklet s. 34-37 |
| Kata | Øvet rutine med 5 spørgsmål: mål, nu, forhindringer, næste skridt, hvad lærte vi | PL Booklet s. 38-39; 6 Lean Simulation Game, slide 11 |
| 5S | Sort, Set in order, Shine, Standardize, Sustain | PL Booklet s. 32-33 |
| Standard work | Dokumentér den bedste kendte måde; grundlag for forbedring | PL Booklet s. 16 |
| Road map | Define → Understand → Analyze → Improve → Sustain | PL Booklet s. 40-41 |
| Flow Framework | Skab flow → hold flow → organisér til flow → mål flow. Start med at skabe flow, ikke med 5S | Lean Toolbox s. 32-35 |
| Fire regler for Toyota (Spear & Bowen) | Specificér arbejdet; direkte forbindelser; enkel vej; forbedr videnskabeligt på laveste niveau | Lean Toolbox s. 29-30 |

**Lean problem solving** (Peterka, 6sigma.us): 5 Whys, A3, PDCA, fishbone og VSM samlet i én værktøjskasse. Fremgangsmåden er at løse årsagen i stedet for lappeløsninger. Målepunkter: cycle time, andel rigtigt første gang (*first time yield*), fejlrate, pris for dårlig kvalitet og medarbejderengagement. Artiklen er skrevet af et kursusfirma, så tag succestallene med et gran salt.

**Kulturen:** "Who does, knows best" (PL Booklet s. 42). De, der gør arbejdet, ved mest om det. Hæftet taler også om grønne, gule og røde medarbejdere efter engagement (s. 10-11). Det er en forenkling, ikke forskning.

### Leans mødestruktur (PL Lean; 7. Williams præsentation; mødeskabelonerne)
| Niveau | Hvor tit | Hvem | Indhold |
|---|---|---|---|
| L1 | Dagligt | Teamet | Safety check, KPI-tavle (Quality, Waste, Delivery), lean waste-register, 5 Whys |
| L2 | Ugentligt | Teamledere | Åbne aktioner, nye sager fra L1, ansvar og frister, svar tilbage til L1 |
| L3 | Månedligt (hver 14. dag på et af slidene) | Ledelse | A3/DMAIC, kvartalsplan |
| L4 | Månedligt/strategisk | Topledelse | Strategisk plan, følger om strukturen virker |

**Eskalering L1 → L2:** L1 prøver selv først. Eskalering kræver data og fakta, fx en udfyldt 5 Whys. Sagen noteres på tavlen, L2 svarer hurtigst muligt og bruger evt. A3, og sagen lukkes på den oprindelige tavle. L1-tavlen har statusfarver, og røde/gule dage kræver en handling. Williams' budskab er "KPIs drive behaviour": mål det forkerte, og du får den forkerte adfærd.

**Kobling til jer:** Lean er rammen om jeres waste-analyse. Godt punkt: The Bank Live ligner **effektive øer**. Koordinatoren har travlt, mens tourplanen ligger stille og venter.

---

## 5. Waste – spild (`waste`, valgt)

### Hvad det er
Alt, der **bruger ressourcer uden at skabe værdi for kunden** (PL Booklet s. 18). Kunden afgør, hvad værdi er, ikke den der udfører arbejdet (Lean Toolbox s. 18).

### Tre kategorier (Lean Toolbox s. 20-21; 6 Lean Simulation Game, slide 4-6)
| Kategori | Test | Hvad gør man? | Farve |
|---|---|---|---|
| **VA** – Value Added | Ændrer *form, fit eller funktion*, og kunden vil betale | Fremhæv | Grøn |
| **NNVA** – Necessary Non Value Added = **Type 1 muda** | Skaber ikke værdi, men er nødvendig lige nu (lov, kontrol, systemgrænser) | Minimér/forenkl | Gul |
| **NVA** – Non Value Added = **Type 2 muda** | Ren spild | Fjern | Rød |

Typisk er kun en lille del VA (slide 4 viser 20/80). Bogen advarer også: i service og administration kan næsten alt komme til at hedde NNVA, og det kan være demotiverende at få sit arbejde kaldt "ikke værdiskabende" (s. 21).

### Ohnos 7 spildtyper (Lean Toolbox s. 21-24)
Huskeregel: **TIM WOOD**. Med S for Skills bliver det **TIMWOODS** (7. Williams præsentation).

| # | Spild | Betyder | Eksempel fra kontoret |
|---|---|---|---|
| 1 | **T**ransport | Flytte ting eller data | SystemOne → Excel → print → SystemOne |
| 2 | **I**nventory (lager) | Ophobning, der venter | En bunke af halvfærdige tourplaner |
| 3 | **M**otion (bevægelse) | *Menneskers* unødige bevægelse, dårlig indretning | Gå til printeren, klikke mellem programmer |
| 4 | **W**aiting (ventetid) | Emnet ligger stille | Vente på agentens godkendelse |
| 5 | **O**verproduction | For meget, for tidligt, "just in case" | Lave planen, før holdet er afklaret |
| 6 | **O**verprocessing | Mere arbejde end nødvendigt, forkert værktøj | Omformatere data til en ny skabelon |
| 7 | **D**efects (fejl) | Fejl og omarbejde | Dobbeltrettelser |

Ohno anså **overproduktion** for værst, fordi den skaber de andre. Ventetid er den næstvigtigste, fordi den rammer flowet direkte. **Prioritér at undgå spild, før man skærer i det.**

### Bogens *nye* spildtyper (Lean Toolbox s. 24-26) – ikke Ohnos!
At lave det forkerte produkt effektivt (Womack & Jones' 8.); uudnyttet menneskeligt potentiale; **for megen information og kommunikation**; **spild af tid**; **uegnede systemer**; energi og vand; naturressourcer; variation; manglende opfølgning; tabt viden.

**De syv servicespild** set fra kunden (s. 26-27): forsinkelse, dobbeltindtastning, unødig bevægelse, uklar kommunikation, forkert lager, mistede muligheder, fejl. De passer ofte bedre til en servicevirksomhed end Ohnos fabriksliste.

### Sådan gør man
1 Beskriv processen (SIPOC/BPMN). 2 Find kunden, og spørg hvad der har værdi. 3 Klassificér hver aktivitet som VA, NNVA eller NVA. 4 Sæt spildtype på NNVA og NVA. 5 Tæl, og find den største. 6 Gå videre til årsagen (5 Whys).

### Styrker og svagheder
- **Styrker:** enkelt fælles sprog; gør usynligt arbejde synligt; giver tal til argumentation.
- **Svagheder:** klassificeringen er et skøn; typer overlapper; udviklet til fabrikker; siger ikke hvorfor; mindre spild er ikke automatisk lavere omkostninger, hvis man ikke bruger den frigjorte tid (*no follow through*, s. 20 og 26). Man kan trimme en forkert proces: "don't automate, obliterate" (s. 25).

### Kobling til jeres opgave – vigtigste fund i dette kort
- Rapport 6.1 skriver: "**Alle syv af Ohnos spildtyper** … var til stede". **Bilag 8 dokumenterer det ikke.** Bilaget viser syv sedler: waiting, transportation, unnecessary motion og over processing er Ohnos. **Excessive information and communication, waste of time og inappropriate systems er bogens *nye* spild.** Overproduktion, lager og fejl står der ikke.
  *Men:* på midtvejsmødet gennemgik gruppen faktisk alle syv i praksis (Bilag 3, 00:04:13-00:05:22): ventetid, planer i kø (lager), planer lavet før holdet er afstemt (overproduktion), transport af data, manuel rensning (overprocessing), samme fejl rettet to steder (fejl) og svar spredt i mails og på papir (bevægelse).
  *Ærligt svar:* "Formuleringen er upræcis. Vi fandt syv spildtyper fra The Lean Toolbox: fire af Ohnos og tre af de nye. Ohnos fejl og overproduktion findes i processen, fx dobbeltrettelser og planer lavet før holdet er klar, og vi nævnte dem på midtvejsmødet, men de står ikke i bilaget."
- "Dataoprydning og strukturering" er i rapporten kaldt *motion*. Efter bogen er motion fysisk bevægelse og indretning. Oprydning ligner mere *overprocessing* eller *defects*.
- Tallene 4 VA, 9 NNVA og 9 NVA ud af 22 passer sammen, men Bilag 10 viser ikke, **hvilken** aktivitet der er hvad. Hav et par eksempler klar.
- Rapporten henviser til **5. udgave (2016)**. Pensum-PDF'en er **4. udgave**. Har I kun brugt PDF'en, er henvisningen forkert.

---

## 6. Root cause – 5 Whys, fishbone, A3 (`five-whys`, valgt)

### 5 Whys
**Hvad:** spørg "hvorfor?" til hvert svar, indtil man står med en årsag, man kan gøre noget ved. Det handler om at løse årsagen, ikke symptomet. Tallet 5 er vejledende: man stopper, når rodårsagen er fundet (7. Williams præsentation, slide 14).

**Skabelonen** (FDA 5Whys Problem Solving.xlsx; 7. BPMN case, slide 12):
1. Dato, team, kategori: Safety, Quality, Delivery, Cost, People eller Environment.
2. **Problem Definition:** Hvad sker der? Hvad burde ske (standarden)? Hvor stort er det (størrelse, hyppighed, tendens)? Hvordan rammer det kunden, internt og eksternt?
3. Tre parallelle problemer med hver 5 × Why og en Root Cause.
4. **Containment activity** = stop blødningen nu (hvem, hvornår, status).
5. **Corrective actions** = fjern årsagen (hvem, hvornår, status).
6. Teamleder godkender. Kræver det eskalering?

**Trin i metoden** (Peterka, 6sigma.us): 1 Beskriv problemet. 2 Spørg hvorfor, og skriv svaret ned. 3 Er svaret ikke rodårsagen, så spørg igen. 4 Gentag fem gange *eller* til roden er fundet.
**Pensums eksempel** (samme artikel): Fejl i produktet → printpladerne er defekte → de er loddet forkert → temperaturen svinger → udstyret er gammelt og dårligt vedligeholdt → der er **ingen vedligeholdelsesplan eller budget**. Læg mærke til, at hvert svar er en *årsag* til det forrige, og at roden er noget i organisationen.

**Kontrol:** læs kæden baglæns med "derfor". Hvis "A, derfor B" ikke giver mening, er leddet forkert *(ud over pensum, almindelig tommelfingerregel)*. Rodårsagen bør være noget i **processen**, ikke en person.

**Styrker:** hurtig, kræver ikke data eller statistik, let at lave med medarbejderne.
**Svagheder:** følger én kæde ad gangen; resultatet afhænger af hvem der spørger; stopper ofte for tidligt; bygger på meninger. Teruyuki Minoura, tidligere Toyota-chef, har kaldt den for simpel, og Alan Card har kritiseret den i BMJ Quality & Safety (2017) *(ud over pensum, kilde: en.wikipedia.org/wiki/Five_whys)*.

**Kildenote:** rapporten henviser til Bicheno & Holweg for 5 Whys. Peterka (2025) står i litteraturlisten, men er ikke henvist til i teksten, selv om det er dén artikel, der forklarer metoden. Det uddrag, vi har i pensum, nævner kun metoden og forklarer den ikke. Skabelonen, Williams-præsentationen og artiklen "Lean Problem Solving" (SixSigma.us) er bedre kilder.

### De andre root cause-værktøjer
| Værktøj | Hvad giver det? | Hvornår? | Pensum |
|---|---|---|---|
| **Fishbone/Ishikawa** | *Bredde*: mange mulige årsager i grupper. Slidets grupper: Man, Machine, Method, Material, Measurement, Environment | Når der er mange mulige årsager. Kombinér med 5 Whys på de vigtigste ben | 6 Lean Simulation Game, slide 15; PL Booklet s. 24-25; 8. BPMN to-be, slide 12 |
| **A3** | Hele problemløsningen på ét A3-ark. Peterkas syv dele: problem, nuværende tilstand, mål, rodårsag, modtræk, plan, opfølgning. L2-skabelonen følger i stedet DMAIC | Større sager, L2 og op | Skabelonbillede i Escalation L1 to L2 |
| **DMAIC** | Define, Measure, Analyze, Improve, Control. Datadrevet Six Sigma | Komplekse problemer med målbar variation | PL Booklet s. 26-27 |
| **Pareto** | Søjler sorteret efter størrelse: de få årsager, der giver mest | Når man har tal | Nævnt i Level 1 Tool Box Meeting |

### Kobling til jeres opgave (Bilag 13, Rapport 6.2)
Rigtigt: pensums skabelon, tydelig problemdefinition med standard, omfang og kundepåvirkning, tre problemer, og konklusionen "organisatorisk, ikke teknisk" er stærk.
**Svagt:** flere led er *konsekvenser*, ikke årsager. Kæde 2: "Hvorfor? Hele processen skal gentages" og "Det koster penge uden et produkt". Kæde 3: "Tourplanen kan ikke gennemføres". Kæde 3's problem, "Koordinatoren bliver langtidssygemeldt", er desuden et tænkt scenarie, ikke noget der er sket. Skabelonens *containment* og *corrective actions* er ikke udfyldt i bilaget.
*Svar:* "Nogle led beskriver følgen i stedet for årsagen. Rodårsagerne holder, fordi de også ses i SIPOC, BPMN og brugerrejsen, men kæderne burde være skrevet om. Handlingerne ligger i TO-BE og gap i stedet."

---

## 7. Value Stream Analysis / Mapping (`vsa`, fravalgt)

### Hvad det er
Et kort over **hele strømmen fra leverandør til kunde med materialer, information og tid** (PL Booklet s. 30). Pensum kalder metoden *Value Stream Analysis* i fagoversigten og *Value Stream Mapping (VSM)* i materialet. Det er Womack & Jones' 2. princip gjort til et værktøj.

Pensum dækker den tyndt: PL Booklet s. 30-31, 6 Lean Simulation Game slide 15-18 og en kort omtale i artiklen "Lean Problem Solving".

### Tre lag i kortet (PL Booklet s. 31)
1. **Informationsflow** øverst: ordrer og prognoser mellem kunde, planlægning (fx ERP) og leverandør.
2. **Materialeflow** i midten: procesbokse med data og trekanter for lager/kø imellem.
3. **Tidslinje** nederst (*lead time ladder*): ventetid og arbejdstid hver for sig.

| Tal | Betydning |
|---|---|
| **Lead time** (gennemløbstid) | Tiden fra start til kunden har det, inkl. ventetid |
| **Cycle time / process time** | Tiden der faktisk arbejdes i trinnet |
| **VA %** = VA-tid / lead time | Hvor meget af tiden der skaber værdi (slide 17-18) |
| **WIP** | Igangværende arbejde mellem trinnene |
| **Takt time** = arbejdstid til rådighed / kundeefterspørgsel | Det tempo, kunden kræver *(ud over pensum)* |
| **%C&A** (percent complete and accurate) | Hvor tit næste led kan bruge det modtagne uden at rette det. Oplagt til kontorarbejde *(ud over pensum, Karen Martin)* |

**Eksemplet i hæftet:** 6 + 4 + 1 + 3 dages ventetid = **14 dages** lead time, men kun 300 + 45 + 240 = **585 sekunders** arbejde. Næsten hele tiden er venten. (Hæftet har en lille uoverensstemmelse: boksen for Process C siger 300 sek., tidslinjen 240.)

**Lean-spillet** (slide 15-18) viser samme pointe ved at sammenligne to kørsler. Kørsel 1: batch på 6, ingen instruktioner, top-down. Kørsel 2: 1 styk ad gangen, standarder (SOP), kanban, kaizen-grupper og medarbejderinddragelse. (Sliden skriver 3 kørsler og "7.5 min (900 sec)"; 7,5 minutter er 450 sekunder, og kun to kørsler er beskrevet.)

### Sådan gør man
1 Vælg én produkt- eller sagstype. 2 Gå strømmen igennem, og tegn **current state** med rigtige målinger. 3 Marker spild og ventetid. 4 Tegn **future state**. 5 Lav en handlingsplan. Det er de samme fem trin som i pensums artikel om Lean Problem Solving (6sigma.us). Artiklens eksempel: et hospital fandt trin uden værdi i modtagelsen og skar ventetiden med 40 %. *(Metoden er gjort kendt af Rother & Shook, "Learning to See"; ud over pensum, kilde: en.wikipedia.org/wiki/Value-stream_mapping.)*

### Styrker og svagheder
- **Styrker:** gør ventetid synlig i tal; ser hele strømmen, ikke én afdeling; oplagt før/efter-måling.
- **Svagheder:** kræver målte tider; passer bedst til ens, gentagne forløb; viser ikke beslutninger og roller så godt som BPMN; født til produktion.

### BPMN eller VSM?
BPMN svarer på *hvem gør hvad, og hvad afgør vejen?* VSM svarer på *hvor lang tid tager det, og hvor ligger det stille?*

### Fravalget
**Rapportens begrundelse** (3.3.3): VSA nævnes sammen med forretningsmodellerne og fravælges, fordi formålet var at optimere den eksisterende proces, ikke at ændre virksomheden. **Det er et svagt argument**, for VSA *er* et værktøj til at optimere en eksisterende proces, og fagoversigten placerer den under processer.

**Bedre svar:** "Vi havde kun skøn fra interview, ikke målte tider, og forløbet varierer meget fra artist til artist. BPMN passede bedre, fordi problemet var ansvar og overdragelser. Men VSA er nok det fravalg, der koster os mest. Vores hovedkonklusion er, at ventetid er problemet, og netop det måler VSA."
**Kunne have givet The Bank Live:** en tidslinje med agentens 5 minutter til 5 dage og holdafklaringen på en uge eller mere, sat over for de ca. 10 timers arbejde i en aktiv uge og ca. 3 uger for 15 tourplaner (Rapport 6.1 og 7.3), samt en før/efter-måling af TO-BE.

---

## 8. Capability mapping (`capability`, fravalgt)

### Hvad det er
En **business capability** er *hvad* en virksomhed skal kunne for at nå et resultat, ikke *hvordan* den gør det (FDA 8. BPMN to-be, slide 3).

| | Capability | Proces |
|---|---|---|
| Spørgsmål | Hvad? | Hvordan? |
| Natur | Abstrakt, stabil | Detaljeret, ændrer sig |
| Bruges til | Arkitektur og planlægning | Udførelse |
| Vises som | Liste eller hierarkisk kort | Flowdiagram |
| Eksempel | Available-to-Promise | Tjek lagerbeholdning |

(Slide 4, efter LeanIX.) Man navngiver en capability som et navneord, fx "Holdafklaring", og en proces som en handling.

**En kapabilitet er mere end kompetencer.** Den er organisationens samlede evne: mennesker + teknologi + processer, styring (governance), kultur og netværk (Karstensen & Sørensen, "5 grunde til at tænke kapabiliteter"). Eksempel fra artiklen: helpdesken halter. Den hurtige reaktion er "hvem skal vi ansætte?". Tænker man i kapabilitet, kan svaret også være ny teknologi, bedre arbejdsgange eller en ekstern partner til de sværeste sager.

**Tre kendetegn** (SAP LeanIX, "What is Business Capability"): *resultatorienteret* (hvad, ikke hvordan), *stabil over tid* og *på tværs af afdelinger*.
**Placering i arkitekturen** (figur samme sted): strategiske mål → business capabilities → processer → applikationer → data → infrastruktur. Derfor er den IT-arkitektens bro mellem strategi og systemer.

**Fem fordele** (Karstensen & Sørensen): holistisk, skalerbar, robust (viden forsvinder ikke med én person), innovation og effektivitet.

### Sådan gør man (slide 9)
1. Find BPMN AS-IS og SIPOC frem: hvem er involveret?
2. "Oversæt" personer og roller til kapabiliteter. Én person kan dække flere, og flere kan dele én.
3. Find dem, der kan **digitaliseres, automatiseres eller undværes**.

**LeanIX' seks trin i større skala:** 1 Forstå de strategiske mål. 2 Find 5-10 overordnede kapabiliteter. 3 Bryd dem ned i niveauer. 4 Sørg for, at de ikke overlapper, og at intet mangler. 5 Vurdér og prioritér dem. 6 Kobl dem til applikationer. En god model har ca. 10 på øverste niveau og tre niveauer i dybden.

I større skala tegnes et hierarkisk *capability map*. Så kobler man applikationer på og ser huller, dubletter og systemer, der skal fornyes (slide 8).

### Styrker og svagheder
- **Styrker:** fælles sprog mellem forretning og IT; stabilt grundlag for investeringer; afslører overlap på tværs af afdelinger.
- **Svagheder:** abstrakt; viser ikke flow, problemer eller tid; tungt for en lille virksomhed; selve evnen kan ikke måles, kun processerne bag den (Naab, LeanIX).

### Fravalget
**Begrundelse** (Rapport 3.3.4): modenhed og gap passede bedre til et projekt afgrænset til én proces. Den holder, for capability mapping er stærkest på tværs af hele virksomheden.
**Kunne have givet:** kapabiliteten "holdafklaring" ville tydeligt vise, at evnen ligger hos produktionen, mens ansvaret ligger hos koordinatoren. Det er jeres vigtigste rodårsag set fra en anden vinkel. I bruger altså tankegangen, selv om modellen er fravalgt. Den ville også have ramt kæde 3 i jeres 5 Whys: *robusthed* handler netop om, at én uundværlig person er en risiko.
**Rigtigt valg når:** man skal vælge system for hele virksomheden, lægge en IT-roadmap eller slå virksomheder sammen.

---

## 9. Digital modenhed (`digital-modenhed`, valgt)

### Hvad det er
Pernille Kræmmergaards model (*Digital transformation*, 2. udg. 2019, s. 24-30) beskriver **5 generationer** af IT og digital modenhed på **9 dimensioner**.

**Generationstrappen** (figur 1):
- **G1-G2 = digitalisering:** "vi sætter strøm til" det, vi allerede gør, og gør det bedre.
- **G3-G5 = digital transformation:** noget fundamentalt anderledes i strategi, organisation, relationer og faglighed.
- **Det største spring er fra G2 til G3.**

| | Kort | Kendetegn |
|---|---|---|
| **G1** | Selvbetjening og automatisering | Lokale systemer, IT erstatter papir |
| **G2** | Integration og procesforbedring | Standardsystemer, der taler sammen; processer tilpasses systemet |
| **G3** | Nye services og samskabelse | Digitalt bliver del af kerneydelsen; eksperimenter |
| **G4** | Sammenhængende services i økosystem | Egne og andres data og systemer; digitalt er del af forretningsstrategien |
| **G5** | Personaliseret og proaktivt | AI med menneskelig dømmekraft; etik og transparens |

### Hele tabel 1 (s. 24-25)

| Dimension | G1 | G2 | G3 | G4 | G5 |
|---|---|---|---|---|---|
| **1. Digitalisering handler om** | Selvbetjening og automatisering | Procesforbedring og integration af front- og backend-systemer | Services på nye måder og samskabelse | Nye integrerede og sammenhængende services | Personaliserede relevante (proaktive) services |
| **2. Anvendelse af IT** | Lokale forbedringer og digitalisering af information | Standardisering, integration og forbedring af processer | IT ind i produkter og services | Opfylde slutkundens behov på nye måder – nye forretningsmodeller | Styrke stakeholderes "mulighedsrum" – hyperrelevante services |
| **3. Optaget af** | Hvordan får vi understøttet vores praksis med IT? | Hvordan får vi implementeret nye systemer? | Hvordan får vi udviklet nye, tidssvarende (digitale) services? | Hvordan bruger vi egne og andres systemer, data og services til sammenhængende services? | Hvordan bruger vi teknologi og data til hyperrelevante, evt. proaktive services? |
| **4. Gevinster** | Effektivitet og lavere omkostninger | Effektivitet og bedre koordinering | Fastholde/øge omsætning eller vækst | Fordelagtig "konkurrencemæssig" position | Attraktivt miljø for medarbejdere og andre stakeholdere |
| **5. Digitalt strategisk arbejde** | Kanalstrategier | Centrale digitaliseringsstrategier | Centrale principper og decentrale strategier | Integreret i forretningsstrategien | Strategiske hensigter |
| **6. Kultur og mindset** | Fastholde eksisterende praksis | Gøre det, vi allerede gør, bedre – lav risiko | Gøre det rigtige – modige og eksperimenterende | Søge nye samarbejder, økosystemminded | Søge nye sammenhænge, mønstre og indsigter |
| **7. Forandringer** | IT i stedet for manuel håndtering | Nye arbejdsprocesser og IT-systemer | Ændret kultur, nye kompetencer og samarbejdsrelationer | Nye måder at skabe værdi på, nye organisationsformer med mange partnere | Nye måder at interagere med teknologi, arbejde, lære, tænke og beslutte |
| **8. Syn på IT og kommunikation om IT-værdi** | Systemleverandør og en omkostning | Infrastrukturudbyder og IT-governance | Samarbejdspartner – tilfredshed | Teknologisk leder – integration og forretningskapabiliteter | Udfordrende sourcing-strateg |
| **9. Anvendelse af data** | Vurdere brugen af services | Egne data på tværs i organisationen | Data fra og om kunden | Andres data med fokus på sikkerhed og lovgivning | Egne og andres, evt. kundens egne data, med fokus på etik og transparens |

*(Enkelte celler er forkortet; meningen er bogens.)*

### Sådan bruger man den
Undervisningens tre spørgsmål (8. BPMN to-be, slide 13): **Hvor er kunden nu? Hvad er den ideelle modenhed? Hvad er den realistiske modenhed inden for en defineret periode?** Tag én dimension ad gangen, skriv beviset fra jeres data, og placer den. En organisation kan godt ligge i flere generationer samtidig.

### Styrker og svagheder
- **Styrker:** ser på mere end teknologi (kultur, strategi, data); giver kunden et sprog; godt udgangspunkt for gap.
- **Svagheder:** placeringen er et skøn uden målepunkter; kan læses som om alle bør nå G5, hvilket ikke passer; skabt til hele organisationer, ikke én proces.

### Kobling til jeres opgave (Bilag 19, Rapport 5.4 og 7.1)
Placering mellem G1 og G2 med mål om G2 **for processen** inden for 6 måneder. Det matcher undervisningens "realistisk modenhed inden for en periode".
**Vær klar på:** (1) grundlaget er samtaler med kunden, ikke en måling; (2) den *ideelle* modenhed er ikke tydeligt adskilt fra den realistiske; (3) modellen er lavet til organisationen, men målet sættes for én proces; (4) hvorfor ikke G3? Fordi springet fra G2 til G3 er det største, og den daglige drift stadig er G1.

---

## 10. Gap-analyse (`gap`, valgt)

### Hvad det er
At måle **forskellen mellem nu (current state) og ønsket (desired state)** og planlægge, hvordan den lukkes.

| Kilde | Vinkel |
|---|---|
| Undervisningen (8. BPMN to-be, slide 14) | "Hvad skal der til for at opnå den realistiske digitale modenhed inden for en defineret periode?" |
| HBS-artiklen (Einstein, 2024), brugt i rapporten | Generel strategisk metode i 5 trin |
| Videoen "What is GAP Analysis?" (Business School 101, ca. 7½ min.) | Proces, typer, fordele og begrænsninger; sammenligning af nuværende og forventet præstation *(kun beskrivelse og forsidebillede er læst, ikke selve talen)* |

### Trin (Einstein, 2024)
1 Definér nu og ønsket. 2 Identificér gabet. 3 Indsaml data. 4 Lav root cause-analyse. 5 Lav handlingsplan.

Professor Tushman, som artiklen citerer, kalder det **diagnose før handling**: spring ikke til løsningen. Når gabet er fundet, ser han på, om formål, strategi og mål passer sammen.
**Artiklens eksempel, Lululemon:** butikkerne så vidt forskellige ud (nu), men skulle ligne hinanden (ønsket). Hvorfor? Ingen vejledning → butikkerne skulle være selvstændige → ledelsen ville have butikschefer, der tænkte som iværksættere. Rodårsagen lå altså hos ledelsen, ikke i butikkerne.

### To typer gap (Einstein, 2024)
- **Performance gap:** man klarer sig dårligere end sit mål.
- **Opportunity gap:** en ny mulighed, man ikke er klar til at gribe.
- Performance gaps tages først. Et opportunity gap, man ignorerer, kan blive et performance gap.

### God opstilling
| Område | Nu | Mål + dato | Gap | Hvad skal der til? | Hvem |
|---|---|---|---|---|---|

### Styrker og svagheder
- **Styrker:** enkel bro fra analyse til handling; tvinger til et konkret mål; viser også det, IT ikke kan løse.
- **Svagheder:** kun så god som beskrivelsen af nu og mål; siger ikke selv *hvorfor* eller i hvilken rækkefølge; bliver let en ønskeliste uden ejer og frist.
- **Følges op af:** prioriteringsmatrix (effekt/indsats) → plan med aktivitet, gevinst, forudsætninger, prioritet, hvem og hvornår (8. BPMN to-be, slide 17) → implementering.

### Kobling til jeres opgave (Bilag 17, Rapport 6.3)
Rigtigt: fire områder (processer, data, teknologi, mennesker), mål med dato, og en tydelig grænse for hvad IT kan løse. Processen er et *performance gap*; en kommende API er nærmere et *opportunity gap*.

**Alvorligt – læs dette før eksamen:** Bilag 17 indeholder tekst, der ligner et AI-svar, som er blevet stående. Øverst: "Her er tabellen i samme opsætning, tilpasset The Bank Live". Nederst: "Den kan du derfor bruge direkte i delkonklusionen (6.4)". Rapport 3.6 siger, at tekstforslag ikke måtte kopieres direkte. Forbered et ærligt svar sammen med gruppen om, hvordan AI blev brugt her, og hvad I selv har kontrolleret mod interviewet. Prøv ikke at bortforklare det.
**Andre punkter:** målet for processer slutter midt i en sætning ("processen er reduceret"). Holdafklaring er "1 uge–3 mdr." i Bilag 8 og 17, men "1 uge til 10 dage" i Rapport 6.1. Der mangler en ansvarlig pr. handling. Einstein lægger root cause *inde i* gap-analysen; I lavede den før. Det er forsvarligt, for så bygger gabet på årsager.

---

## 11. Fra analyse til TO-BE

**Vælg vinkel efter hvad problemet er** (8. BPMN to-be, slide 12):

| Vinkel | Værktøj |
|---|---|
| Problemer | Root cause, fishbone, 5 Whys |
| Nye mål | Business Process Reengineering (BPR): tænk processen helt forfra |
| Kundens perspektiv | Servicedesign, brugerrejser, moments of truth, Kano |
| Digitalisering | "Hvad kunne denne teknologi gøre?", digital modenhed |
| Flaskehalse | Lean-spildanalyse |

**TO-BE-workshop** (slide 17): problem- og idékatalog (problem, konsekvens, løsning) → prioriteringsmatrix → plan → BPMN TO-BE.
**Kano** kort *(delvis ud over pensum)*: basiskrav (skal bare virke), performance (jo mere jo bedre) og delighters (positiv overraskelse).
Rapporten siger, at I "gentænkte processen fra bunden". Det er tættere på BPR end på kaizen. Aktiviteterne gik fra 22 til 12, altså **45 %**, mens kravet var **50 %**. Sig selv, at målet ikke blev helt nået, og at antal trin er en grov måling: gevinsten ligger mest i mindre ventetid og én ugentlig runde.

---

## 12. Digital transformation: data og arkitektur (`digital-transformation`, pensum)

### Data: "Lær at tappe datasøen" (Kræmmergaard s. 109-119)
**Fire typer analyse** (figur 11, efter Porter & Heppelmann 2015):

| Type | Spørgsmål |
|---|---|
| Deskriptiv | Hvordan er tilstanden? |
| Diagnosticerende | Hvad skete, og hvorfor? |
| Prædiktiv | Hvad sker der sandsynligvis? |
| Præskriptiv | Hvad bør vi gøre? |

- **Data lake:** rå data fra mange kilder uden bestemt formål på forhånd. Kan blive en sump uden styring. **Data warehouse:** strukturerede data til bestemte formål.
- **Eksploitativ** brug udnytter det, man har, bedre. **Eksplorativ** brug leder efter nyt.
- **Kundefokus pr. generation** (s. 115): G1-2 skubber produkter ud, G3-4 laver de bedste løsninger for kunden, G5 forudser og hjælper.
- **Vestas** bruger sensordata til at placere møller og skifte dele, før de går i stykker.
- Ansvar: Porter foreslår tværgående datateams og en Chief Data Officer (s. 119).

**Seks datadomæner** (tabel 6, s. 117-118, inspireret af Khatri & Brown 2010):
| Domæne | Kernespørgsmål |
|---|---|
| Dataprincipper | Hvilken forretningsrolle skal data spille? |
| Datakvalitet | Hvor nøjagtige, aktuelle og fuldstændige skal data være? Livscyklus? |
| Metadata | Hvad betyder data (definitioner, enheder)? |
| Dataadgang | Hvem må se hvad, og hvem kontrollerer det? Backup? |
| Dataetik | Hvilke beslutninger må tages på data? Bias? "Skal vi, bare fordi vi kan?" |
| Datatransparens | Forstår kunden, hvad data bruges til? Kan de slettes? |

Khatri & Browns egne fem domæner er principper, kvalitet, metadata, adgang og **livscyklus**. Kræmmergaard lægger livscyklus ind under kvalitet og tilføjer etik og transparens *(sammenligningen er ud over pensum, kilde: cacm.acm.org)*.

*Uddraget slutter på s. 119 midt i afsnittet "Hjælp eller ubehagelig snagen?" om grænsen mellem god service og overvågning. Resten er ikke i materialet. Pointen er dækket af dataetik og datatransparens i tabel 6.*

### Arkitektur: "Bundsolid indadtil, fleksibel udadtil" (s. 93-107)
**Lagdelt IT-arkitektur** (figur 9, s. 100, efter Genovese 2011):

| Lag | Indhold | Retning |
|---|---|---|
| Innovationssystemer | Apps, kundeanalyse, sociale medier | Udadvendt, hurtigt |
| Differentieringssystemer | Kundeservice, udvikling, konfiguration | Indadvendt |
| System of record | Kundekartotek, ordrer, leverandører | Indadvendt, stabilt |

Kernen skal være på plads og standardiseret, **før** man kobler moduler på.

**Fire arkitekturfaser** (figur 8, s. 97, efter Ross, Weill & Robertson 2006):
| Fase | Kendetegn |
|---|---|
| 1 Silo | Lokale løsninger, dyr vedligeholdelse, systemer taler ikke sammen |
| 2 Standardiseret teknologi | Fælles infrastruktur, lavere drift, modstand mod standarder |
| 3 Rationel data | Data og kerneprocesser standardiseres og integreres; lokale ledere mister kontrol |
| 4 Modulær | Standardiseret kerne med lokal tilpasning; går man for hurtigt frem, ender man i siloer igen |

**To platforme** (figur 10, s. 102): *Enterprise platform* (indadtil, drift og pålidelighed, høj governance, langsom ændring) og *Engagement platform* (udadtil, interaktion, hurtig ændring). At mestre begge kaldes **ambidekstralitet**.

**IT-mindset og samarbejde** (tabel 4 og 5, s. 98 og 102):
| | G1 | G2 | G3 | G4 | G5 |
|---|---|---|---|---|---|
| Formål med IT | Levere systemer | Solid infrastruktur | Forretningsværdi | Arkitektur og integration til nye kapabiliteter | Kompetent, udfordrende tech-samarbejde |
| Medarbejdere i IT | Systemanalytikere, håndværkere | Forretningskonsulenter, projektledere | Samarbejdspartnere, facilitatorer | Teknologikyndige, arkitekter | Inspiratorer, formidlere |
| Systemer | Egne standarder, silo | Standardsystemer | Tosidet: noget standard, noget egen udvikling | Solid enterprise + agil engagement platform | Solid backbone og byggeklodser |
| Beslutninger | Decentrale | Centrale | Føderale | Todelte (eller flere) | Multiple |
| Samarbejde IT/forretning | Sporadisk, ved behov | Kontinuerligt, klar ansvarsfordeling | Partnerskab, tidsafgrænset | Integreret, på tværs af organisationer | IT udfordrer praksis |

- **IT-management** = træffe de konkrete valg. **IT-governance** = hvem har *ret* til at beslutte hvad.
- **Syv beslutningsområder:** IT-principper, arkitektur, infrastruktur, forretningsapplikationer, investeringer, sikkerhed, kompetencer.
- **Cloud:** hurtigt og fleksibelt, men man afgiver kontrol.

**Kobling til jer:** SystemOne er *system of record*, og The Back Office lægger sig ovenpå som et mere fleksibelt lag. Det er netop bogens råd: rør ikke kernen, byg udenpå. Det binder også FDA sammen med softwarearkitektur. The Bank Lives landskab ligner fase 1 på vej mod 2 *(min vurdering, ikke rapportens)*.

---

## 13. Minitjek: kan du svare uden at kigge?
1. Hvad er forskellen på BPM og BPMN? 2. Hvorfor udfylder man SIPOC bagfra? 3. Hvornår bruger man message flow? 4. Hvad er der galt med en gateway uden en aktivitet før? 5. Hvad er forskellen på NNVA og NVA? 6. Hvilke fire af jeres spildtyper er Ohnos? 7. Hvornår er fishbone bedre end 5 Whys? 8. Hvad kunne VSA have vist, som BPMN ikke kan? 9. Hvor går grænsen mellem digitalisering og digital transformation? 10. Hvad er forskellen på CMMI og de 5 generationer? 11. Hvad er et opportunity gap? 12. Hvorfor kan 45 % færre aktiviteter både være godt og misvisende?

## 14. Hvor står det?
| Emne | Kilder i pensum |
|---|---|
| bpm | 5. BPMN intro 1, slide 4-14, 32, 35-37; 8. BPMN to-be, slide 5-7; Page 1 How to |
| sipoc | 7. BPMN case, slide 9-11, 25; SIPOC.pdf; 6sigma.us-artiklen |
| bpmn | 5. BPMN intro 1, slide 17-34; BPMN method and style s. 4-5, 10-14, 33-51, 88-89 |
| lean | Dette er lean s. 70-77, 98-109, 118-125; The Lean Toolbox s. 4-17, 27-35; PL LEAN Booklet; 6 Lean Simulation Game; 7. Williams; Level 1/2-skabeloner; KPI Lean Board |
| waste | The Lean Toolbox s. 18-27; PL Booklet s. 12-13, 18-19; 6 Lean Simulation Game, slide 3-6 |
| five-whys | 5Whys Problem Solving.xlsx; 7. BPMN case, slide 12; 7. Williams, slide 14-16; PL Booklet s. 24-27; Escalation L1 to L2 |
| vsa | PL Booklet s. 30-31; 6 Lean Simulation Game, slide 15-18 |
| capability | 8. BPMN to-be, slide 3-4, 8-9; to LeanIX-artikler; "5 grunde til at tænke kapabiliteter" (IT Advisory) |
| digital-modenhed | Digital_tranformation_modenhed s. 24-30; 8. BPMN to-be, slide 13 |
| gap | 8. BPMN to-be, slide 14; HBS-artiklen (Einstein, 2024); YouTube-videoen |
| digital-transformation | Digital_transformation_ data; Digital_transformation_arkitektur |

## 15. Links i materialet – hvad er de?
| Link | Indhold | Slået op? |
|---|---|---|
| iiba.org | International Institute of Business Analysis; udgiver BABOK | Ja |
| bpmn.org / omg.org | OMG's sider om BPMN-standarden | Emnet er dækket via Silver og Trisotech |
| hammerandco.com (PEMM) | Hammers modenhedsmodel | Dækket via resuméer af HBR-artiklen |
| cmmiinstitute.com | CMMI's 5 niveauer | Niveauerne er bekræftet |
| apqc.org | Process Classification Framework: gratis katalog over processer i 13 kategorier | Ja |
| bptrends.com | Artikler om BPM. Siden er i dag blandet med artikler om guldopsparing, så brug den med forsigtighed | Ja |
| leansixsigmagroep.nl | RACI | Ja |
| "The Improvement Kata in 10 Minutes" | Mike Rothers video om kata: retning → nuværende tilstand → næste måltilstand → små forsøg | Siden var lukket for opslag; indholdet er dækket via PL Booklet og Wikipedia |
| "Toyota Kaizen Clip" | Video om kaizen | Kunne ikke findes entydigt; dækket via Toyotas egen side om kaizen (mag.toyota.co.uk) |
| "Business Capabilities: Explanation, Modelling, Challenges & Examples" (youtube.com/watch?v=CpwKahgqh0A) | Video fra SAP LeanIX inde i artiklen om business capability | Titel slået op; indholdet er dækket af artiklen |
| "What is GAP Analysis?" (youtube.com/watch?v=ZydbhxL2pd4) | Gap-analyse fra Business School 101 | Titel og beskrivelse læst, ikke talen |

**Kilder uden for pensum:** trisotech.com/bpmn-style-rules, en.wikipedia.org (Five whys, Value-stream mapping, Toyota Kata), leansixsigmagroep.nl (RACI), cacm.acm.org (Khatri & Brown).
