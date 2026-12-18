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