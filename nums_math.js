const score = 400
//console.log(score);

const balance = new Number(100)
// console.log(balance);

// console.log(balance.toString().length);
// console.log(balance.toFixed(2));

const anyNumber = 12.3665

//console.log(anyNumber.toPrecision(3));

const hundreds = 1000000000000
//console.log(hundreds.toLocaleString());


//++++++ Maths ++++++++

// console.log(Math);
// console.log(Math.abs(-5));
// console.log(Math.round(4.6));
// console.log(Math.ceil(4.2));
// console.log(Math.floor(4.9));
// console.log(Math.min(4, 3, 6, 8));
// console.log(Math.max(4, 8, 9, 2));


console.log(Math.random()); // gives value 0/1
console.log((Math.random()*10) + 1); 
console.log(Math.floor(Math.random()*10) + 1); //gives value 0.1 changes 0 to avoide this we use floor  

const min = 10
const max = 20

console.log(Math.floor(Math.random()*(max-min+1))+min);// max-min=range  || +1 = avoide zero = +min
