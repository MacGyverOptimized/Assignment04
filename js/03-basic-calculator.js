// ADD A FUNCTION CALLED CALCULATE
 function calculate(x, y, operation) {
    let result;

    switch (operation) {
      case "+":
        result = x + y;
        alert(`${x} + ${y} = ${result}`);
        break;
      case "-":
        result = x - y;
        alert(`${x} - ${y} = ${result}`);
        break;
      case "*":
        result = x * y;
        alert(`${x} * ${y} = ${result}`);
        break;
      case "/":
        if (y === 0) {
          alert("Error: Cannot divide by zero!");
          return null;
        }
        result = x / y;
        alert(`${x} / ${y} = ${result}`);
        break;
      default:
        alert("Invalid operation! Please enter +, -, *, or /.");
        return null;
    }

    return result;
  }

// COLLECT FIRST NUMBER FROM USER
let keepPlaying = true;

do {
let x = parseFloat(prompt("Enter the first number:"));

// COLLECT SECOND NUMBER FROM USER
let y = parseFloat(prompt("Enter the second number:"));

 if (isNaN(x) || isNaN(y)) {
    alert("Invalid input! Please enter valid numbers.");
    continue;
  }

// COLLECT OPERATION TO PERFORM (+,-,*,/) FROM USER
let operation = prompt("Enter operation (+, -, *, /):").trim();

// CALL THE FUNCTION AND RETURN THE RESULT WITHIN AN ALERT
 let result = calculate(x, y, operation);

  // 6. Ask user if they want to continue (only if a valid result was returned)
  if (result !== null) {
    let playAgain = prompt("Would you like to calculate again? (yes or no):").toLowerCase().trim();
    if (playAgain !== "yes") {
      keepPlaying = false;
      alert("Thanks for using the calculator. Goodbye!");
    }
  }

} while (keepPlaying);