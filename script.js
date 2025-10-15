const choices = document.querySelectorAll('.choice');
const playerChoiceText = document.getElementById('player-choice');
const computerChoiceText = document.getElementById('computer-choice');
const winnerText = document.getElementById('winner');
const resetBtn = document.getElementById('reset');

const options = ['rock', 'paper', 'scissors'];

choices.forEach(choice => {
  choice.addEventListener('click', () => {
    const playerChoice = choice.id;
    const computerChoice = options[Math.floor(Math.random() * 3)];

    playerChoiceText.textContent = `You: ${playerChoice} ${getEmoji(playerChoice)}`;
    computerChoiceText.textContent = `Computer: ${computerChoice} ${getEmoji(computerChoice)}`;

    const winner = getWinner(playerChoice, computerChoice);
    showWinner(winner);
  });
});

function getWinner(player, computer) {
  if (player === computer) return 'Draw';
  if (
    (player === 'rock' && computer === 'scissors') ||
    (player === 'paper' && computer === 'rock') ||
    (player === 'scissors' && computer === 'paper')
  ) return 'You Win!';
  return 'Computer Wins!';
}

function showWinner(result) {
  winnerText.textContent = result;
  winnerText.style.color = result === 'You Win!' ? '#00c851' : 
                           result === 'Computer Wins!' ? '#ff4444' : '#ffa000';
}

function getEmoji(choice) {
  return choice === 'rock' ? '✊' :
         choice === 'paper' ? '✋' : '✌️';
}

resetBtn.addEventListener('click', () => {
  playerChoiceText.textContent = 'You: -';
  computerChoiceText.textContent = 'Computer: -';
  winnerText.textContent = 'Make your move!';
  winnerText.style.color = '#0072ff';
});