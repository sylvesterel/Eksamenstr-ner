# 01 – Rapporten set gennem Forretningsdesign & analytics

**Vejleder i faget:** Kirsten Grønborg. **Grundlag:** den afleverede rapport (71 sider), bilagene, opgavebeskrivelsen og pensum. Intet her handler om demo-branchen `forsvar-systemone-api`.

**Sådan læses henvisningerne**
- "Rapport 6.1" = afsnit i rapporten. "Bilag 10" = filen i bilagsmappen. Tider (00:58:34) er i Bilag 2, hvis intet andet står.
- "FDA 3, slide 5" = slide-PDF'en, der begynder med "3." osv. Bøger henvises med bogens egne sidetal.
- **(ud over pensum)** = almen faglig viden, som jeg ikke har fundet i jeres materiale.
- **(rekonstruktion)** = udledt af mig ud fra jeres tal. Skal afstemmes i gruppen, før du siger det til eksamen.

---

## 0. Overblik på to minutter

**Sagen:** The Bank Live (agentur, ca. 12 personer, ca. 40 artister, ca. 800 koncerter om året) sender tourplaner ud til ca. 500 freelancere. En runde tager ca. tre uger. Koordinatoren trækker CSV fra SystemOne, retter i Excel, printer, får agentens godkendelse på papir, laver PDF, spørger produktionen hvem der er på holdet, og sender mail.

**Jeres hovedpointe:** Problemet er *ventetid og forkert placeret ansvar*, ikke arbejdsmængde. Koordinatoren har ansvaret for udsendelsen, men produktionen har viden om holdene. IT er derfor "nødvendig, men ikke tilstrækkelig" (Rapport 10).

