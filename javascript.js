function getComputerChoice() {
  let choice = Math.floor(Math.random()*3);
  if (choice == 0) {
    return "rock";
  } else if (choice == 1) {
    return "paper";
  }
  return "scissors";
}

function getHumanChoice() {
  let choice = prompt("Choose rock | paper | scissors: ");
  return choice.toLocaleLowerCase();
}


function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log("No one wins!")
  } else if (humanChoice === "rock" && computerChoice === "paper") {
    console.log("Computer Wins!!");
    computerScore ++;
  } else if (humanChoice === "rock" && computerChoice === "scissors") {
    console.log("Human Wins!!");
    humanScore ++;
  } else if (humanChoice === "paper" && computerChoice === "scissors") {
    console.log("Computer Wins!!");
    computerScore ++;
  } else if (humanChoice === "paper" && computerChoice === "rock") {
    console.log("Human Wins!!");
    humanScore ++;
  } else if (humanChoice === "scissors" && computerChoice === "rock") {
    console.log("Computer Wins!!");
    computerScore ++;
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
    console.log("Human Wins!!");
    humanScore ++;
  }

  console.log(`Current Score: Human-${humanScore} | Computer-${computerScore}`);
  
}


let humanScore = 0
let computerScore = 0
let round = 0





