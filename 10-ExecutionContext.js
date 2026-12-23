////!Example 1:
// var a = 10;
// let b = 20;
// function normal() {
//   const name = "Monty";
//   console.log("My name is " + name + " and i am " + (a + b) + " years old")
// }
// normal()

//!Ex 2

// var a = 10;
// let b = 20;

// function example1() {
//     const c = 30;
//     console.log(a + b + c);
// }
// example1()

//!Example 3
// console.log("Start");

// function one() {
//     var name1 = "Nani";
//     console.log(name1);
// }
// let two = function() {
//     let name2 = "Nagesh";
//     console.log(name2);
// }
// const three = () => {
//     const name3 = "sai";
//     console.log(name3);
// }
// three()
// two()
// one()
// console.log("End")

//!Clousers
// console.log("Start")

// function outer() {
//     var a = 10;
//     let b = 20;

//     function inner() {
//         const c = 30;
//         console.log(a + c);
//     }
//     inner()
// }
// outer();
// console.log("End")

//!Interview question

console.log("Start")

function counter() {
    let count = 0;
    return function() {
        count++;
        console.log(count);
    };
}
const increment = counter();
increment();
increment();
increment();
console.log("End")