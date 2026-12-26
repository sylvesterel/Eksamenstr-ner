# 02 – Rapporten: kunden, metode og systemudvikling

Dækker rapportens kap. 2, 3, 5.3, 7.3, 9.1-9.2, 9.5-9.6 og 10-12 samt bilag 01, 02, 03, 12, 14, 15, 16, 18, 20, 21, 22, 24 og 25.
Tidskoder: **B2** = kundeinterviewet 26/11 (Bilag 02), **B3** = midtvejsmødet 09/12 (Bilag 03). "Main" = den afleverede kode.

## Overblik: det vigtigste på ét minut

1. **Problemet er mennesker, der venter på hinanden.** Koordinatoren laver tourplanen, men kan ikke få den ud, fordi agenten skal godkende, og produktionen skal sige, hvem der er på holdet.
2. **Løsningen flytter ansvar.** Produktionen får holdafstemningen. IT-systemet gør flytningen mulig, men er ikke hele svaret (rapport kap. 11).
3. **Stærkest i jeres materiale:** ét langt interview, to uafhængige kortlægninger (BPMN og brugerrejse), der peger på samme to smertepunkter, et midtvejsmøde med kunden og en fuld Spec Kit-kæde i repoet.
4. **Svagest:** kun koordinatorens stemme, ingen brugertest, brugerrejse for én af de to lovede målgrupper, og tre Must-krav, som ikke er bygget færdige i main: de to færdige tourplaner (F16, F17) og automatisk rensning (F19), selv om konklusionen siger "funktionelt færdigudviklet".
5. **Læs først:** afsnit F (røde flag). Det er de spørgsmål, der gør mest ondt uforberedt.

---

# A. Kundens virkelighed

## A1. Hvem er The Bank Live?

- Et selvejet dansk musikselskab, som ser sig selv som modsvar til Sony, Warner og Universal (B2 03:51, 04:53). De vil "ramme markedet skævt" (05:14) og kalder sig et "know-how-selskab" (06:56).
- **Agentmodel:** artisten er kunden og reelt arbejdsgiveren (13:39-14:19).
- **Relationer før kontrakter:** der bygges på tillid, men de er begyndt at lave artistkontrakter (09:10). Den menneskelige kontakt må ikke forsvinde (08:11-09:05).
- De vil være mere datadrevne (43:51), og SystemOne er "det, der har sandhed" (43:16).
- Beslutninger: ca. 50 % hårde data, 40 % holdninger, 10 % mavefornemmelse (38:19). Det er et løst skøn; tallene ændrer sig undervejs i samtalen (37:02, 38:02).

## A2. Aktørerne

