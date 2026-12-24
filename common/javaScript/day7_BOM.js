alert("Hello, World!");
prompt("Enter your name: ");
confirm("Are you sure you want to proceed?");

// dom selectors:

document.getElementById("heading");
document.getElementsByClassName("msg");
document.getElementsByTagName("p");
document.querySelectorAll("p");
document.querySelector("p");

//dom traversal:
document.getElementById("heading").parentElement;
document.getElementById("d").children;
document.getElementById("d").firstElementChild;
document.getElementById("d").lastElementChild;
document.getElementById("heading").nextElementSibling;

//