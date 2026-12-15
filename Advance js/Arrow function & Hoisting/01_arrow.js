const user = {
    name: "Faiz",
    price: "$100",

    welcomeMessage: function () {
        console.log( `${this.name} , Welcome ${this.price}` );
    }
}

user.welcomeMessage(); 
user.username = "abdullah";
user.welcomeMessage(); 
