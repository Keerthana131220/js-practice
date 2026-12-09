// LESSON 4: Arrays (lists)
// Run with:  node 04-arrays.js

// --- Example 1: making a list ---
const fruits = ['apple', 'banana', 'mango'];
console.log('Example 1:', fruits);

// --- Example 2: getting one item (counting starts at 0!) ---
console.log('Example 2:');
console.log(fruits[0]); // apple
console.log(fruits[1]); // banana
console.log(fruits[2]); // mango

// --- Example 3: how many items? ---
console.log('Example 3: length is', fruits.length);

// --- Example 4: adding an item to the end ---
fruits.push('orange');
console.log('Example 4:', fruits);

// --- Example 5: loop through every item ---
console.log('Example 5:');
for (let i = 0; i < fruits.length; i++) {
  console.log('I like', fruits[i]);
}
//arrays are used to store multiple values in a single variable. The values can be of any type, including numbers, strings, objects, and even other arrays. Arrays are zero-indexed, meaning the first item is at index 0. You can access items in an array using their index, and you can find out how many items are in an array using the length property. You can add items to the end of an array using the push() method. You can loop through an array using a for loop or other looping methods like forEach().
//types of arrays: single-dimensional (a list of items), multi-dimensional (an array of arrays), associative (an object with key-value pairs).
//important array methods: push() to add an item to the end, pop() to remove the last item, shift() to remove the first item, unshift() to add an item to the beginning, splice() to add/remove items at a specific index, slice() to create a new array from a portion of an existing array, indexOf() to find the index of an item, includes() to check if an item exists in the array, join() to create a string from the array items, split() to create an array from a string.
//important array properties: length to get the number of items in the array, and isArray() to check if a variable is an array.
//important array iteration methods: forEach() to execute a function for each item, map() to create a new array by transforming each item, filter() to create a new array with items that pass a test, reduce() to reduce the array to a single value, find() to get the first item that passes a test, some() to check if at least one item passes a test, every() to check if all items pass a test.
//important points: arrays are mutable, meaning you can change their contents. You can also use the spread operator (...) to copy or combine arrays. 