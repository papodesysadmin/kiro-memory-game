// Personagens do jogo - Tux (🐧) é o principal!
const CHARACTERS = [
    '🐧', // Tux - personagem principal
    '🦊', // Raposa
    '🐻', // Urso
    '🐱', // Gato
    '🐶', // Cachorro
    '🦁', // Leão
    '🐸', // Sapo
    '🦉', // Coruja
];

// Estado do jogo
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = 0;
let timerInterval = null;
let isLocked = false;

// Elementos do DOM
const board = document.getElementById('board');
const movesDisplay = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const restartBtn = document.getElementById('restart-btn');
const winMessage = document.getElementById('win-message');
const winStats = document.getElementById('win-stats');
const playAgainBtn = document.getElementById('play-again-btn');

// Embaralhar array (Fisher-Yates)
function shuffle(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Criar o tabuleiro
function createBoard() {
    board.innerHTML = '';
    // Duplicar os personagens para formar pares
    const pairs = [...CHARACTERS, ...CHARACTERS];
    cards = shuffle(pairs);

    cards.forEach((char, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.index = index;
        card.dataset.character = char;

        card.innerHTML = `
            <div class="card-face card-front"></div>
            <div class="card-face card-back">${char}</div>
        `;

        card.addEventListener('click', () => flipCard(card));
        board.appendChild(card);
    });
}

// Virar carta
function flipCard(card) {
    // Ignorar cliques inválidos
    if (isLocked) return;
    if (card.classList.contains('flipped')) return;
    if (card.classList.contains('matched')) return;
    if (flippedCards.length >= 2) return;

    // Iniciar timer na primeira jogada
    if (moves === 0 && !timerInterval) {
        startTimer();
    }

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = `Jogadas: ${moves}`;
        checkMatch();
    }
}

// Verificar se as cartas combinam
function checkMatch() {
    const [card1, card2] = flippedCards;
    const match = card1.dataset.character === card2.dataset.character;

    if (match) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        flippedCards = [];

        // Verificar vitória
        if (matchedPairs === CHARACTERS.length) {
            setTimeout(showWinMessage, 600);
        }
    } else {
        isLocked = true;
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            isLocked = false;
        }, 1000);
    }
}

// Timer
function startTimer() {
    timerInterval = setInterval(() => {
        timer++;
        timerDisplay.textContent = `Tempo: ${timer}s`;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

// Mensagem de vitória
function showWinMessage() {
    stopTimer();
    winStats.textContent = `Você completou em ${moves} jogadas e ${timer} segundos!`;
    winMessage.classList.add('show');
}

// Reiniciar jogo
function resetGame() {
    stopTimer();
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    timer = 0;
    isLocked = false;
    movesDisplay.textContent = 'Jogadas: 0';
    timerDisplay.textContent = 'Tempo: 0s';
    winMessage.classList.remove('show');
    createBoard();
}

// Event listeners
restartBtn.addEventListener('click', resetGame);
playAgainBtn.addEventListener('click', resetGame);

// Iniciar o jogo
createBoard();
