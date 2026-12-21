// const tinderUser = new Object() singletun object

const tinderUser = {} // non singeltun object

tinderUser.id = "123abc"
tinderUser.name = "rahul"
tinderUser.isLoggedIn = false

console.log(tinderUser);

const anotherUser = {
    email: "rahul@gamil.com",
    fullname: {
        userfullname: {
            firstname: "rahul",
            lastname: "sharma"
        }
    }
}

console.log(anotherUser.fullname.userfullname.lastname);


const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}

// const obj3 = Object.assign({}, obj1, obj2) // empty parentheses{} = target, obj1/obj2 = source

const obj3 = {...obj1,...obj2}
console.log(obj3);

console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));

console.log(tinderUser.hasOwnProperty('isLoggedIn')); // gives ans in boolean
