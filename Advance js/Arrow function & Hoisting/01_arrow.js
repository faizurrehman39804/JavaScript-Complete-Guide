// This object demonstrates how a regular method uses `this` to access
// properties belonging to the object that called it.
const user = {
    username: "Faiz",
    price: "$100",

    welcomeMessage: function () {
        console.log(`${this.username} , Welcome ${this.price}`);
        // console.log(this); // Logs the object that called this method.
    }
}

// In a browser's global scope, `this` refers to the global object.
// console.log(this);

// Call the method and update the object's property.
// user.welcomeMessage();
// user.username = "abdullah";
// user.welcomeMessage();

// ======================== Arrow Functions ========================

// Regular function: in this example, `this` is not automatically bound
// to the local variable or to the object that called the function.
// function faiz() {
//     let username = "Faiz";
//     console.log(this.username);
// }
// faiz();

// Arrow function: arrow functions do not create their own `this` binding.
// They inherit `this` from the surrounding (lexical) scope.
// const faiz = () => {
//     let username = "Faiz";
//     console.log(this.username);
// }
// faiz();

// Example of a block-bodied arrow function that explicitly returns a value.
// const addNum = (num1, num2) => {
//     return num1 + num2;
// }
// console.log(addNum(10, 40));

// Arrow function that multiplies two numbers and returns the result.
// const multiplyNum = (para1, para2) => {
//     return para1 * para2;
// }
// console.log(multiplyNum(10, 40));

// Another example of an arrow function with a block body.
// const addNum = (num1, num2) => {
//     return num1 + num2;
// }
// console.log(addNum(1, 4)); 

// Concise or implicit return: when the function has only one expression,
// omit the curly braces and `return` keyword.
// const addNum = (num1, num2) => num1 + num2;
// console.log(addNum(1, 4));

// To implicitly return an object, wrap the object in parentheses.
// This prevents JavaScript from interpreting the braces as a function block.
// const delNum = (del1, del2) => ({ username: "faiz" });
// console.log(delNum());
 
