# Quizshow: Anleitung

## Was im Ordner liegt

| Datei | Wofür |
|---|---|
| `quizshow.html` | Die ganze Show: Moderator-Pult, Overlay und Buzzer-Seite |
| `quiz.js` | Deine Fragen (Beispiel-Show mit Board, Pixelquiz, Musikquiz, Schätzfragen und Finale) |
| `media/` | Bilder und Musik. Die Beispieldateien habe ich selbst gezeichnet und vertont (gemeinfreie Melodien). |

## Schnellstart zum Ausprobieren

1. Den ganzen Ordner `quizshow` irgendwohin auf deinen PC kopieren.
2. `quizshow.html` per Doppelklick in **Chrome oder Edge** öffnen. Das ist dein **Moderator-Pult**.
3. Oben auf **„📺 Overlay-Fenster“** klicken. Das ist die **Zuschaueransicht**, wie sie im Stream aussieht.
4. Unter **„👥 Spieler & Raum“** ein paar Spieler anlegen (oder den Online-Raum starten, siehe unten).
5. Unter **„🎮 Steuerung“** links eine Runde wählen und **„▶ Board zeigen / Runde spielen“** drücken.

Ohne Online-Raum kannst du mit den Tasten **1 bis 9** für Spieler 1 bis 9 buzzern, z. B. wenn jemand im Discord „Buzz!“ ruft.

## Tastenkürzel im Moderator-Pult

| Taste | Aktion |
|---|---|
| Leertaste | Buzzer freigeben / sperren (startet auch das Pixelbild) |
| R / F | Richtig / Falsch für den, der gebuzzert hat. Bei Falsch werden die Punkte abgezogen und der Buzzer für die anderen wieder freigegeben. |
| A | Lösung zeigen / verbergen |
| N | Nächste Frage (bei Runden ohne Board und im Finale) |
| B | Zurück zum Board |
| T | Timer starten / pausieren |
| P | Pixelbild starten / anhalten |
| 1–9 | Buzzer für Spieler 1–9 |

## Vom Handy aus moderieren

Öffne die Online-Adresse im Handy-Browser, das Pult schaltet automatisch auf die Handy-Ansicht um.

- **Spiel → Board:** Das Board darf breiter als der Bildschirm sein, wisch es einfach nach links und rechts.
- **Frage:** Buzzer, Richtig, Falsch, Lösung und Zurück liegen fest am unteren Rand. Mit 🔔 beim Spielstand buzzerst du für jemanden, der nur im Discord ruft.
- **Ablauf:** Titel, Lobby, Punktestand und Runden. **Extras:** Vorschau und Sounds.
- Lass den Browser im Vordergrund. Das Display bleibt von selbst an. Wechselst du länger in eine andere App, kann Android die Verbindung zu den Mitspielern trennen.
- Punkte, Raumcode und eigene Fragen sind pro Gerät gespeichert. Schick die Overlay-Adresse deshalb vom Handy an den PC, auf dem OBS läuft („Optionen“ → „An PC schicken“), und stell dort „Musik & Sounds abspielen in“ auf „dem Overlay“, damit der Ton im Stream landet.

## Runden-Typen

- **Fragen-Board:** Kategorien mit Punktwerten. Jede Frage kann Text, Bild, Pixelbild oder Musik sein.
- **Pixelquiz:** Das Bild wird in Stufen schärfer. Das Aufdecken pausiert, sobald jemand buzzert.
- **Musikquiz:** Mit den Knöpfen spielst du 1, 3, 5 oder 10 Sekunden ab dem Startpunkt, „+5 s weiter“ setzt fort. Beim Buzzern stoppt die Musik.
- **Schätzfragen:** Alle tippen ihre Zahl auf der Buzzer-Seite ein (oder du trägst sie ein). Wer am nächsten dran ist, bekommt die Punkte.
- **Finale „Last One Standing“:** Reihum bekommt jede Person zufällige Fragen aus dem Pool, standardmäßig 5 pro Durchgang. Du wertest mit R und F. Nach dem Durchgang fliegt raus, wer die meisten Fehler hat. Bei Gleichstand gibt es ein Stechen per Schätzfrage, wer am weitesten daneben liegt, fliegt. Danach werden die Fehler zurückgesetzt, und es geht weiter, bis nur noch eine Person übrig ist.

**Board ausblenden und Felder zurücksetzen:** Solange das Board zu sehen ist, wird der gelbe Knopf zu „🙈 Board ausblenden“. Dann sehen die Zuschauer nur noch die leere Bühne. Das geht auch jederzeit mit „🙈 Leer (nichts zeigen)“. Gespielte Felder haben im Pult oben rechts einen kleinen ↺-Knopf, damit machst du sie wieder frei. Unter dem Board setzt „Alle Felder dieser Runde wieder freigeben“ die ganze Runde zurück, die Punkte bleiben dabei erhalten.

