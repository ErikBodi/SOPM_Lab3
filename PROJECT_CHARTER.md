# PROJECT CHARTER
## Demon Bluff – Web & Mobile

**Proiect:** Demon Bluff  
**Disciplina:** SOPM  
**Echipa:** Salahorii  
**Data inițială:** 19.11.2026  
**Ultima actualizare:** 03.12.2026  
**Status:** Implementare web și mobilă realizată; validare finală pe dispozitive mobile  
**Versiune aplicație mobilă:** 1.6.0

---

## 1. Descrierea proiectului

Demon Bluff este un joc de investigație în care jucătorul analizează probe, declarații și informații despre suspecți, utilizează abilitățile aliaților și formulează acuzații pentru a identifica demonul ascuns.

Jocul cuprinde cinci cazuri de investigație și utilizează un sistem de randomizare a ordinii cazurilor și suspecților, un jurnal al acțiunilor, un sistem de scor și evaluare prin stele, efecte vizuale, muzică și sunete. Fundalul poate fi selectat manual sau adaptat dinamic în funcție de vremea locală.

Versiunea web inițială este dezvoltată în React și Vite, pe baza unei arhitecturi modulare, conform schemei bloc a aplicației. Proiectul a fost extins prin implementarea unei versiuni mobile în React Native și Expo, configurată pentru Android și iOS și rulabilă în mediul de dezvoltare Expo Go. Adaptarea păstrează mecanicile jocului și utilizează componente, resurse grafice, servicii audio și de localizare compatibile cu platformele mobile.

În ultima etapă, meniul principal a fost optimizat pentru ecranele verticale, prin introducerea unei ilustrații dedicate telefoanelor, iar fereastra de reguli a fost restructurată pentru a permite derularea tactilă a textului. Schema bloc inițială documentează versiunea web; arhitectura mobilă este descrisă separat în secțiunea 4.

## 2. Scopul proiectului

Realizarea unui joc interactiv de investigație, accesibil din browser și de pe dispozitive mobile, care oferă o experiență variată prin randomizarea cazurilor și personajelor, o interfață intuitivă și mecanici de joc bazate pe analiză, deducție și luarea deciziilor. Se urmărește păstrarea unei experiențe de joc coerente între platforme și adaptarea interfeței la dimensiunile ecranului și la interacțiunile tactile.

## 3. Obiective

- Implementarea unei interfețe web cu meniu principal, regulament, ecran de joc și ecran de rezultate.
- Integrarea celor cinci cazuri (niveluri), a suspecților, aliaților, probelor și instrucțiunilor pentru abilități.
- Integrarea API-ului extern Random.org pentru randomizarea ordinii cazurilor și suspecților.
- Implementarea randomizării locale prin algoritmul Fisher-Yates, ca alternativă la serviciul extern.
- Implementarea logicii jocului: selectarea suspecților, utilizarea abilităților, formularea acuzațiilor și progresia între cazuri.
- Implementarea jurnalului de acțiuni și a sistemului de scor și stele.
- Integrarea API-ului Open-Meteo pentru fundalul dinamic, cu posibilitatea selectării manuale a fundalului.
- Integrarea muzicii, efectelor sonore, animațiilor și comenzilor rapide de la tastatură.
- Testarea funcționalităților, inclusiv în situația în care serviciile externe nu sunt disponibile.
- Implementarea versiunii mobile prin React Native și Expo, cu configurare pentru Android și iOS și testare prin Expo Go.
- Adaptarea meniului principal la orientarea ecranului, utilizând o imagine verticală pentru portret și imaginea originală pentru ecranele orizontale.
- Remedierea derulării tactile în fereastra de reguli și menținerea accesibilității butonului de închidere.
- Respectarea zonelor de siguranță ale ecranului și verificarea dimensiunilor meniului prin teste unitare.

## 4. Arhitectura aplicației

### 4.1. Versiunea web inițială – conform schemei bloc

