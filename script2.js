let RoundsPlayed = 1;
let maxRounds = 5;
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
    console.log(
      "you numb nut! something has gone wrong in the if statement for computer's choice!"
    );
  }
}

function playRound(rockBtn, paperBtn, scissorBtn) {
  // Human player's options:
  rockBtn.addEventListener("click", (event) => {
    if (RoundsPlayed <= maxRounds) {
      console.log("Round: " + RoundsPlayed);
      let computerChoice = getComputerChoice();
      console.log("You chose: rock");
      // deciding if rock beats computer choice
      if ("rock" === computerChoice) {
        console.log("Tie!");
      } else if ("scissor" === computerChoice) {
        console.log("You win! rock beats scissor");
        humanScore += 1;
      } else {
        console.log("You lose: paper beats rock");
        computerScore += 1;
      }
      console.log("Your Score:" + humanScore);
      console.log("Computer Score: " + computerScore);
      RoundsPlayed += 1;
    } else {
      console.log("Thanks For Playing!");
    }
  });
  paperBtn.addEventListener("click", (event) => {
    if (RoundsPlayed <= maxRounds) {
      console.log("Round: " + RoundsPlayed);
      let computerChoice = getComputerChoice();
      console.log("You chose: paper");
      if ("paper" === computerChoice) {
        console.log("Tie!");
      } else if ("rock" === computerChoice) {
        console.log("You win! paper beats rock");
        humanScore += 1;
      } else {
        console.log("You lose: scissor beats paper");
        computerScore += 1;
      }
      console.log("Your Score:" + humanScore);
      console.log("Computer Score: " + computerScore);
      RoundsPlayed += 1;
    } else {
      console.log("Thanks For Playing!");
    }
  });
  scissorBtn.addEventListener("click", (event) => {
    if (RoundsPlayed <= maxRounds) {
      console.log("Round: " + RoundsPlayed);
      let computerChoice = getComputerChoice();
      console.log("You chose: scissor");
      if ("scissor" === computerChoice) {
        console.log("Tie!");
      } else if ("paper" === computerChoice) {
        console.log("You win! scissor beats paper");
        humanScore += 1;
      } else {
        console.log("You lose: rock beats scissor");
        computerScore += 1;
      }
      console.log("Your Score:" + humanScore);
      console.log("Computer Score: " + computerScore);
      RoundsPlayed += 1;
    } else {
      console.log("Thanks For Playing!");
    }
  });
}

playRound(rockBtn, paperBtn, scissorBtn);
