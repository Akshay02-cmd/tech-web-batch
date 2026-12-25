// let heading=document.getElementById("heading")
// let messages=document.getElementsByClassName("msg")
// let Ptag=document.getElementsByTagName("p")
// let div= document.getElementById("d")


// console.log(heading)
// console.log(messages)
// console.log(messages[0])
// console.log(messages[1])
// console.log(messages[2])
// console.log(Ptag)
// console.log(Ptag[0])
// console.log(Ptag[1])
// console.log(Ptag[2])

// console.log(heading.parentElement)
// console.log(heading.children)
// console.log(heading.firstElementChild)
// console.log(heading.lastElementChild)


// let div=document.getElementsByClassName("last")
// console.log(div[0].parantElement)

// let paragraph = document.querySelector(".last");
// console.log(paragraph);

// const last_p=document.getElementsByTagName("p")
// console.log(last_p)

// console.log(last_p[last_p.length-1].parentElement)

// const paragraph=document.getElementsByTagName("p")
// console.log(paragraph[0].textContent)

//  const paragraph=document.getElementsByTagName("p")

//  for(let i=0;i<paragraph.length;i++){

//  }

// let div = document.querySelectorAll(".container")
// console.log(div[0].textContent="Siddhi")
// console.log(div[1].textContent="Sangle")

const div = document.getElementsByClassName("container");
const para = div[1].children;
for (let i = 0; i < para.length; i++){
    para[0].textContent = "Siddhi";
    para[1].textContent = "Sangle";
}