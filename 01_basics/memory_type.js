// Stack (Pritmitive) give copy , Heap (Non-Primitive) refrence of original value

let myMailId = "priyasaini@com"

let anotherMailId = myMailId
anotherMailId = "rahulsaini@com"

console.log(myMailId);
console.log(anotherMailId);

let user_1 = {
    email: "user@google.com",
    upi: "user@ybl"
}

let user_2 = user_1

user_2.email = "user@abc.com"

console.log(user_1.email);
console.log(user_2.email);