| Aktør | Rolle i processen | Hvad de mangler |
|---|---|---|
| **Koordinator** (admin; to deler arbejdet) | "Knudepunkt"/"backbone" mellem produktion, marketing og bookere (10:07-10:42). Laver, retter og sender planen | Kontrol fra start til slut |
| **Agent/booker** (3) | Aftaler shows, godkender planen. Bruger SystemOne på tre forskellige måder (01:04:01-01:04:25) | Tid. Fem minutters arbejde kan blive til fem dage (01:02:48) |
| **Produktion** (PM'er) | Kender holdet, finder afløsere (49:14) | Et klart ansvar for at melde holdet klar |
| **Artist** (ca. 40) | Får planen med honorar (01:24:21) | Korrekte datoer |
| **Freelancere** (ca. 500 musikere, crew, teknikere) | Får planen uden honorar (01:12:14) | Datoer i god tid og at slippe for at rykke |

Ca. 11 interne er involveret (01:12:14). Tre personer arbejder på hver plan: booker, PM og admin (01:12:32).

## A3. Processen i dag, trin for trin

1. Bookeren aftaler et show og sender en deal memo. Admin taster det i SystemOne, usynligt for holdet (50:33-50:47).
2. Når der er shows nok, trækkes en CSV (51:10).
3. Data ind i en Excel-skabelon og "renses": forkortelser som AKKC, store/små bogstaver og streg i stedet for 0 (51:36-52:23).
4. Planen printes og lægges til agenten (52:58).
5. Agenten godkender eller skriver rettelser i hånden (53:27-54:43).
6. Fejl rettes **først i SystemOne**, så i planen. Ellers kommer fejlen igen ved næste eksport (54:55-55:34).
7. PDF i to versioner: med og uden honorar (30:25).
8. Afstem med produktionen, hvem der skal have den (56:37-57:14).
9. Send mail fra SystemOne og gør shows synlige. Mailen siger, at intet svar betyder ja (01:32:46-01:32:55).

**Systemer omkring:** SystemOne og Outlook er uundværlige (34:23-35:06). Derudover Excel, Trello, papir, Teams m.fl. Der er 50-130 mails om dagen (23:49).

## A4. Pains

| Pain | Hvad kunden siger | Tidskode |
|---|---|---|
| **Holdafstemning** (værst) | "Altså det er umuligt. Nogle gange." | 01:02:31 |
| Hvor længe planen sidder fast | "det kan tage en uge, og det kan tage tre måneder" | 58:34 |
| **Agentens godkendelse** | Fem minutter bliver til fem dage | 01:02:48 |
| **Dødsspiralen** | Ventetid → nye shows → ny print → ny godkendelse. "hvor vi aldrig får den ud" | 59:31 |
| Skylden | "Det bliver sådan lige pludselig vores skyld, eller vores problem" | 01:39:09 |
| Alt eller intet | SystemOne kan ikke vise shows til kun nogle | 01:31:25-01:31:53 |
| Musikere rykker | Skriver og spørger, hvornår planen kommer | 01:13:30-01:14:02 |
| Skæv indsats | 50 % er nemt; resten tager 90 % af tiden | 01:26:06 |

Kundens egen forklaring på den største udfordring: "det er menneskerne" (11:29). Fejl rammer freelancere, som har usikre vilkår (12:14-12:37).

**Tid – lær det præcist:**
- En runde sker sjældnere end månedligt og tager ca. **3 uger for 15 artister** (01:09:26-01:09:46). Det er kalendertid, mest ventetid.
- I en aktiv uge bruger de to **tilsammen ca. 10 timer** (01:09:55).
- **Ca. 30 timer** er 10 timer × 3 uger. Først sagde de 40-50 (01:11:28-01:11:51). Kald det et skøn.

## A5. Ønsker

- **Drømmen:** ét tryk, der pinger hele holdet (01:29:26-01:30:03), en invitation man kan sige ja/nej til (01:30:46) og kalendersynk.
- **Den ene ting, de ville ændre:** at holdet var afstemt, så planen bare kunne lægges op, og "alle med et link kunne læse den" (01:17:07).
- **Succes:** en kortere proces, som de selv styrer "fra start til slut" (01:33:55-01:34:29).
- **Kunden foreslog selv ansvarsflytningen:** produktionen skal have ansvaret for at orientere dem, der ikke er klar (57:48-58:17, 01:37:48-01:38:30). Sig det højt til eksamen; det er jeres bedste belæg for TO-BE.
- **Skal blive:** agentens godkendelse er vigtig, og det skal "bare stemme" (01:32:33).
- **API:** SystemOnes API "kommer måske i 2027" (01:35:35).

## A6. Bilag 25: svaret fra SystemOne (24.-25. november)

- API og/eller MCP er på roadmap for 2027. Omfang og tidspunkt er ikke fastlagt, og der er ingen tidlig adgang. De anbefaler Excel-eksport.
- Gruppen nævner selv, at der findes et offentligt API til offentlige shows. Det dækker ikke de ikke-offentlige data, I skulle bruge (B2 01:35:46).
- **Overset i rapporten:** SystemOne har også en funktion på vej, hvor man kan se, hvilke artister og crew der er ledige, og hvor de kan bekræfte eller afvise. Det overlapper direkte med The Back Office (rødt flag 5).

---

# B. Hvad ændrede midtvejsmødet (9. december)?

**Bekræftet**
- BPMN AS-IS: "Ja, klart" og "Perfekt" omkring 12:07. Tilføjelser: der søges tilbage i gamle mails (9:37), og et hold kan være *delvist* afklaret (12:33).
- Intet svar = ja. Klart sted: **1:05:55-1:06:06** ("Jo, jo").

**Kunden var begyndt, men ikke i mål.** Efter interviewet talte de om nye aftaler, de selv havde forsøgt: send til artisten, gør synligt, og lad produktionen sende til crew (0:35-1:33, 46:20-47:57). Men det var **ikke helt løst**: "den har vi ikke rigtig løst nu", fordi det er en anden måde at arbejde på for produktionen (47:57). Det støtter, at problemet er organisatorisk, men betyder også, at AS-IS var ved at ændre sig, mens I beskrev den.

| Ønske på mødet | Tid i B3 | Hvad skete der (main, spec 006 fra 11/12) |
|---|---|---|
| Kompakt oversigt, der kan foldes ud | 36:45-39:01 | Bygget |
| Vælg shows fra, fx efter år | 19:38-20:38, 53:38-54:18 | Bygget: år/sæson og fravalg |
| Mærker for ny/ændret/bekræftet tid | 59:47-1:00:31 | Bygget: "Ny dato", "Ændret dag", "Bekræftet tid" m.fl. |
| Agent melder nyt show | 1:03:27-1:04:15 | Bygget som "Manglende show"; showet oprettes stadig i SystemOne |
| Søg freelancer på tværs af artister | 37:30-37:53 | Bygget, også markering af dobbeltbooking |
| SMS/notifikationsvalg | 39:14-39:35, 1:14:45 | Valgt fra i spec 006 |
| Kalendersynk | 51:45 | Blev bare ikke bygget (F26, Could); der står ikke et fravalg |
| Flow med/uden honorar | 1:09:39 | Holdets mail og webside er uden honorar. De to færdige tourplaner mangler, se D3 |

**Bekymringer, der ikke er løst**
- Et nyt "dødsloop", hvor kun få shows kommer igennem (42:49-43:27).
- Helst **én platform** (51:07). Et ekstra system er "både sådan godt og skidt" (1:10:26).
- Freelancere kan opfatte synlighed i SystemOne som en ansættelse, så det kræver en ny aftale (47:29-48:18).
- Hver anden uge passer måske bedre end hver uge (41:53).

**Mødet var en demo og en afklaring, ikke en brugertest.** Gruppen sagde selv, at den ville teste bagefter (37:10), og spec 006 har brugertesten som noget, der skal udføres. Der er intet resultat i materialet.

---

# C. METODE

## C1. Problemformulering

**Hvad er det?** Spørgsmålet, der styrer rapporten. Underspørgsmålene deler det op, og hvert svar skal kunne findes igen. Det er den røde tråd. *(SU Lec2 har fase 0 "hvad er problemet, og for hvem"; resten er ud over pensum.)*

**Jeres (kap. 2):** "Hvordan kan The Bank Lives proces for availability og tourplan, fra bekræftet koncert til udsendt og godkendt tourplan, optimeres gennem en selvstændig IT-løsning og arkitektur, der modtager data fra SystemOne, så manuelt arbejde og fejl reduceres, uden at den menneskelige kontakt til artister og hold går tabt, imens vi understøtter en digital udvikling?"

| Underspørgsmål | Besvaret? | Hvor | Vurdering |
|---|---|---|---|
| 1. Processen i dag, og hvor opstår waste? | **Ja** | 5.2, 6.1, Bilag 10 | Det bedst dækkede |
| 2. Den fremtidige proces? | **Ja** | 7.2, Bilag 11 | Bygger på analysen i kap. 6 |
| 3. Touchpoints og pains for **to målgrupper**, og forbedringer? | **Delvist** | 5.3, Bilag 12 | Kun koordinatorens rejse. Freelancerens mangler |
| 4. Design af produktionsklar, selvstændig applikation? | **Ja, med forbehold** | Kap. 8-9 | Fire trin mangler før drift, og nogle Must-krav er ikke bygget |
| 5. Hvordan adresserer løsningen pains og waste? | **Argumenteret, ikke målt** | 7.5, 10, 11 | Ingen samlet tabel over pain → løsning og ingen måling |

**Selve hovedspørgsmålet**
- *Manuelt arbejde reduceres:* sandsynliggjort (22 → 12 aktiviteter), men ikke målt i timer.
- *Fejl reduceres:* kan ikke vises. Der er ingen baseline, og det siger I selv i 7.3.
- *Menneskelig kontakt bevares:* ja, i designet. Intet sendes, før et menneske trykker, og der kan skrives en personlig tekst.

**Kritik af formuleringen**
- Den er **løsningslåst**: "gennem en selvstændig IT-løsning". Konklusionen siger, at problemet primært er organisatorisk. *Svar:* opgaven krævede et IT-produkt; analysen viste, at IT kun virker sammen med ansvarsflytningen, og det skriver I åbent.
- Den er lang og stiller flere spørgsmål på én gang.
- "Digital udvikling" er uklart og bliver først konkret med digital modenhed (5.4).

**Mini-tabel til underspørgsmål 5 (lær den; den mangler i rapporten)**

| Pain/waste | Svar i The Back Office | Rest |
|---|---|---|
| Holdafstemning | Produktionen godkender og sender selv til holdet | Kræver, at produktionen siger ja til ansvaret |
| Agenten er langsom | Tjek-up via mail/link, kun ændringer vises, én langsom agent blokerer ikke de andre | Agenten skal stadig svare |
| Dødsspiral | Nyt show venter til næste runde | Kan hobe sig op (kundens bekymring) |
| Print og papirrettelser | Rettes i systemet. Print findes til agenter, der foretrækker papir | – |
| Rensning i Excel | Import finder nye/ændrede uden dubletter | Skrivemåder rettes **ikke** automatisk (F19) |
| Dobbeltrettelse | – | **Består** uden API; indrømmes i kap. 10 |
| Musikere rykker | Mail med link, "Mine shows" | De ser først showet, når det er sendt (F24 ikke bygget) |

## C2. Dataindsamling

| Kilde | Hvad | Styrke | Svaghed |
|---|---|---|---|
| **Semistruktureret interview** (B01, B02) | 1 t 43 min, optaget og transskriberet | Fast guide, plads til at spørge videre | Én afdeling. Folk fortæller ofte en pænere version, end de gør (Lec2) |
| **Procestegning** (Bilag 9) | Koordinatoren tegner processen og markerer smertepunkter (01:02:03-01:02:48) | Brugerens eget billede | Lavet efter hukommelsen |
| **Dokumenter** | CSV, tourplan, mailskabelon | Viser hvad der faktisk bruges | Skabelonerne ligger ikke i bilagsmappen |
| **Midtvejsmøde** (B03) | Resultaterne tilbage til kunden | Rettede misforståelser | Samme person bekræfter sig selv |
| **Insiderviden** | Et gruppemedlem har arbejdet der | Hurtig forståelse | Bias; medlemmet har selv lavet tourplan-skabelonen (32:40-32:51) |

**Semistruktureret** = tema og spørgsmål er forberedt, men rækkefølge og opfølgning er fri. Struktureret = faste spørgsmål, let at sammenligne. Ustruktureret = åben samtale. *(Definitionerne er ud over pensum; åbne/lukkede spørgsmål, optagelse og samtykke er i Lec2.)*

**Alternativer og hvad de kunne have givet**
- **Observation:** pensum kalder det den bedste kilde til viden om adfærd. Kunne have målt tid og fejl i en rigtig runde, altså den baseline I mangler.
- **Interview med produktion, agent og freelancer:** ville have testet, om produktionen *vil* have ansvaret. Det er den vigtigste mangel.
- **Spørgeskema:** bredde blandt 500 freelancere, men ingen dybde.

**Guiden og det, der blev glemt:** guiden (Bilag 01) havde spørgsmålet "Hvad er vigtigst for jer: hurtig, sikker, altid tilgængelig eller nem at ændre?". Det blev ikke stillet. Netop det svar kunne have begrundet kvalitetsattributterne. Spørgsmålet om, hvad løsningen ikke må ændre, besvarede intervieweren selv (01:33:17).

## C3. Videnskabsteori og validitet (rapport 3.7)

*Emnet er ikke undervist som teori. Det er med, fordi rapporten har et afsnit om det.*

| Begreb | Kort | Jeres projekt |
|---|---|---|
| **Kvalitativ metode** | Forstå oplevelser frem for at tælle | Interview og fortolkning |
| **Fortolkning** | Man lægger selv mening i det, folk siger | Rapporten skriver, at resultaterne bygger på jeres fortolkning |
| **Validitet** | Undersøger vi det, vi tror? | Styrket af procestegning, dokumenter og midtvejsmøde |
| **Generaliserbarhed** | Gælder det andre? | Nej, og det er heller ikke målet: det er en case |
| **Bias** | Skæv påvirkning | Insider i gruppen, én vinkel, enkelte ledende spørgsmål |

**Klar til mundtligt:** "Vi arbejder fortolkende. Vi ville forstå, hvorfor processen går i stå, ikke måle den. Det giver dybde, men bygger på én afdelings oplevelse. Derfor er 'produktionen kan overtage' en velbegrundet antagelse, ikke et bevis, og det skal afprøves før drift."

**Transskriptionen**
- Rapport 3.2 siger Claude; Bilag 02 siger **Whisper large-v3-turbo**. Bilaget er mest præcist om selve lyd-til-tekst.
- Den er tydeligt fejlbehæftet, og talerne er ikke markeret. Bilaget siger selv, at man skal tjekke lyden før citat.
- Accept af AI-transskription blev først spurgt til **sidst** i optagelsen (01:42:41).


---

# D. SYSTEMUDVIKLING

## D1. Brugerrejsen (rapport 5.3, Bilag 12)

**Hvad er det?** Et kronologisk billede af en brugers vej mod et mål, med kontaktpunkter, følelser og problemer. Bruges, når man vil se processen indefra, før man designer.

**Sådan gør man (pensum: Thomsen kap. 2-3 og 6, Lec2):**
0. Afklar problemet og for hvem → 1. Research → 2. Kortlæg → 3. Analysér flere rejser og find mønstre → 4. Forbedr → 5. Præsentér.
Brugerrejseinterviewet har fem dele: introduktion, opvarmning, kortlægning på tidslinje, brugeren udpeger 1-3 negative **og** 1-3 positive punkter, afslutning.

**Begreber**
- **Touchpoint:** punkt, hvor brugeren har kontakt med virksomheden (brev, hjemmeside, sms).
- **Pain/gain:** hvor det gør mest ondt / højdepunkt.
- **Moment of truth:** det touchpoint, der vejer tungest for det samlede indtryk.
- **Persona:** opdigtet person bygget på research.

**Jeres rejse** (billede: `bilag12-brugerrejse.jpg`)
Problemstilling: "Koordinatoren skal sende en opdateret tourplan til et hold, hvor det ikke er afklaret, hvem der skal modtage den."

| # | Touchpoint | Kanal | Følelse |
|---|---|---|---|
| 1 | Ser behov for tourplan | Hold spørger / SystemOne | grøn |
| 2 | Eksporterer data i CSV | SystemOne | gul |
| 3 | Konverterer til læsbart format | Excel | **rød** |
| 4 | Retter data- og formateringsfejl | Excel + SystemOne | **rød** |
| 5 | Printer tourplan | Printer | gul |
| 6 | Afventer agentens godkendelse | Fysisk print | **rød ★** |
| 7 | Retter og klargør | SystemOne, Excel, PDF | grøn |
| 8 | Afstemmer modtagere | Mail/mundtligt, Trello | **rød ★** |
| 9 | Sender til artist, band og crew | Mail via SystemOne | grøn |

★ = moment of truth. **Persona "Line":** knudepunkt, 100-130 mails om dagen, ca. 1.000 kommende shows. Værdi: "Jeg er lidt firkantet i mit hoved med at tingene skal være ordentlige" (01:05:33). Mål: kontrol fra start til slut. Frygt: at fejl rammer freelancere.

**Fund:** tp 3-4 irriterer, men koordinatoren styrer dem selv. Tp 6 og 8 er værst, fordi de afhænger af andre. Det er de samme to steder, som BPMN peger på.

| Gjort rigtigt | Kritik ift. pensum |
|---|---|
| Afgrænset problem, persona, tidslinje, følelser, moments of truth | Kun **én** informant og **én** målgruppe. Pensum sammenligner flere rejser |
| Bygger på brugerens egen tegning og egne smertepunkter | Flere "touchpoints" er arbejdsopgaver (fx rettelser i Excel), ikke kontakt med andre |
| Citater med tidskoder | De positive punkter er gruppens tolkning; brugeren blev ikke bedt om at udpege dem |
| Koblet til BPMN og til forbedringer i rapporten | Pains, gains og forbedringer står ikke på selve diagrammet, og der er ingen fremtidig rejse |
| | Rapporten nævner kun tp 8 som moment of truth; diagrammet har to |

**Forsvar for touchpoints:** "Brugeren er en medarbejder, så 'kontakten' er med interne systemer og kolleger. Vi brugte modellen til en intern rejse. En renere version ville have færre touchpoints og lægge Excel-arbejdet under dem."

**Hvad kunne følge op:** en rejse for freelanceren (venter → rykker → får plan → svarer), en TO-BE-rejse og en brugertest af de samme punkter.

**Brugerrejse eller BPMN?** BPMN viser *hvem gør hvad i hvilken rækkefølge*. Brugerrejsen viser *hvordan det opleves af én person*. Sammen viser de, at flaskehalsen også er dér, frustrationen er.

## D2. User stories (rapport 7.3, Bilag 14)

**Hvad er det?** Et kort behov set fra en rolle: *Som [rolle] vil jeg [mål], så [værdi]*. Pensum (Lec 3): de er ikke rigtige krav, men et udgangspunkt for samtale. De siger **hvad**, ikke **hvordan**.
- **3 C'er:** Card (kortet), Conversation (samtalen), Confirmation (acceptkriterierne).
- **INVEST:** Independent, Negotiable, Valuable, Estimable, Small, Testable.
- **Acceptkriterier:** testbare betingelser for, at historien er færdig.

**De 20 stories (forkortet).** Bilaget viser 12 oprindelige og derefter rettede + 8 nye, hver med begrundelse fra interviewet.

| # | Rolle | Vil | INVEST-bemærkning |
|---|---|---|---|
| 1 | Koordinator | Én samlet proces, der kan lukkes uden at vente | Ikke Small; et epic |
| 2 | Koordinator | Ikke afhænge af kollegers arbejde | Svær at teste |
| 3 | Produktion | Selv bestemme, hvornår datoer sendes til holdet | God |
| 4 | Agent | Nye oplysninger fanges og afstemmes med SystemOne | Blander behov og løsning |
| 5 | Agent | Reagere hurtigt på muligheder | Ikke testbar; bilaget kalder det selv kultur |
| 6 | Artist | Holdet får korrekte datoer i tide | OK |
| 7 | Musiker/crew | Overblik på tværs af bureauer | Uden for systemets rækkevidde |
| 8 | Musiker/crew | Én måde at svare ja/nej/afventer | God |
| 9 | Musiker/crew | Alle datoer fra alle arbejdsgivere ét sted | Som #7; mærket "Skal valideres" |
| 10 | Koordinator | Rette data ét sted | Overlapper #12 |
| 11 | Koordinator | Undgå print til godkendelse | Lidt løsningsnær |
| 12 | Koordinator | Mindre spildt arbejde pr. runde | Overlapper #10 |
| 13 | Koordinator | Genbruge forrige modtagerliste | God |
| 14 | Koordinator | Holdafstemning som eksplicit trin | Løsningsnær |
| 15 | Koordinator | Lukke ved frist og overdrage resten | God |
| 16 | Koordinator | Se, hvem der har fået hvilken version | God |
| 17 | Produktion | Udgive kun til udvalgte roller | God |
| 18 | Produktion | Versioner pr. person | God |
| 19 | Musiker/crew | Se, at en plan er på vej | God, men ikke bygget |
| 20 | Musiker/crew | Få besked, når en dato ændres | God |

**Styrker:** ens format, tydelig værdi, begrundet i interviewet, og rettelserne viser en rigtig bearbejdning.
**Svagheder**
- **Ingen acceptkriterier i bilaget**, selv om jeres eget krav I3 (Must) kræver dem. De findes i repoet i `specs/*/spec.md`.
- Ingen estimat eller prioritet i bilaget.
- Rapporten siger **fire roller**; bilaget har også **artist**. Samme rolle hedder skiftevis production manager, PM og produktionsansvarlig.

**Sådan ser et acceptkriterium ud hos jer** (main, `specs/002-shows/spec.md`, US1):
> **Given** et eksisterende show, **When** samme show kommer med ny dato, men samme setup, venue og by, **Then** matches det som "Ændret" med den gamle og nye dato, og der oprettes ikke et nyt show.

Brug det eksempel, hvis eksaminator spørger. Det viser, at historierne blev testbare i Spec Kit.

## D3. Kravspecifikation (Bilag 15)

**Hvad er det?** Listen over, hvad systemet skal kunne (**funktionelt**), og hvor godt eller under hvilke rammer (**ikke-funktionelt**). Gode krav er korrekte, præcise, komplette, konsistente og kan verificeres (Lec 3).

| Gruppe | Antal | Type | Eksempler |
|---|---|---|---|
| **A1-A9** arkitektur | 9 | Mest ikke-funktionelt/ramme | A1 tre lag, A4 frontend kun via API, A5 udskiftelig db/frontend (Could), A6 udskiftelige lag (Should), A7 udskifteligt importmodul, A8 SystemOne er sandheden |
| **T1-T16** teknisk | 16 | Ikke-funktionelt/ramme | T2-T3 Docker/Compose, T4 healthcheck, T11 validering, T12 adgang i API'et, T14 GDPR, T15 1000 shows/40 artister/500 freelancere |
| **F1-F26** funktionelt | 26 | Funktionelt | F1 upload, F3 foreslå rettelser, F13 mail til freelancere, F14 koordinator venter ikke, F23 svar, intet svar = kan |
| **I1-I26** internt | 26 | **Projektkrav**, ikke systemkrav | I1 Spec Kit-flow, I3 INVEST, I13 log over alle prompts, I26 dokumenteret sikkerhed |

**Prioritering:** A: 6 Must/2 Should/1 Could. T: 12/3/1. F: 19/6/1. I: 25/1/0. **Ingen Won't.** Når tre ud af fire funktionelle krav er Must, prioriterer listen næsten ikke. Pensum: Must = uden dette er produktet en fiasko.

**Sporbarhed.** God start: hvert krav har ID og som regel en kilde. Kæden, man ønsker: *interview → user story → krav → spec → kode → test*.
- Rapport 8.1 bruger **A1, A4, A5 og A6** til at begrunde trelagsarkitekturen. A7 bærer adapteren, A8 dataejerskabet.
- Specs i repoet henviser til både stories (#) og F-numre. Her er sporbarheden bedre end i bilaget.
- **Mangler:** kobling krav ↔ story i bilaget, testkriterium pr. krav (pensums skabelon har den kolonne), F7 og F11 har ingen kilde, og T15 siger "uden mærkbar ventetid", som ikke kan måles. I spec 002 blev det skærpet til under 1 sekund (SC-006).

**Er kravene opfyldt i den afleverede kode?** Dette er vigtigt og står ikke i rapporten:

| Krav | Prioritet | Status i main |
|---|---|---|
| **F16** tourplan som weblink og PDF | Must | **Ikke bygget.** Specs 002 og 003 sætter det uden for scope. Der findes en printside til agenten og en mail/side med shows til freelanceren |
| **F17** version med og uden honorar | Must | **Ikke som to tourplaner.** Printet har honorar; alt til freelancere er uden. Artisten får ingen tourplan fra systemet |
| **F19** automatisk datarensning | Must | **Ikke bygget.** Uden for scope i spec 002. Importen fjerner mellemrum og matcher uden hensyn til store/små bogstaver, men retter ikke AKKC, TBC eller 0 |
| F24 se at plan er på vej | Should | Ikke fundet i koden |
| F25 statistik | Should | Ikke bygget (uden for scope i 002, 003 og 004) |
| F26 kalendersynk | Could | Ikke bygget |
| I6 README med arkitekturdiagram + CONTRIBUTE.md | Must | Ikke fundet i main |
| I13 log over alle prompts | Must | Bilag 24 er et udvalg på 8 |
| I26 sikkerheden dokumenteres, fx mod OWASP Top 10 | Must | Ikke fundet. Den *uafhængige* gennemgang er rapportens egen anbefaling før drift, ikke kravet |

**Ærligt forsvar for F16/F17:** "Vi ændrede løsningen undervejs. I stedet for en PDF får hver freelancer en mail med sine egne shows og et link til at svare. Både mail og side er uden honorar. Det dækker en stor del af behovet bag kravet. Men de to færdige tourplaner, med og uden honorar, mangler, og vi burde have opdateret kravspecifikationen. 'Funktionelt færdigudviklet' er derfor for stærkt; kerneflowet fra import til freelancerens svar er færdigt."

## D4. Kvalitetsattributter (rapport 7.3, Bilag 18)

**Hvad er det?** Egenskaber, der siger, *hvor godt* systemet skal være. SWA 07 bruger seks: performance, scalability, availability, security, maintainability og cost. De er briller at vurdere arkitektur med, og de trækker mod hinanden (trade-offs).

**Et scenarie har seks felter:** kilde → stimulus → miljø → artefakt → respons → responsmål. Målet skal være et tal, ja/nej eller en grænse.

| Jeres attribut | Mål i Bilag 18 | Er den en "rigtig" kvalitetsattribut? |
|---|---|---|
| **Effektivitet** | 15 planer på højst 5 arbejdsdage, mindst 50 % mindre arbejdstid pr. plan | **Nej, et procesmål.** Performance handler om systemets svartid og kapacitet, ikke ugers ventetid |
| **Korrekthed** | Ingen faktuelle fejl, mindst 95 % af kosmetiske fejl rettes automatisk | **Tættest på.** Ikke på pensums liste, men ISO 25010 har functional correctness *(ud over pensum)* |
| **Gennemsigtighed** | Status synlig for alle, ingen rykkere, synlig ansvarlig | **Nej, ikke på listen.** Nærmest brugervenlighed/overblik |

**Konklusion:** I valgte tre **forretningsnære succeskriterier** og kaldte dem kvalitetsattributter. Styrken er, at de kommer fra kunden, har mål og har en klar rangorden: **korrekthed har veto over effektivitet**. Det er en ægte trade-off. Svagheden er, at de ikke styrer arkitekturvalg direkte og mangler de seks felter.

**Pensums attributter, som arkitekturen faktisk bygger på:** *maintainability* (lag, udskifteligt importmodul, A5-A7) og *security* (adgang i API'et, validering, T11-T13). Sig det selv, før eksaminator gør.

**Et scenarie omskrevet rigtigt (lær det udenad)**

| Felt | Korrekthed ved import |
|---|---|
| Kilde | Koordinatoren |
| Stimulus | Uploader en ny fil, hvor et kendt show har fået ny dato |
| Miljø | Normal drift, ugens runde |
| Artefakt | Importmodulet i backend |
| Respons | Genkender showet, viser gammel og ny dato, opretter ingen dublet |
| Responsmål | 0 dubletter; 10 ændrede og 5 nye rækker genkendes præcist (SC-002 i spec 002) |

**Er målene nået?** 50 % og 5 dage er aldrig målt. 95 % automatisk rettelse kan ikke være nået, for F19 er ikke bygget. "Ca. halvt så stor model" blev 22 → 12 aktiviteter = 45 %. Bilag 18 siger 33 i AS-IS, fordi det også tæller beslutningspunkter.

## D5. Spec-driven development med Spec Kit (rapport 9.1-9.2, 9.6)

**Hvad er det?** Man skriver, hvad der skal bygges, før AI skriver kode. Specifikationen er kilden, koden er resultatet.

| Trin | Hvad det gør | Hos jer (main) |
|---|---|---|
| **Constitution** | Faste principper | Seks principper; fra 1.2.0 (02/12) til 3.0.0 (05/12) |
| **Specify** | Hvad og hvorfor: stories, acceptscenarier, succesmål | Seks features, 001-006 |
| **Clarify** | Spørgsmål, der lukker huller | Brugt; "Clarifications" i specs. Rapport 9.1 nævner det ikke |
| **Plan** | Hvordan: teknik, datamodel, kontrakter | plan.md, data-model.md, contracts |
| **Tasks** | Tjekliste pr. story | Alle færdige på nær én i 006 |
| **Analyze** | Tjekker dokumenterne mod hinanden, retter intet | Kørt på 001-004 og 006. Seks fund på bemanding, 1 kritisk |
| **Implement** | Skriver koden | Claude Code |
| **Converge** | Sammenligner kode og spec og tilføjer manglende tasks | Fandt en fil over størrelsesgrænsen (T062, stadig åben) |

**To gode historier**
- **Constitution 1.x lignede en bankapp.** Der stod "Det er en bankapplikation" og regler om pengeoverførsler. AI gættede ud fra navnet. Efter prompt 2 blev den rettet til kunden i 2.0.0. *Pointe:* AI fylder huller med gæt, og mennesket skal læse med.
- **Analyze på bemanding (06/12)** fandt et kritisk hul: en freelancer, der blev fjernet fra et show, fik ingen besked. Det blev rettet samme aften. Det er jeres mest konkrete bevis for, at trinnet gav værdi.

**Tre påstande i rapporten, der skal nuanceres (kontrolleret i git-loggen)**

| Rapporten | Main viser |
|---|---|
| 9.6: Analyze gav kritiske fund, **før der blev skrevet kode** | Sandt for 001, 002 og 006. **Ikke** for 003 og 004, hvor analyze blev gemt efter den første kode. Det kritiske fund om bemanding kom altså *efter* koden (kode 21:36-21:44, analyse 21:49) |
| 9.6: Converge fandt **løbende flere** overtrædelser | Jeg finder kun ét converge-resultat i repoet: 006, én opgave |
| 9.1: Hver feature har **egen branch** | Gælder 001-003. Specs 004-006 siger selv `main` (ingen egen branch) |

**Styrker:** sporbar beslutningsgang, AI får rammer, en ny udvikler kan læse sig ind.
**Svagheder:** mange dokumenter; værdien er ikke sammenlignet med et forløb uden (9.6); og flowet blev **ikke altid fulgt**. Dele af 002 og 003 blev dokumenteret 11/12, dage efter de var bygget. Specs siger det selv.
**Svar:** "Vi byggede nogle rettelser direkte efter en klikgennemgang og opdaterede spec bagefter. Det er et brud på metoden. Vi valgte at skrive det åbent i spec'en frem for at lade kode og spec glide fra hinanden."

## D6. AI, prompts og ejerskab (rapport 3.6, Bilag 20-22, 24)

**Pensum:** brug AI som hjælper, men gruppen ejer krav og beslutninger. Kontrollér, før du stoler på det. Beskyt casedata. Lad ikke AI rette sin egen opgave. En god prompt har rolle, opgave, krav og instruktioner.

| Prompt | Dato | Kerne |
|---|---|---|
| 1 BMC | 27/11 | "du må ingen svar give" – godt eksempel på jeres AI-regel |
| 2 Constitution (B20) | 02/12 | Stack, dokumentation, kode, test, arbejdsform |
| 3 Kundekontekst (B21) | 04/12 | Læs ClickUp; kun produkt og kunde |
| 4 Fundament (B22) | 04/12 | Docker, login, brugere |
| 5 Freelancer-login | 04/12 | Engangskode på mail, ingen app |
| 6 Shows og import | 05/12 | Ingen dubletter, krydstjek på flere felter |
| 7 Kontrol mod BPMN | 05/12 | BPMN TO-BE er sandheden |
| 8 Analyze | 06/12 | "Kør analyze på bemanding" |

**Vurdering af promptene:** 2 og 6 er konkrete med klare krav. 4 indeholder fagfejlen **TOTP** (kode fra en autentificeringsapp), som blev rettet i 5 til en **engangskode på mail**. De mangler rolle og acceptkriterier; det sidste kom i Specify.

**Hvem besluttede hvad?** Rapporten siger, at AI ikke valgte løsning eller features. Prompt 6 og 7 støtter det. Men *analyze* og *clarify* har påvirket detaljer, og ét valg i spec 002 er taget ud fra BPMN, fordi et spørgsmål ikke blev besvaret. Præcis formulering: "Vi bestemte retningen og features. AI foreslog detaljer og skrev koden. Vi prøvede løsningen i browseren og holdt den op mod BPMN, men vi har ikke skrevet ned, hvem der gennemgik hvad."

## D7. Test og produktionsparathed (rapport 9.5)

- **Verifikation** = bygget rigtigt ift. spec. **Validering** = det rigtige ift. brugerens behov (Lec 11).
- I er stærke på verifikation: 28 testfiler mod en rigtig PostgreSQL. Tallet ca. 400 passer med 402/402 i 006's tasks. Der er ca. 170 skrevne testblokke; resten laves automatisk af en **matrix**, der prøver 57 API-kald med hver rolle (`permissions.test.js`). Over halvdelen af de 400 er altså adgangstjek. Kend den forskel. *Testene er ikke kørt igen i denne gennemgang.*
- I er svage på validering: ingen brugertest og ingen automatiske frontendtests. Frontenden er prøvet i hånden, og det er kun kort noteret i rapport 9.5 og opgavelisterne (005 og 006).
- AI skrev både kode og tests. Pensum advarer om det. *Modvægt:* acceptscenarier fra jeres egne krav, kundedemo, manuel klikgennemgang.
- **Før drift mangler:** hosting, mailserver, Entra ID og uafhængig sikkerhedsgennemgang (kap. 11). Efter Lec 12 også: databackup/restore, overvågning, rollback, oplæring og en ejer.
- **Go-live-forslag:** *pilot* med én agent og få artister, derefter faseopdelt. Lav risiko og giver den måling, I mangler.

## D8. Diskussion, konklusion og perspektivering (kap. 10-12)

- **Hovedpointe:** ventetiden mellem trin er problemet, ikke antallet af opgaver. Derfor flyttes holdafstemningen.
- **Alternativer drøftet:** vente på API, flytte ansvar uden IT, eller bruge SystemOnes egen segmentering. Godt afsnit; brug det aktivt.
- **Trade-off:** hurtig gevinst nu mod dobbeltrettelse og risiko for to datasæt, indtil der er API.
- **Tidsplan:** seks måneder til generation 2. Det er en vurdering uden beregning.
- **Næste skridt:** API, afprøvning med medarbejdere, bevar kontakten.

---

# E. Kontrol af citater og tidskoder

Alle 61 henvisninger i rapporten til Bilag 2 og 3 er slået op i transskriptionerne (ikke i lyden). Alle tidskoder findes, men disse steder **støtter ikke helt** påstanden:

| # | Sted | Rapporten siger | Kilden siger | Alvor |
|---|---|---|---|---|
| 1 | 6.1 (58:34-59:31) | Holdafklaring tager 1 uge til 10 dage | "en uge … tre måneder" (58:34); 10 dage (59:31). Bilag 12 har det rigtigt | **Høj** |
| 2 | 6.2 (59:31) | Nyt show kommer, *efter* planen er sendt | Det sker under godkendelsen, så planen **aldrig** kommer ud | **Høj** |
| 3 | 5.1.1 | SystemOne tilbyder ikke et API | Der er API til offentlige shows (B2 25:59, 01:35:46; Bilag 25), men ikke til de data, I skulle bruge | **Høj** |
| 4 | 9.5 (B2 2:31) | "På mødet blev det afstemt", at det skal kunne sættes i drift | Gruppens egen forklaring, ikke en aftale | **Høj** |
| 5 | 5.1.3 (48:36) | Tavshed = ja; ikke skrevet nogen steder | Stedet handler om bookede perioder. Standardmailen siger det direkte (01:32:55). Brug 01:07:00 og 01:32:55 | Mellem |
| 6 | 5.1.3 og 7.1 (B3 56:23) | Mødet bekræfter tavshed = ja | Uklart sted. Brug **B3 1:05:55-1:06:06** | Mellem |
| 7 | 5.3 (54:55) | Dobbeltrettelse skyldes ofte Excel-formatering | Man retter SystemOne, så fejlen ikke kommer igen | Mellem |
| 8 | 5.1.3 (51:36) | Faste skrivemåder giver få fejl i CSV | Skrivemåderne er netop grunden til, at Excel skal renses | Mellem |
| 9 | 5.1.1 (19:21) | Beholder SystemOne, fordi artister og freelancere kender det | Der står, at de har lagt alle æg i den kurv | Mellem |
| 10 | 5.1.1 (01:30:46) | Outlook er artisters og freelanceres foretrukne kanal | Handler om freelancere og mail; artister nævnes ikke | Mellem |
| 11 | 4.3.4 (12:14) | Går ud over **kunderne** | Går ud over **freelancerne** | Mellem |
| 12 | 1, 6.1, 6.2 | 30 timer pr. runde / pr. måned | 10 timer pr. **uge** × 3; først sagt 40-50. Et skøn | Mellem |
| 13 | 5.2.2 (01:07:00) | "inden for tidsfristen" | Ingen frist nævnt i dagens proces | Lav |
| 14 | 5.4 (38:19) | 40 % erfaring | 40 % holdningsbaseret | Lav |
| 15 | 5.3 (33:08) | "Excel bøvler" | Sammentrukket: Excel er godt, men bøvler tit | Lav |
| 16 | 5.3 (01:39:09) | "det bliver lige pludselig vores skyld" | "Det bliver **sådan** lige pludselig vores skyld, **eller vores problem**" | Lav |
| 17 | 12 (B3 1:12:48) | Relevant for andre problemer hos The Bank | Koordinatoren ville vise den til chefen for produktionen | Lav |
| 18 | 1 (05:48) | Alle tre konkurrenter skærer ned | Ved nedskæringer nævnes Warner og Universal, ikke Sony | Lav |
| 19 | Bilag 18 (52:31, 58:34) | Folk møder ikke op; status kræver, at man spørger | Første står ved 52:48. Andet står ikke dér | Lav |

**Samlet forsvar:** "Hovedfundene holder: citatet om holdafstemning, de fem dage og dødsspiralen er rigtige. Vi har nogle upræcise henvisninger, og nr. 1 trækker faktisk imod os selv: ventetiden kan være værre, end vi skrev."

**Bilagsnumre, der ikke passer**

| Rapporten | Virkeligheden |
|---|---|
| Bilag 23 = promptlog | Filen hedder **Bilag 24**. Der er ingen fil med nr. 23 |
| Bilag 24 = screenshots | Kun i rapporten |
| Bilag 26 = skabeloner fra The Bank | Filen Bilag 26 + 27 er **arkitekturdiagrammer**. Skabelonerne er ikke i mappen |

Have de rigtige numre klar på en seddel.

---

# F. Røde flag med ærligt forsvar

Sorteret efter, hvor farlige de er.

| # | Rødt flag | Ærligt svar |
|---|---|---|
| **1** | "Funktionelt færdigudviklet", men Must-kravene **F16, F17, F19** er ikke bygget | "Kerneflowet fra import til freelancerens svar er færdigt. Holdet får mail og link uden honorar i stedet for en PDF. De to færdige tourplaner og den automatiske rensning mangler. Vi burde have ændret prioriteten i kravlisten." |
| **2** | Underspørgsmål 3 lover **to målgrupper**, brugerrejsen har én | "Rigtigt. Vi havde kun adgang til koordinatoren, og en opdigtet freelancerrejse ville være gæt. Freelancernes behov er med i user stories, men set gennem koordinatoren." |
| **3** | Løsningen flytter ansvar til **produktionen**, som aldrig er interviewet | "Det er vores største antagelse. Kunden foreslog det selv og talte om nye aftaler på midtvejsmødet, men sagde også, at det ikke var helt løst. Produktionen skal sige ja, før det går i drift. Det skriver vi i 3.7." |
| **4** | **Ingen brugertest**; AI skrev kode og tests | "Vi har verificeret mod spec, men kun valideret gennem én demo. Næste skridt er en pilot med rigtige brugere." |
| **5** | SystemOne planlægger **selv** en availability-funktion (Bilag 25), og kunden vil helst have **én platform** | "Vi nævner segmentering og API i diskussionen, men burde have nævnt den funktion. Der er ingen dato. Ansvarsflytningen kan bruges, uanset hvilket system der vinder." |
| **6** | "**Produktionsklar**", men fire trin mangler | "Koden kører samlet i Docker og er testet. Drift kræver hosting, mail, Entra ID og sikkerhedstjek. Derfor skriver vi 'inden for vores kompetencer'. Mit svar i dag er: klar til en lille pilot, når drift og sikkerhed er på plads, ikke til fuld drift." |
| **7** | Eget krav: **50 %** færre trin. Resultat: 45 % | "Det nåede vi ikke, og vi burde have skrevet det. Antal trin er heller ikke det bedste mål; ventetiden er." |
| **8** | Kvalitetsattributterne er **procesmål** og ikke seksfelts-scenarier | "De er kundens succeskriterier. Arkitekturens egentlige attributter er maintainability og security. Jeg kan vise et scenarie i rigtig form." (Se D4) |
| **9** | **AI-tekst efterladt** i Bilag 18: "I mangler nogle målinger …" mod reglen om ingen copy-paste. Bilaget nævner selv Claude, men kun til at finde tidsstempler | "Det er en fejl fra vores side. Afsnittet skulle have været skrevet om. Indholdet er rigtigt: vi mangler en baseline." Sig kun om AI-brugen, hvad I har aftalt i gruppen |
| **10** | **Promptloggen** er et udvalg og stopper 06/12; Bilag 22 er rettet ift. loggen (TOTP → one-time pass) | "Opgaven bad om et beskrivende udvalg. Vores eget krav om alle prompts nåede vi ikke. TOTP var en fagfejl, vi rettede i næste prompt; det originale står i Bilag 24." |
| **11** | **Commits** er næsten kun fra én person (534 af 537), med de andre som faste co-authors | "Co-author-linjerne er en fast regel i vores constitution og viser ikke, hvem der skrev hvad." Fortæl derefter konkret og sandt, hvad du selv og de andre lavede. Materialet viser det ikke, så aftal det i gruppen |
| **12** | Dele af specs er **skrevet efter koden** | "Ja, og det står i spec'en. Analyze kom også efter koden i 003 og 004, så 'før der blev skrevet kode' i 9.6 gælder ikke alle features." |
| **13** | "**Kun en ændring i adapteren**", når API'et kommer | "For stærkt. Showdata kommer ind ét sted, så resten kan blive stående. Men der skal laves login til API'et, hentning, fejlhåndtering og nyt match på id." |
| **14** | **Insider** i gruppen, som selv havde lavet tourplan-skabelonen | "Det gav hurtig forståelse og en risiko for at se det, vi ventede. Vi nævner det i 3.7. Modvægten var procestegningen og midtvejsmødet." |
| **15** | "Én interviewperson", men optagelsen tyder på **to** medarbejdere (B2 01:10:09, B3 46:04) | "Koordinatoren var hovedkilden. En kollega ser ud til at være med i samtalen, og talerne er ikke markeret. Det burde stå klart." (Sylvester: bekræft, hvad der er rigtigt) |
| **16** | **Persondata:** interview og møde læst af AI; accept først spurgt til sidst | "Vi fik mundtlig accept til AI-transskription. Vi burde have spurgt først og anonymiseret, før vi brugte teksten i andre værktøjer." |
| **17** | Problemformuleringen er **løsningslåst**, konklusionen organisatorisk | "Opgaven krævede et IT-produkt. Analysen viste, at IT ikke er nok, og det konkluderer vi i stedet for at pynte." |
| **18** | **Ugentlig** runde er oftere end i dag; tiden er ikke regnet ud | "Runderne bliver mindre, fordi kun ændringer vises. Men det er ikke målt, og kunden foreslog hver anden uge. Rytmen bør afprøves i en pilot." |
| **19** | Næsten **alt er Must**, ingen Won't | "Vi blandede eksamenskrav og kundekrav. I dag ville jeg skille dem ad og skrive Won't på fx SMS og cloud-hosting." |
| **20** | User stories **uden acceptkriterier**; fire roller mod fem | "De ligger i spec-filerne som Given/When/Then. Bilaget burde have vist dem. Artisten er med som interessent, men er ikke bruger af systemet." |
| **21** | Videnskabsteorien har **ingen navngiven position** og ingen metodelitteratur | "Vi arbejder fortolkende med ét casestudie. Det burde vi have skrevet med kilde." |
| **22** | Bilagsnumre er forskudt, skabeloner mangler; rapporten siger Claude, bilaget Whisper | "Det er en redaktionsfejl. Lyden blev til tekst med Whisper ifølge bilaget. Promptloggen er Bilag 24." |
| **23** | "**Fejl reduceres**" kan ikke dokumenteres | "Korrekt, vi har ingen baseline, og det står i 7.3. Man kunne tælle rettelser i de næste runder; kravet om statistik, F25, er tænkt til det." |

**Gylden regel:** indrøm kort, sig hvorfor, sig hvad du ville gøre nu. Brug højst 20 sekunder på fejlen og resten på læringen.

---

# G. Hvor hænger det sammen?

- **Rød tråd:** interview → BPMN AS-IS og brugerrejse → waste og 5 Whys → TO-BE → user stories og krav → constitution/spec → kode → test.
- **Brugerrejse → user stories:** tp 8 blev til #3, #14 og #15. Tp 6 blev til #4. Tp 3-4 blev til #10.
- **Krav → arkitektur:** A1/A4 gav lagene, A7 adapteren, A8 dataejerskabet.
- **Værdier → regler:** "menneskelig kontakt" blev til constitution I: intet sendes fuldautomatisk til artister, musikere eller crew.
- **Pensumsteder:** brugerrejse i Thomsen kap. 2, 3, 6 og Lec2 · krav, INVEST, 3 C'er og MoSCoW i Lec 3 · Spec Kit i "AI og case" slide 44-54 og "Spec driven II" · test i Lec 11 · ibrugtagning i Lec 12 · kvalitetsattributter i SWA 07.
