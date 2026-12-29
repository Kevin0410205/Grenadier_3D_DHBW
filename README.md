# INEOS Grenadier · 3D Explorer V27

Interaktives Studienmodell des INEOS Grenadier: drehbares 3D-Modell mit Rundgang zu Fuß, 17 Steuergeräte mit Dokumentation, Explosionsansicht und modellbasierte Prüfstandssimulation. Läuft im Browser und als installierbare App (PWA), auch offline.

Studienprojekt. Keine offizielle Anwendung von INEOS Automotive.

## Neu in V27

- **Kein Lichtflackern mehr beim Warnblinker:** Jedes Blinken hat das Bild bisher für 0,2 Sekunden auf eine einfachere Darstellung umgeschaltet und danach zurück. Dadurch sprangen Lüftungsleiste, Nähte und Lenkrad rund fünfmal je Sekunde in der Helligkeit. Jetzt blinken nur noch die Leuchten selbst.
- **Ruhiges Bild im Stand:** Nur echte Bewegung schaltet auf die schnelle Darstellung um. Antippen, Schalter und im Hintergrund geladene Bilder ändern nichts mehr an der Bildgüte.
- **Kein Zurückspringen nach dem Drehen:** Das Auslaufen der Kamera endet, sobald man es nicht mehr sieht. Das scharfe Bild erscheint dadurch früher und bleibt stehen.
- **Bewegung und Stand sind gleich hell:** Auffällige Bauteile behalten beim Drehen ihre feine Form, und die Schattierung im Sand bleibt erhalten.
- **Langsame Geräte:** Beim Blinken wechseln nur noch zwei fertige Bilder. Die Grafik hat dabei nichts zu rechnen.

## Neu in V26

- **Wechsel in die Explosionsansicht:** Die Ansicht beginnt sofort mit fertigen, scharfen Bildern. Die Grafik des Geräts hat in diesem Moment nichts zu tun. Bisher wurden genau dann bis zu 21 Shaderprogramme übersetzt und rund 15 große Texturen geladen.
- **3D erst, wenn alles bereit ist:** Schnelle Computer bereiten die drehbare Ansicht im Hintergrund in kleinen Portionen vor und blenden dann über. Handys, Tablets und schwächere Computer bleiben bei den Bildern und holen 3D erst zum Drehen.
- **Nahaufnahmen:** Jedes der 38 Bauteile erscheint nach dem Antippen sofort als scharfes Bild, auch ganz ohne 3D. Schnelle Geräte zeigen es kurz darauf drehbar, schwächere erst, wenn man daran zieht.
- **Zurück zum Fahrzeug:** Die 3D-Ansicht bleibt unverändert stehen und ist sofort wieder da.
- **Weniger Rechenarbeit beim Start:** 50 statt 67 Shaderprogramme, für die Explosionsansicht 30 statt 46. Alle Vorbereitungen warten jetzt, bis die Grafik frei ist.
- **Grafikabbruch:** Falls das Gerät der Seite trotzdem die Grafik entzieht, bleibt die Explosionsansicht als Bild stehen. Mit `?bericht` am Ende der Adresse zeigt die Seite, was davor geschah. Der Bericht bleibt auf dem Gerät.

## Neu in V25

- **Explosionsansicht auf Tablets:** Die Beschriftung steht neben den Teilen, das Fahrzeug nutzt die freie Fläche und erscheint in der vollen Auflösung des Bildschirms.
- **Ältere Tablets:** Auch in älteren Browsern laufen 3D-Ansicht und Explosionsansicht vollständig, geprüft mit Chrome-Fassungen von 2021 und 2022. Funktionen, die dort und in iPadOS 15 und 16 fehlen, bringt die Seite selbst mit.
- **Speichermangel:** Entzieht das Gerät der Seite die Grafik, startet sie sparsamer neu und kehrt in dieselbe Ansicht zurück. Ohne 3D zeigt die Explosionsansicht scharfe Einzelbilder statt einer groben Bildfolge.
- **Leistung:** Gleichartige Teile werden gemeinsam gezeichnet (rund 120 statt über 400 Zeichenaufrufe), entfernte Teile mit weniger Dreiecken, verdeckte Flächen gar nicht mehr. Der Grafikspeicher sinkt um rund ein Viertel.
- **Anpassung an das Gerät:** Schon hinter dem Intro wird gemessen, wie schnell das Gerät ist. In der Bewegung sinken bei Bedarf Auflösung und Feinstruktur, im Stand ist das Bild wieder scharf.
- **Handy und Tablet, Details:** Zeichen auf den Tasten der Mittelkonsole, Lochung am Lenkrad und Schrift auf den Reifen sind jetzt auch dort zu sehen.
- **Intro:** Das Schlussbild mit „made by TMT24“ passt auf jedes Bildschirmformat.

## Neu in V24

