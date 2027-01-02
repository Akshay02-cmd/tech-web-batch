// innerhtml
// outerhtml
// innertext
// textcontent
// getatttributes
// setAttributes
// removeAttributes
// hasAttributes
// createElement

// const container=document.getElementById("container");
// console.log(container.innerHTML);
// container.innerHTML="<h1>Hiiii Everyone</h1>";
// console.log(container.outerHTML);
// console.log(container.innerText);
// console.log()

// const heading=document.getElementById("heading");
// console.log(heading.textContent)
// heading.textContent="My name is Shravani";

const para=document.createElement("p");
para.textContent="Hello how are you.?";
document.body.appendChild(para);
