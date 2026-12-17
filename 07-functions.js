//! 1) Function Declaration
// It is the most common or traditional way of creating function

//! i)Normal Function
// It is a function declared or created using function keyword and specifying function name.
// They dont accept any parameters or return any value.

//*Example 1:
// function greet() {
//     console.log("Good Morning Guys 🤩");
// }
// greet()
// greet()

//*Example 2:
// function add() {
//     let a = 10;
//     let b = 20;
//     console.log(a + b);
// }
// add();

//! ii)Parameterized Function
// It is a type of function which accepts inputs from the user through parameters.
// Arguments - are the values sent to the function.
// Parameters - are the variables which stores arguments.

//*Example :
// function findingPow(x, y) {
//     console.log(x ** y) //25 //100 //2 //NaN
// }
// findingPow(5, 2)
// findingPow(10, 2)
// findingPow(2, 1, 3)
// findingPow(2)

//! iii)Return Function
// It is a type of function which sends a value back.
// Code after return keyword will not be executed.

//*Example 1:
// function proposal() {
//     return "I love you 🥳"
// }
// let rightTime = proposal()
// console.log(rightTime)

//*Example 2:
// function sub(a, b) {
//     return a + b;
//     console.log("Hello");
// }
// console.log(sub(10, 5));
// console.log(sub(1, 3));

//!Function Expression
//are those where a function is stored inside a variable.
//In Function Expression, functions are treated as values.


// Example of function expression

// let example = function demo() {
//     console.log("Hi")
// }
// example()

//!1)Anonymous Function
//are those which doesnot have a function name.
//mostly used as callback fn

//*Example 1:
// let anonymous1 = function() {
//     console.log("Ac Working....")
// }
// anonymous1()

//*Example 2:
// let anonymous2 = function(firstName, lastName) {
//     return "My fullname is " + firstName + " " + lastName
// }
// console.log(anonymous2("Virat", "Kohli"))
// console.log(anonymous2("Rohit", "Sharma"))

//*example 3

// const product = function(a, b) {
//     console.log(a * b)
// }
// product(10, 30)
// product(12, 2)

//*Example 4

// const wish = function(user) {
//     return "welcome :" + user;
// }
// console.log(wish("Nani"));
// let output = wish("Nagesh");
// console.log(output);

//! ii)Arrow Function
// ES6 (2015).
// shorter syntax to create a function.
// doesnot have function keyword as well as function name.
// modern js and react applications.
// lambda expressions.

//*Example 1: (Normal Arrow Function)
// let breakfast = () => {
//     console.log("Had Breakfast?")
// }
// breakfast()

//*Example 2: (Parameterized Arrow Function)
// let div = (a, b) => {
//     console.log(a / b)
// }
// div(9, 3)
// div(9, 4)

//! *Types (Based on return keyword)

//! a)Explicit Return Arrow Function
// If you need to return a value and if you use return keyword then it is a explicit return arrow function.
// let explicit = (a, b) => {
//     return a + b
// }
// console.log(explicit(2, 3))

//! b)Implicit Return Arrow Function
// If you need to return a value and we dont use return keyword then it is a implicit return arrow function.
// Single line expressions
// remove return keyword as well as curly braces
// let implicit = (a, b) => a + b
// console.log(implicit(2, 3))

//!Behavior

// ! * a)Single Parameter (No need to specify parenthesis for parameters)
// const askSomething = msg => msg
// console.log(askSomething("How is your life going on?"))

// ! * b)No Parameters (If there are no parameters then we can replace parenthesis with underscore)
// const hadChai = _ => true
// console.log(hadChai())

//!3)Immediately Invoked Function Expression (IIFE)
//fn should be executed immediately after creation.
//these type of fn are wrapped inside a () and should be called using the same ()
//single time use
//avoid global scope pollution.

//*Example 1
// (function normal() {
//     console.log("I am Normal IIFE")
// })();

//*Example 2:
// (function(a, b) {
//     console.log(a + b)
// })(2, 3);