- **Tankklappe:** Die orange Zierlinie ist an der Klappe getrennt und schwenkt mit ihr auf.
- **Offene Türen:** Umgebung und Lack behalten ihre Helligkeit. Nur der Innenraum wird etwas heller, so weit wie die Tür offen steht.
- **Türen innen:** Armlehnen mit Einsatz, Griffschale und Naht, Fensterheber mit Griffmulden und Zeichen (Fahrertür mit vier Tasten), vorn zwei Tasten zum Ver- und Entriegeln am Türöffner.
- **Sicherheitsgurte:** Gurtband mit Webkante und Gewebe, Umlenker, Gurtaustritt, Zunge und Schlösser mit roter Taste an allen fünf Plätzen.
- **Ein- und Aussteigen im Rundgang:** Herantreten, Trittbrett, Ducken, Hinsetzen und Nachfedern, die Tür fällt danach zu. Beim Aussteigen in umgekehrter Reihenfolge.
- **Handy:** Der Wechsel zwischen Außenansicht und Innenraum blendet weich über, statt durch die Karosserie zu fliegen. Spiegel und Helligkeit sind sofort passend.
- **Steuergeräte:** Einbauorte mit Dokumentation, Werkstattfoto, INEOS-Teilekatalog und Einbauunterlagen abgeglichen. DDE, EHPS und ESC haben eigene Bauteile im Motorraum, ACM und AdBlue-Steuergerät sind versetzt. Der Ort des ESC ist aus dem Werkstattfoto abgeleitet und nicht durch eine Unterlage belegt.
- **Motorraum und Steuergeräteansicht:** Der Motorraum ist heller, damit die Bauteile unter der offenen Haube zu erkennen sind. Die Steuergeräteansicht im Innenraum ist nicht mehr überbelichtet.
- **Handy, Details:** Ziernähte an Türen und Sitzen bleiben auch in der leichten Fassung sichtbar.

## Neu in V23

- **Armaturenbrett und Türen:** Die runden Außendüsen sitzen auf beiden Seiten bündig in einer durchgehenden Blende mit Rippenfeld. Türverkleidung, Dichtung und A-Säule schließen daran an, auch bei offener Tür.
- **Kofferraum:** Seitenverkleidungen in einem Stück mit Ablage und Haken, geformte Matte, Zurrschienen, geriffelte Ladekante und Schloss. Die frei schwebenden Leisten sind weg.
- **Unterboden:** neu aufgebaut mit Leiterrahmen, Achsen, Lenkern, Federn, Dämpfern, Lenkung, Getriebe, Verteilergetriebe, Gelenkwellen, Abgasanlage, Tank und Schutzplatten. Die Öffnung unter dem Heckstoßfänger ist geschlossen. Rost, Guss, Schutzlack und Hitzeblech haben eigene Oberflächen.
- **Licht außen:** Der Sand vor dem Fahrzeug flackert nicht mehr. Scheinwerfer, Tag und Nacht blenden gleichmäßig über, beide Scheinwerfer leuchten gleich. Spiegelungen auf dem Lack ändern sich beim Anhalten nicht mehr sprunghaft.
- **Rückfahrkamera:** kein schwarzes Loch mehr, der Himmel ist vollständig zu sehen.
- **Intro:** läuft immer ganz durch, neu aufgenommen mit dem aktuellen Fahrzeug. Im Hochformat sind Cockpit und Front ganz im Bild.
- **GitHub-Ablauf:** Scheitert das Veröffentlichen kurzzeitig, wiederholt der Ablauf den Schritt selbst.

## Neu in V22

- **Motorklang:** Der 3,0-l-Reihensechszylinder klingt aus echten Aufnahmen eines BMW-Diesels. Jede Zündung löst ein Stück der Aufnahme im Takt der Kurbelwelle aus. Beim Gasgeben steigen Zündfolge, Verbrennungsgeräusch, Ansaugluft und Lader mit, beim Loslassen fällt der Motor in den Schubbetrieb. Dazu Anlasser, träges Hochdrehen und Leerlaufregler.
- **Räumlich:** Motor vorn, Auspuff hinten. Im Innenraum klingt es gedämpft, offene Türen und eine offene Haube lassen mehr durch. In Wüste und Prüfhalle ist der Klang gleich, ohne Hall.
- **Türen, Hauben, Schritte:** echte Aufnahmen. Der Schlag kommt genau dann, wenn die Tür ins Schloss fällt. Schritte klingen auf Sand und Hallenboden verschieden.
- **Hecktüren:** Die ganze Türfläche öffnet und schließt, auch Reserverad, Leiter, Scheibe und die offene Laderaumöffnung.
- **Innenraum:** In Cockpit, Lenkrad, Mittelkonsole und den anderen Innenansichten bewegt man sich frei bis zur Rückbank, am PC mit WASD oder Mausrad, am Handy mit zwei Fingern.
- **Prüfstand:** Der Wechsel aus der Wüste wird im Hintergrund vorbereitet, Spiegel und Bildschirm teilen sich ihre Shader-Programme.
- **Rundgang am Handy:** Der Laufkreis reagiert erst auf eine Bewegung und bleibt nicht mehr hängen. In der Halle hält man Abstand zu Roller, Gebläse und Regalen.
- **Handy:** Leichte Fassung des Modells mit einem Drittel der Dreiecke und derselben Form, kleinere Dateien und eine Auflösung, die sich an die Grafikleistung des Geräts anpasst.

