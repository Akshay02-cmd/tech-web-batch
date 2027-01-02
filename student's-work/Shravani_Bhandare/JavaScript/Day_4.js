let username="Akshay02-cmd"
// console.log(username.toUpperCase())
// console.log(username.toLowerCase())
// console.log(username.length)

// let str="          Shravani          "
// console.log(str)
// console.log(str.trim())

// let str2=username.slice(0,6)
// console.log(str2)

// let row=" "
// for(let i=0;i<=6;i++)
// {
//     if(username[i]=="0")
//     { 
//        break;
//     }
//     row=row+username[i]
// }
// console.log(row)

// let s='Welcome Sarthak Zalte!, how are you'
// let s1=s.split(" ")
// // console.log(s1.length)
// // console.log(s.includes("how"))
// let row=" "
// for(let i=s1.length-1;i>=0;i--)
// {
//     row=row+s1[i]+" "
// }
// console.log(row)

let str1="abba"
let str2="radar"
let rev=""
for(let i=str1.length-1;i>=0;i--)
{
    rev=rev+str1[i]
}
console.log(rev)
if(str1===rev)
{
    console.log("palindrome")
}
else{
    console.log("not palindrone")
}
