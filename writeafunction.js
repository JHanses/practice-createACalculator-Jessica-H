/* 1. Write a function for each operation listed above using the Math
module */

// 1. Absolute value
function getAbsoluteValue(num) {
    return Math.abs(num);
}

// 2. Power
function getPower(base, exponent) {
    return Math.pow(base, exponent);
}

// 3. Square root
function getSquareRoot(num) {
    return Math.sqrt(num);
}

// 4. Maximum value
function getMaxValue(arr) {
    return Math.max(...arr);
}

// 5. Minimum value
function getMinValue(arr) {
    return Math.min(...arr);
}

// 6. Random number between min and max
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 7. Round number to decimal places
function roundNumber(num, decimals) {
    return Number(num.toFixed(decimals));
}

// Test each function with sample inputs to ensure it works as intended.

console.log("Absolute value:", getAbsoluteValue(-45.67));
console.log("5 to the power 3:", getPower(5, 3));
console.log("Square root of 144:", getSquareRoot(144));
console.log("Max value:", getMaxValue([3, 78, -12, 0.5, 27]));
console.log("Min value:", getMinValue([3, 78, -12, 0.5, 27]));
console.log("Random number between 1 and 50:", getRandomNumber(1, 50));
console.log("23.67891 rounded to 2 decimals:", roundNumber(23.67891, 2));

/* Combine the individual functions into a single "calculator" program
where the user can select an operation and input the required values. */

const readline = require('readline-sync');

console.log("Calculator Program");
console.log("Choose an operation:");
console.log("1. Absolute Value");
console.log("2. Power");
console.log("3. Square Root");
console.log("4. Maximum Value");
console.log("5. Minimum Value");
console.log("6. Random Number");
console.log("7. Round Number");

let choice = readline.question("Enter your choice: ");
let result;

if (choice === "1") {
        let absNum = readline.question("Enter a number: ");
        result = getAbsoluteValue(Number(absNum));
}
else if (choice === "2") {
        let base = readline.question("Enter base: ");
        let exp = readline.question("Enter exponent: ");
        result = getPower(Number(base), Number(exp));
}
else if (choice === "3") {
        let sqNum = readline.question("Enter a number: ");
        result = getSquareRoot(Number(sqNum));
}
else if (choice === "4") {
        let numsMax = readline.question("Enter numbers separated by spaces: ").split(" ").map(Number);
        result = getMaxValue(numsMax);
}
else if(choice === "5") {
        let numsMin = readline.question("Enter numbers separated by spaces: ").split(" ").map(Number);
        result = getMinValue(numsMin);
}
else if(choice === "6") {
        let min = readline.question("Enter minimum: ");
        let max = readline.question("Enter maximum: ");
        result = getRandomNumber(Number(min), Number(max));
}
else if(choice === "7") {
        let num = readline.question("Enter number: ");
        let decimals = readline.question("Enter decimal places: ");
        result = roundNumber(Number(num), Number(decimals));
}
else {
        console.log("Invalid choice!");
}

if (result !== undefined) {
    console.log("Result:", result);
}



// Test the calculator by performing the following:


// Find the absolute value of -45.67 //

let number = -45.67;
let absoluteValue = Math.abs(number);
console.log("The absolute value of ", number, "is", absoluteValue);

// Output: The absolute value of -45.67 is 45.67.

// Raise 5 to the power of 3.

let base = 5;
let exponent = 3;

let powerResult = Math.pow(base, exponent);

console.log(base + " raised to the power of " + exponent + " is " + powerResult);

// Output: 5 raised to the power of 3 is 125

// Calculate the square root of 144.

let squareNum = 144
let sqrtResult = Math.sqrt(squareNum);
console.log("The square root of " + squareNum + " is " + sqrtResult);

// Output: The square root of 144 is 12

/* Determine the largest and smallest values from [3, 78, -12,
0.5, 27]. */

let nums = [3, 78, -12, 0.5, 27];
let maxVal = Math.max(...nums);
let minVal = Math.min(...nums);
console.log("The maximum value is " + maxVal);
console.log("The minimum value is " + minVal);

// Output: The maximum value is 78
// Output: The minimum value is -12

/* Generate a random number between 1 and 50.
1 */

let min = 1;
let max = 50;
let randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
console.log("Random number between " + min + " and " + max + " is " + randomNum);

// Output: Random number between 1 and 50 is 32

// Round 23.67891 to 2 decimal places.

let numToRound = 23.67891;
let decimals = 2;
let roundedNum = Number(numToRound.toFixed(decimals));
console.log(numToRound + " rounded to " + decimals + " decimal places is " + roundedNum);

// Output: 23.67891 rounded to 2 decimal places is 23.68