**Wer wählt, Countdown und Minuspunkte:** Auf dem Board zeigt ein blauer Rahmen „WÄHLT“, wer die nächste Frage aussucht (in der Reihenfolge der Spielerliste, mit ◀ ▶ im Pult korrigierbar). Nach dem Öffnen einer Frage läuft ein Countdown (Standard 3 Sekunden), danach ist der Buzzer automatisch frei. Bei Musikfragen gibst du selbst frei. Eine falsche Antwort kostet die halbe Punktzahl. Alles einstellbar unter „⚙️ Einstellungen“.

**Einzelspiel oder große Gameshow:** Spiel einfach nur eine Runde (z. B. nur das Board) oder alle nacheinander. Die Punkte zählen über alle Runden. Mit „📊 Punktestand“ und „🏆 Siegerehrung“ zeigst du Zwischenstände und das Ende.

## Fragen bearbeiten

Im Tab **„📝 Show-Editor“** kannst du Runden anlegen, sortieren und Fragen eintragen. Änderungen werden im Browser gespeichert. Mit **„💾 Als quiz.js exportieren“** sicherst du sie dauerhaft: Die heruntergeladene Datei ersetzt die `quiz.js` im Ordner.

Bilder und Musik (mp3, wav, ogg, jpg, png, gif) legst du in den Ordner `media` und trägst sie als `media/dateiname.mp3` ein. Der 📁-Knopf füllt den Namen für dich aus.

## In OBS einbinden

**Variante A: Fensteraufnahme (am einfachsten)**
Overlay-Fenster öffnen, in OBS eine Quelle „Fensteraufnahme“ auf dieses Fenster setzen. Musik und Sounds laufen über dein Moderator-Fenster und landen über „Desktop-Audio“ im Stream.

**Variante B: Browserquelle (schöner, mit Transparenz)**
1. Online-Raum starten (Tab „Spieler & Raum“).
2. Unter „⚙️ Einstellungen“ die **Overlay-Adresse für OBS** kopieren.
3. In OBS eine Quelle „Browser“ anlegen, die Adresse einfügen und die Größe auf 1920 × 1080 stellen.
4. Optional: Hintergrund „Transparent“ einstellen und deine Kamera als eigene Quelle *über* den pinken „Moderator“-Rahmen legen. Mit „Kamera-Slots über Spielern“ bekommst du auch Rahmen für die Kameras deiner Mitspieler.

## Buzzer für deine Discord-Leute

1. Im Tab **„Spieler & Raum“** auf **„Online-Raum starten“** klicken. Du bekommst einen 5-stelligen Raumcode.
2. Deine Mitspieler öffnen die Buzzer-Seite, geben Name, Profilbild und Code ein und haben dann einen großen Buzzer (antippen oder Leertaste), ihren Punktestand und die aktuelle Frage. Gesprochen wird ganz normal über Discord.

Damit die Buzzer-Seite für alle per Link erreichbar ist, muss `quizshow.html` einmal online liegen. Am einfachsten geht das kostenlos über **GitHub Pages**:
1. Ein GitHub-Konto anlegen und ein neues Repository `quizshow` erstellen.
2. `quizshow.html` hochladen. Musik und Bilder musst du nicht hochladen, die bleiben bei dir.
3. Unter Settings → Pages „Deploy from branch“ auswählen. Danach erreichst du die Seite unter `https://DEINNAME.github.io/quizshow/quizshow.html`.
4. Diese Adresse im Moderator-Pult unter Einstellungen → „Online-Adresse“ eintragen. Dann zeigt dir das Pult den fertigen Einladungslink zum Kopieren.

Die Verbindung zwischen Buzzern und deinem Pult läuft direkt von Browser zu Browser. Zum Verbindungsaufbau wird der kostenlose PeerJS-Server genutzt, einen eigenen Server brauchst du nicht. Wer zuerst gedrückt hat, entscheidet die Ankunft bei dir. Bei sehr unterschiedlichen Internetverbindungen kann das ein paar Millisekunden ausmachen.

## Gut zu wissen

- Lass das Moderator-Fenster während der Show offen. Wenn du es schließt, trennt sich der Raum. Punkte und Fortschritt bleiben beim Neuladen erhalten.
- Wenn die Musik nicht startet, klick einmal ins Moderator-Fenster (der Browser verlangt einen ersten Klick).
- „Neues Spiel“ unter „Spieler & Raum“ setzt Punkte und Board zurück.
