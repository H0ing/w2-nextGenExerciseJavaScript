// Lap1: No Return but Accepts Parameter
// Here, you'll create a function that performs an action 
// (like printing to the console) but doesn't return a value.

// 1.	Define a function named greetUser that accepts one parameter: name.
// 2.	Inside the greetUser function, use console.log() to display a message
//  like "Hello, " followed by the value of the name parameter.
// 3.	Call the greetUser function and pass in a string, for example, greetUser("Alice").
// 4.	Notice that if you try to store the result in a variable, it will be 
// undefined because there's no return statement.

function greetUser(name){
    console.log("Hello, " + name);
}

greetUser("Alice");

// will give the undefined becuase no return type
let testStore = greetUser("test");
console.log(testStore);