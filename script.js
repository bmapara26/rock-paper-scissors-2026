let rounds = 5;
let humanScore = 0;
let computerScore = 0;

// humanSelection = getHumanChoice();
// computerSelection = getComputerChoice();

function getComputerChoice() {
  let rock = 1;
  let paper = 2;
  let scissor = 3;

  let randomNumber = Math.floor(Math.random() * 3) + 1; // returns random number between 1-10
  // console.log(randomNumber);

  if (randomNumber === rock) {
    console.log("computer chose: rock");
    return "rock";
  } else if (randomNumber === paper) {
    console.log("computer chose: paper");
    return "paper";
  } else if (randomNumber === scissor) {
    console.log("computer chose: scissor");
    return "scissor";
  } else {
    console.log("you numb nut! enter a number between 1 and 3!");
  }

  // switch (randomNumber) {
  //     case 1:
  //         return console.log("computer chose: rock");
  //         break;
  //     case 2:
  //         return console.log("computer chose: paper");
  //         break;
  //     case 3:
  //         return console.log("computer chose: scissor");
  //     default:
  //         console.log("you numb nut! enter a number between 1 and 3!")
  //         break;
  // }
}

function getHumanChoice() {
  let humanChoice = prompt("Enter your choice: ").toLowerCase();
  console.log("you chose: " + humanChoice);
  return humanChoice;
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log("Tie!");
  } else if (humanChoice === "rock" && computerChoice === "scissor") {
    console.log("You win! rock beats scissor");
    humanScore += 1;
  } else if (humanChoice === "paper" && computerChoice === "rock") {
    console.log("You win! paper beats rock");
    humanScore += 1;
  } else if (humanChoice === "scissor" && computerChoice === "paper") {
    console.log("You win! scissor beats paper!");
    humanScore += 1;
  } else {
    console.log("You lose! " + computerChoice + " beats " + humanChoice);
    computerScore += 1;
  }

  console.log("your score: " + humanScore);
  console.log("computer score: " + computerScore);
}

function playGame(rounds) {
  for (let index = 0; index < rounds; index++) {
    // playRound(humanSelection, computerSelection);
    playRound(getHumanChoice(), getComputerChoice());
  }
}

playGame(rounds);
