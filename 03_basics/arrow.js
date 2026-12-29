const user = {
    username: "priya", 
    price: 299, 

    welcomeMessage: function(){
        console.log(`${this.username} , welcome to website`);   // this means current context
        console.log(this); // prints all current context             
    }
}

user.welcomeMessage()
user.username = "rahul"
user.welcomeMessage()

console.log(this); // refers empty object, no context in global 
 
function one(){
    let username = "priya"
    console.log(this.username); // gives undefined
    console.log(this);
     
}
one()

// Arrow function

const one = () => { // remove function name and add arrow
    let username = "priya"
    console.log(this.username);// undefined
    console.log(this); // {}
    
}
one()

// basic arrow function

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// Implecit return

// const addTwo = (num1, num2) =>  num1 + num2

const addTwo = (num1, num2) => ({username: "rahul"})

console.log(addtwo(2, 8));
