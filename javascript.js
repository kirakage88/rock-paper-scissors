// Selected Elements

const rockButton = document.querySelector("#rockButton");
const paperButton = document.querySelector("#paperButton");
const scissorsButton = document.querySelector("#scissorsButton");

const humanChoiceDisplay = document.querySelector(".humanChoice .choiceCircle");
const computerChoiceDisplay = document.querySelector(".computerChoice .choiceCircle");
const humanChoiceText = document.querySelector(".humanChoice h4");
const computerChoiceText = document.querySelector(".computerChoice h4");

const humanScoreDisplay = document.querySelector("#humanScore");
const computerScoreDisplay = document.querySelector("#computerScore");

// Game Variables

let humanScore = 0;
let computerScore = 0;


// Game Functions

function getComputerChoice() {
  let choice = Math.floor(Math.random() * 3);
  if (choice == 0) {
    return "rock";
  } else if (choice == 1) {
    return "paper";
  }
  return "scissors";
}


function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log("No one wins!");
    return "draw";
  } else if (humanChoice === "rock" && computerChoice === "paper") {
    console.log("Computer Wins!!");
    computerScore++;
    return "computer";
  } else if (humanChoice === "rock" && computerChoice === "scissors") {
    console.log("Human Wins!!");
    humanScore++;
    return "human";
  } else if (humanChoice === "paper" && computerChoice === "scissors") {
    console.log("Computer Wins!!");
    computerScore++;
    return "computer";
  } else if (humanChoice === "paper" && computerChoice === "rock") {
    console.log("Human Wins!!");
    humanScore++;
    return "human";
  } else if (humanChoice === "scissors" && computerChoice === "rock") {
    console.log("Computer Wins!!");
    computerScore++;
    return "computer";
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
    console.log("Human Wins!!");
    humanScore++;
    return "human";
  }

  console.log(`Current Score: Human-${humanScore} | Computer-${computerScore}`);
}


// Event Listeners

rockButton.addEventListener("click", handleRockClick);
paperButton.addEventListener("click", handlePaperClick);
scissorsButton.addEventListener("click", handleScissorsClick);

// Event Functions

function handleRockClick() {
  const humanChoice = "rock";
  const computerChoice = getComputerChoice();
  const winner = playRound(humanChoice, computerChoice);
  updateDisplay(humanChoice, computerChoice, winner);
}

function handlePaperClick() {
  const humanChoice = "paper";
  const computerChoice = getComputerChoice();
  const winner = playRound(humanChoice, computerChoice);
  updateDisplay(humanChoice, computerChoice, winner);
}

function handleScissorsClick() {
  const humanChoice = "scissors";
  const computerChoice = getComputerChoice();
  const winner = playRound(humanChoice, computerChoice);
  updateDisplay(humanChoice, computerChoice, winner);
}

// DOM FUnctions

function updateDisplay(humanChoice, computerChoice, winner) {
  humanScoreDisplay.textContent = humanScore;
  computerScoreDisplay.textContent = computerScore;

  switch (humanChoice) {
    case "rock":
      humanChoiceDisplay.textContent = "🪨";
      break;
    case "paper":
      humanChoiceDisplay.textContent = "📰";
      break;
    case "scissors":
      humanChoiceDisplay.textContent = "✂️";
      break;
  }

  switch (computerChoice) {
    case "rock":
      computerChoiceDisplay.textContent = "🪨";
      break;
    case "paper":
      computerChoiceDisplay.textContent = "📰";
      break;
    case "scissors":
      computerChoiceDisplay.textContent = "✂️";
      break;
  }

  switch (winner) {
    case "human":
      humanChoiceDisplay.style.backgroundColor = "#D9D9D9";
      computerChoiceDisplay.style.backgroundColor = "#1F1F1F";
      humanChoiceText.innerHTML = "Human<br>Wins";
      computerChoiceText.innerHTML = "Computer<br>Loses";
      break;

    case "computer":
      computerChoiceDisplay.style.backgroundColor = "#D9D9D9";
      humanChoiceDisplay.style.backgroundColor = "#1F1F1F";
      computerChoiceText.innerHTML = "Computer<br>Wins";
      humanChoiceText.innerHTML = "Human<br>Loses";
      break;

    case "draw":
      humanChoiceDisplay.style.backgroundColor = "#1F1F1F";
      humanChoiceText.textContent = "Draw";
      computerChoiceDisplay.style.backgroundColor = "#1F1F1F";
      computerChoiceText.textContent = "Draw";
      break;
  }
}