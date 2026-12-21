// object literals

const mySym = Symbol("key1")

const JsUser = {
    name: "Priyanshi",

    [mySym]: "myKey1",

    age: 18,
    location: "Jaipur",
    email: "priyanshi@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}
console.log(JsUser.email);
console.log(JsUser["email"]);
console.log(JsUser[mySym]);

JsUser.email = "priyanshi@chatgpt.com"
Object.freeze(JsUser)

JsUser.email = "priyanshi@microsoft.com"
console.log(JsUser);

JsUser.nun = function(){
    console.log("hello nun");
}
JsUser.nun();

JsUser.abc = function(){
    console.log(`Your age is ${this.age}`);
}
JsUser.abc();
