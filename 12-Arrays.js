//! Arrays
// Arrays are special object used to store multiple values into a single variable.
// Arrays can store different type of datas.
// Arrays are mutable (Orginal array can be changed after creation).
// Array length is not fixed.

//!Ways of Creating an Array

//* 1)Array Literal
// let snacks = ["Samosa", "Pani Puri", "Pav Bhaji", "Bhel Puri"]
// console.log(snacks) //['Samosa', 'Pani Puri', 'Pav Bhaji', 'Bhel Puri']
// console.log(typeof snacks) //object

//* 2)Array Constructor
// let user = new Array("Monty", 30, true, undefined)
// console.log(user) //['Monty', 30, true, undefined]
// console.log(typeof user) //object

//!Accessing the elements of an array
// To access the elements of an array we use the concept of indexing
// Index always starts with zero
// []doesnot support negative indexing
// let actors = ["Prabhas", "Allu Arjun", "Ram Charan", "Nani"]
// console.log(actors[0]) //Prabhas
// console.log(actors[3]) //Nani
// console.log(actors[10]) //undefined
// console.log(actors[-1]) //undefined

//!Arrays are mutable?
// Once created can be changed
// let cities = ["Hyderabad", "Banglore", "Chennai", "Mumbai"]
// console.log(cities) //['Hyderabad', 'Banglore', 'Chennai', 'Mumbai']
// cities[2] = "Kerala"
// console.log(cities) //['Hyderabad', 'Banglore', 'Kerala', 'Mumbai']

//!Length
// is a property used to determine the total number of elements present in an array
let companies = ["Tcs", "Infosys", "Wipro", "Amazon"]
console.log(companies.length) //4
console.log(companies[companies.length - 1]) //Amazon
console.log(companies[companies.length - 2]) //Wipro
console.log(companies[companies.length - 4]) //Tcs
console.log(companies[companies.length - 3]) //infosys