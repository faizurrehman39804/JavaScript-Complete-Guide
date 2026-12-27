 /*function bante hi foran khud chal jata hai, usay alag se call nahi karna padta.
1. Private scope banane ke liye
2. Global scope ko ganda hone se bachane ke liye
3. Ek dafa setup code chalane ke liye
4. Closure ke through private data rakhne ke liye
*/

// (function num() {
//     console.log(5 + 5);
// })();


/* 
 destructuring js ma ek object sa value nikal kar ek varaible ma store karna ko destructuring kehte hai.
*/
//destructuring 
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// let a = arr[0]; 
// let e = arr[4];
 
// console.log(a, e);
// console.log(...arr); 

/* rest operator ka use function ke arguments ko ek array ma store karne ke liye hota hai.
orr hamiocha ...rest ka aher ma use karna ha .
*/
function sum(name, degree, ...args){
  console.log(arguments);

  document.write(`Hello ${name} DEGREE (${degree}) Marks : `);

  let sum = 0;
  for(let i in args){
    sum += args[i];
  }

  document.write(sum + "<br>");
}

sum("Yahoo Baba","Bs",20,30,40);
sum("Ram K","Cs",20,40);
sum("Shyam","Ms",20,30,40,50,60,70,80,90,100);