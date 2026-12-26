# Materialekort 09: Censorblik. De 30 sværeste, realistiske spørgsmål

Skrevet som en kritisk censor, der ikke har været med i projektet. Grundlaget er hele rapporten, bilag 04–19 og 25–27 som billede eller tekst samt den afleverede kode på `main`.

**Sådan læses hvert spørgsmål**
- **Ude efter:** hvad censor vil se, du kan.
- **Kommer fra:** hvor i rapporten eller bilagene, og hvad der udløser spørgsmålet.
- **Svar:** en ærlig retning. Sig det med dine egne ord.

**Grundregel:** Indrøm hullet kort, forklar konsekvensen, og sig, hvad du ville gøre. Den rækkefølge vinder næsten altid over et forsvar for alt.

## De syv, du skal øve først

| Nr. | Emne | Hvorfor farligt |
|---|---|---|
| 6 | "Alle syv af Ohnos spildtyper" | Bilag 8 viser en anden liste end Ohnos |
| 7 | 4 af 22 værdiskabende | Listen over de fire findes ikke i rapport eller bilag |
| 11 | Målet på 50 % | I nåede 45 % og kommenterer det ikke |
| 13 | Hul i TO-BE-modellen | Et uafklaret hold kan falde ud af processen |
| 18 | Must-krav uden for scope | De to tourplaner (F16, F17) og automatisk rensning (F19) er ikke leveret fuldt ud, men konklusionen siger "funktionelt færdigudviklet" |
| 22 | AI-tekst i bilag 17 og 18 | Strider mod jeres egen regel om ingen copy-paste |
| 28 | "Produktionsklar" | Fire ting mangler før drift |

---

# A. Problem, metode og videnskabsteori

### 1. I har interviewet én person. Hvordan kan I konkludere noget om hele processen?
- **Ude efter:** validitet, og om flere kilder peger samme vej.
- **Kommer fra:** afsnit 3.2 og 3.7. Produktion, agenter og freelancere er ikke interviewet. Alligevel flytter løsningen ansvaret *til* produktionen.
- **Svar:** Vi kan konkludere, hvordan processen ser ud fra koordinatorens plads. Vi har sammenholdt interview, procestegning og dokumenter, og kunden godkendte BPMN AS-IS på midtvejsmødet. Men det er samme person, der bekræfter sin egen beskrivelse. Kunden talte om nye aftaler med produktionen, men sagde også, at det ikke var helt løst (Bilag 3, 46:20–47:57). Næste skridt er interview med en produktionsansvarlig og en agent, før løsningen tages i brug.

### 2. Et gruppemedlem har arbejdet hos virksomheden. Er det en styrke eller et problem?
- **Ude efter:** refleksion over egen rolle.
- **Kommer fra:** afsnit 3.2 kalder det en styrke. 3.7 nævner kort, at det præger perspektivet.
- **Svar:** Begge dele. Vi forstod branchen hurtigt og kunne stille bedre spørgsmål. Risikoen er, at vi tog noget for givet og ledte efter det, vi kendte. Vi burde have skrevet, hvilke oplysninger der kom fra gruppemedlemmet, og hvilke der kom fra interviewet.

### 3. I skriver, at problemet primært er organisatorisk. Hvorfor har I så bygget et IT-system?
- **Ude efter:** rød tråd mellem analyse og løsning. Kan du skelne årsag og middel?
- **Kommer fra:** konklusionen (kapitel 11), afsnit 6.2 og alternativerne i kapitel 10.
- **Svar:** Rodårsagen er, at ansvar og viden ligger forskellige steder. Systemet flytter ikke ansvaret, men gør det muligt. Uden system flytter CSV, Excel og print bare med til produktionen. Omvendt giver systemet ingen effekt, hvis aftalen om ansvar ikke bliver lavet. Billigere havde det været at afprøve den nye ansvarsfordeling manuelt i en runde først. Det nævner vi ikke, og det er en rimelig kritik.

