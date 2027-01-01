let students = ["Kartiki", "Shruti", "Siya", "Swara", "Arya"]
console.log(students)
console.log(students.length)
console.log(students[0])
console.log(students[4])

let a = students.push("Akshay")
console.log(students)

console.log(students.shift())

console.log(students.push("Kartiki"))
console.log(students)

console.log(students.includes("Kartiki"))

let numbers = [10, 20, 35, 40, 50, 65, 70, 85, 90, 100]


console.log(numbers)
let sum = 0
for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i]
}
console.log(sum)

let largest = numbers[0]
for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
        largest = numbers[i]

    }
}
console.log(largest)

let smallest = numbers[0]
for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < smallest) {
        smallest = numbers[i]

    }
}
console.log(smallest)


result = numbers.filter(num => num % 2 === 0)
console.log(result.length)

result = numbers.filter(num => num % 2 != 0)
console.log(result.length)


let number = [10, 20, 35, 40, 50, 65, 70, 85, 90, 100]

let even = []
for (let i = 0; i < number.length; i++) {
    if (number[i] % 2 === 0) {
        even.push(number[i] * number[i])
    }
} console.log(even)

let n1 = [10, 20, 35, 40, 50, 65, 70, 85, 90, 100]

let c1 = 0
let c2 = n1.length - 1

for (let i = 0; i < n1.length; i++) {

    if (c1 >= c2) {
        break;
    }

    let temp = n1[c1]
    n1[c1] = n1[c2]
    n1[c2] = temp

    c1++
    c2--
}

console.log(n1)

let arr = [10, 1, 1, 45, 90, 6, 7, 6];
let large = arr[0];
let secondLargest = arr[0];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] > large) {
        secondLargest = large;
        large = arr[i];
    } else if (arr[i] > secondLargest && arr[i] !== large) {
        secondLargest = arr[i];
    }
}

console.log(secondLargest);


let uniquearr = []

for (let i = 0; i < arr.length; i++) {
    if (!uniquearr.includes(arr[i])) {
        uniquearr.push(arr[i])
    }
}
console.log(uniquearr)

let even1 = []
let odd1 = []

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
        even1.push(arr[i])
    } else {
        odd1.push(arr[i])
    }
}

for (let i = 0; i < odd1.length; i++) {
    even1.push(odd1[i])
}

console.log(even1)


let arr2 = [10, 1, 1, 45, 90, 6, 7, 6]
let arr3 = [90, 7, 11]
let common = []

for (let i = 0; i < arr2.length; i++) {
    for (let j = 0; j < arr3.length; j++) {
        if (arr2[i] === arr3[j] && !common.includes(arr[i])) {
            common.push(arr2[i])
        }
    }
}
console.log(common)


let arr4 = [10, 1, 1, 45, 90, 6, 7, 6]

for (let i = 0; i < arr4.length; i++) {
    for (let j = 0; j < arr4.length - 1 - i; j++) {
        if (arr4[j] > arr4[j + 1]) {
            let temp = arr4[j]
            arr4[j] = arr4[j + 1]
            arr4[j + 1] = temp
        }
    }
}
console.log(arr4)