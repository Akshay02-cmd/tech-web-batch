let heading = document.getElementById("heading");
let messages = document.getElementsByClassName("msg");
let Ptag = document.getElementsByTagName("p");
let div = document.getElementById("d");
let paragraphs = document.querySelectorAll("p");
let paragraph = document.querySelector("p");
let classElements = document.querySelectorAll(".container");
let childElements = document.querySelector("#d");
let p = document.querySelectorAll("div > p");

// console.log(heading)
// console.log(messages)
// console.log(messages[0])
// console.log(messages[1])
// console.log(messages[2])
// console.log(Ptag[0])
// console.log(paragraphs)
// console.log(paragraph)
// console.log(classElements)
// console.log(childElements)
// console.log(p)


console.log(heading.parentElement);
console.log(div.children);
console.log(div.firstElementChild);
console.log(div.lastElementChild);
console.log(heading.nextElementSibling);

// parentElement
// children
// firstElementChild
// lastElementChild
// nextElementSibling

//      Find the parent of a paragraph element.	Easy
//  	Count how many paragraphs exist on a webpage.	Easy–Moderate
//  	Print the text of every paragraph using forEach().	Moderate
//  	Find the previous sibling of a paragraph.	Easy–Moderate
//  	Select all elements with a particular class and print their indexes.	Moderate
//  	Find all child elements of a div and print their tag names.	Moderate

