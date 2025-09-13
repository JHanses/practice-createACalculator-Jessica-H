/* Absolute Value Calculation: Given any number, return its absolute
value. */

// Step 1: Create a variable for the number
let number = -13;

// Step 2: Function to get the absolute value
let result = Math.abs(number);

// Step 3: Log the variable
console.log("The absolute value of", number, "is", result);

// Output: The absolute value of -13 is 13. 


/* Power Calculation: Calculate and return the value of a base raised to a specific power. */

// Step 1: Variables for base and exponent
let base = 5;
let exponent = 3;

// Step 2: Calculate power
let powerResult = Math.pow(base, exponent);

// Step 3: Log the result
console.log(base + " raised to the power of " + exponent + " is " + powerResult);
// Output: 5 raised to the power of 3 is 125


/* Square Root Finder: Calculate the square root of a number. */

// Step 1: Variable for number
let squareNum = 64;

// Step 2: Find square root
let sqrtResult = Math.sqrt(squareNum);

// Step 3: Log result
console.log("The square root of " + squareNum + " is " + sqrtResult);
// Output: The square root of 64 is 8


/* Maximum and Minimum Finder: From a given set of numbers, determine the largest and smallest values. */

// Step 1: Numbers
let nums = [3, 9, -2, 15, 7];

// Step 2: Use Math.max and Math.min with spread operator
let maxVal = Math.max(...nums);
let minVal = Math.min(...nums);

// Step 3: Log results
console.log("The maximum value is " + maxVal);
console.log("The minimum value is " + minVal);
// Output: Max = 15, Min = -2


/* Random Number Generator: Generate a random integer within a specified range. */

// Step 1: Range variables
let min = 1;
let max = 10;

// Step 2: Generate random integer
let randomNum = Math.floor(Math.random() * (max - min + 1)) + min;

// Step 3: Log result
console.log("Random number between " + min + " and " + max + " is " + randomNum);


/* Custom Rounding: Round a number to a specified number of decimal places. */

// Step 1: Number and decimal places
let numToRound = 3.14159265;
let decimals = 3;

// Step 2: Round using toFixed
let roundedNum = Number(numToRound.toFixed(decimals));

// Step 3: Log result
console.log(numToRound + " rounded to " + decimals + " decimal places is " + roundedNum);
// Output: 3.142

let absoluteValue = Math.abs(-45.67);
console.log(absoluteValue);
