const board = document.getElementById('game-board');
const moveDisplay = document.getElementById('move-count');
const bestDisplay = document.getElementById('best-score');
const restartBtn = document.getElementById('restart-btn');

const icons = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
let cards = [...icons, ...icons];
let flippedCards = [];
let matchedCount = 0;
let moves = 0;
let isLockBoard = false;

// Load high score on startup
let bestScore = localStorage.getItem('memory-best-score');
bestDisplay.innerText = bestScore ? bestScore : '--';

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
    board.innerHTML = '';
    flippedCards = [];
    matchedCount = 0;
    moves = 0;
    isLockBoard = false;
    moveDisplay.innerText = moves;

    shuffle(cards).forEach(icon => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <div class="card-face card-front">?</div>
            <div class="card-face card-back">${icon}</div>
        `;
        card.addEventListener('click', flipCard);
        board.appendChild(card);
    });
}

function flipCard() {
    if (isLockBoard || this === flippedCards[0] || this.classList.contains('flipped')) return;

    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        moves++;
        moveDisplay.innerText = moves;
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.querySelector('.card-back').innerText === card2.querySelector('.card-back').innerText;

    if (isMatch) {
        matchedCount += 2;
        flippedCards = [];
        if (matchedCount === cards.length) handleWin();
    } else {
        isLockBoard = true;
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            isLockBoard = false;
        }, 1000);
    }
}

function handleWin() {
    setTimeout(() => {
        alert(`You won in ${moves} moves!`);
        
        if (!bestScore || moves < bestScore) {
            localStorage.setItem('memory-best-score', moves);
            bestScore = moves;
            bestDisplay.innerText = moves;
            alert("New Personal Best!");
        }
    }, 500);
}

restartBtn.addEventListener('click', createBoard);
createBoard();