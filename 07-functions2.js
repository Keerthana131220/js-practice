// LESSON 7: More about functions
// Run with:  node 07-functions2.js

// --- Example 1: default values ---
// If you don't pass a name, it uses 'friend' instead.
function greet(name = 'friend') {
  return 'Hello ' + name;
}

console.log('Example 1:');
console.log(greet());        // Hello friend
console.log(greet('Asha'));  // Hello Asha

// --- Example 2: functions calling other functions ---
// Small functions can be joined together like building blocks.
function square(n) {
  return n * n;
}

function sumOfSquares(a, b) {
  return square(a) + square(b);
}

console.log('Example 2:');
console.log(sumOfSquares(2, 3)); // 4 + 9 = 13

// --- Example 3: early return ---
// `return` ends the function right away, so you don't always need `else`.
function checkAge(age) {
  if (age < 0) {
    return 'invalid age';
  }
  if (age >= 18) {
    return 'adult';
  }
  return 'child';
}

console.log('Example 3:');
console.log(checkAge(-5)); // invalid age
console.log(checkAge(25)); // adult
console.log(checkAge(10)); // child

// --- Example 4: function expression (a function stored in a variable) ---
const multiply = function (a, b) {
  return a * b;
};

console.log('Example 4:');
console.log(multiply(4, 5)); // 20

// --- Example 5: arrow functions (the short, modern way) ---
// These three do the SAME thing:
function double1(n) {
  return n * 2;
}
const double2 = (n) => {
  return n * 2;
};
const double3 = (n) => n * 2;   // one line: no { } and no `return` needed

console.log('Example 5:');
console.log(double1(5), double2(5), double3(5)); // 10 10 10

const add = (a, b) => a + b;
console.log(add(2, 3)); // 5

// --- Example 6: scope (where a variable can be seen) ---
const school = 'Green Valley';    // OUTSIDE: everyone can see this

function showInfo() {
  const secret = 42;              // INSIDE: only this function can see this
  console.log(school);            // works, outside variables are visible inside
  console.log(secret);            // works
}

console.log('Example 6:');
showInfo();
// console.log(secret);           // ERROR if you un-comment: secret is not defined

// --- YOUR TURN ---
// 1. Write a function `power(base, exponent = 2)` that returns base ** exponent.
//    Try power(3) and power(2, 5).
// 2. Write an arrow function `isEven` that returns true if a number is even.
// 3. Write `grade(marks)` using early returns:
//      90 or more -> 'A', 75 or more -> 'B', 50 or more -> 'C', else 'Fail'
// 4. Write `describe(person)` that uses grade() inside it and returns
//    e.g. 'Asha got B'  for  { name: 'Asha', marks: 80 }

// --- SOLUTION 1: power ---
function power(base, exponent = 2) {
  return base ** exponent;
}

console.log('Solution 1:');
console.log(power(3));    // 3 ** 2 = 9
console.log(power(2, 5)); // 2 ** 5 = 32
//power(2, 0) gives 1, because any number to the power of 0 is 1

const isEven = (n) => n % 2 === 0;

console.log(isEven(4));  // true
console.log(isEven(7));  // false
console.log(isEven(0));  // true

function grade(marks) {
  if (marks >= 90) {
    return 'A';
  }
  if (marks >= 75) {
    return 'B';
  }
  if (marks >= 50) {
    return 'C';
  }
  return 'Fail';
}

function describe(person) {
  return person.name + ' got ' + grade(person.marks);
}