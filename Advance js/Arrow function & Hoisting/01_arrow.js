const user = {
    username: "Faiz",
    price: "$100",

    welcomeMessage: function () {
        console.log(`${this.username} , Welcome ${this.price}`);
        // console.log(this);      
    }
}

// console.log(this);

// user.welcomeMessage();
// user.username = "abdullah";
// user.welcomeMessage();

//======================== + ========================
// 1st example of arrow function
// function faiz() {
//     let username = "Faiz";
//     console.log(this.username);
// }

// faiz();
// 2st example of arrow function
// const faiz = () => {
//     let username = "Faiz";
//     console.log(this.username);
// }
// faiz();

const addNum = (num1, num2) => {
    return num1 + num2;
}

console.log(addNum(10, 40));


const multiplyNum = (para1,para2) => {
    return para1 * para2
}

console.log(multiplyNum(10, 40));