### 4. Hvor mange målgrupper har I, og hvorfor har kun én af dem fået en brugerrejse?
- **Ude efter:** om du kan holde styr på jeres egne begreber og opgavens krav.
- **Kommer fra:** 2.2 nævner tre interne og en ekstern. 4.1.3 taler først om fire interne og derefter om to målgrupper. Underspørgsmål 3 spørger til *to målgrupper* i brugerrejsen, men 5.3 og Bilag 12 viser kun koordinatoren.
- **Svar:** Vi har to målgrupper, interne medarbejdere og freelancere. Internt er der tre roller. Brugerrejsen dækker kun koordinatoren, fordi det var den, vi havde data om. Dermed er underspørgsmål 3 kun halvt besvaret. En freelancerrejse ville have disse touchpoints: mail, link, svar, ændring og ventetid. Den bør bygge på interview og ikke gæt.

---

# B. Forretningsdesign og analytics

### 5. Jeres prioriteringsmatrix kalder GDPR "mindre alvorlig" med lille sandsynlighed. Mener I det?
- **Ude efter:** om prioriteringen er tænkt igennem, og om du kan læse din egen model.
- **Kommer fra:** Bilag 6 og 6.1. Symbolerne på SWOT-kortene svarer til felterne i matricen. T5 (GDPR) har øjnene, altså nederst til højre.
- **Observation:** To andre placeringer halter også. W6 (værktøjer, der ikke taler sammen) og W8 (koordinatoren er uundværlig) står som "ikke høj prioritering". Men W6 bruges i TOWS, og W8 er en af jeres tre rodårsager. Alle fem styrker har samme symbol, så der er reelt ikke prioriteret.
- **Svar:** T5 blev vurderet ud fra automatisk læsning af mails og segmentering, som ikke er en del af løsningen. For det system, vi endte med, er placeringen for lav: det gemmer navn, mail og telefon på ca. 500 freelancere. Matricen blev lavet tidligt og burde være opdateret efter rodårsagsanalysen.

### 6. I skriver, at alle syv af Ohnos spildtyper var til stede. Kan du nævne dem og give et eksempel på hver?
- **Ude efter:** paratviden og præcision i brug af teori.
- **Kommer fra:** afsnit 6.1 og Bilag 8.
- **Observation:** Bilag 8 har syv kort: ventetid, transport, overdreven information og kommunikation, overforarbejdning, uhensigtsmæssige systemer, unødig bevægelse og tid. Kun fire af dem er Ohnos. **Overproduktion, lager og fejl mangler.** Pensum lister Ohnos syv i "Dette er lean" og i Williams' præsentation.
- **Svar:** Du skal kunne dem og placere jeres fund:

| Ohnos spildtype | Eksempel hos The Bank Live |
|---|---|
| Overproduktion | Der laves tourplaner, før holdet er afklaret |
| Ventetid | Agent op til fem dage, holdafklaring fra en uge og op til tre måneder |
| Transport | Print bæres til agentens bord. Data flyttes mellem SystemOne, Excel og PDF |
| Overforarbejdning | Omformatering af data |
| Lager | Færdige planer ligger og venter på et afklaret hold |
| Bevægelse | Leden i mailtråde efter en tid |
| Fejl og omarbejde | Samme rettelse i Excel og SystemOne, flere retterunder |

  Sig ærligt: "Vores plakat har fire af Ohnos typer og tre nyere. Rapporten henviser altså til det forkerte sted. Alle syv blev gennemgået på midtvejsmødet (Bilag 3, 00:04:13–00:05:22), og jeg kan give et eksempel på hver."

### 7. Kun 4 af 22 aktiviteter skaber værdi. Hvilke fire?
- **Ude efter:** om tallet er jeres eget, og om du kender definitionen: kunden vil betale for det, det ændrer produktet, og det gøres rigtigt første gang.
- **Kommer fra:** 6.1 henviser til Bilag 10, men BPMN-modellen har ingen markering af værdi. Kun SIPOC (Bilag 8) er farvet, og den har syv trin.
- **Svar:** Hav listen klar. Et forslag, der passer med tallene (*min rekonstruktion, tjek den i gruppen*): "Gennemgå shows i SystemOne", "Send mail med tourplan" og "Gør shows synlige" hos koordinatoren samt "Find afløser" hos produktionen. Det giver 3 af 17 hos koordinatoren og 4 af 22 i alt.
- **Opfølgning, der kan komme:** SIPOC kalder "gennemgår og *retter* showdata" værdiskabende. Rettelse er omarbejde og er efter lean ikke værdiskabende. Indrøm det.

