// Four quizzes of 15 (Quiz 4 is adults only). Edit questions here. c = index of the correct answer (0 = first).
// Optional: media {type:'audio', src, start} or {type:'youtube', id, start} plays on the TV; time overrides the 20s timer.
window.QUIZZES = [
 [
  {
   "q": "Which reindeer has a shiny red nose?",
   "a": [
    "Dasher",
    "Comet",
    "Rudolph",
    "Blitzen"
   ],
   "c": 2
  },
  {
   "q": "How many reindeer pull Santa's sleigh, counting Rudolph?",
   "a": [
    "9",
    "6",
    "12",
    "8"
   ],
   "c": 0
  },
  {
   "q": "Which of these is NOT one of Santa's reindeer?",
   "a": [
    "Cupid",
    "Rocket",
    "Comet",
    "Vixen"
   ],
   "c": 1
  },
  {
   "q": "Where is the clutch pedal in a manual car?",
   "a": [
    "Left",
    "Right",
    "Middle"
   ],
   "c": 0
  },
  {
   "q": "In Home Alone, what is the boy's name?",
   "a": [
    "Kevin",
    "Kyle",
    "Kenny",
    "Kurt"
   ],
   "c": 0
  },
  {
   "q": "Who sang the Christmas hit 'Last Christmas'?",
   "a": [
    "Wham!",
    "ABBA",
    "Queen",
    "The Beatles"
   ],
   "c": 0
  },
  {
   "q": "Which cute animal is Rottnest Island famous for?",
   "a": [
    "Quokka",
    "Wombat",
    "Koala",
    "Platypus"
   ],
   "c": 0
  },
  {
   "q": "Which store does Bek work for?",
   "a": [
    "Best & Less",
    "Lowes",
    "Kmart",
    "Target"
   ],
   "c": 1
  },
  {
   "q": "Joke time! What do you get if you cross a snowman with a vampire?",
   "a": [
    "Frostbite",
    "Ice fangs",
    "A cold bat",
    "Snow-ula"
   ],
   "c": 0
  },
  {
   "q": "In Love Actually, what job does Hugh Grant's character have?",
   "a": [
    "Prime Minister",
    "Teacher",
    "Rock star",
    "Butler"
   ],
   "c": 0
  },
  {
   "q": "🎵 Listen! What's this Christmas song called?",
   "a": [
    "Jingle Bells",
    "Deck the Halls",
    "Silent Night",
    "Joy to the World"
   ],
   "c": 1,
   "media": {
    "type": "audio",
    "src": "audio/q-easy-carol.mp3",
    "start": 0
   }
  },
  {
   "q": "Which river runs through the middle of Perth?",
   "a": [
    "Murray River",
    "Swan River",
    "Yarra River",
    "Brisbane River"
   ],
   "c": 1
  },
  {
   "q": "On a hot Perth Christmas arvo, what is the 'Fremantle Doctor'?",
   "a": [
    "A lifeguard",
    "A cooling sea breeze",
    "A Santa at the markets",
    "A cold drink"
   ],
   "c": 1
  },
  {
   "q": "Redhead fun fact! Roughly what share of people worldwide have red hair?",
   "a": [
    "About 1-2%",
    "About 10%",
    "About 25%",
    "About 50%"
   ],
   "c": 0
  },
  {
   "q": "What do people hang up hoping Santa will fill them?",
   "a": [
    "Socks on the line",
    "Stockings",
    "Hats",
    "Backpacks"
   ],
   "c": 1
  }
 ],
 [
  {
   "q": "In Australia, what season is it at Christmas?",
   "a": [
    "Winter",
    "Summer",
    "Autumn",
    "Spring"
   ],
   "c": 1
  },
  {
   "q": "Science fact! In winter, reindeer eyes change colour from gold to what?",
   "a": [
    "Red",
    "Green",
    "Blue",
    "Silver"
   ],
   "c": 2
  },
  {
   "q": "Christmas Island, an Aussie territory, is famous for millions of which red animals?",
   "a": [
    "Crabs",
    "Parrots",
    "Ants",
    "Lobsters"
   ],
   "c": 0
  },
  {
   "q": "Which optometrist does Darcy work for?",
   "a": [
    "Specsavers",
    "OPSM",
    "Bailey Nelson",
    "Oscar Wylee"
   ],
   "c": 2
  },
  {
   "q": "What is the name of the Grinch's dog?",
   "a": [
    "Rex",
    "Buddy",
    "Max",
    "Spot"
   ],
   "c": 2
  },
  {
   "q": "Who sings 'All I Want for Christmas Is You'?",
   "a": [
    "Taylor Swift",
    "Michael Bublé",
    "Ariana Grande",
    "Mariah Carey"
   ],
   "c": 3
  },
  {
   "q": "Which huge Perth park is one of the biggest inner-city parks in the world?",
   "a": [
    "Hyde Park",
    "Centennial Park",
    "Kings Park",
    "Queens Park"
   ],
   "c": 2
  },
  {
   "q": "What season is it at Christmas for most of the rest of the world?",
   "a": [
    "Summer",
    "Winter",
    "Spring",
    "Autumn"
   ],
   "c": 1
  },
  {
   "q": "Joke time! What do elves learn at school?",
   "a": [
    "The elf-abet",
    "Gift-ology",
    "Sleigh-thematics",
    "Toy story"
   ],
   "c": 0
  },
  {
   "q": "'Jingle Bell Rock' is the talent show song in which movie?",
   "a": [
    "Mean Girls",
    "Elf",
    "Grease",
    "High School Musical"
   ],
   "c": 0
  },
  {
   "q": "🎵 Listen! What's this Christmas carol called?",
   "a": [
    "Silent Night",
    "Away in a Manger",
    "O Christmas Tree",
    "The First Noel"
   ],
   "c": 2,
   "media": {
    "type": "audio",
    "src": "audio/q-medium-carol.mp3",
    "start": 0
   }
  },
  {
   "q": "What colour are the swans on WA's state emblem?",
   "a": [
    "White",
    "Grey",
    "Gold",
    "Black"
   ],
   "c": 3
  },
  {
   "q": "In type 1 diabetes, which organ stops making insulin?",
   "a": [
    "Liver",
    "Kidneys",
    "Pancreas",
    "Heart"
   ],
   "c": 2
  },
  {
   "q": "Which sport is famous for its Boxing Day Test in Melbourne?",
   "a": [
    "Footy",
    "Tennis",
    "Cricket",
    "Rugby"
   ],
   "c": 2
  },
  {
   "q": "Which plant are people meant to kiss under at Christmas?",
   "a": [
    "Holly",
    "Mistletoe",
    "Ivy",
    "Poinsettia"
   ],
   "c": 1
  }
 ],
 [
  {
   "q": "What do you usually find inside a Christmas cracker?",
   "a": [
    "A paper hat, joke and toy",
    "Lollies only",
    "A gift card",
    "Confetti only"
   ],
   "c": 0
  },
  {
   "q": "Which famous meringue dessert is an Aussie Christmas favourite?",
   "a": [
    "Trifle",
    "Lamington",
    "Pavlova",
    "Tiramisu"
   ],
   "c": 2
  },
  {
   "q": "In 'The Twelve Days of Christmas', what's the gift on day one?",
   "a": [
    "Two turtle doves",
    "Five gold rings",
    "A partridge in a pear tree",
    "Three French hens"
   ],
   "c": 2
  },
  {
   "q": "Which of our dogs is the smallest?",
   "a": [
    "Duke",
    "Goldie",
    "Chino",
    "Lola"
   ],
   "c": 2
  },
  {
   "q": "Where does the train go in The Polar Express?",
   "a": [
    "The South Pole",
    "Lapland",
    "The North Pole",
    "The Moon"
   ],
   "c": 2
  },
  {
   "q": "Which country is Christmas crooner Michael Bublé from?",
   "a": [
    "USA",
    "Canada",
    "England",
    "Ireland"
   ],
   "c": 1
  },
  {
   "q": "What hangs inside the big glass tower on Perth's riverfront?",
   "a": [
    "Bells",
    "A giant clock",
    "A Christmas tree",
    "A telescope"
   ],
   "c": 0
  },
  {
   "q": "Which RTRFM show did Tim and Serika volunteer for?",
   "a": [
    "Pride Hour",
    "All Things Queer",
    "Rainbow Radio",
    "Out Loud"
   ],
   "c": 1
  },
  {
   "q": "Joke time! What is Santa's favourite type of music?",
   "a": [
    "Wrap",
    "Rock",
    "Sleigh-metal",
    "Jingle-pop"
   ],
   "c": 0
  },
  {
   "q": "In The Nightmare Before Christmas, Jack is the king of which town?",
   "a": [
    "Christmas Town",
    "Halloween Town",
    "Easter Town",
    "Spooky Town"
   ],
   "c": 1
  },
  {
   "q": "🎵 Listen! Who sings this Christmas classic?",
   "a": [
    "Dolly Parton",
    "Brenda Lee",
    "Patsy Cline",
    "Connie Francis"
   ],
   "c": 1,
   "media": {
    "type": "youtube",
    "id": "TFsZy9t-qDc",
    "start": 3
   },
   "time": 25
  },
  {
   "q": "When it's 12 noon Christmas Day in Perth, what time is it in Sydney?",
   "a": [
    "10am",
    "12 noon",
    "3pm",
    "6pm"
   ],
   "c": 2
  },
  {
   "q": "Which AFL team from Perth wears purple?",
   "a": [
    "West Coast Eagles",
    "Fremantle Dockers",
    "Adelaide Crows",
    "Geelong Cats"
   ],
   "c": 1
  },
  {
   "q": "Which department does Serika work for?",
   "a": [
    "Dept of Health",
    "Dept of Education",
    "Dept of Transport",
    "Dept of Justice"
   ],
   "c": 3
  },
  {
   "q": "What date is Boxing Day?",
   "a": [
    "24 December",
    "25 December",
    "26 December",
    "1 January"
   ],
   "c": 2
  }
 ],
 [
  {
   "q": "Which country is credited with starting the Christmas tree tradition?",
   "a": [
    "England",
    "Germany",
    "USA",
    "Norway"
   ],
   "c": 1
  },
  {
   "q": "The real St Nicholas was a bishop in which modern-day country?",
   "a": [
    "Greece",
    "Italy",
    "Turkey",
    "Finland"
   ],
   "c": 2
  },
  {
   "q": "Which drinks company's 1931 ads helped make the jolly red-suited Santa famous?",
   "a": [
    "Pepsi",
    "Schweppes",
    "Guinness",
    "Coca-Cola"
   ],
   "c": 3
  },
  {
   "q": "Male reindeer drop their antlers before Christmas. So Santa's antlered reindeer are probably…",
   "a": [
    "Female",
    "Male",
    "Castrated elves",
    "Moose in disguise"
   ],
   "c": 0
  },
  {
   "q": "In Die Hard, what's the name of the building John McClane is trapped in?",
   "a": [
    "Nakatomi Plaza",
    "Trump Tower",
    "Hanson Heights",
    "Gruber Centre"
   ],
   "c": 0
  },
  {
   "q": "Which band sang 'Fairytale of New York' with Kirsty MacColl?",
   "a": [
    "The Dubliners",
    "The Pogues",
    "U2",
    "The Cranberries"
   ],
   "c": 1
  },
  {
   "q": "The word 'mistletoe' comes from Old English words meaning what?",
   "a": [
    "Kiss on a branch",
    "Dung on a twig",
    "Winter's gift",
    "Sticky berry"
   ],
   "c": 1
  },
  {
   "q": "Rudolph was invented in 1939 as a marketing gimmick for which company?",
   "a": [
    "Coca-Cola",
    "Macy's",
    "Montgomery Ward",
    "Sears"
   ],
   "c": 2
  },
  {
   "q": "Which spirit is traditionally poured over the Christmas pudding and set on fire?",
   "a": [
    "Vodka",
    "Gin",
    "Tequila",
    "Brandy"
   ],
   "c": 3
  },
  {
   "q": "In Love Actually, what do John and Judy do for a living?",
   "a": [
    "Wedding singers",
    "Body doubles for sex scenes",
    "Department store Santas",
    "Airport security"
   ],
   "c": 1
  },
  {
   "q": "🎵 Listen! Who sings this Christmas hit?",
   "a": [
    "John Lennon",
    "Elton John",
    "Paul McCartney",
    "Cliff Richard"
   ],
   "c": 2,
   "media": {
    "type": "youtube",
    "id": "94Ye-3C1FC8",
    "start": 0
   },
   "time": 25
  },
  {
   "q": "In Japan, which fast-food chain is a hugely popular Christmas dinner?",
   "a": [
    "McDonald's",
    "Pizza Hut",
    "KFC",
    "Subway"
   ],
   "c": 2
  },
  {
   "q": "Who plays the boozy, foul-mouthed Santa in Bad Santa (2003)?",
   "a": [
    "Billy Bob Thornton",
    "Bill Murray",
    "Jim Carrey",
    "Will Ferrell"
   ],
   "c": 0
  },
  {
   "q": "Krampus, the horned monster who punishes naughty kids, comes from the folklore of which country?",
   "a": [
    "Sweden",
    "Austria",
    "Ireland",
    "Spain"
   ],
   "c": 1
  },
  {
   "q": "What's the warm spiced wine sold at Christmas markets called?",
   "a": [
    "Sangria",
    "Mulled wine",
    "Port",
    "Prosecco"
   ],
   "c": 1
  }
 ]
];
window.TIME_LIMIT = 20;
