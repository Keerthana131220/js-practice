// LESSON 3: Loops (repeating code)
// Run with:  node 03-loops.js

// --- Without a loop: lots of repeated lines ---
// console.log(1);
// console.log(2);
// console.log(3);
// console.log(4);
// console.log(5);

// --- With a loop: the same result in 3 lines ---
console.log('Example 1: count 1 to 5');
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// --- Example 2: count backwards ---
console.log('Example 2: countdown');
for (let i = 5; i >= 1; i--) {
  console.log(i);
}
console.log('Go!');

// --- Example 3: loop + if together ---
console.log('Example 3: even numbers from 1 to 10');
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// --- Example 4: adding numbers up ---
console.log('Example 4: total of 1 to 5');
let total = 0;
for (let i = 1; i <= 5; i++) {
  total = total + i;
}
console.log('Total is', total);
// for loops are used to repeat code a certain number of times. The loop has three parts: initialization, condition, and increment/decrement. The code inside the loop will run as long as the condition is true.
//while loops are used to repeat code as long as a condition is true. The code inside the loop will run until the condition is false.
//do while loops are similar to while loops, but the code inside the loop will run at least once, even if the condition is false. The code inside the loop will run until the condition is false.
//++, -- are used to increment or decrement a variable by 1. i++ is the same as i = i + 1, and i-- is the same as i = i - 1.
// === is used to check if two values are equal and of the same type. == is used to check if two values are equal, but it does not check the type. It is recommended to use === instead of == to avoid unexpected results.
//types of loops: for, while, do while. For loops are used when the number of iterations is known. While loops are used when the number of iterations is not known. Do while loops are used when the code needs to run at least once, regardless of the condition.
//example for while loop: 
let j = 1;
while (j <= 5) {
  console.log(j);
  j++;
}
//example for do while loop:
let k = 1;
do {
  console.log(k);
  k++;
} while (k <= 5);