**Den røde tråd (BPM's fire trin):**

| Trin | Metode | Hvad den gav videre |
|---|---|---|
| 1 Scoping | BMC → SWOT → prioriteringsmatrix → TOWS, SIPOC | Hvad må ikke gå tabt (menneskelig kontakt), fire strategiske hovedgreb, procesoverblik |
| 2 AS-IS | BPMN AS-IS (+ brugerrejse) | 22 aktiviteter, to smertepunkter |
| 3 Analyse og redesign | Waste → 5 Whys → digital modenhed → gap → BPMN TO-BE | 4 værdiskabende trin, tre rodårsager, mål om generation 2, 12 aktiviteter |
| 4 Implementering | The Back Office | App, som ikke er sat i drift |

**Tal du skal kunne i søvne**

| Tal | Hvad | Kontrolleret? |
|---|---|---|
| 22 → 12 | Aktiviteter AS-IS → TO-BE | Ja, talt i Bilag 10 og 11 |
| 45 % | (22 − 12) / 22 = 45,5 % | Ja. **Jeres eget krav var 50 %** |
| 17 af 22 (77 %) | Koordinatorens aktiviteter | Ja |
| 14 | Aktiviteter på hurtigste vej i AS-IS | Ja |
| 7 | Aktiviteter på hurtigste vej i TO-BE | Min optælling, står ikke i rapporten |
| 4 / 9 / 9 | Værdiskabende / nødvendige / spild | Summen passer, men **fordelingen er ikke vist i noget bilag** |
| 11 → 4 | TOWS-strategier → hovedgreb | Ja |
| 5 min – 5 dage | Agentens godkendelse | Ja (01:02:48–01:03:09) |
| 1 uge – 3 måneder | Holdafklaring | Kilden og bilagene. **Rapport 6.1 skriver 1 uge – 10 dage** |
| ca. 10 timer/uge | Koordinator + praktikant i en *aktiv* uge, ca. 30 timer pr. runde | Ja, men kundens eget skøn |

**De fem vigtigste ting at være klar på:** (1) 45 % mod kravet på 50 %, (2) AI-tekst efterladt i Bilag 17, (3) "alle syv af Ohnos spildtyper" fremgår ikke af Bilag 8, som rapporten henviser til, (4) Figur 4 viser en aktivitet, som ikke findes i Bilag 10, (5) 10 dage mod 3 måneder. Se "Røde flag" til sidst.

---

## 1. Opgavens krav – og om I opfylder dem

| Krav i opgavebeskrivelsen | Jeres svar | Vurdering |
|---|---|---|
| Mindst to af tre emneområder i FDA, begrundet i metodeafsnittet | Forretningsprocesser og optimering (primært) + forretningsudvikling og innovation. Forretningsanalyse fravalgt (Rapport 3.3.1) | Opfyldt |
| Område 1, *eksempel*: nuværende + forslag til fremtidig forretningsmodel, SWOT/TOWS og omverdensanalyse | BMC AS-IS, SWOT/TOWS. Fremtidig model er ét afsnit (7.4). Ingen omverdensanalyse | Delvist. Det er et eksempel, ikke et krav, men det er den svageste flanke |
| Område 2, *eksempel*: SIPOC + BPMN og fremtidig IT-understøttet proces med hensyn til modenhed og capabilities | SIPOC, BPMN AS-IS/TO-BE, waste, 5 Whys, modenhed, gap. Ikke capabilities | Stærkt opfyldt |
| Mindst to målgrupper | Intern (koordinator, agent, produktion) og ekstern (freelancere) | Opfyldt i løsningen. Brugerrejsen dækker kun koordinatoren |
| Højst 30 normalsider à 2.400 anslag | 71.721 / 2.400 = 29,9 | Opfyldt |
| Nummererede illustrationer, fortløbende bilag, Harvard, væsentlige prompts | Figur 1–5, bilag 1–26, Harvard, promptlog | Delvist. Bilagsnumre passer ikke overalt, se Røde flag |

---

## 2. Rapporten kapitel for kapitel

**Kap. 1 Indledning.** The Bank som modsætning til Sony, Warner og Universal: konkurrerer på menneskelig kontakt. Tourplanprocessen koster ca. 30 arbejdstimer over ca. tre uger pr. fuld runde.

**Kap. 2 Problemformulering.** Hvordan kan availability- og tourplanprocessen, fra bekræftet koncert til udsendt og godkendt tourplan, optimeres med en selvstændig IT-løsning med data fra SystemOne, uden at den menneskelige kontakt går tabt? Fem underspørgsmål: (1) nuværende proces og waste, (2) fremtidig proces, (3) touchpoints og pains for to målgrupper, (4) produktionsklar app, (5) hvordan løsningen adresserer pains og waste. Afgrænset til The Bank Live inkl. Production.

**Kap. 3 Metode.** BPM's fire trin er rød tråd. Data: ét semistruktureret interview (1 t 43 min), whiteboardtegning, dokumenter, midtvejsmøde og et gruppemedlems erfaring fra virksomheden. FDA-metoder valgt med MoSCoW. Kvalitativt, fortolkende ståsted. Rapporten erkender selv: én informant, én afdeling, ingen interviews med produktion, agenter eller freelancere (3.2, 3.7).

**Kap. 4 Organisation og strategi.** Artisten er kunden, arrangøren er key partner, "klassisk agentmodel". Gratis rådgivning ligger i Cost Structure. SWOT på tre temaer og TOWS med 11 strategier, samlet i fire hovedgreb:
1. Bevar den nære kontakt, og automatisér kun hvor det ikke koster relationen.
2. SystemOne er eneste datakilde. CSV nu, API senere.
3. Afstemning af hold flyttes til produktionen.
4. Freelancere svarer via link, og runden har et fast stop.

**Kap. 5 Nuværende situation.** Systemlandskab, valg af proces (tre præsenteret, to valgt), SIPOC, BPMN AS-IS med to smertepunkter (agentens godkendelse, afstemning af hold), brugerrejse for koordinatoren, digital modenhed mellem generation 1 og 2.

**Kap. 6 Problemanalyse.** Waste (4/9/9), 5 Whys (tre kæder), gap (processer, data, teknologi, mennesker). Konklusion: data og teknologi kan i høj grad lukkes med IT, mens processer og mennesker også kræver aftaler.

**Kap. 7 Fremtid.** Generation 2 *for processen* inden for seks måneder. To krav: 50 % færre trin, og processen må ikke gå i stå. Ugentlig mandagsrunde for alle artister. Tre kvalitetsattributter: effektivitet, korrekthed (har veto), gennemsigtighed. Forretningsmodellen ændres ikke. Resultat 22 → 12 = 45 %.

**Kap. 8–9.** Arkitektur og udvikling, dækkes i de andre kort.

**Kap. 10 Diskussion.** Alternativer: vente på API, flytte ansvaret uden IT, SystemOnes egen segmentering. Ingen løser både det tekniske og det organisatoriske. Dobbeltrettelser består, til et API kommer.

**Kap. 11 Konklusion.** Problemet er primært organisatorisk. Effekten forudsætter, at The Bank Live flytter ansvaret. "Produktionsklar" med fire mangler: hosting, mailserver, Entra ID-login og sikkerhedsgennemgang.

**Kap. 12 Perspektivering.** API-integration, afprøvning med medarbejdere, mulig relevans for resten af The Bank.

---

## 3. MoSCoW – valg af metoder (Rapport 3.3.2, Bilag 04)

**Hvad er det?** Prioritering i fire grupper: Must, Should, Could, Won't (denne gang). Normalt brugt til krav. I bruger den på *analysemetoder*, hvilket er en lovlig, men utraditionel brug. Findes i pensum under Systemudvikling (lektion 3, kravstilling), ikke i FDA-materialet.

**Indhold**

| Must | Should | Could | Won't |
|---|---|---|---|
| BMC, SWOT/TOWS, BPMN, Root Cause Analysis, SIPOC, Digital Modenhed, Gap Analysis | *(tom)* | *(tom)* | Business Model Patterns, Value Stream Analysis, Industri 4.0, Business Operating Model, Business Model Environment, Value Proposition Canvas, Capability Mapping |

**Konklusion i rapporten:** Metoderne blev vurderet ud fra opgavens formål. Uenigheden om VPC mod digital modenhed blev afgjort af, at koordinatoren var mest interesseret i modenhed (00:22:09–00:22:38).

**Faglig vurdering**
- Styrke: et synligt, fælles fravalg, som giver dig et klart svar på "hvorfor ikke X?".
- Svaghed: Should og Could er tomme. Reelt er det en ja/nej-liste, og så forsvinder pointen med at gradere.
- Der står ingen kriterier på tavlen. De findes kun i rapportteksten.
- Waste, prioriteringsmatrix, BMC TO-BE og forretningsanalyse står ikke på tavlen, selvom de er valgt eller fravalgt i teksten.

**Ærligt forsvar:** "Vi brugte MoSCoW til at tvinge en beslutning igennem i gruppen. Med kort tid var det reelle spørgsmål, om metoden skulle med eller ej. Skulle vi gøre det igen, ville vi skrive kriterierne på og bruge Should til fx Business Model Environment."

**Pas på:** Tavlen gav valget af metoder, ikke rækkefølgen. Rækkefølgen kom fra BPM's fire trin (Rapport 3.1).

---

## 4. Business Model Canvas AS-IS (Rapport 4.2, Bilag 05)

**Hvad er det?** Et billede på én side af, hvordan en organisation skaber, leverer og fanger værdi (FDA 1, slide 9), i ni byggeklodser. **Hvornår?** Når man skal forstå forretningen, før man ændrer en proces. **Sådan:** kundesegment og værditilbud først, derefter kanaler, relationer, indtægter, ressourcer, aktiviteter, partnere og omkostninger. Mange post-its, som ryddes ned til 2-3 pr. felt (FDA 1).

**Indhold (27.11.2026, v1.1)**

| Felt | Indhold |
|---|---|
| Key Partners | Festivaler i hele DK · Spillesteder i hele DK · Virksomheder med forespørgsler · Gensidig pitch og forhandling |
| Key Activities | Planlægning, forhandling og administration · Gratis rådgivning som ekstra service |
| Key Resources | Agenter, produktions- og marketingfolk · Netværk og partnerskaber |
| Value Propositions | Formidling og forhandling af koncerter · Planlægning af festivaler og turnéer · **Koordinering af showdage, musikere og crew** · Marketing for artisten · Gratis rådgivning og coaching (ekstern konsulent koster ekstra) |
| Customer Relationships | Personlig og menneskelig kontakt · Dialog frem for kontrakter · Langvarigt samarbejde bygget på tillid |
| Channels | Word-of-mouth via kunder og partnere · Opsøgende kontakt til artister · Levering via mail, telefon og SystemOne |
| Customer Segments | Artister |
| Cost Structure | Medarbejderomkostninger · Husleje, software og redskaber · Forplejning og frynsegoder · Gratis rådgivning (salgstaktik) |
| Revenue Streams | Provision 15-20 % af artistens honorar · Artisten betaler, ikke partnerne |

**Jeres konklusioner:** Artisten er kunden, for artisten vælger The Bank Live og betaler reelt provisionen. Arrangøren er key partner. Gratis rådgivning giver ingen direkte indtægt, men gør artisten mere attraktiv.

**Hvad er korrekt?**
- Alle ni felter er udfyldt, og modellen er tydeligt AS-IS, som Strategyzers tjekliste kræver.
- Modellen hænger sammen: segment (artist) → værditilbud → provision.
- Diskussionen "arrangør eller artist?" er jeres stærkeste BMC-pointe, fordi modellen blev brugt til at *afgøre* noget.

**Hvad er upræcist eller mangler?**

| Punkt | Hvorfor | Hvad du kan sige |
|---|---|---|
| "Gensidig pitch og forhandling" står under partnere | Feltet beskriver *netværket af leverandører og partnere* (Business Model Generation s. 38). Det er en aktivitet | "Den hører til i Key Activities" |
| SystemOne mangler som ressource og som partner | I kalder selv systemet fundamentet, og T1 i SWOT er afhængigheden af det | "Vigtigste rettelse. SystemOne er både nøgleressource og leverandør" |
| Freelancere/underleverandører mangler | Uden dem ingen showdag | "Bør stå som key partners" |
| Værditilbud er formuleret som ydelser | Et værditilbud er den samling af fordele, der løser kundens problem (samme bog s. 22) | "En VPC ville have hjulpet os her" |
| Kun ét segment | Man kan argumentere for et tosidet marked (artister og arrangører) | "Vi valgte den part, der betaler og vælger. Arrangøren skal også have værdi, men betaler os ikke" |
| 15-20 % provision | Tallet står kun i Bilag 5 og er ikke fundet i interviewet. Rapporten skriver ingen kilde | "Det burde have haft en kilde eller stå som en antagelse. Konklusionen om, at artisten betaler, hænger ikke på det præcise tal." Afstem i gruppen, hvor tallet kommer fra |

**Selvmodsigelse:** Rapport 7.4 siger, at tourplanprocessen "ikke indgår direkte" i modellen. Men "Koordinering af showdage, musikere og crew" står som værditilbud. Samme afsnit siger dog også, at processen "kan ses som en underproces" af værditilbuddet eller nøgleaktiviteterne. **Forsvar:** "Formuleringen er upræcis. Den rigtige læsning er rapportens egen: en underproces. TO-BE ændrer *hvordan* vi leverer, ikke *hvad* eller hvordan der tjenes penge. Derfor ændres modellen ikke, men Key Resources ville få The Back Office tilføjet."

**Styrker:** overblik, fælles sprog. **Svagheder:** statisk, siger intet om konkurrenter, omverden eller processer. **Leder videre til:** den interne del af SWOT (FDA 3, slide 6).

---

## 5. SWOT (Rapport 4.3, Bilag 06)

**Hvad er det?** En situationsanalyse. Styrker og svagheder er *interne og kontrollerbare*. Muligheder og trusler er *eksterne og ikke-kontrollerbare* (FDA 3, slide 4; Moderne markedsføring s. 260-261). **Regler fra undervisningen:**
- Situationen LIGE NU, baseret på fakta. En mulighed er en positiv tendens i omverdenen, ikke en idé til noget man kunne gøre (FDA 3, slide 5).
- Input til S/W kommer fra BMC (slide 6). Input til O/T kommer fra omverdensanalyse, fx PESTEL og Porter (slide 7).
- Styrker er relative til konkurrenterne og skal skabe værdi for kunden (Moderne markedsføring s. 263, 265-266).
- Samme forhold må ikke stå både internt og eksternt (s. 262, 266).

**Indhold**

| | Punkter |
|---|---|
| **S** | S1 Relationer og bevidst anden strategi end de store · S2 SystemOne samler booking, produktion, kontrakter, fakturering og adresser · S3 Handler hurtigt (ekstrakoncert i salg på ca. to dage) · S4 Meget salgsdata, vil være mere datadrevne · S5 Allerede digitale flere steder (underskrift, artistside) |
| **W** | W1 Tourplaner meget manuelle, ca. 10 timer/uge når en runde kører · W2 Ansvaret ligger ikke, hvor viden er · W3 Ingen fast måde at tjekke availability, tavshed = kan · W4 For mange gateways, kan stå stille en uge til tre måneder · W5 Bookere bruger SystemOne på tre måder · W6 Mange værktøjer, der ikke taler sammen · W7 Papir (ca. 800 kontrakter, ca. 600 makuleres) · W8 Tung mailkultur, 100-130 mails/dag, koordinatoren uundværlig |
| **O** | O1 De store har skåret 10-20 %, mellemstore artister kigger mod The Bank Live · O3 SystemOne har ikke API i dag, måske i 2027 · O6 Konkurrenten United taster samme data flere gange |
| **T** | T1 Ejer ikke SystemOne · T2 Intet bundet med artister · T3 Artisten bestemmer · T4 Freelancere under usikre vilkår, fejl skader omdømmet · T5 GDPR · T6 Branchen bygger på relationer · T8 SystemOne kan ikke segmentere synlighed |

**Jeres konklusion:** De samme forhold er styrke og svaghed: SystemOne samler data, men giver leverandørafhængighed. Manuelle processer er indført for at kompensere og er selv blevet en svaghed.

**Er den korrekt?** Den interne del er god: konkret, belagt med interview, delt i tre temaer. Den eksterne del er svagere.

| Punkt | Problem | Forsvar |
|---|---|---|
| O3 (API) | Formuleret som en mangel, og den handler om fremtiden. Undervisningen siger "LIGE NU" | Lærebogen tillader "både aktuelle og ventede forhold i planlægningsperioden" (s. 261). Leverandørens roadmap er en ekstern, dokumenteret plan (Bilag 25). Bedre ordlyd: "Leverandøren planlægger API i 2027" |
| O6 (United) | En konkurrents svaghed er ikke en tendens i omverdenen | Bruges til at vise, at dobbeltindtastning er et brancheproblem. Hører bedre hjemme som en relativ styrke (S2) |
| Mangler: SystemOne har selv availability på sin plan (Bilag 25) | Leverandøren vil lave en funktion, hvor man kan se, hvem der er ledig, og hvor folk kan bekræfte eller afvise. Det står ikke i SWOT'en | "Det burde have været med. Det er en mulighed for The Bank Live, men en trussel mod vores løsnings levetid. Der er ingen dato på" |
| T8 (segmentering) | Mærkes internt hver dag, ligner en svaghed | The Bank Live kan ikke selv ændre den, og det er netop testen for ekstern |
| T2, T3 | Faste vilkår frem for hændelser | Stadig ikke-kontrollerbare. Ved artistafgang er konsekvensen reel |
| Ingen omverdensanalyse | O/T bygger på én informant | Rapporten siger det selv (4.3.1). "PESTEL eller Business Model Environment ville have styrket O og T mest" |

**Andre ting:**
- Numrene O2, O4, O5 og T7 mangler. Punkter er slettet uden ny nummerering. Harmløst, men kan blive bemærket.
- Rapport 4.3.3 nævner "ønsket om optimering, SystemOne og agilitet" som største styrker. Ønsket om optimering står ikke som styrke i bilaget, og S1 (relationerne, jeres vigtigste strategiske argument) nævnes ikke.

---

## 6. Prioriteringsmatricer (Rapport 4.3.5, Bilag 06.1)

**Hvad er det?** SWOT rangordner ikke. Derfor vægtes punkterne i to typer matricer (FDA 3, slide 8-9; Moderne markedsføring s. 266-268):
- **Internt:** vigtighed × præstation.
- **Eksternt:** sandsynlighed × konsekvens, én for muligheder og én for trusler.

**Indhold.** Bilag 06.1 viser selve skabelonerne med symboler. Placeringen aflæses af symbolerne på sedlerne i Bilag 06.

| Matrix | Felt | Punkter |
|---|---|---|
| Internt | Svaghed + stor vigtighed = klart indsatsområde | W1, W2, W3, W4, W5, W7 |
| | Svaghed + lille vigtighed = ikke høj prioritering | W6, W8 |
| | Styrke + stor vigtighed = fortsæt det gode arbejde | S1-S5 |
| | Styrke + lille vigtighed = mulig besparelse ("overkilling") | ingen |
| Muligheder | Stor sandsynlighed, meget attraktiv | O1 |
| | Lille sandsynlighed, meget attraktiv | O3 |
| | Lille sandsynlighed, mindre attraktiv | O6 |
| | Stor sandsynlighed, mindre attraktiv | ingen |
| Trusler | Stor sandsynlighed, meget alvorlig | T3, T4 |
| | Lille sandsynlighed, meget alvorlig | T1, T2, T6 |
| | Stor sandsynlighed, mindre alvorlig | T8 |
| | Lille sandsynlighed, mindre alvorlig | T5 |

**Faglig vurdering**
- Korrekt valg af matricer og korrekte akser.
- 11 af 13 interne punkter er "vigtige". Så prioriterer matricen ikke meget.
- **W6** (værktøjer taler ikke sammen) er nedprioriteret, men bruges i TOWS (W1+W6+O3) og er et hovedgap i Bilag 17.
- **W8** (uundværlig koordinator) er nedprioriteret, men bliver rodårsag nr. 3 i 5 Whys.
- **O6** er lavest prioriteret, men bruges i TOWS (S2+O6).
- **T1:** afhængigheden af leverandøren er et faktum. Sandsynligheden må gælde, at den *rammer* (prisstigning, lukning, ændret roadmap).
- Vigtighed skal ifølge bogen vurderes med *kundernes* øjne (s. 267). Bilaget siger ikke, hvis øjne I brugte.
- Ingen skriftlige begrundelser.

**Forsvar:** "Matricen er et øjebliksbillede tidligt i forløbet. Først BPMN og 5 Whys viste, hvor alvorlige W6 og W8 var. Den rigtige arbejdsgang havde været at gå tilbage og opdatere den."

---

## 7. TOWS (Rapport 4.3.5, Bilag 07)

**Hvad er det?** Et strategiværktøj, der gør SWOT operationel ved at parre internt med eksternt. Undervisningen kalder det overgangen fra AS-IS til TO-BE: "så har I jeres argumenter på plads" (FDA 3, slide 14-16). **Sådan:** udvælg de 2-3 vigtigste punkter pr. felt med matricerne, par dem, og skriv anbefalinger.

**Indhold: 11 strategier**

| Felt | Par | Strategi |
|---|---|---|
| **SO** maxi/maxi | S1+O1 | Tæt kontakt er grundlaget for designet |
| | S2+O3 | CSV nu, API senere |
| | S2+O6 | SystemOne som samme datakilde, aldrig genindtastning |
| **WO** mini/maxi | W1+W6+O3 | Hvis API kommer i 2027, hentes data automatisk. Indtil da gælder W1+T1 |
| **ST** maxi/mini | S2+T4 | SystemOne er eneste kilde, aldrig forældede datoer |
| | S1+T6 | Brug kendskabet til relationerne til at afgøre, hvilke kontaktpunkter der må automatiseres |
| **WT** mini/mini | W5+T4 | Faste regler for indtastning |
| | W1+T1 | Standardisér og dokumentér det manuelle flow |
| | W4+T3 | Fast stop for runden: det afklarede sendes ud, produktionen orienterer de hold, der ikke er klar |
| | W2+T3 | Afstemning flyttes til produktionen, administrationen beholder datoer og honorarer |
| | W3+T4 | Fast availability-status, freelancere accepterer eller afviser, så de ikke planlægges ud fra antagelser. (Linket står ikke i bilaget. Det kommer først i rapporten) |

**Vær ekstra klar her:** strategisedlerne i Bilag 07 bærer dit navn, så spørgsmålet kan lande hos dig.

**Hvad er korrekt?** Alle strategier har sporbare koder, alle fire felter er brugt, og de fire hovedgreb kan genfindes i TO-BE. Det er præcis den bro, undervisningen beder om.

**Hvad er svagt?**
- Bilaget gengiver *alle* SWOT-punkter, ikke de 2-3 udvalgte pr. felt. Udvælgelsen ses derfor ikke.
- Ubrugte punkter: S3, S4, S5, W7, W8, T2, T5, T8.
- Fem af elleve ligger i WT: en forsvarspræget strategi. WO har kun én og er næsten en gentagelse af S2+O3.
- Flere er designkrav snarere end forretningsstrategier. Forsvar: "Vi brugte TOWS på procesniveau, ikke koncernniveau."
- **W3+T4 vil væk fra antagelser, men TO-BE beholder "tavshed = ja".** Forsvar: "Vi antog først, at reglen skulle væk, men på midtvejsmødet ville kunden beholde den (Rapport 5.1.3). Forskellen er, at antagelsen nu har en frist, et link og en synlig status."

---

## 8. SIPOC (Rapport 5.2.2, Bilag 08)

**Hvad er det?** Et proceskort på højt niveau: Suppliers, Inputs, Process, Outputs, Customers. **Sådan (FDA 7, slide 11):** afgræns processen → outputs → kunder → 5-7 procestrin → inputs → leverandører → validér. Skabelonen farver trin grøn (værdi), gul (nødvendig) og rød (spild) og har feltet "Identify Waste Output".

**Indhold**

| Felt | Indhold |
|---|---|
| Suppliers | Agent (booker) · SystemOne · Produktionsansvarlig · Outlook (mailtråde med opdaterede tider, scener m.m.) |
| Inputs | CSV-data fra SystemOne · Showdata i SystemOne · Modtagerliste fra produktionsansvarlig · Rettelser fra agent (print og Outlook) |
| Outputs | Færdig tourplan (PDF) · Overblik over hvilke musikere der kan · Korrekte, afstemte data i SystemOne (skjult output) |
| Customers | Artisten · Artistens musikere og crew · Artistens samarbejdspartnere |

| # | Procestrin | Farve |
|---|---|---|
| 1 | Koordinator gennemgår shows og retter showdata | Værdi |
| 2 | Trækker CSV, kopierer til Excel-skabelon, renser | Spild |
| 3 | Agent gennemgår print, retter og godkender | Nødvendig |
| 4 | Koordinator afstemmer rettelser i SystemOne | Nødvendig |
| 5 | Nyt udtræk, retter igen, eksporterer PDF med og uden honorar | Spild |
| 6 | Afstemmer modtagere med produktionsansvarlig | Nødvendig |
| 7 | Sender tourplan via SystemOne og gør shows synlige | Værdi |

Altså 2 værdi, 2 spild, 3 nødvendige.

**Hvad er korrekt?** Syv trin ligger inden for de anbefalede 5-7. Farverne og waste-sedlerne ved Outputs følger undervisningens skabelon, så placeringen er rigtig. "Skjult output" er en god iagttagelse.

**Hvad er forkert eller uklart?**
- **Rapport 5.2.2 skriver "to af de tre leverandører er interne". Bilaget har fire.** To er mennesker i huset (agent, produktion), to er systemer (SystemOne, Outlook). Sig: "Der skulle stå to af fire."
- Outlook er en kanal snarere end en leverandør. Leverandøren er den, der skriver mailen.
- Kunderne kaldes "underleverandører" på plakaten. I processen er de kunder, i forretningen leverer de arbejde. Begge dele er sandt, men det skal forklares.
- Produktionen er leverandør, men også intern kunde (skal bruge afstemte data).
- Validering med interessenter (trin 7) er ikke nævnt for SIPOC, kun for BPMN.

**Leder videre til:** BPMN, som viser rækkefølge, valg og hvem der gør hvad. SIPOC kan ikke vise loops eller ventetid.

---

## 9. BPM – rammen om det hele (Rapport 3.1)

**Hvad er det?** BPM er en ledelsesdisciplin for løbende procesforbedring (FDA 5, slide 4). BPMN er *tegnesproget*. Forveksl dem ikke.

| Trin (FDA 5, slide 9-14) | Undervisningen siger | Det gjorde I |
|---|---|---|
| 1 Scoping og planlægning | Formål, mandat, overblik over processer/forretningsmodel, validér valget med procesejer, afdæk interessenter | Afklaringsmøde, tre processer, valg med vejleder, BMC, SWOT/TOWS, SIPOC |
| 2 AS-IS | Kortlæg på workshop. Interview og observation kan også bruges. Gerne tidsforbrug | Interview + whiteboard + BPMN, gennemgået på midtvejsmøde |
| 3 Analyse og (re)design | Spild, root cause, nye mål, værdi for kunden, digitalisering | Waste, 5 Whys, modenhed, gap, TO-BE |
| 4 Implementering | Governance med roller og procesejerskab, læring og forandringsledelse, løbende forbedring | App udviklet. **Ikke sat i drift** |

**Kritik og forsvar**
- **Trin 4 er i pensum organisatorisk.** I har udviklet et system, ikke implementeret en proces. Sig: "Vi har bygget grundlaget for trin 4. Selve implementeringen kræver ansvarsaftale, oplæring og en procesejer. Det er The Bank Lives beslutning."
- Hvem er **procesejer**? Rapport 4.4 peger på problemet, men udpeger ingen. Godt svar: "Vi ville foreslå produktionschefen for holdafstemning og koordinatoren for runden." (mit forslag, afstem i gruppen)
- Ingen workshop med alle roller. Undervisningen anbefaler det, men accepterer interview.
- RACI er nævnt i modelleringsreglerne (FDA 5, slide 31-32). En RACI ville have vist ansvarsproblemet på én side.

---

## 10. BPMN AS-IS (Rapport 5.2.2, Bilag 10)

**Hvad er det?** Standardnotation for forretningsprocesser, som både forretning og IT kan læse (FDA 5, slide 18). **Byggeklodser:** pool/lane (hvem), aktivitet, gateway, event, sequence flow (inde i en pool), message flow (mellem pools), data.

### Alle 22 aktiviteter (min optælling)

| Lane | Aktiviteter |
|---|---|
| **Koordinator (17)** | 1 Gennemgå shows i SystemOne · 2 Ret shows i SystemOne · 3 Efterspørg og klargør dataeksport · 4 Generér CSV-fil · 5 Åbn CSV-fil i Excel · 6 Kopier data til Excel-skabelon · 7 Ret fejl i SystemOne · 8 Ret fejl i Excel-ark · 9 Print tourplan · 10 Overlevér tourplan til agent · 11 Ret både SystemOne og Excel-ark · 12 Eksportér til PDF med og uden honorar · 13 Upload PDF'er til SystemOne · 14 Forespørg hold hos produktionsansvarlig · 15 Opret mail og tilføj afklarede modtagere · 16 Send mail med tourplan · 17 Gør shows synlige i SystemOne |
| **Agent (3)** | Gennemgå tourplan · Skriv rettelser på udprintet tourplan · Overlevér rettet tourplan til "koordinater" (tastefejl) |
| **Produktionsansvarlig (2)** | Håndter uafklaret hold [subproces] · Find afløser [subproces] |

**Gateways:** Er showdata korrekte? · Har artisten modtaget alle shows? · Er tourplan formateret korrekt? · Er fejlen sket i SystemOne? · ⚡ Er tourplan godkendt? (Ja / Ja, med små rettelser / Nej) · ⚡ Er holdet afklaret? · eventbaseret gateway (Svar modtaget / Svarfrist udløbet) · Er der meldt forhindringer?
**Start:** Behov for opdateret tourplan. **Slut:** Ingen ændringer at sende · Tourplan på pause · Datoer bekræftet · Hold bekræftet.
**Ekstern pool:** Artistholdet, med to message flows: tourplaner (PDF) ud, svar på datoer ind.

**Hurtigste vej = 14 aktiviteter:** 1, 3, 4, 5, 6, 9, 10, agentens gennemgang, 12, 13, 14, 15, 16, 17. Rapportens tal passer.

### Notationen, punkt for punkt (Silver = *BPMN Method and Style*)

| Element | Vurdering | Belæg |
|---|---|---|
| Sequence flow kun inde i poolen, message flow mellem pools | Korrekt | Silver s. 46 |
| Artistholdet som tom (black-box) pool med navn | Korrekt | Silver s. 46 |
| Gateways som spørgsmål med ja/nej på grenene | Korrekt | Silver s. 40 |
| Aktiviteter som verbum + navneord | Korrekt | Silver s. 34 |
| User task på print og overlevering | **Korrekt.** Manual task bør kun bruges i eksekverbare processer. I andre modeller bruges user task til alt, mennesker gør | Silver s. 34 |
| Opgaver uden ikon (agentens to) | Lovligt (abstract task), men inkonsekvent | Silver s. 34 |
| ⚡ ved smertepunkter | Ikke BPMN, men **det er undervisningens egen markering af problemer** | FDA 5, slide 34; FDA 7, slide 25 |
| "Generér CSV-fil" som service task | **Fejl.** Klikker et menneske på en knap, og resten er automatisk, er det en user task | Silver s. 34 |
| Processens pool hedder "The Bank Live" | Meget udbredt, men Silver fraråder det. Han vil have processens navn | Silver s. 47 |
| "Er holdet afklaret?" uden aktivitet foran | **Svaghed.** En gateway træffer ikke en beslutning, den tester kun et resultat. Der mangler en aktivitet, hvor holdet afstemmes. Samme problem ved "Har artisten modtaget alle shows?" | Silver s. 40 |
| "SystemOne DB" som data store | Acceptabelt i praksis. Strengt taget er en data store en enhed af data, ikke hele systemet | Silver s. 49-50 |
| Eventbaseret gateway fulgt af besked og timer | Korrekt | (ud over pensum: BPMN-standardens regel. Slides viser kun symbolet) |
| "Tourplan på pause" som slutevent | Diskutabelt. Sagen er ikke slut, den venter | Egen vurdering |

### Figur 4 passer ikke med Bilag 10
Figur 4 i rapporten (s. 22) kaldes et "udsnit af BPMN AS-IS, jf. Bilag 10" og viser en subproces **"Afstem hold" (+)** lige før "Er holdet afklaret?". **Den subproces findes ikke i Bilag 10**, hvor pilen går direkte fra "Forespørg hold" til gatewayen. Figuren stammer altså fra en anden version. Med den ville tallet være 23 aktiviteter, og reduktionen (23−12)/23 = 48 %.
**Forsvar:** "Figuren er fra en anden version end bilaget. Fagligt er figuren faktisk den bedste, for gatewayen har brug for en aktivitet foran sig. Bilag 10 er det, vi har talt på."

### Andre indholdsmæssige punkter
- Kunden ønskede på midtvejsmødet, at holdet også kunne være **delvist afklaret** (Bilag 3, 00:12:33), og gruppen sagde ja til at tilføje det. Det er ikke i Bilag 10.
- "Svarfrist udløbet" viser en frist. Interviewet beskriver mere en uformel "hvis vi ikke hører noget" (01:32:55). AS-IS er dermed lidt pænere end virkeligheden.
- "BPMN AS-IS blev godkendt" (Rapport 3.2) var mundtligt og uformelt. Sig "gennemgået og bekræftet af koordinatoren".
- Praktikanten, som laver halvdelen af timerne, ses ikke.
- Undervisningen anbefaler procenter på gateways (FDA 5, slide 35). De mangler, så vi ved ikke, *hvor ofte* processen går i ring.

---

## 11. Waste / spildanalyse (Rapport 6.1, Bilag 08 og 10)

**Hvad er det?** Spild (muda) er aktiviteter, der bruger ressourcer uden værdi for kunden. Tre klasser: **værdiskabende (VA)**, **nødvendig, men ikke værdiskabende (NNVA)** = type 1 muda, som skal reduceres, og **spild (NVA)** = type 2 muda, som skal fjernes (The Lean Toolbox s. 20).

**Ohnos syv: "TIM WOOD"** (The Lean Toolbox s. 21): Transport, Inventory, Motion, Waiting, Overproduction, Over-processing, Defects.
**Nye spildtyper** i samme bog (s. 24-26), bl.a.: uudnyttet menneskeligt potentiale, overdreven information og kommunikation, spildt tid, uegnede systemer, tabt viden.

**Sedlerne i Bilag 08 mod Ohno**

| Seddel | Indhold | Ohno? |
|---|---|---|
| Waiting | Godkendelse 5 min → 5 dage · hold 1 uge → 3 måneder · rette-runder | Ja |
| Transportation | Print bæres · data flyttes mellem SystemOne, Excel og PDF | Ja |
| Unnecessary motion | Dataoprydning, strukturering, print | Ja, men dataoprydning er snarere overprocessing eller fejlretning |
| Over processing | Download og omformatering | Ja |
| Excessive information and communication | Beslutninger hos én person, rette-runder | Nej, ny type |
| Inappropriate systems | Manuelle processer uden constraints | Nej, ny type |
| Waste of time | Rette-runder, interne led | Nej, ny type |
| *mangler* | Overproduktion, lager, fejl | – |

**Rapport 6.1 skriver "alle syv af Ohnos spildtyper var til stede" med henvisning til Bilag 8. Det viser Bilag 8 ikke:** der er syv sedler, men kun fire er Ohno-typer, og tre er nye typer.
**Men påstanden kan forsvares med Bilag 3.** På midtvejsmødet gennemgik gruppen netop syv former for spild (Bilag 3, 00:04:13–00:05:22):

| Ohno | Det sagde I på midtvejsmødet |
|---|---|
| Ventetid | Agenten skal svare, før koordinatoren kan fortsætte |
| Lager | Tourplaner "ligger i kø" (I brugte ikke selv ordet lager) |
| Overproduktion | Tourplanen laves, før holdet er afstemt |
| Overprocessing | Data renses i hånden |
| Transport | Data flyttes SystemOne → CSV → Excel |
| Fejl | Samme fejl rettes to steder |
| Bevægelse | Svar ligger både i mails og på papir |

*Dette er lean* (s. 75) tæller netop omarbejde og dobbeltarbejde som fejl, og SIPOC-trin 5 hedder selv "omarbejde".
**Svar:** "Rapporten henviser til det forkerte bilag. Plakaten viser fire af Ohnos plus tre nyere typer. Alle syv blev gennemgået på midtvejsmødet, og jeg kan give et eksempel på hver."

**4/9/9-klassifikationen**
Rapporten siger 4 VA, 9 NNVA, 9 NVA "jf. Bilag 10", men **Bilag 10 har ingen farver eller markeringer**. Censor kan derfor ikke efterprøve den. Denne fordeling passer med *alle* rapportens tal (rekonstruktion, skal afstemmes i gruppen):

| Klasse | Aktiviteter |
|---|---|
| VA (4) | Gennemgå shows · Send mail med tourplan · Gør shows synlige · Find afløser |
| NNVA (9) | Ret shows i SystemOne · Efterspørg dataeksport · Generér CSV · Ret fejl i SystemOne · Eksportér PDF · Forespørg hold · Opret mail med modtagere · Agent: Gennemgå tourplan · Produktion: Håndter uafklaret hold |
| NVA (9) | Åbn CSV i Excel · Kopier til skabelon · Ret fejl i Excel · Print · Overlevér til agent · Ret både SystemOne og Excel · Upload PDF'er · Agent: Skriv rettelser på print · Agent: Overlevér rettet plan |

Bemærk: SIPOC-trin 2 (CSV-udtræk) er rødt, mens CSV her må være NNVA for at tallene går op. Er "Gennemgå shows" værdiskabende? Strengt lean er kontrol ikke værdi. Forsvar: "Korrekte datoer er det, kunden vil have."

**Styrker:** gør usynligt arbejde synligt. **Svagheder:** klassifikationen er et skøn, og kunden afgør, hvad der er værdi (Toolbox s. 18). I har ikke spurgt artister eller freelancere.

**To gode citater at kende**
- "The Lean way is to remove waste before automating" (Toolbox s. 25). Støtter, at I gentænkte processen før appen.
- Store batches giver ventetid (Toolbox s. 22). **Mulig modkritik:** jeres ugentlige runde for alle artister *er* en batch. Forsvar: "Uden API er én upload om ugen mindre spild end 15 enkeltforløb. Med API bør vi gå mod løbende flow."

---

## 12. 5 Whys / root cause (Rapport 6.2, Bilag 13)

**Hvad er det?** Spørg "hvorfor?", til du når en årsag, man kan handle på. Fem er en tommelfingerregel: gentag fem gange *eller* til roden er fundet (Peterka, 6sigma.us). **Hvornår:** når du kender symptomet, men ikke årsagen. Skabelonen fra FDA 7, slide 12 er brugt med tre problemkæder.

**Rammen:** *Hvad sker der?* CSV → Excel → print → godkendelse → ret → PDF. *Hvad burde ske?* Enkel proces, SystemOne som eneste kilde, tydeligt ansvar. *Omfang:* ca. 10 timer om ugen, når en runde kører. *Konsekvens:* artister og freelancere får planen for sent.

| | Kæde 1: Produktionen kan ikke give klart svar på holdet | Kæde 2: Nyt show bookes, efter planen er sendt | Kæde 3: Koordinatoren bliver langtidssygemeldt |
|---|---|---|---|
| Why 1 | Artisten bestemmer selv og ændrer | Hele processen må gentages | Eneste med styr på processen |
| Why 2 | Administrationen laver planen først og spørger bagefter | Nyt show kommer ikke med i et allerede trukket udtræk | Lang proces med mange små trin |
| Why 3 | Produktionen kender holdene, ikke administrationen | Processen er lang og manuel | Kolleger kan ikke finde fejlkilder eller forstå processen |
| Why 4 | Produktionen skal afstemme med holdet og må nogle gange vente | Mange arbejdstimer, og nye shows imens giver et loop | Tourplanen kan ikke gennemføres |
| Why 5 | Nye shows, planen laves om | Koster penge uden produkt | Nødvendig for kommunikationen |
| **Rodårsag** | **Holdet afstemmes, efter at planen er lavet, og af dem, der ikke selv laver planen** | **Tourplanen er et udtræk, ikke en levende visning** | **Én person er uundværlig, tavs viden** |

**Hvad er korrekt?** Rodårsagerne er gode: man kan handle på dem, og hver har et svar i TO-BE (produktionen sender selv, webvisning med link, runden ligger i systemet). Kæde 1 støttes direkte af interviewet (01:15:11–01:15:56).

**Hvad er svagt?**
- Flere "why" er **konsekvenser**, ikke årsager. Test: læs kæden baglæns med "derfor". Kæde 2, trin 4-5 ("koster penge") forklarer ikke trin 3.
- Roden følger ikke altid af why 5. I kæde 2 ligger den reelle rod allerede ved why 2.
- Kæde 3 starter i et *hypotetisk* problem. Rapporten formulerer den anderledes ("koordinatoren udfører 17 af 22"). Den ligner mere en risikoanalyse.
- Én lineær kæde pr. problem. Et fiskebensdiagram kan vise flere samtidige årsager (nævnt i FDA 8, slide 12).
- Undervisningens skabelon har også felterne Containment Activity og Corrective Actions. De er udeladt, så løsningerne står først i TO-BE.

**Bedre kæde 2 at have i baghånden (mit forslag):** Nyt show mangler i planen → fordi planen er trukket før ændringen → fordi den er en PDF → fordi data flyttes manuelt ud af SystemOne → fordi SystemOne ikke kan vise freelanceren netop deres egne shows → **rod: der findes ingen levende, segmenteret visning.**

**Forsvar:** "Vi gik efter at finde noget, vi kunne handle på. Kæderne er ikke lige stringente, men rodårsagerne går igen i interview, SIPOC, brugerrejse og BPMN."

---

## 13. Digital modenhed (Rapport 5.4 og 7.1, Bilag 19)

**Hvad er det?** Kræmmergaards model (2019, s. 24): fem generationer × ni dimensioner. Generation 1-2 er *digitalisering* ("vi sætter strøm til"). Generation 3-5 er *digital transformation* og kræver noget grundlæggende andet (s. 30, generationstrappen). Springet fra 2 til 3 er det højeste (s. 26). **Undervisningens tre spørgsmål (FDA 8, slide 13):** Hvor er kunden nu? Hvad er ideelt? Hvad er *realistisk* inden for en periode?

| Dimension | Vurdering | Belæg i bilaget |
|---|---|---|
| Digitalisering handler om | 1-2 | Eget linkværktøj på API-data, men CSV, Excel og print |
| Anvendelse af IT | 1-2 (tættest på 1) | SystemOne fælles, men Outlook, Trello, Excel og Mailchimp usynkroniserede |
| Optaget af | 2 | Har implementeret SystemOne på tværs, erstattet LinkFire |
| Gevinster | 2 | Tidsbesparelse og sammenhæng, eget system tjent hjem på 1,5 år |
| Digitalt strategisk arbejde | 2 (med forbehold) | Mangler samlet digital strategi |
| Kultur og mindset | **1** | Papir og manuelle vaner består |
| Forandringer | 1-2 | Nyt system, men uændrede arbejdsprocesser |
| Syn på IT | 1-2 | "Dyre, men nødvendige" mod "the big brain" |
| Anvendelse af data | 2 (svagt) | Samlet sandhed, men også erfaring og mavefornemmelse |

**Konklusion:** Mellem generation 1 og 2. Mål: generation 2 *for processen* inden for seks måneder.

**Hvad er korrekt?** Alle ni dimensioner er vurderet med belæg, spredningen er vist ærligt, og målet er afgrænset og realistisk formuleret i forhold til undervisningens tre spørgsmål.

**Hvad er svagt?**
- **Rapport 5.4: "Strategi, data og kultur indikerer en retning mod generation 2". Bilag 19 sætter kultur til 1.** Direkte modstrid. Sig: "Bilaget er det rigtige. Kulturen er den dimension, der trækker mest ned."
- "Potentiale for generation 3 i strategien" har intet belæg i bilaget, som tværtimod savner en samlet strategi. Sammenligningstabellen har kun kolonner for 1 og 2.
- 5.4 stiller spørgsmålet "Hvad gør konkurrenterne bedre?" og **besvarer det ikke**.
- Modellen er lavet til organisationer. I bruger den på én proces. Forsvar: "Nulpunktet er organisationen, målet er processen. En organisation kan være i flere generationer på samme tid, som vi skriver i 5.4."
- Vurderingen bygger på én person.
- "Kan gennemføres fuldt ud inden for seks måneder" (Rapport 11) er stærkere end belægget, selv om rapporten har drift som betingelse og nævner flere forudsætninger i 7.1. I har ingen plan for oplæring og kultur, og kultur er på 1. Sig hellere "realistisk, hvis produktionen tager ansvaret, og løsningen kommer i drift".

---

## 14. Gap-analyse (Rapport 6.3, Bilag 17)

**Hvad er det?** Nu → ønsket → forskel → handling. I undervisningen er den koblet direkte til modenhed: "Hvad skal der til for at opnå den realistiske digitale modenhed inden for en defineret periode?" (FDA 8, slide 14).

| Område | Nu | Mål om 6 mdr. (juni 2027) | Gap | Hvad skal der til? |
|---|---|---|---|---|
| Processer | Efter behov, 15 artister ca. 3 uger, 14 af koordinatorens 17 opgaver giver ikke direkte værdi | Én fast ugentlig runde med digital godkendelse, uklare shows venter til næste | Tilbageløb. Ventetid hos agent 5 min–5 dage, produktion 1 uge–3 mdr. | TO-BE fra januar 2027 |
| Data | SystemOne er kilden, men CSV og Excel | Ugentlig import med validering, bemanding registreret | Ingen læse-API, forskellig registrering | CSV-import og faste skrivekonventioner |
| Teknologi | Mellem generation 1 og 2 | Generation 2 for processen, i drift med Microsoft 365 | Systemer taler ikke sammen, ingen segmentering | Drift med Entra ID, Office 365, Azure |
| Mennesker | Koordinator har ansvar uden viden | Produktionen frigiver, alle er oplært, "tavshed = ja" bevares | Historisk ansvarsfordeling, ingen rutine, frygt for at miste kontakt | Aftale med produktionschefen, oplæring januar-juni |

**Hvad er korrekt?** Fire klare områder, tidsfæstet mål og konkrete handlinger. Rækken "Mennesker" bærer hele rapportens hovedpointe.

**Alvorlige svagheder**
- **AI-tekst er efterladt i bilaget.** Over tabellen: "Her er tabellen i samme opsætning, tilpasset The Bank Live…". Under: "Den kan du derfor bruge direkte i delkonklusionen (6.4)…". Den står også i selve rapporten, s. 64. Rapport 3.6 siger, at AI-forslag ikke måtte kopieres direkte, og promptloggen nævner ikke gap-analysen.
- **Forkert påstand samme sted:** "juni 2027, hvor SystemOne forventer at have en API klar". Leverandøren har kun sagt *i løbet af 2027*, uden fast dato (Bilag 25). Bilagets egen Data-række og Rapport 7.1 siger, at tidspunktet er ukendt.
- Formålet skifter: 3.3.4 siger digital modenhed, 6.3 siger afstand til at "løse rodårsagerne". Undervisningens formål er modenhed.
- Målsætningen for Processer ender i "og processen er reduceret", uden tal.
- Ingen prioritering, ansvarlige eller omkostninger.

---

## 15. BPMN TO-BE (Rapport 7.2, Bilag 11)

**Idéen:** Én runde hver mandag for alle artister i stedet for ét forløb pr. artist. Hver aktør kan afslutte sin del. Uafklarede hold venter til næste runde.

| Lane | Aktiviteter (12 i alt, kontrolleret) |
|---|---|
| Koordinator (5) | Generér CSV-fil med shows · Uploade til Back-Office · Ret SystemOne og Back Office · Godkend shows i Back-Office · Ret SystemOne |
| Back-Office, system (3) | Analyser uploaded shows · Send mail til Agent · Send meddelelse med rettelser |
| Agent (2) | Gennemgå shows · Lav rettelser i Back-office |
| Produktionsansvarlig (2) | Send showdatoer · Find afløser [subproces] |

**Start:** timer "Mandags check-up". **Slut:** Shows up to date · SystemOne opdateret · Hold ikke afstemt, afvent næste runde · Datoer bekræftet · Hold bekræftet.
**Hurtigste vej = 7:** Generér, Uploade, Analyser, Godkend, Send mail, Gennemgå, Send showdatoer.

### Kravet på 50 %
Rapport 7.2.1 sætter kravet til 50 %. 7.5 melder 45 % og nævner ikke, at kravet er misset.

**Sig det selv først:** "Vi nåede 45 %, ikke 50." Derefter de sande argumenter:

| Mål | AS-IS | TO-BE | Ændring |
|---|---|---|---|
| Aktiviteter i alt | 22 | 12 | −45 % |
| Hurtigste vej | 14 | 7 | **−50 %** |
| Koordinatorens aktiviteter | 17 (77 %) | 5 (42 %, egen optælling) | **−71 %** |
| Automatiske i systemets lane | 0 | 3 | – |
| Hvor tit gennemløbes modellen? | Pr. artist | Én gang om ugen for alle | Det største argument, men ikke målt |

**Forvent modspørgsmålet:** "Send meddelelse m. link" er tegnet som *event* og tælles ikke, mens "Send mail" i AS-IS er en *task* og tælles. Tæller man ens, er TO-BE 13 aktiviteter og reduktionen 41 %. Og det vigtigste: I konkluderer selv, at problemet er **ventetid**. Antal trin måler ikke tid. Et bedre mål er gennemløbstid i dage, og den er ikke målt.

### Er notationen korrekt?
- Korrekt: timer-start for en fast gentagen proces, parallel gateway (+), eventbaseret gateway, message flows til black-box pool, navngivne slutevents. Parallelle forløb må gerne slutte hver for sig (Silver s. 45).
- **Fejl:** dataforbindelsen fra Back-Office DB går ind i gatewayen "Er hold afstemt?". Den skal gå til en aktivitet eller et event (Silver s. 49).
- **Fejl:** "Generér CSV-fil" er service task, men en medarbejder eksporterer filen (Rapport 8.3). Den skal være user task (Silver s. 34).
- **Svaghed:** igen ingen aktivitet før "Er hold afstemt?". Den vigtigste opgave i hele redesignet, at produktionen afstemmer holdet, er altså ikke en aktivitet i modellen.
- Systemet som lane er et bevidst valg, der viser, hvad der er automatiseret.

### Er logikken god?
- **Rækkefølge:** efter parallel-gatewayen kan produktionen sende datoer, *før* koordinatoren har rettet SystemOne. Det udfordrer "SystemOne er eneste kilde". Forsvar: "Freelanceren får de rettede data fra Back Office. SystemOne skal følge efter, og det er den dobbeltrettelse, vi selv erkender i kap. 10."
- Agentens rettelser går ikke retur til ny godkendelse. Agenten retter selv, så det er acceptabelt.
- **Nyt dødsloop?** Et hold, der aldrig bliver afstemt, ruller uge efter uge. Kunden rejste det selv (Bilag 3, 00:42:49–00:43:27). Svar: det godkendte arbejde følger med over i næste runde (00:43:56–00:45:14). En eskalering efter fx to runder ville være en god tilføjelse.
- PDF med og uden honorar og "Gør shows synlige i SystemOne" er forsvundet. Vær klar til at forklare, hvor de er blevet af.

---

## 16. Fravalgte metoder

Svar altid i tre led: *hvad den bruges til → hvorfor vi fravalgte den → hvad den kunne have givet*.

| Metode | Bruges til | Rapportens begrundelse (3.3) | Holder den? | Hvad den kunne have givet |
|---|---|---|---|---|
| **Value Proposition Canvas** | Fit mellem kundens jobs, pains og gains og værditilbuddet (FDA 4, slide 3-8) | Koordinatoren var mest interesseret i digital modenhed | Ærlig, men metodevalg efter kundens interesse er tyndt. Bedre: "problemet lå i processen, ikke i værditilbuddet" | Freelancernes jobs, pains og gains, som I ellers mangler |
| **BMC TO-BE** (inkl. LEAP) | Fremtidig forretningsmodel | Formålet var ikke at ændre virksomheden | Ja. 7.4 følger op med ét afsnit | Synliggøre nye ressourcer: Back Office, API. *LEAP står kun som et ord i fagets oversigt. Jeg fandt ingen forklaring i pensum* |
| **Business Model Environment** | Omverdenen i fire felter: key trends, industry forces, market forces, macroeconomic forces (FDA 2, slide 7) | Samme som ovenfor | **Nej, ikke helt.** Metoden ændrer ikke virksomheden, den beskriver omverdenen, og den er input til O og T (FDA 3, slide 7) | En dokumenteret ekstern del af SWOT |
| **Business Model Patterns** | Mønstre til at innovere modellen: frontstage, backstage, profit formula (FDA 3, slide 20) | Samme | Ja | Idéer til fx at tage betaling for rådgivning |
| **Business Operating Model** | Den del af BMC, der handler om at levere: partnere, aktiviteter, ressourcer (FDA 5, slide 7) | Samme | Delvist. Problemet *er* roller og ansvar | Tydelig placering af ansvar og ejerskab |
| **Industri 4.0** | Megatrends: fysiske, digitale, biologiske (FDA 2, slide 5) | Fokus på intern proces | Ja, stærkt argument | Perspektiv på fx AI i branchen |
| **Value Stream Analysis** | Flow af materiale og information med procestid og ventetid (PL LEAN Booklet s. 30-31) | Samme, og placeret under *forretningsudvikling* | **Svagest.** I pensums oversigt hører den til *forretningsprocesser og optimering*, og den bruges netop til at forbedre en eksisterende proces | Den havde *bevist* hovedpåstanden: ca. 30 timers arbejde mod tre ugers gennemløb. Ærlig begrundelse: "Vi havde ikke tider pr. trin, og BPMN + waste dækkede behovet" |
| **Capability mapping** | *Hvad* virksomheden skal kunne, mens processen viser *hvordan* (FDA 8, slide 3-4) | Modenhed og gap passede bedre til én proces | Ja | Vist at evnen "holdafstemning" ligger i produktionen, uafhængigt af personer |
| **Forretningsanalyse** (Tableau) | Dashboards og databaseret beslutning | Forventede, at The Bank Live ikke ville dele data | Rimelig, men det er en *forventning*. Blev der spurgt? Afstem i gruppen | Målt fx ventetid og fejl. Anonymiserede tidsdata kunne have været nok |

---

## 17. Tidshenvisninger og påstande, kontrolleret mod Bilag 2 og 3

**Holder:** knudepunkt (00:10:07) · artisten som kunde (00:13:39–00:14:19) · 50/40/10 (00:38:19, koordinatoren sagde først 60/40) · bookere bruger systemet forskelligt (01:03:41) · segmentering (01:31:37) · ansvar og viden (01:15:11–01:15:56) · digital modenhed (00:22:24) · "Det er umuligt. Nogle gange." (01:02:31) · succes (01:33:55).

**Upræcist**

| Rapporten | Kilden |
|---|---|
| 6.1: holdafklaring "1 uge til 10 dage" | "en uge … tre måneder" (00:58:34). 10 dage er et eksempel (00:59:31). SWOT, SIPOC, gap og brugerrejse skriver tre måneder |
| 6.1/6.2: "ca. 10 timer … ca. 30 timer om måneden" | 10 timer *pr. uge i en aktiv uge* × ca. 3 uger = ca. 30 timer pr. runde. Koordinatoren gættede først højere og var usikker |
| 3.2: "transskriberet med Claude" | Bilag 02 angiver Whisper (large-v3-turbo) |
| 5.1.3: tavshed = ja "fremgår ikke af en aftale" | Mailskabelonen siger det faktisk (01:32:46–01:32:55) |
| 5.1.3/7.1: henvisning til Bilag 3, 00:56:23 | Utydelig dér. Klar bekræftelse er 01:05:55–01:06:04 |
| 4.3.4: går ud over "kunderne" (00:12:14) | Citatet handler om freelancerne |
| 5.1.1: artister og freelancere er "fortrolige med" SystemOne | Kilden siger, at virksomheden har satset på systemet, ikke at brugerne er fortrolige |
| 5.1.1: "tilbyder i dag ikke en API" | Der findes en eksisterende API til offentlige shows (00:25:59, 01:35:46). Præcist: ingen API, der dækker jeres behov |
| 5.3: citatet "Excel bøvler" | Ordlyden er "det er jo også tit, det bøvler" (00:33:08) |
| 10: segmentering "udviklet i løbet af 2027" | Kunden sagde, at de *begynder at arbejde på den* i Q2 2027 (Bilag 3, 00:51:07) |

**Bemandingstallet passer:** Figur 1 giver 3 agenter + 6 produktion + 1 marketing + 1 administration = 11, plus praktikanten = 12. Live alene er 3 + 1 + 1 + praktikant = 6.

---

## 18. Røde flag – prioriteret

### A. Skal du have et svar klar på

**1. AI-tekst efterladt i Bilag 17 (og rapportens s. 64).**
Strider mod Rapport 3.6. *Svar:* "Det er en fejl. Vi brugte AI til at sætte tabellen op, og ledsageteksten skulle have været slettet. Brugen burde stå i promptloggen. Indholdet i tabellen bygger på vores egne analyser, og jeg kan gennemgå hver række." **Afstem i gruppen, hvad der faktisk skete, og sig kun det.** Vær sikker på, at du kan forklare tabellen uden papir.

**2. 45 % mod kravet på 50 %.**
*Svar:* "Vi nåede det ikke på antal aktiviteter. Tæller vi selv i modellen, går hurtigste vej fra 14 til 7, og koordinatoren fra 17 til 5. Men det rigtige mål er gennemløbstid, og den kan først måles i drift."

**3. "Alle syv af Ohnos spildtyper."**
*Svar:* "Plakaten har fire af Ohnos og tre nyere typer fra The Lean Toolbox. Alle syv blev gennemgået på midtvejsmødet (Bilag 3, 00:04:13–00:05:22)." Lær tabellen i afsnit 11 udenad.

**4. Holdafklaring: 10 dage i rapporten, tre måneder i bilagene.**
*Svar:* "Kilden siger op til tre måneder. Rapporten underdriver problemet. Det styrker vores konklusion om ventetid."

**5. Figur 4 er ikke et udsnit af Bilag 10.**
*Svar:* "Figuren er fra en anden version med subprocessen 'Afstem hold'. Vi har talt på Bilag 10. Den aktivitet burde stå i begge."

**6. 4/9/9 kan ikke efterprøves.**
*Svar:* gennemgå fordelingen i afsnit 11, når gruppen har afstemt den.

**7. Løsningen flytter ansvar til produktionen, som aldrig er interviewet.**
*Svar:* "Det er vores største validitetsproblem, og vi skriver det i 3.7. Næste skridt er at teste med produktionen, før noget sættes i drift."

### B. Sandsynlige kritikpunkter

**8. Ingen omverdensanalyse bag O og T**, og fravalget af Business Model Environment er begrundet skævt. *Svar:* se afsnit 5 og 16.

**9. Kultur er "generation 1" i Bilag 19, men "mod generation 2" i Rapport 5.4.** *Svar:* bilaget gælder.

**10. "Hvad gør konkurrenterne bedre?" stilles, men besvares ikke (5.4).** *Svar:* "Vi har kun ét datapunkt, United. Spørgsmålet burde være skrevet ud eller fulgt op med omverdensanalyse."

**11. Underspørgsmål 3 lover to målgrupper, men brugerrejsen dækker kun koordinatoren.** *Svar:* "Freelancerens behov er med i user stories, men bygger på koordinatorens beskrivelse. En brugerrejse for freelanceren mangler."

**12. Value Stream Analysis fravalgt med forkert begrundelse og under forkert emneområde.** *Svar:* se afsnit 16.

**13. Leverandøren har selv availability på sin roadmap (Bilag 25): se hvem der er ledig, bekræfte eller afvise.** Rapporten nævner det ikke. Det truer løsningens levetid. *Svar:* "Tidspunktet er ikke fastlagt. Den organisatoriske ændring har værdi uanset system, og vores løsning viser, hvad de skal kræve af leverandøren."

**14. "Juni 2027 med API klar" i Bilag 17 er forkert.** *Svar:* "I løbet af 2027, uden dato. Målet afhænger ikke af API'et."

**15. "To af de tre leverandører" i 5.2.2.** Bilaget har fire.

**16. Tavshed = ja mod strategien W3+T4.** *Svar:* se afsnit 7.

**17. "Generation 2 fuldt ud på seks måneder" og "produktionsklar"** er begge stærkere end belægget. *Svar:* brug rapportens egne forbehold: skal i drift, fire mangler, ansvaret skal flyttes.

**18. Ingen business case.** Kap. 11 nævner "potentielt omfattende omkostninger" uden tal. *Svar:* "Ca. 30 timer pr. runde er vores eneste tal på gevinsten. Omkostningerne er ikke beregnet."

### C. Formelle fejl

| Fejl | Detalje |
|---|---|
| Promptlog | Bilag 23 i rapporten, men filen hedder **Bilag 24**. Der findes ingen fil med nr. 23 |
| Bilag 24 | I rapporten er det screenshots (s. 68-69). I mappen er det promptloggen |
| Bilag 26 | I rapporten "Skabeloner fra The Bank". I mappen er "Bilag 26 + 27" **arkitekturdiagrammer**. Skabelonerne (tourplan, checkliste, mailskabelon), som 3.2 henviser til, **ligger ikke i mappen** |
| Bilag 26 igen | 3.5 henviser til det for arkitektur, 3.2 for skabeloner. Kun det ene kan passe |
| Bilag 27 | Findes i mappen, nævnes ikke i rapporten |
| Figur 1 | Hedder "Figur 1. Tabel 1." og er skåret i bunden |
| Kræmmergaard | "2019 s. 24" står i litteraturlisten. Sidetal hører til i teksthenvisningen |
| Peterka 2025 | Står i litteraturlisten, men jeg fandt ingen henvisning i teksten. Hører til 5 Whys, hvor I kun henviser til Bicheno & Holweg |
| Silver 2011 | Listen nævner kun kapitel 2. Reglerne for symboler står i kapitel 4 og 7 |
| SWOT | Hul i numrene: O2, O4, O5, T7 |
| Målgrupper | 4.1.3 siger først fire interne målgrupper, derefter to i alt. 7.3 siger fire *roller* i to målgrupper. Brug den sidste formulering |

**Svar på formalia:** kort og uden undskyldningstale: "Ja, det er en nummereringsfejl. Promptloggen ligger som fil 24."

---

## 19. Hvis du kun husker fem sætninger

1. Problemet er ventetid ved overdragelser, fordi ansvaret ligger hos koordinatoren og viden hos produktionen.
2. BMC og SWOT viste, hvad der ikke måtte gå tabt. TOWS gjorde det til fire hovedgreb. BPMN, waste og 5 Whys viste, hvor og hvorfor processen går i stå.
3. TO-BE går fra 22 til 12 aktiviteter. Vi missede vores eget krav på 50 %, men koordinatoren går fra 17 til 5 (egen optælling i Bilag 11).
4. IT er nødvendig, men ikke tilstrækkelig: uden en aftale om ansvar flytter systemet kun problemet.
5. Vores største forbehold er én informant, ingen målt gennemløbstid og en produktion, vi ikke har talt med.
