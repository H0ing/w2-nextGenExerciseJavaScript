// Lab 6: Arrow Function - Default Parameter
// This lab demonstrates how to set default parameter values in ES6, which is a great feature for making 
// functions more flexible.

// 1.	Define a function greet that takes a name parameter.
// 2.	Set the default value for name to 'Guest'. 
// The syntax is const greet = (name = 'Guest') => { ... };.
// 3.	Inside the function, use console.log() to display a greeting message including the name.
// 4.	Call the greet function in two ways:
// 5.	greet("Charlie") (passing a value).
// 6.	greet() (without passing a value, so the default 'Guest' will be used).


const greet = (Name = "Guest") => console.log("Hello, " + Name);
greet("Charlie");
greet();
