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
// let companies = ["Tcs", "Infosys", "Wipro", "Amazon"]
// console.log(companies.length) //4
// console.log(companies[companies.length - 1]) //Amazon
// console.log(companies[companies.length - 2]) //Wipro
// console.log(companies[companies.length - 4]) //Tcs
// console.log(companies[companies.length - 3]) //infosys
// //!Basic Methods
// let reasonsForBeingLate = ["Bus", "Lift"]
// console.log(reasonsForBeingLate) //['Bus', 'Lift']

//*1)push() -- adds element at the end of an array
// reasonsForBeingLate.push("Traffic", "Sleep");
// console.log(reasonsForBeingLate) //['Bus', 'Lift', 'Traffic', 'Sleep']

//*2)pop() -- removes the last element of an array
// reasonsForBeingLate.pop()
// console.log(reasonsForBeingLate) //['Bus', 'Lift', 'Traffic']

//*3)unshift() -- adds element at the starting of an array
// reasonsForBeingLate.unshift("Petrol", "Puncture")
// console.log(reasonsForBeingLate) //['Petrol', 'Puncture', 'Bus', 'Lift', 'Traffic']

//*4)shift() -- removes the first element of an array
// reasonsForBeingLate.shift()
// console.log(reasonsForBeingLate) //['Puncture', 'Bus', 'Lift', 'Traffic']

//! Methods:

//!1)Array.isArray()
// checks weather the given value is an array or not
// if it is an array returns true else returns false
//*Examples:
// console.log(Array.isArray("Hello")) //false
// console.log(Array.isArray(["Hello"])) //true
// console.log(Array.isArray({})) //false
// console.log(Array.isArray([])) //true

//!2)toString()
// converts given array to string
// let subjects = ["Html", "Css", "Js"]
// console.log(subjects.toString()) //"Html,Css,Js"
// console.log(typeof subjects.toString()) //string

//!3)concat()
// combines one or more array into a new array
// let java = ["Pavan", "Praveen", "Ajit"];
// let python = ["Monty", "Deva", "Neeha"]
// console.log(java.concat(python)) //['Pavan', 'Praveen', 'Ajit', 'Monty', 'Deva', 'Neeha']
// console.log(python.concat("Ravi Sir","Pramod",java)) //['Monty', 'Deva', 'Neeha', 'Ravi Sir', 'Pramod', 'Pavan', 'Praveen', 'Ajit']

//!4)join(separator)
// combine the array elements based on the separator in between
// output will be returned in the form of string
// let reasonsForGettingSleep = ["Late","Boring","Ac"]
// console.log(reasonsForGettingSleep.join("-")) //Late-Boring-Ac
// console.log(reasonsForGettingSleep.join("😴")) //Late😴Boring😴Ac
// console.log(reasonsForGettingSleep.join(" ")) //Late Boring Ac

//!5)reverse()
// reverses the array
// let softDrinks = ["Coke", "Sprite", "Sting"]
// console.log(softDrinks.reverse()) //['Sting', 'Sprite', 'Coke']

//!6)includes(searchElement,startIndex)
// checks weather the searchElement is present in the given original array or not.
// returns true if the element is present else returns false.
// supports negative indexing.
// let lunch = ["FriedRice", "WhiteRice", "Biryani", "CurdRice"]
// console.log(lunch.includes("Biryani")) //true
// console.log(lunch.includes("Egg")) //false
// console.log(lunch.includes("FriedRice", 2)) //false
// console.log(lunch.includes("Biryani", 2)) //true
// console.log(lunch.includes("Biryani", -3)) //true
// console.log(lunch.includes("Biryani", -1)) //false

//!7)indexOf(searchElement,startIndex)
// returns the index of the first occurence of the searchElement from the original Array.
// if the element is present it returns index else returns -1
// supports negative indexing.
// let distraction = ["Instagram", "Call", "Late", "Girls", "Call"];
// console.log(distraction.indexOf("Instagram")) //0
// console.log(distraction.indexOf("Call")) //1
// console.log(distraction.indexOf("Whatsapp")) //-1
// console.log(distraction.indexOf("Call", 2)) //4
// console.log(distraction.indexOf("Late", 3)) //-1
// console.log(distraction.indexOf("Late", -4)) //2
// console.log(distraction.indexOf("Late", -2)) //-1

//!8)Slice(StartIndex,endindex)
// used to extract a porstion of an array
// return a new array
// startIndex is inclusive where endIndex is exclusive
// Negative index is supported
// If startIndex is greater than endIndex it return empty array []
// let sweets = ["Jelabi", "Kalakand", "Laddu", "SoanPapdi", "Kaju", "Rasmalai"]
// console.log(sweets.slice(3)) //["SoanPapdi", "Kaju", "Rasmalai"]
// console.log(sweets.slice(2, 4)) //['Laddu', 'SoanPapdi']
// console.log(sweets.slice(4, 5)) //['Kaju']
// console.log(sweets.slice(4, 4)) //[empty]
// console.log(sweets.slice(1, -2)) //['Kalakand', 'Laddu', 'SoanPapdi']
// console.log(sweets.splice(-5, -3)) //['Kalakand', 'Laddu']
// console.log(sweets.slice(-100, 1)) //['Jalebi']
// console.log(sweets.slice(5, 2)) //[]
// console.log(sweets.slice(-2, -5)) //[]
// 

