// // # **Module 1 – JavaScript Fundamentals**

// // Day 2

// // Topic 8

// // # **Topic 8: Operators and Expressions**

// // ## **1. What is an operator?**

// // An operator is a symbol or keyword that performs an operation on one or more values (operands).

// // Example:


// result = 10 + 20;


// // Here:

// // - `10` and `20` are operands.
// // - `+` is an operator.
// // - `10 + 20` is an expression.
// // - `result` stores the evaluated value.

// // JavaScript provides several categories of operators.

// // ## **2. Arithmetic operators**

// // Used to perform mathematical calculations.

// // | Operator | Name           | Example  | Result |
// // | -------- | -------------- | -------- | ------ |
// // | `+`      | Addition       | `10 + 5` | 15     |
// // | `-`      | Subtraction    | `10 - 5` | 5      |
// // | `*`      | Multiplication | `10 * 5` | 50     |
// // | `/`      | Division       | `10 / 5` | 2      |
// // | `%`      | Modulus        | `10 % 3` | 1      |
// // | `**`     | Exponentiation | `2 ** 3` | 8      |

// // Example:


// // let a = 10;
// // let b = 3;

// console.log(a + b);
// console.log(a % b);
// console.log(a ** b);


// // **Important:** The `%` operator returns the remainder, not the percentage.

// // ### **Increment and decrement**


// let x = 5;

// x++;
// console.log(x); // 6

// x--;
// console.log(x); // 5



// // // Understand the difference between postfix and prefix:


// let a = 5;

// console.log(a++); // 5
// console.log(a);   // 6

// let b = 5;

// console.log(++b); // 6


// // - `a++`: Returns the current value, then increments.
// // - `++b`: Increments first, then returns the value.

// // ## **3. Assignment operators**

// // Used to assign or update variable values.

// // | Operator | Example   | Equivalent   |
// // | -------- | --------- | ------------ |
// // | `=`      | `x = 10`  | Assign 10    |
// // | `+=`     | `x += 5`  | `x = x + 5`  |
// // | `-=`     | `x -= 5`  | `x = x - 5`  |
// // | `*=`     | `x *= 5`  | `x = x * 5`  |
// // | `/=`     | `x /= 5`  | `x = x / 5`  |
// // | `%=`     | `x %= 3`  | `x = x % 3`  |
// // | `**=`    | `x **= 2` | `x = x ** 2` |

// // // Example:


// let balance = 100;

// balance += 50;
// balance -= 20;

// console.log(balance); // 130


// ## **4. Comparison operators**

// Used to compare two values. They return a Boolean (`true` or `false`).

// | Operator | Meaning               | Example             |
// | -------- | --------------------- | ------------------- |
// | `==`     | Loose equality        | `5 == "5"` → true   |
// | `===`    | Strict equality       | `5 === "5"` → false |
// | `!=`     | Loose inequality      | `5 != "6"` → true   |
// | `!==`    | Strict inequality     | `5 !== "5"` → true  |
// | `>`      | Greater than          | `10 > 5` → true     |
// | `<`      | Less than             | `5 < 10` → true     |
// | `>=`     | Greater than or equal | `10 >= 10` → true   |
// | `<=`     | Less than or equal    | `5 <= 10` → true    |

// ### **Important:&#x20;**`==`**&#x20;vs&#x20;**`===`

// This is one of the most important JavaScript concepts.


// console.log(10 == "10");  // true
// console.log(10 === "10"); // false


// Why?

// - `==` performs type coercion when necessary.
// - `===` compares without converting the types.

// **Teaching recommendation:** Teach students to prefer `===` and `!==` unless loose equality is deliberately required.

// ## **5. Logical operators**

// Used to combine or reverse Boolean conditions.

// ### **AND (**`&&`**)**

// Returns true when both conditions are truthy.


// let age = 22;
// let hasID = true;

// console.log(age >= 18 && hasID); // true


// // ### **OR (**`||`**)**

// // Returns true when at least one condition is truthy.

// // 
// let hasEmail = false;
// let hasPhone = true;

// console.log(hasEmail || hasPhone); // true

// // ### **NOT (**`!`**)**

// // Reverses the truthiness of a value.


// let isLoggedIn = false;

// console.log(!isLoggedIn); // true


// // **Truth table**

// // | A | B | A && B | A \|\| B |
// // | - | - | ------ | -------- |
// // | T | T | T      | T        |
// // | T | F | F      | T        |
// // | F | T | F      | T        |
// // | F | F | F      | F        |

// // ## **6. Ternary operator**

// // A shorter way to write a simple conditional expression.

// // Syntax:


// condition ? expressionIfTrue : expressionIfFalse;


// // Example:


// let age = 20;

// let result = age >= 18 ? "Adult" : "Minor";

// console.log(result);


// // This is useful when assigning a value based on a simple condition.

// // Don't use deeply nested ternary operators; they reduce readability.

// // ## **7. Type operator**

// // The `typeof` operator returns the type of a value.

// console.log(typeof "Hello"); // string
// console.log(typeof 100);     // number
// console.log(typeof true);    // boolean


// let date = new Date();
// console.log(date instanceof Date); // true

// // ## **8. Bitwise operators (introduction)**

// // Bitwise operators work on the binary representation of numbers using 32-bit integer operations.

// // | Operator | Meaning                      |
// // | -------- | ---------------------------- |
// // | `&`      | AND                          |
// // | `\\|`    | OR                           |
// // | `^`      | XOR                          |
// // | `~`      | NOT                          |
// // | `<<`     | Left shift                   |
// // | `>>`     | Sign-propagating right shift |
// // | `>>>`    | Zero-fill right shift        |

// // Example:


// console.log(5 & 1); // 1
// console.log(5 | 1); // 5
// console.log(5 ^ 1); // 4
// console.log(~5);    // -6

// // Multiplication happens before addition.

// result = (10 + 5) * 2;

// console.log(result); // 30

// // ## **Practical classroom exercises**

// // Give students these problems:

// // 1. Calculate the total price of three products.
// // 2. Find whether a number is even or odd using `%`.
// // 3. Check whether a student passed (marks greater than or equal to 40).
// // 4. Check whether someone is eligible to vote (age greater than or equal to 18).
// // 5. Check login eligibility using two conditions: correct username and correct password.
// // 6. Swap two variables using a temporary variable.
// // 7. Calculate the square and cube of a number using `**`.


// 9. Common mistakes students should avoid
// 1. Using = instead of === when comparing values.
// 2. Forgetting curly braces or writing confusing nested conditions.
// 3. Incorrect ordering of conditions in else if.
// 4. Forgetting break in switch cases when fall-through is not intended.
// 5. Ignoring boundary values, such as marks exactly equal to 40.

// 1. Print numbers from 1 to 100.
// 2. Print all even numbers between 1 and 50.
// 3. Print all odd numbers between 1 and 50.
// 4. Calculate the sum of numbers from 1 to 10.
// 5. Print the multiplication table of a number.
// 6. Calculate the factorial of a number.
// 7. Reverse a number using a loop.
// 8. Count the digits in a number.
// 9. Check whether a number is prime.
// 10. Print this pattern:

// *
// **
// ***
// ****
// *****