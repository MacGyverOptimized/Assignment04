// 1. Get user's choice
let userChoice = prompt("Choose rock, paper, or scissors:").toLowerCase().trim();

// 2. Validate user input
if (userChoice !== "rock" && userChoice !== "paper" && userChoice !== "scissors") {
  alert("Invalid choice! Please enter rock, paper, or scissors.");
} else {

  // 3. Generate computer's choice (random number 0, 1, or 2)
  let computerNum = Math.floor(Math.random() * 3);

  // 4. Convert computer's number to a string value
  let computerChoice;
  if (computerNum === 0) {
    computerChoice = "rock";
  } else if (computerNum === 1) {
    computerChoice = "paper";
  } else {
    computerChoice = "scissors";
  }

  // 5. Determine the winner
  let result;

  if (userChoice === computerChoice) {
    result = `It's a tie! You both chose ${userChoice}.`;

  } else if (
    (userChoice === "rock"     && computerChoice === "scissors") ||
    (userChoice === "scissors" && computerChoice === "paper")    ||
    (userChoice === "paper"    && computerChoice === "rock")
  ) {
    result = `You win! Your ${userChoice} beats the computer's ${computerChoice}.`;

  } else {
    result = `You lose! The computer's ${computerChoice} beats your ${userChoice}.`;
  }

  // 6. Display the result
  alert(result);
}