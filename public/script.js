// ── Word List with Categories ──
const allWords = [

  // Greetings
  { tagalog: 'Kumusta',         english: 'How are you?',       category: 'greetings' },
  { tagalog: 'Magandang umaga', english: 'Good morning',       category: 'greetings' },
  { tagalog: 'Magandang hapon', english: 'Good afternoon',     category: 'greetings' },
  { tagalog: 'Magandang gabi',  english: 'Good evening',       category: 'greetings' },
  { tagalog: 'Salamat',         english: 'Thank you',          category: 'greetings' },
  { tagalog: 'Walang anuman',   english: "You're welcome",     category: 'greetings' },
  { tagalog: 'Oo',              english: 'Yes',                category: 'greetings' },
  { tagalog: 'Hindi',           english: 'No',                 category: 'greetings' },
  { tagalog: 'Paalam',          english: 'Goodbye',            category: 'greetings' },
  { tagalog: 'Paumanhin',       english: 'Excuse me / Sorry',  category: 'greetings' },

  // Food & Drink
  { tagalog: 'pagkain',   english: 'food',          category: 'food' },
  { tagalog: 'tubig',     english: 'water',         category: 'food' },
  { tagalog: 'kanin',     english: 'rice',          category: 'food' },
  { tagalog: 'karne',     english: 'meat',          category: 'food' },
  { tagalog: 'isda',      english: 'fish',          category: 'food' },
  { tagalog: 'itlog',     english: 'egg',           category: 'food' },
  { tagalog: 'gulay',     english: 'vegetables',    category: 'food' },
  { tagalog: 'prutas',    english: 'fruit',         category: 'food' },
  { tagalog: 'kape',      english: 'coffee',        category: 'food' },
  { tagalog: 'gatas',     english: 'milk',          category: 'food' },

  // Numbers
  { tagalog: 'isa',      english: 'one (1)',        category: 'numbers' },
  { tagalog: 'dalawa',   english: 'two (2)',        category: 'numbers' },
  { tagalog: 'tatlo',    english: 'three (3)',      category: 'numbers' },
  { tagalog: 'apat',     english: 'four (4)',       category: 'numbers' },
  { tagalog: 'lima',     english: 'five (5)',       category: 'numbers' },
  { tagalog: 'anim',     english: 'six (6)',        category: 'numbers' },
  { tagalog: 'pito',     english: 'seven (7)',      category: 'numbers' },
  { tagalog: 'walo',     english: 'eight (8)',      category: 'numbers' },
  { tagalog: 'siyam',    english: 'nine (9)',       category: 'numbers' },
  { tagalog: 'sampu',    english: 'ten (10)',       category: 'numbers' },

  // Family
  { tagalog: 'pamilya',  english: 'family',         category: 'family' },
  { tagalog: 'nanay',    english: 'mother / mom',   category: 'family' },
  { tagalog: 'tatay',    english: 'father / dad',   category: 'family' },
  { tagalog: 'anak',     english: 'child',          category: 'family' },
  { tagalog: 'kapatid',  english: 'sibling',        category: 'family' },
  { tagalog: 'kuya',     english: 'older brother',  category: 'family' },
  { tagalog: 'ate',      english: 'older sister',   category: 'family' },
  { tagalog: 'lolo',     english: 'grandfather',    category: 'family' },
  { tagalog: 'lola',     english: 'grandmother',    category: 'family' },
  { tagalog: 'kaibigan', english: 'friend',         category: 'family' },

  // Actions
  { tagalog: 'kumain',    english: 'to eat',         category: 'actions' },
  { tagalog: 'uminom',    english: 'to drink',       category: 'actions' },
  { tagalog: 'matulog',   english: 'to sleep',       category: 'actions' },
  { tagalog: 'gumising',  english: 'to wake up',     category: 'actions' },
  { tagalog: 'maglakad',  english: 'to walk',        category: 'actions' },
  { tagalog: 'tumakbo',   english: 'to run',         category: 'actions' },
  { tagalog: 'magsalita', english: 'to speak',       category: 'actions' },
  { tagalog: 'marinig',   english: 'to hear / listen', category: 'actions' },
  { tagalog: 'makita',    english: 'to see / look',  category: 'actions' },
  { tagalog: 'matuto',    english: 'to learn',       category: 'actions' },
];

