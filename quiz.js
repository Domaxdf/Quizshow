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
        { name: "Filme & Serien", questions: [
          { points: 100, type: "text", q: "Wie heißt die Zauberschule, die Harry Potter besucht?", a: "Hogwarts" },
          { points: 200, type: "text", q: "Wie heißt der Hobbit, der in „Der Herr der Ringe“ den Ring zum Schicksalsberg bringt?", a: "Frodo Beutlin" },
          { points: 300, type: "text", q: "In welcher Stadt leben die Simpsons?", a: "Springfield" },
          { points: 400, type: "text", q: "Wie heißt die Kleinstadt in Indiana, in der „Stranger Things“ spielt?", a: "Hawkins" },
          { points: 500, type: "text", q: "Welcher Film hat als erster nicht-englischsprachiger Film den Oscar als „Bester Film“ gewonnen?", a: "Parasite (2020)" }
        ]},
        { name: "Musik", questions: [
          { points: 100, type: "text", q: "Wer singt „Shape of You“?", a: "Ed Sheeran" },
          { points: 200, type: "text", q: "Von welcher Band stammt „Bohemian Rhapsody“?", a: "Queen" },
          { points: 300, type: "text", q: "Welcher Deutschrapper landete 2015 mit „Astronaut“ (mit Andreas Bourani) einen Riesenhit?", a: "Sido" },
          { points: 400, type: "text", q: "Welcher Rapper hat die meisten Nummer-1-Hits in den deutschen Single-Charts und hat dabei sogar die Beatles überholt?", a: "Capital Bra" },
          { points: 500, type: "text", q: "Welche Sängerin heißt mit bürgerlichem Namen Stefani Germanotta?", a: "Lady Gaga" }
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
      type: "board", name: "Doppel-Board",
      categories: [
        { name: "Anime", questions: [
          { points: 200, type: "text", q: "Wie heißt der Ninja mit dem Fuchsgeist in sich, der unbedingt Hokage werden will?", a: "Naruto Uzumaki" },
          { points: 400, type: "text", q: "Wie heißt der Pirat mit dem Strohhut, der König der Piraten werden will?", a: "Monkey D. Ruffy (Luffy)" },
          { points: 600, type: "text", q: "Wie heißt das Notizbuch, mit dem Light Yagami Menschen tötet, indem er ihre Namen hineinschreibt?", a: "Death Note" },
          { points: 800, type: "text", q: "Welches japanische Studio hat „Chihiros Reise ins Zauberland“ gemacht?", a: "Studio Ghibli" },
          { points: 1000, type: "text", q: "Wie lautet Gokus Saiyajin-Name in Dragon Ball?", a: "Kakarott" }
        ]},
        { name: "Sport", questions: [
          { points: 200, type: "text", q: "Wie viele Spieler einer Fußballmannschaft stehen gleichzeitig auf dem Platz?", a: "Elf" },
          { points: 400, type: "text", q: "In welcher Sportart gibt es einen „Slam Dunk“?", a: "Basketball" },
          { points: 600, type: "text", q: "Wie oft wurde die deutsche Männer-Nationalmannschaft Fußball-Weltmeister?", a: "Viermal (1954, 1974, 1990, 2014)" },
          { points: 800, type: "text", q: "Wie lang ist ein Marathon?", a: "42,195 km" },
          { points: 1000, type: "text", q: "Welches Land hat insgesamt die meisten Medaillen bei Olympischen Winterspielen gewonnen?", a: "Norwegen" }
        ]},
        { name: "Essen & Trinken", questions: [
          { points: 200, type: "text", q: "Aus welchem Land stammt Sushi?", a: "Japan" },
          { points: 400, type: "text", q: "Welche Frucht ist die Hauptzutat von Guacamole?", a: "Avocado" },
          { points: 600, type: "text", q: "Aus welcher Milch wird der original italienische „Mozzarella di Bufala“ gemacht?", a: "Büffelmilch" },
          { points: 800, type: "text", q: "Welches Gewürz gilt als das teuerste der Welt?", a: "Safran" },
          { points: 1000, type: "text", q: "In welcher Stadt wurde der Döner im Brot, wie wir ihn kennen, der bekanntesten Geschichte nach erfunden?", a: "Berlin" }
        ]},
        { name: "Flaggen", questions: [
          { points: 200, type: "image", q: "Zu welchem Land gehört diese Flagge?", a: "Japan", media: "media/flagge-japan.png" },
          { points: 400, type: "image", q: "Zu welchem Land gehört diese Flagge?", a: "Schweden", media: "media/flagge-schweden.png" },
          { points: 600, type: "image", q: "Zu welchem Land gehört diese Flagge?", a: "Griechenland", media: "media/flagge-griechenland.png" },
          { points: 800, type: "image", q: "Zu welchem Land gehört diese Flagge?", a: "Kolumbien", media: "media/flagge-kolumbien.png" },
          { points: 1000, type: "image", q: "Zu welchem Land gehört diese Flagge?", a: "Bangladesch", media: "media/flagge-bangladesch.png" }
        ]},
        { name: "Internet & Memes", questions: [
          { points: 200, type: "text", q: "Wofür steht „LOL“?", a: "Laughing out loud" },
          { points: 400, type: "text", q: "Zu welchem Konzern gehört Instagram?", a: "Meta (früher Facebook)" },
          { points: 600, type: "text", q: "Wie heißt Twitter seit 2023?", a: "X" },
          { points: 800, type: "text", q: "Wie heißt das allererste Video, das 2005 auf YouTube hochgeladen wurde?", a: "„Me at the zoo“" },
          { points: 1000, type: "text", q: "In welchem Jahr ist Twitch gestartet?", a: "2011" }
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
