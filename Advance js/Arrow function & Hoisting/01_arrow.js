const user = {
    username: "Faiz",
    price: "$100",

    welcomeMessage: function () {
        console.log( `${this.username} , Welcome ${this.price}` );
    }
}

user.welcomeMessage(); 
user.username = "abdullah";
user.welcomeMessage(); 
 