Aplicația este organizată în module distincte pentru inițializare, interfață, logică de joc, date, randomizare, fundal, sunet și funcționalități auxiliare.

| Modul | Fișiere | Rol |
|---|---|---|
| Inițializare | `index.html`, `main.jsx`, `App.jsx` | Inițializarea aplicației React, alegerea ecranului activ și aplicarea fundalului. |
| Interfață | `MainMenu.jsx`, `RulesDialog.jsx`, `GameScreen.jsx`, `Toolbar.jsx`, `SuspectCard.jsx`, `Journal.jsx`, `GameSummary.jsx`, `MusicControls.jsx` | Afișarea meniului, regulilor, suspecților, probelor, acțiunilor, jurnalului, rezultatelor și controalelor audio. |
| Logica jocului | `useGame.js`, `gameReducer.js` | Gestionarea stării, regulilor, abilităților, acuzațiilor, scorului și progresiei. |
| Cazuri și personaje | `cases.js` | Definirea celor cinci cazuri, suspecților, aliaților, probelor și instrucțiunilor pentru abilități. |
| Randomizare | `shuffle.js` | Randomizarea cazurilor și suspecților prin `shuffleWithRandomOrg()` și `shuffleLocal()`. |
| Fundal și vreme | `useBackground.js`, `weather.js` | Selectarea fundalului manual sau dinamic, obținerea locației și a datelor meteo prin Open-Meteo. |
| Sunet | `music.js`, `sfx.js` | Gestionarea celor trei melodii de fundal, volumului și efectelor sonore prin Web Audio API. |
| Efecte și hook-uri auxiliare | `effects.js`, `useKeyboardShortcuts.js`, `useReveal.js` | Efecte vizuale, comenzi rapide de la tastatură și afișarea elementelor la intrarea în zona vizibilă. |

### Fluxul de funcționare al versiunii web

1. `index.html` furnizează elementul `root`, iar `main.jsx` pornește aplicația React.
2. `App.jsx` coordonează afișarea meniului sau a ecranului de joc și gestionarea fundalului.
3. La pornirea jocului, `useGame.js` utilizează datele din `cases.js` și modulul `shuffle.js` pentru ordonarea cazurilor și suspecților.
4. Acțiunile jucătorului sunt gestionate prin `useGame.js`, iar regulile și actualizările stării sunt procesate prin `gameReducer.js`.
5. Componentele interfeței afișează starea jocului, suspecții, probele, jurnalul și rezultatele. Modulele audio și vizuale completează interacțiunile.
6. În paralel, modulul de fundal gestionează selecția manuală sau dinamică, utilizând datele meteo atunci când este necesar.

### 4.2. Versiunea mobilă – React Native și Expo

Versiunea mobilă utilizează componente React Native în locul elementelor HTML și CSS specifice browserului. Configurația Expo și înregistrarea componentei rădăcină permit rularea în Expo Go și pregătirea aplicației pentru Android și iOS. Logica jocului rămâne separată de componentele de prezentare.

