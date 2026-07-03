# 🎬 Movi Game — Guess the Bollywood Movie

A simple, fun web game where you guess a Hindi (Bollywood) movie from a one-sentence clue describing its plot.

**Play it live:** https://maalwa.github.io/movi-game/

## Features

- 📚 Database of 180+ classic and modern Hindi movies (`movies.json`)
- 📝 Each movie has a plot-based clue sentence (no spoilers of the title!)
- 💡 Optional hint (lead actor names) at a small point penalty
- ⏭ Skip button to move on to the next movie
- 🏆 Score, streak, and best-score tracking (saved locally in your browser)
- 📱 Responsive design — works on mobile and desktop
- ⚡ No build step — pure HTML, CSS, and vanilla JavaScript

## How to play

1. Read the clue sentence describing a Hindi movie's plot.
2. Type your guess for the movie title and hit **Guess**.
3. Use the **Hint** button if you're stuck (costs a few points).
4. Use **Skip** to reveal the answer and move to the next round.
5. Try to build the longest streak and beat your best score!

## Running locally

This is a static site — no build tools required. From the project folder, run any simple static server, for example:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

Then open `http://localhost:8080` in your browser.

## Project structure

```
movi-game/
├── index.html      # Page markup
├── style.css       # Styling
├── script.js       # Game logic
├── movies.json     # Movie database (title, year, clue, hint)
└── .github/workflows/deploy.yml  # GitHub Pages deployment
```

## Adding more movies

Add new entries to `movies.json` in this format:

```json
{
  "title": "Movie Name",
  "year": 2020,
  "hint": "Lead actor(s)",
  "clue": "A one-sentence description of the plot without naming the movie."
}
```

## License

For personal/educational use.