## Neu in V21

- **Türverkleidungen:** alle vier Türen neu geformt nach Fotos des Fahrzeugs, mit geschwungener Armlehne, Griffmulde, Türtasche, Lautsprecher, genähten Lederflächen und Türöffner im Chromrahmen.
- **Lüftdüsen:** Die mittleren Düsen sitzen in einem geschlossenen Gehäuse mit Lamellen und Kompass. Die runden Außendüsen haben einen eigenen Topf und überlappen nicht mehr mit Armaturenbrett und Tür.
- **Sitze:** Vordersitze und Rückbank neu aufgebaut, mit gewölbten Wangen, Polsterbahnen, Doppelnähten und gleichem Leder vorn und hinten.
- **Einzelansicht:** In der Explosionsansicht zeigt ein Klick auf einen Namen oder ein Teil nur dieses Teil als drehbare Nahaufnahme. ‹ und › blättern weiter, „Alle Teile“ oder Escape führt zurück.
- **Umschalten:** Fahrzeug, Steuergeräte und Explosionsansicht teilen sich ihre Shader-Programme. Beim Wechsel wird nichts mehr nachträglich übersetzt.
- **Farbabstimmung:** Weißabgleich, Kontrast und Sättigung sind für Wüste, Innenraum, Nacht, Prüfhalle und Explosionsansicht einzeln eingestellt.
- **Schatten im Sand:** An den Reifen ist der Schatten scharf und dunkel, mit dem Abstand wird er weicher wie bei echter Sonne. Der Sand zeigt auch im Schatten seine Rippen. Die Steine haben Bruchflächen, Struktur und einen eigenen Schatten.
- **Licht und Intro:** Das vorberechnete Licht gilt für die neuen Teile, das Intro ist damit neu aufgenommen.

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
| `assets/env/`, `assets/tex/`, `assets/licht-v24.bin`, `assets/teile-v24.bin` | Rundbilder und Spiegelungen der Umgebung, Oberflächentexturen, vorberechnete Schatten sowie Türen, Armaturenbrett, Sitze, Kofferraum und Unterboden |
| `assets/leicht-v25.bin`, `assets/grob-v25.bin` | Vereinfachte Stufen des Modells für entfernte Teile, Handys und Tablets |
| `assets/licht-m-v25.bin`, `assets/tex/*-m.webp` | Kleineres Licht und kleinere Texturen für Handys und Tablets |
| `assets/img/explosion/`, `assets/img/explosion-a.bin`, `explosion-b.bin` | Bilder der Explosionsansicht: 64 scharfe für den Stand, 190 kleinere für die Bewegung |
| `assets/img/teile/` | Nahaufnahme je Bauteil |
| `assets/motorklang22.js` | Motorklang im eigenen Ton-Thread (Drehzahl und Last) |
| `sw.js` | Offline-Speicher und Updates |
| `.github/workflows/pages.yml` | Veröffentlicht jeden Push auf `main` automatisch |

## Veröffentlichen

`Settings → Pages → Source: GitHub Actions` einstellen. Danach veröffentlicht jeder Push auf `main` die Website neu. Die Versionsnummer wird dabei automatisch gesetzt.

Schlägt ein Lauf fehl: `Actions` → links `Grenadier auf GitHub Pages veröffentlichen` → rechts `Run workflow`. Das startet einen neuen Lauf mit demselben Stand.

Neue Dateien, die offline verfügbar sein sollen, zusätzlich in `sw.js` unter `EXTRA` eintragen.

## Quellen

Landschaft, Himmel, Umgebungslicht, Hallenlicht und Oberflächentexturen sind eigene Berechnungen. Rost und Schutzlack am Unterboden beruhen auf den Fotos „Rust Coarse 01“ und „Rusty Metal 02“ von [Poly Haven](https://polyhaven.com), Lizenz CC0. 3D-Bibliothek: three.js, Lizenz MIT.

Klänge (gekürzt, gefiltert und gemischt), alle von [freesound.org](https://freesound.org):

| Verwendung | Aufnahme | Lizenz |
|---|---|---|
| Motor | „BMW 640D Gran Coupe engine reverse mono“ von [Soundholder](https://freesound.org/people/Soundholder/sounds/425508/) | CC BY 3.0 |
| Anlasser | „Car door close, engine start“ von [Frederik_Sunne](https://freesound.org/people/Frederik_Sunne/sounds/324138/) | CC BY 4.0 |
| Schritte in der Halle | „steps-on-stone01“ von [Erdie](https://freesound.org/s/41579/), kretopi (406745 bis 406749) | CC BY 4.0, CC0 |
| Schritte im Sand | Ali_6868 (384871 bis 384880), worthahep88 (319224) | CC0 |
| Türen | monotraum (208695, Audi), j1987 (123020, Volvo) | CC0 |
| Hauben und Hecktüren | Tokyoshowdown (264892), jackthemurray (433591) | CC0 |

Der Warn-Gong ist eine eigene Nachbildung.