| Modul | Fișiere / resurse | Rol |
|---|---|---|
| Inițializare și configurare | `index.js`, `App.js`, `app.json`, `package.json` | Înregistrarea aplicației prin Expo, coordonarea ecranelor și configurarea platformelor. |
| Interfață mobilă | `src/components/MainMenu.js`, `RulesDialog.js`, `GameScreen.js`, `Toolbar.js`, `SuspectCard.js`, `Journal.js`, `GameSummary.js`, `MusicControls.js`, `ui.js` | Afișarea interfeței folosind componente native și gestionarea interacțiunilor tactile. |
| Meniu adaptiv | `src/components/menuLayout.js`, `menuLayout.test.js` | Calcularea dimensiunilor imaginii și a spațiului pentru butoane; teste pentru diferite dimensiuni de ecran. |
| Resurse grafice | `src/data/avatars.js`, `assets/images/interface.jpg`, `assets/images/interface-mobile.png` | Încărcarea statică a imaginilor și selectarea ilustrației meniului în funcție de orientarea ecranului. |
| Logica jocului și randomizare | `src/game/useGame.js`, `gameReducer.js`, `shuffle.js`, `src/data/cases.js` | Gestionarea cazurilor, personajelor, stării jocului, abilităților, acuzațiilor și scorului. |
| Fundal și localizare | `src/background/useBackground.js`, `weather.js`, `src/theme/themes.js` | Acces la locație cu permisiunea utilizatorului prin Expo Location, interogarea Open-Meteo și gestionarea temelor. |
| Audio | `src/audio/player.js`, `music.js`, `sfx.js` | Redarea muzicii și a efectelor sonore prin Expo Audio. |
| Efecte vizuale | `src/components/FxOverlay.js`, `src/game/effects.js` | Afișarea efectelor vizuale asociate acțiunilor jocului. |
| Testare | `src/components/menuLayout.test.js`, `src/game/gameReducer.test.js` | Verificarea calculelor de layout și a logicii jocului prin Vitest. |

### 4.3. Optimizări recente pentru dispozitive mobile

- **Meniu principal adaptiv:** introducerea imaginii `interface-mobile.png`, cu raport 2:3 (1024 × 1536 pixeli), pentru ecranele în orientare portret. Imaginea originală `interface.jpg` este păstrată pentru orientarea landscape.
- **Dimensionare responsivă:** utilizarea `useWindowDimensions()` și `onLayout` pentru calcularea spațiului disponibil, păstrarea proporțiilor imaginii și rezervarea spațiului necesar butoanelor START JOC și REGULI. Imaginea verticală este utilizată și în ferestrele înguste ale interfeței adaptive.
- **Tranziție vizuală:** utilizarea `expo-linear-gradient` pentru estomparea imaginii către fundalul meniului.
- **Regulament derulabil:** separarea fundalului apăsabil (`Pressable`) de conținutul dialogului (`Modal` și `View`), astfel încât acesta să nu intercepteze gesturile de derulare. Textul este afișat într-un `ScrollView` cu înălțime flexibilă, iar butonul „Am înțeles” este plasat în afara zonei derulabile.
- **Zone de siguranță:** integrarea `SafeAreaProvider` și `SafeAreaView` pentru poziționarea conținutului în zona utilă a ecranului, evitând suprapunerea cu elementele sistemului de operare.
- **Teste de layout:** extinderea testelor pentru dimensiuni de ecran de la 360 × 640 până la 430 × 932 puncte, pentru tablete și pentru orientarea landscape. Se verifică proporțiile imaginii, centrarea și încadrarea butoanelor în spațiul disponibil.
- **Integrare Git:** remedierea marcajelor de conflict rămase în codul meniului și pregătirea modificărilor pe o copie actualizată din `main`, pentru integrarea pe branch-ul `Andrei` fără a modifica direct branch-ul principal.

## 5. Tehnologii utilizate

