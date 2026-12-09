# 🎄 Christmas Quiz

A Kahoot-style Christmas quiz for the TV. The TV shows a Christmas video, then a quiz that everyone plays from their phones.

## How to play

1. Open the site on the TV. The Christmas video plays (press **🔊 Sound on** for audio).
2. Pick **Quiz One (Easy)**, **Quiz Two (Medium)**, **Quiz Three (Hard!)** or **Quiz Four (Extra-Hard)** (15 questions each). A QR code and a 4-letter game code appear.
3. Everyone scans the QR code with their phone and types their name.
4. Press **Let's go!** Questions show on the TV, and players tap their answer on their phone.
5. Faster correct answers score more points (500–1000). Scores show after every question.

TV remote / keyboard: the main button is always focused, so **Enter** moves the game along.

## Auto-play and music

- After an answer is revealed the TV moves on by itself: 5 s to the leaderboard, 6 s to the next question, 20 s on podiums. A bar along the top shows the countdown, and the button on screen skips ahead. Timings are in `config.js`.
- Public-domain Christmas carols play in the lobby, leaderboards and podiums, and quietly during questions. Turn them off with **🎵 Music on** (bottom left).
- Question 11 of every quiz is a listening question played on the TV: "What's this song called?" (Easy, Medium) or "Who sings this?" (Hard, Extra-Hard). See `CREDITS.md`.

## Editing questions

Questions live in `questions.js` – four lists of 15, one per quiz. Each quiz has its own scores, and players join again for each quiz. `c` is the position of the correct answer, counting from 0.
Each question has 20 seconds (`TIME_LIMIT`).

## How it works

- Players pick a Christmas avatar and their own colour (each colour can only be taken once).
- A podium shows after every 5 questions (`podiumEvery` in `config.js`) and at the end.
- Plain HTML, CSS and JavaScript – no build step. Hosted on Vercel.
- The TV and phones talk through **Supabase Realtime broadcast** (no database tables).
  The TV is the "host": it keeps the scores and sends the game state to phones.
- Settings (Supabase project, YouTube video) are in `config.js`.
