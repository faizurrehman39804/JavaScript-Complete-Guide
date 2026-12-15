// JavaScript Scope, Lexical Scope, Closures, Execution Context, Hoisting, and Block Scope


// ****************** 1. Functional Scope ******************

// var function ke andar function scope rakhta hai.
// Is liye function ke bahar var ki value accessible nahi hoti.
// function functionalScopeExample() {
//   var functionScopedValue = "I am available inside this function.";
//   console.log(functionScopedValue);
// }

// functionalScopeExample();

// console.log(functionScopedValue); // Error: variable is out of scope.

// scope level and mini hoisting ka example 

// addone(5)
// console.log(addone(5));
// function addone(num) {
//   return num + 1;
// }

// ya dosara type ka function ha jes ka name nahi hai.
// addtwo(5)
// const addtwo = function(num) {
//   return num + 2;
// }



// ****************** 2. Block Scope ******************

// let aur const sirf apne block {} ke andar hi accessible hote hain.
// if (true) {
//   let blockScopedLet = 10;
//   const blockScopedConst = 20;
//   var functionScopedVar = blockScopedLet + blockScopedConst;

//   console.log("Block scope:", blockScopedLet, blockScopedConst);
//   console.log("Block result:", functionScopedVar);
// }

// let aur const ab available nahi hain.
// console.log(blockScopedLet); // Error: blockScopedLet is not defined.

// var block scope follow nahi karta, is liye yahan bhi accessible hai.
// console.log("var outside the block:", functionScopedVar);

// ****************** 3. Global Scope ******************

// Script mein globally declare kiya gaya variable har jagah accessible hota hai.
// var globalMessage = "Good Globally!";

// function readGlobalMessage() {
//   console.log("Global scope:", globalMessage);
// }

// readGlobalMessage();


// ****************** 4. Lexical Scope ******************

// JavaScript nested function ko us ke outer function ke variables
// aur us ke surrounding scope ke variables milte hain.
// function outerFunction() {
//   const outerVariable = "I belong to the outer function.";

//   function innerFunction() {
//     console.log("Lexical scope:", outerVariable);
//   }

//   innerFunction();
// }

// outerFunction();


// ****************** 5. Closure ******************

// Closure ek inner function aur us ke outer variables ka reference hota hai.
// Inner function outer function ke execution khatam hone ke baad bhi
// outer variables ko access aur preserve kar sakta hai.
// function createCounter(initialValue = 0) {
//   let count = initialValue;

//   return function increment() {
//     count = count + 1;
//     return count;
//   };
// }

// const counter = createCounter();

// console.log("Closure counter:", counter());
// console.log("Closure counter:", counter());
// console.log("Closure counter:", counter());


// ************* Additional Closure Example *************

// function createGreeter(name) {
//   return function greet() {
//     console.log("Hello " + name + "!");
//   };
// }

// const greetFaiz = createGreeter("Faiz");
// greetFaiz();


// ****************** 6. Execution Context ******************

// Har function call par ek new execution context banata hai.
// Call stack: firstFunction -> secondFunction -> thirdFunction
// function firstFunction() {
//   console.log("First function started.");
//   secondFunction();
//   console.log("First function finished.");
// }

// function secondFunction() {
//   console.log("Second function started.");
//   thirdFunction();
//   console.log("Second function finished.");
// }

// function thirdFunction() {
//   console.log("Third function: execution context.");
// }

// firstFunction();
