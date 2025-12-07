// 24 Game - Reken Puzzel voor Basisschool

const puzzles = {
    // Niveau 1: Heel eenvoudig - alleen vermenigvuldiging
    1: [
        { numbers: [1, 2, 3, 4], solution: "1 × 2 × 3 × 4 = 24" },
        { numbers: [2, 2, 2, 3], solution: "2 × 2 × 2 × 3 = 24" },
        { numbers: [1, 1, 4, 6], solution: "1 × 1 × 4 × 6 = 24" },
        { numbers: [1, 1, 3, 8], solution: "1 × 1 × 3 × 8 = 24" },
        { numbers: [1, 2, 2, 6], solution: "1 × 2 × 2 × 6 = 24" }
    ],

    // Niveau 2: Eenvoudig - plus en keer
    2: [
        { numbers: [3, 3, 3, 3], solution: "3 × 3 × 3 - 3 = 24" },
        { numbers: [2, 4, 6, 1], solution: "6 × 4 × (2 - 1) = 24" },
        { numbers: [2, 2, 4, 6], solution: "6 × 4 ÷ 2 × 2 = 24" },
        { numbers: [2, 3, 4, 4], solution: "(4 + 4) × (3 × 2 ÷ 2) = 24" },
        { numbers: [1, 4, 5, 6], solution: "(5 + 1) × 4 × 6 ÷ 6 = 24" }
    ],

    // Niveau 3: Gemiddeld
    3: [
        { numbers: [2, 3, 8, 1], solution: "8 × 3 × (2 - 1) = 24" },
        { numbers: [3, 4, 6, 2], solution: "6 × 4 × (3 - 2) = 24" },
        { numbers: [2, 4, 6, 8], solution: "(8 - 2) × (6 - 2) = 24" },
        { numbers: [6, 6, 3, 1], solution: "(6 + 6) × (3 - 1) = 24" },
        { numbers: [3, 5, 7, 1], solution: "(7 + 5) × (3 - 1) = 24" }
    ],

    // Niveau 4: Lastig
    4: [
        { numbers: [9, 3, 6, 2], solution: "(9 - 3) × (6 - 2) = 24" },
        { numbers: [2, 7, 8, 1], solution: "8 ÷ 2 × (7 - 1) = 24" },
        { numbers: [4, 4, 5, 5], solution: "5 × 5 - 4 ÷ 4 = 24" },
        { numbers: [6, 6, 8, 2], solution: "(8 - 6 + 2) × 6 = 24" },
        { numbers: [3, 3, 8, 8], solution: "8 ÷ (3 - 8 ÷ 3) = 24" }
    ],

    // Niveau 5: Uitdagend - met breuken
    5: [
        { numbers: [1, 3, 4, 6], solution: "6 ÷ (1 - 3 ÷ 4) = 24" },
        { numbers: [3, 3, 7, 7], solution: "(3 + 3 ÷ 7) × 7 = 24" },
        { numbers: [1, 5, 5, 5], solution: "(5 - 1 ÷ 5) × 5 = 24" },
        { numbers: [4, 4, 8, 8], solution: "(8 - 8 ÷ 4) × 4 = 24" },
        { numbers: [2, 3, 5, 6], solution: "6 × (5 - 3 + 2) = 24" }
    ]
};

// Game state
let currentLevel = 1;
let currentCardIndex = 0;
let isFlipped = false;

// DOM Elements
const levelSelector = document.querySelector('.level-selector');
const gameArea = document.getElementById('gameArea');
const instructions = document.getElementById('instructions');
const gameCard = document.getElementById('gameCard');
const levelButtons = document.querySelectorAll('.level-btn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const homeBtn = document.getElementById('homeBtn');
const currentLevelSpan = document.getElementById('currentLevel');
const cardCounterSpan = document.getElementById('cardCounter');

// Number display elements
const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const num3 = document.getElementById('num3');
const num4 = document.getElementById('num4');
const solutionDiv = document.getElementById('solution');

// Initialize game
function init() {
    // Level button click handlers
    levelButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const level = parseInt(btn.dataset.level);
            startLevel(level);
        });
    });

    // Card click handler
    gameCard.addEventListener('click', toggleCard);

    // Navigation handlers
    prevBtn.addEventListener('click', previousCard);
    nextBtn.addEventListener('click', nextCard);
    homeBtn.addEventListener('click', goHome);
}

// Start a level
function startLevel(level) {
    currentLevel = level;
    currentCardIndex = 0;
    isFlipped = false;

    // Hide level selector and instructions, show game area
    levelSelector.style.display = 'none';
    instructions.style.display = 'none';
    gameArea.style.display = 'block';

    // Update display
    updateCard();
    updateNavigation();
}

// Update the current card display
function updateCard() {
    const puzzle = puzzles[currentLevel][currentCardIndex];

    // Reset flip state
    isFlipped = false;
    gameCard.classList.remove('flipped');

    // Update numbers
    num1.textContent = puzzle.numbers[0];
    num2.textContent = puzzle.numbers[1];
    num3.textContent = puzzle.numbers[2];
    num4.textContent = puzzle.numbers[3];

    // Update solution
    solutionDiv.textContent = puzzle.solution;

    // Update level and card counter
    const stars = '⭐'.repeat(currentLevel);
    currentLevelSpan.textContent = `${stars} Niveau ${currentLevel}`;
    cardCounterSpan.textContent = `Kaart ${currentCardIndex + 1} van ${puzzles[currentLevel].length}`;
}

// Toggle card flip
function toggleCard() {
    isFlipped = !isFlipped;
    gameCard.classList.toggle('flipped');
}

// Navigate to previous card
function previousCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        updateCard();
        updateNavigation();
    }
}

// Navigate to next card
function nextCard() {
    if (currentCardIndex < puzzles[currentLevel].length - 1) {
        currentCardIndex++;
        updateCard();
        updateNavigation();
    }
}

// Update navigation button states
function updateNavigation() {
    prevBtn.disabled = currentCardIndex === 0;
    nextBtn.disabled = currentCardIndex === puzzles[currentLevel].length - 1;
}

// Go back to home/level selector
function goHome() {
    gameArea.style.display = 'none';
    levelSelector.style.display = 'block';
    instructions.style.display = 'block';
}

// Start the game when page loads
document.addEventListener('DOMContentLoaded', init);
