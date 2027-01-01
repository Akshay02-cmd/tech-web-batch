//why we use array

let mark1 = 85;
let mark2 = 90;
// console.log(mark2)
let mark3 = 75;
let mark4 = 88;
let mark5 = 95;
let makr6 = 99;

let marks = [85, 90, 75, 88, 95, 99];

// for (let i = 0; i < marks.length; i++) {
//     const element = marks[i];
//     console.log(element)
// }

//type of creating array

//arraya literal method
let fruits = ["apples", "mango", "watermelon", "banana"];
// console.log(fruits)

//Array constructor
let fruits1 = new Array("apples", "mango", "watermelon", "banana");
// console.log(fruits1)

//array indexing
// console.log(fruits.length)
// console.log(fruits[0])
// console.log(fruits[1])
// console.log(fruits[2])
// console.log(fruits[3])

for (let i = 0; i < fruits.length; i++) {
  const element = fruits[i];
  // console.log(element)
}

// console.log(fruits[10]);

//immutability check
let string = "Aditya";
// console.log(string[1]);
string[1] = "k";
// console.log(string[1]);

// console.log(fruits1)
// console.log(fruits1[0])

fruits1[0] = "Orrange";
// console.log(fruits1)
// console.log(fruits1[0])

//array length property

let len = fruits1.length;
// console.log(len)

//push method
fruits1.push("apple");
// console.log(fruits1)

//pop method
let reomoved = fruits1.pop();
// console.log(fruits1);
// console.log(reomoved);

//unshitft method

fruits1.unshift("pineapple");
// console.log(fruits1);

//shift method

fruits1.shift();
// console.log(fruits1)

//indexOf() method
let numbers = [10, 20, 30, 40, 50, 60, 70, 90];

// console.log(numbers.indexOf(30));
// console.log(numbers.indexOf(40));
// console.log(numbers.indexOf(10));
// console.log(numbers.indexOf(70));
// console.log(numbers.indexOf(70));
// console.log(numbers.indexOf(40));

// console.log(fruits1.indexOf("mango"))

// console.log(fruits1.includes("Banana"));
// console.log(fruits1.includes("mango"));

//find method

let result = numbers.find((num) => num < 40);
// console.log(resutl);


//slice method
result = numbers.slice(0, 3);
// console.log(result)


//splice method
// array.splice(startIndex, deleteCount, item1, item2);

numbers.splice(3, 2);
// console.log(numbers);
numbers.splice(3,0,40,50)
// console.log(numbers);

//reverse
// console.log(numbers.reverse());


//join
// console.log(numbers.join(","));

let a = [10, 20];
let b = [30, 40];

result = a.concat(b);

// console.log(result);

result = a.concat(fruits1)
// console.log(result);

//traditional looping
for (let i = 0; i < result.length; i++) {
    const element = result[i];
    // console.log(element);
    
}

// for of loop
for (let ele of result){
    // console.log(ele);
    
}

//forEach() loop

// numbers.forEach(function square(num){
//     console.log(num*num)
// })

// console.log(numbers);


result = numbers.map(num => num*3)
// console.log(result);
result = numbers.map(num => num*num)
// console.log(result);

result = numbers.filter(num => num < 50);
console.log(result);

