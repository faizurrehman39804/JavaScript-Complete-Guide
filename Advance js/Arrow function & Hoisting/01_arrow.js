const user = {
    username: "Faiz",
    price: "$100",

    welcomeMessage: function () {
        console.log(`${this.username} , Welcome ${this.price}`);
        console.log(this);      
    }
}

console.log(this);

// user.welcomeMessage(); 
// user.username = "abdullah";
// user.welcomeMessage();