### 8. Jeres SIPOC viser fire leverandører, men rapporten skriver tre. Hvad er en Supplier, og hvorfor står waste i Output?
- **Ude efter:** om du kender modellens formål og grænser.
- **Kommer fra:** 5.2.2 ("to af de tre leverandører er interne") mod Bilag 8 (agent, SystemOne, produktionsansvarlig og Outlook). Waste-kortene ligger i Output-kolonnen.
- **Svar:** En supplier leverer input til processen. Agent og produktionsansvarlig er interne. SystemOne og Outlook er systemer, som data kommer fra. Tallet i teksten er forkert i forhold til bilaget, og Outlook er snarere en kanal end en leverandør. Waste står ved Output, fordi undervisningens skabelon har feltet "Identify Waste Output" dér. I en klassisk SIPOC er waste ikke et output. SIPOC *finder* heller ikke spild. Den afgrænser processen, så man bagefter kan lede.

### 9. Er jeres tredje "5 Whys" en årsagskæde?
- **Ude efter:** forskellen på årsag og konsekvens.
- **Kommer fra:** Bilag 13. Problemet er "Koordinatoren bliver langtidssygemeldt", som er et tænkt scenarie. Fjerde svar er "Tourplanen kan ikke gennemføres", og femte er "Den er nødvendig for kommunikation". Det er følger og ikke årsager. Kæde to har samme problem ("Hele processen skal gentages", "Det koster penge").
- **Svar:** Test en kæde ved at læse den baglæns med "derfor". Det holder ikke hele vejen i kæde to og tre. Rodårsagerne er stadig rimelige, fordi de støttes af BPMN (17 af 22) og interviewet. Kæde tre ville være bedre med starten: "Processen stopper, når koordinatoren er væk." Hvorfor? Kun koordinatoren kender trinene. Hvorfor? De er ikke skrevet ned. Hvorfor? Ingen ejer processen på tværs.

### 10. I vil løfte virksomheden fra generation 1 til 2 på seks måneder. Er det realistisk, og er modellen beregnet til det?
- **Ude efter:** forståelse af modenhedsmodellen og dens grænser.
- **Kommer fra:** 5.4, 7.1 og kapitel 11. Bilag 19 placerer fire af ni dimensioner på 2, fire på 1–2 og kun kultur på 1. Konklusionen skriver "fra generation 1 til 2 … gennemføres fuldt ud".
- **Observation:** 7.1 siger, at målet kun gælder *processen*. Modellen vurderer en organisation. 5.4 stiller også spørgsmålet "Hvad gør konkurrenterne bedre?", men besvarer det ikke.
- **Svar:** Vi har brugt modellen på én proces, og det er en tilpasning. Teknikken kan nås på seks måneder. Kulturen er lavest og tager længst tid. "Fuldt ud" er for stærkt. Jeg ville sige, at processen kan nå kendetegn fra generation 2, hvis medarbejderne bruger løsningen.

### 11. Jeres mål var 50 % færre trin. I nåede 45 %. Er målet så opfyldt?
- **Ude efter:** ærlighed og forståelse af måltal.
- **Kommer fra:** 7.2.1 (målet) og 7.5 (22 til 12, 45 %). Afvigelsen er ikke kommenteret. Bilag 18 bruger et tredje tal: AS-IS har "33 aktiviteter og beslutningspunkter". Rapporten forklarer ikke forskellen.
- **Svar:** Nej, ikke helt. Elleve aktiviteter ville være 50 %. Men antal trin er et svagt mål, for et trin kan vare et minut eller tre uger. Det vigtige er, hvem der har arbejdet, og hvor der ventes. Koordinatoren går fra 17 af 22 til 5 af 12 aktiviteter (egen optælling i Bilag 11), altså fra 77 % til ca. 42 %. Det er et bedre argument end de 45 %. Tid har vi ikke målt.

