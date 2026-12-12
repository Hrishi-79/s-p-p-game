// let btn = document.querySelectorAll("img");
// let score = document.querySelectorAll(".count > span");
// let winneer = document.querySelector(".winner > h2");

// for (let i = 0; i < btn.length; i++) {
//     btn[i].addEventListener("click", function () {
//         let playerChoice = this.className;
//         random(playerChoice);
//     });
// }

// function random(playerChoice) {
//     let choices = ["stone", "paper", "scissor"];
//     let randomIndex = Math.floor(Math.random() * 3);
//     let computerChoice = choices[randomIndex];

//     console.log("Player:", playerChoice);
//     console.log("Computer:", computerChoice);

//     if (playerChoice === computerChoice) {
//         winneer.innerText = "Match is Tie";
//     } else if (
//         (playerChoice === "stone" && computerChoice === "scissor") ||
//         (playerChoice === "paper" && computerChoice === "stone") ||
//         (playerChoice === "scissor" && computerChoice === "paper")
//     ) {
//         score[0].innerHTML = parseInt(score[0].innerHTML) + 1;
//  winneer.innerText = "congrulations you are win!";
        

//     } else {
//         score[1].innerHTML = parseInt(score[1].innerHTML) + 1;
// winneer.innerText = "you are loss!";
//     }
// }







// const choices = document.querySelectorAll(".choice");
// const playerScore = document.getElementById("player-score");
// const computerScore = document.getElementById("computer-score");
// const resultText = document.getElementById("result-text");
// const resetBtn = document.getElementById("reset-btn");

// choices.forEach(choice => {
//   choice.addEventListener("click", () => {
//     const playerChoice = choice.dataset.choice;
//     playRound(playerChoice);
//   });
// });

// function playRound(playerChoice) {
//   const options = ["stone", "paper", "scissor"];
//   const computerChoice = options[Math.floor(Math.random() * 3)];

//   if (playerChoice === computerChoice) {
//     resultText.textContent = "It's a tie!";
//     resultText.style.color = "#888";
//   } else if (
//     (playerChoice === "stone" && computerChoice === "scissor") ||
//     (playerChoice === "paper" && computerChoice === "stone") ||
//     (playerChoice === "scissor" && computerChoice === "paper")
//   ) {
//     playerScore.textContent = parseInt(playerScore.textContent) + 1;
//     resultText.textContent = `You win! ${playerChoice} beats ${computerChoice}`;
//     resultText.style.color = "green";
//   } else {
//     computerScore.textContent = parseInt(computerScore.textContent) + 1;
//     resultText.textContent = `You lose! ${computerChoice} beats ${playerChoice}`;
//     resultText.style.color = "red";
//   }
// }

// resetBtn.addEventListener("click", () => {
//   playerScore.textContent = "0";
//   computerScore.textContent = "0";
//   resultText.textContent = "Make your move!";
//   resultText.style.color = "#444";
// });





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


