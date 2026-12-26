# 10 – Røde flag: alt det, censor kan stikke i

Samlet, afdublet og prioriteret fra kort 01-09. Hvert punkt er slået efter i originalen (rapport, bilag, transskription eller den afleverede kode på `main`). Hvor noget ikke kunne afgøres i materialet, står det.

**Chance** er et skøn over, hvor sandsynligt det er, at censor spørger: **Høj**, **Mellem** eller **Lav**.

**Sådan svarer du:** Giv censor ret i det, der er rigtigt. Sig, hvad det betyder. Sig, hvad du ville gøre i dag. Brug 20 sekunder på fejlen og resten på det, du har lært.

---

# Det skal I aftale i gruppen inden eksamen

Materialet kan ikke afgøre de her ting. I bliver eksamineret hver for sig, så I skal kende de samme fakta. Aftal, hvad der **faktisk** skete, og sig kun det.

1. **AI i Bilag 17 og 18.** Hvem brugte hvad til hvad, og hvor meget er jeres egen tekst? (flag 1)
2. **Hvilke fire aktiviteter er værdiskabende?** Listen bag 4/9/9 findes hverken i rapport eller bilag. Find jeres egen optælling. Rekonstruktionen i kort 01, afsnit 11 passer med tallene, men er et gæt. (flag 4)
3. **Hvem lavede hvad i koden?** 534 af 537 commits står i Sylvesters navn, og næsten alle har de to andre som faste medforfattere. Hver af jer skal kunne nævne konkrete ting, I selv har lavet. (flag 12)
4. **Hvorfor blev F16, F17 og F19 ikke bygget?** Var det et bevidst valg, eller nåede I det ikke? (flag 2)
5. **Fælles svar på "produktionsklar"** og på 45 % mod 50 %. (flag 3 og 5)
6. **Hvor mange fra kunden var med til interviewet?** Rapporten siger én. I optagelsen siges "Vi sidder begge to". (flag 16)
7. **Hvor kommer provisionen på 15-20 % fra?** Tallet står i Bilag 05, men ikke i transskriptionen af interviewet. (flag 24)
8. **Spurgte I kunden om adgang til data,** før I fravalgte forretningsanalyse? Rapporten skriver kun, at I *forventede* et nej. (flag 21)
9. **Kan bedømmerne åbne jeres GitHub-repo og Figma?** Rapport 9.4 siger, at repoet er privat. Tjek det nu.
10. **Skabelonerne fra kunden** (tourplan, checkliste, mail) ligger ikke i bilagsmappen. Hav dem klar, eller sig, at de mangler.
11. **Hvilken kode viser I?** Branchen `forsvar-systemone-api` er lavet efter aflevering og er en demo. Den afleverede løsning er `main`. Sig det højt, hvis I viser demoen.
12. **Hvilken udgave af The Lean Toolbox brugte I?** Litteraturlisten siger 5. udgave, pensum-filen er 4. udgave.
13. **Hvem skal eje den nye proces hos kunden?** Rapporten peger på delt ansvar, men udpeger ingen. Aftal et bud, fx chefen for produktionen, og sig, at det er et bud.

---

# A. De farligste: øv dem først