### 12. Ventetid er jeres hovedfund. Hvorfor fravalgte I så Value Stream Analysis?
- **Ude efter:** begrundet fravalg, og hvad modellen kunne have givet.
- **Kommer fra:** 3.3.3. Fravalget står sammen med fem andre modeller med én fælles begrundelse: målet var ikke at ændre virksomheden.
- **Svar:** Begrundelsen passer dårligt på VSA, som netop handler om at forbedre en proces. VSA viser procestid og ventetid pr. trin og gennemløbstiden samlet. Vi valgte BPMN, fordi vi skulle vise roller, beslutninger og løkker. Vi havde kun skøn på tiderne. Et groft regnestykke kunne vi dog godt have lavet: ca. 30 arbejdstimer over tre uger. Tre arbejdsuger er 111 timer, så højst ca. 27 % er aktivt arbejde, regnet som én person. Resten er ventetid eller andet arbejde.

### 13. Følg et uafklaret hold i jeres TO-BE-model. Hvad sker der ugen efter, hvis der ingen ændringer er?
- **Ude efter:** om du kan læse BPMN og teste egen model.
- **Kommer fra:** Bilag 11. "Er hold afstemt? Nej" ender i sluthændelsen "Hold ikke afstemt, afvent næste runde". Næste mandag spørger modellen "Er der ændringer i shows siden sidst?". Er svaret nej, slutter processen i "Shows up to date". **Holdet når aldrig tilbage til produktionen.**
- **Svar:** Det er et hul i modellen. I produktet er det løst: et show bliver liggende i bemandingen hos den produktionsansvarlige, uanset hvad der sker med runden (`backend/src/repositories/staffing.js`). Modellen skulle have haft en sti fra "ikke afstemt" tilbage til afstemningen eller en tidshændelse med påmindelse.

### 14. En ugentlig runde er en batch. Er det ikke det modsatte af lean?
- **Ude efter:** flow mod batch og kritisk refleksion.
- **Kommer fra:** 7.2.2 og 7.5 ("effektiviteten øges, da processen kører én gang om ugen").
- **Svar:** Jo, batch giver ventetid. Et show, der bookes tirsdag, kan vente til mandag. Lean ville helst have ét show ad gangen. Vi vælger rytmen, fordi den stopper dødsspiralen, giver ro og kræver én CSV-eksport. Alternativet i dag er, at runder kører sjældnere end hver måned (Bilag 2, 01:09:26). Med et API kan ændringer sendes løbende. Hasteshows bør kunne sendes uden om runden.

### 15. Hvem er kunden, og hvorfor står gratis rådgivning som en omkostning?
- **Ude efter:** BMC-forståelse og sammenhæng mellem felterne.
- **Kommer fra:** 4.2 og Bilag 5. Rådgivning står tre steder: Key Activities, Value Propositions og Cost Structure. SystemOne optræder kun under Channels og ikke som nøgleressource eller partner. De ca. 500 freelancere står kun indirekte.
- **Svar:** Kunden er artisten, som vælger bureauet og betaler 15–20 % i provision. Arrangøren er partner. Rådgivning er værditilbud og aktivitet. Omkostningen er *medarbejdertiden*, og den er allerede dækket af "Medarbejderomkostninger". SystemOne burde stå som nøgleressource, for afsnit 5.1.1 kalder det hovedsystemet.

### 16. Opgaven nævner omverdensanalyse sammen med SWOT. Hvor er jeres?
- **Ude efter:** om muligheder og trusler bygger på noget eksternt.
- **Kommer fra:** eksamensopgaven, side 3 (som eksempel under emneområde 1). 4.3.1 indrømmer, at SWOT ikke bygger på en systematisk omverdensanalyse. Business Model Environment er fravalgt. 3.3.3 begrunder det med, at forretningsmodellen ikke skal ændres.
- **Observation:** O3 ("SystemOne har ikke en API") er formuleret som en svaghed eller trussel og gentages i T1.
- **Svar:** Vores muligheder og trusler er kundens egen opfattelse. Det er tilstrækkeligt til en intern proces, men tyndt som strategi. Business Model Environment ville have dækket markedskræfter, branchekræfter, tendenser og makroøkonomi. Det kunne have be- eller afkræftet påstanden om konkurrenterne.

