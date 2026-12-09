// LESSON 13: Classes (templates for making objects)
// Run with:  node 13-classes.js
//
// Why testers need this: the Page Object Model (POM), used in almost every
// Playwright job, is ONE CLASS PER PAGE of the website:
//     class LoginPage { ... }   class CartPage { ... }

// --- Example 1: the problem - repeating the same shape ---
const student1 = { name: 'Asha', marks: 85 };
const student2 = { name: 'Ravi', marks: 42 };
// Fine for 2... but what about 100? And what if each needs functions too?
// A class is a TEMPLATE (a cookie cutter). Each object made from it is a cookie.

// --- Example 2: your first class ---
class Student {
  // constructor runs AUTOMATICALLY when you write `new Student(...)`
  constructor(name, marks) {
    this.name = name;     // `this` = the object being made right now
    this.marks = marks;
  }

  // a METHOD = a function that belongs to the class (no `function` keyword)
  hasPassed() {
    return this.marks >= 50;
  }

  describe() {
    return `${this.name} scored ${this.marks}`;
  }
}

// `new` makes an object from the class
const asha = new Student('Asha', 85);
const ravi = new Student('Ravi', 42);

console.log('Example 2:');
console.log(asha.name);         // Asha
console.log(asha.describe());   // Asha scored 85
console.log(asha.hasPassed());  // true
console.log(ravi.hasPassed());  // false

// --- Example 3: what `this` means ---
// Inside a class, `this` means "the object I am working on".
// asha.describe()  -> this = asha  -> 'Asha scored 85'
// ravi.describe()  -> this = ravi  -> 'Ravi scored 42'
console.log('Example 3:');
console.log(ravi.describe());

// --- Example 4: methods can change the object's data ---
class Counter {
  constructor() {
    this.count = 0;   // starts at 0, no inputs needed
  }
  increase() {
    this.count = this.count + 1;
  }
}

const clicks = new Counter();
clicks.increase();
clicks.increase();
console.log('Example 4:');
console.log(clicks.count); // 2

// --- Example 5: a fake Playwright `page` (same idea as the async lesson) ---
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const page = {
  goto: async (url) => { await wait(100); console.log(`  goto ${url}`); },
  fill: async (sel, text) => { await wait(100); console.log(`  fill ${sel} with "${text}"`); },
  click: async (sel) => { await wait(100); console.log(`  click ${sel}`); },
  textContent: async (sel) => { await wait(100); return sel === '.title' ? 'Products' : ''; },
};

// --- Example 6: PAGE OBJECT MODEL ⭐ ---
// One class for the login page. It knows the selectors and the steps.
class LoginPage {
  constructor(page) {
    this.page = page;                   // save Playwright's page
    this.url = 'https://www.saucedemo.com';
    this.usernameInput = '#user-name';  // selectors in ONE place
    this.passwordInput = '#password';
    this.loginButton = '#login-button';
  }

  async goto() {
    await this.page.goto(this.url);
  }

  async login(username, password) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }
}

// A second page object for the products page
class ProductsPage {
  constructor(page) {
    this.page = page;
    this.title = '.title';
  }

  async getTitle() {
    return await this.page.textContent(this.title);
  }
}

// The TEST is now short and reads like plain English:
async function loginTest() {
  console.log('Example 6: Page Object Model test');
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  const title = await productsPage.getTitle();
  if (title === 'Products') {
    console.log('  PASS');
  } else {
    console.log('  FAIL');
  }
}
// Why POM? If the login button's selector changes, you fix it in ONE place
// (the LoginPage class), not in 50 different tests.

// --- Example 7: extends (a class built on another class) ---
class BasePage {
  constructor(page) {
    this.page = page;
  }
  async open(path) {
    await this.page.goto(`https://www.saucedemo.com${path}`);
  }
}

class CartPage extends BasePage {   // CartPage gets everything BasePage has
  constructor(page) {
    super(page);                    // super(...) runs BasePage's constructor
    this.checkoutButton = '#checkout';
  }
  async checkout() {
    await this.page.click(this.checkoutButton);
  }
}

async function cartTest() {
  console.log('Example 7: extends');
  const cart = new CartPage(page);
  await cart.open('/cart.html');   // from BasePage
  await cart.checkout();           // from CartPage
}

// CHEAT SHEET
// class Name { }                 -> define a template (names start with a Capital)
// constructor(a, b) { }          -> runs on `new`, sets up the object
// this.x = a                     -> store data on the object
// method() { }                   -> a function inside the class
// async method() { await ... }   -> async method (Playwright POM)
// const obj = new Name(1, 2)     -> make an object
// class B extends A { }          -> B gets everything from A
// super(...)                     -> call the parent's constructor

// --- YOUR TURN ---
// 1. Make a class `Book` with title and pages. Add a method isLong()
//    that returns true if pages > 300. Make 2 books and test them.
// 2. Make a class `BankAccount` that starts with balance 0, with methods
//    deposit(amount) and getBalance().
// 3. POM: make a class `SearchPage` with a selector '#search' and an async
//    method search(text) that fills '#search' and clicks '#search-btn'.
//    Use it with the fake `page`.

// ===== SOLUTIONS =====
class Book {
  constructor(title, pages) {
    this.title = title;
    this.pages = pages;
  }
  isLong() {
    return this.pages > 300;
  }
}

class BankAccount {
  constructor() {
    this.balance = 0;
  }
  deposit(amount) {
    this.balance = this.balance + amount;
  }
  getBalance() {
    return this.balance;
  }
}

class SearchPage {
  constructor(page) {
    this.page = page;
    this.searchInput = '#search';
    this.searchButton = '#search-btn';
  }
  async search(text) {
    await this.page.fill(this.searchInput, text);
    await this.page.click(this.searchButton);
  }
}

async function solutions() {
  console.log('Solution 1:');
  const b1 = new Book('Wings of Fire', 180);
  const b2 = new Book('Big Novel', 500);
  console.log(b1.isLong(), b2.isLong()); // false true

  console.log('Solution 2:');
  const account = new BankAccount();
  account.deposit(500);
  account.deposit(250);
  console.log(account.getBalance()); // 750

  console.log('Solution 3:');
  const searchPage = new SearchPage(page);
  await searchPage.search('shoes');
}

// --- Run the async parts in order ---
async function main() {
  await loginTest();
  await cartTest();
  await solutions();
}
main();
