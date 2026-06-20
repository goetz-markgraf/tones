# Tones – Vom-Blatt-Lesen Trainer

## Ziel

Eine Browser-App zum Üben des Notenlesens am Klavier. Der Nutzer sieht eine Note im Notensystem und muss die entsprechende Taste auf der eingeblendeten Klaviatur drücken.

---

## Tech-Stack

| Bereich     | Technologie        |
|-------------|--------------------|
| Framework   | React + Vite       |
| Audio       | Tone.js            |
| Notation    | VexFlow            |
| Styling     | Vanilla CSS        |

---

## Features

### Notendarstellung
- Zufällige Note wird im **Violin- oder Bassschlüssel** angezeigt (zufällig gewechselt)
- Notenumfang: **3 Oktaven**
  - Violinschlüssel: C4–C6
  - Bassschlüssel: C2–C4
- Darstellung mit VexFlow inkl. Hilfslinien

### Schwierigkeit (wählbar)
- **Einfach:** Nur Stammtöne (C D E F G A H)
- **Mittel/Schwer:** Stammtöne + Vorzeichen (Kreuze & Bs, alle 12 Halbtöne)

### Klaviatur
- Zeigt **3 Oktaven** (35 Tasten)
- Weiße und schwarze Tasten, klickbar
- Feedback:
  - ✅ **Richtig:** Taste leuchtet grün, Ton erklingt (Tone.js)
  - ❌ **Falsch:** Taste leuchtet rot, richtige Taste wird grün markiert, kein Ton
- Nach **2 Sekunden** erscheint automatisch die nächste Note

### Session-Statistik
- Anzeige während der Session:
  - Anzahl richtige Antworten
  - Anzahl falsche Antworten
  - Trefferquote in %
- Wird beim Neuladen zurückgesetzt (kein localStorage)

---

## Projektstruktur

```
Tones/
├── docs/
│   └── plan.md
├── src/
│   ├── components/
│   │   ├── Staff.jsx          # Notensystem (VexFlow)
│   │   ├── Keyboard.jsx       # Klaviatur (3 Oktaven)
│   │   ├── Stats.jsx          # Session-Statistik
│   │   └── DifficultySelector.jsx
│   ├── hooks/
│   │   ├── useNoteGenerator.js  # Zufallsnote generieren
│   │   └── useAudio.js          # Tone.js Integration
│   ├── utils/
│   │   └── notes.js             # Notendaten, Mapping, Hilfsfunktionen
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## Ablauf (User Flow)

```
App startet
    → Schwierigkeit wählen
    → Zufällige Note + Schlüssel wird angezeigt
    → Nutzer klickt auf Klaviertaste
        → Richtig: Ton abspielen, grünes Feedback
        → Falsch:  Rotes Feedback, richtige Taste grün markieren
    → 2 Sekunden warten
    → Nächste Note
```

---

## Offene Punkte / Spätere Erweiterungen

- Persistente Statistik (localStorage)
- MIDI-Keyboard-Unterstützung
- Lernmodus: Häufiger falsch gespielte Noten öfter anzeigen
- Mobile-Optimierung der Klaviatur
