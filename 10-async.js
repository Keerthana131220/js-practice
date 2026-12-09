// LESSON 10: async / await (waiting for slow things)
// Run with:  node 10-async.js
//
// Why testers need this: in Playwright, opening a page, clicking, typing...
// all TAKE TIME. Every one of those lines starts with `await`.

// --- Example 1: the problem - JavaScript does NOT wait ---
// setTimeout(fn, ms) runs fn LATER, after ms milliseconds (1000 ms = 1 second).
console.log('Example 1:');
console.log('1. Start');
setTimeout(() => {
  console.log('3. This prints LAST, even though it is written second');
}, 1000);
console.log('2. End');
// JavaScript didn't wait 1 second. It moved straight on to the next line.

// --- Helper: a function that waits ---
// A Promise means "I will give you an answer LATER".
// You don't need to write Promises yourself for Playwright, just recognise them.
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// --- Example 2: await makes JavaScript wait ---
// `async` marks a function that is allowed to use `await`.
// `await` means "stop here until this finishes".
async function example2() {
  console.log('Example 2:');
  console.log('Opening page...');
  await wait(500);
  console.log('Page loaded!');
  await wait(500);
  console.log('Clicked login!');
}

// --- Example 3: getting a value back from an async function ---
async function getUserName() {
  await wait(300);        // pretend we are fetching from a server
  return 'Asha';
}

async function example3() {
  console.log('Example 3:');

  const wrong = getUserName();        // forgot await!
  console.log(wrong);                 // Promise { <pending> }  <- NOT the name

  const right = await getUserName();  // with await
  console.log(right);                 // Asha
}

// --- Example 4: a fake Playwright "page" ---
// This object pretends to be Playwright's `page`, so we can practise the style.
const page = {
  goto: async (url) => {
    await wait(300);
    console.log(`  goto ${url}`);
  },
  fill: async (selector, text) => {
    await wait(200);
    console.log(`  fill ${selector} with "${text}"`);
  },
  click: async (selector) => {
    await wait(200);
    console.log(`  click ${selector}`);
  },
  title: async () => {
    await wait(200);
    return 'Swag Labs';
  },
};

// This looks almost exactly like a real Playwright test!
async function loginTest() {
  console.log('Example 4: fake Playwright test');
  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  const title = await page.title();
  if (title === 'Swag Labs') {
    console.log('  PASS: title is correct');
  } else {
    console.log('  FAIL: title was ' + title);
  }
}

// --- Example 5: what happens if you FORGET await ---
async function brokenTest() {
  console.log('Example 5: forgot await (broken test)');
  page.goto('https://www.saucedemo.com');   // no await!
  page.click('#login-button');              // no await!
  console.log('  Test finished?? (but the steps have not even run yet)');
  await wait(600);                          // just so we see the late output
}
// This is the #1 beginner bug in Playwright: steps run out of order or too late,
// and tests fail "randomly".

// --- Example 6: arrow function version (Playwright style) ---
// In Playwright you write:  test('name', async ({ page }) => { ... })
// That is just an ASYNC ARROW FUNCTION:
const quickCheck = async () => {
  console.log('Example 6: async arrow function');
  await wait(200);
  console.log('  done');
};

// --- Run everything IN ORDER ---
// We wait for Example 1's timer first, then run each example one by one.
async function main() {
  await wait(1100);
  await example2();
  await example3();
  await loginTest();
  await brokenTest();
  await quickCheck();

  // Solutions are at the bottom of the file
  await solutions();
}

// CHEAT SHEET
// setTimeout(fn, ms)  -> run fn later
// Promise             -> "answer comes later"
// async function      -> a function that can use await
// await x             -> wait for x to finish before the next line
// await only works INSIDE an async function
// Forgetting await    -> steps run out of order (the #1 Playwright bug)

// --- YOUR TURN ---
// 1. Write an async function `makeTea` that prints 'Boiling water...',
//    waits 1 second, then prints 'Tea is ready!'.
// 2. Write an async function `getPrice` that waits 300 ms and returns 450.
//    Call it with await and print price + 50.
// 3. Using the fake `page`, write `searchTest` that:
//    goes to 'https://example.com', fills '#search' with 'shoes',
//    clicks '#search-btn'. Every line needs await!
// 4. Write `stepsTest` that loops over ['#step1', '#step2', '#step3']
//    with for...of and awaits page.click() for each one.

// ===== SOLUTIONS =====
async function solutions() {
  // 1
  const makeTea = async () => {
    console.log('Solution 1:');
    console.log('  Boiling water...');
    await wait(1000);
    console.log('  Tea is ready!');
  };
  await makeTea();

  // 2
  const getPrice = async () => {
    await wait(300);
    return 450;
  };
  console.log('Solution 2:');
  const price = await getPrice();
  console.log('  ' + (price + 50)); // 500

  // 3
  const searchTest = async () => {
    console.log('Solution 3:');
    await page.goto('https://example.com');
    await page.fill('#search', 'shoes');
    await page.click('#search-btn');
  };
  await searchTest();

  // 4  (use for...of with await, NOT forEach: forEach does not wait!)
  const stepsTest = async () => {
    console.log('Solution 4:');
    for (const step of ['#step1', '#step2', '#step3']) {
      await page.click(step);
    }
  };
  await stepsTest();
}

main();