// ── State ──
let deck         = [...allWords];  // active deck (filtered by category)
let currentIndex = 0;
let gotCount     = 0;
let missedCount  = 0;
let isFlipped    = false;

// ── DOM References ──
const card         = document.getElementById('card');
const tagalogWord  = document.getElementById('tagalog-word');
const englishWord  = document.getElementById('english-word');
const counter      = document.getElementById('counter');
const scoreEl      = document.getElementById('score');
const progressBar  = document.getElementById('progress-bar');
const scoreButtons = document.getElementById('score-buttons');
const gotBtn       = document.getElementById('got-btn');
const missedBtn    = document.getElementById('missed-btn');
const prevBtn      = document.getElementById('prev-btn');
const nextBtn      = document.getElementById('next-btn');
const shuffleBtn   = document.getElementById('shuffle-btn');
const catButtons   = document.querySelectorAll('.cat-btn');

// ── Display a card at a given index ──
function showCard(index) {
  // Reset flip state
  isFlipped = false;
  card.classList.remove('flipped');
  scoreButtons.classList.remove('visible');

  // Wait for un-flip animation before swapping text
  setTimeout(() => {
    tagalogWord.textContent = deck[index].tagalog;
    englishWord.textContent = deck[index].english;
    updateStats();
  }, 200);
}

// ── Update counter, progress bar, score display ──
function updateStats() {
  const total = deck.length;
  const position = currentIndex + 1;

  counter.textContent = `Card ${position} of ${total}`;
  scoreEl.innerHTML   = `✅ ${gotCount} &nbsp; ❌ ${missedCount}`;

  const percent = total > 0 ? (position / total) * 100 : 0;
  progressBar.style.width = `${percent}%`;
}

// ── Flip the card ──
card.addEventListener('click', () => {
  isFlipped = !isFlipped;
  card.classList.toggle('flipped');

  // Show score buttons only after flipping to the answer
  if (isFlipped) {
    scoreButtons.classList.add('visible');
  } else {
    scoreButtons.classList.remove('visible');
  }
});

// ── Score buttons ──
gotBtn.addEventListener('click', () => {
  gotCount++;
  goNext();
});

missedBtn.addEventListener('click', () => {
  missedCount++;
  goNext();
});

// ── Move to next card ──
function goNext() {
  if (currentIndex < deck.length - 1) {
    currentIndex++;
    showCard(currentIndex);
  } else {
    // End of deck — show a simple completion message
    showCompletion();
  }
}

// ── Navigation buttons ──
prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    showCard(currentIndex);
  }
});

nextBtn.addEventListener('click', () => {
  goNext();
});

// ── Shuffle the deck (Fisher-Yates algorithm) ──
shuffleBtn.addEventListener('click', () => {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  currentIndex  = 0;
  gotCount      = 0;
  missedCount   = 0;
  showCard(currentIndex);
});

// ── Category filter ──
catButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button style
    catButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const selected = btn.dataset.category;

    // Filter the deck based on selected category
    deck = selected === 'all'
      ? [...allWords]
      : allWords.filter(w => w.category === selected);

    // Reset everything
    currentIndex = 0;
    gotCount     = 0;
    missedCount  = 0;
    showCard(currentIndex);
  });
});

// ── End of deck completion message ──
function showCompletion() {
  const total    = deck.length;
  const accuracy = total > 0 ? Math.round((gotCount / (gotCount + missedCount)) * 100) : 0;

  tagalogWord.textContent = '🎉 Deck Complete!';
  englishWord.textContent = `${gotCount}/${gotCount + missedCount} correct — ${accuracy}%`;

  card.classList.remove('flipped');
  scoreButtons.classList.remove('visible');
  progressBar.style.width = '100%';
  counter.textContent = `Done! ${total} cards reviewed.`;
}

// ── Init — show the first card on load ──
showCard(currentIndex);
