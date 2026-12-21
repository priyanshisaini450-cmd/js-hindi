// primitive 

// 7 type = String, Number, Boolean, null, undefined, Symbol, BigInt

//null value is object

const score = "100"
const scoreValue = 100.3

console.log(typeof scoreValue);

const isLOggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

// console.log(id===anotherId) returns false

const bigNumber = 123569728978325n

// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["priya", "parth", "amn"];

let myObj = {
    name : "priyanshi",
    age : 20,
}

const myFunction = function(){
    console.log("hello world");
    
}
console.log(typeof heros);
