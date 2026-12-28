let a = 300

// Scope

if (true){
    let a = 10
    const b = 20
    // console.log("INNER: ", a); // gives 10
}
console.log(a); // gives 300
// console.log(b);
// console.log(c);

// Neasted Scope

function one(){
    const username = "priya"

    function two(){
        const website = "insta"
        console.log(username);
    }
    // console.log(website); 
    two()
}
// one()

if(true){
    const username = "Priya"

    if(username === "Priya"){
        const website = " insta"
        console.log(username + website);
    }
    // console.log(website);
}
// console.log(username); // not run becz out of scope


function addone(number){
    return number + 1
}
console.log(addone(5))
