// if

const isUserLoggesIn = true

if(2 == "2"){ 
    console.log("execuated");
}

const temperature = 61

if(temperature < 50){
    console.log("less than 50");
} else{
    console.log("temp is more than 50");    
}

const score = 200

if(score > 100) {
    const power = "fly"
    console.log(`User power: ${power}`);    
}
// console.log(`User power: ${power}`);  it run when we use var otherwise it give error

const balance = 1000
if(balance > 500) console.log("test");

if(balance < 500){
    console.log("less than 500");
} else if(balance < 750){
    console.log("less than 750");
} else if(balance < 900){
    console.log("less than 750");    
} else {
    console.log("less than 1200");    
}

const userLoggesIn = true
const debitcard = true

if(userLoggesIn && debitcard){
    console.log("Allow to buy course");
}

const loggedInFromGoogle = false
const loggedInFromEmail = true

if(loggedInFromGoogle || loggedInFromEmail){
    console.log("User logged in");   
}