| # | Hvad og hvor | Chance | Ærligt svar |
|---|---|---|---|
| **1** | **AI-tekst efterladt.** Bilag 17 (rapport s. 64): "Den kan du derfor bruge direkte i delkonklusionen (6.4)". Bilag 18: "I mangler nogle målinger". Bilag 18 nævner selv, at Claude blev brugt til at finde tidsstempler, men ikke til teksten. Jeres egen regel i Bilag 16 og afsnit 3.6 siger ingen direkte kopi | **Høj** | "Det er en fejl, og den bryder vores egen regel. Teksten skulle have været fjernet, og brugen skulle have været beskrevet. Jeg kan gennemgå indholdet med mine egne ord." Gør det så: rækken "Mennesker" handler om, at IT ikke kan flytte et ansvar |
| **2** | **Must-krav, der ikke er bygget.** F16 (tourplan som weblink og PDF), F17 (med/uden honorar) og F19 (automatisk rensning) er skrevet ud af scope i spec 002. Konklusionen siger "funktionelt færdigudviklet" | **Høj** | "Forløbet fra import til freelancerens svar er færdigt. Holdet får deres shows på mail og web i stedet for en PDF, og agenten kan printe. Det, holdet får, er uden honorar. Men de to færdige tourplaner, med og uden honorar, og den automatiske rensning mangler. Vi burde have ændret prioriteten i Bilag 15 og skrevet det i konklusionen." |
| **3** | **"Produktionsklar"** (kap. 11), men der mangler hosting, mail, Microsoft-login og sikkerhedstjek. 9.6 tilføjer produktionsopsætning og backup. I drift er udviklingslogin spærret, så ingen medarbejder kan logge ind. Login (F2) er selv et Must-krav | **Høj** | "Nej, ikke til drift i morgen. Den er klar til en lille pilot, når login, mail, hosting, backup og sikkerhed er på plads. Backenden er testet automatisk, men frontenden kun i hånden, og miljøet mangler. I dag ville jeg skrive 'klar til at blive gjort driftsklar'." |
| **4** | **4 af 22 værdiskabende** (6.1) henviser til Bilag 10, men bilaget har ingen markering af, hvilke fire | **Høj** | Nævn de fire, I har aftalt. "Opdelingen er vores vurdering, og den burde have været vist i bilaget. Egentlig er det kunden, der afgør, hvad der er værdi, og vi har ikke spurgt artister eller freelancere." |
| **5** | **Målet på 50 % blev ikke nået.** 7.2.1 kræver 50 % færre trin. 7.5 siger 45 % (22 til 12) uden at nævne målet | **Høj** | "Vi nåede det ikke, og vi burde have skrevet det. Tæller man selv efter i diagrammerne, går den hurtigste vej fra 14 til 7, og koordinatoren fra 17 til 5. (7 og 5 er en optælling lavet til forberedelsen; de står ikke i rapporten.) Men antal trin er ikke det bedste mål. Ventetid er, og den er ikke målt endnu." |
| **6** | **"Alle syv af Ohnos spildtyper"** (6.1) henviser til Bilag 08. Bilaget har syv sedler, men kun fire er Ohnos. Overproduktion, lager og fejl mangler | **Høj** | "Bilaget viser fire af Ohnos og tre nyere typer. På midtvejsmødet kom vi ind på alle syv (Bilag 3, 4:13-5:22), så indholdet holder, men henvisningen er forkert." Hav et eksempel på hver af de syv: ventetid, lager, bevægelse, transport, overproduktion, overforarbejdning og fejl |
| **7** | **Produktionen er aldrig spurgt,** men får ansvaret (3.7, 7.2, kap. 11). Agent og freelancer er heller ikke interviewet | **Høj** | "Det er vores største antagelse. Kunden foreslog det selv og talte på midtvejsmødet om nye aftaler. Men de sagde også, at det ikke var helt løst, fordi det er en ny måde at arbejde på (Bilag 3, 46:20-47:57). Og det var koordinatoren, der sagde det. Produktionen skal sige ja, før noget sættes i drift." |
| **8** | **Hul i TO-BE** (Bilag 11). Er holdet ikke afstemt, slutter processen med "afvent næste runde". Men næste runde stopper, hvis der ingen ændringer er. Så falder holdet ud af modellen | **Høj** | "Det er rigtigt, modellen mangler en vej tilbage. I systemet bliver det, der er sendt til produktionen, liggende i bemandingen. Så koden klarer det, men tegningen gør ikke. Jeg ville tilføje en vej fra uafklarede hold ind i næste runde." |
| **9** | **To målgrupper lovet, én brugerrejse lavet.** Underspørgsmål 3 mod 5.3 og Bilag 12 | **Høj** | "Vi havde kun adgang til koordinatoren. En freelancerrejse uden data ville være gæt. Vi burde have interviewet en freelancer eller rettet spørgsmålet til." |
| **10** | **Ingen effekt er målt.** "Fejl reduceres" i problemformuleringen, men ingen tal for i dag (7.3). Ingen brugertest | **Høj** | "Vi har sandsynliggjort effekten, ikke bevist den. Automatiske tests viser, at koden gør, som vi har beskrevet. De viser ikke, at brugerne kan bruge den. Næste skridt er en pilot, hvor vi tager tid og tæller rettelser." |

---

# B. Sandsynlige spørgsmål

## Metode og kunde

