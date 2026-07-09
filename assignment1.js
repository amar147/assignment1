// Convert the string "123" to a number and add 7. (0.5 Grade)

let string = "123";
let number = Number(string) + 7;
console.log(number);

// 2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
// • Input Example: 0
// • Output Example: "Invalid"

let variable = 0;
if (!variable) {
  console.log("Invalid");}
  

//   3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
// • Output Example:1, 3, 5, 7, 9

for(let i = 1; i <= 10; i++) {
  if(i % 2 === 0) {
    continue;
  }
  console.log(i);
}




// 4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
// • Input Example: [1, 2, 3, 4, 5]
// • Output Example: [2,4]


let array = [1, 2, 3, 4, 5];
let evenNumbers = array.filter(num => num % 2 === 0);
console.log(evenNumbers);








// 5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
// • Input Example: [1, 2, 3], [4, 5, 6]
// • Output Example: [1, 2, 3, 4, 5, 6]

let array1 = [1, 2, 3];
let array2 = [4, 5, 6];
let sumOfArray = [...array1, ...array2];
console.log(sumOfArray);



// 6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
// • Input Example: 2
// • Output Example: “Monday”


let dayNumber = 2;
switch (dayNumber) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
    case 6:
    console.log("Friday");
    break;
    case 7:
    console.log("Saturday");
    break;
}



// 7. Create an array of strings and return their lengths using map method (0.5 Grade)
// • Input: ["a", "ab", "abc"]
// • Output Example: [1, 2, 3]


let strings = ["a", "ab", "abc"];
let lengths = strings.map(str => str.length);
console.log(lengths);



// 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
// • Input Example: 15
// • Output Example: “Divisible by both”

let inputNumber = 15;
function checkDivisibility(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  }else {
  return "Not divisible by both";
}
}
console.log(checkDivisibility(inputNumber));


// 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
// • Input Example: 5
// • Output Example: 25


let square = (number) => number * number;
console.log(square(5));



// 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
// • Input Example: const person = {name: 'John', age: 25}
// • Output Example: 'John is 25 years old'




const person = {name: 'John', age: 25};
function formatPerson({name, age}) {
  return `${name} is ${age} years old`;
}
console.log(formatPerson(person));



// 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
// • Input Example: 1, 2, 3, 4, 5
// • Output Example: 15



function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}   
console.log(sum(1, 2, 3, 4, 5));




// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
// • Output Example: “Success”


async function delayedSuccess() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  }); 
}
delayedSuccess().then((message) => console.log(message));






// 13. Write a function to find the largest number in an array. (0.5 Grade)
// • Input Example: [1, 3, 7, 2, 4]

function findLargestNumber(arr) {
  return Math.max(...arr);
} 
console.log(findLargestNumber([1, 3, 7, 2, 4]));



// 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
// • Input Example: name: "John", age: 30}
// • Output Example: ["name", "age"]


const obj = {name: "John", age: 30};
function getObjectKeys(obj) {
  return Object.keys(obj);
}
console.log(getObjectKeys(obj));





// 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
// • Input: "The quick brown fox"
// • Output: ["The", "quick", "brown", "fox"]

const sentence = "The quick brown fox";
function splitStringIntoWords(str) {
  return str.split(" ");
}
console.log(splitStringIntoWords(sentence));



// 1. What is the difference between forEach and for...of? When would you use each? (0.5 Grade)

// For each 
        //  1- Performance	Slightly slower (due to callback overhead)
        // Readability	Functional style
        // Control Flow	Cannot use break or continue
        // Type	Array Method


// For of
  // 1- Performance	Faster (no callback overhead)
             // Readability	More imperative style
             // Control Flow	Can use break and continue
             // Type	Iterates over iterable objects (arrays, strings, etc.)






  // 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)

     // Hoisting is a behavior in JavaScript where the interpreter appears to move the declarations of functions, variables,
     //  and classes to the top of their containing scope (global or local) before the code is actually executed.
     // Essentially, it means you can use a variable or call a function in your code before you have actually declared it.
     // 2. What is the Temporal Dead Zone (TDZ)?
     // The Temporal Dead Zone (TDZ) is the specific area of code (from the start of the block until the variable is declared) where a let or const variable exists but cannot be accessed.
     // If you try to access the variable within this zone, JavaScript will throw a ReferenceError. It is called "temporal" because it depends on the time (order of execution) rather than the physical location in the code.





// 3. What are the main differences between == and ===? (0.5 Grade)
     // The == operator performs Type Coercion. This means if the two values you are comparing are of different types,
     //  JavaScript will attempt to convert them into a common type before making the comparison.
     // The === operator does not perform type coercion. It checks both the value and the type.





 //  4. Explain how try-catch works and why it is important in async operations. (0.5 Grade)
     //  The try-catch block is the fundamental mechanism in JavaScript for Error Handling
     // It allows you to "try" to execute code that might fail and "catch" any errors that occur
     //  preventing the entire application from crashing.

     //  try { ... }: You put the code that might throw an error (the "risky" code) inside these curly braces.
     // catch (error) { ... }: If an error occurs in the try block, execution immediately stops there and jumps to the catch block. The error parameter holds the details about what went wrong.
     // In asynchronous operations—like fetching data from an API, reading a file
     //  or waiting for a timer—errors often happen outside the immediate flow of your main code. Because these operations are non-blocking
     //  a "crashed" promise can lead to an unhandled rejection, which might make your application behave unpredictably




    // 5. What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)
          // 1. Type Conversion (Explicit)
          // Type conversion is manual. The developer intentionally writes code to change a value from one data type to another using built-in functions or constructors
        //  You are explicitly telling JavaScript: "Treat this value as a different type."


        // 2. Type Coercion (Implicit) 
           // Type coercion is automatic. JavaScript, behind the scenes, attempts to convert values to match the expected type of an operation
           //  This happens when you use operators on mismatched types, and the engine "guesses" what you intended.
          //  How it works: It is triggered by operators like ==, +, -, or logical operators.