### 17. Hvorfor fravalgte I forretningsanalyse, når målet er at blive mere datadrevet?
- **Ude efter:** begrundelsen for valg af emneområder.
- **Kommer fra:** 3.3.1, 4.3.2 og krav F25 i Bilag 15.
- **Svar:** Se kort 06, afsnit 9 og 10. Kort: vi *forventede* ikke at få data, og vi burde have spurgt. Rækkefølgen er stadig rigtig: digital proces først, målinger bagefter.

---

# C. Systemudvikling

### 18. Hvilke Must-krav har I ikke leveret?
- **Ude efter:** sporbarhed fra krav til produkt og ærlighed om status.
- **Kommer fra:** Bilag 15 mod specs på `main`. `specs/003-bemanding/spec.md`, linje 314, sætter tourplan-PDF og weblink til band og crew (F16, F17) uden for scope. `specs/002-shows/spec.md`, linje 443, gør det samme med automatisk datarensning (F19) og statistik (F25). F16, F17 og F19 er **Must**. Konklusionen siger "funktionelt færdigudviklet".
- **Observation:** Rapporten nævner tre ting uden for scope (login, hosting, mail), men ikke disse.
- **Svar:** Holdet får deres egne shows på mail og webside, og begge er uden honorar. Så behovet for en *plan* er delvist dækket. Medarbejdere kan printe med honorar og gemme som PDF i browseren. Det, der mangler, er de to færdige tourplaner, med og uden honorar, og automatisk rensning af forkortelser. Kravene burde være omprioriteret i Bilag 15, da scope ændrede sig. "Funktionelt færdigt" er kun rigtigt for det valgte scope.

### 19. I vil af med papiret. Hvorfor har I så bygget en printfunktion?
- **Ude efter:** om I forstår brugeradfærd og forandring.
- **Kommer fra:** kapitel 10 siger, at løsningen "erstatter Excel-skabeloner, print og PDF-filer". `specs/005-agentsektioner-og-print` beskriver print til "en agent, der arbejder på papir", endda med tomme rækker til håndskrift.
- **Svar:** Det er en bro i overgangen. Agenter er ikke vant til digital godkendelse (Bilag 17), og modstand kan stoppe det hele. Risikoen er, at broen bliver permanent. Formuleringen i kapitel 10 er for stærk. Print bør udfases efter oplæringen, og det kan måles.

### 20. Er jeres user stories gode nok? Hvor er acceptkriterierne?
- **Ude efter:** INVEST og testbarhed.
- **Kommer fra:** Bilag 14 mod krav I3 (INVEST med acceptkriterier er Must). Første story ønsker "en ny og velfungerende proces". Den kan ikke testes. Bilaget har både en første og en rettet version.
- **Svar:** De første var brede ønsker. Vi rettede dem med begrundelse fra interviewet, fx: "Som musiker vil jeg have én måde at svare på." Acceptkriterierne ligger ikke i bilaget, men i specs som Given/When/Then. Det burde bilaget henvise til. Flere stories om musikere er vores antagelser og er markeret "skal valideres".

### 21. Hvad fik I ud af Spec Kit, som I ikke kunne have fået med gode prompts?
- **Ude efter:** kritisk stilling til metode, og om du kender trinene.
- **Kommer fra:** 9.1 og 9.6. Constitution blev i version 1.0.0 lagt an på et almindeligt banksystem (9.2.2).
- **Svar:** Kan trinene: constitution, specify, clarify, plan, tasks, analyze, implement og converge. Gevinsten er sporbarhed fra krav til kode og fælles regler for alle agenter. Analyze og Converge fandt fejl. Prisen er mange dokumenter, der skal holdes ajour. Vi har ikke sammenlignet med et forløb uden. Bank-fejlen viser, at AI udfylder manglende kontekst med gæt. Derfor gav vi den kundens materiale.

