# My JavaScript Notes (Road to Playwright Testing)

> Open this file and press **Ctrl + Shift + V** to read it formatted.

## Contents
- [0. How I work (running files)](#0-how-i-work-running-files)
- [📍 My Plan](#-my-plan)
- **Part A, done:** [1. Variables](#1-variables-and-types) · [2. Conditions](#2-conditions-if--else) · [3. Loops](#3-loops) · [4. Arrays](#4-arrays-lists) · [5. Functions](#5-functions) · [6. Objects](#6-objects) · [7. More functions](#7-more-functions) · [8. Array methods](#8-array-methods) · [9. Strings](#9-strings)
- **Part B, done (JS for Playwright):** [10. async/await](#10-async--await-) · [11. Destructuring](#11-destructuring-and-spread) · [12. import/export](#12-import--export-modules) · [13. Classes](#13-classes) · [14. try/catch](#14-try--catch-error-handling)
- **Part C, Playwright:** [15. Setup](#15-playwright-setup-and-commands) · [16. First test](#16-first-test) · [17. Locators](#17-locators-finding-elements) · [18. Actions](#18-actions) · [19. Assertions](#19-assertions-expect) · [20. Hooks](#20-hooks) · [21. POM](#21-page-object-model-pom) · [22. Fixtures](#22-fixtures) · [23. Test data](#23-test-data) · [24. Week 4 topics](#24-week-4-topics-api-reports-ci-typescript)
- [🎤 Interview Q&A](#-interview-qa) · [🧠 Common mistakes](#-common-mistakes-ive-made) · [🗺️ Full developer roadmap (later)](#️-full-developer-roadmap-later)

---

## 0. How I work (running files)

| Task | How |
|---|---|
| Open the terminal | **Ctrl + `** (the key below Esc) |
| Go to my folder | `cd c:\Users\Keerthana\js-practice` |
| Run a file | `node filename.js` |
| Save before running | **Ctrl + S** (a white dot ● on the tab means unsaved) |
| See notes formatted | **Ctrl + Shift + V** |

**Where to write exercise code:** at the **bottom** of the file, **after** the variables it uses.
JavaScript runs top to bottom, so a variable must be created before you use it.

---

## 📍 My Plan

**Goal:** become a Playwright automation tester. The full developer path (React, Node) can come later.

### 🚀 Sprint: Fri 4 – Sun 6 Dec (about 5–6 hours a day)
| Day | Topics | Done when I can... |
|---|---|---|
| **Fri** ✅ | async/await → destructuring → import/export → classes → try/catch | explain why every Playwright line has `await` |
| **Sat/Sun** ✅ | Install Playwright → first test → locators → actions → assertions | write a login test that passes and one that fails on purpose |
| **Mon 7** 📖 | **Revision day**: everything so far (checklist below) | answer the ⭐ interview questions without looking |
| **Next** | hooks → Page Object Model → fixtures → test data (about 5–6 hours) | build a small test project with a `LoginPage` class and 5+ tests |

### 📖 Revision checklist (Mon 7 Dec)
| Block | Revise | How | Time |
|---|---|---|---|
| 1 | JS basics (Lessons 1–9) | Read notes sections 1–9, then run each file and predict the output **before** pressing Enter | 1.5 h |
| 2 | JS for Playwright (10–14) | Re-run `10-async.js`, `11-destructuring.js`, `12-import-export/main.mjs`, `13-classes.js`, `14-try-catch.js`. Re-type one example from each without looking | 1.5 h |
| 3 | Playwright (lessons 1–2) | Run `npm run ui` and click through each test. Do the `02-my-practice.spec.js` exercises | 1 h |
| 4 | Interview Q&A | Cover the answers and say them out loud, starting with the ⭐ ones. Mark any you couldn't answer | 1 h |

Practice site for Sat/Sun: https://www.saucedemo.com (user `standard_user`, password `secret_sauce`)

### Stage 1: JavaScript basics ✅
| # | Lesson | File | Status |
|---|---|---|---|
| 1 | Variables and types | [01-hello.js](01-hello.js), [01-type.js](01-type.js) | ✅ |
| 2 | Conditions (`if`/`else`) | [02-conditions.js](02-conditions.js) | ✅ |
| 3 | Loops | [03-loops.js](03-loops.js) | ✅ |
| 4 | Arrays | [04-arrays.js](04-arrays.js) | ✅ |
| 5 | Functions | [05-functions.js](05-functions.js) | ✅ |
| 6 | Objects | [06-objects.js](06-objects.js) | ✅ |
| 7 | More functions (arrow, default, scope) | [07-functions2.js](07-functions2.js) | ✅ |
| 8 | Array methods | [08-array-methods.js](08-array-methods.js) | ✅ |
| 9 | Strings | [09-strings.js](09-strings.js) | ✅ |

### Stage 2: JavaScript needed for Playwright (Fri)
| # | Topic | Why Playwright needs it | Status |
|---|---|---|---|
| 10 | **async / await** ⭐ ([10-async.js](10-async.js)) | Every Playwright line uses `await` | ✅ |
| 11 | Destructuring ([11-destructuring.js](11-destructuring.js)) | `async ({ page }) => {...}` | ✅ |
| 12 | import / export ([12-import-export/main.mjs](12-import-export/main.mjs)) | `import { test, expect } from '@playwright/test'` | ✅ |
| 13 | Classes ([13-classes.js](13-classes.js)) | Page Object Model | ✅ |
| 14 | try / catch ([14-try-catch.js](14-try-catch.js)) | handling errors | ✅ |

### Stage 3: Playwright basics (Sat)
📁 Playwright project: `c:\Users\Keerthana\playwright-practice` (open it in VS Code with File → Open Folder)
- [x] Install Playwright, run the example tests, open the report
- [x] First real tests: `tests/01-first-test.spec.js` (login, wrong password, locked user)
- [x] HTML and CSS selectors, locators, actions and assertions: `tests/02-locators-actions.spec.js`

### Stage 4: Playwright in real projects (Sun)
- [ ] Hooks
- [ ] Page Object Model
- [ ] Fixtures
- [ ] Test data

### Week 4 (after the sprint)
- [ ] API testing
- [ ] Screenshots, videos, traces, reports
- [ ] Multiple browsers and the config file
- [ ] CI with GitHub Actions
- [ ] Basic TypeScript
- [ ] Portfolio project: a full test framework on GitHub

### Not needed for Playwright right now (skip)
React, Node/Express backend, databases, DOM manipulation, prototypes, the event loop, mobile.
These are in the [full developer roadmap](#️-full-developer-roadmap-later) for later.

---

# PART A: JavaScript basics (done ✅)

## 1. Variables and types

```js
let age = 30;          // let   = can change later
age = age + 1;
const name = 'Asha';   // const = never changes (use by default)

console.log('Hello ' + name);   // console.log prints to the terminal
console.log(typeof name);       // 'string'  (typeof tells the type)
```

| Type | Example | `typeof` |
|---|---|---|
| String (text) | `'hello'` | `'string'` |
| Number | `42`, `3.5` | `'number'` |
| Boolean | `true`, `false` | `'boolean'` |
| Undefined | (no value given yet) | `'undefined'` |

**Watch out: `+` with text joins, it doesn't add**
```js
'5' + 3          // '53'  (text joined)
'5' * 3          // 15    (* converts the text to a number)
Number('5') + 3  // 8
```

---

## 2. Conditions (`if` / `else`)

```js
if (marks >= 90) {
  console.log('A');
} else if (marks >= 50) {
  console.log('Pass');
} else {
  console.log('Fail');
}
```
JavaScript checks from **top to bottom** and stops at the **first true** one.

| Operator | Meaning |
|---|---|
| `>` `<` `>=` `<=` | greater than, less than, and so on |
| `===` | equal (**always use this one**) |
| `!==` | not equal |
| `&&` | AND: both must be true |
| `\|\|` | OR: at least one is true |
| `!` | NOT: flips true and false |

- `=` **puts** a value in: `let x = 5`
- `===` **asks** whether two things are equal: `x === 5`
- `'5' === 5` is `false` (text vs number). `'5' == 5` is `true`, which is confusing, so avoid `==`.
- `%` gives the **remainder**: `7 % 2` is `1`, `8 % 2` is `0`, so `n % 2 === 0` means n is even.

More detail and a self-test: [notes-comparison.md](notes-comparison.md)

---

## 3. Loops

**`for`: when you know how many times**
```js
for (let i = 1; i <= 5; i++) {   // start; keep going while; after each round
  console.log(i);
}
```

**`while`: repeat as long as something is true**
```js
let money = 10;
while (money > 0) {
  money = money - 4;   // must change, or the loop runs forever!
}
```

**`do...while`: always runs at least once** (it checks at the end)
```js
do {
  console.log('runs once');
} while (false);
```

**`for...of`: each item in an array**
```js
for (const fruit of ['apple', 'mango']) { console.log(fruit); }
```

**`for...in`: each key in an object**
```js
const person = { name: 'Asha', age: 30 };
for (const key in person) { console.log(key + ': ' + person[key]); }
```

| Situation | Use |
|---|---|
| Counting a fixed number of times | `for` |
| Repeating until something changes | `while` |
| Must run at least once | `do...while` |
| Each item in an **array** | `for...of` (or `forEach`) |
| Each key in an **object** | `for...in` |

**Memory trick:** **of** is for **lists**, **in** is for **keys**.

**Adding up with a loop**
```js
let total = 0;
for (let i = 1; i <= 5; i++) { total = total + i; }   // 15
```

---

## 4. Arrays (lists)

```js
const fruits = ['apple', 'banana', 'mango'];
fruits[0]            // 'apple'  (counting starts at 0!)
fruits.length        // 3
fruits.push('kiwi')  // add to the end

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
```

---

## 5. Functions

```js
function add(a, b) {   // a, b are parameters (inputs)
  return a + b;        // return gives the answer back
}
add(2, 3);             // 5  (calling the function)
```
- Making a function **doesn't run it**. **Calling** it does.
- `console.log` only **prints**. `return` **gives back** a value you can store and use.
- A function can contain `if`, loops, and calls to other functions.

---

## 6. Objects

```js
const person = { name: 'Asha', age: 30 };  // key: value
person.name              // 'Asha'
person.age = 31;         // change a value
person.city = 'Chennai'; // add a new key
```

An array of objects is very common, and it's how test data often looks:
```js
const students = [
  { name: 'Asha', marks: 85 },
  { name: 'Ravi', marks: 42 },
];
for (const s of students) {
  console.log(s.name + ' scored ' + s.marks);
}
```

A function that takes an object:
```js
function isLong(book) {
  if (book.pages > 300) {
    return 'long';
  }
  return 'short';
}
```

---

## 7. More functions

**Default values**
```js
function power(base, exponent = 2) { return base ** exponent; }  // ** means "to the power of"
power(3);      // 9   (exponent defaults to 2)
power(2, 5);   // 32
```

**One function calling another**
```js
function square(n) { return n * n; }
function sumOfSquares(a, b) { return square(a) + square(b); }  // 13 for (2, 3)
```

**Early return** (no `else` needed)
```js
function grade(marks) {
  if (marks >= 90) return 'A';
  if (marks >= 75) return 'B';
  if (marks >= 50) return 'C';
  return 'Fail';
}
```
- `return` **stops** the function immediately.
- Check from the **highest** value down. If `>= 50` came first, 95 would get 'C'.

**Three ways to write the same function**
```js
function double(n) { return n * 2; }           // declaration
const double = function (n) { return n * 2; }; // expression
const double = (n) => n * 2;                    // arrow ⭐ (Playwright uses these everywhere)
```
- For a one-line arrow function, drop the `{ }` and `return`.
- When the answer is already true/false, return it directly: `const isEven = (n) => n % 2 === 0;`

**Scope:** variables made **inside** a function can't be seen outside it. Variables made outside can be seen inside.

**Callback:** a function you pass **into** another function, which calls it for you.
```js
function doTwice(action) { action(); action(); }
doTwice(() => console.log('Hi'));
```

---

## 8. Array methods

Array methods are **ready-made loops**. You give them a callback, and they run it on every item.
```js
nums.map((n) => n * 2)
//        ↑      ↑
//   one item   what to do with it
```

| Method | Does | Gives back | `[1,2,3,4,5]` example |
|---|---|---|---|
| `forEach` | does something with each item | **nothing** (`undefined`) | `nums.forEach(n => console.log(n))` |
| `map` | **changes** each item | new list, same length | `nums.map(n => n * 2)` gives `[2,4,6,8,10]` |
| `filter` | **keeps** some items | new list, same length or shorter | `nums.filter(n => n % 2 === 0)` gives `[2,4]` |
| `find` | gets the **first** match, then stops | one item or `undefined` | `nums.find(n => n > 3)` gives `4` |
| `reduce` | **combines** everything | one value | `nums.reduce((t, n) => t + n, 0)` gives `15` |

- `map` and `filter` **don't change** the original list.
- `forEach` is the same as a `for...of` loop. Use `map` when you need a new list back.

**How `reduce` works** (`0` is the starting total)
| Round | total | n | total + n |
|---|---|---|---|
| 1 | 0 | 1 | 1 |
| 2 | 1 | 2 | 3 |
| 3 | 3 | 3 | 6 |
| 4 | 6 | 4 | 10 |
| 5 | 10 | 5 | **15** |

**Average** = sum ÷ count
```js
const total = prices.reduce((t, p) => t + p, 0);   // plain numbers: t + p
const avg = total / prices.length;
const totalMarks = students.reduce((t, s) => t + s.marks, 0); // objects: t + s.marks
```

**Chaining** (the output of one method goes into the next)
```js
students
  .filter((s) => s.marks < 50)   // keep the students who failed
  .map((s) => s.name);           // then take just their names, giving ['Ravi']
```

**Decimal quirk:** `45 * 1.1` gives `49.50000000000001`, because computers store decimals imprecisely.
Fix it with `(45 * 1.1).toFixed(2)`, which gives `'49.50'`.

---

## 9. Strings

| Code | Result | Use in testing |
|---|---|---|
| `` `Hi ${name}` `` | join text and variables (backticks!) | build URLs and expected messages |
| `.length` | number of characters | password rules |
| `.toUpperCase()` / `.toLowerCase()` | change case | compare text without caring about capitals |
| `.trim()` | remove spaces at both ends | page text often has extra spaces |
| `.includes('x')` | true/false | "does the message contain 'Error'?" |
| `.startsWith()` / `.endsWith()` | true/false | check URLs |
| `.slice(0, 5)` | cut a piece (end not included) | |
| `str[0]` | one character | |
| `.split(',')` | text to array | get `5` out of `'Items: 5'` |
| `.join(', ')` | array to text | |
| `.replace('a', 'b')` | swap text | |
| `Number('5')` | text to number | **always convert before doing maths** |

```js
const count = Number('Items: 5'.split(': ')[1]);  // 5
const user = 'asha@test.com'.split('@')[0];       // 'asha'
const ok = '  Dashboard  '.trim().startsWith('Dashboard'); // true
```

---

# PART B: JavaScript for Playwright (done ✅)

## 10. async / await ⭐

**The problem:** some things take time, like loading a page, clicking a button, or fetching data. JavaScript doesn't wait for them on its own.

**A Promise** means "I'll give you the answer later."
**`await`** means "wait here until the answer arrives."
**`async`** marks a function that is allowed to use `await`.

```js
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function run() {
  console.log('Opening page...');
  await wait(1000);            // waits 1 second
  console.log('Page loaded!');
}
run();
```

**In Playwright, almost every line is awaited:**
```js
await page.goto('https://www.saucedemo.com');
await page.fill('#user-name', 'standard_user');
await page.click('#login-button');
```

| Rule | Why |
|---|---|
| `await` only works inside an `async` function | otherwise you get a syntax error |
| **Forgetting `await` is the #1 Playwright bug** | the test moves on before the page is ready, and fails randomly |
| `setTimeout(fn, ms)` | runs `fn` later, after `ms` milliseconds |

---

## 11. Destructuring (and spread)

Pull values **out** of objects or arrays into variables.

```js
const user = { name: 'Asha', role: 'admin' };
const { name, role } = user;        // same as: const name = user.name; ...

const [first, second] = ['red', 'green'];   // arrays use [ ] and go by position
```

**In function parameters** (this is exactly what Playwright does):
```js
function greet({ name }) { return `Hi ${name}`; }
greet({ name: 'Asha', age: 30 });   // 'Hi Asha'

test('login', async ({ page }) => { ... });   // Playwright passes an object, and we take out `page`
```

**Spread `...`** copies or merges:
```js
const nums2 = [...nums, 6];                    // copy the array and add 6
const admin = { ...user, role: 'superadmin' }; // copy the object and change one key
```

---

## 12. import / export (modules)

Split code across files.

```js
// math.js
export function add(a, b) { return a + b; }   // named export
export default class LoginPage { }            // default export (one per file)

// test.js
import { add } from './math.js';              // named, so use { }
import LoginPage from './math.js';            // default, so no { }
```

In Playwright:
```js
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
```

Plain Node also has an older style (`require`), which you'll see in some projects:
```js
const { add } = require('./math');    // and in math.js: module.exports = { add };
```

---

## 13. Classes

A class is a **template** for making objects that have both data and functions.

```js
class LoginPage {
  constructor(page) {          // runs when you use `new`
    this.page = page;          // `this` = the object being made
    this.username = '#user-name';
  }

  async login(user, pass) {    // a method (a function inside the class)
    await this.page.fill(this.username, user);
    await this.page.fill('#password', pass);
    await this.page.click('#login-button');
  }
}

const loginPage = new LoginPage(page);   // make an object from the template
await loginPage.login('standard_user', 'secret_sauce');
```
This is the **Page Object Model**: one class per page of the website.

---

## 14. try / catch (error handling)

```js
try {
  // code that might fail
  const data = JSON.parse('not json');
} catch (error) {
  console.log('Something went wrong: ' + error.message);   // the program does NOT crash
} finally {
  console.log('always runs');                              // optional
}

throw new Error('Price is negative!');   // create your own error
```
In tests: a failed `expect` **throws**, which is how Playwright knows a test failed. You rarely need `try/catch` in tests, but you'll use it in helper code.

---

# PART C: Playwright (Sat & Sun ⏳)

## 15. Playwright setup and commands

```
npm init playwright@latest        ← install (choose JavaScript or TypeScript, the tests folder, GitHub Actions)
npx playwright test               ← run all tests (headless, no browser window)
npx playwright test --headed      ← watch the browser
npx playwright test --ui          ← UI mode: step through tests visually ⭐
npx playwright test login.spec.js ← run one file
npx playwright show-report        ← open the HTML report
npx playwright codegen https://www.saucedemo.com  ← records your clicks as code
```

Project structure:
```
tests/              ← test files (*.spec.js)
pages/              ← Page Object classes
test-data/          ← JSON test data
playwright.config.js← settings (browsers, base URL, screenshots...)
```

---

## 16. First test

```js
import { test, expect } from '@playwright/test';

test('user can log in', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});
```
Every test follows the same pattern: **Arrange** (go to the page) → **Act** (click, fill) → **Assert** (`expect`).

---

## 17. Locators (finding elements)

**HTML and CSS selector basics**
| Selector | Finds |
|---|---|
| `#login` | element with `id="login"` |
| `.title` | element with `class="title"` |
| `button` | all `<button>` elements |
| `[type="submit"]` | element with that attribute |
| `[data-test="username"]` | test-specific attribute (very stable) |

**Playwright's recommended locators** (best first)
```js
page.getByRole('button', { name: 'Login' })   // ⭐ the way users see the page
page.getByText('Products')
page.getByLabel('Email')
page.getByPlaceholder('Username')
page.getByTestId('login-button')              // uses data-testid (we set it to data-test in the config)
page.locator('#user-name')                    // CSS, when nothing else fits
```
Find elements by **role, text or label** where you can. They break less often than CSS when the page changes.

Lesson file: `playwright-practice/tests/02-locators-actions.spec.js`

### When the page has many of the same thing (Lesson 2, Part 3)

**The problem:** the products page has **6 products**, and each has an **"Add to cart"** button.
```
Sauce Labs Backpack   [Add to cart]   ← button 1
Sauce Labs Bike...    [Add to cart]   ← button 2
...                   [Add to cart]   ← buttons 3–6
```
```js
await page.getByRole('button', { name: 'Add to cart' }).click();   // ❌ ERROR: 6 buttons, which one?
```
It's like a teacher saying *"Student, stand up!"* in a class of 40. You have to say **which** student.
(This error is called a **strict mode violation**.)

**Solution 1: pick by position**
```js
const names = page.getByTestId('inventory-item-name');   // all 6 names
names.first()   // 1st
names.nth(1)    // 2nd (counting starts at 0, like arrays)
names.last()    // last
```
| Code | Means | Like an array |
|---|---|---|
| `.first()` / `.nth(0)` | 1st | `arr[0]` |
| `.nth(1)` | 2nd | `arr[1]` |
| `.last()` | last | `arr[arr.length - 1]` |

**Solution 2: pick by name ⭐ (better)**
Position is fragile: if the shop adds a product, the order changes. It's safer to say *"the product called Backpack"*.
```js
// Step 1: from all 6 product boxes, keep only the one that says "Backpack"
const backpack = page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Backpack' });

// Step 2: click the button INSIDE that box
await backpack.getByRole('button', { name: 'Add to cart' }).click();
```
It's the same idea as `filter` from Lesson 8:
```js
students.filter((s) => s.name === 'Asha')            // JS: keep the matching student
products.filter({ hasText: 'Sauce Labs Backpack' })  // Playwright: keep the matching box
```
*Like saying "In row 3, the student named Asha, stand up." Only one person matches.*

**Counting and getting all the texts**
```js
await expect(names).toHaveCount(6);              // exactly 6?
const allNames = await names.allTextContents();  // ['Sauce Labs Backpack', ...]: a normal JS array
```

---

## 18. Actions

```js
await page.goto(url);
await locator.click();
await locator.fill('text');        // type into an input
await locator.press('Enter');
await locator.check();             // checkbox
await locator.selectOption('az');  // dropdown
await locator.hover();
const text = await locator.textContent();
```
Playwright **waits automatically** for an element to be ready before acting, so you don't need manual sleeps.

---

## 19. Assertions (`expect`)

```js
await expect(page).toHaveURL(/inventory/);
await expect(page).toHaveTitle('Swag Labs');
await expect(locator).toBeVisible();
await expect(locator).toHaveText('Products');
await expect(locator).toContainText('Error');
await expect(locator).toHaveValue('standard_user');
await expect(locator).toHaveCount(6);
await expect(locator).toBeEnabled();
await expect(locator).not.toBeVisible();   // .not flips any check
```
These **retry automatically** until they pass or time out (5 seconds by default).

### Assertions explained simply (Lesson 2, Part 4)

**What an assertion is:** it's **the actual test**. Everything before it just *does* things, and the assertion *checks* the result. If the check is wrong, the test **fails**, and that's how bugs are caught.
```js
await page.getByRole('button', { name: 'Login' }).click();   // doing
await expect(page).toHaveURL(/inventory/);                   // CHECKING ← the real test
```

**The common checks, in plain English**
| Code | Asks |
|---|---|
| `await expect(page).toHaveURL(/inventory/)` | Is the web address correct? |
| `await expect(page).toHaveTitle('Swag Labs')` | Is the browser tab title correct? |
| `await expect(x).toBeVisible()` | Can I see it? |
| `await expect(x).toHaveText('Products')` | Is the text **exactly** this? |
| `await expect(x).toContainText('Prod')` | Does the text **include** this? |
| `await expect(x).toHaveCount(6)` | Are there exactly 6? |
| `await expect(x).not.toBeVisible()` | Is it **hidden**? (`.not` flips the check) |

**`toHaveText` vs `toContainText`**, with the text "Products":
- `toHaveText('Products')` ✅ and `toHaveText('Prod')` ❌ (it must match fully)
- `toContainText('Prod')` ✅ (part of the text is enough)

**⭐ The confusing part: two kinds of `expect`**

**Kind 1: checking the page.** It has `await` and **keeps trying**:
```js
await expect(page.getByTestId('title')).toHaveText('Products');
```
The page may still be loading, so Playwright checks **again and again for up to 5 seconds**.
*Like waiting at a bus stop: you keep looking until the bus comes.*

**Kind 2: checking a normal JS value.** It has no `await` and **checks once**:
```js
expect(29.99).toBe(29.99);
```
A plain value doesn't change, so there's nothing to wait for.
*Like checking a number written on paper.*

| | Page check | Value check |
|---|---|---|
| Looks like | `await expect(locator).toHaveText(...)` | `expect(value).toBe(...)` |
| `await`? | ✅ yes | ❌ no |
| Retries? | ✅ for up to 5 seconds | ❌ once |
| Use for | anything on the web page | numbers, strings and arrays in your code |

**Simple rule:** if it comes from `page.`, use `await expect(...)`. If it's a normal variable, use `expect(...)`.
Plain value checks: `toBe(5)`, `toContain('x')`, `toBeGreaterThan(20)`.

**An example from the lesson, line by line**
```js
// 1. read the price text from the page → '$29.99' (a string)
const price = await page.getByTestId('inventory-item-price').first().textContent();

// 2. remove the $ and turn it into a number → 29.99 (Lesson 9 strings!)
const number = Number(price.replace('$', ''));

// 3. now it's a normal number, so use a plain expect (no await)
expect(number).toBe(29.99);
expect(number).toBeGreaterThan(20);
```

---

## 20. Hooks

Code that runs before or after tests, so you don't repeat it.
```js
test.describe('Cart tests', () => {     // a group of tests
  test.beforeEach(async ({ page }) => { // runs before EACH test
    await page.goto('https://www.saucedemo.com');
  });

  test('add item', async ({ page }) => { ... });
  test('remove item', async ({ page }) => { ... });
});
```
| Hook | Runs |
|---|---|
| `beforeEach` / `afterEach` | before / after every test |
| `beforeAll` / `afterAll` | once, before / after all the tests in the file |

---

## 21. Page Object Model (POM)

One class per page. Tests become short and readable, and if a selector changes you fix it in **one** place.

```js
// pages/LoginPage.js
export class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.error = page.locator('[data-test="error"]');
  }
  async goto() { await this.page.goto('https://www.saucedemo.com'); }
  async login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}

// tests/login.spec.js
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('wrong password shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'wrong');
  await expect(loginPage.error).toBeVisible();
});
```

---

## 22. Fixtures

`page` is a **built-in fixture**: Playwright prepares it and hands it to each test.
You can make your own, so tests receive a ready-made page object:
```js
// fixtures.js
import { test as base } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));   // give it to the test
  },
});

// in a test:
test('login', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
});
```
Built-in fixtures: `page`, `context`, `browser`, `request` (for API tests).

---

## 23. Test data

Keep data **out** of the test code, in a JSON file:
```json
// test-data/users.json
[
  { "user": "standard_user",   "pass": "secret_sauce", "valid": true },
  { "user": "locked_out_user", "pass": "secret_sauce", "valid": false }
]
```
```js
import users from '../test-data/users.json';

for (const u of users) {                     // one test per user (data-driven testing)
  test(`login as ${u.user}`, async ({ page }) => { ... });
}
```
The `for...of` loops, objects and template literals from Part A all come back here.

---

## 24. Week 4 topics (API, reports, CI, TypeScript)

**API testing**
```js
test('get users', async ({ request }) => {
  const response = await request.get('https://example.com/api/users');
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.length).toBeGreaterThan(0);
});
```

**Screenshots, videos and traces** (in `playwright.config.js`)
```js
use: {
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'on-first-retry',     // open with: npx playwright show-trace
}
```

**Multiple browsers:** `projects` in the config (chromium, firefox, webkit).
**CI:** GitHub Actions runs your tests on every push (`npm init playwright` can create the file).
**TypeScript:** the same code plus types, e.g. `async login(user: string, pass: string)`. Most Playwright jobs use it.

---

# 🎤 Interview Q&A

Short answers I can say out loud. ⭐ = asked very often.

## Basics

**⭐ `var` vs `let` vs `const`?**
> `const` can't be reassigned, `let` can, and both are **block-scoped** (they live inside `{ }`). `var` is the old way: it's function-scoped and hoisted, which causes bugs. I use `const` by default, `let` when the value changes, and never `var`.

**⭐ `==` vs `===`?**
> `===` checks value **and** type. `==` converts the types first, so `'5' == 5` is `true`. Always use `===`.

**Data types in JavaScript?**
> Primitives: string, number, boolean, undefined, null, bigint, symbol. Everything else is an **object** (including arrays and functions).

**`null` vs `undefined`?**
> `undefined` means a value was never given. `null` means "empty on purpose", set by the programmer. (Trick: `typeof null` is `'object'`, which is a historic bug.)

**Truthy and falsy?**
> Falsy values: `false`, `0`, `''`, `null`, `undefined`, `NaN`. Everything else is truthy, even `'0'`, `[]` and `{}`.

**`for...of` vs `for...in`?**
> `for...of` gives the **values** of an array. `for...in` gives the **keys** of an object.

**Can you change a `const` object?**
> Yes. `const` stops **reassigning** the variable, not changing what's inside: `user.name = 'Ravi'` works, but `user = {}` doesn't.

## Functions

**⭐ Function declaration vs expression vs arrow?**
> A declaration (`function f(){}`) is hoisted, so you can call it before the line. An expression (`const f = function(){}`) and an arrow (`const f = () => {}`) aren't. Arrow functions are shorter and **don't have their own `this`**, so they shouldn't be used as class methods that need `this`, or with `new`.

**What is a callback?**
> A function passed into another function to be called later: `nums.map(n => n * 2)`, `setTimeout(fn, 1000)`, and every Playwright `test('name', async () => {})`.

**What is scope?**
> Where a variable can be seen: global, function, or block (`{ }`). Inner code can see outer variables, but not the other way round.

**⭐ What is a closure?**
> A function that **remembers** variables from where it was created, even after the outer function has finished.
> ```js
> function counter() { let c = 0; return () => ++c; }
> const next = counter(); next(); next(); // 1, 2: it remembers c
> ```

## Arrays and strings

**⭐ `map` vs `forEach`?**
> `map` returns a **new array**. `forEach` returns **nothing** (`undefined`) and just does something with each item.

**`filter` vs `find`?**
> `filter` returns **all** matches as an array. `find` returns the **first** match only, or `undefined`.

**What does `reduce` do?**
> Combines all the items into **one value**, using a running total, e.g. a sum or an average.

**Which methods change (mutate) the original array?**
> `push`, `pop`, `splice`, `sort` and `reverse` change it. `map`, `filter`, `slice` and `concat` return a new array.

**`slice` vs `splice`?**
> `slice(start, end)` **copies** a part and doesn't change the original. `splice` **removes or inserts** items and changes the original.

**Are strings mutable?**
> No. String methods like `toUpperCase()` and `trim()` return a **new** string.

**How do you copy an object?**
> Shallow copy: `{ ...obj }`. Deep copy (nested objects too): `structuredClone(obj)`.

## async / await ⭐

**⭐ What is a Promise? What are its states?**
> An object for a value that comes **later**. States: **pending** → **fulfilled** (success) or **rejected** (error).

**⭐ async/await vs `.then()`?**
> Both handle Promises. `async/await` reads top to bottom like normal code, so it's easier to read and debug. `.then()` chains callbacks.

**⭐ Why does every Playwright line have `await`?**
> Browser actions (going to a page, clicking, typing) take time and return Promises. `await` makes each step finish before the next starts. Without it, steps run out of order and tests become **flaky**.

**Why not use `await` inside `forEach`?**
> `forEach` doesn't wait for async callbacks. Use `for...of` with `await` instead.

**How do you run several async tasks at the same time?**
> `await Promise.all([taskA(), taskB()])`. It waits for all of them and fails if any one fails.

## Destructuring, spread and rest

**What is destructuring?**
> Unpacking values from objects or arrays into variables: `const { name } = user`, `const [first] = arr`. Playwright uses it in `async ({ page }) => {}`.

**Spread vs rest?**
> Both use `...`. **Spread** expands: `[...arr, 4]`, `{ ...obj }`. **Rest** collects: `const [a, ...others] = arr`.

## import / export (modules)

**⭐ What is a module?**
> A file with its own scope. Nothing is shared unless you `export` it. Modules split code into reusable files: page objects, test data, utilities.

**⭐ Named vs default export?**
> A file can have many **named** exports, imported with `{ }` and the exact name. It can have only **one default** export, imported without `{ }` under any name. Many teams prefer named exports because typos are caught.

**⭐ ES Modules vs CommonJS?**
> ESM uses `import` / `export`, loads **statically** before the code runs, and is the modern standard (browsers, Playwright). CommonJS uses `require` / `module.exports`, loads at runtime, and is the older Node default. ESM is turned on with `"type": "module"` or `.mjs`.

**⭐ How do you structure a Playwright framework?**
> `pages/` holds one class per page (exported), `tests/` imports them, `test-data/` holds JSON, `utils/` has helpers, and `fixtures/` exports a custom `test`. Selectors live in one place, and tests stay short.

**What does `import { test, expect } from '@playwright/test'` mean?**
> Named imports from an installed package (no `./`). `test` defines tests and `expect` makes assertions.

**Other things to know:**
> - Rename: `import { login as doLogin } from './auth'`
> - Import everything: `import * as helpers from './helpers'`
> - Re-export from an index file: `export { LoginPage } from './LoginPage'`
> - Dynamic `await import('./x.js')` loads a module only when needed and returns a Promise
> - A module runs **once** and is then cached. Imports are live, read-only links.

**Common errors:**
| Error | Fix |
|---|---|
| `Cannot use import statement outside a module` | add `"type": "module"` or use `.mjs` |
| `does not provide an export named 'X'` | `{ }` used for a default export, or a typo in the name |
| `Cannot find module './x'` | wrong path: `./` is the same folder, `../` is up one |

## Classes

**What is a class?**
> A template for creating objects with the same properties and methods. `constructor` runs on `new`, and `this` refers to the object being created.

**`extends` and `super`?**
> `extends` makes a child class that inherits from a parent. `super(...)` calls the parent's constructor. In POM: `class LoginPage extends BasePage`.

**⭐ What is the Page Object Model and why use it?**
> One class per page, holding its selectors and actions (`login()`, `addToCart()`). Tests call those methods instead of using raw selectors. **Benefits:** a changed selector is fixed in one place, tests are readable, and code is reused.

**OOP concepts in a framework?**
> **Encapsulation**: selectors are hidden inside page classes. **Inheritance**: `BasePage` → `LoginPage`. **Abstraction**: tests call `login()` without knowing the steps. **Polymorphism**: child pages can override a parent's method.

## try / catch

**How does error handling work?**
> Risky code goes in `try`. If it throws, `catch` handles it without crashing. `finally` always runs, which is useful for cleanup. `throw new Error('msg')` creates your own error.

**How do assertions fail a test?**
> A failed `expect` **throws** an error. The test runner catches it and marks that test as failed, and the other tests keep running.

**Catching errors with async code?**
> Use `await` **inside** the `try`. Without `await`, the error happens later, outside the `try`, and isn't caught.

## Playwright basics (more coming)

**⭐ What is auto-waiting?**
> Before acting, Playwright automatically waits for an element to be visible, enabled and stable. `expect` assertions also retry until they pass or time out. So there's no need for manual sleeps.

**Why avoid `page.waitForTimeout(3000)`?**
> Fixed waits make tests slow **and** flaky. Rely on auto-waiting and web-first assertions instead.

**Headless vs headed?**
> Headless runs without a visible browser (faster, used in CI). Headed shows the browser (`--headed`), which is useful for debugging.

**Which locators are best?**
> User-facing ones: `getByRole`, `getByLabel`, `getByText`, then `getByTestId`. CSS and XPath are a last resort because they break when the page structure changes.

**⭐ Locator vs selector?**
> A selector is just a string (`'#login'`). A **locator** is a Playwright object that finds the element **fresh every time** you use it, and auto-waits. Creating a locator doesn't touch the page. Only actions and assertions do.

**There are several matching elements. How do you pick one?**
> `.first()`, `.last()`, `.nth(i)` (starts at 0), or better, narrow it down: `.filter({ hasText: 'Backpack' })`, then find the button inside it. If a locator matches several elements and you call `.click()`, Playwright throws a **strict mode violation**.

**⭐ `await expect(locator).toHaveText()` vs `expect(value).toBe()`?**
> `expect(locator)` is a **web-first** assertion: it's awaited and **retries** until it passes or times out. `expect(value)` checks a plain JS value **once**, with no `await`. Use web-first assertions for anything on the page.

**`toHaveText` vs `toContainText`?**
> `toHaveText` matches the full text. `toContainText` matches part of it.

**What is `testIdAttribute`?**
> A config setting that tells `getByTestId()` which attribute to use. The default is `data-testid`. For saucedemo we set it to `data-test`.

**What is `baseURL`?**
> Set once in the config, so tests can call `page.goto('/')` instead of the full URL. You change one line to run against a different environment (dev, QA, staging).

**A locator times out. How do you debug it?**
> Read the error's call log and its "Error Context" page snapshot, then run with `--ui` or `--debug`, or use `codegen` to see the element's **real** role and name. Example: saucedemo's Logout looks like a link, but its role is `button`.

---

## 🧠 Common mistakes I've made
| Wrong | Right | Why |
|---|---|---|
| `n % 2 = 0` | `n % 2 === 0` | `=` puts a value in, `===` compares |
| `n / 2` to check even | `n % 2 === 0` | `/` divides, `%` gives the remainder |
| forgetting to save | **Ctrl + S** before `node file.js` | Node runs the saved file |
| `'450' + 50` | `Number('450') + 50` | text joins instead of adding |
| code above the variable | write it **below** `const prices = ...` | JS runs top to bottom |
| `const x = arr.forEach(...)` | use `map` | `forEach` gives back nothing |
| *(coming)* `page.click(...)` | `await page.click(...)` | without `await`, tests fail randomly |

---

## 🗺️ Full developer roadmap (later)

| Stage | Topics | Time |
|---|---|---|
| Intermediate JS | destructuring/spread, closures, try/catch, modules, classes, **DOM**, **async**, fetch and JSON | 2–3 weeks |
| Advanced JS | `this`/`call`/`bind`, prototypes, the event loop, recursion, `Map`/`Set`, `?.` and `??` | 2–3 weeks |
| Tools | Git ✅, npm, browser DevTools | 1 week |
| Choose a path | 🎨 Frontend (HTML/CSS → React → Tailwind) · ⚙️ Backend (Node → Express → databases) · 🔁 Full-stack · 📱 Mobile (React Native) | 1–2 months |
| TypeScript | types on top of JS | after React or Node |
| Projects | to-do app, weather app (fetch), React tracker, full-stack app with login | 1–2 months |

Recommended order for a developer: **Frontend → Full-stack**.

**Functions topics for later:** recursion (a function calling itself), closures (a function remembering outer variables).