//!9)splice(startIndex,deleteCount,elementsToBeAdded)
// modify the array elements
// returns the array of deleted elements
// affects the original array
// negative start index is supported

//*Adding Elements
// let sports = ["Cricket", "Hockey", "VolleyBall", "FootBall"]
// console.log(sports.splice(2, 0, "Badminton", "Kabbadi")) //[]
// console.log(sports) //['Cricket', 'Hockey', 'Badminton', 'Kabbadi', 'VolleyBall', 'FootBall']

//*Deleting Elements
// let hobbies = ["Sleeping", "Cooking", "Scrolling", "Chatting", "Reading"]
// console.log(hobbies.splice(2, 2)) //['Scrolling', 'Chatting']
// console.log(hobbies) //['Sleeping', 'Cooking', 'Reading']

//*Modifying Elements 1
// let cars = ["Kia", "Thar", "Bmw", "Audi", "Tesla"]
// console.log(cars.splice(0, 2, "Alto", "Nano", "Verna")) //['Kia', 'Thar']
// console.log(cars) //['Alto', 'Nano', 'Verna', 'Bmw', 'Audi', 'Tesla']

//*Modifying Elements 2
// let bikes = ["Ktm", "Tvs", "GT", "Pulsar", "Honda", "Splendor"]
// console.log(bikes.splice(-3, 100, "Chetak")) //["Pulsar", "Honda", "Splendor"]
// console.log(bikes) //['Ktm', 'Tvs', 'GT', 'Chetak']

//!Higher Order Methods
// accept callback function s as an argument
// they simplify the concept of looping
// widely used in modern javaScript and react application

//*1)forEach(function(element,index,array))

// itteration upon the array element and perform a specific operation
// it cannot return values if returned give udefined

// let mobile = ["Samsung", "Oppo", "Nokia", "Vivo"]
// mobile.forEach((element, index, array) => {
//   console.log(element.toLowerCase())
//   console.log(element.length)
//   console.log(index)
//   console.log(array)
// })

//*2)map(function(element,index,array))
// itterates upon the array  elements and perform a specific operation 
// it return an array of transformed elements
// let laptops = ["Samsung", "Oppo", "Nokia", "Vivo"]
// laptops.map((element, index, array) => {
//   console.log(element.toLowerCase())
//   console.log(element.length)
//   console.log(index)
//   console.log(array)
// })

//* forEach() vs map()
// let numbers = [2, 5, 10]

// let forEachOutput = numbers.forEach((num) => {
//   return num * num
// })
// console.log(forEachOutput) //undefined

// let mapOutput = numbers.map((num) => {
//   return num * num
// })
// console.log(mapOutput) //[4,25,100]

//*3)filter(fn(element,index,array))
// return all the elements of an array that satisfy the condition
// if none of the elements satisfy the condition it return empty array

let marks = [45, 75, 90, 35, 15]
let filteredMarks = marks.filter((ele) => {
    return ele > 50
})
console.log(filteredMarks) //[75,90]

//4)find(fn(element,index,array))
// return the first element the satisfy the condition
// if none of the elements satisfy the condition it return undefined
let findMarks = marks.find((ele) => {
    return ele > 50
})
console.log(findMarks) //75

//*5)some(fn(element,index,array))
// return true if atleast one of the array element satisfy the condition
// if none of the element is satisfy the condition it return false
let someMarks = marks.some((ele) => {
    return ele > 50
})
console.log(someMarks) //true

//*6)every(fn(element,index,array))
// return true if all of the array elements satisfy the condition is false

let everyMarks = marks.every((ele) => {
    return ele > 50
})
console.log(everyMarks) //false

//*7)reduce(fn(accumulator,element,index,array),initialValue)
// transforms entire array into a single value
let integers = [1, 2, 3, 4, 5];
let result = integers.reduce((sum, ele) => {
    return sum += ele
}, 0)
console.log(result)

//*8)sort(compareFn)
// arranges the array elements in ascending order
// *Note
// a - b => Ascending Order
// b - a => Descending Order
//     -- > If compareFunction returns a negative value, 'a'
// comes before 'b'.
//     -- > If compareFunction returns a positive value, 'b'
// comes before 'a'.
//     -- > If compareFunction returns 0, positions remain unchanged.
let numbers = [5, 1, 10, 45, 333, 3, 2, 4]
console.log(numbers.sort()) //[1, 10, 2, 3, 333, 4, 45, 5]
console.log(numbers.sort((a, b) => a - b)) //[1, 2, 3, 4, 5, 10, 45, 333]
console.log(numbers.sort((a, b) => b - a)) //[333, 45, 10, 5, 4, 3, 2, 1]