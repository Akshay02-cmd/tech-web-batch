let name = "Akshay";
let city = 'Nashik';
let message = `Welcome to JavaScript`;

//.length property 
console.log(name.length)
console.log(city.length)
console.log(message.length)

// //tempral literals
message = `welcome ${name} to ${city}`
console.log(message)

//accessing char in string

console.log(name[0])
console.log(name[1])
console.log(name[3])
console.log(name[5])

for (let i= 0; i < name.length; i++) {
    const element = name.at(i);
    console.log(element)
}

//toUpperCase and tolowercase

let name1 = name.toUpperCase()
console.log(name1)
let name2 =  name.toLowerCase()
console.log(name2)

//trim

let class1 = "      computer Engineering                                                   "
console.log(class1.trim())


//slice
let language = "JavaScript"
console.log(language.slice(0,3))

console.log(name.slice(3,5))

message = "Hello World";


//replace
console.log(message.replace("World", "Students"));
console.log(message.replace("World", name));
console.log(message.replace("World", language));
console.log(message.replace("Hello", "hola"));


//replaceAll
let fruits = " Apples Apples Watermelon Mango Apples"
console.log(fruits.replaceAll("Apples","Strawberry"));

//include
message = "Welcome to JavaScript";

console.log(message.includes("JavaScript"));
console.log(message.includes("Python"));

//startswith and endswith
let filename = "index.html"
console.log(filename.startsWith("index"))
console.log(filename.endsWith(".html"))

//indexOf 

 console.log(filename.indexOf('i'))
 console.log(filename.indexOf('h'))


//split
let result = fruits.split(" ");
console.log(result)
console.log(result[1])
console.log(result[3])
console.log(result[2])
console.log(result[0])


//immutability test
name = "Sarthak"
name[0] = 'p'
console.log(name)

