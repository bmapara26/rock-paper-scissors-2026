let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  let rock = 1;
  let paper = 2;
  let scissor = 3;

  let randomNumber = Math.floor(Math.random() * 3) + 1; // returns random number between 1-10
  // console.log(randomNumber);

  if (randomNumber === rock) {
    return console.log("computer chose: rock");
  } else if (randomNumber === paper) {
    return console.log("computer chose: paper");
  } else if (randomNumber === scissor) {
    return console.log("computer chose: scissor");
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
  let humanChoice = prompt("Enter your choice: ");
  return console.log("you chose: " + humanChoice);
}

function playRound(humanChoice, ComputerChoice) {
    
}

getComputerChoice();
getHumanChoice();