| Tehnologie | Rol |
|---|---|
| React | Dezvoltarea interfeței și gestionarea componentelor web. |
| JavaScript / JSX | Logica aplicației și implementarea componentelor. |
| HTML / CSS | Structura și stilizarea interfeței. |
| Vite | Mediul de dezvoltare și construire a versiunii web. |
| Random.org API | Randomizare prin intermediul unui serviciu extern. |
| Algoritmul Fisher-Yates | Randomizarea locală a cazurilor și suspecților. |
| Open-Meteo API | Obținerea informațiilor despre vreme. |
| Geolocation API | Obținerea coordonatelor utilizatorului pentru fundalul dinamic. |
| Web Audio API | Redarea și gestionarea muzicii și efectelor sonore. |
| IntersectionObserver | Detectarea intrării elementelor în zona vizibilă. |
| GitHub | Versionarea codului și colaborarea în echipă. |
| VS Code | Mediul de dezvoltare. |
| React Native | Implementarea interfeței mobile prin componente native, inclusiv `View`, `Text`, `Image`, `Pressable`, `Modal` și `ScrollView`. |
| Expo (SDK 58) / Expo Go | Configurarea, rularea și testarea versiunii mobile în mediul de dezvoltare. |
| Expo Audio | Redarea muzicii și a efectelor sonore pe mobil. |
| Expo Location | Obținerea locației cu acordul utilizatorului pentru fundalul dinamic pe mobil. |
| Expo Linear Gradient | Fundaluri și tranziții vizuale ale interfeței. |
| React Native Safe Area Context | Respectarea zonelor de siguranță ale ecranului. |
| Metro | Împachetarea codului și a resurselor grafice pentru React Native. |
| Vitest / ESLint | Teste unitare și verificarea statică a codului. |
| Node.js / npm | Instalarea dependențelor și executarea comenzilor de dezvoltare. |

## 6. Livrabile

- Aplicație web funcțională, cu cinci cazuri de investigație.
- Sistem de randomizare externă și locală.
- Sistem de acuzații, abilități, jurnal, scor și stele.
- Interfață cu fundaluri, muzică, efecte sonore și animații.
- Cod sursă modular, organizat în repository-ul proiectului.
- Documentație tehnică, Project Charter și schema bloc a aplicației.
- Demonstrație finală a jocului.
- Versiune mobilă implementată în React Native și Expo, configurată pentru Android și iOS.
- Meniu adaptiv cu imagine dedicată telefoanelor și fereastră de reguli optimizată pentru derulare tactilă.
- Teste unitare pentru layout-ul meniului și documentație actualizată cu arhitectura mobilă.

## 7. Etapele proiectului

1. Analiza cerințelor și stabilirea regulilor jocului.
2. Proiectarea arhitecturii și a interfeței aplicației.
3. Definirea cazurilor, personajelor și probelor.
4. Implementarea randomizării externe și locale.
5. Dezvoltarea logicii jocului și integrarea componentelor interfeței.
6. Integrarea fundalurilor dinamice, sunetelor, animațiilor și funcțiilor auxiliare.
7. Testarea și remedierea erorilor versiunii web.
8. Adaptarea aplicației pentru dispozitive mobile prin React Native și Expo.
9. Integrarea serviciilor audio și de localizare, a componentelor native și a resurselor grafice.
10. Optimizarea meniului pentru ecrane verticale, remedierea derulării regulilor și actualizarea testelor de layout.
11. Integrarea modificărilor în fluxul Git și pregătirea actualizării branch-ului `Andrei`.
12. Actualizarea documentației și pregătirea demonstrației finale.
13. Validarea finală a comportamentului pe dispozitive fizice și integrarea în branch-ul principal prin Pull Request.

## 8. Riscuri

| Risc | Măsură de reducere |
|---|---|
| Indisponibilitatea API-ului Random.org | Utilizarea randomizării locale prin Fisher-Yates. |
| Indisponibilitatea API-ului Open-Meteo sau refuzarea accesului la locație | Utilizarea opțiunii de selectare manuală a fundalului. |
| Erori în logica acuzațiilor, abilităților sau scorului | Testarea scenariilor de joc și a tranzițiilor dintre cazuri. |
| Restricții ale browserului privind redarea sunetelor | Testarea controalelor audio și inițializarea redării după interacțiunea utilizatorului. |
| Diferențe între React și React Native | Separarea logicii de joc de componentele specifice platformei și utilizarea modulelor Expo. |
| Decuparea imaginii sau a butoanelor pe ecrane mici | Imagine verticală dedicată, dimensionare responsivă și teste de layout. |
| Interceptarea gesturilor tactile în dialoguri | Separarea fundalului apăsabil de zona `ScrollView` și verificarea pe dispozitive fizice. |
| Incompatibilitate între Expo Go și SDK-ul proiectului | Utilizarea unei versiuni compatibile și instalarea dependențelor din `package.json`. |
| Conflicte Git la integrarea modificărilor | Pornirea de la o copie actualizată a branch-ului principal, verificarea diferențelor și rezolvarea conflictelor înainte de merge. |
| Timp limitat pentru dezvoltare | Prioritizarea mecanicilor esențiale și împărțirea responsabilităților. |

