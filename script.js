// Movi Game — Guess the Hindi movie from a one-sentence clue

let movies = [];
let deck = [];
let current = null;
let score = 0;
let streak = 0;
let round = 1;
let best = Number(localStorage.getItem('movi-game-best') || 0);
let hintUsed = false;
let usedHintPenalty = 0;

const clueText = document.getElementById('clue-text');
const guessForm = document.getElementById('guess-form');
const guessInput = document.getElementById('guess-input');
const hintBtn = document.getElementById('hint-btn');
const skipBtn = document.getElementById('skip-btn');
const feedback = document.getElementById('feedback');
const hintText = document.getElementById('hint-text');
const scoreEl = document.getElementById('score');
const streakEl = document.getElementById('streak');
const roundEl = document.getElementById('round');
const bestEl = document.getElementById('best');
const movieCountEl = document.getElementById('movie-count');

bestEl.textContent = best;

function normalize(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .trim();
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function refillDeckIfNeeded() {
  if (deck.length === 0) {
    deck = shuffle(movies);
  }
}

function nextRound() {
  refillDeckIfNeeded();
  current = deck.pop();
  hintUsed = false;
  usedHintPenalty = 0;
  feedback.textContent = '';
  feedback.className = 'feedback';
  hintText.textContent = '';
  guessInput.value = '';
  guessInput.disabled = false;
  hintBtn.disabled = false;
  clueText.textContent = current.clue;
  guessInput.focus();
  roundEl.textContent = round;
}

function updateStats() {
  scoreEl.textContent = score;
  streakEl.textContent = streak;
  if (score > best) {
    best = score;
    localStorage.setItem('movi-game-best', String(best));
  }
  bestEl.textContent = best;
}

function endRoundCorrect() {
  const points = Math.max(10 - usedHintPenalty, 2);
  score += points;
  streak += 1;
  feedback.textContent = `🎉 Correct! "${current.title}" (${current.year}). +${points} pts`;
  feedback.className = 'feedback correct';
  updateStats();
  advance();
}

function endRoundReveal(prefix) {
  streak = 0;
  feedback.textContent = `${prefix} It was "${current.title}" (${current.year}).`;
  feedback.className = 'feedback skip';
  updateStats();
  advance();
}

function advance() {
  guessInput.disabled = true;
  hintBtn.disabled = true;
  round += 1;
  setTimeout(nextRound, 1600);
}

guessForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!current || guessInput.disabled) return;
  const guess = normalize(guessInput.value);
  if (!guess) return;
  if (guess === normalize(current.title)) {
    endRoundCorrect();
  } else {
    streak = 0;
    updateStats();
    feedback.textContent = '❌ Not quite, try again!';
    feedback.className = 'feedback wrong';
    guessInput.value = '';
    guessInput.focus();
  }
});

hintBtn.addEventListener('click', () => {
  if (!current || hintUsed) return;
  hintUsed = true;
  usedHintPenalty = 4;
  hintText.textContent = `Hint: ${current.hint}`;
  hintBtn.disabled = true;
});

skipBtn.addEventListener('click', () => {
  if (!current) return;
  endRoundReveal('⏭ Skipped.');
});

fetch('movies.json')
  .then((res) => res.json())
  .then((data) => {
    movies = data;
    movieCountEl.textContent = movies.length;
    deck = shuffle(movies);
    nextRound();
  })
  .catch((err) => {
    clueText.textContent = 'Failed to load movie database. Please refresh.';
    console.error(err);
  });