//*Example 3:
// let result = ((a, b) => a ** b)
// console.log(result(2, 3));

// *Example 4:
// (() => {
//     console.log("So please dont late to the class")
// })();

//!Higher Order Function and Callback Function
//A function can be a hof if -

//i) function accepts another function as an argument
//The function passed as a value(argument) to hof is called as callback fn
//*Example 1:
// function greet(name) {
//     console.log("Good Evening " + name)
// }

// function user(name, fn) {
//     fn(name) //greet("Nagesh")
// }
// user("Nagesh", greet)
// user("Prasad", greet)

//*Example 2:
// let add = (a, b) => a + b
// let sub = (a, b) => a - b
// let mul = (a, b) => a * b
// let div = (a, b) => a / b
// let calculator = (a, b, fn) => fn(a, b) //add(10,20) //30
// console.log(calculator(10, 20, add))
// console.log(calculator(10, 20, sub))
// console.log(calculator(10, 20, mul))
// console.log(calculator(10, 20, div))

//*Example 3:
// let add1 = (a, b) => a + b;
// let sub1 = (a, b) => a - b;
// let mul1 = (a, b) => a * b;
// let div1 = (a, b) => a / b;

// let calculator1 = (a, b, fn) => {
//     return fn(a, b) //add(10,20) //30
// }
// console.log(calculator(10, 20, add1))
// console.log(calculator(10, 20, sub1))
// console.log(calculator(10, 20, mul1))
// console.log(calculator(10, 20, div1))

//Note: The function which is passed as an argument to hof is called as callback function.


//!ii) function returns another function

//*Example 1:
function outer() {
    console.log("Outer Function Executed")
    return function inner() {
        console.log("Inner Function Executed")
    }
}
//* 1 st way of executing
let res = outer()
res()
    //* @2nd way of executing(Currying)
outer()()

//*Example 2:
let qspiders = () => {
        let trainer = "Monty";
        return () => {
            let subject = "Python";
            return () => {
                let durationInDays = 90;
                return () => {
                    console.log("My name is " + trainer + " i teach " + subject + " in " + durationInDays + " days")
                }
            }
        }
    }
    //* @1st way of executing
let res1 = qspiders()
let res2 = res1()
let res3 = res2()
res3()

//*@2nd way of executing (Currying)
qspiders()()()()

//** ii) Function returns another function

//**Example 1:
function outer() {
    console.log("Outer Function Executed")
    return function inner() {
        console.log("Inner Function Executed")
    }
}

//*@1st Way of executing
let result = outer()
result()

//*@2nd Way of executing
outer()()

//**Example 2:
const qspider = () => {
    let trainer = "Monty";
    return () => {
        let subject = "Python";
        return () => {
            let durationInDays = 90
            return () => {
                console.log("Hi There ! Myself " + trainer + ",I teach " + subject + " in " + durationInDays + " days")
            }
        }
    }
}

//*@1st Way of executing
let step1 = qspider()
let step2 = step1()
let step3 = step2()
step3()

//*@2nd Way of executing (Currying)
qspider()()()()

//**Example 3:
function lunch() {
    const restaurant = "Krishnapattnam";
    return function() {
        return () => {
            console.log(restaurant)
        }
    }
}

//*@1st Way of executing
let l1 = lunch()
let l2 = l1()
l2()

//*@2nd Way of executing (Currying)
lunch()()();

//!Function Currying
//It is the process of transforming a function taking multiple arguments into nested series of function taking single argument

//*Function taking multiple arguments
function add1(a, b, c) {
    return a + b + c
}
console.log(add1(10, 20, 30))

//*Nested series of function taking single argument
// function add2(a) {
//     return function(b) {
//         return function(c) {
//             return a + b + c
//         }
//     }
// }
// console.log(add2(10)(20)(30))

//*Implicit return arrow function
let add3 = a => b => c => a + b + c
console.log(add3(10)(20)(30))