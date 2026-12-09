// LESSON 8: Array methods (forEach, map, filter, find, reduce)
// Run with:  node 08-array-methods.js

// Each of these methods takes a FUNCTION and runs it on every item in the list.
// That function is called a "callback". Arrow functions make it short.

const nums = [1, 2, 3, 4, 5];

// --- Example 1: forEach (DO something with each item) ---
// Same as a for...of loop. It gives nothing back.
console.log('Example 1: forEach');
nums.forEach((n) => {
  console.log('Number: ' + n);
});

// --- Example 2: map (CHANGE each item, get a NEW list) ---
// The new list is always the SAME LENGTH as the old one.
const doubled = nums.map((n) => n * 2);

console.log('Example 2: map');
console.log(doubled); // [2, 4, 6, 8, 10]
console.log(nums);    // [1, 2, 3, 4, 5]  <- the original is not changed

// --- Example 3: filter (KEEP only some items, get a NEW list) ---
// The function must answer true (keep it) or false (throw it away).
const evens = nums.filter((n) => n % 2 === 0);

console.log('Example 3: filter');
console.log(evens); // [2, 4]

// --- Example 4: find (get the FIRST item that matches) ---
// Gives back ONE item, not a list. If nothing matches: undefined.
const firstBig = nums.find((n) => n > 3);

console.log('Example 4: find');
console.log(firstBig); // 4

// --- Example 5: reduce (COMBINE all items into ONE value) ---
// `total` starts at 0 (the last argument), then each item is added to it.
//   total=0  n=1 -> 1
//   total=1  n=2 -> 3
//   total=3  n=3 -> 6   ...and so on
const sum = nums.reduce((total, n) => total + n, 0);

console.log('Example 5: reduce');
console.log(sum); // 15

// --- Example 6: with a list of objects (real-world style) ---
const students = [
  { name: 'Asha', marks: 85 },
  { name: 'Ravi', marks: 42 },
  { name: 'Meena', marks: 95 },
  { name: 'Arun', marks: 67 },
];

console.log('Example 6: objects');

// just the names
const names = students.map((s) => s.name);
console.log(names); // ['Asha', 'Ravi', 'Meena', 'Arun']

// only students who passed
const passed = students.filter((s) => s.marks >= 50);
console.log(passed.length + ' students passed');

// find one student by name
const meena = students.find((s) => s.name === 'Meena');
console.log(meena); // { name: 'Meena', marks: 95 }

// total marks
const totalMarks = students.reduce((total, s) => total + s.marks, 0);
console.log('Average: ' + totalMarks / students.length);

// --- Example 7: chaining (one method after another) ---
// Names of students who passed, in capital letters.
const result = students
  .filter((s) => s.marks >= 50)
  .map((s) => s.name.toUpperCase());

console.log('Example 7: chaining');
console.log(result); // ['ASHA', 'MEENA', 'ARUN']

// CHEAT SHEET
// forEach -> do something      -> gives nothing back
// map     -> change each item  -> new list, same length
// filter  -> keep some items   -> new list, same or shorter
// find    -> first match       -> one item (or undefined)
// reduce  -> combine all       -> one value

// --- YOUR TURN ---
const prices = [120, 45, 300, 80, 15];
prices.forEach((p) => {
  console.log('Price: ' + p);
});
// 1. Use forEach to print each price like: 'Price: 120'
// 2. Use map to make a new list with 10% tax added (price * 1.1)
// 3. Use filter to keep only prices under 100
// 4. Use find to get the first price over 200
// 5. Use reduce to get the total of all prices
// 6. Bonus: using `students`, get the names of students who FAILED (marks < 50)
//arrow functions are a shorter way to write functions. They can be used as callbacks for array methods. The syntax is (parameters) => { code }. If there is only one parameter, the parentheses can be omitted. If the function body is a single expression, the curly braces and return statement can also be omitted.
// foreach is used to perform an action on each item in an array, but it does not return a new array. Map is used to create a new array by transforming each item in the original array. Filter is used to create a new array containing only the items that meet a certain condition. Find is used to return the first item that meets a certain condition. Reduce is used to combine all items in an array into a single value, based on a provided function.
//nums.map((n) => n * 2) creates a new array where each number is doubled. nums.filter((n) => n % 2 === 0) creates a new array containing only the even numbers. nums.find((n) => n > 3) returns the first number greater than 3. nums.reduce((total, n) => total + n, 0) calculates the sum of all numbers in the array.
//const doubled = nums.map((n) => n * 2); creates a new array called doubled where each number in nums is multiplied by 2. The original nums array remains unchanged.
// ===== SOLUTIONS =====
// (Solution 1, forEach, is already written above.)

// 2. map: add 10% tax to each price
const withTax = prices.map((p) => p * 1.1);
console.log('Solution 2: with tax');
console.log(withTax); // about [132, 49.5, 330, 88, 16.5]

// 3. filter: keep only prices under 100
const cheap = prices.filter((p) => p < 100);
console.log('Solution 3: under 100');
console.log(cheap); // [45, 80, 15]

// 4. find: first price over 200
const expensive = prices.find((p) => p > 200);
console.log('Solution 4: first over 200');
console.log(expensive); // 300

// 5. reduce: total of all prices (+ average)
const totalPrice = prices.reduce((total, p) => total + p, 0);
console.log('Solution 5: total and average');
console.log('Total: ' + totalPrice);                   // 560
console.log('Average: ' + totalPrice / prices.length); // 112

// 6. Bonus: names of students who FAILED (filter, then map)
const failed = students
  .filter((s) => s.marks < 50)
  .map((s) => s.name);
console.log('Solution 6: failed students');
console.log(failed); // ['Ravi']
