function calculateCartPrice(...num1) { // use rest operator
    return num1 
}
console.log(calculateCartPrice(400, 499, 333, 500));

const user = {
    username: "priya",
    age: 20
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and her age is ${anyobject.age}`);   
}

// handleObject(user) 

handleObject({
    username: "sam",
    age: 19
})

const myNewArray = [100, 200, 300, 400]

function returnSecondValue(array){
    return array[1]
}

// console.log(returnSecondValue(myNewArray));

console.log(returnSecondValue([100, 200, 300, 400]));