| # | Hvad og hvor | Chance | Ærligt svar |
|---|---|---|---|
| **11** | **Løsningslåst problemformulering.** Kap. 2 kræver en IT-løsning. Kap. 11 siger, at problemet primært er organisatorisk | **Høj** | "Opgaven krævede et IT-produkt. Analysen viste, at IT ikke er nok, og det skriver vi. I dag ville jeg spørge efter kortere ventetid og lade løsningen stå åben." |
| **12** | **Hvem har lavet koden?** 534 af 537 commits i ét navn. AI skrev kode og tests (3.6). Medforfatterlinjerne er en fast regel og viser ikke, hvem der gjorde hvad | **Høj** | "AI skrev koden. Vi valgte krav og regler og prøvede løsningen i browseren. Hvem der gennemgik hvad, har vi ikke skrevet ned. Git viser ikke den rigtige fordeling, så jeg fortæller den gerne." Vis derefter én del af koden, du kan forklare |
| **13** | **Holdafklaring: 10 dage eller tre måneder?** 6.1 siger 1 uge til 10 dage. Kunden siger en uge, og at det kan tage tre måneder (Bilag 02, 00:58:34). Bilag 08, 12 og 17 har tre måneder | **Mellem** | "Ti dage er et eksempel, og tre måneder er yderpunktet. Afsnittet skulle have haft begge. Det gør kun ventetiden til et større problem." |
| **14** | **SystemOne har selv en funktion på vej,** hvor man ser ledige folk, og hvor de kan bekræfte eller afvise (Bilag 25). Rapporten nævner den ikke. Kunden vil helst have én platform (Bilag 03, 51:07) | **Høj** | "Det burde have stået i diskussionen. Der er ingen dato på, og den løser ikke, hvem der har ansvaret. Men den kan overtage en del af vores system, så jeg ville anbefale en lille pilot først." |
| **15** | **Insider i gruppen,** som selv har lavet tourplan-skabelonen (3.2, 3.7; Bilag 02, 00:32:40) | **Mellem** | "Det gav os hurtig forståelse og en risiko for at se det, vi ventede. Rapporten nævner erfaringen, men ikke skabelonen. Kundens egen tegning og midtvejsmødet var vores modvægt." |
| **16** | **"Én interviewperson"** (3.2), men flere stemmer i optagelsen, og talerne er ikke markeret (Bilag 02, 01:10:09) | **Mellem** | Sig det, der er rigtigt, når I har aftalt det. "Uanset antallet kommer alt fra samme afdeling, så vinklen er den samme." |
| **17** | **Persondata og samtykke.** Accept af AI-transskription kom til sidst i interviewet (01:42:41). AI fik adgang til kundemateriale i ClickUp (9.2.2). Persondata håndteres ikke som metodeemne i kap. 3 | **Mellem** | "Vi fik mundtlig accept, men vi burde have spurgt først og skriftligt og skjult navne. I systemet kan en administrator slette en freelancer, men der er ingen automatisk frist." |
| **18** | **Videnskabsteorien har intet navn og ingen kilde** (3.7) | **Mellem** | "Vi arbejder fortolkende med ét casestudie. Vi vil forstå, hvorfor processen går i stå, ikke måle den. Det burde have stået med en kilde." |
| **19** | **Ugentlig runde er oftere end i dag** (7.2.2). Kunden nævnte hver anden uge og frygtede et nyt dødsloop (Bilag 03, 41:53-43:27). En fast runde er også en batch, og lean vil helst have flow | **Mellem** | "Runderne bliver mindre, fordi kun ændringer vises. Vi valgte fast rytme, så ingen venter på hinanden. Men tiden er ikke regnet ud, og rytmen skal prøves af." |

## Forretningsdesign og analytics

