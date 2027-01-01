//string 

let name = "Akshay";
let city = 'Nashik';
let message = `Welcome ${name}`;

console.log(message);

//number

let age = 22;
let price = 99.50;
let temperature = -5;

console.log(typeof age);   // number
console.log(typeof price); // number

//special number values

console.log(10 / 0); // Infinity
console.log(-10 / 0); // -Infinity
console.log(0 / 0); // NaN

//boolean

let isStudent = true;
let isTeacher = false;

console.log(typeof isStudent); // boolean
console.log(typeof isTeacher); // boolean

//undefined

let address;
console.log(address);

//null

let city_area = null;
console.log(city_area);

//bigint

let bigNumber = 1234567890123456789012345678901234567890n;
console.log(typeof bigNumber); // bigint

//symbol

let uniqueId = Symbol("id");
console.log(typeof uniqueId); // symbol

//non-primitive data types

//object
let person = {
    name: "Alice",
    age: 30,
    isStudent: false
};
console.log(typeof person); // object

//array
let marks = [85, 90, 78, 95];

console.log(marks[0]); // 85
console.log(marks[2]); // 78

//function
function greet() {
    console.log("Hello!");
}

//function is also an object
console.log(typeof greet); // function

//dynamic typing

let value = 100;

console.log(typeof value); // number

value = "Hello";

console.log(typeof value); // string

value = true;

console.log(typeof value); // boolean

if(typeof value === "boolean") {
    console.log("Value is a boolean");
}else {
    console.log("Value is not a boolean");
}

switch(typeof value) {
    case "number":
        console.log("Value is a number");
        break;
    case "string":
        console.log("Value is a string");
        break;
    case "boolean":
        console.log("Value is a boolean");
        break;
    default:
        console.log("Value is of unknown type");
}
