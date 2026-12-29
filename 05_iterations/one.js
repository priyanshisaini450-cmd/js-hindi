// for loop

for (let i = 0; i <= 10; i++) {
    const element = i;
    if(element == 5){
        // console.log("5 is best number");  
    }
    // console.log(element); 
}
 
// nested loop

for(let i = 1; i <= 10; i++){ // Outer loop controls the main iterations
    // console.log(`Outer loop value: ${i}`);
    
    for(let j = 1; j <= 10; j++){ // Inner loop executes completely for every iteration of the outer loop
        // console.log(`inner loop value: ${j} and inner loop value: ${i}`);     
        // console.log(i + ' * ' + j + ' = ' + i*j);
    }
}

let myArray = ["flash", "batman", "superman"]

for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    // console.log(element);    // myArray[0] = "flash"
                                // myArray[1] = "batman"
                                // myArray[2] = "superman"
}

// break and continue

// for(let i = 1; i<=20; i++){
//     if(i == 5){
//         console.log(`Detected 5`);
//         break; // When break executes, the loop terminates, no further iterations are executed
//     }
//     console.log(`value of i is ${i}`);
    
// }


for(let i = 1; i<=20; i++){
    if(i == 5){
        console.log(`Detected 5`);
        continue; // The loop continues with the next iteration
    }
    console.log(`value of i is ${i}`);
    
}