| # | Hvad og hvor | Chance | Ærligt svar |
|---|---|---|---|
| **20** | **Value Stream Analysis er fravalgt** med den begrundelse, at I ikke ville ændre virksomhedens måde at fungere på (3.3.3). Men jeres hovedfund er ventetid, og den måler VSA netop | **Høj** | "Begrundelsen er svag. VSA kunne have vist arbejdstid mod ventetid for hvert trin. Den bedste grund er, at vi ikke havde målte tider. BPMN viste til gengæld ansvaret, som var årsagen." |
| **21** | **Forretningsanalyse fravalgt på en forventning** om, at kunden ikke ville dele data (3.3.1). I interviewet fortæller kunden åbent om salgsdata og "ret klare målepunkter" (00:37:16) | **Høj** | "Vi gik ud fra det og burde have spurgt. Enkle tal om svartid, runder og rettelser ville have givet os den før-måling, vi mangler." |
| **22** | **Ingen omverdensanalyse.** Opgaven nævner den. 4.3.1 siger, at SWOT kun bygger på interviewet | **Høj** | "Muligheder og trusler er set med kundens øjne. En PESTEL eller Business Model Environment ville have givet dem bedre belæg, fx om leverandøren og GDPR." |
| **23** | **GDPR står lavest** i trusselsmatrixen (T5: mindre alvorlig, lille sandsynlighed; Bilag 06 og 06.1). Løsningen behandler data om ca. 500 freelancere | **Mellem** | "Punktet handler om automatisk læsning af mails og mere segmentering, ikke om vores system. Men da vi valgte en løsning med freelancerdata, skulle vi have vurderet det igen og højere." |
| **24** | **BMC mangler noget.** SystemOne står ikke som nøgleressource, og freelancere mangler som partnere (Bilag 05). Provisionen på 15-20 % har ingen kilde i interviewet | **Mellem** | "SystemOne er både ressource og leverandør og burde stå der. Det samme gælder freelancerne." Om provisionen: sig kun det, I har aftalt |
| **25** | **5 Whys glider.** Kæde 2 og 3 svarer flere steder med konsekvenser i stedet for årsager. Kæde 3 bygger på en tænkt langtidssygemelding (Bilag 13) | **Høj** | "Kæde 1 er den stærke. I kæde 2 burde vi have spurgt, hvorfor planen ikke kan opdateres, og var endt med, at den er et udtræk. Kæde 3 er mere en risiko end et problem, der er sket." |
| **26** | **"Generation 2 fuldt ud på seks måneder"** (kap. 11), og 5.4 ser "potentiale for generation 3" uden belæg. Bilag 19 har kultur i generation 1, mens 5.4 siger, at den peger mod 2 | **Mellem** | "Det gælder højst denne ene proces og kun, hvis løsningen kommer i drift. 'Fuldt ud' er for stærkt. Kulturen er det sværeste, og bilagets placering er den rigtige." |
| **27** | **"Hvad gør konkurrenterne bedre?"** stilles i 5.4, men besvares ikke | **Mellem** | "Vi har kun ét eksempel, konkurrenten United, og det kommer fra kunden. Spørgsmålet burde være fulgt op med research eller taget ud." |
| **28** | **"Juni 2027, hvor SystemOne forventer at have en API klar"** (Bilag 17). Leverandøren har kun sagt i løbet af 2027 og ingen dato (Bilag 25) | **Mellem** | "Juni er vores egen måldato. Leverandøren har ikke lovet noget, og løsningen virker med CSV uden API." |
| **29** | **BPMN-fejl.** Produktionens afstemning af holdet er ikke en aktivitet, kun en gateway (Bilag 10 og 11). Eksport af CSV er vist som automatisk, selv om et menneske gør det. I Bilag 11 går en datalinje til en gateway | **Høj** | "En gateway tager ikke en beslutning, den viser kun udfaldet. Der mangler en opgave, 'Afstem hold'. Det er uheldigt, for det er den vigtigste opgave i hele den nye proces." |
| **30** | **Figur 4 er ikke et udsnit af Bilag 10.** Figuren har delprocessen "Afstem hold". Bilaget har den ikke | **Mellem** | "Figuren kommer fra en anden version af modellen. Optællingen på 22 passer til Bilag 10." |
| **31** | **SIPOC:** 5.2.2 siger "to af de tre leverandører er interne". Bilag 08 har fire (agent, SystemOne, produktionsansvarlig, Outlook). Waste ligger i Output-feltet | **Mellem** | "Der er fire på plakaten, og to af dem er mennesker internt. Waste ligger ved Output, fordi undervisningens skabelon har feltet Identify Waste Output netop dér (FDA 7, slide 9-11). I en klassisk SIPOC er waste ikke et output, så jeg læser det som en note til analysen." |
| **32** | **Tavshed = ja mod TOWS.** Strategi W3+T4 vil have accept eller afvisning, så man ikke planlægger ud fra antagelser. TO-BE beholder tavshed som ja | **Mellem** | "Kunden ville beholde skikken. Den står i deres egen mailskabelon (Bilag 2, 01:32:55), og de bekræftede den på midtvejsmødet (Bilag 3, 1:05:55). Linket gør det let at svare aktivt, men risikoen er der stadig." |
| **33** | **Agentens godkendelse** kaldes både spild og nødvendig (6.1) og kan ikke afskaffes (5.3) | **Mellem** | "Den er nødvendig, men ikke værdiskabende. Den skal gøres hurtigere, ikke fjernes." |
| **34** | **Ingen business case.** Kap. 11 nævner "potentielt omfattende omkostninger" uden tal. Ingen ejer af processen er udpeget | **Mellem** | "Vi har kun kundens skøn på, hvad en runde koster i dag: ca. 30 timer. Hvor meget løsningen sparer, ved vi ikke. Udvikling, drift og oplæring skal regnes ud, før kunden beslutter sig." |

