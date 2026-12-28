// Immediately Invoked Function Expressions IIFE
// named IIFE

(function one(){
    console.log(`DB CONNECTED`); // global scope k variable/decleration m polution ko hta n k liye we use this 
}) ();   // 1.() is function defination, 2.() is for execuation
//one()

// simple IIFE

( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);   
}) ("priya")
