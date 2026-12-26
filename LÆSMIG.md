# Eksamenstræner

**Åbn `index.html` i Chrome** (dobbeltklik). Siden virker uden internet, og intet bliver sendt nogen steder hen.
Din fremgang gemmes i den browser, du bruger, så brug den samme hver gang.

| Mappe/fil | Indhold |
|---|---|
| `data/*.json` | Emnekort, quiz og eksamensspørgsmål |
| `materialekort/*.md` | Rapporten og pensum skrevet om til læsbar tekst |
| `materialekort/tjekliste/*.json` | Hvad der er læst i hver fil, og hvordan huller blev løst |
| `billeder/` | Jeres egne bilag som billeder |

Retter du i `data/` eller `materialekort/`, så kør `node build.mjs` bagefter. Den kontrollerer indholdet og laver `data.js`.
`node test.mjs` tester logikken bag styrkekortet.
