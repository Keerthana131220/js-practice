// LESSON 2: Making decisions with if / else
// Run this file with:  node 02-conditions.js

// --- Example 1: basic if / else ---
const raining = true;

if (raining) {
  console.log('take an umbrella');
} else {
  console.log('wear sunglasses');
}

// --- Example 2: else if (checking several cases in order) ---
const marks = 72;

if (marks >= 90) {
  console.log('Grade: A');
} else if (marks >= 75) {
  console.log('Grade: B');
} else if (marks >= 50) {
  console.log('Grade: C');
} else {
  console.log('Grade: Fail');
}

// --- Example 3: comparison operators ---
//   >   greater than         <   less than
//   >=  greater or equal     <=  less or equal
//   === equal (same value AND same type)   <- always use this one
//   !== not equal
console.log(5 === 5);    // true
console.log('5' === 5);  // false (string vs number)
console.log('5' == 5);   // true  (== converts types; avoid it)

// --- Example 4: combining conditions ---
//   &&  AND (both must be true)
//   ||  OR  (at least one must be true)
//   !   NOT (flips true/false)
const age = 20;
const hasTicket = true;

if (age >= 18 && hasTicket) {
  console.log('You can enter');
}

// =====================================================
// EXERCISES: write your code below each one, then run the file
// =====================================================

// 1. Make a variable `num`. Print 'even' if it is even, otherwise 'odd'.
//    Hint: num % 2 gives the remainder after dividing by 2.


// 2. Make a variable `hour` (0 to 23). Print:
//    'Good morning' if it is before 12,
//    'Good afternoon' if it is before 17,
//    otherwise 'Good evening'.


// 3. Make `username` and `password` variables. Print 'Login ok' only if
//    username is 'admin' AND password is '1234'. Otherwise print 'Access denied'.


// 4. Challenge: make a variable `year`. Print whether it is a leap year.
//    Rule: divisible by 4, but not by 100, unless also divisible by 400.
//    (2024 -> leap, 1900 -> not leap, 2000 -> leap)

// ===== SOLUTIONS =====

// 1. even or odd
const num = 7;
console.log('Solution 1:');
if (num % 2 === 0) {
  console.log('even');
} else {
  console.log('odd');   // 7 -> odd
}

// 2. greeting by hour (checked top to bottom, first true one wins)
const hour = 15;
console.log('Solution 2:');
if (hour < 12) {
  console.log('Good morning');
} else if (hour < 17) {
  console.log('Good afternoon');   // 15 -> Good afternoon
} else {
  console.log('Good evening');
}

// 3. login check (&& means BOTH must be true)
const username = 'admin';
const password = '1234';
console.log('Solution 3:');
if (username === 'admin' && password === '1234') {
  console.log('Login ok');
} else {
  console.log('Access denied');
}

// 4. leap year
//    (divisible by 4 AND not by 100)  OR  divisible by 400
const year = 2024;
console.log('Solution 4:');
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
  console.log(year + ' is a leap year');
} else {
  console.log(year + ' is not a leap year');
}
// Try: 1900 -> not leap, 2000 -> leap, 2023 -> not leap
//types of conditions: if, else if, else, comparison operators, logical operators (&&, ||, !)