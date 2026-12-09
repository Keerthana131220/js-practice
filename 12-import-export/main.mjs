// LESSON 12: import / export (sharing code between files)
// Run with:  node 12-import-export/main.mjs
//
// Why testers need this: every Playwright test file starts with
//     import { test, expect } from '@playwright/test';
// and real projects split code into many files: tests/, pages/, test-data/.
//
// This lesson uses 3 files in the 12-import-export/ folder:
//   helpers.mjs  -> exports small helper functions
//   users.mjs    -> exports test data
//   main.mjs     -> THIS file, imports and uses them
//
// Why .mjs? Your package.json says "type": "commonjs" (the old style), so Node
// needs the .mjs ending to allow import/export. Playwright handles this for you,
// so in Playwright you just use normal .js or .ts files.

// --- Example 1: importing NAMED exports (use { } and the exact names) ---
import { add, formatPrice, BASE_URL } from './helpers.mjs';

console.log('Example 1:');
console.log(add(2, 3));          // 5
console.log(formatPrice(450));   // ₹450.00
console.log(BASE_URL);           // https://www.saucedemo.com

// --- Example 2: importing a DEFAULT export (no { }, any name you like) ---
import makeUser from './users.mjs';

console.log('Example 2:');
console.log(makeUser('asha'));   // { username: 'asha', password: 'secret_sauce' }

// --- Example 3: default AND named from the same file ---
// (Imports can go anywhere at the top level, but usually they are all at the top.)
import createUser, { validUser, lockedUser } from './users.mjs';

console.log('Example 3:');
console.log(validUser.username);   // standard_user
console.log(lockedUser.username);  // locked_out_user
console.log(createUser('ravi', 'pass123')); // same function as makeUser, different name

// --- Example 4: renaming with `as` ---
import { add as sum } from './helpers.mjs';

console.log('Example 4:');
console.log(sum(10, 20)); // 30

// --- Example 5: import everything as one object ---
import * as helpers from './helpers.mjs';

console.log('Example 5:');
console.log(helpers.add(1, 1));        // 2
console.log(helpers.secretHelper);     // undefined  <- not exported, so not available

// --- Example 6: how this looks in a real Playwright project ---
// tests/login.spec.js
//
//   import { test, expect } from '@playwright/test';   // from a package (no ./)
//   import { LoginPage } from '../pages/LoginPage';     // from your own file
//   import { validUser } from '../test-data/users';     // test data
//
//   test('login works', async ({ page }) => {
//     const loginPage = new LoginPage(page);
//     await loginPage.login(validUser.username, validUser.password);
//   });
//
// Paths:
//   '@playwright/test'  -> a package you installed (in node_modules)
//   './file'            -> same folder
//   '../folder/file'    -> go UP one folder, then into another

// CHEAT SHEET
// export const x = ...           -> named export (many per file)
// export default ...             -> default export (one per file)
// import { x, y } from './f'     -> named: { } and exact names
// import anything from './f'     -> default: no { }, any name
// import def, { x } from './f'   -> both together
// import { x as y } from './f'   -> rename
// import * as all from './f'     -> everything as one object
//
// Old style you will see in some Node code (CommonJS):
// module.exports = { add };        <- export
// const { add } = require('./f');  <- import

// --- YOUR TURN ---
// 1. In helpers.mjs, add and export a function `isEven(n)`.
//    Import it here and print isEven(4).
// 2. In users.mjs, add and export `problemUser` with username 'problem_user'.
//    Import it here and print its username.
// 3. Import BASE_URL and print the full inventory URL:
//    'https://www.saucedemo.com/inventory.html' using a template literal.
//
// SOLUTIONS: see the bottom of this file. Solutions 1 and 2 are written as
// small local versions so this file runs before you edit the other files.

// ===== SOLUTIONS =====
console.log('Solution 1:');
// After adding to helpers.mjs:  export const isEven = (n) => n % 2 === 0;
// you would write:              import { isEven } from './helpers.mjs';
const isEven = (n) => n % 2 === 0;
console.log(isEven(4)); // true

console.log('Solution 2:');
// After adding to users.mjs:
//   export const problemUser = { username: 'problem_user', password: 'secret_sauce' };
// you would write:  import { problemUser } from './users.mjs';
const problemUser = createUser('problem_user');
console.log(problemUser.username); // problem_user

console.log('Solution 3:');
console.log(`${BASE_URL}/inventory.html`); // https://www.saucedemo.com/inventory.html
