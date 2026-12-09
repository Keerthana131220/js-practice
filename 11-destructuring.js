// LESSON 11: Destructuring and spread (unpacking objects and arrays)
// Run with:  node 11-destructuring.js
//
// Why testers need this: every Playwright test starts like this:
//     test('login', async ({ page }) => { ... })
// That { page } is DESTRUCTURING. By the end of this lesson you'll know what it means.

// --- Example 1: the old way vs destructuring (objects) ---
const user = { name: 'Asha', role: 'admin', age: 30 };

// old way: one line per value
const name1 = user.name;
const role1 = user.role;

// destructuring: pull out the keys you want in ONE line
const { name, role } = user;

console.log('Example 1:');
console.log(name1, role1); // Asha admin
console.log(name, role);   // Asha admin  (same result)
// The variable names MUST match the key names for objects.

// --- Example 2: renaming and default values ---
const settings = { browser: 'chromium' };

// rename:  key: newName
const { browser: myBrowser } = settings;

// default: used when the key is missing
const { timeout = 5000 } = settings;

console.log('Example 2:');
console.log(myBrowser); // chromium
console.log(timeout);   // 5000  (settings has no timeout, so the default is used)

// --- Example 3: destructuring arrays (by POSITION, not name) ---
const colors = ['red', 'green', 'blue'];

const [first, second] = colors;   // arrays use [ ]
const [, , third] = colors;       // skip items with empty commas

console.log('Example 3:');
console.log(first, second); // red green
console.log(third);         // blue

// Useful with split (from the strings lesson):
const [username, domain] = 'asha@test.com'.split('@');
console.log(username, domain); // asha test.com

// --- Example 4: destructuring in function parameters ⭐ ---
// This is EXACTLY what Playwright does.

// without destructuring:
function greet1(person) {
  return `Hi ${person.name}, you are ${person.role}`;
}

// with destructuring: take the keys out right in the ( )
function greet2({ name, role }) {
  return `Hi ${name}, you are ${role}`;
}

console.log('Example 4:');
console.log(greet1(user)); // Hi Asha, you are admin
console.log(greet2(user)); // Hi Asha, you are admin

// --- Example 5: how Playwright's `test` works (fake version) ---
// Playwright prepares an object full of tools ("fixtures") and passes it
// to your test function. You destructure only the ones you need.
function test(title, testFunction) {
  const fixtures = {
    page: 'I am the page',
    browser: 'I am the browser',
    request: 'I am the API tool',
  };
  console.log(`Running: ${title}`);
  testFunction(fixtures);   // Playwright passes the whole object
}

console.log('Example 5:');
test('login test', ({ page }) => {
  console.log('  got ' + page);    // only `page` is taken out
});
test('api test', ({ request }) => {
  console.log('  got ' + request); // only `request` is taken out
});

// --- Example 6: spread ... (copy and merge) ---
const nums = [1, 2, 3];
const moreNums = [...nums, 4, 5];       // copy all of nums, then add more

const baseUser = { name: 'Asha', role: 'viewer' };
const adminUser = { ...baseUser, role: 'admin' }; // copy, then overwrite role

console.log('Example 6:');
console.log(moreNums);  // [1, 2, 3, 4, 5]
console.log(adminUser); // { name: 'Asha', role: 'admin' }
console.log(baseUser);  // { name: 'Asha', role: 'viewer' }  <- original unchanged

// Testing use: make test-data variations from one base user
const lockedUser = { ...baseUser, name: 'locked_out_user' };
console.log(lockedUser); // { name: 'locked_out_user', role: 'viewer' }

// --- Example 7: rest ... (collect "the rest") ---
// Same three dots, but on the LEFT side it COLLECTS instead of spreading.
const [winner, ...others] = ['Asha', 'Ravi', 'Meena'];
const { role: userRole, ...details } = user;

console.log('Example 7:');
console.log(winner);  // Asha
console.log(others);  // ['Ravi', 'Meena']
console.log(details); // { name: 'Asha', age: 30 }

// --- Example 8: destructuring in a loop ---
const students = [
  { name: 'Asha', marks: 85 },
  { name: 'Ravi', marks: 42 },
];

console.log('Example 8:');
for (const { name, marks } of students) {
  console.log(`${name}: ${marks}`);
}
// works in array methods too:
console.log(students.map(({ name }) => name)); // ['Asha', 'Ravi']

// CHEAT SHEET
// const { a, b } = obj         -> take keys out of an object (names must match)
// const { a: x } = obj         -> rename a to x
// const { a = 5 } = obj        -> default if a is missing
// const [x, y] = arr           -> take items out of an array (by position)
// function f({ a, b }) {}      -> destructure in parameters  <- Playwright!
// [...arr, 4]   { ...obj }     -> spread: copy / merge
// const [x, ...rest] = arr     -> rest: collect the remaining items

// --- YOUR TURN ---
// 1. From const book = { title: 'Wings of Fire', pages: 180 },
//    destructure title and pages and print them.
// 2. From const scores = [90, 75, 60], destructure the first two scores.
// 3. Write a function showUser({ name, age }) that returns 'Asha is 30'.
// 4. Using the fake `test` above, write a test that destructures `browser`
//    and prints it.
// 5. Make a copy of baseUser with role 'tester' using spread.
// 6. From const config = { headless: true }, destructure headless and
//    retries with a default of 2.

// ===== SOLUTIONS =====

// 1
const book = { title: 'Wings of Fire', pages: 180 };
const { title, pages } = book;
console.log('Solution 1:');
console.log(title, pages); // Wings of Fire 180

// 2
const scores = [90, 75, 60];
const [score1, score2] = scores;
console.log('Solution 2:');
console.log(score1, score2); // 90 75

// 3
function showUser({ name, age }) {
  return `${name} is ${age}`;
}
console.log('Solution 3:');
console.log(showUser(user)); // Asha is 30

// 4
console.log('Solution 4:');
test('browser test', ({ browser }) => {
  console.log('  got ' + browser);
});

// 5
const testerUser = { ...baseUser, role: 'tester' };
console.log('Solution 5:');
console.log(testerUser); // { name: 'Asha', role: 'tester' }

// 6
const config = { headless: true };
const { headless, retries = 2 } = config;
console.log('Solution 6:');
console.log(headless, retries); // true 2
