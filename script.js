const playerChoiceDisplay = document.getElementById('player-choice-display');
const computerChoiceDisplay = document.getElementById('computer-choice-display');
const resultText = document.getElementById('result-text');
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const buttons = document.querySelectorAll('.btn-choice');

const targetScoreInput = document.getElementById('target-score-input');
const winnerModal = document.getElementById('winner-modal');
const winnerText = document.getElementById('winner-text');
const winnerEmoji = document.getElementById('winner-emoji');
const resetBtn = document.getElementById('reset-btn');

let playerScore = 0;
let computerScore = 0;
let gameActive = true;

const choices = {
    rock: { emoji: '✊', beats: 'scissors' },
    paper: { emoji: '✋', beats: 'rock' },
    scissors: { emoji: '✌️', beats: 'paper' }
};

function getComputerChoice() {
    const keys = Object.keys(choices);
    // Using crypto.getRandomValues for standard-compliant, fair randomness
    const randomArray = new Uint32Array(1);
    window.crypto.getRandomValues(randomArray);
    const randomIndex = randomArray[0] % keys.length;
    return keys[randomIndex];
}

function checkMatchWinner() {
    const target = parseInt(targetScoreInput.value) || 5;
    
    if (playerScore >= target) {
        showWinner('Player');
    } else if (computerScore >= target) {
        showWinner('CPU');
    }
}

function showWinner(winner) {
    gameActive = false;
    winnerText.textContent = `${winner} Wins!`;
    winnerEmoji.textContent = winner === 'Player' ? '🏆' : '🤖';
    winnerModal.classList.add('show');
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = '0';
    computerScoreEl.textContent = '0';
    playerChoiceDisplay.textContent = '❔';
    computerChoiceDisplay.textContent = '❔';
    playerChoiceDisplay.className = 'choice-display waiting';
    computerChoiceDisplay.className = 'choice-display waiting';
    resultText.textContent = '';
    resultText.classList.remove('show');
    winnerModal.classList.remove('show');
    gameActive = true;
    buttons.forEach(btn => btn.disabled = false);
}

function updateScore(winner) {
    if (winner === 'player') {
        playerScore++;
        playerScoreEl.textContent = playerScore;
        resultText.textContent = "You Win! 🎉";
        resultText.className = "result-text show winner";
    } else if (winner === 'computer') {
        computerScore++;
        computerScoreEl.textContent = computerScore;
        resultText.textContent = "CPU Wins! 🤖";
        resultText.className = "result-text show loser";
    } else {
        resultText.textContent = "It's a Draw! 🤝";
        resultText.className = "result-text show draw";
    }

    checkMatchWinner();
}

function playRound(playerChoice) {
    if (!gameActive) return;

    // Reset UI for animation
    playerChoiceDisplay.classList.remove('waiting', 'reveal');
    computerChoiceDisplay.classList.remove('waiting', 'reveal');
    resultText.classList.remove('show');
    
    // Set shaking emojis
    playerChoiceDisplay.textContent = '✊';
    computerChoiceDisplay.textContent = '✊';
    playerChoiceDisplay.classList.add('shake-player');
    computerChoiceDisplay.classList.add('shake-computer');

    // Disable buttons during animation
    buttons.forEach(btn => btn.disabled = true);

    setTimeout(() => {
        const computerChoice = getComputerChoice();
        
        // Remove shake
        playerChoiceDisplay.classList.remove('shake-player');
        computerChoiceDisplay.classList.remove('shake-computer');
        
        // Show actual choices
        playerChoiceDisplay.textContent = choices[playerChoice].emoji;
        computerChoiceDisplay.textContent = choices[computerChoice].emoji;
        
        playerChoiceDisplay.classList.add('reveal');
        computerChoiceDisplay.classList.add('reveal');

        // Determine winner
        if (playerChoice === computerChoice) {
            updateScore('draw');
        } else if (choices[playerChoice].beats === computerChoice) {
            updateScore('player');
        } else {
            updateScore('computer');
        }

        // Re-enable buttons if game is still active
        if (gameActive) {
            buttons.forEach(btn => btn.disabled = false);
        }
    }, 1000);
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const playerChoice = button.dataset.choice;
        playRound(playerChoice);
    });
});

resetBtn.addEventListener('click', resetGame);
