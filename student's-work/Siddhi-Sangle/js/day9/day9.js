const heading=document.getElementById("heading");
heading.style.color="red";
heading.style.backgroundColor="yellow";
heading.style.fontSize="40px";
heading.style.textAlign="center";
heading.style.fontFamily="monospace";

const box=document.querySelector("#box");

box.style.backgroundColor="blue"
box.style.padding="20px"
box.style.borderRadius="10px";

const paragraph=document.createElement(p);
paragraph.textContent="hello how are you"
document.body.appendChild(paragraph)

const para=document.querySelector("p");
para.style.backgroundColor="red"
para.style.textAlign="center"
paragraph.style.padding="20px"

// settimeout

// console.log("start")

// setTimeout(() => {

//     console.log("hello after 3 seconds");},3000);
//   console.log("end")


//   setInterval(() =>{
//     console.log("hello Students");
//   },2000);


// const body = document.querySelector("body");
// setInterval(() => {
//     body.style.backgroundColor = "yellow";}, 1000);
// setInterval(() => {
//     body.style.backgroundColor = "blue";}, 2000);
// console.log("end");

// let a=2;
// let b=3;

// const sub=(a,b)=>{
//     console.log(a-b)
// }
// const sum=(a,b)=>{
//     console.log(a+b)
// }
// sub(a,b)
// sum(a,b)

// function main

// const btn=document.querySelector("button");
// btn.addEventListener("click",function(){
//     console.log("event is")
// })

const btn=document.querySelector("button")
btn.addEventListener("click",function(params){
    heading.style.color="black"
})