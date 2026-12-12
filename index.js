


const choices = document.querySelectorAll(".choice");
const playerScore = document.getElementById("player-score");
const computerScore = document.getElementById("computer-score");
const resultText = document.getElementById("result-text");
const resetBtn = document.getElementById("reset-btn");

let playerWins = 0;
let computerWins = 0;
let gameOver = false;

choices.forEach(choice => {
  choice.addEventListener("click", () => {
    if (!gameOver) {
      const playerChoice = choice.dataset.choice;
      playRound(playerChoice);
    } else {
      resultText.textContent = "Game over! Click Reset to play again.";
      resultText.style.color = "#0077cc";
    }
  });
});

function playRound(playerChoice) {
  const options = ["stone", "paper", "scissor"];
  const computerChoice = options[Math.floor(Math.random() * 3)];

  if (playerChoice === computerChoice) {
    resultText.textContent = "It's a tie!";
    resultText.style.color = "#888";
  } else if (
    (playerChoice === "stone" && computerChoice === "scissor") ||
    (playerChoice === "paper" && computerChoice === "stone") ||
    (playerChoice === "scissor" && computerChoice === "paper")
  ) {
    playerWins++;
    playerScore.textContent = playerWins;
    resultText.textContent = `You win! ${playerChoice} beats ${computerChoice}`;
    resultText.style.color = "green";
  } else {
    computerWins++;
    computerScore.textContent = computerWins;
    resultText.textContent = `You lose! ${computerChoice} beats ${playerChoice}`;
    resultText.style.color = "red";
  }

  checkWinner();
}

function checkWinner() {
  if (playerWins === 3) {
    resultText.textContent = "🎉 You won the game!";
    resultText.style.color = "green";
    gameOver = true;
  } else if (computerWins === 3) {
    resultText.textContent = "😞 You lost the game!";
    resultText.style.color = "red";
    gameOver = true;
  }
}

resetBtn.addEventListener("click", () => {
  playerWins = 0;
  computerWins = 0;
  gameOver = false;
  playerScore.textContent = "0";
  computerScore.textContent = "0";
  resultText.textContent = "Make your move!";
  resultText.style.color = "#444";
});


