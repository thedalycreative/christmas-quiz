// Supabase Realtime is only used to pass live messages between the TV and phones.
// The publishable key is safe to be public; no database tables are used.
window.QUIZ_CONFIG = {
  supabaseUrl: "https://rkmagkdredobeexuctvr.supabase.co",
  supabaseKey: "sb_publishable_iB1KJjbVw2flVNH3wpNaqQ_U1fHMW1t",
  youtubeId: "bE9T0ocxTvU",
  channelPrefix: "xmas-quiz-",
  podiumEvery: 5, // show the podium after every 5th question
  // Auto-advance timings (seconds). Every screen also has a button to skip ahead.
  autoRevealSeconds: 5,   // answer revealed -> leaderboard
  autoScoresSeconds: 6,   // leaderboard -> next question
  autoPodiumSeconds: 20,  // podium -> next question
  // Background music: public-domain carols by US military bands (see CREDITS.md).
  musicVolume: 0.45,
  music: ["audio/bg-hark-the-herald.mp3", "audio/bg-fum-fum-fum.mp3", "audio/bg-angels-we-have-heard.mp3"],
};

// Avatars players can pick when they join.
window.AVATARS = [
  { e: "🎅", n: "Santa" },
  { e: "🤶", n: "Mrs Claus" },
  { e: "🧝", n: "Elf" },
  { e: "🦌", n: "Reindeer" },
  { e: "⛄", n: "Snowman" },
  { e: "🍪", n: "Gingerbread" },
  { e: "🐧", n: "Penguin" },
  { e: "🎄", n: "Tree" },
  { e: "👼", n: "Angel" },
  { e: "🐨", n: "Koala" },
  { e: "🦘", n: "Kangaroo" },
  { e: "🎁", n: "Present" },
];

// Player colours – each one can only be taken by one player.
window.COLOURS = [
  { c: "#e21b3c", n: "Red" },
  { c: "#1368ce", n: "Blue" },
  { c: "#26890c", n: "Green" },
  { c: "#d89e00", n: "Gold" },
  { c: "#864cbf", n: "Purple" },
  { c: "#e84393", n: "Pink" },
  { c: "#f0700a", n: "Orange" },
  { c: "#0aa3a3", n: "Teal" },
];
