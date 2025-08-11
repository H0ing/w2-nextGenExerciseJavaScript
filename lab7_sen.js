// Lab 8: Arrow Function (With Multiple Statements)
// Sometimes, an arrow function needs more than one line of code. 
// This lab shows you how to handle that.

// Define an arrow function named calculateArea that takes width and height as parameters.

// Since this function will have multiple lines, you'll need to use curly braces {}.

// Inside the function, calculate the area: const area = width * height;.

// Then, use return area; to return the value.

// Call the function with some numbers and log the result to the console.



const calculateArea = (width, height) => {  const area = width * height;
                                            return area ;
                                        };

let result = calculateArea(20,10);

console.log(result);