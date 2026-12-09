// LESSON 6: Objects (grouping related information)
// Run with:  node 06-objects.js

// An array is a list:      ['Asha', 30, 'Chennai']   <- which one is the age?
// An object gives each value a NAME (called a "key"), so it's clear.

// --- Example 1: making an object ---
const person = {
  name: 'Asha',
  age: 30,
  city: 'Chennai',
};

console.log('Example 1:');
console.log(person);

// --- Example 2: reading a value with a dot ---
console.log('Example 2:');
console.log(person.name); // Asha
console.log(person.age);  // 30

// --- Example 3: changing and adding values ---
person.age = 31;          // change an existing value
person.job = 'teacher';   // add a brand new key

console.log('Example 3:');
console.log(person);

// --- Example 4: an array of objects (very common in real code) ---
const students = [
  { name: 'Asha', marks: 85 },
  { name: 'Ravi', marks: 42 },
  { name: 'Meena', marks: 67 },
];

console.log('Example 4:');
for (const student of students) {
  console.log(student.name + ' scored ' + student.marks);
}

// --- Example 5: putting it all together (object + function + if) ---
function result(student) {
  if (student.marks >= 50) {
    return student.name + ' passed';
  } else {
    return student.name + ' failed';
  }
}

console.log('Example 5:');
for (const student of students) {
  console.log(result(student));
}

// --- YOUR TURN ---
// 1. Make an object called `book` with keys: title, author, pages.
// 2. Print just the title.
// 3. Change pages to a new number and print the whole book.
// 4. Write a function isLong(book) that returns 'long' if pages > 300,
//    otherwise 'short'. Call it and print the answer.

// ===== SOLUTIONS =====

// 1. Make an object
const book = {
  title: 'Wings of Fire',
  author: 'A. P. J. Abdul Kalam',
  pages: 180,
};

console.log('Solution 1 & 2:');
// 2. Print just the title
console.log(book.title);

// 3. Change pages and print the whole book
book.pages = 350;
console.log('Solution 3:');
console.log(book);

// 4. Function that uses the object
function isLong(book) {
  if (book.pages > 300) {
    return 'long';
  }
  return 'short';
}

console.log('Solution 4:');
console.log(isLong(book));                    // long  (350 pages)
console.log(isLong({ title: 'Poems', pages: 90 })); // short
//objects are used to group related information together. They consist of key-value pairs, where each key is a string (or symbol) and each value can be any data type, including other objects or arrays. Objects are useful for representing real-world entities and their properties. You can access and modify the values in an object using dot notation or bracket notation. Objects can also be passed to functions as arguments, allowing you to work with complex data structures in a modular way.
//entities: objects, key-value pairs, properties, methods, dot notation, bracket notation, passing objects to functions, modular code.
//objects can be nested, meaning an object can contain other objects or arrays as values. This allows for the creation of complex data structures that can represent hierarchical relationships. When working with objects, it's important to understand how to iterate over their properties using loops or built-in methods like Object.keys(), Object.values(), and Object.entries(). Additionally, you can use destructuring to extract values from objects into individual variables, making your code cleaner and more readable.
//important object points: objects are mutable, meaning you can change their properties after creation. You can also use the spread operator (...) to create shallow copies of objects or merge multiple objects together. When comparing objects, remember that they are reference types, so two different objects with the same properties are not considered equal. Use JSON.stringify() for deep comparison if needed.
//variable defined inside the function called local variable and variable defined outside the function called global variable. Local variables are only accessible within the function they are defined in, while global variables can be accessed from anywhere in the code. It's generally a good practice to minimize the use of global variables to avoid potential conflicts and maintain cleaner code.
//entities defination: local variable, global variable, scope, function scope, block scope, variable shadowing, closures, encapsulation, modularity, maintainability.
//data types: primitive (string, number, boolean, null, undefined, symbol) and reference (object, array, function). Primitive data types are immutable and compared by value, while reference data types are mutable and compared by reference. Understanding the differences between these data types is crucial for effective programming and avoiding unexpected behavior in your code.