### 22. I Bilag 17 står der "Den kan du derfor bruge direkte i delkonklusionen". Hvem taler?
- **Ude efter:** ærlig AI-brug og ejerskab. Det kan blive ubehageligt, så vær forberedt.
- **Kommer fra:** Bilag 17 begynder "Her er tabellen i samme opsætning, tilpasset The Bank Live" og slutter med råd til "du". Bilag 18 skriver "Flere af dem er ambitiøse, og I mangler nogle målinger". Bilag 16 (team canvas) siger "Ingen COPY PASTE". 3.6 siger, at AI hjalp i analysearbejdet, og nævner kun BMC som eksempel. Bilag 18 nævner selv, at Claude blev brugt til at finde tidsstempler, men ikke til teksten. De udvalgte prompts i Bilag 24 indeholder ingen til gap-analyse eller kvalitetsattributter.
- **Svar (tilpas til det, der faktisk skete):** "Teksten skulle have været skrevet om eller fjernet. Har AI hjulpet med den, burde det have stået i afsnit 3.6 og i promptloggen." Sig præcist, hvad AI lavede, når I har aftalt det i gruppen. Vis derefter ejerskab: forklar rækken "Mennesker" uden at kigge. Påstå ikke, at I selv har skrevet det, hvis det ikke passer.

### 23. Brugerrejsen viser "Ret og klargør til at sende" som positiv. Jeres waste-analyse kalder det spild. Hvem har ret?
- **Ude efter:** om du kan forbinde to modeller, der ser forskelligt på samme trin.
- **Kommer fra:** Bilag 12, touchpoint 7 er grønt. I Bilag 8 er "laver nyt udtræk og retter tourplanen igen" rødt.
- **Svar:** Begge. Brugerrejsen viser *oplevelsen*: agenten har svaret, og koordinatoren har igen kontrol. Waste-analysen viser *værdien*: arbejdet laves om. Et trin kan føles godt og være spild. Det forklarer også, hvorfor vaner er svære at ændre. Vi burde have skrevet det.

---

# D. Softwarearkitektur

### 24. Hvor ligger præsentationslaget i jeres løsning?
- **Ude efter:** forståelse af lag (layers) mod fysisk adskilte dele (tiers).
- **Kommer fra:** 3.5 siger, at frontend er præsentationslaget. 8.1 siger, at det er routes i backenden. Constitution siger, at de tre lag er frontend, backend og database.
- **Observation:** I TO-BE-diagrammet (Figur 5, Bilag 26 + 27) går pilen "Response" fra artistholdet direkte til *datalaget*. Det ville bryde lagdelingen. Mailpit nævnes i teksten, men mangler i diagrammet. Diagrammet skriver Node 24, mens `backend/package.json` kræver mindst 26.
- **Svar:** Der er to snit. Systemet har tre *tiers*: frontend, backend og database. Inde i backenden er der tre *layers*: routes, services og repositories. I rapporten blander vi dem. Svar fra freelancere går gennem frontend, API og service, før de gemmes. Pilen i diagrammet er forkert.

### 25. Konklusionen siger, at et API kun kræver "en ændring i adapteren". Kan du vise den adapter?
- **Ude efter:** om påstande om udskiftelighed kan dokumenteres.
- **Kommer fra:** kapitel 11 mod 8.1 ("det er ikke undersøgt, om et helt lag kan udskiftes") og 8.3 ("skal der udvikles en forbindelse").
- **Svar:** Kontroller koden før eksamen. Importen ligger samlet: `backend/src/import/readTable.js` læser filen, og `backend/src/shows/import/` tolker rækker, matcher og beregner forskelle. En API-læser kan levere de samme rækker, så matchning og godkendelse genbruges. Men flowet er bygget om en upload med forhåndsvisning og godkendelse, og ingen kender API'ets format. "Kun" er for stærkt. Sig "primært".

