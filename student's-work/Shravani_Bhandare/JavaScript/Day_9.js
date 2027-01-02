// const heading=document.getElementById("heading");
// heading.style.color="red";
// heading.style.backgroundColor="yellow";
// heading.style.fontSize="40px";
// heading.style.fontFamily="monospace";
// heading.style.textAlign="center";

// const box=document.querySelector("#box");

// box.style.backgroundColor="blue";
// box.style.padding="20px";
// box.style.borderRadius="10px";

// const paragraph=document.createElement("p");
// paragraph.textContent="Hello how are you.?";
// document.body.appendChild(paragraph);

// const para=document.querySelector("p");
// console.log(para);
// para.style.backgroundColor="red";
// para.style.textAlign="center";
// para.style.padding="20px";

// console.log("start");

// setTimeout(()=>{
//     console.log("Hello after 3 seconds");
// },3000);

// console.log("End");

// setInterval(()=>{
//     console.log("Hello Students");
// // },2000);

const body = document.querySelector("body");

setInterval(() => {
    body.style.backgroundColor = "red";
}, 1000);

setInterval(() => {
    body.style.backgroundColor = "yellow";
}, 2000);

