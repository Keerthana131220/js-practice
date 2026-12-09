// LESSON 12 - file 1 of 3: helpers.mjs
// This file SHARES (exports) code so other files can use it.

// NAMED exports: put `export` in front. A file can have MANY of these.
export const BASE_URL = 'https://www.saucedemo.com';

export function add(a, b) {
  return a + b;
}

export const formatPrice = (price) => `₹${price.toFixed(2)}`;

// This one is NOT exported, so it stays private to this file.
function secretHelper() {
  return 'you cannot import me';
}
