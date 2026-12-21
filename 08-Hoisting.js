//!Hoisting
// is a JS default behaviour in which the declarations are moved to the top of the scope before code execution.
// here variable and function declarations are processed before execution.
// due to this sometimes we can access the varibles or function even before their declarations
// Variable
debugger;
console.log("Start")
var x = 10;
let y = 20;
const z = 30;

console.log("End")

//!Variables
// console.log(a); //undefined
// var a = 10;

// console.log(b); //Uncaught ReferenceError: Cannot access 'b' before initialization
// let b = 20;

// console.log(c); //Uncaught ReferenceError: Cannot access 'c' before initialization
// const c = 30;

//!TDZ (Temporal Dead Zone)
// It is the time duration between the variable creation and its initialization

//!Hoisting
// is a default mechanism in which the declarations of
// variables and functions are moved to the top of the scope.
// If memory is allocated to the variables even before we
// reach till that line then hoisting is done.

//**Example 1:
function demo() {
    console.log("Start")
    var a = 10;
    let b = 20;
    const c = 30;
    console.log("End")
}
demo()

//**Example 2: var keyword
// Hoisting is done for var keyword and its initial value is
// undefined
function demo() {
    console.log(a);
    var a = 10;
}
demo()

//**Example 3: let keyword
//Hoisting is done but the value is not initialized or
//unavailable (because of TDZ) due to this accessible before
//their declaration will return an error
function demo() {
    console.log(b); //Uncaught ReferenceError: Cannot access 'b' before
    //initialization
    let b = 20;
}
demo()

//**Example 4: const keyword
//Hoisting is done but the value is not initialized or unavailable (because of
//TDZ) due to this accessible before their declaration will return an error
function demo() {
    console.log(c); //Uncaught ReferenceError: Cannot access 'c' before
    //initialization
    const c = 30;
}
demo()


//!Functions
//Function Declaration
//Hoisting is done and its initial value is entire
//function due to this i can call the function even
//before its declaration
// console.log("Start")
// something()
// function something() {
// console.log("Nothing")
// }
// console.log("End");

//Function Expression
//Var
//Hoisting is done and the value allocated is
//undefined due to which accessing before declaration
//throws an error.
console.log("Start")
expression1() //undefined()
var expression1 = () => {
    console.log("Hello")
}
console.log("End")

//Let
//Hoisting is done and the value is not initialised
//due to which accessing before declaration throws an
//error.
console.log("Start")
expression2() //value unavailable()
let expression2 = () => {
    console.log("Hello")
}
console.log("End")

//Const
//Hoisting is done and value is not initialised due to which accessing before
//declaration throws an error.
console.log("Start")
expression3() //value unavailable()
const expression3 = () => {
    console.log("Hello")
}
console.log("End")