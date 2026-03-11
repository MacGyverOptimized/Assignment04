//STEP 1
function halfNumber(num) {
    const result = num / 2;
    const message = `Half of ${num} is ${result}.`;

    console.log(message);          // logs to console
    document.write("STEP 1<br>");
    document.write(message + "<br><br>");       // writes to browser window for confrimation in live view

    return result;
}

// Example call:
halfNumber(5);


//STEP 2
function squareNumber(num) {
    const result = num * num;
    const message = `The result of squaring the number ${num} is ${result}.`;

    console.log(message);          // logs to console
    document.write("STEP 2<br>");
    document.write(message + "<br><br>");       // writes to browser window for confrimation in live view

    return result;
}

// Example call:
squareNumber(3);


//STEP 3
function percentOf(num1, num2) {
    const result = (num1 / num2) * 100;
    const message = `${num1} is ${result}% of ${num2}.`;

    console.log(message);       // logs to console
    document.write("STEP 3<br>");
    document.write(message + "<br><br>");    // writes to browser window for confrimation in live view

    return result;
}

// Example call:
percentOf(2, 4);   // logs: "2 is 50% of 4."


//STEP 4
function findModulus(num1, num2) {
    const result = num2 % num1;
    const message = `${result} is the modulus of ${num1} and ${num2}.`;

    console.log(message);       // logs to console
    document.write("STEP 4<br>");
    document.write(message + "<br><br>");    // writes to browser window for confrimation in live view

    return result;
}

// Example call:
findModulus(4, 10);   // logs: "2 is the modulus of 4 and 10."


//STEP 5