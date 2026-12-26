# INEOS Grenadier · 3D Explorer V20

Interaktives Studienmodell des INEOS Grenadier: drehbares 3D-Modell mit Rundgang zu Fuß, 17 Steuergeräte mit Dokumentation, Explosionsansicht und modellbasierte Prüfstandssimulation. Läuft im Browser und als installierbare App (PWA), auch offline.

Studienprojekt. Keine offizielle Anwendung von INEOS Automotive.

## Neu in V20

- **Licht:** Für jede Ecke des Fahrzeugs ist vorberechnet, wie viel Licht von Himmel, Sand, Nachbarflächen und Hallenleuchten ankommt und welche Farbe es hat. Dadurch sitzen Schatten in Fugen, unter dem Fahrzeug und im Innenraum an der richtigen Stelle.
- **Spiegelungen:** Lack und Scheiben zeigen Ballons, Felsen und Hallenleuchten scharf. Der Boden und der Schatten des Fahrzeugs erscheinen in den Spiegelungen, der Innenraum spiegelt sich selbst.
- **Belichtung:** Tag, Nacht und Prüfhalle sind neu abgestimmt. Beim Wechsel in den Innenraum passt sich die Helligkeit an wie beim Auge.
- **Auflösung:** schärfere Landschaft, feinere Narbung und Nähte, doppelt so feine Beschriftungen, Spiegel und Hallenschatten.
- **Prüfhalle:** eigene Kameraplätze für Heck, Seite, Dach und Leitungsnetz, damit nichts im Bild steht.
- **Intro:** neu aufgenommen mit dem Fahrzeug und dem Licht aus V20.

## Neu in V19

- **Umgebung:** Sonnenuntergang über Feenkaminen und Heißluftballons nach dem Vorbild von Kappadokien (Türkei), dazu eine eigene Nachtfassung mit glühenden Ballons. Das Rundbild steht fest, das Fahrzeug spiegelt es in Lack und Glas.
- **Oberflächen:** Leder, Narbung, Lochblech, Gummi, Guss, gebürstetes Metall, Lack, Staub und Gebrauchsspuren haben eigene Strukturen, innen und außen.
- **Wählhebel:** Automatik-Wählhebel mit P-Taste, R/N/D, M/S und Entriegelung, dazu Schalthebel für das Verteilergetriebe und Handbremse mit genähten Lederteilen.
- **Prüfhalle:** vorberechnetes Hallenlicht, Bodenspiegelung (PC), Spiegelungen der Leuchten auf der Karosserie und ein neu aufgebauter Motorroller.
- **Umschalten:** Prüfstand, Explosionsansicht, Steuergeräte, Licht und Nacht werden nach dem Start im Hintergrund vorbereitet.

## Verglasung seit V18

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
| `assets/env/`, `assets/tex/`, `assets/licht-v20.bin` | Rundbilder und Spiegelungen der Umgebung, Oberflächentexturen und vorberechnete Schatten |
| `sw.js` | Offline-Speicher und Updates |
| `.github/workflows/pages.yml` | Veröffentlicht jeden Push auf `main` automatisch |

## Veröffentlichen

`Settings → Pages → Source: GitHub Actions` einstellen. Danach veröffentlicht jeder Push auf `main` die Website neu. Die Versionsnummer wird dabei automatisch gesetzt.

Neue Dateien, die offline verfügbar sein sollen, zusätzlich in `sw.js` unter `EXTRA` eintragen.

## Quellen

Landschaft, Himmel, Umgebungslicht, Hallenlicht und Oberflächentexturen sind eigene Berechnungen ohne fremde Fotos. 3D-Bibliothek: three.js, Lizenz MIT.
