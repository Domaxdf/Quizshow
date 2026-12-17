// Beispiel-Show. Du kannst alles im Show-Editor im Moderator-Pult ändern
// und dort als neue quiz.js exportieren. Bilder und Musik liegen im Ordner "media".
window.QUIZ = {
  title: "Domax Gameshow",
  subtitle: "Gleich geht's los!",
  rounds: [
    {
      type: "board", name: "Fragen-Board",
      categories: [
        { name: "Gaming", questions: [
          { points: 100, type: "text", q: "Wie viele Spieler sind bei Schach gleichzeitig am Brett?", a: "Zwei" },
          { points: 200, type: "text", q: "Wofür steht die Abkürzung „NPC“?", a: "Non-Player Character" },
          { points: 300, type: "text", q: "Wie viele Felder hat ein Schachbrett?", a: "64" },
          { points: 400, type: "text", q: "Wie heißt der Spielmodus, in dem man bei einem Tod komplett von vorne beginnen muss?", a: "Permadeath / Hardcore" },
          { points: 500, type: "text", q: "Aus welchem Land stammt das Spiel Tetris?", a: "Sowjetunion (heute Russland)" }
        ]},
        { name: "Pixelbilder", questions: [
          { points: 100, type: "pixel", q: "Was ist das?", a: "Ein Haus", media: "media/haus.png", duration: 20 },
          { points: 200, type: "pixel", q: "Was ist das?", a: "Eine Wassermelone", media: "media/melone.png", duration: 20 },
          { points: 300, type: "pixel", q: "Was ist das?", a: "Ein Kaktus", media: "media/kaktus.png", duration: 25 },
          { points: 400, type: "pixel", q: "Was ist das?", a: "Ein Leuchtturm", media: "media/leuchtturm.png", duration: 25 },
          { points: 500, type: "pixel", q: "Was ist das?", a: "Eine Rakete", media: "media/rakete.png", duration: 30 }
        ]},
        { name: "Musik", questions: [
          { points: 100, type: "audio", q: "Welches Lied ist das?", a: "Alle meine Entchen", media: "media/entchen.wav", start: 0 },
          { points: 200, type: "audio", q: "Welches Lied ist das?", a: "Bruder Jakob", media: "media/jakob.wav", start: 0 },
          { points: 300, type: "audio", q: "Welches Stück ist das?", a: "Ode an die Freude (Beethoven)", media: "media/ode.wav", start: 0 },
          { points: 400, type: "audio", q: "Welches Stück ist das?", a: "Für Elise (Beethoven)", media: "media/elise.wav", start: 0 },
          { points: 500, type: "text", q: "Wie viele Saiten hat eine normale Gitarre?", a: "Sechs" }
        ]},
        { name: "Allgemein-wissen", questions: [
          { points: 100, type: "text", q: "Wie viele Kontinente gibt es?", a: "Sieben" },
          { points: 200, type: "text", q: "Welches ist das größte Organ des Menschen?", a: "Die Haut" },
          { points: 300, type: "text", q: "Wie heißt die Hauptstadt von Kanada?", a: "Ottawa" },
          { points: 400, type: "text", q: "Welches chemische Element hat das Symbol „Au“?", a: "Gold" },
          { points: 500, type: "text", q: "In welchem Jahr fiel die Berliner Mauer?", a: "1989" }
        ]},
        { name: "Unnützes Wissen", questions: [
          { points: 100, type: "text", q: "Wie viele Herzen hat ein Oktopus?", a: "Drei" },
          { points: 200, type: "text", q: "Welche Farbe hat das Blut von Hummern?", a: "Blau" },
          { points: 300, type: "text", q: "Wie viele Zeitzonen hat Frankreich (inkl. Überseegebiete)?", a: "Zwölf" },
          { points: 400, type: "text", q: "Welches Tier schläft im Stehen und hat keine Gallenblase?", a: "Das Pferd" },
          { points: 500, type: "text", q: "Wie lange dauert ein Tag auf der Venus ungefähr (in Erdtagen)?", a: "Etwa 243 Tage" }
        ]}
      ]
    },
    {
      type: "pixel", name: "Pixelquiz", points: 200, duration: 25,
      items: [
        { media: "media/rakete.png", a: "Rakete" },
        { media: "media/leuchtturm.png", a: "Leuchtturm" },
        { media: "media/kaktus.png", a: "Kaktus" }
      ]
    },
    {
      type: "music", name: "Musikquiz", points: 200,
      items: [
        { media: "media/ode.wav", a: "Ode an die Freude", start: 0 },
        { media: "media/elise.wav", a: "Für Elise", start: 0 },
        { media: "media/entchen.wav", a: "Alle meine Entchen", start: 0 }
      ]
    },
    {
      type: "estimate", name: "Schätzfragen", points: 300,
      items: [
        { q: "Wie hoch ist der Eiffelturm (in Metern, mit Antenne)?", a: 330, unit: "m" },
        { q: "Wie viele Einwohner hat Deutschland (in Millionen)?", a: 84, unit: "Mio." },
        { q: "Wie viele Knochen hat ein erwachsener Mensch?", a: 206, unit: "" }
      ]
    },
    {
      type: "final", name: "Last One Standing", perPlayer: 5, points: 0,
      items: [
        { q: "Nenne eine Farbe der deutschen Flagge.", a: "Schwarz, Rot oder Gold", cat: "Allgemeinwissen" },
        { q: "Wie heißt die längste Seite eines rechtwinkligen Dreiecks?", a: "Hypotenuse", cat: "Mathe" },
        { q: "Welcher Planet ist der Sonne am nächsten?", a: "Merkur", cat: "Weltall" },
        { q: "Wie viele Beine hat eine Spinne?", a: "Acht", cat: "Tiere" },
        { q: "Was ist die Hauptstadt von Australien?", a: "Canberra", cat: "Geografie" },
        { q: "In welchem Jahr fiel die Berliner Mauer?", a: "1989", cat: "Geschichte" },
        { q: "Welches Land hat eine quadratische rote Flagge mit weißem Kreuz?", a: "Die Schweiz", cat: "Flaggen" },
        { q: "Was ist das Gegenteil von „synonym“?", a: "Antonym", cat: "Sprache" },
        { q: "Welches Gas atmen Pflanzen bei der Fotosynthese ein?", a: "Kohlendioxid (CO₂)", cat: "Natur" },
        { q: "Wie viele Spieler hat eine Fußballmannschaft auf dem Feld?", a: "Elf", cat: "Sport" },
        { q: "Welcher ist der längste Fluss Deutschlands (nur deutscher Abschnitt eingerechnet)?", a: "Der Rhein", cat: "Geografie" },
        { q: "Was ist 7 × 8?", a: "56", cat: "Mathe" },
        { q: "Wie viele Zähne hat ein erwachsener Mensch normalerweise?", a: "32", cat: "Körper" },
        { q: "Wie heißt der größte Planet unseres Sonnensystems?", a: "Jupiter", cat: "Weltall" },
        { q: "Wofür steht das chemische Symbol „Fe“?", a: "Eisen", cat: "Chemie" },
        { q: "Wer war der erste Bundeskanzler der Bundesrepublik Deutschland?", a: "Konrad Adenauer", cat: "Geschichte" },
        { q: "Wer malte die „Mona Lisa“?", a: "Leonardo da Vinci", cat: "Kunst" },
        { q: "Welches ist das größte Säugetier der Welt?", a: "Der Blauwal", cat: "Tiere" },
        { q: "Auf welchem Kontinent liegt Ägypten?", a: "Afrika", cat: "Geografie" },
        { q: "Wie viele Linien hat ein Notensystem?", a: "Fünf", cat: "Musik" },
        { q: "Bei wie viel Grad Celsius kocht Wasser auf Meereshöhe?", a: "100 °C", cat: "Physik" },
        { q: "Wie viele Buchstaben hat das deutsche Alphabet (ohne Umlaute und ß)?", a: "26", cat: "Sprache" },
        { q: "In welchem Jahr begann der Erste Weltkrieg?", a: "1914", cat: "Geschichte" },
        { q: "Wie heißt der höchste Berg Deutschlands?", a: "Die Zugspitze", cat: "Geografie" },
        { q: "Wofür steht die Abkürzung „WWW“?", a: "World Wide Web", cat: "Technik" },
        { q: "Wie nennt man ein Tier, das nur Pflanzen frisst?", a: "Pflanzenfresser / Herbivore", cat: "Natur" },
        { q: "Wie viele Ecken hat ein Sechseck?", a: "Sechs", cat: "Mathe" },
        { q: "Wer schrieb „Faust“?", a: "Johann Wolfgang von Goethe", cat: "Literatur" },
        { q: "Welches Land hat ein Ahornblatt auf der Flagge?", a: "Kanada", cat: "Flaggen" },
        { q: "Wie heißt unsere Galaxie?", a: "Die Milchstraße", cat: "Weltall" },
        { q: "Wie viele Minuten hat ein Tag?", a: "1440", cat: "Allgemeinwissen" },
        { q: "Welches Land hat die meisten Einwohner der Welt?", a: "Indien", cat: "Geografie" }
      ],
      tiebreak: [
        { q: "Wie viele Einwohner hat Berlin (in Millionen, eine Nachkommastelle)?", a: 3.9, unit: "Mio." },
        { q: "In welchem Jahr wurde das erste iPhone vorgestellt?", a: 2007, unit: "" },
        { q: "Wie hoch ist die Zugspitze (in Metern)?", a: 2962, unit: "m" },
        { q: "Wie viele Kilometer sind es von Berlin nach München (Luftlinie)?", a: 504, unit: "km" }
      ]
    }
  ]
};