### 26. Har SystemOne en API eller ej?
- **Ude efter:** præcise kilder og konsekvens for arkitekturen.
- **Kommer fra:** 5.1.1 siger nej. Bilag 19 siger, at kundens linkværktøj er bygget på "API-data fra System One". I Bilag 25 skriver I selv, at der ikke er en offentlig API "other than the one built for shows". Bilag 17 siger juni 2027, hvor leverandøren "forventer at have en API klar". Leverandøren skriver kun "during that year", og at tidspunktet ikke er fastlagt.
- **Svar:** Der findes ifølge vores egen mail en API til shows, men ikke en, der dækker artister, kontaktpersoner og relationer, som vi har brug for. Det burde stå i 5.1.1. Juni 2027 er *vores* måldato og ikke leverandørens løfte. Derfor er løsningen bygget til CSV. Vi burde have undersøgt, om shows-API'et kunne erstatte en del af eksporten.

### 27. SystemOne er "eneste datakilde", men I gemmer en kopi og kræver rettelser to steder. Har I ikke flyttet problemet?
- **Ude efter:** single source of truth, konsistens og dataejerskab.
- **Kommer fra:** 8.3, 8.6 og kapitel 10 (dobbeltrettelser består). 6.1 kalder dobbeltrettelser spild.
- **Svar:** Delvist. Ejerskabet er delt klart: SystemOne ejer showdata, og The Back Office ejer hold og svar. Kopien kan være op til en uge gammel. En rettelse bliver til en liste, som koordinatoren skal føre ind i SystemOne, og næste import kontrollerer den. Før var dobbeltarbejdet usynligt. Nu er det synligt og sporbart, men det er der stadig, indtil vi kan skrive til SystemOne. Bemærk: et *læse*-API fjerner ikke dobbeltrettelsen. Det kræver skriveadgang.

---

# E. IT-infrastruktur, sikkerhed og drift

### 28. Er jeres løsning produktionsklar? Ja eller nej?
- **Ude efter:** om du kan definere begrebet. Opgaven kræver et system uden gener, fejl eller sikkerhedshuller, og det skal dokumenteres.
- **Kommer fra:** 9.5 og kapitel 11: "produktionsklar inden for rammerne", og samtidig "kan vi ikke stå inde for" sikkerheden. Fire trin mangler. Krav I26 siger, at sikkerheden skal dokumenteres, fx mod OWASP Top 10. Det er Must, men dokumentationen findes ikke. Den uafhængige sikkerhedsgennemgang er rapportens egen anbefaling og ikke kravet.
- **Observation:** Begge containere i Compose kører udviklingsservere (`npm run dev`), og udviklingslogin er slået til. Backenden nægter dog at starte, hvis udviklingslogin er slået til med `NODE_ENV=production` (`backend/src/config/env.js`).
- **Svar:** Nej, ikke til drift i dag. Koden er forberedt, men miljøet er ikke. Mangler: hosting, rigtig mail, Entra ID, sikkerhedsgennemgang, backup, overvågning og en produktionsopsætning. Sig nej først, og vis så, at I ved præcis, hvad der mangler. Det er stærkere end et forbeholdent ja.

### 29. Hvad sker der, hvis databasen er nede, når backenden starter? Og hvad betyder "fejler stille"?
- **Ude efter:** Compose, healthcheck og forskellen på startet og klar.
- **Kommer fra:** 9.3. `docker-compose.yml` bruger `depends_on` med `service_healthy` for databasen og `service_started` for Mailpit. Backend har et `/api/health`-endpoint, men ingen healthcheck i Compose, og ingen services har en restart-politik.
- **Svar:** Healthchecken kører `pg_isready` hvert andet sekund. Først når den lykkes, og Mailpit er startet, starter backenden, som kører migrationer og derefter lytter. Fejler det, skriver koden en fejl i loggen og stopper (`backend/src/server.js`). Det er altså ikke stille i loggen. I udviklingsopsætningen holder `node --watch` containeren i live, så den kan *se* ud til at køre. `depends_on` hjælper kun ved start. Går databasen ned senere, skal backenden selv kunne klare det. I produktion ville jeg tilføje restart-politik og healthcheck på backenden.

