# Tones – Vom-Blatt-Lesen Trainer

Eine Browser-App zum Üben des Notenlesens am Klavier.

## Tech-Stack

- **React + Vite** – UI-Framework und Build-Tool
- **Tone.js** – Audio-Synthese im Browser
- **VexFlow** – Notennotation im Browser

## Entwicklung

```bash
npm install
npm run dev
```

Die App läuft dann unter [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

Die fertige App liegt im Ordner `dist/`.

## Features

- Zufällige Noten im Violin- oder Bassschlüssel
- 3-Oktaven-Klaviatur (Violinschlüssel: C3–C6, Bassschlüssel: C2–C5)
- Schwierigkeitsauswahl: nur Stammtöne oder mit Vorzeichen
- Akustisches Feedback bei richtiger Antwort
- Session-Statistik (richtig / falsch / Trefferquote)

## Projektstruktur

```
src/
├── components/
│   ├── Staff.jsx             # Notensystem (VexFlow)
│   ├── Keyboard.jsx          # Klaviatur
│   ├── Stats.jsx             # Session-Statistik
│   └── DifficultySelector.jsx
├── hooks/
│   ├── useAudio.js           # Tone.js Integration
│   └── useNoteGenerator.js   # Zufallsnoten
├── utils/
│   └── notes.js              # Notendaten & Hilfsfunktionen
├── App.jsx
└── main.jsx
```
