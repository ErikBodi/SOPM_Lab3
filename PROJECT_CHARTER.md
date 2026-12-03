# PROJECT CHARTER
## Demon Bluff – Web & Mobile

**Proiect:** Demon Bluff  
**Disciplina:** SOPM  
**Echipa:** Salahorii  
**Data:** 19.11.2026  
**Status:** În dezvoltare

---

## 1. Descrierea proiectului

Demon Bluff este un joc de investigație în care jucătorul analizează probe, declarații și informații despre suspecți, utilizează abilitățile aliaților și formulează acuzații pentru a identifica demonul ascuns.

Jocul cuprinde cinci cazuri de investigație și utilizează un sistem de randomizare a ordinii cazurilor și suspecților, un jurnal al acțiunilor, un sistem de scor și evaluare prin stele, efecte vizuale, muzică și sunete. Fundalul poate fi selectat manual sau adaptat dinamic în funcție de vremea locală.

Versiunea web este dezvoltată în React și Vite, pe baza unei arhitecturi modulare, conform schemei bloc a aplicației. Adaptarea pentru dispozitive mobile prin React Native și Expo rămâne o direcție de dezvoltare propusă, nefiind reprezentată în schema bloc a versiunii web.

## 2. Scopul proiectului

Realizarea unui joc interactiv de investigație, accesibil din browser, care oferă o experiență variată prin randomizarea cazurilor și personajelor, o interfață intuitivă și mecanici de joc bazate pe analiză, deducție și luarea deciziilor. Pe termen ulterior, se urmărește adaptarea jocului pentru dispozitive mobile.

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
- Adaptarea ulterioară pentru Android și iOS și testarea prin Expo Go.

## 4. Arhitectura aplicației conform schemei bloc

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

### Fluxul de funcționare

1. `index.html` furnizează elementul `root`, iar `main.jsx` pornește aplicația React.
2. `App.jsx` coordonează afișarea meniului sau a ecranului de joc și gestionarea fundalului.
3. La pornirea jocului, `useGame.js` utilizează datele din `cases.js` și modulul `shuffle.js` pentru ordonarea cazurilor și suspecților.
4. Acțiunile jucătorului sunt gestionate prin `useGame.js`, iar regulile și actualizările stării sunt procesate prin `gameReducer.js`.
5. Componentele interfeței afișează starea jocului, suspecții, probele, jurnalul și rezultatele. Modulele audio și vizuale completează interacțiunile.
6. În paralel, modulul de fundal gestionează selecția manuală sau dinamică, utilizând datele meteo atunci când este necesar.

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
| React Native / Expo | Tehnologii propuse pentru versiunea mobilă. |

## 6. Livrabile

- Aplicație web funcțională, cu cinci cazuri de investigație.
- Sistem de randomizare externă și locală.
- Sistem de acuzații, abilități, jurnal, scor și stele.
- Interfață cu fundaluri, muzică, efecte sonore și animații.
- Cod sursă modular, organizat în repository-ul proiectului.
- Documentație tehnică, Project Charter și schema bloc a aplicației.
- Demonstrație finală a jocului.
- Versiune mobilă funcțională, ca livrabil propus pentru etapa de adaptare mobilă.

## 7. Etapele proiectului

1. Analiza cerințelor și stabilirea regulilor jocului.
2. Proiectarea arhitecturii și a interfeței aplicației.
3. Definirea cazurilor, personajelor și probelor.
4. Implementarea randomizării externe și locale.
5. Dezvoltarea logicii jocului și integrarea componentelor interfeței.
6. Integrarea fundalurilor dinamice, sunetelor, animațiilor și funcțiilor auxiliare.
7. Testarea și remedierea erorilor versiunii web.
8. Pregătirea documentației și a demonstrației finale.
9. Adaptarea pentru dispozitive mobile, în etapa de dezvoltare propusă.

## 8. Riscuri

| Risc | Măsură de reducere |
|---|---|
| Indisponibilitatea API-ului Random.org | Utilizarea randomizării locale prin Fisher-Yates. |
| Indisponibilitatea API-ului Open-Meteo sau refuzarea accesului la locație | Utilizarea opțiunii de selectare manuală a fundalului. |
| Erori în logica acuzațiilor, abilităților sau scorului | Testarea scenariilor de joc și a tranzițiilor dintre cazuri. |
| Restricții ale browserului privind redarea sunetelor | Testarea controalelor audio și inițializarea redării după interacțiunea utilizatorului. |
| Diferențe între React și React Native | Separarea logicii de joc de componentele specifice platformei. |
| Timp limitat pentru dezvoltare | Prioritizarea mecanicilor esențiale și împărțirea responsabilităților. |

## 9. Criterii de succes

- Aplicația pornește și funcționează corect în browser.
- Toate cele cinci cazuri pot fi parcurse și finalizate.
- Cazurile și suspecții pot fi randomizați prin Random.org și prin algoritmul local.
- Abilitățile, acuzațiile, jurnalul, scorul și evaluarea prin stele funcționează corect.
- Fundalul poate fi configurat manual și dinamic.
- Muzica, efectele sonore, animațiile și comenzile rapide funcționează corespunzător.
- Aplicația nu prezintă erori critice în timpul unei sesiuni de joc.
- Pentru etapa mobilă propusă, aplicația poate fi rulată și testată prin Expo Go.

## 10. Membrii echipei și contribuțiile la dezvoltarea codului

### Calin Andrei – Randomizare, cazuri, personaje și componente de interfață

- Integrarea API-ului extern Random.org în modulul `shuffle.js`, prin funcția `shuffleWithRandomOrg()`, pentru randomizarea ordinii cazurilor și suspecților.
- Implementarea randomizării locale prin funcția `shuffleLocal()`, utilizând algoritmul Fisher-Yates, ca alternativă la serviciul extern.
- Dezvoltarea și organizarea celor cinci niveluri de investigație în `cases.js`, inclusiv suspecții, aliații, probele și instrucțiunile abilităților.
- Contribuții la dezvoltarea interfeței de joc, în special la afișarea personajelor și probelor în `GameScreen.jsx` și `SuspectCard.jsx`.
- Contribuții la meniul principal și fereastra de reguli (`MainMenu.jsx`, `RulesDialog.jsx`).
- Integrarea și verificarea datelor cazurilor și a randomizării în fluxul de joc, în colaborare cu Bodi Erik.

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
| Integrare, testare și documentație | Responsabilitate comună | Responsabilitate comună |

Repartizarea responsabilităților pentru componentele suplimentare de interfață și activitățile comune este propusă și urmează să fie confirmată de membrii echipei.

## 11. Documente de referință

- `Schema_Bloc.pdf` – schema arhitecturii versiunii web, a modulelor și a legăturilor dintre acestea.
- Codul sursă al proiectului Demon Bluff.
