// 1   Create a function that prints your name.	                          Easy
// 2	Create a function that adds two numbers.	                      Easy
// 3	Create a function that checks even or odd.	                      Easy
// 4	Create a function that returns the largest of three numbers.	  Moderate
// 5	Create a function that calculates factorial.	                  Moderate
// 6	Create a function that checks whether a number is prime.	      Moderate
// 7	Create a function that converts Celsius into Fahrenheit.      	Moderate
// 8	Create a function that calculates the power of a number.	Moderate
// 9	Create a function that checks whether a string is a palindrome.	Moderate
// 10	Create a simple calculator using functions.   Moderate


//factorial code

for(let i = 1; i <= 5; i++){
    let fact = 1;
    for(let j = 1; j <= i; j++){
        fact = fact * j;
    }
    console.log(fact);
}

//prime number code

let num = 7;
let isPrime = true;

for(let i = 2; i < num; i++){
    if(num % i == 0){
        isPrime = false;
        break;
    }   
}

// simple calculator code

function calculator(a, b, operator){
    switch(operator){
        case '+':
            return a + b;
        case '-':
            return a - b;   
            break;
        case '*':
            return a * b;
            break;
        case '/':
            return a / b;
            break;
        default:
            return "Invalid operator";
    }
}

//second largest number code

let arr = [10,20,1,30,40,100,50]
let min = 100000000000
let max = 0;
let n = 0

for(let i = 0; i < arr.length; i++){
    if(arr[i] > max){
        max = arr[i];
    }
}