## 9. Criterii de succes

- Aplicația pornește și funcționează corect în browser.
- Toate cele cinci cazuri pot fi parcurse și finalizate.
- Cazurile și suspecții pot fi randomizați prin Random.org și prin algoritmul local.
- Abilitățile, acuzațiile, jurnalul, scorul și evaluarea prin stele funcționează corect.
- Fundalul poate fi configurat manual și dinamic.
- Muzica, efectele sonore, animațiile și comenzile rapide funcționează corespunzător.
- Aplicația nu prezintă erori critice în timpul unei sesiuni de joc.
- Versiunea React Native poate fi pornită prin Expo și accesată prin Expo Go pe un dispozitiv compatibil.
- Imaginea verticală este afișată integral pe ecrane portret, iar imaginea originală rămâne disponibilă pentru landscape.
- Butoanele meniului rămân vizibile și accesibile, iar regulile pot fi derulate prin gesturi tactile fără a ascunde butonul de închidere.
- Testele unitare de layout și ale logicii jocului se execută fără erori.

### Stadiul verificărilor la 03.12.2026

Implementarea React Native și modificările recente de interfață sunt realizate la nivel de cod. Au fost efectuate verificări de sintaxă și ale calculelor de dimensionare pentru mai multe rezoluții. Validarea completă a derulării tactile, a funcționării pe Android și iOS, a suitei de teste Vitest și a integrării finale în `main` rămâne de confirmat; aceste criterii nu sunt considerate automat îndeplinite.

### Rularea versiunii mobile

Din directorul proiectului, care conține `package.json`:

```bash
npm install
npx expo start --clear
```

Pentru testare, se scanează codul QR cu Expo Go, utilizând o versiune compatibilă cu SDK-ul proiectului. Pentru testele unitare se utilizează `npm run test:run`, iar pentru verificarea statică a codului, `npm run lint`.

## 10. Membrii echipei și contribuțiile la dezvoltarea codului

### Calin Andrei – Randomizare, cazuri, personaje și optimizarea interfeței web și mobile

- Integrarea API-ului extern Random.org în modulul `shuffle.js`, prin funcția `shuffleWithRandomOrg()`, pentru randomizarea ordinii cazurilor și suspecților.
- Implementarea randomizării locale prin funcția `shuffleLocal()`, utilizând algoritmul Fisher-Yates, ca alternativă la serviciul extern.
- Dezvoltarea și organizarea celor cinci niveluri de investigație în `cases.js`, inclusiv suspecții, aliații, probele și instrucțiunile abilităților.
- Contribuții la dezvoltarea interfeței de joc, în special la afișarea personajelor și probelor în `GameScreen.jsx` și `SuspectCard.jsx`.
- Contribuții la meniul principal și fereastra de reguli (`MainMenu.jsx`, `RulesDialog.jsx`).
- Integrarea și verificarea datelor cazurilor și a randomizării în fluxul de joc, în colaborare cu Bodi Erik.
- Optimizarea meniului principal în React Native (`MainMenu.js`), prin integrarea imaginii verticale dedicate telefoanelor și selectarea automată a resursei în funcție de orientarea ecranului.
- Realizarea și integrarea resursei grafice `interface-mobile.png` și actualizarea importurilor din `avatars.js`.
- Restructurarea ferestrei `RulesDialog.js` pentru remedierea derulării tactile și afișarea permanentă a butonului de închidere.
- Adaptarea calculelor responsive din `menuLayout.js`, actualizarea testelor din `menuLayout.test.js` și ajustarea zonelor de siguranță în `App.js`.
- Remedierea conflictelor de cod din meniul principal și pregătirea integrării modificărilor pe branch-ul `Andrei`, pornind de la versiunea actualizată din `main`.
- Actualizarea Project Charter cu arhitectura React Native, tehnologiile Expo și contribuțiile recente.

