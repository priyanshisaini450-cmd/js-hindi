function myname(){
    console.log("P");
    console.log("R");
    console.log("I");
    console.log("Y");
    console.log("A");  
}
// myname();

// function addTwoNumber(num1, num2){
    // console.log(num1 + num2);
// }

function addTwoNumber(num1, num2){
    // let result = num1 + num2
    // return result
    return num1 + num2
}

const result = addTwoNumber(2, 2)

// console.log("result: ", result);

function loginUserMessage(username){
    if(username === undefined){ // also write this (!username)
       console.log("enter a username plaese");
       return
    }
    return `${username} just logged in`
}
// console.log(loginUserMessage("priya"))
console.log(loginUserMessage()) // gives undefined 
