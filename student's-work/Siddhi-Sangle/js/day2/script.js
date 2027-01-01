let a = 10
let b = 20
let c = 30
let d = 40
let temp = 0;

temp = a
a = d
d = temp

console.log(`a: ${a} b:${b}`)

temp = b
b = c
c = temp

console.log(`b: ${b} c:${c}`)
console.log(`d: ${d}`);