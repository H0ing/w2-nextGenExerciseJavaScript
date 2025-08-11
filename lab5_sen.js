// Lab 5: Arrow Function (Basic)
// This lab introduces the syntax of arrow functions, a more concise way to write functions in ES6.

// 1.	First, write a traditional function to multiply two numbers. function multiply(a, b) { return a * b;}
// 2.	Now, convert this function to an arrow function. const multiplyArrow = (a, b) => a * b;
// 3.	Notice the => operator.
// 4.	Since the function body is a single return statement, you can omit the curly braces {} and the return keyword.
// 5.	Call both functions with the same arguments and use console.log() to verify they produce the same result.

function multiply(a, b) {return a * b;}
const multiplyArrow = (a, b) => a * b;

let result1 = multiply(10,20);
let result2 = multiplyArrow(10,20);
console.log(result1);
console.log(result2);
