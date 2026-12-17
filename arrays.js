// Array

const myArray = [0, 1, 2, 3, 4, 5]
const myHeros = ["batman", "spiderman", "ironman"]

const myArray2 = new Array(1, 2, 3, 4, 5)

console.log(myArray[0]);
console.log(myHeros);

// Array methods

myArray.push(9)
myArray.pop()

myArray.unshift(1)
myArray.shift()

console.log(myArray.includes(9));
console.log(myArray.indexOf(2));

console.log(myArray);

const newArr = myArray.join()
console.log(myArray);
console.log(newArr);
console.log(typeof newArr);

// slice, splice

console.log("A ", myArray);
const mynew1 = myArray.slice(1, 3)

console.log(mynew1);
console.log("B ", myArray);

const mynew2 = myArray.splice(1, 3)
console.log("C ", myArray);
console.log(mynew2);
 method