## Systemudvikling, arkitektur og drift

| # | Hvad og hvor | Chance | Ærligt svar |
|---|---|---|---|
| **35** | **"Kræves kun en ændring i adapteren"**, når API'et kommer (kap. 11) | **Høj** | "Det er for stærkt. Showdata kommer ind ét sted, så resten kan genbruges. Men et API kræver også login, fejlhåndtering, id'er at matche på og en beslutning om, hvornår vi henter." |
| **36** | **Dobbeltrettelser består** (8.6, kap. 10). The Back Office har en kopi af showdata | **Høj** | "Rigtigt. SystemOne ejer sandheden, og vi har en kopi. Systemet viser, hvad der skal rettes, men det fjerner ikke arbejdet. Det kræver, at vi også kan skrive til SystemOne." |
| **37** | **Kvalitetsattributterne** (7.3, Bilag 18) er mål for processen. De er ikke skrevet som scenarier med pensums seks felter | **Høj** | "Vi brugte kundens ord. Arkitekturens egne kvaliteter er især vedligeholdelse og sikkerhed. Jeg kan godt vise et rigtigt scenarie, fx et API, der afløser CSV." |
| **38** | **Figur 5 passer ikke helt.** Svar fra artistholdet går direkte til datalaget, Mailpit mangler, og der står Node 24, mens koden bruger Node 26 | **Mellem** | "Svaret går gennem frontend, API og logik, før det gemmes. Pilen er tegnet forkert, koden er rigtig." |
| **39** | **AS-IS-diagrammet** (Figur 2) tegner SystemOne inde i The Bank Live, selv om det er en ekstern SaaS | **Mellem** | "Boksen viser, hvad de bruger, ikke hvad de ejer. Som systemgrænse er det forkert, for afhængigheden af leverandøren er netop en trussel i vores SWOT." |
| **40** | **Præsentationslaget** er frontenden i 3.5, men routes i backenden i 8.1 | **Mellem** | "Der er to opdelinger. Hele systemet har tre dele: frontend, backend og database. Inde i backenden er der tre lag. Det burde vi have skilt ad." |
| **41** | **Honorar og produktion.** Constitution siger, at honorar aldrig må vises for produktion. Showdata med honorar er åbne for alle medarbejdere | **Mellem** | "Freelancere ser det ikke, hverken i mail eller på siden. Men produktionen kan se det på showlisten. Vi tolkede reglen som det, der sendes ud, og det står i spec 002. Reglens tekst siger dog også produktion. Enten skal feltet skjules, eller også skal reglen ændres sammen med kunden." |
| **42** | **Hvem må godkende?** 9.4 siger, at koordinatoren har ansvaret for at godkende ændringer. I koden kan enhver medarbejder godkende dem. Kun at afslutte og afvise rettelser er låst til koordinator og administrator | **Lav** | "Rapporten beskriver ansvaret, men koden låser ikke den handling. Så går processen ikke i stå, når koordinatoren er væk, og loggen viser, hvem der gjorde det. Rapporten burde have været mere præcis." |
| **43** | **"Ville fejle stille"** (9.3). Koden skriver en fejl og stopper (`backend/src/server.js`) | **Mellem** | "Det er forkert formuleret. Den skriver fejlen i loggen og lukker. Backenden venter, til databasen er klar (healthcheck), og til Mailpit er startet." |
| **44** | **Mail "styres af miljøvariabler"** (9.5). Koden har kun server, port og afsender og intet login til mailserveren | **Lav** | "Et skift til Microsoft 365 kræver også login og en lille ændring i mailmodulet. Det er samlet ét sted, men det er mere end indstillinger." |
| **45** | **Docker er en udviklingsopsætning.** Både frontend og backend kører i udviklingstilstand, og der er ingen automatisk genstart | **Mellem** | "Det siger vi også i 9.3. Til drift skal der bygges færdige udgaver, være HTTPS foran, genstart og backup." |
| **46** | **Analyze "før der blev skrevet kode"** (9.6) gælder ikke alle features. I 003 og 004 kom analysen efter koden, og dele af specs er skrevet bagefter. Converge fandt "løbende flere", men der er kun ét spor, og opgaven (T062) står åben | **Mellem** | "Det passer på nogle features, ikke alle. Noget blev dokumenteret bagefter, og det er netop det, spec-driven skal forhindre." |
| **47** | **Egen branch pr. feature** (9.1). I Git har kun feature 001-003 egne branches. 004-006 ligger på main | **Lav** | "De sidste tre har ikke deres egen branch. Det følger ikke vores egen beskrivelse. Prisen er, at de er sværere at gennemgå og rulle tilbage hver for sig." |
| **48** | **Promptloggen er et udvalg** og stopper den 6. december. Bilag 22 er rettet i forhold til loggen: TOTP er blevet til engangskode | **Mellem** | "Opgaven bad om et udvalg af de vigtigste prompts. TOTP var en fagfejl. Den originale tekst står i loggen, og det burde vi have skrevet ved Bilag 22." |
| **49** | **"Rettet i constitution"** (9.2.3). TOTP står ikke i nogen af constitution-versionerne i Git. 9.2.2 nævner version 1.0.0, men den første i Git er 1.2.0 | **Lav** | "Rettelsen kan ses i specifikationen, ikke i constitution. Den tidligste version blev ikke gemt i Git." |
| **50** | **Næsten alt er Must** i Bilag 15, og der er ingen Won't. **User stories mangler acceptkriterier** (Bilag 14) | **Mellem** | "Vi blandede eksamenskrav og kundekrav. Kriterierne ligger i specs som Given/When/Then, og det burde bilaget have henvist til. I dag ville SMS stå som Won't." |
| **51** | **Kap. 10 siger, at løsningen erstatter print.** Systemet har en printside | **Mellem** | "Den er til agenter, der ikke er klar til at godkende digitalt. Det er en overgang, og den bør udfases." |

