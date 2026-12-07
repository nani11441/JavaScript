//Primitive Datatypes
//01)Number
let num1 = 10;
let num2 = 20.6;
let num3 = 10000405;
console.log(num1);
console.log(typeof num1);
console.log(num2);
console.log(typeof num2);
console.log(num3);
console.log(typeof num3);


//02) String

let former = "shiva"
let favLetter = `p`;
let favNumber = '3';
console.log(former);
console.log(typeof former);

console.log(favLetter);
console.log(typeof favLetter);
console.log(favNumber);
console.log(typeof favNumber);

//Boolean

let feelingSleepy = true;
let runningDaily = false;
console.log(feelingSleepy);
console.log(typeof feelingSleepy);
console.log(runningDaily);
console.log(typeof runningDaily);

//undefined--absence of a variable or uninitialized variable

let box;
console.log(box);
console.log(typeof box)

//BiInt

// let = accountNo = 857398538584383983 n;
// console.log(accountNo);
// console.log(typeof accountNo);

//Symbol

// let javaTrainer = "pavan";
// let model = "pavan";
// console.log(javaTrainer);
// console.log(typeof javaTrainer);
// console.log(javaTrainer == model)

// let PythonTrainer = symbol("Monty");
// let model1 = symbol("Monty");
// console.log(PythonTrainer);
// console.log(typeof PythonTrainer);
// console.log(PythonTrainer == model1)


//NonPrimitve Dtatype

//Array

let marks = [57, 89, 76, 67, 89, 90];

console.log(marks);
console.log(typeof marks);
//Object-Array are not a separateprimitive data type, they are a specialized type of object

let random = [20, true, false, "nani", 'Nagesh']
console.log(random);
console.log(typeof random);

//object  the object  is a Key value pair it is reprasented as {} 

let breakfast = {
    name: "idly",
    type: "sambar",
    price: 40,
    isTasty: true
}
console.log(breakfast)
console.log(typeof breakfast)

//Function

function add(a, b) {
    console.log(a + b)
}
add(20, 60)
add(0, 70)
add(54, 1)