//Global Scope
// var a = 10;
// let b = 30;
// const c = 20;

//Accessing directly

// console.log(a);
// console.log(b);

// console.log(c);
//Accessing inside a function
// function demo1() {

//     console.log(a);
//     console.log(b);

//     console.log(c);
// }

// demo1()
//     //Accessing inside a block
//     {
//         console.log(a);
//         console.log(b);

//         console.log(c);
//     }

//Global vs Script Scope

//Onlythe variables declared using var keyword are accessible through window object
// console.log(window.a);
// //
// 10
// console.log(window.b); //Undefined

// console.log(window.c); //Undefined

//02-Local/Function Scope

// function demo2() {
//     {
//         var sub1 = "HTML";
//         let sub2 = "CSS";
//         const sub3 = "JS"
//     }
// Even though the variable declared inside the block which is inside a function LET AND CONST cont be accessed outside the block which is the inside the function therefore only VAR keyword belongs to local/function

// console.log(sub1)
// console.log(sub2)
// console.log(sub3)
// }
// demo2()
//     // Acessing outside the function
// console.log(sub1) //Uncought ReferenceError: sub 1 is not defined
// console.log(sub2) //Uncought ReferenceError: sub 2 is not defined
// console.log(sub3) //Uncought ReferenceError: sub 3 is not defined

//03-Block scope

// {
//     var name1 = "nagesh"
//     let name2 = "sai"
//     const name3 = "Shiva"
//     console.log(name1)
//     console.log(name2)
//     console.log(name3)
// }
// console.log(name1)//this outside outputa are not work
// console.log(name2)
// console.log(name3)
// 

//!Lexical Scope
function outer() {
    var chips1 = "Lays"
    let chips2 = "Bingo"
    const chips3 = "SpicyWheels"

    function inner() {
        console.log(chips1) //Lays
        console.log(chips2) //Bingo
        console.log(chips3) //SpicyWheels
    }
    inner()
}
outer()