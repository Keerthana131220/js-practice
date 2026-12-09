// LESSON 9: Strings (working with text)
// Run with:  node 09-strings.js
//
// Why testers need this: in Playwright you constantly check text on a page,
// build URLs, and compare messages like 'Welcome, Asha!'.

// --- Example 1: template literals (the BEST way to join text) ---
// Use backticks ` ` and put variables inside ${ }.
const user = 'Asha';
const count = 3;

const old = 'Hello ' + user + ', you have ' + count + ' messages'; // old way
const modern = `Hello ${user}, you have ${count} messages`;        // new way

console.log('Example 1:');
console.log(old);
console.log(modern); // same result, much easier to read

// Playwright-style: building a URL
const baseUrl = 'https://example.com';
const page = 'login';
console.log(`${baseUrl}/${page}`); // https://example.com/login

// --- Example 2: length ---
const password = 'secret123';

console.log('Example 2:');
console.log(password.length); // 9

// --- Example 3: changing case ---
const heading = 'Welcome Back';

console.log('Example 3:');
console.log(heading.toUpperCase()); // WELCOME BACK
console.log(heading.toLowerCase()); // welcome back

// Useful in tests: compare text without caring about capital letters
console.log(heading.toLowerCase() === 'welcome back'); // true

// --- Example 4: trim (remove extra spaces at start and end) ---
// Text from web pages often has hidden spaces around it.
const pageText = '   Login successful   ';

console.log('Example 4:');
console.log(`[${pageText}]`);        // [   Login successful   ]
console.log(`[${pageText.trim()}]`); // [Login successful]

// --- Example 5: includes, startsWith, endsWith (true / false questions) ---
const message = 'Error: invalid password';
const url = 'https://example.com/dashboard';

console.log('Example 5:');
console.log(message.includes('invalid'));   // true
console.log(message.startsWith('Error'));   // true
console.log(url.endsWith('/dashboard'));    // true
console.log(url.includes('login'));         // false

// --- Example 6: slice (cut out a piece) ---
// Positions start at 0.   H=0 e=1 l=2 l=3 o=4
const word = 'Hello World';

console.log('Example 6:');
console.log(word.slice(0, 5)); // Hello   (from 0, up to but NOT including 5)
console.log(word.slice(6));    // World   (from 6 to the end)
console.log(word[0]);          // H       (one letter)

// --- Example 7: split (text -> array) and join (array -> text) ---
const csv = 'apple,banana,mango';
const fruits = csv.split(','); // cut at every comma

console.log('Example 7:');
console.log(fruits);            // ['apple', 'banana', 'mango']
console.log(fruits.join(' | ')); // apple | banana | mango

// Playwright-style: get a number out of text like 'Items: 5'
const cartText = 'Items: 5';
const itemCount = Number(cartText.split(': ')[1]);
console.log(itemCount + 1); // 6  (Number() turned '5' into 5)

// --- Example 8: replace ---
const greeting = 'Hello NAME, welcome!';

console.log('Example 8:');
console.log(greeting.replace('NAME', 'Ravi')); // Hello Ravi, welcome!

// --- Example 9: putting it together (a mini "test check") ---
function checkMessage(actual, expected) {
  if (actual.trim().toLowerCase() === expected.toLowerCase()) {
    return `PASS: got "${actual.trim()}"`;
  }
  return `FAIL: expected "${expected}" but got "${actual.trim()}"`;
}

console.log('Example 9:');
console.log(checkMessage('  Login Successful ', 'login successful')); // PASS
console.log(checkMessage('Wrong password', 'login successful'));      // FAIL

// CHEAT SHEET
// `Hi ${name}`        -> join text and variables
// .length             -> how many characters
// .toUpperCase()      -> CAPITALS          .toLowerCase() -> small letters
// .trim()             -> remove spaces at both ends
// .includes('x')      -> true/false        .startsWith / .endsWith too
// .slice(start, end)  -> cut a piece
// .split(',')         -> text to array     .join(',') -> array to text
// .replace('a', 'b')  -> swap text
// Number('5')         -> turn text into a number

// --- YOUR TURN ---
// 1. Make `firstName` and `lastName`, and print 'Full name: Asha Kumar'
//    using a template literal.
// 2. Given const email = 'asha@test.com', check if it includes '@' (print true/false).
// 3. Get just the username part ('asha') from the email using split.
// 4. Given const title = '  Dashboard - MyApp  ', trim it and check
//    if it starts with 'Dashboard'.
// 5. Given const price = 'Total: 450', get the number 450 and add 50 to it.
// 6. Write a function isValidPassword(pw) that returns true if pw has
//    8 or more characters, otherwise false.

// ===== SOLUTIONS =====

// 1. Full name with a template literal
const firstName = 'Asha';
const lastName = 'Kumar';
console.log('Solution 1:');
console.log(`Full name: ${firstName} ${lastName}`); // Full name: Asha Kumar

// 2. Does the email include '@'?
const email = 'asha@test.com';
console.log('Solution 2:');
console.log(email.includes('@')); // true

// 3. Username part of the email
// split('@') gives ['asha', 'test.com'], and [0] takes the first part
const username = email.split('@')[0];
console.log('Solution 3:');
console.log(username); // asha

// 4. Trim the title and check how it starts
const title = '  Dashboard - MyApp  ';
console.log('Solution 4:');
console.log(title.trim().startsWith('Dashboard')); // true

// 5. Get the number out of 'Total: 450' and add 50
const price = 'Total: 450';
const amount = Number(price.split(': ')[1]); // '450' -> 450
console.log('Solution 5:');
console.log(amount + 50); // 500
// Without Number() you would get '45050' (text joined, not added!)

// 6. Password length check
// pw.length >= 8 already answers true/false, so return it directly
const isValidPassword = (pw) => pw.length >= 8;
console.log('Solution 6:');
console.log(isValidPassword('secret123')); // true  (9 characters)
console.log(isValidPassword('abc'));       // false (3 characters)