---

# C. Små sprækker, du skal kunne lukke hurtigt

| # | Hvad og hvor | Chance | Kort svar |
|---|---|---|---|
| 52 | Kap. 11: "en kopi af den nye data fra SystemOne: holdvalg og svar" | Mellem | Skrivefejl. Kopien er **showdata**. Holdvalg og svar er jeres egne data, som de næste sætninger siger |
| 53 | 9.5: "På mødet blev det afstemt" om produktionsklar (Bilag 02, 00:02:31) | Lav | På det sted er det gruppen, der forklarer kravet. Det er ikke en aftale, kunden indgår |
| 54 | 5.1.3, 7.1 og 3.2: tidskoder til midtvejsmødet passer dårligt. 00:56:23 handler om Excel | Lav | Tavshed som ja bekræftes ved **1:05:55**. 5.1.3 siger, at det kun er en indirekte forståelse, men det står i kundens mailskabelon (Bilag 02, 01:32:55). BPMN bekræftes ved 12:07 |
| 55 | 6.2: spiralen starter, når planen er *sendt ud* | Lav | Kunden beskriver, at nye shows kommer, *mens* planen venter, så den aldrig kommer ud |
| 56 | 5.1.1: SystemOne "tilbyder ikke en API" | Mellem | Der findes en til shows, som jeres egen mail nævner (Bilag 25), men ikke til de data, I skulle bruge |
| 57 | 30 timer "pr. runde" i kap. 1, "om måneden" i 6.1 | Mellem | 10 timer om ugen i tre uger. Runder kører sjældnere end månedligt, så brug "pr. runde", og kald det et skøn |
| 58 | 22 aktiviteter i 6.1, 33 i Bilag 18 | Mellem | Bilag 18 tæller også beslutningspunkter. Brug 22 |
| 59 | 5.3 nævner ét moment of truth, Bilag 12 viser to | Lav | Touchpoint 6 (agent) og 8 (hold). Nummer 8 er det vigtigste |
| 60 | "Ret og klargør" er grøn i Bilag 12, men rettearbejde er spild i Bilag 08 | Mellem | Det ene er oplevelsen, det andet er værdien. Noget kan føles godt og være spild |
| 61 | 4.1.3 siger først fire interne målgrupper og så to i alt | Lav | To målgrupper, intern og ekstern, med fire roller. Marketing er taget ud |
| 62 | Bilag 04 bruger kun Must og Won't | Mellem | Det blev et ja/nej-valg. Should og Could ville have vist, hvad der var tæt på |
| 63 | Alle fem styrker har samme placering i matrixen. W6 og W8 er nedprioriteret, men W6 bruges i TOWS | Mellem | Matrixen sorterede for lidt. W6 er brugt sammen med W1 og O3 i TOWS, så den burde have ligget højere |
| 64 | SWOT springer numre over: O2, O4, O5, T7 | Lav | Der er huller i nummereringen. Sig kun, at punkter blev slettet, hvis I kan huske det |
| 65 | T15 (1000 shows uden mærkbar ventetid): ingen dokumenteret måling | Lav | Kravet er ikke eftervist. En enkel belastningstest er næste skridt |
| 66 | Ca. 400 tests, 28 filer (9.5) | Lav | Passer: 402 ifølge opgavelisten i spec 006. Over halvdelen (232) er adgangstjek: samme test kørt for flere roller. Ingen automatiske frontend-tests. Den manuelle afprøvning er kun kort noteret i 9.5 og opgavelisterne |
| 67 | **I26** (Must): sikkerheden skal *dokumenteres*, fx mod OWASP Top 10. Der er ingen sådan gennemgang | Mellem | Kravet er ikke opfyldt. Den *uafhængige* gennemgang er noget andet: Det er rapportens egen anbefaling før drift (9.5, kap. 11) |
| 68 | "Try it out" i Swagger UI virker ikke | Lav | Filen angiver kun `/api`, så kaldet rammer Swagger UI selv. Med den fulde adresse ville CORS stoppe det bagefter. Som dokumentation virker siden |
| 69 | Ønsker fra midtvejsmødet, der ikke kom med | Lav | SMS blev valgt fra (spec 006). Kalendersynk (F26, Could) blev bare ikke bygget |