### Bodi Erik – Arhitectură, logica jocului și funcționalități auxiliare

- Inițializarea și organizarea aplicației React prin `index.html`, `main.jsx` și `App.jsx`.
- Implementarea gestionării stării și a fluxului jocului în `useGame.js`, inclusiv funcțiile `start()`, `select(id)`, `activateAbility()`, `accuse()`, `advance()` și `backToMenu()`.
- Implementarea regulilor, abilităților, acuzațiilor și calculului rezultatelor în `gameReducer.js`.
- Dezvoltarea componentelor de interfață pentru bara de instrumente, jurnal, rezultate și controale audio (`Toolbar.jsx`, `Journal.jsx`, `GameSummary.jsx`, `MusicControls.jsx`), precum și contribuții la `GameScreen.jsx`.
- Integrarea sistemului de fundal manual și dinamic în `useBackground.js` și a API-ului Open-Meteo în `weather.js`.
- Implementarea muzicii și efectelor sonore în `music.js` și `sfx.js`, utilizând Web Audio API.
- Implementarea efectelor vizuale și a funcționalităților auxiliare prin `effects.js`, `useKeyboardShortcuts.js` și `useReveal.js`.

### Sinteza responsabilităților

| Componentă | Calin Andrei | Bodi Erik |
|---|---|---|
| Inițializarea și arhitectura aplicației | — | Responsabil principal |
| API Random.org și randomizare locală | Responsabil principal | Integrare în fluxul jocului |
| Cazuri, niveluri, personaje și probe | Responsabil principal | — |
| Meniu principal, regulament și cărți de suspecți | Contribuții principale | — |
| Ecranul de joc | Contribuții la interfață și afișarea datelor | Contribuții la interfață și logica de interacțiune |
| Logica jocului, abilități, acuzații și scor | Integrarea datelor cazurilor | Responsabil principal |
| Jurnal, rezultate și controale | — | Responsabil principal |
| Fundal dinamic și API Open-Meteo | — | Responsabil principal |
| Muzică, sunete, efecte și hook-uri auxiliare | — | Responsabil principal |
| Implementare React Native / Expo | Contribuții la interfața mobilă | Repartizarea migrării inițiale de confirmat |
| Meniu adaptiv și imagine verticală pentru mobil | Responsabil pentru optimizările recente | — |
| Scroll tactil al regulamentului și zone de siguranță | Responsabil pentru optimizările recente | — |
| Teste de layout și integrare pe branch-ul Andrei | Contribuții principale | — |
| Integrare, testare și documentație | Responsabilitate comună | Responsabilitate comună |

Repartizarea responsabilităților pentru componentele suplimentare de interfață și activitățile comune, inclusiv migrarea inițială către React Native și Expo, urmează să fie confirmată de membrii echipei. Optimizările mobile recente sunt evidențiate separat de contribuțiile la implementarea web inițială.

## 11. Documente de referință

- `Schema_Bloc.pdf` – schema arhitecturii versiunii web, a modulelor și a legăturilor dintre acestea.
- Codul sursă al proiectului Demon Bluff – [repository GitHub](https://github.com/ErikBodi/SOPM_Lab3).
- Branch-ul de dezvoltare [Andrei](https://github.com/ErikBodi/SOPM_Lab3/tree/Andrei) – integrarea contribuțiilor la interfața mobilă.
- `package.json` și `app.json` – configurația versiunii React Native și Expo.
- `src/components/menuLayout.test.js` și `src/game/gameReducer.test.js` – testele unitare ale proiectului.
