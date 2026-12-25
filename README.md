# INEOS Grenadier · 3D Explorer

Interaktives Studienmodell des INEOS Grenadier: drehbares 3D-Modell mit Rundgang zu Fuß, 17 Steuergeräte mit Dokumentation, Explosionsansicht und modellbasierte Prüfstandssimulation. Läuft im Browser und als installierbare App (PWA), auch offline.

Studienprojekt. Keine offizielle Anwendung von INEOS Automotive.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html` | Oberfläche, Layout, Intro-Steuerung |
| `assets/app.js` | 3D-Programm (three.js, Fahrzeugmodell, Simulation) |
| `assets/docs/` | Steuergeräte-Dokumentation (PDF, Word und Vorschauseiten) |
| `assets/audio/`, `assets/img/`, `media/` | Töne, Bilder, Intro-Videos |
| `assets/env/`, `assets/tex/`, `assets/licht-v16.bin` | Umgebungsfoto, Oberflächentexturen, vorberechnetes Licht |
| `sw.js` | Offline-Speicher und Updates |
| `.github/workflows/pages.yml` | Veröffentlicht jeden Push auf `main` automatisch |

## Veröffentlichen

`Settings → Pages → Source: GitHub Actions` einstellen. Danach veröffentlicht jeder Push auf `main` die Website neu. Die Versionsnummer wird dabei automatisch gesetzt.

Neue Dateien, die offline verfügbar sein sollen, zusätzlich in `sw.js` unter `EXTRA` eintragen.

## Quellen

Umgebungsfoto für Himmel und Spiegelungen: „Quarry 01“ von Poly Haven, Lizenz CC0. Oberflächentexturen: eigene Berechnung.
