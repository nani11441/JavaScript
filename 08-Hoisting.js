//!Hoisting
// is a JS default behaviour in which the declarations are moved to the top of the scope before code execution.
// here variable and function declarations are processed before execution.
// due to this sometimes we can access the varibles or function even before their declarations
// Variable

console.log("Start")
var a = 10;
let b = 20;
const c = 30;

console.log("End")