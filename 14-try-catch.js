// LESSON 14: try / catch (handling errors without crashing)
// Run with:  node 14-try-catch.js
//
// Why testers need this: when a Playwright check fails, it THROWS an error.
// That error is how Playwright knows the test failed. Understanding errors
// helps you read failures, and try/catch is useful in helper code.

// --- Example 1: an error normally CRASHES the program ---
// Un-comment the next line to see: the program stops and nothing after it runs.
// JSON.parse('this is not json');

// --- Example 2: try / catch stops the crash ---
console.log('Example 1 & 2:');
try {
  console.log('  Trying...');
  JSON.parse('this is not json');     // this throws an error
  console.log('  This line is SKIPPED'); // never runs
} catch (error) {
  console.log('  Caught it! Message: ' + error.message);
}
console.log('  The program keeps going.');

// --- Example 3: finally (ALWAYS runs, error or not) ---
console.log('Example 3:');
try {
  console.log('  Opening browser...');
  throw new Error('Page did not load');
} catch (error) {
  console.log('  Error: ' + error.message);
} finally {
  console.log('  Closing browser (always happens)');
}
// In testing: "clean up" steps (close browser, delete test data) go in finally.

// --- Example 4: throw your own error ---
function checkPrice(price) {
  if (price < 0) {
    throw new Error(`Price cannot be negative: ${price}`);
  }
  return `Price OK: ${price}`;
}

console.log('Example 4:');
try {
  console.log('  ' + checkPrice(100)); // Price OK: 100
  console.log('  ' + checkPrice(-5));  // throws, jumps to catch
} catch (error) {
  console.log('  ' + error.message);   // Price cannot be negative: -5
}

// --- Example 5: this is how test assertions work! ---
// A tiny homemade `expect`. Playwright's real expect works the same way:
// if the check fails, it THROWS, and the test is marked as failed.
function expectEqual(actual, expected) {
  if (actual !== expected) {
    throw new Error(`Expected "${expected}" but got "${actual}"`);
  }
}

function runTest(name, testFn) {
  try {
    testFn();
    console.log(`  ✅ PASS: ${name}`);
  } catch (error) {
    console.log(`  ❌ FAIL: ${name} -> ${error.message}`);
  }
}

console.log('Example 5: a mini test runner');
runTest('title is Products', () => {
  expectEqual('Products', 'Products');
});
runTest('cart count is 2', () => {
  expectEqual(1, 2);
});
runTest('login message', () => {
  expectEqual('Welcome Asha'.includes('Asha'), true);
});
// Notice: the failing test did NOT stop the other tests. Playwright does the same.

// --- Example 6: try / catch with async / await ---
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function loadPage(url) {
  await wait(200);
  if (!url.startsWith('https')) {
    throw new Error(`Unsafe URL: ${url}`);
  }
  return `Loaded ${url}`;
}

async function example6() {
  console.log('Example 6: async errors');
  try {
    console.log('  ' + (await loadPage('https://www.saucedemo.com')));
    console.log('  ' + (await loadPage('http://bad-site.com')));
  } catch (error) {
    console.log('  Caught: ' + error.message);
  }
}

// --- Example 7: reading an error like a tester ---
// Every error has:
//   error.message -> what went wrong (read this first!)
//   error.name    -> type of error, e.g. 'Error', 'TypeError'
//   error.stack   -> WHERE it happened (file and line number)
console.log('Example 7:');
try {
  const user = undefined;
  console.log(user.name);   // reading a key from undefined -> TypeError
} catch (error) {
  console.log('  name:    ' + error.name);    // TypeError
  console.log('  message: ' + error.message); // Cannot read properties of undefined
}
// "Cannot read properties of undefined" is one of the most common JS errors.
// It means: the thing before the dot does not exist (yet).

// CHEAT SHEET
// try { risky code } catch (error) { handle it } finally { always runs }
// throw new Error('message')  -> create your own error
// error.message / error.name / error.stack
// A failed expect() in Playwright THROWS -> test marked failed
// Use try/catch in helper code; you rarely need it inside tests themselves.

// --- YOUR TURN ---
// 1. Write a function divide(a, b) that throws an error 'Cannot divide by zero'
//    if b is 0. Call it with (10, 2) and (10, 0) inside try/catch.
// 2. Write a function checkAge(age) that throws if age is not a number
//    (hint: typeof age !== 'number'). Test it with 25 and 'abc'.
// 3. Use runTest + expectEqual to write 2 tests:
//    'Hello'.length should be 5 (PASS), and 2 + 2 should be 5 (FAIL).

// ===== SOLUTIONS =====
function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}

function checkAge(age) {
  if (typeof age !== 'number') {
    throw new Error(`Age must be a number, got ${typeof age}`);
  }
  return `Age is ${age}`;
}

function solutions() {
  console.log('Solution 1:');
  try {
    console.log('  ' + divide(10, 2)); // 5
    console.log('  ' + divide(10, 0)); // throws
  } catch (error) {
    console.log('  ' + error.message); // Cannot divide by zero
  }

  console.log('Solution 2:');
  for (const value of [25, 'abc']) {
    try {
      console.log('  ' + checkAge(value));
    } catch (error) {
      console.log('  ' + error.message);
    }
  }

  console.log('Solution 3:');
  runTest('Hello has 5 letters', () => expectEqual('Hello'.length, 5));
  runTest('2 + 2 is 5', () => expectEqual(2 + 2, 5));
}

// --- Run the async part, then the solutions ---
async function main() {
  await example6();
  solutions();
}
main();