# D. Formalia

Svar kort, og gå videre.

- **Promptloggen** hedder Bilag 23 i rapporten, men filen er **Bilag 24**. Der er ingen fil 23.
- **Bilag 26** er skabeloner i rapporten, men **arkitekturdiagrammer** i mappen ("26 + 27"). Bilag 27 nævnes ikke i rapporten.
- **Transskription:** Rapport 3.2 siger Claude. Bilag 02 siger Whisper. Bilaget er mest præcist.
- **Litteraturlisten:** Thomsen har en pladsholder ("Forlag/undervisningsmateriale"), Kræmmergaard har sidetal i årstallet, og Peterka er ikke henvist til i teksten. Af Silver nævnes kun kapitel 2.
- **3.3.4** har en sætning uden mening ("waste og overflødige, som derefter blev"). Der mangler ordet *aktiviteter*.
- **Figur 1** hedder "Figur 1. Tabel 1."
- **Bilag 17** har en ufærdig sætning i målkolonnen: "og processen er reduceret".

---

# Det er ikke røde flag

Bliv ikke presset til at trække det her tilbage:

- **Tavshed som ja** er kundens eget ønske. Det står i deres mailskabelon og er bekræftet på midtvejsmødet.
- **At SystemOne beholdes.** I bygger ovenpå og siger det klart.
- **At konklusionen er organisatorisk.** Det er jeres stærkeste pointe.
- **Test mod en rigtig database** i stedet for efterligninger er et godt valg.
- **At I selv skriver om svagheder** i 3.7, 7.3, 9.5 og 9.6. Henvis til dem.

# Hvad der ikke kunne efterprøves

- Hvordan AI faktisk blev brugt til Bilag 17 og 18, hvem der lavede hvad, og om bedømmerne har adgang til repoet.
- Testene er ikke kørt i forbindelse med dette kort. Tallet 402 er læst i `tasks.md`.
- Spørgsmålenes sandsynlighed er et skøn.
