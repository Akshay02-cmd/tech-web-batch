// console.log(window);
// console.log(window.innerHeight);
// console.log(window.innerWidth);
// window.location.reload();
// window.location.href("https://www.google.com");

// let a=document.getElementById("d");
// let b=document.getElementsByClassName("msg");
// let c=document.getElementsByTagName("p");
// let d=document.getElementById("c");
// console.log(a);
// console.log(b);
// console.log(c);

// console.log(b[0]);
// console.log(b[1]);
// console.log(b[2]);

// console.log(c[0]);

// console.log(a.parentElement);
// console.log(a.children);
// console.log(a.firstElementChild);
// console.log(a.lastElementChild);
// console.log(a.nextElementSibling);

// let c=document.querySelectorAll("p");
// for(i=0;i<c.length;i++)
// {
//     const g=c[i].textContent;
//     console.log(g);
// }

// console.log(c.parentElement);

// let b=document.getElementsByClassName("last");
// console.log(b[0].parentElement);

div = document.getElementsByClassName("container");

let child = div[1].children;

for (let i = 0; i < child.length; i++) {
    // console.log(child[i].textContent);
    console.log(child[0].textContent="Shravani");
    console.log(child[1].textContent="Bhandare");
}