### 30. I behandler data om 500 freelancere og har sendt et kundeinterview gennem en AI. Hvordan har I håndteret GDPR?
- **Ude efter:** GDPR, dataminimering, adgang og etik i praksis.
- **Kommer fra:** 3.2 (transskriberet med Claude), 9.4, krav T14 og SWOT T5. Rapporten beskriver ikke retsgrundlag, samtykke, databehandleraftale eller sletning.
- **Observation:** Mod slutningen af interviewet spørger I, om kunden har noget imod AI-behandling af optagelsen (Bilag 2, 01:42:41). Produktet har en sletteregel: en administrator kan slette en freelancer permanent (`specs/001-back-office-foundation/spec.md`, FR-023). Det mangler i rapporten.
- **Svar:** I systemet gemmer vi navn, mail og telefon. Freelancere ser kun egne shows og aldrig honorar. Sletning kan ske manuelt, men der er ingen automatisk frist. The Bank Live er dataansvarlig og skal have databehandleraftaler med hosting- og mailleverandør. For interviewet spurgte vi kunden, men vi burde have fået accept skriftligt og på forhånd og beskrevet det i metoden.

---

# Tværgående uoverensstemmelser at have styr på

| Sted A | Sted B | Kort forklaring |
|---|---|---|
| 6.1: holdafklaring 1 uge til 10 dage | Bilag 8, 12 og 17: 1 uge til 3 måneder | 10 dage er det konkrete eksempel (00:59:31). "Tre måneder" er sagt som yderpunkt (00:58:34) |
| Kapitel 1: 30 timer pr. fuld runde | 6.1: 30 timer om måneden | Hænger sammen: 10 timer × 3 uger. Men runder kører ikke hver måned (01:09:26), så "om måneden" er for højt som gennemsnit |
| 5.1.3: tavshed = ja bevares (står i kundens mailskabelon, Bilag 2, 01:32:55) | TOWS W3 + T4: ikke planlægge ud fra antagelser | Strategien blev ændret efter midtvejsmødet. Systemet skelner nu mellem "ja" og "antaget ja" |
| 6.1: agentgodkendelse er spild | 5.3: den kan ikke afskaffes | Nødvendig, men ikke værdiskabende. Brug den betegnelse konsekvent |
| 3.6 henviser til Bilag 23 for promptlog | Filen hedder Bilag 24 | Nummereringen er forskudt |
| 9.4: kodebasen er privat | Opgaven kræver link og adgang | Kontroller, at bedømmerne har adgang |
| 9.5: ca. 400 tests i 28 filer | Koden: 28 testfiler | Passer. Opgavelisten i spec 006 siger 402/402. Den manuelle test af frontenden er kun kort noteret i 9.5 og opgavelisterne |
| Litteraturlisten | "Forlag/undervisningsmateriale" ved Thomsen, sidetal i Kræmmergaards årstal | Pladsholder og formfejl. Indrøm dem kort |
| 3.3.4 | "… overflødige, som derefter blev" | Sætningen mangler et ord. Meningen er *overflødige aktiviteter* |

# Hvad censor vil rose

Få det frem selv, hvis samtalen giver plads:

- Modellerne bygger på hinanden: SIPOC → BPMN → waste → 5 Whys → gap → krav → TO-BE → kode.
- I siger selv, at IT er nødvendigt, men ikke tilstrækkeligt.
- Tavshed som ja blev bevaret efter kundens ønske, selv om I først ville ændre det. Det er brugerinddragelse.
- Korrekthed har veto over effektivitet. Det er en tydelig prioritering med en god begrundelse.
- Test mod en rigtig PostgreSQL i stedet for mocks.
- Svagheder er åbent beskrevet i 3.7, 8.1, 9.5 og 9.6.

# Usikkerheder i dette kort

- Listen i spørgsmål 7 er en rekonstruktion og ikke gruppens egen.
- Jeg har ikke startet systemet eller kørt tests. Alt om koden er læst på `main`.
- Hvordan AI faktisk blev brugt til Bilag 17 og 18, ved kun gruppen.
- Optællingen 5 af 12 i spørgsmål 11 er lavet ud fra koordinatorens lane i Bilag 11.
