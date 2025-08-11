// Lab 4: Intro to ES6 - Why ES6?
// This lab will show you a practical example of why ES6 features like const and template literals are useful.

// 1.	Create two variables: firstName and lastName.
// 2.	Assign a string value to each.
// 3.	ES5 way: Create a fullName string by concatenating the two variables using the + operator. For example: let fullName = firstName + " " + lastName;.

// 4.	ES6 way: Create a fullNameES6 string using a template literal. This involves using backticks () and ‘toembedexpressions.Forexample:‘‘letfullNameES6=‘{firstName} ${lastName}`; ``
// 5.	Use console.log() to compare the two methods. The ES6 method is cleaner and easier to read.

const firstName = "firstName";
const lastName = "lastName";
let fullName = firstName + " " + lastName;
console.log(fullName);

let fullNameES6 = `${firstName} ${lastName}`;