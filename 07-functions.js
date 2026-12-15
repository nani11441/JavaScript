//! 1) Function Declaration
// It is the most common or traditional way of creating function

//! i)Normal Function
// It is a function declared or created using function keyword and specifying function name.
// They dont accept any parameters or return any value.

//*Example 1:
function greet() {
    console.log("Good Morning Guys 🤩");
}
greet()
greet()

//*Example 2:
function add() {
    let a = 10;
    let b = 20;
    console.log(a + b);
}
add();

//! ii)Parameterized Function
// It is a type of function which accepts inputs from the user through parameters.
// Arguments - are the values sent to the function.
// Parameters - are the variables which stores arguments.

//*Example :
function findingPow(x, y) {
    console.log(x ** y) //25 //100 //2 //NaN
}
findingPow(5, 2)
findingPow(10, 2)
findingPow(2, 1, 3)
findingPow(2)

//! iii)Return Function
// It is a type of function which sends a value back.
// Code after return keyword will not be executed.

//*Example 1:
function proposal() {
    return "I love you 🥳"
}
let rightTime = proposal()
console.log(rightTime)

//*Example 2:
function sub(a, b) {
    return a + b;
    console.log("Hello");
}
console.log(sub(10, 5));
console.log(sub(1, 3));

//!Function Expression
//are those where a function is stored inside a variable.
//In Function Expression, functions are treated as values.


// Example of function expression

let example = function demo() {
    console.log("Hi")
}
example()

//!1)Anonymous Function
//are those which doesnot have a function name.
//mostly used as callback fn

//*Example 1:
let anonymous1 = function() {
    console.log("Ac Working....")
}
anonymous1()

//*Example 2:
let anonymous2 = function(firstName, lastName) {
    return "My fullname is " + firstName + " " + lastName
}
console.log(anonymous2("Virat", "Kohli"))
console.log(anonymous2("Rohit", "Sharma"))

//example 3

const product = function(a, b) {
    console.log(a * b)
}
product(10, 30)
product(12, 2)

//Example 4

const wish = function(user) {
    return "welcome :" + user;
}
console.log(wish("Nani"));
let output = wish("Nagesh");
console.log(output);