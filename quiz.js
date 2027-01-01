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
          { points: 100, type: "text", q: "In welchem Spiel baut man mit Blöcken und muss sich vor Creepern in Acht nehmen?", a: "Minecraft" },
          { points: 200, type: "text", q: "Wie heißt der Bruder von Super Mario?", a: "Luigi" },
          { points: 300, type: "text", q: "Welches gelbe Pokémon ist der treue Begleiter von Ash?", a: "Pikachu" },
          { points: 400, type: "text", q: "Wie heißt der Held, den man in „The Legend of Zelda“ meistens spielt?", a: "Link" },
          { points: 500, type: "text", q: "Wie heißt die Stadt, in der „GTA V“ spielt?", a: "Los Santos" }
        ]},
        { name: "Filme & Serien", questions: [
          { points: 100, type: "text", q: "Wie heißt der kleine Clownfisch, den sein Vater im ganzen Ozean sucht?", a: "Nemo" },
          { points: 200, type: "text", q: "Wie heißt der Schneemann in „Die Eiskönigin“?", a: "Olaf" },
          { points: 300, type: "text", q: "Welcher Superheld heißt im echten Leben Bruce Wayne?", a: "Batman" },
          { points: 400, type: "text", q: "In welcher Serie wird ein Chemielehrer zum Drogenkoch?", a: "Breaking Bad" },
          { points: 500, type: "text", q: "Welcher Schauspieler spielt Jack in „Titanic“?", a: "Leonardo DiCaprio" }
        ]},
        { name: "Musik", questions: [
          { points: 100, type: "text", q: "Welcher Sänger wird „King of Pop“ genannt?", a: "Michael Jackson" },
          { points: 200, type: "text", q: "Wer singt „Atemlos durch die Nacht“?", a: "Helene Fischer" },
          { points: 300, type: "text", q: "Wie viele Saiten hat eine normale Gitarre?", a: "Sechs" },
          { points: 400, type: "text", q: "Aus welchem Land kommt die Band ABBA?", a: "Schweden" },
          { points: 500, type: "text", q: "Mit welchem Lied gewann Lena 2010 den Eurovision Song Contest?", a: "„Satellite“" }
        ]},
        { name: "Allgemein-wissen", questions: [
          { points: 100, type: "text", q: "Welche Farbe entsteht, wenn man Blau und Gelb mischt?", a: "Grün" },
          { points: 200, type: "text", q: "Wie viele Bundesländer hat Deutschland?", a: "16" },
          { points: 300, type: "text", q: "Wie heißt die Hauptstadt von Spanien?", a: "Madrid" },
          { points: 400, type: "text", q: "Welches Land ist nach Fläche das größte der Welt?", a: "Russland" },
          { points: 500, type: "text", q: "In welchem Jahr betrat der erste Mensch den Mond?", a: "1969" }
        ]},
        { name: "Unnützes Wissen", questions: [
          { points: 100, type: "text", q: "Welches fliegende Säugetier schläft kopfüber?", a: "Die Fledermaus" },
          { points: 200, type: "text", q: "Was ist die Banane botanisch gesehen: Beere, Nuss oder Steinfrucht?", a: "Eine Beere" },
          { points: 300, type: "text", q: "Welches süße Lebensmittel wird bei richtiger Lagerung praktisch nie schlecht?", a: "Honig" },
          { points: 400, type: "text", q: "Welches Fabelwesen ist das Nationaltier von Schottland?", a: "Das Einhorn" },
          { points: 500, type: "text", q: "Welches australische Tier macht würfelförmige Häufchen?", a: "Der Wombat" }
        ]}
      ]
    },
    {
      type: "board", name: "Doppel-Board",
      categories: [
        { name: "Anime", questions: [
          { points: 200, type: "text", q: "Wie viele Dragon Balls muss man sammeln, um sich etwas wünschen zu können?", a: "Sieben" },
          { points: 400, type: "text", q: "In welchem Anime versteckt sich die Menschheit hinter riesigen Mauern vor Titanen?", a: "Attack on Titan" },
          { points: 600, type: "text", q: "Wie heißt der glatzköpfige Held, der jeden Gegner mit einem Schlag besiegt?", a: "Saitama (One Punch Man)" },
          { points: 800, type: "text", q: "Wie heißt Tanjiros Schwester in „Demon Slayer“, die zum Dämon wird?", a: "Nezuko" },
          { points: 1000, type: "text", q: "Wie heißt Sailor Moon in der deutschen Fassung, wenn sie nicht verwandelt ist?", a: "Bunny Tsukino (im Original Usagi)" }
        ]},
        { name: "Sport", questions: [
          { points: 200, type: "text", q: "Wie viele Ringe hat das olympische Symbol?", a: "Fünf" },
          { points: 400, type: "text", q: "In welcher Rennserie wurde Michael Schumacher siebenmal Weltmeister?", a: "Formel 1" },
          { points: 600, type: "text", q: "Wie nennt man es, wenn ein Spieler drei Tore in einem Spiel schießt?", a: "Hattrick" },
          { points: 800, type: "text", q: "Wie viele Löcher hat eine normale Golfrunde?", a: "18" },
          { points: 1000, type: "text", q: "In welchem Land fanden 1896 die ersten Olympischen Spiele der Neuzeit statt?", a: "Griechenland (Athen)" }
        ]},
        { name: "Essen & Trinken", questions: [
          { points: 200, type: "text", q: "Aus welchem Gemüse macht man klassische Pommes?", a: "Kartoffeln" },
          { points: 400, type: "text", q: "Aus welchem Getreide wird Popcorn gemacht?", a: "Mais" },
          { points: 600, type: "text", q: "Aus welcher Frucht werden Rosinen gemacht?", a: "Weintrauben" },
          { points: 800, type: "text", q: "Was ist die Hauptzutat von Hummus?", a: "Kichererbsen" },
          { points: 1000, type: "text", q: "Welcher italienische Frischkäse gehört klassisch ins Tiramisu?", a: "Mascarpone" }
        ]},
        { name: "Flaggen", questions: [
          { points: 200, type: "image", q: "Zu welchem Land gehört diese Flagge?", a: "Italien", media: "media/flagge-italien.png" },
          { points: 400, type: "image", q: "Zu welchem Land gehört diese Flagge?", a: "Türkei", media: "media/flagge-tuerkei.png" },
          { points: 600, type: "image", q: "Zu welchem Land gehört diese Flagge?", a: "Finnland", media: "media/flagge-finnland.png" },
          { points: 800, type: "image", q: "Zu welchem Land gehört diese Flagge?", a: "Jamaika", media: "media/flagge-jamaika.png" },
          { points: 1000, type: "image", q: "Zu welchem Land gehört diese Flagge?", a: "Thailand", media: "media/flagge-thailand.png" }
        ]},
        { name: "Internet & Memes", questions: [
          { points: 200, type: "text", q: "Was bedeuten zwei blaue Häkchen bei WhatsApp?", a: "Die Nachricht wurde gelesen" },
          { points: 400, type: "text", q: "Wofür steht „GG“ am Ende eines Spiels?", a: "Good Game" },
          { points: 600, type: "text", q: "Welche Hunderasse ist auf dem „Doge“-Meme zu sehen?", a: "Shiba Inu" },
          { points: 800, type: "text", q: "Welcher Song läuft, wenn man „gerickrollt“ wird?", a: "„Never Gonna Give You Up“ (Rick Astley)" },
          { points: 1000, type: "text", q: "Die „Nyan Cat“ fliegt mit einem Regenbogen durchs All. Was ist ihr Körper?", a: "Ein Pop-Tart (Toastgebäck)" }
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
