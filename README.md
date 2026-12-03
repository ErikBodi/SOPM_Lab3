# Demon Bluff (React Native)

Versiunea mobilă, în React Native (Expo SDK 58), a jocului de detectivi din Lab2.

## Pornire

```bash
npm install
npx expo start
```

Scanează codul QR cu aplicația **Expo Go** (Android / iOS) sau apasă `a` pentru emulatorul Android.

## Scripturi

| Comandă | Ce face |
| --- | --- |
| `npm start` | pornește serverul Expo |
| `npm run test:run` | rulează testele logicii jocului (Vitest) |
| `npm run lint` | verifică codul cu ESLint |
| `npm run generate-audio` | regenerează fișierele WAV din `assets/audio` |

## Structură

- `App.js` – alege între meniu și joc, fundalul și stratul de efecte
- `src/game/` – regulile jocului (`gameReducer.js`, neschimbat față de web), `useGame.js`, amestecarea prin Random.org, efectele vizuale
- `src/components/` – ecranele și componentele native (`View`, `Text`, `Pressable`, `Modal`, `Animated`)
- `src/background/` – fundalul dinamic după vremea locală (`expo-location` + Open-Meteo)
- `src/audio/` – muzică și efecte sonore (`expo-audio`)
- `src/theme/themes.js` – culorile temelor (întunecat, luminos, vreme)
- `scripts/generate-audio.mjs` – generează sunetele cu aceleași note ca sintetizatorul Web Audio din versiunea web

## Diferențe față de versiunea web

- Web Audio API nu există în React Native, așa că melodiile și efectele sunt pre-generate ca fișiere WAV.
- Scurtăturile de tastatură (1–7, A, X, N) au fost înlocuite de atingeri.
- Animațiile CSS sunt refăcute cu `Animated` (împărțirea cărților, tremur, răsturnare, ștampilă, scântei).
- Preferința pentru efecte sonore nu se mai salvează între porniri (nu există `localStorage`).
