let rounds = 5;
let humanScore = 0;
let computerScore = 0;

let body = document.querySelector("body");

let rockBtn = document.createElement("button");
rockBtn.textContent = "Rock";
let paperBtn = document.createElement("Button");
paperBtn.textContent = "Paper";
let scissorBtn = document.createElement("button");
scissorBtn.textContent = "Scissor";

body.appendChild(rockBtn);
body.appendChild(paperBtn);
body.appendChild(scissorBtn);

function getComputerChoice() {
  let rock = 1;
  let paper = 2;
  let scissor = 3;

  let randomNumber = Math.floor(Math.random() * 3) + 1; // returns random number between 1-3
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
}

rockBtn.addEventListener("click", (event) => {
  console.log("You chose: rock");
  playRound("rock", getComputerChoice());
});
paperBtn.addEventListener("click", (event) => {
  console.log("You chose: paper");
  playRound("paper", getComputerChoice());
});
scissorBtn.addEventListener("click", (event) => {
  console.log("You chose: scissor");
  playRound("scissor", getComputerChoice());
});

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
    playRound(getHumanChoice(), getComputerChoice());
  }
}

// playGame(rounds);
