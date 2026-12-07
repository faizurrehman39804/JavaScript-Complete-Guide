// 1:  Functional Scope
// 2:  Block Scope
// 3:  Globle Scope


// ****************** Functional Scope ******************
// function abcd() {
  // var a = "faiz";
// }

// ****************** Block Scope ******************



// ****************** Globle Scope ******************
// var a = 398947 ;

// ****************** Clusors ******************
// messege = "Good Glooble";
// function hello1() {
//   let message = "Good Morning"
//     // let message = "Good Afternoon"
//     console.log("Hello 1: " + message);
//   let c = function hello2() {
//     console.log("i am c " + message);
//   }
//   return c 
// }
// c = hello1()
// c()
// another closure example
// function countForMe() {
//   let a = 0;
//   return function() {
//     a++;
//     console.log(a);    
//   }};

// let fnc = countForMe();
// fnc();
// fnc();

//encapsulation example
// function clickLimiter() {
//   let click = 0;
//   return function() {
//     if (click < 5) {
//       click++;
//       console.log(`clicked : ${click} times`);
//     }else {
//       console.error("You have reached the limit");
//     }
//   };
// }

// let fnc = clickLimiter();
// fnc();
// fnc();
// fnc();
// fnc();
// fnc();
// fnc();


