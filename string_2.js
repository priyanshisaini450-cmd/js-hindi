const gameName = new String('abcdefghij')

console.log(gameName[1]);
console.log(gameName.__proto__);

console.log(gameName.length);

console.log(gameName.toUpperCase());
console.log(gameName.charAt(3));
console.log(gameName.indexOf('d'));

const newString = gameName.substring(0, 4)
console.log(newString);

const anotherString = gameName.slice(-8, 4)
console.log(anotherString);

const newStringOne = "   priya   "

console.log(newStringOne);
console.log(newStringOne.trim()); // removes extra spaces

const url = "https://priya.com/priya%10saini"

console.log(url.replace('%10','_'));

// to see something in url or not

console.log(url.includes('priya')); // gives true
console.log(url.includes('rahul')); // gives false

console.log(gameName.split('_'));