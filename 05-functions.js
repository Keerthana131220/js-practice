// LESSON 5: Functions (reusable code)
// Run with:  node 05-functions.js

// --- Example 1: a simple function ---
// Step 1: MAKE the function (nothing runs yet)
function sayHello() {
  console.log('Hello!');
}

// Step 2: CALL (use) the function
console.log('Example 1:');
sayHello();
sayHello();

// --- Example 2: giving the function some input ---
function greet(name) {
  console.log('Hello ' + name);
}

console.log('Example 2:');
greet('Keerthana');
greet('Asha');

// --- Example 3: getting an answer back with return ---
function add(a, b) {
  return a + b;
}

console.log('Example 3:');
const result = add(2, 3);
console.log(result);       // 5
console.log(add(10, 20));  // 30

// --- Example 4: using what you learned before (if + function) ---
function checkAge(age) {
  if (age >= 18) {
    return 'adult';
  } else {
    return 'child';
  }
}

console.log('Example 4:');
console.log(checkAge(25)); // adult
console.log(checkAge(10)); // child
//functions are used to group code together and make it reusable. A function can take input (parameters) and return an output (return value). Functions can be called multiple times with different inputs to perform the same operation.
//if statements can be used inside functions to make decisions based on the input. The return statement is used to send a value back to the caller of the function.
//if else statements can be used to check conditions and execute different code based on the result. The condition is evaluated, and if it is true, the code inside the if block is executed; otherwise, the code inside the else block is executed.
//else if statements can be used to check multiple conditions in order. The first condition that is true will have its code executed, and the rest will be skipped. If none of the conditions are true, the code inside the else block will be executed.
// returning a value from a function allows the caller to use that value in their own code. The return statement ends the function execution and sends the value back to the caller. If no return statement is used, the function will return undefined by default.
//methods are functions that are associated with objects. They can be called using dot notation, and they can access the properties of the object they belong to. Methods can also take parameters and return values, just like regular functions.
//types of functions: regular functions (declared with the function keyword), function expressions (functions stored in variables), arrow functions (shorter syntax for writing functions), and methods (functions associated with objects).
//important points: functions help organize code, make it reusable, and improve readability. They can take input, perform operations, and return output. Functions can be called multiple times with different inputs to achieve the same result.
// --- Example 5: function expression (a function stored in a variable) ---
const multiply = function (a, b) {
  return a * b;
};

console.log('Example 5:');
console.log(multiply(4, 5)); // 20

// --- Example 6: arrow functions (the short, modern way) ---
// These three do the SAME thing:
function double1(n) {
  return n * 2;
}
const double2 = (n) => {
  return n * 2;
};
const double3 = (n) => n * 2;   // one line: no { } and no `return` needed

console.log('Example 6:');
console.log(double1(3)); // 6
console.log(double2(3)); // 6
console.log(double3(3)); // 6   