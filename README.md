# INEOS Grenadier · 3D Explorer V18

Interaktives Studienmodell des INEOS Grenadier: drehbares 3D-Modell mit Rundgang zu Fuß, 17 Steuergeräte mit Dokumentation, Explosionsansicht und modellbasierte Prüfstandssimulation. Läuft im Browser und als installierbare App (PWA), auch offline.

Studienprojekt. Keine offizielle Anwendung von INEOS Automotive.

## Verglasung in V18

Die Frontscheibe ist über einen lackierten Falz und ein umlaufendes Gummiprofil mit den A-Säulen, dem Dach und dem Windlauf verbunden. Die Wischerblätter liegen auf der Scheibenebene. Die Seitenscheiben greifen in die Fensterrahmen. Dachfenster und Heckscheiben haben eigene Dichtprofile. Beim Öffnen der Hecktüren bewegen sich die Dichtungen mit.

## Innenraum seit V17

Die Ansicht „Cockpit“ zeigt das Modell als Rechtslenker. Die Sitzflächen, Seitenwangen und Kopfstützen sind neu geformt. Leder, strukturierter Kunststoff, Metall, Glas und Klavierlack reagieren unterschiedlich auf das Licht. Die Reflexionskarte stammt aus dem 3D-Modell. Der Innenspiegel nutzt eine eigene Kamera, die Außenspiegel zeigen aus der Kabine bei geschlossenen Türen die stehende Szene. Formen und Materialeigenschaften sind visuell angenähert.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html` | Oberfläche, Layout, Intro-Steuerung |
| `assets/app.js` | 3D-Programm (three.js, Fahrzeugmodell, Simulation) |
| `assets/docs/` | Steuergeräte-Dokumentation (PDF, Word und Vorschauseiten) |
| `assets/audio/`, `assets/img/`, `media/` | Töne, Bilder, Intro-Videos |
| `assets/env/`, `assets/tex/`, `assets/licht-v17.bin` | Umgebungsfoto, Reflexionskarte, Oberflächentexturen und vorberechnete Schatten |
| `sw.js` | Offline-Speicher und Updates |
| `.github/workflows/pages.yml` | Veröffentlicht jeden Push auf `main` automatisch |

## Veröffentlichen

`Settings → Pages → Source: GitHub Actions` einstellen. Danach veröffentlicht jeder Push auf `main` die Website neu. Die Versionsnummer wird dabei automatisch gesetzt.

Neue Dateien, die offline verfügbar sein sollen, zusätzlich in `sw.js` unter `EXTRA` eintragen.

## Quellen

Umgebungsfoto für Himmel und Spiegelungen: „Quarry 01“ von Poly Haven, Lizenz CC0. Oberflächentexturen: eigene Berechnung.
