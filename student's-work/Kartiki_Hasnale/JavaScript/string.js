let username = "Akshay02-cmd"
console.log(username.toUpperCase())
console.log(username.toLowerCase())
console.log(username.length)

let s = "          Hello          "
console.log(s.trim())

let a = username.slice(0, 6)
console.log(a)

let row = ""
for (let i = 0; i <= 5; i++) {
    if (username[i] == '0') {
        break;
    }
    row = row + username[i]
}
console.log(row)

let sta = "Welcome Sarthak Zalte"
s1 = sta.split(" ")
console.log(s1)
let row2 = " "
for (let i = 1; i <= 2; i++) {
    row2 = row2 + s1[i] + " "
}
console.log(row2)


let sta1 = "Welcome Sarthak Zalte!, how are you"
//s2=sta1.split(" ")
//console.log(s2)
//console.log(s2.length)


//console.log(sta1.includes("how"))
let sa = "madam"
let row3 = ""

for (let i = sa.length - 1; i >= 0; i--) {
    row3 = row3 + sa[i]
}

console.log(row3)

if (row3 === sa) {
    console.log("It is palindrome")
}
else {
    console.log("It is not palindrome")
}

